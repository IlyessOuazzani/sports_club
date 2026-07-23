USE Sport_Club;

INSERT INTO Sports (title, description) VALUES
('Soccer', 'Premier League, LaLiga, Ligue 1, Champions League'),
('NFL', 'National Football League, Super Bowl and Playoffs'),
('NBA', 'NBA and international competitions'),
('MLB', 'Major League Baseball, World Series and MLB Playoffs'),
('NHL', 'National Hockey League and Stanley Cup Playoffs'),
('Golf', 'PGA Tour, The Masters, US Open, Ryder Cup'),
('Poker', 'World Series of Poker (WSOP), WPT and major events'),
('RPM', 'Formula 1, NASCAR, MotoGP, IndyCar'),
('Tennis', 'ATP, WTA and Grand Slams'),
('Boxing', 'World Title Fights, WBC, WBA, IBF and WBO'),
('Olympics', 'Summer and Winter Olympic Games'),
('Horse', 'Triple Crown, Kentucky Derby, Breeders Cup');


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