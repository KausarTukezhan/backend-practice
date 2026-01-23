// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const itemRoutes = require('./routes/items');

const app = express();
app.use(cors());
app.use(express.json());

// Порт
const PORT = process.env.PORT || 3000;

// Подключение к MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

// CRUD маршруты для items
app.use('/api/items', itemRoutes);

// Новый маршрут для Practice 12
app.get('/version', (req, res) => {
  res.json({
    version: '1.1',
    updatedAt: '2026-01-18'
  });
});

// Корневой маршрут
app.get('/', (req, res) => {
  res.json({ message: 'Server is running!' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
