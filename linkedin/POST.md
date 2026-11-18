# Day 14 of 30: Building a Dev Tool Every Single Day 🚀

Debugging real-time WebSocket connections and streaming data pipelines in browser DevTools is clunky.

Chrome DevTools' Network WS tab doesn't auto-format nested JSON payloads, has no quick frame replay or heartbeat generator, and trying to test connection drops and reconnection backoffs usually requires writing ad-hoc test scripts.

For **Day 14 / 30**, I built **SocketLab** — a WebSocket, SSE & Socket.io real-time diagnostic console and frame workbench built in **React 19** with the deep-ocean **Bioluminescent Abyss** theme (biolum aqua `#06b6d4`, electric mint `#2dd4bf`, and deep trench `#031726`).

Here is what it does:
• 🌐 **Universal WebSocket Connection Manager**: Connect to standard `ws://` / `wss://` endpoints or the built-in mock echo server with live connection state monitoring (`Connected` / `Disconnected`).
• 🌊 **Bidirectional Frame Stream Timeline**: Real-time visual log of incoming (↓ mint) and outgoing (↑ aqua) message frames, complete with timestamp, exact byte size, and formatted JSON indentation.
• 💓 **Automated Heartbeat & Ping Generator**: Prevent gateway timeouts with 1-click recurring heartbeat ping transmissions (10s intervals) and round-trip latency tracking.
• ✍️ **Live Message Composer & Presets**: Rapidly craft and transmit payloads using pre-built templates (Heartbeat Ping, Chat Message, Crypto Orderbook Subscription, IoT Telemetry Frame).
• 💻 **1-Click Client Code Exporter**:
  - **Native Browser WebSocket**: Clean zero-dependency client with reconnection and error handlers.
  - **Node.js `ws` Package**: Ready-to-run backend client script.
  - **Socket.io v4**: Multi-transport client with room subscriptions.
• 🧪 **6/6 Passing Automated Unit Tests**: Comprehensive test suite covering message formatting, byte calculations, close code diagnostics, and client exporters via Node's native test runner (`node --test`).
• 🚀 **Sub-230ms Vite Engine**: Production bundle compiled in 220ms and deployed to Firebase Hosting.

### ⚙️ Architecture & Tech Stack
• **Architecture**: Modular React 19 structure (`Header`, `ConnectionBar`, `MessageStreamPanel`, `MessageComposerPanel`, `ClientExportModal`, `Toast`).
• **Aesthetic**: Bioluminescent Abyss console with instant runtime switching to Cyberpunk Neon, Phosphor Matrix, and Tokyo Night.
• **Zero Day Badges**: Clean commercial-grade presentation.

Check out the 4 snapshots below:
1️⃣ Hero Overview — Connection bar, frame stream timeline & message composer
2️⃣ Core Workflow — Transmitting crypto ticker subscription frames with instant echo
3️⃣ Feature Deepdive — Automated heartbeat ping generator maintaining connection alive
4️⃣ Export Results — 1-click Native Browser, Node ws, and Socket.io client code generator

👉 Realtime engineers: Do you prefer standard native WebSockets for simplicity, or full-featured libraries like Socket.io / PartyKit for your apps?

#buildinpublic #30daychallenge #softwareengineering #webdevelopment #react #javascript #websocket #realtime #networking #socketio #coding
