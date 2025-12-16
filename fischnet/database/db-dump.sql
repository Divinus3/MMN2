-- FDemo-Benutzer-Daten
INSERT INTO users (username, password_hash) VALUES
    ('user1', 'hashedpassword1'),
    ('user2', 'hashedpassword2'),
    ('user3', 'hashedpassword3');

-- Demo-Multimedia-Daten
INSERT INTO multimedia_contents (title, type, url, description, author_id) VALUES
('Fish on side', 'image', 'images/fishmirror.jpg', 'A fish lying on its side.', 1),
('Fish Mirror', 'image', 'images/fishonside.jpg', 'A fish in front of a mirror.', 2),
('Fish Pickles', 'image', 'images/fishpickles.jpg', 'A fish surrounded by pickles.', 3),
('Fish is cooking', 'image', 'images/fishcooking.jpg', 'A fish cooking in the kitchen.', 1),
('Fish is reading', 'image', 'images/fishreading.jpg', 'A fish engrossed in a book.', 2),
('Sleep like a fish', 'image', 'images/fishsleeping.jpg', 'A fish peacefully sleeping.', 3),
('Bathroom with a fish', 'image', 'images/fishbathroom.jpg', 'A fish in the bathroom.', 1),
('Lara and a fish', 'image', 'images/fishlara.jpg', 'Lara posing with a fish.', 2),
('Anna with a fish', 'image', 'images/fishanna.jpg', 'Anna smiling with a fish.', 3),
('Ronja and a fish', 'image', 'images/ronjafish.jpg', 'Ronja holding a fish.', 1);

-- Demo-Feedback-Daten
INSERT INTO comments (user_id, content_id, comment_text) VALUES
    (1, 1, 'Amazing photo!'),
    (2, 1, 'Nice colors!'),
    (3, 2, 'Thrilling adventure!'),
    (1, 3, 'Beautiful melody, I love it!'),
    (2, 3, 'Relaxing piano music.');