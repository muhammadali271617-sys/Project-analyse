// Content localisation. Russian is the base language; uz (Latin) and en are overlays keyed by stable ids.
// Missing translations fall back to Russian, so partial packs are safe to ship.
import { TOPICS, TMAP, pool } from './core.js';
import { GLOSSARY, FORMULAS } from './reference.js';
import { XTR } from './content/_meta.js';
import UZ from './content/i18n/uz/base.js';
import EN from './content/i18n/en/base.js';
import UZ_Q1 from './content/i18n/uz/questions_l1.js';
import EN_Q1 from './content/i18n/en/questions_l1.js';
import { CARDS } from './cards.js';
import UZ_T1 from './content/i18n/uz/theory_1.js';
import EN_T1 from './content/i18n/en/theory_1.js';
import UZ_T2 from './content/i18n/uz/theory_2.js';
import EN_T2 from './content/i18n/en/theory_2.js';
import UZ_T3 from './content/i18n/uz/theory_3.js';
import EN_T3 from './content/i18n/en/theory_3.js';
import UZ_T4 from './content/i18n/uz/theory_4.js';
import EN_T4 from './content/i18n/en/theory_4.js';
import UZ_T5 from './content/i18n/uz/theory_5.js';
import EN_T5 from './content/i18n/en/theory_5.js';
import UZ_T6 from './content/i18n/uz/theory_6.js';
import EN_T6 from './content/i18n/en/theory_6.js';
import UZ_T7 from './content/i18n/uz/theory_7.js';
import EN_T7 from './content/i18n/en/theory_7.js';
import UZ_T8 from './content/i18n/uz/theory_8.js';
import EN_T8 from './content/i18n/en/theory_8.js';
import GEN_KEYS from './content/i18n/gen_keys.js';
import { trGenerated } from './genfrag.js';
import GEN_PACKS from './content/i18n/gen_packs.js';
import Q_PACKS from './content/i18n/q_packs.js';
import LESSON_PACKS from './content/i18n/lesson_packs.js';
import { LESSONS } from './lessons.js';

const LANGS = ['ru', 'uz', 'en'];
const TR = { uz: UZ, en: EN };
UZ.questions = Object.assign({}, UZ_Q1);
EN.questions = Object.assign({}, EN_Q1);
for (const [lang, packs] of Object.entries(Q_PACKS)) for (const pack of packs) Object.assign(TR[lang].questions, pack);

/** Syllabus areas A–H. */
const AREAS = {
  A: 'Контекст финансовой отчётности', B: 'Качественные характеристики', C: 'Двойная запись и документы', D: 'Учёт операций',
  E: 'Пробный баланс и сверки', F: 'Подготовка отчётности', G: 'Консолидация', H: 'Интерпретация',
};
UZ.areas = {
  A: 'Moliyaviy hisobot konteksti', B: 'Sifat xususiyatlari', C: 'Ikki tomonlama yozuv va hujjatlar', D: 'Operatsiyalar hisobi',
  E: 'Sinov balansi va solishtirishlar', F: 'Hisobot tayyorlash', G: 'Konsolidatsiya', H: 'Tahlil va talqin',
};
EN.areas = {
  A: 'The context of financial reporting', B: 'Qualitative characteristics', C: 'Double entry and documents', D: 'Recording transactions',
  E: 'Trial balance and reconciliations', F: 'Preparing financial statements', G: 'Consolidation', H: 'Interpretation',
};
const TF = { uz: ['To‘g‘rimi yoki yo‘qmi?', ['To‘g‘ri', 'Noto‘g‘ri'], 'To‘g‘ri', 'Noto‘g‘ri'], en: ['True or false?', ['True', 'False'], 'True', 'False'] };
const CARD_UI = { uz: { term: 'Inglizcha qanday: ', formula: 'Formula: ' }, en: { term: 'In English: ', formula: 'Formula: ' } };
// English topic names already live in the engine.
for (const t of TOPICS) EN.topics[t.id] = Object.assign({ name: t.en }, EN.topics[t.id]);
// theory and hints, merged per topic
for (const [lang, packs] of [['uz', [UZ_T1, UZ_T2, UZ_T3, UZ_T4, UZ_T5, UZ_T6, UZ_T7, UZ_T8]], ['en', [EN_T1, EN_T2, EN_T3, EN_T4, EN_T5, EN_T6, EN_T7, EN_T8]]]) for (const pack of packs) for (const [tid, v] of Object.entries(pack)) TR[lang].topics[tid] = Object.assign({}, TR[lang].topics[tid], v);

// generator text nodes: translation arrays aligned with GEN_KEYS[tid]
const GEN = { uz: {}, en: {} };
for (const [lang, packs] of Object.entries(GEN_PACKS)) for (const pack of packs) for (const [tid, arr] of Object.entries(pack)) {
  const keys = GEN_KEYS[tid] || [];
  arr.forEach((tr, i) => { if (tr && keys[i] !== undefined) GEN[lang][keys[i]] = tr; });
}

function localize(kind, id, lang, fallback) {
  if (lang === 'ru' || !TR[lang]) return fallback;
  let v = TR[lang][kind] && TR[lang][kind][id];
  if (v === undefined && kind === 'questions') v = XTR[lang] && XTR[lang][id]; // trilingual packs (x2)
  return v === undefined ? fallback : v;
}
/** Topic with name/theory/hint in the requested language (falls back to Russian per field). */
function topicFor(tid, lang) {
  const t = TMAP[tid];
  if (!t) return undefined;
  const tr = localize('topics', tid, lang, {});
  return Object.assign({}, t, { name: tr.name || t.name, theory: tr.theory || t.theory, hint: tr.hint || t.hint, lang });
}
/** Glossary rows [EN term, local term, explanation]. */
function glossaryFor(lang) {
  return GLOSSARY.map(([en, ru, ex]) => {
    const v = localize('glossary', en, lang, null);
    return v ? [en, v[0], v[1]] : [en, ru, ex];
  });
}
/** Formula rows [name, formula]. */
function formulasFor(lang) {
  return FORMULAS.map(([name, f]) => {
    const v = localize('formulas', name, lang, null);
    return v ? [v[0], v[1] || f] : [name, f];
  });
}
/** Areas map {A: name, ...} in the requested language. */
function areasFor(lang) {
  const out = {};
  for (const k of Object.keys(AREAS)) out[k] = localize('areas', k, lang, AREAS[k]);
  return out;
}
const conKey = (tid, c) => (c.meta ? c.meta.id : tid + '#' + TMAP[tid].con.indexOf(c));
function trQuestion(key, lang) { return localize('questions', key, lang, undefined); }
/** Translated copy of a question from getQ (same answer indices); untranslated questions come back unchanged. */
function localizeQ(q, lang) {
  if (!q || lang === 'ru' || !TR[lang] || !q.tid) return q;
  const sp = (pool(q.tid, q.L) || [])[q.i];
  if (!sp) return q;
  if (!sp.c) { // generated question: translate text nodes; untranslated pieces stay Russian
    const r = trGenerated(q, GEN[lang], lang);
    return r.miss ? r.q : Object.assign(r.q, { lang });
  }
  const v = trQuestion(conKey(q.tid, sp.c), lang);
  if (!v) return q;
  if (!Array.isArray(v[1])) return Object.assign({}, q, { q: TF[lang][0] + '<br><i>«' + v[0] + '»</i>', o: TF[lang][1].slice(), ex: v[1] || q.ex, lang });
  const map = q.o.map((s) => sp.c.o.indexOf(s));
  if (map.some((k) => k < 0 || k >= v[1].length)) return q;
  return Object.assign({}, q, { q: v[0], o: map.map((k) => v[1][k]), ex: v[2] === undefined ? q.ex : v[2], lang });
}
/** Flashcard in the requested language (falls back to Russian when a piece is missing). */
function cardFor(card, lang) {
  if (!card || lang === 'ru' || !TR[lang] || !card.src) return card;
  const src = card.src, ui = CARD_UI[lang];
  if (src.kind === 'glossary') {
    const v = localize('glossary', src.key, lang, null);
    if (!v) return card;
    return Object.assign({}, card, src.dir === 'en' ? { front: '<b>' + src.key + '</b>', back: v[0] + '<br>' + v[1] } : { front: ui.term + '<b>' + v[0] + '</b>?', back: '<b>' + src.key + '</b><br>' + v[1] }, { lang });
  }
  if (src.kind === 'formula') {
    const f = FORMULAS.find((x) => x[0] === src.key), v = localize('formulas', src.key, lang, null);
    return v ? Object.assign({}, card, { front: ui.formula + '<b>' + v[0] + '</b>', back: v[1] || f[1], lang }) : card;
  }
  if (src.kind === 'hand') {
    const v = localize('cards', src.key, lang, null);
    return v ? Object.assign({}, card, { front: '<b>' + v[0] + '</b>', back: v[1], lang }) : card;
  }
  if (src.kind === 'question') {
    const v = trQuestion(src.key, lang), c = TMAP[src.tid].con[src.idx];
    if (!v) return card;
    if (!Array.isArray(v[1])) return Object.assign({}, card, { front: TF[lang][0] + '<br><i>«' + v[0] + '»</i>', back: '<b>' + (c.a === 0 ? TF[lang][2] : TF[lang][3]) + '</b><br>' + v[1], lang });
    const ans = c.k === 'mr' ? c.a.map((k) => '• ' + v[1][k]).join('<br>') : v[1][c.a];
    return Object.assign({}, card, { front: v[0], back: '<b>' + ans + '</b>' + (v[2] ? '<br>' + v[2] : ''), lang });
  }
  return card;
}

// lessons: translations overlay the Russian blocks by index; untranslated pieces stay Russian
const LTR = { uz: {}, en: {} };
for (const [lang, packs] of Object.entries(LESSON_PACKS)) for (const pack of packs) Object.assign(LTR[lang], pack);
const pairs = (src, names) => src.map((r, i) => [names && names[i] != null ? names[i] : r[0], ...r.slice(1)]);
/** Lesson for a topic in the requested language; lang is set only when every block and check question is translated. */
function lessonFor(tid, lang) {
  const L = LESSONS[tid];
  if (!L) return null;
  const tr = lang !== 'ru' && LTR[lang] ? LTR[lang][tid] : null;
  if (!tr) return L;
  const tb = tr.blocks || [], tc = tr.check || [];
  const blocks = L.blocks.map((b, i) => {
    const t = tb[i];
    if (!t) return b;
    const o = Object.assign({}, b);
    for (const f of ['title', 'html', 'note', 'f', 'calc', 'name', 'items']) if (t[f] != null) o[f] = t[f];
    if (b.rows) o.rows = pairs(b.rows, t.rows);
    if (b.dr) o.dr = pairs(b.dr, t.dr);
    if (b.cr) o.cr = pairs(b.cr, t.cr);
    return o;
  });
  const check = (L.check || []).map((c, i) => (tc[i] ? Object.assign({}, c, { q: tc[i].q, o: tc[i].o && tc[i].o.length === c.o.length ? tc[i].o : c.o, ex: tc[i].ex != null ? tc[i].ex : c.ex }) : c));
  const full = L.blocks.every((b, i) => tb[i]) && (L.check || []).every((c, i) => tc[i]);
  return Object.assign({}, L, { blocks, check }, full ? { lang } : {});
}
/** Share of items translated per kind, for progress tracking. */
function coverage(lang) {
  const n = (kind, keys) => keys.filter((k) => localize(kind, k, lang, undefined) !== undefined).length / keys.length;
  return {
    topics: n('topics', TOPICS.map((t) => t.id)),
    theory: TOPICS.filter((t) => (localize('topics', t.id, lang, {}) || {}).theory).length / TOPICS.length,
    glossary: n('glossary', GLOSSARY.map((g) => g[0])),
    formulas: n('formulas', FORMULAS.map((f) => f[0])),
    questions: n('questions', TOPICS.flatMap((t) => t.con.map((c) => conKey(t.id, c)))),
    cards: CARDS.filter((c) => cardFor(c, lang).lang === lang).length / CARDS.length,
    lessons: Object.keys(LESSONS).length ? Object.keys(LESSONS).filter((t) => lessonFor(t, lang).lang === lang).length / Object.keys(LESSONS).length : 0,
    generated: (() => { const all = Object.values(GEN_KEYS).flat(); return all.filter((k) => GEN[lang][k]).length / all.length; })(),
  };
}

export { LANGS, AREAS, TR as TRANSLATIONS, localize, topicFor, glossaryFor, formulasFor, areasFor, localizeQ, cardFor, coverage, lessonFor, GEN as GEN_TRANSLATIONS, LTR as LESSON_TRANSLATIONS };
