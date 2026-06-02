import React from 'react';
import './SettingsView.css';

const ABOUT_CARDS = [
  { icon: '◈', title: 'GPT-2 model', desc: "OpenAI's open-source transformer trained on 40 GB of internet text. Available in four sizes from 117M to 1.5B parameters." },
  { icon: '◉', title: 'NLTK post-processing', desc: 'Sentence tokenisation trims output to always end on a full stop, question mark, or exclamation mark — never mid-word.' },
  { icon: '⊛', title: 'Sampling controls', desc: 'Top-K, Top-P nucleus sampling, temperature, and repetition penalty give you fine-grained control over creativity.' },
  { icon: '◎', title: 'Google Colab', desc: 'Run the full model on a free T4 GPU in Colab. This app previews settings; paste them into the notebook to generate.' },
];

export function SettingsView() {
  return (
    <div className="settings-view">
      <div className="sv-header">
        <h1 className="sv-title">About & settings</h1>
        <p className="sv-sub">GPT-2 Studio — text generation project</p>
      </div>

      <div className="sv-body">
        <section className="sv-section">
          <h2 className="sv-section-title">Project overview</h2>
          <div className="about-grid">
            {ABOUT_CARDS.map(c => (
              <div key={c.title} className="about-card">
                <div className="ac-icon">{c.icon}</div>
                <div className="ac-title">{c.title}</div>
                <div className="ac-desc">{c.desc}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="sv-section">
          <h2 className="sv-section-title">Stack</h2>
          <div className="stack-row">
            {['GPT-2', 'HuggingFace Transformers', 'PyTorch', 'NLTK', 'Python 3', 'React', 'Google Colab'].map(s => (
              <span key={s} className="stack-tag">{s}</span>
            ))}
          </div>
        </section>

        <section className="sv-section">
          <h2 className="sv-section-title">Colab setup</h2>
          <div className="setup-steps">
            {[
              ['01', 'Upload notebook', 'Download GPT2_Text_Generation_v2.ipynb and upload to Google Colab'],
              ['02', 'Enable GPU', 'Runtime → Change runtime type → T4 GPU (free, 5–10× faster)'],
              ['03', 'Install deps', 'Run Step 1 to install transformers, torch, and nltk'],
              ['04', 'Load model', 'Run Step 3 — gpt2-medium takes about 30 seconds to load'],
              ['05', 'Generate', 'Edit PROMPT and MAX_WORDS in Step 5, then run the cell'],
            ].map(([num, title, desc]) => (
              <div key={num} className="setup-step">
                <span className="step-num">{num}</span>
                <div>
                  <div className="step-title">{title}</div>
                  <div className="step-desc">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="sv-section">
          <h2 className="sv-section-title">Temperature guide</h2>
          <div className="temp-guide">
            {[
              ['0.3–0.5', 'Conservative', 'Safe and predictable. Useful for factual completions.', '#4ade80'],
              ['0.6–0.9', 'Balanced',     'Recommended range. Creative but coherent.',             '#7c6af7'],
              ['1.0–1.2', 'Creative',     'Surprising and vivid. May occasionally drift.',          '#fbbf24'],
              ['1.3–1.5', 'Wild',         'Unpredictable and experimental.',                        '#f87171'],
            ].map(([range, label, desc, color]) => (
              <div key={range} className="tg-row">
                <span className="tg-range" style={{ color }}>{range}</span>
                <div>
                  <span className="tg-label">{label}</span>
                  <span className="tg-desc"> — {desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
