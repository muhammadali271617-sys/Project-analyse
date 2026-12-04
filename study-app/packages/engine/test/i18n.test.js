import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRANSLATIONS, TMAP, GLOSSARY, FORMULAS, TOPICS, getQ, glossaryFor, formulasFor, topicFor, coverage } from '../src/index.js';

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

test('question translations: keys exist, option counts match, localizeQ keeps the answer', async () => {
  const { localizeQ, LEVELS, pool, getQ, scoreQ, CARDS, cardFor, areasFor } = await import('../src/index.js');
  const keys = new Map();
  for (const t of TOPICS) t.con.forEach((c, i) => keys.set(c.meta ? c.meta.id : t.id + '#' + i, c));
  const bad = [];
  for (const [lang, tr] of Object.entries(TRANSLATIONS)) for (const [k, v] of Object.entries(tr.questions || {})) {
    const c = keys.get(k);
    if (!c) { bad.push(lang + ' unknown ' + k); continue; }
    const isTF = !Array.isArray(v[1]);
    if (isTF !== !!c.fixed) bad.push(lang + ' ' + k + ': true/false shape mismatch');
    if (!isTF && v[1].length !== c.o.length) bad.push(lang + ' ' + k + ': option count');
    if (CYR.test(JSON.stringify(v))) bad.push(lang + ' ' + k + ': Cyrillic');
  }
  assert.deepEqual(bad, []);
  let checked = 0;
  for (const lang of ['uz', 'en']) for (const t of TOPICS) for (const { n: L } of LEVELS) for (let i = 0; i < pool(t.id, L).length; i++) {
    const q = getQ(t.id, L, i), lq = localizeQ(q, lang);
    if (lq.lang !== lang) continue;
    checked++;
    assert.ok(scoreQ(lq, lq.k === 'multi' ? lq.parts.map((p) => p.a) : lq.a).ok, lq.id);
    if (lq.o) assert.equal(new Set(lq.o).size, lq.o.length, lq.id + ' duplicate options');
  }
  assert.ok(checked > 0);
  for (const lang of ['uz', 'en']) {
    for (const c of CARDS) { const x = cardFor(c, lang); if (x.lang === lang) assert.ok(!CYR.test(x.front + x.back), lang + ' card ' + c.id); }
    assert.equal(Object.keys(areasFor(lang)).length, 8);
  }
});

test('translated theory and hints exist for real topics and contain no Cyrillic', () => {
  for (const lang of ['uz', 'en']) for (const t of TOPICS) {
    const x = topicFor(t.id, lang);
    if (x.theory !== t.theory) assert.ok(!CYR.test(x.theory), lang + ' theory ' + t.id);
    if (x.hint !== t.hint) assert.ok(!CYR.test(x.hint), lang + ' hint ' + t.id);
  }
});

test('generator translations: aligned, no Cyrillic, same placeholders as the Russian key', async () => {
  const KEYS = (await import('../src/content/i18n/gen_keys.js')).default;
  const PACKS = (await import('../src/content/i18n/gen_packs.js')).default;
  const cnt = (s, t) => s.split(t).length - 1;
  for (const [lang, packs] of Object.entries(PACKS)) for (const pack of packs) for (const [tid, arr] of Object.entries(pack)) {
    assert.ok(KEYS[tid], lang + ': unknown topic ' + tid);
    assert.ok(arr.length <= KEYS[tid].length, lang + '/' + tid + ': more translations than keys');
    arr.forEach((tr, i) => {
      if (!tr) return;
      const k = KEYS[tid][i], where = lang + '/' + tid + '#' + i + ' «' + k + '»';
      assert.ok(!/[А-Яа-яЁё]/.test(tr), where + ': Cyrillic in translation');
      for (const t of ['@g', '@m']) assert.equal(cnt(tr, t), cnt(k, t), where + ': ' + t + ' count');
      assert.equal(cnt(tr.replace(/@g|@m/g, ''), '#'), cnt(k.replace(/@g|@m/g, ''), '#'), where + ': # count');
    });
  }
});

test('generated questions keep the correct answer after localisation', async () => {
  const { localizeQ } = await import('../src/i18n.js');
  for (const t of TOPICS) for (let L = 1; L <= 4; L++) for (let i = 0; i < 20; i++) {
    const q = getQ(t.id, L, i);
    for (const lang of ['uz', 'en']) {
      const z = localizeQ(q, lang);
      assert.equal(z.k, q.k); assert.deepEqual(z.a, q.a);
      if (q.o) assert.equal(z.o.length, q.o.length);
    }
  }
});
