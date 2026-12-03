// Public FR (F7) API with the same names and shapes as the FA engine, so the app works unchanged:
// topics, glossary, formulas, localisation, lessons, flashcards, mini exams and the mock CBE.
'use strict';
import { TOPICS, TMAP, pool, hashStr, mulberry32, getQ } from '../core.js';
import { TR, AREAS3, pickL, LESSONS3, GLOSS3, FORM3, HAND3, META } from './kit.js';

const LANGS = ['ru', 'uz', 'en'];
const TF = { uz: ['To‘g‘rimi yoki yo‘qmi?', ['To‘g‘ri', 'Noto‘g‘ri'], 'To‘g‘ri', 'Noto‘g‘ri'], en: ['True or false?', ['True', 'False'], 'True', 'False'], ru: ['Верно или нет?', ['Верно', 'Неверно'], 'Верно', 'Неверно'] };

/* ---------- reference ---------- */
const GLOSSARY = GLOSS3.map(([en, term, ex]) => [en, pickL(term, 'ru'), pickL(ex, 'ru')]);
const FORMULAS = FORM3.map(([name, f]) => [pickL(name, 'ru'), pickL(f, 'ru')]);
const AREAS = pickL(AREAS3, 'ru');
const glossaryFor = (lang) => GLOSS3.map(([en, term, ex]) => [en, pickL(term, lang), pickL(ex, lang)]);
const formulasFor = (lang) => FORM3.map(([name, f]) => [pickL(name, lang), pickL(f, lang)]);
const areasFor = (lang) => pickL(AREAS3, lang);

function localize(kind, id, lang, fallback) {
  if (lang === 'ru' || !TR[lang]) return fallback;
  const v = TR[lang][kind] && TR[lang][kind][id];
  return v === undefined ? fallback : v;
}
function topicFor(tid, lang) {
  const t = TMAP[tid];
  if (!t) return undefined;
  const tr = localize('topics', tid, lang, {});
  return Object.assign({}, t, { name: tr.name || t.name, theory: tr.theory || t.theory, hint: tr.hint || t.hint, lang });
}

/* ---------- questions ---------- */
function trGen(q, lang) {
  const tr = q.tr && q.tr[lang];
  if (!tr) return q;
  const o = Object.assign({}, q, { q: tr.q, ex: tr.ex, h: tr.h || q.h, lang });
  if (q.o && q.o0 && tr.o) o.o = q.o.map((s) => tr.o[q.o0.indexOf(s)] ?? s);
  if (q.parts) o.parts = q.parts.map((p) => trGen(p, lang));
  return o;
}
/** Translated copy of a question from getQ (same answer indices). */
function localizeQ(q, lang) {
  if (!q || lang === 'ru' || !TR[lang] || !q.tid) return q;
  if (q.tr) return trGen(q, lang);
  const sp = (pool(q.tid, q.L) || [])[q.i];
  if (!sp || !sp.c || !sp.c.meta) return q;
  const v = TR[lang].questions[sp.c.meta.id];
  if (!v) return q;
  if (!Array.isArray(v[1])) return Object.assign({}, q, { q: TF[lang][0] + '<br><i>«' + v[0] + '»</i>', o: TF[lang][1].slice(), ex: v[1] || q.ex, lang });
  const map = q.o.map((s) => sp.c.o.indexOf(s));
  if (map.some((k) => k < 0 || k >= v[1].length)) return q;
  return Object.assign({}, q, { q: v[0], o: map.map((k) => v[1][k]), ex: v[2] === undefined ? q.ex : v[2], lang });
}

/* ---------- lessons ---------- */
const LESSONS = {};
for (const tid of Object.keys(LESSONS3)) LESSONS[tid] = pickL(LESSONS3[tid], 'ru');
function lessonFor(tid, lang) {
  const L = LESSONS3[tid];
  if (!L) return null;
  return Object.assign(pickL(L, lang), { lang });
}

/* ---------- flashcards ---------- */
const CARDS = [];
const UI = { ru: { term: 'Как по-английски: ', formula: 'Формула: ' }, uz: { term: 'Inglizcha qanday: ', formula: 'Formula: ' }, en: { term: 'In English: ', formula: 'Formula: ' } };
const addCard = (prefix, i, tid, make) => {
  const c = { id: prefix + '-' + String(i + 1).padStart(4, '0'), tid, make, meta: Object.assign({ topic: tid }, META) };
  Object.assign(c, make('ru'));
  CARDS.push(c);
};
GLOSS3.forEach(([en, term, ex, tid], i) => {
  addCard('FGL', i, tid, (l) => ({ front: '<b>' + en + '</b>', back: pickL(term, l) + '<br>' + pickL(ex, l) }));
  addCard('FGR', i, tid, (l) => ({ front: UI[l].term + '<b>' + pickL(term, l) + '</b>?', back: '<b>' + en + '</b><br>' + pickL(ex, l) }));
});
FORM3.forEach(([name, f, tid], i) => addCard('FFM', i, tid, (l) => ({ front: UI[l].formula + '<b>' + pickL(name, l) + '</b>', back: pickL(f, l) })));
HAND3.forEach(([tid, f, b], i) => addCard('FHD', i, tid, (l) => ({ front: '<b>' + pickL(f, l) + '</b>', back: pickL(b, l) })));
let qi = 0;
for (const t of TOPICS) t.con.forEach((c) => {
  const id = c.meta && c.meta.id;
  addCard('FQ', qi++, t.id, (l) => {
    const v = l === 'ru' ? null : TR[l].questions[id];
    if (l !== 'ru' && !v) return {};
    if (c.fixed) { // true / false
      const stmt = v ? v[0] : c.q.replace(/^.*?<i>«|»<\/i>$/g, ''), ex = v ? v[1] : c.ex;
      return { front: TF[l][0] + '<br><i>«' + stmt + '»</i>', back: '<b>' + (c.a === 0 ? TF[l][2] : TF[l][3]) + '</b>' + (ex ? '<br>' + ex : '') };
    }
    const q = v ? v[0] : c.q, o = v ? v[1] : c.o, ex = v ? v[2] : c.ex;
    const ans = c.k === 'mr' ? c.a.map((k) => '• ' + o[k]).join('<br>') : o[c.a];
    return { front: q, back: '<b>' + ans + '</b>' + (ex ? '<br>' + ex : '') };
  });
});
function cardFor(card, lang) {
  if (!card || lang === 'ru' || !card.make) return card;
  const v = card.make(lang);
  return v.front ? Object.assign({}, card, v, { lang }) : card;
}

/* ---------- mini exams ---------- */
const MIXES = [
  ['MX-NCA', t3m('Внеоборотные активы целиком', 'Uzoq muddatli aktivlar to‘liq', 'Non-current assets in full'), ['ppe', 'grant', 'invp', 'int', 'imp', 'hfs'], 15, 30],
  ['MX-FI', t3m('Финансовые инструменты и аренда', 'Moliyaviy instrumentlar va ijara', 'Financial instruments and leases'), ['fil', 'fia', 'lease'], 12, 24],
  ['MX-PERF', t3m('Результаты: выручка, налог, EPS', 'Natijalar: tushum, soliq, EPS', 'Performance: revenue, tax, EPS'), ['rev', 'tax', 'eps', 'pol'], 15, 30],
  ['MX-GRP', t3m('Группы: всё вместе', 'Guruhlar: hammasi birga', 'Groups: everything together'), ['grp', 'cons', 'consPL', 'assoc', 'disp'], 15, 30],
  ['MX-INT', t3m('Анализ и интерпретация', 'Tahlil va talqin', 'Analysis and interpretation'), ['ratio', 'interp', 'scf', 'nfp'], 12, 24],
  ['MX-THEORY', t3m('Теория: framework, IAS 37, IAS 10, IAS 8', 'Nazariya: framework, IAS 37, IAS 10, IAS 8', 'Theory: framework, IAS 37, IAS 10, IAS 8'), ['cf', 'reg', 'prov', 'ias10', 'pol'], 12, 24],
  ['MX-SPRINT', t3m('Спринт: 10 вопросов из всего курса', 'Sprint: butun kursdan 10 ta savol', 'Sprint: 10 questions from the whole course'), null, 10, 18],
  ['MX-HALF', t3m('Пол-экзамена: 15 вопросов', 'Yarim imtihon: 15 ta savol', 'Half exam: 15 questions'), null, 15, 27],
];
function t3m(ru, uz, en) { return { ru, uz, en }; }
const MINI_EXAMS = [];
for (const t of TOPICS) MINI_EXAMS.push({ id: 'T-' + t.id, title: 'Мини-экзамен: ' + t.name, tids: [t.id], n: 10, minutes: 18 });
for (const a of Object.keys(AREAS3)) {
  const tids = TOPICS.filter((t) => t.area === a).map((t) => t.id);
  if (tids.length > 1) MINI_EXAMS.push({ id: 'A-' + a, title: 'Раздел ' + a + ': ' + AREAS3[a].ru, t: { uz: 'Bo‘lim ' + a + ': ' + AREAS3[a].uz, en: 'Section ' + a + ': ' + AREAS3[a].en }, tids, n: Math.min(20, 4 * tids.length), minutes: Math.min(36, 8 * tids.length) });
}
for (const [id, title, tids, n, minutes] of MIXES) MINI_EXAMS.push({ id, title: title.ru, t: { uz: title.uz, en: title.en }, tids: (tids || TOPICS.map((t) => t.id)).filter((x) => TMAP[x]), n, minutes });
function buildMini(id, seed = 0) {
  const m = MINI_EXAMS.find((x) => x.id === id);
  if (!m) throw new Error('unknown mini exam ' + id);
  const rnd = mulberry32(hashStr('mini:' + id + ':' + seed));
  const int = (k) => Math.floor(rnd() * k);
  const out = [], seen = new Set();
  for (let k = 0; out.length < m.n && k < m.n * 50; k++) {
    const tid = m.tids[(out.length + int(m.tids.length)) % m.tids.length], L = 2 + int(3), i = int(pool(tid, L).length), key = tid + '|' + L + '|' + i;
    if (!seen.has(key)) { seen.add(key); out.push({ tid, L, i }); }
  }
  return out;
}

/* ---------- mock exam: FR CBE ---------- */
// Section A: 15 objective questions × 2 marks. Section B: 3 cases × 5 objective questions × 2 marks
// (here five questions on one topic). Section C: 2 × 20 marks: one interpretation question and one
// preparation question (single entity or group). 3 hours, pass mark 50%.
const EXAM_SECTION_C = { interpretation: ['ratio', 'interp', 'scf'], preparation: ['fs', 'cons', 'consPL'] };
const CASE_TOPICS = ['ppe', 'invp', 'imp', 'hfs', 'inv', 'fil', 'fia', 'lease', 'prov', 'tax', 'rev', 'fx', 'eps', 'assoc', 'grant', 'int', 'scf', 'pol'];
function buildExam(seed = Date.now()) {
  const rnd = mulberry32(hashStr('f7exam:' + seed));
  const int = (n) => Math.floor(rnd() * n);
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = int(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const used = new Set();
  const pick = (tid, levels, wantMulti) => {
    if (!TMAP[tid]) return null;
    for (let k = 0; k < 120; k++) {
      const L = levels[int(levels.length)];
      const q = getQ(tid, L, int(pool(tid, L).length));
      if (q && (q.k === 'multi') === wantMulti && !used.has(q.id)) { used.add(q.id); return q.id; }
    }
    return null;
  };
  const sectionA = [];
  for (const tid of shuffle(TOPICS.map((t) => t.id))) {
    if (sectionA.length === 15) break;
    const id = pick(tid, [2, 3, 4], false);
    if (id) sectionA.push(id);
  }
  for (const tid of shuffle(CASE_TOPICS.filter((x) => TMAP[x])).slice(0, 3)) for (let n = 0; n < 5; n++) { const id = pick(tid, [2, 3, 4], false); if (id) sectionA.push(id); }
  const c1 = pick(EXAM_SECTION_C.interpretation[int(3)], [4], true) || pick('ratio', [4], true);
  const c2 = pick(EXAM_SECTION_C.preparation[int(3)], [4], true) || pick('fs', [4], true);
  return {
    seed, sectionA, sectionB: [c1, c2], minutes: 180, passMark: 50, marks: { a: 2, b: 20 },
    labels: { a: 'Section A + B (OT)', b: 'Section C' },
    info: {
      ru: ['Section A: 15 вопросов по 2 балла.', 'Section B: 3 кейса по 5 вопросов, по 2 балла.', 'Section C: 2 задачи по 20 баллов: анализ отчётности и подготовка отчётности (компания или группа).', 'Время 3 часа, проходной балл 50%. Подсказок и проверки по ходу нет, итог в конце.'],
      uz: ['Section A: 15 ta savol, har biri 2 ball.', 'Section B: 3 ta keys, har birida 5 ta savol, 2 balldan.', 'Section C: 20 balldan 2 ta masala: hisobot tahlili va hisobot tayyorlash (kompaniya yoki guruh).', 'Vaqt 3 soat, o‘tish bali 50%. Maslahat va oraliq tekshiruv yo‘q, natija oxirida.'],
      en: ['Section A: 15 questions, 2 marks each.', 'Section B: 3 cases of 5 questions, 2 marks each.', 'Section C: 2 questions of 20 marks: interpreting financial statements and preparing them (single entity or group).', 'Time 3 hours, pass mark 50%. No hints or checking along the way, the result is at the end.'],
    },
  };
}

/** Share of items translated per kind (all F7 content is written in three languages at once). */
function coverage(lang) {
  const qs = TOPICS.flatMap((t) => t.con.map((c) => c.meta && c.meta.id));
  return {
    topics: TOPICS.filter((t) => localize('topics', t.id, lang, {}).name).length / TOPICS.length,
    theory: TOPICS.filter((t) => localize('topics', t.id, lang, {}).theory).length / TOPICS.length,
    questions: qs.filter((id) => localize('questions', id, lang, undefined)).length / Math.max(1, qs.length),
    lessons: Object.keys(LESSONS3).length / Math.max(1, TOPICS.length),
  };
}

export { LANGS, AREAS, GLOSSARY, FORMULAS, TR as TRANSLATIONS, localize, topicFor, glossaryFor, formulasFor, areasFor, localizeQ, cardFor, coverage, lessonFor, LESSONS, CARDS, MINI_EXAMS, buildMini, buildExam, EXAM_SECTION_C };
