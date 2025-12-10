const express = require('express');
const fs = require('fs');
const app = express();
const port = 5500;

app.use(express.json()); // для парсинга JSON

app.post('/save', (req, res) => {
  const name = req.body.name;

  // сохранение в файл
  fs.writeFile('data.txt', `Имя: ${name}\n`, (err) => {
    if (err) {
      return res.json({ message: 'Ошибка сохранения' });
    }
    res.json({ message: 'Данные успешно сохранены' });
  });
});

app.listen(port, () => {
  console.log(`Сервер запущен на порту ${port}`);
});