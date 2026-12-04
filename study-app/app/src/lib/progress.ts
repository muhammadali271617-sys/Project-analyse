// Progress model, spaced repetition and session building. Pure functions: no React, no storage.
import { getQ, poolSize, TOPICS, type Question } from './engine';
import { isPackId, packQuestion } from './packs';

export type AnswerRecord = {
  n: number; // attempts
  ok: number; // correct attempts
  lastOk: boolean;
  last: number; // ms timestamp of last attempt
  due: number; // ms timestamp when it should come back
  streak: number; // correct in a row, counted once per day
  fixed: boolean; // mistake considered learned
  sure?: boolean; // learner said "уверен" before the last answer
  why?: Reason; // learner's own reason for the last mistake (Mistake DNA)
};

/** Mistake reasons, the same six as in the original trainer. */
export const REASONS = ['theory', 'calc', 'read', 'drcr', 'term', 'guess'] as const;
export type Reason = (typeof REASONS)[number];

export type Progress = {
  v: 1;
  ans: Record<string, AnswerRecord>;
  xp: number;
  days: Record<string, number>; // YYYY-MM-DD -> answers that day
  secs?: Record<string, number>; // YYYY-MM-DD -> seconds of active study (time between answers, capped)
  lastAt?: number; // time of the last answer, to measure active study
  examDate?: string;
  mission?: Mission;
  exams?: ExamResult[];
  routine?: import('./routine').Routine;
  updatedAt: number;
};

/** One finished mock exam. pct = total marks out of 100. */
export type ExamResult = { at: number; pct: number; a: number; b: number; minutes: number };

/** Одна главная цель на день: тема и число вопросов. Выбирается утром и не меняется до конца дня. */
export type Mission = { day: string; tid: string; target: number };

export const emptyProgress = (): Progress => ({ v: 1, ans: {}, xp: 0, days: {}, updatedAt: 0 });

const DAY = 24 * 3600 * 1000;
// Интервалы повторения в днях после 1, 2, 3, 4, 5+ верных ответов подряд (в разные дни).
const INTERVALS = [1, 3, 7, 16, 35];

export const dayKey = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** Records one answer and schedules the next repetition. Returns a new Progress. */
export function recordAnswer(p: Progress, q: Question, ok: boolean, sure: boolean | undefined, now = Date.now()): Progress {
  const prev = p.ans[q.id];
  const sameDay = prev ? dayKey(prev.last) === dayKey(now) : false;
  let streak = prev?.streak ?? 0;
  // A lucky guess does not count as knowing it: correct but "не уверен" keeps the item in rotation.
  const counted = ok && sure !== false;
  if (!ok) streak = 0;
  else if (counted && !sameDay) streak += 1;
  const wasMistake = prev ? prev.n > prev.ok || !prev.lastOk || prev.sure === false : !counted;
  const due = ok ? now + INTERVALS[Math.min(Math.max(streak, 1), INTERVALS.length) - 1] * DAY : now + 10 * 60 * 1000;
  // Ошибка считается исправленной после 2 верных уверенных ответов в разные дни.
  const fixed = wasMistake ? streak >= 2 : ok;
  const rec: AnswerRecord = {
    n: (prev?.n ?? 0) + 1,
    ok: (prev?.ok ?? 0) + (ok ? 1 : 0),
    lastOk: ok,
    last: now,
    due,
    streak,
    fixed,
    sure,
    ...(prev?.why && !ok ? { why: prev.why } : {}),
  };
  const k = dayKey(now);
  // Active study, not time with the app open: the gap since the previous answer counts up to 3 minutes;
  // after a longer break only 30 seconds (reading this question) are counted.
  const gap = p.lastAt ? (now - p.lastAt) / 1000 : Infinity;
  const active = gap > 0 && gap <= 180 ? gap : 30;
  const secs = p.secs ?? {};
  return {
    ...p,
    ans: { ...p.ans, [q.id]: rec },
    xp: p.xp + (ok ? (q.L >= 3 ? 15 : 10) : 2),
    days: { ...p.days, [k]: (p.days[k] ?? 0) + 1 },
    secs: { ...secs, [k]: Math.round((secs[k] ?? 0) + active) },
    lastAt: now,
    updatedAt: now,
  };
}

export type TopicStats = { att: number; ok: number; seen: number; total: number; mistakes: number; readiness: number };

export function topicStats(p: Progress, tid: string): TopicStats {
  let att = 0, ok = 0, seen = 0, mistakes = 0;
  for (const [id, r] of Object.entries(p.ans)) {
    if (!id.startsWith(tid + '|') || isPackId(id)) continue; // readiness counts the official bank only
    att += r.n;
    ok += r.ok;
    seen += 1;
    if (!r.fixed && (r.n > r.ok || !r.lastOk)) mistakes += 1;
  }
  const total = [1, 2, 3, 4].reduce((s, L) => s + poolSize(tid, L), 0);
  // Готовность = точность, сглаженная к 50% при малом числе ответов, и умноженная на долю «уверенного» охвата.
  const acc = (ok + 1) / (att + 2);
  const coverage = Math.min(1, seen / 25);
  const readiness = Math.round(acc * (0.4 + 0.6 * coverage) * 100);
  return { att, ok, seen, total, mistakes, readiness: att ? readiness : 0 };
}

function mergeExams(a: ExamResult[] = [], b: ExamResult[] = []): ExamResult[] {
  const byAt = new Map([...a, ...b].map((e) => [e.at, e]));
  return [...byAt.values()].sort((x, y) => x.at - y.at).slice(-50);
}

/**
 * Exam Readiness Score: topic readiness (accuracy × coverage) blended with recent mock exams.
 * With mocks: 60% topics + 40% average of the last 3 mocks. Without: topics only.
 */
export function predictedScore(p: Progress): number | null {
  const topics = topicScore(p);
  const mocks = (p.exams ?? []).slice(-3);
  if (!mocks.length) return topics;
  const m = mocks.reduce((s, e) => s + e.pct, 0) / mocks.length;
  return Math.round(topics === null ? m : 0.6 * topics + 0.4 * m);
}

function topicScore(p: Progress): number | null {
  const s = TOPICS.map((t) => topicStats(p, t.id));
  if (s.reduce((a, x) => a + x.att, 0) < 30) return null;
  return Math.round(s.reduce((a, x) => a + x.readiness, 0) / s.length);
}

/**
 * Days in a row with at least one answer. One missed day per 7 is forgiven ("заморозка"),
 * so a single busy day does not wipe out a long streak. Today not studied yet does not break it.
 */
export function dayStreak(p: Progress, now = Date.now()): number {
  let n = 0;
  let freezes = 0;
  let t = p.days[dayKey(now)] ? now : now - DAY;
  for (let k = 0; k < 3650; k++, t -= DAY) {
    if (p.days[dayKey(t)]) n++;
    else if (n >= 3 && freezes < Math.max(1, Math.floor(n / 7)) && p.days[dayKey(t - DAY)]) freezes++;
    else break;
  }
  return n;
}

export type Stats = {
  daily: { day: string; n: number }[]; // last 14 days, oldest first
  daysThisWeek: number;
  accThisWeek: number | null;
  accLastWeek: number | null;
  fixedMistakes: number;
  openMistakes: number;
  minThisWeek: number; // minutes of active study, last 7 days
  minLastWeek: number;
  answersThisWeek: number;
  answersLastWeek: number;
  weakFixed: number; // topics practised that were weak and now reach 60% readiness
};

/** The success measures from the plan: study days, answers, accuracy trend, fixed weak spots. */
export function stats(p: Progress, now = Date.now()): Stats {
  const daily = Array.from({ length: 14 }, (_, k) => {
    const day = dayKey(now - (13 - k) * DAY);
    return { day, n: p.days[day] ?? 0 };
  });
  const daysThisWeek = daily.slice(7).filter((d) => d.n > 0).length;
  const acc = (from: number, to: number) => {
    const rs = Object.values(p.ans).filter((r) => r.last >= from && r.last < to);
    return rs.length >= 5 ? Math.round((rs.filter((r) => r.lastOk).length / rs.length) * 100) : null;
  };
  const rs = Object.values(p.ans);
  return {
    daily,
    daysThisWeek,
    accThisWeek: acc(now - 7 * DAY, now + 1),
    accLastWeek: acc(now - 14 * DAY, now - 7 * DAY),
    fixedMistakes: rs.filter((r) => r.fixed && r.n > r.ok).length,
    openMistakes: rs.filter((r) => !r.fixed && (r.n > r.ok || !r.lastOk)).length,
    minThisWeek: Math.round(sumDays(p.secs, now, 0) / 60),
    minLastWeek: Math.round(sumDays(p.secs, now, 7) / 60),
    answersThisWeek: sumDays(p.days, now, 0),
    answersLastWeek: sumDays(p.days, now, 7),
    weakFixed: weakFixed(p),
  };
}

/** Sum of a per-day counter over 7 days, starting `back` days ago. */
function sumDays(m: Record<string, number> | undefined, now: number, back: number): number {
  let n = 0;
  for (let k = back; k < back + 7; k++) n += m?.[dayKey(now - k * DAY)] ?? 0;
  return n;
}

/** Weak topics put right: a topic had mistakes (now fixed) and its readiness reached 60%. */
function weakFixed(p: Progress): number {
  return TOPICS.filter((t) => {
    const s = topicStats(p, t.id);
    return s.att >= 10 && s.readiness >= 60 && Object.entries(p.ans).some(([id, r]) => id.startsWith(t.id + '|') && r.fixed && r.n > r.ok);
  }).length;
}

export function dueMistakes(p: Progress, now = Date.now()): string[] {
  return Object.entries(p.ans)
    .filter(([id, r]) => !r.fixed && r.due <= now && (!isPackId(id) || !!packQuestion(id)))
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id)
    .filter(
      (
        (used) => (id: string) => {
          const f = isPackId(id) ? id : familyOf(id);
          if (used.has(f)) return false; // one variant of a family per session is enough
          used.add(f);
          return true;
        }
      )(new Set<string>()),
    );
}

export function levelFor(p: Progress, tid: string): number {
  const s = topicStats(p, tid);
  if (s.att < 5) return 1;
  const acc = s.ok / s.att;
  return acc < 0.6 ? 1 : acc < 0.8 ? 2 : 3;
}

/**
 * A question "family": the same wording with only the numbers changed, or the same statement with other
 * distractors. Generated pools hold many variants of one family, so selection works on families, not ids,
 * and the learner does not meet the same question again and again.
 */
const _fam = new Map<string, string>();
const strip = (s: unknown) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/[\d.,$%()\-−]+/g, '#').replace(/\s+/g, ' ').trim();
export function familyOf(id: string): string {
  let f = _fam.get(id);
  if (f !== undefined) return f;
  const q = questionFromId(id);
  const right = q.k === 'mcq' && Array.isArray(q.o) && typeof q.a === 'number' ? strip(q.o[q.a]) : '';
  f = `${id.split('|')[0]}|${strip(q.q).slice(0, 400)}|${right}`;
  _fam.set(id, f);
  return f;
}

const REST = 3 * DAY; // a family seen within this time is not offered again as "new"

/** Families answered so far, with the time of the latest attempt. */
function seenFamilies(p: Progress): Map<string, number> {
  const m = new Map<string, number>();
  for (const [id, r] of Object.entries(p.ans)) {
    if (isPackId(id)) continue;
    const f = familyOf(id);
    if ((m.get(f) ?? 0) < r.last) m.set(f, r.last);
  }
  return m;
}

function unseen(p: Progress, tid: string, L: number, count: number, salt: number, taken: Set<string>, fams = seenFamilies(p), now = Date.now()): string[] {
  const n = poolSize(tid, L);
  const out: string[] = [];
  const start = Math.abs(salt) % Math.max(n, 1);
  const used = new Set([...taken].map((id) => (isPackId(id) ? id : familyOf(id))));
  // Pass 1: families never met. Pass 2: families met, but rested for 3+ days (new numbers, same idea).
  for (const pass of [0, 1]) {
    for (let k = 0; k < n && out.length < count; k++) {
      const id = `${tid}|${L}|${(start + k) % n}`;
      if (p.ans[id] || taken.has(id)) continue;
      const f = familyOf(id);
      if (used.has(f)) continue;
      const last = fams.get(f);
      if (pass === 0 ? last !== undefined : last === undefined || now - last < REST) continue;
      used.add(f);
      out.push(id);
    }
  }
  return out;
}

export function weakTopics(p: Progress, limit = 3) {
  return TOPICS.map((t) => ({ t, s: topicStats(p, t.id) }))
    .filter((x) => x.s.att >= 5)
    .sort((a, b) => a.s.readiness - b.s.readiness)
    .slice(0, limit);
}

/** Режим «Сегодня»: повтор ошибок, слабая тема и новые вопросы вперемешку, около 15–20 минут. */
export function buildToday(p: Progress, now = Date.now()): string[] {
  const taken = new Set<string>();
  const fams = seenFamilies(p);
  const add = (ids: string[]) => ids.forEach((id) => taken.add(id));
  add(dueMistakes(p, now).slice(0, 6));
  const weak = weakTopics(p, 1)[0]?.t.id;
  if (weak) add(unseen(p, weak, levelFor(p, weak), 5, now, taken, fams, now));
  const seed = Math.floor(now / 60000);
  for (let k = 0; taken.size < 18 && k < TOPICS.length * 2; k++) {
    const t = TOPICS[(seed * 7 + k * 11) % TOPICS.length].id;
    add(unseen(p, t, levelFor(p, t), 1, seed + k, taken, fams, now));
  }
  return interleave([...taken]);
}

export function buildTopic(p: Progress, tid: string, L: number, count = 10, now = Date.now()): string[] {
  const ids = unseen(p, tid, L, count, Math.floor(now / 60000), new Set(), seenFamilies(p), now);
  if (ids.length >= count) return ids;
  // Пул исчерпан: добираем давно не виденные, начиная с ошибок, по одному на семейство и не моложе суток.
  const used = new Set(ids.map(familyOf));
  const old = Object.entries(p.ans)
    .filter(([id, r]) => id.startsWith(`${tid}|${L}|`) && now - r.last > DAY)
    .sort((a, b) => Number(a[1].lastOk) - Number(b[1].lastOk) || a[1].last - b[1].last)
    .map(([id]) => id)
    .filter((id) => {
      const f = familyOf(id);
      if (used.has(f)) return false;
      used.add(f);
      return true;
    });
  return [...ids, ...old].slice(0, count);
}

/** How many different questions (families, not number variants) the learner has not met yet. */
let _allFams: Set<string> | null = null;
export function unseenCount(p: Progress): number {
  if (!_allFams) {
    _allFams = new Set();
    for (const t of TOPICS) for (const L of [1, 2, 3, 4]) for (let i = 0; i < poolSize(t.id, L); i++) _allFams.add(familyOf(`${t.id}|${L}|${i}`));
  }
  const seen = seenFamilies(p);
  let n = 0;
  for (const f of _allFams) if (!seen.has(f)) n++;
  return n;
}

// Spread topics so two questions of the same topic rarely follow each other.
function interleave(ids: string[]): string[] {
  const byTopic = new Map<string, string[]>();
  ids.forEach((id) => {
    const t = id.split('|')[0];
    byTopic.set(t, [...(byTopic.get(t) ?? []), id]);
  });
  const out: string[] = [];
  while (out.length < ids.length) for (const list of byTopic.values()) if (list.length) out.push(list.shift()!);
  return out;
}

export const questionFromId = (id: string): Question => {
  const [tid, L, i] = id.split('|');
  if (L.startsWith('p:')) return packQuestion(id) ?? getQ(tid, 1, 0); // pack removed: show a placeholder question
  return getQ(tid, Number(L), Number(i));
};

/**
 * Merges progress from another device or an imported file into the current one, so nothing is lost.
 * Per question the record with the later attempt wins (it already carries that device's counts);
 * per day the larger answer count wins; XP takes the larger total.
 */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const ans: Record<string, AnswerRecord> = { ...a.ans };
  for (const [id, r] of Object.entries(b.ans ?? {})) {
    const cur = ans[id];
    if (!cur || r.last > cur.last) ans[id] = r;
  }
  const days: Record<string, number> = { ...a.days };
  for (const [d, n] of Object.entries(b.days ?? {})) days[d] = Math.max(days[d] ?? 0, n);
  const secs: Record<string, number> = { ...(a.secs ?? {}) };
  for (const [d, n] of Object.entries(b.secs ?? {})) secs[d] = Math.max(secs[d] ?? 0, n);
  const newer = (b.updatedAt ?? 0) > a.updatedAt ? b : a;
  return { v: 1, ans, days, secs, lastAt: Math.max(a.lastAt ?? 0, b.lastAt ?? 0) || undefined, xp: Math.max(a.xp, b.xp ?? 0), examDate: newer.examDate ?? a.examDate ?? b.examDate, mission: newer.mission ?? a.mission, exams: mergeExams(a.exams, b.exams), routine: newer.routine ?? a.routine ?? b.routine, updatedAt: Date.now() };
}

/** Weakest practised topic below 80% readiness; otherwise the least practised topic, in syllabus order. */
export function pickMission(p: Progress, now = Date.now()): Mission {
  const weak = weakTopics(p, 1)[0];
  const tid =
    weak && weak.s.readiness < 80
      ? weak.t.id
      : TOPICS.map((t) => ({ t, att: topicStats(p, t.id).att })).sort((a, b) => a.att - b.att)[0].t.id;
  return { day: dayKey(now), tid, target: 10 };
}

/** Questions of the mission topic answered on the mission day. */
export function missionDone(p: Progress, m: Mission): number {
  let n = 0;
  for (const [id, r] of Object.entries(p.ans)) if (id.startsWith(m.tid + '|') && dayKey(r.last) === m.day) n++;
  return n;
}

/** Tags the last mistake on a question with the learner's reason. */
export function tagMistake(p: Progress, id: string, why: Reason): Progress {
  const r = p.ans[id];
  if (!r) return p;
  // +1 ms so the tagged record wins the merge with an older cloud copy.
  return { ...p, ans: { ...p.ans, [id]: { ...r, why, last: r.last + 1 } }, updatedAt: Date.now() };
}

/** Mistake DNA: why mistakes happen, where, and how often a confident answer was wrong. */
export function mistakeDna(p: Progress) {
  const reasons: Record<Reason, number> = { theory: 0, calc: 0, read: 0, drcr: 0, term: 0, guess: 0 };
  const byTopic: Record<string, number> = {};
  let open = 0;
  let sureWrong = 0;
  let untagged = 0;
  for (const [id, r] of Object.entries(p.ans)) {
    if (r.fixed || r.lastOk) continue;
    open++;
    const tid = id.split('|')[0];
    byTopic[tid] = (byTopic[tid] ?? 0) + 1;
    if (r.sure === true) sureWrong++;
    if (r.why) reasons[r.why]++;
    else untagged++;
  }
  const topics = Object.entries(byTopic).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return { open, sureWrong, untagged, reasons, topics };
}

/** Converts progress exported from the original HTML trainer (acca_f3_trainer_v1) into the app format. */
export function fromLegacy(o: Record<string, unknown>, now = Date.now()): Progress | null {
  const ans = o.ans as Record<string, { f?: number; h?: number; n?: number; ok?: number; t?: number }> | undefined;
  if (!ans || typeof ans !== 'object') return null;
  const first = Object.values(ans)[0];
  if (o.app !== 'acca-f3-trainer' && !(first && 'f' in first)) return null;
  const mis = (o.mis ?? {}) as Record<string, { fx?: number; r?: string }>;
  const out: Record<string, AnswerRecord> = {};
  for (const [id, a] of Object.entries(ans)) {
    const n = Math.max(1, a.n ?? 1);
    const lastOk = !!a.ok;
    const ok = Math.min(n, (a.f ? n - (lastOk ? 0 : 1) : lastOk ? 1 : 0));
    const open = !!mis[id] && !mis[id].fx;
    const last = a.t ?? now;
    const why = REASONS.includes(mis[id]?.r as Reason) ? (mis[id].r as Reason) : undefined;
    out[id] = { n, ok: Math.max(0, ok), lastOk, last, due: lastOk && !open ? last + 3 * DAY : now, streak: lastOk && !open ? 1 : 0, fixed: lastOk && !open, ...(why ? { why } : {}) };
  }
  const days: Record<string, number> = {};
  for (const [d, v] of Object.entries((o.days ?? {}) as Record<string, number>)) if (typeof v === 'number') days[d] = v;
  const exams: ExamResult[] = ((o.exams ?? []) as { d?: number; score?: number; dur?: number }[])
    .filter((e) => typeof e.score === 'number' && e.d)
    .map((e) => ({ at: e.d!, pct: e.score!, a: 0, b: 0, minutes: Math.round((e.dur ?? 0) / 60) }));
  return { v: 1, ans: out, xp: typeof o.xp === 'number' ? o.xp : 0, days, exams, updatedAt: now };
}
