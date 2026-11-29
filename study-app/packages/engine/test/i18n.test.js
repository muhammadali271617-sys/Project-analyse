import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRANSLATIONS, TMAP, GLOSSARY, FORMULAS, TOPICS, glossaryFor, formulasFor, topicFor, coverage } from '../src/index.js';

const CYR = /[А-Яа-яЁё]/;

test('every translation key exists in the base content', () => {
  const g = new Set(GLOSSARY.map((x) => x[0])), f = new Set(FORMULAS.map((x) => x[0])), bad = [];
  for (const [lang, tr] of Object.entries(TRANSLATIONS)) {
    for (const k of Object.keys(tr.topics || {})) if (!TMAP[k]) bad.push(lang + ' topic ' + k);
    for (const k of Object.keys(tr.glossary || {})) if (!g.has(k)) bad.push(lang + ' glossary ' + k);
    for (const k of Object.keys(tr.formulas || {})) if (!f.has(k)) bad.push(lang + ' formula ' + k);
  }
  assert.deepEqual(bad, []);
});

test('uz and en cover all topic names, glossary and formulas without Cyrillic', () => {
  for (const lang of ['uz', 'en']) {
    const c = coverage(lang);
    assert.equal(c.topics, 1, lang + ' topics');
    assert.equal(c.glossary, 1, lang + ' glossary');
    for (const t of TOPICS) assert.ok(!CYR.test(topicFor(t.id, lang).name), lang + ' ' + t.id);
    for (const row of glossaryFor(lang)) assert.ok(!CYR.test(row.join(' ')), lang + ': ' + row[0]);
    for (const row of formulasFor(lang)) assert.ok(!CYR.test(row.join(' ')), lang + ': ' + row[0]);
  }
});

test('Russian is returned unchanged', () => {
  assert.deepEqual(glossaryFor('ru'), GLOSSARY);
  assert.equal(topicFor('tax', 'ru').name, TMAP.tax.name);
});
