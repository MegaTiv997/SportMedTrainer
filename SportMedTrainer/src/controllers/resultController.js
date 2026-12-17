const db = require('../config/db');

async function submitAnswer(req, res) {
  try {
    const userId = req.user.id;
    const { questionId, answerId } = req.body;

    if (!questionId || !answerId) {
      return res.status(400).json({ message: 'Укажите questionId и answerId' });
    }

    const [rows] = await db.execute(
      `SELECT q.task_id, q.explanation, a.is_correct
       FROM questions q
       JOIN answers a ON a.question_id = q.id
       WHERE q.id = ? AND a.id = ?`,
      [questionId, answerId]
    );

    if (!rows.length) {
      return res.status(400).json({ message: 'Такой вариант ответа не относится к вопросу' });
    }

    const { task_id: taskId, explanation, is_correct: isCorrect } = rows[0];
    const [saved] = await db.execute(
      'INSERT INTO results (user_id, task_id, question_id, answer_id, is_correct) VALUES (?, ?, ?, ?, ?)',
      [userId, taskId, questionId, answerId, Boolean(isCorrect)]
    );

    res.status(201).json({
      message: 'Ответ сохранён',
      resultId: saved.insertId,
      correct: Boolean(isCorrect),
      feedback: isCorrect ? 'Верно! Хорошая работа.' : 'Ответ неверный. Изучите пояснение к задаче.',
      explanation: isCorrect ? null : explanation
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Не удалось сохранить результат' });
  }
}

async function getMyResults(req, res) {
  try {
    const [rows] = await db.execute(
      `SELECT r.id, t.title AS task_title, q.question_text,
              r.is_correct, r.created_at
       FROM results r
       JOIN tasks t ON t.id = r.task_id
       JOIN questions q ON q.id = r.question_id
       WHERE r.user_id = ?
       ORDER BY r.created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Не удалось получить результаты' });
  }
}

module.exports = { submitAnswer, getMyResults };
