require('dotenv').config();
const app = require('./app');
const db = require('./config/db');

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await db.query('SELECT 1');
    console.log('Подключение к MySQL успешно');
    app.listen(PORT, () => console.log(`Сервер запущен: http://localhost:${PORT}`));
  } catch (error) {
    console.error('Не удалось подключиться к MySQL:', error.message);
    process.exit(1);
  }
}

start();
