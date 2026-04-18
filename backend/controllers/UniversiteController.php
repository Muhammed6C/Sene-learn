<?php

declare(strict_types=1);

class UniversiteController
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    public function index(): void
    {
        $stmt = $this->db->query("SELECT Univ_ID, Nom_Univ, Lieu, Email FROM universite ORDER BY Nom_Univ");
        $data = $stmt->fetchAll();
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(['data' => $data], JSON_UNESCAPED_UNICODE);
    }
}
