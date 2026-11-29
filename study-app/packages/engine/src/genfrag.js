// Fragment-level translation for generator templates.
// A generated text is split into HTML text nodes; each node is reduced to a skeleton
// (numbers → #, Russian month names → @g genitive / @m nominative) and looked up in a
// per-language dictionary. Numbers and months are put back in order, so templates
// stay untouched and every generated variant is covered by one dictionary entry.
import { MONTHS, MON_G } from './core.js';

const CYR = /[А-Яа-яЁё]/;
const TOKEN = new RegExp('(?<![а-яёА-ЯЁ])(' + MON_G.join('|') + ')(?![а-яё])|(?<![а-яёА-ЯЁ])(' + MONTHS.join('|') + ')(?![а-яё])|(\\d[\\d,]*(?:\\.\\d+)?)', 'gi');
const MONTH_TR = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  uz: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'],
};

/** Skeleton of one text node plus the values pulled out of it. */
function skeleton(s) {
  const vals = { '#': [], '@g': [], '@m': [] };
  const key = String(s).replace(TOKEN, (m, g, n, num) => {
    if (g) { vals['@g'].push(MON_G.indexOf(g.toLowerCase())); return '@g'; }
    if (n) { vals['@m'].push(MONTHS.indexOf(n.toLowerCase())); return '@m'; }
    vals['#'].push(num); return '#';
  });
  return { key, vals };
}
const fill = (tr, vals, lang) => {
  const q = { '#': vals['#'].slice(), '@g': vals['@g'].slice(), '@m': vals['@m'].slice() };
  return tr.replace(/@g|@m|#/g, (t) => {
    const v = q[t].shift();
    if (v === undefined) return t;
    return t === '#' ? v : MONTH_TR[lang][v];
  });
};

/** Splits HTML into text nodes and lists the Cyrillic skeletons (used by tools and tests). */
function textNodes(html) {
  return String(html).split(/<[^>]+>/).map((x) => x.trim()).filter((x) => x && CYR.test(x));
}

/** Translates a generated HTML string; untranslated nodes stay Russian. Returns [text, missingCount]. */
function trText(html, dict, lang) {
  if (typeof html !== 'string' || !CYR.test(html)) return [html, 0];
  let miss = 0;
  const out = html.split(/(<[^>]+>)/).map((seg) => {
    if (seg.startsWith('<') || !CYR.test(seg)) return seg;
    const lead = seg.match(/^\s*/)[0], trail = seg.match(/\s*$/)[0], core = seg.trim();
    const { key, vals } = skeleton(core);
    const tr = dict[key];
    if (!tr) { miss++; return seg; }
    return lead + fill(tr, vals, lang) + trail;
  }).join('');
  return [out, miss];
}

/** Translates every text field of a generated question (incl. multi parts). */
function trGenerated(q, dict, lang) {
  let miss = 0;
  const t = (s) => { const [o, m] = trText(s, dict, lang); miss += m; return o; };
  const one = (p) => {
    const r = Object.assign({}, p);
    for (const f of ['q', 'ex', 'h', 'unit']) if (typeof p[f] === 'string') r[f] = t(p[f]);
    if (Array.isArray(p.o)) r.o = p.o.map(t);
    if (Array.isArray(p.parts)) r.parts = p.parts.map(one);
    return r;
  };
  const r = one(q);
  return { q: r, miss };
}

export { skeleton, textNodes, trText, trGenerated, CYR, MONTH_TR };
