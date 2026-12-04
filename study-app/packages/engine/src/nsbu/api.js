// Public НСБУ API (copy of the FR one) with the same names and shapes as the FA engine, so the app works unchanged:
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
  addCard('NGL', i, tid, (l) => ({ front: '<b>' + en + '</b>', back: pickL(term, l) + '<br>' + pickL(ex, l) }));
  addCard('NGR', i, tid, (l) => ({ front: UI[l].term + '<b>' + pickL(term, l) + '</b>?', back: '<b>' + en + '</b><br>' + pickL(ex, l) }));
});
FORM3.forEach(([name, f, tid], i) => addCard('NFM', i, tid, (l) => ({ front: UI[l].formula + '<b>' + pickL(name, l) + '</b>', back: pickL(f, l) })));
HAND3.forEach(([tid, f, b], i) => addCard('NHD', i, tid, (l) => ({ front: '<b>' + pickL(f, l) + '</b>', back: pickL(b, l) })));
let qi = 0;
for (const t of TOPICS) t.con.forEach((c) => {
  const id = c.meta && c.meta.id;
  addCard('NQ', qi++, t.id, (l) => {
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
  ['MX-BASE', t3m('Основы: закон, НСБУ 1, план счетов', 'Asoslar: qonun, 1-BHMS, hisobvaraqlar rejasi', 'Basics: law, NAS 1, chart of accounts'), ['law', 'nsbu1', 'plan', 'nsfo'], 12, 24],
  ['MX-NCA', t3m('Долгосрочные активы целиком', 'Uzoq muddatli aktivlar to‘liq', 'Non-current assets in full'), ['os', 'amort', 'osout', 'nma', 'lease'], 15, 30],
  ['MX-CUR', t3m('Запасы, деньги, дебиторка', 'Zaxiralar, pul, debitorlik', 'Inventory, cash, receivables'), ['tmz', 'inv', 'cash', 'recv', 'fin'], 15, 30],
  ['MX-PAY', t3m('Расчёты: зарплата, налоги, поставщики', 'Hisob-kitoblar: ish haqi, soliqlar, yetkazib beruvchilar', 'Settlements: payroll, taxes, suppliers'), ['wage', 'tax', 'pay', 'fx'], 15, 30],
  ['MX-RES', t3m('Доходы, затраты, финансовый результат', 'Daromadlar, xarajatlar, moliyaviy natija', 'Income, costs and the financial result'), ['rev', 'cost', 'fr', 'cap'], 15, 30],
  ['MX-ENTRY', t3m('Проводки: всё вместе', 'Buxgalteriya yozuvlari: hammasi birga', 'Journal entries: everything together'), ['plan', 'os', 'osout', 'tmz', 'cash', 'recv', 'pay', 'wage', 'tax', 'rev', 'cost', 'cap'], 15, 30],
  ['MX-SPRINT', t3m('Спринт: 10 вопросов из всего курса', 'Sprint: butun kursdan 10 ta savol', 'Sprint: 10 questions from the whole course'), null, 10, 18],
  ['MX-HALF', t3m('Пол-экзамена: 20 вопросов', 'Yarim imtihon: 20 ta savol', 'Half exam: 20 questions'), null, 20, 36],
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

/* ---------- final test ---------- */
// Part 1: 40 test questions × 2 marks. Part 2: 2 practical tasks × 10 marks: one on non-current assets
// (depreciation, revaluation, disposal) and one on the financial result. 2 hours, pass mark 50%.
const EXAM_SECTION_C = { assets: ['amort', 'osout'], result: ['fr', 'cost'] };
function buildExam(seed = Date.now()) {
  const rnd = mulberry32(hashStr('nsbuexam:' + seed));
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
  for (let round = 0; sectionA.length < 40 && round < 4; round++)
    for (const tid of shuffle(TOPICS.map((t) => t.id))) {
      if (sectionA.length === 40) break;
      const id = pick(tid, [2, 3, 4], false);
      if (id) sectionA.push(id);
    }
  const c1 = pick(EXAM_SECTION_C.assets[int(2)], [4], true) || pick('amort', [4], true);
  const c2 = pick(EXAM_SECTION_C.result[int(2)], [4], true) || pick('fr', [4], true);
  return {
    seed, sectionA, sectionB: [c1, c2], minutes: 120, passMark: 50, marks: { a: 2, b: 10 },
    labels: { a: 'Тест / Test', b: 'Задачи / Masalalar / Tasks' },
    info: {
      ru: ['Часть 1: 40 тестовых вопросов по 2 балла.', 'Часть 2: 2 практические задачи по 10 баллов: долгосрочные активы и финансовый результат.', 'Время 2 часа, проходной балл 50%. Подсказок и проверки по ходу нет, итог в конце.'],
      uz: ['1-qism: 40 ta test savoli, har biri 2 ball.', '2-qism: 10 balldan 2 ta amaliy masala: uzoq muddatli aktivlar va moliyaviy natija.', 'Vaqt 2 soat, o‘tish bali 50%. Maslahat va oraliq tekshiruv yo‘q, natija oxirida.'],
      en: ['Part 1: 40 test questions, 2 marks each.', 'Part 2: 2 practical tasks of 10 marks: non-current assets and the financial result.', 'Time 2 hours, pass mark 50%. No hints or checking along the way, the result is at the end.'],
    },
  };
}

/** Share of items translated per kind (all НСБУ content is written in three languages at once). */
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
