// Typed wrapper around the question engine extracted from the original HTML trainer.
// The engine is plain JavaScript (packages/engine); this file only describes its shapes.
// @ts-ignore -- untyped JS package
import * as E from '@acca-fa/engine';

export type QKind = 'mcq' | 'mr' | 'num' | 'multi' | 'sql';

export type Question = {
  id: string; // "<topic>|<level>|<index>"
  tid: string;
  L: number;
  i: number;
  k: QKind;
  q: string; // HTML
  o?: string[];
  a: number | number[];
  ex?: string; // explanation HTML
  h?: string; // hint
  unit?: string;
  dp?: number;
  parts?: Question[];
  m?: number;
  marks?: number;
  /** SQL tasks: the reference query and, for tasks that change data, the check query run afterwards. */
  sol?: string;
  chk?: string;
  /** A regex the learner's SQL must match (tasks where doing nothing leaves the same data). */
  must?: string;
};

export type Topic = {
  id: string;
  name: string;
  en: string;
  icon: string;
  area: string;
  theory: string;
  hint: string;
};

export type Response = number | number[] | string | { ok: boolean } | (number | number[] | string | undefined)[];

export const TOPICS: Topic[] = E.TOPICS;
export const AREAS: Record<string, string> = E.areasFor('ru') as Record<string, string>;
export const LEVELS: { n: number; name: string; en: string; size: number }[] = E.LEVELS;

export const getQ = (tid: string, L: number, i: number): Question => E.getQ(tid, L, i);
export const poolSize = (tid: string, L: number): number => E.pool(tid, L).length;
export const scoreQ = (q: Question, resp: Response | undefined): { ok: boolean; got: number; max: number } =>
  E.scoreQ(q, resp);
export const ansText = (q: Question): string => E.ansText(q);
export const topicById = (id: string): Topic | undefined => TOPICS.find((t) => t.id === id);

/** [English term, Russian term, explanation] */
export const GLOSSARY: [string, string, string][] = E.GLOSSARY as [string, string, string][];
/** [name, formula] */
export const FORMULAS: [string, string][] = E.FORMULAS as [string, string][];

/** marks.a per Section A question, marks.b per long question; info = rules shown before the start, per language. */
export type Exam = {
  seed: number; sectionA: string[]; sectionB: (string | null)[]; minutes: number; passMark: number;
  marks?: { a: number; b: number };
  info?: { ru: string[]; uz: string[]; en: string[] };
  labels?: { a: string; b: string };
};
/** Mock CBE: 35 × 2 marks + consolidation 15 + single-entity accounts 15, 2 hours. */
export const buildExam = (seed: number): Exam => E.buildExam(seed);

/** Flashcards from the engine (front: EN term or question, back: RU explanation). Empty until provided. */
export type Card = { id: string; tid: string; front: string; back: string };
export const CARDS: Card[] = ((E as Record<string, unknown>).CARDS as Card[] | undefined) ?? [];

/** Short timed exams on a group of topics. */
export type MiniExam = { id: string; title: string; tids: string[]; n: number; minutes: number };
export const MINI_EXAMS: MiniExam[] = ((E as Record<string, unknown>).MINI_EXAMS as MiniExam[] | undefined) ?? [];

/** Picks n different non-multi questions from the mini exam topics, levels 2–4. */
export function buildMini(m: MiniExam, seed: number): string[] {
  let x = seed % 2147483647 || 1;
  const rnd = () => (x = (x * 48271) % 2147483647) / 2147483647;
  const ids = new Set<string>();
  for (let k = 0; ids.size < m.n && k < m.n * 40; k++) {
    const tid = m.tids[Math.floor(rnd() * m.tids.length)];
    const L = 2 + Math.floor(rnd() * 3);
    const size = poolSize(tid, L);
    if (!size) continue;
    const q = getQ(tid, L, Math.floor(rnd() * size));
    if (q && q.k !== 'multi') ids.add(q.id);
  }
  return [...ids];
}

/** Localised content (uz/en overlays, Russian fallback per field). */
export const topicFor = (tid: string, lang: string): Topic | undefined => E.topicFor(tid, lang);
export const glossaryFor = (lang: string): [string, string, string][] => E.glossaryFor(lang) as [string, string, string][];
export const formulasFor = (lang: string): [string, string][] => E.formulasFor(lang) as [string, string][];
export const localizeQ = (q: Question, lang: string): Question => E.localizeQ(q, lang);
export const cardFor = (card: Card, lang: string): Card => E.cardFor(card, lang);
export const areasFor = (lang: string): Record<string, string> => E.areasFor(lang) as Record<string, string>;

/** Detailed lesson blocks (explain, worked example, journal, T-account, formula, mistakes, tip) and a short check. */
export type LessonBlock =
  | { k: 'explain' | 'example'; title?: string; html: string }
  | { k: 'journal'; title?: string; rows: [string, number | null, number | null][]; note?: string }
  | { k: 'taccount'; title?: string; name: string; dr: [string, number][]; cr: [string, number][] }
  | { k: 'formula'; title?: string; f: string; calc?: string }
  | { k: 'mistakes'; title?: string; items: string[] }
  | { k: 'tip'; title?: string; html: string };
export type LessonCheck = { q: string; o: string[]; a: number; ex?: string };
export type Lesson = { blocks: LessonBlock[]; check: LessonCheck[] };
const LF = (E as Record<string, unknown>).lessonFor as ((tid: string, lang: string) => Lesson | undefined) | undefined;
export const lessonFor = (tid: string, lang: string): Lesson | undefined => (LF ? LF(tid, lang) : undefined);

/** SQL trainer only: the training database script and its table descriptions (empty in other variants). */
type T3 = { ru: string; uz: string; en: string };
export type DbTable = { name: string; rows: number; about: T3; cols: [string, string, T3][] };
export const DB_SCRIPT: string = ((E as Record<string, unknown>).DB_SCRIPT as string | undefined) ?? '';
export const DB_TABLES: DbTable[] = ((E as Record<string, unknown>).DB_TABLES as DbTable[] | undefined) ?? [];
export const DB_NOTE: T3 | undefined = (E as Record<string, unknown>).DB_NOTE as T3 | undefined;
