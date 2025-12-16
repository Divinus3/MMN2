-- Benutzer-Tabelle
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL
);

-- Multimedia-Inhalte-Tabelle
CREATE TABLE multimedia_contents (
    content_id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    url VARCHAR(255) NOT NULL,
    description TEXT,
    author_id INT,
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(user_id)
);

-- Kommentar-Tabelle
CREATE TABLE comments (
    comment_id INT PRIMARY KEY AUTO_INCREMENT,
    content_id INT,
    user_id INT,
    comment_text TEXT,
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (content_id) REFERENCES multimedia_contents(content_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);