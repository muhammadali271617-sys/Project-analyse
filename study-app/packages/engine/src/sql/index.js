// SQL trainer engine entry: same public API as ../index.js (FA), plus the training database (DB_SCRIPT,
// DB_TABLES) that the app loads into SQLite. The app picks it when EXPO_PUBLIC_VARIANT=sql (app/metro.config.js).
import './kit.js';
import './content/00_topics.js';
import './content/01_basics.js';
import './content/02_aggregate.js';
import './content/03_joins.js';
import './content/04_advanced.js';
import './content/05_design.js';
export { TOPICS, TMAP, LEVELS, pool, getQ, scoreQ, ansText, checkPart, parseNum, RNG, hashStr, mulberry32 } from '../core.js';
export * from './api.js';
export { diversity, diversityReport } from '../diversity.js';
