// Web storage (laptop browser): AsyncStorage maps to localStorage. Native uses SQLite (storage.native.ts).
import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Progress } from './progress';
import { vkey } from './variant';

const KEY = vkey('acca_fa_app_progress_v1');
const BACKUPS = vkey('acca_fa_app_backups_v1');
const KEEP = 10;

export type Backup = { id: number; at: number; reason: string; answered: number };

export async function loadProgress(): Promise<Progress | null> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}

export async function saveProgress(p: Progress): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(p));
}

/** Answers are already inside the snapshot on web; the attempts log is native-only until sync. */
export async function logAttempt(_qid: string, _ok: boolean, _sure: boolean | undefined, _at: number): Promise<void> {}

type Stored = Backup & { data: string };
const readAll = async (): Promise<Stored[]> => JSON.parse((await AsyncStorage.getItem(BACKUPS)) ?? '[]');

export async function makeBackup(p: Progress, reason: string): Promise<void> {
  const all = await readAll();
  const at = Date.now();
  all.unshift({ id: at, at, reason, answered: Object.keys(p.ans).length, data: JSON.stringify(p) });
  await AsyncStorage.setItem(BACKUPS, JSON.stringify(all.slice(0, KEEP)));
}

export async function listBackups(): Promise<Backup[]> {
  return (await readAll()).map(({ data: _d, ...b }) => b);
}

export async function readBackup(id: number): Promise<Progress | null> {
  const b = (await readAll()).find((x) => x.id === id);
  return b ? JSON.parse(b.data) : null;
}

export type PendingAttempt = { id: number; qid: string; ok: number; sure: number | null; at: number };
export const pendingAttempts = async (_limit = 500): Promise<PendingAttempt[]> => [];
export const markSynced = async (_ids: number[]): Promise<void> => {};

export const getKV = (k: string) => AsyncStorage.getItem(k);
export const setKV = (k: string, v: string) => AsyncStorage.setItem(k, v);
