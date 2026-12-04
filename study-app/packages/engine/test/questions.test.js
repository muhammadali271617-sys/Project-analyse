// Generates every question in every pool (all topics, all levels) and checks it is well-formed.
// Generation is seeded, so a failure here reproduces exactly with the printed id.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS, LEVELS, pool, getQ, scoreQ, ansText } from '../src/index.js';

const strip = (s) => String(s ?? '').replace(/<[^>]+>/g, ' ');

function problems(q) {
  const out = [];
  const text = strip(q.q);
  if (/Ошибка генерации/.test(text)) out.push('generation failed');
  if (/\bNaN\b|undefined|Infinity/.test(text)) out.push('bad value in question text');
  if (q.k === 'mcq' || q.k === 'mr') {
    if (!Array.isArray(q.o) || q.o.length < 2) out.push('fewer than 2 options');
    const opts = (q.o || []).map((o) => strip(o).trim());
    if (new Set(opts).size !== opts.length) out.push('duplicate options: ' + opts.join(' | '));
    if (opts.some((o) => /\bNaN\b|undefined|Infinity/.test(o))) out.push('bad value in options');
    const ans = Array.isArray(q.a) ? q.a : [q.a];
    if (ans.some((a) => !Number.isInteger(a) || a < 0 || a >= q.o.length)) out.push('answer index out of range');
    if (q.k === 'mr' && ans.length === 0) out.push('multi-response without correct answers');
  }
  if (q.k === 'num' && !Number.isFinite(q.a)) out.push('numeric answer not finite: ' + q.a);
  if (q.k === 'multi') q.parts.forEach((p, i) => problems(p).forEach((m) => out.push('part ' + (i + 1) + ': ' + m)));
  return out;
}

for (const t of TOPICS) {
  test(`topic ${t.id}: every pooled question is well-formed and scores its own answer as correct`, () => {
    const bad = [];
    for (const L of LEVELS.map((l) => l.n)) {
      const n = pool(t.id, L).length;
      for (let i = 0; i < n; i++) {
        const q = getQ(t.id, L, i);
        const p = problems(q);
        if (!p.length && q.k !== 'multi') {
          const s = scoreQ(q, q.k === 'num' ? String(q.a) : q.a);
          if (!s.ok) p.push('own answer not accepted: ' + ansText(q));
        }
        if (p.length) bad.push(`${q.id}: ${p.join('; ')}`);
      }
    }
    assert.deepEqual(bad, []);
  });
}

test('generation is deterministic for the same id', () => {
  const t = TOPICS[0].id;
  assert.equal(JSON.stringify(getQ(t, 1, 0)), JSON.stringify(getQ(t, 1, 0)));
});

test('duplicate-option guard: the known bad seed for allowance/provision templates is regenerated', async () => {
  const { RNG, hasDupOptions } = await import('../src/core.js');
  const rec = TOPICS.find((t) => t.id === 'rec').tpl[1];
  const raw = rec.fn(RNG('stress100'), 1); // closing allowance == change: two identical distractors
  assert.equal(hasDupOptions(raw), true);
  assert.equal(hasDupOptions({ k: 'mcq', o: ['a', 'b'] }), false);
});
