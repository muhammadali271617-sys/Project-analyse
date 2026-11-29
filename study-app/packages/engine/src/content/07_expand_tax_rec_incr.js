// Content pack 1: expands the three thinnest topics (tax, rec, incr) with new situations.
// Every manual question and generator carries metadata (meta) for the quality system.
// Generators assert Dr = Cr for every correct journal (throwing makes the test fail).
'use strict';
import { CALC, JE, M, Mb, N, TA, TMAP, bank, con, conMR, conTF, mcqNum, numQ, r2, tpl } from '../core.js';

/* ---------- metadata & quality helpers ---------- */
const META = { syllabus: 'FA (F3) Sep 2025 – Aug 2026', checked: '2026-11-29', status: 'reviewed', pack: 'p1' };
const _n = {};
function nextId(tid, kind) { const k = tid + kind; _n[k] = (_n[k] || 0) + 1; return tid.toUpperCase() + '-' + kind + String(_n[k]).padStart(3, '0'); }
function tagLast(arr, tid, kind, sub, ref, type) {
  const it = arr[arr.length - 1];
  it.meta = Object.assign({ id: nextId(tid, kind), topic: tid, sub, diff: Number(String(it.lv)[0]), type, ref }, META);
}
// manual questions with metadata: C(tid, subtopic, Study Text ref).mcq(...).mr(...).tf(...)
function C(tid, sub, ref) {
  const t = TMAP[tid];
  return {
    mcq(lv, q, o, ex, h) { con(tid, lv, q, o, ex, h); tagLast(t.con, tid, 'M', sub, ref, 'MCQ'); return this; },
    mr(lv, q, o, a, ex, h) { conMR(tid, lv, q, o, a, ex, h); tagLast(t.con, tid, 'M', sub, ref, 'MR'); return this; },
    tf(lv, s, v, ex, h) { conTF(tid, lv, s, v, ex, h); tagLast(t.con, tid, 'M', sub, ref, 'TF'); return this; },
  };
}
// generator with metadata
function G(tid, lv, sub, ref, fn, w) { tpl(tid, lv, fn, w); tagLast(TMAP[tid].tpl, tid, 'G', sub, ref, 'generator'); }
function B2(tid, lv, sub, ref, items, labels, qfn, exfn, opt) {
  const before = TMAP[tid].tpl.length;
  bank(tid, lv, items, labels, qfn, exfn, opt);
  for (let i = before; i < TMAP[tid].tpl.length; i++) {
    TMAP[tid].tpl[i].meta = Object.assign({ id: nextId(tid, 'G'), topic: tid, sub, diff: Number(String(TMAP[tid].tpl[i].lv)[0]), type: 'classification', ref }, META);
  }
}
// journal with Dr = Cr assertion
function je(rows) {
  let d = 0, c = 0;
  for (const x of rows) { if (x[0] === 'Dr') d += x[2]; else c += x[2]; }
  if (Math.abs(d - c) > 0.005) throw new Error('Dr != Cr: ' + d + ' vs ' + c);
  return rows;
}
const amt = (x) => N(x, Math.abs(x % 1) > 0.001 ? 2 : 0);
const jeS = (rows) => rows.map((x) => x[0] + ' ' + x[1] + ' ' + amt(x[2])).join('; ');
const uniq = (a) => a.filter((v, i) => a.indexOf(v) === i);
const ST = (s) => 'FA Study Text: ' + s;

/* ======================================================================
   TAX — Sales tax
   ====================================================================== */
TMAP.tax.theory += `
<h3>Ещё пара вещей, которые любят на экзамене</h3>
<p><b>Trade discount</b> (торговая скидка) уменьшает цену <b>до</b> расчёта налога. Купили по прайсу $10,000 со скидкой 10% → net $9,000 → налог 20% = $1,800. Считать налог с $10,000 — классическая ошибка.</p>
<p><b>Sales day book</b> обычно показывает три колонки: gross, net и tax. В леджер идёт: Dr Receivables (gross), Cr Revenue (net), Cr Sales tax (tax). То же для purchase day book, только наоборот.</p>
<p><b>Возвраты</b> (credit notes) разворачивают налог: возврат от покупателя уменьшает output tax, возврат поставщику уменьшает input tax.</p>
<p><b>Невозмещаемый input tax</b> (например, на representation/entertainment или легковой автомобиль в ряде стран) просто становится частью расхода или стоимости актива. Он не попадает в счёт sales tax.</p>
<p>Главная мысль: у зарегистрированного плательщика налог <b>не влияет на прибыль</b>. Он «проходит» через баланс: собрал с покупателя → отдал государству.</p>
`;

G('tax', '123', 'trade discount', ST('Sales tax'), function (r) {
  const list = r.step(2000, 60000, 200), td = r.pick([5, 10, 15, 20]), rate = r.pick([20, 12, 15, 10]);
  const net = list * (100 - td) / 100, tax = r2(net * rate / 100), gross = r2(net + tax);
  const ask = r.pick(['gross', 'tax']);
  const q = 'Компания продала в кредит товары по прайсу ' + M(list) + ' с trade discount ' + td + '%. Ставка sales tax ' + rate + '%. ' + (ask === 'gross' ? 'На какую сумму записывается дебиторка (receivable)?' : 'Какова сумма output tax?');
  const ex = CALC([['List price', list], ['− Trade discount ' + td + '%', -(list - net)], { t: 'Net', v: net }, ['Sales tax ' + rate + '%', tax], { t: 'Gross (receivable)', v: gross }]) + 'Налог считается <b>после</b> trade discount.';
  return ask === 'gross'
    ? mcqNum(r, q, gross, [r2(list * (1 + rate / 100)), net, r2(net + list * rate / 100)], ex)
    : mcqNum(r, q, tax, [r2(list * rate / 100), r2(gross * rate / 100), r2(list * td / 100)], ex);
}, 2);

G('tax', '234', 'payable from gross figures', ST('Sales tax'), function (r, L) {
  const rate = r.pick([20, 12, 15]);
  const sn = r.step(40000, 300000, 1000), pn = r.step(20000, 320000, 1000);
  if (sn === pn) return null;
  const sg = sn * (100 + rate) / 100, pg = pn * (100 + rate) / 100;
  const diff = (sn - pn) * rate / 100, pay = diff > 0;
  const lab = (x, p) => M(Math.abs(x)) + (p ? ' к уплате' : ' к возмещению');
  const wrong = r2((sg - pg) * rate / 100);
  const o = uniq([lab(diff, pay), lab(diff, !pay), lab(wrong, pay), lab(Math.abs(sn - pn), pay)]);
  return {
    k: 'mcq',
    q: 'За квартал продажи <b>с налогом</b> составили ' + M(sg) + ', закупки <b>с налогом</b> — ' + M(pg) + '. Ставка ' + rate + '%. Каков итог по sales tax за квартал?',
    o, a: 0,
    ex: CALC([['Output: ' + N(sg) + ' × ' + rate + '/' + (100 + rate), sn * rate / 100], ['− Input: ' + N(pg) + ' × ' + rate + '/' + (100 + rate), -pn * rate / 100], { t: pay ? 'К уплате' : 'К возмещению', v: Math.abs(diff) }]) + 'Из gross налог берём как ' + rate + '/' + (100 + rate) + ', а не ' + rate + '%.',
  };
}, 2);

G('tax', '34', 'sales tax account with returns', ST('Sales tax'), function (r, L) {
  const rate = r.pick([20, 12, 15]);
  const ob = r.step(2000, 20000, 100), paid = ob;
  const sn = r.step(60000, 300000, 1000), ret = r.step(1000, 10000, 100), pn = r.step(20000, Math.floor(sn * 0.7 / 1000) * 1000, 1000), pret = L >= 4 ? r.step(500, 5000, 100) : 0;
  const out = sn * rate / 100, outR = ret * rate / 100, inp = pn * rate / 100, inpR = pret * rate / 100;
  const cb = ob + out - outR - inp + inpR - paid;
  if (cb <= 0) return null;
  const q = 'Счёт sales tax: на начало квартала Cr ' + M(ob) + ' (уплачено в течение квартала). Продажи без налога ' + M(sn) + ', возвраты от покупателей (credit notes) без налога ' + M(ret) + ', закупки без налога ' + M(pn) + (pret ? ', возвраты поставщикам без налога ' + M(pret) : '') + '. Ставка ' + rate + '%. Какое сальдо (к уплате) на конец квартала?';
  const ex = TA('Sales tax', [['Bank', paid], ['Input tax', inp], ['Sales returns tax', outR], ['Balance c/d', cb]].concat([]), [['Balance b/d', ob], ['Output tax', out]].concat(pret ? [['Purchase returns tax', inpR]] : [])) + 'Возврат от покупателя уменьшает output tax, возврат поставщику уменьшает input tax.';
  return L >= 4 ? numQ(q, cb, ex) : mcqNum(r, q, cb, [cb + outR * 2, cb + paid, ob + out - inp - paid], ex);
}, 2);

G('tax', '23', 'error: purchase posted gross', ST('Sales tax'), function (r) {
  const rate = r.pick([20, 12, 15]), net = r.step(1000, 40000, 100), tax = net * rate / 100, gross = net + tax;
  const ask = r.pick(['fix', 'effect']);
  const fix = je([['Dr', 'Sales tax', tax], ['Cr', 'Purchases', tax]]);
  if (ask === 'fix') return {
    k: 'mcq',
    q: 'Зарегистрированный плательщик записал счёт поставщика на ' + M(gross) + ' (включая налог ' + rate + '%) так: Dr Purchases ' + N(gross) + ' / Cr Payables ' + N(gross) + '. Какая корректирующая проводка?',
    o: [jeS(fix), jeS([['Dr', 'Purchases', tax], ['Cr', 'Sales tax', tax]]), jeS([['Dr', 'Payables', tax], ['Cr', 'Purchases', tax]]), jeS([['Dr', 'Sales tax', gross], ['Cr', 'Purchases', gross]])],
    a: 0,
    ex: JE(fix) + 'Налог ' + N(gross) + ' × ' + rate + '/' + (100 + rate) + ' = ' + N(tax) + ' нужно перенести из Purchases в счёт sales tax. Payables не меняются — поставщику мы должны gross.',
  };
  return {
    k: 'mcq',
    q: 'Зарегистрированный плательщик записал счёт поставщика на ' + M(gross) + ' (включая налог ' + rate + '%) целиком в Purchases. Как эта ошибка влияет на отчётность?',
    o: ['Прибыль занижена на ' + M(tax) + ', обязательство по sales tax завышено на ' + M(tax), 'Прибыль завышена на ' + M(tax) + ', обязательство по sales tax занижено на ' + M(tax), 'Payables завышены на ' + M(tax) + ', на прибыль не влияет', 'Прибыль занижена на ' + M(gross) + ', налог не затронут'],
    a: 0,
    ex: 'Purchases больше на ' + M(tax) + ' → cost of sales выше → прибыль ниже. Input tax не учтён → сальдо sales tax к уплате больше, чем на самом деле.',
  };
});

G('tax', '12', 'sales day book posting', ST('Books of prime entry & sales tax'), function (r) {
  const rate = r.pick([20, 12, 15, 10]), net = r.step(10000, 200000, 100), tax = net * rate / 100, gross = net + tax;
  const ask = r.pick(['rev', 'tax', 'rcv']);
  const q = 'Итог sales day book за месяц (gross) — ' + M(gross) + ', все продажи облагаются налогом ' + rate + '%. ' + (ask === 'rev' ? 'Какая сумма записывается в Cr Revenue?' : ask === 'tax' ? 'Какая сумма записывается в Cr Sales tax?' : 'Какая сумма записывается в Dr Receivables control?');
  const ex = JE(je([['Dr', 'Receivables control', gross], ['Cr', 'Revenue', net], ['Cr', 'Sales tax', tax]]));
  const c = ask === 'rev' ? net : ask === 'tax' ? tax : gross;
  return mcqNum(r, q, c, ask === 'rev' ? [gross, r2(gross * (100 - rate) / 100), tax] : ask === 'tax' ? [r2(gross * rate / 100), net, r2(net * rate / (100 + rate))] : [net, r2(net * (100 - rate) / 100), tax], ex);
}, 2);

G('tax', '12', 'cash sale & credit note', ST('Sales tax'), function (r) {
  const rate = r.pick([20, 12, 15]), net = r.step(200, 20000, 100), tax = net * rate / 100, gross = net + tax;
  if (r.chance(0.5)) {
    const ok = je([['Dr', 'Cash', gross], ['Cr', 'Revenue', net], ['Cr', 'Sales tax', tax]]);
    return { k: 'mcq', q: 'Магазин продал товар <b>за наличные</b>: цена ' + M(net) + ' плюс налог ' + rate + '%. Проводка?', o: [jeS(ok), jeS([['Dr', 'Cash', gross], ['Cr', 'Revenue', gross]]), jeS([['Dr', 'Receivables', gross], ['Cr', 'Revenue', net], ['Cr', 'Sales tax', tax]]), jeS([['Dr', 'Cash', net], ['Dr', 'Sales tax', tax], ['Cr', 'Revenue', gross]])], a: 0, ex: JE(ok) + 'Деньги получены сразу → Dr Cash, а не Receivables.' };
  }
  const ok = je([['Dr', 'Sales returns', net], ['Dr', 'Sales tax', tax], ['Cr', 'Receivables', gross]]);
  return { k: 'mcq', q: 'Покупатель вернул товар, выдан credit note на ' + M(gross) + ' (с налогом ' + rate + '%). Проводка у продавца?', o: [jeS(ok), jeS([['Dr', 'Sales returns', gross], ['Cr', 'Receivables', gross]]), jeS([['Dr', 'Receivables', gross], ['Cr', 'Sales returns', net], ['Cr', 'Sales tax', tax]]), jeS([['Dr', 'Sales returns', net], ['Cr', 'Sales tax', tax], ['Cr', 'Receivables', net - tax]])], a: 0, ex: JE(ok) + 'Возврат разворачивает исходную продажу: уменьшаем выручку (через sales returns), уменьшаем output tax и долг покупателя.' };
}, 2);

G('tax', '12', 'paying & refund', ST('Sales tax'), function (r) {
  const x = r.step(1000, 50000, 100);
  if (r.chance(0.5)) {
    const ok = je([['Dr', 'Sales tax', x], ['Cr', 'Bank', x]]);
    return { k: 'mcq', q: 'Компания перечислила налоговому органу sales tax за квартал ' + M(x) + '. Проводка?', o: [jeS(ok), jeS([['Dr', 'Tax expense', x], ['Cr', 'Bank', x]]), jeS([['Dr', 'Bank', x], ['Cr', 'Sales tax', x]]), jeS([['Dr', 'Revenue', x], ['Cr', 'Bank', x]])], a: 0, ex: JE(ok) + 'Гасим обязательство. Это не расход — налог был собран с покупателей.' };
  }
  const ok = je([['Dr', 'Bank', x], ['Cr', 'Sales tax', x]]);
  return { k: 'mcq', q: 'Input tax за квартал превысил output tax, и налоговый орган вернул компании ' + M(x) + '. Проводка?', o: [jeS(ok), jeS([['Dr', 'Bank', x], ['Cr', 'Other income', x]]), jeS([['Dr', 'Sales tax', x], ['Cr', 'Bank', x]]), jeS([['Dr', 'Bank', x], ['Cr', 'Purchases', x]])], a: 0, ex: JE(ok) + 'Дебетовое сальдо sales tax (актив) закрывается полученными деньгами. Дохода нет.' };
});

G('tax', '34', 'irrecoverable input tax', ST('Sales tax'), function (r, L) {
  const rate = r.pick([20, 12, 15]);
  const sn = r.step(80000, 400000, 1000), pn = r.step(20000, Math.floor(sn * 0.6 / 1000) * 1000, 1000), en = r.step(500, 5000, 100), car = r.step(10000, 40000, 1000);
  const ask = r.pick(['pay', 'car', 'ent']);
  const pay = (sn - pn) * rate / 100;
  const q = 'Ставка sales tax ' + rate + '%. За квартал: продажи без налога ' + M(sn) + ', закупки товаров без налога ' + M(pn) + ', представительские расходы (entertainment) без налога ' + M(en) + ' и легковой автомобиль для директора без налога ' + M(car) + '. Input tax по entertainment и легковому авто <b>не возмещается</b>. ';
  if (ask === 'pay') return mcqNum(r, q + 'Сколько налога к уплате за квартал?', pay, [(sn - pn - en - car) * rate / 100, sn * rate / 100, (sn - pn - en) * rate / 100], CALC([['Output ' + rate + '% × ' + N(sn), sn * rate / 100], ['− Input ' + rate + '% × ' + N(pn), -pn * rate / 100], { t: 'К уплате', v: pay }]) + 'Невозмещаемый налог в расчёт не берём — он уходит в стоимость.');
  if (ask === 'car') return mcqNum(r, q + 'По какой стоимости автомобиль признаётся в PPE?', car * (100 + rate) / 100, [car, car * rate / 100, car * (100 - rate) / 100], 'Налог не возмещается → входит в стоимость: ' + N(car) + ' + ' + N(car * rate / 100) + ' = <b>' + M(car * (100 + rate) / 100) + '</b>.');
  return mcqNum(r, q + 'Какую сумму entertainment отразить в расходах P&L?', en * (100 + rate) / 100, [en, en * rate / 100, en * (100 - rate) / 100], 'Невозмещаемый налог — часть расхода: ' + N(en) + ' + ' + N(en * rate / 100) + ' = <b>' + M(en * (100 + rate) / 100) + '</b>.');
}, 2);

G('tax', '234', 'input tax on capital items', ST('Sales tax'), function (r, L) {
  const rate = r.pick([20, 12]);
  const sg = L >= 3, sn = r.step(100000, 500000, 1000), pn = r.step(30000, Math.floor(sn * 0.5 / 1000) * 1000, 1000), ut = r.step(1000, 8000, 100), eq = r.step(5000, 60000, 1000);
  const pay = (sn - pn - ut - eq) * rate / 100;
  if (pay <= 0) return null;
  const q = 'Ставка ' + rate + '%. За квартал: продажи ' + (sg ? '<b>с налогом</b> ' + M(sn * (100 + rate) / 100) : 'без налога ' + M(sn)) + ', закупки товаров без налога ' + M(pn) + ', коммунальные услуги без налога ' + M(ut) + ', покупка станка без налога ' + M(eq) + '. Весь input tax возмещается. Сколько налога к уплате?';
  const ex = CALC([['Output', sn * rate / 100], ['− Input: товары', -pn * rate / 100], ['− Input: коммунальные', -ut * rate / 100], ['− Input: станок', -eq * rate / 100], { t: 'К уплате', v: pay }]) + 'Input tax возмещается и по оборудованию (capital items), не только по товарам.';
  return L >= 4 ? numQ(q, pay, ex) : mcqNum(r, q, pay, [(sn - pn - ut) * rate / 100, (sn - pn) * rate / 100, sg ? r2((sn * (100 + rate) / 100 - pn - ut - eq) * rate / 100) : (sn - eq) * rate / 100], ex);
}, 2);

G('tax', '23', 'gross profit with taxed figures', ST('Sales tax & cost of sales'), function (r) {
  const rate = r.pick([20, 12, 15]);
  const sn = r.step(100000, 500000, 1000), pn = r.step(50000, Math.floor(sn * 0.8 / 1000) * 1000, 1000), oi = r.step(5000, 40000, 500), ci = r.step(5000, 40000, 500);
  const gp = sn - (oi + pn - ci);
  if (gp <= 0) return null;
  const sg = sn * (100 + rate) / 100, pg = pn * (100 + rate) / 100;
  return mcqNum(r, 'Зарегистрированный плательщик (ставка ' + rate + '%). Продажи <b>с налогом</b> ' + M(sg) + ', закупки <b>с налогом</b> ' + M(pg) + '. Opening inventory ' + M(oi) + ', closing inventory ' + M(ci) + ' (обе без налога). Какова gross profit?', gp, [sg - (oi + pg - ci), sg - (oi + pn - ci), sn - (oi + pg - ci)],
    CALC([['Revenue (net) ' + N(sg) + ' × 100/' + (100 + rate), sn], ['Opening inventory', -oi], ['Purchases (net)', -pn], ['Closing inventory', ci], { t: 'Gross profit', v: gp }]) + 'В P&L только net-суммы: налог на прибыль зарегистрированного плательщика не влияет.');
}, 2);

B2('tax', '123', 'output vs input classification', ST('Sales tax'), [
  ['Налог в счёте, выставленном покупателю за проданные кондиционеры', 'Output tax'],
  ['Налог в счёте поставщика за сырьё (компания зарегистрирована)', 'Input tax'],
  ['Налог в счёте за купленный станок (компания зарегистрирована)', 'Input tax'],
  ['Налог на продажу через кассу магазина', 'Output tax'],
  ['Налог в счёте за электричество для цеха (компания зарегистрирована)', 'Input tax'],
  ['Налог по легковому автомобилю, который не возмещается', 'Включается в стоимость'],
  ['Налог по закупкам компании, НЕ зарегистрированной плательщиком', 'Включается в стоимость'],
  ['Налог по представительским расходам, если закон запрещает вычет', 'Включается в стоимость'],
  ['Налог по credit note, выданному покупателю (уменьшение)', 'Output tax'],
  ['Налог по возврату товара поставщику (уменьшение)', 'Input tax'],
], ['Output tax', 'Input tax', 'Включается в стоимость'],
(s) => 'Куда относится налог в этой ситуации?<br><i>' + s + '</i>', null, { n: 3, h: 'Продаём — output. Покупаем и возмещаем — input. Не возмещаем — в стоимость.' });

C('tax', 'basics', ST('Sales tax'))
  .mcq('1', 'Кто в итоге несёт бремя sales tax (НДС)?', ['Конечный потребитель', 'Производитель', 'Каждый зарегистрированный плательщик в цепочке', 'Налоговый орган'], 'Бизнес только собирает налог и передаёт его государству. Платит конечный покупатель, который не может его вернуть.')
  .mcq('1', 'Зарегистрированный плательщик купил товары на $1,000 + налог 20%. Какая сумма попадёт в Purchases?', ['$1,000', '$1,200', '$200', '$833'], 'Purchases записываются <b>net</b>: $1,000. $200 — input tax, он возмещается.')
  .mcq('1', 'Ставка 12%. Сумма с налогом $11,200. Сколько налога внутри?', ['$1,200', '$1,344', '$1,000', '$1,120'], '11,200 × 12/112 = <b>1,200</b>.')
  .mcq('1', 'Ставка 20%. Продажа net $3,000. Какая сумма будет в счёте (gross)?', ['$3,600', '$3,000', '$3,500', '$2,500'], '3,000 + 20% = <b>3,600</b>.')
  .tf('1', 'У зарегистрированного плательщика sales tax на продажах — это доход компании.', false, 'Это долг перед бюджетом (liability), а не доход.')
  .tf('1', 'Если компания не зарегистрирована плательщиком, она не начисляет output tax на свои продажи.', true, 'Незарегистрированная компания не собирает налог и не возмещает input tax.')
  .mcq('2', 'Дебетовое сальдо счёта sales tax на конец периода означает:', ['Сумму к возмещению от налогового органа (актив)', 'Сумму к уплате (обязательство)', 'Расход периода', 'Ошибку в учёте'], 'Input tax больше output tax → государство должно компании. Это current asset.')
  .mcq('2', 'Ставка 15%. Сумма с налогом $9,200. Net-сумма:', ['$8,000', '$7,820', '$9,200', '$7,800'], '9,200 × 100/115 = <b>8,000</b>.')
  .mcq('2', 'Продажи без налога $50,000, закупки без налога $30,000, ставка 20%. Налог к уплате:', ['$4,000', '$10,000', '$6,000', '$3,333'], '(50,000 − 30,000) × 20% = <b>4,000</b>.')
  .tf('2', 'Trade discount уменьшает сумму, с которой считается sales tax.', true, 'Налог считается с цены после trade discount.')
  .mr('2', 'Какие суммы у зарегистрированного плательщика записываются БЕЗ налога? Выберите ВСЕ.', ['Revenue', 'Purchases', 'Receivables', 'Payables'], [0, 1], 'Revenue и purchases — net. Receivables и payables — gross: покупатель платит нам вместе с налогом, мы поставщику — тоже.')
  .mcq('2', 'В каком разделе баланса показывается сальдо к уплате по sales tax?', ['Current liabilities', 'Non-current liabilities', 'Equity', 'Current assets'], 'Налог платится в течение месяцев → current liability.');
C('tax', 'errors & tricky', ST('Sales tax'))
  .mcq('3', 'Компания (ставка 20%) продала товар за $2,400 с налогом, но записала всю сумму в Revenue. Revenue завышена на:', ['$400', '$480', '$2,400', '$0'], '2,400 × 20/120 = 400. Именно на налог выручка завышена, а обязательство занижено.')
  .mcq('3', 'Незарегистрированная компания купила товары на $5,000 + налог 12%. Сумма в Purchases:', ['$5,600', '$5,000', '$600', '$4,400'], 'Налог не возмещается → в стоимость: <b>5,600</b>.')
  .mcq('3', 'Счёт sales tax: начало Cr $6,000; output $25,000; input $18,000; уплачено $6,000. Сальдо на конец:', ['$7,000 Cr', '$13,000 Cr', '$1,000 Cr', '$7,000 Dr'], '6,000 + 25,000 − 18,000 − 6,000 = <b>7,000 Cr</b>.')
  .tf('3', 'Возврат товара поставщику увеличивает input tax.', false, 'Он уменьшает input tax: возмещать стало меньше.')
  .mr('3', 'Какие операции увеличивают сумму налога к уплате? Выберите ВСЕ.', ['Продажа в кредит', 'Возврат товара поставщику', 'Покупка оборудования', 'Credit note покупателю'], [0, 1], 'Продажа → output растёт. Возврат поставщику → input падает. Покупка → input растёт (к уплате меньше). Credit note → output падает.')
  .mcq('4', 'Ставка 20%. Продажи с налогом $360,000; закупки без налога $200,000; возвраты от покупателей без налога $6,000. Налог к уплате:', ['$18,800', '$32,000', '$20,000', '$30,800'], 'Output: 360,000/6 = 60,000. Минус налог по возвратам 1,200. Минус input 40,000. Итого <b>18,800</b>.')
  .mcq('4', 'Как sales tax влияет на gross profit зарегистрированного плательщика?', ['Никак — revenue и purchases учитываются net', 'Уменьшает gross profit на сумму к уплате', 'Увеличивает gross profit на input tax', 'Уменьшает только при уплате'], 'Налог проходит через баланс, в P&L его нет.')
  .tf('4', 'Если input tax по легковому автомобилю не возмещается, этот налог амортизируется вместе с автомобилем.', true, 'Невозмещаемый налог входит в cost актива и поэтому амортизируется.');

/* ======================================================================
   REC — Irrecoverable debts & allowances
   ====================================================================== */
TMAP.rec.theory += `
<h3>Ageing (по срокам долга)</h3>
<p>Часто резерв считают по «возрасту» долгов: свежие долги — маленький процент, старые — большой. Например: до 30 дней 1%, 31–60 дней 3%, старше 90 дней 25%. Allowance = сумма по всем группам.</p>
<h3>Специфический резерв vs списание</h3>
<p>Если покупатель <b>точно</b> не заплатит (банкрот) — <b>write off</b>: Dr Irrecoverable debts expense / Cr Receivables. Если только <b>сомневаемся</b> — долг оставляем, но создаём <b>specific allowance</b>: Dr Irrecoverable debts expense / Cr Allowance.</p>
<h3>Долг списали и он вернулся в том же году</h3>
<p>Сначала восстанавливаем долг: Dr Receivables / Cr Irrecoverable debts expense, потом обычная оплата: Dr Bank / Cr Receivables. Если долг списали в <b>прошлом</b> году — сразу Dr Bank / Cr Irrecoverable debts expense.</p>
<p>И помни: в P&L идёт только <b>изменение</b> резерва, а в баланс — весь резерв (вычитаем из receivables).</p>
`;

G('rec', '234', 'ageing allowance', ST('Irrecoverable debts & allowances'), function (r, L) {
  const p = [r.pick([1, 2]), r.pick([3, 5]), r.pick([10, 15]), r.pick([25, 40, 50])];
  const A = [r.step(50000, 400000, 1000), r.step(20000, 150000, 1000), r.step(5000, 60000, 1000), r.step(2000, 30000, 1000)];
  const parts = A.map((a, i) => a * p[i] / 100), al = parts.reduce((s, x) => s + x, 0);
  const oa = r.step(1000, Math.max(2000, Math.round(al * 1.3 / 100) * 100), 100);
  const ask = L >= 3 ? r.pick(['al', 'chg']) : 'al';
  const tbl = '<table class="tbl"><tr><th>Возраст долга</th><th>Сумма</th><th>%</th></tr>' + ['до 30 дней', '31–60 дней', '61–90 дней', 'более 90 дней'].map((s, i) => '<tr><td>' + s + '</td><td>' + N(A[i]) + '</td><td>' + p[i] + '%</td></tr>').join('') + '</table>';
  const q = 'Компания считает allowance по ageing-анализу дебиторки:' + tbl + (ask === 'chg' ? 'Allowance на начало года ' + M(oa) + '. Какая сумма изменения резерва попадёт в P&L (расход — положительное число, доход — в скобках)?' : 'Каков требуемый allowance на конец года?');
  const ex = CALC(A.map((a, i) => [N(a) + ' × ' + p[i] + '%', parts[i]]).concat([{ t: 'Allowance', v: al }]).concat(ask === 'chg' ? [['− На начало', -oa], { t: 'Изменение в P&L', v: al - oa }] : []));
  if (ask === 'al') return L >= 4 ? numQ(q, al, ex) : mcqNum(r, q, al, [A.reduce((s, a) => s + a, 0) * p[1] / 100, parts[3] + parts[2], al - oa], ex);
  return L >= 4 ? numQ(q, al - oa, ex) : mcqNum(r, q, al - oa, [al, oa - al, al + oa], ex, Mb);
}, 3);

G('rec', '23', 'write-off recovered same year', ST('Irrecoverable debts & allowances'), function (r) {
  const x = r.step(500, 20000, 100);
  return {
    k: 'mr',
    q: 'В марте долг покупателя ' + M(x) + ' списали как безнадёжный. В октябре того же года покупатель неожиданно заплатил всю сумму. Какие проводки нужны в октябре? Выберите ВСЕ.',
    o: ['Dr Receivables / Cr Irrecoverable debts expense ' + N(x), 'Dr Bank / Cr Receivables ' + N(x), 'Dr Bank / Cr Revenue ' + N(x), 'Dr Allowance / Cr Bank ' + N(x), 'Dr Irrecoverable debts expense / Cr Bank ' + N(x)],
    a: [0, 1],
    ex: JE(je([['Dr', 'Receivables', x], ['Cr', 'Irrecoverable debts expense', x]]), 'Восстановление долга') + JE(je([['Dr', 'Bank', x], ['Cr', 'Receivables', x]]), 'Получение оплаты') + 'Так история покупателя в sales ledger показывает, что он всё же заплатил.',
  };
});

G('rec', '123', 'allowance falls: effect on profit', ST('Irrecoverable debts & allowances'), function (r) {
  const pc = r.pick([2, 3, 4, 5]), r1 = r.step(50000, 500000, 1000), r0 = r.step(50000, 500000, 1000);
  if (r1 === r0) return null;
  const a0 = r0 * pc / 100, a1 = r1 * pc / 100, d = a1 - a0;
  const lab = (x) => x > 0 ? 'Прибыль уменьшится на ' + M(x) : 'Прибыль увеличится на ' + M(-x);
  return {
    k: 'mcq',
    q: 'Allowance всегда ' + pc + '% от receivables. На начало года receivables ' + M(r0) + ', на конец — ' + M(r1) + '. Списаний не было. Как изменение резерва повлияет на прибыль?',
    o: uniq([lab(d), lab(-d), lab(a1), d > 0 ? 'Прибыль увеличится на ' + M(a1) : 'Прибыль уменьшится на ' + M(a1)]),
    a: 0,
    ex: CALC([['Нужно: ' + pc + '% × ' + N(r1), a1], ['Было: ' + pc + '% × ' + N(r0), -a0], { t: d > 0 ? 'Рост резерва → расход' : 'Снижение резерва → доход', v: d }]),
  };
}, 2);

G('rec', '34', 'two-year sequence', ST('Irrecoverable debts & allowances'), function (r, L) {
  const pc = r.pick([2, 3, 4, 5]);
  const g1 = r.step(80000, 400000, 1000), w1 = r.step(1000, 15000, 500), g2 = r.step(80000, 400000, 1000), w2 = r.step(1000, 15000, 500);
  const a1 = (g1 - w1) * pc / 100, a2 = (g2 - w2) * pc / 100, ch2 = w2 + a2 - a1;
  const q = 'Бизнес открылся в 20X1. Резерв всегда ' + pc + '% от receivables после списаний.<br>20X1: receivables до списаний ' + M(g1) + ', списано ' + M(w1) + '.<br>20X2: receivables до списаний ' + M(g2) + ', списано ' + M(w2) + '.<br>Каков расход по irrecoverable debts в P&L за <b>20X2</b>?';
  const ex = CALC([['Allowance 20X1: ' + pc + '% × ' + N(g1 - w1), a1], ['Allowance 20X2: ' + pc + '% × ' + N(g2 - w2), a2], { t: 'Изменение', v: a2 - a1 }, ['+ Списание 20X2', w2], { t: 'Расход 20X2', v: ch2 }]);
  return L >= 4 ? numQ(q, ch2, ex, { tol: 0.5 }) : mcqNum(r, q, ch2, [w2 + a2, a2 - a1, w2 + g2 * pc / 100 - g1 * pc / 100], ex, Mb);
}, 2);

G('rec', '23', 'unrecorded write-off', ST('Irrecoverable debts & allowances'), function (r) {
  const pc = r.pick([2, 4, 5, 10]), x = r.step(1000, 20000, 100);
  const eff = x - x * pc / 100;
  return mcqNum(r, 'Бухгалтер посчитал allowance ' + pc + '% от receivables, но забыл списать безнадёжный долг ' + M(x) + '. После исправления (списание и пересчёт резерва) прибыль <b>уменьшится</b> на:', eff, [x, x + x * pc / 100, x * pc / 100], CALC([['Списание долга (расход)', x], ['Резерв уменьшается: ' + pc + '% × ' + N(x), -x * pc / 100], { t: 'Чистое уменьшение прибыли', v: eff }]) + 'Долг ушёл из receivables → резерв с него тоже не нужен.');
}, 2);

G('rec', '12', 'doubtful vs bad', ST('Irrecoverable debts & allowances'), function (r) {
  const x = r.step(500, 30000, 100);
  const ok = je([['Dr', 'Irrecoverable debts expense', x], ['Cr', 'Allowance for receivables', x]]);
  return {
    k: 'mcq',
    q: 'Дилер задерживает оплату долга ' + M(x) + ' и сообщил о финансовых трудностях, но ещё надеется рассчитаться. Компания решила создать specific allowance на всю сумму (раньше резерва не было). Проводка?',
    o: [jeS(ok), jeS([['Dr', 'Irrecoverable debts expense', x], ['Cr', 'Receivables', x]]), jeS([['Dr', 'Allowance for receivables', x], ['Cr', 'Receivables', x]]), jeS([['Dr', 'Receivables', x], ['Cr', 'Allowance for receivables', x]])],
    a: 0,
    ex: JE(ok) + 'Долг ещё не безнадёжный → receivables не трогаем, создаём резерв. Write off — только когда долг точно не вернётся.',
  };
}, 2);

G('rec', '34', 'closing allowance from P&L charge', ST('Irrecoverable debts & allowances'), function (r) {
  const oa = r.step(2000, 20000, 100), wo = r.step(1000, 15000, 100), ca = r.step(2000, 25000, 100);
  const ch = wo + ca - oa;
  if (ch <= 0) return null;
  return mcqNum(r, 'Расход по irrecoverable debts в P&L за год — ' + M(ch) + '. Он включает списания безнадёжных долгов на ' + M(wo) + '. Allowance на начало года — ' + M(oa) + '. Каков allowance на конец года?', ca, [ch - wo, ch + oa, oa + wo, ch - wo - oa].filter((x) => x > 0), CALC([['Расход всего', ch], ['− Списания', -wo], { t: 'Изменение резерва', v: ca - oa }, ['+ Резерв на начало', oa], { t: 'Резерв на конец', v: ca }]));
}, 2);

G('rec', '1234', 'SOFP presentation', ST('Irrecoverable debts & allowances'), function (r, L) {
  const g = r.step(50000, 500000, 1000), wo = r.step(0, 20000, 1000), pc = r.pick([2, 3, 5]), cr = L >= 3 ? r.step(500, 5000, 100) : 0;
  const left = g - wo, al = left * pc / 100, net = left - al + cr;
  const q = 'Receivables control account до корректировок — ' + M(g) + '. ' + (wo ? 'Нужно списать ' + M(wo) + '. ' : '') + 'Allowance ' + pc + '%.' + (cr ? ' В receivables сидит кредитовое сальдо покупателя ' + M(cr) + ' (переплата) — его нужно показать как обязательство (payables).' : '') + ' Какую сумму receivables показать в current assets?';
  const ex = CALC([['Receivables', g], ['− Write off', -wo]].concat(cr ? [['+ Убираем кредитовое сальдо', cr]] : []).concat([['− Allowance ' + pc + '% × ' + N(left), -al], { t: 'Current assets', v: net }])) + (cr ? 'Переплата покупателя — это наш долг, его выносят в обязательства, а дебиторка без неё становится больше.' : '');
  return L >= 4 ? numQ(q, net, ex, { tol: 0.5 }) : mcqNum(r, q, net, [g - al, left, left - al - cr, g - g * pc / 100], ex);
}, 2);

B2('rec', '123', 'effect on profit', ST('Irrecoverable debts & allowances'), [
  ['Списали безнадёжный долг дилера-банкрота', 'Уменьшает прибыль'],
  ['Увеличили allowance', 'Уменьшает прибыль'],
  ['Создали specific allowance по сомнительному покупателю', 'Уменьшает прибыль'],
  ['Уменьшили allowance', 'Увеличивает прибыль'],
  ['Получили оплату долга, списанного в прошлом году', 'Увеличивает прибыль'],
  ['Покупатель оплатил обычный (не списанный) долг', 'Не влияет на прибыль'],
  ['Allowance пересчитали, и он не изменился', 'Не влияет на прибыль'],
  ['Списали долг, на который уже был specific allowance, одновременно сняв этот резерв', 'Не влияет на прибыль'],
], ['Уменьшает прибыль', 'Увеличивает прибыль', 'Не влияет на прибыль'],
(s) => 'Как это влияет на прибыль?<br><i>' + s + '</i>', null, { n: 3, h: 'Списание и рост резерва — расход; снижение резерва и возврат списанного — доход.' });

C('rec', 'basics', ST('Irrecoverable debts & allowances'))
  .mcq('1', 'Irrecoverable debt — это:', ['Долг, который точно не будет оплачен', 'Любой просроченный долг', 'Долг перед поставщиком', 'Резерв на будущие убытки'], 'Безнадёжный долг: шансов на оплату нет, поэтому его списывают.')
  .mcq('1', 'Зачем создают allowance for receivables?', ['Чтобы не завышать активы: часть долгов может не вернуться (prudence)', 'Чтобы уменьшить налог', 'Чтобы скрыть убытки', 'Потому что так требует банк'], 'Receivables показываются по сумме, которую реально ожидаем получить.')
  .mcq('1', 'Какое сальдо у счёта allowance for receivables?', ['Кредитовое', 'Дебетовое', 'Нулевое', 'Зависит от года'], 'Allowance — «минус-актив» (contra asset), сальдо кредитовое.')
  .tf('1', 'Allowance показывают в балансе как отдельное обязательство.', false, 'Его вычитают из receivables в current assets.')
  .mcq('2', 'Receivables $80,000, allowance 5%, на начало $3,000. Изменение резерва в P&L:', ['Расход $1,000', 'Расход $4,000', 'Доход $1,000', 'Расход $3,000'], '5% × 80,000 = 4,000; было 3,000 → рост 1,000 = расход.')
  .mcq('2', 'Долг $2,000 списан в прошлом году. В этом году покупатель его оплатил. Проводка:', ['Dr Bank / Cr Irrecoverable debts expense $2,000', 'Dr Bank / Cr Receivables $2,000', 'Dr Receivables / Cr Bank $2,000', 'Dr Bank / Cr Allowance $2,000'], 'Долга в receivables уже нет → признаём уменьшение расхода (доход).')
  .tf('2', 'Specific allowance создают, когда долг уже точно безнадёжный.', false, 'Точно безнадёжный — списывают. Specific allowance — когда есть сомнения.')
  .mr('2', 'Что из этого — признаки, что долг может не вернуться? Выберите ВСЕ.', ['Покупатель объявлен банкротом', 'Долг просрочен на 200 дней', 'Покупатель оспаривает качество товара', 'Покупатель платит раньше срока'], [0, 1, 2], 'Банкротство, долгая просрочка, спор — сигналы. Ранняя оплата — наоборот.');
C('rec', 'calculations', ST('Irrecoverable debts & allowances'))
  .mcq('3', 'Receivables $120,000 до списания $4,000. Allowance 3%, на начало $4,500. Итоговый расход:', ['$2,980', '$3,980', '$3,480', '$7,480'], '3% × 116,000 = 3,480; изменение −1,020; + списание 4,000 = <b>2,980</b>.')
  .mcq('3', 'Ageing: до 30 дней $100,000 × 1%, 31–90 дней $40,000 × 5%, свыше 90 дней $10,000 × 30%. Allowance:', ['$6,000', '$4,500', '$7,500', '$3,000'], '1,000 + 2,000 + 3,000 = <b>6,000</b>.')
  .mcq('3', 'Списали долг $3,000, на который год назад создали specific allowance $3,000 (снимаем его). Чистое влияние на прибыль этого года:', ['Ноль', 'Минус $3,000', 'Плюс $3,000', 'Минус $6,000'], 'Расход от списания 3,000 компенсируется снятием резерва 3,000. Расход уже признали в прошлом году.')
  .tf('3', 'Если долг списали и оплатили в одном и том же году, сначала восстанавливают долг в receivables.', true, 'Dr Receivables / Cr Irrecoverable debts expense, затем Dr Bank / Cr Receivables.')
  .mcq('4', 'Receivables на конец $250,000, включая $10,000 к списанию и $15,000 под specific allowance 100%. Общий резерв 2% от остального. Allowance на начало $18,000. Расход в P&L:', ['$11,500', '$21,500', '$4,500', '$1,500'], '250,000 − 10,000 − 15,000 = 225,000; 2% = 4,500. Allowance = 15,000 + 4,500 = 19,500. Рост 19,500 − 18,000 = 1,500. Расход = 10,000 + 1,500 = <b>11,500</b>.')
  .mr('4', 'Что попадает в P&L по irrecoverable debts? Выберите ВСЕ.', ['Списания безнадёжных долгов', 'Изменение allowance', 'Возвраты ранее списанных долгов (уменьшают расход)', 'Весь allowance на конец года'], [0, 1, 2], 'В P&L — списания, изменение резерва и возвраты. Весь резерв — только в балансе.');

/* ======================================================================
   INCR — Incomplete records
   ====================================================================== */
TMAP.incr.theory += `
<h3>Набор инструментов для неполных записей</h3>
<p>Представь, что владелец магазина принёс тебе пакет с чеками и выписками. Полного учёта нет. Что делаем:</p>
<p>1) <b>Opening capital</b> = активы на начало − обязательства на начало (accounting equation).<br>2) <b>T-счёт receivables</b> → находим credit sales. <b>T-счёт payables</b> → credit purchases.<br>3) <b>Cash/bank account</b> → находим недостающее: drawings, украденные деньги, наличную выручку.<br>4) <b>Mark-up / margin</b> → связываем sales и cost of sales, находим closing inventory или потери.</p>
<p><b>Mark-up</b> считают от cost, <b>margin</b> — от sales. Mark-up 25% = margin 20%. Формула: margin = mark-up ÷ (100 + mark-up).</p>
<p>Владелец взял товар себе — это <b>drawings</b> (Dr Drawings / Cr Purchases по себестоимости). Принёс в бизнес свою машину — это <b>capital introduced</b>.</p>
`;

G('incr', '123', 'opening capital', ST('Incomplete records'), function (r, L) {
  const van = r.step(5000, 30000, 500), inv = r.step(3000, 40000, 500), rcv = r.step(2000, 30000, 500), pay = r.step(2000, 25000, 500), loan = L >= 2 ? r.step(0, 20000, 1000) : 0;
  const od = L >= 2 && r.chance(0.5), bk = r.step(500, 10000, 100);
  const cap = van + inv + rcv + (od ? -bk : bk) - pay - loan;
  if (cap <= 0) return null;
  const q = 'На начало года у предпринимателя: фургон (NBV) ' + M(van) + ', запасы ' + M(inv) + ', дебиторка ' + M(rcv) + ', ' + (od ? '<b>овердрафт</b> в банке ' : 'деньги в банке ') + M(bk) + ', кредиторка ' + M(pay) + (loan ? ', банковский кредит ' + M(loan) : '') + '. Каков opening capital?';
  const ex = CALC([['Фургон', van], ['Запасы', inv], ['Дебиторка', rcv], [od ? 'Овердрафт (обязательство)' : 'Банк', od ? -bk : bk], ['Кредиторка', -pay]].concat(loan ? [['Кредит', -loan]] : []).concat([{ t: 'Capital = Assets − Liabilities', v: cap }]));
  return L >= 3 ? numQ(q, cap, ex) : mcqNum(r, q, cap, [cap + (od ? 2 * bk : -2 * bk), cap + loan, van + inv + rcv + bk], ex);
}, 2);

G('incr', '34', 'cash stolen via mark-up', ST('Incomplete records'), function (r) {
  const mk = r.pick([20, 25, 50]), cos = r.step(40000, 200000, 400), sales = cos * (100 + mk) / 100;
  const oi = r.step(4000, 30000, 500), ci = r.step(4000, 30000, 500), pu = cos - oi + ci;
  const exp = r.step(2000, 15000, 100), stolen = r.step(500, 6000, 100), oc = r.step(200, 2000, 50), cc = r.step(200, 2000, 50);
  const banked = oc + sales - exp - stolen - cc;
  if (pu <= 0 || banked <= 0) return null;
  const q = 'Магазин продаёт только за наличные с mark-up ' + mk + '%. Opening inventory ' + M(oi) + ', purchases ' + M(pu) + ', closing inventory ' + M(ci) + '. Касса: на начало ' + M(oc) + ', на конец ' + M(cc) + '. Из кассы оплачены расходы ' + M(exp) + ', внесено в банк ' + M(banked) + '. Остальная разница — кража. Сколько денег украли?';
  const ex = CALC([['COS: ' + N(oi) + ' + ' + N(pu) + ' − ' + N(ci), cos], { t: 'Sales = COS × ' + (100 + mk) + '%', v: sales }]) + TA('Cash', [['Balance b/d', oc], ['Sales', sales]], [['Expenses', exp], ['Bank', banked], ['Кража (баланс.)', stolen], ['Balance c/d', cc]]);
  return mcqNum(r, q, stolen, [stolen + cc - oc, oc + cos - exp - banked - cc, stolen + exp], ex);
}, 2);

G('incr', '1234', 'closing inventory via mark-up', ST('Incomplete records'), function (r, L) {
  const mk = r.pick([20, 25, 50, 100]), cos = r.step(30000, 300000, 400), sales = cos * (100 + mk) / 100;
  const oi = r.step(5000, 40000, 500), ci = r.step(5000, 40000, 500), pu = cos - oi + ci;
  if (pu <= 0) return null;
  const q = 'Sales ' + M(sales) + ', mark-up ' + mk + '%. Opening inventory ' + M(oi) + ', purchases ' + M(pu) + '. Инвентаризацию на конец года не проводили. Какова closing inventory?';
  const ex = CALC([['Opening inventory', oi], ['+ Purchases', pu], ['− COS = ' + N(sales) + ' × 100/' + (100 + mk), -cos], { t: 'Closing inventory', v: ci }]);
  const wrong = oi + pu - sales * (100 - mk) / 100;
  return L >= 4 ? numQ(q, ci, ex) : mcqNum(r, q, ci, [wrong, oi + pu - sales, sales - cos].filter((x) => x > 0 && x !== ci), ex);
}, 2);

G('incr', '234', 'purchases via margin', ST('Incomplete records'), function (r, L) {
  const mg = r.pick([20, 25, 30, 40]), sales = r.step(50000, 500000, 1000), cos = sales * (100 - mg) / 100;
  const oi = r.step(5000, 40000, 500), ci = r.step(5000, 40000, 500), pu = cos + ci - oi;
  const q = 'Sales ' + M(sales) + ', gross margin ' + mg + '%. Opening inventory ' + M(oi) + ', closing inventory ' + M(ci) + '. Какие purchases были за год?';
  const ex = CALC([['COS = ' + N(sales) + ' × ' + (100 - mg) + '%', cos], ['+ Closing inventory', ci], ['− Opening inventory', -oi], { t: 'Purchases', v: pu }]);
  return L >= 4 ? numQ(q, pu, ex) : mcqNum(r, q, pu, [cos - ci + oi, sales * 100 / (100 + mg) + ci - oi, cos], ex);
}, 2);

G('incr', '123', 'total sales: cash + credit', ST('Incomplete records'), function (r, L) {
  const ob = r.step(3000, 40000, 500), cb = r.step(3000, 40000, 500), rc = r.step(40000, 300000, 1000), cs = r.step(5000, 80000, 500);
  const tot = rc + cb - ob + cs;
  const q = 'Дебиторка на начало ' + M(ob) + ', на конец ' + M(cb) + '. От покупателей в кредит получено ' + M(rc) + '. Кроме того, наличные продажи ' + M(cs) + ' (все внесены в банк). Какова общая выручка (sales) за год?';
  const ex = TA('Receivables', [['Balance b/d', ob], ['Credit sales (баланс.)', rc + cb - ob]], [['Bank', rc], ['Balance c/d', cb]]) + CALC([['Credit sales', rc + cb - ob], ['+ Cash sales', cs], { t: 'Total sales', v: tot }]);
  return L >= 3 ? numQ(q, tot, ex) : mcqNum(r, q, tot, [rc + cs, rc + ob - cb + cs, rc + cb - ob], ex);
}, 2);

G('incr', '234', 'expense with accrual/prepayment', ST('Incomplete records'), function (r) {
  const paid = r.step(3000, 40000, 100), a = r.step(200, 4000, 100), b = r.step(200, 4000, 100);
  if (a === b) return null;
  if (r.chance(0.5)) {
    const e = paid - a + b;
    return mcqNum(r, 'За год за электричество оплачено ' + M(paid) + '. На начало года был accrual ' + M(a) + ', на конец — ' + M(b) + '. Какой расход на электричество в P&L?', e, [paid + a - b, paid, paid + a + b], CALC([['Оплачено', paid], ['− Accrual на начало (относится к прошлому году)', -a], ['+ Accrual на конец', b], { t: 'Расход', v: e }]));
  }
  const e = paid + a - b;
  return mcqNum(r, 'За год аренды оплачено ' + M(paid) + '. На начало года prepayment ' + M(a) + ', на конец — prepayment ' + M(b) + '. Какой расход на аренду в P&L?', e, [paid - a + b, paid, paid + a + b], CALC([['Оплачено', paid], ['+ Prepayment на начало (относится к этому году)', a], ['− Prepayment на конец', -b], { t: 'Расход', v: e }]));
}, 2);

G('incr', '34', 'net assets with goods drawn & asset introduced', ST('Incomplete records'), function (r, L) {
  const ona = r.step(20000, 150000, 500), d = r.step(5000, 30000, 500), g = r.step(500, 5000, 100), car = r.step(3000, 15000, 500), pr = r.step(5000, 60000, 500);
  const cna = ona + pr + car - d - g;
  if (cna <= 0) return null;
  const q = 'Net assets на начало ' + M(ona) + ', на конец ' + M(cna) + '. За год владелец взял деньгами ' + M(d) + ' и товаром (по cost) ' + M(g) + '. Также он передал бизнесу свой личный автомобиль стоимостью ' + M(car) + '. Какова прибыль за год?';
  const ex = CALC([['Рост net assets', cna - ona], ['+ Drawings деньгами', d], ['+ Drawings товаром', g], ['− Capital introduced (авто)', -car], { t: 'Profit', v: pr }]);
  return L >= 4 ? numQ(q, pr, ex) : mcqNum(r, q, pr, [pr - g, pr + 2 * car, cna - ona + d], ex, Mb);
}, 2);

G('incr', '123', 'drawings via bank account', ST('Incomplete records'), function (r, L) {
  const ob = r.step(1000, 20000, 500), rc = r.step(50000, 300000, 1000), sp = r.step(20000, Math.floor(rc * 0.6 / 1000) * 1000, 1000), ex_ = r.step(5000, 40000, 500), dr = r.step(5000, 30000, 500);
  const cb = ob + rc - sp - ex_ - dr;
  if (cb <= 0) return null;
  const q = 'Банк: на начало ' + M(ob) + ', на конец ' + M(cb) + '. Поступления от покупателей ' + M(rc) + ', оплачено поставщикам ' + M(sp) + ', расходы ' + M(ex_) + '. Остальное снято владельцем для себя. Каковы drawings?';
  const ex = TA('Bank', [['Balance b/d', ob], ['Receivables', rc]], [['Payables', sp], ['Expenses', ex_], ['Drawings (баланс.)', dr], ['Balance c/d', cb]]);
  return L >= 3 ? numQ(q, dr, ex) : mcqNum(r, q, dr, [dr + 2 * (cb - ob), rc - sp - ex_, dr + cb], ex);
}, 2);

G('incr', '34', 'inventory theft & insurance', ST('Incomplete records'), function (r, L) {
  const mk = r.pick([20, 25, 50]), cos = r.step(40000, 200000, 400), sales = cos * (100 + mk) / 100;
  const oi = r.step(5000, 30000, 500), pu = r.step(Math.max(30000, cos - oi + 5000), cos - oi + 60000, 500);
  const avail = oi + pu - cos, rem = r.step(0, Math.max(0, avail - 2000), 100), lost = avail - rem;
  if (lost <= 0) return null;
  const ins = r.pick([50, 60, 75, 80]), loss = lost * (100 - ins) / 100;
  const q = 'Ночью со склада украли товар. Opening inventory ' + M(oi) + ', purchases ' + M(pu) + ', sales до кражи ' + M(sales) + ' (mark-up ' + mk + '%). Осталось товара по cost ' + M(rem) + '. Страховая возместит ' + ins + '% украденного. Какой убыток (expense) признать в P&L?';
  const ex = CALC([['Opening + purchases', oi + pu], ['− COS = ' + N(sales) + ' × 100/' + (100 + mk), -cos], { t: 'Должно быть на складе', v: avail }, ['− Осталось', -rem], { t: 'Украдено', v: lost }, ['− Страховка ' + ins + '%', -lost * ins / 100], { t: 'Убыток', v: loss }]);
  return L >= 4 ? numQ(q, loss, ex) : mcqNum(r, q, loss, [lost, lost * ins / 100, (oi + pu - sales * (100 - mk) / 100 - rem) * (100 - ins) / 100].filter((x) => x > 0), ex);
}, 2);

G('incr', '12', 'mark-up ↔ margin', ST('Incomplete records'), function (r) {
  const pairs = [[25, '20%'], [50, '33⅓%'], [100, '50%'], [20, '16⅔%'], [33.33, '25%'], [66.67, '40%'], [11.11, '10%'], [150, '60%']];
  const [mk, mg] = r.pick(pairs);
  const mkS = { 33.33: '33⅓', 66.67: '66⅔', 11.11: '11⅑' }[mk] || String(mk);
  const others = r.shuffle(pairs.filter((p) => p[1] !== mg)).slice(0, 2).map((p) => p[1]);
  const o = uniq([mg, mkS + '%', ...others]);
  return { k: 'mcq', q: 'Mark-up ' + mkS + '%. Какой это gross margin?', o, a: 0, ex: 'Margin = mark-up ÷ (100 + mark-up) = ' + mkS + '/' + (mk === 33.33 ? '133⅓' : mk === 66.67 ? '166⅔' : mk === 11.11 ? '111⅑' : 100 + mk) + ' = <b>' + mg + '</b>. Пример: cost 100, mark-up ' + mkS + ' → sales ' + (mk === 33.33 ? '133⅓' : mk === 66.67 ? '166⅔' : mk === 11.11 ? '111⅑' : 100 + mk) + '.' };
}, 2);

B2('incr', '123', 'which tool finds it', ST('Incomplete records'), [
  ['Продажи в кредит', 'T-счёт receivables'],
  ['Закупки в кредит', 'T-счёт payables'],
  ['Наличные, снятые владельцем из кассы', 'Cash/bank account'],
  ['Сумма украденных из кассы денег', 'Cash/bank account'],
  ['Прибыль, если известны только net assets на начало и конец', 'Изменение net assets'],
  ['Discounts received, если известны остатки и оплаты поставщикам', 'T-счёт payables'],
  ['Irrecoverable debts, если известны остатки, оплаты и продажи', 'T-счёт receivables'],
  ['Наличная выручка, если известны внесения в банк и расходы из кассы', 'Cash/bank account'],
], ['T-счёт receivables', 'T-счёт payables', 'Cash/bank account', 'Изменение net assets'],
(s) => 'Каким инструментом найти эту цифру?<br><i>' + s + '</i>', null, { n: 4, h: 'Ищи счёт, где эта цифра будет «балансирующей».' });

C('incr', 'basics', ST('Incomplete records'))
  .mcq('1', 'Accounting equation, на котором держатся неполные записи:', ['Assets − Liabilities = Capital', 'Assets + Liabilities = Capital', 'Capital − Assets = Liabilities', 'Revenue − Expenses = Assets'], 'Capital (net assets) = активы минус обязательства.')
  .mcq('1', 'Cost $200, mark-up 25%. Цена продажи:', ['$250', '$240', '$225', '$266'], '200 × 1.25 = <b>250</b>.')
  .mcq('1', 'Sales $500, margin 20%. Gross profit:', ['$100', '$125', '$80', '$400'], '500 × 20% = <b>100</b>.')
  .tf('1', 'Mark-up считается от цены продажи.', false, 'Mark-up — от cost; margin — от sales.')
  .mcq('2', 'Владелец взял товар для себя по cost $800. Проводка:', ['Dr Drawings / Cr Purchases $800', 'Dr Purchases / Cr Drawings $800', 'Dr Drawings / Cr Sales $800', 'Dr Capital / Cr Inventory $800'], 'Товар ушёл не покупателю → уменьшаем purchases (cost of sales) и признаём drawings.')
  .mcq('2', 'Assets на начало $90,000, liabilities $35,000. Opening capital:', ['$55,000', '$125,000', '$35,000', '$90,000'], '90,000 − 35,000 = <b>55,000</b>.')
  .tf('2', 'Если владелец внёс в бизнес свою машину, это увеличивает capital, но не является прибылью.', true, 'Это capital introduced — его вычитают при расчёте прибыли через net assets.')
  .mr('2', 'Какие цифры в T-счёте receivables стоят по кредиту? Выберите ВСЕ.', ['Деньги от покупателей', 'Списанные безнадёжные долги', 'Credit sales', 'Discounts allowed'], [0, 1, 3], 'Всё, что уменьшает долг покупателей, — по кредиту. Credit sales его увеличивают (дебет).')
  .mcq('2', 'Payables на начало $6,000, на конец $9,000, оплачено поставщикам $70,000. Credit purchases:', ['$73,000', '$67,000', '$70,000', '$85,000'], '70,000 + 9,000 − 6,000 = <b>73,000</b>.');
C('incr', 'applied', ST('Incomplete records'))
  .mcq('3', 'Sales $240,000, mark-up 20%. Opening inventory $30,000, purchases $190,000. Closing inventory:', ['$20,000', '$28,000', '$22,000', '$48,000'], 'COS = 240,000 × 100/120 = 200,000. Closing = 30,000 + 190,000 − 200,000 = <b>20,000</b>.')
  .mcq('3', 'Касса: начало $500, конец $700. Наличная выручка $60,000, из кассы оплачены расходы $4,000, в банк внесено $50,000. Drawings из кассы:', ['$5,800', '$6,200', '$6,000', '$5,000'], '500 + 60,000 − 4,000 − 50,000 − 700 = <b>5,800</b>.')
  .tf('3', 'При пожаре на складе стоимость уничтоженных запасов находится как opening + purchases − cost of sales − уцелевшие запасы.', true, 'Сначала «сколько должно быть», потом минус то, что осталось.')
  .mr('3', 'Какие события увеличивают net assets, но НЕ являются прибылью? Выберите ВСЕ.', ['Владелец внёс деньги', 'Владелец передал бизнесу компьютер', 'Продажа товара с прибылью', 'Получение банковского кредита'], [0, 1], 'Взносы владельца — capital introduced. Кредит не меняет net assets: актив и обязательство растут одинаково.')
  .mcq('4', 'Net assets выросли с $40,000 до $52,000. Drawings $15,000 деньгами и $1,000 товаром. Владелец вложил $5,000. Прибыль:', ['$23,000', '$33,000', '$13,000', '$22,000'], '12,000 + 15,000 + 1,000 − 5,000 = <b>23,000</b>.')
  .mcq('4', 'Margin 25%. Opening inventory $12,000, purchases $96,000, closing inventory $18,000. Sales:', ['$120,000', '$112,500', '$90,000', '$128,000'], 'COS = 12,000 + 96,000 − 18,000 = 90,000. Sales = 90,000 / 0.75 = <b>120,000</b>.');

export {};
