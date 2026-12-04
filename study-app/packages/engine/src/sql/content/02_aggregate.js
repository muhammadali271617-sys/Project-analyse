// Area B (part 1): aggregate functions, GROUP BY and HAVING.
import { TH, Q, TFS, GN, LS, GL, FM, HC, t3, SQS, c } from '../kit.js';

/* ============================ agg ============================ */
TH('agg', t3(
`<h3>Агрегатные функции</h3><p>Сворачивают много строк в одно значение: <code>COUNT(*)</code> — число строк, <code>COUNT(col)</code> — число не-NULL значений, <code>COUNT(DISTINCT col)</code> — число разных значений, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>.</p>
<pre>SELECT COUNT(*) AS n, SUM(amount) AS total, AVG(amount) AS avg_pay
FROM payments WHERE method = 'bank';</pre>
<h3>NULL и пустые наборы</h3><ul><li>Агрегаты (кроме COUNT(*)) пропускают NULL: AVG делит на число не-NULL значений.</li><li>Если строк нет, SUM вернёт NULL, а COUNT — 0. Для нуля пишите <code>COALESCE(SUM(x), 0)</code>.</li></ul>
<h3>Важно</h3><p>Без GROUP BY нельзя смешивать агрегаты и обычные столбцы (<code>SELECT name, MAX(price)</code> — ошибка в стандарте; SQLite допускает, но это плохая практика). Для «товар с максимальной ценой» используйте ORDER BY … LIMIT 1 или подзапрос.</p>`,
`<h3>Agregat funksiyalar</h3><p>Ko‘p qatorlarni bitta qiymatga yig‘adi: <code>COUNT(*)</code> — qatorlar soni, <code>COUNT(col)</code> — NULL bo‘lmagan qiymatlar soni, <code>COUNT(DISTINCT col)</code> — turli qiymatlar soni, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>.</p>
<pre>SELECT COUNT(*) AS n, SUM(amount) AS total, AVG(amount) AS avg_pay
FROM payments WHERE method = 'bank';</pre>
<h3>NULL va bo‘sh to‘plamlar</h3><ul><li>Agregatlar (COUNT(*) dan tashqari) NULL ni o‘tkazib yuboradi: AVG NULL bo‘lmagan qiymatlar soniga bo‘ladi.</li><li>Qatorlar bo‘lmasa, SUM NULL, COUNT esa 0 qaytaradi. Nol uchun <code>COALESCE(SUM(x), 0)</code> yozing.</li></ul>
<h3>Muhim</h3><p>GROUP BY siz agregatlar va oddiy ustunlarni aralashtirib bo‘lmaydi (<code>SELECT name, MAX(price)</code> — standartda xato; SQLite ruxsat beradi, lekin bu yomon amaliyot). «Eng qimmat tovar» uchun ORDER BY … LIMIT 1 yoki ichki so‘rovdan foydalaning.</p>`,
`<h3>Aggregate functions</h3><p>They fold many rows into one value: <code>COUNT(*)</code> counts rows, <code>COUNT(col)</code> non-NULL values, <code>COUNT(DISTINCT col)</code> distinct values; <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>.</p>
<pre>SELECT COUNT(*) AS n, SUM(amount) AS total, AVG(amount) AS avg_pay
FROM payments WHERE method = 'bank';</pre>
<h3>NULL and empty sets</h3><ul><li>Aggregates (except COUNT(*)) skip NULL: AVG divides by the number of non-NULL values.</li><li>With no rows SUM returns NULL and COUNT returns 0. For a zero write <code>COALESCE(SUM(x), 0)</code>.</li></ul>
<h3>Important</h3><p>Without GROUP BY you cannot mix aggregates with plain columns (<code>SELECT name, MAX(price)</code> is an error in standard SQL; SQLite allows it but it is bad practice). For “the most expensive product” use ORDER BY … LIMIT 1 or a subquery.</p>`),
t3('COUNT(*) — строки, COUNT(col) — не-NULL; SUM пустого набора = NULL → COALESCE(SUM(x), 0).', 'COUNT(*) — qatorlar, COUNT(col) — NULL emas; bo‘sh to‘plam SUM = NULL → COALESCE(SUM(x), 0).', 'COUNT(*) counts rows, COUNT(col) non-NULLs; SUM of nothing is NULL → COALESCE(SUM(x), 0).'));

Q('agg', 'aggregates')
  .mcq('1', ['Какая функция считает сумму оплат?', ['SUM(amount)', 'COUNT(amount)', 'TOTAL amount', 'ADD(amount)'], 'SUM складывает значения.'],
    ['Qaysi funksiya to‘lovlar summasini hisoblaydi?', ['SUM(amount)', 'COUNT(amount)', 'TOTAL amount', 'ADD(amount)'], 'SUM qiymatlarni qo‘shadi.'],
    ['Which function adds up payments?', ['SUM(amount)', 'COUNT(amount)', 'TOTAL amount', 'ADD(amount)'], 'SUM adds the values.'])
  .mcq('2', ['В столбце 10 строк, 3 из них NULL. COUNT(col) = ?', ['7', '10', '3', 'NULL'], 'COUNT(col) не считает NULL; COUNT(*) дал бы 10.'],
    ['Ustunda 10 qator, ulardan 3 tasi NULL. COUNT(col) = ?', ['7', '10', '3', 'NULL'], 'COUNT(col) NULL ni sanamaydi; COUNT(*) 10 berardi.'],
    ['A column has 10 rows, 3 of them NULL. COUNT(col) = ?', ['7', '10', '3', 'NULL'], 'COUNT(col) skips NULL; COUNT(*) would give 10.'])
  .mcq('2', ['Значения 10, 20, NULL. AVG = ?', ['15', '10', 'NULL', '30'], 'AVG = (10 + 20) / 2: NULL не участвует.'],
    ['Qiymatlar 10, 20, NULL. AVG = ?', ['15', '10', 'NULL', '30'], 'AVG = (10 + 20) / 2: NULL qatnashmaydi.'],
    ['Values 10, 20, NULL. AVG = ?', ['15', '10', 'NULL', '30'], 'AVG = (10 + 20) / 2: NULL is left out.'])
  .mcq('2', ['Что вернёт SELECT SUM(amount) FROM payments WHERE 1 = 0?', ['NULL', '0', 'пустую таблицу без строк', 'ошибку'], 'Агрегат без GROUP BY всегда даёт одну строку; сумма пустого набора — NULL.'],
    ['SELECT SUM(amount) FROM payments WHERE 1 = 0 nima qaytaradi?', ['NULL', '0', 'qatorsiz bo‘sh jadval', 'xato'], 'GROUP BY siz agregat doim bitta qator beradi; bo‘sh to‘plam summasi — NULL.'],
    ['What does SELECT SUM(amount) FROM payments WHERE 1 = 0 return?', ['NULL', '0', 'an empty result with no rows', 'an error'], 'An aggregate without GROUP BY always returns one row; the sum of nothing is NULL.'])
  .mcq('3', ['Как посчитать число разных покупателей, которым выставлены счета?', ['SELECT COUNT(DISTINCT customer_id) FROM invoices;', 'SELECT DISTINCT COUNT(customer_id) FROM invoices;', 'SELECT COUNT(customer_id) FROM invoices;', 'SELECT SUM(DISTINCT customer_id) FROM invoices;'], 'DISTINCT внутри COUNT.'],
    ['Hisob yozilgan turli xaridorlar sonini qanday hisoblash mumkin?', ['SELECT COUNT(DISTINCT customer_id) FROM invoices;', 'SELECT DISTINCT COUNT(customer_id) FROM invoices;', 'SELECT COUNT(customer_id) FROM invoices;', 'SELECT SUM(DISTINCT customer_id) FROM invoices;'], 'DISTINCT COUNT ichida.'],
    ['How do you count the distinct customers that have invoices?', ['SELECT COUNT(DISTINCT customer_id) FROM invoices;', 'SELECT DISTINCT COUNT(customer_id) FROM invoices;', 'SELECT COUNT(customer_id) FROM invoices;', 'SELECT SUM(DISTINCT customer_id) FROM invoices;'], 'DISTINCT goes inside COUNT.']);
TFS('agg', 'aggregates', '23', [
  [false, ['AVG(x) всегда равен SUM(x) / COUNT(*).', 'AVG делит на COUNT(x) — число не-NULL значений.'], ['AVG(x) har doim SUM(x) / COUNT(*) ga teng.', 'AVG COUNT(x) ga — NULL bo‘lmagan qiymatlar soniga bo‘ladi.'], ['AVG(x) always equals SUM(x) / COUNT(*).', 'AVG divides by COUNT(x), the number of non-NULL values.']],
  [true, ['MIN и MAX работают и с текстом, и с датами в формате ГГГГ-ММ-ДД.', 'Сравнение строк позволяет найти первую и последнюю дату.'], ['MIN va MAX matn bilan ham, YYYY-OO-KK formatidagi sanalar bilan ham ishlaydi.', 'Satrlarni solishtirish birinchi va oxirgi sanani topish imkonini beradi.'], ['MIN and MAX work with text and with YYYY-MM-DD dates too.', 'String comparison finds the first and last date.']],
]);
SQS('agg', 'totals', [
  ['12', t3('Сколько всего покупателей?', 'Jami nechta xaridor bor?', 'How many customers are there?'), 'SELECT COUNT(*) FROM customers;', null],
  ['12', t3('Общая сумма всех оплат (' + c('payments.amount') + ').', 'Barcha to‘lovlarning umumiy summasi (' + c('payments.amount') + ').', 'The total of all payments (' + c('payments.amount') + ').'), 'SELECT SUM(amount) FROM payments;', null],
  ['12', t3('Минимальный, максимальный и средний оклад сотрудников (три столбца, средний округлите до 2 знаков).', 'Xodimlarning eng kam, eng ko‘p va o‘rtacha maoshi (uchta ustun, o‘rtachani 2 kasrgacha yaxlitlang).', 'The lowest, highest and average salary (three columns, round the average to 2 decimals).'), 'SELECT MIN(salary), MAX(salary), ROUND(AVG(salary), 2) FROM employees;', null],
  ['23', t3('Дата первого и последнего счёта (два столбца).', 'Birinchi va oxirgi hisob sanasi (ikki ustun).', 'The dates of the first and the last invoice (two columns).'), 'SELECT MIN(inv_date), MAX(inv_date) FROM invoices;', null],
  ['23', t3('Сколько разных товаров хотя бы раз продавалось (по ' + c('invoice_lines') + ')?', 'Nechta turli tovar kamida bir marta sotilgan (' + c('invoice_lines') + ' bo‘yicha)?', 'How many different products have been sold at least once (from ' + c('invoice_lines') + ')?'), 'SELECT COUNT(DISTINCT product_id) FROM invoice_lines;', null],
  ['23', t3('Выручка 2025 года: сумма проводок с кредитом счёта 9010 за 2025 год.', '2025 yil tushumi: 2025 yil uchun 9010 hisobvarag‘i krediti bo‘yicha yozuvlar summasi.', 'Revenue for 2025: the total of entries crediting account 9010 in 2025.'), "SELECT SUM(amount) FROM journal WHERE credit = '9010' AND entry_date BETWEEN '2025-01-01' AND '2025-12-31';", null],
  ['34', t3('Сумма продаж по всем строкам счетов ' + c('SUM(qty * price)') + ' и средний чек строки (округлить до 2).', 'Barcha hisob qatorlari bo‘yicha sotuv summasi ' + c('SUM(qty * price)') + ' va qatorning o‘rtacha summasi (2 kasrgacha).', 'Total sales over all invoice lines ' + c('SUM(qty * price)') + ' and the average line amount (2 decimals).'), 'SELECT SUM(qty * price), ROUND(AVG(qty * price), 2) FROM invoice_lines;', null],
  ['34', t3('Доля оплат картой в общей сумме оплат, % с 1 знаком. Подсказка: ' + c("SUM(CASE WHEN method = 'card' THEN amount ELSE 0 END)") + '.', 'Karta orqali to‘lovlarning umumiy to‘lovlardagi ulushi, % 1 kasr bilan. Maslahat: ' + c("SUM(CASE WHEN method = 'card' THEN amount ELSE 0 END)") + '.', 'The share of card payments in all payments, % to 1 decimal. Hint: ' + c("SUM(CASE WHEN method = 'card' THEN amount ELSE 0 END)") + '.'), "SELECT ROUND(SUM(CASE WHEN method = 'card' THEN amount ELSE 0 END) * 100.0 / SUM(amount), 1) FROM payments;",
    t3('Условная агрегация: CASE внутри SUM.', 'Shartli agregatsiya: SUM ichida CASE.', 'Conditional aggregation: CASE inside SUM.')],
  ['34', t3('Сколько сотрудников имеют руководителя и сколько нет — двумя столбцами: ' + c('COUNT(manager_id)') + ' и ' + c('COUNT(*) - COUNT(manager_id)') + '.', 'Nechta xodimning rahbari bor va nechtasida yo‘q — ikki ustunda: ' + c('COUNT(manager_id)') + ' va ' + c('COUNT(*) - COUNT(manager_id)') + '.', 'How many employees have a manager and how many do not — two columns: ' + c('COUNT(manager_id)') + ' and ' + c('COUNT(*) - COUNT(manager_id)') + '.'), 'SELECT COUNT(manager_id), COUNT(*) - COUNT(manager_id) FROM employees;', null],
]);
GN('agg', '1234', 'month total', (r) => {
  const y = r.pick(['2025', '2025', '2026']), m = y === '2026' ? r.pick(['01', '02', '03']) : r.pick(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12']);
  return { k: 'sql', q: t3('Сумма и количество оплат за ' + y + '-' + m + ' (два столбца).', y + '-' + m + ' oyidagi to‘lovlar summasi va soni (ikki ustun).', 'The total and the number of payments in ' + y + '-' + m + ' (two columns).'),
    sol: "SELECT SUM(amount), COUNT(*) FROM payments WHERE strftime('%Y-%m', pay_date) = '" + y + '-' + m + "';", ex: t3("strftime('%Y-%m', d) выделяет месяц.", "strftime('%Y-%m', d) oyni ajratadi.", "strftime('%Y-%m', d) extracts the month.") };
});
LS('agg', [
  { k: 'explain', title: t3('Свернуть таблицу в одно число', 'Jadvalni bitta songa yig‘ish', 'Fold a table into one number'), html: t3('<p>Агрегат — как итог внизу столбца Excel: СУММ, СЧЁТ, СРЗНАЧ, МИН, МАКС.</p>', '<p>Agregat — Excel ustuni pastidagi yakun kabi: SUMM, SCHYOT, SRZNACH, MIN, MAKS.</p>', '<p>An aggregate is like the total under an Excel column: SUM, COUNT, AVERAGE, MIN, MAX.</p>') },
  { k: 'example', title: t3('Итоги по оплатам', 'To‘lovlar yakunlari', 'Payment totals'), html: t3('<pre>SELECT COUNT(*)       AS n,\n       SUM(amount)    AS total,\n       ROUND(AVG(amount), 2) AS avg_pay\nFROM payments;</pre>', '<pre>SELECT COUNT(*)       AS n,\n       SUM(amount)    AS total,\n       ROUND(AVG(amount), 2) AS avg_pay\nFROM payments;</pre>', '<pre>SELECT COUNT(*)       AS n,\n       SUM(amount)    AS total,\n       ROUND(AVG(amount), 2) AS avg_pay\nFROM payments;</pre>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Ждать 0 от SUM пустого набора.', 'Bo‘sh to‘plam SUM idan 0 kutish.', 'Expecting 0 from SUM of no rows.'), t3('COUNT(col) вместо COUNT(*) при NULL в столбце.', 'Ustunda NULL bo‘lganda COUNT(*) o‘rniga COUNT(col).', 'COUNT(col) instead of COUNT(*) when the column has NULLs.')] },
  { k: 'tip', html: t3('Условная агрегация SUM(CASE …) заменяет СУММЕСЛИ из Excel.', 'Shartli agregatsiya SUM(CASE …) Excel dagi SUMMESLI ni almashtiradi.', 'Conditional aggregation SUM(CASE …) replaces Excel’s SUMIF.') },
], [
  { q: t3('Аналог СУММЕСЛИ в SQL:', 'SQL da SUMMESLI muqobili:', 'The SQL version of SUMIF:'), o: ['SUM(CASE WHEN … THEN x ELSE 0 END)', 'COUNT(x)', 'SUM(x) IF …'], a: 0, ex: t3('Условная агрегация.', 'Shartli agregatsiya.', 'Conditional aggregation.') },
]);
FM('agg', [[t3('Условная сумма (СУММЕСЛИ)', 'Shartli summa (SUMMESLI)', 'Conditional sum (SUMIF)'), 'SUM(CASE WHEN условие THEN x ELSE 0 END)']]);
GL('agg', [
  ['Aggregate function', t3('Агрегатная функция', 'Agregat funksiya', 'Aggregate function'), t3('COUNT, SUM, AVG, MIN, MAX: много строк → одно значение.', 'COUNT, SUM, AVG, MIN, MAX: ko‘p qator → bitta qiymat.', 'COUNT, SUM, AVG, MIN, MAX: many rows → one value.')],
  ['Conditional aggregation', t3('Условная агрегация', 'Shartli agregatsiya', 'Conditional aggregation'), t3('Агрегат по выражению с CASE.', 'CASE li ifoda bo‘yicha agregat.', 'An aggregate over a CASE expression.')],
]);

/* ============================ group ============================ */
TH('group', t3(
`<h3>GROUP BY</h3><pre>SELECT category, COUNT(*) AS n, AVG(price) AS avg_price
FROM products
GROUP BY category;</pre><p>Строки с одинаковым значением ключа собираются в группу; агрегат считается по каждой группе. В SELECT допустимы только <b>ключи группировки и агрегаты</b>.</p>
<h3>HAVING</h3><pre>SELECT customer_id, COUNT(*) AS n
FROM invoices
GROUP BY customer_id
HAVING COUNT(*) &gt;= 10;</pre><p><b>WHERE</b> фильтрует строки <b>до</b> группировки, <b>HAVING</b> — группы <b>после</b>. Условие на агрегат пишется только в HAVING.</p>
<h3>Группировка по выражению</h3><p><code>GROUP BY strftime('%Y-%m', inv_date)</code> — помесячно; <code>GROUP BY SUBSTR(code, 1, 2)</code> — по разделам плана счетов. Можно группировать по нескольким столбцам.</p>
<h3>Сводная таблица (pivot)</h3><pre>SELECT customer_id,
  SUM(CASE WHEN method = 'bank' THEN amount ELSE 0 END) AS bank,
  SUM(CASE WHEN method = 'cash' THEN amount ELSE 0 END) AS cash
FROM payments p JOIN invoices i ON i.id = p.invoice_id
GROUP BY customer_id;</pre>`,
`<h3>GROUP BY</h3><pre>SELECT category, COUNT(*) AS n, AVG(price) AS avg_price
FROM products
GROUP BY category;</pre><p>Kalit qiymati bir xil bo‘lgan qatorlar guruhga yig‘iladi; agregat har bir guruh bo‘yicha hisoblanadi. SELECT da faqat <b>guruhlash kalitlari va agregatlar</b> bo‘lishi mumkin.</p>
<h3>HAVING</h3><pre>SELECT customer_id, COUNT(*) AS n
FROM invoices
GROUP BY customer_id
HAVING COUNT(*) &gt;= 10;</pre><p><b>WHERE</b> qatorlarni guruhlashdan <b>oldin</b>, <b>HAVING</b> guruhlarni <b>keyin</b> filtrlaydi. Agregatga shart faqat HAVING da yoziladi.</p>
<h3>Ifoda bo‘yicha guruhlash</h3><p><code>GROUP BY strftime('%Y-%m', inv_date)</code> — oylar bo‘yicha; <code>GROUP BY SUBSTR(code, 1, 2)</code> — hisobvaraqlar rejasi bo‘limlari bo‘yicha. Bir nechta ustun bo‘yicha guruhlash mumkin.</p>
<h3>Yig‘ma jadval (pivot)</h3><pre>SELECT customer_id,
  SUM(CASE WHEN method = 'bank' THEN amount ELSE 0 END) AS bank,
  SUM(CASE WHEN method = 'cash' THEN amount ELSE 0 END) AS cash
FROM payments p JOIN invoices i ON i.id = p.invoice_id
GROUP BY customer_id;</pre>`,
`<h3>GROUP BY</h3><pre>SELECT category, COUNT(*) AS n, AVG(price) AS avg_price
FROM products
GROUP BY category;</pre><p>Rows with the same key value form a group; the aggregate is computed per group. SELECT may contain only <b>grouping keys and aggregates</b>.</p>
<h3>HAVING</h3><pre>SELECT customer_id, COUNT(*) AS n
FROM invoices
GROUP BY customer_id
HAVING COUNT(*) &gt;= 10;</pre><p><b>WHERE</b> filters rows <b>before</b> grouping, <b>HAVING</b> filters groups <b>after</b>. A condition on an aggregate belongs in HAVING.</p>
<h3>Grouping by an expression</h3><p><code>GROUP BY strftime('%Y-%m', inv_date)</code> groups by month; <code>GROUP BY SUBSTR(code, 1, 2)</code> by chart-of-accounts section. You can group by several columns.</p>
<h3>Pivot table</h3><pre>SELECT customer_id,
  SUM(CASE WHEN method = 'bank' THEN amount ELSE 0 END) AS bank,
  SUM(CASE WHEN method = 'cash' THEN amount ELSE 0 END) AS cash
FROM payments p JOIN invoices i ON i.id = p.invoice_id
GROUP BY customer_id;</pre>`),
t3('GROUP BY ключ → агрегат по группе; WHERE до группировки, HAVING после.', 'GROUP BY kalit → guruh bo‘yicha agregat; WHERE guruhlashdan oldin, HAVING keyin.', 'GROUP BY key → aggregate per group; WHERE before grouping, HAVING after.'));

Q('group', 'grouping')
  .mcq('1', ['Как посчитать число товаров в каждой категории?', ['SELECT category, COUNT(*) FROM products GROUP BY category;', 'SELECT category, COUNT(*) FROM products;', 'SELECT COUNT(category) FROM products;', 'SELECT category FROM products GROUP BY COUNT(*);'], 'GROUP BY по категории + COUNT.'],
    ['Har bir toifadagi tovarlar sonini qanday hisoblash mumkin?', ['SELECT category, COUNT(*) FROM products GROUP BY category;', 'SELECT category, COUNT(*) FROM products;', 'SELECT COUNT(category) FROM products;', 'SELECT category FROM products GROUP BY COUNT(*);'], 'Toifa bo‘yicha GROUP BY + COUNT.'],
    ['How do you count products in each category?', ['SELECT category, COUNT(*) FROM products GROUP BY category;', 'SELECT category, COUNT(*) FROM products;', 'SELECT COUNT(category) FROM products;', 'SELECT category FROM products GROUP BY COUNT(*);'], 'GROUP BY category + COUNT.'])
  .mcq('1', ['Где пишется условие «сумма продаж по покупателю > 100 000»?', ['в HAVING', 'в WHERE', 'в ORDER BY', 'в FROM'], 'Условие на агрегат — HAVING.'],
    ['«Xaridor bo‘yicha sotuv summasi > 100 000» sharti qayerda yoziladi?', ['HAVING da', 'WHERE da', 'ORDER BY da', 'FROM da'], 'Agregatga shart — HAVING.'],
    ['Where does the condition “sales per customer > 100,000” go?', ['in HAVING', 'in WHERE', 'in ORDER BY', 'in FROM'], 'A condition on an aggregate goes in HAVING.'])
  .mcq('2', ['Почему SELECT city, name, COUNT(*) FROM customers GROUP BY city — ошибка в стандартном SQL?', ['name не ключ группировки и не агрегат', 'COUNT нельзя с GROUP BY', 'city нельзя группировать', 'нужен HAVING'], 'В группе много имён — какое выводить, неизвестно.'],
    ['Nima uchun SELECT city, name, COUNT(*) FROM customers GROUP BY city standart SQL da xato?', ['name guruhlash kaliti ham, agregat ham emas', 'COUNT ni GROUP BY bilan ishlatib bo‘lmaydi', 'city ni guruhlab bo‘lmaydi', 'HAVING kerak'], 'Guruhda ko‘p nom bor — qaysi birini chiqarish noma’lum.'],
    ['Why is SELECT city, name, COUNT(*) FROM customers GROUP BY city an error in standard SQL?', ['name is neither a grouping key nor an aggregate', 'COUNT cannot be used with GROUP BY', 'city cannot be grouped', 'HAVING is required'], 'A group has many names; which one to show is undefined.'])
  .mcq('2', ['Чем WHERE отличается от HAVING?', ['WHERE фильтрует строки до группировки, HAVING — группы после', 'ничем, это синонимы', 'HAVING быстрее', 'WHERE работает только с текстом'], 'Порядок: FROM → WHERE → GROUP BY → HAVING.'],
    ['WHERE HAVING dan nimasi bilan farq qiladi?', ['WHERE qatorlarni guruhlashdan oldin, HAVING guruhlarni keyin filtrlaydi', 'hech narsasi bilan, bular sinonim', 'HAVING tezroq', 'WHERE faqat matn bilan ishlaydi'], 'Tartib: FROM → WHERE → GROUP BY → HAVING.'],
    ['How does WHERE differ from HAVING?', ['WHERE filters rows before grouping, HAVING filters groups after', 'they are synonyms', 'HAVING is faster', 'WHERE works only with text'], 'Order: FROM → WHERE → GROUP BY → HAVING.'])
  .mcq('3', ['GROUP BY segment, city даёт группы…', ['по каждой уникальной паре (segment, city)', 'сначала по segment, потом отдельно по city', 'только по segment', 'по city внутри всего набора'], 'Ключ группы — комбинация столбцов.'],
    ['GROUP BY segment, city qanday guruhlarni beradi…', ['har bir noyob (segment, city) jufti bo‘yicha', 'avval segment, keyin alohida city bo‘yicha', 'faqat segment bo‘yicha', 'butun to‘plam ichida city bo‘yicha'], 'Guruh kaliti — ustunlar kombinatsiyasi.'],
    ['GROUP BY segment, city makes groups…', ['for each unique (segment, city) pair', 'by segment, then separately by city', 'by segment only', 'by city across the whole set'], 'The group key is the column combination.']);
TFS('group', 'grouping', '23', [
  [true, ['Группы, в которых нет ни одной строки, GROUP BY не показывает.', 'Чтобы увидеть «нулевые» группы, нужен LEFT JOIN со справочником.'], ['Birorta ham qatori bo‘lmagan guruhlarni GROUP BY ko‘rsatmaydi.', '«Nol» guruhlarni ko‘rish uchun ma’lumotnoma bilan LEFT JOIN kerak.'], ['GROUP BY does not show groups that have no rows.', 'To see “empty” groups you need a LEFT JOIN from the lookup table.']],
  [false, ['HAVING можно использовать только вместе с ORDER BY.', 'HAVING работает с GROUP BY (или со всей таблицей как одной группой).'], ['HAVING ni faqat ORDER BY bilan birga ishlatish mumkin.', 'HAVING GROUP BY bilan (yoki butun jadval bitta guruh sifatida) ishlaydi.'], ['HAVING can only be used together with ORDER BY.', 'HAVING works with GROUP BY (or the whole table as one group).']],
]);
SQS('group', 'grouping', [
  ['12', t3('Число товаров и средняя цена по каждой категории (category, количество, средняя цена с округлением до 2).', 'Har bir toifa bo‘yicha tovarlar soni va o‘rtacha narx (category, soni, 2 kasrgacha o‘rtacha narx).', 'The number of products and the average price per category (category, count, average rounded to 2).'), 'SELECT category, COUNT(*), ROUND(AVG(price), 2) FROM products GROUP BY category;', null],
  ['12', t3('Число счетов по каждому статусу (status, количество).', 'Har bir holat bo‘yicha hisoblar soni (status, soni).', 'The number of invoices per status (status, count).'), 'SELECT status, COUNT(*) FROM invoices GROUP BY status;', null],
  ['12', t3('Фонд оплаты труда в месяц по отделам: dept_id и сумма окладов.', 'Bo‘limlar bo‘yicha oylik ish haqi fondi: dept_id va maoshlar summasi.', 'Monthly payroll by department: dept_id and the total salary.'), 'SELECT dept_id, SUM(salary) FROM employees GROUP BY dept_id;', null],
  ['23', t3('Сумма оплат по способам оплаты (method, сумма), по убыванию суммы.', 'To‘lov usullari bo‘yicha to‘lovlar summasi (method, summa), summa kamayishi bo‘yicha.', 'Payments by method (method, total), largest total first.'), 'SELECT method, SUM(amount) AS total FROM payments GROUP BY method ORDER BY total DESC;', null],
  ['23', t3('Покупатели, которым выставлено 8 и более счетов: customer_id и число счетов.', '8 va undan ortiq hisob yozilgan xaridorlar: customer_id va hisoblar soni.', 'Customers with 8 or more invoices: customer_id and the number of invoices.'), 'SELECT customer_id, COUNT(*) FROM invoices GROUP BY customer_id HAVING COUNT(*) >= 8;', null],
  ['23', t3('Помесячная сумма оплат за 2025 год: месяц ' + c("strftime('%Y-%m', pay_date)") + ' и сумма, по месяцам по порядку.', '2025 yil uchun oylik to‘lovlar summasi: oy ' + c("strftime('%Y-%m', pay_date)") + ' va summa, oylar tartibida.', 'Monthly payments in 2025: month ' + c("strftime('%Y-%m', pay_date)") + ' and total, in month order.'), "SELECT strftime('%Y-%m', pay_date) AS m, SUM(amount) FROM payments WHERE pay_date BETWEEN '2025-01-01' AND '2025-12-31' GROUP BY m ORDER BY m;", null],
  ['34', t3('Обороты по дебету по счетам плана: debit и сумма за весь период, только счета с оборотом больше 5 000 000.', 'Hisobvaraqlar bo‘yicha debet aylanmalari: debit va butun davr summasi, faqat aylanmasi 5 000 000 dan ortiq hisobvaraqlar.', 'Debit turnover per account: debit and the total for the whole period, only accounts with turnover above 5,000,000.'), 'SELECT debit, SUM(amount) FROM journal GROUP BY debit HAVING SUM(amount) > 5000000;', null],
  ['34', t3('Количество проданных единиц по каждому товару (product_id, SUM(qty)) — только товары, проданные в количестве не менее 100 единиц, по убыванию.', 'Har bir tovar bo‘yicha sotilgan birliklar soni (product_id, SUM(qty)) — faqat kamida 100 birlik sotilgan tovarlar, kamayish bo‘yicha.', 'Units sold per product (product_id, SUM(qty)) — only products with at least 100 units, highest first.'), 'SELECT product_id, SUM(qty) AS units FROM invoice_lines GROUP BY product_id HAVING SUM(qty) >= 100 ORDER BY units DESC;', null],
  ['34', t3('Сводная по счетам: для каждого customer_id — число счетов open, partial и paid (три столбца через SUM(CASE …)).', 'Hisoblar bo‘yicha yig‘ma: har bir customer_id uchun open, partial va paid hisoblar soni (SUM(CASE …) orqali uchta ustun).', 'Pivot of invoices: for each customer_id the number of open, partial and paid invoices (three columns with SUM(CASE …)).'), "SELECT customer_id, SUM(CASE WHEN status = 'open' THEN 1 ELSE 0 END) AS open_n, SUM(CASE WHEN status = 'partial' THEN 1 ELSE 0 END) AS partial_n, SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid_n FROM invoices GROUP BY customer_id;", null],
  ['34', t3('Сколько сотрудников принято в каждом году (год из hire_date и количество), только годы, когда принимали больше двух человек.', 'Har bir yilda nechta xodim ishga olingan (hire_date dan yil va soni), faqat ikki kishidan ko‘p olingan yillar.', 'How many employees were hired each year (year from hire_date and count), only years with more than two hires.'), "SELECT strftime('%Y', hire_date) AS y, COUNT(*) FROM employees GROUP BY y HAVING COUNT(*) > 2;", null],
]);
GN('group', '234', 'sales rep year', (r) => {
  const y = r.pick(['2025', '2026']), n = y === '2026' ? r.pick([2, 3, 4]) : r.pick([3, 5, 8, 10]);
  return { k: 'sql', q: t3('Менеджеры (employee_id), выставившие в ' + y + ' году не менее ' + n + ' счетов (без отменённых): employee_id и число счетов.', y + ' yilda kamida ' + n + ' ta hisob (bekor qilinganlarsiz) yozgan menejerlar (employee_id): employee_id va hisoblar soni.', 'Sales reps (employee_id) who issued at least ' + n + ' invoices in ' + y + ' (excluding cancelled): employee_id and the count.'),
    sol: "SELECT employee_id, COUNT(*) FROM invoices WHERE strftime('%Y', inv_date) = '" + y + "' AND status <> 'cancelled' GROUP BY employee_id HAVING COUNT(*) >= " + n + ';', ex: t3('Отменённые убираем в WHERE (строки), порог — в HAVING (группы).', 'Bekor qilinganlarni WHERE da (qatorlar), chegarani HAVING da (guruhlar) olib tashlaymiz.', 'Cancelled invoices go in WHERE (rows), the threshold in HAVING (groups).') };
});
LS('group', [
  { k: 'explain', title: t3('GROUP BY = сводная таблица', 'GROUP BY = yig‘ma jadval', 'GROUP BY = a pivot table'), html: t3('<p>Ключ группировки — «строки» сводной таблицы Excel, агрегаты — «значения». HAVING — фильтр по значениям сводной.</p>', '<p>Guruhlash kaliti — Excel yig‘ma jadvalining «qatorlari», agregatlar — «qiymatlari». HAVING — yig‘ma qiymatlari bo‘yicha filtr.</p>', '<p>The grouping key is the “rows” of an Excel pivot table, aggregates are the “values”. HAVING filters on the values.</p>') },
  { k: 'example', title: t3('Крупные покупатели', 'Yirik xaridorlar', 'Big customers'), html: t3("<pre>SELECT customer_id, COUNT(*) AS n\nFROM invoices\nWHERE status &lt;&gt; 'cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) &gt;= 10\nORDER BY n DESC;</pre>", "<pre>SELECT customer_id, COUNT(*) AS n\nFROM invoices\nWHERE status &lt;&gt; 'cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) &gt;= 10\nORDER BY n DESC;</pre>", "<pre>SELECT customer_id, COUNT(*) AS n\nFROM invoices\nWHERE status &lt;&gt; 'cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) &gt;= 10\nORDER BY n DESC;</pre>") },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Условие на COUNT/SUM в WHERE.', 'COUNT/SUM shartini WHERE ga yozish.', 'A COUNT/SUM condition in WHERE.'), t3('Столбец в SELECT, которого нет в GROUP BY.', 'SELECT da GROUP BY da yo‘q ustun.', 'A SELECT column missing from GROUP BY.')] },
  { k: 'tip', html: t3('Правило: всё, что в SELECT без агрегата, должно быть в GROUP BY.', 'Qoida: SELECT dagi agregatsiz hamma narsa GROUP BY da bo‘lishi kerak.', 'Rule: everything in SELECT without an aggregate must be in GROUP BY.') },
], [
  { q: t3('Фильтр «группы, где SUM > 1000»:', '«SUM > 1000 bo‘lgan guruhlar» filtri:', 'Filter “groups where SUM > 1000”:'), o: ['HAVING SUM(x) > 1000', 'WHERE SUM(x) > 1000', 'GROUP BY SUM(x) > 1000'], a: 0, ex: t3('Условие на агрегат — HAVING.', 'Agregatga shart — HAVING.', 'A condition on an aggregate is HAVING.') },
]);
FM('group', [[t3('Шаблон отчёта с группировкой', 'Guruhlangan hisobot shabloni', 'Grouped report template'), 'SELECT key, AGG(x) FROM t WHERE … GROUP BY key HAVING AGG(x) … ORDER BY …']]);
GL('group', [
  ['GROUP BY', t3('Группировка', 'Guruhlash', 'Grouping'), t3('Сбор строк с одинаковым ключом в группы для агрегатов.', 'Bir xil kalitli qatorlarni agregatlar uchun guruhlarga yig‘ish.', 'Collecting rows with the same key into groups for aggregates.')],
  ['HAVING', t3('HAVING', 'HAVING', 'HAVING'), t3('Фильтр групп после GROUP BY.', 'GROUP BY dan keyin guruhlar filtri.', 'A filter on groups after GROUP BY.')],
  ['Pivot', t3('Сводная (pivot)', 'Yig‘ma (pivot)', 'Pivot'), t3('Разворот значений в столбцы через SUM(CASE …).', 'Qiymatlarni SUM(CASE …) orqali ustunlarga aylantirish.', 'Turning values into columns with SUM(CASE …).')],
]);
HC('group', [[t3('WHERE или HAVING?', 'WHERE yoki HAVING?', 'WHERE or HAVING?'), t3('Условие на обычный столбец — WHERE (быстрее); на SUM/COUNT/AVG — HAVING.', 'Oddiy ustunga shart — WHERE (tezroq); SUM/COUNT/AVG ga — HAVING.', 'Plain column condition → WHERE (faster); SUM/COUNT/AVG → HAVING.')]]);
