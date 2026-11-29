// Builds the spoken scripts for Audio Academy from the topic theory and question bank.
// Usage: node tools/audio-scripts.js <out dir>  ->  <tid>.json per topic:
//   { learn: [text...], revise: [text...], test: [{ q, a }] }
// Each array item becomes one TTS clip; the generator joins clips with short pauses
// (Test mode: a long pause after each question so the listener can answer in their head).
import { mkdirSync, writeFileSync } from 'node:fs';
import { TOPICS, getQ, pool, ansText } from '../src/index.js';

const out = process.argv[2] ?? 'audio-scripts';
mkdirSync(out, { recursive: true });

const say = (html) =>
  String(html ?? '')
    .replace(/<table[\s\S]*?<\/table>/g, ' Пример проводки есть на экране, в тексте урока. ')
    .replace(/<\/(p|li|h3|h4|div)>/g, '. ')
    .replace(/<br\s*\/?>/g, '. ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, ' and ').replace(/&lt;/g, ' меньше ').replace(/&gt;/g, ' больше ')
    .replace(/\bDr\b/g, 'дебет').replace(/\bCr\b/g, 'кредит')
    .replace(/−/g, ' минус ').replace(/→/g, ', значит, ').replace(/×/g, ' умножить на ').replace(/÷/g, ' разделить на ')
    .replace(/\s*\.\s*(\.\s*)+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();

const sentences = (s) => s.split(/(?<=[.!?])\s+/).filter((x) => x.length > 3);

// Group sentences into clips of about 600 characters (one TTS request each).
function chunk(text, max = 600) {
  const out = [];
  let cur = '';
  for (const s of sentences(text)) {
    if ((cur + ' ' + s).length > max && cur) {
      out.push(cur.trim());
      cur = '';
    }
    cur += ' ' + s;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const LETTERS = ['А', 'Б', 'В', 'Г', 'Д'];

for (const t of TOPICS) {
  const body = say(t.theory);
  const learn = [
    `Привет! Это урок по теме ${t.name}, по-английски ${t.en}. Устройтесь поудобнее, разберём всё по шагам.`,
    ...chunk(body),
    `Это был урок по теме ${t.name}. Главная подсказка: ${say(t.hint)} Дальше можно включить режим Test и проверить себя.`,
  ];
  // Revise: definitions and rules, the sentences with a dash or "=" carry the key facts.
  const key = sentences(body).filter((s) => / — |=|запрещ|не входят|входит/.test(s)).slice(0, 14);
  const revise = [`Быстрое повторение: ${t.name}.`, ...chunk(key.join(' ')), `Подсказка на экзамен: ${say(t.hint)}`];
  const test = [];
  for (let i = 0; i < pool(t.id, 1).length && test.length < 8; i++) {
    const q = getQ(t.id, 1, i);
    if (q.k !== 'mcq' || !q.o || q.o.length > 5 || /<table/.test(q.q)) continue;
    const opts = q.o.map((o, j) => `${LETTERS[j]}: ${say(o)}.`).join(' ');
    test.push({ q: `Вопрос ${test.length + 1}. ${say(q.q)} Варианты. ${opts} Подумайте.`, a: `Правильный ответ: ${LETTERS[q.a]}, ${say(ansText(q))}.` });
  }
  writeFileSync(`${out}/${t.id}.json`, JSON.stringify({ tid: t.id, name: t.name, learn, revise, test }, null, 1));
}
console.log(`wrote ${TOPICS.length} topics to ${out}`);
