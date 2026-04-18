<?php

declare(strict_types=1);

class AuthentificationController
{
    private Utilisateur $model;

    public function __construct()
    {
        $this->model = new Utilisateur();
    }

    // POST /api/auth/inscription
    public function inscription(): void
    {
        $body = $this->bodyJson();

        $required = ['nom', 'prenom', 'email', 'mot_de_passe', 'role'];
        foreach ($required as $field) {
            if (empty($body[$field])) {
                $this->json(['success' => false, 'message' => "Le champ '{$field}' est requis."], 422);
                return;
            }
        }

        if (!filter_var($body['email'], FILTER_VALIDATE_EMAIL)) {
            $this->json(['success' => false, 'message' => 'Email invalide.'], 422);
            return;
        }

        if (strlen($body['mot_de_passe']) < 8) {
            $this->json(['success' => false, 'message' => 'Le mot de passe doit contenir au moins 8 caractères.'], 422);
            return;
        }

        if (!in_array($body['role'], ['etudiant', 'formateur'], true)) {
            $this->json(['success' => false, 'message' => 'Rôle invalide. Choisissez : etudiant ou formateur.'], 422);
            return;
        }

        $result = $this->model->inscrire($body);
        $this->json($result, $result['success'] ? 201 : 409);
    }

    // POST /api/auth/connexion
    public function connexion(): void
    {
        $body = $this->bodyJson();

        if (empty($body['email']) || empty($body['mot_de_passe'])) {
            $this->json(['success' => false, 'message' => 'Email et mot de passe requis.'], 422);
            return;
        }

        $result = $this->model->connecter($body['email'], $body['mot_de_passe']);
        $this->json($result, $result['success'] ? 200 : 401);
    }

    // GET /api/auth/profil  (token requis)
    public function profil(): void
    {
        $payload = AuthMiddleware::require();
        $this->json(['success' => true, 'payload' => $payload]);
    }

    // ─── Helpers ────────────────────────────────────────────────────────────

    private function bodyJson(): array
    {
        $raw = file_get_contents('php://input');
        return json_decode($raw, true) ?? [];
    }

    private function json(array $data, int $status = 200): void
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }
}
