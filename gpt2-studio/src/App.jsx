import React, { useState } from 'react';
import './App.css';
import { Sidebar } from './components/Sidebar';
import { ControlPanel } from './components/ControlPanel';
import { GenerateView } from './components/GenerateView';
import { HistoryView } from './components/HistoryView';
import { SettingsView } from './components/SettingsView';
import { useGeneration } from './hooks/useGeneration';

const DEFAULT_PARAMS = {
  model: 'gpt2-medium',
  maxWords: 80,
  numSequences: 1,
  temperature: 0.85,
  topK: 50,
  topP: 0.92,
  repPenalty: 1.2,
};

export default function App() {
  const [view, setView] = useState('generate');
  const [prompt, setPrompt] = useState('');
  const [params, setParams] = useState(DEFAULT_PARAMS);

  const {
    results, activeIdx, setActiveIdx,
    isGenerating, history, generate,
    loadHistory, clearHistory,
  } = useGeneration();

  function handleGenerate() {
    if (!prompt.trim()) return;
    generate({ ...params, prompt });
  }

  function handleLoadHistory(entry) {
    setPrompt(entry.prompt);
    setParams({
      model: entry.model,
      maxWords: entry.maxWords,
      numSequences: entry.numSequences || 1,
      temperature: entry.temperature,
      topK: entry.topK || 50,
      topP: entry.topP || 0.92,
      repPenalty: entry.repPenalty || 1.2,
    });
    setView('generate');
  }

  return (
    <div className="app-shell">
      <Sidebar
        view={view}
        setView={setView}
        historyCount={history.length}
        genCount={history.length}
      />

      <div className="app-main">
        {view === 'generate' && (
          <GenerateView
            prompt={prompt}
            setPrompt={setPrompt}
            results={results}
            activeIdx={activeIdx}
            setActiveIdx={setActiveIdx}
            isGenerating={isGenerating}
          />
        )}
        {view === 'history' && (
          <HistoryView
            history={history}
            onLoad={handleLoadHistory}
            onClear={clearHistory}
          />
        )}
        {view === 'settings' && <SettingsView />}
      </div>

      {view === 'generate' && (
        <ControlPanel
          params={params}
          setParams={setParams}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
        />
      )}
    </div>
  );
}
