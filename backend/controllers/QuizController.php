<?php

declare(strict_types=1);

class QuizController
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    // GET /api/quiz/module/:moduleId
    public function getParModule(int $moduleId): void
    {
        AuthMiddleware::require();

        $stmt = $this->db->prepare("
            SELECT Quiz_ID AS id, Module_ID AS module_id, Titre_Quiz AS titre, Note_minimale AS seuil_reussite
            FROM quiz WHERE Module_ID = :mid LIMIT 1
        ");
        $stmt->execute([':mid' => $moduleId]);
        $quiz = $stmt->fetch();

        if (!$quiz) {
            $this->json(['success' => false, 'message' => 'Aucun quiz pour ce module.'], 404);
            return;
        }

        $stmt = $this->db->prepare("
            SELECT id, texte, points, ordre
            FROM question WHERE quiz_id = :qid ORDER BY ordre
        ");
        $stmt->execute([':qid' => $quiz['id']]);
        $questions = $stmt->fetchAll();

        foreach ($questions as &$q) {
            $stmt = $this->db->prepare("
                SELECT id, texte FROM reponse WHERE question_id = :qid
            ");
            $stmt->execute([':qid' => $q['id']]);
            $q['reponses'] = $stmt->fetchAll();
            // Shuffle answers so correct isn't always in same position
            shuffle($q['reponses']);
        }

        $quiz['questions']    = $questions;
        $quiz['total_points'] = array_sum(array_column($questions, 'points'));

        $this->json(['success' => true, 'quiz' => $quiz]);
    }

    // POST /api/quiz/soumettre
    // Body: { quiz_id, formation_id, reponses: [{question_id, reponse_id}] }
    public function soumettre(): void
    {
        $payload     = AuthMiddleware::require();
        $userId      = $payload['sub'];
        $body        = json_decode(file_get_contents('php://input'), true) ?? [];
        $quizId      = (int)($body['quiz_id']      ?? 0);
        $formationId = (int)($body['formation_id'] ?? 0);
        $soumis      = $body['reponses']            ?? [];

        if (!$quizId || !$formationId || empty($soumis)) {
            $this->json(['success' => false, 'message' => 'Données manquantes.'], 400);
            return;
        }

        [$etudiantId, $inscriptionId] = $this->contexteEtudiant($userId, $formationId);
        if (!$inscriptionId) {
            $this->json(['success' => false, 'message' => 'Non inscrit à cette formation.'], 403);
            return;
        }

        // Fetch all correct answers for this quiz
        $stmt = $this->db->prepare("
            SELECT q.id AS question_id, q.points, r.id AS reponse_id, r.est_correcte
            FROM question q
            JOIN reponse r ON r.question_id = q.id
            WHERE q.quiz_id = :qid
        ");
        $stmt->execute([':qid' => $quizId]);
        $rows = $stmt->fetchAll();

        // Build map: question_id => { correct_reponse_id, points }
        $correctMap = [];
        foreach ($rows as $row) {
            if ((int)$row['est_correcte'] === 1) {
                $correctMap[(int)$row['question_id']] = [
                    'correct_id' => (int)$row['reponse_id'],
                    'points'     => (int)$row['points'],
                ];
            }
        }

        $totalPoints  = array_sum(array_column($correctMap, 'points'));
        $earnedPoints = 0;
        $details      = [];

        foreach ($soumis as $r) {
            $qid     = (int)$r['question_id'];
            $rid     = (int)$r['reponse_id'];
            $correct = isset($correctMap[$qid]) && $correctMap[$qid]['correct_id'] === $rid;
            if ($correct) $earnedPoints += $correctMap[$qid]['points'];
            $details[] = [
                'question_id'        => $qid,
                'reponse_id'         => $rid,
                'correct'            => $correct,
                'correct_reponse_id' => $correctMap[$qid]['correct_id'] ?? null,
            ];
        }

        $score  = $totalPoints > 0 ? (int)round($earnedPoints / $totalPoints * 100) : 0;

        // Get quiz threshold
        $stmt = $this->db->prepare("SELECT Note_minimale AS seuil_reussite, Module_ID AS module_id FROM quiz WHERE Quiz_ID = :id");
        $stmt->execute([':id' => $quizId]);
        $quiz   = $stmt->fetch();
        $seuil  = (int)($quiz['seuil_reussite'] ?? 80);
        $reussi = $score >= $seuil;

        // Save / overwrite result (allows retake)
        $this->db->prepare("
            INSERT INTO quiz_resultat (inscription_id, quiz_id, score, reussi, tente_le)
            VALUES (:ins, :qid, :score, :reussi, NOW())
            ON DUPLICATE KEY UPDATE score = :score, reussi = :reussi, tente_le = NOW()
        ")->execute([':ins' => $inscriptionId, ':qid' => $quizId,
                     ':score' => $score, ':reussi' => $reussi ? 1 : 0]);

        // If passed → mark module validated
        $certResult = null;
        if ($reussi && $quiz['module_id']) {
            $this->db->prepare("
                INSERT INTO progression (inscription_id, Module_ID, module_valide, tente_le)
                VALUES (:ins, :mid, 1, NOW())
                ON DUPLICATE KEY UPDATE module_valide = 1
            ")->execute([':ins' => $inscriptionId, ':mid' => $quiz['module_id']]);

            $certResult = $this->verifierEtGenererCertificat($inscriptionId, $formationId);
        }

        $this->json([
            'success'       => true,
            'score'         => $score,
            'earned_points' => $earnedPoints,
            'total_points'  => $totalPoints,
            'reussi'        => $reussi,
            'seuil'         => $seuil,
            'details'       => $details,
            'certificat'    => $certResult,
        ]);
    }

    // ── Helpers ───────────────────────────────────────────────

    public function verifierEtGenererCertificat(int $inscriptionId, int $formationId): ?array
    {
        // All lessons done?
        $stmt = $this->db->prepare("
            SELECT COUNT(l.Lecon_ID) AS total, COUNT(lc.Lecon_ID) AS done
            FROM lecon l
            JOIN module m ON l.Module_ID = m.Module_ID
            LEFT JOIN lecon_completee lc ON lc.Lecon_ID = l.Lecon_ID AND lc.inscription_id = :ins
            WHERE m.Formation_ID = :f
        ");
        $stmt->execute([':ins' => $inscriptionId, ':f' => $formationId]);
        $lessons = $stmt->fetch();
        if ($lessons['total'] == 0 || $lessons['total'] != $lessons['done']) return null;

        // All quizzes passed (if any)?
        $stmt = $this->db->prepare("
            SELECT COUNT(q.Quiz_ID) AS total_quiz, COUNT(qr.id) AS passed_quiz
            FROM module m
            JOIN quiz q ON q.Module_ID = m.Module_ID
            LEFT JOIN quiz_resultat qr
                   ON qr.quiz_id = q.Quiz_ID AND qr.inscription_id = :ins AND qr.reussi = 1
            WHERE m.Formation_ID = :f
        ");
        $stmt->execute([':ins' => $inscriptionId, ':f' => $formationId]);
        $quizStat = $stmt->fetch();
        if ($quizStat['total_quiz'] > 0 && $quizStat['total_quiz'] != $quizStat['passed_quiz']) return null;

        // Eligible → generate
        $cert = new Certification();
        $result = $cert->generer($inscriptionId, 100.0);
        return $result['success'] ? $result : null;
    }

    private function contexteEtudiant(int $userId, int $formationId): array
    {
        $stmt = $this->db->prepare("SELECT email FROM utilisateurs WHERE id = :id");
        $stmt->execute([':id' => $userId]);
        $u = $stmt->fetch();
        if (!$u) return [null, null];

        $stmt = $this->db->prepare("SELECT Etudiant_ID FROM etudiant WHERE email = :e");
        $stmt->execute([':e' => $u['email']]);
        $et = $stmt->fetch();
        if (!$et) return [null, null];

        $stmt = $this->db->prepare("SELECT ID FROM inscription WHERE Etudiant_ID = :e AND Formation_ID = :f LIMIT 1");
        $stmt->execute([':e' => $et['Etudiant_ID'], ':f' => $formationId]);
        $ins = $stmt->fetch();

        return [(int)$et['Etudiant_ID'], $ins ? (int)$ins['ID'] : null];
    }

    private function json(array $data, int $status = 200): void
    {
        http_response_code($status);
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }
}
