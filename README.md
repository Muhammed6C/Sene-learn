# SeneLearn Elite 🎓

> Plateforme e-learning de nouvelle génération conçue pour transformer l’éducation universitaire en Afrique.

---

## 🚀 Présentation

**SeneLearn Elite** est une plateforme e-learning moderne inspirée des standards de Coursera et Udemy, spécialement optimisée pour les universités sénégalaises.

Elle propose une expérience utilisateur fluide, immersive et performante avec une architecture robuste et scalable.

---

## ✨ Fonctionnalités principales

* 📚 Parcours d’apprentissage structuré (Universités → Formations → Modules → Leçons)
* 🔒 Système de verrouillage intelligent des modules
* 📊 Dashboard étudiant avec analytics avancés
* 🧠 Recommandations intelligentes (IA-ready)
* 📝 Système de quiz interactif
* 🎓 Génération automatique de certificats
* 🌗 Mode sombre / clair
* ⚡ Interface rapide (SPA - React)

---

## 🛠️ Stack Technique

| Couche           | Technologie                             |
| ---------------- | --------------------------------------- |
| Frontend         | React 18 + Tailwind CSS + Framer Motion |
| Backend          | PHP 8.2+ (POO, MVC, PDO)                |
| Base de données  | MySQL 8                                 |
| Authentification | JWT                                     |
| Graphiques       | Recharts                                |
| Icônes           | Font Awesome 6                          |

---

## 📦 Installation

### 1. Cloner le projet

```bash
git clone https://gitlab.com/muhammeeedcissay-group/sene-learn.git
cd 1erE-learn
```

---

### 2. Configuration base de données

```bash
mysql -u root -p < database/senelearn.sql
```

---

### 3. Lancer le backend

```bash
cd backend
php -S localhost:8000
```

---

### 4. Lancer le frontend

```bash
cd frontend
npm install
npm start
```

---

## 🌐 Accès

* Frontend : http://localhost:3000
* Backend API : http://localhost:8000

---

## 🧠 Règles métier

* 🔒 **Progression verrouillée** :
  Le module N+1 est inaccessible si le score du module N < 80%

* 🎓 **Certificat** :
  Généré uniquement si :

  * statut = terminé
  * score final ≥ 60%

* 🔐 **Code unique** :
  Chaque certificat possède un identifiant unique vérifiable

---

## 📊 Architecture du projet

```bash
1erE-learn/
├── frontend/              # Application React
│   └── src/
│       ├── components/    # UI components
│       ├── pages/         # Pages principales
│       └── services/      # API calls
│
├── backend/               # API PHP (MVC)
│   ├── config/            # Connexion DB
│   ├── models/            # Entités métiers
│   ├── controllers/       # Logique applicative
│   └── index.php          # Router principal
│
└── database/
    └── senelearn.sql      # Schéma + données
```

---

## 🔐 Sécurité

* Authentification via JWT
* Hashage des mots de passe (bcrypt)
* Protection contre :

  * SQL Injection
  * XSS

---

## 🎨 UI / UX

* Design "Glassmorphism Sky"
* Animations fluides (Framer Motion)
* Skeleton loading
* Responsive (mobile-first)

---

## 🧪 Fonctionnalités avancées

* 📈 Dashboard analytics (Recharts)
* ▶️ Player vidéo personnalisé
* 📝 Prise de notes utilisateur
* 💬 Système Q&A
* 🎉 Animation de certification (confettis)

---

## 🧑‍💻 Contributeur

* **Seydina Mouhamed CISSE**

---

## 📌 Roadmap

* 💳 Intégration paiement (Wave, Orange Money, Stripe)
* 🤖 IA avancée (recommandation intelligente)
* 📱 Application mobile
* 🌍 Multilingue complet

---

## 📄 Licence

Projet académique / éducatif.

---

## ⭐ Vision

> Faire de SeneLearn la référence du e-learning en Afrique.
