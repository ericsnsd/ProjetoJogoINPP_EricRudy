// ==============================================================
// GameContext.jsx
// Estado global do app:
//   - tela atual
//   - configurações (dificuldade)
//   - resultado da última partida (para passar à tela GameOver)
//   - recorde local (persistido em localStorage)
// ==============================================================

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const GameContext = createContext(null);

export const SCREENS = {
  MENU: 'menu',
  GAME: 'game',
  SETTINGS: 'settings',
  CREDITS: 'credits',
  CURIOSITIES: 'curiosities',
  GAMEOVER: 'gameover',
};

export const DIFFICULTIES = {
  easy: { id: 'easy', label: 'Fácil', cardCount: 6, showHint: true },
  medium: { id: 'medium', label: 'Médio', cardCount: 9, showHint: true },
  hard: { id: 'hard', label: 'Difícil', cardCount: 12, showHint: false },
};

const DEFAULT_SETTINGS = { difficultyId: 'medium' };

const LS_KEY_SETTINGS = 'pantanal-sonoro:settings';
const LS_KEY_RECORD = 'pantanal-sonoro:record';

export const GameProvider = ({ children }) => {
  const [screen, setScreen] = useState(SCREENS.MENU);

  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem(LS_KEY_SETTINGS);
      if (stored) return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
    } catch (_) { /* localStorage pode estar bloqueado */ }
    return DEFAULT_SETTINGS;
  });

  const [lastResult, setLastResult] = useState(null);

  const [record, setRecord] = useState(() => {
    try {
      const stored = localStorage.getItem(LS_KEY_RECORD);
      if (stored) return JSON.parse(stored);
    } catch (_) { /* ignora */ }
    return { score: 0, longestSequence: 0, time: 0 };
  });

  useEffect(() => {
    try { localStorage.setItem(LS_KEY_SETTINGS, JSON.stringify(settings)); } catch (_) { }
  }, [settings]);

  useEffect(() => {
    try { localStorage.setItem(LS_KEY_RECORD, JSON.stringify(record)); } catch (_) { }
  }, [record]);

  const updateSettings = useCallback((updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  }, []);

  const finishGame = useCallback((result) => {
    setLastResult(result);
    if (result.score > record.score) {
      setRecord({
        score: result.score,
        longestSequence: result.longestSequence,
        time: result.time,
      });
    }
    setScreen(SCREENS.GAMEOVER);
  }, [record.score]);

  const value = {
    screen,
    setScreen,
    settings,
    updateSettings,
    difficulty: DIFFICULTIES[settings.difficultyId],
    lastResult,
    finishGame,
    record,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame deve ser usado dentro de GameProvider');
  return ctx;
};
