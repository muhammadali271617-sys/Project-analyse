// Builds a mock CBE paper with the fixed FA structure:
//  Section A: 35 objective questions × 2 marks, every topic covered at least once.
//  Section B: exactly two 15-mark questions:
//    B1 — consolidation (group statement of financial position or group profit or loss);
//    B2 — accounts preparation for a single entity (financial statements or statement of cash flows).
// The trainer this came from picked B1/B2 the same way but with Math.random; here it is seeded, so a
// paper can be rebuilt from its seed and checked in tests.
import { LEVELS, TOPICS, getQ, hashStr, mulberry32, pool } from './core.js';

export const EXAM_SECTION_B = {
  consolidation: ['cons', 'consPL'],
  singleEntity: ['fs', 'scf'],
};
const SECTION_B_TOPICS = new Set([...EXAM_SECTION_B.consolidation, ...EXAM_SECTION_B.singleEntity]);

export function buildExam(seed = Date.now()) {
  const rnd = mulberry32(hashStr('exam:' + seed));
  const int = (n) => Math.floor(rnd() * n);
  const shuffle = (a) => {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = int(i + 1);
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };
  const used = new Set();
  const pick = (tid, levels, wantMulti) => {
    for (let k = 0; k < 80; k++) {
      const L = levels[int(levels.length)];
      const q = getQ(tid, L, int(pool(tid, L).length));
      if (q && (q.k === 'multi') === wantMulti && !used.has(q.id)) {
        used.add(q.id);
        return q.id;
      }
    }
    return null;
  };

  const tids = shuffle(TOPICS.map((t) => t.id));
  const order = tids.concat(shuffle(tids)).concat(shuffle(tids));
  const sectionA = [];
  for (const tid of order) {
    if (sectionA.length === 35) break;
    const id = pick(tid, [2, 3, 4], false);
    if (id) sectionA.push(id);
  }
  const b1 = pick(EXAM_SECTION_B.consolidation[int(2)], [4], true);
  const b2 = pick(EXAM_SECTION_B.singleEntity[int(2)], [4], true);
  return { seed, sectionA, sectionB: [b1, b2], minutes: 120, passMark: 50, marks: { a: 2, b: 15 } };
}

export { SECTION_B_TOPICS };
