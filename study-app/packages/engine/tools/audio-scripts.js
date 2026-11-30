// Builds the spoken scripts for Audio Academy from the topic theory and question bank.
// Usage: node tools/audio-scripts.js <out dir> [ru|en]  ->  <tid>.json per topic:
//   { learn: [text...], revise: [text...], test: [{ q, a }] }
// Each array item becomes one TTS clip; the generator joins clips with short pauses
// (Test mode: a long pause after each question so the listener can answer in their head).
import { mkdirSync, writeFileSync } from 'node:fs';
import { TOPICS, getQ, pool, ansText, topicFor, localizeQ, lessonFor } from '../src/index.js';

const out = process.argv[2] ?? 'audio-scripts';
const lang = process.argv[3] === 'en' ? 'en' : 'ru';
const EN = lang === 'en';
mkdirSync(out, { recursive: true });

const say = (html) =>
  String(html ?? '')
    .replace(/<table[\s\S]*?<\/table>/g, EN ? ' The worked example is on screen, in the lesson text. ' : ' Пример проводки есть на экране, в тексте урока. ')
    .replace(/<\/(p|li|h3|h4|div)>/g, '. ')
    .replace(/<br\s*\/?>/g, '. ')
    .replace(/<\/?(b|i|u|em|strong|span|sub|sup|code|mark)\b[^>]*>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, ' and ').replace(/&lt;/g, EN ? ' less than ' : ' меньше ').replace(/&gt;/g, EN ? ' more than ' : ' больше ')
    .replace(/\bDr\b/g, EN ? 'debit' : 'дебет').replace(/\bCr\b/g, EN ? 'credit' : 'кредит')
    .replace(/(\d),(?=\d{3}(?!\d))/g, EN ? '$1,' : '$1 ') // Russian reads a comma as a decimal point
    .replace(/\s=\s/g, EN ? ' equals ' : ' равно ').replace(/\s\+\s/g, EN ? ' plus ' : ' плюс ')
    .replace(/−/g, EN ? ' minus ' : ' минус ').replace(/→/g, EN ? ', so ' : ', значит, ').replace(/×/g, EN ? ' times ' : ' умножить на ').replace(/÷/g, EN ? ' divided by ' : ' разделить на ')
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

const LETTERS = EN ? ['A', 'B', 'C', 'D', 'E'] : ['А', 'Б', 'В', 'Г', 'Д'];

for (const t0 of TOPICS) {
  const t = EN ? topicFor(t0.id, 'en') : t0;
  const body = say(t.theory);
  // Learn mode reads the detailed lesson when there is one (fully translated for English), otherwise the theory.
  const lesson = lessonFor(t0.id, lang);
  const useLesson = lesson && (!EN || lesson.lang === 'en');
  const amt = (n) => (n === null || n === undefined ? '' : String(n));
  const spoken = !useLesson
    ? chunk(body)
    : lesson.blocks.flatMap((b) => {
        const head = b.title ? say(b.title) + '. ' : '';
        if (b.k === 'explain' || b.k === 'example' || b.k === 'tip')
          return chunk((b.k === 'example' ? (EN ? 'Worked example. ' : 'Разберём пример. ') : b.k === 'tip' ? (EN ? 'Exam tip. ' : 'Совет на экзамен. ') : '') + head + say(b.html));
        if (b.k === 'formula') return chunk((EN ? 'Formula. ' : 'Формула. ') + head + say(b.f) + '. ' + say(b.calc));
        if (b.k === 'mistakes') return chunk((EN ? 'Common mistakes. ' : 'Типичные ошибки. ') + head + b.items.map((x) => say(x)).join('. '));
        if (b.k === 'journal')
          return chunk(
            (EN ? 'The entries. ' : 'Проводки. ') + head +
              b.rows.map(([acc, dr, cr]) => (dr !== null && dr !== undefined ? `${EN ? 'Debit' : 'Дебет'} ${acc}, ${amt(dr)}` : `${EN ? 'Credit' : 'Кредит'} ${acc}, ${amt(cr)}`)).join('. ') + '. ' + say(b.note),
          );
        if (b.k === 'taccount')
          return chunk(
            `${EN ? 'T-account' : 'Т-счёт'} ${b.name}. ${EN ? 'Debit side' : 'По дебету'}: ${b.dr.map(([l, n]) => `${l}, ${amt(n)}`).join('; ')}. ${EN ? 'Credit side' : 'По кредиту'}: ${b.cr.map(([l, n]) => `${l}, ${amt(n)}`).join('; ')}.`,
          );
        return [];
      });
  const learn = EN
    ? [
        `Hello! This is the lesson on ${t.name}. Get comfortable, we will go through it step by step.`,
        ...spoken,
        `That was the lesson on ${t.name}. Key exam tip: ${say(t.hint)} Next, switch to Test mode and check yourself.`,
      ]
    : [
        `Привет! Это урок по теме ${t.name}, по-английски ${t.en}. Устройтесь поудобнее, разберём всё по шагам.`,
        ...spoken,
        `Это был урок по теме ${t.name}. Главная подсказка: ${say(t.hint)} Дальше можно включить режим Test и проверить себя.`,
      ];
  // Revise: definitions and rules, the sentences with a dash or "=" carry the key facts.
  const keyRe = EN ? / — | - |=|must|not allowed|never|always|includes|excludes/i : / — |=|запрещ|не входят|входит/;
  const key = sentences(body).filter((s) => keyRe.test(s)).slice(0, 14);
  const revise = EN
    ? [`Quick revision: ${t.name}.`, ...chunk(key.join(' ')), `Exam tip: ${say(t.hint)}`]
    : [`Быстрое повторение: ${t.name}.`, ...chunk(key.join(' ')), `Подсказка на экзамен: ${say(t.hint)}`];
  const test = [];
  for (let i = 0; i < pool(t.id, 1).length && test.length < 8; i++) {
    const q = EN ? localizeQ(getQ(t.id, 1, i), 'en') : getQ(t.id, 1, i);
    if (EN && q.lang !== 'en') continue; // only fully translated questions in English lessons
    if (q.k !== 'mcq' || !q.o || q.o.length > 5 || /<table/.test(q.q)) continue;
    const opts = q.o.map((o, j) => `${LETTERS[j]}: ${say(o)}.`).join(' ');
    test.push(
      EN
        ? { q: `Question ${test.length + 1}. ${say(q.q)} Options. ${opts} Think it over.`, a: `The answer is ${LETTERS[q.a]}: ${say(ansText(q))}.` }
        : { q: `Вопрос ${test.length + 1}. ${say(q.q)} Варианты. ${opts} Подумайте.`, a: `Правильный ответ: ${LETTERS[q.a]}, ${say(ansText(q))}.` },
    );
  }
  const test_intro = EN
    ? `Test mode. Topic: ${t.name}. After each question there is a pause so you can answer in your head.`
    : `Режим проверки. Тема ${t.name}. После каждого вопроса будет пауза, чтобы вы ответили про себя.`;
  writeFileSync(`${out}/${t.id}.json`, JSON.stringify({ tid: t.id, lang, name: t.name, learn, revise, test, test_intro }, null, 1));
}
console.log(`wrote ${TOPICS.length} ${lang} topics to ${out}`);
