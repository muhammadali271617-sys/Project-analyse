// Content pack 3: double entry, books of prime entry, IAS 1 statements, ratios, consolidated P&L & associates.
'use strict';
import { CALC, JE, M, Mb, N, P, TA, TMAP, mcqNum, numQ, r1, r2 } from '../core.js';
import { B2, C, G, ST, je, jeS, uniq } from './_meta.js';

/* ======================================================================
   DE — Double entry & ledger accounts
   ====================================================================== */
TMAP.de.theory += `
<h3>Как быстро решать «что в дебет»</h3>
<p>Спроси: <b>что пришло</b> в бизнес — это дебет (актив вырос, расход появился, drawings). <b>Откуда пришло</b> — кредит (деньги ушли, появился долг, доход, капитал).</p>
<p>Купили фургон в кредит: пришёл фургон (Dr Non-current assets), появился долг (Cr Payables). Владелец забрал деньги: Dr Drawings, Cr Bank.</p>
<h3>Закрытие T-счёта (balancing off)</h3>
<p>Сложи обе стороны. Разницу запиши на меньшую сторону как <b>Balance c/d</b>, чтобы итоги сравнялись. В новом периоде она переходит на другую сторону как <b>Balance b/d</b>. Сальдо «по большей стороне»: если дебет больше — дебетовое сальдо.</p>
`;

B2('de', '1234', 'which account is debited', ST('Double entry'), [
  ['Владелец вложил в бизнес деньги на банковский счёт', 'Bank'],
  ['Получен кредит в банке', 'Bank'],
  ['Куплены товары для перепродажи в кредит', 'Purchases'],
  ['Куплены товары для перепродажи с оплатой с банковского счёта', 'Purchases'],
  ['Продажа товаров в кредит', 'Receivables'],
  ['Оплачен долг поставщику', 'Payables'],
  ['Владелец взял деньги для себя', 'Drawings'],
  ['Куплен фургон для доставки', 'Non-current assets'],
  ['Оплачена аренда офиса', 'Expenses'],
  ['Оплачено электричество', 'Expenses'],
  ['Покупатель оплатил свой долг', 'Bank'],
  ['Возврат товара поставщику (в кредит)', 'Payables'],
], ['Bank', 'Purchases', 'Receivables', 'Payables', 'Drawings', 'Non-current assets', 'Expenses'],
(s) => 'Какой счёт ДЕБЕТУЕТСЯ?<br><i>' + s + '</i>', null, { n: 4, h: 'Дебет — что пришло (актив, расход, drawings). Кредит — откуда.' });

G('de', '12', 'accounting equation effects', ST('Double entry'), function (r) {
  const x = r.step(500, 50000, 100);
  const cases = [
    ['Владелец вложил ' + M(x) + ' деньгами', 'Активы +' + N(x) + ', капитал +' + N(x)],
    ['Куплен фургон за ' + M(x) + ' в кредит', 'Активы +' + N(x) + ', обязательства +' + N(x)],
    ['Оплачен долг поставщику ' + M(x), 'Активы −' + N(x) + ', обязательства −' + N(x)],
    ['Покупатель оплатил долг ' + M(x), 'Активы не изменились (+' + N(x) + ' банк, −' + N(x) + ' дебиторка)'],
    ['Владелец забрал ' + M(x) + ' для себя', 'Активы −' + N(x) + ', капитал −' + N(x)],
    ['Оплачена аренда ' + M(x), 'Активы −' + N(x) + ', расходы +' + N(x) + ' (прибыль и капитал −' + N(x) + ')'],
  ];
  const i = r.int(0, cases.length - 1);
  const o = uniq([cases[i][1]].concat(r.shuffle(cases.filter((_, j) => j !== i).map((c) => c[1]))).slice(0, 4));
  return { k: 'mcq', q: 'Как операция влияет на уравнение Assets = Capital + Liabilities?<br><i>' + cases[i][0] + '</i>', o, a: 0, ex: 'Правильно: <b>' + cases[i][1] + '</b>. Уравнение всегда остаётся в равновесии.' };
}, 2);

G('de', '1234', 'balancing off a T-account', ST('Ledger accounts'), function (r, L) {
  const ob = r.step(1000, 20000, 100), s1 = r.step(1000, 30000, 100), s2 = r.step(1000, 30000, 100), p1 = r.step(1000, 30000, 100), p2 = r.step(1000, 30000, 100), p3 = L >= 3 ? r.step(500, 10000, 100) : 0;
  const dr = ob + s1 + s2, cr = p1 + p2 + p3, bal = dr - cr;
  if (bal === 0) return null;
  const lab = (x) => x > 0 ? M(x) + ' Dr' : M(-x) + ' Cr';
  const q = 'Счёт Bank за месяц: Balance b/d ' + M(ob) + ' (дебетовое); поступления от покупателей ' + M(s1) + ' и ' + M(s2) + '; платежи поставщикам ' + M(p1) + ', аренда ' + M(p2) + (p3 ? ', drawings ' + M(p3) : '') + '. Какое сальдо b/d на начало следующего месяца?';
  return { k: 'mcq', q, o: uniq([lab(bal), lab(-bal), lab(bal + 2 * ob), lab(dr + cr)]), a: 0, ex: TA('Bank', [['Balance b/d', ob], ['Receivables', s1], ['Receivables', s2]].concat(bal < 0 ? [['Balance c/d', -bal]] : []), [['Payables', p1], ['Rent', p2]].concat(p3 ? [['Drawings', p3]] : []).concat(bal > 0 ? [['Balance c/d', bal]] : [])) + (bal > 0 ? 'Дебет больше → дебетовое сальдо (деньги есть).' : 'Кредит больше → кредитовое сальдо (овердрафт).') };
}, 2);

G('de', '12', 'basic journals', ST('Double entry'), function (r) {
  const x = r.step(500, 50000, 100);
  const set = [
    ['Получен банковский кредит ' + M(x), [['Dr', 'Bank', x], ['Cr', 'Loan', x]], [['Dr', 'Loan', x], ['Cr', 'Bank', x]]],
    ['Куплен фургон с оплатой с банковского счёта ' + M(x), [['Dr', 'Non-current assets', x], ['Cr', 'Bank', x]], [['Dr', 'Expenses', x], ['Cr', 'Bank', x]]],
    ['Владелец внёс в бизнес ' + M(x), [['Dr', 'Bank', x], ['Cr', 'Capital', x]], [['Dr', 'Capital', x], ['Cr', 'Bank', x]]],
    ['Владелец забрал из бизнеса ' + M(x), [['Dr', 'Drawings', x], ['Cr', 'Bank', x]], [['Dr', 'Expenses', x], ['Cr', 'Bank', x]]],
    ['Получен процентный доход ' + M(x), [['Dr', 'Bank', x], ['Cr', 'Interest income', x]], [['Dr', 'Bank', x], ['Cr', 'Capital', x]]],
  ];
  const [t, ok, w] = r.pick(set);
  je(ok);
  const rev = ok.map((z) => [z[0] === 'Dr' ? 'Cr' : 'Dr', z[1], z[2]]).sort((a, b) => (a[0] === 'Dr' ? -1 : 1));
  return { k: 'mcq', q: 'Какая проводка верна?<br><i>' + t + '</i>', o: uniq([jeS(ok), jeS(rev), jeS(w), jeS([['Dr', 'Suspense', x], ['Cr', ok[1][1], x]])]), a: 0, ex: JE(ok) };
}, 2);

C('de', 'basics', ST('Double entry'))
  .mcq('1', 'Счёт расходов обычно имеет сальдо:', ['Дебетовое', 'Кредитовое', 'Нулевое', 'Любое'], 'Расходы — дебет (как активы и drawings).')
  .mcq('1', 'Доход (revenue) записывается:', ['По кредиту', 'По дебету', 'Не записывается', 'По обеим сторонам'], 'Доходы, обязательства и капитал — кредит.')
  .tf('1', 'Каждая операция затрагивает минимум два счёта.', true, 'В этом и смысл двойной записи.')
  .mr('2', 'Какие счета обычно имеют КРЕДИТОВОЕ сальдо? Выберите ВСЕ.', ['Capital', 'Payables', 'Revenue', 'Drawings', 'Inventory'], [0, 1, 2], 'Drawings и inventory — дебетовые.')
  .mcq('2', 'Assets $120,000, liabilities $45,000. Capital:', ['$75,000', '$165,000', '$45,000', '$120,000'], '120,000 − 45,000 = <b>75,000</b>.')
  .tf('3', 'Возврат товара покупателем уменьшает и revenue (через sales returns), и receivables.', true, 'Dr Sales returns / Cr Receivables.')
  .mcq('3', 'Продажа станка (NBV $5,000) за $7,000 наличными. Что признаётся?', ['Profit on disposal $2,000', 'Revenue $7,000', 'Loss $2,000', 'Capital +$7,000'], 'Продажа НЕ основного товара — не revenue, а прибыль от выбытия.');

/* ======================================================================
   BPE — Source documents & books of prime entry
   ====================================================================== */
TMAP.bpe.theory += `
<h3>Цепочка документов при покупке</h3>
<p><b>Purchase order</b> (мы заказали) → <b>delivery note / goods received note</b> (товар пришёл) → <b>invoice</b> (счёт поставщика) → <b>remittance advice</b> (мы сообщаем, что платим) → <b>statement</b> (поставщик показывает, что мы ему должны за месяц). <b>Credit note</b> — уменьшает долг (возврат, ошибка в цене). <b>Debit note</b> — наша просьба выдать credit note.</p>
<p>Документ сам по себе в леджер не идёт: сначала его записывают в <b>book of prime entry</b>, а уже итоги — в general ledger.</p>
`;

B2('bpe', '1234', 'which book of prime entry', ST('Books of prime entry'), [
  ['Счёт (invoice), выставленный покупателю за товар в кредит', 'Sales day book'],
  ['Счёт поставщика за товар в кредит', 'Purchase day book'],
  ['Credit note, выданный покупателю за возврат', 'Sales returns day book'],
  ['Credit note, полученный от поставщика за возврат', 'Purchase returns day book'],
  ['Чек, полученный от покупателя', 'Cash book'],
  ['Оплата поставщику банковским переводом', 'Cash book'],
  ['Покупка марок и чая для офиса из мелкой кассы', 'Petty cash book'],
  ['Исправление ошибки прошлого месяца', 'Journal'],
  ['Начисление амортизации за год', 'Journal'],
  ['Взаимозачёт (contra) дебиторки и кредиторки', 'Journal'],
], ['Sales day book', 'Purchase day book', 'Sales returns day book', 'Purchase returns day book', 'Cash book', 'Petty cash book', 'Journal'],
(s) => 'В какую book of prime entry это записывается?<br><i>' + s + '</i>', null, { n: 4, h: 'Кредитные продажи/покупки — day books. Деньги — cash book. Всё нестандартное — journal.' });

B2('bpe', '123', 'which document', ST('Source documents'), [
  ['Документ, которым мы заказываем товар у поставщика', 'Purchase order'],
  ['Документ, который подтверждает, что товар получен на склад', 'Goods received note'],
  ['Документ, требующий оплату за поставленный товар', 'Invoice'],
  ['Документ, уменьшающий сумму долга покупателя (например, за возврат)', 'Credit note'],
  ['Наш запрос поставщику выдать credit note', 'Debit note'],
  ['Записка, приложенная к платежу: какие счета мы оплачиваем', 'Remittance advice'],
  ['Сводка поставщика за месяц: все счета, оплаты и итоговый долг', 'Statement'],
], ['Purchase order', 'Goods received note', 'Invoice', 'Credit note', 'Debit note', 'Remittance advice', 'Statement'],
(s) => 'Как называется этот документ?<br><i>' + s + '</i>', null, { n: 4 });

G('bpe', '23', 'posting from day book', ST('Books of prime entry'), function (r) {
  const x = r.step(5000, 200000, 100);
  const set = [
    ['Итог purchase day book (без налога) ' + M(x), [['Dr', 'Purchases', x], ['Cr', 'Payables control', x]]],
    ['Итог sales day book (без налога) ' + M(x), [['Dr', 'Receivables control', x], ['Cr', 'Revenue', x]]],
    ['Итог sales returns day book ' + M(x), [['Dr', 'Sales returns', x], ['Cr', 'Receivables control', x]]],
    ['Итог purchase returns day book ' + M(x), [['Dr', 'Payables control', x], ['Cr', 'Purchase returns', x]]],
  ];
  const [t, ok] = r.pick(set);
  je(ok);
  const rev = [[ 'Dr', ok[1][1], x], ['Cr', ok[0][1], x]];
  const other = r.pick(set.filter((s) => s[0] !== t))[1];
  return { k: 'mcq', q: 'Какая проводка в general ledger по итогу day book? (sales tax нет)<br><i>' + t + '</i>', o: uniq([jeS(ok), jeS(rev), jeS(other), jeS([['Dr', ok[0][1], x], ['Cr', 'Bank', x]])]), a: 0, ex: JE(ok) + 'Итоги day books идут в control accounts, отдельные строки — в личные счета (memorandum).' };
}, 2);

C('bpe', 'basics', ST('Books of prime entry'))
  .mcq('1', 'Book of prime entry — это:', ['Журнал, куда операции записываются впервые, до леджера', 'Главная книга', 'Trial balance', 'Банковская выписка'], 'Сначала prime entry, потом ledger.')
  .tf('1', 'Покупка товаров в кредит записывается в cash book.', false, 'В purchase day book. Cash book — только движение денег.')
  .mcq('2', 'Petty cash по imprest system: лимит $300, потрачено $210. Сколько пополнить?', ['$210', '$300', '$90', '$510'], 'Пополняют ровно на сумму расходов → 210.')
  .mr('2', 'Какие операции идут через journal? Выберите ВСЕ.', ['Исправление ошибок', 'Амортизация', 'Списание безнадёжного долга', 'Продажа в кредит'], [0, 1, 2], 'Продажа в кредит — sales day book.')
  .mcq('3', 'Чем cash book отличается от других books of prime entry?', ['Он одновременно и book of prime entry, и ledger account', 'Он ведётся только раз в год', 'В нём только продажи', 'Он не нужен для сверки'], 'Cash book часто сам является счётом Bank в general ledger.');

/* ======================================================================
   FS — Statements of P&L, SOFP & SOCIE (IAS 1)
   ====================================================================== */
TMAP.fs.theory += `
<h3>Income tax в отчётности компании</h3>
<p>В конце года компания оценивает налог на прибыль и делает Dr Tax expense / Cr Tax payable. В следующем году реальная сумма часто отличается. <b>Underprovision</b> (оценили меньше) → в этом году расход больше. <b>Overprovision</b> → расход меньше.</p>
<p>Tax expense = налог текущего года + underprovision прошлого (или − overprovision). Tax payable в балансе = только оценка текущего года.</p>
<h3>Выпуск акций</h3>
<p>Акции по цене выше номинала: номинал → <b>share capital</b>, превышение → <b>share premium</b>. Bonus issue — из резервов, денег нет. Rights issue — за деньги, со скидкой к рынку.</p>
`;

G('fs', '234', 'tax expense with under/over provision', ST('IAS 1 & income tax'), function (r, L) {
  const est = r.step(5000, 80000, 100), prior = r.step(5000, 60000, 100), diff = r.step(100, 5000, 100), under = r.chance(0.5);
  const paid = under ? prior + diff : prior - diff;
  const exp_ = est + (under ? diff : -diff);
  const ask = L >= 3 ? r.pick(['exp', 'liab']) : 'exp';
  const q = 'Налог на прибыль за прошлый год оценили в ' + M(prior) + ', а фактически заплатили ' + M(paid) + '. Оценка налога за текущий год — ' + M(est) + '. ' + (ask === 'exp' ? 'Какой tax expense покажут в P&L текущего года?' : 'Какое tax payable покажут в балансе на конец года?');
  const ex = CALC([['Налог текущего года', est], [under ? '+ Underprovision прошлого года' : '− Overprovision прошлого года', under ? diff : -diff], { t: 'Tax expense', v: exp_ }]) + 'В балансе tax payable — только оценка текущего года: ' + M(est) + '.';
  return ask === 'exp' ? mcqNum(r, q, exp_, [est, est + (under ? -diff : diff), paid], ex) : mcqNum(r, q, est, [exp_, est + paid, paid], ex);
}, 2);

G('fs', '234', 'share issue at premium', ST('IAS 1 & capital'), function (r, L) {
  const n = r.step(10000, 500000, 10000), nom = r.pick([0.25, 0.5, 1]), price = nom + r.pick([0.25, 0.5, 0.75, 1, 1.5]);
  const sc = n * nom, sp = r2(n * (price - nom));
  const ask = r.pick(['sc', 'sp']);
  const q = 'Компания выпустила ' + N(n) + ' акций номиналом $' + nom.toFixed(2) + ' по цене $' + price.toFixed(2) + ' за деньги. На сколько увеличится ' + (ask === 'sc' ? '<b>share capital</b>?' : '<b>share premium</b>?');
  const ex = JE(je([['Dr', 'Bank', r2(n * price)], ['Cr', 'Share capital', sc], ['Cr', 'Share premium', sp]]));
  return ask === 'sc' ? mcqNum(r, q, sc, [r2(n * price), sp, n], ex) : mcqNum(r, q, sp, [r2(n * price), sc, r2(n * price - sp)], ex);
}, 2);

G('fs', '1234', 'retained earnings movement', ST('SOCIE'), function (r, L) {
  const ob = r.step(10000, 300000, 1000), pr = r.step(-20000, 120000, 1000), dv = r.step(0, 40000, 1000), rv = L >= 3 ? r.step(0, 20000, 1000) : 0;
  const cb = ob + pr - dv;
  const q = 'Retained earnings на начало года ' + M(ob) + '. Прибыль за год ' + Mb(pr) + ' (скобки — убыток). Выплачены дивиденды ' + M(dv) + '.' + (rv ? ' Переоценка земли дала revaluation surplus ' + M(rv) + '.' : '') + ' Каковы retained earnings на конец года?';
  const ex = CALC([['На начало', ob], ['Прибыль/убыток', pr], ['− Дивиденды', -dv], { t: 'На конец', v: cb }]) + (rv ? 'Revaluation surplus идёт в отдельный резерв (через OCI), а не в retained earnings.' : '');
  return L >= 4 ? numQ(q, cb, ex) : mcqNum(r, q, cb, [cb + rv, ob + pr + dv, cb + dv + rv], ex, Mb);
}, 2);

G('fs', '23', 'profit for the year from items', ST('IAS 1 statement of P&L'), function (r) {
  const rev = r.step(200000, 900000, 1000), cos = r.step(Math.round(rev * 0.4 / 1000) * 1000, Math.round(rev * 0.7 / 1000) * 1000, 1000), dist = r.step(10000, 60000, 500), adm = r.step(10000, 80000, 500), fin = r.step(1000, 20000, 500), tax = r.step(2000, 30000, 500), dv = r.step(1000, 20000, 500);
  const pft = rev - cos - dist - adm - fin - tax;
  if (pft <= 0) return null;
  return mcqNum(r, 'Revenue ' + M(rev) + ', cost of sales ' + M(cos) + ', distribution costs ' + M(dist) + ', administrative expenses ' + M(adm) + ', finance costs ' + M(fin) + ', income tax ' + M(tax) + ', дивиденды выплачены ' + M(dv) + '. Какова profit for the year?', pft, [pft - dv, pft + tax, pft + fin], CALC([['Revenue', rev], ['Cost of sales', -cos], { t: 'Gross profit', v: rev - cos }, ['Distribution', -dist], ['Admin', -adm], { t: 'Profit from operations', v: rev - cos - dist - adm }, ['Finance costs', -fin], ['Income tax', -tax], { t: 'Profit for the year', v: pft }]) + 'Дивиденды — не расход, они идут в SOCIE.');
}, 2);

B2('fs', '1234', 'current or non-current', ST('IAS 1 SOFP'), [
  ['Банковский кредит, погашаемый через 5 лет', 'Non-current liability'],
  ['Часть кредита, погашаемая в ближайшие 12 месяцев', 'Current liability'],
  ['Налог на прибыль к уплате', 'Current liability'],
  ['Овердрафт', 'Current liability'],
  ['Предоплата аренды на 6 месяцев', 'Current asset'],
  ['Запасы готовой продукции', 'Current asset'],
  ['Здание цеха', 'Non-current asset'],
  ['Лицензия на ПО на 4 года', 'Non-current asset'],
  ['Провизия по гарантии, которую ожидают использовать в течение года', 'Current liability'],
], ['Current asset', 'Non-current asset', 'Current liability', 'Non-current liability'],
(s) => 'Как классифицировать в балансе?<br><i>' + s + '</i>', null, { n: 4, h: 'Current — в течение 12 месяцев (или операционного цикла).' });

C('fs', 'basics', ST('IAS 1'))
  .mcq('1', 'Дивиденды, выплаченные компанией, показываются в:', ['SOCIE (уменьшают retained earnings)', 'P&L как расход', 'Cash flow только', 'Не показываются'], 'Это распределение прибыли собственникам, а не расход.')
  .tf('1', 'Revaluation surplus показывается в other comprehensive income.', true, 'И накапливается в revaluation surplus в equity.')
  .mcq('2', 'Оценка налога за прошлый год $20,000, заплатили $18,500. Налог текущего года $25,000. Tax expense:', ['$23,500', '$26,500', '$25,000', '$18,500'], 'Overprovision 1,500 уменьшает расход: <b>23,500</b>.')
  .mcq('2', 'Выпущено 100,000 акций номиналом $0.50 по $1.20. Share premium растёт на:', ['$70,000', '$50,000', '$120,000', '$20,000'], '100,000 × (1.20 − 0.50) = <b>70,000</b>.')
  .mr('3', 'Что входит в SOCIE? Выберите ВСЕ.', ['Profit for the year', 'Дивиденды', 'Выпуск акций', 'Revenue'], [0, 1, 2], 'Revenue — в P&L.')
  .tf('3', 'Bonus issue увеличивает денежные средства компании.', false, 'Bonus issue — капитализация резервов, денег не приходит.')
  .mcq('4', 'Bonus issue 1 акция на 4 при 400,000 акциях по $1, из share premium. Влияние:', ['Share capital +$100,000, share premium −$100,000', 'Share capital +$100,000, cash +$100,000', 'Share capital +$400,000', 'Нет влияния на equity'], 'Equity в целом не меняется — перекладываем между статьями.');

/* ======================================================================
   RATIO — Interpretation & ratios
   ====================================================================== */
TMAP.ratio.theory += `
<h3>Шпаргалка формул (как их понимает экзамен FA)</h3>
<p><b>ROCE</b> = PBIT ÷ (equity + non-current liabilities) × 100. <b>Gross margin</b> = GP ÷ revenue. <b>Operating margin</b> = PBIT ÷ revenue. <b>Asset turnover</b> = revenue ÷ capital employed.</p>
<p><b>Current ratio</b> = CA ÷ CL. <b>Quick ratio</b> = (CA − inventory) ÷ CL.</p>
<p><b>Receivables days</b> = receivables ÷ revenue × 365. <b>Inventory days</b> = inventory ÷ COS × 365. <b>Payables days</b> = payables ÷ COS (или purchases) × 365.</p>
<p><b>Gearing</b> = debt ÷ (debt + equity) или debt ÷ equity — смотри, какую дают в условии. <b>Interest cover</b> = PBIT ÷ finance costs.</p>
<p>Совет: ratio сам по себе ничего не значит. Сравни с прошлым годом или с конкурентом и спроси «почему».</p>
`;

G('ratio', '1234', 'compute a ratio', ST('Interpretation of financial statements'), function (r, L) {
  const rev = r.step(200000, 2000000, 1000), cos = Math.round(rev * r.int(45, 75) / 100 / 1000) * 1000, pbit = Math.round(rev * r.int(5, 20) / 100 / 1000) * 1000, fin = r.step(2000, Math.max(3000, Math.round(pbit / 3 / 1000) * 1000), 1000);
  const eq = r.step(100000, 1500000, 1000), debt = r.step(0, 800000, 1000), inv = r.step(10000, 200000, 1000), rcv = r.step(10000, 300000, 1000), cash = r.step(0, 100000, 1000), pay = r.step(10000, 250000, 1000);
  const ca = inv + rcv + cash, cl = pay;
  const data = 'Revenue ' + M(rev) + ', cost of sales ' + M(cos) + ', PBIT ' + M(pbit) + ', finance costs ' + M(fin) + '. Equity ' + M(eq) + ', non-current loans ' + M(debt) + '. Inventory ' + M(inv) + ', receivables ' + M(rcv) + ', cash ' + M(cash) + ', payables (все current liabilities) ' + M(pay) + '. ';
  const pct = (x) => N(x, 1) + '%', ratio = (x) => N(x, 2) + ':1', days = (x) => N(x, 0) + ' дн.', times = (x) => N(x, 1) + ' раз';
  const set = [
    ['ROCE', r1(pbit / (eq + debt) * 100), pct, [r1(pbit / eq * 100), r1((pbit - fin) / (eq + debt) * 100), r1(pbit / rev * 100)], 'PBIT ÷ (equity + loans) = ' + N(pbit) + ' ÷ ' + N(eq + debt)],
    ['gross margin', r1((rev - cos) / rev * 100), pct, [r1(cos / rev * 100), r1((rev - cos) / cos * 100), r1(pbit / rev * 100)], '(revenue − COS) ÷ revenue'],
    ['current ratio', r2(ca / cl), ratio, [r2((ca - inv) / cl), r2(cl / ca), r2((rcv + inv) / cl)], 'CA ÷ CL = ' + N(ca) + ' ÷ ' + N(cl)],
    ['quick ratio', r2((ca - inv) / cl), ratio, [r2(ca / cl), r2(cash / cl), r2((ca - rcv) / cl)], '(CA − inventory) ÷ CL = ' + N(ca - inv) + ' ÷ ' + N(cl)],
    ['receivables collection period', Math.round(rcv / rev * 365), days, [Math.round(rcv / cos * 365), Math.round(pay / rev * 365), Math.round(rcv / rev * 12)], 'receivables ÷ revenue × 365'],
    ['inventory holding period', Math.round(inv / cos * 365), days, [Math.round(inv / rev * 365), Math.round(inv / cos * 12), Math.round(rcv / cos * 365)], 'inventory ÷ COS × 365'],
    ['payables payment period (используйте COS)', Math.round(pay / cos * 365), days, [Math.round(pay / rev * 365), Math.round(rcv / cos * 365), Math.round(pay / cos * 12)], 'payables ÷ COS × 365'],
    ['gearing = debt ÷ (debt + equity)', r1(debt / (debt + eq) * 100), pct, [r1(debt / eq * 100), r1(eq / (debt + eq) * 100), r1(debt / (debt + eq + cl) * 100)], N(debt) + ' ÷ ' + N(debt + eq)],
    ['interest cover', r1(pbit / fin), times, [r1(fin / pbit), r1((pbit - fin) / fin), r1(pbit / fin / 2)], 'PBIT ÷ finance costs = ' + N(pbit) + ' ÷ ' + N(fin)],
  ];
  const [name, val, fmt, dis, how] = r.pick(set);
  if (!Number.isFinite(val)) return null;
  const q = data + 'Чему равен <b>' + name + '</b>?';
  const ex = 'Формула: ' + how + ' → <b>' + fmt(val) + '</b>' + (/\.$/.test(fmt(val)) ? '' : '.');
  if (L >= 4) return numQ(q, val, ex, { unit: fmt === pct ? '%' : fmt === days ? 'дн.' : '', dp: fmt === days ? 0 : fmt === ratio ? 2 : 1, tol: fmt === days ? 1 : fmt === ratio ? 0.015 : 0.15 });
  return mcqNum(r, q, val, dis, ex, fmt);
}, 4);

B2('ratio', '123', 'what the ratio measures', ST('Interpretation of financial statements'), [
  ['ROCE', 'Рентабельность (profitability)'],
  ['Gross margin', 'Рентабельность (profitability)'],
  ['Operating margin', 'Рентабельность (profitability)'],
  ['Current ratio', 'Ликвидность (liquidity)'],
  ['Quick ratio', 'Ликвидность (liquidity)'],
  ['Receivables collection period', 'Эффективность (efficiency)'],
  ['Inventory holding period', 'Эффективность (efficiency)'],
  ['Asset turnover', 'Эффективность (efficiency)'],
  ['Gearing', 'Долговая нагрузка (gearing)'],
  ['Interest cover', 'Долговая нагрузка (gearing)'],
], ['Рентабельность (profitability)', 'Ликвидность (liquidity)', 'Эффективность (efficiency)', 'Долговая нагрузка (gearing)'],
(s) => 'Что показывает коэффициент <b>' + s + '</b>?', null, { n: 4 });

C('ratio', 'interpretation', ST('Interpretation of financial statements'))
  .mcq('1', 'Current ratio вырос с 1.2 до 2.5 из-за роста запасов. Это может значить:', ['Избыточные или залежавшиеся запасы', 'Рост прибыли', 'Снижение долга', 'Улучшение gross margin'], 'Высокий current ratio из-за запасов — не всегда хорошо.')
  .tf('1', 'Quick ratio не включает inventory.', true, 'Запасы — наименее ликвидный current asset.')
  .mcq('2', 'Receivables days выросли с 30 до 55. Возможная причина:', ['Покупателям дали более длинную отсрочку или они хуже платят', 'Снизились продажи наличными покупателям только', 'Компания быстрее платит поставщикам', 'Выросли запасы'], 'Деньги от покупателей приходят медленнее.')
  .mcq('2', 'Gross margin упала, revenue выросла. Вероятная причина:', ['Скидки покупателям для роста продаж или подорожание закупок', 'Рост admin expenses', 'Рост процентов по кредиту', 'Выплата дивидендов'], 'Gross margin зависит только от revenue и COS.')
  .mr('3', 'Что может увеличить ROCE? Выберите ВСЕ.', ['Рост PBIT при том же капитале', 'Погашение кредита из лишних денег', 'Переоценка зданий вверх', 'Новый кредит, лежащий на счёте без дела'], [0, 1], 'Переоценка увеличивает капитал → ROCE падает. Неработающий кредит — тоже.')
  .tf('3', 'Высокий gearing увеличивает риск для акционеров, потому что проценты нужно платить даже при низкой прибыли.', true, 'Финансовый риск растёт с долей долга.')
  .mcq('4', 'Payables days выросли с 45 до 90, cash уменьшился. Самая вероятная интерпретация:', ['Компания задерживает платежи поставщикам из-за нехватки денег', 'Компания стала эффективнее', 'Поставщики дали скидку', 'Выросла gross margin'], 'Рост payables days при падении денег — сигнал проблем с ликвидностью.');

/* ======================================================================
   CONSPL — Consolidated P&L & associates
   ====================================================================== */
TMAP.consPL.theory += `
<h3>Консолидированный P&L по шагам</h3>
<p>1) <b>Сложи</b> P и S построчно (S — только с даты покупки: купили 1 апреля → берём 9/12).<br>2) <b>Убери внутригрупповые продажи</b> из revenue и из COS (одной и той же суммой).<br>3) <b>URP</b> (unrealised profit) по товарам, которые остались внутри группы: прибавь к COS.<br>4) Из profit for the year выдели долю <b>NCI</b>: NCI% × прибыль S после покупки (минус URP, если продавала S).<br>5) Ассоциированная компания (associate, обычно 20–50%): одна строка <b>share of profit of associate</b> = % × её прибыль.</p>
<p>Mark-up 25% на товары $10,000 в запасах покупателя: URP = 10,000 × 25/125 = $2,000.</p>
`;

G('consPL', '1234', 'consolidated revenue', ST('Consolidated statement of P&L'), function (r, L) {
  const pr = r.step(200000, 2000000, 1000), sr = r.step(120000, 1200000, 12000), m = L >= 2 ? r.pick([12, 9, 6, 3]) : 12, ig = r.step(5000, Math.round(sr * m / 12 / 4 / 1000) * 1000, 1000);
  const cr = pr + sr * m / 12 - ig;
  const q = 'Revenue за год: P ' + M(pr) + ', S ' + M(sr) + ' (равномерно). ' + (m < 12 ? 'P купила 80% S за ' + m + ' мес. до конца года. ' : 'S — дочерняя весь год. ') + 'После покупки P продала S товаров на ' + M(ig) + '. Каков consolidated revenue?';
  const ex = CALC([['P', pr], ['S × ' + m + '/12', sr * m / 12], ['− Intra-group sales', -ig], { t: 'Consolidated revenue', v: cr }]);
  return L >= 4 ? numQ(q, cr, ex) : mcqNum(r, q, cr, [pr + sr - ig, pr + sr * m / 12, cr * 0.8], ex);
}, 2);

G('consPL', '234', 'URP', ST('Consolidated statement of P&L'), function (r, L) {
  const mk = r.pick([20, 25, 50]), useMargin = r.chance(0.5), mg = r.pick([20, 25, 30, 40]);
  const ig = r.step(10000, 200000, 1000), left = r.pick([25, 50, 100]) * ig / 100;
  const urp = useMargin ? left * mg / 100 : left * mk / (100 + mk);
  if (Math.abs(urp - Math.round(urp)) > 0.001) return null;
  const q = 'P продала S товары за ' + M(ig) + (useMargin ? ' с gross margin ' + mg + '%' : ' с mark-up ' + mk + '%') + '. На конец года у S осталось этих товаров на ' + M(left) + ' (по цене покупки у P). Каков URP?';
  const ex = (useMargin ? N(left) + ' × ' + mg + '%' : N(left) + ' × ' + mk + '/' + (100 + mk)) + ' = <b>' + M(urp) + '</b>. URP прибавляют к consolidated COS (и вычитают из inventory).';
  return mcqNum(r, q, urp, useMargin ? [left * mg / (100 + mg), ig * mg / 100, left * (100 - mg) / 100].map(Math.round) : [left * mk / 100, ig * mk / (100 + mk), left / (100 + mk) * 100].map(Math.round), ex);
}, 2);

G('consPL', '34', 'NCI share of profit', ST('Consolidated statement of P&L'), function (r, L) {
  const pct = r.pick([60, 70, 75, 80, 90]), sp = r.step(12000, 600000, 12000), m = r.pick([12, 9, 6]), urp = r.chance(0.5) ? r.step(1000, 10000, 1000) : 0;
  const base = sp * m / 12 - urp, nci = Math.round(base * (100 - pct) / 100);
  const q = 'P владеет ' + pct + '% S' + (m < 12 ? ', куплена за ' + m + ' мес. до конца года' : ' весь год') + '. Profit for the year S — ' + M(sp) + ' (равномерно).' + (urp ? ' <b>S</b> продавала товары P, URP на конец года ' + M(urp) + '.' : '') + ' Какая доля прибыли относится к NCI?';
  const ex = CALC([['Прибыль S × ' + m + '/12', sp * m / 12]].concat(urp ? [['− URP (продавец S)', -urp]] : []).concat([{ t: 'База', v: base }, ['NCI ' + (100 - pct) + '%', nci]]));
  return L >= 4 ? numQ(q, nci, ex) : mcqNum(r, q, nci, [Math.round(sp * (100 - pct) / 100), Math.round(base * pct / 100), Math.round((sp * m / 12) * (100 - pct) / 100) + (urp ? urp : 1000)], ex);
}, 2);

G('consPL', '123', 'share of profit of associate', ST('Associates'), function (r) {
  const pct = r.pick([20, 25, 30, 35, 40]), ap = r.step(10000, 400000, 1000), dv = r.step(0, Math.round(ap / 2 / 1000) * 1000, 1000);
  const sh = ap * pct / 100;
  return mcqNum(r, 'P владеет ' + pct + '% акций A (associate, значительное влияние) весь год. Прибыль A за год ' + M(ap) + ', A выплатила дивиденды ' + M(dv) + '. Какая сумма покажется в consolidated P&L как share of profit of associate?', sh, [dv * pct / 100, ap, (ap - dv) * pct / 100], 'Share of profit = ' + pct + '% × ' + N(ap) + ' = <b>' + M(sh) + '</b>. Дивиденды от associate не доход группы — они уменьшают инвестицию.');
}, 2);

C('consPL', 'basics', ST('Consolidated statement of P&L'))
  .mcq('1', 'Associate — это компания, в которой инвестор обычно владеет:', ['20–50% и имеет значительное влияние', 'Более 50% и контролирует', 'Менее 5%', 'Ровно 50%'], 'Significant influence.')
  .tf('1', 'Внутригрупповые продажи исключаются из consolidated revenue и consolidated COS.', true, 'Группа не может продавать сама себе.')
  .mcq('2', 'P продала S товары за $40,000 с mark-up 25%, у S осталось половина. URP:', ['$4,000', '$5,000', '$8,000', '$10,000'], '20,000 × 25/125 = <b>4,000</b>.')
  .mr('2', 'Как учитывают URP, если продавала P? Выберите ВСЕ.', ['Увеличить consolidated COS', 'Уменьшить consolidated inventory', 'Уменьшить NCI', 'Увеличить revenue'], [0, 1], 'NCI затрагивается только если продавала S.')
  .mcq('3', 'S куплена 1 июля (год до 31 декабря), прибыль S за год $80,000, NCI 25%. NCI share of profit:', ['$10,000', '$20,000', '$40,000', '$30,000'], '80,000 × 6/12 × 25% = <b>10,000</b>.')
  .tf('3', 'Дивиденды от дочерней компании показываются как доход в consolidated P&L.', false, 'Это внутригрупповая операция — исключается.')
  .mcq('4', 'P владеет 30% A. Прибыль A $50,000. A продала P товары с прибылью $6,000, все остались у P. Share of profit of associate:', ['$13,200', '$15,000', '$9,000', '$16,800'], 'Доля в URP: 30% × 6,000 = 1,800. 30% × 50,000 − 1,800 = <b>13,200</b>.');

export {};
