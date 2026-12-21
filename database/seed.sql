-- Të dhëna demonstrimi: 5 rreshta për secilën tabelë.
-- Ekzekuto schema.sql para këtij skedari.
USE pawpals_db;

INSERT INTO Users (user_id, full_name, email, phone, role) VALUES
(1, 'Arta Demo', 'arta.demo@example.com', '044000001', 'admin'),
(2, 'Beni Demo', 'beni.demo@example.com', '044000002', 'shelter_staff'),
(3, 'Drita Test', 'drita.test@example.com', '044000003', 'visitor'),
(4, 'Erion Test', 'erion.test@example.com', '044000004', 'visitor'),
(5, 'Flora Test', 'flora.test@example.com', '044000005', 'visitor');

INSERT INTO Animals (animal_id, name, species, age_years, sex, status, description, photo_url) VALUES
(1, 'Max', 'Dog', 2, 'male', 'available', 'Qen miqësor dhe energjik.', NULL),
(2, 'Mjalt', 'Cat', 1, 'female', 'available', 'Mace e qetë dhe e dashur.', NULL),
(3, 'Milo', 'Dog', 3, 'male', 'available', 'Qen lozonjar.', NULL),
(4, 'Mochi', 'Cat', 2, 'female', 'available', 'Mace kurioze.', NULL),
(5, 'Loki', 'Dog', 4, 'male', 'reserved', 'Kafshë demonstrimi për testim.', NULL);

INSERT INTO Adoption_Requests (request_id, animal_id, user_id, message, status) VALUES
(1, 1, 3, 'Do të dëshiroja të mësoja më shumë për Max.', 'pending'),
(2, 2, 4, 'Jam i interesuar për adoptimin e Mjalt.', 'pending'),
(3, 3, 5, 'Kam përvojë me qen.', 'approved'),
(4, 4, 3, 'A mund të caktojmë një takim?', 'rejected'),
(5, 5, 4, 'Kërkesë demonstrimi.', 'pending');

INSERT INTO Favorites (user_id, animal_id) VALUES
(3, 1),
(3, 2),
(4, 2),
(4, 4),
(5, 3);
