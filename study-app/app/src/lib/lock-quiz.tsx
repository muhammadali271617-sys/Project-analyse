// "Question on every screen-on" (Android): keeps the native service's question pool fresh and stores the setting.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import * as LQ from '../../modules/lock-quiz/src';
import { useI18n } from './i18n';
import { useProgress } from './progress-store';
import { lockPool, setupNotifications } from './routine';

const KEY = 'acca_fa_lockquiz';
type Setting = { on: boolean; gap: number; mode: LQ.LockMode };
type Ctx = Setting & { available: boolean; set: (s: Partial<Setting>) => Promise<boolean> };
const C = createContext<Ctx | null>(null);

export function LockQuizProvider({ children }: { children: ReactNode }) {
  const [st, setSt] = useState<Setting>({ on: false, gap: 30, mode: 'both' });
  const { progress, loaded } = useProgress();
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

  const value = useMemo(() => ({ ...st, available: LQ.lockQuizAvailable, set }), [st, set]);
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useLockQuiz(): Ctx {
  const c = useContext(C);
  if (!c) throw new Error('useLockQuiz must be used inside LockQuizProvider');
  return c;
}
