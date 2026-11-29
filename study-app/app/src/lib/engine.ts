// Typed wrapper around the question engine extracted from the original HTML trainer.
// The engine is plain JavaScript (packages/engine); this file only describes its shapes.
// @ts-ignore -- untyped JS package
import * as E from '@acca-fa/engine';

export type QKind = 'mcq' | 'mr' | 'num' | 'multi';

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

export type Response = number | number[] | string | (number | number[] | string | undefined)[];

export const TOPICS: Topic[] = E.TOPICS;
export const AREAS: Record<string, string> = {
  A: 'Контекст финансовой отчётности',
  B: 'Качественные характеристики',
  C: 'Двойная запись и документы',
  D: 'Учёт операций',
  E: 'Пробный баланс и сверки',
  F: 'Подготовка отчётности',
  G: 'Консолидация',
  H: 'Интерпретация',
};
export const LEVELS: { n: number; name: string; size: number }[] = E.LEVELS;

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

export type Exam = { seed: number; sectionA: string[]; sectionB: (string | null)[]; minutes: number; passMark: number };
/** Mock CBE: 35 × 2 marks + consolidation 15 + single-entity accounts 15, 2 hours. */
export const buildExam = (seed: number): Exam => E.buildExam(seed);
