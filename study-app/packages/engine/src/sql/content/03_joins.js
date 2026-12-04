// Area B (part 2): INNER JOIN, outer / cross / self joins, set operations.
import { TH, Q, TFS, GN, LS, GL, FM, HC, t3, SQS, c } from '../kit.js';

/* ============================ join ============================ */
TH('join', t3(
`<h3>INNER JOIN</h3><pre>SELECT i.id, i.inv_date, c.name
FROM invoices i
JOIN customers c ON c.id = i.customer_id;</pre><p>Соединяет строки двух таблиц, для которых выполняется условие <code>ON</code>. Строки без пары <b>отбрасываются</b>. <code>JOIN</code> = <code>INNER JOIN</code>.</p>
<h3>Псевдонимы таблиц</h3><p><code>invoices i</code>, <code>customers c</code> — короткие имена. Если столбец есть в обеих таблицах (id, name), его нужно уточнить: <code>c.name</code>.</p>
<h3>Цепочка соединений</h3><pre>SELECT c.name, p.name, l.qty
FROM invoice_lines l
JOIN invoices  i ON i.id = l.invoice_id
JOIN customers c ON c.id = i.customer_id
JOIN products  p ON p.id = l.product_id;</pre>
<h3>Осторожно: размножение строк</h3><p>Соединение «один-ко-многим» повторяет строку «одного» для каждой строки «многих». Если сначала соединить счёт со строками и с оплатами, а потом суммировать, суммы удвоятся. Агрегируйте каждую «многую» таблицу отдельно (подзапросом или CTE), потом соединяйте.</p>`,
`<h3>INNER JOIN</h3><pre>SELECT i.id, i.inv_date, c.name
FROM invoices i
JOIN customers c ON c.id = i.customer_id;</pre><p>Ikki jadvalning <code>ON</code> sharti bajariladigan qatorlarini birlashtiradi. Juftsiz qatorlar <b>tashlab yuboriladi</b>. <code>JOIN</code> = <code>INNER JOIN</code>.</p>
<h3>Jadval taxalluslari</h3><p><code>invoices i</code>, <code>customers c</code> — qisqa nomlar. Ustun ikkala jadvalda bo‘lsa (id, name), uni aniqlash kerak: <code>c.name</code>.</p>
<h3>Birlashtirishlar zanjiri</h3><pre>SELECT c.name, p.name, l.qty
FROM invoice_lines l
JOIN invoices  i ON i.id = l.invoice_id
JOIN customers c ON c.id = i.customer_id
JOIN products  p ON p.id = l.product_id;</pre>
<h3>Ehtiyot bo‘ling: qatorlar ko‘payishi</h3><p>«Birga-ko‘p» birlashtirish «bitta» qatorini «ko‘p» ning har bir qatori uchun takrorlaydi. Agar hisobni avval qatorlar va to‘lovlar bilan birlashtirib, keyin yig‘sangiz, summalar ikki baravar bo‘ladi. Har bir «ko‘p» jadvalni alohida (ichki so‘rov yoki CTE bilan) yig‘ing, keyin birlashtiring.</p>`,
`<h3>INNER JOIN</h3><pre>SELECT i.id, i.inv_date, c.name
FROM invoices i
JOIN customers c ON c.id = i.customer_id;</pre><p>Combines rows of two tables for which the <code>ON</code> condition holds. Rows with no match are <b>dropped</b>. <code>JOIN</code> = <code>INNER JOIN</code>.</p>
<h3>Table aliases</h3><p><code>invoices i</code>, <code>customers c</code> are short names. A column that exists in both tables (id, name) must be qualified: <code>c.name</code>.</p>
<h3>Chains of joins</h3><pre>SELECT c.name, p.name, l.qty
FROM invoice_lines l
JOIN invoices  i ON i.id = l.invoice_id
JOIN customers c ON c.id = i.customer_id
JOIN products  p ON p.id = l.product_id;</pre>
<h3>Beware of fan-out</h3><p>A one-to-many join repeats the “one” row for every “many” row. Join an invoice to its lines and its payments, then sum, and the totals double. Aggregate each “many” table separately (subquery or CTE), then join.</p>`),
t3('JOIN … ON ключ = ключ; строки без пары исчезают; следите за размножением строк.', 'JOIN … ON kalit = kalit; juftsiz qatorlar yo‘qoladi; qatorlar ko‘payishiga e’tibor bering.', 'JOIN … ON key = key; unmatched rows vanish; watch for fan-out.'));

Q('join', 'inner')
  .mcq('1', ['Что делает INNER JOIN?', ['возвращает только строки, у которых есть пара в обеих таблицах', 'возвращает все строки левой таблицы', 'склеивает таблицы одну под другой', 'удаляет дубли'], 'Только совпадения по условию ON.'],
    ['INNER JOIN nima qiladi?', ['faqat ikkala jadvalda jufti bor qatorlarni qaytaradi', 'chap jadvalning barcha qatorlarini qaytaradi', 'jadvallarni birining ostiga ikkinchisini qo‘yadi', 'takrorlarni o‘chiradi'], 'Faqat ON sharti bo‘yicha mosliklar.'],
    ['What does INNER JOIN do?', ['returns only rows that have a match in both tables', 'returns all rows of the left table', 'stacks the tables one under the other', 'removes duplicates'], 'Only matches on the ON condition.'])
  .mcq('1', ['Правильное условие соединения счетов и покупателей:', ['ON c.id = i.customer_id', 'ON c.id = i.id', 'ON c.name = i.status', 'WHERE c = i'], 'Внешний ключ invoices.customer_id → customers.id.'],
    ['Hisoblar va xaridorlarni birlashtirishning to‘g‘ri sharti:', ['ON c.id = i.customer_id', 'ON c.id = i.id', 'ON c.name = i.status', 'WHERE c = i'], 'Tashqi kalit invoices.customer_id → customers.id.'],
    ['The correct condition to join invoices to customers:', ['ON c.id = i.customer_id', 'ON c.id = i.id', 'ON c.name = i.status', 'WHERE c = i'], 'The foreign key invoices.customer_id → customers.id.'])
  .mcq('2', ['Что означает ошибка «ambiguous column name: name»?', ['столбец name есть в обеих таблицах — нужно уточнить псевдонимом', 'столбца name нет', 'неверный тип данных', 'нет условия ON'], 'Пишите c.name или p.name.'],
    ['«ambiguous column name: name» xatosi nimani bildiradi…', ['name ustuni ikkala jadvalda bor — taxallus bilan aniqlash kerak', 'name ustuni yo‘q', 'ma’lumot turi noto‘g‘ri', 'ON sharti yo‘q'], 'c.name yoki p.name deb yozing.'],
    ['The error “ambiguous column name: name” means…', ['name exists in both tables — qualify it with an alias', 'there is no name column', 'a wrong data type', 'ON is missing'], 'Write c.name or p.name.'])
  .mcq('2', ['Счёт имеет 3 строки и 2 оплаты. Сколько строк даст JOIN счёта со строками и с оплатами одновременно?', ['6', '5', '3', '2'], '3 × 2 = 6: каждая строка соединяется с каждой оплатой — суммы исказятся.'],
    ['Hisobda 3 qator va 2 to‘lov bor. Hisobni bir vaqtda qatorlar va to‘lovlar bilan JOIN qilish nechta qator beradi?', ['6', '5', '3', '2'], '3 × 2 = 6: har bir qator har bir to‘lov bilan birlashadi — summalar buziladi.'],
    ['An invoice has 3 lines and 2 payments. How many rows does joining it to both lines and payments give?', ['6', '5', '3', '2'], '3 × 2 = 6: every line pairs with every payment, so totals get distorted.'])
  .mcq('3', ['Покупатель без счетов в результате SELECT … FROM customers c JOIN invoices i ON … будет…', ['отсутствовать', 'с NULL в столбцах счёта', 'с нулями', 'в конце списка'], 'INNER JOIN отбрасывает строки без пары; нужен LEFT JOIN.'],
    ['Hisoblari yo‘q xaridor SELECT … FROM customers c JOIN invoices i ON … natijasida…', ['bo‘lmaydi', 'hisob ustunlarida NULL bilan bo‘ladi', 'nollar bilan bo‘ladi', 'ro‘yxat oxirida bo‘ladi'], 'INNER JOIN juftsiz qatorlarni tashlaydi; LEFT JOIN kerak.'],
    ['A customer with no invoices in SELECT … FROM customers c JOIN invoices i ON … will be…', ['missing', 'shown with NULLs in the invoice columns', 'shown with zeros', 'at the end of the list'], 'INNER JOIN drops unmatched rows; use LEFT JOIN.']);
TFS('join', 'inner', '23', [
  [true, ['Порядок таблиц в INNER JOIN не влияет на результат (кроме порядка столбцов).', 'Внутреннее соединение симметрично.'], ['INNER JOIN da jadvallar tartibi natijaga ta’sir qilmaydi (ustunlar tartibidan tashqari).', 'Ichki birlashtirish simmetrik.'], ['Table order in an INNER JOIN does not change the result (apart from column order).', 'An inner join is symmetric.']],
  [false, ['JOIN можно делать только по столбцам с одинаковыми именами.', 'Имена неважны, важно условие: c.id = i.customer_id.'], ['JOIN ni faqat bir xil nomli ustunlar bo‘yicha qilish mumkin.', 'Nomlar muhim emas, shart muhim: c.id = i.customer_id.'], ['You can only join on columns with the same name.', 'Names do not matter, the condition does: c.id = i.customer_id.']],
]);
SQS('join', 'inner', [
  ['12', t3('Для каждого счёта: id счёта, дата и название покупателя.', 'Har bir hisob uchun: hisob id si, sana va xaridor nomi.', 'For each invoice: invoice id, date and customer name.'), 'SELECT i.id, i.inv_date, c.name FROM invoices i JOIN customers c ON c.id = i.customer_id;', null],
  ['12', t3('Сотрудники и названия их отделов: ФИО и departments.name.', 'Xodimlar va ularning bo‘limlari nomi: F.I.Sh. va departments.name.', 'Employees and their department names: full name and departments.name.'), 'SELECT e.full_name, d.name FROM employees e JOIN departments d ON d.id = e.dept_id;', null],
  ['12', t3('Товары и их поставщики: название товара и название поставщика.', 'Tovarlar va ularning yetkazib beruvchilari: tovar nomi va yetkazib beruvchi nomi.', 'Products and their suppliers: product name and supplier name.'), 'SELECT p.name, s.name FROM products p JOIN suppliers s ON s.id = p.supplier_id;', null],
  ['23', t3('Журнал проводок с названиями счетов: дата, название счёта дебета, название счёта кредита, сумма. Нужно соединить ' + c('accounts') + ' дважды.', 'Hisobvaraq nomlari bilan yozuvlar jurnali: sana, debet hisobvarag‘i nomi, kredit hisobvarag‘i nomi, summa. ' + c('accounts') + ' ni ikki marta birlashtirish kerak.', 'The journal with account names: date, debit account name, credit account name, amount. Join ' + c('accounts') + ' twice.'), 'SELECT j.entry_date, ad.name, ac.name, j.amount FROM journal j JOIN accounts ad ON ad.code = j.debit JOIN accounts ac ON ac.code = j.credit;',
    t3('Одна таблица — два псевдонима (ad, ac).', 'Bitta jadval — ikki taxallus (ad, ac).', 'One table, two aliases (ad, ac).')],
  ['23', t3('Продажи по покупателям: название покупателя и сумма ' + c('SUM(l.qty * l.price)') + ' по всем его счетам (кроме отменённых).', 'Xaridorlar bo‘yicha sotuvlar: xaridor nomi va uning barcha hisoblari bo‘yicha ' + c('SUM(l.qty * l.price)') + ' (bekor qilinganlardan tashqari).', 'Sales by customer: customer name and ' + c('SUM(l.qty * l.price)') + ' over all their invoices (excluding cancelled).'), "SELECT c.name, SUM(l.qty * l.price) FROM customers c JOIN invoices i ON i.customer_id = c.id JOIN invoice_lines l ON l.invoice_id = i.id WHERE i.status <> 'cancelled' GROUP BY c.id, c.name;", null],
  ['23', t3('Продажи по категориям товаров: category и выручка ' + c('SUM(qty * price из строк)') + ', по убыванию выручки.', 'Tovar toifalari bo‘yicha sotuvlar: category va tushum ' + c('SUM(qatorlardagi qty * price)') + ', tushum kamayishi bo‘yicha.', 'Sales by product category: category and revenue ' + c('SUM(qty * price from lines)') + ', highest first.'), 'SELECT p.category, SUM(l.qty * l.price) AS revenue FROM invoice_lines l JOIN products p ON p.id = l.product_id GROUP BY p.category ORDER BY revenue DESC;', null],
  ['34', t3('Валовая прибыль по товарам: название товара и ' + c('SUM(l.qty * (l.price - p.cost))') + ', только неотменённые счета, топ-5 по убыванию.', 'Tovarlar bo‘yicha yalpi foyda: tovar nomi va ' + c('SUM(l.qty * (l.price - p.cost))') + ', faqat bekor qilinmagan hisoblar, kamayish bo‘yicha top-5.', 'Gross profit by product: product name and ' + c('SUM(l.qty * (l.price - p.cost))') + ', non-cancelled invoices only, top 5.'), "SELECT p.name, SUM(l.qty * (l.price - p.cost)) AS gp FROM invoice_lines l JOIN products p ON p.id = l.product_id JOIN invoices i ON i.id = l.invoice_id WHERE i.status <> 'cancelled' GROUP BY p.id, p.name ORDER BY gp DESC LIMIT 5;", null],
  ['34', t3('Продажи по отделам менеджеров: название отдела и сумма продаж (строки счетов, без отменённых).', 'Menejerlar bo‘limlari bo‘yicha sotuvlar: bo‘lim nomi va sotuv summasi (hisob qatorlari, bekor qilinganlarsiz).', 'Sales by the sales rep’s department: department name and sales (invoice lines, non-cancelled).'), "SELECT d.name, SUM(l.qty * l.price) FROM invoice_lines l JOIN invoices i ON i.id = l.invoice_id JOIN employees e ON e.id = i.employee_id JOIN departments d ON d.id = e.dept_id WHERE i.status <> 'cancelled' GROUP BY d.id, d.name;", null],
  ['34', t3('Оплаты из Самарканда: id оплаты, дата, сумма и название покупателя для покупателей из города Samarkand.', 'Samarqanddan to‘lovlar: Samarkand shahridagi xaridorlar uchun to‘lov id si, sana, summa va xaridor nomi.', 'Payments from Samarkand: payment id, date, amount and customer name for customers in Samarkand.'), "SELECT p.id, p.pay_date, p.amount, c.name FROM payments p JOIN invoices i ON i.id = p.invoice_id JOIN customers c ON c.id = i.customer_id WHERE c.city = 'Samarkand';", null],
]);
GN('join', '234', 'customer invoices', (r) => {
  const cid = r.int(1, 19);
  return { k: 'sql', q: t3('Все строки счетов покупателя с id = ' + cid + ': номер счёта, название товара, количество и цена.', 'id = ' + cid + ' xaridorning barcha hisob qatorlari: hisob raqami, tovar nomi, miqdor va narx.', 'All invoice lines of customer id = ' + cid + ': invoice id, product name, quantity and price.'),
    sol: 'SELECT i.id, p.name, l.qty, l.price FROM invoices i JOIN invoice_lines l ON l.invoice_id = i.id JOIN products p ON p.id = l.product_id WHERE i.customer_id = ' + cid + ';', ex: null };
});
LS('join', [
  { k: 'explain', title: t3('JOIN = ВПР', 'JOIN = VPR', 'JOIN = VLOOKUP'), html: t3('<p>JOIN делает то же, что ВПР в Excel: подтягивает данные из справочника по ключу, но сразу для всех строк и в обе стороны.</p>', '<p>JOIN Excel dagi VPR (VLOOKUP) bilan bir xil ishni qiladi: ma’lumotnomadan kalit bo‘yicha ma’lumot tortadi, lekin barcha qatorlar uchun va ikki tomonga.</p>', '<p>JOIN does what VLOOKUP does in Excel: pulls data from a lookup table by key, but for all rows at once and both ways.</p>') },
  { k: 'example', title: t3('Счёт → покупатель', 'Hisob → xaridor', 'Invoice → customer'), html: t3('<pre>SELECT i.id, c.name, i.inv_date\nFROM invoices i\nJOIN customers c ON c.id = i.customer_id;</pre>', '<pre>SELECT i.id, c.name, i.inv_date\nFROM invoices i\nJOIN customers c ON c.id = i.customer_id;</pre>', '<pre>SELECT i.id, c.name, i.inv_date\nFROM invoices i\nJOIN customers c ON c.id = i.customer_id;</pre>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Соединить по неверным ключам (c.id = i.id).', 'Noto‘g‘ri kalitlar bo‘yicha birlashtirish (c.id = i.id).', 'Joining on the wrong keys (c.id = i.id).'), t3('Суммировать после соединения с двумя «многими» таблицами.', 'Ikki «ko‘p» jadval bilan birlashtirgandan keyin yig‘ish.', 'Summing after joining two “many” tables.')] },
  { k: 'tip', html: t3('После JOIN сверяйте COUNT(*) с ожиданием: если строк стало больше, чем в «многой» таблице, — ищите размножение.', 'JOIN dan keyin COUNT(*) ni kutilgan bilan solishtiring: qatorlar «ko‘p» jadvaldagidan ko‘p bo‘lsa — ko‘payishni qidiring.', 'After a JOIN compare COUNT(*) with what you expect; more rows than the “many” table means fan-out.') },
], [
  { q: t3('INNER JOIN оставляет…', 'INNER JOIN nimani qoldiradi…', 'INNER JOIN keeps…'), o: [t3('только совпавшие строки', 'faqat mos kelgan qatorlarni', 'only matching rows'), t3('все строки левой таблицы', 'chap jadvalning barcha qatorlarini', 'all left rows'), t3('все строки обеих таблиц', 'ikkala jadvalning barcha qatorlarini', 'all rows of both')], a: 0, ex: t3('Строки без пары исчезают.', 'Juftsiz qatorlar yo‘qoladi.', 'Unmatched rows vanish.') },
]);
FM('join', [[t3('Шаблон JOIN', 'JOIN shabloni', 'JOIN template'), 'SELECT a.x, b.y FROM a JOIN b ON b.key = a.fk']]);
GL('join', [
  ['Join condition', t3('Условие соединения', 'Birlashtirish sharti', 'Join condition'), t3('Выражение в ON, связывающее строки двух таблиц.', 'Ikki jadval qatorlarini bog‘lovchi ON dagi ifoda.', 'The ON expression linking rows of two tables.')],
  ['Fan-out', t3('Размножение строк', 'Qatorlar ko‘payishi', 'Fan-out'), t3('Повтор строк при соединении «один-ко-многим»; искажает суммы.', '«Birga-ko‘p» birlashtirishda qatorlar takrorlanishi; summalarni buzadi.', 'Repeated rows in a one-to-many join; distorts totals.')],
]);

/* ============================ outer ============================ */
TH('outer', t3(
`<h3>LEFT JOIN</h3><pre>SELECT c.name, COUNT(i.id) AS n
FROM customers c
LEFT JOIN invoices i ON i.customer_id = c.id
GROUP BY c.id, c.name;</pre><p>Все строки <b>левой</b> таблицы + пары из правой; где пары нет — NULL. Покупатель без счетов получит n = 0 (COUNT(i.id) не считает NULL).</p>
<h3>Анти-соединение</h3><pre>SELECT c.name FROM customers c
LEFT JOIN invoices i ON i.customer_id = c.id
WHERE i.id IS NULL;</pre><p>«Кто ни разу не покупал». Условие на правую таблицу в WHERE превращает LEFT JOIN во внутренний — фильтры правой таблицы ставьте в ON.</p>
<h3>RIGHT и FULL JOIN</h3><p>RIGHT — зеркальный LEFT. FULL OUTER — все строки обеих таблиц. В SQLite они есть с версии 3.39; в MySQL FULL нет (эмулируют через UNION).</p>
<h3>CROSS JOIN и self join</h3><p>CROSS JOIN — все комбинации (декартово произведение): отделы × месяцы. Self join — таблица с самой собой: сотрудник и его руководитель (<code>employees e JOIN employees m ON m.id = e.manager_id</code>).</p>`,
`<h3>LEFT JOIN</h3><pre>SELECT c.name, COUNT(i.id) AS n
FROM customers c
LEFT JOIN invoices i ON i.customer_id = c.id
GROUP BY c.id, c.name;</pre><p><b>Chap</b> jadvalning barcha qatorlari + o‘ng jadvaldan juftlar; jufti yo‘q joyda — NULL. Hisoblari yo‘q xaridor n = 0 oladi (COUNT(i.id) NULL ni sanamaydi).</p>
<h3>Anti-birlashtirish</h3><pre>SELECT c.name FROM customers c
LEFT JOIN invoices i ON i.customer_id = c.id
WHERE i.id IS NULL;</pre><p>«Hech qachon xarid qilmaganlar». WHERE dagi o‘ng jadvalga shart LEFT JOIN ni ichki birlashtirishga aylantiradi — o‘ng jadval filtrlarini ON ga qo‘ying.</p>
<h3>RIGHT va FULL JOIN</h3><p>RIGHT — LEFT ning ko‘zgudagi aksi. FULL OUTER — ikkala jadvalning barcha qatorlari. SQLite da ular 3.39 versiyadan bor; MySQL da FULL yo‘q (UNION orqali taqlid qilinadi).</p>
<h3>CROSS JOIN va self join</h3><p>CROSS JOIN — barcha kombinatsiyalar (dekart ko‘paytmasi): bo‘limlar × oylar. Self join — jadval o‘zi bilan: xodim va uning rahbari (<code>employees e JOIN employees m ON m.id = e.manager_id</code>).</p>`,
`<h3>LEFT JOIN</h3><pre>SELECT c.name, COUNT(i.id) AS n
FROM customers c
LEFT JOIN invoices i ON i.customer_id = c.id
GROUP BY c.id, c.name;</pre><p>All rows of the <b>left</b> table plus matches from the right; where there is no match, NULL. A customer with no invoices gets n = 0 (COUNT(i.id) skips NULL).</p>
<h3>Anti-join</h3><pre>SELECT c.name FROM customers c
LEFT JOIN invoices i ON i.customer_id = c.id
WHERE i.id IS NULL;</pre><p>“Who never bought.” A condition on the right table in WHERE turns the LEFT JOIN into an inner one — put right-table filters in ON.</p>
<h3>RIGHT and FULL JOIN</h3><p>RIGHT mirrors LEFT. FULL OUTER keeps all rows of both tables. SQLite has them since 3.39; MySQL has no FULL (emulate with UNION).</p>
<h3>CROSS JOIN and self join</h3><p>CROSS JOIN gives every combination (Cartesian product): departments × months. A self join joins a table to itself: an employee and their manager (<code>employees e JOIN employees m ON m.id = e.manager_id</code>).</p>`),
t3('LEFT JOIN сохраняет все строки слева; WHERE right.id IS NULL — «нет пары»; фильтры правой таблицы — в ON.', 'LEFT JOIN chapdagi barcha qatorlarni saqlaydi; WHERE right.id IS NULL — «jufti yo‘q»; o‘ng jadval filtrlari — ON da.', 'LEFT JOIN keeps all left rows; WHERE right.id IS NULL means “no match”; right-table filters go in ON.'));

Q('outer', 'outer')
  .mcq('1', ['Какой JOIN покажет всех покупателей, даже без счетов?', ['customers LEFT JOIN invoices', 'customers INNER JOIN invoices', 'invoices LEFT JOIN customers', 'customers CROSS JOIN invoices'], 'LEFT сохраняет все строки левой таблицы.'],
    ['Qaysi JOIN barcha xaridorlarni, hatto hisoblarsiz ham ko‘rsatadi?', ['customers LEFT JOIN invoices', 'customers INNER JOIN invoices', 'invoices LEFT JOIN customers', 'customers CROSS JOIN invoices'], 'LEFT chap jadvalning barcha qatorlarini saqlaydi.'],
    ['Which JOIN shows every customer, even those with no invoices?', ['customers LEFT JOIN invoices', 'customers INNER JOIN invoices', 'invoices LEFT JOIN customers', 'customers CROSS JOIN invoices'], 'LEFT keeps every row of the left table.'])
  .mcq('2', ['В LEFT JOIN у строки без пары столбцы правой таблицы равны…', ['NULL', '0', 'пустой строке', 'значениям предыдущей строки'], 'Отсутствие пары обозначается NULL.'],
    ['LEFT JOIN da juftsiz qatorning o‘ng jadval ustunlari nimaga teng…', ['NULL', '0', 'bo‘sh satr', 'oldingi qator qiymatlari'], 'Juftning yo‘qligi NULL bilan belgilanadi.'],
    ['In a LEFT JOIN, the right-table columns of an unmatched row are…', ['NULL', '0', 'empty strings', 'the previous row’s values'], 'No match is shown as NULL.'])
  .mcq('2', ['CROSS JOIN таблиц из 6 и 12 строк даёт…', ['72 строки', '18 строк', '12 строк', '6 строк'], 'Каждая с каждой: 6 × 12.'],
    ['6 va 12 qatorli jadvallarning CROSS JOIN i nechta qator beradi…', ['72 qator', '18 qator', '12 qator', '6 qator'], 'Har biri har biri bilan: 6 × 12.'],
    ['A CROSS JOIN of tables with 6 and 12 rows gives…', ['72 rows', '18 rows', '12 rows', '6 rows'], 'Every row with every row: 6 × 12.'])
  .mcq('3', ["customers c LEFT JOIN invoices i ON i.customer_id = c.id WHERE i.status = 'open' — что не так?", ['WHERE по правой таблице выкидывает покупателей без счетов: соединение стало внутренним', 'ничего', 'LEFT JOIN нельзя с WHERE', 'нужен GROUP BY'], "Условие i.status = 'open' перенесите в ON, если нужны все покупатели."],
    ["customers c LEFT JOIN invoices i ON i.customer_id = c.id WHERE i.status = 'open' — nima noto‘g‘ri?", ['o‘ng jadval bo‘yicha WHERE hisoblarsiz xaridorlarni chiqarib tashlaydi: birlashtirish ichki bo‘lib qoldi', 'hech narsa', 'LEFT JOIN ni WHERE bilan ishlatib bo‘lmaydi', 'GROUP BY kerak'], "Barcha xaridorlar kerak bo‘lsa, i.status = 'open' shartini ON ga o‘tkazing."],
    ["customers c LEFT JOIN invoices i ON i.customer_id = c.id WHERE i.status = 'open' — what is wrong?", ['the WHERE on the right table drops customers with no invoices: the join became inner', 'nothing', 'LEFT JOIN cannot have WHERE', 'GROUP BY is required'], "Move i.status = 'open' into ON if you need every customer."])
  .mcq('3', ['Self join применяют, чтобы…', ['связать строки таблицы с другими строками той же таблицы (сотрудник → руководитель)', 'удалить дубли', 'скопировать таблицу', 'ускорить запрос'], 'Одна таблица с двумя псевдонимами.'],
    ['Self join nima uchun qo‘llaniladi…', ['jadval qatorlarini shu jadvalning boshqa qatorlari bilan bog‘lash (xodim → rahbar)', 'takrorlarni o‘chirish', 'jadvalni nusxalash', 'so‘rovni tezlashtirish'], 'Ikki taxallusli bitta jadval.'],
    ['A self join is used to…', ['link rows of a table to other rows of the same table (employee → manager)', 'remove duplicates', 'copy a table', 'speed up a query'], 'One table with two aliases.']);
TFS('outer', 'outer', '23', [
  [true, ['A LEFT JOIN B даёт столько же строк, сколько в A, или больше.', 'Каждая строка A есть хотя бы раз; при нескольких парах — несколько раз.'], ['A LEFT JOIN B A dagidek yoki ko‘proq qator beradi.', 'A ning har bir qatori kamida bir marta bor; bir nechta jufti bo‘lsa — bir necha marta.'], ['A LEFT JOIN B returns at least as many rows as A has.', 'Every row of A appears at least once; with several matches, several times.']],
  [false, ['COUNT(*) после LEFT JOIN даёт 0 покупателю без счетов.', 'COUNT(*) считает строку с NULL как 1. Нужен COUNT(i.id).'], ['LEFT JOIN dan keyin COUNT(*) hisoblarsiz xaridorga 0 beradi.', 'COUNT(*) NULL li qatorni 1 deb sanaydi. COUNT(i.id) kerak.'], ['After a LEFT JOIN, COUNT(*) gives 0 for a customer with no invoices.', 'COUNT(*) counts the NULL row as 1. Use COUNT(i.id).']],
]);
SQS('outer', 'outer', [
  ['12', t3('Все покупатели и число их счетов (включая тех, у кого счетов нет): name и количество.', 'Barcha xaridorlar va ularning hisoblari soni (hisobi yo‘qlar ham): name va soni.', 'Every customer and their number of invoices (including those with none): name and count.'), 'SELECT c.name, COUNT(i.id) FROM customers c LEFT JOIN invoices i ON i.customer_id = c.id GROUP BY c.id, c.name;', null],
  ['12', t3('Покупатели, у которых нет ни одного счёта: id и name.', 'Birorta ham hisobi yo‘q xaridorlar: id va name.', 'Customers with no invoices at all: id and name.'), 'SELECT c.id, c.name FROM customers c LEFT JOIN invoices i ON i.customer_id = c.id WHERE i.id IS NULL;', null],
  ['23', t3('Товары, которые ни разу не продавались: id и name.', 'Hech qachon sotilmagan tovarlar: id va name.', 'Products that have never been sold: id and name.'), 'SELECT p.id, p.name FROM products p LEFT JOIN invoice_lines l ON l.product_id = p.id WHERE l.id IS NULL;', null],
  ['23', t3('Поставщики без закупок: name и country.', 'Xaridlari yo‘q yetkazib beruvchilar: name va country.', 'Suppliers with no purchases: name and country.'), 'SELECT s.name, s.country FROM suppliers s LEFT JOIN purchases p ON p.supplier_id = s.id WHERE p.id IS NULL;', null],
  ['23', t3('Сотрудник и его руководитель: ФИО сотрудника и ФИО руководителя (директор тоже должен быть в списке, с NULL).', 'Xodim va uning rahbari: xodim F.I.Sh. va rahbar F.I.Sh. (direktor ham ro‘yxatda NULL bilan bo‘lishi kerak).', 'Each employee and their manager: employee name and manager name (the CEO must be listed too, with NULL).'), 'SELECT e.full_name, m.full_name FROM employees e LEFT JOIN employees m ON m.id = e.manager_id;',
    t3('Self join + LEFT, чтобы не потерять директора.', 'Direktorni yo‘qotmaslik uchun self join + LEFT.', 'Self join + LEFT so the CEO is not lost.')],
  ['34', t3('Все покупатели и сумма их оплат (0, если оплат нет): name и ' + c('COALESCE(SUM(p.amount), 0)') + '.', 'Barcha xaridorlar va ularning to‘lovlari summasi (to‘lov bo‘lmasa 0): name va ' + c('COALESCE(SUM(p.amount), 0)') + '.', 'Every customer and their total payments (0 if none): name and ' + c('COALESCE(SUM(p.amount), 0)') + '.'), 'SELECT c.name, COALESCE(SUM(p.amount), 0) FROM customers c LEFT JOIN invoices i ON i.customer_id = c.id LEFT JOIN payments p ON p.invoice_id = i.id GROUP BY c.id, c.name;', null],
  ['34', t3('Все покупатели и число их счетов со статусом open (0, если нет). Условие на статус поставьте в ON.', 'Barcha xaridorlar va ularning open holatidagi hisoblari soni (bo‘lmasa 0). Holat shartini ON ga qo‘ying.', 'Every customer and their number of open invoices (0 if none). Put the status condition in ON.'), "SELECT c.name, COUNT(i.id) FROM customers c LEFT JOIN invoices i ON i.customer_id = c.id AND i.status = 'open' GROUP BY c.id, c.name;", null],
  ['34', t3('Сетка «отдел × месяц I квартала 2025»: CROSS JOIN отделов с тремя месяцами из ' + c("budgets WHERE month <= '2025-03'") + '… проще: все пары departments.name и month из ' + c("(SELECT DISTINCT month FROM budgets WHERE month <= '2025-03')") + '.', '«Bo‘lim × 2025 I chorak oyi» to‘ri: bo‘limlarni ' + c("(SELECT DISTINCT month FROM budgets WHERE month <= '2025-03')") + ' dagi oylar bilan CROSS JOIN qiling: departments.name va month.', 'A “department × Q1 2025 month” grid: CROSS JOIN departments with the months from ' + c("(SELECT DISTINCT month FROM budgets WHERE month <= '2025-03')") + ': departments.name and month.'), "SELECT d.name, m.month FROM departments d CROSS JOIN (SELECT DISTINCT month FROM budgets WHERE month <= '2025-03') m;", null],
  ['34', t3('Сотрудники, чей оклад больше 80% оклада их руководителя: ФИО сотрудника, его оклад, ФИО и оклад руководителя.', 'Maoshi rahbari maoshining 80% idan ko‘p bo‘lgan xodimlar: xodim F.I.Sh., maoshi, rahbar F.I.Sh. va maoshi.', 'Employees whose salary is above 80% of their manager’s: employee name and salary, manager name and salary.'), 'SELECT e.full_name, e.salary, m.full_name, m.salary FROM employees e JOIN employees m ON m.id = e.manager_id WHERE e.salary > m.salary * 0.8;', null],
]);
GN('outer', '34', 'no sales month', (r) => {
  const m = r.pick(['2025-02', '2025-05', '2025-08', '2025-11', '2026-01']);
  return { k: 'sql', q: t3('Покупатели, которым в месяце ' + m + ' не выставлено ни одного счёта: name. (LEFT JOIN с условием на месяц в ON, затем IS NULL.)', m + ' oyida birorta ham hisob yozilmagan xaridorlar: name. (Oy sharti ON da bo‘lgan LEFT JOIN, keyin IS NULL.)', 'Customers with no invoice in ' + m + ': name. (LEFT JOIN with the month condition in ON, then IS NULL.)'),
    sol: "SELECT c.name FROM customers c LEFT JOIN invoices i ON i.customer_id = c.id AND strftime('%Y-%m', i.inv_date) = '" + m + "' WHERE i.id IS NULL;", ex: null };
});
LS('outer', [
  { k: 'explain', title: t3('Кто «не»?', 'Kim «yo‘q»?', 'Who did “not”?'), html: t3('<p>Вопросы «кто не купил», «что не продавалось», «кто не оплатил» решаются анти-соединением: LEFT JOIN + WHERE правый_ключ IS NULL (или NOT EXISTS).</p>', '<p>«Kim sotib olmadi», «nima sotilmadi», «kim to‘lamadi» savollari anti-birlashtirish bilan hal qilinadi: LEFT JOIN + WHERE o‘ng_kalit IS NULL (yoki NOT EXISTS).</p>', '<p>“Who did not buy”, “what never sold”, “who did not pay” are anti-joins: LEFT JOIN + WHERE right_key IS NULL (or NOT EXISTS).</p>') },
  { k: 'example', title: t3('Покупатели без счетов', 'Hisobsiz xaridorlar', 'Customers without invoices'), html: t3('<pre>SELECT c.name\nFROM customers c\nLEFT JOIN invoices i ON i.customer_id = c.id\nWHERE i.id IS NULL;</pre>', '<pre>SELECT c.name\nFROM customers c\nLEFT JOIN invoices i ON i.customer_id = c.id\nWHERE i.id IS NULL;</pre>', '<pre>SELECT c.name\nFROM customers c\nLEFT JOIN invoices i ON i.customer_id = c.id\nWHERE i.id IS NULL;</pre>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Фильтр правой таблицы в WHERE вместо ON.', 'O‘ng jadval filtri ON o‘rniga WHERE da.', 'A right-table filter in WHERE instead of ON.'), t3('COUNT(*) вместо COUNT(правый.id).', 'COUNT(o‘ng.id) o‘rniga COUNT(*).', 'COUNT(*) instead of COUNT(right.id).')] },
  { k: 'tip', html: t3('Пишите LEFT JOIN от таблицы, все строки которой нужны в отчёте (справочник), к таблице фактов.', 'LEFT JOIN ni hisobotda barcha qatorlari kerak bo‘lgan jadvaldan (ma’lumotnoma) faktlar jadvaliga yozing.', 'Write the LEFT JOIN from the table whose rows must all appear (the lookup) to the fact table.') },
], [
  { q: t3('Анти-соединение — это…', 'Anti-birlashtirish — bu…', 'An anti-join is…'), o: ['LEFT JOIN … WHERE right.id IS NULL', 'INNER JOIN … WHERE id IS NULL', 'CROSS JOIN'], a: 0, ex: t3('Строки слева без пары справа.', 'O‘ngda jufti yo‘q chapdagi qatorlar.', 'Left rows with no match on the right.') },
]);
FM('outer', [[t3('Анти-соединение', 'Anti-birlashtirish', 'Anti-join'), 'SELECT a.* FROM a LEFT JOIN b ON b.fk = a.id WHERE b.id IS NULL']]);
GL('outer', [
  ['Outer join', t3('Внешнее соединение', 'Tashqi birlashtirish', 'Outer join'), t3('LEFT/RIGHT/FULL: сохраняет строки без пары с NULL.', 'LEFT/RIGHT/FULL: juftsiz qatorlarni NULL bilan saqlaydi.', 'LEFT/RIGHT/FULL: keeps unmatched rows with NULLs.')],
  ['Self join', t3('Самосоединение', 'O‘z-o‘zi bilan birlashtirish', 'Self join'), t3('Соединение таблицы с самой собой.', 'Jadvalni o‘zi bilan birlashtirish.', 'Joining a table to itself.')],
  ['Cartesian product', t3('Декартово произведение', 'Dekart ko‘paytmasi', 'Cartesian product'), t3('Все пары строк двух таблиц (CROSS JOIN).', 'Ikki jadval qatorlarining barcha juftlari (CROSS JOIN).', 'All pairs of rows of two tables (CROSS JOIN).')],
]);

/* ============================ setop ============================ */
TH('setop', t3(
`<h3>Операции над множествами</h3><ul><li><code>UNION</code> — строки обоих запросов без дублей; <code>UNION ALL</code> — с дублями (быстрее, сортировки нет).</li><li><code>INTERSECT</code> — строки, которые есть в обоих.</li><li><code>EXCEPT</code> — строки первого, которых нет во втором (в Oracle — <code>MINUS</code>).</li></ul>
<h3>Правила</h3><p>Одинаковое число столбцов и совместимые типы; имена столбцов берутся из первого запроса; ORDER BY — один, в самом конце.</p>
<pre>SELECT city FROM customers
UNION
SELECT city FROM suppliers;</pre>
<h3>Пример из учёта</h3><p>Обороты счёта = дебетовые + кредитовые строки журнала. Через UNION ALL журнал «разворачивают» в две строки на проводку: <code>SELECT debit AS acc, amount AS dr, 0 AS cr FROM journal UNION ALL SELECT credit, 0, amount FROM journal</code> — основа оборотно-сальдовой ведомости.</p>`,
`<h3>To‘plamlar ustida amallar</h3><ul><li><code>UNION</code> — ikkala so‘rov qatorlari takrorsiz; <code>UNION ALL</code> — takrorlar bilan (tezroq, saralash yo‘q).</li><li><code>INTERSECT</code> — ikkalasida ham bor qatorlar.</li><li><code>EXCEPT</code> — birinchisida bor, ikkinchisida yo‘q qatorlar (Oracle da — <code>MINUS</code>).</li></ul>
<h3>Qoidalar</h3><p>Ustunlar soni bir xil va turlari mos; ustun nomlari birinchi so‘rovdan olinadi; ORDER BY — bitta, eng oxirida.</p>
<pre>SELECT city FROM customers
UNION
SELECT city FROM suppliers;</pre>
<h3>Hisobdan misol</h3><p>Hisobvaraq aylanmalari = jurnalning debet + kredit qatorlari. UNION ALL orqali jurnal har bir yozuvga ikki qatorga «yoyiladi»: <code>SELECT debit AS acc, amount AS dr, 0 AS cr FROM journal UNION ALL SELECT credit, 0, amount FROM journal</code> — aylanma-saldo qaydnomasining asosi.</p>`,
`<h3>Set operations</h3><ul><li><code>UNION</code> — rows of both queries without duplicates; <code>UNION ALL</code> — with duplicates (faster, no sort).</li><li><code>INTERSECT</code> — rows found in both.</li><li><code>EXCEPT</code> — rows of the first that are not in the second (Oracle: <code>MINUS</code>).</li></ul>
<h3>Rules</h3><p>Same number of columns with compatible types; column names come from the first query; one ORDER BY, at the very end.</p>
<pre>SELECT city FROM customers
UNION
SELECT city FROM suppliers;</pre>
<h3>An accounting example</h3><p>An account’s turnover = debit lines + credit lines of the journal. UNION ALL “unfolds” the journal into two rows per entry: <code>SELECT debit AS acc, amount AS dr, 0 AS cr FROM journal UNION ALL SELECT credit, 0, amount FROM journal</code> — the basis of a trial balance.</p>`),
t3('UNION убирает дубли, UNION ALL — нет; INTERSECT — общее; EXCEPT — разница.', 'UNION takrorlarni olib tashlaydi, UNION ALL — yo‘q; INTERSECT — umumiy; EXCEPT — farq.', 'UNION removes duplicates, UNION ALL does not; INTERSECT is the overlap; EXCEPT the difference.'));

Q('setop', 'sets')
  .mcq('1', ['Чем UNION отличается от UNION ALL?', ['UNION убирает дубли, UNION ALL оставляет', 'UNION ALL убирает дубли', 'ничем', 'UNION работает только с числами'], 'UNION ALL быстрее, так как не ищет дубли.'],
    ['UNION UNION ALL dan nimasi bilan farq qiladi?', ['UNION takrorlarni olib tashlaydi, UNION ALL qoldiradi', 'UNION ALL takrorlarni olib tashlaydi', 'hech narsasi bilan', 'UNION faqat sonlar bilan ishlaydi'], 'UNION ALL tezroq, chunki takrorlarni qidirmaydi.'],
    ['How does UNION differ from UNION ALL?', ['UNION removes duplicates, UNION ALL keeps them', 'UNION ALL removes duplicates', 'no difference', 'UNION works only with numbers'], 'UNION ALL is faster because it does not look for duplicates.'])
  .mcq('2', ['Какой оператор вернёт города, где есть и покупатели, и поставщики?', ['INTERSECT', 'UNION', 'EXCEPT', 'UNION ALL'], 'Пересечение множеств.'],
    ['Qaysi operator ham xaridorlar, ham yetkazib beruvchilar bor shaharlarni qaytaradi?', ['INTERSECT', 'UNION', 'EXCEPT', 'UNION ALL'], 'To‘plamlar kesishmasi.'],
    ['Which operator returns cities that have both customers and suppliers?', ['INTERSECT', 'UNION', 'EXCEPT', 'UNION ALL'], 'The intersection of the sets.'])
  .mcq('2', ['Аналог EXCEPT в Oracle:', ['MINUS', 'DIFF', 'NOT UNION', 'SUBTRACT'], 'Oracle использует MINUS (с 21c есть и EXCEPT).'],
    ['Oracle da EXCEPT ning muqobili:', ['MINUS', 'DIFF', 'NOT UNION', 'SUBTRACT'], 'Oracle MINUS dan foydalanadi (21c dan EXCEPT ham bor).'],
    ['The Oracle equivalent of EXCEPT:', ['MINUS', 'DIFF', 'NOT UNION', 'SUBTRACT'], 'Oracle uses MINUS (21c also has EXCEPT).'])
  .mcq('3', ['Где можно писать ORDER BY в запросе с UNION?', ['один раз, в самом конце', 'в каждом подзапросе', 'только в первом запросе', 'нигде'], 'ORDER BY применяется к общему результату.'],
    ['UNION li so‘rovda ORDER BY ni qayerda yozish mumkin?', ['bir marta, eng oxirida', 'har bir ichki so‘rovda', 'faqat birinchi so‘rovda', 'hech qayerda'], 'ORDER BY umumiy natijaga qo‘llaniladi.'],
    ['Where can ORDER BY go in a UNION query?', ['once, at the very end', 'in each part', 'only in the first query', 'nowhere'], 'ORDER BY applies to the combined result.']);
TFS('setop', 'sets', '23', [
  [true, ['Имена столбцов результата UNION берутся из первого запроса.', 'Псевдонимы задают в первой части.'], ['UNION natijasidagi ustun nomlari birinchi so‘rovdan olinadi.', 'Taxalluslar birinchi qismda beriladi.'], ['UNION result column names come from the first query.', 'Set aliases in the first part.']],
  [false, ['Для UNION столбцы обоих запросов должны называться одинаково.', 'Важны число и типы столбцов, а не имена.'], ['UNION uchun ikkala so‘rov ustunlari bir xil nomlanishi kerak.', 'Nomlar emas, ustunlar soni va turlari muhim.'], ['For UNION both queries’ columns must have the same names.', 'The number and types matter, not the names.']],
]);
SQS('setop', 'sets', [
  ['12', t3('Все города, где есть покупатели или поставщики, без повторов.', 'Xaridorlar yoki yetkazib beruvchilar bor barcha shaharlar, takrorlarsiz.', 'Every city with customers or suppliers, without repeats.'), 'SELECT city FROM customers UNION SELECT city FROM suppliers;', null],
  ['23', t3('Города, где есть и покупатели, и поставщики.', 'Ham xaridorlar, ham yetkazib beruvchilar bor shaharlar.', 'Cities that have both customers and suppliers.'), 'SELECT city FROM customers INTERSECT SELECT city FROM suppliers;', null],
  ['23', t3('Id товаров, которые есть в справочнике, но не продавались (через EXCEPT).', 'Ma’lumotnomada bor, lekin sotilmagan tovarlar id si (EXCEPT orqali).', 'Ids of products in the catalogue that never sold (with EXCEPT).'), 'SELECT id FROM products EXCEPT SELECT product_id FROM invoice_lines;', null],
  ['23', t3('Единый список контрагентов: name и тип — «customer» или «supplier» (UNION ALL).', 'Kontragentlarning yagona ro‘yxati: name va turi — «customer» yoki «supplier» (UNION ALL).', 'One list of counterparties: name and type “customer” or “supplier” (UNION ALL).'), "SELECT name, 'customer' AS type FROM customers UNION ALL SELECT name, 'supplier' FROM suppliers;", null],
  ['34', t3('Обороты по счетам: счёт, сумма по дебету, сумма по кредиту. Разверните журнал UNION ALL в строки (acc, dr, cr), затем сгруппируйте по acc.', 'Hisobvaraqlar bo‘yicha aylanmalar: hisobvaraq, debet summasi, kredit summasi. Jurnalni UNION ALL bilan (acc, dr, cr) qatorlarga yoying, keyin acc bo‘yicha guruhlang.', 'Account turnover: account, debit total, credit total. Unfold the journal with UNION ALL into (acc, dr, cr) rows, then group by acc.'), 'SELECT acc, SUM(dr), SUM(cr) FROM (SELECT debit AS acc, amount AS dr, 0 AS cr FROM journal UNION ALL SELECT credit, 0, amount FROM journal) GROUP BY acc;', null],
  ['34', t3('Движение денег по счёту 5110 одним списком: дата и сумма со знаком (+ приход по дебету, − расход по кредиту), по дате.', '5110 hisobvarag‘i bo‘yicha pul harakati bitta ro‘yxatda: sana va ishorali summa (+ debet bo‘yicha kirim, − kredit bo‘yicha chiqim), sana bo‘yicha.', 'Cash movements on account 5110 as one list: date and signed amount (+ debit inflow, − credit outflow), by date.'), "SELECT entry_date, amount FROM journal WHERE debit = '5110' UNION ALL SELECT entry_date, -amount FROM journal WHERE credit = '5110' ORDER BY 1;", null],
  ['34', t3('Покупатели, которые платили и картой, и наличными (customer_id): INTERSECT двух запросов по payments JOIN invoices.', 'Ham karta, ham naqd pul bilan to‘lagan xaridorlar (customer_id): payments JOIN invoices bo‘yicha ikki so‘rovning INTERSECT i.', 'Customers who paid both by card and in cash (customer_id): INTERSECT of two queries over payments JOIN invoices.'), "SELECT i.customer_id FROM payments p JOIN invoices i ON i.id = p.invoice_id WHERE p.method = 'card' INTERSECT SELECT i.customer_id FROM payments p JOIN invoices i ON i.id = p.invoice_id WHERE p.method = 'cash';", null],
]);
LS('setop', [
  { k: 'explain', title: t3('Склеить по вертикали', 'Vertikal bo‘yicha ulash', 'Stacking vertically'), html: t3('<p>JOIN добавляет столбцы (по горизонтали), UNION — строки (по вертикали).</p>', '<p>JOIN ustunlar qo‘shadi (gorizontal), UNION — qatorlar (vertikal).</p>', '<p>JOIN adds columns (horizontally), UNION adds rows (vertically).</p>') },
  { k: 'example', title: t3('Журнал в обе стороны', 'Jurnal ikki tomonga', 'The journal both ways'), html: t3('<pre>SELECT debit AS acc, amount AS dr, 0 AS cr FROM journal\nUNION ALL\nSELECT credit, 0, amount FROM journal;</pre>', '<pre>SELECT debit AS acc, amount AS dr, 0 AS cr FROM journal\nUNION ALL\nSELECT credit, 0, amount FROM journal;</pre>', '<pre>SELECT debit AS acc, amount AS dr, 0 AS cr FROM journal\nUNION ALL\nSELECT credit, 0, amount FROM journal;</pre>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('UNION там, где нужен UNION ALL: одинаковые суммы «схлопываются».', 'UNION ALL kerak joyda UNION: bir xil summalar «birlashib» ketadi.', 'UNION where UNION ALL is needed: equal amounts collapse.'), t3('Разное число столбцов.', 'Ustunlar soni turlicha.', 'Different column counts.')] },
  { k: 'tip', html: t3('Для сумм почти всегда нужен UNION ALL.', 'Summalar uchun deyarli doim UNION ALL kerak.', 'For amounts you almost always want UNION ALL.') },
], [
  { q: t3('Склеить два списка проводок без потери одинаковых строк:', 'Ikki yozuvlar ro‘yxatini bir xil qatorlarni yo‘qotmasdan ulash:', 'Stack two entry lists keeping identical rows:'), o: ['UNION ALL', 'UNION', 'INTERSECT'], a: 0, ex: t3('UNION убрал бы дубли.', 'UNION takrorlarni olib tashlardi.', 'UNION would remove duplicates.') },
]);
GL('setop', [
  ['UNION ALL', t3('UNION ALL', 'UNION ALL', 'UNION ALL'), t3('Объединение строк двух запросов с сохранением дублей.', 'Ikki so‘rov qatorlarini takrorlarni saqlab birlashtirish.', 'Stacking two queries’ rows keeping duplicates.')],
  ['EXCEPT / MINUS', t3('EXCEPT / MINUS', 'EXCEPT / MINUS', 'EXCEPT / MINUS'), t3('Разность множеств строк.', 'Qatorlar to‘plamlari farqi.', 'The difference of two row sets.')],
]);
HC('setop', [[t3('Обороты по счёту через UNION ALL', 'UNION ALL orqali hisobvaraq aylanmalari', 'Account turnover via UNION ALL'), t3('SELECT debit acc, amount dr, 0 cr … UNION ALL SELECT credit, 0, amount … → GROUP BY acc.', 'SELECT debit acc, amount dr, 0 cr … UNION ALL SELECT credit, 0, amount … → GROUP BY acc.', 'SELECT debit acc, amount dr, 0 cr … UNION ALL SELECT credit, 0, amount … → GROUP BY acc.')]]);
