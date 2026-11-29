// Holds the learner's progress and saves it automatically after every change.
// Stage 3 replaces AsyncStorage with SQLite + cloud sync; screens only use this hook.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import type { Question } from './engine';
import { emptyProgress, recordAnswer, type Progress } from './progress';

const KEY = 'acca_fa_app_progress_v1';

type Store = {
  progress: Progress;
  loaded: boolean;
  saveState: 'saved' | 'saving' | 'error';
  answer: (q: Question, ok: boolean, sure?: boolean) => void;
  importJson: (text: string) => string | null; // returns an error message or null
  exportJson: () => string;
  reset: () => void;
};

const Ctx = createContext<Store | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [loaded, setLoaded] = useState(false);
  const [saveState, setSaveState] = useState<Store['saveState']>('saved');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setProgress({ ...emptyProgress(), ...JSON.parse(raw) });
      })
      .catch(() => setSaveState('error'))
      .finally(() => setLoaded(true));
  }, []);

  // Автосохранение: каждое изменение записывается через 300 мс, кнопки «Сохранить» нет.
  useEffect(() => {
    if (!loaded) return;
    setSaveState('saving');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      AsyncStorage.setItem(KEY, JSON.stringify(progress))
        .then(() => setSaveState('saved'))
        .catch(() => setSaveState('error'));
    }, 300);
  }, [progress, loaded]);

  const answer = useCallback((q: Question, ok: boolean, sure?: boolean) => {
    setProgress((p) => recordAnswer(p, q, ok, sure));
  }, []);

  const exportJson = useCallback(() => JSON.stringify({ app: 'acca-fa', ...progress }), [progress]);

  const importJson = useCallback((text: string) => {
    try {
      const o = JSON.parse(text);
      if (!o || typeof o !== 'object' || typeof o.ans !== 'object') return 'Это не файл прогресса тренажёра.';
      setProgress({ ...emptyProgress(), ...o, updatedAt: Date.now() });
      return null;
    } catch {
      return 'Не удалось прочитать файл: он повреждён или это не JSON.';
    }
  }, []);

  const reset = useCallback(() => setProgress({ ...emptyProgress(), updatedAt: Date.now() }), []);

  const value = useMemo(
    () => ({ progress, loaded, saveState, answer, importJson, exportJson, reset }),
    [progress, loaded, saveState, answer, importJson, exportJson, reset],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useProgress must be used inside ProgressProvider');
  return s;
}
