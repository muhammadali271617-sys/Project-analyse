// "Question on every screen-on" (Android): keeps the native service's question pool fresh and stores the setting.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { vkey } from '@/lib/variant';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import * as LQ from '../../modules/lock-quiz/src';
import { useI18n } from './i18n';
import { questionFromId } from './progress';
import { useProgress } from './progress-store';
import { lockPool, setupNotifications } from './routine';

const KEY = vkey('acca_fa_lockquiz');
type Setting = { on: boolean; gap: number; mode: LQ.LockMode };
type Ctx = Setting & { available: boolean; fullScreen: boolean; openFullScreenSettings: () => void; set: (s: Partial<Setting>) => Promise<boolean> };
const C = createContext<Ctx | null>(null);

export function LockQuizProvider({ children }: { children: ReactNode }) {
  const [st, setSt] = useState<Setting>({ on: false, gap: 30, mode: 'both' });
  const { progress, loaded, answer } = useProgress();
  const [fullScreen, setFullScreen] = useState(LQ.canFullScreen());

  // Answers given over the lock screen are recorded when the app comes to the foreground.
  useEffect(() => {
    if (!LQ.lockQuizAvailable || !loaded) return;
    const drain = () => {
      setFullScreen(LQ.canFullScreen());
      for (const a of LQ.drainAnswers()) {
        try {
          const q = questionFromId(a.id);
          answer(q, (a.said === 'yes') === (a.shown === q.a), true);
        } catch {
          // the question is gone (removed pack): skip it
        }
      }
    };
    drain();
    const sub = AppState.addEventListener('change', (s) => s === 'active' && drain());
    return () => sub.remove();
  }, [loaded, answer]);
  const { lang, tx } = useI18n();

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => v && setSt((s) => ({ ...s, ...JSON.parse(v) })))
      .catch(() => {});
  }, []);

  // Refresh the pool when the learner studies or switches language (weak topics and mistakes change).
  useEffect(() => {
    if (!LQ.lockQuizAvailable || !st.on || !loaded) return;
    const t = setTimeout(() => {
      try {
        LQ.configure(lockPool(progress, lang), st.gap, st.mode, tx('Вопросы после разблокировки включены', 'Qulfdan chiqarilgach savollar yoqilgan', 'Questions after unlock are on'));
        LQ.start();
      } catch {
        // the service could not start (e.g. notifications blocked); the setting stays as chosen
      }
    }, 3000);
    return () => clearTimeout(t);
  }, [st.on, st.gap, st.mode, progress, lang, loaded, tx]);

  const set = useCallback(
    async (s: Partial<Setting>) => {
      const next = { ...st, ...s };
      if (next.on && !st.on) {
        const ok = await setupNotifications();
        if (!ok) return false;
      }
      setSt(next);
      AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
      if (!next.on) LQ.stop();
      return true;
    },
    [st],
  );

  const value = useMemo(
    () => ({ ...st, available: LQ.lockQuizAvailable, fullScreen, openFullScreenSettings: () => LQ.openFullScreenSettings(), set }),
    [st, set, fullScreen],
  );
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useLockQuiz(): Ctx {
  const c = useContext(C);
  if (!c) throw new Error('useLockQuiz must be used inside LockQuizProvider');
  return c;
}
