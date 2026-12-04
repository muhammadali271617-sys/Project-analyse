// Training database on phones: an in-memory SQLite database through expo-sqlite (a new connection each time,
// so every task starts from the same clean data).
import * as SQLite from 'expo-sqlite';

import type { OpenDb, SqlResult } from './sql-core';

export const openSqlDb: OpenDb = async () => {
  const db = await SQLite.openDatabaseAsync(':memory:', { useNewConnection: true });
  return {
    async exec(sql: string): Promise<SqlResult> {
      // One statement is prepared, so its column names and rows come back in order.
      const st = await db.prepareAsync(sql);
      try {
        const res = await st.executeForRawResultAsync();
        const rows = (await res.getAllAsync()) as unknown[][];
        const columns = await st.getColumnNamesAsync();
        return { columns, rows, changes: columns.length ? 0 : res.changes, statements: 1 };
      } finally {
        await st.finalizeAsync();
      }
    },
    async load(script: string) {
      await db.execAsync(script);
    },
    async close() {
      await db.closeAsync();
    },
  };
};
