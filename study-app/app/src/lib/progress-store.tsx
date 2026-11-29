// Holds the learner's progress and saves it automatically after every change.
// Storage: SQLite on the phone, localStorage in the browser (see storage.ts). Screens only use this hook.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import type { Question } from './engine';
import { dayKey, emptyProgress, fromLegacy, mergeProgress, pickMission, recordAnswer, tagMistake, type ExamResult, type Progress, type Reason } from './progress';
import { useI18n } from './i18n';
import { scheduleReminders, type Routine } from './routine';
import { listBackups, loadProgress, logAttempt, makeBackup, readBackup, saveProgress, type Backup } from './storage';

const DAY = 24 * 3600 * 1000;

type Store = {
  progress: Progress;
  loaded: boolean;
  saveState: 'saved' | 'saving' | 'error';
  answer: (q: Question, ok: boolean, sure?: boolean) => void;
  tag: (id: string, why: Reason) => void;
  importJson: (text: string) => string | null; // merges, never replaces; returns an error message or null
  exportJson: () => string;
  reset: () => void; // takes a backup first
  saveExam: (e: ExamResult) => void;
  setRoutine: (r: Routine) => void;
  /** Merges progress from the cloud into the local copy and returns the merged result. */
  mergeIn: (remote: Progress) => Progress;
  backups: () => Promise<Backup[]>;
  restore: (id: number) => Promise<boolean>; // takes a backup of the current state first
};

const Ctx = createContext<Store | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [loaded, setLoaded] = useState(false);
  const [saveState, setSaveState] = useState<Store['saveState']>('saved');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    loadProgress()
      .then(async (p) => {
        if (!p) return;
        setProgress({ ...emptyProgress(), ...p });
        // Daily automatic backup, so even a bad day cannot cost more than one day of progress.
        const last = (await listBackups())[0];
        if (!last || Date.now() - last.at > DAY) await makeBackup(p, 'Ежедневная копия');
      })
      .catch(() => setSaveState('error'))
      .finally(() => setLoaded(true));
  }, []);

  // Миссия дня выбирается один раз в день (после загрузки или при смене даты).
  useEffect(() => {
    if (loaded && progress.mission?.day !== dayKey(Date.now())) setProgress((p) => ({ ...p, mission: pickMission(p) }));
  }, [loaded, progress.mission?.day]);

  // Напоминания перестраиваются после занятий и смены распорядка (через 5 с, чтобы не дёргать на каждом ответе).
  const remindTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { lang } = useI18n();
  useEffect(() => {
    if (!loaded || !progress.routine) return;
    if (remindTimer.current) clearTimeout(remindTimer.current);
    remindTimer.current = setTimeout(() => scheduleReminders(progress.routine, progress, Date.now(), lang).catch(() => {}), 5000);
  }, [loaded, progress, lang]);

  // Автосохранение: каждое изменение записывается через 300 мс, кнопки «Сохранить» нет.
  useEffect(() => {
    if (!loaded) return;
    setSaveState('saving');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      saveProgress(progress)
        .then(() => setSaveState('saved'))
        .catch(() => setSaveState('error'));
    }, 300);
  }, [progress, loaded]);

  const answer = useCallback((q: Question, ok: boolean, sure?: boolean) => {
    const now = Date.now();
    setProgress((p) => recordAnswer(p, q, ok, sure, now));
    logAttempt(q.id, ok, sure, now).catch(() => setSaveState('error'));
  }, []);

  const tag = useCallback((id: string, why: Reason) => setProgress((p) => tagMistake(p, id, why)), []);

  const current = useRef(progress);
  current.current = progress;

  const exportJson = useCallback(() => JSON.stringify({ app: 'acca-fa', ...progress }), [progress]);

  const importJson = useCallback((text: string) => {
    try {
      const o = JSON.parse(text);
      if (!o || typeof o !== 'object' || typeof o.ans !== 'object') return 'Это не файл прогресса тренажёра.';
      makeBackup(current.current, 'Перед загрузкой прогресса').catch(() => {});
      const legacy = fromLegacy(o);
      setProgress((p) => mergeProgress(p, legacy ?? { ...emptyProgress(), ...o }));
      return null;
    } catch {
      return 'Не удалось прочитать файл: он повреждён или это не JSON.';
    }
  }, []);

  const reset = useCallback(() => {
    makeBackup(current.current, 'Перед сбросом').catch(() => {});
    setProgress({ ...emptyProgress(), updatedAt: Date.now() });
  }, []);

  const saveExam = useCallback((e: ExamResult) => setProgress((p) => ({ ...p, exams: [...(p.exams ?? []), e].slice(-50), updatedAt: Date.now() })), []);

  const setRoutine = useCallback((r: Routine) => setProgress((p) => ({ ...p, routine: r, updatedAt: Date.now() })), []);

  const mergeIn = useCallback((remote: Progress) => {
    const merged = mergeProgress(current.current, { ...emptyProgress(), ...remote });
    const same = JSON.stringify({ ...merged, updatedAt: 0 }) === JSON.stringify({ ...current.current, updatedAt: 0 });
    if (!same) {
      current.current = merged;
      setProgress(merged);
    }
    return same ? current.current : merged;
  }, []);

  const backups = useCallback(() => listBackups(), []);
  const restore = useCallback(async (id: number) => {
    const p = await readBackup(id);
    if (!p) return false;
    await makeBackup(current.current, 'Перед восстановлением');
    setProgress({ ...emptyProgress(), ...p, updatedAt: Date.now() });
    return true;
  }, []);

  const value = useMemo(
    () => ({ progress, loaded, saveState, answer, tag, importJson, exportJson, reset, saveExam, setRoutine, mergeIn, backups, restore }),
    [progress, loaded, saveState, answer, tag, importJson, exportJson, reset, saveExam, setRoutine, mergeIn, backups, restore],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useProgress must be used inside ProgressProvider');
  return s;
}
