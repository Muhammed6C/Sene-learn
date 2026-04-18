-- ============================================================
--  SeneLearn — Quiz, Questions, Réponses, Résultats, Certificats
--  À exécuter APRÈS content.sql
-- ============================================================
USE senelearn;

-- ─── Les tables quiz, question, reponse, quiz_resultat, certification ────────
-- ─── sont déjà créées par senelearn.sql — on insère seulement les données ────

-- ─── Quiz 1 : Module Python (ML formation) ────────────────────

SET @m1_id = (
  SELECT m.Module_ID FROM module m
  JOIN formation f ON f.Formation_ID = m.Formation_ID
  WHERE f.Libelle LIKE '%Machine Learning%' AND m.indice_Ordre = 1
  LIMIT 1
);

INSERT INTO quiz (Module_ID, Titre_Quiz, Note_minimale) VALUES
(@m1_id, 'Quiz : Fondamentaux Python pour la Data Science', 80);

SET @qz = LAST_INSERT_ID();

-- Question 1
INSERT INTO question (quiz_id, texte, points, ordre) VALUES
(@qz, 'Quelle bibliothèque Python est principalement utilisée pour la manipulation de données tabulaires ?', 1, 1);
SET @q1 = LAST_INSERT_ID();
INSERT INTO reponse (question_id, texte, est_correcte) VALUES
(@q1, 'NumPy',      0),
(@q1, 'Pandas',     1),
(@q1, 'Matplotlib', 0),
(@q1, 'SciPy',      0);

-- Question 2
INSERT INTO question (quiz_id, texte, points, ordre) VALUES
(@qz, 'Quelle est la structure de données fondamentale de NumPy ?', 1, 2);
SET @q2 = LAST_INSERT_ID();
INSERT INTO reponse (question_id, texte, est_correcte) VALUES
(@q2, 'DataFrame',                        0),
(@q2, 'Series',                           0),
(@q2, 'ndarray (tableau N-dimensionnel)', 1),
(@q2, 'Dictionary',                       0);

-- Question 3
INSERT INTO question (quiz_id, texte, points, ordre) VALUES
(@qz, 'Quelle méthode Pandas affiche les premières lignes d\'un DataFrame ?', 1, 3);
SET @q3 = LAST_INSERT_ID();
INSERT INTO reponse (question_id, texte, est_correcte) VALUES
(@q3, 'df.top()',   0),
(@q3, 'df.first()', 0),
(@q3, 'df.head()',  1),
(@q3, 'df.show()',  0);

-- Question 4
INSERT INTO question (quiz_id, texte, points, ordre) VALUES
(@qz, 'Que fait `df.dropna()` dans Pandas ?', 1, 4);
SET @q4 = LAST_INSERT_ID();
INSERT INTO reponse (question_id, texte, est_correcte) VALUES
(@q4, 'Supprime les colonnes dupliquées',                      0),
(@q4, 'Supprime les lignes contenant des valeurs manquantes',  1),
(@q4, 'Trie le DataFrame par ordre alphabétique',              0),
(@q4, 'Normalise les valeurs numériques',                      0);

-- Question 5
INSERT INTO question (quiz_id, texte, points, ordre) VALUES
(@qz, 'Quelles bibliothèques Python sont couramment utilisées pour la visualisation de données ?', 1, 5);
SET @q5 = LAST_INSERT_ID();
INSERT INTO reponse (question_id, texte, est_correcte) VALUES
(@q5, 'Matplotlib et Seaborn', 1),
(@q5, 'Pandas uniquement',     0),
(@q5, 'NumPy uniquement',      0),
(@q5, 'Scikit-learn',          0);

-- ─── Quiz 2 : Module React Bases (Web Dev formation) ──────────

SET @mweb1_id = (
  SELECT m.Module_ID FROM module m
  JOIN formation f ON f.Formation_ID = m.Formation_ID
  WHERE f.Libelle LIKE '%React & PHP%' AND m.indice_Ordre = 1
  LIMIT 1
);

INSERT INTO quiz (Module_ID, Titre_Quiz, Note_minimale) VALUES
(@mweb1_id, 'Quiz : Bases de React 18', 80);

SET @qz2 = LAST_INSERT_ID();

INSERT INTO question (quiz_id, texte, points, ordre) VALUES
(@qz2, 'Quelle est la commande pour créer un projet React avec Vite ?', 1, 1);
SET @qw1 = LAST_INSERT_ID();
INSERT INTO reponse (question_id, texte, est_correcte) VALUES
(@qw1, 'npx create-react-app mon-app',          0),
(@qw1, 'npm create vite@latest mon-app',        1),
(@qw1, 'npm install react',                     0),
(@qw1, 'yarn react new mon-app',                0);

INSERT INTO question (quiz_id, texte, points, ordre) VALUES
(@qz2, 'Quel hook React est utilisé pour gérer un état local dans un composant fonctionnel ?', 1, 2);
SET @qw2 = LAST_INSERT_ID();
INSERT INTO reponse (question_id, texte, est_correcte) VALUES
(@qw2, 'useEffect',   0),
(@qw2, 'useContext',  0),
(@qw2, 'useState',    1),
(@qw2, 'useReducer',  0);

INSERT INTO question (quiz_id, texte, points, ordre) VALUES
(@qz2, 'Quelle est la bonne façon de passer des données d\'un composant parent à un composant enfant en React ?', 1, 3);
SET @qw3 = LAST_INSERT_ID();
INSERT INTO reponse (question_id, texte, est_correcte) VALUES
(@qw3, 'Via le state global uniquement',    0),
(@qw3, 'Via les props',                     1),
(@qw3, 'Via localStorage',                  0),
(@qw3, 'Via une variable globale',          0);

INSERT INTO question (quiz_id, texte, points, ordre) VALUES
(@qz2, 'Que fait le hook `useEffect` avec un tableau de dépendances vide `[]` ?', 1, 4);
SET @qw4 = LAST_INSERT_ID();
INSERT INTO reponse (question_id, texte, est_correcte) VALUES
(@qw4, 'S\'exécute à chaque re-render',                0),
(@qw4, 'Ne s\'exécute jamais',                         0),
(@qw4, 'S\'exécute une seule fois au montage',         1),
(@qw4, 'S\'exécute uniquement lors du démontage',      0);

INSERT INTO question (quiz_id, texte, points, ordre) VALUES
(@qz2, 'Comment conditionner le rendu d\'un élément en JSX ?', 1, 5);
SET @qw5 = LAST_INSERT_ID();
INSERT INTO reponse (question_id, texte, est_correcte) VALUES
(@qw5, 'if(condition) return <Component />',     0),
(@qw5, '{condition && <Component />}',           1),
(@qw5, '<if condition={true}>...</if>',          0),
(@qw5, 'render(condition, <Component />)',       0);
