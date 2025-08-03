const sqlite3 = require('sqlite3')
const { open } = require('sqlite');
const path = require('path');

let db;

async function initDB() {

  db = await open({
    filename: path.join(__dirname, 'todo_app.db'),
    driver: sqlite3.Database,
  });

  // Create tables if they don't exist
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  console.log('SQLite database initialized');
}

async function addUser(username) {
  const result = await db.run('INSERT INTO users (username) VALUES (?)', username);
  return { id: result.lastID, username };
}

async function getUserByUsername(username) {
  return db.get('SELECT * FROM users WHERE username = ?', username);
}

async function getTodos(userId) {
  return db.all('SELECT * FROM todos WHERE user_id = ?', userId);
}

async function addTodo(userId, title) {
  const result = await db.run(
    'INSERT INTO todos (user_id, title, completed) VALUES (?, ?, ?)',
    userId,
    title,
    0
  );
  return { id: result.lastID, user_id: userId, title, completed: 0 };
}

module.exports = {
  initDB,
  addUser,
  getUserByUsername,
  getTodos,
  addTodo,
};
