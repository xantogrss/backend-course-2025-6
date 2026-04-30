const { program } = require('commander');
const express = require('express');
const fs = require('fs');
const path = require('path');

// 1. Налаштовуємо аргументи командного рядка
program
  .requiredOption('-h, --host <type>', 'адреса сервера')
  .requiredOption('-p, --port <number>', 'порт сервера')
  .requiredOption('-c, --cache <path>', 'шлях до директорії з кешем');

program.parse(process.argv);
const options = program.opts();

// 2. Створюємо папку для кешу, якщо її немає
if (!fs.existsSync(options.cache)) {
    fs.mkdirSync(options.cache, { recursive: true });
}

const app = express();

// Тестовий маршрут, щоб перевірити, чи працює сервер
app.get('/', (req, res) => {
    res.send('Сервіс інвентаризації працює!');
});

// 3. Запускаємо сервер на вказаних хості та порті
app.listen(options.port, options.host, () => {
    console.log(`Сервер запущено на http://${options.host}:${options.port}`);
    console.log(`Папка для кешу: ${path.resolve(options.cache)}`);
});