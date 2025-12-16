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
    description TEXT,
    author_id INT, -- Fremdschlüssel
    visibility ENUM('public', 'logged_in', 'author_only') DEFAULT 'public',
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(user_id)
);

-- Feedback-Tabelle
CREATE TABLE feedback (
    feedback_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT, -- Fremdschlüssel
    content_id INT, -- Fremdschlüssel
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (content_id) REFERENCES multimedia_contents(content_id)
);

