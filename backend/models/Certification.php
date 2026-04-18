<?php

declare(strict_types=1);

class Certification
{
    private PDO $db;

    private const SEUIL_EXAMEN_DEFAULT = 60;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    /**
     * Générer un certificat après réussite de l'examen final.
     * RÈGLE MÉTIER : score examen final >= seuil_reussite de la formation (défaut 60%)
     */
    public function generer(int $inscriptionId, float $scoreExamen): array
    {
        $stmt = $this->db->prepare("
            SELECT i.Etudiant_ID, i.Formation_ID, f.Univ_ID,
                   e.Seuil_reussite, f.Libelle AS formation_nom,
                   CONCAT(et.prenom, ' ', et.nom) AS etudiant_nom
            FROM inscription i
            JOIN formation f     ON f.Formation_ID = i.Formation_ID
            JOIN etudiant et     ON et.Etudiant_ID = i.Etudiant_ID
            LEFT JOIN examen_final e ON e.Formation_ID = f.Formation_ID
            WHERE i.ID = :ins
        ");
        $stmt->execute([':ins' => $inscriptionId]);
        $data = $stmt->fetch();

        if (!$data) {
            return ['success' => false, 'message' => 'Inscription introuvable.'];
        }

        $seuil = (float) ($data['Seuil_reussite'] ?? self::SEUIL_EXAMEN_DEFAULT);

        if ($scoreExamen < $seuil) {
            return [
                'success' => false,
                'message' => sprintf(
                    'Score insuffisant : %.0f%% < %.0f%% requis.',
                    $scoreExamen,
                    $seuil
                ),
            ];
        }

        $codeUnique = $this->genererCodeUnique();
        $urlPdf     = '/storage/certificats/' . $codeUnique . '.pdf';

        $stmt = $this->db->prepare("
            INSERT INTO certification
                (Univ_ID, Formation_ID, Etudiant_ID, date_emission, url_pdf, code_unique)
            VALUES (:univ, :formation, :etudiant, NOW(), :url, :code)
            ON DUPLICATE KEY UPDATE
                date_emission = NOW(),
                url_pdf       = :url,
                code_unique   = :code
        ");

        $stmt->execute([
            ':univ'      => $data['Univ_ID'],
            ':formation' => $data['Formation_ID'],
            ':etudiant'  => $data['Etudiant_ID'],
            ':url'       => $urlPdf,
            ':code'      => $codeUnique,
        ]);

        $this->db->prepare("
            UPDATE inscription SET statut = 'termine', note_examen_final = :score WHERE ID = :ins
        ")->execute([':score' => $scoreExamen, ':ins' => $inscriptionId]);

        return [
            'success'    => true,
            'code'       => $codeUnique,
            'url_pdf'    => $urlPdf,
            'etudiant'   => $data['etudiant_nom'],
            'formation'  => $data['formation_nom'],
            'message'    => 'Félicitations ! Votre certificat a été généré.',
        ];
    }

    public function verifier(string $codeUnique): array|false
    {
        $stmt = $this->db->prepare("
            SELECT c.*, f.Libelle AS formation, u.Nom_Univ AS universite,
                   CONCAT(e.prenom, ' ', e.nom) AS etudiant
            FROM certification c
            JOIN formation f  ON f.Formation_ID = c.Formation_ID
            JOIN universite u ON u.Univ_ID       = c.Univ_ID
            JOIN etudiant e   ON e.Etudiant_ID   = c.Etudiant_ID
            WHERE c.code_unique = :code
        ");
        $stmt->execute([':code' => $codeUnique]);
        return $stmt->fetch();
    }

    private function genererCodeUnique(): string
    {
        return strtoupper(substr(bin2hex(random_bytes(16)), 0, 16));
    }
}
