<?php

declare(strict_types=1);

class AdminController
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    // GET /api/admin/stats
    public function globalStats(): void
    {
        AuthMiddleware::requireRole('admin_general');

        // ── 1. KPIs principaux ──────────────────────────────────
        $kpis = [];

        $kpis['total_etudiants'] = (int)$this->db
            ->query("SELECT COUNT(*) FROM etudiant")->fetchColumn();

        $kpis['total_formations'] = (int)$this->db
            ->query("SELECT COUNT(*) FROM formation WHERE statut = 'publie'")->fetchColumn();

        $kpis['revenus_total'] = (float)$this->db
            ->query("SELECT COALESCE(SUM(f.prix),0)
                     FROM inscription i
                     JOIN formation f ON f.Formation_ID = i.Formation_ID")->fetchColumn();

        $kpis['progression_moyenne'] = round((float)$this->db
            ->query("SELECT COALESCE(AVG(Pourcentage_global),0) FROM inscription")->fetchColumn(), 1);

        $kpis['total_certifications'] = (int)$this->db
            ->query("SELECT COUNT(*) FROM certification")->fetchColumn();

        $kpis['inscriptions_ce_mois'] = (int)$this->db
            ->query("SELECT COUNT(*) FROM inscription
                     WHERE YEAR(date_inscription)  = YEAR(NOW())
                       AND MONTH(date_inscription) = MONTH(NOW())")->fetchColumn();

        $kpis['inscriptions_today'] = (int)$this->db
            ->query("SELECT COUNT(*) FROM inscription
                     WHERE DATE(date_inscription) = CURDATE()")->fetchColumn();

        $kpis['total_inscriptions'] = (int)$this->db
            ->query("SELECT COUNT(*) FROM inscription")->fetchColumn();

        $kpis['taux_completion'] = $kpis['total_inscriptions'] > 0
            ? round((int)$this->db->query(
                "SELECT COUNT(*) FROM inscription WHERE statut = 'termine'"
              )->fetchColumn() / $kpis['total_inscriptions'] * 100, 1)
            : 0;

        $kpis['etudiants_actifs'] = (int)$this->db
            ->query("SELECT COUNT(DISTINCT Etudiant_ID) FROM inscription
                     WHERE date_inscription >= DATE_SUB(NOW(), INTERVAL 30 DAY)")->fetchColumn();

        // ── 2. Évolution des inscriptions (30 derniers jours) ──
        $stmt = $this->db->query("
            SELECT DATE_FORMAT(date_inscription, '%d/%m') AS jour,
                   DATE(date_inscription)                 AS date_raw,
                   COUNT(*)                               AS total
            FROM inscription
            WHERE date_inscription >= DATE_SUB(NOW(), INTERVAL 30 DAY)
            GROUP BY DATE(date_inscription)
            ORDER BY DATE(date_inscription)
        ");
        $inscriptions30j = $stmt->fetchAll();

        // Fill missing days with 0
        $map = [];
        foreach ($inscriptions30j as $row) {
            $map[$row['date_raw']] = ['jour' => $row['jour'], 'total' => (int)$row['total']];
        }
        $filled = [];
        for ($i = 29; $i >= 0; $i--) {
            $d = date('Y-m-d', strtotime("-{$i} days"));
            $filled[] = [
                'jour'  => isset($map[$d]) ? $map[$d]['jour'] : date('d/m', strtotime($d)),
                'total' => $map[$d]['total'] ?? 0,
            ];
        }

        // ── 3. Top formations par inscriptions ──────────────────
        $topFormations = $this->db->query("
            SELECT f.Libelle, f.prix,
                   COALESCE(COUNT(i.ID), 0) AS inscrits,
                   COALESCE(AVG(i.Pourcentage_global), 0) AS progression_moy
            FROM formation f
            LEFT JOIN inscription i ON i.Formation_ID = f.Formation_ID
            WHERE f.statut = 'publie'
            GROUP BY f.Formation_ID
            ORDER BY inscrits DESC
            LIMIT 10
        ")->fetchAll();

        $topFormations = array_map(fn($r) => [
            'Libelle'        => $r['Libelle'],
            'prix'           => (float)$r['prix'],
            'inscrits'       => (int)$r['inscrits'],
            'progression_moy'=> round((float)$r['progression_moy'], 1),
        ], $topFormations);

        // ── 4. Répartition par université ───────────────────────
        $parUniversite = $this->db->query("
            SELECT u.Nom_Univ,
                   COUNT(DISTINCT e.Etudiant_ID) AS etudiants,
                   COUNT(DISTINCT f.Formation_ID) AS formations
            FROM universite u
            LEFT JOIN etudiant e ON e.Univ_ID = u.Univ_ID
            LEFT JOIN formation f ON f.Univ_ID = u.Univ_ID AND f.statut = 'publie'
            GROUP BY u.Univ_ID
            ORDER BY etudiants DESC
        ")->fetchAll();

        $parUniversite = array_map(fn($r) => [
            'Nom_Univ'   => $r['Nom_Univ'],
            'etudiants'  => (int)$r['etudiants'],
            'formations' => (int)$r['formations'],
        ], $parUniversite);

        // ── 5. Activité récente (10 dernières inscriptions) ─────
        $activiteRecente = $this->db->query("
            SELECT e.nom, e.prenom, e.photo_profil,
                   f.Libelle AS formation,
                   i.date_inscription,
                   i.statut,
                   i.Pourcentage_global,
                   u.Nom_Univ
            FROM inscription i
            JOIN etudiant   e ON e.Etudiant_ID = i.Etudiant_ID
            JOIN formation  f ON f.Formation_ID = i.Formation_ID
            JOIN universite u ON u.Univ_ID = e.Univ_ID
            ORDER BY i.date_inscription DESC
            LIMIT 10
        ")->fetchAll();

        $activiteRecente = array_map(fn($r) => [
            'nom'               => $r['nom'],
            'prenom'            => $r['prenom'],
            'photo_profil'      => $r['photo_profil'],
            'formation'         => $r['formation'],
            'date_inscription'  => $r['date_inscription'],
            'statut'            => $r['statut'],
            'progression'       => (float)$r['Pourcentage_global'],
            'universite'        => $r['Nom_Univ'],
        ], $activiteRecente);

        // ── 6. Tendance mensuelle (6 derniers mois) ─────────────
        $tendanceMensuelle = $this->db->query("
            SELECT DATE_FORMAT(date_inscription, '%b %Y') AS mois,
                   DATE_FORMAT(date_inscription, '%Y-%m') AS mois_sort,
                   COUNT(*) AS inscriptions,
                   COUNT(DISTINCT Etudiant_ID) AS etudiants_uniques
            FROM inscription
            WHERE date_inscription >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
            GROUP BY DATE_FORMAT(date_inscription, '%Y-%m')
            ORDER BY mois_sort
        ")->fetchAll();

        $tendanceMensuelle = array_map(fn($r) => [
            'mois'             => $r['mois'],
            'inscriptions'     => (int)$r['inscriptions'],
            'etudiants_uniques'=> (int)$r['etudiants_uniques'],
        ], $tendanceMensuelle);

        // ── 7. Répartition par catégorie ─────────────────────────
        $parCategorie = $this->db->query("
            SELECT c.Libelle AS categorie,
                   COUNT(DISTINCT f.Formation_ID) AS formations,
                   COUNT(DISTINCT i.ID) AS inscriptions
            FROM categorie_formation c
            LEFT JOIN formation f ON f.Categorie_ID = c.Categorie_ID AND f.statut = 'publie'
            LEFT JOIN inscription i ON i.Formation_ID = f.Formation_ID
            GROUP BY c.Categorie_ID
            HAVING formations > 0
            ORDER BY inscriptions DESC
        ")->fetchAll();

        $parCategorie = array_map(fn($r) => [
            'categorie'    => $r['categorie'],
            'formations'   => (int)$r['formations'],
            'inscriptions' => (int)$r['inscriptions'],
        ], $parCategorie);

        http_response_code(200);
        echo json_encode([
            'success'            => true,
            'kpis'               => $kpis,
            'inscriptions_30j'   => $filled,
            'top_formations'     => $topFormations,
            'par_universite'     => $parUniversite,
            'activite_recente'   => $activiteRecente,
            'tendance_mensuelle' => $tendanceMensuelle,
            'par_categorie'      => $parCategorie,
            'generated_at'       => date('c'),
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }
}
