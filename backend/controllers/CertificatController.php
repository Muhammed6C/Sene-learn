<?php

declare(strict_types=1);

class CertificatController
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    // GET /api/etudiant/certificats
    public function liste(): void
    {
        $payload = AuthMiddleware::require();
        $userId  = $payload['sub'];

        $stmt = $this->db->prepare("SELECT email FROM utilisateurs WHERE id = :id");
        $stmt->execute([':id' => $userId]);
        $u = $stmt->fetch();

        $stmt = $this->db->prepare("SELECT Etudiant_ID, prenom, nom FROM etudiant WHERE email = :e");
        $stmt->execute([':e' => $u['email']]);
        $et = $stmt->fetch();

        if (!$et) {
            $this->json(['success' => true, 'certificats' => []]);
            return;
        }

        $stmt = $this->db->prepare("
            SELECT c.id, c.code_unique, c.date_emission,
                   f.Libelle         AS formation_titre,
                   f.Duree_Formation,
                   u.Nom_Univ        AS universite,
                   CONCAT(fo.prenom, ' ', fo.nom) AS formateur_nom,
                   CONCAT(:prenom, ' ', :nom)     AS etudiant_nom,
                   cat.Libelle       AS categorie
            FROM certification c
            JOIN formation f   ON f.Formation_ID  = c.Formation_ID
            JOIN universite u  ON u.Univ_ID        = c.Univ_ID
            JOIN formateur fo  ON fo.Formateur_ID  = f.Formateur_ID
            LEFT JOIN categorie_formation cat ON cat.Categorie_ID = f.Categorie_ID
            WHERE c.Etudiant_ID = :eid
            ORDER BY c.date_emission DESC
        ");
        $stmt->execute([
            ':eid'    => $et['Etudiant_ID'],
            ':prenom' => $et['prenom'],
            ':nom'    => $et['nom'],
        ]);
        $certs = $stmt->fetchAll();

        $this->json(['success' => true, 'certificats' => $certs]);
    }

    // POST /api/formation/:id/certifier
    // Checks eligibility and generates certificate if not already issued
    public function certifier(int $formationId): void
    {
        $payload = AuthMiddleware::require();
        $userId  = $payload['sub'];

        [$etudiantId, $inscriptionId] = $this->contexteEtudiant($userId, $formationId);

        if (!$inscriptionId) {
            $this->json(['success' => false, 'message' => 'Non inscrit à cette formation.'], 403);
            return;
        }

        $qc = new QuizController();
        $result = $qc->verifierEtGenererCertificat($inscriptionId, $formationId);

        if ($result) {
            $this->json(['success' => true, 'certificat' => $result, 'message' => 'Certificat généré !']);
        } else {
            $this->json(['success' => false, 'message' => 'Conditions non remplies (leçons ou quiz manquants).']);
        }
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
