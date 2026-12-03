// Shared helpers for content packs: metadata tagging and quality checks (Dr = Cr).
'use strict';
import { N, TMAP, bank, con, conMR, conTF, tpl, extStart, extEnd } from '../core.js';
export { extStart, extEnd };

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


/* ---------- trilingual questions (pack x2): Russian registers the question, uz/en go to XTR ---------- */
export const XTR = { uz: {}, en: {} };
// X(tid, subtopic, ref).mcq(lv, ru, uz, en) where each language is [question, options (correct first), explanation];
// .mr(lv, answers, ru, uz, en) with options in the same order in every language;
// .tf(lv, isTrue, ru, uz, en) where each language is [statement, explanation].
export function X(tid, sub, ref) {
  const t = TMAP[tid];
  const reg = (uz, en) => {
    const it = t.con[t.con.length - 1], id = it.meta.id;
    if (uz) XTR.uz[id] = uz;
    if (en) XTR.en[id] = en;
    const n = (v) => (Array.isArray(v[1]) ? v[1].length : null);
    if (it.k !== 'mcq' || !it.fixed) for (const v of [uz, en]) if (v && n(v) !== it.o.length) throw new Error(id + ': options differ between languages');
  };
  return {
    mcq(lv, ru, uz, en) { con(tid, lv, ru[0], ru[1], ru[2]); tagLast(t.con, tid, 'X', sub, ref, 'MCQ'); reg(uz, en); return this; },
    mr(lv, a, ru, uz, en) { conMR(tid, lv, ru[0], ru[1], a, ru[2]); tagLast(t.con, tid, 'X', sub, ref, 'MR'); reg(uz, en); return this; },
    tf(lv, v, ru, uz, en) { conTF(tid, lv, ru[0], v, ru[1]); tagLast(t.con, tid, 'X', sub, ref, 'TF'); reg(uz, en); return this; },
  };
}
// Classification items as separate questions (each item is its own question, so it counts as new content):
// XB(tid, lv, sub, ref, { ru: [question, labels[]], uz: [...], en: [...] }, items) where items are [label index, ru, uz, en].
// Options are the correct label plus up to three others, in the same order in every language.
export function XB(tid, lv, sub, ref, head, items) {
  // Each item goes to one level of lv in turn (one copy per question, spread over the levels).
  const b = X(tid, sub, ref), L = head.ru[1].length, lvl = (n) => String(lv)[n % String(lv).length];
  items.forEach(([k, ...txt], n) => {
    const others = [];
    for (let j = 0; j < L; j++) { const i = (k + 1 + j + n) % L; if (i !== k && !others.includes(i)) others.push(i); }
    const idx = [k, ...others.slice(0, 3)];
    const make = (h, t, ans) => [h[0] + '<br><b>' + t + '</b>', idx.map((i) => h[1][i]), ans + ': ' + h[1][k] + '.'];
    b.mcq(lvl(n), make(head.ru, txt[0], 'Правильный ответ'), make(head.uz, txt[1], 'To‘g‘ri javob'), make(head.en, txt[2], 'Correct answer'));
  });
  // Reverse questions: for a given answer, pick the matching case among cases with other answers.
  items.forEach(([k, ...txt], n) => {
    const pool = items.map((it, j) => j).filter((j) => items[j][0] !== k);
    if (pool.length < 3) return;
    const pick = [0, 1, 2].map((j) => pool[(n * 3 + j * 5) % pool.length]);
    if (new Set(pick).size < 3) { pick.length = 0; for (let j = 0; pick.length < 3; j++) { const c = pool[(n + j) % pool.length]; if (!pick.includes(c)) pick.push(c); } }
    const make = (h, li, ask) => [h[0] + '<br>' + ask.replace('%', h[1][k]), [txt[li], ...pick.map((j) => items[j][li + 1])], '«' + txt[li] + '» → ' + h[1][k] + '.'];
    b.mcq(lvl(n + 1), make(head.ru, 0, 'Для какого случая правильный ответ — <b>%</b>?'), make(head.uz, 1, 'Qaysi holat uchun to‘g‘ri javob — <b>%</b>?'), make(head.en, 2, 'For which case is the correct answer <b>%</b>?'));
  });
}
