CREATE DATABASE IF NOT EXISTS sportmed_trainer
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sportmed_trainer;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  difficulty ENUM('easy', 'medium', 'hard') DEFAULT 'easy',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  task_id INT NOT NULL,
  question_text TEXT NOT NULL,
  explanation TEXT NOT NULL,
  FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS answers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question_id INT NOT NULL,
  answer_text TEXT NOT NULL,
  is_correct BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  task_id INT NOT NULL,
  question_id INT NOT NULL,
  answer_id INT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
  FOREIGN KEY (answer_id) REFERENCES answers(id) ON DELETE CASCADE
);

-- Учебный пример. Это не медицинская рекомендация.
INSERT INTO tasks (title, description, category, difficulty)
SELECT 'Боль в колене после тренировки',
       'Спортсмен сообщает о боли в колене после нагрузки. В рамках учебного сценария выберите наиболее безопасный первый шаг.',
       'Травмы опорно-двигательного аппарата', 'easy'
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Боль в колене после тренировки');

INSERT INTO questions (task_id, question_text, explanation)
SELECT t.id,
       'Какое действие наиболее разумно предпринять в учебном сценарии?',
       'При появлении боли во время физической нагрузки безопасный первый шаг — прекратить нагрузку и организовать оценку состояния квалифицированным специалистом. Продолжение тренировки через боль может усугубить повреждение. Этот сценарий учебный и не заменяет медицинскую консультацию.'
FROM tasks t
WHERE t.title = 'Боль в колене после тренировки'
AND NOT EXISTS (SELECT 1 FROM questions q WHERE q.task_id = t.id);

INSERT INTO answers (question_id, answer_text, is_correct)
SELECT q.id, 'Прекратить нагрузку и организовать оценку состояния квалифицированным специалистом', TRUE
FROM questions q
JOIN tasks t ON t.id = q.task_id
WHERE t.title = 'Боль в колене после тренировки'
AND NOT EXISTS (SELECT 1 FROM answers a WHERE a.question_id = q.id);

INSERT INTO answers (question_id, answer_text, is_correct)
SELECT q.id, 'Продолжить тренировку через боль', FALSE
FROM questions q
JOIN tasks t ON t.id = q.task_id
WHERE t.title = 'Боль в колене после тренировки'
AND NOT EXISTS (SELECT 1 FROM answers a WHERE a.question_id = q.id AND a.answer_text = 'Продолжить тренировку через боль');

