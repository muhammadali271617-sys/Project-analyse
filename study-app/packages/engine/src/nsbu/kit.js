// НСБУ content kit: the FR (F7) kit reused as is (three languages written at once), with НСБУ question ids
// ('NSBU-…') and its own META. This module runs before any НСБУ content file, so ids are right from the start.
'use strict';
import { configureKit } from '../f7/kit.js';

configureKit({ prefix: 'NSBU-', meta: { syllabus: 'НСБУ (BHMS) РУз, редакции 2024–2025; НСФО с 2027', checked: '2026-12-04' } });

export * from '../f7/kit.js';
import { N } from '../core.js';
/** Thousands of sum, written the same in every language: 12,500. */
export const S = (n) => N(Math.round(n));
