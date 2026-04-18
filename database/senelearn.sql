-- ============================================================
--  SeneLearn Elite — Schéma MySQL
--  Généré depuis le MCD fourni
-- ============================================================

CREATE DATABASE IF NOT EXISTS senelearn CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE senelearn;

-- ─── Université ──────────────────────────────────────────────
CREATE TABLE universite (
  Univ_ID     INT          PRIMARY KEY AUTO_INCREMENT,
  Nom_Univ    VARCHAR(120) NOT NULL,
  Adresse     VARCHAR(255),
  Lieu        VARCHAR(100),
  Telephone   VARCHAR(20),
  Email       VARCHAR(120) UNIQUE,
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ─── Catégorie Formation ─────────────────────────────────────
CREATE TABLE categorie_formation (
  Categorie_ID  INT         PRIMARY KEY AUTO_INCREMENT,
  Libelle       ENUM(
    'Intelligence Artificielle',
    'Développement Web',
    'Management',
    'Santé Publique',
    'Finance',
    'Droit',
    'Sciences',
    'Langues',
    'Autre'
  ) NOT NULL
) ENGINE=InnoDB;

-- ─── Formateur ───────────────────────────────────────────────
CREATE TABLE formateur (
  Formateur_ID  INT          PRIMARY KEY AUTO_INCREMENT,
  Univ_ID       INT          NOT NULL,
  nom           VARCHAR(80)  NOT NULL,
  prenom        VARCHAR(80)  NOT NULL,
  email         VARCHAR(120) UNIQUE NOT NULL,
  mot_de_passe  VARCHAR(255) NOT NULL,
  photo_profil  VARCHAR(255),
  bio           TEXT,
  created_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (Univ_ID) REFERENCES universite(Univ_ID) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ─── Admin Université ────────────────────────────────────────
CREATE TABLE admin_univ (
  Admin_Univ_ID  INT          PRIMARY KEY AUTO_INCREMENT,
  Univ_ID        INT          NOT NULL,
  Nom            VARCHAR(80)  NOT NULL,
  Prenom         VARCHAR(80)  NOT NULL,
  Email          VARCHAR(120) UNIQUE NOT NULL,
  mot_de_passe   VARCHAR(255) NOT NULL,
  Photo_Profil   VARCHAR(255),
  created_at     TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (Univ_ID) REFERENCES universite(Univ_ID) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Formation ───────────────────────────────────────────────
CREATE TABLE formation (
  Formation_ID      INT            PRIMARY KEY AUTO_INCREMENT,
  Univ_ID           INT            NOT NULL,
  Formateur_ID      INT            NOT NULL,
  Categorie_ID      INT            NOT NULL,
  Libelle           VARCHAR(200)   NOT NULL,
  Duree_Formation   VARCHAR(50)    COMMENT 'Ex: 24h, 3 semaines',
  contenu_detaille  TEXT,
  prix              DECIMAL(10,2)  DEFAULT 0.00,
  image_couverture  VARCHAR(255),
  statut            ENUM('brouillon','publie','archive') DEFAULT 'brouillon',
  created_at        TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (Univ_ID)      REFERENCES universite(Univ_ID)            ON DELETE RESTRICT,
  FOREIGN KEY (Formateur_ID) REFERENCES formateur(Formateur_ID)        ON DELETE RESTRICT,
  FOREIGN KEY (Categorie_ID) REFERENCES categorie_formation(Categorie_ID) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ─── Module ──────────────────────────────────────────────────
CREATE TABLE module (
  Module_ID    INT         PRIMARY KEY AUTO_INCREMENT,
  Formation_ID INT         NOT NULL,
  Titre        VARCHAR(200) NOT NULL,
  indice_Ordre TINYINT     NOT NULL DEFAULT 1,
  Description  TEXT,
  FOREIGN KEY (Formation_ID) REFERENCES formation(Formation_ID) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Leçon ───────────────────────────────────────────────────
CREATE TABLE lecon (
  Lecon_ID      INT         PRIMARY KEY AUTO_INCREMENT,
  Module_ID     INT         NOT NULL,
  Titre_Lecon   VARCHAR(200) NOT NULL,
  Description   TEXT,
  type          ENUM('video','pdf','texte','audio','quiz') DEFAULT 'video',
  URL_Video     VARCHAR(500),
  Indice_Ordre  TINYINT     NOT NULL DEFAULT 1,
  duree_minutes SMALLINT    DEFAULT 0,
  FOREIGN KEY (Module_ID) REFERENCES module(Module_ID) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Quiz ────────────────────────────────────────────────────
CREATE TABLE quiz (
  Quiz_ID       INT         PRIMARY KEY AUTO_INCREMENT,
  Module_ID     INT         NOT NULL UNIQUE,
  Titre_Quiz    VARCHAR(200) NOT NULL,
  Note_minimale TINYINT     NOT NULL DEFAULT 80 COMMENT 'Score min pour débloquer module suivant (0-100)',
  FOREIGN KEY (Module_ID) REFERENCES module(Module_ID) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Question de Quiz ────────────────────────────────────────
CREATE TABLE question_quiz (
  Question_ID  INT  PRIMARY KEY AUTO_INCREMENT,
  Quiz_ID      INT  NOT NULL,
  enonce       TEXT NOT NULL,
  points       TINYINT DEFAULT 1,
  FOREIGN KEY (Quiz_ID) REFERENCES quiz(Quiz_ID) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE reponse_quiz (
  Reponse_ID   INT     PRIMARY KEY AUTO_INCREMENT,
  Question_ID  INT     NOT NULL,
  texte        TEXT    NOT NULL,
  est_correcte BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (Question_ID) REFERENCES question_quiz(Question_ID) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Devoir ──────────────────────────────────────────────────
CREATE TABLE devoir (
  Devoir_ID            INT         PRIMARY KEY AUTO_INCREMENT,
  Module_ID            INT         NOT NULL,
  Titre                VARCHAR(200) NOT NULL,
  Description          TEXT,
  Consigne             TEXT,
  fichier_ressource_url VARCHAR(500),
  date_limite          DATETIME,
  FOREIGN KEY (Module_ID) REFERENCES module(Module_ID) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Examen Final ────────────────────────────────────────────
CREATE TABLE examen_final (
  Exam_ID         INT         PRIMARY KEY AUTO_INCREMENT,
  Formation_ID    INT         NOT NULL UNIQUE,
  titre           VARCHAR(200) NOT NULL,
  Seuil_reussite  TINYINT     NOT NULL DEFAULT 60 COMMENT 'Score min pour obtenir certificat (0-100)',
  duree_minutes   SMALLINT    DEFAULT 120,
  FOREIGN KEY (Formation_ID) REFERENCES formation(Formation_ID) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Étudiant ────────────────────────────────────────────────
CREATE TABLE etudiant (
  Etudiant_ID   INT          PRIMARY KEY AUTO_INCREMENT,
  Univ_ID       INT,
  nom           VARCHAR(80)  NOT NULL,
  prenom        VARCHAR(80)  NOT NULL,
  email         VARCHAR(120) UNIQUE NOT NULL,
  mot_de_passe  VARCHAR(255) NOT NULL,
  photo_profil  VARCHAR(255),
  created_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (Univ_ID) REFERENCES universite(Univ_ID) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ─── Inscription (table pivot centrale) ──────────────────────
CREATE TABLE inscription (
  ID                  INT         PRIMARY KEY AUTO_INCREMENT,
  Etudiant_ID         INT         NOT NULL,
  Formation_ID        INT         NOT NULL,
  date_inscription    DATETIME    DEFAULT CURRENT_TIMESTAMP,
  date_fin_prevue     DATE,
  statut              ENUM('en_cours','termine','abandonne','suspendu') DEFAULT 'en_cours',
  Pourcentage_global  DECIMAL(5,2) DEFAULT 0.00,
  note_examen_final   DECIMAL(5,2),
  UNIQUE KEY uq_inscription (Etudiant_ID, Formation_ID),
  FOREIGN KEY (Etudiant_ID)  REFERENCES etudiant(Etudiant_ID)  ON DELETE CASCADE,
  FOREIGN KEY (Formation_ID) REFERENCES formation(Formation_ID) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Progression par Module ──────────────────────────────────
CREATE TABLE progression (
  Progression_ID   INT         PRIMARY KEY AUTO_INCREMENT,
  inscription_id   INT         NOT NULL,
  Module_ID        INT         NOT NULL,
  Note_Quiz        DECIMAL(5,2) DEFAULT NULL COMMENT 'NULL = quiz pas encore passé',
  tente_le         DATETIME,
  module_valide    BOOLEAN     DEFAULT FALSE,
  UNIQUE KEY uq_progression (inscription_id, Module_ID),
  FOREIGN KEY (inscription_id) REFERENCES inscription(ID)       ON DELETE CASCADE,
  FOREIGN KEY (Module_ID)      REFERENCES module(Module_ID)     ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Soumission de Devoir ────────────────────────────────────
CREATE TABLE soumission_devoir (
  Soumission_ID   INT         PRIMARY KEY AUTO_INCREMENT,
  Devoir_ID       INT         NOT NULL,
  Etudiant_ID     INT         NOT NULL,
  fichier_url     VARCHAR(500),
  note            DECIMAL(5,2),
  commentaire     TEXT,
  soumis_le       DATETIME    DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (Devoir_ID)   REFERENCES devoir(Devoir_ID)       ON DELETE CASCADE,
  FOREIGN KEY (Etudiant_ID) REFERENCES etudiant(Etudiant_ID)   ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Certification ───────────────────────────────────────────
CREATE TABLE certification (
  Certificat_ID  INT         PRIMARY KEY AUTO_INCREMENT,
  Univ_ID        INT         NOT NULL,
  Formation_ID   INT         NOT NULL,
  Etudiant_ID    INT         NOT NULL,
  date_emission  DATETIME    DEFAULT CURRENT_TIMESTAMP,
  url_pdf        VARCHAR(500),
  code_unique    VARCHAR(64) UNIQUE NOT NULL COMMENT 'UUID pour vérification publique',
  UNIQUE KEY uq_certificat (Formation_ID, Etudiant_ID),
  FOREIGN KEY (Univ_ID)      REFERENCES universite(Univ_ID)    ON DELETE RESTRICT,
  FOREIGN KEY (Formation_ID) REFERENCES formation(Formation_ID) ON DELETE CASCADE,
  FOREIGN KEY (Etudiant_ID)  REFERENCES etudiant(Etudiant_ID)  ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Données de démo ─────────────────────────────────────────
INSERT INTO universite (Nom_Univ, Lieu, Email) VALUES
  ('Université Cheikh Anta Diop', 'Dakar',      'contact@ucad.edu.sn'),
  ('Université Gaston Berger',    'Saint-Louis', 'contact@ugb.edu.sn'),
  ('Université de Ziguinchor',    'Ziguinchor',  'contact@uniz.edu.sn'),
  ('Université de Thiès',         'Thiès',       'contact@univ-thies.sn');

INSERT INTO categorie_formation (Libelle) VALUES
  ('Intelligence Artificielle'),
  ('Développement Web'),
  ('Management'),
  ('Santé Publique'),
  ('Finance');
