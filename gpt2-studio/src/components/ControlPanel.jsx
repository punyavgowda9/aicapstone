import React from 'react';
import { MODEL_OPTIONS } from '../utils/generator';
import './ControlPanel.css';

function Slider({ label, id, min, max, step, value, onChange, formatVal, hint }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="ctrl-row">
      <div className="ctrl-header">
        <label className="ctrl-label" htmlFor={id}>{label}</label>
        <span className="ctrl-val">{formatVal ? formatVal(value) : value}</span>
      </div>
      <div className="slider-wrap">
        <input
          type="range" id={id}
          min={min} max={max} step={step}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          style={{ '--pct': `${pct}%` }}
        />
      </div>
      {hint && <div className="ctrl-hint">{hint}</div>}
    </div>
  );
}

export function ControlPanel({ params, setParams, onGenerate, isGenerating }) {
  const set = (key) => (val) => setParams(p => ({ ...p, [key]: val }));

  return (
    <div className="control-panel">
      <div className="cp-header">
        <span className="cp-title">Configuration</span>
      </div>

      <div className="cp-section">
        <div className="section-label">Model</div>
        <div className="model-grid">
          {MODEL_OPTIONS.map(m => (
            <button
              key={m.value}
              className={`model-card ${params.model === m.value ? 'active' : ''}`}
              onClick={() => set('model')(m.value)}
            >
              <span className="model-name">{m.label}</span>
              <span className="model-params">{m.params}</span>
              <div className="model-speed">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className={`speed-dot ${i < m.speed ? 'on' : ''}`} />
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="cp-section">
        <div className="section-label">Output</div>
        <Slider
          label="Word limit" id="wordLimit"
          min={30} max={300} step={10}
          value={params.maxWords}
          onChange={set('maxWords')}
        />
        <Slider
          label="Variants" id="variants"
          min={1} max={4} step={1}
          value={params.numSequences}
          onChange={set('numSequences')}
        />
      </div>

      <button
        className={`generate-btn ${isGenerating ? 'loading' : ''}`}
        onClick={onGenerate}
        disabled={isGenerating}
      >
        {isGenerating ? (
          <>
            <span className="btn-spinner" />
            <span>Generating…</span>
          </>
        ) : (
          <>
            <span className="btn-icon">▶</span>
            <span>Generate</span>
          </>
        )}
      </button>

      <p className="cp-note">
        Output always ends on a complete sentence — never mid-word or mid-thought.
      </p>
    </div>
  );
}