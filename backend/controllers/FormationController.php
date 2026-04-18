<?php

declare(strict_types=1);

class FormationController
{
    private Formation $formationModel;

    public function __construct()
    {
        $this->formationModel = new Formation();
    }

    public function index(): void
    {
        $filters = [
            'categorie_id' => $_GET['categorie'] ?? null,
            'search'       => $_GET['q']         ?? null,
        ];

        $formations = $this->formationModel->findAll($filters);
        $this->json(['data' => $formations, 'count' => count($formations)]);
    }

    public function show(int $id): void
    {
        $formation = $this->formationModel->findById($id);

        if (!$formation) {
            http_response_code(404);
            $this->json(['error' => 'Formation introuvable.']);
            return;
        }

        $this->json(['data' => $formation]);
    }

    private function json(array $payload): void
    {
        echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }
}
