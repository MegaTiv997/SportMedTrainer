# SportMed Trainer — Backend

Учебный REST API для тренажёра по спортивной медицине. Проект предназначен для обучения и не заменяет медицинскую диагностику или консультацию врача.

## Требования

- Node.js (LTS)
- MySQL 8.x
- Visual Studio Code
- Postman (для проверки API, необязательно)

## Установка на Windows

1. Распакуйте архив.
2. Откройте папку `SportMedTrainer` в VS Code.
3. Откройте терминал VS Code: **Terminal → New Terminal**.
4. Установите зависимости:

   ```bash
   npm install
   ```

5. В корне проекта скопируйте `.env.example` и назовите копию `.env`.
6. Откройте `.env` и укажите свой пароль MySQL в `DB_PASSWORD`. Если пользователь MySQL не `root`, измените `DB_USER`.
7. Откройте MySQL Workbench или консоль MySQL и выполните весь файл `database/database.sql`.
8. Запустите сервер:

   ```bash
   npm run dev
   ```

   Либо `npm start`.

9. Откройте `http://localhost:3000`. Должен появиться ответ `SportMed Trainer API работает`.

## Исправление по замечанию проверяющего: пояснения к вопросам

У каждого вопроса теперь есть поле `explanation` в таблице `questions`. Оно возвращается вместе с заданием (`GET /api/tasks/:id`) и приходит в ответе API после неверного ответа (`POST /api/results`) в поле `explanation`. Текст пояснения также включён в учебный пример в `database/database.sql`.

**Если база уже была создана до обновления проекта**, одного повторного запуска SQL-файла недостаточно: добавьте колонку и заполните пояснение для существующего вопроса в MySQL Workbench:

```sql
USE sportmed_trainer;
ALTER TABLE questions ADD COLUMN explanation TEXT NULL;
UPDATE questions
SET explanation = 'При появлении боли во время нагрузки безопасно прекратить тренировку и организовать оценку состояния квалифицированным специалистом. Продолжение тренировки через боль может усугубить повреждение. Это учебный пример, а не медицинская рекомендация.'
WHERE explanation IS NULL;
```

Для новой установки просто выполните целиком `database/database.sql`.

## API

Базовый адрес: `http://localhost:3000`

| Метод | URL | Назначение |
|---|---|---|
| GET | `/` | Проверка сервера |
| POST | `/api/auth/register` | Регистрация |
| POST | `/api/auth/login` | Вход, получение JWT |
| GET | `/api/tasks` | Список заданий |
| GET | `/api/tasks/:id` | Задание с вопросами и вариантами |
| POST | `/api/results` | Отправить ответ (нужен JWT) |
| GET | `/api/results/my` | Мои результаты (нужен JWT) |

### Примеры запросов

Регистрация — `POST /api/auth/register`, Body → raw → JSON:

```json
{
  "name": "Иван",
  "email": "ivan@example.com",
  "password": "123456"
}
```

Вход — `POST /api/auth/login`:

```json
{
  "email": "ivan@example.com",
  "password": "123456"
}
```

Скопируйте `token` из ответа. Для защищённых запросов добавьте заголовок:

`Authorization: Bearer ВАШ_ТОКЕН`

Получить задание: `GET /api/tasks/1`

Отправить ответ — `POST /api/results`:

```json
{
  "questionId": 1,
  "answerId": 1
}
```

Получить результаты: `GET /api/results/my`

## Структура

- `src/config` — подключение к MySQL.
- `src/controllers` — логика обработки запросов.
- `src/middleware` — проверка JWT.
- `src/routes` — адреса API.
- `database/database.sql` — создание базы, таблиц и учебного задания.
- `.env` — локальные настройки (не публикуйте его в GitHub)."# SportMedTrainer" 
