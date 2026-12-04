// Area C: subqueries, CTEs and recursion, window functions (ranking, running totals, LAG/LEAD), financial analytics.
import { TH, Q, TFS, GN, LS, GL, FM, HC, t3, SQS, c } from '../kit.js';

const same = (s) => t3(s, s, s);

/* ============================ sub ============================ */
TH('sub', t3(
`<h3>Подзапрос</h3><p>Запрос внутри запроса, в скобках. Виды:</p><ul><li><b>Скалярный</b> — одно значение: <code>WHERE price &gt; (SELECT AVG(price) FROM products)</code>.</li><li><b>Список</b> — для IN: <code>WHERE customer_id IN (SELECT id FROM customers WHERE city = 'Tashkent')</code>.</li><li><b>Табличный</b> (производная таблица) в FROM: <code>FROM (SELECT …) t</code>.</li></ul>
<h3>Коррелированный подзапрос</h3><pre>SELECT e.full_name, e.salary
FROM employees e
WHERE e.salary &gt; (SELECT AVG(salary) FROM employees x
                  WHERE x.dept_id = e.dept_id);</pre><p>Ссылается на внешнюю строку (e.dept_id) и вычисляется для каждой строки.</p>
<h3>EXISTS</h3><p><code>WHERE EXISTS (SELECT 1 FROM invoices i WHERE i.customer_id = c.id)</code> — есть ли хотя бы одна строка. <code>NOT EXISTS</code> — надёжная замена NOT IN: NULL в подзапросе ему не мешает.</p>`,
`<h3>Ichki so‘rov</h3><p>So‘rov ichidagi so‘rov, qavslarda. Turlari:</p><ul><li><b>Skalyar</b> — bitta qiymat: <code>WHERE price &gt; (SELECT AVG(price) FROM products)</code>.</li><li><b>Ro‘yxat</b> — IN uchun: <code>WHERE customer_id IN (SELECT id FROM customers WHERE city = 'Tashkent')</code>.</li><li><b>Jadvalli</b> (hosila jadval) FROM da: <code>FROM (SELECT …) t</code>.</li></ul>
<h3>Korrelyatsiyalangan ichki so‘rov</h3><pre>SELECT e.full_name, e.salary
FROM employees e
WHERE e.salary &gt; (SELECT AVG(salary) FROM employees x
                  WHERE x.dept_id = e.dept_id);</pre><p>Tashqi qatorga (e.dept_id) havola qiladi va har bir qator uchun hisoblanadi.</p>
<h3>EXISTS</h3><p><code>WHERE EXISTS (SELECT 1 FROM invoices i WHERE i.customer_id = c.id)</code> — kamida bitta qator bormi. <code>NOT EXISTS</code> — NOT IN ning ishonchli o‘rnini bosuvchi: ichki so‘rovdagi NULL unga xalaqit bermaydi.</p>`,
`<h3>Subquery</h3><p>A query inside a query, in brackets. Kinds:</p><ul><li><b>Scalar</b> — one value: <code>WHERE price &gt; (SELECT AVG(price) FROM products)</code>.</li><li><b>List</b> — for IN: <code>WHERE customer_id IN (SELECT id FROM customers WHERE city = 'Tashkent')</code>.</li><li><b>Table</b> (derived table) in FROM: <code>FROM (SELECT …) t</code>.</li></ul>
<h3>Correlated subquery</h3><pre>SELECT e.full_name, e.salary
FROM employees e
WHERE e.salary &gt; (SELECT AVG(salary) FROM employees x
                  WHERE x.dept_id = e.dept_id);</pre><p>It refers to the outer row (e.dept_id) and is evaluated for each row.</p>
<h3>EXISTS</h3><p><code>WHERE EXISTS (SELECT 1 FROM invoices i WHERE i.customer_id = c.id)</code> asks whether at least one row exists. <code>NOT EXISTS</code> is a safe replacement for NOT IN: NULLs in the subquery do not break it.</p>`),
t3('Скалярный → одно значение; IN → список; коррелированный ссылается на внешнюю строку; NOT EXISTS надёжнее NOT IN.', 'Skalyar → bitta qiymat; IN → ro‘yxat; korrelyatsiyalangan tashqi qatorga havola qiladi; NOT EXISTS NOT IN dan ishonchliroq.', 'Scalar → one value; IN → a list; correlated refers to the outer row; NOT EXISTS is safer than NOT IN.'));

Q('sub', 'subqueries')
  .mcq('1', ['Как найти товары дороже средней цены?', ['WHERE price > (SELECT AVG(price) FROM products)', 'WHERE price > AVG(price)', 'HAVING price > AVG(price)', 'WHERE AVG(price) < price GROUP BY id'], 'Агрегат в WHERE нельзя — нужен скалярный подзапрос.'],
    ['O‘rtacha narxdan qimmat tovarlarni qanday topish mumkin?', ['WHERE price > (SELECT AVG(price) FROM products)', 'WHERE price > AVG(price)', 'HAVING price > AVG(price)', 'WHERE AVG(price) < price GROUP BY id'], 'WHERE da agregat ishlatib bo‘lmaydi — skalyar ichki so‘rov kerak.'],
    ['How do you find products priced above the average?', ['WHERE price > (SELECT AVG(price) FROM products)', 'WHERE price > AVG(price)', 'HAVING price > AVG(price)', 'WHERE AVG(price) < price GROUP BY id'], 'No aggregate in WHERE — use a scalar subquery.'])
  .mcq('2', ['Коррелированный подзапрос — это подзапрос, который…', ['ссылается на столбцы внешнего запроса', 'стоит в FROM', 'возвращает одно число', 'использует JOIN'], 'Он вычисляется для каждой строки внешнего запроса.'],
    ['Korrelyatsiyalangan ichki so‘rov — bu…', ['tashqi so‘rov ustunlariga havola qiladigan ichki so‘rov', 'FROM da turgan ichki so‘rov', 'bitta son qaytaradigan', 'JOIN ishlatadigan'], 'U tashqi so‘rovning har bir qatori uchun hisoblanadi.'],
    ['A correlated subquery is one that…', ['refers to columns of the outer query', 'sits in FROM', 'returns one number', 'uses a JOIN'], 'It is evaluated for each outer row.'])
  .mcq('2', ['Что вернёт EXISTS (подзапрос)?', ['TRUE, если подзапрос вернул хотя бы одну строку', 'число строк', 'первое значение', 'NULL при отсутствии строк'], 'EXISTS проверяет только наличие строк.'],
    ['EXISTS (ichki so‘rov) nima qaytaradi?', ['ichki so‘rov kamida bitta qator qaytarsa TRUE', 'qatorlar soni', 'birinchi qiymat', 'qator bo‘lmasa NULL'], 'EXISTS faqat qatorlar borligini tekshiradi.'],
    ['What does EXISTS (subquery) return?', ['TRUE if the subquery returns at least one row', 'the number of rows', 'the first value', 'NULL when there are no rows'], 'EXISTS only checks whether rows exist.'])
  .mcq('3', ['Почему NOT EXISTS надёжнее NOT IN?', ['если подзапрос вернёт NULL, NOT IN не вернёт ни одной строки', 'NOT IN не работает с числами', 'NOT EXISTS всегда быстрее в 10 раз', 'NOT IN запрещён стандартом'], 'x NOT IN (…, NULL) никогда не TRUE.'],
    ['Nima uchun NOT EXISTS NOT IN dan ishonchliroq?', ['ichki so‘rov NULL qaytarsa, NOT IN birorta ham qator qaytarmaydi', 'NOT IN sonlar bilan ishlamaydi', 'NOT EXISTS doim 10 baravar tezroq', 'NOT IN standart bo‘yicha taqiqlangan'], 'x NOT IN (…, NULL) hech qachon TRUE emas.'],
    ['Why is NOT EXISTS safer than NOT IN?', ['if the subquery returns a NULL, NOT IN returns no rows', 'NOT IN does not work with numbers', 'NOT EXISTS is always 10× faster', 'NOT IN is banned by the standard'], 'x NOT IN (…, NULL) is never TRUE.'])
  .mcq('3', ['Скалярный подзапрос вернул 2 строки. Что будет?', ['ошибка (в SQLite берётся первая строка)', 'сумма двух значений', 'NULL', 'две строки результата'], 'По стандарту скалярный подзапрос обязан вернуть не больше одной строки; SQLite молча берёт первую — опасно.'],
    ['Skalyar ichki so‘rov 2 qator qaytardi. Nima bo‘ladi?', ['xato (SQLite da birinchi qator olinadi)', 'ikki qiymat yig‘indisi', 'NULL', 'natijada ikki qator'], 'Standart bo‘yicha skalyar ichki so‘rov ko‘pi bilan bitta qator qaytarishi shart; SQLite jimgina birinchisini oladi — xavfli.'],
    ['A scalar subquery returns 2 rows. What happens?', ['an error (SQLite silently takes the first row)', 'the sum of both', 'NULL', 'two result rows'], 'By the standard a scalar subquery must return at most one row; SQLite silently takes the first — dangerous.']);
TFS('sub', 'subqueries', '23', [
  [true, ['Подзапрос в FROM обязательно получает псевдоним в большинстве СУБД.', 'FROM (SELECT …) t — PostgreSQL и MS SQL требуют имя.'], ['FROM dagi ichki so‘rov ko‘pchilik MBBTlarda albatta taxallus oladi.', 'FROM (SELECT …) t — PostgreSQL va MS SQL nom talab qiladi.'], ['A subquery in FROM must get an alias in most DBMSs.', 'FROM (SELECT …) t — PostgreSQL and MS SQL require the name.']],
  [false, ['Подзапрос нельзя использовать в SELECT.', 'Скалярный подзапрос допустим в SELECT как вычисляемый столбец.'], ['Ichki so‘rovni SELECT da ishlatib bo‘lmaydi.', 'Skalyar ichki so‘rov SELECT da hisoblangan ustun sifatida ruxsat etiladi.'], ['A subquery cannot be used in SELECT.', 'A scalar subquery is fine in SELECT as a computed column.']],
]);
SQS('sub', 'subqueries', [
  ['12', t3('Товары дороже средней цены всех товаров: name и price.', 'Barcha tovarlarning o‘rtacha narxidan qimmat tovarlar: name va price.', 'Products priced above the average of all products: name and price.'), 'SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products);', null],
  ['12', t3('Счета покупателей из Ташкента: id счёта и customer_id. Используйте IN с подзапросом.', 'Toshkent xaridorlarining hisoblari: hisob id si va customer_id. Ichki so‘rovli IN dan foydalaning.', 'Invoices of customers from Tashkent: invoice id and customer_id. Use IN with a subquery.'), "SELECT id, customer_id FROM invoices WHERE customer_id IN (SELECT id FROM customers WHERE city = 'Tashkent');", null],
  ['23', t3('Сотрудник(и) с максимальным окладом: ФИО и оклад (подзапрос с MAX).', 'Eng yuqori maoshli xodim(lar): F.I.Sh. va maosh (MAX li ichki so‘rov).', 'The employee(s) with the highest salary: name and salary (subquery with MAX).'), 'SELECT full_name, salary FROM employees WHERE salary = (SELECT MAX(salary) FROM employees);', null],
  ['23', t3('Покупатели, у которых есть хотя бы один счёт со статусом open: name (через EXISTS).', 'Kamida bitta open holatidagi hisobi bor xaridorlar: name (EXISTS orqali).', 'Customers with at least one open invoice: name (with EXISTS).'), "SELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM invoices i WHERE i.customer_id = c.id AND i.status = 'open');", null],
  ['23', t3('Товары, которые никогда не продавались: name (через NOT EXISTS).', 'Hech qachon sotilmagan tovarlar: name (NOT EXISTS orqali).', 'Products never sold: name (with NOT EXISTS).'), 'SELECT p.name FROM products p WHERE NOT EXISTS (SELECT 1 FROM invoice_lines l WHERE l.product_id = p.id);', null],
  ['34', t3('Сотрудники, чей оклад выше среднего по их отделу: ФИО, dept_id, оклад (коррелированный подзапрос).', 'Maoshi o‘z bo‘limi o‘rtachasidan yuqori xodimlar: F.I.Sh., dept_id, maosh (korrelyatsiyalangan ichki so‘rov).', 'Employees paid above their department’s average: name, dept_id, salary (correlated subquery).'), 'SELECT e.full_name, e.dept_id, e.salary FROM employees e WHERE e.salary > (SELECT AVG(x.salary) FROM employees x WHERE x.dept_id = e.dept_id);', null],
  ['34', t3('Для каждого счёта (кроме отменённых): id, сумма счёта (подзапрос по строкам) и оплачено (подзапрос по оплатам, 0 если нет). Три столбца.', 'Har bir hisob uchun (bekor qilinganlardan tashqari): id, hisob summasi (qatorlar bo‘yicha ichki so‘rov) va to‘langan (to‘lovlar bo‘yicha ichki so‘rov, bo‘lmasa 0). Uchta ustun.', 'For each invoice (not cancelled): id, the invoice total (subquery on lines) and the amount paid (subquery on payments, 0 if none). Three columns.'), "SELECT i.id, (SELECT SUM(qty * price) FROM invoice_lines l WHERE l.invoice_id = i.id) AS total, (SELECT COALESCE(SUM(amount), 0) FROM payments p WHERE p.invoice_id = i.id) AS paid FROM invoices i WHERE i.status <> 'cancelled';",
    t3('Два скалярных подзапроса не размножают строки, в отличие от двух JOIN.', 'Ikki skalyar ichki so‘rov ikki JOIN dan farqli o‘laroq qatorlarni ko‘paytirmaydi.', 'Two scalar subqueries do not fan out, unlike two JOINs.')],
  ['34', t3('Средняя сумма счёта по покупателям: сначала суммы счетов подзапросом в FROM, потом AVG по customer_id. Выведите customer_id и среднюю сумму счёта (2 знака).', 'Xaridorlar bo‘yicha o‘rtacha hisob summasi: avval FROM dagi ichki so‘rov bilan hisoblar summalari, keyin customer_id bo‘yicha AVG. customer_id va o‘rtacha hisob summasini (2 kasr) chiqaring.', 'Average invoice value per customer: invoice totals in a FROM subquery first, then AVG by customer_id. Show customer_id and the average (2 decimals).'), 'SELECT customer_id, ROUND(AVG(total), 2) FROM (SELECT i.id, i.customer_id, SUM(l.qty * l.price) AS total FROM invoices i JOIN invoice_lines l ON l.invoice_id = i.id GROUP BY i.id, i.customer_id) t GROUP BY customer_id;', null],
]);
GN('sub', '234', 'above category avg', (r) => {
  const cat = r.pick(['Electronics', 'Furniture', 'Stationery', 'Appliances']);
  return { k: 'sql', q: t3('Товары категории ' + cat + ' дороже средней цены своей категории: name и price.', cat + ' toifasidagi o‘z toifasi o‘rtacha narxidan qimmat tovarlar: name va price.', cat + ' products priced above their category’s average: name and price.'),
    sol: "SELECT name, price FROM products WHERE category = '" + cat + "' AND price > (SELECT AVG(price) FROM products WHERE category = '" + cat + "');", ex: null };
});
LS('sub', [
  { k: 'explain', title: t3('Вопрос в вопросе', 'Savol ichida savol', 'A question inside a question'), html: t3('<p>«Кто получает больше среднего?» — сначала надо узнать среднее. Подзапрос отвечает на внутренний вопрос, внешний запрос — на главный.</p>', '<p>«Kim o‘rtachadan ko‘p oladi?» — avval o‘rtachani bilish kerak. Ichki so‘rov ichki savolga, tashqi so‘rov asosiy savolga javob beradi.</p>', '<p>“Who earns more than average?” — first you need the average. The subquery answers the inner question, the outer query the main one.</p>') },
  { k: 'example', title: t3('Выше среднего по отделу', 'Bo‘lim o‘rtachasidan yuqori', 'Above the department average'), html: same('<pre>SELECT full_name, salary\nFROM employees e\nWHERE salary &gt; (SELECT AVG(salary)\n                FROM employees x\n                WHERE x.dept_id = e.dept_id);</pre>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('NOT IN при возможных NULL.', 'NULL bo‘lishi mumkin bo‘lganda NOT IN.', 'NOT IN when NULLs are possible.'), t3('Скалярный подзапрос, возвращающий несколько строк.', 'Bir nechta qator qaytaradigan skalyar ichki so‘rov.', 'A scalar subquery returning several rows.')] },
  { k: 'tip', html: t3('Сначала выполните подзапрос отдельно и посмотрите, что он возвращает.', 'Avval ichki so‘rovni alohida bajarib, nima qaytarishini ko‘ring.', 'Run the subquery on its own first and look at what it returns.') },
], [
  { q: t3('Проверка «есть хотя бы одна строка»:', '«Kamida bitta qator bor» tekshiruvi:', 'Test “at least one row exists”:'), o: ['EXISTS', 'IN', 'ANY'], a: 0, ex: t3('EXISTS.', 'EXISTS.', 'EXISTS.') },
]);
FM('sub', [[t3('Коррелированный подзапрос', 'Korrelyatsiyalangan ichki so‘rov', 'Correlated subquery'), 'WHERE x > (SELECT AVG(x) FROM t t2 WHERE t2.grp = t1.grp)']]);
GL('sub', [
  ['Subquery', t3('Подзапрос', 'Ichki so‘rov', 'Subquery'), t3('SELECT внутри другого запроса.', 'Boshqa so‘rov ichidagi SELECT.', 'A SELECT inside another query.')],
  ['Correlated subquery', t3('Коррелированный подзапрос', 'Korrelyatsiyalangan ichki so‘rov', 'Correlated subquery'), t3('Подзапрос, зависящий от строки внешнего запроса.', 'Tashqi so‘rov qatoriga bog‘liq ichki so‘rov.', 'A subquery that depends on the outer row.')],
  ['Derived table', t3('Производная таблица', 'Hosila jadval', 'Derived table'), t3('Подзапрос в FROM с псевдонимом.', 'FROM dagi taxallusli ichki so‘rov.', 'A subquery in FROM with an alias.')],
]);

/* ============================ cte ============================ */
TH('cte', t3(
`<h3>WITH — именованные подзапросы</h3><pre>WITH inv_total AS (
  SELECT invoice_id, SUM(qty * price) AS total
  FROM invoice_lines GROUP BY invoice_id
), paid AS (
  SELECT invoice_id, SUM(amount) AS paid
  FROM payments GROUP BY invoice_id
)
SELECT t.invoice_id, t.total, COALESCE(p.paid, 0) AS paid,
       t.total - COALESCE(p.paid, 0) AS debt
FROM inv_total t LEFT JOIN paid p ON p.invoice_id = t.invoice_id;</pre><p>CTE (Common Table Expression) делает запрос читаемым «по шагам» и решает проблему размножения строк: каждая «многая» таблица агрегируется отдельно.</p>
<h3>Рекурсивный CTE</h3><pre>WITH RECURSIVE chain(id, full_name, lvl) AS (
  SELECT id, full_name, 0 FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.full_name, c.lvl + 1
  FROM employees e JOIN chain c ON e.manager_id = c.id
)
SELECT * FROM chain;</pre><p>Якорная часть + рекурсивная часть через UNION ALL. Применение: оргструктура, иерархия счетов, генерация календаря дат. В MS SQL слово RECURSIVE не пишут.</p>`,
`<h3>WITH — nomlangan ichki so‘rovlar</h3><pre>WITH inv_total AS (
  SELECT invoice_id, SUM(qty * price) AS total
  FROM invoice_lines GROUP BY invoice_id
), paid AS (
  SELECT invoice_id, SUM(amount) AS paid
  FROM payments GROUP BY invoice_id
)
SELECT t.invoice_id, t.total, COALESCE(p.paid, 0) AS paid,
       t.total - COALESCE(p.paid, 0) AS debt
FROM inv_total t LEFT JOIN paid p ON p.invoice_id = t.invoice_id;</pre><p>CTE (Common Table Expression) so‘rovni «qadamma-qadam» o‘qiladigan qiladi va qatorlar ko‘payishi muammosini hal qiladi: har bir «ko‘p» jadval alohida yig‘iladi.</p>
<h3>Rekursiv CTE</h3><pre>WITH RECURSIVE chain(id, full_name, lvl) AS (
  SELECT id, full_name, 0 FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.full_name, c.lvl + 1
  FROM employees e JOIN chain c ON e.manager_id = c.id
)
SELECT * FROM chain;</pre><p>Langar qism + UNION ALL orqali rekursiv qism. Qo‘llanilishi: tashkiliy tuzilma, hisobvaraqlar ierarxiyasi, sanalar kalendarini yaratish. MS SQL da RECURSIVE so‘zi yozilmaydi.</p>`,
`<h3>WITH — named subqueries</h3><pre>WITH inv_total AS (
  SELECT invoice_id, SUM(qty * price) AS total
  FROM invoice_lines GROUP BY invoice_id
), paid AS (
  SELECT invoice_id, SUM(amount) AS paid
  FROM payments GROUP BY invoice_id
)
SELECT t.invoice_id, t.total, COALESCE(p.paid, 0) AS paid,
       t.total - COALESCE(p.paid, 0) AS debt
FROM inv_total t LEFT JOIN paid p ON p.invoice_id = t.invoice_id;</pre><p>A CTE (Common Table Expression) makes a query readable step by step and solves fan-out: each “many” table is aggregated on its own.</p>
<h3>Recursive CTE</h3><pre>WITH RECURSIVE chain(id, full_name, lvl) AS (
  SELECT id, full_name, 0 FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.full_name, c.lvl + 1
  FROM employees e JOIN chain c ON e.manager_id = c.id
)
SELECT * FROM chain;</pre><p>An anchor part + a recursive part joined by UNION ALL. Uses: org charts, account hierarchies, generating a calendar of dates. MS SQL omits the word RECURSIVE.</p>`),
t3('WITH имя AS (…) — шаг запроса; WITH RECURSIVE = якорь UNION ALL шаг.', 'WITH nom AS (…) — so‘rov qadami; WITH RECURSIVE = langar UNION ALL qadam.', 'WITH name AS (…) is a query step; WITH RECURSIVE = anchor UNION ALL step.'));

Q('cte', 'cte')
  .mcq('1', ['Что такое CTE?', ['именованный временный результат запроса, объявленный через WITH', 'постоянная таблица', 'индекс', 'хранимая процедура'], 'Живёт только в пределах одного запроса.'],
    ['CTE nima?', ['WITH orqali e’lon qilingan nomlangan vaqtinchalik so‘rov natijasi', 'doimiy jadval', 'indeks', 'saqlanadigan protsedura'], 'Faqat bitta so‘rov doirasida yashaydi.'],
    ['What is a CTE?', ['a named temporary result declared with WITH', 'a permanent table', 'an index', 'a stored procedure'], 'It lives only within one query.'])
  .mcq('2', ['Как объявить два CTE в одном запросе?', ['WITH a AS (…), b AS (…) SELECT …', 'WITH a AS (…) WITH b AS (…) SELECT …', 'WITH a, b AS (…) SELECT …', 'нельзя'], 'Через запятую после одного WITH.'],
    ['Bitta so‘rovda ikkita CTE qanday e’lon qilinadi?', ['WITH a AS (…), b AS (…) SELECT …', 'WITH a AS (…) WITH b AS (…) SELECT …', 'WITH a, b AS (…) SELECT …', 'mumkin emas'], 'Bitta WITH dan keyin vergul bilan.'],
    ['How do you declare two CTEs in one query?', ['WITH a AS (…), b AS (…) SELECT …', 'WITH a AS (…) WITH b AS (…) SELECT …', 'WITH a, b AS (…) SELECT …', 'you cannot'], 'Separated by commas after one WITH.'])
  .mcq('2', ['Из каких частей состоит рекурсивный CTE?', ['якорный запрос UNION ALL рекурсивный запрос, ссылающийся на сам CTE', 'два независимых SELECT', 'SELECT и UPDATE', 'JOIN и GROUP BY'], 'Рекурсия останавливается, когда шаг не даёт новых строк.'],
    ['Rekursiv CTE qanday qismlardan iborat?', ['langar so‘rov UNION ALL CTE ning o‘ziga havola qiluvchi rekursiv so‘rov', 'ikkita mustaqil SELECT', 'SELECT va UPDATE', 'JOIN va GROUP BY'], 'Qadam yangi qator bermaganda rekursiya to‘xtaydi.'],
    ['What parts does a recursive CTE have?', ['an anchor query UNION ALL a recursive query referring to the CTE itself', 'two independent SELECTs', 'SELECT and UPDATE', 'JOIN and GROUP BY'], 'Recursion stops when a step adds no new rows.'])
  .mcq('3', ['Зачем CTE при расчёте долга по счёту (сумма строк − сумма оплат)?', ['агрегировать строки и оплаты отдельно и не получить размножение строк', 'CTE работает быстрее JOIN всегда', 'без CTE нельзя использовать SUM', 'чтобы сохранить результат в базе'], 'Два JOIN к двум «многим» таблицам умножат суммы.'],
    ['Hisob bo‘yicha qarzni (qatorlar summasi − to‘lovlar summasi) hisoblashda CTE nima uchun kerak?', ['qatorlar va to‘lovlarni alohida yig‘ib, qatorlar ko‘payishiga yo‘l qo‘ymaslik', 'CTE doim JOIN dan tez', 'CTE siz SUM ishlatib bo‘lmaydi', 'natijani bazada saqlash uchun'], 'Ikki «ko‘p» jadvalga ikki JOIN summalarni ko‘paytiradi.'],
    ['Why use CTEs to compute invoice debt (lines total − payments total)?', ['to aggregate lines and payments separately and avoid fan-out', 'CTEs are always faster than JOINs', 'SUM cannot be used without a CTE', 'to save the result in the database'], 'Two JOINs to two “many” tables multiply the totals.']);
TFS('cte', 'cte', '23', [
  [true, ['Один CTE может ссылаться на CTE, объявленный выше в том же WITH.', 'Шаги строятся друг на друге.'], ['Bitta CTE shu WITH da yuqorida e’lon qilingan CTE ga havola qila oladi.', 'Qadamlar bir-biri ustiga quriladi.'], ['A CTE can refer to a CTE declared earlier in the same WITH.', 'Steps build on each other.']],
  [false, ['CTE сохраняется в базе и доступен в следующих запросах.', 'Для этого нужны VIEW или таблица; CTE живёт один запрос.'], ['CTE bazada saqlanadi va keyingi so‘rovlarda mavjud.', 'Buning uchun VIEW yoki jadval kerak; CTE bitta so‘rov yashaydi.'], ['A CTE is stored in the database and available to later queries.', 'That needs a VIEW or a table; a CTE lives for one query.']],
]);
SQS('cte', 'cte', [
  ['12', t3('Через CTE ' + c('big') + ' выберите покупателей с кредитным лимитом ≥ 100 000, затем выведите из него name и credit_limit.', c('big') + ' CTE orqali kredit limiti ≥ 100 000 bo‘lgan xaridorlarni tanlang, keyin undan name va credit_limit ni chiqaring.', 'With a CTE ' + c('big') + ' select customers with a credit limit ≥ 100,000, then output name and credit_limit from it.'), 'WITH big AS (SELECT * FROM customers WHERE credit_limit >= 100000) SELECT name, credit_limit FROM big;', null],
  ['23', t3('CTE ' + c('totals') + ': сумма каждого счёта по строкам. Затем выведите invoice_id и total для счетов с суммой больше 30 000.', c('totals') + ' CTE: qatorlar bo‘yicha har bir hisob summasi. Keyin summasi 30 000 dan katta hisoblar uchun invoice_id va total ni chiqaring.', 'CTE ' + c('totals') + ': each invoice’s total from its lines. Then show invoice_id and total for invoices above 30,000.'), 'WITH totals AS (SELECT invoice_id, SUM(qty * price) AS total FROM invoice_lines GROUP BY invoice_id) SELECT invoice_id, total FROM totals WHERE total > 30000;', null],
  ['23', t3('Средняя сумма счёта по месяцам 2025 года: CTE с суммой каждого счёта и его месяцем, потом AVG по месяцу (2 знака), по порядку месяцев.', '2025 yil oylari bo‘yicha o‘rtacha hisob summasi: har bir hisob summasi va oyi bilan CTE, keyin oy bo‘yicha AVG (2 kasr), oylar tartibida.', 'Average invoice value by month in 2025: a CTE with each invoice’s total and month, then AVG per month (2 decimals), in month order.'), "WITH t AS (SELECT i.id, strftime('%Y-%m', i.inv_date) AS m, SUM(l.qty * l.price) AS total FROM invoices i JOIN invoice_lines l ON l.invoice_id = i.id WHERE i.inv_date LIKE '2025%' GROUP BY i.id) SELECT m, ROUND(AVG(total), 2) FROM t GROUP BY m ORDER BY m;", null],
  ['34', t3('Долг по каждому неотменённому счёту: два CTE (сумма строк, сумма оплат), затем invoice_id, total, paid, debt = total − paid; только счета с долгом > 0.', 'Har bir bekor qilinmagan hisob bo‘yicha qarz: ikki CTE (qatorlar summasi, to‘lovlar summasi), keyin invoice_id, total, paid, debt = total − paid; faqat qarzi > 0 hisoblar.', 'Debt on each non-cancelled invoice: two CTEs (lines total, payments total), then invoice_id, total, paid, debt = total − paid; only invoices with debt > 0.'), "WITH t AS (SELECT l.invoice_id, SUM(l.qty * l.price) AS total FROM invoice_lines l JOIN invoices i ON i.id = l.invoice_id WHERE i.status <> 'cancelled' GROUP BY l.invoice_id), p AS (SELECT invoice_id, SUM(amount) AS paid FROM payments GROUP BY invoice_id) SELECT t.invoice_id, t.total, COALESCE(p.paid, 0) AS paid, t.total - COALESCE(p.paid, 0) AS debt FROM t LEFT JOIN p ON p.invoice_id = t.invoice_id WHERE t.total - COALESCE(p.paid, 0) > 0.005;", null],
  ['34', t3('Оргструктура рекурсивным CTE: id, full_name и уровень (директор — 0, его подчинённые — 1 и т. д.).', 'Rekursiv CTE bilan tashkiliy tuzilma: id, full_name va daraja (direktor — 0, uning bo‘ysunuvchilari — 1 va h.k.).', 'The org chart with a recursive CTE: id, full_name and level (CEO 0, direct reports 1, and so on).'), 'WITH RECURSIVE chain(id, full_name, lvl) AS (SELECT id, full_name, 0 FROM employees WHERE manager_id IS NULL UNION ALL SELECT e.id, e.full_name, c.lvl + 1 FROM employees e JOIN chain c ON e.manager_id = c.id) SELECT id, full_name, lvl FROM chain;', null],
  ['34', t3('Календарь: рекурсивным CTE сгенерируйте все даты с 2025-03-01 по 2025-03-31 (один столбец d).', 'Kalendar: rekursiv CTE bilan 2025-03-01 dan 2025-03-31 gacha barcha sanalarni yarating (bitta d ustuni).', 'A calendar: generate every date from 2025-03-01 to 2025-03-31 with a recursive CTE (one column d).'), "WITH RECURSIVE cal(d) AS (SELECT '2025-03-01' UNION ALL SELECT date(d, '+1 day') FROM cal WHERE d < '2025-03-31') SELECT d FROM cal;", null],
  ['34', t3('Дни марта 2025 без единого счёта: календарь рекурсивным CTE + анти-соединение с invoices. Выведите даты.', '2025 yil martining birorta ham hisob bo‘lmagan kunlari: rekursiv CTE kalendari + invoices bilan anti-birlashtirish. Sanalarni chiqaring.', 'Days of March 2025 with no invoice: a recursive CTE calendar + anti-join with invoices. Output the dates.'), "WITH RECURSIVE cal(d) AS (SELECT '2025-03-01' UNION ALL SELECT date(d, '+1 day') FROM cal WHERE d < '2025-03-31') SELECT d FROM cal WHERE NOT EXISTS (SELECT 1 FROM invoices i WHERE i.inv_date = cal.d);", null],
  ['34', t3('Все подчинённые (прямые и косвенные) директора по продажам Nazarov Jasur (id = 6): рекурсивный CTE, выведите full_name.', 'Savdo direktori Nazarov Jasur (id = 6) ning barcha bo‘ysunuvchilari (to‘g‘ri va bilvosita): rekursiv CTE, full_name ni chiqaring.', 'All direct and indirect reports of sales director Nazarov Jasur (id = 6): recursive CTE, output full_name.'), 'WITH RECURSIVE sub(id) AS (SELECT id FROM employees WHERE manager_id = 6 UNION ALL SELECT e.id FROM employees e JOIN sub s ON e.manager_id = s.id) SELECT full_name FROM employees WHERE id IN (SELECT id FROM sub);', null],
]);
LS('cte', [
  { k: 'explain', title: t3('Запрос по шагам', 'So‘rov qadamma-qadam', 'A query in steps'), html: t3('<p>CTE — как промежуточные листы в Excel: каждый шаг считает своё, итоговый запрос собирает результат.</p>', '<p>CTE — Excel dagi oraliq varaqlar kabi: har bir qadam o‘zinikini hisoblaydi, yakuniy so‘rov natijani yig‘adi.</p>', '<p>CTEs are like helper sheets in Excel: each step computes its part, the final query puts it together.</p>') },
  { k: 'example', title: t3('Дебиторка по счетам', 'Hisoblar bo‘yicha debitorlik', 'Receivables by invoice'), html: same('<pre>WITH t AS (SELECT invoice_id, SUM(qty*price) total\n           FROM invoice_lines GROUP BY invoice_id),\n     p AS (SELECT invoice_id, SUM(amount) paid\n           FROM payments GROUP BY invoice_id)\nSELECT t.invoice_id, total - COALESCE(paid, 0) AS debt\nFROM t LEFT JOIN p USING (invoice_id);</pre>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Рекурсия без условия остановки — бесконечный цикл.', 'To‘xtash shartisiz rekursiya — cheksiz sikl.', 'Recursion with no stop condition — an endless loop.'), t3('Точка с запятой между CTE и SELECT.', 'CTE va SELECT orasida nuqtali vergul.', 'A semicolon between the CTE and the SELECT.')] },
  { k: 'tip', html: t3('Отлаживайте CTE по одному: SELECT * FROM первый_шаг.', 'CTE larni birma-bir sozlang: SELECT * FROM birinchi_qadam.', 'Debug CTEs one at a time: SELECT * FROM first_step.') },
], [
  { q: t3('Рекурсивный CTE соединяет части через…', 'Rekursiv CTE qismlarni nima orqali bog‘laydi…', 'A recursive CTE joins its parts with…'), o: ['UNION ALL', 'JOIN', 'INTERSECT'], a: 0, ex: t3('Якорь UNION ALL шаг.', 'Langar UNION ALL qadam.', 'Anchor UNION ALL step.') },
]);
FM('cte', [[t3('Рекурсивный CTE', 'Rekursiv CTE', 'Recursive CTE'), 'WITH RECURSIVE r(…) AS (якорь/anchor UNION ALL SELECT … FROM t JOIN r ON …) SELECT * FROM r']]);
GL('cte', [
  ['CTE', t3('CTE (общее табличное выражение)', 'CTE (umumiy jadval ifodasi)', 'CTE (common table expression)'), t3('Именованный подзапрос в WITH.', 'WITH dagi nomlangan ichki so‘rov.', 'A named subquery in WITH.')],
  ['Anchor member', t3('Якорная часть', 'Langar qism', 'Anchor member'), t3('Стартовые строки рекурсивного CTE.', 'Rekursiv CTE ning boshlang‘ich qatorlari.', 'The starting rows of a recursive CTE.')],
]);

/* ============================ rank ============================ */
TH('rank', t3(
`<h3>Оконные функции</h3><p>Считают значение по «окну» связанных строк, <b>не сворачивая</b> строки (в отличие от GROUP BY).</p><pre>SELECT full_name, dept_id, salary,
  RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r
FROM employees;</pre>
<ul><li><code>PARTITION BY</code> — делит строки на группы (окна); без него окно — вся таблица.</li><li><code>ORDER BY</code> внутри OVER — порядок нумерации.</li></ul>
<h3>Ранжирование</h3><ul><li><code>ROW_NUMBER()</code> — 1, 2, 3, 4 (всегда разные).</li><li><code>RANK()</code> — 1, 2, 2, 4 (пропуск после равных).</li><li><code>DENSE_RANK()</code> — 1, 2, 2, 3 (без пропусков).</li><li><code>NTILE(4)</code> — номер квартиля; <code>PERCENT_RANK()</code>.</li></ul>
<h3>Топ-N в каждой группе</h3><pre>SELECT * FROM (
  SELECT full_name, dept_id, salary,
    ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn
  FROM employees) t
WHERE rn = 1;</pre><p>Оконную функцию нельзя писать в WHERE — оборачивайте в подзапрос или CTE.</p>`,
`<h3>Oyna funksiyalari</h3><p>Bog‘liq qatorlar «oynasi» bo‘yicha qiymat hisoblaydi, qatorlarni <b>yig‘maydi</b> (GROUP BY dan farqli).</p><pre>SELECT full_name, dept_id, salary,
  RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r
FROM employees;</pre>
<ul><li><code>PARTITION BY</code> — qatorlarni guruhlarga (oynalarga) bo‘ladi; usiz oyna — butun jadval.</li><li>OVER ichidagi <code>ORDER BY</code> — raqamlash tartibi.</li></ul>
<h3>Reyting</h3><ul><li><code>ROW_NUMBER()</code> — 1, 2, 3, 4 (doim turlicha).</li><li><code>RANK()</code> — 1, 2, 2, 4 (tenglardan keyin o‘tkazib yuborish).</li><li><code>DENSE_RANK()</code> — 1, 2, 2, 3 (o‘tkazishsiz).</li><li><code>NTILE(4)</code> — kvartil raqami; <code>PERCENT_RANK()</code>.</li></ul>
<h3>Har bir guruhda top-N</h3><pre>SELECT * FROM (
  SELECT full_name, dept_id, salary,
    ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn
  FROM employees) t
WHERE rn = 1;</pre><p>Oyna funksiyasini WHERE da yozib bo‘lmaydi — ichki so‘rov yoki CTE ga o‘rang.</p>`,
`<h3>Window functions</h3><p>They compute a value over a “window” of related rows <b>without collapsing</b> rows (unlike GROUP BY).</p><pre>SELECT full_name, dept_id, salary,
  RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r
FROM employees;</pre>
<ul><li><code>PARTITION BY</code> splits rows into groups (windows); without it the window is the whole table.</li><li><code>ORDER BY</code> inside OVER sets the numbering order.</li></ul>
<h3>Ranking</h3><ul><li><code>ROW_NUMBER()</code> — 1, 2, 3, 4 (always distinct).</li><li><code>RANK()</code> — 1, 2, 2, 4 (gap after ties).</li><li><code>DENSE_RANK()</code> — 1, 2, 2, 3 (no gaps).</li><li><code>NTILE(4)</code> — quartile number; <code>PERCENT_RANK()</code>.</li></ul>
<h3>Top N per group</h3><pre>SELECT * FROM (
  SELECT full_name, dept_id, salary,
    ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rn
  FROM employees) t
WHERE rn = 1;</pre><p>A window function cannot go in WHERE — wrap it in a subquery or CTE.</p>`),
t3('ROW_NUMBER 1-2-3-4, RANK 1-2-2-4, DENSE_RANK 1-2-2-3; PARTITION BY = группы; фильтр — во внешнем запросе.', 'ROW_NUMBER 1-2-3-4, RANK 1-2-2-4, DENSE_RANK 1-2-2-3; PARTITION BY = guruhlar; filtr — tashqi so‘rovda.', 'ROW_NUMBER 1-2-3-4, RANK 1-2-2-4, DENSE_RANK 1-2-2-3; PARTITION BY = groups; filter in the outer query.'));

Q('rank', 'ranking')
  .mcq('1', ['Чем оконная функция отличается от GROUP BY?', ['не сворачивает строки: каждая строка остаётся и получает значение', 'работает только с датами', 'удаляет дубли', 'ничем'], 'Окно — «соседи» строки, но строка остаётся.'],
    ['Oyna funksiyasi GROUP BY dan nimasi bilan farq qiladi?', ['qatorlarni yig‘maydi: har bir qator qoladi va qiymat oladi', 'faqat sanalar bilan ishlaydi', 'takrorlarni o‘chiradi', 'hech narsasi bilan'], 'Oyna — qatorning «qo‘shnilari», lekin qator qoladi.'],
    ['How does a window function differ from GROUP BY?', ['it does not collapse rows: each row stays and gets a value', 'it works only with dates', 'it removes duplicates', 'no difference'], 'The window is the row’s “neighbours”, but the row stays.'])
  .mcq('2', ['Оклады 500, 400, 400, 300. RANK() по убыванию даст…', ['1, 2, 2, 4', '1, 2, 2, 3', '1, 2, 3, 4', '1, 1, 2, 3'], 'RANK оставляет пропуск после равных значений.'],
    ['Maoshlar 500, 400, 400, 300. Kamayish bo‘yicha RANK() nima beradi…', ['1, 2, 2, 4', '1, 2, 2, 3', '1, 2, 3, 4', '1, 1, 2, 3'], 'RANK teng qiymatlardan keyin bo‘shliq qoldiradi.'],
    ['Salaries 500, 400, 400, 300. RANK() descending gives…', ['1, 2, 2, 4', '1, 2, 2, 3', '1, 2, 3, 4', '1, 1, 2, 3'], 'RANK leaves a gap after ties.'])
  .mcq('2', ['Те же оклады 500, 400, 400, 300. DENSE_RANK() даст…', ['1, 2, 2, 3', '1, 2, 2, 4', '1, 2, 3, 4', '1, 1, 1, 2'], 'DENSE_RANK — без пропусков.'],
    ['Xuddi shu maoshlar 500, 400, 400, 300. DENSE_RANK() nima beradi…', ['1, 2, 2, 3', '1, 2, 2, 4', '1, 2, 3, 4', '1, 1, 1, 2'], 'DENSE_RANK — bo‘shliqsiz.'],
    ['The same salaries 500, 400, 400, 300. DENSE_RANK() gives…', ['1, 2, 2, 3', '1, 2, 2, 4', '1, 2, 3, 4', '1, 1, 1, 2'], 'DENSE_RANK has no gaps.'])
  .mcq('2', ['Что делает PARTITION BY dept_id?', ['нумерация начинается заново в каждом отделе', 'сортирует по отделам', 'группирует и сворачивает строки', 'фильтрует отделы'], 'Каждый отдел — своё окно.'],
    ['PARTITION BY dept_id nima qiladi?', ['raqamlash har bir bo‘limda qaytadan boshlanadi', 'bo‘limlar bo‘yicha saralaydi', 'qatorlarni guruhlaydi va yig‘adi', 'bo‘limlarni filtrlaydi'], 'Har bir bo‘lim — o‘z oynasi.'],
    ['What does PARTITION BY dept_id do?', ['numbering restarts in each department', 'sorts by department', 'groups and collapses rows', 'filters departments'], 'Each department is its own window.'])
  .mcq('3', ['Почему WHERE ROW_NUMBER() OVER (…) = 1 — ошибка?', ['оконные функции вычисляются после WHERE — нужен подзапрос/CTE', 'ROW_NUMBER нельзя сравнивать с числом', 'нужен HAVING', 'нет PARTITION BY'], 'Порядок: … WHERE → GROUP BY → HAVING → окна → SELECT …'],
    ['Nima uchun WHERE ROW_NUMBER() OVER (…) = 1 xato?', ['oyna funksiyalari WHERE dan keyin hisoblanadi — ichki so‘rov/CTE kerak', 'ROW_NUMBER ni son bilan solishtirib bo‘lmaydi', 'HAVING kerak', 'PARTITION BY yo‘q'], 'Tartib: … WHERE → GROUP BY → HAVING → oynalar → SELECT …'],
    ['Why is WHERE ROW_NUMBER() OVER (…) = 1 an error?', ['window functions run after WHERE — use a subquery/CTE', 'ROW_NUMBER cannot be compared to a number', 'HAVING is required', 'PARTITION BY is missing'], 'Order: … WHERE → GROUP BY → HAVING → windows → SELECT …']);
TFS('rank', 'ranking', '23', [
  [true, ['ROW_NUMBER при равных значениях всё равно даёт разные номера.', 'Порядок между равными произволен — добавляйте второй ключ сортировки.'], ['ROW_NUMBER teng qiymatlarda ham turli raqamlar beradi.', 'Tenglar orasidagi tartib ixtiyoriy — ikkinchi saralash kalitini qo‘shing.'], ['ROW_NUMBER gives different numbers even to equal values.', 'The order among ties is arbitrary — add a tie-breaker.']],
  [false, ['Оконные функции появились в SQLite только в 2024 году.', 'С версии 3.25 (2018).'], ['Oyna funksiyalari SQLite da faqat 2024 yilda paydo bo‘lgan.', '3.25 versiyadan (2018).'], ['Window functions arrived in SQLite only in 2024.', 'Since version 3.25 (2018).']],
]);
SQS('rank', 'ranking', [
  ['12', t3('Пронумеруйте товары по убыванию цены: name, price и ' + c('ROW_NUMBER() OVER (ORDER BY price DESC)') + '.', 'Tovarlarni narx kamayishi bo‘yicha raqamlang: name, price va ' + c('ROW_NUMBER() OVER (ORDER BY price DESC)') + '.', 'Number products by price, highest first: name, price and ' + c('ROW_NUMBER() OVER (ORDER BY price DESC)') + '.'), 'SELECT name, price, ROW_NUMBER() OVER (ORDER BY price DESC) AS rn FROM products;', null],
  ['23', t3('Ранг оклада внутри отдела: full_name, dept_id, salary и RANK() по убыванию оклада в каждом отделе.', 'Bo‘lim ichida maosh rangi: full_name, dept_id, salary va har bir bo‘limda maosh kamayishi bo‘yicha RANK().', 'Salary rank within the department: full_name, dept_id, salary and RANK() by salary descending per department.'), 'SELECT full_name, dept_id, salary, RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r FROM employees;', null],
  ['23', t3('Самый дорогой товар в каждой категории: category, name, price (ROW_NUMBER в подзапросе, потом rn = 1).', 'Har bir toifadagi eng qimmat tovar: category, name, price (ichki so‘rovda ROW_NUMBER, keyin rn = 1).', 'The most expensive product in each category: category, name, price (ROW_NUMBER in a subquery, then rn = 1).'), 'SELECT category, name, price FROM (SELECT category, name, price, ROW_NUMBER() OVER (PARTITION BY category ORDER BY price DESC) AS rn FROM products) t WHERE rn = 1;', null],
  ['34', t3('Топ-3 покупателя по продажам (строки неотменённых счетов) с DENSE_RANK: name, sales, rank; только rank ≤ 3.', 'Sotuvlar bo‘yicha top-3 xaridor (bekor qilinmagan hisob qatorlari) DENSE_RANK bilan: name, sales, rank; faqat rank ≤ 3.', 'Top 3 customers by sales (lines of non-cancelled invoices) with DENSE_RANK: name, sales, rank; only rank ≤ 3.'), "WITH s AS (SELECT c.name, SUM(l.qty * l.price) AS sales FROM customers c JOIN invoices i ON i.customer_id = c.id JOIN invoice_lines l ON l.invoice_id = i.id WHERE i.status <> 'cancelled' GROUP BY c.id, c.name) SELECT name, sales, rnk FROM (SELECT name, sales, DENSE_RANK() OVER (ORDER BY sales DESC) AS rnk FROM s) t WHERE rnk <= 3;", null],
  ['34', t3('Лучший менеджер каждого месяца 2025 года по сумме продаж: месяц, employee_id, продажи (ROW_NUMBER по месяцу).', '2025 yilning har oyidagi sotuv summasi bo‘yicha eng yaxshi menejer: oy, employee_id, sotuvlar (oy bo‘yicha ROW_NUMBER).', 'The best sales rep of each month in 2025 by sales: month, employee_id, sales (ROW_NUMBER per month).'), "WITH s AS (SELECT strftime('%Y-%m', i.inv_date) AS m, i.employee_id, SUM(l.qty * l.price) AS sales FROM invoices i JOIN invoice_lines l ON l.invoice_id = i.id WHERE i.status <> 'cancelled' AND i.inv_date LIKE '2025%' GROUP BY m, i.employee_id) SELECT m, employee_id, sales FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY m ORDER BY sales DESC) AS rn FROM s) t WHERE rn = 1;", null],
  ['34', t3('Разделите оплаты на 4 квартиля по сумме: id, amount и ' + c('NTILE(4) OVER (ORDER BY amount)') + '.', 'To‘lovlarni summa bo‘yicha 4 kvartilga bo‘ling: id, amount va ' + c('NTILE(4) OVER (ORDER BY amount)') + '.', 'Split payments into 4 quartiles by amount: id, amount and ' + c('NTILE(4) OVER (ORDER BY amount)') + '.'), 'SELECT id, amount, NTILE(4) OVER (ORDER BY amount) AS q FROM payments;', null],
]);
GN('rank', '34', 'top n per dept', (r) => {
  const n = r.pick([2, 3]);
  return { k: 'sql', q: t3('Топ-' + n + ' сотрудника по окладу в каждом отделе: dept_id, full_name, salary (ROW_NUMBER, при равенстве — меньший id выше).', 'Har bir bo‘limda maosh bo‘yicha top-' + n + ' xodim: dept_id, full_name, salary (ROW_NUMBER, tenglikda kichik id yuqorida).', 'Top ' + n + ' employees by salary in each department: dept_id, full_name, salary (ROW_NUMBER, ties broken by smaller id).'),
    sol: 'SELECT dept_id, full_name, salary FROM (SELECT dept_id, full_name, salary, ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC, id) AS rn FROM employees) t WHERE rn <= ' + n + ';', ex: null };
});
LS('rank', [
  { k: 'explain', title: t3('Рейтинг без потери строк', 'Qatorlarni yo‘qotmasdan reyting', 'Ranking without losing rows'), html: t3('<p>GROUP BY отвечает «сколько в отделе», окно — «какое место у этого сотрудника в его отделе».</p>', '<p>GROUP BY «bo‘limda qancha» ga javob beradi, oyna — «bu xodim o‘z bo‘limida nechanchi o‘rinda».</p>', '<p>GROUP BY answers “how much per department”, a window answers “where does this employee rank in their department”.</p>') },
  { k: 'example', title: t3('Лучший в отделе', 'Bo‘limda eng yaxshi', 'Best in department'), html: same('<pre>WITH r AS (\n  SELECT full_name, dept_id, salary,\n    ROW_NUMBER() OVER (PARTITION BY dept_id\n                       ORDER BY salary DESC) AS rn\n  FROM employees)\nSELECT * FROM r WHERE rn = 1;</pre>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Оконная функция в WHERE.', 'WHERE da oyna funksiyasi.', 'A window function in WHERE.'), t3('ROW_NUMBER там, где равные должны делить место (нужен RANK).', 'Tenglar o‘rinni bo‘lishishi kerak joyda ROW_NUMBER (RANK kerak).', 'ROW_NUMBER where ties should share a place (use RANK).')] },
  { k: 'tip', html: t3('Шаблон «топ-N в группе» встречается на каждом собеседовании — выучите его.', '«Guruhda top-N» shabloni har bir suhbatda uchraydi — uni yodlang.', 'The “top N per group” pattern comes up in every interview — learn it.') },
], [
  { q: t3('500, 400, 400, 300 → 1, 2, 2, 3 даёт…', '500, 400, 400, 300 → 1, 2, 2, 3 ni beradi…', '500, 400, 400, 300 → 1, 2, 2, 3 comes from…'), o: ['DENSE_RANK', 'RANK', 'ROW_NUMBER'], a: 0, ex: t3('Без пропусков.', 'Bo‘shliqsiz.', 'No gaps.') },
]);
FM('rank', [[t3('Топ-N в каждой группе', 'Har bir guruhda top-N', 'Top N per group'), 'SELECT * FROM (SELECT …, ROW_NUMBER() OVER (PARTITION BY g ORDER BY x DESC) rn FROM t) WHERE rn <= N']]);
GL('rank', [
  ['Window function', t3('Оконная функция', 'Oyna funksiyasi', 'Window function'), t3('Функция с OVER (…): считает по окну строк, не сворачивая их.', 'OVER (…) li funksiya: qatorlar oynasi bo‘yicha hisoblaydi, ularni yig‘maydi.', 'A function with OVER (…): computes over a window of rows without collapsing them.')],
  ['Partition', t3('Раздел окна', 'Oyna bo‘limi', 'Partition'), t3('Группа строк, внутри которой считается окно (PARTITION BY).', 'Oyna hisoblanadigan qatorlar guruhi (PARTITION BY).', 'The group of rows a window is computed in (PARTITION BY).')],
]);

/* ============================ win ============================ */
TH('win', t3(
`<h3>Агрегаты как окна</h3><pre>SELECT pay_date, amount,
  SUM(amount) OVER (ORDER BY pay_date, id) AS running
FROM payments;</pre><p><code>SUM(…) OVER (ORDER BY …)</code> — <b>нарастающий итог</b>. С PARTITION BY — отдельно по каждой группе. <code>SUM(x) OVER (PARTITION BY g)</code> без ORDER BY — итог группы в каждой строке (удобно для долей: <code>x * 100.0 / SUM(x) OVER ()</code>).</p>
<h3>Рамка окна</h3><p><code>ROWS BETWEEN 2 PRECEDING AND CURRENT ROW</code> — скользящее окно из 3 строк (скользящее среднее). По умолчанию при ORDER BY рамка — от начала до текущей строки (RANGE, равные значения входят вместе).</p>
<h3>LAG и LEAD</h3><pre>SELECT m, revenue,
  LAG(revenue) OVER (ORDER BY m) AS prev,
  revenue - LAG(revenue) OVER (ORDER BY m) AS diff
FROM monthly;</pre><p><code>LAG(x, n, default)</code> — значение из предыдущей строки, <code>LEAD</code> — из следующей. Классика: рост к прошлому месяцу (MoM), к прошлому году (YoY: LAG(x, 12)).</p>
<h3>FIRST_VALUE / LAST_VALUE</h3><p>Первое и последнее значение окна; для LAST_VALUE задайте рамку <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code>.</p>`,
`<h3>Agregatlar oyna sifatida</h3><pre>SELECT pay_date, amount,
  SUM(amount) OVER (ORDER BY pay_date, id) AS running
FROM payments;</pre><p><code>SUM(…) OVER (ORDER BY …)</code> — <b>o‘sib boruvchi yakun</b>. PARTITION BY bilan — har bir guruh bo‘yicha alohida. ORDER BY siz <code>SUM(x) OVER (PARTITION BY g)</code> — har bir qatorda guruh yakuni (ulushlar uchun qulay: <code>x * 100.0 / SUM(x) OVER ()</code>).</p>
<h3>Oyna ramkasi</h3><p><code>ROWS BETWEEN 2 PRECEDING AND CURRENT ROW</code> — 3 qatorli siljuvchi oyna (siljuvchi o‘rtacha). Sukut bo‘yicha ORDER BY bo‘lsa ramka — boshidan joriy qatorgacha (RANGE, teng qiymatlar birga kiradi).</p>
<h3>LAG va LEAD</h3><pre>SELECT m, revenue,
  LAG(revenue) OVER (ORDER BY m) AS prev,
  revenue - LAG(revenue) OVER (ORDER BY m) AS diff
FROM monthly;</pre><p><code>LAG(x, n, default)</code> — oldingi qatordagi qiymat, <code>LEAD</code> — keyingisidan. Klassika: o‘tgan oyga nisbatan o‘sish (MoM), o‘tgan yilga (YoY: LAG(x, 12)).</p>
<h3>FIRST_VALUE / LAST_VALUE</h3><p>Oynaning birinchi va oxirgi qiymati; LAST_VALUE uchun <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code> ramkasini bering.</p>`,
`<h3>Aggregates as windows</h3><pre>SELECT pay_date, amount,
  SUM(amount) OVER (ORDER BY pay_date, id) AS running
FROM payments;</pre><p><code>SUM(…) OVER (ORDER BY …)</code> is a <b>running total</b>. With PARTITION BY it restarts per group. <code>SUM(x) OVER (PARTITION BY g)</code> without ORDER BY puts the group total on every row (handy for shares: <code>x * 100.0 / SUM(x) OVER ()</code>).</p>
<h3>Window frame</h3><p><code>ROWS BETWEEN 2 PRECEDING AND CURRENT ROW</code> is a sliding window of 3 rows (a moving average). By default, with ORDER BY the frame runs from the start to the current row (RANGE: equal values come in together).</p>
<h3>LAG and LEAD</h3><pre>SELECT m, revenue,
  LAG(revenue) OVER (ORDER BY m) AS prev,
  revenue - LAG(revenue) OVER (ORDER BY m) AS diff
FROM monthly;</pre><p><code>LAG(x, n, default)</code> is the value from the previous row, <code>LEAD</code> from the next. Classics: month-on-month growth (MoM), year-on-year (YoY: LAG(x, 12)).</p>
<h3>FIRST_VALUE / LAST_VALUE</h3><p>The first and last value of the window; for LAST_VALUE set the frame <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code>.</p>`),
t3('SUM() OVER (ORDER BY d) — нарастающий итог; LAG/LEAD — соседние строки; доля = x / SUM(x) OVER ().', 'SUM() OVER (ORDER BY d) — o‘sib boruvchi yakun; LAG/LEAD — qo‘shni qatorlar; ulush = x / SUM(x) OVER ().', 'SUM() OVER (ORDER BY d) is a running total; LAG/LEAD read neighbouring rows; share = x / SUM(x) OVER ().'));

Q('win', 'windows')
  .mcq('1', ['Какое выражение даёт нарастающий итог оплат по дате?', ['SUM(amount) OVER (ORDER BY pay_date)', 'SUM(amount) GROUP BY pay_date', 'RUNNING(amount)', 'CUMSUM(amount)'], 'Агрегат + OVER с ORDER BY.'],
    ['Qaysi ifoda to‘lovlarning sana bo‘yicha o‘sib boruvchi yakunini beradi?', ['SUM(amount) OVER (ORDER BY pay_date)', 'SUM(amount) GROUP BY pay_date', 'RUNNING(amount)', 'CUMSUM(amount)'], 'Agregat + ORDER BY li OVER.'],
    ['Which expression gives a running total of payments by date?', ['SUM(amount) OVER (ORDER BY pay_date)', 'SUM(amount) GROUP BY pay_date', 'RUNNING(amount)', 'CUMSUM(amount)'], 'An aggregate + OVER with ORDER BY.'])
  .mcq('2', ['LAG(revenue) OVER (ORDER BY m) возвращает…', ['выручку предыдущего месяца', 'выручку следующего месяца', 'среднюю выручку', 'первую выручку'], 'В первой строке — NULL (или значение по умолчанию: LAG(x, 1, 0)).'],
    ['LAG(revenue) OVER (ORDER BY m) nimani qaytaradi…', ['oldingi oy tushumini', 'keyingi oy tushumini', 'o‘rtacha tushumni', 'birinchi tushumni'], 'Birinchi qatorda — NULL (yoki sukut qiymati: LAG(x, 1, 0)).'],
    ['LAG(revenue) OVER (ORDER BY m) returns…', ['the previous month’s revenue', 'the next month’s revenue', 'the average revenue', 'the first revenue'], 'NULL on the first row (or a default: LAG(x, 1, 0)).'])
  .mcq('2', ['Как получить долю каждой оплаты в общей сумме, не теряя строк?', ['amount * 100.0 / SUM(amount) OVER ()', 'amount / SUM(amount)', 'amount * 100 / COUNT(*)', 'PERCENT(amount)'], 'OVER () — окно на всю таблицу.'],
    ['Har bir to‘lovning umumiy summadagi ulushini qatorlarni yo‘qotmasdan qanday olish mumkin?', ['amount * 100.0 / SUM(amount) OVER ()', 'amount / SUM(amount)', 'amount * 100 / COUNT(*)', 'PERCENT(amount)'], 'OVER () — butun jadvalga oyna.'],
    ['How do you get each payment’s share of the total without losing rows?', ['amount * 100.0 / SUM(amount) OVER ()', 'amount / SUM(amount)', 'amount * 100 / COUNT(*)', 'PERCENT(amount)'], 'OVER () is a window over the whole table.'])
  .mcq('3', ['Скользящее среднее за 3 месяца (текущий и 2 предыдущих):', ['AVG(x) OVER (ORDER BY m ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)', 'AVG(x) OVER (ORDER BY m)', 'AVG(x) OVER (PARTITION BY m)', 'AVG(LAG(x, 3))'], 'Рамка ROWS задаёт число строк.'],
    ['3 oylik siljuvchi o‘rtacha (joriy va 2 oldingi):', ['AVG(x) OVER (ORDER BY m ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)', 'AVG(x) OVER (ORDER BY m)', 'AVG(x) OVER (PARTITION BY m)', 'AVG(LAG(x, 3))'], 'ROWS ramkasi qatorlar sonini belgilaydi.'],
    ['A 3-month moving average (current and 2 previous):', ['AVG(x) OVER (ORDER BY m ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)', 'AVG(x) OVER (ORDER BY m)', 'AVG(x) OVER (PARTITION BY m)', 'AVG(LAG(x, 3))'], 'A ROWS frame sets the number of rows.'])
  .mcq('3', ['Почему LAST_VALUE(x) OVER (ORDER BY d) часто возвращает текущее значение?', ['рамка по умолчанию заканчивается на текущей строке', 'LAST_VALUE не работает в SQLite', 'нужен PARTITION BY', 'из-за NULL'], 'Укажите ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING.'],
    ['Nima uchun LAST_VALUE(x) OVER (ORDER BY d) ko‘pincha joriy qiymatni qaytaradi?', ['sukut ramkasi joriy qatorda tugaydi', 'LAST_VALUE SQLite da ishlamaydi', 'PARTITION BY kerak', 'NULL tufayli'], 'ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING ni ko‘rsating.'],
    ['Why does LAST_VALUE(x) OVER (ORDER BY d) often return the current value?', ['the default frame ends at the current row', 'LAST_VALUE does not work in SQLite', 'PARTITION BY is required', 'because of NULLs'], 'Set ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING.']);
TFS('win', 'windows', '23', [
  [true, ['SUM(x) OVER (PARTITION BY g) без ORDER BY ставит итог группы в каждую строку группы.', 'Рамка — вся группа.'], ['ORDER BY siz SUM(x) OVER (PARTITION BY g) guruh yakunini guruhning har bir qatoriga qo‘yadi.', 'Ramka — butun guruh.'], ['SUM(x) OVER (PARTITION BY g) without ORDER BY puts the group total on every row of the group.', 'The frame is the whole group.']],
  [false, ['LEAD возвращает значение из предыдущей строки.', 'Из следующей; из предыдущей — LAG.'], ['LEAD oldingi qatordagi qiymatni qaytaradi.', 'Keyingisidan; oldingisidan — LAG.'], ['LEAD returns the value from the previous row.', 'From the next row; the previous one is LAG.']],
]);
SQS('win', 'windows', [
  ['12', t3('Нарастающий итог оплат: id, pay_date, amount и ' + c('SUM(amount) OVER (ORDER BY pay_date, id)') + '. Порядок по дате и id.', 'To‘lovlarning o‘sib boruvchi yakuni: id, pay_date, amount va ' + c('SUM(amount) OVER (ORDER BY pay_date, id)') + '. Sana va id bo‘yicha tartib.', 'Running total of payments: id, pay_date, amount and ' + c('SUM(amount) OVER (ORDER BY pay_date, id)') + '. Order by date and id.'), 'SELECT id, pay_date, amount, SUM(amount) OVER (ORDER BY pay_date, id) AS running FROM payments ORDER BY pay_date, id;', null],
  ['23', t3('Доля каждого отдела в ФОТ: dept_id, сумма окладов и доля в % (1 знак) через ' + c('SUM(...) OVER ()') + '.', 'Har bir bo‘limning ish haqi fondidagi ulushi: dept_id, maoshlar summasi va % ulush (1 kasr) ' + c('SUM(...) OVER ()') + ' orqali.', 'Each department’s share of payroll: dept_id, total salary and share % (1 decimal) via ' + c('SUM(...) OVER ()') + '.'), 'SELECT dept_id, SUM(salary) AS s, ROUND(SUM(salary) * 100.0 / SUM(SUM(salary)) OVER (), 1) AS pct FROM employees GROUP BY dept_id;',
    t3('Окно поверх группировки: SUM(SUM(x)) OVER ().', 'Guruhlash ustidan oyna: SUM(SUM(x)) OVER ().', 'A window over a grouping: SUM(SUM(x)) OVER ().')],
  ['23', t3('Помесячные оплаты 2025 года и изменение к прошлому месяцу: месяц, сумма, LAG(сумма), разница. По месяцам.', '2025 yilning oylik to‘lovlari va o‘tgan oyga nisbatan o‘zgarish: oy, summa, LAG(summa), farq. Oylar bo‘yicha.', 'Monthly payments in 2025 and the change on the previous month: month, total, LAG(total), difference. In month order.'), "WITH m AS (SELECT strftime('%Y-%m', pay_date) AS m, SUM(amount) AS s FROM payments WHERE pay_date LIKE '2025%' GROUP BY m) SELECT m, s, LAG(s) OVER (ORDER BY m) AS prev, s - LAG(s) OVER (ORDER BY m) AS diff FROM m ORDER BY m;", null],
  ['34', t3('Рост выручки к прошлому месяцу в % (MoM) по журналу (кредит 9010), все месяцы: месяц, выручка, % роста с 1 знаком (NULL в первом месяце).', 'Jurnal bo‘yicha tushumning o‘tgan oyga nisbatan % o‘sishi (MoM) (9010 krediti), barcha oylar: oy, tushum, o‘sish % 1 kasr bilan (birinchi oyda NULL).', 'Month-on-month revenue growth % from the journal (credit 9010), all months: month, revenue, growth % to 1 decimal (NULL in the first month).'), "WITH r AS (SELECT strftime('%Y-%m', entry_date) AS m, SUM(amount) AS rev FROM journal WHERE credit = '9010' GROUP BY m) SELECT m, rev, ROUND((rev - LAG(rev) OVER (ORDER BY m)) * 100.0 / LAG(rev) OVER (ORDER BY m), 1) AS mom FROM r ORDER BY m;", null],
  ['34', t3('Скользящее среднее выручки за 3 месяца (журнал, кредит 9010): месяц, выручка, среднее за текущий и 2 предыдущих месяца (2 знака).', 'Tushumning 3 oylik siljuvchi o‘rtachasi (jurnal, 9010 krediti): oy, tushum, joriy va 2 oldingi oy o‘rtachasi (2 kasr).', '3-month moving average of revenue (journal, credit 9010): month, revenue, average of the current and 2 previous months (2 decimals).'), "WITH r AS (SELECT strftime('%Y-%m', entry_date) AS m, SUM(amount) AS rev FROM journal WHERE credit = '9010' GROUP BY m) SELECT m, rev, ROUND(AVG(rev) OVER (ORDER BY m ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS ma3 FROM r ORDER BY m;", null],
  ['34', t3('Интервал между счетами каждого покупателя: customer_id, id счёта, inv_date и число дней с предыдущего счёта этого покупателя (LAG + julianday).', 'Har bir xaridor hisoblari orasidagi interval: customer_id, hisob id si, inv_date va shu xaridorning oldingi hisobidan beri kunlar soni (LAG + julianday).', 'Gap between each customer’s invoices: customer_id, invoice id, inv_date and the days since that customer’s previous invoice (LAG + julianday).'), 'SELECT customer_id, id, inv_date, julianday(inv_date) - julianday(LAG(inv_date) OVER (PARTITION BY customer_id ORDER BY inv_date, id)) AS gap FROM invoices;', null],
  ['34', t3('Сальдо банковского счёта 5110 нарастающим итогом по дням: дата, движение за день (дебет − кредит) и остаток на конец дня. По датам.', '5110 bank hisobvarag‘i saldosi kunlar bo‘yicha o‘sib boruvchi yakun bilan: sana, kunlik harakat (debet − kredit) va kun oxiridagi qoldiq. Sanalar bo‘yicha.', 'Running balance of bank account 5110 by day: date, the day’s movement (debit − credit) and the closing balance. In date order.'), "WITH d AS (SELECT entry_date, SUM(CASE WHEN debit = '5110' THEN amount ELSE 0 END) - SUM(CASE WHEN credit = '5110' THEN amount ELSE 0 END) AS mv FROM journal WHERE debit = '5110' OR credit = '5110' GROUP BY entry_date) SELECT entry_date, mv, SUM(mv) OVER (ORDER BY entry_date) AS balance FROM d ORDER BY entry_date;", null],
]);
GN('win', '34', 'running by customer', (r) => {
  const cid = r.pick([2, 3, 5, 9, 14, 15, 19]);
  return { k: 'sql', q: t3('Нарастающий итог оплат покупателя id = ' + cid + ': pay_date, amount, итог с начала (по дате и id оплаты).', 'id = ' + cid + ' xaridor to‘lovlarining o‘sib boruvchi yakuni: pay_date, amount, boshidan yakun (sana va to‘lov id si bo‘yicha).', 'Running total of payments by customer id = ' + cid + ': pay_date, amount, total so far (by date and payment id).'),
    sol: 'SELECT p.pay_date, p.amount, SUM(p.amount) OVER (ORDER BY p.pay_date, p.id) AS running FROM payments p JOIN invoices i ON i.id = p.invoice_id WHERE i.customer_id = ' + cid + ' ORDER BY p.pay_date, p.id;', ex: null };
});
LS('win', [
  { k: 'explain', title: t3('Как в Excel со «съезжающей» ссылкой', 'Excel dagi «siljuvchi» havola kabi', 'Like an Excel running formula'), html: t3('<p>Нарастающий итог в Excel — =СУММ($B$2:B2) с протягиванием. В SQL — одно выражение SUM(x) OVER (ORDER BY дата).</p>', '<p>Excel da o‘sib boruvchi yakun — =SUMM($B$2:B2) cho‘zish bilan. SQL da — bitta ifoda SUM(x) OVER (ORDER BY sana).</p>', '<p>In Excel a running total is =SUM($B$2:B2) filled down. In SQL it is one expression: SUM(x) OVER (ORDER BY date).</p>') },
  { k: 'example', title: t3('Рост к прошлому месяцу', 'O‘tgan oyga nisbatan o‘sish', 'Month-on-month growth'), html: same("<pre>WITH r AS (\n  SELECT strftime('%Y-%m', entry_date) m,\n         SUM(amount) rev\n  FROM journal WHERE credit = '9010'\n  GROUP BY m)\nSELECT m, rev,\n  rev - LAG(rev) OVER (ORDER BY m) AS diff\nFROM r;</pre>") },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Нарастающий итог без уникального порядка: равные даты «склеиваются».', 'Noyob tartibsiz o‘sib boruvchi yakun: teng sanalar «yopishadi».', 'A running total without a unique order: equal dates lump together.'), t3('Деление на LAG без NULLIF при нулевом прошлом значении.', 'O‘tgan qiymat nol bo‘lganda NULLIF siz LAG ga bo‘lish.', 'Dividing by LAG without NULLIF when the previous value is zero.')] },
  { k: 'tip', html: t3('Финансовые отчёты (остатки, MoM, YoY, доли) почти всегда — оконные функции.', 'Moliyaviy hisobotlar (qoldiqlar, MoM, YoY, ulushlar) deyarli doim — oyna funksiyalari.', 'Financial reports (balances, MoM, YoY, shares) are almost always window functions.') },
], [
  { q: t3('Значение из следующей строки:', 'Keyingi qatordagi qiymat:', 'The value from the next row:'), o: ['LEAD', 'LAG', 'FIRST_VALUE'], a: 0, ex: t3('LEAD — вперёд, LAG — назад.', 'LEAD — oldinga, LAG — orqaga.', 'LEAD looks ahead, LAG behind.') },
]);
FM('win', [
  [t3('Нарастающий итог', 'O‘sib boruvchi yakun', 'Running total'), 'SUM(x) OVER (PARTITION BY g ORDER BY d, id)'],
  [t3('Рост к прошлому периоду, %', 'O‘tgan davrga nisbatan o‘sish, %', 'Growth on previous period, %'), '(x − LAG(x) OVER (ORDER BY p)) * 100.0 / NULLIF(LAG(x) OVER (ORDER BY p), 0)'],
  [t3('Доля в итоге', 'Yakundagi ulush', 'Share of total'), 'x * 100.0 / SUM(x) OVER ()'],
]);
GL('win', [
  ['Running total', t3('Нарастающий итог', 'O‘sib boruvchi yakun', 'Running total'), t3('Сумма с начала периода до текущей строки.', 'Davr boshidan joriy qatorgacha summa.', 'The sum from the start up to the current row.')],
  ['Window frame', t3('Рамка окна', 'Oyna ramkasi', 'Window frame'), t3('ROWS/RANGE BETWEEN …: какие строки окна входят в расчёт.', 'ROWS/RANGE BETWEEN …: oynaning qaysi qatorlari hisobga kiradi.', 'ROWS/RANGE BETWEEN …: which rows of the window are used.')],
  ['MoM / YoY', t3('MoM / YoY', 'MoM / YoY', 'MoM / YoY'), t3('Изменение к прошлому месяцу / году.', 'O‘tgan oy / yilga nisbatan o‘zgarish.', 'Change on the previous month / year.')],
]);

/* ============================ fin ============================ */
TH('fin', t3(
`<h3>SQL для финансиста</h3><p>Типовые отчёты по журналу проводок и продажам:</p><ul><li><b>Оборотно-сальдовая ведомость</b>: UNION ALL дебетовых и кредитовых строк → GROUP BY счёт → обороты Дт, Кт, сальдо = Дт − Кт.</li><li><b>Отчёт о прибылях</b>: выручка (кредит 9010) − себестоимость (дебет 9110) − расходы (дебет 94xx).</li><li><b>Старение дебиторки (aging)</b>: долг по счёту и дни просрочки на дату → корзины 0–30, 31–60, 61–90, 90+ через CASE.</li><li><b>Бюджет vs факт</b>: JOIN бюджета с фактическими суммами по ключу (отдел, месяц), отклонение и % исполнения.</li><li><b>ABC-анализ</b>: доля товара в выручке + нарастающая доля (окно) → A (до 80%), B (до 95%), C.</li><li><b>Пересчёт валют</b>: JOIN с курсами на дату.</li></ul>
<h3>Сверка</h3><p>Контроль двойной записи: сумма дебетовых оборотов = сумма кредитовых. Сверка аналитики с синтетикой: сумма долгов по счетам = сальдо счёта 4010.</p>`,
`<h3>Moliyachi uchun SQL</h3><p>Buxgalteriya yozuvlari jurnali va sotuvlar bo‘yicha odatiy hisobotlar:</p><ul><li><b>Aylanma-saldo qaydnomasi</b>: debet va kredit qatorlarining UNION ALL i → hisobvaraq bo‘yicha GROUP BY → Dt, Kt aylanmalari, saldo = Dt − Kt.</li><li><b>Foyda hisoboti</b>: tushum (9010 krediti) − tannarx (9110 debeti) − xarajatlar (94xx debeti).</li><li><b>Debitorlikning eskirishi (aging)</b>: hisob bo‘yicha qarz va sanaga muddati o‘tgan kunlar → CASE orqali 0–30, 31–60, 61–90, 90+ savatlari.</li><li><b>Byudjet va fakt</b>: byudjetni (bo‘lim, oy) kaliti bo‘yicha fakt summalar bilan JOIN qilish, og‘ish va bajarilish %.</li><li><b>ABC tahlili</b>: tovarning tushumdagi ulushi + o‘sib boruvchi ulush (oyna) → A (80% gacha), B (95% gacha), C.</li><li><b>Valyutalarni qayta hisoblash</b>: sanadagi kurslar bilan JOIN.</li></ul>
<h3>Solishtirish</h3><p>Ikki yoqlama yozuv nazorati: debet aylanmalari yig‘indisi = kredit aylanmalari yig‘indisi. Analitikani sintetika bilan solishtirish: hisoblar bo‘yicha qarzlar yig‘indisi = 4010 hisobvarag‘i saldosi.</p>`,
`<h3>SQL for a finance professional</h3><p>Typical reports from the journal and sales:</p><ul><li><b>Trial balance</b>: UNION ALL of debit and credit lines → GROUP BY account → Dr and Cr turnover, balance = Dr − Cr.</li><li><b>Income statement</b>: revenue (credit 9010) − cost of sales (debit 9110) − expenses (debit 94xx).</li><li><b>Receivables ageing</b>: debt per invoice and days overdue at a date → buckets 0–30, 31–60, 61–90, 90+ with CASE.</li><li><b>Budget vs actual</b>: JOIN the budget to actuals by (department, month), variance and % achieved.</li><li><b>ABC analysis</b>: each product’s share of revenue + cumulative share (window) → A (up to 80%), B (up to 95%), C.</li><li><b>Currency translation</b>: JOIN to the rate on the date.</li></ul>
<h3>Reconciliation</h3><p>Double-entry check: total debits = total credits. Subledger vs ledger: the sum of invoice debts = the balance of account 4010.</p>`),
t3('ОСВ = UNION ALL Дт/Кт + GROUP BY; aging = долг + CASE по дням; ABC = доля + нарастающая доля.', 'ASQ = UNION ALL Dt/Kt + GROUP BY; aging = qarz + kunlar bo‘yicha CASE; ABC = ulush + o‘sib boruvchi ulush.', 'Trial balance = UNION ALL Dr/Cr + GROUP BY; ageing = debt + CASE on days; ABC = share + cumulative share.'));

Q('fin', 'analytics')
  .mcq('1', ['Какой запрос проверяет баланс двойной записи?', ['сравнить SUM по дебету всех проводок и SUM по кредиту — они равны', 'COUNT(*) FROM journal', 'SUM(amount) WHERE debit = credit', 'MAX(amount) − MIN(amount)'], 'Каждая проводка несёт одну сумму в Дт и Кт.'],
    ['Qaysi so‘rov ikki yoqlama yozuv balansini tekshiradi?', ['barcha yozuvlarning debet va kredit bo‘yicha SUM ini solishtirish — ular teng', 'COUNT(*) FROM journal', 'SUM(amount) WHERE debit = credit', 'MAX(amount) − MIN(amount)'], 'Har bir yozuv Dt va Kt da bitta summaga ega.'],
    ['Which check proves double entry balances?', ['comparing total debits and total credits — they are equal', 'COUNT(*) FROM journal', 'SUM(amount) WHERE debit = credit', 'MAX(amount) − MIN(amount)'], 'Every entry carries the same amount on Dr and Cr.'])
  .mcq('2', ['Как сделать корзины старения дебиторки 0–30, 31–60, 61–90, 90+?', ['CASE по числу дней просрочки', 'GROUP BY due_date', 'NTILE(4)', 'ORDER BY days LIMIT 4'], 'CASE WHEN days <= 30 THEN … END, затем GROUP BY корзина.'],
    ['Debitorlik eskirish savatlarini 0–30, 31–60, 61–90, 90+ qanday qilish mumkin?', ['muddati o‘tgan kunlar soni bo‘yicha CASE', 'GROUP BY due_date', 'NTILE(4)', 'ORDER BY days LIMIT 4'], 'CASE WHEN days <= 30 THEN … END, keyin savat bo‘yicha GROUP BY.'],
    ['How do you build ageing buckets 0–30, 31–60, 61–90, 90+?', ['CASE on the days overdue', 'GROUP BY due_date', 'NTILE(4)', 'ORDER BY days LIMIT 4'], 'CASE WHEN days <= 30 THEN … END, then GROUP BY bucket.'])
  .mcq('2', ['Сальдо активного счёта по журналу считается как…', ['сумма по дебету − сумма по кредиту', 'сумма по кредиту − сумма по дебету', 'сумма по дебету + сумма по кредиту', 'COUNT(*) проводок'], 'Для пассивных счетов — наоборот (Кт − Дт).'],
    ['Aktiv hisobvaraq saldosi jurnal bo‘yicha qanday hisoblanadi…', ['debet summasi − kredit summasi', 'kredit summasi − debet summasi', 'debet summasi + kredit summasi', 'yozuvlar COUNT(*)'], 'Passiv hisobvaraqlar uchun — teskari (Kt − Dt).'],
    ['An asset account’s balance from the journal is…', ['total debits − total credits', 'total credits − total debits', 'debits + credits', 'COUNT(*) of entries'], 'For liabilities it is the other way round (Cr − Dr).'])
  .mcq('3', ['В ABC-анализе класс A — это товары, которые…', ['вместе дают первые ~80% выручки при сортировке по убыванию', 'самые дешёвые', 'продаются чаще всего по штукам', 'имеют наибольшую наценку'], 'Нужна нарастающая доля: SUM(rev) OVER (ORDER BY rev DESC) / SUM(rev) OVER ().'],
    ['ABC tahlilida A sinfi — bu…', ['kamayish bo‘yicha saralanganda birgalikda tushumning dastlabki ~80% ini beradigan tovarlar', 'eng arzon tovarlar', 'dona bo‘yicha eng ko‘p sotiladigan', 'eng katta ustamali'], 'O‘sib boruvchi ulush kerak: SUM(rev) OVER (ORDER BY rev DESC) / SUM(rev) OVER ().'],
    ['In ABC analysis, class A is the products that…', ['together make the first ~80% of revenue when sorted descending', 'are the cheapest', 'sell the most units', 'have the highest margin'], 'You need a cumulative share: SUM(rev) OVER (ORDER BY rev DESC) / SUM(rev) OVER ().']);
TFS('fin', 'analytics', '23', [
  [true, ['Сумма долгов по неоплаченным счетам должна совпасть с сальдо счёта 4010.', 'Сверка аналитики и синтетики.'], ['To‘lanmagan hisoblar bo‘yicha qarzlar yig‘indisi 4010 hisobvarag‘i saldosiga teng bo‘lishi kerak.', 'Analitika va sintetikani solishtirish.'], ['The total debt on unpaid invoices must equal the balance of account 4010.', 'Subledger vs ledger reconciliation.']],
  [false, ['Бюджет и факт удобно сравнивать через UNION.', 'Нужен JOIN по ключу (отдел, месяц): строки бюджета и факта должны стоять рядом.'], ['Byudjet va faktni UNION orqali solishtirish qulay.', '(bo‘lim, oy) kaliti bo‘yicha JOIN kerak: byudjet va fakt qatorlari yonma-yon turishi kerak.'], ['Budget and actual are best compared with UNION.', 'Use a JOIN on (department, month): budget and actual must sit side by side.']],
]);
SQS('fin', 'reports', [
  ['12', t3('Контроль двойной записи: общий оборот по дебету и общий оборот по кредиту журнала (два столбца).', 'Ikki yoqlama yozuv nazorati: jurnalning umumiy debet aylanmasi va umumiy kredit aylanmasi (ikki ustun).', 'Double-entry check: total debit turnover and total credit turnover of the journal (two columns).'), 'SELECT (SELECT SUM(amount) FROM journal) AS dr, (SELECT SUM(amount) FROM journal) AS cr;',
    t3('Каждая проводка — одна сумма и в Дт, и в Кт, поэтому итоги равны.', 'Har bir yozuv — Dt da ham, Kt da ham bitta summa, shuning uchun yakunlar teng.', 'Each entry is one amount on both sides, so the totals match.')],
  ['23', t3('Оборотно-сальдовая ведомость за весь период: code, name счёта, оборот Дт, оборот Кт, сальдо Дт − Кт. По коду счёта.', 'Butun davr uchun aylanma-saldo qaydnomasi: hisobvaraq code, name, Dt aylanmasi, Kt aylanmasi, saldo Dt − Kt. Hisobvaraq kodi bo‘yicha.', 'Trial balance for the whole period: account code, name, Dr turnover, Cr turnover, balance Dr − Cr. By account code.'), 'SELECT a.code, a.name, SUM(t.dr) AS dr, SUM(t.cr) AS cr, SUM(t.dr) - SUM(t.cr) AS balance FROM (SELECT debit AS acc, amount AS dr, 0 AS cr FROM journal UNION ALL SELECT credit, 0, amount FROM journal) t JOIN accounts a ON a.code = t.acc GROUP BY a.code, a.name ORDER BY a.code;', null],
  ['23', t3('Отчёт о прибылях за 2025 год одной строкой: выручка (Кт 9010), себестоимость (Дт 9110), валовая прибыль, расходы (Дт 9410 и 9420), чистая прибыль.', '2025 yil uchun foyda hisoboti bitta qatorda: tushum (Kt 9010), tannarx (Dt 9110), yalpi foyda, xarajatlar (Dt 9410 va 9420), sof foyda.', 'Income statement for 2025 in one row: revenue (Cr 9010), cost of sales (Dr 9110), gross profit, expenses (Dr 9410 and 9420), net profit.'), "WITH y AS (SELECT * FROM journal WHERE entry_date LIKE '2025%'), p AS (SELECT SUM(CASE WHEN credit = '9010' THEN amount ELSE 0 END) AS rev, SUM(CASE WHEN debit = '9110' THEN amount ELSE 0 END) AS cogs, SUM(CASE WHEN debit IN ('9410', '9420') THEN amount ELSE 0 END) AS opex FROM y) SELECT rev, cogs, rev - cogs AS gross, opex, rev - cogs - opex AS net FROM p;", null],
  ['34', t3('Старение дебиторки на 2026-03-31: для неоплаченных остатков по счетам (кроме cancelled) посчитайте дни просрочки от due_date и выведите корзину («not due», «0-30», «31-60», «61-90», «90+») и сумму долга по корзине.', '2026-03-31 holatiga debitorlik eskirishi: hisoblar bo‘yicha to‘lanmagan qoldiqlar uchun (cancelled dan tashqari) due_date dan muddati o‘tgan kunlarni hisoblang va savat («not due», «0-30», «31-60», «61-90», «90+») hamda savat bo‘yicha qarz summasini chiqaring.', 'Receivables ageing at 2026-03-31: for unpaid balances on invoices (not cancelled) compute days past due_date and output the bucket (“not due”, “0-30”, “31-60”, “61-90”, “90+”) and the debt per bucket.'), "WITH t AS (SELECT i.id, i.due_date, (SELECT SUM(qty * price) FROM invoice_lines l WHERE l.invoice_id = i.id) - (SELECT COALESCE(SUM(amount), 0) FROM payments p WHERE p.invoice_id = i.id) AS debt FROM invoices i WHERE i.status <> 'cancelled'), d AS (SELECT debt, julianday('2026-03-31') - julianday(due_date) AS days FROM t WHERE debt > 0.005) SELECT CASE WHEN days <= 0 THEN 'not due' WHEN days <= 30 THEN '0-30' WHEN days <= 60 THEN '31-60' WHEN days <= 90 THEN '61-90' ELSE '90+' END AS bucket, ROUND(SUM(debt), 2) FROM d GROUP BY bucket;", null],
  ['34', t3('Бюджет vs факт по ФОТ за 2025 год по отделам: name отдела, бюджет за год, факт = 12 × сумма окладов сотрудников, принятых до 2025-01-01, отклонение факт − бюджет.', '2025 yil uchun bo‘limlar bo‘yicha ish haqi fondi byudjeti va fakti: bo‘lim name, yillik byudjet, fakt = 2025-01-01 gacha olingan xodimlar maoshlari summasi × 12, og‘ish fakt − byudjet.', 'Payroll budget vs actual for 2025 by department: department name, annual budget, actual = 12 × salaries of staff hired before 2025-01-01, variance actual − budget.'), "WITH b AS (SELECT dept_id, SUM(amount) AS budget FROM budgets GROUP BY dept_id), f AS (SELECT dept_id, 12 * SUM(salary) AS actual FROM employees WHERE hire_date < '2025-01-01' GROUP BY dept_id) SELECT d.name, b.budget, COALESCE(f.actual, 0) AS actual, COALESCE(f.actual, 0) - b.budget AS variance FROM departments d JOIN b ON b.dept_id = d.id LEFT JOIN f ON f.dept_id = d.id;", null],
  ['34', t3('ABC-анализ товаров по выручке (строки неотменённых счетов): name, выручка, нарастающая доля в % (1 знак), класс A (≤ 80), B (≤ 95), C. По убыванию выручки.', 'Tushum bo‘yicha tovarlar ABC tahlili (bekor qilinmagan hisob qatorlari): name, tushum, o‘sib boruvchi ulush % (1 kasr), sinf A (≤ 80), B (≤ 95), C. Tushum kamayishi bo‘yicha.', 'ABC analysis of products by revenue (lines of non-cancelled invoices): name, revenue, cumulative share % (1 decimal), class A (≤ 80), B (≤ 95), C. Highest revenue first.'), "WITH r AS (SELECT p.name, SUM(l.qty * l.price) AS rev FROM invoice_lines l JOIN products p ON p.id = l.product_id JOIN invoices i ON i.id = l.invoice_id WHERE i.status <> 'cancelled' GROUP BY p.id, p.name), c AS (SELECT name, rev, SUM(rev) OVER (ORDER BY rev DESC) * 100.0 / SUM(rev) OVER () AS cum FROM r) SELECT name, rev, ROUND(cum, 1) AS cum_pct, CASE WHEN cum <= 80 THEN 'A' WHEN cum <= 95 THEN 'B' ELSE 'C' END AS abc FROM c ORDER BY rev DESC;", null],
  ['34', t3('Выручка 2025 года по месяцам в долларах: месяц, выручка в тыс. сум (Кт 9010) и в USD = выручка × 1000 / курс USD на 1-е число месяца (2 знака). По месяцам.', '2025 yil tushumi oylar bo‘yicha dollarda: oy, ming so‘mdagi tushum (Kt 9010) va USD da = tushum × 1000 / oyning 1-sanasidagi USD kursi (2 kasr). Oylar bo‘yicha.', 'Revenue for 2025 by month in dollars: month, revenue in thousand sum (Cr 9010) and in USD = revenue × 1000 / the USD rate on the 1st of the month (2 decimals). In month order.'), "WITH r AS (SELECT strftime('%Y-%m', entry_date) AS m, SUM(amount) AS rev FROM journal WHERE credit = '9010' AND entry_date LIKE '2025%' GROUP BY m) SELECT r.m, r.rev, ROUND(r.rev * 1000 / f.rate, 2) AS usd FROM r JOIN fx_rates f ON f.rate_date = r.m || '-01' AND f.currency = 'USD' ORDER BY r.m;", null],
  ['34', t3('Сверка: сумма долгов по всем неотменённым счетам (строки − оплаты) и сальдо счёта 4010 (Дт − Кт) по журналу — два столбца, округлите до 2 знаков.', 'Solishtirish: barcha bekor qilinmagan hisoblar bo‘yicha qarzlar yig‘indisi (qatorlar − to‘lovlar) va jurnal bo‘yicha 4010 hisobvarag‘i saldosi (Dt − Kt) — ikki ustun, 2 kasrgacha yaxlitlang.', 'Reconciliation: the total debt on all non-cancelled invoices (lines − payments) and the balance of account 4010 (Dr − Cr) from the journal — two columns, rounded to 2 decimals.'), "SELECT ROUND((SELECT SUM(l.qty * l.price) FROM invoice_lines l JOIN invoices i ON i.id = l.invoice_id WHERE i.status <> 'cancelled') - (SELECT SUM(amount) FROM payments), 2) AS subledger, ROUND((SELECT SUM(amount) FROM journal WHERE debit = '4010') - (SELECT SUM(amount) FROM journal WHERE credit = '4010'), 2) AS ledger;", null],
]);
GN('fin', '34', 'top debtors', (r) => {
  const n = r.pick([3, 5]);
  return { k: 'sql', q: t3('Топ-' + n + ' должников: name покупателя и долг (сумма строк неотменённых счетов − сумма оплат), по убыванию долга.', 'Top-' + n + ' qarzdor: xaridor name va qarz (bekor qilinmagan hisoblar qatorlari summasi − to‘lovlar summasi), qarz kamayishi bo‘yicha.', 'Top ' + n + ' debtors: customer name and debt (lines of non-cancelled invoices − payments), largest first.'),
    sol: "WITH s AS (SELECT i.customer_id, SUM(l.qty * l.price) AS sold FROM invoices i JOIN invoice_lines l ON l.invoice_id = i.id WHERE i.status <> 'cancelled' GROUP BY i.customer_id), p AS (SELECT i.customer_id, SUM(p.amount) AS paid FROM payments p JOIN invoices i ON i.id = p.invoice_id GROUP BY i.customer_id) SELECT c.name, ROUND(s.sold - COALESCE(p.paid, 0), 2) AS debt FROM s JOIN customers c ON c.id = s.customer_id LEFT JOIN p ON p.customer_id = s.customer_id ORDER BY debt DESC LIMIT " + n + ';',
    ex: t3('Продажи и оплаты агрегируем отдельно (два CTE), чтобы не было размножения строк.', 'Sotuvlar va to‘lovlarni alohida (ikki CTE) yig‘amiz, qatorlar ko‘paymasligi uchun.', 'Aggregate sales and payments separately (two CTEs) to avoid fan-out.') };
});
LS('fin', [
  { k: 'explain', title: t3('Журнал проводок — это таблица', 'Yozuvlar jurnali — bu jadval', 'The journal is a table'), html: t3('<p>Любая учётная программа (1С, SAP, Oracle) хранит проводки в таблицах. Зная SQL, вы строите ОСВ, P&amp;L и aging сами, без выгрузок в Excel.</p>', '<p>Har qanday hisob dasturi (1C, SAP, Oracle) yozuvlarni jadvallarda saqlaydi. SQL ni bilib, ASQ, P&amp;L va aging ni Excel ga yuklamasdan o‘zingiz qurasiz.</p>', '<p>Every accounting system (1C, SAP, Oracle) keeps entries in tables. With SQL you build the trial balance, P&amp;L and ageing yourself, without Excel exports.</p>') },
  { k: 'example', title: t3('ОСВ в одном запросе', 'Bitta so‘rovda ASQ', 'Trial balance in one query'), html: same('<pre>SELECT acc, SUM(dr) dr, SUM(cr) cr,\n       SUM(dr) - SUM(cr) AS balance\nFROM (SELECT debit acc, amount dr, 0 cr FROM journal\n      UNION ALL\n      SELECT credit, 0, amount FROM journal)\nGROUP BY acc;</pre>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Считать долг через JOIN строк и оплат одновременно (удвоение).', 'Qarzni qatorlar va to‘lovlarni bir vaqtda JOIN qilib hisoblash (ikki baravar).', 'Computing debt by joining lines and payments at once (doubling).'), t3('Забыть исключить отменённые счета.', 'Bekor qilingan hisoblarni chiqarib tashlashni unutish.', 'Forgetting to exclude cancelled invoices.')] },
  { k: 'tip', html: t3('Всегда делайте контрольную сверку: итог отчёта = сальдо счёта в журнале.', 'Doimo nazorat solishtiruvini qiling: hisobot yakuni = jurnaldagi hisobvaraq saldosi.', 'Always reconcile: the report total = the account balance in the journal.') },
], [
  { q: t3('Сальдо пассивного счёта (например, 6010):', 'Passiv hisobvaraq saldosi (masalan, 6010):', 'Balance of a liability account (e.g. 6010):'), o: [t3('Кт − Дт', 'Kt − Dt', 'Cr − Dr'), t3('Дт − Кт', 'Dt − Kt', 'Dr − Cr'), t3('Дт + Кт', 'Dt + Kt', 'Dr + Cr')], a: 0, ex: t3('Пассив растёт по кредиту.', 'Passiv kredit bo‘yicha o‘sadi.', 'Liabilities grow on the credit side.') },
]);
FM('fin', [
  [t3('Оборотно-сальдовая ведомость', 'Aylanma-saldo qaydnomasi', 'Trial balance'), 'SELECT acc, SUM(dr), SUM(cr) FROM (SELECT debit acc, amount dr, 0 cr FROM journal UNION ALL SELECT credit, 0, amount FROM journal) GROUP BY acc'],
  [t3('Дни просрочки (SQLite)', 'Muddati o‘tgan kunlar (SQLite)', 'Days overdue (SQLite)'), "julianday('2026-03-31') - julianday(due_date)"],
]);
GL('fin', [
  ['Trial balance', t3('Оборотно-сальдовая ведомость', 'Aylanma-saldo qaydnomasi', 'Trial balance'), t3('Обороты и сальдо по всем счетам за период.', 'Davr uchun barcha hisobvaraqlar bo‘yicha aylanmalar va saldo.', 'Turnover and balances of all accounts for a period.')],
  ['Ageing', t3('Старение дебиторки (aging)', 'Debitorlik eskirishi (aging)', 'Receivables ageing'), t3('Распределение долга по срокам просрочки.', 'Qarzni muddati o‘tish muddatlari bo‘yicha taqsimlash.', 'Debt split by how long it is overdue.')],
  ['ABC analysis', t3('ABC-анализ', 'ABC tahlili', 'ABC analysis'), t3('Классы по вкладу в выручку: A ≈ 80%, B ≈ 15%, C ≈ 5%.', 'Tushumga hissasi bo‘yicha sinflar: A ≈ 80%, B ≈ 15%, C ≈ 5%.', 'Classes by contribution to revenue: A ≈ 80%, B ≈ 15%, C ≈ 5%.')],
]);
HC('fin', [[t3('Долг по счёту без размножения строк', 'Qatorlar ko‘paymasdan hisob bo‘yicha qarz', 'Invoice debt without fan-out'), t3('Сумма строк и сумма оплат — отдельными подзапросами/CTE, потом вычитание.', 'Qatorlar summasi va to‘lovlar summasi — alohida ichki so‘rov/CTE, keyin ayirish.', 'Lines total and payments total in separate subqueries/CTEs, then subtract.')]]);
