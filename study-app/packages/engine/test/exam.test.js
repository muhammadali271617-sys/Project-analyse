import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXAM_SECTION_B, TOPICS, buildExam, diversityReport } from '../src/index.js';

test('mock exam always has 35 + 2 questions with fixed Section B structure', () => {
  for (let s = 0; s < 200; s++) {
    const e = buildExam(s);
    assert.equal(e.sectionA.length, 35, `seed ${s}`);
    assert.equal(new Set(e.sectionA).size, 35, `duplicate in section A, seed ${s}`);
    const [b1, b2] = e.sectionB;
    assert.ok(b1 && EXAM_SECTION_B.consolidation.includes(b1.split('|')[0]), `B1 not consolidation: ${b1}`);
    assert.ok(b2 && EXAM_SECTION_B.singleEntity.includes(b2.split('|')[0]), `B2 not single entity: ${b2}`);
    // every topic appears in section A at least once
    const seen = new Set(e.sectionA.map((id) => id.split('|')[0]));
    assert.ok(TOPICS.every((t) => seen.has(t.id)), `topic missing, seed ${s}`);
  }
});

test('same seed builds the same paper', () => {
  assert.deepEqual(buildExam('x1'), buildExam('x1'));
});

test('pool variety: at most 3% exact duplicates', () => {
  const r = diversityReport();
  const total = r.reduce((s, x) => s + x.total, 0);
  const unique = r.reduce((s, x) => s + x.unique, 0);
  assert.ok(unique / total >= 0.97, `unique ${unique} of ${total}`);
});
