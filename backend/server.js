const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8082;

// Разрешаем запросы от мобильного приложения и чтение JSON
app.use(cors());
app.use(express.json());

// Файл на сервере, где хранятся пользователи и записи воды
const DB_FILE = path.join(__dirname, 'database.json');

// Вспомогательная функция чтения базы данных
function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ app_users: [], water_drinks: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
}

// Вспомогательная функция сохранения базы данных
function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// 1. GET: Получить пользователей или напитки (с фильтрацией по email)
app.get('/api/:table', (req, res) => {
  const db = readDB();
  const rows = db[req.params.table] || [];
  const { email, password } = req.query;

  let result = rows;
  if (email) {
    const cleanEmail = email.replace('eq.', '');
    result = result.filter((item) => item.email === cleanEmail || item.user_email === cleanEmail);
  }
  if (password) {
    const cleanPass = password.replace('eq.', '');
    result = result.filter((item) => item.password === cleanPass);
  }

  res.json(result.reverse());
});

// 2. POST: Создать нового пользователя (регистрация) или добавить напиток
app.post('/api/:table', (req, res) => {
  const db = readDB();
  const table = req.params.table;
  if (!db[table]) db[table] = [];

  const newRow = {
    id: Date.now(),
    ...req.body,
  };

  db[table].push(newRow);
  writeDB(db);
  res.status(201).json([newRow]);
});

// 3. PATCH: Обновить дневную норму пользователя или запись напитка
app.patch('/api/:table', (req, res) => {
  const db = readDB();
  const table = req.params.table;
  const { id, email } = req.query;

  db[table] = (db[table] || []).map((item) => {
    const matchId = id && String(item.id) === id.replace('eq.', '');
    const matchEmail = email && item.email === email.replace('eq.', '');
    return matchId || matchEmail ? { ...item, ...req.body } : item;
  });

  writeDB(db);
  res.json({ success: true });
});

// 4. DELETE: Удалить запись напитка
app.delete('/api/:table', (req, res) => {
  const db = readDB();
  const table = req.params.table;
  const { id } = req.query;

  if (id) {
    const targetId = id.replace('eq.', '');
    db[table] = (db[table] || []).filter((item) => String(item.id) !== targetId);
  }

  writeDB(db);
  res.json({ deleted: true });
});

// Запускаем сервер на всех сетевых интерфейсах ноутбука (0.0.0.0)
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервер АкваБаланс запущен на порту ${PORT}`);
});