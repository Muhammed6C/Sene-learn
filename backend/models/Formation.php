<?php

declare(strict_types=1);

class Formation
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    public function findAll(array $filters = []): array
    {
        $sql = "
            SELECT f.*, u.Nom_Univ, c.Libelle AS categorie,
                   CONCAT(fo.prenom, ' ', fo.nom) AS formateur_nom
            FROM formation f
            JOIN universite u         ON u.Univ_ID      = f.Univ_ID
            JOIN categorie_formation c ON c.Categorie_ID = f.Categorie_ID
            JOIN formateur fo          ON fo.Formateur_ID = f.Formateur_ID
            WHERE f.statut = 'publie'
        ";

        $params = [];

        if (!empty($filters['categorie_id'])) {
            $sql .= " AND f.Categorie_ID = :cat";
            $params[':cat'] = $filters['categorie_id'];
        }

        if (!empty($filters['search'])) {
            $sql .= " AND f.Libelle LIKE :search";
            $params[':search'] = '%' . $filters['search'] . '%';
        }

        $sql .= " ORDER BY f.Formation_ID DESC";

        $stmt = $this->db->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll();
    }

    public function findById(int $id): array|false
    {
        $stmt = $this->db->prepare("
            SELECT f.*, u.Nom_Univ, c.Libelle AS categorie,
                   CONCAT(fo.prenom, ' ', fo.nom) AS formateur_nom,
                   fo.bio AS formateur_bio
            FROM formation f
            JOIN universite u         ON u.Univ_ID      = f.Univ_ID
            JOIN categorie_formation c ON c.Categorie_ID = f.Categorie_ID
            JOIN formateur fo          ON fo.Formateur_ID = f.Formateur_ID
            WHERE f.Formation_ID = :id AND f.statut = 'publie'
        ");
        $stmt->execute([':id' => $id]);
        return $stmt->fetch();
    }

    public function create(array $data): int
    {
        $stmt = $this->db->prepare("
            INSERT INTO formation
                (Univ_ID, Formateur_ID, Categorie_ID, Libelle,
                 Duree_Formation, contenu_detaille, prix, image_couverture, statut)
            VALUES
                (:univ, :formateur, :categorie, :libelle,
                 :duree, :contenu, :prix, :image, :statut)
        ");

        $stmt->execute([
            ':univ'      => $data['Univ_ID'],
            ':formateur' => $data['Formateur_ID'],
            ':categorie' => $data['Categorie_ID'],
            ':libelle'   => $data['Libelle'],
            ':duree'     => $data['Duree_Formation'] ?? null,
            ':contenu'   => $data['contenu_detaille'] ?? null,
            ':prix'      => $data['prix'] ?? 0,
            ':image'     => $data['image_couverture'] ?? null,
            ':statut'    => $data['statut'] ?? 'brouillon',
        ]);

        return (int) $this->db->lastInsertId();
    }
}
