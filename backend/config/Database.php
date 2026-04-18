<?php

declare(strict_types=1);

class Database
{
    private static ?PDO $instance = null;

    private const CONFIG = [
        'host'    => 'localhost',
        'dbname'  => 'senelearn',
        'user'    => 'root',
        'pass'    => '',
        'charset' => 'utf8mb4',
        'port'    => '3306',
    ];

    private function __construct() {}
    private function __clone()     {}

    public static function getInstance(): PDO
    {
        if (self::$instance !== null) {
            return self::$instance;
        }

        $c   = self::CONFIG;
        $dsn = "mysql:host={$c['host']};port={$c['port']};dbname={$c['dbname']};charset={$c['charset']}";

        try {
            self::$instance = new PDO($dsn, $c['user'], $c['pass'], [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4",
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Erreur de connexion à la base de données.']);
            exit;
        }

        return self::$instance;
    }
}
