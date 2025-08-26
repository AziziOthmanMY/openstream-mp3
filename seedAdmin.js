const sqlite = require('better-sqlite3');
const bcrypt = require('bcrypt');
require('dotenv').config();

const db = sqlite('library.db');
db.prepare('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, username TEXT, password TEXT)').run();

const username = process.env.ADMIN_USER || 'admin';
const password = bcrypt.hashSync(process.env.ADMIN_PASS || 'admin123', 10);

db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run(username, password);
console.log('Admin user created:', username);
