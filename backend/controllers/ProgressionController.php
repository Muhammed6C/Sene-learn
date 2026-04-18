<?php

declare(strict_types=1);

class ProgressionController
{
    private Progression  $progressionModel;
    private Inscription  $inscriptionModel;
    private Certification $certModel;

    public function __construct()
    {
        $this->progressionModel = new Progression();
        $this->inscriptionModel = new Inscription();
        $this->certModel        = new Certification();
    }

    /**
     * POST /api/quiz/soumettre
     * Body: { inscription_id, module_id, score }
     */
    public function soumettreQuiz(): void
    {
        $body = json_decode(file_get_contents('php://input'), true) ?? [];

        $inscriptionId = (int) ($body['inscription_id'] ?? 0);
        $moduleId      = (int) ($body['module_id']      ?? 0);
        $score         = (float) ($body['score']        ?? -1);

        if (!$inscriptionId || !$moduleId || $score < 0 || $score > 100) {
            http_response_code(422);
            $this->json(['error' => 'Données invalides.']);
            return;
        }

        if (!$this->progressionModel->estModuleDebloque($inscriptionId, $moduleId)) {
            http_response_code(403);
            $this->json(['error' => 'Ce module est verrouillé. Validez d\'abord le module précédent.']);
            return;
        }

        $result = $this->progressionModel->soumettreQuiz($inscriptionId, $moduleId, $score);
        $this->inscriptionModel->updatePourcentage($inscriptionId);

        $this->json($result);
    }

    /**
     * POST /api/examen/soumettre
     * Body: { inscription_id, score }
     */
    public function soumettreExamen(): void
    {
        $body  = json_decode(file_get_contents('php://input'), true) ?? [];
        $insId = (int)   ($body['inscription_id'] ?? 0);
        $score = (float) ($body['score']          ?? -1);

        if (!$insId || $score < 0 || $score > 100) {
            http_response_code(422);
            $this->json(['error' => 'Données invalides.']);
            return;
        }

        $result = $this->certModel->generer($insId, $score);
        http_response_code($result['success'] ? 200 : 400);
        $this->json($result);
    }

    private function json(array $payload): void
    {
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    }
}
