// FR (F7) engine entry: same public API as ../index.js (FA), different content. The app picks it when
// EXPO_PUBLIC_VARIANT=f7 (see app/metro.config.js). Content files register topics on import.
import './content/00_topics.js';
import './content/01_framework.js';
import './content/02_ppe_grant_invp.js';
import './content/03_int_imp_hfs.js';
import './content/04_inv_fi_lease.js';
import './content/05_prov_ias10_tax_pol.js';
import './content/06_eps_rev_fx.js';
import './content/07_analysis.js';
import './content/08_groups.js';
export { TOPICS, TMAP, LEVELS, pool, getQ, scoreQ, ansText, checkPart, parseNum, RNG, hashStr, mulberry32 } from '../core.js';
export * from './api.js';
export { diversity, diversityReport } from '../diversity.js';
