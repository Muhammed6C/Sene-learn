# SeneLearn Elite 🎓

Plateforme e-learning de classe mondiale pour les universités sénégalaises.

## Stack

| Couche    | Technologie                                |
|-----------|--------------------------------------------|
| Frontend  | React 18 + Tailwind CSS + Framer Motion    |
| Backend   | PHP 8.2+ OOP / PDO / MVC                  |
| Base de données | MySQL 8                              |
| Icônes   | Font Awesome 6 (CDN)                       |

## Démarrage rapide

### 1. Base de données
```bash
mysql -u root -p < database/senelearn.sql
```

### 2. Backend PHP
```bash
cd backend
php -S localhost:8000
```

### 3. Frontend React
```bash
cd frontend
npm install
npm start
```

L'application est accessible sur **http://localhost:3000**

## Règles métier clés

- **Verrouillage de progression** : le module N+1 est verrouillé si le score du quiz du module N < 80%
- **Certificat** : généré automatiquement après l'examen final avec score ≥ 60%
- **Code unique** : chaque certificat possède un code de 16 caractères vérifiable publiquement

## Structure
```
1erE-learn/
├── frontend/          # React 18
│   └── src/
│       ├── components/   # Navbar, Hero, BentoGrid, CourseCard…
│       └── pages/        # LandingPage
├── backend/           # PHP MVC
│   ├── config/        # Database.php (Singleton PDO)
│   ├── models/        # Formation, Inscription, Progression, Certification
│   ├── controllers/   # FormationController, ProgressionController
│   └── index.php      # Router
└── database/
    └── senelearn.sql  # Schéma complet + données de démo
```
