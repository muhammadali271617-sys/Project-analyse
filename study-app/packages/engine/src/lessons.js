// Detailed lessons per topic (Russian source). Each lesson: { blocks: [...], check: [{q, o, a, ex}] }.
// Block kinds: explain {title, html} · example {title, html} · journal {title, rows: [[account, dr|null, cr|null]], note}
// · taccount {title, name, dr: [[label, amount]], cr: [[label, amount]]} · formula {title, f, calc} · mistakes {title, items: [html]} · tip {html}
import PACKS from './content/lessons/index.js';

const LESSONS = {};
for (const pack of PACKS) Object.assign(LESSONS, pack);
const BLOCK_KINDS = ['explain', 'example', 'journal', 'taccount', 'formula', 'mistakes', 'tip'];

/** Structural problems of a lesson (empty array when valid). */
function lessonProblems(tid, L = LESSONS[tid]) {
  const p = [], near = (a, b) => Math.abs(a - b) < 0.005;
  if (!L || !Array.isArray(L.blocks)) return ['no lesson'];
  L.blocks.forEach((b, i) => {
    if (!BLOCK_KINDS.includes(b.k)) p.push(i + ': kind ' + b.k);
    if (b.k === 'journal') {
      const dr = b.rows.reduce((s, r) => s + (r[1] || 0), 0), cr = b.rows.reduce((s, r) => s + (r[2] || 0), 0);
      if (!near(dr, cr)) p.push(i + ': journal Dr ' + dr + ' ≠ Cr ' + cr);
    }
    if (b.k === 'taccount') {
      const dr = b.dr.reduce((s, r) => s + r[1], 0), cr = b.cr.reduce((s, r) => s + r[1], 0);
      if (!near(dr, cr)) p.push(i + ': T-account Dr ' + dr + ' ≠ Cr ' + cr);
    }
    if (b.k === 'mistakes' && !(b.items || []).length) p.push(i + ': no items');
    if (['explain', 'example', 'tip'].includes(b.k) && !b.html) p.push(i + ': no html');
  });
  (L.check || []).forEach((c, i) => { if (!Array.isArray(c.o) || !(c.a >= 0 && c.a < c.o.length)) p.push('check ' + i + ': bad a'); });
  return p;
}

export { LESSONS, BLOCK_KINDS, lessonProblems };
