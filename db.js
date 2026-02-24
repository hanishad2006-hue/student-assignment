const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./assignment.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT,
      role TEXT,
      department TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS assignments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      subject TEXT,
      department TEXT,
      created_by INTEGER,
      deadline TEXT,
      max_marks INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id INTEGER,
      assignment_id INTEGER,
      content TEXT,
      marks INTEGER,
      feedback TEXT,
      plagiarism_score INTEGER DEFAULT 0
    )
  `);
});

module.exports = db;