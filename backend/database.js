// backend/database.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 📂 Chemin vers la base
const dbPath = path.join(__dirname, 'epi.db');

// 🔌 Connexion à la base
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Erreur de connexion à SQLite :', err.message);
  } else {
    console.log('✅ Connecté à la base de données SQLite.');
  }
});

// ✅ Exemple de création de table (si elle n’existe pas)
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS epis (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT,
      stock INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS demandes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      employeId INTEGER,
      epiId INTEGER,
      status TEXT
    )
  `);
});

module.exports = db;


