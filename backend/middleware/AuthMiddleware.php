<?php

declare(strict_types=1);

class AuthMiddleware
{
    public static function require(): array
    {
        $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
        if (!str_starts_with($header, 'Bearer ')) {
            http_response_code(401);
            echo json_encode(['error' => 'Token manquant.']);
            exit;
        }

        $token   = substr($header, 7);
        $utilisateur = new Utilisateur();
        $payload = $utilisateur->verifierToken($token);

        if (!$payload) {
            http_response_code(401);
            echo json_encode(['error' => 'Token invalide ou expiré.']);
            exit;
        }

        return $payload;
    }

    public static function requireRole(string $role): array
    {
        $payload = self::require();
        if ($payload['role'] !== $role) {
            http_response_code(403);
            echo json_encode(['error' => 'Accès refusé.']);
            exit;
        }
        return $payload;
    }
}
