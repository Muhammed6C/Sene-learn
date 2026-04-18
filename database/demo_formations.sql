-- ============================================================
--  SeneLearn Elite — Données de démo : Formateurs + Formations
-- ============================================================
USE senelearn;

-- ─── Catégories manquantes ────────────────────────────────────
INSERT IGNORE INTO categorie_formation (Libelle) VALUES
  ('Droit'),
  ('Sciences'),
  ('Langues'),
  ('Autre');

-- ─── Formateurs ──────────────────────────────────────────────
INSERT INTO formateur (Univ_ID, nom, prenom, email, mot_de_passe, bio) VALUES
(1, 'Diallo',  'Moussa',   'm.diallo@ucad.edu.sn',   '$2y$12$demo', 'Professeur en IA et Machine Learning à l\'UCAD. 10 ans d\'expérience en deep learning.'),
(1, 'Ndiaye',  'Fatou',    'f.ndiaye@ucad.edu.sn',   '$2y$12$demo', 'Experte en développement web fullstack. Ancienne ingénieure chez Orange Sénégal.'),
(2, 'Sow',     'Ibrahima', 'ibrahima.sow@ugb.edu.sn',       '$2y$12$demo', 'Docteur en Sciences de Gestion. Consultant en management pour des entreprises africaines.'),
(2, 'Ba',      'Mariama',  'm.ba@ugb.edu.sn',         '$2y$12$demo', 'Spécialiste en santé publique et épidémiologie. Chercheuse à l\'UGB.'),
(3, 'Badji',   'Ousmane',  'o.badji@uniz.edu.sn',    '$2y$12$demo', 'Expert-comptable et enseignant en finance d\'entreprise à Ziguinchor.'),
(4, 'Cissé',   'Aïssatou', 'a.cisse@univ-thies.sn',  '$2y$12$demo', 'Docteure en Droit public. Spécialiste du droit OHADA et droit des affaires africain.'),
(1, 'Mbaye',   'Cheikh',   'c.mbaye@ucad.edu.sn',    '$2y$12$demo', 'Linguiste et traducteur. Enseigne le français, l\'anglais et le wolof à l\'UCAD.'),
(4, 'Diop',    'Rokhaya',  'r.diop@univ-thies.sn',   '$2y$12$demo', 'Enseignante-chercheuse en intelligence artificielle et traitement du langage naturel.');

-- ─── Récupération des IDs catégories ─────────────────────────
-- IA=1, DevWeb=2, Management=3, Santé=4, Finance=5, Droit=6, Sciences=7, Langues=8

-- ─── Formations ──────────────────────────────────────────────
INSERT INTO formation (Univ_ID, Formateur_ID, Categorie_ID, Libelle, Duree_Formation, contenu_detaille, prix, statut) VALUES

-- Intelligence Artificielle
(1, 1, 1, 'Introduction au Machine Learning avec Python',       '32h',
 'Maîtrisez les fondamentaux du ML : régression, classification, clustering. Projets pratiques avec scikit-learn sur des datasets africains.', 0.00, 'publie'),

(4, 8, 1, 'Deep Learning et Réseaux de Neurones',              '48h',
 'Du perceptron aux transformers : TensorFlow et Keras. Applications en vision par ordinateur et NLP.', 15000.00, 'publie'),

(1, 1, 1, 'Traitement du Langage Naturel (Wolof & Français)',  '24h',
 'Première formation NLP adaptée aux langues africaines. Chatbots et analyseurs de sentiment pour le contexte sénégalais.', 12000.00, 'publie'),

-- Développement Web
(1, 2, 2, 'Développement Web Fullstack React & PHP',           '60h',
 'Créez des apps web de A à Z : React 18, PHP 8, MySQL. Portfolio de 3 projets complets.', 0.00, 'publie'),

(1, 2, 2, 'APIs REST avec PHP et Architecture MVC',            '28h',
 'Concevez des APIs REST sécurisées en PHP. Auth JWT, doc Swagger, bonnes pratiques OWASP.', 8000.00, 'publie'),

(2, 3, 2, 'Next.js 14 et le Développement Web Moderne',       '36h',
 'Maîtrisez Next.js 14 : SSR, SSG, App Router, Prisma ORM et déploiement Vercel.', 10000.00, 'publie'),

-- Management
(2, 3, 3, 'Management de Projet Agile et Scrum',               '20h',
 'Méthodes agiles : Scrum, Kanban, sprints, rétrospectives. Préparation à la certification PSM I.', 5000.00, 'publie'),

(2, 3, 3, 'Leadership et Management d\'Équipe en Afrique',     '16h',
 'Compétences de leader dans le contexte culturel africain. Communication, résolution de conflits, motivation.', 0.00, 'publie'),

-- Santé Publique
(2, 4, 4, 'Épidémiologie et Santé Communautaire',              '30h',
 'Investigation épidémiologique, surveillance des maladies, prévention en Afrique subsaharienne.', 0.00, 'publie'),

(2, 4, 4, 'Gestion des Systèmes de Santé en Afrique',         '24h',
 'Organisation, financement et gouvernance sanitaire dans les pays en développement.', 7000.00, 'publie'),

-- Finance
(3, 5, 5, 'Comptabilité Générale SYSCOHADA',                   '40h',
 'Principes comptables SYSCOHADA, états financiers et analyse de performance d\'entreprise.', 0.00, 'publie'),

(3, 5, 5, 'Finance d\'Entreprise et Investissement',           '32h',
 'Évaluation d\'entreprise, financement de projets, gestion du risque dans le contexte UEMOA.', 12000.00, 'publie'),

-- Droit
(4, 6, 6, 'Droit des Affaires OHADA pour Entrepreneurs',       '20h',
 'Créez et gérez votre entreprise : droit des sociétés OHADA, contrats, propriété intellectuelle.', 6000.00, 'publie'),

-- Langues
(1, 7, 8, 'Anglais Professionnel pour le Monde des Affaires',  '24h',
 'Renforcez votre anglais pro : emails, présentations, négociations et entretiens d\'embauche.', 0.00, 'publie'),

(1, 7, 8, 'Français Académique et Rédaction Universitaire',    '18h',
 'Maîtrisez l\'écriture académique : dissertations, rapports, mémoires et communications scientifiques.', 0.00, 'publie');
