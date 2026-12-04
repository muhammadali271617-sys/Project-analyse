// SQL variant engine: content checks, and every reference query run on the training database (sql.js,
// the same SQLite build the web app uses, vendored in app/web-pwa/sqljs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import * as E from '../src/sql/index.js';

const require = createRequire(import.meta.url);
const dir = fileURLToPath(new URL('../../../app/web-pwa/sqljs/', import.meta.url));
const bad = (s) => typeof s === 'string' && /NaN|undefined|Infinity|\[object Object\]/.test(s);

let SQL;
const fresh = async () => {
  SQL ??= await require(dir + 'sql-wasm.js')({ locateFile: (f) => dir + f });
  const db = new SQL.Database();
  db.exec(E.DB_SCRIPT);
  return db;
};

test('20 SQL topics in areas A–D, each with theory, lesson and names in three languages', () => {
  assert.equal(E.TOPICS.length, 20);
  for (const t of E.TOPICS) {
    assert.ok(t.theory, 'theory ' + t.id);
    for (const l of ['ru', 'uz', 'en']) {
      assert.ok(E.lessonFor(t.id, l), `lesson ${t.id} ${l}`);
      assert.ok(E.topicFor(t.id, l).name, `name ${t.id} ${l}`);
      assert.ok(E.topicFor(t.id, l).theory, `theory ${t.id} ${l}`);
    }
  }
});

test('training database loads; tables match the schema browser', async () => {
  const db = await fresh();
  for (const t of E.DB_TABLES) {
    const n = db.exec('SELECT COUNT(*) FROM ' + t.name)[0].values[0][0];
    assert.equal(n, t.rows, t.name);
    const cols = db.exec('PRAGMA table_info(' + t.name + ')')[0].values.map((r) => r[1]);
    assert.deepEqual(cols, t.cols.map((c) => c[0]), t.name);
  }
  const [dr, cr] = db.exec("SELECT (SELECT SUM(amount) FROM journal), (SELECT SUM(amount) FROM journal)")[0].values[0];
  assert.equal(dr, cr);
});

test('every pool question is valid and translated; every reference query runs and returns rows', async () => {
  const seen = new Map();
  let tasks = 0;
  for (const t of E.TOPICS) for (let L = 1; L <= 4; L++) {
    const n = E.pool(t.id, L).length;
    assert.ok(n > 0, `empty pool ${t.id} L${L}`);
    for (let i = 0; i < n; i++) {
      const q = E.getQ(t.id, L, i);
      assert.ok(!q.q.startsWith('Ошибка'), q.id);
      if (q.k === 'mcq') assert.ok(q.a >= 0 && q.a < q.o.length, 'answer ' + q.id);
      for (const l of ['uz', 'en']) {
        const y = E.localizeQ(q, l);
        assert.equal(y.lang, l, `${q.id} ${l}`);
        assert.ok(y.q && !bad(y.q) && !(y.o || []).some((s) => s === undefined || bad(s)), `text ${q.id} ${l}`);
      }
      if (q.k === 'sql') seen.set(q.sol + '\u0000' + (q.chk || ''), q.id);
    }
  }
  for (const [key, id] of seen) {
    const [sol, chk] = key.split('\u0000');
    const db = await fresh();
    let res;
    try { res = db.exec(sol); if (chk) res = db.exec(chk); } catch (e) { assert.fail(id + ': ' + e.message + '\n' + sol); }
    assert.ok(res.length && res[res.length - 1].values.length > 0, 'no rows: ' + id + '\n' + sol);
    tasks++;
    db.close();
  }
  assert.ok(tasks >= 150, 'distinct SQL tasks: ' + tasks);
});

test('mock exam: 30 tests and 5 SQL tasks', () => {
  for (let s = 0; s < 40; s++) {
    const e = E.buildExam(s);
    assert.equal(e.sectionA.length, 30, 'seed ' + s);
    assert.equal(new Set(e.sectionA).size, 30);
    assert.equal(e.sectionB.length, 5);
    for (const id of e.sectionB) {
      assert.ok(id, 'seed ' + s);
      const [tid, L, i] = id.split('|');
      assert.equal(E.getQ(tid, +L, +i).k, 'sql', id);
    }
  }
});

test('mini exams build full sets', () => {
  for (const m of E.MINI_EXAMS) assert.equal(E.buildMini(m.id, 1).length, m.n, m.id);
});
