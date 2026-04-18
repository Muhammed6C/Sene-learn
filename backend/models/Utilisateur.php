<?php

declare(strict_types=1);

class Utilisateur
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    // ────────────────────────────────────────────────────────────
    //  INSCRIPTION
    // ────────────────────────────────────────────────────────────

    public function enregistrer(array $donnees): array
    {
        // 1. Doublon email
        if ($this->emailExiste($donnees['email'])) {
            return [
                'success' => false,
                'code'    => 'EMAIL_DEJA_UTILISE',
                'message' => 'Cette adresse email est déjà associée à un compte.',
            ];
        }

        // 2. Hash sécurisé (bcrypt cost 12)
        $hash = password_hash(
            $donnees['mot_de_passe'],
            PASSWORD_BCRYPT,
            ['cost' => 12]
        );

        // 3. Insertion avec requête préparée (anti SQL-injection)
        $stmt = $this->db->prepare("
            INSERT INTO utilisateurs
                (nom, prenom, email, mot_de_passe_hash, role, Univ_ID, date_creation)
            VALUES
                (:nom, :prenom, :email, :hash, :role, :univ, NOW())
        ");

        $stmt->execute([
            ':nom'    => trim(htmlspecialchars($donnees['nom'],    ENT_QUOTES, 'UTF-8')),
            ':prenom' => trim(htmlspecialchars($donnees['prenom'], ENT_QUOTES, 'UTF-8')),
            ':email'  => strtolower(trim($donnees['email'])),
            ':hash'   => $hash,
            ':role'   => $donnees['role']    ?? 'etudiant',
            ':univ'   => $donnees['Univ_ID'] ?? null,
        ]);

        $id = (int) $this->db->lastInsertId();

        return [
            'success' => true,
            'id'      => $id,
            'role'    => $donnees['role'] ?? 'etudiant',
            'message' => 'Compte créé avec succès. Bienvenue sur SeneLearn !',
        ];
    }

    // ────────────────────────────────────────────────────────────
    //  CONNEXION
    // ────────────────────────────────────────────────────────────

    public function connecter(string $email, string $motDePasse): array
    {
        $utilisateur = $this->trouverParEmail(strtolower(trim($email)));

        if (!$utilisateur) {
            return ['success' => false, 'message' => 'Email ou mot de passe incorrect.'];
        }

        if (!$utilisateur['est_actif']) {
            return ['success' => false, 'message' => 'Compte désactivé. Contactez l\'administration.'];
        }

        if (!password_verify($motDePasse, $utilisateur['mot_de_passe_hash'])) {
            return ['success' => false, 'message' => 'Email ou mot de passe incorrect.'];
        }

        // Mise à jour dernière connexion
        $this->db->prepare("UPDATE utilisateurs SET derniere_connexion = NOW() WHERE id = :id")
                 ->execute([':id' => $utilisateur['id']]);

        // Regénération du hash si coût a changé
        if (password_needs_rehash($utilisateur['mot_de_passe_hash'], PASSWORD_BCRYPT, ['cost' => 12])) {
            $newHash = password_hash($motDePasse, PASSWORD_BCRYPT, ['cost' => 12]);
            $this->db->prepare("UPDATE utilisateurs SET mot_de_passe_hash = :h WHERE id = :id")
                     ->execute([':h' => $newHash, ':id' => $utilisateur['id']]);
        }

        unset($utilisateur['mot_de_passe_hash']);

        $token = $this->genererToken($utilisateur['id'], $utilisateur['role']);

        return [
            'success' => true,
            'token'   => $token,
            'role'    => $utilisateur['role'],
            'user'    => $utilisateur,
            'message' => 'Connexion réussie.',
        ];
    }

    // ────────────────────────────────────────────────────────────
    //  TOKEN MAISON (HMAC-SHA256)
    // ────────────────────────────────────────────────────────────

    private function genererToken(int $userId, string $role): string
    {
        $payload = base64_encode(json_encode([
            'sub'  => $userId,
            'role' => $role,
            'iat'  => time(),
            'exp'  => time() + 86400 * 7,
        ]));

        $secret    = defined('JWT_SECRET') ? JWT_SECRET : 'senelearn_dev_secret_2025';
        $signature = hash_hmac('sha256', $payload, $secret);
        return $payload . '.' . $signature;
    }

    public function verifierToken(string $token): array|false
    {
        $parts = explode('.', $token, 2);
        if (count($parts) !== 2) return false;

        [$payload, $signature] = $parts;
        $secret   = defined('JWT_SECRET') ? JWT_SECRET : 'senelearn_dev_secret_2025';
        $expected = hash_hmac('sha256', $payload, $secret);

        if (!hash_equals($expected, $signature)) return false;

        $data = json_decode(base64_decode($payload), true);
        if (!$data || !isset($data['exp']) || $data['exp'] < time()) return false;

        return $data;
    }

    // ────────────────────────────────────────────────────────────
    //  HELPERS PRIVÉS
    // ────────────────────────────────────────────────────────────

    private function emailExiste(string $email): bool
    {
        $stmt = $this->db->prepare("SELECT 1 FROM utilisateurs WHERE email = :email LIMIT 1");
        $stmt->execute([':email' => strtolower(trim($email))]);
        return (bool) $stmt->fetch();
    }

    private function trouverParEmail(string $email): array|false
    {
        $stmt = $this->db->prepare("
            SELECT id, nom, prenom, email, mot_de_passe_hash,
                   role, Univ_ID, photo_profil, est_actif
            FROM utilisateurs
            WHERE email = :email
            LIMIT 1
        ");
        $stmt->execute([':email' => $email]);
        return $stmt->fetch();
    }
}
