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
