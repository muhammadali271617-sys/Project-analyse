// Flashcards: CARDS = [{id, tid, front, back, meta}].
// Sources: the glossary (EN → RU and RU → EN), the formula sheet, every manual question (question → answer),
// plus hand-written cards for terms the glossary does not cover yet.
import { TOPICS, TMAP } from './core.js';
import { GLOSSARY, FORMULAS } from './reference.js';

const META = { syllabus: 'FA (F3) Sep 2025 – Aug 2026', checked: '2026-11-29', status: 'reviewed' };

// keyword → topic, first match wins
const RULES = [
  [/ratio|ROCE|turnover|gearing|interest cover|days|margin$|Gross profit margin|Operating margin|Working capital|Capital employed/i, 'ratio'],
  [/NCI|non-controlling|goodwill|Group RE|parent|subsidiar|consolidation|intra-group|control$/i, 'cons'],
  [/associate|equity method|significant influence|PURP/i, 'consPL'],
  [/cash flow|cash equivalents|operating activities|investing|direct method|indirect method|cash generated|Tax paid \(SCF\)|PPE additions/i, 'scf'],
  [/events after|adjusting event/i, 'ias10'],
  [/provision|contingent|constructive|probable|remote|virtually certain|expected value/i, 'prov'],
  [/intangible|research|development|amortisation|goodwill/i, 'int'],
  [/revaluation|part exchange|disposal/i, 'reval'],
  [/depreciation|straight line|reducing balance|residual|useful life|carrying amount|capital expenditure|revenue expenditure|non-current asset|impairment|value in use/i, 'ppe'],
  [/inventory|NRV|net realisable|FIFO|cost of conversion/i, 'inv'],
  [/accru|prepay|deferred income|расход за год/i, 'acc'],
  [/allowance|bad debt|irrecoverable|безнадёж/i, 'rec'],
  [/sales tax|VAT/i, 'tax'],
  [/bank reconciliation|unpresented|outstanding lodgement|dishonoured|overdraft/i, 'bank'],
  [/control account|contra|cash in transit/i, 'ctl'],
  [/suspense|error|casting|transposition/i, 'err'],
  [/trial balance/i, 'tb'],
  [/incomplete records|mark-up|margin|net assets approach|Profit \(net assets/i, 'incr'],
  [/petty cash|imprest|cash book/i, 'cash'],
  [/day book|books of prime entry|invoice|credit note|debit note|delivery note|goods received|purchase order|remittance|source document|journal/i, 'bpe'],
  [/discount|carriage|cost of sales|gross profit/i, 'sp'],
  [/share|dividend|bonus|rights issue|loan notes|preference|retained earnings|finance costs/i, 'cap'],
  [/statement of|other comprehensive|profit before tax|income tax|tax charge|true and fair/i, 'fs'],
  [/variable consideration|revenue$/i, 'rev'],
  [/sole trader|drawings|limited liability|separate legal entity|business entity|капитал на конец/i, 'sole'],
  [/framework|relevance|faithful|comparab|verifiab|timeliness|understandab|materiality|neutrality|prudence|substance over form|going concern|accruals basis|consistency|historical cost|fair value|economic resource/i, 'cf'],
  [/ledger|double entry|balance b\/d|balance c\/d|accounting equation|уравнение|asset$|liability$|equity$|capital$|income$|expenses$|payables$|receivables$/i, 'de'],
];
const tidFor = (s) => { for (const [re, t] of RULES) if (re.test(s)) return TMAP[t] ? t : 'ctx'; return 'ctx'; };

// hand-written cards: [tid, front, back]
const HAND = [
  ['rev', 'Performance obligation', 'Обязанность исполнения: отдельное обещание покупателю (товар, установка, сервис).'],
  ['rev', 'Contract liability', 'Обязательство по договору: деньги получены, а товар или услуга ещё не переданы.'],
  ['rev', 'Contract asset', 'Актив по договору: работа выполнена, а право на оплату ещё зависит от чего-то кроме времени.'],
  ['rev', 'Transaction price', 'Цена сделки: сколько компания ожидает получить, с учётом ожидаемых скидок.'],
  ['rev', 'Standalone selling price', 'Цена, по которой товар или услугу продали бы отдельно; по ней делят цену пакета.'],
  ['rev', 'Point in time', 'Выручка в момент передачи контроля (обычно товары).'],
  ['rev', 'Over time', 'Выручка по мере выполнения (обычно услуги на период).'],
  ['rev', 'IFRS 15: 5 шагов', 'Contract → performance obligations → transaction price → allocate → recognise.'],
  ['reval', 'Excess depreciation transfer', 'Ежегодный перенос (новая − старая амортизация) из revaluation surplus в retained earnings.'],
  ['reval', 'Trade-in allowance', 'Сумма, на которую дилер уменьшает цену за сданный старый актив; для старого актива это proceeds.'],
  ['reval', 'Revaluation model', 'Учёт класса ОС по fair value с регулярными переоценками.'],
  ['reval', 'Cost model', 'Учёт ОС по cost минус накопленная амортизация и impairment.'],
  ['reval', 'Downward revaluation', 'Сначала уменьшает surplus по этому активу, остаток — расход в P&L.'],
  ['reval', 'Disposal account', 'Счёт, куда переносят cost, амортизацию и proceeds; сальдо — прибыль или убыток от выбытия.'],
  ['etb', 'Year-end adjustments', 'Корректировки на конец года: запасы, амортизация, accruals, prepayments, резервы, налог.'],
  ['etb', 'Closing inventory adjustment', 'Dr Inventory (SOFP) / Cr Cost of sales.'],
  ['etb', 'Extended trial balance', 'Пробный баланс с колонками корректировок, P&L и SOFP.'],
  ['etb', 'Net current assets', 'Current assets − current liabilities (то же, что working capital).'],
  ['sole', 'Capital introduced', 'Вклад владельца в бизнес деньгами или имуществом; не прибыль.'],
  ['sole', 'Unlimited liability', 'Неограниченная ответственность: владелец отвечает по долгам бизнеса личным имуществом.'],
  ['sole', 'Capital account', 'Счёт капитала владельца: начало + вклады + прибыль − drawings.'],
  ['grp', 'Power (IFRS 10)', 'Права, дающие возможность управлять значимой деятельностью компании.'],
  ['grp', 'Variable returns', 'Доход инвестора, который зависит от результатов компании (дивиденды, рост стоимости).'],
  ['grp', 'Trade investment', 'Инвестиция без контроля и влияния (обычно < 20%), учёт по IFRS 9.'],
  ['grp', 'Single entity concept', 'Группа показывается как одна компания: внутригрупповые операции исключаются.'],
  ['gw', 'Fair value adjustment', 'Разница между справедливой и книжной стоимостью актива S на дату покупки.'],
  ['gw', 'Bargain purchase', 'Покупка с отрицательным гудвилом; после перепроверки — сразу прибыль в P&L.'],
  ['gw', 'Share exchange', 'Оплата покупки S акциями P; consideration по рыночной цене акций P.'],
  ['gw', 'Pre-acquisition reserves', 'Резервы S на дату покупки: входят в расчёт goodwill, не в RE группы.'],
  ['gw', 'Post-acquisition reserves', 'Прирост резервов S после покупки: P% — в RE группы, NCI% — в NCI.'],
  ['gw', 'Goodwill impairment (NCI по FV)', 'Убыток делится между группой и NCI в пропорции владения.'],
  ['tax', 'Output tax', 'Налог, который мы начисляем покупателям на продажи; обязательство.'],
  ['tax', 'Input tax', 'Налог в счетах поставщиков; зарегистрированный плательщик его возмещает.'],
  ['tax', 'Irrecoverable sales tax', 'Невозмещаемый налог: включается в стоимость актива или расхода.'],
  ['rec', 'Ageing analysis', 'Разбивка дебиторки по срокам долга; резерв выше для старых долгов.'],
  ['rec', 'Specific allowance', 'Резерв по конкретному сомнительному покупателю.'],
  ['incr', 'Balancing figure', 'Неизвестная сумма, найденная как разница в T-счёте или уравнении.'],
  ['ctl', 'List of balances', 'Список сальдо личных счетов; сверяется с control account.'],
  ['ctl', 'Supplier statement reconciliation', 'Сверка выписки поставщика с нашим счётом поставщика.'],
  ['prov', 'Best estimate', 'Лучшая оценка суммы провизии: expected value (много случаев) или most likely outcome (один случай).'],
];

const strip = (s) => String(s ?? '').trim();
const CARDS = [];
const add = (prefix, i, tid, front, back, sub, src) => CARDS.push({ id: prefix + '-' + String(i + 1).padStart(4, '0'), tid, front, back, src, meta: Object.assign({ topic: tid, sub }, META) });

GLOSSARY.forEach(([en, ru, ex], i) => add('GL', i, tidFor(en), '<b>' + en + '</b>', ru + '<br>' + ex, 'glossary EN→RU', { kind: 'glossary', key: en, dir: 'en' }));
GLOSSARY.forEach(([en, ru, ex], i) => add('GR', i, tidFor(en), 'Как по-английски: <b>' + ru + '</b>?', '<b>' + en + '</b><br>' + ex, 'glossary RU→EN', { kind: 'glossary', key: en, dir: 'local' }));
FORMULAS.forEach(([name, f], i) => add('FM', i, tidFor(name), 'Формула: <b>' + name + '</b>', f, 'formula', { kind: 'formula', key: name }));
HAND.forEach(([tid, f, b], i) => add('HD', i, tid, '<b>' + f + '</b>', b, 'term', { kind: 'hand', key: f }));
let qi = 0;
for (const t of TOPICS) t.con.forEach((c, ci) => {
  const ans = c.k === 'mr' ? c.a.map((k) => '• ' + c.o[k]).join('<br>') : c.o[c.a];
  const front = strip(c.q).replace(/^Верно ли утверждение\?<br>/, 'Верно или нет?<br>');
  add('Q' + t.id.toUpperCase(), qi++, t.id, front, '<b>' + ans + '</b>' + (c.ex ? '<br>' + c.ex : ''), 'question', { kind: 'question', key: c.meta ? c.meta.id : t.id + '#' + ci, tid: t.id, idx: ci });
});

export { CARDS };
