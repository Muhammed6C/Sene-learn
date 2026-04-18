<?php

declare(strict_types=1);

class EtudiantController
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    // GET /api/etudiant/dashboard
    public function dashboard(): void
    {
        $payload    = AuthMiddleware::requireRole('etudiant');
        $userId     = $payload['sub'];

        // Infos utilisateur
        $stmt = $this->db->prepare("
            SELECT id, nom, prenom, email, photo_profil, date_creation
            FROM utilisateurs WHERE id = :id
        ");
        $stmt->execute([':id' => $userId]);
        $utilisateur = $stmt->fetch();

        if (!$utilisateur) {
            $this->json(['success' => false, 'message' => 'Utilisateur introuvable.'], 404);
            return;
        }

        // Lien avec la table etudiant (par email)
        $stmt = $this->db->prepare("SELECT Etudiant_ID FROM etudiant WHERE email = :email");
        $stmt->execute([':email' => $utilisateur['email']]);
        $etudiant   = $stmt->fetch();
        $etudiantId = $etudiant ? (int)$etudiant['Etudiant_ID'] : null;

        $this->json([
            'success'      => true,
            'utilisateur'  => $utilisateur,
            'inscriptions' => $etudiantId ? $this->inscriptions($etudiantId) : [],
            'stats'        => $etudiantId ? $this->stats($etudiantId)        : $this->statsVides(),
            'activite'     => $etudiantId ? $this->activite($etudiantId)     : $this->activiteVide(),
        ]);
    }

    // ── Inscriptions avec progression ───────────────────────────
    private function inscriptions(int $eid): array
    {
        $stmt = $this->db->prepare("
            SELECT
                i.ID                  AS inscription_id,
                i.statut,
                i.date_inscription,
                i.Pourcentage_global,
                f.Formation_ID,
                f.Libelle             AS formation_titre,
                f.image_couverture,
                f.Duree_Formation,
                COUNT(DISTINCT m.Module_ID)                                         AS total_modules,
                COUNT(DISTINCT CASE WHEN p.module_valide = 1 THEN p.Module_ID END)  AS modules_valides
            FROM inscription i
            JOIN formation f  ON i.Formation_ID = f.Formation_ID
            LEFT JOIN module m ON f.Formation_ID = m.Formation_ID
            LEFT JOIN progression p ON i.ID = p.inscription_id
            WHERE i.Etudiant_ID = :id
            GROUP BY i.ID, f.Formation_ID
            ORDER BY i.date_inscription DESC
        ");
        $stmt->execute([':id' => $eid]);

        return array_map(function (array $row): array {
            $total  = (int) $row['total_modules'];
            $valide = (int) $row['modules_valides'];
            $row['progression'] = $total > 0 ? (int) round($valide / $total * 100) : 0;
            return $row;
        }, $stmt->fetchAll());
    }

    // ── Statistiques globales ────────────────────────────────────
    private function stats(int $eid): array
    {
        $stmt = $this->db->prepare("
            SELECT
                COUNT(DISTINCT i.Formation_ID)                                              AS cours_suivis,
                COALESCE(SUM(l.duree_minutes), 0)                                           AS minutes,
                COUNT(DISTINCT c.Certificat_ID)                                             AS certificats,
                COUNT(DISTINCT CASE WHEN p.module_valide = 1 THEN p.Progression_ID END)    AS modules_valides
            FROM inscription i
            LEFT JOIN module m      ON i.Formation_ID = m.Formation_ID
            LEFT JOIN lecon l       ON m.Module_ID    = l.Module_ID
            LEFT JOIN progression p ON i.ID           = p.inscription_id
            LEFT JOIN certification c ON i.Etudiant_ID = c.Etudiant_ID
                                     AND i.Formation_ID = c.Formation_ID
            WHERE i.Etudiant_ID = :id
        ");
        $stmt->execute([':id' => $eid]);
        $r = $stmt->fetch();

        return [
            'cours_suivis'    => (int)   $r['cours_suivis'],
            'heures_apprises' => round((int) $r['minutes'] / 60, 1),
            'certificats'     => (int)   $r['certificats'],
            'modules_valides' => (int)   $r['modules_valides'],
        ];
    }

    // ── Activité 7 derniers jours ────────────────────────────────
    private function activite(int $eid): array
    {
        $stmt = $this->db->prepare("
            SELECT DATE(p.tente_le) AS jour, COUNT(*) AS sessions
            FROM progression p
            JOIN inscription i ON p.inscription_id = i.ID
            WHERE i.Etudiant_ID = :id
              AND p.tente_le >= DATE_SUB(NOW(), INTERVAL 7 DAY)
            GROUP BY DATE(p.tente_le)
        ");
        $stmt->execute([':id' => $eid]);
        $map = [];
        foreach ($stmt->fetchAll() as $r) {
            $map[$r['jour']] = (int) $r['sessions'];
        }

        return $this->remplirSemaine($map);
    }

    private function activiteVide(): array
    {
        return $this->remplirSemaine([]);
    }

    private function statsVides(): array
    {
        return ['cours_suivis' => 0, 'heures_apprises' => 0, 'certificats' => 0, 'modules_valides' => 0];
    }

    // GET /api/etudiant/mes-cours
    public function mesCours(): void
    {
        $payload  = AuthMiddleware::requireRole('etudiant');
        $userId   = $payload['sub'];

        $stmt = $this->db->prepare("SELECT email FROM utilisateurs WHERE id = :id");
        $stmt->execute([':id' => $userId]);
        $u = $stmt->fetch();

        $stmt = $this->db->prepare("SELECT Etudiant_ID FROM etudiant WHERE email = :e");
        $stmt->execute([':e' => $u['email']]);
        $etudiant = $stmt->fetch();

        if (!$etudiant) {
            $this->json(['success' => true, 'data' => []]);
            return;
        }

        $this->json(['success' => true, 'data' => $this->inscriptions((int)$etudiant['Etudiant_ID'])]);
    }

    // PUT /api/etudiant/profil
    public function mettreAJourProfil(): void
    {
        $payload = AuthMiddleware::requireRole('etudiant');
        $userId  = $payload['sub'];
        $body    = json_decode(file_get_contents('php://input'), true) ?? [];

        $erreurs = [];
        if (empty(trim($body['nom']   ?? ''))) $erreurs['nom']    = 'Requis.';
        if (empty(trim($body['prenom'] ?? ''))) $erreurs['prenom'] = 'Requis.';
        if (empty($body['email']))              $erreurs['email']  = 'Requis.';
        elseif (!filter_var($body['email'], FILTER_VALIDATE_EMAIL)) $erreurs['email'] = 'Email invalide.';

        if (!empty($erreurs)) {
            $this->json(['success' => false, 'erreurs' => $erreurs], 422);
            return;
        }

        $email = strtolower(trim($body['email']));

        // Unicité email (hors utilisateur courant)
        $stmt = $this->db->prepare("SELECT id FROM utilisateurs WHERE email = :e AND id != :id");
        $stmt->execute([':e' => $email, ':id' => $userId]);
        if ($stmt->fetch()) {
            $this->json(['success' => false, 'erreurs' => ['email' => 'Cet email est déjà utilisé.']], 409);
            return;
        }

        // Ancien email (pour sync etudiant)
        $stmt = $this->db->prepare("SELECT email FROM utilisateurs WHERE id = :id");
        $stmt->execute([':id' => $userId]);
        $ancienEmail = $stmt->fetchColumn();

        $nom    = trim(htmlspecialchars($body['nom'],    ENT_QUOTES, 'UTF-8'));
        $prenom = trim(htmlspecialchars($body['prenom'], ENT_QUOTES, 'UTF-8'));

        $this->db->prepare("UPDATE utilisateurs SET nom=:n, prenom=:p, email=:e WHERE id=:id")
            ->execute([':n' => $nom, ':p' => $prenom, ':e' => $email, ':id' => $userId]);

        // Sync table etudiant
        $this->db->prepare("UPDATE etudiant SET nom=:n, prenom=:p, email=:e WHERE email=:old")
            ->execute([':n' => $nom, ':p' => $prenom, ':e' => $email, ':old' => $ancienEmail]);

        $stmt = $this->db->prepare("SELECT id, nom, prenom, email, role, photo_profil FROM utilisateurs WHERE id=:id");
        $stmt->execute([':id' => $userId]);

        $this->json(['success' => true, 'utilisateur' => $stmt->fetch(), 'message' => 'Profil mis à jour avec succès.']);
    }

    // PUT /api/etudiant/mot-de-passe
    public function changerMotDePasse(): void
    {
        $payload = AuthMiddleware::requireRole('etudiant');
        $userId  = $payload['sub'];
        $body    = json_decode(file_get_contents('php://input'), true) ?? [];

        $stmt = $this->db->prepare("SELECT mot_de_passe_hash FROM utilisateurs WHERE id=:id");
        $stmt->execute([':id' => $userId]);
        $user = $stmt->fetch();

        if (!password_verify($body['actuel'] ?? '', $user['mot_de_passe_hash'])) {
            $this->json(['success' => false, 'erreurs' => ['actuel' => 'Mot de passe actuel incorrect.']], 401);
            return;
        }

        $nouveau = $body['nouveau'] ?? '';
        $erreurs = [];
        if (strlen($nouveau) < 8)               $erreurs['nouveau'] = 'Minimum 8 caractères.';
        elseif (!preg_match('/[A-Z]/', $nouveau)) $erreurs['nouveau'] = 'Au moins une majuscule.';
        elseif (!preg_match('/\d/', $nouveau))    $erreurs['nouveau'] = 'Au moins un chiffre.';
        elseif (($body['confirmer'] ?? '') !== $nouveau) $erreurs['confirmer'] = 'Les mots de passe ne correspondent pas.';

        if (!empty($erreurs)) {
            $this->json(['success' => false, 'erreurs' => $erreurs], 422);
            return;
        }

        $hash = password_hash($nouveau, PASSWORD_BCRYPT, ['cost' => 12]);
        $this->db->prepare("UPDATE utilisateurs SET mot_de_passe_hash=:h WHERE id=:id")
            ->execute([':h' => $hash, ':id' => $userId]);

        $this->json(['success' => true, 'message' => 'Mot de passe modifié avec succès.']);
    }

    // POST /api/etudiant/inscrire
    public function inscrireFormation(): void
    {
        $payload     = AuthMiddleware::requireRole('etudiant');
        $userId      = $payload['sub'];
        $body        = json_decode(file_get_contents('php://input'), true) ?? [];
        $formationId = (int)($body['formation_id'] ?? 0);

        if (!$formationId) {
            $this->json(['success' => false, 'message' => 'ID de formation manquant.'], 400);
            return;
        }

        // Vérifier que la formation existe et est publiée
        $stmt = $this->db->prepare("SELECT Formation_ID FROM formation WHERE Formation_ID = :id AND statut = 'publie'");
        $stmt->execute([':id' => $formationId]);
        if (!$stmt->fetch()) {
            $this->json(['success' => false, 'message' => 'Formation introuvable.'], 404);
            return;
        }

        // Récupérer l'utilisateur
        $stmt = $this->db->prepare("SELECT * FROM utilisateurs WHERE id = :id");
        $stmt->execute([':id' => $userId]);
        $utilisateur = $stmt->fetch();

        // Obtenir ou créer l'entrée etudiant liée
        $etudiantId = $this->getOuCreerEtudiant($utilisateur);

        // Vérifier si déjà inscrit
        $stmt = $this->db->prepare("SELECT ID FROM inscription WHERE Etudiant_ID = :e AND Formation_ID = :f");
        $stmt->execute([':e' => $etudiantId, ':f' => $formationId]);
        if ($stmt->fetch()) {
            $this->json(['success' => false, 'message' => 'Vous êtes déjà inscrit à cette formation.', 'code' => 'DEJA_INSCRIT'], 409);
            return;
        }

        // Créer l'inscription
        $stmt = $this->db->prepare("
            INSERT INTO inscription (Etudiant_ID, Formation_ID, date_inscription, statut)
            VALUES (:e, :f, NOW(), 'en_cours')
        ");
        $stmt->execute([':e' => $etudiantId, ':f' => $formationId]);

        $this->json([
            'success'        => true,
            'inscription_id' => (int)$this->db->lastInsertId(),
            'message'        => 'Inscription réussie ! Bonne formation.',
        ], 201);
    }

    private function getOuCreerEtudiant(array $utilisateur): int
    {
        $stmt = $this->db->prepare("SELECT Etudiant_ID FROM etudiant WHERE email = :email");
        $stmt->execute([':email' => $utilisateur['email']]);
        $existing = $stmt->fetch();
        if ($existing) return (int)$existing['Etudiant_ID'];

        $stmt = $this->db->prepare("
            INSERT INTO etudiant (Univ_ID, nom, prenom, email, mot_de_passe, photo_profil)
            VALUES (:univ, :nom, :prenom, :email, :mdp, :photo)
        ");
        $stmt->execute([
            ':univ'   => $utilisateur['Univ_ID'],
            ':nom'    => $utilisateur['nom'],
            ':prenom' => $utilisateur['prenom'],
            ':email'  => $utilisateur['email'],
            ':mdp'    => $utilisateur['mot_de_passe_hash'],
            ':photo'  => $utilisateur['photo_profil'],
        ]);
        return (int)$this->db->lastInsertId();
    }

    private function remplirSemaine(array $map): array
    {
        $jours = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
        $result = [];
        for ($i = 6; $i >= 0; $i--) {
            $date     = date('Y-m-d', strtotime("-{$i} days"));
            $result[] = [
                'jour'     => $jours[(int) date('w', strtotime($date))],
                'date'     => $date,
                'sessions' => $map[$date] ?? 0,
            ];
        }
        return $result;
    }

    private function json(array $data, int $status = 200): void
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }
}
