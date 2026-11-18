// day-14-socketlab/src/components/ClientExportModal.jsx
import React, { useState } from 'react';
import { exportToBrowserWs, exportToNodeWs, exportToSocketIo } from '../socketEngine.js';

export function ClientExportModal({ isOpen, onClose, url, onToast }) {
  const [activeTab, setActiveTab] = useState('browser'); // 'browser' | 'node' | 'socketio'
  const [copySuccess, setCopySuccess] = useState(false);

  if (!isOpen) return null;

  let codeOutput = '';
  let filename = '';

  if (activeTab === 'browser') {
    codeOutput = exportToBrowserWs(url);
    filename = 'browser-ws.js';
  } else if (activeTab === 'node') {
    codeOutput = exportToNodeWs(url);
    filename = 'node-ws-client.js';
  } else if (activeTab === 'socketio') {
    codeOutput = exportToSocketIo(url);
    filename = 'socket-io-client.js';
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeOutput);
      setCopySuccess(true);
      onToast(`Copied ${filename} to clipboard!`);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch {
      onToast('Failed to copy code');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([codeOutput], { type: 'text/javascript' });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(u);
    onToast(`Downloaded ${filename}`);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">Export WebSocket Client Implementation</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Ready-to-use client templates configured for {url}
            </p>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose} style={{ fontSize: '1.25rem' }}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
            <button
              type="button"
              className={`btn-ghost ${activeTab === 'browser' ? 'btn-primary' : ''}`}
              style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem', borderRadius: '6px' }}
              onClick={() => setActiveTab('browser')}
            >
              Native Browser WS
            </button>
            <button
              type="button"
              className={`btn-ghost ${activeTab === 'node' ? 'btn-primary' : ''}`}
              style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem', borderRadius: '6px' }}
              onClick={() => setActiveTab('node')}
            >
              Node.js 'ws' Client
            </button>
            <button
              type="button"
              className={`btn-ghost ${activeTab === 'socketio' ? 'btn-primary' : ''}`}
              style={{ fontSize: '0.8rem', padding: '0.35rem 0.65rem', borderRadius: '6px' }}
              onClick={() => setActiveTab('socketio')}
            >
              Socket.io v4
            </button>
          </div>

          <pre className="code-editor" style={{ maxHeight: '320px', background: '#020e17' }}>
            <code>{codeOutput}</code>
          </pre>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleDownload}>
            Download {filename}
          </button>
          <button type="button" className="btn btn-primary" onClick={handleCopy}>
            {copySuccess ? 'Copied! ✓' : 'Copy Code'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClientExportModal;
