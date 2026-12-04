// НСБУ engine entry (Uzbekistan national accounting standards, BHMS): same public API as ../index.js (FA),
// different content. The app picks it when EXPO_PUBLIC_VARIANT=nsbu (see app/metro.config.js).
import './kit.js';
import './content/00_topics.js';
import './content/01_basics.js';
import './content/02_assets.js';
import './content/03_current.js';
import './content/04_settlements.js';
import './content/05_result.js';
export { TOPICS, TMAP, LEVELS, pool, getQ, scoreQ, ansText, checkPart, parseNum, RNG, hashStr, mulberry32 } from '../core.js';
export * from './api.js';
export { diversity, diversityReport } from '../diversity.js';
