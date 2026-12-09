require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/varieties', require('./routes/varieties'));

app.use('/api', (req, res) => res.status(404).json({ error: 'Маршрут не знайдено' }));

// Єдиний обробник помилок
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: Object.values(err.errors).map(e => e.message).join('; ') });
  }
  if (err.name === 'CastError') return res.status(400).json({ error: 'Некоректний ідентифікатор' });
  if (err.code === 11000) return res.status(409).json({ error: 'Такий сорт для цієї культури вже існує' });
  console.error(err);
  res.status(500).json({ error: 'Внутрішня помилка сервера' });
});

const PORT = process.env.PORT || 3000;
const URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/plant_varieties';

mongoose.connect(URI)
  .then(() => app.listen(PORT, () => console.log(`http://localhost:${PORT}`)))
  .catch(err => { console.error('MongoDB:', err.message); process.exit(1); });
