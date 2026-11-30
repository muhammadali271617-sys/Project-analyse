import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS, LESSONS, lessonProblems, lessonFor, LESSON_TRANSLATIONS } from '../src/index.js';

const CYR = /[А-Яа-яЁё]/;

test('lessons: known topics and valid structure', () => {
  const ids = new Set(TOPICS.map((t) => t.id));
  for (const [tid, L] of Object.entries(LESSONS)) {
    assert.ok(ids.has(tid), 'unknown topic ' + tid);
    assert.deepEqual(lessonProblems(tid), [], tid);
    assert.ok(L.blocks.length >= 6 && L.blocks.length <= 12, tid + ' blocks ' + L.blocks.length);
    assert.ok(L.check.length >= 3 && L.check.length <= 5, tid + ' check ' + L.check.length);
  }
});

test('lesson translations: aligned, no Cyrillic, keep answers and numbers', () => {
  for (const [lang, packs] of Object.entries(LESSON_TRANSLATIONS)) for (const [tid, tr] of Object.entries(packs)) {
    const L = LESSONS[tid];
    assert.ok(L, lang + ' ' + tid);
    assert.ok(!CYR.test(JSON.stringify(tr)), lang + ' ' + tid + ' has Cyrillic');
    assert.equal((tr.blocks || []).length, L.blocks.length, lang + ' ' + tid + ' blocks');
    tr.blocks.forEach((t, i) => {
      const b = L.blocks[i];
      if (b.rows) assert.equal((t.rows || []).length, b.rows.length, lang + ' ' + tid + ' rows ' + i);
      if (b.dr) assert.equal((t.dr || []).length, b.dr.length, lang + ' ' + tid + ' dr ' + i);
      if (b.cr) assert.equal((t.cr || []).length, b.cr.length, lang + ' ' + tid + ' cr ' + i);
      if (b.items) assert.equal((t.items || []).length, b.items.length, lang + ' ' + tid + ' items ' + i);
    });
    assert.equal((tr.check || []).length, L.check.length, lang + ' ' + tid + ' check');
    tr.check.forEach((c, i) => assert.equal(c.o.length, L.check[i].o.length, lang + ' ' + tid + ' check o ' + i));
    const loc = lessonFor(tid, lang);
    assert.equal(loc.lang, lang);
    assert.deepEqual(loc.check.map((c) => c.a), L.check.map((c) => c.a));
    assert.deepEqual(lessonProblems(tid, loc), []);
  }
});

test('lessonFor falls back to Russian', () => {
  const tid = Object.keys(LESSONS)[0];
  assert.equal(lessonFor(tid, 'ru'), LESSONS[tid]);
  assert.equal(lessonFor('nope', 'en'), null);
});
