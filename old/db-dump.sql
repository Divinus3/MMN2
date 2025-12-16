-- FDemo-Benutzer-Daten
INSERT INTO users (username, password_hash) VALUES
    ('user1', 'hashedpassword1'),
    ('user2', 'hashedpassword2'),
    ('user3', 'hashedpassword3');

-- Demo-Multimedia-Daten
INSERT INTO multimedia_contents (title, type, description, author_id, visibility) 
VALUES
('Fish on side', 'image', 'A fish lying on its side.', 1, 'public'),
('Fish Mirror', 'image', 'A fish in front of a mirror.', 2, 'private'),
('Fish Pickles', 'image', 'A fish surrounded by pickles.', 3, 'friends'),
('Fish is cooking', 'image', 'A fish cooking in the kitchen.', 1, 'public'),
('Fish is reading', 'image', 'A fish engrossed in a book.', 2, 'private'),
('Sleep like a fish', 'image', 'A fish peacefully sleeping.', 3, 'public'),
('Bathroom with a fish', 'image', 'A fish in the bathroom.', 1, 'friends'),
('Lara and a fish', 'image', 'Lara posing with a fish.', 2, 'public'),
('Anna with a fish', 'image', 'Anna smiling with a fish.', 3, 'private'),
('Ronja and a fish', 'image', 'Ronja holding a fish.', 1, 'public');

-- Demo-Feedback-Daten
INSERT INTO feedback (user_id, content_id, rating, comment) VALUES
    (1, 1, 5, 'Amazing photo!'),
    (2, 1, 4, 'Nice colors!'),
    (3, 2, 5, 'Thrilling adventure!'),
    (1, 3, 4, 'Beautiful melody, I love it!'),
    (2, 3, 3, 'Relaxing piano music.');