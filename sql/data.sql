USE Sport_Club;

INSERT INTO Sports (title) VALUES
('Soccer'),
('NFL'),
('NBA'),
('MLB'),
('NHL'),
('Golf'),
('Poker'),
('RPM'),
('Tennis'),
('Boxing'),
('Olympics'),
('Horse');


-- (ex: bcrypt ou SHA256)
INSERT INTO Users (name, email, password_hash, date_of_birth) VALUES
('Alice Dupont', 'alice.dupont@example.com', '$2y$10$abcdefghijklmnopqrstuv', '1995-08-23'),
('Bob Martin', 'bob.martin@example.com', '$2y$10$bcdefghijklmnopqrstuvw', '1998-11-20'),
('Charlie Durant', 'charlie.durant@example.com', '$2y$10$cdefghijklmnopqrstuvwx', '2000-01-03'),
('Diana Prince', 'diana.prince@example.com', '$2y$10$defghijklmnopqrstuvwxy', '2004-12-12'),
('Ethan Hunt', 'ethan.hunt@example.com', '$2y$10$efghijklmnopqrstuvwxyz', '2003-09-19');

INSERT INTO Favorites (user_id, sport_id) VALUES
(1, 1),
(1, 3),
(2, 2),
(2, 4),
(3, 5),
(4, 3),
(4, 4),
(4, 6),
(5, 1),
(5, 7);