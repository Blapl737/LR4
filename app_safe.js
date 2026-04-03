const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = process.env.PORT || 3000;

const db = new sqlite3.Database(":memory:");

db.serialize(() => {
  db.run("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, password TEXT, is_admin INTEGER)");
  db.run("INSERT INTO users (username, password, is_admin) VALUES ('admin', '0000000', 1)");
  db.run("INSERT INTO users (username, password, is_admin) VALUES ('user1', 'qweqwe', 0)");
  db.run("INSERT INTO users (username, password, is_admin) VALUES ('user2', 'pass123', 0)");
});

app.get("/search", (req, res) => {
  const username = String(req.query.username || "");

  if (!/^[a-zA-Z0-9_]{1,32}$/.test(username)) {
    return res.status(400).send("Недопустимые символы в имени пользователя");
  }

  db.all("SELECT * FROM users WHERE username = ?", [username], (err, rows) => {
    if (err) return res.status(500).send("Ошибка базы данных");
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});