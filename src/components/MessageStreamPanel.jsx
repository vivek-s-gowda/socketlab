// day-14-socketlab/src/components/MessageStreamPanel.jsx
import React from 'react';
import { formatMessage } from '../socketEngine.js';

export function MessageStreamPanel({
  messages,
  onClearMessages,
  onCopyMessage,
  onToast
}) {
  return (
    <div className="panel-card">
      <div className="panel-title">
        <span>Frame Stream ({messages.length})</span>
        <button
          type="button"
          className="btn-ghost"
          style={{ fontSize: '0.75rem', color: '#f87171', padding: '0.2rem 0.5rem' }}
          onClick={onClearMessages}
        >
          Clear Stream
        </button>
      </div>

      <div className="message-stream">
        {messages.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            No WebSocket frames recorded. Click Connect and transmit messages.
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`message-bubble ${msg.direction}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: msg.direction === 'incoming' ? 'var(--secondary)' : 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}>
                  {msg.direction === 'incoming' ? '↓ INCOMING' : '↑ OUTGOING'}
                  <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>({msg.size}B)</span>
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.675rem', color: 'var(--text-muted)' }}>
                    {msg.timestamp}
                  </span>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ fontSize: '0.65rem', padding: '0 4px' }}
                    onClick={() => {
                      onCopyMessage(msg.data);
                      onToast('Frame copied to clipboard!');
                    }}
                    title="Copy Frame"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <pre style={{
                fontFamily: 'monospace',
                fontSize: '0.75rem',
                color: 'var(--text)',
                background: '#020e17',
                padding: '0.5rem',
                borderRadius: '6px',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap'
              }}>
                <code>{formatMessage(msg.data)}</code>
              </pre>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MessageStreamPanel;
