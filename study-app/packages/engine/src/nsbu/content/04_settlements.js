// Area C: receivables and advances, payables and loans, payroll, VAT and profit tax, foreign currency
// (NAS 22), leases (NAS 6), government assistance (NAS 10). Rates are given in each question.
import { TH, Q, TFS, GN, LS, GL, FM, HC, t3, opts, S } from '../kit.js';
import { E, JB, CB } from './_h.js';

const fmtS = (n) => S(n);

/* ============================ recv ============================ */
TH('recv', t3(
`<h3>Дебиторская задолженность</h3><p>Суммы, которые организации должны покупатели, работники, бюджет и другие лица. Учитывается на счетах <b>4000–4900</b>:</p><ul><li>4010 — счета к получению от покупателей и заказчиков;</li><li>4100 — от обособленных подразделений и дочерних обществ;</li><li>4200 — авансы работникам (4220 — под отчёт на командировки и хозрасходы);</li><li>4300 — авансы, выданные поставщикам и подрядчикам;</li><li>4400 — авансовые платежи по налогам (в т.ч. 4410 — НДС к зачёту);</li><li>4600 — задолженность учредителей по вкладам в уставный капитал;</li><li>4700 — прочая задолженность персонала (4730 — возмещение материального ущерба);</li><li>4800 — прочие дебиторы (4820 — дивиденды к получению, 4830 — проценты к получению);</li><li>4900 — резерв по сомнительным долгам (контрактивный).</li></ul>
<h3>Сомнительные долги</h3><p>Долг, не погашенный в срок и не обеспеченный гарантиями, признаётся сомнительным. Создание резерва: Дт 9430 Кт 4910. Списание безнадёжного долга за счёт резерва: Дт 4910 Кт 4010, затем долг учитывается за балансом на счёте <b>007</b> (чтобы следить за возможностью взыскания). Если долг потом оплачен — Дт 5110 Кт 9390.</p>
<h3>Авансы</h3><p>Выданный поставщику аванс — <b>актив</b> (Дт 4310 Кт 5110); при получении товара он зачитывается: Дт 6010 Кт 4310. В балансе аванс выданный показывается отдельно и не сворачивается с кредиторкой.</p>`,
`<h3>Debitorlik qarzlari</h3><p>Tashkilotga xaridorlar, xodimlar, byudjet va boshqa shaxslar qarzdor bo‘lgan summalar. <b>4000–4900</b> hisobvaraqlarida hisobga olinadi:</p><ul><li>4010 — xaridor va buyurtmachilardan olinadigan schyotlar;</li><li>4100 — alohida bo‘linmalar va sho‘ba jamiyatlardan;</li><li>4200 — xodimlarga bo‘naklar (4220 — xizmat safari va xo‘jalik xarajatlari uchun hisobdor);</li><li>4300 — yetkazib beruvchi va pudratchilarga berilgan bo‘naklar;</li><li>4400 — soliqlar bo‘yicha bo‘nak to‘lovlari (shu jumladan 4410 — hisobga olinadigan QQS);</li><li>4600 — ta’sischilarning ustav kapitaliga ulushlar bo‘yicha qarzi;</li><li>4700 — xodimlarning boshqa qarzlari (4730 — moddiy zararni qoplash);</li><li>4800 — boshqa debitorlar (4820 — olinadigan dividendlar, 4830 — olinadigan foizlar);</li><li>4900 — shubhali qarzlar bo‘yicha rezerv (kontraktiv).</li></ul>
<h3>Shubhali qarzlar</h3><p>Muddatida to‘lanmagan va kafolat bilan ta’minlanmagan qarz shubhali deb tan olinadi. Rezerv yaratish: Dt 9430 Kt 4910. Umidsiz qarzni rezerv hisobidan hisobdan chiqarish: Dt 4910 Kt 4010, so‘ng qarz undirish imkoniyatini kuzatish uchun balansdan tashqari <b>007</b> hisobvarag‘ida hisobga olinadi. Keyin qarz to‘lansa — Dt 5110 Kt 9390.</p>
<h3>Bo‘naklar</h3><p>Yetkazib beruvchiga berilgan bo‘nak — <b>aktiv</b> (Dt 4310 Kt 5110); tovar olinganda hisobga olinadi: Dt 6010 Kt 4310. Balansda berilgan bo‘nak alohida ko‘rsatiladi va kreditorlik bilan yig‘ilmaydi.</p>`,
`<h3>Receivables</h3><p>Amounts owed to the entity by customers, staff, the budget and others, kept in accounts <b>4000–4900</b>:</p><ul><li>4010 — trade receivables from customers;</li><li>4100 — from branches and subsidiaries;</li><li>4200 — advances to staff (4220 — travel and expense advances);</li><li>4300 — advances paid to suppliers and contractors;</li><li>4400 — tax prepayments (incl. 4410 — recoverable VAT);</li><li>4600 — founders’ unpaid capital;</li><li>4700 — other staff debts (4730 — compensation for losses);</li><li>4800 — other debtors (4820 dividends receivable, 4830 interest receivable);</li><li>4900 — allowance for doubtful debts (contra-asset).</li></ul>
<h3>Doubtful debts</h3><p>A debt not paid on time and not secured is doubtful. Creating the allowance: Dr 9430 Cr 4910. Writing off a bad debt against it: Dr 4910 Cr 4010; the debt is then tracked off-balance in account <b>007</b> in case it can still be collected. If it is paid later: Dr 5110 Cr 9390.</p>
<h3>Advances</h3><p>An advance paid to a supplier is an <b>asset</b> (Dr 4310 Cr 5110); when the goods arrive it is set off: Dr 6010 Cr 4310. In the balance sheet advances paid are shown separately, not netted against payables.</p>`),
t3('4010 покупатели, 4310 авансы выданные, 4410 НДС к зачёту; резерв 4910 (Дт 9430), списание — за баланс на 007.', '4010 xaridorlar, 4310 berilgan bo‘naklar, 4410 hisobga olinadigan QQS; rezerv 4910 (Dt 9430), hisobdan chiqarish — balansdan tashqari 007 ga.', '4010 customers, 4310 advances paid, 4410 recoverable VAT; allowance 4910 (Dr 9430), write-offs tracked in 007.'));
JB('recv', 'entries', [
  [t3('Отгружена продукция покупателю (выручка без НДС)', 'Xaridorga mahsulot jo‘natildi (QQSsiz tushum)', 'Goods shipped to a customer (revenue excl. VAT)'), '4010', '9010'],
  [t3('Начислен НДС по отгрузке покупателю', 'Xaridorga jo‘natish bo‘yicha QQS hisoblandi', 'Output VAT on a sale'), '4010', '6410'],
  [t3('Создан резерв по сомнительным долгам', 'Shubhali qarzlar bo‘yicha rezerv yaratildi', 'Doubtful debt allowance created'), '9430', '4910'],
  [t3('Списан безнадёжный долг за счёт резерва', 'Umidsiz qarz rezerv hisobidan hisobdan chiqarildi', 'Bad debt written off against the allowance'), '4910', '4010'],
  [t3('Перечислен аванс поставщику', 'Yetkazib beruvchiga bo‘nak o‘tkazildi', 'Advance paid to a supplier'), '4310', '5110'],
  [t3('Зачтён выданный аванс при получении товаров', 'Tovarlar olinganda berilgan bo‘nak hisobga olindi', 'Advance set off when goods arrive'), '6010', '4310'],
  [t3('Отражена задолженность учредителей по вкладам в уставный капитал', 'Ta’sischilarning ustav kapitaliga ulushlar bo‘yicha qarzi aks ettirildi', 'Founders’ capital subscribed but unpaid'), '4610', '8330'],
  [t3('Утверждён авансовый отчёт: командировочные расходы администрации', 'Avans hisoboti tasdiqlandi: ma’muriyat safar xarajatlari', 'Expense report approved: head-office travel'), '9420', '4220'],
], '1234', 2);
GN('recv', '234', 'allowance', (r) => {
  const debts = [[r.step(10, 80, 1) * 1000, 5], [r.step(5, 50, 1) * 1000, 30], [r.step(2, 30, 1) * 1000, 70]], allow = debts.reduce((s, [d, p]) => s + d * p / 100, 0), open = r.step(0, Math.round(allow / 1000), 1) * 1000, charge = allow - open;
  const lines = (lbl) => debts.map(([d, p], i) => lbl[i] + ': ' + S(d) + ' (' + p + '%)').join('; ');
  return { k: 'mcq', q: t3('Дебиторка по срокам: ' + lines(['до 90 дней', '90–180 дней', 'более 180 дней']) + '. В скобках — процент вероятной безнадёжности. Остаток резерва 4910 на начало ' + S(open) + '. Сумма доначисления резерва (Дт 9430), тыс. сум?', 'Muddatlar bo‘yicha debitorlik: ' + lines(['90 kungacha', '90–180 kun', '180 kundan ortiq']) + '. Qavsda — umidsizlik ehtimoli foizi. 4910 rezervi boshlang‘ich qoldig‘i ' + S(open) + '. Rezervni qo‘shimcha hisoblash summasi (Dt 9430), ming so‘m?', 'Receivables by age: ' + lines(['under 90 days', '90–180 days', 'over 180 days']) + '. The % is the expected loss. Opening allowance 4910 is ' + S(open) + '. Additional charge (Dr 9430), thousand sum?'),
    o: opts(r, charge, [allow, allow + open, charge + 1000 * r.int(2, 6)], (x) => S(Math.round(x))), ex: t3('Нужный резерв ' + S(allow) + ' − остаток ' + S(open) + ' = ' + S(charge) + '.', 'Kerakli rezerv ' + S(allow) + ' − qoldiq ' + S(open) + ' = ' + S(charge) + '.', 'Required ' + S(allow) + ' − opening ' + S(open) + ' = ' + S(charge) + '.') };
}, 2);
Q('recv', 'rules')
  .mcq('1', ['На каком счёте учитываются авансы, выданные поставщикам?', ['4300', '6300', '4010', '6010'], '4300 — авансы выданные (актив); 6300 — авансы полученные (обязательство).'],
    ['Yetkazib beruvchilarga berilgan bo‘naklar qaysi hisobvaraqda hisobga olinadi?', ['4300', '6300', '4010', '6010'], '4300 — berilgan bo‘naklar (aktiv); 6300 — olingan bo‘naklar (majburiyat).'],
    ['Which account holds advances paid to suppliers?', ['4300', '6300', '4010', '6010'], '4300 advances paid (asset); 6300 advances received (liability).'])
  .mcq('2', ['После списания безнадёжного долга за счёт резерва он учитывается…', ['за балансом на счёте 007', 'на счёте 9430 до конца года', 'на счёте 8710', 'нигде'], 'На 007 следят за возможностью взыскания.'],
    ['Umidsiz qarz rezerv hisobidan chiqarilgandan keyin u qayerda hisobga olinadi…', ['balansdan tashqari 007 hisobvarag‘ida', 'yil oxirigacha 9430 hisobvarag‘ida', '8710 hisobvarag‘ida', 'hech qayerda'], '007 da undirish imkoniyati kuzatiladi.'],
    ['After a bad debt is written off against the allowance it is tracked…', ['off-balance in account 007', 'in 9430 until year end', 'in 8710', 'nowhere'], 'Account 007 tracks whether it can still be collected.'])
  .mcq('3', ['Ранее списанный долг 6 000 неожиданно оплачен покупателем. Проводка?', [E('5110', '9390').ru, E('5110', '4010').ru, E('5110', '4910').ru, E('4010', '9010').ru], 'Это прочий доход; одновременно сумма списывается с забалансового 007.'],
    ['Ilgari hisobdan chiqarilgan 6 000 qarz xaridor tomonidan kutilmaganda to‘landi. Yozuv?', [E('5110', '9390').uz, E('5110', '4010').uz, E('5110', '4910').uz, E('4010', '9010').uz], 'Bu boshqa daromad; bir vaqtda summa balansdan tashqari 007 dan chiqariladi.'],
    ['A debt of 6,000 written off earlier is paid by the customer. Entry?', [E('5110', '9390').en, E('5110', '4010').en, E('5110', '4910').en, E('4010', '9010').en], 'It is other income; the amount also leaves off-balance account 007.']);
TFS('recv', 'rules', '2', [
  [true, ['Резерв по сомнительным долгам — контрактивный счёт.', 'Он уменьшает дебиторку в балансе.'], ['Shubhali qarzlar rezervi — kontraktiv hisobvaraq.', 'U balansda debitorlikni kamaytiradi.'], ['The doubtful debt allowance is a contra-asset.', 'It reduces receivables in the balance sheet.']],
  [false, ['Аванс, выданный поставщику, можно свернуть в балансе с кредиторкой перед другими поставщиками.', 'Взаимозачёт не допускается; аванс показывается в активе.'], ['Yetkazib beruvchiga berilgan bo‘nakni balansda boshqa yetkazib beruvchilar oldidagi kreditorlik bilan yig‘ish mumkin.', 'O‘zaro hisobga yo‘l qo‘yilmaydi; bo‘nak aktivda ko‘rsatiladi.'], ['An advance paid can be netted against amounts owed to other suppliers.', 'Offsetting is not allowed; the advance is an asset.']],
]);
LS('recv', [
  { k: 'journal', title: t3('Продажа с НДС', 'QQS bilan sotish', 'A sale with VAT'), rows: [[t3('Дт 4010 Покупатели', 'Dt 4010 Xaridorlar', 'Dr 4010 Customers'), 112000, null], [t3('Кт 9010 Выручка', 'Kt 9010 Tushum', 'Cr 9010 Revenue'), null, 100000], [t3('Кт 6410 НДС к уплате', 'Kt 6410 To‘lanadigan QQS', 'Cr 6410 VAT payable'), null, 12000]] },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Списывать безнадёжный долг напрямую на расходы, когда резерв есть.', 'Rezerv bo‘la turib, umidsiz qarzni to‘g‘ridan-to‘g‘ri xarajatga olish.', 'Expensing a bad debt directly when an allowance exists.'), t3('Забывать вести списанный долг на 007.', 'Hisobdan chiqarilgan qarzni 007 da yuritishni unutish.', 'Forgetting to track the write-off in 007.')] },
], [
  { q: t3('Создание резерва сомнительных долгов?', 'Shubhali qarzlar rezervini yaratish?', 'Creating the doubtful debt allowance?'), o: [E('9430', '4910'), E('4910', '4010'), E('4010', '4910')], a: 0, ex: t3('Прочие операционные расходы.', 'Boshqa operatsion xarajatlar.', 'Other operating expense.') },
]);
GL('recv', [
  ['Trade receivables', t3('Счета к получению', 'Olinadigan schyotlar', 'Trade receivables'), t3('Долги покупателей за отгруженную продукцию, товары, услуги (4010).', 'Jo‘natilgan mahsulot, tovar, xizmatlar uchun xaridorlar qarzi (4010).', 'What customers owe for goods and services (4010).')],
  ['Doubtful debt', t3('Сомнительный долг', 'Shubhali qarz', 'Doubtful debt'), t3('Долг, не погашенный в срок и не обеспеченный гарантиями.', 'Muddatida to‘lanmagan va kafolat bilan ta’minlanmagan qarz.', 'A debt overdue and not secured.')],
]);

/* ============================ pay ============================ */
TH('pay', t3(
`<h3>Обязательства</h3><p>По НСБУ 21 обязательства делятся на <b>текущие</b> (6000–6900, погашаются в течение 12 месяцев) и <b>долгосрочные</b> (7000–7900).</p><ul><li>6010 — счета к оплате поставщикам и подрядчикам;</li><li>6310 — полученные от покупателей авансы;</li><li>6400 — задолженность по платежам в бюджет; 6500 — по страхованию и государственным целевым фондам;</li><li>6600 — задолженность учредителям (6610 — дивиденды);</li><li>6700 — расчёты с персоналом по оплате труда;</li><li>6800 — краткосрочные банковские кредиты (6810) и займы;</li><li>6900 — прочие начисленные обязательства (например, 6920 — начисленные проценты);</li><li>7800 — долгосрочные кредиты и займы (7810).</li></ul>
<h3>Кредиты и проценты</h3><p>Получение кредита: Дт 5110 Кт 6810/7810. Проценты начисляются ежемесячно по методу начисления: Дт 9610 Кт 6920 (финансовые расходы). Исключение — проценты по кредитам на строительство ОС до ввода: Дт 0800 Кт 6920. Часть долгосрочного кредита, подлежащая погашению в течение 12 месяцев, показывается в балансе как текущая.</p>
<h3>Авансы полученные</h3><p>Аванс от покупателя — обязательство: Дт 5110 Кт 6310. При отгрузке: Дт 6310 Кт 4010 (зачёт), выручка признаётся при отгрузке, а не при получении аванса.</p>`,
`<h3>Majburiyatlar</h3><p>21-BHMS bo‘yicha majburiyatlar <b>joriy</b> (6000–6900, 12 oy ichida qoplanadi) va <b>uzoq muddatli</b> (7000–7900) larga bo‘linadi.</p><ul><li>6010 — yetkazib beruvchi va pudratchilarga to‘lanadigan schyotlar;</li><li>6310 — xaridorlardan olingan bo‘naklar;</li><li>6400 — byudjetga to‘lovlar bo‘yicha qarz; 6500 — sug‘urta va davlat maqsadli jamg‘armalari bo‘yicha;</li><li>6600 — ta’sischilarga qarz (6610 — dividendlar);</li><li>6700 — xodimlar bilan mehnatga haq to‘lash bo‘yicha hisob-kitoblar;</li><li>6800 — qisqa muddatli bank kreditlari (6810) va qarzlar;</li><li>6900 — boshqa hisoblangan majburiyatlar (masalan, 6920 — hisoblangan foizlar);</li><li>7800 — uzoq muddatli kreditlar va qarzlar (7810).</li></ul>
<h3>Kreditlar va foizlar</h3><p>Kredit olish: Dt 5110 Kt 6810/7810. Foizlar hisoblash usuli bo‘yicha har oy hisoblanadi: Dt 9610 Kt 6920 (moliyaviy xarajatlar). Istisno — AV qurilishi uchun kredit foizlari topshirilgunga qadar: Dt 0800 Kt 6920. Uzoq muddatli kreditning 12 oy ichida qoplanadigan qismi balansda joriy sifatida ko‘rsatiladi.</p>
<h3>Olingan bo‘naklar</h3><p>Xaridordan bo‘nak — majburiyat: Dt 5110 Kt 6310. Jo‘natishda: Dt 6310 Kt 4010 (hisobga olish), tushum bo‘nak olinganda emas, jo‘natishda tan olinadi.</p>`,
`<h3>Liabilities</h3><p>Under NAS 21 liabilities are <b>current</b> (6000–6900, settled within 12 months) or <b>non-current</b> (7000–7900).</p><ul><li>6010 — trade payables to suppliers and contractors;</li><li>6310 — advances received from customers;</li><li>6400 — taxes payable; 6500 — insurance and state funds;</li><li>6600 — amounts owed to founders (6610 dividends);</li><li>6700 — wages payable;</li><li>6800 — short-term bank loans (6810) and borrowings;</li><li>6900 — other accruals (e.g. 6920 accrued interest);</li><li>7800 — long-term loans (7810).</li></ul>
<h3>Loans and interest</h3><p>Loan received: Dr 5110 Cr 6810/7810. Interest is accrued monthly: Dr 9610 Cr 6920 (finance cost). Exception: interest on loans to build PPE before completion: Dr 0800 Cr 6920. The part of a long-term loan due within 12 months is shown as current.</p>
<h3>Advances received</h3><p>A customer’s advance is a liability: Dr 5110 Cr 6310. On shipment: Dr 6310 Cr 4010 (set-off); revenue is recognised on shipment, not when the advance arrives.</p>`),
t3('Текущие 6000–6900, долгосрочные 7000–7900; проценты — Дт 9610 Кт 6920 (кроме строительства — 0800).', 'Joriy 6000–6900, uzoq muddatli 7000–7900; foizlar — Dt 9610 Kt 6920 (qurilishdan tashqari — 0800).', 'Current 6000–6900, non-current 7000–7900; interest Dr 9610 Cr 6920 (construction: 0800).'));
JB('pay', 'entries', [
  [t3('Получен краткосрочный кредит банка', 'Qisqa muddatli bank krediti olindi', 'Short-term bank loan received'), '5110', '6810'],
  [t3('Получен долгосрочный кредит банка на 3 года', '3 yilga uzoq muddatli bank krediti olindi', '3-year bank loan received'), '5110', '7810'],
  [t3('Начислены проценты по кредиту на пополнение оборотных средств', 'Aylanma mablag‘larni to‘ldirish uchun kredit bo‘yicha foizlar hisoblandi', 'Interest accrued on a working-capital loan'), '9610', '6920'],
  [t3('Погашен краткосрочный кредит', 'Qisqa muddatli kredit qaytarildi', 'Short-term loan repaid'), '6810', '5110'],
  [t3('Получен аванс от покупателя', 'Xaridordan bo‘nak olindi', 'Advance received from a customer'), '5110', '6310'],
  [t3('Зачтён полученный аванс при отгрузке', 'Jo‘natishda olingan bo‘nak hisobga olindi', 'Customer’s advance set off on shipment'), '6310', '4010'],
  [t3('Оплачено поставщику', 'Yetkazib beruvchiga to‘landi', 'Supplier paid'), '6010', '5110'],
  [t3('Акцептован счёт за коммунальные услуги офиса', 'Ofis kommunal xizmatlari uchun schyot aksept qilindi', 'Office utilities invoice accepted'), '9420', '6010'],
], '1234', 2);
GN('pay', '234', 'interest', (r) => {
  const p = r.step(50, 900, 10) * 1000, rate = r.pick([18, 20, 22, 24, 26]), m = r.int(1, 9), i = Math.round(p * rate / 100 * m / 12);
  return { k: 'mcq', q: t3('Кредит ' + S(p) + ' тыс. сум под ' + rate + '% годовых получен 1-го числа. Сумма процентов за ' + m + ' мес. (Дт 9610 Кт 6920)?', '1-sanada yillik ' + rate + '% bilan ' + S(p) + ' ming so‘m kredit olindi. ' + m + ' oy uchun foiz summasi (Dt 9610 Kt 6920)?', 'A loan of ' + S(p) + ' thousand sum at ' + rate + '% a year taken on the 1st. Interest for ' + m + ' months (Dr 9610 Cr 6920)?'),
    o: opts(r, i, [Math.round(p * rate / 100), Math.round(p * rate / 100 / 12), Math.round(i * 1.2)], fmtS), ex: t3(S(p) + ' × ' + rate + '% × ' + m + '/12 = ' + S(i) + '.', S(p) + ' × ' + rate + '% × ' + m + '/12 = ' + S(i) + '.', S(p) + ' × ' + rate + '% × ' + m + '/12 = ' + S(i) + '.') };
}, 2);
Q('pay', 'rules')
  .mcq('1', ['На каком счёте учитываются расчёты с поставщиками?', ['6010', '4010', '4310', '6310'], '6010 — счета к оплате поставщикам.'],
    ['Yetkazib beruvchilar bilan hisob-kitoblar qaysi hisobvaraqda hisobga olinadi?', ['6010', '4010', '4310', '6310'], '6010 — yetkazib beruvchilarga to‘lanadigan schyotlar.'],
    ['Which account holds amounts owed to suppliers?', ['6010', '4010', '4310', '6310'], '6010 trade payables.'])
  .mcq('2', ['Долгосрочный кредит 600 000, из них 200 000 погашается в следующие 12 месяцев. Как показать в балансе?', ['400 000 долгосрочные и 200 000 текущие обязательства', '600 000 долгосрочные', '600 000 текущие', '200 000 долгосрочные и 400 000 текущие'], 'Часть, погашаемая в течение 12 месяцев, — текущая.'],
    ['Uzoq muddatli kredit 600 000, shundan 200 000 keyingi 12 oyda qaytariladi. Balansda qanday ko‘rsatiladi?', ['400 000 uzoq muddatli va 200 000 joriy majburiyat', '600 000 uzoq muddatli', '600 000 joriy', '200 000 uzoq muddatli va 400 000 joriy'], '12 oy ichida qaytariladigan qism — joriy.'],
    ['A long-term loan of 600,000, of which 200,000 is due in the next 12 months. Balance sheet?', ['400,000 non-current and 200,000 current', '600,000 non-current', '600,000 current', '200,000 non-current and 400,000 current'], 'The part due within 12 months is current.'])
  .mcq('3', ['Полученный от покупателя аванс в балансе — это…', ['обязательство', 'выручка', 'дебиторская задолженность', 'собственный капитал'], 'Аванс полученный (6310) — обязательство до отгрузки.'],
    ['Xaridordan olingan bo‘nak balansda — bu…', ['majburiyat', 'tushum', 'debitorlik qarzi', 'xususiy kapital'], 'Olingan bo‘nak (6310) — jo‘natilgunga qadar majburiyat.'],
    ['An advance received from a customer is, in the balance sheet…', ['a liability', 'revenue', 'a receivable', 'equity'], 'Advances received (6310) are a liability until shipment.']);
TFS('pay', 'rules', '2', [
  [true, ['Проценты по кредиту на строительство здания до его ввода включаются в капитальные вложения.', 'НСБУ 5: исключение из общего правила.'], ['Bino qurilishi uchun kredit foizlari u topshirilgunga qadar kapital qo‘yilmalarga kiritiladi.', '5-BHMS: umumiy qoidadan istisno.'], ['Interest on a loan to build a building is capitalised until completion.', 'NAS 5: an exception to the general rule.']],
  [false, ['Проценты по кредиту отражаются только в момент их уплаты банку.', 'По методу начисления — ежемесячно, независимо от уплаты.'], ['Kredit foizlari faqat bankka to‘langanda aks ettiriladi.', 'Hisoblash usuli bo‘yicha — to‘lovdan qat’i nazar, har oy.'], ['Interest is recorded only when paid to the bank.', 'On the accruals basis it is booked monthly whatever the payment date.']],
]);
LS('pay', [
  { k: 'formula', title: t3('Проценты', 'Foizlar', 'Interest'), f: 'Principal × annual rate × months / 12', calc: '300,000 × 24% × 3/12 = 18,000' },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Признавать выручку при получении аванса.', 'Bo‘nak olinganda tushumni tan olish.', 'Recognising revenue when an advance arrives.'), t3('Не выделять текущую часть долгосрочного кредита.', 'Uzoq muddatli kreditning joriy qismini ajratmaslik.', 'Not splitting out the current part of a loan.')] },
], [
  { q: t3('Начислены проценты по кредиту (не строительство)?', 'Kredit foizlari hisoblandi (qurilish emas)?', 'Interest accrued (not construction)?'), o: [E('9610', '6920'), E('0800', '6920'), E('6920', '5110')], a: 0, ex: t3('Финансовые расходы.', 'Moliyaviy xarajatlar.', 'Finance cost.') },
]);
GL('pay', [
  ['Trade payables', t3('Счета к оплате', 'To‘lanadigan schyotlar', 'Trade payables'), t3('Долги поставщикам и подрядчикам (6010).', 'Yetkazib beruvchi va pudratchilarga qarzlar (6010).', 'Amounts owed to suppliers (6010).')],
  ['Current liability', t3('Текущее обязательство', 'Joriy majburiyat', 'Current liability'), t3('Обязательство к погашению в течение 12 месяцев.', '12 oy ichida qoplanadigan majburiyat.', 'A liability due within 12 months.')],
]);

/* ============================ wage ============================ */
TH('wage', t3(
`<h3>Начисление оплаты труда</h3><p>Зарплата начисляется на счёт <b>6710</b> «Расчёты с персоналом по оплате труда» в дебет того счёта затрат, где работает сотрудник: рабочие основного цеха — 2010, мастера цеха — 2510, администрация — 9420, отдел сбыта — 9410, строительство ОС хозспособом — 0800.</p>
<h3>Удержания из зарплаты</h3><ul><li><b>Налог на доходы физических лиц</b> — удерживается работодателем как налоговым агентом: Дт 6710 Кт 6410. Ставка задаётся Налоговым кодексом (в задачах она указывается в условии).</li><li>Возмещение материального ущерба: Дт 6710 Кт 4730.</li><li>По исполнительным листам (алименты): Дт 6710 Кт 6990.</li><li>Возврат неизрасходованных подотчётных сумм и другие удержания — по заявлению или закону.</li></ul>
<h3>Начисления на фонд оплаты труда</h3><p><b>Социальный налог</b> платит работодатель сверх зарплаты — это его расход и он относится на те же счета затрат, что и зарплата. Он не удерживается из зарплаты работника.</p>
<h3>Выплата</h3><p>Из кассы: Дт 6710 Кт 5010; на карты: Дт 6710 Кт 5110. Неполученная в срок зарплата депонируется.</p>
<h3>Резерв отпусков</h3><p>Для равномерного отнесения затрат может создаваться резерв на оплату отпусков: Дт 2010/9420 Кт 8910; при начислении отпускных — Дт 8910 Кт 6710.</p>`,
`<h3>Mehnatga haq hisoblash</h3><p>Ish haqi xodim ishlaydigan xarajat hisobvarag‘i debetiga <b>6710</b> «Xodimlar bilan mehnatga haq to‘lash bo‘yicha hisob-kitoblar» hisobvarag‘ida hisoblanadi: asosiy sex ishchilari — 2010, sex ustalari — 2510, ma’muriyat — 9420, sotish bo‘limi — 9410, AVni xo‘jalik usulida qurish — 0800.</p>
<h3>Ish haqidan ushlanmalar</h3><ul><li><b>Jismoniy shaxslardan olinadigan daromad solig‘i</b> — ish beruvchi soliq agenti sifatida ushlab qoladi: Dt 6710 Kt 6410. Stavkani Soliq kodeksi belgilaydi (masalalarda u shartda ko‘rsatiladi).</li><li>Moddiy zararni qoplash: Dt 6710 Kt 4730.</li><li>Ijro varaqalari bo‘yicha (aliment): Dt 6710 Kt 6990.</li><li>Sarflanmagan hisobdor summalarni qaytarish va boshqa ushlanmalar — ariza yoki qonun bo‘yicha.</li></ul>
<h3>Mehnatga haq to‘lash fondiga hisoblashlar</h3><p><b>Ijtimoiy soliqni</b> ish beruvchi ish haqidan tashqari to‘laydi — bu uning xarajati va ish haqi bilan bir xil xarajat hisobvaraqlariga olinadi. U xodim ish haqidan ushlab qolinmaydi.</p>
<h3>To‘lash</h3><p>Kassadan: Dt 6710 Kt 5010; kartalarga: Dt 6710 Kt 5110. Muddatida olinmagan ish haqi deponentlanadi.</p>
<h3>Ta’tillar rezervi</h3><p>Xarajatlarni bir tekis taqsimlash uchun ta’tillarni to‘lash rezervi yaratilishi mumkin: Dt 2010/9420 Kt 8910; ta’til puli hisoblanganda — Dt 8910 Kt 6710.</p>`,
`<h3>Accruing wages</h3><p>Wages are credited to <b>6710</b> “Wages payable” and debited to the cost account where the employee works: main-workshop workers 2010, foremen 2510, head office 9420, sales staff 9410, self-built PPE 0800.</p>
<h3>Deductions</h3><ul><li><b>Personal income tax</b> is withheld by the employer as tax agent: Dr 6710 Cr 6410. The rate is set by the Tax Code (tasks give it in the question).</li><li>Compensation for losses: Dr 6710 Cr 4730.</li><li>Court orders (alimony): Dr 6710 Cr 6990.</li><li>Unspent advances and other deductions — by application or by law.</li></ul>
<h3>Employer’s charges</h3><p><b>Social tax</b> is paid by the employer on top of wages: it is the employer’s expense, charged to the same cost accounts as the wages. It is not deducted from the employee’s pay.</p>
<h3>Payment</h3><p>From the cash desk: Dr 6710 Cr 5010; to bank cards: Dr 6710 Cr 5110. Wages not collected on time are deposited.</p>
<h3>Holiday provision</h3><p>To spread costs evenly a holiday pay provision may be set up: Dr 2010/9420 Cr 8910; when holiday pay is accrued: Dr 8910 Cr 6710.</p>`),
t3('Начисление: Дт 2010/2510/9420/9410 Кт 6710; НДФЛ удерживается (Дт 6710 Кт 6410); соцналог — расход работодателя.', 'Hisoblash: Dt 2010/2510/9420/9410 Kt 6710; JShDS ushlanadi (Dt 6710 Kt 6410); ijtimoiy soliq — ish beruvchi xarajati.', 'Accrual: Dr 2010/2510/9420/9410 Cr 6710; income tax withheld (Dr 6710 Cr 6410); social tax is the employer’s cost.'));
GN('wage', '1234', 'net pay', (r, L) => {
  const g = r.step(3000, 30000, 100), it = 12, tax = Math.round(g * it / 100), al = L >= 3 ? r.step(200, Math.round(g * 0.2), 100) : 0, net = g - tax - al;
  return { k: 'mcq', q: t3('Начислена зарплата ' + S(g) + ' тыс. сум. НДФЛ ' + it + '%' + (al ? ', удержано по исполнительному листу ' + S(al) : '') + '. Сумма к выплате работнику?', S(g) + ' ming so‘m ish haqi hisoblandi. JShDS ' + it + '%' + (al ? ', ijro varaqasi bo‘yicha ' + S(al) + ' ushlandi' : '') + '. Xodimga to‘lanadigan summa?', 'Gross pay ' + S(g) + ' thousand sum. Income tax ' + it + '%' + (al ? ', court-order deduction ' + S(al) : '') + '. Net pay?'),
    o: opts(r, net, [g, g - tax, g - Math.round(g * 0.24) - al, net + Math.round(g * 0.12)].filter((x) => x !== net), fmtS), ex: t3(S(g) + ' − ' + S(tax) + (al ? ' − ' + S(al) : '') + ' = ' + S(net) + '. Соцналог работодателя из зарплаты не удерживается.', S(g) + ' − ' + S(tax) + (al ? ' − ' + S(al) : '') + ' = ' + S(net) + '. Ish beruvchining ijtimoiy solig‘i ish haqidan ushlanmaydi.', S(g) + ' − ' + S(tax) + (al ? ' − ' + S(al) : '') + ' = ' + S(net) + '. The employer’s social tax is not deducted from pay.') };
}, 2);
GN('wage', '234', 'employer cost', (r) => {
  const g = r.step(50, 900, 10) * 100, st = 12, cost = Math.round(g * (1 + st / 100));
  return { k: 'mcq', q: t3('Фонд оплаты труда цеха за месяц ' + S(g) + ' тыс. сум, социальный налог ' + st + '%, НДФЛ работников 12%. Общая сумма затрат работодателя на оплату труда (зарплата + соцналог)?', 'Sexning oylik mehnatga haq to‘lash fondi ' + S(g) + ' ming so‘m, ijtimoiy soliq ' + st + '%, xodimlarning JShDS 12%. Ish beruvchining mehnatga haq to‘lash xarajatlari jami (ish haqi + ijtimoiy soliq)?', 'A workshop’s monthly payroll is ' + S(g) + ' thousand sum, social tax ' + st + '%, employees’ income tax 12%. Total employer cost (wages + social tax)?'),
    o: opts(r, cost, [g, Math.round(g * 1.24), Math.round(g * 0.88), Math.round(g * 1.12 * 0.88)], fmtS), ex: t3(S(g) + ' + ' + st + '% = ' + S(cost) + '. НДФЛ удерживается из зарплаты и затрат работодателя не увеличивает.', S(g) + ' + ' + st + '% = ' + S(cost) + '. JShDS ish haqidan ushlanadi va ish beruvchi xarajatlarini oshirmaydi.', S(g) + ' + ' + st + '% = ' + S(cost) + '. Income tax is withheld from pay and does not add to the employer’s cost.') };
});
JB('wage', 'entries', [
  [t3('Начислена зарплата рабочим основного цеха', 'Asosiy sex ishchilariga ish haqi hisoblandi', 'Wages of main-workshop workers'), '2010', '6710'],
  [t3('Начислена зарплата мастерам цеха', 'Sex ustalariga ish haqi hisoblandi', 'Wages of workshop foremen'), '2510', '6710'],
  [t3('Начислена зарплата работникам администрации', 'Ma’muriyat xodimlariga ish haqi hisoblandi', 'Head-office wages'), '9420', '6710'],
  [t3('Начислена зарплата работникам отдела продаж', 'Sotish bo‘limi xodimlariga ish haqi hisoblandi', 'Sales staff wages'), '9410', '6710'],
  [t3('Удержан налог на доходы физических лиц', 'Jismoniy shaxslardan olinadigan daromad solig‘i ushlab qolindi', 'Personal income tax withheld'), '6710', '6410'],
  [t3('Выплачена зарплата на банковские карты', 'Ish haqi bank kartalariga to‘landi', 'Wages paid to bank cards'), '6710', '5110'],
  [t3('Удержан материальный ущерб из зарплаты', 'Ish haqidan moddiy zarar ushlab qolindi', 'Loss compensation deducted from pay'), '6710', '4730'],
  [t3('Начислены отпускные за счёт резерва отпусков', 'Ta’tillar rezervi hisobidan ta’til puli hisoblandi', 'Holiday pay charged to the holiday provision'), '8910', '6710'],
], '1234', 2);
Q('wage', 'rules')
  .mcq('1', ['На каком счёте учитываются расчёты по оплате труда?', ['6710', '4710', '6410', '9420'], '6710 — расчёты с персоналом по оплате труда.'],
    ['Mehnatga haq to‘lash bo‘yicha hisob-kitoblar qaysi hisobvaraqda?', ['6710', '4710', '6410', '9420'], '6710 — xodimlar bilan mehnatga haq to‘lash bo‘yicha hisob-kitoblar.'],
    ['Which account holds wages payable?', ['6710', '4710', '6410', '9420'], '6710 wages payable.'])
  .mcq('2', ['Кто несёт расход по социальному налогу?', ['Работодатель (сверх зарплаты)', 'Работник (удерживается из зарплаты)', 'Пополам работник и работодатель', 'Государство'], 'Соцналог — расход работодателя.'],
    ['Ijtimoiy soliq xarajatini kim ko‘taradi?', ['Ish beruvchi (ish haqidan tashqari)', 'Xodim (ish haqidan ushlanadi)', 'Xodim va ish beruvchi teng', 'Davlat'], 'Ijtimoiy soliq — ish beruvchi xarajati.'],
    ['Who bears social tax?', ['The employer, on top of wages', 'The employee, by deduction', 'Half each', 'The state'], 'Social tax is the employer’s cost.'])
  .mcq('3', ['Зарплата рабочих, строящих склад хозяйственным способом, начисляется в дебет счёта…', ['0800', '2010', '9420', '9430'], 'Она включается в стоимость строящегося объекта.'],
    ['Omborni xo‘jalik usulida qurayotgan ishchilarning ish haqi qaysi hisobvaraq debetiga hisoblanadi…', ['0800', '2010', '9420', '9430'], 'U qurilayotgan ob’ekt qiymatiga kiritiladi.'],
    ['Wages of workers building a warehouse in-house are debited to…', ['0800', '2010', '9420', '9430'], 'They form part of the cost of the asset being built.']);
TFS('wage', 'rules', '2', [
  [true, ['Работодатель удерживает НДФЛ как налоговый агент.', 'Дт 6710 Кт 6410.'], ['Ish beruvchi JShDSni soliq agenti sifatida ushlab qoladi.', 'Dt 6710 Kt 6410.'], ['The employer withholds income tax as a tax agent.', 'Dr 6710 Cr 6410.']],
  [false, ['Социальный налог удерживается из зарплаты работника.', 'Это расход работодателя сверх зарплаты.'], ['Ijtimoiy soliq xodimning ish haqidan ushlab qolinadi.', 'Bu ish beruvchining ish haqidan tashqari xarajati.'], ['Social tax is deducted from the employee’s pay.', 'It is the employer’s own cost on top of pay.']],
]);
LS('wage', [
  { k: 'example', title: t3('Расчётный лист', 'Hisob varaqasi', 'A payslip'), html: t3('<p>Начислено 8 000; НДФЛ 12% = 960; к выплате 7 040. Работодатель дополнительно платит соцналог 12% = 960 (его расход).</p>', '<p>Hisoblandi 8 000; JShDS 12% = 960; to‘lanadi 7 040. Ish beruvchi qo‘shimcha ravishda 12% ijtimoiy soliq = 960 to‘laydi (uning xarajati).</p>', '<p>Gross 8,000; income tax 12% = 960; net 7,040. The employer also pays social tax 12% = 960 (its own cost).</p>') },
  { k: 'journal', title: t3('Проводки', 'Yozuvlar', 'Entries'), rows: [[t3('Дт 2010 / Кт 6710 начислено', 'Dt 2010 / Kt 6710 hisoblandi', 'Dr 2010 / Cr 6710 accrued'), 8000, 8000], [t3('Дт 6710 / Кт 6410 НДФЛ', 'Dt 6710 / Kt 6410 JShDS', 'Dr 6710 / Cr 6410 income tax'), 960, 960], [t3('Дт 6710 / Кт 5110 выплачено', 'Dt 6710 / Kt 5110 to‘landi', 'Dr 6710 / Cr 5110 paid'), 7040, 7040]] },
], [
  { q: t3('Зарплата 10 000, НДФЛ 12%. К выплате?', 'Ish haqi 10 000, JShDS 12%. To‘lanadi?', 'Gross 10,000, income tax 12%. Net?'), o: ['8 800', '10 000', '7 600'], a: 0, ex: '10,000 − 1,200 = 8,800.' },
]);
GL('wage', [
  ['Payroll', t3('Фонд оплаты труда', 'Mehnatga haq to‘lash fondi', 'Payroll'), t3('Сумма начисленной зарплаты за период.', 'Davr uchun hisoblangan ish haqi summasi.', 'Total gross wages for the period.')],
  ['Personal income tax', t3('Налог на доходы физических лиц (НДФЛ)', 'Jismoniy shaxslardan olinadigan daromad solig‘i (JShDS)', 'Personal income tax'), t3('Удерживается из зарплаты работодателем-агентом.', 'Ish haqidan agent-ish beruvchi tomonidan ushlanadi.', 'Withheld from wages by the employer as agent.')],
  ['Social tax', t3('Социальный налог', 'Ijtimoiy soliq', 'Social tax'), t3('Налог работодателя с фонда оплаты труда.', 'Ish beruvchining mehnatga haq to‘lash fondidan solig‘i.', 'The employer’s tax on payroll.')],
]);

/* ============================ tax ============================ */
TH('tax', t3(
`<h3>Расчёты с бюджетом</h3><p>Задолженность по налогам — счёт <b>6400</b> (6410 — по видам налогов), авансовые платежи и НДС к зачёту — <b>4400</b> (4410). Ставки налогов устанавливает Налоговый кодекс и могут меняться — в задачах тренажёра ставка дана в условии.</p>
<h3>НДС</h3><ul><li>Входящий НДС по покупкам (при наличии электронного счёта-фактуры): Дт 4410 Кт 6010 — к зачёту, не в стоимость.</li><li>НДС с продаж: Дт 4010 Кт 6410.</li><li>К уплате = НДС с продаж − НДС к зачёту; зачёт: Дт 6410 Кт 4410; уплата: Дт 6410 Кт 5110.</li><li>Если входящий НДС больше начисленного — образуется превышение (к возмещению или переносу).</li><li>НДС, не принимаемый к зачёту (например, по операциям, не облагаемым НДС), включается в стоимость приобретённого.</li></ul>
<h3>Налог на прибыль</h3><p>Начисление: Дт 9810 Кт 6410. Авансовые платежи: Дт 4410 Кт 5110, затем зачёт Дт 6410 Кт 4410. Чистая прибыль = прибыль до налогообложения − налог на прибыль. Налогооблагаемая прибыль считается по Налоговому кодексу и может отличаться от бухгалтерской (невычитаемые расходы, льготы).</p>
<h3>Другие налоги</h3><p>Налог на имущество, земельный налог и т.п. относятся на расходы периода: Дт 9430 Кт 6410.</p>`,
`<h3>Byudjet bilan hisob-kitoblar</h3><p>Soliqlar bo‘yicha qarz — <b>6400</b> hisobvarag‘i (6410 — soliq turlari bo‘yicha), bo‘nak to‘lovlari va hisobga olinadigan QQS — <b>4400</b> (4410). Soliq stavkalarini Soliq kodeksi belgilaydi va ular o‘zgarishi mumkin — trenajyor masalalarida stavka shartda berilgan.</p>
<h3>QQS</h3><ul><li>Xaridlar bo‘yicha kiruvchi QQS (elektron hisob-faktura bo‘lsa): Dt 4410 Kt 6010 — hisobga olish uchun, qiymatga emas.</li><li>Sotishdan QQS: Dt 4010 Kt 6410.</li><li>To‘lanadigan = sotishdan QQS − hisobga olinadigan QQS; hisobga olish: Dt 6410 Kt 4410; to‘lash: Dt 6410 Kt 5110.</li><li>Kiruvchi QQS hisoblangandan ko‘p bo‘lsa — ortiqcha hosil bo‘ladi (qaytarish yoki o‘tkazish uchun).</li><li>Hisobga olinmaydigan QQS (masalan, QQS solinmaydigan operatsiyalar bo‘yicha) sotib olingan narsaning qiymatiga kiritiladi.</li></ul>
<h3>Foyda solig‘i</h3><p>Hisoblash: Dt 9810 Kt 6410. Bo‘nak to‘lovlari: Dt 4410 Kt 5110, keyin hisobga olish Dt 6410 Kt 4410. Sof foyda = soliq to‘lagunga qadar foyda − foyda solig‘i. Soliq solinadigan foyda Soliq kodeksi bo‘yicha hisoblanadi va buxgalteriya foydasidan farq qilishi mumkin (chegirilmaydigan xarajatlar, imtiyozlar).</p>
<h3>Boshqa soliqlar</h3><p>Mol-mulk solig‘i, yer solig‘i va h.k. davr xarajatlariga olinadi: Dt 9430 Kt 6410.</p>`,
`<h3>Taxes</h3><p>Taxes payable are in <b>6400</b> (6410 by type of tax); prepayments and recoverable VAT in <b>4400</b> (4410). Rates are set by the Tax Code and can change, so the trainer’s tasks give the rate in the question.</p>
<h3>VAT</h3><ul><li>Input VAT on purchases (with an e-invoice): Dr 4410 Cr 6010 — recoverable, not part of cost.</li><li>Output VAT on sales: Dr 4010 Cr 6410.</li><li>Payable = output VAT − input VAT; set-off Dr 6410 Cr 4410; payment Dr 6410 Cr 5110.</li><li>If input exceeds output there is an excess (refundable or carried forward).</li><li>Non-recoverable VAT (e.g. for exempt activities) is added to the cost of what was bought.</li></ul>
<h3>Profit tax</h3><p>Accrual: Dr 9810 Cr 6410. Advance payments: Dr 4410 Cr 5110, then set-off Dr 6410 Cr 4410. Net profit = profit before tax − profit tax. Taxable profit follows the Tax Code and may differ from accounting profit (non-deductible costs, reliefs).</p>
<h3>Other taxes</h3><p>Property tax, land tax and similar are period expenses: Dr 9430 Cr 6410.</p>`),
t3('НДС к уплате = с продаж − к зачёту (4410); налог на прибыль — Дт 9810 Кт 6410.', 'To‘lanadigan QQS = sotishdan − hisobga olinadigan (4410); foyda solig‘i — Dt 9810 Kt 6410.', 'VAT payable = output − input (4410); profit tax Dr 9810 Cr 6410.'));
GN('tax', '1234', 'VAT payable', (r) => {
  const sales = r.step(100, 2000, 10) * 100, buys = r.step(Math.round(sales * 0.3 / 100), Math.round(sales * 0.95 / 100), 1) * 100, rate = 12, out = sales * rate / 100, inp = buys * rate / 100, pay = out - inp;
  return { k: 'mcq', q: t3('За месяц реализация без НДС ' + S(sales) + ', покупки без НДС ' + S(buys) + ' (все с электронными счетами-фактурами), ставка НДС ' + rate + '%. НДС к уплате (тыс. сум)?', 'Oy davomida QQSsiz sotish ' + S(sales) + ', QQSsiz xaridlar ' + S(buys) + ' (hammasi elektron hisob-fakturalar bilan), QQS stavkasi ' + rate + '%. To‘lanadigan QQS (ming so‘m)?', 'Monthly sales excl. VAT ' + S(sales) + ', purchases excl. VAT ' + S(buys) + ' (all with e-invoices), VAT rate ' + rate + '%. VAT payable (thousand sum)?'),
    o: opts(r, pay, [out, inp, out + inp, (sales - buys) * 0.15], (x) => S(Math.round(x))), ex: t3(S(out) + ' − ' + S(inp) + ' = ' + S(pay) + '.', S(out) + ' − ' + S(inp) + ' = ' + S(pay) + '.', S(out) + ' − ' + S(inp) + ' = ' + S(pay) + '.') };
}, 2);
GN('tax', '1234', 'VAT inside price', (r) => {
  const net = r.step(10, 900, 1) * 100, gross = net * 1.12, v = gross - net;
  return { k: 'mcq', q: t3('Сумма с НДС по счёту-фактуре ' + S(gross) + ' тыс. сум, ставка 12%. Сколько составляет НДС?', 'Hisob-faktura bo‘yicha QQS bilan summa ' + S(gross) + ' ming so‘m, stavka 12%. QQS qancha?', 'An invoice total including VAT is ' + S(gross) + ' thousand sum at 12%. How much is VAT?'),
    o: opts(r, v, [gross * 0.12, net, gross * 0.1], (x) => S(Math.round(x))), ex: t3(S(gross) + ' × 12/112 = ' + S(v) + '.', S(gross) + ' × 12/112 = ' + S(v) + '.', S(gross) + ' × 12/112 = ' + S(v) + '.') };
});
GN('tax', '234', 'profit tax', (r) => {
  const pbt = r.step(100, 5000, 10) * 100, nd = r.step(0, 2000, 100), rate = r.pick([15, 15, 20]), taxable = pbt + nd, tax = Math.round(taxable * rate / 100), net = pbt - tax;
  return { k: 'mcq', q: t3('Прибыль до налогообложения по учёту ' + S(pbt) + ', невычитаемые расходы ' + S(nd) + ', ставка налога на прибыль ' + rate + '%. Чистая прибыль (тыс. сум)?', 'Hisob bo‘yicha soliq to‘lagunga qadar foyda ' + S(pbt) + ', chegirilmaydigan xarajatlar ' + S(nd) + ', foyda solig‘i stavkasi ' + rate + '%. Sof foyda (ming so‘m)?', 'Accounting profit before tax ' + S(pbt) + ', non-deductible expenses ' + S(nd) + ', profit tax rate ' + rate + '%. Net profit (thousand sum)?'),
    o: opts(r, net, [pbt - Math.round(pbt * rate / 100), taxable - tax, pbt], fmtS), ex: t3('Налог = (' + S(pbt) + ' + ' + S(nd) + ') × ' + rate + '% = ' + S(tax) + '; чистая прибыль = ' + S(pbt) + ' − ' + S(tax) + ' = ' + S(net) + '.', 'Soliq = (' + S(pbt) + ' + ' + S(nd) + ') × ' + rate + '% = ' + S(tax) + '; sof foyda = ' + S(pbt) + ' − ' + S(tax) + ' = ' + S(net) + '.', 'Tax = (' + S(pbt) + ' + ' + S(nd) + ') × ' + rate + '% = ' + S(tax) + '; net profit = ' + S(pbt) + ' − ' + S(tax) + ' = ' + S(net) + '.') };
}, 2);
JB('tax', 'entries', [
  [t3('Отражён НДС по приобретённым материалам (к зачёту)', 'Sotib olingan materiallar bo‘yicha QQS aks ettirildi (hisobga olish uchun)', 'Input VAT on materials'), '4410', '6010'],
  [t3('Начислен НДС по реализации', 'Sotish bo‘yicha QQS hisoblandi', 'Output VAT on sales'), '4010', '6410'],
  [t3('Зачтён НДС по приобретённым ценностям', 'Sotib olingan qimmatliklar bo‘yicha QQS hisobga olindi', 'Input VAT set off'), '6410', '4410'],
  [t3('Уплачен налог в бюджет', 'Byudjetga soliq to‘landi', 'Tax paid to the budget'), '6410', '5110'],
  [t3('Начислен налог на прибыль', 'Foyda solig‘i hisoblandi', 'Profit tax accrued'), '9810', '6410'],
  [t3('Перечислен авансовый платёж по налогу на прибыль', 'Foyda solig‘i bo‘yicha bo‘nak to‘lovi o‘tkazildi', 'Profit tax prepayment made'), '4410', '5110'],
  [t3('Начислен налог на имущество', 'Mol-mulk solig‘i hisoblandi', 'Property tax accrued'), '9430', '6410'],
], '1234', 2);
Q('tax', 'rules')
  .mcq('1', ['Как отражается входящий НДС по покупке, принимаемый к зачёту?', [E('4410', '6010').ru, E('1010', '6010').ru, E('6410', '6010').ru, E('9430', '6010').ru], 'Он не включается в стоимость, а учитывается как дебиторка бюджета.'],
    ['Hisobga olinadigan xariddagi kiruvchi QQS qanday aks ettiriladi?', [E('4410', '6010').uz, E('1010', '6010').uz, E('6410', '6010').uz, E('9430', '6010').uz], 'U qiymatga kiritilmaydi, balki byudjet debitorligi sifatida hisobga olinadi.'],
    ['How is recoverable input VAT recorded?', [E('4410', '6010').en, E('1010', '6010').en, E('6410', '6010').en, E('9430', '6010').en], 'It is not part of cost; it is a receivable from the budget.'])
  .mcq('2', ['Куда относится налог на имущество юридических лиц?', ['В расходы периода (9430)', 'В себестоимость ОС', 'На уменьшение нераспределённой прибыли', 'На 9810'], 'Это прочий операционный расход.'],
    ['Yuridik shaxslarning mol-mulk solig‘i qayerga olinadi?', ['Davr xarajatlariga (9430)', 'AV tannarxiga', 'Taqsimlanmagan foydani kamaytirishga', '9810 ga'], 'Bu boshqa operatsion xarajat.'],
    ['Where does property tax go?', ['Period expenses (9430)', 'Cost of PPE', 'Directly against retained earnings', '9810'], 'It is an other operating expense.'])
  .mcq('3', ['Почему налогооблагаемая прибыль может отличаться от бухгалтерской?', ['Налоговый кодекс не разрешает вычитать некоторые расходы и даёт льготы', 'Потому что бухгалтерская всегда больше', 'Из-за разной валюты', 'Не может отличаться'], 'Налоговые правила и НСБУ — разные системы.'],
    ['Nega soliq solinadigan foyda buxgalteriya foydasidan farq qilishi mumkin?', ['Soliq kodeksi ba’zi xarajatlarni chegirishga ruxsat bermaydi va imtiyozlar beradi', 'Chunki buxgalteriya foydasi doim katta', 'Turli valyuta tufayli', 'Farq qila olmaydi'], 'Soliq qoidalari va BHMS — turli tizimlar.'],
    ['Why can taxable profit differ from accounting profit?', ['The Tax Code disallows some costs and gives reliefs', 'Accounting profit is always higher', 'Different currencies', 'It cannot differ'], 'Tax rules and NAS are separate systems.']);
TFS('tax', 'rules', '2', [
  [true, ['НДС, не принимаемый к зачёту, включается в стоимость приобретённых ценностей.', 'Например, по деятельности, освобождённой от НДС.'], ['Hisobga olinmaydigan QQS sotib olingan qimmatliklar qiymatiga kiritiladi.', 'Masalan, QQSdan ozod faoliyat bo‘yicha.'], ['Non-recoverable VAT is added to the cost of what was bought.', 'For example, for VAT-exempt activities.']],
  [false, ['Налог на прибыль отражается в составе расходов периода 9420.', 'Для него отдельный счёт 9810.'], ['Foyda solig‘i 9420 davr xarajatlari tarkibida aks ettiriladi.', 'Uning uchun alohida 9810 hisobvarag‘i bor.'], ['Profit tax is shown within period expenses 9420.', 'It has its own account, 9810.']],
]);
LS('tax', [
  { k: 'formula', title: t3('НДС из суммы с НДС', 'QQS bilan summadan QQS', 'VAT inside a gross amount'), f: 'Gross × rate / (100 + rate)', calc: '11,200 × 12/112 = 1,200' },
  { k: 'taccount', title: '6410 / 4410', name: t3('6410 НДС', '6410 QQS', '6410 VAT'), dr: [[t3('Зачёт 4410', 'Hisobga olish 4410', 'Set-off 4410'), 7200], [t3('Уплата', 'To‘lov', 'Paid'), 4800]], cr: [[t3('С продаж', 'Sotishdan', 'Output'), 12000]] },
], [
  { q: t3('НДС с продаж 12 000, к зачёту 7 200. К уплате?', 'Sotishdan QQS 12 000, hisobga olinadigan 7 200. To‘lanadi?', 'Output 12,000, input 7,200. Payable?'), o: ['4 800', '19 200', '12 000'], a: 0, ex: '12,000 − 7,200.' },
]);
GL('tax', [
  ['VAT', t3('НДС (налог на добавленную стоимость)', 'QQS (qo‘shilgan qiymat solig‘i)', 'Value added tax'), t3('Косвенный налог; к уплате = с продаж − к зачёту.', 'Bilvosita soliq; to‘lanadigan = sotishdan − hisobga olinadigan.', 'An indirect tax; payable = output − input.')],
  ['Profit tax', t3('Налог на прибыль', 'Foyda solig‘i', 'Profit tax'), t3('Налог с налогооблагаемой прибыли; Дт 9810 Кт 6410.', 'Soliq solinadigan foydadan soliq; Dt 9810 Kt 6410.', 'Tax on taxable profit; Dr 9810 Cr 6410.')],
]);
FM('tax', [[t3('НДС к уплате', 'To‘lanadigan QQS', 'VAT payable'), t3('НДС с продаж − НДС к зачёту', 'Sotishdan QQS − hisobga olinadigan QQS', 'Output VAT − input VAT')], [t3('НДС внутри суммы', 'Summa ichidagi QQS', 'VAT inside an amount'), 'Gross × 12/112']]);

/* ============================ fx ============================ */
TH('fx', t3(
`<h3>НСБУ 22 «Учёт активов и обязательств, выраженных в иностранной валюте»</h3><p>Новая редакция (рег. № 3587 от 19.12.2024) действует с 01.01.2025. Учёт ведётся в сумах; валютные суммы пересчитываются по <b>курсу Центрального банка</b>.</p>
<h3>Пересчёт</h3><ul><li>Операция отражается по курсу ЦБ на <b>дату операции</b>.</li><li><b>Денежные статьи</b> (валюта в кассе и на счетах, валютная дебиторка и кредиторка, кредиты) пересчитываются по курсу на <b>отчётную дату</b> (и при погашении).</li><li><b>Неденежные статьи</b> — ОС, запасы, НМА, а также <b>выданные и полученные авансы</b> — не пересчитываются: остаются по курсу на дату операции (выдачи или получения аванса).</li></ul>
<h3>Курсовые разницы</h3><p>Положительная — доход от финансовой деятельности: Кт <b>9540</b>. Отрицательная — расход: Дт <b>9620</b>. Курсовая разница по вкладам учредителей в уставный капитал в иностранной валюте отражается в добавленном капитале (8420).</p>
<h3>Пример</h3><p>Импорт на $10 000 при курсе 12 600 (тыс. сум за $1 000 → 126 000 тыс. сум). На отчётную дату курс 12 800 → кредиторка 128 000: убыток 2 000 (Дт 9620 Кт 6010).</p>`,
`<h3>22-BHMS «Xorijiy valyutada ifodalangan aktiv va majburiyatlar hisobi»</h3><p>Yangi tahriri (№ 3587, 19.12.2024) 01.01.2025 dan amal qiladi. Hisob so‘mda yuritiladi; valyuta summalari <b>Markaziy bank kursi</b> bo‘yicha qayta hisoblanadi.</p>
<h3>Qayta hisoblash</h3><ul><li>Operatsiya <b>operatsiya sanasidagi</b> MB kursi bo‘yicha aks ettiriladi.</li><li><b>Pul moddalari</b> (kassa va schyotlardagi valyuta, valyutadagi debitorlik va kreditorlik, kreditlar) <b>hisobot sanasidagi</b> (va qoplashdagi) kurs bo‘yicha qayta hisoblanadi.</li><li><b>Nomonetar moddalar</b> — AV, zaxiralar, NMA, shuningdek <b>berilgan va olingan bo‘naklar</b> — qayta hisoblanmaydi: operatsiya (bo‘nak berish yoki olish) sanasidagi kursda qoladi.</li></ul>
<h3>Kurs farqlari</h3><p>Ijobiy — moliyaviy faoliyat daromadi: Kt <b>9540</b>. Salbiy — xarajat: Dt <b>9620</b>. Ta’sischilarning xorijiy valyutadagi ustav kapitaliga hissalari bo‘yicha kurs farqi qo‘shilgan kapitalda (8420) aks ettiriladi.</p>
<h3>Misol</h3><p>$10 000 import, kurs 12 600 ($1 000 uchun ming so‘m → 126 000 ming so‘m). Hisobot sanasida kurs 12 800 → kreditorlik 128 000: zarar 2 000 (Dt 9620 Kt 6010).</p>`,
`<h3>NAS 22 “Assets and liabilities in foreign currency”</h3><p>New edition (reg. No. 3587, 19.12.2024), in force from 01.01.2025. Books are kept in sums; foreign amounts are translated at the <b>Central Bank rate</b>.</p>
<h3>Translation</h3><ul><li>A transaction is recorded at the CB rate on the <b>transaction date</b>.</li><li><b>Monetary items</b> (foreign cash and bank balances, foreign-currency receivables and payables, loans) are retranslated at the <b>reporting date</b> rate (and on settlement).</li><li><b>Non-monetary items</b> — PPE, inventory, intangibles and <b>advances paid and received</b> — are not retranslated: they stay at the rate on the transaction (advance) date.</li></ul>
<h3>Exchange differences</h3><p>A gain is finance income: Cr <b>9540</b>. A loss is a finance cost: Dr <b>9620</b>. Differences on founders’ capital contributions in foreign currency go to additional capital (8420).</p>
<h3>Example</h3><p>Imports of $10,000 at a rate of 12,600 (thousand sum per $1,000 → 126,000 thousand sum). At the reporting date the rate is 12,800 → payable 128,000: loss 2,000 (Dr 9620 Cr 6010).</p>`),
t3('Курс ЦБ; денежные статьи пересчитываются, авансы и неденежные — нет; доход 9540, убыток 9620.', 'MB kursi; pul moddalari qayta hisoblanadi, bo‘naklar va nomonetarlar — yo‘q; daromad 9540, zarar 9620.', 'CB rate; monetary items retranslated, advances and non-monetary not; gains 9540, losses 9620.'));
GN('fx', '1234', 'exchange difference', (r) => {
  const usd = r.step(5, 200, 1), r1 = r.step(12000, 13200, 10), r2 = r1 + (r.step(-40, 40, 1) || 5) * 10, isRec = r.chance(0.5);
  const a1 = usd * r1 / 1000, a2 = usd * r2 / 1000, d = Math.round((a2 - a1) * 1000) / 1000, gain = isRec ? d > 0 : d < 0, abs = Math.abs(d);
  const what = isRec ? t3('дебиторка покупателя', 'xaridor debitorligi', 'a customer receivable') : t3('кредиторка поставщику', 'yetkazib beruvchiga kreditorlik', 'a supplier payable');
  const g = (ok, x) => t3((ok ? 'доход ' : 'убыток ') + S(x), (ok ? 'daromad ' : 'zarar ') + S(x), (ok ? 'gain ' : 'loss ') + S(x));
  return { k: 'mcq', q: t3('Валютная ' + what.ru + ': $' + usd + ' тыс. Курс ЦБ на дату операции ' + S(r1) + ' сум/$, на отчётную дату ' + S(r2) + '. Курсовая разница (тыс. сум)?', 'Valyutadagi ' + what.uz + ': $' + usd + ' ming. Operatsiya sanasidagi MB kursi ' + S(r1) + ' so‘m/$, hisobot sanasida ' + S(r2) + '. Kurs farqi (ming so‘m)?', 'A foreign-currency ' + what.en + ': $' + usd + 'k. CB rate on the transaction date ' + S(r1) + ' sum/$, at the reporting date ' + S(r2) + '. Exchange difference (thousand sum)?'),
    o: [g(gain, abs), g(!gain, abs), g(gain, Math.round(usd * r2 / 1000)), g(gain, abs * 2)], ex: t3('$' + usd + ' × (' + S(r2) + ' − ' + S(r1) + ') = ' + S(d) + '. ' + (gain ? 'Доход — Кт 9540.' : 'Убыток — Дт 9620.'), '$' + usd + ' × (' + S(r2) + ' − ' + S(r1) + ') = ' + S(d) + '. ' + (gain ? 'Daromad — Kt 9540.' : 'Zarar — Dt 9620.'), '$' + usd + ' × (' + S(r2) + ' − ' + S(r1) + ') = ' + S(d) + '. ' + (gain ? 'Gain: Cr 9540.' : 'Loss: Dr 9620.')) };
}, 3);
CB('fx', 'monetary or not', [
  [t3('Доллары на валютном счёте', 'Valyuta schyotidagi dollarlar', 'Dollars in a bank account'), 0], [t3('Долг иностранного покупателя в евро', 'Xorijiy xaridorning yevrodagi qarzi', 'A foreign customer’s debt in euros'), 0], [t3('Кредит банка в долларах', 'Dollardagi bank krediti', 'A dollar bank loan'), 0], [t3('Долг иностранному поставщику в рублях', 'Xorijiy yetkazib beruvchiga rubldagi qarz', 'A rouble debt to a foreign supplier'), 0],
  [t3('Аванс, выданный иностранному поставщику', 'Xorijiy yetkazib beruvchiga berilgan bo‘nak', 'An advance paid to a foreign supplier'), 1], [t3('Аванс, полученный от иностранного покупателя', 'Xorijiy xaridordan olingan bo‘nak', 'An advance received from a foreign customer'), 1], [t3('Импортный станок, купленный за доллары', 'Dollarga sotib olingan import stanok', 'An imported machine bought in dollars'), 1], [t3('Импортные материалы на складе', 'Ombordagi import materiallar', 'Imported materials in stock'), 1],
], [t3('Пересчитывается на отчётную дату', 'Hisobot sanasida qayta hisoblanadi', 'Retranslated at the reporting date'), t3('Не пересчитывается', 'Qayta hisoblanmaydi', 'Not retranslated')], '1234', 2, t3('По НСБУ 22:', '22-BHMS bo‘yicha:', 'Under NAS 22:'));
JB('fx', 'entries', [
  [t3('Положительная курсовая разница по валютному счёту', 'Valyuta schyoti bo‘yicha ijobiy kurs farqi', 'Exchange gain on a currency bank account'), '5210', '9540'],
  [t3('Отрицательная курсовая разница по валютной кредиторке', 'Valyutadagi kreditorlik bo‘yicha salbiy kurs farqi', 'Exchange loss on a foreign payable'), '9620', '6010'],
  [t3('Положительная курсовая разница по валютной дебиторке', 'Valyutadagi debitorlik bo‘yicha ijobiy kurs farqi', 'Exchange gain on a foreign receivable'), '4010', '9540'],
  [t3('Курсовая разница по вкладу учредителя в валюте (курс вырос)', 'Ta’sischining valyutadagi hissasi bo‘yicha kurs farqi (kurs oshdi)', 'Exchange difference on a founder’s currency contribution (rate rose)'), '4610', '8420'],
], '1234', 1);
Q('fx', 'rules')
  .mcq('1', ['По какому курсу пересчитывается валюта в учёте?', ['По курсу Центрального банка', 'По курсу коммерческого банка', 'По курсу договора', 'По среднему рыночному курсу за год'], 'НСБУ 22: курс ЦБ.'],
    ['Valyuta hisobda qaysi kurs bo‘yicha qayta hisoblanadi?', ['Markaziy bank kursi bo‘yicha', 'Tijorat banki kursi bo‘yicha', 'Shartnoma kursi bo‘yicha', 'Yil uchun o‘rtacha bozor kursi bo‘yicha'], '22-BHMS: MB kursi.'],
    ['Which rate is used to translate foreign currency?', ['The Central Bank rate', 'A commercial bank rate', 'The contract rate', 'The average market rate for the year'], 'NAS 22: the CB rate.'])
  .mcq('2', ['Отрицательная курсовая разница отражается на счёте…', ['9620', '9540', '9430', '8420'], '9620 — убытки от курсовой разницы (финансовая деятельность).'],
    ['Salbiy kurs farqi qaysi hisobvaraqda aks ettiriladi…', ['9620', '9540', '9430', '8420'], '9620 — kurs farqidan zararlar (moliyaviy faoliyat).'],
    ['An exchange loss is recorded in…', ['9620', '9540', '9430', '8420'], '9620 exchange losses (finance costs).'])
  .mcq('3', ['Выдан аванс $10 000 иностранному поставщику при курсе 12 500. На отчётную дату курс 12 900. Что делать?', ['Ничего: аванс не пересчитывается', 'Отразить доход 4 000 тыс. сум', 'Отразить убыток 4 000 тыс. сум', 'Пересчитать и отнести на 8420'], 'Авансы — неденежные статьи, остаются по курсу выдачи.'],
    ['Xorijiy yetkazib beruvchiga 12 500 kursida $10 000 bo‘nak berildi. Hisobot sanasida kurs 12 900. Nima qilish kerak?', ['Hech narsa: bo‘nak qayta hisoblanmaydi', '4 000 ming so‘m daromad aks ettirish', '4 000 ming so‘m zarar aks ettirish', 'Qayta hisoblab, 8420 ga olib borish'], 'Bo‘naklar — nomonetar moddalar, berilgan kursda qoladi.'],
    ['A $10,000 advance was paid to a foreign supplier at 12,500. At the reporting date the rate is 12,900. What now?', ['Nothing: advances are not retranslated', 'Record a gain of 4,000', 'Record a loss of 4,000', 'Retranslate to 8420'], 'Advances are non-monetary and stay at the payment-date rate.']);
TFS('fx', 'rules', '2', [
  [true, ['Импортный станок после принятия к учёту не пересчитывается при изменении курса.', 'ОС — неденежная статья.'], ['Import stanok hisobga qabul qilingandan keyin kurs o‘zgarganda qayta hisoblanmaydi.', 'AV — nomonetar modda.'], ['An imported machine is not retranslated after recognition when the rate changes.', 'PPE is a non-monetary item.']],
  [false, ['Положительная курсовая разница включается в выручку от реализации (9010).', 'Это доход от финансовой деятельности (9540).'], ['Ijobiy kurs farqi sotishdan tushumga (9010) kiritiladi.', 'Bu moliyaviy faoliyat daromadi (9540).'], ['An exchange gain is part of sales revenue (9010).', 'It is finance income (9540).']],
]);
LS('fx', [
  { k: 'explain', title: t3('Денежная или нет?', 'Pul moddasimi yoki yo‘q?', 'Monetary or not?'), html: t3('<p>Спросите: «Получим или отдадим фиксированное количество валюты?» Если да (деньги, долги, кредиты) — пересчитываем. Если получим товар или услугу (авансы, ОС, запасы) — нет.</p>', '<p>So‘rang: «Belgilangan miqdorda valyuta olamizmi yoki beramizmi?» Ha bo‘lsa (pul, qarzlar, kreditlar) — qayta hisoblaymiz. Tovar yoki xizmat olsak (bo‘naklar, AV, zaxiralar) — yo‘q.</p>', '<p>Ask: “Will we receive or pay a fixed amount of currency?” If yes (cash, debts, loans), retranslate. If we will receive goods or services (advances, PPE, stock), do not.</p>') },
  { k: 'formula', title: t3('Курсовая разница', 'Kurs farqi', 'Exchange difference'), f: 'FX amount × (closing rate − rate at transaction)', calc: '$10k × (12,800 − 12,600) = 2,000' },
], [
  { q: t3('Курс вырос; у нас валютная кредиторка. Результат?', 'Kurs oshdi; bizda valyutadagi kreditorlik. Natija?', 'The rate rose; we have a currency payable. Result?'), o: [t3('убыток (9620)', 'zarar (9620)', 'loss (9620)'), t3('доход (9540)', 'daromad (9540)', 'gain (9540)'), t3('ничего', 'hech narsa', 'nothing')], a: 0, ex: t3('Долг в сумах вырос.', 'So‘mdagi qarz oshdi.', 'The debt in sums grew.') },
]);
GL('fx', [
  ['Monetary item', t3('Денежная статья', 'Pul moddasi', 'Monetary item'), t3('Деньги и права/обязательства получить или заплатить фиксированную сумму валюты.', 'Pul va belgilangan valyuta summasini olish/to‘lash huquq va majburiyatlari.', 'Cash and rights or obligations to receive or pay a fixed amount of currency.')],
  ['Exchange difference', t3('Курсовая разница', 'Kurs farqi', 'Exchange difference'), t3('Разница от пересчёта валютной статьи по разным курсам.', 'Valyuta moddasini turli kurslarda qayta hisoblashdan farq.', 'The difference from translating an item at different rates.')],
]);

/* ============================ lease ============================ */
TH('lease', t3(
`<h3>НСБУ 6 «Учёт аренды»</h3><p>Действующий стандарт (рег. № 1946 от 2009 года); с 2026–2027 годов его заменит НСФО «Аренда». Аренда делится на <b>финансовую</b> и <b>операционную</b>.</p>
<h3>Финансовая аренда (лизинг)</h3><p>Аренда признаётся финансовой, если выполняется хотя бы один из признаков: право собственности переходит к арендатору в конце срока; арендатор может выкупить объект по фиксированной (заниженной) цене; срок аренды превышает <b>80%</b> срока службы объекта; приведённая стоимость арендных платежей превышает <b>90%</b> стоимости объекта; объект специализированный и подходит только арендатору.</p><ul><li>У <b>арендатора</b> объект учитывается как ОС на счёте <b>0300</b> «ОС, полученные по финансовой аренде» с обязательством (7900/6900) и амортизируется им; платежи делятся на погашение долга и проценты (9610).</li><li>У <b>арендодателя</b> объект списывается, отражается дебиторка по финансовой аренде и процентный доход; учитывается за балансом на 010.</li></ul>
<h3>Операционная аренда</h3><p>Объект остаётся на балансе и амортизируется у <b>арендодателя</b>, который признаёт доход: Дт 4010 Кт 9350. <b>Арендатор</b> учитывает объект за балансом на счёте <b>001</b> и относит арендную плату на расходы (2010/2510/9420…) равномерно.</p>`,
`<h3>6-BHMS «Ijara hisobi»</h3><p>Amaldagi standart (№ 1946, 2009 yil); 2026–2027 yillardan uni «Ijara» MHMS almashtiradi. Ijara <b>moliyaviy</b> va <b>operatsion</b>ga bo‘linadi.</p>
<h3>Moliyaviy ijara (lizing)</h3><p>Kamida bitta belgi bajarilsa, ijara moliyaviy deb tan olinadi: muddat oxirida mulk huquqi ijarachiga o‘tadi; ijarachi ob’ektni belgilangan (pasaytirilgan) narxda sotib olishi mumkin; ijara muddati ob’ekt xizmat muddatining <b>80%</b> idan oshadi; ijara to‘lovlarining diskontlangan qiymati ob’ekt qiymatining <b>90%</b> idan oshadi; ob’ekt ixtisoslashgan va faqat ijarachiga mos.</p><ul><li><b>Ijarachida</b> ob’ekt <b>0300</b> «Moliyaviy ijara bo‘yicha olingan AV» hisobvarag‘ida majburiyat (7900/6900) bilan AV sifatida hisobga olinadi va u tomonidan amortizatsiya qilinadi; to‘lovlar qarzni qoplash va foizlarga (9610) bo‘linadi.</li><li><b>Ijaraga beruvchida</b> ob’ekt hisobdan chiqariladi, moliyaviy ijara bo‘yicha debitorlik va foiz daromadi aks ettiriladi; balansdan tashqari 010 da hisobga olinadi.</li></ul>
<h3>Operatsion ijara</h3><p>Ob’ekt <b>ijaraga beruvchining</b> balansida qoladi va u tomonidan amortizatsiya qilinadi, u daromadni tan oladi: Dt 4010 Kt 9350. <b>Ijarachi</b> ob’ektni balansdan tashqari <b>001</b> hisobvarag‘ida hisobga oladi va ijara haqini bir tekis xarajatlarga (2010/2510/9420…) oladi.</p>`,
`<h3>NAS 6 “Leases”</h3><p>The current standard (reg. No. 1946, 2009); from 2026–2027 it will be replaced by NFRS “Leases”. Leases are <b>finance</b> or <b>operating</b>.</p>
<h3>Finance lease</h3><p>A lease is a finance lease if at least one feature applies: ownership passes to the lessee at the end; the lessee can buy the asset at a fixed (bargain) price; the lease term exceeds <b>80%</b> of the asset’s life; the present value of payments exceeds <b>90%</b> of the asset’s value; the asset is specialised for the lessee only.</p><ul><li>The <b>lessee</b> shows the asset as PPE in account <b>0300</b> “Assets under finance leases” with a liability (7900/6900) and depreciates it; payments split into capital and interest (9610).</li><li>The <b>lessor</b> derecognises the asset and shows a lease receivable and interest income; it tracks the asset off-balance in 010.</li></ul>
<h3>Operating lease</h3><p>The asset stays on the <b>lessor’s</b> balance sheet and is depreciated by it; the lessor recognises income: Dr 4010 Cr 9350. The <b>lessee</b> tracks it off-balance in account <b>001</b> and expenses the rent (2010/2510/9420…) evenly.</p>`),
t3('Финансовая: >80% срока службы или >90% стоимости, выкуп, переход права; у арендатора — 0300. Операционная: у арендатора — за балансом 001.', 'Moliyaviy: xizmat muddatining >80% yoki qiymatning >90%, sotib olish, huquq o‘tishi; ijarachida — 0300. Operatsion: ijarachida — balansdan tashqari 001.', 'Finance: >80% of life or >90% of value, bargain purchase, title passes; lessee uses 0300. Operating: lessee tracks it in 001.'));
GN('lease', '1234', 'classify', (r) => {
  const life = r.pick([5, 8, 10, 12, 20]), term = r.int(1, life), val = r.step(100, 900, 10) * 1000, pv = r.step(Math.round(val * 0.3 / 1000), Math.round(val * 0.98 / 1000), 1) * 1000, opt = r.chance(0.2);
  const fin = term / life > 0.8 || pv / val > 0.9 || opt;
  return { k: 'mcq', q: t3('Срок службы объекта ' + life + ' лет, срок аренды ' + term + ' лет. Стоимость объекта ' + S(val) + ', приведённая стоимость платежей ' + S(pv) + '. ' + (opt ? 'Есть право выкупа за символическую цену.' : 'Права выкупа нет, право собственности не переходит.') + ' Какая это аренда по НСБУ 6?', 'Ob’ekt xizmat muddati ' + life + ' yil, ijara muddati ' + term + ' yil. Ob’ekt qiymati ' + S(val) + ', to‘lovlarning diskontlangan qiymati ' + S(pv) + '. ' + (opt ? 'Ramziy narxda sotib olish huquqi bor.' : 'Sotib olish huquqi yo‘q, mulk huquqi o‘tmaydi.') + ' 6-BHMS bo‘yicha bu qanday ijara?', 'Asset life ' + life + ' years, lease term ' + term + ' years. Asset value ' + S(val) + ', PV of payments ' + S(pv) + '. ' + (opt ? 'There is an option to buy for a token price.' : 'No purchase option; ownership does not pass.') + ' Which type of lease under NAS 6?'),
    o: fin ? [t3('Финансовая', 'Moliyaviy', 'Finance lease'), t3('Операционная', 'Operatsion', 'Operating lease')] : [t3('Операционная', 'Operatsion', 'Operating lease'), t3('Финансовая', 'Moliyaviy', 'Finance lease')],
    ex: t3('Срок ' + Math.round(term / life * 100) + '% (>80%?), PV ' + Math.round(pv / val * 100) + '% (>90%?)' + (opt ? ', выкуп — да' : '') + '.', 'Muddat ' + Math.round(term / life * 100) + '% (>80%?), PV ' + Math.round(pv / val * 100) + '% (>90%?)' + (opt ? ', sotib olish — ha' : '') + '.', 'Term ' + Math.round(term / life * 100) + '% (>80%?), PV ' + Math.round(pv / val * 100) + '% (>90%?)' + (opt ? ', bargain purchase — yes' : '') + '.') };
}, 3);
JB('lease', 'entries', [
  [t3('Арендатор получил оборудование по договору финансовой аренды', 'Ijarachi moliyaviy ijara shartnomasi bo‘yicha uskuna oldi', 'Lessee receives equipment under a finance lease'), '0300', '7900'],
  [t3('Арендодатель начислил доход от операционной аренды', 'Ijaraga beruvchi operatsion ijaradan daromad hisobladi', 'Lessor accrues operating lease income'), '4010', '9350'],
  [t3('Арендатор начислил проценты по финансовой аренде', 'Ijarachi moliyaviy ijara bo‘yicha foizlarni hisobladi', 'Lessee accrues finance-lease interest'), '9610', '6920'],
  [t3('Арендатор начислил арендную плату за офис (операционная аренда)', 'Ijarachi ofis uchun ijara haqini hisobladi (operatsion ijara)', 'Lessee accrues office rent (operating lease)'), '9420', '6010'],
], '1234', 1);
Q('lease', 'rules')
  .mcq('1', ['Где арендатор учитывает объект, полученный в операционную аренду?', ['За балансом на счёте 001', 'На счёте 0300', 'На счёте 0100', 'Не учитывает вовсе'], 'Объект остаётся у арендодателя.'],
    ['Ijarachi operatsion ijaraga olingan ob’ektni qayerda hisobga oladi?', ['Balansdan tashqari 001 hisobvarag‘ida', '0300 hisobvarag‘ida', '0100 hisobvarag‘ida', 'Umuman hisobga olmaydi'], 'Ob’ekt ijaraga beruvchida qoladi.'],
    ['Where does a lessee record an asset under an operating lease?', ['Off-balance, account 001', 'Account 0300', 'Account 0100', 'Nowhere'], 'The asset stays with the lessor.'])
  .mcq('2', ['Кто начисляет амортизацию по объекту в финансовой аренде?', ['Арендатор', 'Арендодатель', 'Оба пополам', 'Никто'], 'Объект в финансовой аренде — ОС арендатора (0300).'],
    ['Moliyaviy ijaradagi ob’ekt bo‘yicha amortizatsiyani kim hisoblaydi?', ['Ijarachi', 'Ijaraga beruvchi', 'Ikkalasi teng', 'Hech kim'], 'Moliyaviy ijaradagi ob’ekt — ijarachining AV (0300).'],
    ['Who depreciates an asset under a finance lease?', ['The lessee', 'The lessor', 'Both, half each', 'Nobody'], 'It is the lessee’s PPE (0300).']);
TFS('lease', 'rules', '2', [
  [true, ['Если срок аренды превышает 80% срока службы объекта, аренда признаётся финансовой.', 'Это один из критериев НСБУ 6.'], ['Ijara muddati ob’ekt xizmat muddatining 80% idan oshsa, ijara moliyaviy deb tan olinadi.', 'Bu 6-BHMS mezonlaridan biri.'], ['If the lease term exceeds 80% of the asset’s life, it is a finance lease.', 'One of the NAS 6 criteria.']],
  [false, ['При операционной аренде арендатор отражает объект на счёте 0100.', 'Объект учитывается у арендатора за балансом (001).'], ['Operatsion ijarada ijarachi ob’ektni 0100 hisobvarag‘ida aks ettiradi.', 'Ob’ekt ijarachida balansdan tashqari (001) hisobga olinadi.'], ['Under an operating lease the lessee shows the asset in 0100.', 'The lessee tracks it off-balance (001).']],
]);
LS('lease', [
  { k: 'explain', title: t3('Кто «владелец по сути»?', 'Mohiyatan «egasi» kim?', 'Who is the owner in substance?'), html: t3('<p>Финансовая аренда — это по сути покупка в рассрочку: риски и выгоды у арендатора, он ставит объект на баланс (0300). Операционная — обычный наём: объект у арендодателя, арендатор платит за пользование.</p>', '<p>Moliyaviy ijara — mohiyatan bo‘lib to‘lash bilan xarid: xatar va naf ijarachida, u ob’ektni balansga oladi (0300). Operatsion — oddiy yollash: ob’ekt ijaraga beruvchida, ijarachi foydalanish uchun to‘laydi.</p>', '<p>A finance lease is in substance a purchase on credit: the lessee has the risks and rewards and puts the asset on its balance sheet (0300). An operating lease is plain hire: the asset stays with the lessor and the lessee pays for use.</p>') },
], [
  { q: t3('Срок аренды 9 из 10 лет. Тип?', 'Ijara muddati 10 yildan 9 yil. Turi?', 'Lease term 9 of 10 years. Type?'), o: [t3('финансовая', 'moliyaviy', 'finance'), t3('операционная', 'operatsion', 'operating')], a: 0, ex: '90% > 80%.' },
]);
GL('lease', [
  ['Finance lease', t3('Финансовая аренда (лизинг)', 'Moliyaviy ijara (lizing)', 'Finance lease'), t3('Аренда, передающая арендатору практически все риски и выгоды.', 'Ijarachiga deyarli barcha xatar va naflarni o‘tkazuvchi ijara.', 'A lease that passes substantially all risks and rewards to the lessee.')],
  ['Operating lease', t3('Операционная аренда', 'Operatsion ijara', 'Operating lease'), t3('Любая аренда, не являющаяся финансовой.', 'Moliyaviy bo‘lmagan har qanday ijara.', 'Any lease that is not a finance lease.')],
]);

/* ============================ grant ============================ */
TH('grant', t3(
`<h3>НСБУ 10 «Учёт государственной помощи и раскрытие данной информации»</h3><p>Новая редакция (рег. № 3534 от 24.07.2024) действует с 25.07.2024. Государственная помощь — действия государства, дающие организации экономическую выгоду: <b>гранты (субсидии)</b> деньгами или имуществом, льготные займы, налоговые и иные льготы.</p>
<h3>Признание</h3><p>Грант признаётся, когда есть обоснованная уверенность, что организация <b>выполнит условия</b> и <b>получит</b> его. Получение: Дт 5110 (0100…) Кт 8810/8820 «Целевые поступления».</p>
<h3>Отнесение на доходы</h3><p>Грант признаётся доходом <b>систематически</b> в тех периодах, в которых признаются расходы, которые он должен компенсировать: грант на покупку ОС — пропорционально амортизации этого ОС; грант на покрытие расходов — в периоде этих расходов. Дт 8810 Кт 9390.</p>
<h3>Возврат</h3><p>Если условия нарушены и грант нужно вернуть — уменьшается остаток целевых поступлений, сверх него — расход.</p>
<h3>Раскрытие</h3><p>Учётная политика по помощи, виды и суммы помощи, невыполненные условия и условные обязательства.</p>`,
`<h3>10-BHMS «Davlat yordami hisobi va ushbu axborotni oshkor qilish»</h3><p>Yangi tahriri (№ 3534, 24.07.2024) 25.07.2024 dan amal qiladi. Davlat yordami — tashkilotga iqtisodiy naf beradigan davlat harakatlari: pul yoki mol-mulk bilan <b>grantlar (subsidiyalar)</b>, imtiyozli qarzlar, soliq va boshqa imtiyozlar.</p>
<h3>Tan olish</h3><p>Tashkilot <b>shartlarni bajarishi</b> va uni <b>olishiga</b> asosli ishonch bo‘lganda grant tan olinadi. Olish: Dt 5110 (0100…) Kt 8810/8820 «Maqsadli tushumlar».</p>
<h3>Daromadga olib borish</h3><p>Grant u qoplashi kerak bo‘lgan xarajatlar tan olinadigan davrlarda <b>tizimli</b> ravishda daromad sifatida tan olinadi: AV xaridi uchun grant — shu AV amortizatsiyasiga mutanosib; xarajatlarni qoplash uchun grant — shu xarajatlar davrida. Dt 8810 Kt 9390.</p>
<h3>Qaytarish</h3><p>Shartlar buzilsa va grantni qaytarish kerak bo‘lsa — maqsadli tushumlar qoldig‘i kamayadi, undan ortig‘i — xarajat.</p>
<h3>Oshkor qilish</h3><p>Yordam bo‘yicha hisob siyosati, yordam turlari va summalari, bajarilmagan shartlar va shartli majburiyatlar.</p>`,
`<h3>NAS 10 “Government assistance and its disclosure”</h3><p>New edition (reg. No. 3534, 24.07.2024), in force from 25.07.2024. Government assistance is state action that gives the entity an economic benefit: <b>grants (subsidies)</b> in cash or assets, soft loans, tax and other reliefs.</p>
<h3>Recognition</h3><p>A grant is recognised when there is reasonable assurance that the entity will <b>comply with the conditions</b> and <b>receive</b> it. Receipt: Dr 5110 (0100…) Cr 8810/8820 “Targeted receipts”.</p>
<h3>Income</h3><p>A grant is recognised as income <b>systematically</b> in the periods in which the related costs are recognised: a grant for PPE in line with that asset’s depreciation; a grant for expenses in the period of those expenses. Dr 8810 Cr 9390.</p>
<h3>Repayment</h3><p>If conditions are broken and the grant must be repaid, the remaining targeted receipts are reduced first; any excess is an expense.</p>
<h3>Disclosure</h3><p>The policy for assistance, types and amounts received, unmet conditions and contingencies.</p>`),
t3('Признаётся при уверенности в условиях и получении; в доход — в периодах соответствующих расходов (для ОС — по амортизации).', 'Shartlar va olishga ishonch bo‘lganda tan olinadi; daromadga — tegishli xarajatlar davrlarida (AV uchun — amortizatsiya bo‘yicha).', 'Recognised when conditions and receipt are reasonably assured; income in the periods of the related costs (for PPE, with depreciation).'));
GN('grant', '1234', 'grant income', (r) => {
  const g = r.step(60, 600, 6) * 1000, life = r.pick([4, 5, 6, 10]), y = g / life;
  return { k: 'mcq', q: t3('Получен госгрант ' + S(g) + ' тыс. сум на покупку оборудования со сроком службы ' + life + ' лет (прямолинейная амортизация). Какую сумму гранта признать доходом за год?', 'Uskuna xaridi uchun ' + S(g) + ' ming so‘m davlat granti olindi, xizmat muddati ' + life + ' yil (to‘g‘ri chiziqli amortizatsiya). Yil uchun grantning qancha summasi daromad sifatida tan olinadi?', 'A state grant of ' + S(g) + ' thousand sum was received to buy equipment with a ' + life + '-year life (straight-line). How much grant income for the year?'),
    o: opts(r, y, [g, 0, g / 2], (x) => S(Math.round(x))), ex: t3('Пропорционально амортизации: ' + S(g) + ' / ' + life + ' = ' + S(y) + '. Дт 8810 Кт 9390.', 'Amortizatsiyaga mutanosib: ' + S(g) + ' / ' + life + ' = ' + S(y) + '. Dt 8810 Kt 9390.', 'In line with depreciation: ' + S(g) + ' / ' + life + ' = ' + S(y) + '. Dr 8810 Cr 9390.') };
}, 2);
JB('grant', 'entries', [
  [t3('Получен госгрант на расчётный счёт', 'Hisob-kitob schyotiga davlat granti olindi', 'State grant received in the bank'), '5110', '8810'],
  [t3('Получена субсидия из бюджета', 'Byudjetdan subsidiya olindi', 'Budget subsidy received'), '5110', '8820'],
  [t3('Часть гранта признана доходом пропорционально амортизации', 'Grantning bir qismi amortizatsiyaga mutanosib daromad sifatida tan olindi', 'Part of a grant recognised as income with depreciation'), '8810', '9390'],
  [t3('Получено оборудование в виде государственного гранта', 'Davlat granti sifatida uskuna olindi', 'Equipment received as a state grant'), '0100', '8810'],
  [t3('Возвращена часть гранта из-за нарушения условий', 'Shartlar buzilgani sababli grantning bir qismi qaytarildi', 'Part of a grant repaid after a breach of conditions'), '8810', '5110'],
], '1234', 1);
Q('grant', 'rules')
  .mcq('1', ['Когда признаётся госгрант?', ['Когда есть обоснованная уверенность в выполнении условий и получении', 'Только после проверки налоговым органом', 'Когда подана заявка', 'В конце срока гранта'], 'Два условия: выполнение условий и получение.'],
    ['Davlat granti qachon tan olinadi?', ['Shartlar bajarilishi va olinishiga asosli ishonch bo‘lganda', 'Faqat soliq organi tekshirgandan keyin', 'Ariza berilganda', 'Grant muddati oxirida'], 'Ikki shart: shartlarni bajarish va olish.'],
    ['When is a state grant recognised?', ['When compliance and receipt are reasonably assured', 'Only after a tax audit', 'When the application is filed', 'At the end of the grant term'], 'Two conditions: compliance and receipt.'])
  .mcq('2', ['Грант на покупку ОС признаётся доходом…', ['пропорционально амортизации этого ОС', 'сразу при получении', 'при продаже ОС', 'никогда'], 'Доход сопоставляется с расходами, которые грант компенсирует.'],
    ['AV xaridi uchun grant daromad sifatida qanday tan olinadi…', ['shu AV amortizatsiyasiga mutanosib', 'olinganda darhol', 'AV sotilganda', 'hech qachon'], 'Daromad grant qoplaydigan xarajatlar bilan solishtiriladi.'],
    ['A grant for PPE becomes income…', ['in line with that asset’s depreciation', 'at once on receipt', 'when the asset is sold', 'never'], 'Income is matched with the costs the grant covers.']);
TFS('grant', 'rules', '2', [
  [true, ['Налоговые льготы тоже являются формой государственной помощи.', 'НСБУ 10 охватывает и неденежную помощь.'], ['Soliq imtiyozlari ham davlat yordamining bir shakli.', '10-BHMS nomonetar yordamni ham qamrab oladi.'], ['Tax reliefs are also a form of government assistance.', 'NAS 10 covers non-cash help too.']],
]);
LS('grant', [
  { k: 'example', title: t3('Грант на станок', 'Stanok uchun grant', 'A grant for a machine'), html: t3('<p>Грант 120 000 на станок со сроком 6 лет. Каждый год: амортизация станка 20 000 (расход) и доход от гранта 20 000 (Дт 8810 Кт 9390). Через 6 лет остаток гранта — ноль.</p>', '<p>Muddati 6 yil bo‘lgan stanok uchun 120 000 grant. Har yili: stanok amortizatsiyasi 20 000 (xarajat) va grantdan daromad 20 000 (Dt 8810 Kt 9390). 6 yildan keyin grant qoldig‘i — nol.</p>', '<p>A 120,000 grant for a 6-year machine. Each year: depreciation 20,000 (expense) and grant income 20,000 (Dr 8810 Cr 9390). After 6 years the grant balance is nil.</p>') },
], [
  { q: t3('Получение гранта на счёт: проводка?', 'Hisobga grant olish: yozuv?', 'Grant received in the bank: entry?'), o: [E('5110', '8810'), E('5110', '9390'), E('8810', '5110')], a: 0, ex: t3('Целевые поступления.', 'Maqsadli tushumlar.', 'Targeted receipts.') },
]);
GL('grant', [['Government grant', t3('Государственный грант (субсидия)', 'Davlat granti (subsidiya)', 'Government grant'), t3('Помощь государства в виде передачи ресурсов при выполнении условий.', 'Shartlar bajarilganda resurslarni berish ko‘rinishidagi davlat yordami.', 'State help by transferring resources in return for meeting conditions.')]]);
