-- ============================================================
--  SeneLearn Elite — Table d'authentification unifiée
-- ============================================================
USE senelearn;

-- Table centrale des comptes (tous rôles confondus)
CREATE TABLE IF NOT EXISTS utilisateurs (
  id               INT           PRIMARY KEY AUTO_INCREMENT,
  nom              VARCHAR(80)   NOT NULL,
  prenom           VARCHAR(80)   NOT NULL,
  email            VARCHAR(150)  NOT NULL,
  mot_de_passe_hash VARCHAR(255) NOT NULL,
  role             ENUM('etudiant','formateur','admin_univ') NOT NULL DEFAULT 'etudiant',
  Univ_ID          INT           DEFAULT NULL,
  photo_profil     VARCHAR(255)  DEFAULT NULL,
  est_actif        TINYINT(1)    NOT NULL DEFAULT 1,
  date_creation    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  derniere_connexion DATETIME    DEFAULT NULL,
  UNIQUE KEY uq_email (email),
  INDEX idx_role  (role),
  INDEX idx_univ  (Univ_ID)
  -- FK vers universite ajoutée après senelearn.sql :
  -- FOREIGN KEY (Univ_ID) REFERENCES universite(Univ_ID) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sessions / tokens actifs
CREATE TABLE IF NOT EXISTS sessions (
  id          INT          PRIMARY KEY AUTO_INCREMENT,
  user_id     INT          NOT NULL,
  token_hash  VARCHAR(64)  NOT NULL,
  expire_le   DATETIME     NOT NULL,
  ip          VARCHAR(45)  DEFAULT NULL,
  user_agent  VARCHAR(300) DEFAULT NULL,
  cree_le     DATETIME     DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_token (token_hash),
  FOREIGN KEY (user_id) REFERENCES utilisateurs(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
