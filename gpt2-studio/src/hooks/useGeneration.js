import { useState, useCallback } from 'react';
import { generateText } from '../utils/generator';

export function useGeneration() {
  const [results, setResults]         = useState([]);
  const [activeIdx, setActiveIdx]     = useState(0);
  const [isGenerating, setGenerating] = useState(false);
  const [history, setHistory]         = useState([]);
  const [error, setError]             = useState(null);

  const generate = useCallback(async (params) => {
    if (isGenerating) return;
    setGenerating(true);
    setError(null);
    setResults([]);
    try {
      const res = await generateText(params);
      setResults(res);
      setActiveIdx(0);
      setHistory(prev => [{
        ...params,
        results: res,
        timestamp: new Date(),
        id: Date.now(),
      }, ...prev].slice(0, 50));
    } catch (e) {
      setError(e.message);
    } finally {
      setGenerating(false);
    }
  }, [isGenerating]);

  const loadHistory = useCallback((entry) => {
    setResults(entry.results);
    setActiveIdx(0);
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  return {
    results, activeIdx, setActiveIdx,
    isGenerating, history, error,
    generate, loadHistory, clearHistory,
    activeResult: results[activeIdx] || null,
  };
}
