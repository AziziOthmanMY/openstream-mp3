# OpenStream MP3

A lightweight self-hosted music server for MP3 collections.  
It scans your library, saves track metadata in SQLite, and serves it over a simple web UI with login and playback.

## Features
- 🎵 Scan folders for `.mp3` files and extract metadata (title, artist, album)  
- 🔐 User authentication (admin seeded via `.env`)  
- 📂 SQLite library storage  
- 📡 Stream MP3s through a browser with a built-in player  
- 🌐 Minimal web interface (HTML + JavaScript)

## Quick Start

### 1. Clone and install
```bash
git clone https://github.com/<your-username>/openstream-mp3.git
cd openstream-mp3/server
npm install
```

### 2. Configure
Copy the example env file and adjust values:
```bash
cp .env.example .env
```

Edit `.env` to point `MEDIA_DIR` to your MP3 folder.

### 3. Create admin user
```bash
npm run seed:admin
```

### 4. Scan your music
```bash
npm run scan
```

### 5. Start the server
```bash
npm start
```

Open: [http://localhost:4000](http://localhost:4000)

## Default Login
- **Username:** `admin`  
- **Password:** `admin123`  
(You can change these in `.env` before seeding.)

## Roadmap
- Album art  
- Playlists  
- User roles  
- Mobile-friendly UI  

## License
MIT
