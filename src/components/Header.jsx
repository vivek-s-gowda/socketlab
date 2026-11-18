// day-14-socketlab/src/components/Header.jsx
import React from 'react';
import { THEMES } from '../themes.js';

export function Header({
  activeTheme,
  onThemeChange,
  onOpenExportModal
}) {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="brand-section">
          <div className="brand-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="M12 5l7 7-7 7" />
            </svg>
          </div>
          <div>
            <div className="brand-title">
              SocketLab
              <span className="brand-badge">Realtime WS</span>
            </div>
            <p className="brand-tagline">WebSocket, SSE & Socket.io Realtime Frame Diagnostic Studio</p>
          </div>
        </div>

        <div className="header-actions">
          {/* Export Client Code */}
          <button
            type="button"
            className="btn btn-primary"
            onClick={onOpenExportModal}
            title="Export WebSocket Client Code"
          >
            Export Client
          </button>

          {/* Theme Selector */}
          <select
            className="input-control"
            style={{ width: 'auto', padding: '0.45rem 0.75rem', fontSize: '0.825rem', background: 'var(--card)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '8px' }}
            value={activeTheme}
            onChange={(e) => onThemeChange(e.target.value)}
            aria-label="Color Theme"
          >
            {Object.values(THEMES).map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} {t.isPrimary ? '★' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}

export default Header;
