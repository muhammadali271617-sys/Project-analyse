import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CARDS, MINI_EXAMS, buildMini, TMAP, pool, getQ } from '../src/index.js';

test('cards: unique ids, existing topics, non-empty sides', () => {
  const ids = new Set(), bad = [];
  for (const c of CARDS) {
    if (ids.has(c.id)) bad.push('dup ' + c.id);
    ids.add(c.id);
    if (!TMAP[c.tid]) bad.push(c.id + ': unknown tid ' + c.tid);
    if (!String(c.front).trim() || !String(c.back).trim()) bad.push(c.id + ': empty side');
    if (/undefined|NaN/.test(c.front + c.back)) bad.push(c.id + ': bad value');
  }
  assert.deepEqual(bad, []);
  assert.ok(CARDS.length >= 600, 'at least 600 cards, got ' + CARDS.length);
});

test('mini exams: unique ids, topics exist, pools are large enough, build is deterministic', () => {
  const ids = new Set();
  for (const m of MINI_EXAMS) {
    assert.ok(!ids.has(m.id), 'dup ' + m.id);
    ids.add(m.id);
    for (const t of m.tids) assert.ok(TMAP[t], m.id + ': unknown tid ' + t);
    const avail = m.tids.reduce((s, t) => s + [2, 3, 4].reduce((a, L) => a + pool(t, L).length, 0), 0);
    assert.ok(avail >= m.n, m.id + ': not enough questions');
    const q = buildMini(m.id, 7);
    assert.equal(q.length, m.n, m.id + ': built ' + q.length);
    assert.deepEqual(q, buildMini(m.id, 7));
    for (const r of q) assert.ok(getQ(r.tid, r.L, r.i).q);
  }
  assert.ok(MINI_EXAMS.length >= 30 && MINI_EXAMS.length <= 50, 'count ' + MINI_EXAMS.length);
});
