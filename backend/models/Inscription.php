<?php

declare(strict_types=1);

class Inscription
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    public function inscrire(int $etudiantId, int $formationId): int
    {
        $stmt = $this->db->prepare("
            INSERT IGNORE INTO inscription (Etudiant_ID, Formation_ID, date_inscription)
            VALUES (:etudiant, :formation, NOW())
        ");
        $stmt->execute([':etudiant' => $etudiantId, ':formation' => $formationId]);
        return (int) $this->db->lastInsertId();
    }

    public function getByEtudiantEtFormation(int $etudiantId, int $formationId): array|false
    {
        $stmt = $this->db->prepare("
            SELECT * FROM inscription
            WHERE Etudiant_ID = :e AND Formation_ID = :f
        ");
        $stmt->execute([':e' => $etudiantId, ':f' => $formationId]);
        return $stmt->fetch();
    }

    public function updatePourcentage(int $inscriptionId): void
    {
        $stmt = $this->db->prepare("
            UPDATE inscription i
            SET Pourcentage_global = (
                SELECT COALESCE(
                    (COUNT(CASE WHEN p.module_valide = 1 THEN 1 END) * 100.0) /
                    NULLIF(COUNT(m.Module_ID), 0),
                    0
                )
                FROM module m
                JOIN formation f ON f.Formation_ID = i.Formation_ID
                LEFT JOIN progression p
                    ON p.Module_ID = m.Module_ID AND p.inscription_id = i.ID
                WHERE m.Formation_ID = i.Formation_ID
            )
            WHERE i.ID = :id
        ");
        $stmt->execute([':id' => $inscriptionId]);
    }
}
