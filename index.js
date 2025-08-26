const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const sqlite = require('better-sqlite3');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const db = sqlite('library.db');
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET;

app.use(express.json());

// Auth middleware
function auth(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({error: 'No token'});
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    res.status(401).json({error: 'Invalid token'});
  }
}

// Login
app.post('/api/login', (req, res) => {
  const {username, password} = req.body;
  const row = db.prepare('SELECT * FROM users WHERE username=?').get(username);
  if (!row) return res.status(401).json({error: 'Invalid credentials'});
  if (!bcrypt.compareSync(password, row.password)) return res.status(401).json({error: 'Invalid credentials'});
  const token = jwt.sign({id: row.id, username: row.username}, JWT_SECRET);
  res.json({token});
});

// Get MP3 library
app.get('/api/tracks', auth, (req, res) => {
  const rows = db.prepare('SELECT * FROM tracks').all();
  res.json(rows);
});

// Stream MP3
app.get('/api/stream/:id', auth, (req, res) => {
  const track = db.prepare('SELECT * FROM tracks WHERE id=?').get(req.params.id);
  if (!track) return res.status(404).send('Not found');
  const file = fs.createReadStream(track.path);
  res.setHeader('Content-Type', 'audio/mpeg');
  file.pipe(res);
});

// Static UI
app.use('/', express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => console.log(`OpenStream MP3 server running at http://localhost:${PORT}`));
