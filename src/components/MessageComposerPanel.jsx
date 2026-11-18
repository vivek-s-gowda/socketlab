// day-14-socketlab/src/components/MessageComposerPanel.jsx
import React, { useState } from 'react';
import { SAMPLE_PAYLOADS } from '../samplePayloads.js';
import { formatMessage } from '../socketEngine.js';

export function MessageComposerPanel({
  onSendMessage,
  isConnected,
  onToast
}) {
  const [payloadText, setPayloadText] = useState(SAMPLE_PAYLOADS[1].data);

  const handleFormat = () => {
    try {
      const formatted = formatMessage(payloadText);
      setPayloadText(formatted);
      onToast('Formatted JSON');
    } catch {
      onToast('Invalid JSON structure');
    }
  };

  const handleSend = () => {
    if (!payloadText.trim()) {
      onToast('Please enter payload before sending.');
      return;
    }
    onSendMessage(payloadText);
  };

  return (
    <div className="panel-card">
      <div className="panel-title">
        <span>Message Composer</span>
        <button
          type="button"
          className="btn-ghost"
          style={{ fontSize: '0.75rem', color: 'var(--primary)', padding: '0.2rem 0.5rem' }}
          onClick={handleFormat}
        >
          Format JSON
        </button>
      </div>

      {/* Preset Chips */}
      <div style={{ marginBottom: '0.75rem' }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
          Payload Presets:
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {SAMPLE_PAYLOADS.map((p) => (
            <button
              key={p.name}
              type="button"
              className="btn-ghost"
              style={{
                fontSize: '0.7rem',
                padding: '0.2rem 0.5rem',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border)',
                borderRadius: '4px'
              }}
              onClick={() => setPayloadText(p.data)}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <textarea
        rows="12"
        className="code-editor"
        value={payloadText}
        onChange={(e) => setPayloadText(e.target.value)}
        placeholder='{ "action": "ping" }'
      />

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.75rem' }}>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleSend}
          disabled={!isConnected}
        >
          Transmit Frame ➔
        </button>
      </div>
    </div>
  );
}

export default MessageComposerPanel;
