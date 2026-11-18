// day-14-socketlab/src/components/ConnectionBar.jsx
import React from 'react';
import { SAMPLE_SOCKET_URLS } from '../samplePayloads.js';

export function ConnectionBar({
  url,
  onUrlChange,
  isConnected,
  onToggleConnect,
  heartbeatActive,
  onToggleHeartbeat
}) {
  return (
    <div className="connection-bar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '280px' }}>
        <span className={`status-indicator ${isConnected ? 'status-connected' : 'status-disconnected'}`}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: isConnected ? '#2dd4bf' : '#ef4444'
          }} />
          {isConnected ? 'Connected' : 'Disconnected'}
        </span>

        <input
          type="text"
          style={{
            flex: 1,
            background: '#020e17',
            border: '1px solid var(--border)',
            color: 'var(--text)',
            padding: '0.45rem 0.75rem',
            borderRadius: '6px',
            fontFamily: 'monospace',
            fontSize: '0.85rem',
            outline: 'none'
          }}
          value={url}
          onChange={(e) => onUrlChange(e.target.value)}
          placeholder="wss://echo.websocket.org"
        />

        <select
          style={{
            background: 'var(--card)',
            color: 'var(--text-muted)',
            border: '1px solid var(--border)',
            padding: '0.45rem 0.6rem',
            borderRadius: '6px',
            fontSize: '0.8rem',
            outline: 'none'
          }}
          defaultValue=""
          onChange={(e) => {
            if (e.target.value) {
              onUrlChange(e.target.value);
              e.target.value = '';
            }
          }}
        >
          <option value="" disabled>Presets...</option>
          {SAMPLE_SOCKET_URLS.map((u) => (
            <option key={u.url} value={u.url}>
              {u.label}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ fontSize: '0.75rem', padding: '0.35rem 0.65rem' }}
          onClick={onToggleHeartbeat}
          title="Toggle periodic 10s ping frame"
        >
          {heartbeatActive ? '💓 Heartbeat ON' : '🖤 Heartbeat OFF'}
        </button>

        <button
          type="button"
          className={isConnected ? 'btn btn-secondary' : 'btn btn-primary'}
          style={{ minWidth: '100px', justifyContent: 'center' }}
          onClick={onToggleConnect}
        >
          {isConnected ? 'Disconnect' : 'Connect'}
        </button>
      </div>
    </div>
  );
}

export default ConnectionBar;
