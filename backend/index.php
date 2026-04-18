<?php

declare(strict_types=1);

define('ROOT', __DIR__);

// ── Autoloader ─────────────────────────────────────────────────
spl_autoload_register(function (string $class): void {
    $dirs = [ROOT . '/config/', ROOT . '/models/', ROOT . '/controllers/', ROOT . '/middleware/'];
    foreach ($dirs as $dir) {
        $file = $dir . $class . '.php';
        if (file_exists($file)) {
            require_once $file;
            return;
        }
    }
});

// ── CORS ────────────────────────────────────────────────────────
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowed = ['http://localhost:3000', 'http://localhost:3001'];
if (in_array($origin, $allowed, true)) {
    header("Access-Control-Allow-Origin: {$origin}");
}
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// ── Router ──────────────────────────────────────────────────────
$uri    = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

$routes = [
    'GET'  => [
        '/api/admin/stats'             => fn()    => (new AdminController())->globalStats(),
        '/api/admin/formations'        => fn()    => (new AdminController())->formations(),
        '/api/admin/etudiants'         => fn()    => (new AdminController())->etudiants(),
        '/api/admin/paiements'         => fn()    => (new AdminController())->paiements(),
        '/api/formations'              => fn()    => (new FormationController())->index(),
        '/api/formations/(\d+)'        => fn($id) => (new FormationController())->show((int)$id),
        '/api/universites'             => fn()    => (new UniversiteController())->index(),
        '/api/auth/profil'             => fn()    => (new AuthentificationController())->profil(),
        '/api/etudiant/dashboard'      => fn()    => (new EtudiantController())->dashboard(),
        '/api/etudiant/mes-cours'        => fn()    => (new EtudiantController())->mesCours(),
        '/api/etudiant/certificats'      => fn()    => (new CertificatController())->liste(),
        '/api/formation/(\d+)/apprendre' => fn($id) => (new LearningController())->details((int)$id),
        '/api/quiz/module/(\d+)'         => fn($id) => (new QuizController())->getParModule((int)$id),
    ],
    'POST' => [
        '/api/inscription'             => fn() => (new InscriptionController())->inscrire(),
        '/api/auth/connexion'          => fn() => (new AuthentificationController())->connexion(),
        '/api/quiz/soumettre'          => fn() => (new QuizController())->soumettre(),
        '/api/examen/soumettre'        => fn() => (new ProgressionController())->soumettreExamen(),
        '/api/etudiant/inscrire'       => fn() => (new EtudiantController())->inscrireFormation(),
        '/api/lecon/terminer'          => fn() => (new LearningController())->terminer(),
        '/api/formation/(\d+)/certifier' => fn($id) => (new CertificatController())->certifier((int)$id),
    ],
    'DELETE' => [
        '/api/admin/formations/(\d+)' => fn($id) => (new AdminController())->deleteFormation((int)$id),
    ],
    'PUT'  => [
        '/api/etudiant/profil'         => fn()    => (new EtudiantController())->mettreAJourProfil(),
        '/api/etudiant/mot-de-passe'   => fn()    => (new EtudiantController())->changerMotDePasse(),
    ],
];

$matched = false;
foreach ($routes[$method] ?? [] as $pattern => $handler) {
    if (preg_match('#^' . $pattern . '$#', $uri, $matches)) {
        array_shift($matches);
        $handler(...$matches);
        $matched = true;
        break;
    }
}

if (!$matched) {
    http_response_code(404);
    echo json_encode(['error' => 'Route introuvable.']);
}
