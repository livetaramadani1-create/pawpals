-- Pawpals - skema relacionale e projektuar
-- Kërkon MySQL 8.0.16+ për zbatimin e kufizimeve CHECK.

CREATE DATABASE IF NOT EXISTS pawpals_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE pawpals_db;

CREATE TABLE IF NOT EXISTS Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(25) NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'visitor',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_users_role
      CHECK (role IN ('visitor', 'shelter_staff', 'admin'))
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS Animals (
    animal_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    species VARCHAR(10) NOT NULL,
    age_years SMALLINT UNSIGNED NOT NULL,
    sex VARCHAR(10) NOT NULL DEFAULT 'unknown',
    status VARCHAR(20) NOT NULL DEFAULT 'available',
    description VARCHAR(500) NULL,
    photo_url VARCHAR(500) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_animals_species
      CHECK (species IN ('Dog', 'Cat')),
    CONSTRAINT chk_animals_age
      CHECK (age_years BETWEEN 0 AND 30),
    CONSTRAINT chk_animals_sex
      CHECK (sex IN ('unknown', 'female', 'male')),
    CONSTRAINT chk_animals_status
      CHECK (status IN ('available', 'reserved', 'adopted'))
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS Adoption_Requests (
    request_id INT AUTO_INCREMENT PRIMARY KEY,
    animal_id INT NOT NULL,
    user_id INT NOT NULL,
    message VARCHAR(1000) NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_requests_status
      CHECK (status IN ('pending', 'approved', 'rejected')),
    CONSTRAINT fk_requests_animal
      FOREIGN KEY (animal_id) REFERENCES Animals(animal_id)
      ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_requests_user
      FOREIGN KEY (user_id) REFERENCES Users(user_id)
      ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS Favorites (
    user_id INT NOT NULL,
    animal_id INT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, animal_id),
    CONSTRAINT fk_favorites_user
      FOREIGN KEY (user_id) REFERENCES Users(user_id)
      ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_favorites_animal
      FOREIGN KEY (animal_id) REFERENCES Animals(animal_id)
      ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;
