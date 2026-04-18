<?php

declare(strict_types=1);

class LearningController
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    // GET /api/formation/:id/apprendre
    public function details(int $formationId): void
    {
        $payload = AuthMiddleware::require();
        $userId  = $payload['sub'];

        $stmt = $this->db->prepare("
            SELECT f.*, u.Nom_Univ, CONCAT(fo.prenom, ' ', fo.nom) AS formateur_nom
            FROM formation f
            JOIN universite u  ON u.Univ_ID      = f.Univ_ID
            JOIN formateur fo  ON fo.Formateur_ID = f.Formateur_ID
            WHERE f.Formation_ID = :id AND f.statut = 'publie'
        ");
        $stmt->execute([':id' => $formationId]);
        $formation = $stmt->fetch();

        if (!$formation) {
            $this->json(['success' => false, 'message' => 'Formation introuvable.'], 404);
            return;
        }

        [$etudiantId, $inscriptionId, $derniereLecon, $leconsDone] =
            $this->contexteEtudiant($userId, $formationId);

        $modules = $this->modulesAvecLecons($formationId, $leconsDone, $inscriptionId);

        $this->json([
            'success'          => true,
            'formation'        => $formation,
            'modules'          => $modules,
            'inscription_id'   => $inscriptionId,
            'derniere_lecon_id'=> $derniereLecon,
        ]);
    }

    // POST /api/lecon/terminer
    public function terminer(): void
    {
        $payload     = AuthMiddleware::require();
        $userId      = $payload['sub'];
        $body        = json_decode(file_get_contents('php://input'), true) ?? [];
        $leconId     = (int)($body['lecon_id']    ?? 0);
        $formationId = (int)($body['formation_id'] ?? 0);

        if (!$leconId || !$formationId) {
            $this->json(['success' => false, 'message' => 'Données manquantes.'], 400);
            return;
        }

        [$etudiantId, $inscriptionId] = $this->contexteEtudiant($userId, $formationId);

        if (!$inscriptionId) {
            $this->json(['success' => false, 'message' => 'Vous n\'êtes pas inscrit à cette formation.'], 403);
            return;
        }

        // Enregistrer la leçon comme terminée
        $this->db->prepare("
            INSERT IGNORE INTO lecon_completee (inscription_id, Lecon_ID)
            VALUES (:ins, :lecon)
        ")->execute([':ins' => $inscriptionId, ':lecon' => $leconId]);

        // Mettre à jour la dernière leçon consultée
        $this->db->prepare("
            UPDATE inscription SET derniere_lecon_id = :l WHERE ID = :id
        ")->execute([':l' => $leconId, ':id' => $inscriptionId]);

        // Recalculer la progression basée sur les leçons (pas seulement les modules)
        $stmt = $this->db->prepare("
            SELECT
                COUNT(DISTINCT l.Lecon_ID)  AS total,
                COUNT(DISTINCT lc.Lecon_ID) AS done
            FROM lecon l
            JOIN module m ON l.Module_ID = m.Module_ID
            LEFT JOIN lecon_completee lc
                   ON lc.Lecon_ID = l.Lecon_ID AND lc.inscription_id = :ins
            WHERE m.Formation_ID = :f
        ");
        $stmt->execute([':ins' => $inscriptionId, ':f' => $formationId]);
        $prog = $stmt->fetch();

        $pct = $prog['total'] > 0 ? (int) round($prog['done'] / $prog['total'] * 100) : 0;

        $this->db->prepare("UPDATE inscription SET Pourcentage_global = :p WHERE ID = :id")
                 ->execute([':p' => $pct, ':id' => $inscriptionId]);

        // Vérifier si le module entier est terminé → mettre à jour progression
        $stmt = $this->db->prepare("SELECT Module_ID FROM lecon WHERE Lecon_ID = :lid LIMIT 1");
        $stmt->execute([':lid' => $leconId]);
        $row = $stmt->fetch();

        if ($row) {
            $stmt = $this->db->prepare("
                SELECT COUNT(l.Lecon_ID) AS total,
                       COUNT(lc.Lecon_ID) AS done
                FROM lecon l
                LEFT JOIN lecon_completee lc
                       ON lc.Lecon_ID = l.Lecon_ID AND lc.inscription_id = :ins
                WHERE l.Module_ID = :mid
            ");
            $stmt->execute([':ins' => $inscriptionId, ':mid' => $row['Module_ID']]);
            $mp = $stmt->fetch();

            if ($mp['total'] > 0 && $mp['total'] == $mp['done']) {
                $this->db->prepare("
                    INSERT INTO progression (inscription_id, Module_ID, module_valide, tente_le)
                    VALUES (:ins, :mid, 1, NOW())
                    ON DUPLICATE KEY UPDATE module_valide = 1
                ")->execute([':ins' => $inscriptionId, ':mid' => $row['Module_ID']]);
            }
        }

        // Auto-certifier si toutes leçons faites et aucun quiz requis
        $certResult = null;
        if ($pct === 100) {
            $qc = new QuizController();
            $certResult = $qc->verifierEtGenererCertificat($inscriptionId, $formationId);
        }

        $this->json(['success' => true, 'progression' => $pct, 'message' => 'Leçon terminée !', 'certificat' => $certResult]);
    }

    // ── Helpers ──────────────────────────────────────────────────

    private function contexteEtudiant(int $userId, int $formationId): array
    {
        $stmt = $this->db->prepare("SELECT email FROM utilisateurs WHERE id = :id");
        $stmt->execute([':id' => $userId]);
        $u = $stmt->fetch();

        $stmt = $this->db->prepare("SELECT Etudiant_ID FROM etudiant WHERE email = :e");
        $stmt->execute([':e' => $u['email']]);
        $et = $stmt->fetch();

        if (!$et) return [null, null, null, []];

        $stmt = $this->db->prepare("
            SELECT ID, derniere_lecon_id FROM inscription
            WHERE Etudiant_ID = :e AND Formation_ID = :f LIMIT 1
        ");
        $stmt->execute([':e' => $et['Etudiant_ID'], ':f' => $formationId]);
        $ins = $stmt->fetch();

        if (!$ins) return [$et['Etudiant_ID'], null, null, []];

        $stmt = $this->db->prepare("SELECT Lecon_ID FROM lecon_completee WHERE inscription_id = :id");
        $stmt->execute([':id' => $ins['ID']]);
        $done = array_map('intval', array_column($stmt->fetchAll(), 'Lecon_ID'));

        return [(int)$et['Etudiant_ID'], (int)$ins['ID'], $ins['derniere_lecon_id'], $done];
    }

    private function modulesAvecLecons(int $formationId, array $leconsDone, ?int $inscriptionId = null): array
    {
        $stmt = $this->db->prepare("
            SELECT Module_ID, Titre, indice_Ordre, Description
            FROM module WHERE Formation_ID = :f ORDER BY indice_Ordre
        ");
        $stmt->execute([':f' => $formationId]);
        $modules = $stmt->fetchAll();

        foreach ($modules as &$module) {
            $stmt = $this->db->prepare("
                SELECT Lecon_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes
                FROM lecon WHERE Module_ID = :mid ORDER BY Indice_Ordre
            ");
            $stmt->execute([':mid' => $module['Module_ID']]);
            $lecons = $stmt->fetchAll();

            foreach ($lecons as &$lecon) {
                $lecon['completee'] = in_array((int)$lecon['Lecon_ID'], $leconsDone);
            }
            $module['lecons'] = $lecons;

            // Quiz du module
            $stmtQ = $this->db->prepare("
                SELECT Quiz_ID AS id, Titre_Quiz AS titre, Note_minimale AS seuil_reussite FROM quiz WHERE Module_ID = :mid LIMIT 1
            ");
            $stmtQ->execute([':mid' => $module['Module_ID']]);
            $quiz = $stmtQ->fetch();
            $module['quiz'] = $quiz ?: null;

            // Résultat du quiz pour cet étudiant
            if ($quiz && $inscriptionId) {
                $stmtR = $this->db->prepare("
                    SELECT score, reussi FROM quiz_resultat
                    WHERE inscription_id = :ins AND quiz_id = :qid LIMIT 1
                ");
                $stmtR->execute([':ins' => $inscriptionId, ':qid' => $quiz['id']]);
                $module['quiz_resultat'] = $stmtR->fetch() ?: null;
            } else {
                $module['quiz_resultat'] = null;
            }
        }

        return $modules;
    }

    private function json(array $data, int $status = 200): void
    {
        http_response_code($status);
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }
}
