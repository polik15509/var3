const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Разрешаем CORS и отдаём статические файлы из папки public
app.use(cors());
app.use(express.static('public'));

// API эндпоинт для получения случайного числа
app.get('/api/random', (req, res) => {
  const randomNumber = Math.floor(Math.random() * 100) + 1;
  res.json({ number: randomNumber });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`✅ Сервер запущен на http://localhost:${PORT}`);
  console.log(`📊 API доступен: http://localhost:${PORT}/api/random`);
  console.log(`🎨 Фронтенд: http://localhost:${PORT}`);
});