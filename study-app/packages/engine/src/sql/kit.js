// SQL content kit: the FR (F7) kit reused as is (three languages written at once) with 'SQL-' question ids,
// plus SQ() for practical tasks: the learner writes a query, the app runs it and the reference query on a
// fresh copy of the training database (db.js) and compares the results.
'use strict';
import { configureKit, TR, META, t3, pickL } from '../f7/kit.js';
import { TMAP } from '../core.js';

configureKit({ prefix: 'SQL-', meta: { syllabus: 'SQL (SQLite dialect, ANSI notes)', checked: '2026-12-04' } });

export * from '../f7/kit.js';

const _s = {};
/**
 * SQ(tid, levels, sub, task t3, reference SQL, explanation t3 | null, {chk, h})
 * chk: for INSERT / UPDATE / DELETE / CREATE tasks, a SELECT run after the learner's statements; its result
 * is compared with the same SELECT after the reference statements. Without chk the query results are compared.
 * Row order matters only when the reference query ends with ORDER BY. must: a regex the learner's SQL has to
 * match (for tasks where doing nothing would leave the same data, e.g. BEGIN … ROLLBACK).
 */
export function SQ(tid, lv, sub, task, sol, ex, opt = {}) {
  _s[tid] = (_s[tid] || 0) + 1;
  const id = 'SQL-' + tid.toUpperCase() + '-P' + String(_s[tid]).padStart(3, '0');
  const ex3 = ex || t3('', '', '');
  const h3 = opt.h;
  TMAP[tid].con.push({ lv: String(lv), k: 'sql', q: task.ru, sol, chk: opt.chk, must: opt.must, ex: ex3.ru, h: h3 ? h3.ru : undefined, a: 0,
    meta: Object.assign({ id, topic: tid, sub, diff: Number(String(lv)[0]), type: 'SQL' }, META) });
  for (const l of ['uz', 'en']) TR[l].questions[id] = [pickL(task, l), null, pickL(ex3, l), h3 ? pickL(h3, l) : undefined];
}
/** Several tasks of one sub-topic: SQS(tid, sub, [[levels, task t3, sql, explanation t3 | null, opt?], ...]). */
export function SQS(tid, sub, rows) { for (const [lv, task, sol, ex, opt] of rows) SQ(tid, lv, sub, task, sol, ex, opt); }
/** Inline code in task texts. */
export const c = (s) => '<code>' + s + '</code>';
