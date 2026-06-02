import React, { useState } from 'react';
import { QUICK_PROMPTS, splitSentences } from '../utils/generator';
import './GenerateView.css';

function ShimmerBlock() {
  return (
    <div className="shimmer-wrap">
      {[92, 78, 85, 60, 72, 45].map((w, i) => (
        <div key={i} className="shimmer-line" style={{ width: `${w}%`, animationDelay: `${i * 0.08}s` }} />
      ))}
    </div>
  );
}

export function GenerateView({ prompt, setPrompt, results, activeIdx, setActiveIdx, isGenerating }) {
  const [copied, setCopied] = useState(false);
  const activeResult = results[activeIdx] || null;

  function handleCopy() {
    if (!activeResult) return;
    navigator.clipboard.writeText(prompt + ' ' + activeResult.completion);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="gen-view">
      {/* Header */}
      <div className="gv-header">
        <div>
          <h1 className="gv-title">Text generation</h1>
          <p className="gv-sub">Enter a prompt — GPT-2 completes it in full, coherent sentences</p>
        </div>
      </div>

      <div className="gv-body">
        {/* Prompt section */}
        <div className="gv-section">
          <div className="section-header">
            <span className="section-num">01</span>
            <span className="section-title">Prompt</span>
          </div>
          <textarea
            className="prompt-input"
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="Start a sentence… e.g. The explorer opened the ancient door and found"
            rows={4}
          />
          <div className="prompt-meta">
            <span className="word-count">
              {prompt.trim() ? prompt.trim().split(/\s+/).length : 0} words
            </span>
            {prompt && (
              <button className="clear-btn" onClick={() => setPrompt('')}>
                Clear ✕
              </button>
            )}
          </div>

          {/* Quick prompts */}
          <div className="quick-prompts">
            {QUICK_PROMPTS.map(qp => (
              <button
                key={qp.label}
                className={`qp-tag ${prompt === qp.text ? 'active' : ''}`}
                onClick={() => setPrompt(qp.text)}
              >
                {qp.label}
              </button>
            ))}
          </div>
        </div>

        {/* Output section */}
        <div className="gv-section">
          <div className="section-header">
            <span className="section-num">02</span>
            <span className="section-title">Output</span>
            {results.length > 1 && (
              <div className="variant-tabs">
                {results.map((_, i) => (
                  <button
                    key={i}
                    className={`var-tab ${activeIdx === i ? 'active' : ''}`}
                    onClick={() => setActiveIdx(i)}
                  >
                    #{i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={`output-box ${isGenerating ? 'loading' : ''} ${activeResult ? 'has-content' : ''}`}>
            {isGenerating ? (
              <ShimmerBlock />
            ) : activeResult ? (
              <div className="output-text">
                <span className="out-prompt">{prompt}</span>
                <span className="out-cursor"> </span>
                <span className="out-completion">{activeResult.completion}</span>
              </div>
            ) : (
              <div className="output-empty">
                <div className="empty-icon">◈</div>
                <p className="empty-text">Generated text will appear here</p>
                <p className="empty-sub">Always ends on a complete sentence</p>
              </div>
            )}
          </div>

          {activeResult && (
            <div className="output-actions">
              <button className={`act-btn ${copied ? 'success' : ''}`} onClick={handleCopy}>
                {copied ? '✓ Copied' : '⎘ Copy'}
              </button>
              <div className="output-stats">
                <span className="stat-chip">{activeResult.wordCount} words</span>
                <span className="stat-chip">{activeResult.sentenceCount} sentence{activeResult.sentenceCount !== 1 ? 's' : ''}</span>
              </div>
            </div>
          )}
        </div>

        {/* Analysis section — only shows when there's output */}
        {activeResult && (
          <div className="gv-section">
            <div className="section-header">
              <span className="section-num">03</span>
              <span className="section-title">Analysis</span>
            </div>
            <div className="analysis-grid">
              <div className="analysis-card">
                <div className="ac-val">{activeResult.wordCount}</div>
                <div className="ac-label">Words</div>
              </div>
              <div className="analysis-card">
                <div className="ac-val">{activeResult.sentenceCount}</div>
                <div className="ac-label">Sentences</div>
              </div>
              <div className="analysis-card">
                <div className="ac-val">
                  {activeResult.wordCount > 0 && activeResult.sentenceCount > 0
                    ? Math.round(activeResult.wordCount / activeResult.sentenceCount)
                    : 0}
                </div>
                <div className="ac-label">Avg words/sent</div>
              </div>
              <div className="analysis-card">
                <div className="ac-val">{results.length}</div>
                <div className="ac-label">Variants</div>
              </div>
            </div>

            {/* Sentence breakdown */}
            <div className="sentence-breakdown">
              <div className="sb-label">Sentence breakdown</div>
              {splitSentences(activeResult.completion).map((s, i) => (
                <div key={i} className="sb-item">
                  <span className="sb-num">{i + 1}</span>
                  <span className="sb-text">{s.trim()}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
