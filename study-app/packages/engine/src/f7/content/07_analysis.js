// Area C: ratios, interpretation and limitations, statement of cash flows (IAS 7), not-for-profit entities.
import { TH, Q, TFS, GN, LS, GL, FM, HC, t3, opts, $ } from '../kit.js';
import { N } from '../../core.js';

const r0 = (x) => Math.round(x);
const r1 = (x) => Math.round(x * 10) / 10;
const k$ = (x) => '$' + N(x) + 'k';
const pc1 = (x) => r1(x).toFixed(1) + '%';
const tbl = (head, rows) => '<table class="tbl"><tr>' + head.map((h) => '<th>' + h + '</th>').join('') + '</tr>' + rows.map((r) => '<tr>' + r.map((c) => '<td>' + (typeof c === 'number' ? N(c) : c) + '</td>').join('') + '</tr>').join('') + '</table>';

/* random company data in $000 */
function company(r) {
  const rev = r.step(8000, 30000, 100), gpm = r.int(25, 45), cos = r0(rev * (1 - gpm / 100) / 10) * 10, gp = rev - cos;
  const opex = r0(gp * r.int(40, 70) / 100 / 10) * 10, op = gp - opex, fin = r.step(80, 600, 10), pbt = op - fin, tax = r0(pbt * 0.25 / 10) * 10, pat = pbt - tax;
  const inv = r0(cos * r.int(40, 110) / 365 / 10) * 10, rec = r0(rev * r.int(30, 75) / 365 / 10) * 10, cash = r.step(0, 900, 10), pay = r0(cos * r.int(35, 80) / 365 / 10) * 10, od = cash ? 0 : r.step(100, 600, 10);
  const loans = r.step(1500, 8000, 100), sc = r.step(1000, 4000, 100), re = r.step(2000, 9000, 100), equity = sc + re, ncl = loans;
  const ca = inv + rec + cash, cl = pay + od + r.step(100, 400, 10), nca = equity + ncl + cl - ca;
  return { rev, cos, gp, opex, op, fin, pbt, tax, pat, inv, rec, cash, pay, od, loans, sc, re, equity, ca, cl, nca, ce: equity + loans };
}
const RATIOS = {
  gpm: [t3('Валовая маржа (gross profit margin), %', 'Yalpi marja (gross profit margin), %', 'Gross profit margin, %'), (c) => (c.gp / c.rev) * 100, 'GP / revenue'],
  opm: [t3('Операционная маржа, %', 'Operatsion marja, %', 'Operating profit margin, %'), (c) => (c.op / c.rev) * 100, 'Operating profit / revenue'],
  roce: [t3('ROCE, %', 'ROCE, %', 'ROCE, %'), (c) => (c.op / c.ce) * 100, 'Operating profit / (equity + non-current debt)'],
  at: [t3('Оборачиваемость капитала (asset turnover), раз', 'Kapital aylanishi (asset turnover), marta', 'Asset turnover, times'), (c) => c.rev / c.ce, 'Revenue / capital employed'],
  cur: [t3('Current ratio, :1', 'Current ratio, :1', 'Current ratio, :1'), (c) => c.ca / c.cl, 'CA / CL'],
  quick: [t3('Quick ratio, :1', 'Quick ratio, :1', 'Quick ratio, :1'), (c) => (c.ca - c.inv) / c.cl, '(CA − inventory) / CL'],
  invd: [t3('Оборачиваемость запасов, дней', 'Zaxira aylanishi, kun', 'Inventory holding period, days'), (c) => (c.inv / c.cos) * 365, 'Inventory / COS × 365'],
  recd: [t3('Срок погашения дебиторки, дней', 'Debitorlik muddati, kun', 'Receivables collection period, days'), (c) => (c.rec / c.rev) * 365, 'Receivables / revenue × 365'],
  payd: [t3('Срок оплаты кредиторки, дней', 'Kreditorlik muddati, kun', 'Payables payment period, days'), (c) => (c.pay / c.cos) * 365, 'Payables / COS × 365'],
  gear: [t3('Gearing (долг / капитал), %', 'Gearing (qarz / kapital), %', 'Gearing (debt / equity), %'), (c) => (c.loans / c.equity) * 100, 'Debt / equity'],
  icov: [t3('Покрытие процентов, раз', 'Foizlarni qoplash, marta', 'Interest cover, times'), (c) => c.op / c.fin, 'Operating profit / finance costs'],
};
const statement = (c) => ({
  ru: tbl(['$000', ''], [['Выручка', c.rev], ['Себестоимость', c.cos], ['Валовая прибыль', c.gp], ['Операционная прибыль', c.op], ['Финансовые расходы', c.fin], ['Запасы', c.inv], ['Дебиторская задолженность', c.rec], ['Денежные средства', c.cash], ['Оборотные активы', c.ca], ['Кредиторская задолженность', c.pay], ['Текущие обязательства', c.cl], ['Капитал (equity)', c.equity], ['Долгосрочные займы', c.loans]]),
  uz: tbl(['$000', ''], [['Tushum', c.rev], ['Tannarx', c.cos], ['Yalpi foyda', c.gp], ['Operatsion foyda', c.op], ['Moliyaviy xarajatlar', c.fin], ['Zaxiralar', c.inv], ['Debitorlik qarzi', c.rec], ['Pul mablag‘lari', c.cash], ['Aylanma aktivlar', c.ca], ['Kreditorlik qarzi', c.pay], ['Joriy majburiyatlar', c.cl], ['Kapital (equity)', c.equity], ['Uzoq muddatli qarzlar', c.loans]]),
  en: tbl(['$000', ''], [['Revenue', c.rev], ['Cost of sales', c.cos], ['Gross profit', c.gp], ['Operating profit', c.op], ['Finance costs', c.fin], ['Inventory', c.inv], ['Trade receivables', c.rec], ['Cash', c.cash], ['Current assets', c.ca], ['Trade payables', c.pay], ['Current liabilities', c.cl], ['Equity', c.equity], ['Non-current loans', c.loans]]),
});

/* ============================ ratio ============================ */
TH('ratio', t3(
`<h3>Группы коэффициентов</h3><ul><li><b>Рентабельность:</b> GP margin = GP / revenue; operating margin = PBIT / revenue; <b>ROCE</b> = PBIT / capital employed (equity + долгосрочный долг); ROCE = margin × asset turnover.</li><li><b>Ликвидность:</b> current ratio = CA / CL; quick (acid test) = (CA − запасы) / CL.</li><li><b>Эффективность оборотного капитала:</b> inventory days = запасы / COS × 365; receivables days = дебиторка / выручка × 365; payables days = кредиторка / COS (или закупки) × 365.</li><li><b>Платёжеспособность:</b> gearing = долг / equity (или долг / (долг + equity)); interest cover = PBIT / финансовые расходы.</li><li><b>Инвесторские:</b> EPS, P/E = цена / EPS, dividend yield = дивиденд на акцию / цена, dividend cover = EPS / DPS.</li></ul>
<h3>Правила расчёта на экзамене</h3><p>Используйте закрывающие остатки, если не сказано иначе. Включайте в долг займы и обязательства по аренде (если сказано). Округляйте до 1 знака. Всегда считайте оба года — сравнение важнее цифры.</p>`,
`<h3>Koeffitsiyent guruhlari</h3><ul><li><b>Rentabellik:</b> GP margin = GP / revenue; operating margin = PBIT / revenue; <b>ROCE</b> = PBIT / capital employed (equity + uzoq muddatli qarz); ROCE = margin × asset turnover.</li><li><b>Likvidlik:</b> current ratio = CA / CL; quick (acid test) = (CA − zaxiralar) / CL.</li><li><b>Aylanma kapital samaradorligi:</b> inventory days = zaxiralar / COS × 365; receivables days = debitorlik / tushum × 365; payables days = kreditorlik / COS (yoki xaridlar) × 365.</li><li><b>To‘lovga qobiliyat:</b> gearing = qarz / equity (yoki qarz / (qarz + equity)); interest cover = PBIT / moliyaviy xarajatlar.</li><li><b>Investor ko‘rsatkichlari:</b> EPS, P/E = narx / EPS, dividend yield = aksiyaga dividend / narx, dividend cover = EPS / DPS.</li></ul>
<h3>Imtihonda hisoblash qoidalari</h3><p>Boshqacha aytilmasa yakuniy qoldiqlardan foydalaning. Qarzga kreditlar va ijara majburiyatlarini (aytilgan bo‘lsa) kiriting. 1 xonagacha yaxlitlang. Har doim ikkala yilni hisoblang — taqqoslash raqamdan muhimroq.</p>`,
`<h3>Ratio groups</h3><ul><li><b>Profitability:</b> GP margin = GP / revenue; operating margin = PBIT / revenue; <b>ROCE</b> = PBIT / capital employed (equity + non-current debt); ROCE = margin × asset turnover.</li><li><b>Liquidity:</b> current ratio = CA / CL; quick (acid test) = (CA − inventory) / CL.</li><li><b>Working capital efficiency:</b> inventory days = inventory / COS × 365; receivables days = receivables / revenue × 365; payables days = payables / COS (or purchases) × 365.</li><li><b>Solvency:</b> gearing = debt / equity (or debt / (debt + equity)); interest cover = PBIT / finance costs.</li><li><b>Investor ratios:</b> EPS, P/E = price / EPS, dividend yield = DPS / price, dividend cover = EPS / DPS.</li></ul>
<h3>Exam conventions</h3><p>Use closing balances unless told otherwise. Include loans and lease liabilities in debt (if stated). Round to one decimal place. Always calculate both years — the comparison matters more than the number.</p>`),
t3('ROCE = PBIT / (equity + долгосрочный долг) = margin × asset turnover.', 'ROCE = PBIT / (equity + uzoq muddatli qarz) = margin × asset turnover.', 'ROCE = PBIT / (equity + non-current debt) = margin × asset turnover.'));

GN('ratio', '1234', 'single ratio', (r) => {
  const c = company(r), key = r.pick(Object.keys(RATIOS)), [name, f, formula] = RATIOS[key], v = f(c);
  const unitPct = name.en.includes('%'), fmt = unitPct ? pc1 : (x) => r1(x).toFixed(key === 'cur' || key === 'quick' ? 2 : 1);
  const other = Object.keys(RATIOS).filter((x) => x !== key).map((x) => RATIOS[x][1](c)).filter((x) => Math.abs(x - v) > 0.5);
  const st = statement(c);
  return { k: 'mcq', q: t3('Данные компании ($000):' + st.ru + 'Рассчитайте: <b>' + name.ru + '</b>', 'Kompaniya ma’lumotlari ($000):' + st.uz + 'Hisoblang: <b>' + name.uz + '</b>', 'Company data ($000):' + st.en + 'Calculate: <b>' + name.en + '</b>'),
    o: opts(r, v, [v * 1.15, v * 0.85, ...other.slice(0, 2)], fmt),
    ex: t3(formula + ' = ' + fmt(v) + '.', formula + ' = ' + fmt(v) + '.', formula + ' = ' + fmt(v) + '.') };
});
GN('ratio', '4', 'Section C interpretation', (r) => {
  const c = company(r), st = statement(c), keys = ['gpm', 'opm', 'roce', 'cur', 'quick', 'recd', 'invd', 'gear'], marks = [2, 2, 3, 2, 2, 3, 3, 3];
  const parts = keys.map((key, i) => { const [name, f, formula] = RATIOS[key], v = f(c), d = key === 'cur' || key === 'quick' ? 2 : 1;
    return { k: 'num', m: marks[i], q: name, a: Math.round(v * Math.pow(10, d)) / Math.pow(10, d), dp: d, tol: d === 2 ? 0.02 : 0.15, unit: name.en.includes('%') ? '%' : '', ex: t3(formula, formula, formula) }; });
  return { k: 'multi', sb: true, q: t3('<b>Section C — анализ отчётности (20 баллов).</b> Данные компании Navoi Trade Co за год ($000):' + st.ru + 'Рассчитайте коэффициенты (1 знак после запятой, ликвидность — 2 знака):', '<b>Section C — hisobot tahlili (20 ball).</b> Navoi Trade Co kompaniyasining yillik ma’lumotlari ($000):' + st.uz + 'Koeffitsiyentlarni hisoblang (verguldan keyin 1 xona, likvidlik — 2 xona):', '<b>Section C — interpreting financial statements (20 marks).</b> Navoi Trade Co data for the year ($000):' + st.en + 'Calculate the ratios (1 decimal place; liquidity ratios 2 decimal places):'), parts, ex: t3('Сравнивайте с прошлым годом и отраслью; объясняйте причины, а не только цифры.', 'O‘tgan yil va soha bilan solishtiring; faqat raqamlarni emas, sabablarni tushuntiring.', 'Compare with the prior year and the sector; explain causes, not just numbers.') };
}, 2);
Q('ratio', 'definitions')
  .mcq('1', ['Quick ratio отличается от current ratio тем, что исключает:', ['Запасы', 'Денежные средства', 'Дебиторку', 'Кредиторку'], 'Запасы — наименее ликвидный оборотный актив.'],
    ['Quick ratio current ratio’dan nimani chiqarib tashlashi bilan farq qiladi?', ['Zaxiralar', 'Pul mablag‘lari', 'Debitorlik', 'Kreditorlik'], 'Zaxiralar — eng kam likvid aylanma aktiv.'],
    ['The quick ratio differs from the current ratio by excluding:', ['Inventory', 'Cash', 'Receivables', 'Payables'], 'Inventory is the least liquid current asset.'])
  .mcq('2', ['ROCE можно разложить на:', ['Operating margin × asset turnover', 'GP margin × gearing', 'Current ratio × interest cover', 'EPS × P/E'], 'PBIT/revenue × revenue/capital employed.'],
    ['ROCE’ni qanday yoyish mumkin?', ['Operating margin × asset turnover', 'GP margin × gearing', 'Current ratio × interest cover', 'EPS × P/E'], 'PBIT/revenue × revenue/capital employed.'],
    ['ROCE can be broken down into:', ['Operating margin × asset turnover', 'GP margin × gearing', 'Current ratio × interest cover', 'EPS × P/E'], 'PBIT/revenue × revenue/capital employed.'])
  .mcq('2', ['P/E ratio рассчитывается как:', ['Цена акции / EPS', 'EPS / цена акции', 'Дивиденд / цена', 'Прибыль / капитал'], 'Показывает, сколько рынок платит за $1 прибыли.'],
    ['P/E ratio qanday hisoblanadi?', ['Aksiya narxi / EPS', 'EPS / aksiya narxi', 'Dividend / narx', 'Foyda / kapital'], 'Bozor $1 foyda uchun qancha to‘lashini ko‘rsatadi.'],
    ['The P/E ratio is:', ['Share price / EPS', 'EPS / share price', 'Dividend / price', 'Profit / equity'], 'It shows what the market pays per $1 of earnings.'])
  .mcq('3', ['Компания переоценила здания вверх. Как это повлияет на ROCE и gearing (долг/equity)?', ['Оба снизятся', 'Оба вырастут', 'ROCE вырастет, gearing снизится', 'Не повлияет'], 'Equity и capital employed растут, амортизация тоже.'],
    ['Kompaniya binolarni yuqoriga qayta baholadi. ROCE va gearing (qarz/equity)ga qanday ta’sir qiladi?', ['Ikkalasi pasayadi', 'Ikkalasi o‘sadi', 'ROCE o‘sadi, gearing pasayadi', 'Ta’sir qilmaydi'], 'Equity va capital employed o‘sadi, amortizatsiya ham.'],
    ['An entity revalues its buildings upwards. The effect on ROCE and gearing (debt/equity):', ['Both fall', 'Both rise', 'ROCE rises, gearing falls', 'No effect'], 'Equity and capital employed rise, and so does depreciation.']);
TFS('ratio', 'definitions', '1', [
  [true, ['Рост срока погашения дебиторки может означать ухудшение кредитного контроля.', 'Или новую политику длинных отсрочек для роста продаж.'], ['Debitorlik muddatining o‘sishi kredit nazorati yomonlashganini anglatishi mumkin.', 'Yoki sotuvni oshirish uchun uzoq kechiktirish siyosatini.'], ['A longer receivables collection period may indicate weaker credit control.', 'Or a new policy of longer credit terms to boost sales.']],
  [false, ['Высокий gearing всегда хорош для акционеров.', 'Он повышает риск: больше процентов и обязательных выплат.'], ['Yuqori gearing aksiyadorlar uchun doim yaxshi.', 'U xatarni oshiradi: ko‘proq foiz va majburiy to‘lovlar.'], ['High gearing is always good for shareholders.', 'It raises risk: more interest and fixed commitments.']],
]);
LS('ratio', [
  { k: 'explain', title: t3('Как считать и сравнивать', 'Qanday hisoblash va solishtirish', 'How to calculate and compare'), html: t3('<p>В Section C за каждый коэффициент даётся ½–1 балл, остальное — за <b>анализ</b>: что изменилось, почему (связь с событиями в условии) и что это значит для пользователя.</p>', '<p>Section C’da har bir koeffitsiyent uchun ½–1 ball, qolgani — <b>tahlil</b> uchun: nima o‘zgardi, nima uchun (shartdagi voqealar bilan bog‘liq) va bu foydalanuvchi uchun nimani anglatadi.</p>', '<p>In Section C each ratio earns ½–1 mark; the rest is for <b>analysis</b>: what changed, why (link to events in the scenario) and what it means for the user.</p>') },
  { k: 'example', title: 'ROCE', html: t3('<p>PBIT $2.4m, equity $9m, займы $3m → ROCE = 2.4 / 12 = <b>20%</b>. Margin 12% × turnover 1.67 = 20%.</p>', '<p>PBIT $2.4m, equity $9m, qarzlar $3m → ROCE = 2.4 / 12 = <b>20%</b>. Margin 12% × turnover 1.67 = 20%.</p>', '<p>PBIT $2.4m, equity $9m, loans $3m → ROCE = 2.4 / 12 = <b>20%</b>. Margin 12% × turnover 1.67 = 20%.</p>') },
  { k: 'formula', title: 'ROCE', f: 'PBIT / (equity + non-current liabilities) × 100', calc: '2,400 / 12,000 = 20%' },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Брать прибыль после налога для ROCE.', 'ROCE uchun soliqdan keyingi foydani olish.', 'Using profit after tax for ROCE.'), t3('Делить payables на выручку, а не на COS.', 'Kreditorlikni COS emas, tushumga bo‘lish.', 'Dividing payables by revenue instead of COS.'), t3('Перечислять цифры без объяснения причин.', 'Sabablarni tushuntirmasdan raqamlarni sanash.', 'Listing numbers without explaining causes.')] },
], [
  { q: t3('Запасы $500k, COS $3 650k. Дней запасов?', 'Zaxiralar $500k, COS $3 650k. Zaxira kunlari?', 'Inventory $500k, COS $3,650k. Inventory days?'), o: ['50', '137', '20'], a: 0, ex: '500 / 3,650 × 365 = 50.' },
]);
GL('ratio', [
  ['ROCE', t3('Рентабельность задействованного капитала', 'Ishlatilgan kapital rentabelligi', 'Return on capital employed'), t3('PBIT / (equity + долгосрочный долг).', 'PBIT / (equity + uzoq muddatli qarz).', 'PBIT / (equity + non-current debt).')],
  ['Gearing', t3('Финансовый рычаг', 'Moliyaviy leverej', 'Gearing'), t3('Доля заёмного финансирования: долг / equity.', 'Qarz moliyalashtirish ulushi: qarz / equity.', 'Share of debt finance: debt / equity.')],
  ['Interest cover', t3('Покрытие процентов', 'Foizlarni qoplash', 'Interest cover'), t3('Во сколько раз PBIT превышает финансовые расходы.', 'PBIT moliyaviy xarajatlardan necha marta ko‘p.', 'How many times PBIT covers finance costs.')],
  ['Quick ratio', t3('Коэффициент быстрой ликвидности', 'Tez likvidlik koeffitsiyenti', 'Quick ratio'), t3('(CA − запасы) / CL.', '(CA − zaxiralar) / CL.', '(CA − inventory) / CL.')],
  ['Asset turnover', t3('Оборачиваемость активов', 'Aktivlar aylanishi', 'Asset turnover'), t3('Выручка / capital employed.', 'Tushum / capital employed.', 'Revenue / capital employed.')],
]);
FM('ratio', Object.keys(RATIOS).map((k) => [RATIOS[k][0], RATIOS[k][2]]));
FM('ratio', [['P/E', t3('Цена акции / EPS', 'Aksiya narxi / EPS', 'Share price / EPS')], ['Dividend yield', t3('Дивиденд на акцию / цена акции', 'Aksiyaga dividend / aksiya narxi', 'Dividend per share / share price')], ['Dividend cover', 'EPS / DPS']]);

/* ============================ interp ============================ */
TH('interp', t3(
`<h3>Как интерпретировать</h3><ul><li>Сравнение с прошлым годом, с конкурентами, со средним по отрасли.</li><li>Ищите <b>причины</b> в условии: новый контракт, покупка бизнеса, переоценка, новый заём, смена политики.</li><li>Связывайте коэффициенты: рост выручки + падение маржи = скидки для роста продаж; рост ROCE + переоценка = несопоставимость.</li></ul>
<h3>Ограничения анализа</h3><ul><li>Исторические данные; инфляция; разные учётные политики (cost vs revaluation); сезонность и <b>window dressing</b> на отчётную дату.</li><li>Разные определения коэффициентов; отсутствие сопоставимых компаний; влияние разовых событий.</li><li>Покупка дочерней компании в середине года искажает сравнение (выручка за часть года, активы целиком).</li><li><b>Creative accounting</b>: выбор политик и оценок для улучшения картины (капитализация затрат, агрессивное признание выручки, sale and leaseback перед отчётной датой).</li></ul>
<h3>Related parties (IAS 24)</h3><p>Операции со связанными сторонами (директора, их семьи, компании группы) могут идти не на рыночных условиях — их нужно раскрывать, а при анализе — учитывать, что результаты могут быть искажены.</p>
<h3>Нефинансовые показатели</h3><p>Доля рынка, удовлетворённость клиентов, текучесть персонала, качество — дополняют коэффициенты.</p>`,
`<h3>Qanday talqin qilish</h3><ul><li>O‘tgan yil, raqobatchilar, soha o‘rtachasi bilan solishtirish.</li><li>Shartdan <b>sabablarni</b> izlang: yangi shartnoma, biznes xaridi, qayta baholash, yangi qarz, siyosat o‘zgarishi.</li><li>Koeffitsiyentlarni bog‘lang: tushum o‘sishi + marja tushishi = sotuvni oshirish uchun chegirmalar; ROCE o‘sishi + qayta baholash = solishtirib bo‘lmaslik.</li></ul>
<h3>Tahlil cheklovlari</h3><ul><li>Tarixiy ma’lumotlar; inflyatsiya; turli hisob siyosatlari (cost vs revaluation); mavsumiylik va hisobot sanasidagi <b>window dressing</b>.</li><li>Koeffitsiyentlarning turli ta’riflari; solishtiriladigan kompaniyalar yo‘qligi; bir martalik voqealar ta’siri.</li><li>Yil o‘rtasida sho‘ba kompaniya xaridi taqqoslashni buzadi (tushum yilning bir qismi uchun, aktivlar to‘liq).</li><li><b>Creative accounting</b>: rasmni yaxshilash uchun siyosat va baholarni tanlash (xarajatlarni kapitallashtirish, agressiv tushum tan olish, hisobot sanasidan oldin sale and leaseback).</li></ul>
<h3>Related parties (IAS 24)</h3><p>Bog‘liq tomonlar (direktorlar, ularning oilalari, guruh kompaniyalari) bilan operatsiyalar bozor shartlarida bo‘lmasligi mumkin — ularni oshkor qilish kerak, tahlilda esa natijalar buzilgan bo‘lishi mumkinligini hisobga olish kerak.</p>
<h3>Nomoliyaviy ko‘rsatkichlar</h3><p>Bozor ulushi, mijozlar mamnunligi, kadrlar qo‘nimsizligi, sifat — koeffitsiyentlarni to‘ldiradi.</p>`,
`<h3>How to interpret</h3><ul><li>Compare with the prior year, competitors and sector averages.</li><li>Look for <b>causes</b> in the scenario: a new contract, an acquisition, a revaluation, a new loan, a policy change.</li><li>Link ratios: revenue up + margin down = discounting to win sales; ROCE up + revaluation = not comparable.</li></ul>
<h3>Limitations of analysis</h3><ul><li>Historical data; inflation; different accounting policies (cost vs revaluation); seasonality and <b>window dressing</b> at the reporting date.</li><li>Different ratio definitions; lack of comparable entities; one-off events.</li><li>An acquisition part-way through the year distorts comparison (part-year revenue, full-year assets).</li><li><b>Creative accounting</b>: choosing policies and estimates to flatter results (capitalising costs, aggressive revenue recognition, a sale and leaseback just before the year end).</li></ul>
<h3>Related parties (IAS 24)</h3><p>Transactions with related parties (directors, their families, group companies) may not be at arm’s length — they must be disclosed, and analysts should allow for distorted results.</p>
<h3>Non-financial measures</h3><p>Market share, customer satisfaction, staff turnover and quality complement the ratios.</p>`),
t3('Сначала причина из условия, потом влияние на коэффициент, потом вывод для пользователя.', 'Avval shartdagi sabab, keyin koeffitsiyentga ta’sir, keyin foydalanuvchi uchun xulosa.', 'Cause from the scenario first, then the effect on the ratio, then the conclusion for the user.'));

const CAUSE = [
  [t3('Компания перешла на revaluation model для зданий', 'Kompaniya binolar uchun revaluation model’ga o‘tdi', 'The entity moved to the revaluation model for buildings'), 0],
  [t3('В конце года взят крупный долгосрочный заём на новый завод (ещё не работает)', 'Yil oxirida yangi zavod uchun yirik uzoq muddatli qarz olindi (hali ishlamaydi)', 'A large loan was raised at the year end for a new factory not yet operating'), 0],
  [t3('Покупатели получили скидки 10% ради роста продаж', 'Sotuvni oshirish uchun xaridorlarga 10% chegirma berildi', 'Customers were given 10% discounts to grow sales'), 1],
  [t3('Поставщик поднял цены на сырьё, компания не переложила рост на покупателей', 'Yetkazib beruvchi xomashyo narxini oshirdi, kompaniya buni xaridorlarga o‘tkazmadi', 'A supplier raised material prices and the entity did not pass this on'), 1],
  [t3('Продана старая полностью самортизированная техника и заменена новой', 'Eski to‘liq amortizatsiyalangan texnika sotilib, yangisi bilan almashtirildi', 'Old, fully depreciated equipment was replaced with new equipment'), 0],
  [t3('Отменена программа скидок, цены подняты на 8%', 'Chegirma dasturi bekor qilindi, narxlar 8% ga oshirildi', 'A discount scheme was ended and prices raised by 8%'), 2],
];
const CAUSEN = [t3('ROCE снизится', 'ROCE pasayadi', 'ROCE falls'), t3('Валовая маржа снизится', 'Yalpi marja pasayadi', 'Gross margin falls'), t3('Валовая маржа вырастет', 'Yalpi marja o‘sadi', 'Gross margin rises'), t3('Current ratio вырастет', 'Current ratio o‘sadi', 'The current ratio rises')];
GN('interp', '1234', 'causes', (r) => {
  const [txt, k] = r.pick(CAUSE);
  return { k: 'mcq', q: t3('Какое наиболее вероятное влияние на коэффициенты?<br><b>' + txt.ru + '</b>', 'Koeffitsiyentlarga eng ehtimolli ta’sir qanday?<br><b>' + txt.uz + '</b>', 'What is the most likely effect on the ratios?<br><b>' + txt.en + '</b>'), o: [CAUSEN[k], ...CAUSEN.filter((_, i) => i !== k)],
    ex: t3('Свяжите событие с числителем и знаменателем коэффициента.', 'Voqeani koeffitsiyentning surat va maxraji bilan bog‘lang.', 'Link the event to the ratio’s numerator and denominator.') };
});
Q('interp', 'limitations')
  .mcq('1', ['Что такое window dressing?', ['Операции перед отчётной датой, улучшающие вид баланса, которые затем сторнируются', 'Раскрытие сегментов', 'Переоценка активов', 'Выплата дивидендов'], 'Например, погашение кредиторки займом на 2 дня.'],
    ['Window dressing nima?', ['Hisobot sanasidan oldin balans ko‘rinishini yaxshilaydigan, keyin storno qilinadigan operatsiyalar', 'Segmentlarni oshkor qilish', 'Aktivlarni qayta baholash', 'Dividend to‘lash'], 'Masalan, kreditorlikni 2 kunlik qarz bilan to‘lash.'],
    ['What is window dressing?', ['Transactions just before the year end that flatter the SFP and are reversed afterwards', 'Segment disclosure', 'Revaluing assets', 'Paying dividends'], 'E.g. paying payables with a 2-day loan.'])
  .mcq('2', ['Покупка дочерней компании за 3 месяца до конца года при сравнении с прошлым годом:', ['Искажает сравнение: в P&L 3 месяца её результатов, а в SFP — все её активы', 'Не влияет на коэффициенты', 'Улучшает сопоставимость', 'Влияет только на EPS'], 'Нужно корректировать или оговаривать при анализе.'],
    ['Yil oxiridan 3 oy oldin sho‘ba kompaniya xaridi o‘tgan yil bilan solishtirganda:', ['Taqqoslashni buzadi: P&L’da uning 3 oylik natijalari, SFP’da esa barcha aktivlari', 'Koeffitsiyentlarga ta’sir qilmaydi', 'Solishtirishni yaxshilaydi', 'Faqat EPS’ga ta’sir qiladi'], 'Tahlilda tuzatish yoki izoh kerak.'],
    ['Buying a subsidiary 3 months before the year end, when comparing with last year:', ['Distorts comparison: P&L has 3 months of its results but the SFP has all its assets', 'Has no effect on ratios', 'Improves comparability', 'Affects only EPS'], 'Adjust for it or point it out in the analysis.'])
  .mcq('3', ['Компания продаёт товары директору по цене ниже рыночной. По IAS 24 нужно:', ['Раскрыть операцию со связанной стороной', 'Пересчитать выручку по рыночной цене', 'Ничего не делать', 'Признать provision'], 'Раскрытие позволяет пользователям оценить влияние.'],
    ['Kompaniya direktorga tovarlarni bozor narxidan arzon sotadi. IAS 24 bo‘yicha:', ['Bog‘liq tomon bilan operatsiyani oshkor qilish kerak', 'Tushumni bozor narxida qayta hisoblash', 'Hech narsa qilmaslik', 'Provision tan olish'], 'Oshkor qilish foydalanuvchilarga ta’sirni baholash imkonini beradi.'],
    ['An entity sells goods to a director below market price. IAS 24 requires:', ['Disclosure of the related party transaction', 'Restating revenue at market price', 'Nothing', 'A provision'], 'Disclosure lets users assess the effect.']);
TFS('interp', 'limitations', '2', [
  [true, ['Компании с cost model и revaluation model трудно сравнивать по ROCE.', 'Разная база capital employed и амортизация.'], ['Cost model va revaluation model’li kompaniyalarni ROCE bo‘yicha solishtirish qiyin.', 'Capital employed bazasi va amortizatsiya turlicha.'], ['Companies using the cost and revaluation models are hard to compare on ROCE.', 'Capital employed and depreciation differ.']],
  [true, ['Сезонный бизнес может выбрать отчётную дату, когда запасы минимальны.', 'Это улучшает вид ликвидности и оборачиваемости.'], ['Mavsumiy biznes zaxiralar eng kam bo‘lgan hisobot sanasini tanlashi mumkin.', 'Bu likvidlik va aylanish ko‘rinishini yaxshilaydi.'], ['A seasonal business may choose a year end when inventory is lowest.', 'This flatters liquidity and turnover ratios.']],
  [false, ['Коэффициенты всегда учитывают инфляцию.', 'Исторические суммы искажаются инфляцией.'], ['Koeffitsiyentlar doim inflyatsiyani hisobga oladi.', 'Tarixiy summalar inflyatsiya bilan buziladi.'], ['Ratios always allow for inflation.', 'Historical amounts are distorted by inflation.']],
]);
GN('interp', '4', 'Section C two years', (r) => {
  const a = company(r), grow = r.int(5, 30), b = Object.assign({}, a);
  b.rev = r0(a.rev * (1 + grow / 100)); b.gp = r0(b.rev * (a.gp / a.rev - r.int(-3, 6) / 100)); b.cos = b.rev - b.gp; b.op = r0(b.gp * r.int(30, 60) / 100); b.ce = a.ce + r.step(1000, 6000, 100); b.loans = a.loans + r.step(0, 4000, 100); b.equity = b.ce - b.loans; b.fin = a.fin + r.step(0, 300, 10);
  const row = (lab, x, y) => [lab, x, y];
  const tb = (L) => tbl(['$000', '20X6', '20X5'], [row(L[0], b.rev, a.rev), row(L[1], b.gp, a.gp), row(L[2], b.op, a.op), row(L[3], b.fin, a.fin), row(L[4], b.equity, a.equity), row(L[5], b.loans, a.loans)]);
  const T = { ru: tb(['Выручка', 'Валовая прибыль', 'Операционная прибыль', 'Финансовые расходы', 'Капитал', 'Займы']), uz: tb(['Tushum', 'Yalpi foyda', 'Operatsion foyda', 'Moliyaviy xarajatlar', 'Kapital', 'Qarzlar']), en: tb(['Revenue', 'Gross profit', 'Operating profit', 'Finance costs', 'Equity', 'Loans']) };
  const v = (f) => [f(b), f(a)];
  const items = [['gpm', 2], ['opm', 2], ['roce', 3], ['gear', 2], ['icov', 2]];
  const parts = [];
  items.forEach(([key, m]) => { const [name, f, formula] = RATIOS[key], [x, y] = v(f);
    parts.push({ k: 'num', m, q: t3(name.ru + ' за 20X6', name.uz + ' 20X6 uchun', name.en + ' for 20X6'), a: r1(x), dp: 1, tol: 0.15, unit: name.en.includes('%') ? '%' : '', ex: t3(formula + '; 20X5: ' + r1(y), formula + '; 20X5: ' + r1(y), formula + '; 20X5: ' + r1(y)) }); });
  const roceUp = RATIOS.roce[1](b) > RATIOS.roce[1](a), gearUp = RATIOS.gear[1](b) > RATIOS.gear[1](a);
  parts.push({ k: 'mcq', m: 4, q: t3('Какой вывод верен?', 'Qaysi xulosa to‘g‘ri?', 'Which conclusion is correct?'), o: [t3(`ROCE ${roceUp ? 'вырос' : 'снизился'}, финансовый риск ${gearUp ? 'вырос' : 'снизился'}`, `ROCE ${roceUp ? 'o‘sdi' : 'pasaydi'}, moliyaviy xatar ${gearUp ? 'o‘sdi' : 'pasaydi'}`, `ROCE ${roceUp ? 'rose' : 'fell'} and financial risk ${gearUp ? 'rose' : 'fell'}`), t3(`ROCE ${roceUp ? 'снизился' : 'вырос'}, финансовый риск ${gearUp ? 'вырос' : 'снизился'}`, `ROCE ${roceUp ? 'pasaydi' : 'o‘sdi'}, moliyaviy xatar ${gearUp ? 'o‘sdi' : 'pasaydi'}`, `ROCE ${roceUp ? 'fell' : 'rose'} and financial risk ${gearUp ? 'rose' : 'fell'}`), t3(`ROCE ${roceUp ? 'вырос' : 'снизился'}, финансовый риск ${gearUp ? 'снизился' : 'вырос'}`, `ROCE ${roceUp ? 'o‘sdi' : 'pasaydi'}, moliyaviy xatar ${gearUp ? 'pasaydi' : 'o‘sdi'}`, `ROCE ${roceUp ? 'rose' : 'fell'} and financial risk ${gearUp ? 'fell' : 'rose'}`)],
    ex: t3('Сравните коэффициенты обоих лет.', 'Ikkala yil koeffitsiyentlarini solishtiring.', 'Compare both years’ ratios.') });
  parts.push({ k: 'mr', m: 5, q: t3('Какие ограничения важны для этого сравнения? Выберите ВСЕ.', 'Bu taqqoslash uchun qaysi cheklovlar muhim? HAMMASINI tanlang.', 'Which limitations matter for this comparison? Select ALL.'), o: [t3('Новые займы и активы могли ещё не приносить прибыль весь год', 'Yangi qarzlar va aktivlar hali butun yil foyda keltirmagan bo‘lishi mumkin', 'New loans and assets may not have earned profit for the whole year'), t3('Используются закрывающие остатки, а не средние', 'O‘rtacha emas, yakuniy qoldiqlar ishlatilgan', 'Closing rather than average balances are used'), t3('Инфляция искажает сравнение по годам', 'Inflyatsiya yillar bo‘yicha taqqoslashni buzadi', 'Inflation distorts year-on-year comparison'), t3('Коэффициенты не зависят от учётной политики', 'Koeffitsiyentlar hisob siyosatiga bog‘liq emas', 'Ratios do not depend on accounting policies')], a: [0, 1, 2],
    ex: t3('Учётная политика влияет на коэффициенты.', 'Hisob siyosati koeffitsiyentlarga ta’sir qiladi.', 'Accounting policies do affect ratios.') });
  return { k: 'multi', sb: true, q: t3('<b>Section C — интерпретация (20 баллов).</b> Samarkand Foods Co за два года:' + T.ru, '<b>Section C — talqin (20 ball).</b> Samarkand Foods Co ikki yil uchun:' + T.uz, '<b>Section C — interpretation (20 marks).</b> Samarkand Foods Co for two years:' + T.en), parts, ex: t3('Цифры дают меньше половины баллов — главное объяснение.', 'Raqamlar ballarning yarmidan kamini beradi — asosiysi tushuntirish.', 'Numbers earn less than half the marks — explanation is what counts.') };
});
LS('interp', [
  { k: 'explain', title: t3('Формула хорошего ответа', 'Yaxshi javob formulasi', 'The shape of a good answer'), html: t3('<p><b>Что</b> изменилось (коэффициент) → <b>почему</b> (событие из условия) → <b>значение</b> для пользователя (банк, инвестор, покупатель).</p>', '<p><b>Nima</b> o‘zgardi (koeffitsiyent) → <b>nima uchun</b> (shartdagi voqea) → foydalanuvchi uchun <b>ahamiyati</b> (bank, investor, xaridor).</p>', '<p><b>What</b> changed (the ratio) → <b>why</b> (an event in the scenario) → <b>so what</b> for the user (bank, investor, buyer).</p>') },
  { k: 'example', title: t3('Пример абзаца', 'Paragraf misoli', 'Example paragraph'), html: t3('<p>«ROCE упал с 18% до 14%. Причина — заём $5m в декабре на новый завод: capital employed вырос, а прибыли от завода ещё нет. В следующем году ROCE должен восстановиться, если завод выйдет на плановую мощность.»</p>', '<p>«ROCE 18% dan 14% ga tushdi. Sababi — dekabrda yangi zavod uchun $5m qarz: capital employed o‘sdi, zavoddan foyda hali yo‘q. Zavod rejali quvvatga chiqsa, keyingi yil ROCE tiklanishi kerak.»</p>', '<p>“ROCE fell from 18% to 14% because of the $5m December loan for a new factory: capital employed rose but the factory has not yet earned profit. ROCE should recover next year if the factory reaches planned capacity.”</p>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('«Маржа выросла, это хорошо» без причины.', 'Sababsiz «marja o‘sdi, bu yaxshi».', '“Margin went up, which is good” with no reason.'), t3('Игнорировать покупку дочерней компании в середине года.', 'Yil o‘rtasidagi sho‘ba xaridini e’tiborsiz qoldirish.', 'Ignoring a mid-year acquisition.')] },
], [
  { q: t3('Что важнее в Section C?', 'Section C’da nima muhimroq?', 'What matters more in Section C?'), o: [t3('Объяснение причин', 'Sabablarni tushuntirish', 'Explaining causes'), t3('Точность до 3 знаков', '3 xonagacha aniqlik', 'Three-decimal precision'), t3('Количество коэффициентов', 'Koeffitsiyentlar soni', 'The number of ratios')], a: 0, ex: t3('Баллы — за анализ.', 'Ballar — tahlil uchun.', 'Marks are for analysis.') },
]);
GL('interp', [
  ['Window dressing', t3('Приукрашивание отчётности', 'Hisobotni bezash', 'Window dressing'), t3('Операции у отчётной даты для улучшения вида баланса.', 'Balans ko‘rinishini yaxshilash uchun hisobot sanasi atrofidagi operatsiyalar.', 'Year-end transactions that flatter the statement of financial position.')],
  ['Creative accounting', t3('Творческий учёт', 'Ijodiy hisob', 'Creative accounting'), t3('Использование политик и оценок для улучшения картины.', 'Rasmni yaxshilash uchun siyosat va baholardan foydalanish.', 'Using policies and estimates to flatter results.')],
  ['Related party', t3('Связанная сторона', 'Bog‘liq tomon', 'Related party'), t3('Лицо или компания с контролем/влиянием на отчитывающуюся компанию (IAS 24).', 'Hisobot beruvchi kompaniyaga nazorat/ta’siri bor shaxs yoki kompaniya (IAS 24).', 'A person or entity with control or influence over the reporting entity (IAS 24).')],
]);

/* ============================ scf ============================ */
TH('scf', t3(
`<h3>Структура (IAS 7)</h3><ul><li><b>Operating activities</b> — косвенный метод: PBT + амортизация + убытки от обесценения − прибыль от выбытия + финансовые расходы − инвестиционный доход ± изменения запасов, дебиторки, кредиторки → cash generated from operations − проценты уплаченные − налог уплаченный.</li><li><b>Investing</b>: покупка/продажа PPE, НМА, инвестиций; полученные проценты и дивиденды (обычно).</li><li><b>Financing</b>: выпуск/выкуп акций, займы получены/погашены, <b>погашение основного долга по аренде</b>, дивиденды уплаченные (или в operating).</li></ul>
<h3>Ключевые расчёты (T-счета)</h3><ul><li>PPE: начало + переоценка + новая аренда (ROU) + покупки − амортизация − выбытия (CA) = конец → покупки (балансирующая цифра).</li><li>Налог уплаченный: начало (текущий + отложенный) + расход в P&L − конец.</li><li>Дивиденды уплаченные: RE начало + прибыль − RE конец (с поправкой на переносы).</li><li>Проценты уплаченные: начисленные проценты + начало − конец (кредиторка по процентам).</li></ul>
<h3>Не денежные операции</h3><p>Bonus issue, приобретение актива в аренду, конвертация долга в акции — не в cash flow, раскрываются.</p>
<h3>Интерпретация</h3><p>Сильный operating cash flow — способность финансировать рост без долга. Сравнивайте cash from operations с прибылью (качество прибыли).</p>`,
`<h3>Tuzilma (IAS 7)</h3><ul><li><b>Operating activities</b> — bilvosita usul: PBT + amortizatsiya + qadrsizlanish zararlari − chiqib ketish foydasi + moliyaviy xarajatlar − investitsiya daromadi ± zaxira, debitorlik, kreditorlik o‘zgarishlari → cash generated from operations − to‘langan foizlar − to‘langan soliq.</li><li><b>Investing</b>: PPE, NMA, investitsiyalarni sotib olish/sotish; olingan foizlar va dividendlar (odatda).</li><li><b>Financing</b>: aksiya chiqarish/qaytarib sotib olish, olingan/qaytarilgan qarzlar, <b>ijara bo‘yicha asosiy qarzni to‘lash</b>, to‘langan dividendlar (yoki operating’da).</li></ul>
<h3>Asosiy hisoblar (T-schyotlar)</h3><ul><li>PPE: boshlanish + qayta baholash + yangi ijara (ROU) + xaridlar − amortizatsiya − chiqib ketishlar (CA) = oxir → xaridlar (balanslovchi raqam).</li><li>To‘langan soliq: boshlanish (joriy + kechiktirilgan) + P&L xarajati − oxir.</li><li>To‘langan dividendlar: RE boshlanish + foyda − RE oxir (o‘tkazmalar tuzatilgan).</li><li>To‘langan foizlar: hisoblangan foizlar + boshlanish − oxir (foizlar bo‘yicha kreditorlik).</li></ul>
<h3>Nopul operatsiyalar</h3><p>Bonus issue, aktivni ijaraga olish, qarzni aksiyaga aylantirish — cash flow’da emas, oshkor qilinadi.</p>
<h3>Talqin</h3><p>Kuchli operating cash flow — o‘sishni qarzsiz moliyalashtirish qobiliyati. Cash from operations’ni foyda bilan solishtiring (foyda sifati).</p>`,
`<h3>Structure (IAS 7)</h3><ul><li><b>Operating activities</b> — indirect method: PBT + depreciation + impairment − gain on disposal + finance costs − investment income ± changes in inventory, receivables and payables → cash generated from operations − interest paid − tax paid.</li><li><b>Investing</b>: buying/selling PPE, intangibles, investments; interest and dividends received (usually).</li><li><b>Financing</b>: issuing/buying back shares, loans raised/repaid, <b>lease principal repaid</b>, dividends paid (or in operating).</li></ul>
<h3>Key workings (T-accounts)</h3><ul><li>PPE: opening + revaluation + new leases (ROU) + additions − depreciation − disposals (CA) = closing → additions are the balancing figure.</li><li>Tax paid: opening (current + deferred) + P&L charge − closing.</li><li>Dividends paid: opening RE + profit − closing RE (allowing for transfers).</li><li>Interest paid: charge + opening − closing interest payable.</li></ul>
<h3>Non-cash transactions</h3><p>A bonus issue, acquiring an asset under a lease, converting debt into shares — not in the cash flow; disclosed.</p>
<h3>Interpretation</h3><p>Strong operating cash flow means growth can be funded without debt. Compare cash from operations with profit (quality of earnings).</p>`),
t3('Покупки PPE — балансирующая цифра; не забудьте переоценку, новые ROU и выбытия по CA.', 'PPE xaridlari — balanslovchi raqam; qayta baholash, yangi ROU va CA bo‘yicha chiqib ketishlarni unutmang.', 'PPE additions are the balancing figure; remember revaluations, new ROU assets and disposals at CA.'));

function scfData(r) {
  const pbt = r.step(800, 3000, 10), dep = r.step(200, 700, 10), gain = r.step(0, 80, 5), fin = r.step(50, 300, 10), invO = r.step(300, 900, 10), invC = invO + r.step(-150, 200, 10), recO = r.step(400, 1000, 10), recC = recO + r.step(-150, 250, 10), payO = r.step(300, 800, 10), payC = payO + r.step(-100, 200, 10);
  const taxCh = r0(pbt * 0.25 / 10) * 10, taxO = r.step(150, 500, 10), dtO = r.step(100, 300, 10), taxC = r.step(150, 500, 10), dtC = dtO + r.step(-30, 60, 10), intPayO = r.step(0, 40, 5), intPayC = r.step(0, 40, 5);
  const cgo = pbt + dep - gain + fin - (invC - invO) - (recC - recO) + (payC - payO);
  const taxPaid = taxO + dtO + taxCh - taxC - dtC, intPaid = fin + intPayO - intPayC;
  return { pbt, dep, gain, fin, invO, invC, recO, recC, payO, payC, taxCh, taxO, dtO, taxC, dtC, intPayO, intPayC, cgo, taxPaid, intPaid, net: cgo - taxPaid - intPaid };
}
GN('scf', '1234', 'operating', (r) => {
  const d = scfData(r), ask = r.pick(['cgo', 'tax', 'int']);
  if (ask === 'tax') return { k: 'mcq', q: t3(`Налог: текущий налог к уплате на начало $${d.taxO}k, на конец $${d.taxC}k; отложенный налог на начало $${d.dtO}k, на конец $${d.dtC}k; налоговый расход в P&L $${d.taxCh}k. Налог уплаченный:`, `Soliq: to‘lanadigan joriy soliq boshida $${d.taxO}k, oxirida $${d.taxC}k; kechiktirilgan soliq boshida $${d.dtO}k, oxirida $${d.dtC}k; P&L’dagi soliq xarajati $${d.taxCh}k. To‘langan soliq:`, `Tax: current tax payable opening $${d.taxO}k, closing $${d.taxC}k; deferred tax opening $${d.dtO}k, closing $${d.dtC}k; P&L tax charge $${d.taxCh}k. Tax paid is:`),
    o: opts(r, d.taxPaid, [d.taxO + d.taxCh - d.taxC, d.taxCh, d.taxPaid + 2 * (d.dtC - d.dtO) || d.taxPaid + 50], k$),
    ex: t3(`${d.taxO} + ${d.dtO} + ${d.taxCh} − ${d.taxC} − ${d.dtC} = ${d.taxPaid}.`, `${d.taxO} + ${d.dtO} + ${d.taxCh} − ${d.taxC} − ${d.dtC} = ${d.taxPaid}.`, `${d.taxO} + ${d.dtO} + ${d.taxCh} − ${d.taxC} − ${d.dtC} = ${d.taxPaid}.`) };
  if (ask === 'int') return { k: 'mcq', q: t3(`Финансовые расходы в P&L $${d.fin}k; начисленные проценты к уплате на начало $${d.intPayO}k, на конец $${d.intPayC}k. Проценты уплаченные:`, `P&L’dagi moliyaviy xarajatlar $${d.fin}k; to‘lanadigan hisoblangan foizlar boshida $${d.intPayO}k, oxirida $${d.intPayC}k. To‘langan foizlar:`, `Finance costs in P&L $${d.fin}k; interest payable opening $${d.intPayO}k, closing $${d.intPayC}k. Interest paid is:`),
    o: opts(r, d.intPaid, [d.fin, d.fin - d.intPayO + d.intPayC, d.fin + d.intPayC], k$), ex: t3(`${d.fin} + ${d.intPayO} − ${d.intPayC} = ${d.intPaid}.`, `${d.fin} + ${d.intPayO} − ${d.intPayC} = ${d.intPaid}.`, `${d.fin} + ${d.intPayO} − ${d.intPayC} = ${d.intPaid}.`) };
  const L = (lang) => ({ ru: ['PBT', 'Амортизация', 'Прибыль от продажи PPE', 'Финансовые расходы', 'Запасы (начало → конец)', 'Дебиторка (начало → конец)', 'Кредиторка (начало → конец)'], uz: ['PBT', 'Amortizatsiya', 'PPE sotish foydasi', 'Moliyaviy xarajatlar', 'Zaxiralar (boshi → oxiri)', 'Debitorlik (boshi → oxiri)', 'Kreditorlik (boshi → oxiri)'], en: ['PBT', 'Depreciation', 'Gain on disposal of PPE', 'Finance costs', 'Inventory (opening → closing)', 'Receivables (opening → closing)', 'Payables (opening → closing)'] })[lang];
  const T = (lang) => tbl(['', '$000'], [[L(lang)[0], d.pbt], [L(lang)[1], d.dep], [L(lang)[2], d.gain], [L(lang)[3], d.fin], [L(lang)[4], d.invO + ' → ' + d.invC], [L(lang)[5], d.recO + ' → ' + d.recC], [L(lang)[6], d.payO + ' → ' + d.payC]]);
  return { k: 'mcq', q: t3('Данные:' + T('ru') + 'Cash generated from operations (косвенный метод):', 'Ma’lumotlar:' + T('uz') + 'Cash generated from operations (bilvosita usul):', 'Data:' + T('en') + 'Cash generated from operations (indirect method):'),
    o: opts(r, d.cgo, [d.cgo + 2 * d.gain || d.cgo + 40, d.cgo - d.fin, d.cgo + 2 * ((d.invC - d.invO) + (d.recC - d.recO))], k$),
    ex: t3(`${d.pbt} + ${d.dep} − ${d.gain} + ${d.fin} − Δзапасы ${d.invC - d.invO} − Δдебиторка ${d.recC - d.recO} + Δкредиторка ${d.payC - d.payO} = ${d.cgo}.`, `${d.pbt} + ${d.dep} − ${d.gain} + ${d.fin} − Δzaxira ${d.invC - d.invO} − Δdebitorlik ${d.recC - d.recO} + Δkreditorlik ${d.payC - d.payO} = ${d.cgo}.`, `${d.pbt} + ${d.dep} − ${d.gain} + ${d.fin} − Δinventory ${d.invC - d.invO} − Δreceivables ${d.recC - d.recO} + Δpayables ${d.payC - d.payO} = ${d.cgo}.`) };
});
GN('scf', '234', 'PPE additions', (r) => {
  const o = r.step(2000, 8000, 50), rv = r.step(0, 600, 50), rou = r.step(0, 400, 50), dep = r.step(200, 800, 10), disp = r.step(50, 400, 10), add = r.step(300, 2000, 10), c = o + rv + rou + add - dep - disp;
  return { k: 'mcq', q: t3(`PPE: начало $${o}k, конец $${c}k. За год: переоценка +$${rv}k, новые ROU-активы по аренде $${rou}k, амортизация $${dep}k, выбытия по CA $${disp}k. Денежные покупки PPE (investing):`, `PPE: boshida $${o}k, oxirida $${c}k. Yil davomida: qayta baholash +$${rv}k, ijara bo‘yicha yangi ROU aktivlar $${rou}k, amortizatsiya $${dep}k, CA bo‘yicha chiqib ketishlar $${disp}k. PPE’ning pul bilan xaridlari (investing):`, `PPE: opening $${o}k, closing $${c}k. During the year: revaluation +$${rv}k, new ROU assets under leases $${rou}k, depreciation $${dep}k, disposals at CA $${disp}k. Cash purchases of PPE (investing):`),
    o: opts(r, add, [add + rou, add + rv, c - o], k$), ex: t3(`${c} − ${o} − ${rv} − ${rou} + ${dep} + ${disp} = ${add}. ROU — неденежная операция.`, `${c} − ${o} − ${rv} − ${rou} + ${dep} + ${disp} = ${add}. ROU — nopul operatsiya.`, `${c} − ${o} − ${rv} − ${rou} + ${dep} + ${disp} = ${add}. ROU assets are non-cash.`) };
});
const CLS = [
  [t3('Покупка оборудования за деньги', 'Uskunani pulga sotib olish', 'Buying equipment for cash'), 1], [t3('Погашение основного долга по аренде', 'Ijara bo‘yicha asosiy qarzni to‘lash', 'Repaying lease principal'), 2],
  [t3('Выпуск акций за деньги', 'Aksiyalarni pulga chiqarish', 'Issuing shares for cash'), 2], [t3('Налог на прибыль уплаченный', 'To‘langan foyda solig‘i', 'Income tax paid'), 0],
  [t3('Продажа инвестиционной недвижимости', 'Investitsion ko‘chmas mulkni sotish', 'Selling investment property'), 1], [t3('Получение займа в банке', 'Bankdan qarz olish', 'Raising a bank loan'), 2],
  [t3('Оплата поставщикам', 'Yetkazib beruvchilarga to‘lov', 'Payments to suppliers'), 0], [t3('Bonus issue акций', 'Aksiyalar bonus issue', 'A bonus issue of shares'), 3],
];
const CLN = ['Operating', 'Investing', 'Financing', t3('Не в отчёте (неденежная)', 'Hisobotda emas (nopul)', 'Not shown (non-cash)')];
GN('scf', '123', 'classification', (r) => {
  const [txt, k] = r.pick(CLS);
  return { k: 'mcq', q: t3('К какому разделу отчёта о движении денежных средств относится?<br><b>' + txt.ru + '</b>', 'Pul oqimlari hisobotining qaysi bo‘limiga tegishli?<br><b>' + txt.uz + '</b>', 'Where does this go in the statement of cash flows?<br><b>' + txt.en + '</b>'), o: [CLN[k], ...CLN.filter((_, i) => i !== k)], ex: t3('IAS 7: operating, investing, financing; неденежные операции раскрываются отдельно.', 'IAS 7: operating, investing, financing; nopul operatsiyalar alohida oshkor qilinadi.', 'IAS 7: operating, investing, financing; non-cash transactions are disclosed separately.') };
});
GN('scf', '4', 'Section C cash flow', (r) => {
  const d = scfData(r), o = r.step(2000, 8000, 50), rv = r.step(0, 500, 50), disp = r.step(50, 300, 10), add = r.step(300, 2000, 10), c = o + rv + add - d.dep - disp, proc = disp + d.gain, divs = r.step(100, 600, 10), shares = r.step(0, 1000, 100), loanRep = r.step(0, 800, 100);
  const inv = proc - add, finA = shares - loanRep - divs;
  const T = (L) => tbl(['', '$000'], [[L[0], d.pbt], [L[1], d.dep], [L[2], d.gain], [L[3], d.fin], [L[4], d.invO + ' → ' + d.invC], [L[5], d.recO + ' → ' + d.recC], [L[6], d.payO + ' → ' + d.payC], [L[7], d.taxCh], [L[8], (d.taxO + d.dtO) + ' → ' + (d.taxC + d.dtC)], [L[9], d.intPayO + ' → ' + d.intPayC], [L[10], o + ' → ' + c], [L[11], rv], [L[12], disp], [L[13], divs], [L[14], shares], [L[15], loanRep]]);
  const Lr = ['PBT', 'Амортизация', 'Прибыль от продажи PPE', 'Финансовые расходы', 'Запасы', 'Дебиторка', 'Кредиторка', 'Налоговый расход', 'Налог: текущий + отложенный', 'Проценты к уплате', 'PPE (CA)', 'Переоценка PPE', 'CA проданных PPE', 'Дивиденды уплаченные', 'Выпуск акций за деньги', 'Погашение займов'];
  const Lu = ['PBT', 'Amortizatsiya', 'PPE sotish foydasi', 'Moliyaviy xarajatlar', 'Zaxiralar', 'Debitorlik', 'Kreditorlik', 'Soliq xarajati', 'Soliq: joriy + kechiktirilgan', 'To‘lanadigan foizlar', 'PPE (CA)', 'PPE qayta baholash', 'Sotilgan PPE CA', 'To‘langan dividendlar', 'Aksiyalarni pulga chiqarish', 'Qarzlarni qaytarish'];
  const Le = ['PBT', 'Depreciation', 'Gain on disposal of PPE', 'Finance costs', 'Inventory', 'Receivables', 'Payables', 'Tax charge', 'Tax: current + deferred', 'Interest payable', 'PPE (CA)', 'PPE revaluation', 'CA of PPE sold', 'Dividends paid', 'Shares issued for cash', 'Loans repaid'];
  const num = (m, q, a, ex) => ({ k: 'num', m, q, a, unit: '', ex, tol: 0.5 });
  const parts = [
    num(5, t3('Cash generated from operations ($000)', 'Cash generated from operations ($000)', 'Cash generated from operations ($000)'), d.cgo, t3('PBT + неденежные статьи + финансовые расходы ± оборотный капитал.', 'PBT + nopul moddalar + moliyaviy xarajatlar ± aylanma kapital.', 'PBT + non-cash items + finance costs ± working capital.')),
    num(3, t3('Налог уплаченный ($000)', 'To‘langan soliq ($000)', 'Tax paid ($000)'), d.taxPaid, t3('Начало + расход − конец.', 'Boshlanish + xarajat − oxir.', 'Opening + charge − closing.')),
    num(2, t3('Проценты уплаченные ($000)', 'To‘langan foizlar ($000)', 'Interest paid ($000)'), d.intPaid, t3('Расход + начало − конец.', 'Xarajat + boshlanish − oxir.', 'Charge + opening − closing.')),
    num(4, t3('Покупки PPE ($000)', 'PPE xaridlari ($000)', 'Purchase of PPE ($000)'), add, t3('Балансирующая цифра PPE.', 'PPE balanslovchi raqami.', 'Balancing figure in PPE.')),
    num(3, t3('Net cash from investing activities ($000, отток с минусом)', 'Net cash from investing activities ($000, chiqim minus bilan)', 'Net cash from investing activities ($000, outflow negative)'), inv, t3(`Поступления от продажи ${proc} − покупки ${add}.`, `Sotishdan tushum ${proc} − xaridlar ${add}.`, `Disposal proceeds ${proc} − purchases ${add}.`)),
    num(3, t3('Net cash from financing activities ($000, отток с минусом)', 'Net cash from financing activities ($000, chiqim minus bilan)', 'Net cash from financing activities ($000, outflow negative)'), finA, t3(`${shares} − ${loanRep} − ${divs}.`, `${shares} − ${loanRep} − ${divs}.`, `${shares} − ${loanRep} − ${divs}.`)),
  ];
  return { k: 'multi', sb: true, q: t3('<b>Section C — отчёт о движении денежных средств (20 баллов).</b> Данные Bukhara Steel Co ($000):' + T(Lr), '<b>Section C — pul oqimlari hisoboti (20 ball).</b> Bukhara Steel Co ma’lumotlari ($000):' + T(Lu), '<b>Section C — statement of cash flows (20 marks).</b> Bukhara Steel Co data ($000):' + T(Le)), parts, ex: t3('Работайте T-счетами для PPE и налога.', 'PPE va soliq uchun T-schyotlardan foydalaning.', 'Use T-account workings for PPE and tax.') };
}, 2);
Q('scf', 'presentation')
  .mcq('1', ['При косвенном методе амортизация:', ['Прибавляется к PBT', 'Вычитается из PBT', 'Показывается в investing', 'Не учитывается'], 'Неденежный расход.'],
    ['Bilvosita usulda amortizatsiya:', ['PBT’ga qo‘shiladi', 'PBT’dan ayiriladi', 'Investing’da ko‘rsatiladi', 'Hisobga olinmaydi'], 'Nopul xarajat.'],
    ['Under the indirect method depreciation is:', ['Added to PBT', 'Deducted from PBT', 'Shown in investing', 'Ignored'], 'It is a non-cash expense.'])
  .mcq('2', ['Платежи по аренде (основной долг) показываются в:', ['Financing activities', 'Operating activities', 'Investing activities', 'Не показываются'], 'IFRS 16 + IAS 7: погашение обязательства.'],
    ['Ijara to‘lovlari (asosiy qarz) qayerda ko‘rsatiladi?', ['Financing activities', 'Operating activities', 'Investing activities', 'Ko‘rsatilmaydi'], 'IFRS 16 + IAS 7: majburiyatni to‘lash.'],
    ['Lease payments (principal) are shown in:', ['Financing activities', 'Operating activities', 'Investing activities', 'Not shown'], 'IFRS 16 + IAS 7: repaying a liability.']);
LS('scf', [
  { k: 'explain', title: t3('От прибыли к деньгам', 'Foydadan pulga', 'From profit to cash'), html: t3('<p>Косвенный метод «очищает» прибыль: убираем неденежные статьи, переносим финансовые/инвестиционные в свои разделы и учитываем, сколько денег «заморожено» в оборотном капитале.</p>', '<p>Bilvosita usul foydani «tozalaydi»: nopul moddalarni olib tashlaymiz, moliyaviy/investitsiyalarni o‘z bo‘limlariga o‘tkazamiz va aylanma kapitalda qancha pul «muzlatilgan»ini hisobga olamiz.</p>', '<p>The indirect method “cleans” profit: remove non-cash items, move finance and investing items to their sections, and allow for cash tied up in working capital.</p>') },
  { k: 'taccount', title: t3('T-счёт PPE', 'PPE T-schyoti', 'PPE T-account'), name: 'PPE', dr: [[t3('Начало', 'Boshlanish', 'Opening'), 5000], [t3('Переоценка', 'Qayta baholash', 'Revaluation'), 300], [t3('Покупки (балансирующая)', 'Xaridlar (balanslovchi)', 'Additions (balancing)'), 1200]], cr: [[t3('Амортизация', 'Amortizatsiya', 'Depreciation'), 600], [t3('Выбытия (CA)', 'Chiqib ketishlar (CA)', 'Disposals (CA)'), 200], [t3('Конец', 'Oxir', 'Closing'), 5700]] },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Прибавлять прибыль от продажи PPE вместо вычитания.', 'PPE sotish foydasini ayirish o‘rniga qo‘shish.', 'Adding the gain on disposal instead of deducting it.'), t3('Забывать отложенный налог в расчёте налога уплаченного.', 'To‘langan soliq hisobida kechiktirilgan soliqni unutish.', 'Forgetting deferred tax in the tax paid working.'), t3('Считать новые ROU покупкой PPE за деньги.', 'Yangi ROU’ni pulga PPE xaridi deb hisoblash.', 'Treating new ROU assets as cash purchases.')] },
], [
  { q: t3('Рост дебиторки при косвенном методе…', 'Bilvosita usulda debitorlik o‘sishi…', 'An increase in receivables under the indirect method is…'), o: [t3('вычитается', 'ayiriladi', 'deducted'), t3('прибавляется', 'qo‘shiladi', 'added'), t3('не влияет', 'ta’sir qilmaydi', 'ignored')], a: 0, ex: t3('Деньги ещё не получены.', 'Pul hali olinmagan.', 'The cash has not been received yet.') },
]);
GL('scf', [
  ['Indirect method', t3('Косвенный метод', 'Bilvosita usul', 'Indirect method'), t3('Operating cash flow от PBT с корректировками.', 'PBT’dan tuzatishlar bilan operating cash flow.', 'Operating cash flow built up from PBT with adjustments.')],
  ['Cash equivalents', t3('Денежные эквиваленты', 'Pul ekvivalentlari', 'Cash equivalents'), t3('Высоколиквидные вложения со сроком до 3 месяцев.', 'Muddati 3 oygacha bo‘lgan yuqori likvid qo‘yilmalar.', 'Highly liquid investments with up to 3 months to maturity.')],
  ['Financing activities', t3('Финансовая деятельность', 'Moliyaviy faoliyat', 'Financing activities'), t3('Изменения капитала и займов компании.', 'Kompaniya kapitali va qarzlari o‘zgarishi.', 'Changes in the entity’s equity and borrowings.')],
]);

/* ============================ nfp ============================ */
TH('nfp', t3(
`<h3>Особенности</h3><p>Некоммерческие организации (благотворительность, больницы, школы) и государственный сектор: цель — <b>услуги</b>, а не прибыль. Собственников-инвесторов нет; пользователи — доноры, налогоплательщики, регуляторы, получатели услуг.</p>
<h3>Чем отличаются показатели</h3><ul><li>Прибыль и EPS малозначимы; важны <b>value for money</b>: <b>economy</b> (дёшево купить ресурсы), <b>efficiency</b> (больше результата на единицу ресурса), <b>effectiveness</b> (достижение целей).</li><li>Нефинансовые показатели: время ожидания пациентов, доля выпускников, удовлетворённость.</li><li>Бюджет и его исполнение важнее, чем рентабельность.</li></ul>
<h3>Отчётность</h3><p>Часто по IPSAS (на основе IFRS) или особым правилам; фонды с ограничениями (restricted funds) показываются отдельно.</p>`,
`<h3>Xususiyatlari</h3><p>Notijorat tashkilotlar (xayriya, kasalxonalar, maktablar) va davlat sektori: maqsad — <b>xizmatlar</b>, foyda emas. Egalar-investorlar yo‘q; foydalanuvchilar — donorlar, soliq to‘lovchilar, regulyatorlar, xizmat oluvchilar.</p>
<h3>Ko‘rsatkichlar farqi</h3><ul><li>Foyda va EPS kam ahamiyatli; <b>value for money</b> muhim: <b>economy</b> (resurslarni arzon xarid qilish), <b>efficiency</b> (resurs birligiga ko‘proq natija), <b>effectiveness</b> (maqsadlarga erishish).</li><li>Nomoliyaviy ko‘rsatkichlar: bemorlarni kutish vaqti, bitiruvchilar ulushi, mamnunlik.</li><li>Byudjet va uning bajarilishi rentabellikdan muhimroq.</li></ul>
<h3>Hisobot</h3><p>Ko‘pincha IPSAS (IFRS asosida) yoki maxsus qoidalar bo‘yicha; cheklangan fondlar (restricted funds) alohida ko‘rsatiladi.</p>`,
`<h3>Features</h3><p>Not-for-profit entities (charities, hospitals, schools) and the public sector aim to provide <b>services</b>, not profit. There are no investor-owners; users are donors, taxpayers, regulators and service users.</p>
<h3>Different performance measures</h3><ul><li>Profit and EPS matter little; <b>value for money</b> matters: <b>economy</b> (buying inputs cheaply), <b>efficiency</b> (more output per unit of input), <b>effectiveness</b> (meeting objectives).</li><li>Non-financial measures: patient waiting times, graduation rates, satisfaction.</li><li>Budgets and performance against them matter more than return on capital.</li></ul>
<h3>Reporting</h3><p>Often under IPSAS (IFRS-based) or special rules; restricted funds are shown separately.</p>`),
t3('3E: economy — вход, efficiency — вход/выход, effectiveness — результат против цели.', '3E: economy — kirish, efficiency — kirish/chiqish, effectiveness — natija maqsadga nisbatan.', '3Es: economy — inputs, efficiency — input/output, effectiveness — results against objectives.'));
const E3 = [
  [t3('Больница купила лекарства на 8% дешевле прошлого года', 'Kasalxona dorilarni o‘tgan yildan 8% arzon sotib oldi', 'A hospital bought medicines 8% cheaper than last year'), 0],
  [t3('Число операций на одного хирурга выросло', 'Bir jarrohga to‘g‘ri keladigan operatsiyalar soni o‘sdi', 'Operations per surgeon increased'), 1],
  [t3('90% выпускников школы нашли работу (цель 85%)', 'Maktab bitiruvchilarining 90% i ish topdi (maqsad 85%)', '90% of school leavers found jobs (target 85%)'), 2],
  [t3('Стоимость обучения одного студента снизилась', 'Bir talabani o‘qitish narxi pasaydi', 'Cost per student taught fell'), 1],
  [t3('Время ожидания скорой помощи снизилось до целевых 10 минут', 'Tez yordam kutish vaqti maqsadli 10 daqiqagacha qisqardi', 'Ambulance response times fell to the 10-minute target'), 2],
  [t3('Благотворительный фонд выбрал более дешёвого поставщика бумаги', 'Xayriya fondi arzonroq qog‘oz yetkazib beruvchini tanladi', 'A charity switched to a cheaper paper supplier'), 0],
];
GN('nfp', '1234', 'value for money', (r) => {
  const [txt, k] = r.pick(E3), n = ['Economy', 'Efficiency', 'Effectiveness'];
  return { k: 'mcq', q: t3('Какой аспект value for money показывает пример?<br><b>' + txt.ru + '</b>', 'Misol value for money’ning qaysi jihatini ko‘rsatadi?<br><b>' + txt.uz + '</b>', 'Which aspect of value for money does this show?<br><b>' + txt.en + '</b>'), o: [n[k], ...n.filter((_, i) => i !== k), 'Equity'],
    ex: t3('Economy — дешевле вход; efficiency — больше выхода на вход; effectiveness — цель достигнута.', 'Economy — arzon kirish; efficiency — kirishga ko‘proq chiqish; effectiveness — maqsadga erishildi.', 'Economy — cheaper inputs; efficiency — more output per input; effectiveness — objective achieved.') };
});
Q('nfp', 'users')
  .mcq('1', ['Главная цель некоммерческой организации:', ['Оказание услуг и достижение миссии', 'Максимизация прибыли', 'Рост курса акций', 'Выплата дивидендов'], 'Поэтому прибыль — не главный показатель.'],
    ['Notijorat tashkilotning asosiy maqsadi:', ['Xizmat ko‘rsatish va missiyaga erishish', 'Foydani maksimallashtirish', 'Aksiya kursini oshirish', 'Dividend to‘lash'], 'Shuning uchun foyda asosiy ko‘rsatkich emas.'],
    ['The main objective of a not-for-profit entity is:', ['Providing services and achieving its mission', 'Maximising profit', 'Raising the share price', 'Paying dividends'], 'So profit is not the key measure.'])
  .mcq('2', ['Какой показатель наименее полезен для оценки государственной больницы?', ['EPS', 'Время ожидания пациентов', 'Стоимость лечения одного пациента', 'Исполнение бюджета'], 'У больницы нет акционеров.'],
    ['Davlat kasalxonasini baholash uchun qaysi ko‘rsatkich eng kam foydali?', ['EPS', 'Bemorlarning kutish vaqti', 'Bir bemorni davolash narxi', 'Byudjet ijrosi'], 'Kasalxonada aksiyadorlar yo‘q.'],
    ['Which measure is least useful for assessing a state hospital?', ['EPS', 'Patient waiting times', 'Cost per patient treated', 'Budget outturn'], 'The hospital has no shareholders.']);
TFS('nfp', 'reporting', '2', [
  [true, ['Restricted funds благотворительной организации можно тратить только на указанные донором цели.', 'Поэтому их показывают отдельно.'], ['Xayriya tashkilotining restricted funds’ini faqat donor ko‘rsatgan maqsadlarga sarflash mumkin.', 'Shuning uchun ular alohida ko‘rsatiladi.'], ['A charity’s restricted funds may be spent only on purposes set by the donor.', 'That is why they are shown separately.']],
]);
LS('nfp', [
  { k: 'explain', title: t3('Не прибыль, а польза', 'Foyda emas, naf', 'Benefit, not profit'), html: t3('<p>Для NFP вопрос не «сколько заработали», а «сколько хорошего сделали на эти деньги». Отсюда 3E и нефинансовые показатели.</p>', '<p>NFP uchun savol «qancha ishladik» emas, «bu pulga qancha yaxshilik qildik». Shundan 3E va nomoliyaviy ko‘rsatkichlar.</p>', '<p>For NFPs the question is not “how much did we earn” but “how much good did we do with the money”. Hence the 3Es and non-financial measures.</p>') },
], [
  { q: t3('Стоимость одного обеда в школьной столовой снизилась при том же качестве — это…', 'Maktab oshxonasida bitta tushlik narxi sifat o‘zgarmagan holda pasaydi — bu…', 'The cost per school meal fell with the same quality — this is…'), o: ['Efficiency', 'Effectiveness', 'Equity'], a: 0, ex: t3('Меньше входа на единицу выхода.', 'Chiqish birligiga kamroq kirish.', 'Less input per unit of output.') },
]);
GL('nfp', [
  ['Value for money', t3('Соотношение цена/качество', 'Narx/sifat nisbati', 'Value for money'), t3('Economy, efficiency и effectiveness в использовании ресурсов.', 'Resurslardan foydalanishda economy, efficiency va effectiveness.', 'Economy, efficiency and effectiveness in using resources.')],
  ['Restricted funds', t3('Целевые фонды', 'Maqsadli fondlar', 'Restricted funds'), t3('Средства, которые можно тратить только на цели донора.', 'Faqat donor maqsadlariga sarflanadigan mablag‘lar.', 'Funds that may only be spent on the donor’s purposes.')],
  ['IPSAS', t3('Международные стандарты для общественного сектора', 'Davlat sektori xalqaro standartlari', 'International Public Sector Accounting Standards'), t3('Стандарты на основе IFRS для государственного сектора.', 'Davlat sektori uchun IFRS asosidagi standartlar.', 'IFRS-based standards for the public sector.')],
]);
