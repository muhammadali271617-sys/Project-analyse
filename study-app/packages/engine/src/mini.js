// Mini-exams: MINI_EXAMS = [{id, title, tids, n, minutes}]. Questions come from the topic pools (levels 2–4).
// buildMini(id, seed) returns a deterministic list of question refs {tid, L, i}.
import { TOPICS, pool, hashStr, mulberry32 } from './core.js';

const AREA_TITLES = {
  A: 'Контекст отчётности', B: 'Качественные характеристики', C: 'Двойная запись и документы', D: 'Учёт операций',
  E: 'Пробный баланс и сверки', F: 'Подготовка отчётности', G: 'Консолидация', H: 'Интерпретация',
};
// themed mixes that follow how FA questions combine topics
const MIXES = [
  ['MX-ADJ', 'Корректировки конца года', ['acc', 'rec', 'ppe', 'inv', 'etb'], 15, 30],
  ['MX-REC', 'Все сверки', ['bank', 'ctl', 'err'], 12, 24],
  ['MX-TAXSP', 'Продажи, закупки и налог', ['sp', 'tax', 'rev'], 12, 24],
  ['MX-NCA', 'Внеоборотные активы', ['ppe', 'reval', 'int'], 12, 24],
  ['MX-GRP', 'Группы: всё вместе', ['grp', 'gw', 'cons', 'consPL'], 15, 30],
  ['MX-STAT', 'Отчётность целиком', ['fs', 'scf', 'ias10', 'etb'], 15, 30],
  ['MX-INCR', 'Неполные записи и капитал', ['incr', 'sole', 'cap'], 12, 24],
  ['MX-THEORY', 'Теория: framework, IAS 37, IAS 10', ['ctx', 'cf', 'prov', 'ias10'], 12, 24],
  ['MX-SPRINT', 'Спринт: 10 вопросов из всего курса', null, 10, 20],
  ['MX-HALF', 'Полуэкзамен: 20 вопросов', null, 20, 48],
];

const MINI_EXAMS = [];
for (const t of TOPICS) MINI_EXAMS.push({ id: 'T-' + t.id, title: 'Мини-экзамен: ' + t.name, tids: [t.id], n: 10, minutes: 20 });
for (const a of Object.keys(AREA_TITLES)) {
  const tids = TOPICS.filter((t) => t.area === a).map((t) => t.id);
  if (tids.length > 1) MINI_EXAMS.push({ id: 'A-' + a, title: 'Раздел ' + a + ': ' + AREA_TITLES[a], tids, n: Math.min(20, 6 * tids.length), minutes: Math.min(40, 12 * tids.length) });
}
for (const [id, title, tids, n, minutes] of MIXES) MINI_EXAMS.push({ id, title, tids: tids || TOPICS.map((t) => t.id), n, minutes });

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

export { MINI_EXAMS, buildMini };
