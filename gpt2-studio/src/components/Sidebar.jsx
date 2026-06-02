import React from 'react';
import './Sidebar.css';

const NAV = [
  { id: 'generate', label: 'Generate', icon: '✦' },
  { id: 'history',  label: 'History',  icon: '◷' },
  { id: 'settings', label: 'Settings', icon: '⊙' },
];

export function Sidebar({ view, setView, historyCount, genCount }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">G2</div>
        <div className="brand-text">
          <span className="brand-name">Studio</span>
          <span className="brand-sub">GPT-2</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV.map(n => (
          <button
            key={n.id}
            className={`nav-btn ${view === n.id ? 'active' : ''}`}
            onClick={() => setView(n.id)}
          >
            <span className="nav-icon">{n.icon}</span>
            <span className="nav-label">{n.label}</span>
            {n.id === 'history' && historyCount > 0 && (
              <span className="nav-badge">{historyCount}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="gen-counter">
          <span className="gen-counter-num">{genCount}</span>
          <span className="gen-counter-lbl">generated</span>
        </div>
        <div className="runtime-status">
          <span className="runtime-dot" />
          <span className="runtime-text">Ready</span>
        </div>
      </div>
    </aside>
  );
}
