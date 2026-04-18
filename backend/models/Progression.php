<?php

declare(strict_types=1);

class Progression
{
    private PDO $db;

    private const SCORE_MIN_DEBLOCAGE = 80;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    /**
     * Soumettre le score du quiz d'un module.
     * RÈGLE MÉTIER : module validé si score >= 80%
     */
    public function soumettreQuiz(int $inscriptionId, int $moduleId, float $score): array
    {
        $valide = $score >= self::SCORE_MIN_DEBLOCAGE;

        $stmt = $this->db->prepare("
            INSERT INTO progression (inscription_id, Module_ID, Note_Quiz, tente_le, module_valide)
            VALUES (:ins, :mod, :score, NOW(), :valide)
            ON DUPLICATE KEY UPDATE
                Note_Quiz     = :score,
                tente_le      = NOW(),
                module_valide = :valide
        ");

        $stmt->execute([
            ':ins'    => $inscriptionId,
            ':mod'    => $moduleId,
            ':score'  => $score,
            ':valide' => $valide ? 1 : 0,
        ]);

        return [
            'valide'  => $valide,
            'score'   => $score,
            'message' => $valide
                ? 'Module validé ! Le module suivant est maintenant débloqué.'
                : sprintf('Score insuffisant (%.0f%% < %d%%). Retentez le quiz.', $score, self::SCORE_MIN_DEBLOCAGE),
        ];
    }

    /**
     * Vérifier si un module est accessible (module précédent validé ou premier module).
     */
    public function estModuleDebloque(int $inscriptionId, int $moduleId): bool
    {
        $stmt = $this->db->prepare("
            SELECT m.indice_Ordre, m.Formation_ID FROM module m WHERE m.Module_ID = :mod
        ");
        $stmt->execute([':mod' => $moduleId]);
        $module = $stmt->fetch();

        if (!$module || $module['indice_Ordre'] === 1) {
            return true;
        }

        $stmt = $this->db->prepare("
            SELECT p.module_valide
            FROM progression p
            JOIN module m ON m.Module_ID = p.Module_ID
            WHERE p.inscription_id = :ins
              AND m.Formation_ID   = :formation
              AND m.indice_Ordre   = :prev_ordre
        ");
        $stmt->execute([
            ':ins'        => $inscriptionId,
            ':formation'  => $module['Formation_ID'],
            ':prev_ordre' => $module['indice_Ordre'] - 1,
        ]);
        $prev = $stmt->fetch();

        return $prev && (bool) $prev['module_valide'];
    }

    public function getProgressionFormation(int $inscriptionId): array
    {
        $stmt = $this->db->prepare("
            SELECT m.Module_ID, m.Titre, m.indice_Ordre,
                   p.Note_Quiz, p.module_valide, p.tente_le
            FROM module m
            JOIN inscription i ON i.Formation_ID = m.Formation_ID
            LEFT JOIN progression p
                ON p.Module_ID = m.Module_ID AND p.inscription_id = i.ID
            WHERE i.ID = :ins
            ORDER BY m.indice_Ordre ASC
        ");
        $stmt->execute([':ins' => $inscriptionId]);
        return $stmt->fetchAll();
    }
}
