// FR (F7) content kit: every piece of text is written in three languages at once, so nothing waits for a
// translation pass. A text value is either a plain string (the same in every language, e.g. "$1,200")
// or {ru, uz, en}. The shared core (registry, pools, RNG, scoring) is reused as is.
'use strict';
import { TMAP, topic, con, conMR, conTF, tpl, numOpts, M, N, P } from '../core.js';

export const META = { syllabus: 'FR (F7) Sep 2026 – Jun 2027', checked: '2026-12-03' };
let PFX = 'F7-';
/** Lets another course (НСБУ) reuse this kit with its own question id prefix and META; call before any content. */
export function configureKit({ prefix, meta }) { if (prefix) PFX = prefix; if (meta) { for (const k of Object.keys(META)) delete META[k]; Object.assign(META, meta); } }
export const t3 = (ru, uz, en) => ({ ru, uz, en });
const isT3 = (v) => v && typeof v === 'object' && !Array.isArray(v) && 'ru' in v;
/** Picks one language from a text value, recursively through arrays and plain objects. */
export function pickL(v, lang) {
  if (isT3(v)) return v[lang] ?? v.ru;
  if (Array.isArray(v)) return v.map((x) => pickL(x, lang));
  if (v && typeof v === 'object') { const o = {}; for (const k of Object.keys(v)) o[k] = pickL(v[k], lang); return o; }
  return v;
}

/* ---------- translations store ---------- */
export const TR = { uz: { topics: {}, questions: {} }, en: { topics: {}, questions: {} } };
export const AREAS3 = {};
export function area(k, name) { AREAS3[k] = name; }

/** Registers a topic: T('ppe', 'B', '🏗️', t3(ru, uz, en)). The English name is also the engine's `en`. */
export function T(id, ar, icon, name) {
  topic(id, name.ru, name.en, icon, ar);
  TR.uz.topics[id] = { name: name.uz };
  TR.en.topics[id] = { name: name.en };
}
/** Theory HTML and a one-line hint for a topic. */
export function TH(id, html, hint) {
  TMAP[id].theory = html.ru;
  if (hint) TMAP[id].hint = hint.ru;
  for (const l of ['uz', 'en']) Object.assign(TR[l].topics[id], { theory: html[l] }, hint ? { hint: hint[l] } : {});
}

/* ---------- manual questions ---------- */
const _n = {};
const nextId = (tid) => { _n[tid] = (_n[tid] || 0) + 1; return PFX + tid.toUpperCase() + '-' + String(_n[tid]).padStart(3, '0'); };
function tag(tid, sub, type) {
  const it = TMAP[tid].con[TMAP[tid].con.length - 1];
  it.meta = Object.assign({ id: nextId(tid), topic: tid, sub, diff: Number(String(it.lv)[0]), type }, META);
  return it;
}
// Q(tid, sub).mcq(lv, ru, uz, en)  each language: [question, options (correct first), explanation]
//          .mr(lv, answers, ru, uz, en)  options in the same order in every language
//          .tf(lv, isTrue, ru, uz, en)  each language: [statement, explanation]
export function Q(tid, sub) {
  const reg = (it, uz, en) => {
    TR.uz.questions[it.meta.id] = uz;
    TR.en.questions[it.meta.id] = en;
    if (!it.fixed) for (const v of [uz, en]) if (!Array.isArray(v[1]) || v[1].length !== it.o.length) throw new Error(it.meta.id + ': options differ between languages');
  };
  return {
    mcq(lv, ru, uz, en) { con(tid, lv, ru[0], ru[1], ru[2]); reg(tag(tid, sub, 'MCQ'), uz, en); return this; },
    mr(lv, a, ru, uz, en) { conMR(tid, lv, ru[0], ru[1], a, ru[2]); reg(tag(tid, sub, 'MR'), uz, en); return this; },
    tf(lv, v, ru, uz, en) { conTF(tid, lv, ru[0], v, ru[1]); reg(tag(tid, sub, 'TF'), uz, en); return this; },
  };
}
/** Several true/false statements at once: TFS(tid, sub, lv, [[isTrue, ru, uz, en], ...]) with [statement, explanation]. */
export function TFS(tid, sub, lv, rows) { const b = Q(tid, sub); for (const [v, ru, uz, en] of rows) b.tf(lv, v, ru, uz, en); }

/* ---------- generators ---------- */
// GN(tid, levels, sub, fn, w): fn(r, L) returns a question whose texts are t3 values:
//   {k: 'mcq', q: t3, o: [strings or t3] (correct first), ex: t3}
//   {k: 'num', q: t3, a: number, ex: t3, unit, dp, tol}
//   {k: 'mr', q: t3, o: [...], a: [indexes], ex: t3}
//   {k: 'multi', q: t3, parts: [question with m (marks)], ex: t3}
// Russian is what the engine stores; tr.uz / tr.en keep the other languages and o0 the original option order.
function build(x) {
  const out = Object.assign({}, x);
  if (x.k === 'mcq' && x.a === undefined) out.a = 0;
  out.q = pickL(x.q, 'ru');
  out.ex = pickL(x.ex || '', 'ru');
  out.h = x.h ? pickL(x.h, 'ru') : undefined;
  out.tr = {};
  for (const l of ['uz', 'en']) out.tr[l] = { q: pickL(x.q, l), ex: pickL(x.ex || '', l), o: x.o ? pickL(x.o, l) : undefined, h: x.h ? pickL(x.h, l) : undefined };
  if (x.o) { out.o = pickL(x.o, 'ru'); out.o0 = out.o.slice(); }
  if (x.k === 'multi') out.parts = x.parts.map(build);
  return out;
}
const _g = {};
export function GN(tid, lv, sub, fn, w) {
  tpl(tid, lv, (r, L) => { const x = fn(r, L); return x ? build(x) : null; }, w);
  const it = TMAP[tid].tpl[TMAP[tid].tpl.length - 1];
  _g[tid] = (_g[tid] || 0) + 1;
  it.meta = Object.assign({ id: PFX + tid.toUpperCase() + '-G' + String(_g[tid]).padStart(3, '0'), topic: tid, sub, diff: Number(String(lv)[0]), type: 'generator' }, META);
}
/** Numeric MCQ options: correct first, distinct distractors (money by default). */
export function opts(r, correct, dis, fmt) { return numOpts(r, correct, dis, fmt || M).o; }
/** Money with $ and thousands separators; k() for $000 figures. */
export const $ = (n) => M(n);
export const k = (n) => (n < 0 ? '(' + N(-n) + ')' : N(n));
export const pc = (x, d) => P(x, d === undefined ? 1 : d);
export { N, M, P };

/* ---------- lessons ---------- */
// Lesson blocks as in the FA app (explain, example, journal, taccount, formula, mistakes, tip) with t3 texts.
export const LESSONS3 = {};
export function LS(tid, blocks, check) { LESSONS3[tid] = { blocks, check }; }

/* ---------- glossary, formulas, hand cards ---------- */
export const GLOSS3 = []; // [EN term, t3 local term, t3 explanation, tid]
export const FORM3 = []; // [t3 name, formula (string or t3), tid]
export const HAND3 = []; // [tid, t3 front, t3 back]
export const GL = (tid, rows) => rows.forEach(([en, term, ex]) => GLOSS3.push([en, term, ex, tid]));
export const FM = (tid, rows) => rows.forEach(([name, f]) => FORM3.push([name, f, tid]));
export const HC = (tid, rows) => rows.forEach(([f, b]) => HAND3.push([tid, f, b]));
