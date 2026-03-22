// agrosense/backend/database/db.js
require('dotenv').config({ path: require('path').join(__dirname,'../../.env') });
const sqlite3 = require('sqlite3').verbose();
const path    = require('path');
const DB_PATH = path.join(__dirname, 'agrosense.db');

const db = new sqlite3.Database(DB_PATH, err => {
  if (err) { console.error('❌ DB error:', err.message); process.exit(1); }
  console.log('✅ SQLite conectado:', DB_PATH);
});
db.run('PRAGMA foreign_keys = ON');

function initDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user'
        CHECK(role IN('admin','user')),
        created_at TEXT NOT NULL DEFAULT (datetime('now')), last_login TEXT
      )`, err => { if(err) return reject(err); console.log('📋 Tabela users OK'); });

      db.run(`CREATE TABLE IF NOT EXISTS animals (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tag TEXT NOT NULL UNIQUE, name TEXT, breed TEXT,
        weight REAL, temperature REAL, humidity REAL,
        status TEXT DEFAULT 'normal' CHECK(status IN('normal','alerta','critico')),
        lat REAL, lng REAL, updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`, err => { if(err) return reject(err); console.log('📋 Tabela animals OK'); resolve(); });
    });
  });
}

async function seedAdmin() {
  const bcrypt = require('bcryptjs');
  db.get('SELECT id FROM users WHERE email=?', ['admin@agrosense.dev'], async (err, row) => {
    if (err || row) return;
    const hash = await bcrypt.hash('Admin@2025', 12);
    db.run('INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)',
      ['Administrador','admin@agrosense.dev',hash,'admin'],
      err => { if(!err) console.log('👑 Admin criado: admin@agrosense.dev / Admin@2025'); }
    );
  });
}

module.exports = { db, initDatabase, seedAdmin };
