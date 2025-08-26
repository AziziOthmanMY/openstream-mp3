const fs = require('fs');
const path = require('path');
const sqlite = require('better-sqlite3');
const mm = require('music-metadata');
require('dotenv').config();

const db = sqlite('library.db');
db.prepare('CREATE TABLE IF NOT EXISTS tracks (id INTEGER PRIMARY KEY, title TEXT, artist TEXT, album TEXT, path TEXT)').run();

async function scanDir(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      await scanDir(full);
    } else if (f.endsWith('.mp3')) {
      try {
        const metadata = await mm.parseFile(full);
        const title = metadata.common.title || path.basename(full);
        const artist = metadata.common.artist || 'Unknown';
        const album = metadata.common.album || 'Unknown';
        db.prepare('INSERT INTO tracks (title, artist, album, path) VALUES (?, ?, ?, ?)').run(title, artist, album, full);
        console.log('Added:', title);
      } catch (e) {
        console.error('Error reading', full, e.message);
      }
    }
  }
}

(async () => {
  await scanDir(process.env.MEDIA_DIR);
})();