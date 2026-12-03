// Keeps progress identical on phone and laptop. Offline-first: the device always works on its own copy;
// when online and signed in, local and cloud progress are merged (nothing is ever overwritten),
// the answers log is uploaded, and changes from the other device arrive in real time.
import type { Session } from '@supabase/supabase-js';
import * as Crypto from 'expo-crypto';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import { cloudEnabled, supabase } from './cloud';
import type { Progress } from './progress';
import { useProgress } from './progress-store';
import { markSynced, pendingAttempts } from './storage';
import { APP } from './variant';

type SyncState = 'off' | 'signed-out' | 'syncing' | 'synced' | 'offline';
type Ctx = { enabled: boolean; session: Session | null; state: SyncState; lastSync: number | null; syncNow: () => Promise<void> };
const SyncCtx = createContext<Ctx | null>(null);

/** Content signature without timestamps, so merges that change nothing do not cause another upload. */
const sig = (p: Progress) => JSON.stringify({ ...p, updatedAt: 0 });

export function SyncProvider({ children }: { children: ReactNode }) {
  const { progress, loaded, mergeIn } = useProgress();
  const [session, setSession] = useState<Session | null>(null);
  const [state, setState] = useState<SyncState>(cloudEnabled ? 'signed-out' : 'off');
  const [lastSync, setLastSync] = useState<number | null>(null);
  const pushed = useRef('');
  const busy = useRef(false);
  const current = useRef(progress);
  current.current = progress;

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const syncNow = useCallback(async () => {
    if (!supabase || !session || busy.current) return;
    busy.current = true;
    setState('syncing');
    try {
      const uid = session.user.id;
      const { data, error } = await supabase.from(APP.progressTable).select('data').eq('user_id', uid).maybeSingle();
      if (error) throw error;
      const merged = data?.data ? mergeIn(data.data as Progress) : current.current;
      if (sig(merged) !== pushed.current) {
        const { error: e2 } = await supabase.from(APP.progressTable).upsert({ user_id: uid, data: merged, updated_at: new Date().toISOString() });
        if (e2) throw e2;
        pushed.current = sig(merged);
      }
      // Upload the answers log in batches; ids are random UUIDs, so a retry never duplicates rows.
      for (let k = 0; k < 20; k++) {
        const batch = await pendingAttempts(500);
        if (!batch.length) break;
        const rows = batch.map((a) => ({
          id: Crypto.randomUUID(), user_id: uid, qid: APP.attemptPrefix + a.qid, ok: !!a.ok, sure: a.sure === null ? null : !!a.sure, at: new Date(a.at).toISOString(),
        }));
        const { error: e3 } = await supabase.from('attempts').insert(rows);
        if (e3) throw e3;
        await markSynced(batch.map((a) => a.id));
      }
      setLastSync(Date.now());
      setState('synced');
    } catch {
      setState('offline');
    } finally {
      busy.current = false;
    }
  }, [session, mergeIn]);

  // Sync on sign-in, 20 s after studying, when the app goes to the background, and when the other device saves.
  useEffect(() => {
    if (!session) return setState(cloudEnabled ? 'signed-out' : 'off');
    if (loaded) syncNow();
  }, [session, loaded]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!session || !loaded || sig(progress) === pushed.current) return;
    const h = setTimeout(syncNow, 20000);
    return () => clearTimeout(h);
  }, [progress, session, loaded, syncNow]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => s !== 'active' && syncNow());
    return () => sub.remove();
  }, [syncNow]);
  useEffect(() => {
    if (!supabase || !session) return;
    const ch = supabase
      .channel('progress-' + session.user.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: APP.progressTable, filter: `user_id=eq.${session.user.id}` }, (payload) => {
        const remote = (payload.new as { data?: Progress })?.data;
        if (remote && sig(remote) !== pushed.current) {
          const merged = mergeIn(remote);
          pushed.current = sig(remote) === sig(merged) ? sig(merged) : pushed.current;
        }
      })
      .subscribe();
    return () => {
      supabase?.removeChannel(ch);
    };
  }, [session, mergeIn]);

  const value = useMemo(() => ({ enabled: cloudEnabled, session, state, lastSync, syncNow }), [session, state, lastSync, syncNow]);
  return <SyncCtx.Provider value={value}>{children}</SyncCtx.Provider>;
}

export function useSync(): Ctx {
  const c = useContext(SyncCtx);
  if (!c) throw new Error('useSync must be used inside SyncProvider');
  return c;
}
