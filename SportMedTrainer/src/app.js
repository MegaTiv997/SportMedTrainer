const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const resultRoutes = require('./routes/resultRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'SportMed Trainer API работает', version: '1.0.0' });
});

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/results', resultRoutes);

app.use((req, res) => res.status(404).json({ message: 'Маршрут не найден' }));

module.exports = app;
