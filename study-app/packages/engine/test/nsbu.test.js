// НСБУ variant engine (own process, own registry).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../src/nsbu/index.js';

const bad = (s) => typeof s === 'string' && /NaN|undefined|Infinity|\[object Object\]/.test(s);

test('24 NSBU topics in areas A–D, each with theory, lesson and cards in three languages', () => {
  assert.equal(E.TOPICS.length, 24);
  for (const t of E.TOPICS) {
    assert.ok(t.theory, 'theory ' + t.id);
    for (const l of ['ru', 'uz', 'en']) {
      assert.ok(E.lessonFor(t.id, l), `lesson ${t.id} ${l}`);
      assert.ok(E.topicFor(t.id, l).name, `name ${t.id} ${l}`);
    }
  }
  for (const a of ['A', 'B', 'C', 'D']) assert.ok(E.TOPICS.some((t) => t.area === a), 'area ' + a);
});

test('every pool question is valid and translated', () => {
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
        assert.ok(!bad(y.q) && !(y.o || []).some((s) => s === undefined || bad(s)), `text ${q.id} ${l}`);
      }
      if (q.k === 'multi') for (const p of q.parts) if (p.k === 'num') assert.ok(Number.isFinite(p.a), 'part ' + q.id);
    }
  }
});

test('mock exam: 40 tests and 2 tasks of 10 marks', () => {
  for (let s = 0; s < 60; s++) {
    const e = E.buildExam(s);
    assert.equal(e.sectionA.length, 40, 'seed ' + s);
    assert.equal(new Set(e.sectionA).size, 40);
    assert.equal(e.sectionB.length, 2);
    for (const id of e.sectionB) {
      const [tid, L, i] = id.split('|');
      const q = E.getQ(tid, +L, +i);
      assert.equal(q.k, 'multi', id);
      assert.equal(q.parts.reduce((s, p) => s + (p.m || 0), 0), 10, 'marks ' + id);
    }
    assert.ok(E.EXAM_SECTION_C.assets.includes(e.sectionB[0].split('|')[0]));
    assert.ok(E.EXAM_SECTION_C.result.includes(e.sectionB[1].split('|')[0]));
  }
});

test('mini exams build full sets', () => {
  for (const m of E.MINI_EXAMS) assert.equal(E.buildMini(m.id, 1).length, m.n, m.id);
});
