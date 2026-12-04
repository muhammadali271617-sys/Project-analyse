// SQL syllabus map: 4 areas, 20 topics. Registered first so topic order never depends on content files.
import { T, area, t3 } from '../kit.js';

area('A', t3('Основы запросов', 'So‘rovlar asoslari', 'Query basics'));
area('B', t3('Итоги и соединения таблиц', 'Yakunlar va jadvallarni birlashtirish', 'Totals and joins'));
area('C', t3('Продвинутый SQL и аналитика', 'Ilg‘or SQL va tahlil', 'Advanced SQL and analytics'));
area('D', t3('Изменение данных и проектирование', 'Ma’lumotlarni o‘zgartirish va loyihalash', 'Changing data and design'));

T('db', 'A', '🗄️', t3('Базы данных и таблицы', 'Ma’lumotlar bazalari va jadvallar', 'Databases and tables'));
T('select', 'A', '🔎', t3('SELECT: выбор столбцов', 'SELECT: ustunlarni tanlash', 'SELECT: choosing columns'));
T('where', 'A', '🧹', t3('WHERE: фильтрация строк', 'WHERE: qatorlarni filtrlash', 'WHERE: filtering rows'));
T('sort', 'A', '↕️', t3('ORDER BY, LIMIT, DISTINCT', 'ORDER BY, LIMIT, DISTINCT', 'ORDER BY, LIMIT, DISTINCT'));
T('func', 'A', '🧮', t3('Функции, CASE и NULL', 'Funksiyalar, CASE va NULL', 'Functions, CASE and NULL'));
T('agg', 'B', '➕', t3('Агрегатные функции', 'Agregat funksiyalar', 'Aggregate functions'));
T('group', 'B', '🧺', t3('GROUP BY и HAVING', 'GROUP BY va HAVING', 'GROUP BY and HAVING'));
T('join', 'B', '🔗', t3('INNER JOIN', 'INNER JOIN', 'INNER JOIN'));
T('outer', 'B', '🧩', t3('LEFT, FULL, CROSS и self JOIN', 'LEFT, FULL, CROSS va self JOIN', 'LEFT, FULL, CROSS and self joins'));
T('setop', 'B', '🔀', t3('UNION, INTERSECT, EXCEPT', 'UNION, INTERSECT, EXCEPT', 'UNION, INTERSECT, EXCEPT'));
T('sub', 'C', '🪆', t3('Подзапросы и EXISTS', 'Ichki so‘rovlar va EXISTS', 'Subqueries and EXISTS'));
T('cte', 'C', '🧱', t3('CTE (WITH) и рекурсия', 'CTE (WITH) va rekursiya', 'CTEs (WITH) and recursion'));
T('rank', 'C', '🏆', t3('Оконные функции: ранжирование', 'Oyna funksiyalari: reyting', 'Window functions: ranking'));
T('win', 'C', '📈', t3('Оконные функции: итоги, LAG, LEAD', 'Oyna funksiyalari: yakunlar, LAG, LEAD', 'Window functions: running totals, LAG, LEAD'));
T('fin', 'C', '💼', t3('Финансовая аналитика на SQL', 'SQLda moliyaviy tahlil', 'Financial analytics in SQL'));
T('ddl', 'D', '🏗️', t3('DDL: CREATE, ALTER, DROP', 'DDL: CREATE, ALTER, DROP', 'DDL: CREATE, ALTER, DROP'));
T('dml', 'D', '✏️', t3('DML: INSERT, UPDATE, DELETE', 'DML: INSERT, UPDATE, DELETE', 'DML: INSERT, UPDATE, DELETE'));
T('keys', 'D', '🔑', t3('Ключи, ограничения, нормализация', 'Kalitlar, cheklovlar, normallashtirish', 'Keys, constraints, normalisation'));
T('index', 'D', '⚡', t3('Индексы и скорость запросов', 'Indekslar va so‘rov tezligi', 'Indexes and query speed'));
T('tx', 'D', '🔒', t3('Транзакции и представления (VIEW)', 'Tranzaksiyalar va ko‘rinishlar (VIEW)', 'Transactions and views'));
