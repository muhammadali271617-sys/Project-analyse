// Shared logic of the SQL trainer: splitting a script into statements, comparing two query results and
// checking a task. The database itself is opened by sql-db.native.ts (expo-sqlite) or sql-db.ts (sql.js).
import { DB_SCRIPT, type Question } from './engine';

export type SqlResult = { columns: string[]; rows: unknown[][]; changes: number; statements: number };
/** exec runs one statement; load runs a whole script (the training data) without returning rows. */
export type SqlDb = { exec(sql: string): Promise<SqlResult>; load(script: string): Promise<void>; close(): Promise<void> };
export type OpenDb = () => Promise<SqlDb>;

/** Splits a script on semicolons outside quotes and comments; empty statements are dropped. */
export function splitStatements(sql: string): string[] {
  const out: string[] = [];
  let cur = '';
  for (let i = 0; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === "'" || ch === '"' || ch === '`' || ch === '[') {
      const close = ch === '[' ? ']' : ch;
      let j = i + 1;
      while (j < sql.length && sql[j] !== close) j++;
      cur += sql.slice(i, j + 1);
      i = j;
    } else if (ch === '-' && sql[i + 1] === '-') {
      while (i < sql.length && sql[i] !== '\n') i++;
      cur += ' ';
    } else if (ch === '/' && sql[i + 1] === '*') {
      const j = sql.indexOf('*/', i + 2);
      i = j < 0 ? sql.length : j + 1;
      cur += ' ';
    } else if (ch === ';') {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

/** Runs a script statement by statement; the result is the last statement that returned columns. */
export async function runScript(db: SqlDb, sql: string): Promise<SqlResult> {
  const parts = splitStatements(sql);
  if (!parts.length) throw new Error('empty');
  let last: SqlResult = { columns: [], rows: [], changes: 0, statements: 0 };
  let changes = 0;
  for (const p of parts) {
    const r = await db.exec(p);
    changes += r.changes;
    if (r.columns.length) last = r;
  }
  return { ...last, changes, statements: parts.length };
}

const norm = (v: unknown): unknown => {
  if (typeof v === 'bigint') v = Number(v);
  if (typeof v === 'number') return Math.round(v * 100) / 100;
  if (v instanceof Uint8Array) return '[blob]';
  return v === undefined ? null : v;
};
const key = (r: unknown[]) => JSON.stringify(r.map(norm));
function perms(n: number): number[][] {
  if (n <= 1) return [[...Array(n).keys()]];
  const out: number[][] = [];
  for (const p of perms(n - 1)) for (let i = 0; i <= p.length; i++) out.push([...p.slice(0, i), n - 1, ...p.slice(i)]);
  return out;
}
/**
 * Same result? Column names are ignored; numbers are compared to 2 decimals; up to 5 columns may come in
 * any order. Row order matters only when `ordered` (the reference query ends with ORDER BY).
 */
export function sameResult(a: SqlResult, b: SqlResult, ordered: boolean): boolean {
  if (a.columns.length !== b.columns.length || a.rows.length !== b.rows.length) return false;
  const want = b.rows.map(key);
  const wantSorted = ordered ? want : want.slice().sort();
  const n = a.columns.length;
  for (const p of n <= 5 ? perms(n) : [[...Array(n).keys()]]) {
    const got = a.rows.map((r) => key(p.map((i) => r[i])));
    if (!ordered) got.sort();
    if (got.every((x, i) => x === wantSorted[i])) return true;
  }
  return false;
}
export const isOrdered = (sol: string) => {
  const parts = splitStatements(sol);
  return /\border\s+by\b[^()]*$/i.test(parts[parts.length - 1] ?? '');
};

/** A fresh copy of the training database with the script loaded. */
export async function freshDb(open: OpenDb): Promise<SqlDb> {
  const db = await open();
  await db.load(DB_SCRIPT);
  return db;
}
async function runOnFresh(open: OpenDb, sql: string, chk?: string): Promise<SqlResult> {
  const db = await freshDb(open);
  try {
    const r = await runScript(db, sql);
    return chk ? { ...(await runScript(db, chk)), changes: r.changes } : r;
  } finally {
    await db.close();
  }
}

const expected = new Map<string, SqlResult>();
/** missing: the task asks for a command (e.g. ROLLBACK) that the learner's SQL does not use. */
export type Verdict = { ok: boolean; got?: SqlResult; want: SqlResult; error?: string; missing?: boolean };
/** Runs the learner's SQL and the reference SQL (both on fresh databases) and compares the results. */
export async function checkTask(open: OpenDb, q: Question, userSql: string): Promise<Verdict> {
  const k = q.sol + '\u0000' + (q.chk ?? '');
  let want = expected.get(k);
  if (!want) {
    want = await runOnFresh(open, q.sol!, q.chk);
    expected.set(k, want);
  }
  try {
    const got = await runOnFresh(open, userSql, q.chk);
    const missing = !!q.must && !new RegExp(q.must, 'i').test(userSql);
    return { ok: !missing && sameResult(got, want, !q.chk && isOrdered(q.sol!)), got, want, missing };
  } catch (e) {
    return { ok: false, want, error: e instanceof Error ? e.message : String(e) };
  }
}
