import React, { useState } from 'react';
import './HistoryView.css';

export function HistoryView({ history, onLoad, onClear }) {
  const [search, setSearch] = useState('');

  const filtered = history.filter(e =>
    e.prompt.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="history-view">
      <div className="hv-header">
        <div>
          <h1 className="hv-title">History</h1>
          <p className="hv-sub">{history.length} generation{history.length !== 1 ? 's' : ''} this session</p>
        </div>
        {history.length > 0 && (
          <button className="hv-clear-btn" onClick={onClear}>
            Clear all
          </button>
        )}
      </div>

      {history.length > 0 && (
        <div className="hv-search-wrap">
          <input
            className="hv-search"
            type="text"
            placeholder="Search prompts…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      )}

      <div className="hv-body">
        {filtered.length === 0 ? (
          <div className="hv-empty">
            <div className="hv-empty-icon">◷</div>
            <p>{history.length === 0 ? 'No generations yet' : 'No results'}</p>
            <p className="hv-empty-sub">
              {history.length === 0 ? 'Switch to Generate and create something' : 'Try a different search term'}
            </p>
          </div>
        ) : (
          <div className="hv-list">
            {filtered.map((entry) => (
              <div key={entry.id} className="hv-card" onClick={() => onLoad(entry)}>
                <div className="hvc-prompt">{entry.prompt}</div>
                <div className="hvc-completion">{entry.results[0]?.completion}</div>
                <div className="hvc-meta">
                  <span className="hvc-pill">{entry.model}</span>
                  <span className="hvc-pill">{entry.results[0]?.wordCount} words</span>
                  <span className="hvc-pill">temp {entry.temperature?.toFixed(2)}</span>
                  <span className="hvc-pill hvc-time">
                    {entry.timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
