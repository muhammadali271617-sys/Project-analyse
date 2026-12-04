// Training database in the web app: sql.js (SQLite compiled to WebAssembly), served next to the app from
// sqljs/ and cached by the service worker, so it works offline too.
import type { OpenDb, SqlResult } from './sql-core';

type SqlJsDb = { exec(sql: string): { columns: string[]; values: unknown[][] }[]; getRowsModified(): number; close(): void };
type SqlJs = { Database: new () => SqlJsDb };
let lib: Promise<SqlJs> | null = null;

/** The site's base path (e.g. /Project-analyse/sql), taken from the app's own bundle URL. */
function base(): string {
  const s = Array.from(document.scripts).map((x) => x.src).find((src) => src.includes('/_expo/'));
  if (s) return new URL(s).pathname.split('/_expo/')[0];
  return (process.env.EXPO_BASE_URL ?? '').replace(/\/$/, '');
}
function load(): Promise<SqlJs> {
  lib ??= new Promise<SqlJs>((resolve, reject) => {
    const dir = base() + '/sqljs/';
    const w = window as unknown as { initSqlJs?: (c: { locateFile: (f: string) => string }) => Promise<SqlJs> };
    const init = () => w.initSqlJs!({ locateFile: (f) => dir + f }).then(resolve, reject);
    if (w.initSqlJs) return void init();
    const tag = document.createElement('script');
    tag.src = dir + 'sql-wasm.js';
    tag.onload = init;
    tag.onerror = () => {
      lib = null;
      reject(new Error('SQL engine did not load (sqljs/sql-wasm.js)'));
    };
    document.head.appendChild(tag);
  });
  return lib;
}

export const openSqlDb: OpenDb = async () => {
  const SQL = await load();
  const db = new SQL.Database();
  return {
    async exec(sql: string): Promise<SqlResult> {
      const res = db.exec(sql);
      const last = res[res.length - 1];
      return last ? { columns: last.columns, rows: last.values, changes: 0, statements: 1 } : { columns: [], rows: [], changes: db.getRowsModified(), statements: 1 };
    },
    async load(script: string) {
      db.exec(script);
    },
    async close() {
      db.close();
    },
  };
};
