// Content pack 2: sales & purchases, provisions, control accounts, bank reconciliations.
'use strict';
import { CALC, JE, M, Mb, N, TA, TMAP, mcqNum, numQ } from '../core.js';
import { B2, C, G, ST, je, jeS, uniq } from './_meta.js';

/* ======================================================================
   SP — Sales, purchases & discounts
   ====================================================================== */
TMAP.sp.theory += `
<h3>Скидки за раннюю оплату (early settlement discounts)</h3>
<p><b>Мы покупатель.</b> Поставщик дал скидку за быструю оплату, и мы ею воспользовались → это доход <b>discounts received</b>: Dr Payables (весь долг) / Cr Bank (сколько заплатили) / Cr Discounts received (скидка).</p>
<p><b>Мы продавец (IFRS 15).</b> Если на дату продажи <b>ожидаем</b>, что покупатель возьмёт скидку, выручку сразу признаём <b>за минусом</b> скидки. Если не ожидаем — признаём полную сумму, а если он всё же взял скидку — уменьшаем revenue.</p>
<p><b>Trade discount</b> (оптовая скидка) вообще не учитывается отдельно: просто пишем покупку или продажу уже по сниженной цене.</p>
`;

G('sp', '1234', 'cost of sales', ST('Sales & purchases'), function (r, L) {
  const oi = r.step(5000, 50000, 500), pu = r.step(50000, 400000, 1000), ci = r.step(5000, 50000, 500), cin = r.step(500, 8000, 100), pr = L >= 2 ? r.step(500, 10000, 100) : 0, cout = r.step(500, 8000, 100);
  const cos = oi + pu + cin - pr - ci;
  const q = 'Opening inventory ' + M(oi) + ', purchases ' + M(pu) + ', carriage inwards ' + M(cin) + ', carriage outwards ' + M(cout) + (pr ? ', purchase returns ' + M(pr) : '') + ', closing inventory ' + M(ci) + '. Какова cost of sales?';
  const ex = CALC([['Opening inventory', oi], ['+ Purchases', pu], ['+ Carriage inwards', cin]].concat(pr ? [['− Purchase returns', -pr]] : []).concat([['− Closing inventory', -ci], { t: 'Cost of sales', v: cos }])) + 'Carriage outwards — это distribution costs, не cost of sales.';
  return L >= 4 ? numQ(q, cos, ex) : mcqNum(r, q, cos, [cos + cout, cos - cin, cos + 2 * pr], ex);
}, 2);

G('sp', '23', 'gross profit with returns', ST('Sales & purchases'), function (r, L) {
  const s = r.step(100000, 600000, 1000), sr = r.step(1000, 20000, 500), oi = r.step(5000, 40000, 500), pu = r.step(50000, Math.floor(s * 0.7 / 1000) * 1000, 1000), pr = r.step(500, 10000, 500), ci = r.step(5000, 40000, 500);
  const gp = (s - sr) - (oi + pu - pr - ci);
  if (gp <= 0) return null;
  return mcqNum(r, 'Sales ' + M(s) + ', sales returns ' + M(sr) + ', opening inventory ' + M(oi) + ', purchases ' + M(pu) + ', purchase returns ' + M(pr) + ', closing inventory ' + M(ci) + '. Какова gross profit?', gp, [gp + sr, gp - pr * 2, s - (oi + pu - ci)], CALC([['Revenue: ' + N(s) + ' − ' + N(sr), s - sr], ['COS: ' + N(oi) + ' + ' + N(pu) + ' − ' + N(pr) + ' − ' + N(ci), -(oi + pu - pr - ci)], { t: 'Gross profit', v: gp }]));
}, 2);

G('sp', '12', 'discount received journal', ST('Sales & purchases'), function (r) {
  const x = r.step(1000, 50000, 100), d = r.pick([2, 3, 5]), disc = x * d / 100, paid = x - disc;
  const ok = je([['Dr', 'Payables', x], ['Cr', 'Bank', paid], ['Cr', 'Discounts received', disc]]);
  return {
    k: 'mcq',
    q: 'Долг поставщику ' + M(x) + '. Поставщик даёт скидку ' + d + '% при оплате в течение 10 дней. Компания заплатила на 7-й день. Проводка?',
    o: [jeS(ok), jeS([['Dr', 'Payables', paid], ['Cr', 'Bank', paid]]), jeS([['Dr', 'Payables', x], ['Dr', 'Discounts received', disc], ['Cr', 'Bank', x + disc]]), jeS([['Dr', 'Payables', x], ['Cr', 'Bank', paid], ['Cr', 'Purchases', disc]])],
    a: 0,
    ex: JE(ok) + 'Долг закрываем полностью, платим меньше, разница — доход discounts received.',
  };
}, 2);

G('sp', '234', 'settlement discount offered (IFRS 15)', ST('Sales & purchases / IFRS 15'), function (r) {
  const x = r.step(1000, 60000, 100), d = r.pick([2, 3, 4, 5]), exp_ = r.chance(0.5);
  const rev = exp_ ? x * (100 - d) / 100 : x;
  return mcqNum(r, 'Компания продала товар в кредит за ' + M(x) + ' и предложила скидку ' + d + '% за оплату в течение 14 дней. На дату продажи компания ' + (exp_ ? '<b>ожидает</b>' : '<b>не ожидает</b>') + ', что покупатель воспользуется скидкой. Какую выручку признать на дату продажи?', rev, [exp_ ? x : x * (100 - d) / 100, x * d / 100, x * (100 + d) / 100],
    exp_ ? 'Скидку ожидаем → revenue сразу за минусом скидки: ' + N(x) + ' × ' + (100 - d) + '% = <b>' + M(rev) + '</b>.' : 'Скидку не ожидаем → признаём полную сумму <b>' + M(x) + '</b>. Если покупатель всё же возьмёт скидку, revenue уменьшат позже.');
}, 2);

G('sp', '12', 'trade discount on purchase', ST('Sales & purchases'), function (r) {
  const lp = r.step(1000, 80000, 100), td = r.pick([5, 10, 15, 20, 25]), net = lp * (100 - td) / 100;
  const ok = je([['Dr', 'Purchases', net], ['Cr', 'Payables', net]]);
  return { k: 'mcq', q: 'Компания (не плательщик sales tax) купила товары в кредит по прайсу ' + M(lp) + ' с trade discount ' + td + '%. Проводка?', o: [jeS(ok), jeS([['Dr', 'Purchases', lp], ['Cr', 'Payables', lp]]), jeS([['Dr', 'Purchases', lp], ['Cr', 'Payables', net], ['Cr', 'Discounts received', lp - net]]), jeS([['Dr', 'Purchases', net], ['Dr', 'Discounts allowed', lp - net], ['Cr', 'Payables', lp]])], a: 0, ex: JE(ok) + 'Trade discount отдельно не записывается — покупка сразу по сниженной цене.' };
}, 2);

B2('sp', '123', 'where does it go', ST('Sales & purchases'), [
  ['Carriage inwards (доставка купленных товаров к нам)', 'Cost of sales'],
  ['Carriage outwards (доставка товаров покупателям)', 'Distribution costs'],
  ['Purchase returns', 'Cost of sales'],
  ['Зарплата продавцов и водителей доставки', 'Distribution costs'],
  ['Аренда офиса бухгалтерии', 'Administrative expenses'],
  ['Зарплата директора и бухгалтеров', 'Administrative expenses'],
  ['Реклама продукции', 'Distribution costs'],
  ['Закупка товаров для перепродажи', 'Cost of sales'],
  ['Аудиторские услуги', 'Administrative expenses'],
], ['Cost of sales', 'Distribution costs', 'Administrative expenses'],
(s) => 'Куда в P&L относится этот расход?<br><i>' + s + '</i>', null, { n: 3, h: 'Всё до склада — cost of sales. Продажа и доставка клиенту — distribution. Офис — admin.' });

C('sp', 'basics', ST('Sales & purchases'))
  .mcq('1', 'Carriage inwards относится к:', ['Cost of sales', 'Distribution costs', 'Administrative expenses', 'Non-current assets'], 'Доставка закупок до нас увеличивает стоимость товара.')
  .mcq('1', 'Sales $90,000, sales returns $4,000. Revenue в P&L:', ['$86,000', '$94,000', '$90,000', '$4,000'], 'Revenue показывают за минусом возвратов.')
  .tf('1', 'Discounts received — это доход.', true, 'Скидка от поставщика за раннюю оплату — other income.')
  .tf('1', 'Trade discount записывается в отдельный счёт расходов.', false, 'Trade discount просто уменьшает цену, отдельной записи нет.')
  .mcq('2', 'Opening inventory $8,000, purchases $50,000, purchase returns $2,000, closing inventory $10,000. COS:', ['$46,000', '$50,000', '$48,000', '$42,000'], '8,000 + 50,000 − 2,000 − 10,000 = <b>46,000</b>.')
  .mr('2', 'Что входит в cost of sales? Выберите ВСЕ.', ['Opening inventory', 'Carriage inwards', 'Carriage outwards', 'Purchase returns (с минусом)'], [0, 1, 3], 'Carriage outwards — distribution costs.')
  .mcq('3', 'Продажа $20,000, скидка 5% за раннюю оплату; компания ожидает, что покупатель её возьмёт. Revenue:', ['$19,000', '$20,000', '$21,000', '$1,000'], 'По IFRS 15 ожидаемая скидка сразу уменьшает выручку: <b>19,000</b>.')
  .tf('3', 'Если покупатель неожиданно воспользовался скидкой, которую компания не ожидала, разницу показывают как расход discounts allowed в admin expenses.', false, 'По IFRS 15 уменьшают revenue.')
  .mcq('4', 'Gross profit $60,000. Позже выяснилось, что carriage outwards $3,000 ошибочно включён в cost of sales. Исправленная gross profit:', ['$63,000', '$57,000', '$60,000', '$66,000'], 'Убираем 3,000 из COS → GP растёт до <b>63,000</b>. Net profit не меняется.');

/* ======================================================================
   PROV — Provisions & contingencies (IAS 37)
   ====================================================================== */
TMAP.prov.theory += `
<h3>Простая табличка решений IAS 37</h3>
<p><b>Обязательства:</b> probable (вероятно, &gt;50%) и можно оценить → <b>provision</b>. Possible (возможно) → <b>раскрыть</b> contingent liability в примечаниях. Remote (маловероятно) → <b>ничего</b>.</p>
<p><b>Активы:</b> virtually certain (почти наверняка) → это уже обычный <b>актив</b>. Probable → <b>раскрыть</b> contingent asset. Possible или remote → <b>ничего</b>.</p>
<p><b>Сумма провизии</b> — best estimate. Для много похожих случаев (гарантия на тысячи кондиционеров) — <b>expected value</b>: сумма «вероятность × стоимость». Для одного случая (один судебный иск) — <b>most likely outcome</b>.</p>
<p>В P&L идёт <b>изменение</b> провизии. Когда реально платим — Dr Provision / Cr Bank, расход не возникает.</p>
`;

B2('prov', '1234', 'recognise / disclose / nothing', ST('Provisions & contingencies (IAS 37)'), [
  ['Компания вероятно (70%) проиграет суд, сумму можно надёжно оценить', 'Признать provision'],
  ['Возможно (30%) компании придётся заплатить штраф', 'Раскрыть в примечаниях'],
  ['Шанс проиграть иск ничтожно мал (remote)', 'Ничего не делать'],
  ['Компания почти наверняка (virtually certain) получит компенсацию от страховой', 'Признать актив'],
  ['Компания вероятно выиграет иск против поставщика (probable gain)', 'Раскрыть в примечаниях'],
  ['Компания возможно получит компенсацию (possible gain)', 'Ничего не делать'],
  ['Гарантийный ремонт: по опыту часть проданных товаров вернут, стоимость оценена', 'Признать provision'],
  ['Совет директоров решил провести реструктуризацию, но никому не объявил', 'Ничего не делать'],
], ['Признать provision', 'Раскрыть в примечаниях', 'Ничего не делать', 'Признать актив'],
(s) => 'Как отразить по IAS 37?<br><i>' + s + '</i>', null, { n: 4, h: 'Обязательство: probable → provision, possible → disclose. Актив: virtually certain → актив, probable → disclose.' });

G('prov', '234', 'warranty expected value', ST('Provisions & contingencies (IAS 37)'), function (r, L) {
  const units = r.step(1000, 20000, 500), pmin = r.pick([5, 10, 15, 20]), pmaj = r.pick([1, 2, 3, 5]), cmin = r.step(20, 200, 10), cmaj = r.step(200, 1500, 50);
  const ev = units * pmin / 100 * cmin + units * pmaj / 100 * cmaj;
  const q = 'Завод продал ' + N(units) + ' кондиционеров с гарантией 1 год. По опыту: ' + pmin + '% потребуют мелкого ремонта (по ' + M(cmin) + '), ' + pmaj + '% — крупного (по ' + M(cmaj) + '), остальные — без ремонта. Какую provision признать?';
  const ex = CALC([[N(units) + ' × ' + pmin + '% × ' + N(cmin), units * pmin / 100 * cmin], [N(units) + ' × ' + pmaj + '% × ' + N(cmaj), units * pmaj / 100 * cmaj], { t: 'Expected value', v: ev }]) + 'Много похожих случаев → expected value.';
  return L >= 4 ? numQ(q, ev, ex) : mcqNum(r, q, ev, [units * (pmin + pmaj) / 100 * cmaj, units * cmin + units * cmaj, units * pmin / 100 * cmin], ex);
}, 2);

G('prov', '234', 'provision movement', ST('Provisions & contingencies (IAS 37)'), function (r, L) {
  const op = r.step(5000, 60000, 500), used = r.step(1000, Math.max(1500, op - 1000), 500), cl = r.step(5000, 70000, 500);
  const ch = cl - (op - used);
  const q = 'Provision на гарантийный ремонт на начало года ' + M(op) + '. За год фактические ремонты на ' + M(used) + ' оплачены и списаны за счёт провизии. На конец года нужна provision ' + M(cl) + '. Какая сумма попадёт в P&L (расход; доход — в скобках)?';
  const ex = TA('Provision', [['Bank (ремонты)', used], ['Balance c/d', cl]], [['Balance b/d', op], ['P&L (баланс.)', ch]]);
  return L >= 4 ? numQ(q, ch, ex) : mcqNum(r, q, ch, [cl - op, cl - op - used, cl], ex, Mb);
}, 2);

G('prov', '12', 'provision journals', ST('Provisions & contingencies (IAS 37)'), function (r) {
  const a = r.step(2000, 50000, 500), b = r.step(2000, 50000, 500);
  if (a === b) return null;
  const up = b > a, d = Math.abs(b - a);
  const ok = je(up ? [['Dr', 'Expense (P&L)', d], ['Cr', 'Provision', d]] : [['Dr', 'Provision', d], ['Cr', 'Expense (P&L)', d]]);
  return { k: 'mcq', q: 'Provision по судебному иску на начало года ' + M(a) + ', по новой оценке на конец года нужно ' + M(b) + '. Проводка?', o: [jeS(ok), jeS(up ? [['Dr', 'Provision', d], ['Cr', 'Expense (P&L)', d]] : [['Dr', 'Expense (P&L)', d], ['Cr', 'Provision', d]]), jeS([['Dr', 'Expense (P&L)', b], ['Cr', 'Provision', b]]), jeS([['Dr', 'Provision', d], ['Cr', 'Bank', d]])], a: 0, ex: JE(ok) + 'В P&L — только изменение провизии.' };
}, 2);

G('prov', '34', 'single obligation most likely', ST('Provisions & contingencies (IAS 37)'), function (r) {
  const a1 = r.step(10000, 100000, 1000), a2 = a1 + r.step(10000, 100000, 1000), p1 = r.pick([55, 60, 65, 70, 75]), p2 = 100 - p1;
  const ev = (a1 * p1 + a2 * p2) / 100;
  return mcqNum(r, 'Против компании <b>один</b> судебный иск. Юристы: вероятность заплатить ' + M(a1) + ' — ' + p1 + '%, заплатить ' + M(a2) + ' — ' + p2 + '%. Какую provision признать?', a1, [ev, a2, a1 * p1 / 100], 'Один случай → <b>most likely outcome</b>: ' + M(a1) + ' (' + p1 + '%). Expected value (' + M(ev) + ') используют для большого числа похожих случаев.');
}, 2);

C('prov', 'basics', ST('Provisions & contingencies (IAS 37)'))
  .mcq('1', 'Provision — это:', ['Обязательство с неопределённым сроком или суммой', 'Резерв из нераспределённой прибыли', 'Любой будущий расход', 'Актив'], 'IAS 37: liability of uncertain timing or amount.')
  .mcq('1', 'Contingent liability при possible оттоке ресурсов:', ['Раскрывается в примечаниях', 'Признаётся в балансе', 'Не отражается никак', 'Признаётся как расход'], 'Possible → disclose.')
  .tf('1', 'Будущие операционные убытки можно признать как provision.', false, 'Нет present obligation в результате past event.')
  .mcq('2', 'Contingent asset, получение которого probable:', ['Раскрывается в примечаниях', 'Признаётся как актив', 'Не раскрывается', 'Признаётся как доход'], 'Актив признаётся только когда virtually certain.')
  .mr('2', 'Какие условия нужны для признания provision? Выберите ВСЕ.', ['Present obligation из past event', 'Probable отток ресурсов', 'Надёжная оценка суммы', 'Решение совета директоров'], [0, 1, 2], 'Решение без объявления — не обязательство.')
  .tf('2', 'Constructive obligation может возникнуть из сложившейся практики компании.', true, 'Например, политика возврата денег, о которой знают покупатели.')
  .mcq('3', 'Provision на начало $20,000, использовано $8,000, на конец нужно $25,000. Расход в P&L:', ['$13,000', '$5,000', '$25,000', '$33,000'], '25,000 − (20,000 − 8,000) = <b>13,000</b>.')
  .mcq('3', '1,000 товаров: 10% — ремонт по $50, 2% — замена по $400. Provision:', ['$13,000', '$45,000', '$5,000', '$450,000'], '100 × 50 + 20 × 400 = 5,000 + 8,000 = <b>13,000</b>.')
  .tf('4', 'Если оплата по провизии почти наверняка будет возмещена страховой, возмещение вычитают из провизии в балансе.', false, 'Возмещение признают отдельным активом (если virtually certain); провизию не уменьшают. В P&L допускается показать нетто.');

/* ======================================================================
   CTL — Control accounts & reconciliations
   ====================================================================== */
TMAP.ctl.theory += `
<h3>Какая ошибка где сидит</h3>
<p>Control account строится из <b>итогов</b> day books. Список балансов (list of balances) — из <b>отдельных</b> записей в личные счета.</p>
<p>Итог day book посчитан неверно (undercast/overcast) → ошибка <b>только в control account</b>. Счёт не разнесён в личный счёт покупателя или сальдо пропущено в списке → <b>только в списке</b>. Счёт разнесён не тому покупателю → итоги обоих верны, ничего исправлять в сверке не нужно.</p>
<p><b>Contra</b> (взаимозачёт с тем, кто и покупатель, и поставщик): Dr Payables control / Cr Receivables control.</p>
<p><b>Supplier statement reconciliation</b>: сверяем выписку поставщика с нашим счётом. Разница часто из-за денег «в пути» и счетов, которые мы ещё не получили.</p>
`;

B2('ctl', '234', 'where is the error', ST('Control accounts'), [
  ['Итог sales day book занижен (undercast)', 'Только control account'],
  ['Счёт покупателю не разнесён в его личный счёт, но включён в итог day book', 'Только список балансов'],
  ['Сальдо одного покупателя не попало в список балансов', 'Только список балансов'],
  ['Счёт разнесён в личный счёт не того покупателя', 'Ни то, ни другое'],
  ['Contra с поставщиком не отражена в control account', 'Только control account'],
  ['Списание безнадёжного долга не отражено в control account', 'Только control account'],
  ['Кредитовое сальдо покупателя записано в списке как дебетовое', 'Только список балансов'],
  ['Счёт вообще не записан в day book', 'Ни то, ни другое'],
], ['Только control account', 'Только список балансов', 'Ни то, ни другое'],
(s) => 'Что надо исправлять при сверке receivables control account со списком балансов?<br><i>' + s + '</i>', null, { n: 3, h: 'Итоги day books → control. Отдельные записи → список.' });

G('ctl', '34', 'control vs list reconciliation', ST('Control accounts'), function (r, L) {
  const T = r.step(50000, 400000, 100), u = r.step(100, 5000, 100), c = r.step(100, 5000, 100), o = r.step(100, 5000, 100), k = r.step(100, 3000, 100);
  const ctrl = T - u - c, list = T - o + 2 * k;
  const q = 'Receivables control account показывает ' + M(ctrl) + ', а список балансов — ' + M(list) + '. Найдены ошибки:<br>1) итог sales day book занижен на ' + M(u) + ';<br>2) в control account ошибочно записан contra ' + M(c) + ', которого не было (запись надо сторнировать);<br>3) сальдо покупателя ' + M(o) + ' пропущено в списке;<br>4) кредитовое сальдо ' + M(k) + ' включено в список как дебетовое.<br>Какое верное сальдо receivables?';
  const ex = CALC([['Control account', ctrl], ['+ Undercast', u], ['+ Сторно ошибочного contra', c], { t: 'Исправленный control', v: T }]) + CALC([['Список балансов', list], ['+ Пропущенное сальдо', o], ['− 2 × ' + N(k) + ' (кредитовое как дебетовое)', -2 * k], { t: 'Исправленный список', v: T }]) + 'Обе суммы сошлись — значит ошибки найдены все.';
  return L >= 4 ? numQ(q, T, ex) : mcqNum(r, q, T, [ctrl + u - c, list + o - k, T + 2 * k], ex);
}, 2);

G('ctl', '234', 'supplier statement reconciliation', ST('Control accounts'), function (r) {
  const P = r.step(5000, 60000, 100), pit = r.step(500, 10000, 100), inv = r.step(300, 8000, 100);
  const S = P + pit + inv;
  return mcqNum(r, 'Наш счёт поставщика в payables ledger — ' + M(P) + ' Cr. В выписке поставщика — ' + M(S) + '. Разница: наш платёж ' + M(pit) + ' поставщик ещё не получил, и счёт поставщика на ' + M(inv) + ' мы забыли записать. Каков правильный долг поставщику в наших книгах?', P + inv, [S, P, P + pit], CALC([['Наш счёт', P], ['+ Незаписанный счёт поставщика (наша ошибка)', inv], { t: 'Правильный долг', v: P + inv }]) + 'Платёж в пути — это timing difference у поставщика, наши книги здесь верны.');
}, 2);

G('ctl', '12', 'contra journal', ST('Control accounts'), function (r) {
  const a = r.step(500, 20000, 100), b = r.step(500, 20000, 100), x = Math.min(a, b);
  const ok = je([['Dr', 'Payables control', x], ['Cr', 'Receivables control', x]]);
  return { k: 'mcq', q: 'Фирма X — и наш покупатель (должна нам ' + M(a) + '), и поставщик (мы должны ей ' + M(b) + '). Решили сделать максимальный взаимозачёт (contra). Проводка?', o: uniq([jeS(ok), jeS([['Dr', 'Receivables control', x], ['Cr', 'Payables control', x]]), jeS([['Dr', 'Payables control', Math.max(a, b)], ['Cr', 'Receivables control', Math.max(a, b)]]), jeS([['Dr', 'Bank', x], ['Cr', 'Receivables control', x]])]), a: 0, ex: JE(ok) + 'Зачесть можно только меньшую сумму — ' + M(x) + '. Уменьшаем и долг нам, и наш долг.' };
}, 2);

C('ctl', 'basics', ST('Control accounts'))
  .mcq('1', 'Откуда берутся записи в receivables control account?', ['Из итогов books of prime entry', 'Из каждого счёта покупателя отдельно', 'Из bank statement', 'Из trial balance'], 'Control account — итоговый счёт.')
  .tf('1', 'Contra уменьшает и receivables control, и payables control.', true, 'Dr Payables control / Cr Receivables control.')
  .mcq('2', 'Purchase day book переписан (overcast) на $900. Исправление:', ['Dr Payables control / Cr Purchases $900', 'Dr Purchases / Cr Payables control $900', 'Только исправить список балансов', 'Dr Suspense / Cr Purchases $900'], 'Payables control и purchases завышены на 900 — уменьшаем оба.')
  .mr('2', 'Какие записи идут в КРЕДИТ receivables control? Выберите ВСЕ.', ['Деньги от покупателей', 'Discounts allowed', 'Sales returns', 'Dishonoured cheque'], [0, 1, 2], 'Возвращённый банком чек покупателя снова увеличивает его долг → дебет.')
  .mcq('3', 'Control $48,500, список $47,900. Сальдо $600 пропущено в списке. После исправления:', ['Оба $48,500', 'Оба $47,900', 'Control $47,900, список $48,500', 'Нужна suspense'], '47,900 + 600 = 48,500 — совпало.')
  .tf('4', 'Если счёт поставщика вообще не был записан в purchase day book, сверка control account со списком балансов это покажет.', false, 'Ошибки нет ни в итоге, ни в списке — обе стороны одинаково занижены. Поможет supplier statement.');

/* ======================================================================
   BANK — Bank reconciliations
   ====================================================================== */
TMAP.bank.theory += `
<h3>Два вопроса, которые экономят время</h3>
<p>Для каждого пункта спроси: <b>«Банк уже знает, а мы нет?»</b> (bank charges, direct debit, dishonoured cheque, проценты, наша ошибка в cash book) → <b>исправляем cash book</b>. <b>«Мы уже знаем, а банк ещё нет?»</b> (unpresented cheques, outstanding lodgements) → это <b>timing difference</b>, идёт в сверку, cash book не трогаем.</p>
<p>Сверка: <b>Balance per bank statement − unpresented cheques + outstanding lodgements ± ошибки банка = исправленный cash book</b>.</p>
<p>Овердрафт в выписке банка выглядит как <b>дебетовое</b> сальдо (для банка ты должник), а в cash book — как кредитовое. В балансе — current liability.</p>
`;

B2('bank', '123', 'adjust cash book or reconcile', ST('Bank reconciliations'), [
  ['Bank charges, которых нет в cash book', 'Исправить cash book'],
  ['Direct debit за аренду, не записанный в cash book', 'Исправить cash book'],
  ['Чек покупателя вернулся неоплаченным (dishonoured)', 'Исправить cash book'],
  ['Проценты, начисленные банком на остаток', 'Исправить cash book'],
  ['Ошибка в cash book: чек записан как 1,350 вместо 1,530', 'Исправить cash book'],
  ['Чек поставщику выписан, но ещё не предъявлен в банк (unpresented)', 'Пункт сверки'],
  ['Деньги внесены в последний день года, банк зачислил после (outstanding lodgement)', 'Пункт сверки'],
  ['Банк по ошибке списал чужой платёж', 'Пункт сверки'],
], ['Исправить cash book', 'Пункт сверки'],
(s) => 'Что делать с этим пунктом?<br><i>' + s + '</i>', null, { n: 2, h: 'Банк знает, а мы нет → cash book. Мы знаем, а банк нет → сверка.' });

G('bank', '234', 'corrected cash book with errors', ST('Bank reconciliations'), function (r, L) {
  const cb = r.step(-20000, 40000, 100), ch = r.step(20, 500, 10), dd = r.step(200, 5000, 100), dis = r.step(200, 4000, 100), int_ = r.step(10, 300, 10);
  const d1 = r.int(1, 9), d2 = r.int(0, 9);
  if (d1 === d2) return null;
  const right = 1000 * d1 + 100 * d2 + r.step(0, 90, 10), wrong = 1000 * d2 + 100 * d1 + (right % 100);
  if (wrong <= 0) return null;
  const err = wrong - right; // cheque payment recorded as wrong instead of right
  const cor = cb - ch - dd - dis + int_ + err;
  const q = 'Cash book показывает ' + (cb >= 0 ? 'дебетовое сальдо ' + M(cb) : 'овердрафт ' + M(-cb)) + '. Выписка банка показывает: bank charges ' + M(ch) + ', direct debit ' + M(dd) + ', dishonoured cheque покупателя ' + M(dis) + ', проценты полученные ' + M(int_) + ' — ничего из этого нет в cash book. Кроме того, чек поставщику на ' + M(right) + ' записан в cash book как ' + M(wrong) + '. Каково исправленное сальдо cash book (овердрафт — в скобках)?';
  const ex = CALC([['Cash book', cb], ['− Bank charges', -ch], ['− Direct debit', -dd], ['− Dishonoured cheque', -dis], ['+ Проценты', int_], [err > 0 ? '+ Чек записан с завышением' : '− Чек записан с занижением', err], { t: 'Исправленный cash book', v: cor }]) + 'Transposition error (перестановка цифр) всегда даёт разницу, кратную 9.';
  return L >= 4 ? numQ(q, cor, ex) : mcqNum(r, q, cor, [cor - 2 * err, cb - ch - dd + dis + int_ + err, cor - 2 * int_], ex, Mb);
}, 3);

G('bank', '1234', 'balance per bank statement', ST('Bank reconciliations'), function (r, L) {
  const cor = r.step(-15000, 50000, 100), up = r.step(500, 15000, 100), ol = r.step(500, 15000, 100), be = L >= 3 ? r.step(100, 3000, 100) : 0;
  const bs = cor + up - ol + be; // bank error: bank wrongly deducted be → statement lower... sign handled below
  const bsAdj = cor + up - ol - be;
  const q = 'Исправленный cash book — ' + Mb(cor) + ' (скобки = овердрафт). Unpresented cheques ' + M(up) + ', outstanding lodgements ' + M(ol) + '.' + (be ? ' Банк по ошибке списал с нашего счёта ' + M(be) + ' (платёж другой компании).' : '') + ' Какое сальдо должно быть в выписке банка (овердрафт — в скобках)?';
  const ex = CALC([['Исправленный cash book', cor], ['+ Unpresented cheques', up], ['− Outstanding lodgements', -ol]].concat(be ? [['− Ошибочное списание банком', -be]] : []).concat([{ t: 'Bank statement', v: bsAdj }])) + 'Банк ещё не списал выписанные чеки (у банка денег больше) и ещё не зачислил наши взносы (меньше).';
  return L >= 4 ? numQ(q, bsAdj, ex) : mcqNum(r, q, bsAdj, [cor - up + ol - be, be ? bs : cor + up + ol, cor - up - ol], ex, Mb);
}, 2);

G('bank', '23', 'SOFP presentation of bank', ST('Bank reconciliations'), function (r) {
  const bs = r.step(-30000, 30000, 100), up = r.step(500, 15000, 100), ol = r.step(500, 15000, 100);
  const cor = bs - up + ol;
  if (cor === 0) return null;
  const lab = (x) => x > 0 ? 'Current assets: cash ' + M(x) : 'Current liabilities: overdraft ' + M(-x);
  return { k: 'mcq', q: 'Выписка банка: ' + (bs >= 0 ? 'остаток ' + M(bs) : 'овердрафт ' + M(-bs)) + '. Unpresented cheques ' + M(up) + ', outstanding lodgements ' + M(ol) + '. Все прочие пункты уже в cash book. Как показать банк в балансе?', o: uniq([lab(cor), lab(-cor), lab(bs), lab(bs + up - ol)]), a: 0, ex: CALC([['Bank statement', bs], ['− Unpresented cheques', -up], ['+ Outstanding lodgements', ol], { t: 'Сальдо для баланса', v: cor }]) + 'В баланс идёт исправленный cash book, а не выписка.' };
}, 2);

C('bank', 'basics', ST('Bank reconciliations'))
  .mcq('1', 'Unpresented cheque — это:', ['Чек, выписанный нами, но ещё не списанный банком', 'Чек покупателя, который вернулся', 'Чек, который мы ещё не выписали', 'Ошибка банка'], 'Timing difference: мы записали, банк ещё нет.')
  .mcq('1', 'Bank charges $45 есть в выписке, но нет в cash book. Действие:', ['Уменьшить cash book на $45', 'Добавить $45 в сверку', 'Увеличить cash book на $45', 'Ничего'], 'Банк знает, мы нет → исправляем cash book.')
  .tf('1', 'Дебетовое сальдо в выписке банка означает овердрафт.', true, 'Для банка ты должник — у него это дебет.')
  .mcq('2', 'Cash book $5,000 Dr. Не записаны: direct debit $600 и проценты полученные $50. Исправленный cash book:', ['$4,450', '$5,550', '$4,350', '$5,650'], '5,000 − 600 + 50 = <b>4,450</b>.')
  .mr('2', 'Что уменьшает сальдо cash book при исправлении? Выберите ВСЕ.', ['Bank charges', 'Dishonoured cheque', 'Direct debit', 'Unpresented cheque'], [0, 1, 2], 'Unpresented cheque уже записан в cash book — это пункт сверки.')
  .mcq('3', 'Исправленный cash book $8,000. Unpresented cheques $3,000, outstanding lodgements $1,200. Сальдо в выписке:', ['$9,800', '$6,200', '$12,200', '$4,200'], '8,000 + 3,000 − 1,200 = <b>9,800</b>.')
  .tf('3', 'Чек на $2,370 записан в cash book как $2,730. Разница $360 делится на 9 — признак transposition error.', true, 'Перестановка цифр всегда даёт разницу, кратную 9.')
  .mcq('4', 'Выписка: овердрафт $2,000. Unpresented cheques $5,000, outstanding lodgements $4,500. Банк в балансе:', ['Overdraft $2,500 в current liabilities', 'Cash $2,500 в current assets', 'Overdraft $2,000', 'Overdraft $11,500'], '−2,000 − 5,000 + 4,500 = −2,500 → overdraft <b>2,500</b>.');

export {};
