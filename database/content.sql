-- ============================================================
--  SeneLearn — Contenu pédagogique + table lecon_completee
--  À exécuter APRÈS demo_formations.sql
-- ============================================================
USE senelearn;

-- ─── Table de suivi des leçons ────────────────────────────────
CREATE TABLE IF NOT EXISTS lecon_completee (
  id             INT PRIMARY KEY AUTO_INCREMENT,
  inscription_id INT NOT NULL,
  Lecon_ID       INT NOT NULL,
  completee_le   DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq (inscription_id, Lecon_ID),
  FOREIGN KEY (inscription_id) REFERENCES inscription(ID) ON DELETE CASCADE,
  FOREIGN KEY (Lecon_ID)       REFERENCES lecon(Lecon_ID) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Colonne pour reprendre là où on s'est arrêté
ALTER TABLE inscription
  ADD COLUMN IF NOT EXISTS derniere_lecon_id INT DEFAULT NULL;

-- ─── Variables formations ─────────────────────────────────────
SET @ml_id  = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Machine Learning%' LIMIT 1);
SET @web_id = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%React & PHP%' LIMIT 1);
SET @ag_id  = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Agile%' LIMIT 1);

-- ═══════════════════════════════════════════════════════════════
--  FORMATION 1 : Machine Learning avec Python
-- ═══════════════════════════════════════════════════════════════
INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@ml_id, 'Fondamentaux de Python pour la Data Science',      1, 'Maîtrisez l\'environnement Python : NumPy, Pandas et les structures de données essentielles au ML.'),
(@ml_id, 'Algorithmes de Machine Learning Supervisé',        2, 'Régression, classification, arbres de décision et métriques d\'évaluation avec scikit-learn.'),
(@ml_id, 'Projet Final : Prédiction sur données africaines', 3, 'Construisez un modèle complet de prédiction sur un dataset réel du contexte sénégalais.');

-- Module 1 - Leçons
SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @ml_id AND indice_Ordre = 1 LIMIT 1);
INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Introduction et environnement de travail',
 'Installation d\'Anaconda, Jupyter Notebook et découverte de l\'écosystème Python pour la data science. Vous apprendrez à configurer votre environnement de travail professionnel.',
 'video', 'https://www.youtube.com/embed/vmEHCJofslg', 1, 18),

(@m1, 'Structures de données Python essentielles',
 '<h2>Listes, Dictionnaires et Tuples</h2>
<p>En Python, les structures de données sont au cœur de tout programme efficace. Dans cette leçon, nous explorons les trois structures fondamentales que vous utiliserez quotidiennement en data science.</p>
<h3>Les Listes</h3>
<p>Une liste est une collection <strong>ordonnée et modifiable</strong> d\'éléments. En ML, vous les utiliserez pour stocker des séquences de valeurs.</p>
<pre><code># Exemple : scores de précision d\'un modèle
scores = [0.82, 0.87, 0.91, 0.89, 0.93]
moyenne = sum(scores) / len(scores)
print(f"Précision moyenne : {moyenne:.2%}")</code></pre>
<h3>Les Dictionnaires</h3>
<p>Structure clé-valeur idéale pour stocker les <strong>hyperparamètres</strong> d\'un modèle.</p>
<pre><code>params = {"n_estimators": 100, "max_depth": 5, "learning_rate": 0.1}</code></pre>
<h2>Exercice pratique</h2>
<p>Créez un dictionnaire contenant les résultats de 3 algorithmes différents (régression logistique, SVM, Random Forest) avec leur précision respective sur le dataset Iris.</p>',
 'texte', NULL, 2, 12),

(@m1, 'NumPy et Pandas en pratique',
 'Manipulation de tableaux multidimensionnels avec NumPy et analyse exploratoire avec Pandas. DataFrames, sélection, filtrage et agrégation sur des datasets africains réels.',
 'video', 'https://www.youtube.com/embed/aircAruvnKk', 3, 25);

-- Module 2 - Leçons
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @ml_id AND indice_Ordre = 2 LIMIT 1);
INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m2, 'Régression Linéaire et Polynomiale',
 'La régression linéaire est l\'algorithme de base du Machine Learning supervisé. Découvrez son fonctionnement mathématique et son implémentation avec scikit-learn.',
 'video', 'https://www.youtube.com/embed/NUXdtN1W1FE', 1, 22),

(@m2, 'Classification avec scikit-learn',
 '<h2>Algorithmes de Classification</h2>
<p>La classification consiste à prédire à quelle <strong>catégorie</strong> appartient un exemple. C\'est l\'un des problèmes les plus fréquents en ML appliqué.</p>
<h3>K-Nearest Neighbors (KNN)</h3>
<p>L\'algorithme KNN classe un point en regardant les <em>k</em> voisins les plus proches dans l\'espace des features.</p>
<pre><code>from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
knn = KNeighborsClassifier(n_neighbors=5)
knn.fit(X_train, y_train)
print(f"Précision : {knn.score(X_test, y_test):.2%}")</code></pre>
<h3>Random Forest</h3>
<p>Ensemble de nombreux arbres de décision dont les prédictions sont <strong>agrégées</strong>. Plus robuste et résistant au surapprentissage.</p>
<h2>Cas pratique : Détection de fraude bancaire</h2>
<p>Nous allons construire un classificateur pour détecter les transactions frauduleuses sur un dataset de 284 807 transactions réelles.</p>',
 'texte', NULL, 2, 15),

(@m2, 'Validation et métriques d\'évaluation',
 'Cross-validation, matrice de confusion, précision, rappel et F1-score. Comment choisir la bonne métrique selon votre problème métier.',
 'video', 'https://www.youtube.com/embed/Kdsp6soqA7o', 3, 20);

-- Module 3 - Leçons
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @ml_id AND indice_Ordre = 3 LIMIT 1);
INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m3, 'Exploration du dataset et analyse exploratoire',
 '<h2>Dataset : Rendements agricoles au Sénégal</h2>
<p>Dans ce projet final, nous allons prédire les <strong>rendements de cultures</strong> dans les différentes régions du Sénégal en fonction des données météorologiques et agricoles.</p>
<h3>Chargement des données</h3>
<pre><code>import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

df = pd.read_csv("senegal_agriculture.csv")
print(df.shape)        # (2847, 12)
print(df.describe())   # Statistiques descriptives
df.isnull().sum()      # Valeurs manquantes</code></pre>
<h3>Analyse de la distribution</h3>
<p>La visualisation est cruciale avant toute modélisation. Nous allons examiner la distribution des rendements par région et identifier les corrélations avec les variables météo.</p>
<h2>À faire</h2>
<ol>
<li>Créez un heatmap de corrélation entre toutes les variables numériques</li>
<li>Identifiez les 3 variables les plus corrélées avec le rendement cible</li>
<li>Gérez les valeurs manquantes avec une stratégie appropriée</li>
</ol>',
 'texte', NULL, 1, 10),

(@m3, 'Construction et optimisation du modèle',
 'GridSearchCV pour l\'optimisation des hyperparamètres, pipeline scikit-learn et comparaison de plusieurs algorithmes sur notre dataset agricole sénégalais.',
 'video', 'https://www.youtube.com/embed/jdAoXokZX-U', 2, 30),

(@m3, 'Présentation et déploiement avec Streamlit',
 '<h2>Déployer votre modèle ML en production</h2>
<p><strong>Streamlit</strong> est le framework Python le plus populaire pour créer des applications web de data science sans connaissance en frontend.</p>
<pre><code>import streamlit as st
import pickle

# Charger le modèle entraîné
model = pickle.load(open("model.pkl", "rb"))

st.title("🌾 Prédiction de Rendements Agricoles - Sénégal")
st.write("Renseignez les conditions météorologiques pour prédire le rendement.")

pluviometrie = st.slider("Pluviométrie (mm)", 200, 1500, 600)
temperature  = st.slider("Température moy. (°C)", 20, 40, 28)
superficie   = st.number_input("Superficie (ha)", min_value=1.0, value=10.0)

if st.button("Prédire"):
    pred = model.predict([[pluviometrie, temperature, superficie]])
    st.success(f"Rendement prédit : {pred[0]:.1f} tonnes/ha")</code></pre>
<h2>Félicitations !</h2>
<p>Vous avez complété votre premier projet ML de bout en bout. Vous êtes maintenant capable de construire, évaluer et déployer un modèle de Machine Learning sur des données réelles.</p>',
 'texte', NULL, 3, 15);

-- ═══════════════════════════════════════════════════════════════
--  FORMATION 2 : Développement Web Fullstack React & PHP
-- ═══════════════════════════════════════════════════════════════
INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@web_id, 'HTML, CSS & JavaScript Moderne',       1, 'Les fondations du web : sémantique HTML5, CSS Grid/Flexbox et JavaScript ES6+ avec des projets concrets.'),
(@web_id, 'React 18 — Composants et State',       2, 'Composants fonctionnels, hooks (useState, useEffect, useContext) et gestion d\'état moderne avec React.'),
(@web_id, 'Backend PHP 8 & API REST',             3, 'Architecture MVC, PDO, authentification JWT et construction d\'une API REST complète et sécurisée.');

SET @w1 = (SELECT Module_ID FROM module WHERE Formation_ID = @web_id AND indice_Ordre = 1 LIMIT 1);
INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@w1, 'HTML5 sémantique et accessibilité',
 'Structure sémantique avec header, main, article, section, nav. Accessibilité ARIA et meilleures pratiques pour le référencement SEO.',
 'video', 'https://www.youtube.com/embed/UB1O30fR-EE', 1, 20),

(@w1, 'CSS Grid, Flexbox et Design Responsive',
 '<h2>Maîtriser la mise en page CSS moderne</h2>
<p>CSS Grid et Flexbox sont les deux outils fondamentaux pour créer des mises en page modernes et responsives.</p>
<h3>Flexbox — Mise en page 1D</h3>
<pre><code>.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}</code></pre>
<h3>CSS Grid — Mise en page 2D</h3>
<pre><code>.grille {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}</code></pre>
<h2>Projet : Clone de la page d\'accueil de SeneLearn</h2>
<p>Reproduisez la page d\'accueil de SeneLearn en utilisant exclusivement CSS Grid et Flexbox. Le design doit être responsive sur mobile, tablette et desktop.</p>',
 'texte', NULL, 2, 18),

(@w1, 'JavaScript ES6+ — Async/Await et Fetch API',
 'Arrow functions, destructuring, spread operator, Promises et async/await. Consommation d\'APIs REST avec fetch() et gestion des erreurs.',
 'video', 'https://www.youtube.com/embed/DHvZLI7Db8E', 3, 28);

SET @w2 = (SELECT Module_ID FROM module WHERE Formation_ID = @web_id AND indice_Ordre = 2 LIMIT 1);
INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@w2, 'Introduction à React 18 et JSX',
 'Pourquoi React ? Virtual DOM, JSX, composants fonctionnels. Votre première application React de A à Z.',
 'video', 'https://www.youtube.com/embed/w7ejDZ8SWv8', 1, 35),

(@w2, 'Hooks — useState, useEffect et useContext',
 '<h2>Les Hooks React : le cœur de React moderne</h2>
<p>Les hooks permettent d\'utiliser le state et d\'autres fonctionnalités React dans des <strong>composants fonctionnels</strong>.</p>
<h3>useState — Gestion de l\'état local</h3>
<pre><code>import { useState } from "react";

function Compteur() {
  const [count, setCount] = useState(0);
  return (
    &lt;div&gt;
      &lt;p&gt;Valeur : {count}&lt;/p&gt;
      &lt;button onClick={() => setCount(c => c + 1)}&gt;+1&lt;/button&gt;
    &lt;/div&gt;
  );
}</code></pre>
<h3>useEffect — Effets de bord</h3>
<pre><code>useEffect(() => {
  fetch("/api/formations")
    .then(r => r.json())
    .then(data => setFormations(data));
}, []); // [] = exécute une seule fois au montage</code></pre>
<h3>Règles des Hooks</h3>
<ol>
<li>Appelez les hooks <strong>uniquement au niveau supérieur</strong> (pas dans des boucles ou conditions)</li>
<li>Appelez les hooks <strong>uniquement depuis des composants React</strong> ou des hooks personnalisés</li>
</ol>',
 'texte', NULL, 2, 20),

(@w2, 'React Router et navigation SPA',
 'React Router v6 : BrowserRouter, Routes, useNavigate, useParams et layouts imbriqués pour construire une navigation fluide.',
 'video', 'https://www.youtube.com/embed/59IXY5IDrBA', 3, 22);

SET @w3 = (SELECT Module_ID FROM module WHERE Formation_ID = @web_id AND indice_Ordre = 3 LIMIT 1);
INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@w3, 'PHP 8 OOP et Architecture MVC',
 'Classes, interfaces, traits et design patterns en PHP 8.2. Architecture MVC avec autoloader PSR-4 et séparation des responsabilités.',
 'video', 'https://www.youtube.com/embed/Anz0ArcQ5kI', 1, 30),

(@w3, 'PDO, Requêtes Préparées et Sécurité SQL',
 '<h2>Sécuriser vos requêtes MySQL avec PDO</h2>
<p>Les injections SQL sont l\'une des vulnérabilités les plus dangereuses. PDO avec des requêtes préparées est votre meilleure défense.</p>
<h3>❌ Code DANGEREUX (injection possible)</h3>
<pre><code>$email = $_POST["email"];
$sql = "SELECT * FROM utilisateurs WHERE email = \'$email\'";
// Un attaquant peut injecter : admin@test.com\' OR 1=1 --</code></pre>
<h3>✅ Code SÉCURISÉ avec PDO</h3>
<pre><code>$stmt = $pdo->prepare("SELECT * FROM utilisateurs WHERE email = :email");
$stmt->execute(["email" => $email]);
$user = $stmt->fetch();</code></pre>
<h2>Bonnes pratiques de sécurité</h2>
<ul>
<li>Toujours utiliser des <strong>requêtes préparées</strong></li>
<li>Hacher les mots de passe avec <strong>password_hash()</strong> (bcrypt)</li>
<li>Valider et assainir toutes les entrées utilisateur</li>
<li>Utiliser HTTPS en production</li>
</ul>',
 'texte', NULL, 2, 16),

(@w3, 'Authentification JWT et déploiement',
 'Implémentation complète de l\'authentification avec tokens JWT, refresh tokens et déploiement de votre app sur un serveur Linux VPS.',
 'video', 'https://www.youtube.com/embed/7Q17ubqLfaM', 3, 35);

-- ═══════════════════════════════════════════════════════════════
--  FORMATION 3 : Management de Projet Agile et Scrum
-- ═══════════════════════════════════════════════════════════════
INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@ag_id, 'Introduction à l\'Agilité et au Manifeste Agile', 1, 'Les 4 valeurs et 12 principes du Manifeste Agile. Pourquoi l\'agilité transforme les organisations modernes.'),
(@ag_id, 'Le Framework Scrum en profondeur',               2, 'Rôles, événements et artefacts Scrum. Du Product Backlog au Sprint Review : maîtrisez chaque cérémonie.'),
(@ag_id, 'Mise en pratique et certification PSM I',        3, 'Simulez un sprint complet, gérez les obstacles et préparez-vous à la certification Professional Scrum Master.');

SET @a1 = (SELECT Module_ID FROM module WHERE Formation_ID = @ag_id AND indice_Ordre = 1 LIMIT 1);
INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@a1, 'Pourquoi l\'Agilité ? Histoire et contexte',
 'De Waterfall à Agile : l\'histoire du développement logiciel, les limites des méthodes traditionnelles et l\'émergence du Manifeste Agile en 2001.',
 'video', 'https://www.youtube.com/embed/9TycLR0TqFA', 1, 15),

(@a1, 'Les 4 Valeurs et 12 Principes du Manifeste Agile',
 '<h2>Le Manifeste Agile</h2>
<p>Rédigé en 2001 par 17 experts du développement logiciel, le Manifeste Agile définit <strong>4 valeurs fondamentales</strong> :</p>
<h3>Les 4 Valeurs</h3>
<ol>
<li><strong>Individus et interactions</strong> plutôt que processus et outils</li>
<li><strong>Logiciels fonctionnels</strong> plutôt que documentation exhaustive</li>
<li><strong>Collaboration avec le client</strong> plutôt que négociation contractuelle</li>
<li><strong>Adaptation au changement</strong> plutôt que suivi d\'un plan</li>
</ol>
<blockquote><p>Ce qui est à droite a de la valeur, mais nous valorisons davantage ce qui est à gauche.</p></blockquote>
<h3>Application en contexte africain</h3>
<p>Dans les entreprises africaines, l\'agilité présente des défis spécifiques : communication informelle déjà forte, mais résistance aux changements de processus. La clé est d\'<strong>adapter les pratiques au contexte culturel</strong> plutôt que de les imposer.</p>',
 'texte', NULL, 2, 12),

(@a1, 'Scrum vs Kanban vs SAFe — Choisir son framework',
 'Comparaison des principaux frameworks agiles : Scrum pour les équipes produit, Kanban pour les flux continus, SAFe pour le passage à l\'échelle en entreprise.',
 'video', 'https://www.youtube.com/embed/rIaz-l1Kf8w', 3, 18);

SET @a2 = (SELECT Module_ID FROM module WHERE Formation_ID = @ag_id AND indice_Ordre = 2 LIMIT 1);
INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@a2, 'Les 3 Rôles Scrum : PO, SM et Équipe',
 'Product Owner, Scrum Master et Developers : responsabilités, compétences et dynamiques d\'équipe. Comment éviter les anti-patterns courants.',
 'video', 'https://www.youtube.com/embed/2Vt7Ik8Ublw', 1, 20),

(@a2, 'Sprint Planning, Daily Scrum et Rétrospective',
 '<h2>Les 5 Événements Scrum</h2>
<p>Chaque événement Scrum a une durée maximum (timebox) et un objectif précis.</p>
<h3>Sprint (1-4 semaines)</h3>
<p>Cœur de Scrum. Période fixe durant laquelle l\'équipe produit un incrément potentiellement livrable.</p>
<h3>Sprint Planning (max 8h pour un sprint d\'1 mois)</h3>
<p>L\'équipe répond à deux questions :</p>
<ul>
<li><strong>Quoi ?</strong> Quels éléments du Product Backlog seront livrés ?</li>
<li><strong>Comment ?</strong> Comment l\'équipe va-t-elle accomplir ce travail ?</li>
</ul>
<h3>Daily Scrum (15 minutes)</h3>
<p>Trois questions pour synchroniser l\'équipe :</p>
<ol>
<li>Qu\'ai-je fait hier pour atteindre l\'objectif du sprint ?</li>
<li>Que vais-je faire aujourd\'hui ?</li>
<li>Y a-t-il des obstacles sur mon chemin ?</li>
</ol>
<h3>Rétrospective — L\'amélioration continue</h3>
<p>La rétro est la cérémonie la plus importante pour la maturité d\'une équipe. Utilisez le format <strong>Start/Stop/Continue</strong> pour identifier les actions d\'amélioration.</p>',
 'texte', NULL, 2, 14),

(@a2, 'Product Backlog, User Stories et Definition of Done',
 'Rédiger des User Stories efficaces au format INVEST, estimer avec le Planning Poker et maintenir un backlog prioritisé selon la valeur métier.',
 'video', 'https://www.youtube.com/embed/sLGjB3FUfQ8', 3, 22);

SET @a3 = (SELECT Module_ID FROM module WHERE Formation_ID = @ag_id AND indice_Ordre = 3 LIMIT 1);
INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@a3, 'Simulation de Sprint complet en équipe',
 'Jouez le rôle de Scrum Master dans un sprint simulé : backlog refinement, estimation, gestion des impediments et Sprint Review avec stakeholders.',
 'video', 'https://www.youtube.com/embed/XU0llRltyFM', 1, 25),

(@a3, 'Gestion des obstacles et Scrum à l\'échelle',
 '<h2>Gérer les obstacles comme un vrai Scrum Master</h2>
<p>Le rôle principal du Scrum Master est de <strong>supprimer les obstacles</strong> qui empêchent l\'équipe d\'atteindre l\'objectif du sprint.</p>
<h3>Types d\'obstacles</h3>
<ul>
<li><strong>Techniques</strong> : environnements instables, dettes techniques, problèmes d\'intégration</li>
<li><strong>Organisationnels</strong> : dépendances inter-équipes, manque de ressources, processus bloquants</li>
<li><strong>Humains</strong> : conflits, manque de compétences, résistance au changement</li>
</ul>
<h3>L\'Impediment Backlog</h3>
<p>Maintenez une liste visible de tous les obstacles identifiés, avec leur propriétaire et leur statut de résolution.</p>
<h2>Scrum à l\'Échelle avec SAFe</h2>
<p>Quand plusieurs équipes Scrum travaillent sur le même produit, SAFe (Scaled Agile Framework) propose un cadre de coordination via les <strong>Agile Release Trains (ART)</strong>.</p>',
 'texte', NULL, 2, 16),

(@a3, 'Préparation à la certification PSM I',
 'Questions types de l\'examen PSM I, stratégies de réponse et ressources de révision. Plus de 80% de réussite avec cette méthode de préparation.',
 'video', 'https://www.youtube.com/embed/Z9QbYZh1YXY', 3, 30);
