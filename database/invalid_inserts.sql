-- Dy prova të futjeve të gabuara.
-- Ekzekuto schema.sql dhe seed.sql së pari.
-- Ekzekuto secilën komandë veçmas: pritet të dështojë me gabim.
USE pawpals_db;

-- TEST 1: FOREIGN KEY i pavlefshëm.
-- user_id 9999 nuk ekziston te Users; pritet gabim FK (zakonisht MySQL 1452).
INSERT INTO Favorites (user_id, animal_id) VALUES (9999, 1);

-- TEST 2: Shkelje e CHECK.
-- Species 'Dragon' nuk lejohet; pritet gabim CHECK (zakonisht MySQL 3819).
INSERT INTO Animals (name, species, age_years, status)
VALUES ('Test Gabim', 'Dragon', 2, 'available');
