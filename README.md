# SocketLab — Realtime WebSocket & Socket.io Diagnostic Console

> Day 14 of the 30-Day Dev Tool Challenge. An in-browser WebSocket client, bidirectional frame timeline inspector, heartbeat ping generator, and client code exporter.

![SocketLab Hero](linkedin/snapshots/01_hero_overview.png)

## ✨ Features
- **Universal WebSocket Client**: Connect to any `ws://` / `wss://` endpoint or built-in mock echo server.
- **Bidirectional Frame Timeline**: Realtime visual stream distinguishing incoming and outgoing frames with byte sizes.
- **Automated Heartbeat**: Background ping frame transmitter prevents idle proxy drops.
- **Message Composer & Presets**: Pre-configured templates for Chat, Crypto Ticker subscriptions, and IoT telemetry.
- **Client Code Exporter**:
  - Native Browser WebSocket implementation.
  - Node.js `ws` library client.
  - Socket.io v4 client.
- **Bioluminescent Abyss Theme**: Biolum aqua (`#06b6d4`) and electric mint (`#2dd4bf`) over deep trench (`#031726`).
- **Modular React 19 Architecture**: Decomposed into clean components in `src/components/`.

## 🛠️ Quick Start

### 1. Install & Run Locally
```bash
cd day-14-socketlab
npm run dev
```

### 2. Run Automated Tests
```bash
npm test
```
All 6 unit tests run through Node's native test runner (`node --test tests/*.test.js`).

### 3. Build for Production
```bash
npm run build
```
Generates a minified, tree-shaken static bundle in `dist/` in ~220ms with Vite.

## 📁 Project Structure
```
day-14-socketlab/
├── index.html
├── package.json
├── vite.config.js
├── firebase.json
├── .firebaserc
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── socketEngine.js
│   ├── samplePayloads.js
│   ├── themes.js
│   ├── style.css
│   └── components/
│       ├── Header.jsx
│       ├── ConnectionBar.jsx
│       ├── MessageStreamPanel.jsx
│       ├── MessageComposerPanel.jsx
│       ├── ClientExportModal.jsx
│       └── Toast.jsx
├── tests/
│   └── socketEngine.test.js
└── linkedin/
    ├── POST.md
    └── snapshots/
        ├── 01_hero_overview.png
        ├── 02_core_workflow.png
        ├── 03_feature_deepdive.png
        └── 04_export_results.png
```

## 📜 License
MIT © sgowdavivek <sgowdavivek@gmail.com>
