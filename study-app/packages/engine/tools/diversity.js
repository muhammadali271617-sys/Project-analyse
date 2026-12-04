// Usage: node tools/diversity.js — prints per-topic variety of the question pools, lowest first.
import { diversityReport } from '../src/index.js';

const rows = diversityReport().sort((a, b) => a.situations / a.total - b.situations / b.total);
const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
console.log(`total ${sum('total')}, unique ${sum('unique')}, distinct situations ${sum('situations')}`);
for (const r of rows) console.log(`${r.tid.padEnd(8)} ${String(r.total).padStart(4)} ${String(r.unique).padStart(4)} ${String(r.situations).padStart(4)}`);
