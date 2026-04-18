<?php

declare(strict_types=1);

class InscriptionController
{
    private Utilisateur $model;

    public function __construct()
    {
        $this->model = new Utilisateur();
    }

    // POST /api/inscription
    public function inscrire(): void
    {
        $donnees = $this->lireJson();

        // ── Validation ──────────────────────────────────────────
        $erreurs = $this->valider($donnees);
        if (!empty($erreurs)) {
            $this->reponse(['success' => false, 'erreurs' => $erreurs, 'message' => 'Données invalides.'], 422);
            return;
        }

        // ── Enregistrement ──────────────────────────────────────
        $resultat = $this->model->enregistrer($donnees);

        if (!$resultat['success']) {
            $code = ($resultat['code'] ?? '') === 'EMAIL_DEJA_UTILISE' ? 409 : 400;
            $this->reponse($resultat, $code);
            return;
        }

        $this->reponse($resultat, 201);
    }

    // ── Validation centralisée ───────────────────────────────────
    private function valider(array $d): array
    {
        $e = [];

        // Nom
        if (empty(trim($d['nom'] ?? ''))) {
            $e['nom'] = 'Le nom est requis.';
        } elseif (strlen(trim($d['nom'])) < 2) {
            $e['nom'] = 'Le nom doit contenir au moins 2 caractères.';
        }

        // Prénom
        if (empty(trim($d['prenom'] ?? ''))) {
            $e['prenom'] = 'Le prénom est requis.';
        }

        // Email
        if (empty($d['email'])) {
            $e['email'] = 'L\'email est requis.';
        } elseif (!filter_var($d['email'], FILTER_VALIDATE_EMAIL)) {
            $e['email'] = 'L\'adresse email est invalide.';
        }

        // Mot de passe
        $mdp = $d['mot_de_passe'] ?? '';
        if (empty($mdp)) {
            $e['mot_de_passe'] = 'Le mot de passe est requis.';
        } else {
            if (strlen($mdp) < 8)              $e['mot_de_passe'] = 'Minimum 8 caractères.';
            elseif (!preg_match('/[A-Z]/', $mdp)) $e['mot_de_passe'] = 'Au moins une majuscule requise.';
            elseif (!preg_match('/\d/', $mdp))    $e['mot_de_passe'] = 'Au moins un chiffre requis.';
        }

        // Rôle
        if (!in_array($d['role'] ?? '', ['etudiant', 'formateur', 'admin_univ'], true)) {
            $e['role'] = 'Rôle invalide.';
        }

        return $e;
    }

    // ── Helpers ──────────────────────────────────────────────────
    private function lireJson(): array
    {
        $contenu = file_get_contents('php://input');
        $donnees = json_decode($contenu, true);
        return is_array($donnees) ? $donnees : [];
    }

    private function reponse(array $donnees, int $statut = 200): void
    {
        http_response_code($statut);
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode($donnees, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }
}
