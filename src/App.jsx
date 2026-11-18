// day-14-socketlab/src/App.jsx
import React, { useState, useEffect } from 'react';
import { THEMES, DEFAULT_THEME_ID } from './themes.js';
import { getMessageSize } from './socketEngine.js';

import { Header } from './components/Header.jsx';
import { ConnectionBar } from './components/ConnectionBar.jsx';
import { MessageStreamPanel } from './components/MessageStreamPanel.jsx';
import { MessageComposerPanel } from './components/MessageComposerPanel.jsx';
import { ClientExportModal } from './components/ClientExportModal.jsx';
import { Toast } from './components/Toast.jsx';

export function App() {
  const [themeId, setThemeId] = useState(DEFAULT_THEME_ID);
  const [url, setUrl] = useState('wss://mock.socketlab.internal/echo');
  const [isConnected, setIsConnected] = useState(true);
  const [heartbeatActive, setHeartbeatActive] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      direction: 'incoming',
      data: JSON.stringify({ event: 'system:ready', serverTime: new Date().toISOString(), protocol: 'WSS' }, null, 2),
      size: 98,
      timestamp: '11:42:01'
    },
    {
      id: 'm2',
      direction: 'outgoing',
      data: JSON.stringify({ action: 'subscribe', topic: 'crypto.btc_usd.trades' }, null, 2),
      size: 64,
      timestamp: '11:42:05'
    },
    {
      id: 'm3',
      direction: 'incoming',
      data: JSON.stringify({ topic: 'crypto.btc_usd.trades', price: 92450.50, volume: 1.42, side: 'buy' }, null, 2),
      size: 112,
      timestamp: '11:42:06'
    }
  ]);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Apply Theme CSS variables
  useEffect(() => {
    const theme = THEMES[themeId] || THEMES[DEFAULT_THEME_ID];
    const root = document.documentElement;
    root.style.setProperty('--primary', theme.colors.primary);
    root.style.setProperty('--secondary', theme.colors.secondary);
    root.style.setProperty('--accent', theme.colors.accent);
    root.style.setProperty('--bg', theme.colors.bg);
    root.style.setProperty('--card', theme.colors.card);
    root.style.setProperty('--card-hover', theme.colors.cardHover);
    root.style.setProperty('--border', theme.colors.border);
    root.style.setProperty('--text', theme.colors.text);
    root.style.setProperty('--text-muted', theme.colors.textMuted);
    root.style.setProperty('--badge', theme.colors.badge);
    root.style.setProperty('--glow', theme.colors.glow);
  }, [themeId]);

  // Handle URL hash changes for snapshot capture
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#workflow') {
        setIsConnected(true);
        setIsExportModalOpen(false);
      } else if (hash === '#deepdive') {
        setHeartbeatActive(true);
        setIsExportModalOpen(false);
      } else if (hash === '#export') {
        setIsExportModalOpen(true);
      } else if (hash === '#overview' || !hash) {
        setIsExportModalOpen(false);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const addToast = (message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const handleToggleConnect = () => {
    if (isConnected) {
      setIsConnected(false);
      setHeartbeatActive(false);
      addToast('WebSocket disconnected');
    } else {
      setIsConnected(true);
      addToast(`Connected to ${url}`);
    }
  };

  const handleSendMessage = (data) => {
    const now = new Date().toLocaleTimeString();
    const size = getMessageSize(data);
    const outMsg = {
      id: `m-out-${Date.now()}`,
      direction: 'outgoing',
      data,
      size,
      timestamp: now
    };

    setMessages((prev) => [...prev, outMsg]);
    addToast('Frame transmitted');

    // Simulate echo response
    setTimeout(() => {
      const echoMsg = {
        id: `m-echo-${Date.now()}`,
        direction: 'incoming',
        data,
        size,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages((prev) => [...prev, echoMsg]);
    }, 80);
  };

  return (
    <div className="app-container">
      <Header
        activeTheme={themeId}
        onThemeChange={setThemeId}
        onOpenExportModal={() => setIsExportModalOpen(true)}
      />

      <main className="main-content">
        <ConnectionBar
          url={url}
          onUrlChange={setUrl}
          isConnected={isConnected}
          onToggleConnect={handleToggleConnect}
          heartbeatActive={heartbeatActive}
          onToggleHeartbeat={() => {
            setHeartbeatActive(!heartbeatActive);
            addToast(heartbeatActive ? 'Heartbeat disabled' : 'Heartbeat enabled (10s ping)');
          }}
        />

        <div className="socket-grid">
          <MessageStreamPanel
            messages={messages}
            onClearMessages={() => { setMessages([]); addToast('Message stream cleared'); }}
            onCopyMessage={(txt) => navigator.clipboard.writeText(txt)}
            onToast={addToast}
          />

          <MessageComposerPanel
            onSendMessage={handleSendMessage}
            isConnected={isConnected}
            onToast={addToast}
          />
        </div>
      </main>

      <ClientExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        url={url}
        onToast={addToast}
      />

      <Toast toasts={toasts} />
    </div>
  );
}

export default App;
