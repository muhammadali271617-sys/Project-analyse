// Shared helpers for content packs: metadata tagging and quality checks (Dr = Cr).
'use strict';
import { N, TMAP, bank, con, conMR, conTF, tpl } from '../core.js';

/* ---------- metadata & quality helpers ---------- */
const META = { syllabus: 'FA (F3) Sep 2025 – Aug 2026', checked: '2026-11-29', status: 'reviewed', pack: 'p1' };
const _n = {};
function nextId(tid, kind) { const k = tid + kind; _n[k] = (_n[k] || 0) + 1; return tid.toUpperCase() + '-' + kind + String(_n[k]).padStart(3, '0'); }
function tagLast(arr, tid, kind, sub, ref, type) {
  const it = arr[arr.length - 1];
  it.meta = Object.assign({ id: nextId(tid, kind), topic: tid, sub, diff: Number(String(it.lv)[0]), type, ref }, META);
}
// manual questions with metadata: C(tid, subtopic, Study Text ref).mcq(...).mr(...).tf(...)
export function C(tid, sub, ref) {
  const t = TMAP[tid];
  return {
    mcq(lv, q, o, ex, h) { con(tid, lv, q, o, ex, h); tagLast(t.con, tid, 'M', sub, ref, 'MCQ'); return this; },
    mr(lv, q, o, a, ex, h) { conMR(tid, lv, q, o, a, ex, h); tagLast(t.con, tid, 'M', sub, ref, 'MR'); return this; },
    tf(lv, s, v, ex, h) { conTF(tid, lv, s, v, ex, h); tagLast(t.con, tid, 'M', sub, ref, 'TF'); return this; },
  };
}
// generator with metadata
export function G(tid, lv, sub, ref, fn, w) { tpl(tid, lv, fn, w); tagLast(TMAP[tid].tpl, tid, 'G', sub, ref, 'generator'); }
export function B2(tid, lv, sub, ref, items, labels, qfn, exfn, opt) {
  const before = TMAP[tid].tpl.length;
  bank(tid, lv, items, labels, qfn, exfn, opt);
  for (let i = before; i < TMAP[tid].tpl.length; i++) {
    TMAP[tid].tpl[i].meta = Object.assign({ id: nextId(tid, 'G'), topic: tid, sub, diff: Number(String(TMAP[tid].tpl[i].lv)[0]), type: 'classification', ref }, META);
  }
}
// journal with Dr = Cr assertion
export function je(rows) {
  let d = 0, c = 0;
  for (const x of rows) { if (x[0] === 'Dr') d += x[2]; else c += x[2]; }
  if (Math.abs(d - c) > 0.005) throw new Error('Dr != Cr: ' + d + ' vs ' + c);
  return rows;
}
export const amt = (x) => N(x, Math.abs(x % 1) > 0.001 ? 2 : 0);
export const jeS = (rows) => rows.map((x) => x[0] + ' ' + x[1] + ' ' + amt(x[2])).join('; ');
export const uniq = (a) => a.filter((v, i) => a.indexOf(v) === i);
export const ST = (s) => 'FA Study Text: ' + s;

