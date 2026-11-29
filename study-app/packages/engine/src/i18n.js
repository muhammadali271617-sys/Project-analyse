// Content localisation. Russian is the base language; uz (Latin) and en are overlays keyed by stable ids.
// Missing translations fall back to Russian, so partial packs are safe to ship.
import { TOPICS, TMAP } from './core.js';
import { GLOSSARY, FORMULAS } from './reference.js';
import UZ from './content/i18n/uz/base.js';
import EN from './content/i18n/en/base.js';

const LANGS = ['ru', 'uz', 'en'];
const TR = { uz: UZ, en: EN };
// English topic names already live in the engine.
for (const t of TOPICS) EN.topics[t.id] = Object.assign({ name: t.en }, EN.topics[t.id]);

function localize(kind, id, lang, fallback) {
  if (lang === 'ru' || !TR[lang]) return fallback;
  const v = TR[lang][kind] && TR[lang][kind][id];
  return v === undefined ? fallback : v;
}
/** Topic with name/theory/hint in the requested language (falls back to Russian per field). */
function topicFor(tid, lang) {
  const t = TMAP[tid];
  if (!t) return undefined;
  const tr = localize('topics', tid, lang, {});
  return Object.assign({}, t, { name: tr.name || t.name, theory: tr.theory || t.theory, hint: tr.hint || t.hint, lang });
}
/** Glossary rows [EN term, local term, explanation]. */
function glossaryFor(lang) {
  return GLOSSARY.map(([en, ru, ex]) => {
    const v = localize('glossary', en, lang, null);
    return v ? [en, v[0], v[1]] : [en, ru, ex];
  });
}
/** Formula rows [name, formula]. */
function formulasFor(lang) {
  return FORMULAS.map(([name, f]) => {
    const v = localize('formulas', name, lang, null);
    return v ? [v[0], v[1] || f] : [name, f];
  });
}
/** Share of items translated per kind, for progress tracking. */
function coverage(lang) {
  const n = (kind, keys) => keys.filter((k) => localize(kind, k, lang, undefined) !== undefined).length / keys.length;
  return {
    topics: n('topics', TOPICS.map((t) => t.id)),
    glossary: n('glossary', GLOSSARY.map((g) => g[0])),
    formulas: n('formulas', FORMULAS.map((f) => f[0])),
  };
}

export { LANGS, TR as TRANSLATIONS, localize, topicFor, glossaryFor, formulasFor, coverage };
