// Share of generated pool questions fully translated, per topic: node tools/gen-coverage.js [lang]
import { TOPICS, LEVELS, pool, getQ, localizeQ } from '../src/index.js';
const lang = process.argv[2] || 'en';
let all = 0, ok = 0; const rows = [];
for (const t of TOPICS) {
  let n = 0, f = 0;
  for (const { n: L } of LEVELS) pool(t.id, L).forEach((sp, i) => { if (sp.c) return; n++; if (localizeQ(getQ(t.id, L, i), lang).lang === lang) f++; });
  all += n; ok += f; rows.push(t.id + ' ' + f + '/' + n);
}
console.log(lang, ok + '/' + all, rows.join('  '));
