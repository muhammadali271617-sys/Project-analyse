// Native storage: SQLite. One progress snapshot, an append-only attempts log (the future sync source)
// and the last 10 backups. All writes are transactional, so a crash cannot leave half-saved progress.
import * as SQLite from 'expo-sqlite';

import type { Progress } from './progress';

export type Backup = { id: number; at: number; reason: string; answered: number };

const KEEP = 10;
let dbp: Promise<SQLite.SQLiteDatabase> | null = null;

function db() {
  if (!dbp) {
    dbp = SQLite.openDatabaseAsync('fa.db').then(async (d) => {
      await d.execAsync(`
        PRAGMA journal_mode = WAL;
        CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY NOT NULL, v TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS attempts (
          id INTEGER PRIMARY KEY AUTOINCREMENT, qid TEXT NOT NULL, ok INTEGER NOT NULL,
          sure INTEGER, at INTEGER NOT NULL, sync TEXT NOT NULL DEFAULT 'pending');
        CREATE INDEX IF NOT EXISTS attempts_sync ON attempts(sync);
        CREATE TABLE IF NOT EXISTS backups (
          id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, reason TEXT NOT NULL,
          answered INTEGER NOT NULL, data TEXT NOT NULL);
      `);
      return d;
    });
  }
  return dbp;
}

export async function loadProgress(): Promise<Progress | null> {
  const row = await (await db()).getFirstAsync<{ v: string }>('SELECT v FROM kv WHERE k = ?', 'progress');
  return row ? JSON.parse(row.v) : null;
}

export async function saveProgress(p: Progress): Promise<void> {
  await (await db()).runAsync('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'progress', JSON.stringify(p));
}

export async function logAttempt(qid: string, ok: boolean, sure: boolean | undefined, at: number): Promise<void> {
  await (await db()).runAsync(
    'INSERT INTO attempts (qid, ok, sure, at) VALUES (?, ?, ?, ?)',
    qid, ok ? 1 : 0, sure === undefined ? null : sure ? 1 : 0, at,
  );
}

export async function makeBackup(p: Progress, reason: string): Promise<void> {
  const d = await db();
  await d.withTransactionAsync(async () => {
    await d.runAsync('INSERT INTO backups (at, reason, answered, data) VALUES (?, ?, ?, ?)',
      Date.now(), reason, Object.keys(p.ans).length, JSON.stringify(p));
    await d.runAsync('DELETE FROM backups WHERE id NOT IN (SELECT id FROM backups ORDER BY id DESC LIMIT ?)', KEEP);
  });
}

export async function listBackups(): Promise<Backup[]> {
  return (await db()).getAllAsync<Backup>('SELECT id, at, reason, answered FROM backups ORDER BY id DESC');
}

export async function readBackup(id: number): Promise<Progress | null> {
  const row = await (await db()).getFirstAsync<{ data: string }>('SELECT data FROM backups WHERE id = ?', id);
  return row ? JSON.parse(row.data) : null;
}

export type PendingAttempt = { id: number; qid: string; ok: number; sure: number | null; at: number };

export async function pendingAttempts(limit = 500): Promise<PendingAttempt[]> {
  return (await db()).getAllAsync<PendingAttempt>("SELECT id, qid, ok, sure, at FROM attempts WHERE sync = 'pending' ORDER BY id LIMIT ?", limit);
}

export async function markSynced(ids: number[]): Promise<void> {
  if (!ids.length) return;
  await (await db()).runAsync(`UPDATE attempts SET sync = 'synced' WHERE id IN (${ids.map(() => '?').join(',')})`, ...ids);
}

export async function getKV(k: string): Promise<string | null> {
  const row = await (await db()).getFirstAsync<{ v: string }>('SELECT v FROM kv WHERE k = ?', k);
  return row?.v ?? null;
}

export async function setKV(k: string, v: string): Promise<void> {
  await (await db()).runAsync('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', k, v);
}
