const db = require('../config/db');

async function getTasks(req, res) {
  try {
    const [tasks] = await db.execute(
      'SELECT id, title, description, category, difficulty FROM tasks ORDER BY id'
    );
    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Не удалось получить задания' });
  }
}

async function getTaskById(req, res) {
  try {
    const [tasks] = await db.execute(
      'SELECT id, title, description, category, difficulty FROM tasks WHERE id = ?',
      [req.params.id]
    );
    if (!tasks.length) return res.status(404).json({ message: 'Задание не найдено' });

    const [questions] = await db.execute(
      'SELECT id, question_text, explanation FROM questions WHERE task_id = ?',
      [req.params.id]
    );

    for (const question of questions) {
      const [answers] = await db.execute(
        'SELECT id, answer_text FROM answers WHERE question_id = ? ORDER BY id',
        [question.id]
      );
      question.answers = answers;
    }

    res.json({ ...tasks[0], questions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Не удалось получить задание' });
  }
}

module.exports = { getTasks, getTaskById };
