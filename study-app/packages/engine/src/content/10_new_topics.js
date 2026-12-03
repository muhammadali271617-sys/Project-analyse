// Content pack 4: six new topics (25 → 31): revenue (IFRS 15), revaluation & disposals, from TB to accounts,
// sole trader vs company, group concepts, goodwill & fair values.
'use strict';
import { CALC, JE, M, Mb, N, TA, TMAP, mcqNum, numQ, theory, thint, topic } from '../core.js';
import { B2, C, G, ST, je, jeS, uniq } from './_meta.js';

topic('rev', 'Выручка по IFRS 15', 'Revenue from contracts with customers (IFRS 15)', '🧾', 'D');
topic('reval', 'Переоценка и выбытие ОС', 'Revaluation & disposal of non-current assets', '🔄', 'D');
topic('etb', 'От пробного баланса к отчётности', 'From trial balance to financial statements', '🧱', 'F');
topic('sole', 'ИП и компания: капитал владельца', 'Sole traders vs limited companies', '👤', 'F');
topic('grp', 'Понятие группы (IFRS 10, IAS 28)', 'Group concepts: subsidiaries & associates', '🏗️', 'G');
topic('gw', 'Гудвил и справедливая стоимость', 'Goodwill & fair value adjustments', '💎', 'G');

/* ======================================================================
   REV — IFRS 15
   ====================================================================== */
theory('rev', `
<h3>IFRS 15 за пять шагов</h3>
<p>Представь, что ты продаёшь кондиционер с установкой и годом обслуживания. Как понять, сколько выручки и когда?</p>
<ol><li><b>Identify the contract</b> — есть договор с покупателем.</li><li><b>Identify performance obligations</b> — что именно обещали: товар, установка, сервис.</li><li><b>Determine the transaction price</b> — сколько получим (за минусом ожидаемых скидок).</li><li><b>Allocate the price</b> — делим цену между обещаниями пропорционально их отдельным ценам (standalone selling prices).</li><li><b>Recognise revenue</b> — когда (или по мере того как) обещание выполнено.</li></ol>
<h3>Point in time или over time</h3>
<p>Товар — обычно <b>point in time</b>: выручка, когда контроль перешёл к покупателю (доставили). Услуги на год — <b>over time</b>: выручка частями по мере выполнения.</p>
<h3>Деньги вперёд</h3>
<p>Получили предоплату, а товар ещё не отдали → это не выручка, а <b>contract liability</b> (мы должны товар): Dr Bank / Cr Contract liability. Отдали товар → Dr Contract liability / Cr Revenue.</p>
<div class="trap"><b>Ловушка:</b> получение денег ≠ выручка. Выручка — когда выполнено обещание.</div>
`);
thint('rev', '5 шагов: contract → obligations → price → allocate → recognise. Предоплата — contract liability.');

G('rev', '1234', 'service over time', ST('Revenue (IFRS 15)'), function (r, L) {
  const fee = r.step(1200, 120000, 1200), m = r.int(1, 11), start = 12 - m; // months in this year
  const rev = fee * m / 12, liab = fee - rev;
  const ask = L >= 2 ? r.pick(['rev', 'liab']) : 'rev';
  const MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const q = 'Компания заключила договор на обслуживание оборудования на 12 месяцев с 1 ' + MON[start] + ' за ' + M(fee) + '. Вся сумма получена вперёд. Год заканчивается 31 декабря. ' + (ask === 'rev' ? 'Какую выручку признать в этом году?' : 'Какой contract liability показать в балансе на 31 декабря?');
  const ex = CALC([['Цена договора', fee], ['Месяцев в этом году', m + ' из 12'], { t: 'Revenue', v: rev }, { t: 'Contract liability (остаток)', v: liab }]) + 'Услуга оказывается over time → выручка пропорционально месяцам.';
  return L >= 4 ? numQ(q, ask === 'rev' ? rev : liab, ex) : mcqNum(r, q, ask === 'rev' ? rev : liab, ask === 'rev' ? [fee, liab, fee * (m + 1) / 12] : [rev, fee, 0], ex);
}, 2);

G('rev', '12', 'deposit received', ST('Revenue (IFRS 15)'), function (r) {
  const d = r.step(500, 30000, 100);
  const ok = je([['Dr', 'Bank', d], ['Cr', 'Contract liability', d]]);
  return { k: 'mcq', q: '28 декабря покупатель внёс предоплату ' + M(d) + ' за кондиционер, который доставят 10 января. Год заканчивается 31 декабря. Проводка в декабре?', o: [jeS(ok), jeS([['Dr', 'Bank', d], ['Cr', 'Revenue', d]]), jeS([['Dr', 'Receivables', d], ['Cr', 'Revenue', d]]), jeS([['Dr', 'Contract liability', d], ['Cr', 'Bank', d]])], a: 0, ex: JE(ok) + 'Товар ещё не передан → выручки нет. Мы должны покупателю товар — это обязательство.' };
}, 2);

G('rev', '34', 'allocation of price', ST('Revenue (IFRS 15)'), function (r, L) {
  const a = r.int(2, 9), b = r.int(1, 5), k = r.pick([1000, 2000, 500]), m = k * r.pick([0.8, 0.85, 0.9, 0.95]); // package discount 5–20%
  const sp1 = a * k, sp2 = b * k, T = (a + b) * m;
  if (T >= sp1 + sp2) return null;
  const rv1 = a * m, rv2 = b * m, yrs = r.pick([1, 2]);
  const ask = r.pick(['goods', 'service']);
  const svcYear = rv2 / yrs;
  const q = 'Компания продаёт станок вместе с обслуживанием на ' + yrs + ' ' + (yrs === 1 ? 'год' : 'года') + ' за ' + M(T) + '. Если продавать отдельно: станок ' + M(sp1) + ', обслуживание ' + M(sp2) + '. Станок передан 1 января. ' + (ask === 'goods' ? 'Какую выручку признать за станок?' : 'Какую выручку за обслуживание признать в первый год?');
  const ex = CALC([['Станок: ' + N(T) + ' × ' + N(sp1) + '/' + N(sp1 + sp2), rv1], ['Обслуживание: ' + N(T) + ' × ' + N(sp2) + '/' + N(sp1 + sp2), rv2]]) + 'Скидку делят пропорционально standalone selling prices. Станок — point in time, обслуживание — over time' + (yrs > 1 ? ' (половина в год).' : '.');
  const c = ask === 'goods' ? rv1 : svcYear;
  return L >= 4 ? numQ(q, c, ex) : mcqNum(r, q, c, ask === 'goods' ? [sp1, T - sp2, T] : [sp2 / yrs, T - sp1, rv2 === svcYear ? sp2 : rv2], ex);
}, 2);

B2('rev', '1234', 'point in time or over time', ST('Revenue (IFRS 15)'), [
  ['Продажа кондиционера в магазине', 'Point in time'],
  ['Годовой договор на техобслуживание', 'Over time'],
  ['Подписка на онлайн-курс на 6 месяцев', 'Over time'],
  ['Отгрузка партии запчастей дилеру', 'Point in time'],
  ['Аренда склада клиенту помесячно', 'Over time'],
  ['Продажа билета на концерт (концерт состоится через месяц, выручка — после)', 'Point in time'],
  ['Строительство цеха для клиента в течение 2 лет', 'Over time'],
  ['Гарантийное обслуживание сверх стандартной гарантии на 2 года', 'Over time'],
], ['Point in time', 'Over time'],
(s) => 'Как признаётся выручка?<br><i>' + s + '</i>', null, { n: 2, h: 'Товар — обычно point in time. Услуга, растянутая во времени, — over time.' });

B2('rev', '23', 'five steps', ST('Revenue (IFRS 15)'), [
  ['Проверяем, что с покупателем подписан договор с понятными правами и оплатой', 'Step 1: Identify the contract'],
  ['Выделяем отдельные обещания: станок, установку и обслуживание', 'Step 2: Identify performance obligations'],
  ['Определяем цену с учётом ожидаемой скидки за раннюю оплату', 'Step 3: Determine the transaction price'],
  ['Делим цену пакета пропорционально отдельным ценам', 'Step 4: Allocate the price'],
  ['Признаём выручку, когда товар доставлен покупателю', 'Step 5: Recognise revenue'],
], ['Step 1: Identify the contract', 'Step 2: Identify performance obligations', 'Step 3: Determine the transaction price', 'Step 4: Allocate the price', 'Step 5: Recognise revenue'],
(s) => 'Какой это шаг IFRS 15?<br><i>' + s + '</i>', null, { n: 4, mr: false });

C('rev', 'basics', ST('Revenue (IFRS 15)'))
  .mcq('1', 'Выручка по IFRS 15 признаётся, когда:', ['Выполнено обязательство перед покупателем (передан контроль)', 'Получены деньги', 'Подписан договор', 'Выставлен счёт'], 'Ключ — передача контроля над товаром или услугой.')
  .mcq('1', 'Предоплата покупателя за товар, который ещё не передан, — это:', ['Contract liability', 'Revenue', 'Receivable', 'Equity'], 'Мы должны товар — это обязательство.')
  .tf('1', 'Услуги, оказываемые в течение года, обычно признаются over time.', true, 'Покупатель получает выгоду постепенно.')
  .mcq('2', 'Годовая подписка $2,400 оплачена 1 октября. Год до 31 декабря. Revenue этого года:', ['$600', '$2,400', '$1,800', '$200'], '3 месяца из 12: 2,400 × 3/12 = <b>600</b>.')
  .mr('2', 'Какие из этого — performance obligations в договоре «кондиционер + установка + 2 года сервиса»? Выберите ВСЕ.', ['Поставка кондиционера', 'Установка', 'Сервис на 2 года', 'Выставление счёта'], [0, 1, 2], 'Счёт — не обещание покупателю.')
  .tf('2', 'Если компания ожидает, что покупатель возьмёт скидку за раннюю оплату, transaction price уменьшают на эту скидку.', true, 'Variable consideration включают в цену по ожиданию.')
  .mcq('3', 'Станок + сервис за $9,000. Отдельно: станок $8,000, сервис $2,000. Выручка за станок:', ['$7,200', '$8,000', '$7,000', '$9,000'], '9,000 × 8/10 = <b>7,200</b>.')
  .tf('3', 'Выставленный, но не оплаченный счёт за доставленный товар — это receivable и revenue.', true, 'Контроль передан → выручка; денег нет → дебиторка.')
  .mcq('4', 'Получено $12,000 1 июля за сервис на 2 года. Год до 31 декабря. Contract liability на конец года:', ['$9,000', '$3,000', '$12,000', '$6,000'], 'Признано 6/24 × 12,000 = 3,000; остаток <b>9,000</b>.');

/* ======================================================================
   REVAL — Revaluation & disposal
   ====================================================================== */
theory('reval', `
<h3>Переоценка (revaluation model, IAS 16)</h3>
<p>Компания может показывать здания по <b>fair value</b>. Тогда переоценивают весь класс активов (например, все здания) регулярно.</p>
<p>Рост стоимости: <b>Dr Asset (до новой стоимости), Dr Accumulated depreciation (обнуляем), Cr Revaluation surplus</b>. Surplus = новая стоимость − carrying amount. Он идёт в <b>OCI</b>, не в прибыль.</p>
<p>После переоценки амортизация = новая стоимость ÷ оставшийся срок. Разницу между новой и старой амортизацией можно ежегодно переносить из revaluation surplus в retained earnings (<b>excess depreciation transfer</b>).</p>
<p>Падение стоимости: сначала уменьшает ранее созданный surplus по этому активу, остаток — расход в P&L.</p>
<h3>Выбытие (disposal)</h3>
<p>Profit/loss on disposal = <b>proceeds − carrying amount</b>. Если сдали старую машину в зачёт новой (part exchange), trade-in allowance — это и есть proceeds. Остаток revaluation surplus по проданному активу переносят в retained earnings (в P&L он не идёт).</p>
`);
thint('reval', 'Surplus = FV − CA (в OCI). Disposal: proceeds − CA. Part exchange allowance = proceeds.');

G('reval', '1234', 'revaluation surplus', ST('Tangible non-current assets: revaluation'), function (r, L) {
  const cost = r.step(100000, 1000000, 10000), yrs = r.int(1, 10), life = r.pick([20, 25, 40, 50]), dep = cost / life * yrs, fv = r.step(Math.round(cost * 0.9 / 10000) * 10000, cost * 2, 10000);
  const ca = cost - dep, sur = fv - ca;
  if (sur <= 0 || dep % 1) return null;
  const q = 'Здание куплено за ' + M(cost) + ', срок службы ' + life + ' лет, прошло ' + yrs + ' ' + (yrs < 5 ? (yrs === 1 ? 'год' : 'года') : 'лет') + ' (straight line, без остаточной стоимости). Его переоценили до ' + M(fv) + '. Каков revaluation surplus?';
  const ex = CALC([['Cost', cost], ['− Accumulated depreciation ' + N(cost) + ' / ' + life + ' × ' + yrs, -dep], { t: 'Carrying amount', v: ca }, ['Fair value', fv], { t: 'Revaluation surplus', v: sur }]) + JE(je([['Dr', 'Accumulated depreciation', dep], ['Dr', 'Building (cost → FV)', fv - cost], ['Cr', 'Revaluation surplus', sur]].filter((x) => x[2] !== 0).map((x) => x[2] < 0 ? [x[0] === 'Dr' ? 'Cr' : 'Dr', x[1], -x[2]] : x)));
  return L >= 4 ? numQ(q, sur, ex) : mcqNum(r, q, sur, [fv - cost, fv - dep, sur + dep], ex);
}, 2);

G('reval', '234', 'depreciation after revaluation', ST('Tangible non-current assets: revaluation'), function (r) {
  const rem = r.pick([10, 20, 25, 40]), fv = r.step(rem * 5000, rem * 50000, rem * 1000), olddep = r.step(1000, Math.round(fv / rem / 1000) * 1000, 500);
  const nd = fv / rem;
  if (r.chance(0.5)) return mcqNum(r, 'Здание переоценено до ' + M(fv) + ', оставшийся срок ' + rem + ' лет. Какая амортизация за следующий год?', nd, [olddep, fv / (rem + 5), nd + olddep], 'Новая амортизация = FV ÷ оставшийся срок = ' + N(fv) + ' / ' + rem + ' = <b>' + M(nd) + '</b>.');
  if (nd <= olddep) return null;
  return mcqNum(r, 'После переоценки амортизация здания стала ' + M(nd) + ' в год (до переоценки была ' + M(olddep) + '). Компания делает ежегодный excess depreciation transfer. Какую сумму перенести из revaluation surplus в retained earnings?', nd - olddep, [nd, olddep, nd + olddep], 'Excess depreciation = ' + N(nd) + ' − ' + N(olddep) + ' = <b>' + M(nd - olddep) + '</b>: Dr Revaluation surplus / Cr Retained earnings. Через P&L не идёт.');
}, 2);

G('reval', '1234', 'disposal profit/loss', ST('Tangible non-current assets: disposal'), function (r, L) {
  const cost = r.step(5000, 100000, 500), pct = r.pick([20, 25, 10]), yrs = r.int(1, 4), ad = Math.round(cost * pct / 100 * yrs), ca = cost - ad, pe = L >= 3 && r.chance(0.5);
  const pr = r.step(500, Math.max(1000, Math.round(ca * 1.4 / 100) * 100), 100), pl = pr - ca;
  if (pl === 0) return null;
  const q = (pe ? 'Старый фургон сдали в зачёт (part exchange) при покупке нового; trade-in allowance ' + M(pr) + '.' : 'Фургон продали за ' + M(pr) + '.') + ' Cost ' + M(cost) + ', накопленная амортизация ' + M(ad) + '. Какова прибыль/убыток от выбытия (убыток — в скобках)?';
  const ex = CALC([['Proceeds' + (pe ? ' (trade-in allowance)' : ''), pr], ['− Carrying amount ' + N(cost) + ' − ' + N(ad), -ca], { t: pl > 0 ? 'Profit on disposal' : 'Loss on disposal', v: pl }]);
  return L >= 4 ? numQ(q, pl, ex) : mcqNum(r, q, pl, [pr - cost, -pl, pr - ad], ex, Mb);
}, 3);

G('reval', '34', 'disposal of revalued asset', ST('Tangible non-current assets: revaluation'), function (r) {
  const ca = r.step(100000, 900000, 10000), sur = r.step(10000, Math.round(ca / 2 / 10000) * 10000, 10000), pr = r.step(Math.round(ca * 0.8 / 10000) * 10000, Math.round(ca * 1.3 / 10000) * 10000, 10000);
  const pl = pr - ca;
  if (pl === 0) return null;
  return mcqNum(r, 'Переоценённое здание (carrying amount ' + M(ca) + ', по нему revaluation surplus ' + M(sur) + ') продали за ' + M(pr) + '. Какая прибыль/убыток от выбытия попадёт в P&L (убыток — в скобках)?', pl, [pl + sur, pr - (ca - sur), -pl], CALC([['Proceeds', pr], ['− Carrying amount', -ca], { t: 'В P&L', v: pl }]) + 'Surplus ' + M(sur) + ' переносится напрямую в retained earnings, в P&L не попадает.', Mb);
}, 2);

G('reval', '34', 'downward revaluation', ST('Tangible non-current assets: revaluation'), function (r) {
  const sur = r.step(0, 50000, 5000), drop = r.step(5000, 100000, 5000);
  const toPL = Math.max(0, drop - sur), toSur = Math.min(drop, sur);
  return mcqNum(r, 'Здание переоценено <b>вниз</b> на ' + M(drop) + '. По этому зданию ранее создан revaluation surplus ' + M(sur) + '. Какая сумма попадёт в P&L как расход?', toPL, [drop, toSur, drop + sur].filter((x) => x !== toPL), 'Сначала уменьшаем surplus по этому активу (' + M(toSur) + ', через OCI), остаток <b>' + M(toPL) + '</b> — в P&L.');
}, 2);

C('reval', 'basics', ST('Tangible non-current assets'))
  .mcq('1', 'Revaluation surplus показывается:', ['В OCI и в equity (revaluation surplus)', 'В P&L как доход', 'В current liabilities', 'Не показывается'], 'Это нереализованный рост стоимости.')
  .tf('1', 'Если переоценивают одно здание, нужно переоценить и все здания этого класса.', true, 'IAS 16: весь класс активов.')
  .mcq('2', 'Cost $50,000, accumulated depreciation $20,000, продали за $26,000. Результат:', ['Loss $4,000', 'Profit $6,000', 'Loss $24,000', 'Profit $26,000'], '26,000 − 30,000 = −4,000.')
  .mr('2', 'Что происходит при переоценке вверх? Выберите ВСЕ.', ['Accumulated depreciation обнуляется', 'Создаётся revaluation surplus', 'Прибыль за год растёт', 'Будущая амортизация обычно растёт'], [0, 1, 3], 'Прибыль не растёт — surplus в OCI.')
  .mcq('3', 'Здание переоценено до $400,000, осталось 20 лет. Ранее амортизация $15,000. Excess depreciation transfer:', ['$5,000', '$20,000', '$15,000', '$0'], '400,000/20 = 20,000; 20,000 − 15,000 = <b>5,000</b>.')
  .tf('3', 'При продаже переоценённого актива остаток revaluation surplus включают в прибыль от выбытия.', false, 'Переносят в retained earnings напрямую.')
  .mcq('4', 'Новая машина $30,000; за старую (cost $20,000, acc. dep. $14,000) дали trade-in $5,000, остальное оплачено. Cost новой машины и результат выбытия:', ['$30,000; loss $1,000', '$25,000; loss $1,000', '$30,000; profit $5,000', '$25,000; profit $1,000'], 'Новая — по полной цене 30,000. Старая: 5,000 − 6,000 = loss 1,000.');

/* ======================================================================
   ETB — From trial balance to financial statements
   ====================================================================== */
theory('etb', `
<h3>Как из пробного баланса получить отчётность</h3>
<p>Пробный баланс (TB) — это «сырьё». Перед отчётностью делаем <b>year-end adjustments</b>, каждый из них — двойная запись:</p>
<ul><li><b>Closing inventory</b>: Dr Inventory (SOFP) / Cr Cost of sales. В TB обычно стоит только opening inventory.</li><li><b>Depreciation</b>: Dr Depreciation expense / Cr Accumulated depreciation.</li><li><b>Accruals</b>: Dr Expense / Cr Accruals. <b>Prepayments</b>: Dr Prepayments / Cr Expense.</li><li><b>Irrecoverable debts и allowance</b>.</li><li><b>Income tax</b>: Dr Tax expense / Cr Tax payable.</li></ul>
<p>Совет: для каждой корректировки спроси «как меняется прибыль?» и «как меняются net assets?». Почти всегда на одну и ту же сумму — потому что прибыль сидит в equity.</p>
`);
thint('etb', 'Каждая корректировка — двойная запись. Прибыль и net assets меняются одинаково.');

G('etb', '1234', 'adjusted profit', ST('Preparing financial statements'), function (r, L) {
  const dp = r.step(20000, 200000, 500);
  const adj = [
    ['Закрывающие запасы занижены на', r.step(500, 8000, 100), +1],
    ['Не начислена амортизация', r.step(1000, 15000, 100), -1],
    ['Не отражён accrual за электричество', r.step(200, 4000, 100), -1],
    ['Не отражён prepayment аренды', r.step(200, 6000, 100), +1],
    ['Не списан безнадёжный долг', r.step(200, 5000, 100), -1],
    ['Доход от процентов получен, но не записан', r.step(100, 3000, 100), +1],
  ];
  const k = L === 1 ? 2 : L === 2 ? 3 : 4;
  const pick = r.sample(adj, k);
  const ap = dp + pick.reduce((s, a) => s + a[1] * a[2], 0);
  const q = 'Draft profit ' + M(dp) + '. Выявлено:<br>' + pick.map((a) => '• ' + a[0] + ' ' + M(a[1])).join('<br>') + '<br>Какова исправленная прибыль?';
  const ex = CALC([['Draft profit', dp]].concat(pick.map((a) => [a[0], a[1] * a[2]])).concat([{ t: 'Adjusted profit', v: ap }]));
  const wrong = dp - pick.reduce((s, a) => s + a[1] * a[2], 0);
  return L >= 4 ? numQ(q, ap, ex) : mcqNum(r, q, ap, [wrong, dp + pick.reduce((s, a) => s + a[1], 0), dp - pick.reduce((s, a) => s + a[1], 0)], ex, Mb);
}, 3);

G('etb', '12', 'closing inventory entry', ST('Preparing financial statements'), function (r) {
  const ci = r.step(2000, 80000, 500);
  const ok = je([['Dr', 'Inventory (SOFP)', ci], ['Cr', 'Cost of sales', ci]]);
  return { k: 'mcq', q: 'На конец года инвентаризация показала запасы на ' + M(ci) + '. Какая корректировка?', o: [jeS(ok), jeS([['Dr', 'Cost of sales', ci], ['Cr', 'Inventory (SOFP)', ci]]), jeS([['Dr', 'Inventory (SOFP)', ci], ['Cr', 'Purchases', ci]]), jeS([['Dr', 'Inventory (SOFP)', ci], ['Cr', 'Revenue', ci]])], a: 0, ex: JE(ok) + 'Запасы — актив; уменьшаем cost of sales, потому что эти товары ещё не проданы.' };
}, 2);

G('etb', '23', 'effect of an adjustment', ST('Preparing financial statements'), function (r) {
  const x = r.step(200, 10000, 100);
  const set = [
    ['Начислен accrual за аренду', -1, 'liab'], ['Отражён prepayment страховки', +1, 'asset'], ['Начислена амортизация', -1, 'asset'],
    ['Увеличен allowance for receivables', -1, 'asset'], ['Признаны закрывающие запасы, ранее пропущенные', +1, 'asset'], ['Начислен налог на прибыль', -1, 'liab'],
  ];
  const [t, s] = r.pick(set);
  const lab = (v) => (v > 0 ? 'Прибыль +' : 'Прибыль −') + N(x) + ', net assets ' + (v > 0 ? '+' : '−') + N(x);
  const o = uniq([lab(s), lab(-s), (s > 0 ? 'Прибыль +' : 'Прибыль −') + N(x) + ', net assets не меняются', 'Прибыль не меняется, net assets ' + (s > 0 ? '+' : '−') + N(x)]);
  return { k: 'mcq', q: t + ' на ' + M(x) + '. Как это влияет на прибыль и net assets?', o, a: 0, ex: 'Обе стороны записи: одна в P&L, другая в балансе. Поэтому прибыль и net assets меняются на одинаковую сумму: <b>' + lab(s) + '</b>.' };
}, 2);

B2('etb', '1234', 'debit or credit balance in TB', ST('Trial balance'), [
  ['Purchases', 'Дебет'], ['Revenue', 'Кредит'], ['Drawings', 'Дебет'], ['Capital', 'Кредит'], ['Accumulated depreciation', 'Кредит'],
  ['Allowance for receivables', 'Кредит'], ['Opening inventory', 'Дебет'], ['Discounts received', 'Кредит'], ['Carriage outwards', 'Дебет'],
  ['Loan from bank', 'Кредит'], ['Prepayments', 'Дебет'], ['Accruals', 'Кредит'], ['Sales returns', 'Дебет'], ['Purchase returns', 'Кредит'],
], ['Дебет', 'Кредит'],
(s) => 'С какой стороны пробного баланса стоит <b>' + s + '</b>?', null, { n: 2, h: 'Активы, расходы, drawings — дебет. Доходы, обязательства, капитал, contra-активы — кредит.' });

G('etb', '234', 'net current assets', ST('Preparing financial statements'), function (r, L) {
  const inv = r.step(5000, 60000, 500), rcv = r.step(5000, 80000, 500), al = r.step(0, 3000, 100), pre = r.step(0, 4000, 100), cash = r.step(-10000, 30000, 500), pay = r.step(5000, 70000, 500), acc = r.step(0, 5000, 100), tax = L >= 3 ? r.step(0, 10000, 500) : 0, loan = r.step(10000, 100000, 1000);
  const ca = inv + rcv - al + pre + Math.max(cash, 0), cl = pay + acc + tax + Math.max(-cash, 0), nca = ca - cl;
  const q = 'Inventory ' + M(inv) + ', receivables ' + M(rcv) + ', allowance ' + M(al) + ', prepayments ' + M(pre) + ', ' + (cash >= 0 ? 'cash ' + M(cash) : 'overdraft ' + M(-cash)) + ', payables ' + M(pay) + ', accruals ' + M(acc) + (tax ? ', tax payable ' + M(tax) : '') + ', кредит на 5 лет ' + M(loan) + '. Чему равны net current assets (отрицательное — в скобках)?';
  const ex = CALC([['Current assets', ca], ['− Current liabilities', -cl], { t: 'Net current assets', v: nca }]) + 'Долгосрочный кредит — non-current, сюда не входит.';
  return L >= 4 ? numQ(q, nca, ex) : mcqNum(r, q, nca, [nca - loan, nca + 2 * al, ca - cl + 2 * Math.min(cash, 0)], ex, Mb);
}, 2);

C('etb', 'basics', ST('Preparing financial statements'))
  .mcq('1', 'В пробном балансе запасы обычно показаны:', ['На начало года (opening)', 'На конец года', 'Средние за год', 'Не показаны'], 'Closing inventory вводят корректировкой.')
  .tf('1', 'Пробный баланс сходится — значит, ошибок нет.', false, 'Ошибки omission, commission, principle и др. не ломают баланс.')
  .mcq('2', 'Не начислен accrual $1,200. После исправления:', ['Прибыль −1,200, liabilities +1,200', 'Прибыль +1,200, assets +1,200', 'Прибыль −1,200, assets −1,200', 'Ничего не меняется'], 'Dr Expense / Cr Accruals.')
  .mr('2', 'Какие корректировки уменьшают прибыль? Выберите ВСЕ.', ['Амортизация', 'Accrual', 'Prepayment', 'Рост allowance'], [0, 1, 3], 'Prepayment уменьшает расход → прибыль растёт.')
  .mcq('3', 'Draft profit $40,000. Closing inventory завышены на $3,000, prepayment $800 не отражён. Исправленная прибыль:', ['$37,800', '$43,800', '$36,200', '$42,200'], '40,000 − 3,000 + 800 = <b>37,800</b>.')
  .tf('3', 'Accumulated depreciation в пробном балансе — кредитовое сальдо.', true, 'Это contra-asset.')
  .mcq('4', 'TB: opening inventory $10,000, purchases $80,000. Closing inventory $12,000, из них товары на $2,000 (cost) испорчены и стоят теперь $500. COS:', ['$79,500', '$78,000', '$80,000', '$76,500'], 'Closing inventory по IAS 2: 10,000 + 500 = 10,500. COS = 10,000 + 80,000 − 10,500 = <b>79,500</b>.');

/* ======================================================================
   SOLE — Sole traders vs limited companies
   ====================================================================== */
theory('sole', `
<h3>Индивидуальный предприниматель (sole trader)</h3>
<p>Бизнес и владелец юридически одно лицо: <b>unlimited liability</b> — по долгам бизнеса отвечает всем личным имуществом. В учёте всё равно разделяем (business entity concept).</p>
<p>Капитал: <b>Closing capital = opening capital + capital introduced + profit − drawings</b>. Деньги, товары или оплата личных расходов из кассы бизнеса — всё это <b>drawings</b>. Личный налог владельца, оплаченный из бизнеса, — тоже drawings, а не расход бизнеса.</p>
<h3>Компания (limited company)</h3>
<p>Отдельное юрлицо, <b>limited liability</b>: акционеры рискуют только вложенным. Equity = share capital + share premium + reserves (retained earnings, revaluation surplus). Вместо drawings — <b>dividends</b>. Налог на прибыль — расход компании (income tax expense). Зарплата директоров — расход.</p>
`);
thint('sole', 'Closing capital = opening + introduced + profit − drawings. У компании — dividends и income tax expense.');

G('sole', '1234', 'closing capital', ST('Sole traders & capital'), function (r, L) {
  const oc = r.step(10000, 200000, 500), ci = L >= 2 ? r.step(0, 30000, 500) : 0, pr = r.step(-10000, 80000, 500), dr = r.step(3000, 40000, 500), gd = L >= 3 ? r.step(0, 3000, 100) : 0;
  const cc = oc + ci + pr - dr - gd;
  if (cc <= 0) return null;
  const q = 'Капитал владельца на начало года ' + M(oc) + '. ' + (ci ? 'Он вложил ещё ' + M(ci) + '. ' : '') + 'Прибыль за год ' + Mb(pr) + ' (скобки — убыток). Drawings деньгами ' + M(dr) + (gd ? ', плюс он взял товар по cost ' + M(gd) : '') + '. Каков капитал на конец года?';
  const ex = CALC([['Opening capital', oc]].concat(ci ? [['+ Capital introduced', ci]] : []).concat([['Profit/(loss)', pr], ['− Drawings', -dr]]).concat(gd ? [['− Drawings товаром', -gd]] : []).concat([{ t: 'Closing capital', v: cc }]));
  return L >= 4 ? numQ(q, cc, ex) : mcqNum(r, q, cc, [cc + 2 * dr, cc + gd, oc + pr - dr], ex);
}, 2);

G('sole', '23', 'personal expenses paid by business', ST('Sole traders & capital'), function (r) {
  const x = r.step(100, 10000, 100);
  const set = ['личный подоходный налог владельца', 'отпуск семьи владельца', 'аренду квартиры владельца', 'страховку личного автомобиля владельца'];
  const t = r.pick(set);
  const ok = je([['Dr', 'Drawings', x], ['Cr', 'Bank', x]]);
  return { k: 'mcq', q: 'Sole trader оплатил с банковского счёта бизнеса ' + t + ' — ' + M(x) + '. Проводка?', o: [jeS(ok), jeS([['Dr', 'Expenses', x], ['Cr', 'Bank', x]]), jeS([['Dr', 'Capital', x], ['Cr', 'Expenses', x]]), jeS([['Dr', 'Bank', x], ['Cr', 'Drawings', x]])], a: 0, ex: JE(ok) + 'Это не расход бизнеса (business entity concept), а изъятие владельцем.' };
}, 2);

B2('sole', '1234', 'sole trader or company', ST('Sole traders vs companies'), [
  ['Владелец отвечает по долгам бизнеса всем личным имуществом', 'Sole trader'],
  ['Собственники отвечают только суммой вложений', 'Limited company'],
  ['Изъятия владельца называются drawings', 'Sole trader'],
  ['Распределение прибыли собственникам называется dividends', 'Limited company'],
  ['Налог на прибыль показывается как расход в P&L', 'Limited company'],
  ['Equity состоит из share capital и reserves', 'Limited company'],
  ['Весь equity — один capital account владельца', 'Sole trader'],
  ['Обязательно публикуют отчётность по требованиям закона о компаниях', 'Limited company'],
], ['Sole trader', 'Limited company'],
(s) => 'К кому это относится?<br><i>' + s + '</i>', null, { n: 2 });

G('sole', '34', 'company equity total', ST('Limited company equity'), function (r, L) {
  const n = r.step(100000, 1000000, 50000), nom = r.pick([0.5, 1]), spm = r.step(0, 200000, 10000), re = r.step(-50000, 500000, 5000), rs = r.step(0, 150000, 5000);
  const eq = n * nom + spm + re + rs;
  if (eq <= 0) return null;
  const q = 'Share capital: ' + N(n) + ' акций по $' + nom.toFixed(2) + '. Share premium ' + M(spm) + ', revaluation surplus ' + M(rs) + ', retained earnings ' + Mb(re) + '. Также есть кредит ' + M(r.step(10000, 200000, 10000)) + '. Каков total equity?';
  const ex = CALC([['Share capital', n * nom], ['Share premium', spm], ['Revaluation surplus', rs], ['Retained earnings', re], { t: 'Total equity', v: eq }]) + 'Кредит — обязательство, не equity.';
  return L >= 4 ? numQ(q, eq, ex) : mcqNum(r, q, eq, [n + spm + re + rs, eq - rs, eq - 2 * Math.min(re, 0) - (re > 0 ? re : 0)], ex);
}, 2);

C('sole', 'basics', ST('Sole traders vs companies'))
  .mcq('1', 'Business entity concept означает:', ['Бизнес учитывается отдельно от владельца', 'Бизнес будет работать вечно', 'Учёт по cost', 'Владелец отвечает только вкладом'], 'Даже у sole trader личное и бизнес разделяют в учёте.')
  .tf('1', 'Зарплата, которую sole trader платит сам себе, — расход бизнеса.', false, 'Это drawings.')
  .mcq('2', 'Opening capital $30,000, profit $18,000, drawings $12,000. Closing capital:', ['$36,000', '$60,000', '$24,000', '$42,000'], '30,000 + 18,000 − 12,000 = <b>36,000</b>.')
  .mr('2', 'Что из этого — drawings sole trader? Выберите ВСЕ.', ['Товар, взятый владельцем для семьи', 'Оплата из бизнеса личного налога владельца', 'Зарплата продавцу', 'Снятие денег на личные нужды'], [0, 1, 3], 'Зарплата продавцу — расход бизнеса.')
  .tf('3', 'Зарплата директора компании, даже если он единственный акционер, — расход компании.', true, 'Компания — отдельное юрлицо, директор — её работник.')
  .mcq('3', 'Dividends компании показываются:', ['В SOCIE как уменьшение retained earnings', 'В P&L как расход', 'В current assets', 'Как drawings'], 'Это распределение прибыли.')
  .mcq('4', 'Capital на конец $85,000, на начало $70,000, drawings $22,000, вложено $5,000. Прибыль:', ['$32,000', '$42,000', '$15,000', '$22,000'], '85,000 − 70,000 + 22,000 − 5,000 = <b>32,000</b>.');

/* ======================================================================
   GRP — Group concepts
   ====================================================================== */
theory('grp', `
<h3>Кто есть кто в группе</h3>
<p><b>Subsidiary</b> (дочерняя) — компания под <b>контролем</b> parent. Контроль по IFRS 10: власть над компанией (power), подверженность переменной отдаче (variable returns) и возможность влиять на эту отдачу. Обычно это &gt;50% голосующих акций, но контроль бывает и при меньшей доле (например, право назначать большинство совета директоров).</p>
<p><b>Associate</b> — <b>значительное влияние</b> (significant influence), обычно 20–50%: участвуем в решениях, но не контролируем. Учёт — <b>equity method</b> (одна строка).</p>
<p><b>Trade investment</b> — меньше 20% без влияния: обычная финансовая инвестиция (IFRS 9).</p>
<p>Дочерние консолидируются <b>построчно</b> на 100%, а доля чужих акционеров показывается как <b>NCI</b> (non-controlling interest).</p>
`);
thint('grp', 'Control → subsidiary (полная консолидация). Significant influence → associate (equity method). Иначе — investment.');

G('grp', '1234', 'classify by holding', ST('Group accounts: concepts'), function (r) {
  const total = r.pick([100000, 200000, 500000, 1000000]), pct = r.pick([5, 10, 15, 25, 30, 40, 45, 55, 60, 75, 80, 90, 100]), own = total * pct / 100;
  const lab = pct > 50 ? 'Subsidiary — полная консолидация' : pct >= 20 ? 'Associate — equity method' : 'Trade investment — IFRS 9';
  const o = ['Subsidiary — полная консолидация', 'Associate — equity method', 'Trade investment — IFRS 9', 'Joint venture — proportionate'];
  return { k: 'mcq', q: 'P купила ' + N(own) + ' из ' + N(total) + ' голосующих акций S. Других особых прав нет. Как учитывать S в отчётности группы?', o: [lab].concat(o.filter((x) => x !== lab)), a: 0, ex: 'Доля ' + pct + '%. ' + (pct > 50 ? 'Больше 50% голосов → control.' : pct >= 20 ? '20–50% → significant influence.' : 'Меньше 20% → обычная инвестиция.') + (pct > 50 && pct < 100 ? ' NCI = ' + (100 - pct) + '%.' : '') };
}, 3);

B2('grp', '234', 'control indicators', ST('Group accounts: concepts'), [
  ['P владеет 40% акций и по договору назначает большинство совета директоров', 'Subsidiary'],
  ['P владеет 60% акций, но эти акции без права голоса', 'Не subsidiary'],
  ['P владеет 30% акций и имеет одно место в совете из пяти', 'Associate'],
  ['P владеет 51% голосующих акций', 'Subsidiary'],
  ['P владеет 25% акций, но крупный акционер с 75% полностью игнорирует P', 'Не subsidiary'],
  ['P владеет 35% и регулярно обменивается с компанией ключевым персоналом и технологиями', 'Associate'],
], ['Subsidiary', 'Associate', 'Не subsidiary'],
(s) => 'Как классифицировать S?<br><i>' + s + '</i>', null, { n: 3, mr: false, h: 'Смотри на контроль и влияние, а не только на процент.' });

G('grp', '23', 'NCI percentage', ST('Group accounts: concepts'), function (r) {
  const total = r.pick([100000, 400000, 800000, 1000000]), pct = r.pick([60, 65, 70, 75, 80, 85, 90]), own = total * pct / 100;
  return mcqNum(r, 'У S ' + N(total) + ' акций. P владеет ' + N(own) + ' из них. Какой процент приходится на NCI?', 100 - pct, [pct, 100 - pct + 10, 50], 'NCI = 100% − ' + pct + '% = <b>' + (100 - pct) + '%</b>. В консолидированном балансе активы S берут на 100%, а NCI показывают в equity.', (x) => x + '%');
}, 2);

C('grp', 'basics', ST('Group accounts: concepts'))
  .mcq('1', 'Parent и subsidiary вместе называются:', ['Группа', 'Associate', 'Joint venture', 'Partnership'], 'Group = parent + subsidiaries.')
  .mcq('1', 'Типичная доля для associate:', ['20–50%', 'Более 50%', 'Менее 20%', 'Ровно 100%'], 'Significant influence.')
  .tf('1', 'Консолидированная отчётность показывает группу как одну экономическую единицу.', true, 'Single entity concept.')
  .mcq('2', 'NCI в консолидированном балансе показывается:', ['В equity', 'В non-current liabilities', 'В current liabilities', 'Вычитается из активов'], 'Это доля других собственников в группе.')
  .mr('2', 'Какие элементы есть в определении control (IFRS 10)? Выберите ВСЕ.', ['Power над компанией', 'Подверженность переменной отдаче', 'Возможность использовать power для влияния на отдачу', 'Владение ровно 100%'], [0, 1, 2], '100% не обязательно.')
  .tf('3', 'Компания с 45% акций может быть subsidiary.', true, 'Если есть контроль, например, через право назначать большинство совета.')
  .mcq('3', 'Associate отражается в консолидированном балансе:', ['Одной строкой investment in associate (equity method)', 'Построчно на 100%', 'Построчно в доле владения', 'Только в примечаниях'], 'Cost + доля post-acquisition прибыли − impairment.')
  .mcq('4', 'Investment in associate: cost $300,000, 30% доли, post-acquisition прибыль A $200,000, impairment $10,000. Сумма в балансе:', ['$350,000', '$360,000', '$500,000', '$290,000'], '300,000 + 30% × 200,000 − 10,000 = <b>350,000</b>.');

/* ======================================================================
   GW — Goodwill & fair values
   ====================================================================== */
theory('gw', `
<h3>Гудвил на пальцах</h3>
<p>P платит за S больше, чем стоят её чистые активы, — потому что покупает клиентов, бренд, команду. Эта переплата и есть <b>goodwill</b>.</p>
<p><b>Goodwill = consideration + NCI at acquisition − fair value of net assets at acquisition</b>.</p>
<p>Net assets S на дату покупки = share capital + reserves на эту дату + <b>fair value adjustments</b> (например, земля стоит больше, чем в книгах S).</p>
<p>NCI на дату покупки — либо по <b>fair value</b> (часто дают цену акции S), либо <b>proportionate share</b> net assets. Метод указывают в условии.</p>
<p>Если P платит своими акциями (share exchange), consideration = число акций × рыночная цена акций P.</p>
<p>Дальше: consolidated retained earnings = 100% P + P% × post-acquisition прибыль S. NCI на конец = NCI при покупке + NCI% × post-acquisition прибыль S.</p>
`);
thint('gw', 'GW = consideration + NCI − FV net assets. Consolidated RE = P + P% × post-acq S.');

G('gw', '1234', 'goodwill calculation', ST('Consolidated SOFP: goodwill'), function (r, L) {
  const pct = r.pick([60, 70, 75, 80, 90]), sc = r.step(100000, 500000, 10000), re = r.step(20000, 400000, 10000), fva = L >= 2 ? r.step(0, 100000, 10000) : 0;
  const na = sc + re + fva, nciFV = L >= 3 && r.chance(0.5);
  const sh = sc; // $1 shares
  const priceS = r.pick([1.5, 2, 2.5, 3]), nci = nciFV ? Math.round(sh * (100 - pct) / 100 * priceS) : na * (100 - pct) / 100;
  const cons = Math.round((na * pct / 100) * r.pick([1.1, 1.2, 1.3, 1.5]) / 1000) * 1000;
  const gw = cons + nci - na;
  if (gw <= 0 || nci % 1) return null;
  const q = 'P купила ' + pct + '% акций S (' + N(sc) + ' акций по $1) за ' + M(cons) + ' наличными. На дату покупки retained earnings S — ' + M(re) + '.' + (fva ? ' Земля S стоит на ' + M(fva) + ' дороже, чем в её книгах.' : '') + (nciFV ? ' NCI оценивают по fair value; цена акции S на дату покупки $' + priceS.toFixed(2) + '.' : ' NCI оценивают как proportionate share of net assets.') + ' Каков goodwill?';
  const ex = CALC([['Consideration', cons], ['NCI ' + (nciFV ? N(sh * (100 - pct) / 100) + ' × $' + priceS.toFixed(2) : (100 - pct) + '% × ' + N(na)), nci], ['− Net assets: share capital', -sc], ['− Retained earnings', -re]].concat(fva ? [['− FV adjustment', -fva]] : []).concat([{ t: 'Goodwill', v: gw }]));
  return L >= 4 ? numQ(q, gw, ex) : mcqNum(r, q, gw, [cons - na * pct / 100, gw + fva, cons - na], ex);
}, 3);

G('gw', '23', 'share exchange consideration', ST('Consolidated SOFP: goodwill'), function (r) {
  const sS = r.step(100000, 1000000, 100000), pct = r.pick([60, 75, 80, 100]), bought = sS * pct / 100, ratio = r.pick([[2, 3], [1, 2], [3, 4], [1, 1]]), pP = r.pick([2, 2.5, 3, 4, 5]);
  const issued = bought * ratio[0] / ratio[1];
  if (issued % 1) return null;
  const cons = issued * pP;
  return mcqNum(r, 'P купила ' + pct + '% из ' + N(sS) + ' акций S, выдав ' + ratio[0] + ' своих акции за каждые ' + ratio[1] + ' акций S. Рыночная цена акции P — $' + pP.toFixed(2) + ' (номинал $1). Какова consideration для расчёта goodwill?', cons, [issued, bought * pP, issued * (pP - 1)], CALC([['Купленные акции S', bought], ['Выдано акций P: × ' + ratio[0] + '/' + ratio[1], issued], { t: 'Consideration × $' + pP.toFixed(2), v: cons }]) + 'Берём рыночную цену, не номинал.');
}, 2);

G('gw', '234', 'consolidated retained earnings', ST('Consolidated SOFP'), function (r, L) {
  const pct = r.pick([60, 70, 75, 80, 90]), pre = r.step(100000, 1000000, 10000), sAcq = r.step(20000, 300000, 10000), post = r.step(-20000, 200000, 10000), fvdep = L >= 3 ? r.step(0, 20000, 1000) : 0;
  const sNow = sAcq + post, pp = (post - fvdep) * pct / 100, cre = pre + pp;
  const q = 'Retained earnings на конец года: P — ' + M(pre) + ', S — ' + M(sNow) + '. P купила ' + pct + '% S, когда retained earnings S были ' + M(sAcq) + '.' + (fvdep ? ' Из-за fair value adjustment по оборудованию S с даты покупки начислено дополнительно ' + M(fvdep) + ' амортизации.' : '') + ' Каковы consolidated retained earnings?';
  const ex = CALC([['P', pre], ['S post-acquisition: ' + N(sNow) + ' − ' + N(sAcq), post]].concat(fvdep ? [['− Доп. амортизация по FV', -fvdep]] : []).concat([['× ' + pct + '% в группу', pp], { t: 'Consolidated RE', v: cre }]));
  return L >= 4 ? numQ(q, cre, ex) : mcqNum(r, q, cre, [pre + sNow * pct / 100, pre + sNow, pre + post], ex, Mb);
}, 2);

G('gw', '34', 'NCI at year end', ST('Consolidated SOFP'), function (r) {
  const pct = r.pick([60, 70, 75, 80]), nci0 = r.step(20000, 300000, 1000), post = r.step(0, 200000, 10000);
  const nci = nci0 + post * (100 - pct) / 100;
  return mcqNum(r, 'NCI на дату покупки (по fair value) — ' + M(nci0) + '. P владеет ' + pct + '% S. Post-acquisition прибыль S — ' + M(post) + '. Какой NCI показать в консолидированном балансе?', nci, [nci0 + post * pct / 100, nci0, post * (100 - pct) / 100], CALC([['NCI при покупке', nci0], ['+ ' + (100 - pct) + '% × ' + N(post), post * (100 - pct) / 100], { t: 'NCI', v: nci }]));
}, 2);

C('gw', 'basics', ST('Consolidated SOFP: goodwill'))
  .mcq('1', 'Goodwill возникает, когда:', ['Consideration + NCI больше fair value net assets S', 'S продаёт товары P', 'P владеет менее 20%', 'S получила убыток'], 'Это переплата за бизнес.')
  .tf('1', 'Goodwill — нематериальный актив в консолидированном балансе.', true, 'И проверяется на impairment ежегодно.')
  .mcq('2', 'Consideration $500,000, NCI $120,000, FV net assets $480,000. Goodwill:', ['$140,000', '$20,000', '$620,000', '$380,000'], '500 + 120 − 480 = <b>140,000</b>.')
  .mr('2', 'Что входит в fair value net assets S при расчёте goodwill? Выберите ВСЕ.', ['Share capital S', 'Retained earnings S на дату покупки', 'Fair value adjustments', 'Retained earnings S на конец года'], [0, 1, 2], 'Берём всё на дату покупки.')
  .tf('3', 'Fair value adjustment по зданию S увеличивает goodwill.', false, 'Он увеличивает net assets → goodwill меньше.')
  .mcq('3', 'P выдала 1 акцию за 2 акции S, купила 80,000 акций S. Цена P $3. Consideration:', ['$120,000', '$240,000', '$40,000', '$80,000'], '80,000/2 = 40,000 акций × $3 = <b>120,000</b>.')
  .mcq('4', 'Если goodwill отрицательный (bargain purchase), его:', ['Признают как прибыль в P&L сразу (после перепроверки расчёта)', 'Показывают как отрицательный актив', 'Вычитают из share capital', 'Амортизируют'], 'IFRS 3: gain on bargain purchase.');

/* ---------- extra situations for reval, grp, gw ---------- */
G('reval', '234', 'disposal with part-year depreciation', ST('Tangible non-current assets: disposal'), function (r, L) {
  const cost = r.step(12000, 120000, 1200), pct = r.pick([10, 20, 25]), yrs = r.int(1, 4), m = r.pick([3, 6, 9]);
  const ad = cost * pct / 100 * yrs + cost * pct / 100 * m / 12, ca = cost - ad, pr = r.step(500, Math.max(1000, Math.round(ca * 1.3 / 100) * 100), 100), pl = pr - ca;
  if (pl === 0 || ad % 1) return null;
  const q = 'Станок куплен за ' + M(cost) + ', амортизация ' + pct + '% в год straight line, начисляется помесячно. На начало года прошло ' + yrs + ' полн. ' + (yrs === 1 ? 'год' : 'года') + '. Станок продан через ' + m + ' мес. после начала года за ' + M(pr) + '. Прибыль/убыток от выбытия (убыток — в скобках)?';
  const ex = CALC([['Acc. dep. за ' + yrs + ' г.', cost * pct / 100 * yrs], ['+ за ' + m + ' мес. этого года', cost * pct / 100 * m / 12], { t: 'Accumulated depreciation', v: ad }, ['Carrying amount', ca], ['Proceeds', pr], { t: 'Результат', v: pl }]);
  return L >= 4 ? numQ(q, pl, ex) : mcqNum(r, q, pl, [pr - (cost - cost * pct / 100 * yrs), pr - (cost - cost * pct / 100 * (yrs + 1)), -pl], ex, Mb);
}, 2);

G('reval', '23', 'part exchange cash paid', ST('Tangible non-current assets: disposal'), function (r) {
  const price = r.step(10000, 80000, 500), ti = r.step(1000, Math.round(price / 2 / 500) * 500, 500), ask = r.pick(['cost', 'cash']);
  return mcqNum(r, 'Новый фургон стоит ' + M(price) + '. Дилер принял старый фургон в зачёт за ' + M(ti) + ', остальное оплачено с банка. ' + (ask === 'cost' ? 'По какой стоимости новый фургон признаётся в PPE?' : 'Сколько заплатили деньгами?'), ask === 'cost' ? price : price - ti, ask === 'cost' ? [price - ti, price + ti, ti] : [price, ti, price + ti],
    JE(je([['Dr', 'Van (new) cost', price], ['Cr', 'Disposal account (trade-in)', ti], ['Cr', 'Bank', price - ti]])) + 'Новый актив — по полной цене; trade-in — это proceeds от старого.');
}, 2);

B2('reval', '1234', 'where does it go', ST('Tangible non-current assets'), [
  ['Рост стоимости здания при переоценке (первая переоценка)', 'OCI / revaluation surplus'],
  ['Падение стоимости здания ниже cost, surplus раньше не было', 'P&L (расход)'],
  ['Прибыль от продажи старого фургона', 'P&L'],
  ['Остаток revaluation surplus по проданному зданию', 'Прямо в retained earnings'],
  ['Excess depreciation transfer', 'Прямо в retained earnings'],
  ['Амортизация переоценённого здания', 'P&L'],
], ['OCI / revaluation surplus', 'P&L (расход)', 'P&L', 'Прямо в retained earnings'],
(s) => 'Куда это отражается?<br><i>' + s + '</i>', null, { n: 4, mr: false });

C('reval', 'more', ST('Tangible non-current assets'))
  .tf('2', 'Trade-in allowance за старый актив уменьшает cost нового актива.', false, 'Cost нового — полная цена; trade-in — proceeds от старого.')
  .mcq('2', 'Станок $40,000, 25% reducing balance, продан в конце 2-го года за $20,000. Результат:', ['Loss $2,500', 'Profit $2,500', 'Loss $0', 'Profit $5,000'], 'CA: 40,000 × 0.75 × 0.75 = 22,500. 20,000 − 22,500 = loss <b>2,500</b>.')
  .mr('3', 'Что верно для revaluation model? Выберите ВСЕ.', ['Переоценки должны быть регулярными', 'Переоценивается весь класс активов', 'Можно переоценить только выгодные активы', 'Surplus идёт в OCI'], [0, 1, 3], 'Выбирать «удобные» активы нельзя.')
  .mcq('4', 'Здание CA $500,000 (surplus по нему $80,000) переоценили до $380,000. Расход в P&L:', ['$40,000', '$120,000', '$80,000', '$0'], 'Падение 120,000: 80,000 из surplus, 40,000 — в P&L.');

G('grp', '234', 'intra-group balances', ST('Consolidated SOFP'), function (r, L) {
  const pR = r.step(20000, 200000, 1000), sR = r.step(10000, 150000, 1000), ig = r.step(2000, Math.min(pR, 30000), 1000), cit = L >= 3 ? r.step(0, Math.min(ig - 1000, 10000), 1000) : 0;
  const cr = pR + sR - ig;
  const q = 'Receivables: P — ' + M(pR) + ', S — ' + M(sR) + '. В receivables P есть долг S на ' + M(ig) + '.' + (cit ? ' S отправила P ' + M(cit) + ' в конце года, деньги ещё в пути (в payables S уже ' + M(ig - cit) + ').' : ' В payables S — такая же сумма долга перед P.') + ' Какие consolidated receivables?';
  const ex = CALC([['P + S', pR + sR], ['− Внутригрупповой долг', -ig], { t: 'Consolidated receivables', v: cr }]) + (cit ? 'Cash in transit ' + M(cit) + ' добавляют к consolidated cash (Dr Cash / Cr Receivables P), после чего долг P и S совпадает и исключается.' : 'Группа не может быть должна сама себе.');
  return L >= 4 ? numQ(q, cr, ex) : mcqNum(r, q, cr, [pR + sR, pR + sR - ig + cit, pR + sR - 2 * ig], ex);
}, 2);

G('grp', '12', 'add 100% not percentage', ST('Consolidated SOFP'), function (r) {
  const pct = r.pick([60, 70, 75, 80]), a = r.step(100000, 900000, 10000), b = r.step(50000, 500000, 10000);
  return mcqNum(r, 'P владеет ' + pct + '% S. PPE: P — ' + M(a) + ', S — ' + M(b) + '. Fair value adjustments нет. Каков consolidated PPE?', a + b, [a + b * pct / 100, a, a + b * (100 - pct) / 100], 'Активы S контролируются группой целиком → берём <b>100%</b>: ' + N(a) + ' + ' + N(b) + ' = ' + M(a + b) + '. Чужая доля показывается через NCI в equity.');
}, 2);

C('grp', 'more', ST('Group accounts: concepts'))
  .mcq('2', 'Investment in S в балансе P при консолидации:', ['Исключается и заменяется goodwill и активами S', 'Остаётся как актив', 'Переносится в equity', 'Вычитается из NCI'], 'Вместо инвестиции — сами активы, обязательства и goodwill.')
  .tf('2', 'Share capital S не появляется в консолидированном балансе.', true, 'Показывается только share capital P.')
  .mr('3', 'Что исключается при консолидации? Выберите ВСЕ.', ['Внутригрупповые долги', 'Внутригрупповые продажи', 'URP в запасах', 'Продажи S внешним покупателям'], [0, 1, 2], 'Внешние продажи остаются.')
  .mcq('3', 'Receivables P $60,000 (из них $8,000 — долг S), S $40,000. Consolidated receivables:', ['$92,000', '$100,000', '$84,000', '$52,000'], '60 + 40 − 8 = <b>92,000</b>.')
  .tf('4', 'Если S поменяла дату отчётности, а P нет, консолидация невозможна.', false, 'Делают корректировки или промежуточную отчётность; разница дат не более 3 месяцев.');

G('gw', '234', 'goodwill impairment', ST('Consolidated SOFP: goodwill'), function (r, L) {
  const gw = r.step(50000, 500000, 10000), imp = r.pick([10, 20, 25, 30]), pct = r.pick([60, 70, 75, 80]), fv = L >= 3 && r.chance(0.5);
  const loss = gw * imp / 100, cre = fv ? loss * pct / 100 : loss;
  const ask = r.pick(['ca', 're']);
  const q = 'Goodwill при покупке ' + pct + '% S — ' + M(gw) + '. В конце года он обесценился на ' + imp + '%. NCI оценён ' + (fv ? 'по fair value' : 'как proportionate share') + '. ' + (ask === 'ca' ? 'Какой goodwill показать в балансе?' : 'На сколько impairment уменьшит consolidated retained earnings?');
  const ex = 'Impairment = ' + N(gw) + ' × ' + imp + '% = ' + M(loss) + '. ' + (fv ? 'NCI по fair value → убыток делят: ' + pct + '% в RE группы (' + M(loss * pct / 100) + '), ' + (100 - pct) + '% в NCI.' : 'NCI proportionate → весь impairment на группу.');
  return ask === 'ca' ? mcqNum(r, q, gw - loss, [gw, loss, gw - loss * pct / 100], ex) : mcqNum(r, q, cre, [fv ? loss : loss * pct / 100, gw, loss * (100 - pct) / 100], ex);
}, 2);

G('gw', '34', 'fair value adjustment depreciation', ST('Consolidated SOFP'), function (r, L) {
  const adj = r.step(10000, 200000, 10000), life = r.pick([4, 5, 8, 10]), yrs = r.int(1, Math.min(3, life - 1)), a = r.step(100000, 800000, 10000), b = r.step(50000, 400000, 10000);
  const extra = adj / life * yrs, ppe = a + b + adj - extra;
  if (extra % 1) return null;
  const q = 'PPE на конец года: P — ' + M(a) + ', S — ' + M(b) + '. На дату покупки (' + yrs + ' ' + (yrs === 1 ? 'год' : 'года') + ' назад) оборудование S стоило на ' + M(adj) + ' больше книжной стоимости; оставшийся срок тогда — ' + life + ' лет. Каков consolidated PPE?';
  const ex = CALC([['P + S', a + b], ['+ FV adjustment', adj], ['− Доп. амортизация ' + N(adj) + ' / ' + life + ' × ' + yrs, -extra], { t: 'Consolidated PPE', v: ppe }]);
  return L >= 4 ? numQ(q, ppe, ex) : mcqNum(r, q, ppe, [a + b + adj, a + b, a + b + adj - adj / life], ex);
}, 2);

B2('gw', '1234', 'effect on goodwill', ST('Consolidated SOFP: goodwill'), [
  ['Consideration выросла', 'Goodwill растёт'],
  ['NCI оценён по более высокой fair value', 'Goodwill растёт'],
  ['Выявлен fair value adjustment вверх по земле S', 'Goodwill уменьшается'],
  ['Retained earnings S на дату покупки оказались больше', 'Goodwill уменьшается'],
  ['Post-acquisition прибыль S выросла', 'Не влияет'],
  ['P продала S товары после покупки', 'Не влияет'],
], ['Goodwill растёт', 'Goodwill уменьшается', 'Не влияет'],
(s) => 'Как это влияет на goodwill при покупке?<br><i>' + s + '</i>', null, { n: 3, mr: false, h: 'Goodwill считается один раз — на дату покупки.' });

C('gw', 'more', ST('Consolidated SOFP'))
  .mcq('2', 'Consolidated RE: P $400,000; S сейчас $150,000, при покупке $90,000; P владеет 80%. Итого:', ['$448,000', '$520,000', '$460,000', '$472,000'], '400 + 80% × (150 − 90) = <b>448,000</b>.')
  .tf('2', 'Pre-acquisition прибыль S включается в consolidated retained earnings.', false, 'Она «куплена» и сидит в расчёте goodwill.')
  .mcq('3', 'NCI при покупке $90,000; NCI 25%; post-acq прибыль S $60,000. NCI на конец:', ['$105,000', '$135,000', '$90,000', '$150,000'], '90,000 + 25% × 60,000 = <b>105,000</b>.')
  .mr('4', 'Что увеличивает NCI в консолидированном балансе? Выберите ВСЕ.', ['Post-acquisition прибыль S', 'NCI по fair value выше, чем proportionate', 'Прибыль P', 'Impairment goodwill (метод FV)'], [0, 1], 'Прибыль P к NCI не относится; impairment при FV-методе уменьшает NCI.');

export {};
