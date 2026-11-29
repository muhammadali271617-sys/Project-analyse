// Measures how varied the question pools really are. A pool of 280 questions per topic can come from a
// handful of templates, so the size alone overstates variety. Two measures:
//  - unique: different text or options (same template with new numbers counts as new);
//  - situations: different wording once all numbers are masked (a rough count of distinct tasks).
import { LEVELS, TOPICS, getQ, pool } from './core.js';

const strip = (s) => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const mask = (s) => strip(s).replace(/[\d.,]+/g, '#');

export function diversity(tid) {
  const texts = new Set();
  const situations = new Set();
  let total = 0;
  for (const { n: L } of LEVELS) {
    for (let i = 0; i < pool(tid, L).length; i++) {
      const q = getQ(tid, L, i);
      const parts = q.parts ? q.parts.map((p) => strip(p.q)).join('|') : '';
      texts.add(strip(q.q) + '|' + (q.o || []).map(strip).join('|') + parts);
      situations.add(mask(q.q));
      total++;
    }
  }
  return { tid, total, unique: texts.size, situations: situations.size };
}

export function diversityReport() {
  return TOPICS.map((t) => diversity(t.id));
}
