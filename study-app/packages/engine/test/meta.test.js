// Content packs carry metadata for the quality system: every tagged item has the required fields and a unique id.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS } from '../src/index.js';

const REQ = ['id', 'topic', 'sub', 'diff', 'type', 'ref', 'syllabus', 'checked', 'status'];

test('metadata is complete and ids are unique', () => {
  const ids = new Set(), bad = [];
  for (const t of TOPICS) for (const it of [...t.con, ...t.tpl]) {
    if (!it.meta) continue;
    for (const k of REQ) if (it.meta[k] === undefined || it.meta[k] === '') bad.push(`${it.meta.id || t.id}: missing ${k}`);
    if (ids.has(it.meta.id)) bad.push('duplicate id ' + it.meta.id);
    ids.add(it.meta.id);
  }
  assert.deepEqual(bad, []);
  assert.ok(ids.size > 0);
});
