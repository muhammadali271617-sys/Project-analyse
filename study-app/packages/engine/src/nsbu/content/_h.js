// НСБУ helpers on top of the kit: journal entries in three notations and two-way banks that make a
// question in each direction (operation → entry, entry → operation; term → meaning, meaning → term).
import { GN, t3 } from '../kit.js';

/** Journal entry text in each language: Дт 0100 Кт 0800 / Dt 0100 Kt 0800 / Dr 0100 Cr 0800. */
export const E = (dr, cr) => t3('Дт ' + dr + ' Кт ' + cr, 'Dt ' + dr + ' Kt ' + cr, 'Dr ' + dr + ' Cr ' + cr);
const key = (v) => (typeof v === 'string' ? v : v.ru);

/**
 * Journal entry bank: rows [t3 operation, dr, cr]. Makes two generators: «which entry records …?»
 * (options: entries, one of them reversed) and «what does Дт x Кт y record?» (options: operations).
 */
export function JB(tid, sub, rows, lv = '1234', w = 2) {
  GN(tid, lv, sub + ' entry', (r) => {
    const [op, dr, cr] = r.pick(rows);
    const want = dr + '/' + cr, seen = new Set([want, cr + '/' + dr]);
    const o = [E(dr, cr), E(cr, dr)];
    for (const [, d2, c2] of r.shuffle(rows)) { if (o.length === 4) break; if (!seen.has(d2 + '/' + c2)) { seen.add(d2 + '/' + c2); o.push(E(d2, c2)); } }
    if (o.length < 4) return null;
    return { k: 'mcq', q: t3('Какой проводкой отражается операция: <b>' + op.ru + '</b>?', 'Operatsiya qaysi yozuv bilan aks ettiriladi: <b>' + op.uz + '</b>?', 'Which entry records: <b>' + op.en + '</b>?'), o,
      ex: t3('Верно: ' + E(dr, cr).ru + '.', 'To‘g‘ri: ' + E(dr, cr).uz + '.', 'Correct: ' + E(dr, cr).en + '.') };
  }, w);
  GN(tid, lv, sub + ' meaning', (r) => {
    const [op, dr, cr] = r.pick(rows);
    const others = rows.filter(([o2, d2, c2]) => !(d2 === dr && c2 === cr) && key(o2) !== key(op));
    if (others.length < 3) return null;
    const o = [op, ...r.sample(others, 3).map((x) => x[0])];
    return { k: 'mcq', q: t3('Что отражает проводка <b>' + E(dr, cr).ru + '</b>?', '<b>' + E(dr, cr).uz + '</b> yozuvi nimani aks ettiradi?', 'What does <b>' + E(dr, cr).en + '</b> record?'), o,
      ex: t3(E(dr, cr).ru + ': ' + op.ru + '.', E(dr, cr).uz + ': ' + op.uz + '.', E(dr, cr).en + ': ' + op.en + '.') };
  }, w);
}

/**
 * Classification bank: items [t3 text, class index]; classes [t3 or string]. One question per item:
 * «to which class does this belong?» (options: all classes, correct first).
 */
export function CB(tid, sub, items, classes, lv = '1234', w = 2, ask) {
  const q = ask || t3('К чему относится:', 'Nimaga tegishli:', 'Which category:');
  GN(tid, lv, sub, (r) => {
    const [txt, k] = r.pick(items);
    const rest = classes.filter((_, i) => i !== k);
    return { k: 'mcq', q: t3(q.ru + ' <b>' + key(txt) + '</b>', q.uz + ' <b>' + (txt.uz ?? txt) + '</b>', q.en + ' <b>' + (txt.en ?? txt) + '</b>'),
      o: [classes[k], ...r.sample(rest, Math.min(3, rest.length))],
      ex: t3(key(txt) + ' → ' + key(classes[k]) + '.', (txt.uz ?? txt) + ' → ' + (classes[k].uz ?? classes[k]) + '.', (txt.en ?? txt) + ' → ' + (classes[k].en ?? classes[k]) + '.') };
  }, w);
}
