// Area A: databases and tables, SELECT, WHERE, ORDER BY / LIMIT / DISTINCT, functions, CASE and NULL.
import { TH, Q, TFS, GN, LS, GL, FM, HC, t3, SQS, c } from '../kit.js';

/* ============================ db ============================ */
TH('db', t3(
`<h3>Что такое база данных</h3><p><b>Реляционная база данных</b> хранит данные в <b>таблицах</b>. Строка таблицы (запись) — один объект: покупатель, счёт, проводка. Столбец (поле) — одно свойство с определённым <b>типом</b>: INTEGER, REAL, TEXT, DATE.</p>
<h3>Ключи</h3><ul><li><b>Первичный ключ</b> (PRIMARY KEY) однозначно определяет строку: id счёта, код счёта плана.</li><li><b>Внешний ключ</b> (FOREIGN KEY) ссылается на первичный ключ другой таблицы: <code>invoices.customer_id → customers.id</code>.</li></ul>
<h3>SQL</h3><p>SQL — язык запросов. Его части: <b>DQL</b> (SELECT — чтение), <b>DML</b> (INSERT, UPDATE, DELETE — изменение данных), <b>DDL</b> (CREATE, ALTER, DROP — структура), <b>TCL</b> (BEGIN, COMMIT, ROLLBACK — транзакции), <b>DCL</b> (GRANT, REVOKE — права).</p>
<h3>Учебная база «Navo Trade»</h3><p>Торговая компания: <code>customers</code>, <code>products</code>, <code>invoices</code> + <code>invoice_lines</code> (продажи), <code>payments</code>, <code>purchases</code>, <code>employees</code>, <code>departments</code>, <code>accounts</code> + <code>journal</code> (проводки Дт/Кт), <code>budgets</code>, <code>fx_rates</code>. Движок — <b>SQLite</b>; отличия других СУБД (PostgreSQL, MS SQL, Oracle, MySQL) отмечены в теории.</p>`,
`<h3>Ma’lumotlar bazasi nima</h3><p><b>Relyatsion ma’lumotlar bazasi</b> ma’lumotlarni <b>jadvallarda</b> saqlaydi. Jadval qatori (yozuv) — bitta obyekt: xaridor, hisob, buxgalteriya yozuvi. Ustun (maydon) — ma’lum <b>turdagi</b> bitta xususiyat: INTEGER, REAL, TEXT, DATE.</p>
<h3>Kalitlar</h3><ul><li><b>Birlamchi kalit</b> (PRIMARY KEY) qatorni bir ma’noda belgilaydi: hisob id si, hisobvaraq kodi.</li><li><b>Tashqi kalit</b> (FOREIGN KEY) boshqa jadvalning birlamchi kalitiga havola qiladi: <code>invoices.customer_id → customers.id</code>.</li></ul>
<h3>SQL</h3><p>SQL — so‘rovlar tili. Qismlari: <b>DQL</b> (SELECT — o‘qish), <b>DML</b> (INSERT, UPDATE, DELETE — ma’lumotni o‘zgartirish), <b>DDL</b> (CREATE, ALTER, DROP — tuzilma), <b>TCL</b> (BEGIN, COMMIT, ROLLBACK — tranzaksiyalar), <b>DCL</b> (GRANT, REVOKE — huquqlar).</p>
<h3>«Navo Trade» o‘quv bazasi</h3><p>Savdo kompaniyasi: <code>customers</code>, <code>products</code>, <code>invoices</code> + <code>invoice_lines</code> (sotuvlar), <code>payments</code>, <code>purchases</code>, <code>employees</code>, <code>departments</code>, <code>accounts</code> + <code>journal</code> (Dt/Kt yozuvlari), <code>budgets</code>, <code>fx_rates</code>. Dvigatel — <b>SQLite</b>; boshqa MBBTlarning (PostgreSQL, MS SQL, Oracle, MySQL) farqlari nazariyada ko‘rsatilgan.</p>`,
`<h3>What a database is</h3><p>A <b>relational database</b> keeps data in <b>tables</b>. A row (record) is one object: a customer, an invoice, a journal entry. A column (field) is one property with a <b>data type</b>: INTEGER, REAL, TEXT, DATE.</p>
<h3>Keys</h3><ul><li>A <b>primary key</b> identifies a row uniquely: the invoice id, the account code.</li><li>A <b>foreign key</b> refers to the primary key of another table: <code>invoices.customer_id → customers.id</code>.</li></ul>
<h3>SQL</h3><p>SQL is the query language. Its parts: <b>DQL</b> (SELECT — reading), <b>DML</b> (INSERT, UPDATE, DELETE — changing data), <b>DDL</b> (CREATE, ALTER, DROP — structure), <b>TCL</b> (BEGIN, COMMIT, ROLLBACK — transactions), <b>DCL</b> (GRANT, REVOKE — permissions).</p>
<h3>The “Navo Trade” training database</h3><p>A trading company: <code>customers</code>, <code>products</code>, <code>invoices</code> + <code>invoice_lines</code> (sales), <code>payments</code>, <code>purchases</code>, <code>employees</code>, <code>departments</code>, <code>accounts</code> + <code>journal</code> (Dr/Cr entries), <code>budgets</code>, <code>fx_rates</code>. The engine is <b>SQLite</b>; differences in other DBMSs (PostgreSQL, MS SQL, Oracle, MySQL) are noted in the theory.</p>`),
t3('Таблица = строки × столбцы; PK — уникальный id строки, FK — ссылка на другую таблицу.', 'Jadval = qatorlar × ustunlar; PK — qatorning yagona id si, FK — boshqa jadvalga havola.', 'Table = rows × columns; PK is a row’s unique id, FK a link to another table.'));

Q('db', 'concepts')
  .mcq('1', ['Как называется одна строка таблицы?', ['Запись', 'Поле', 'Схема', 'Индекс'], 'Строка = запись (record), столбец = поле (field).'],
    ['Jadvalning bitta qatori qanday ataladi?', ['Yozuv', 'Maydon', 'Sxema', 'Indeks'], 'Qator = yozuv (record), ustun = maydon (field).'],
    ['What is one row of a table called?', ['A record', 'A field', 'A schema', 'An index'], 'Row = record, column = field.'])
  .mcq('1', ['Первичный ключ (PRIMARY KEY) — это…', ['столбец(ы), однозначно определяющий каждую строку', 'самый важный столбец для отчётов', 'ссылка на другую таблицу', 'пароль к базе'], 'PK уникален и не бывает NULL.'],
    ['Birlamchi kalit (PRIMARY KEY) — bu…', ['har bir qatorni bir ma’noda belgilovchi ustun(lar)', 'hisobotlar uchun eng muhim ustun', 'boshqa jadvalga havola', 'bazaning paroli'], 'PK yagona va NULL bo‘lmaydi.'],
    ['A primary key is…', ['the column(s) that identify each row uniquely', 'the most important column for reports', 'a link to another table', 'the database password'], 'A PK is unique and never NULL.'])
  .mcq('1', ['Столбец invoices.customer_id ссылается на customers.id. Это…', ['внешний ключ', 'первичный ключ', 'индекс', 'представление'], 'Внешний ключ связывает счёт с покупателем.'],
    ['invoices.customer_id ustuni customers.id ga havola qiladi. Bu…', ['tashqi kalit', 'birlamchi kalit', 'indeks', 'ko‘rinish'], 'Tashqi kalit hisobni xaridor bilan bog‘laydi.'],
    ['invoices.customer_id refers to customers.id. This is…', ['a foreign key', 'a primary key', 'an index', 'a view'], 'The foreign key links an invoice to its customer.'])
  .mcq('2', ['К какой части SQL относятся INSERT, UPDATE, DELETE?', ['DML', 'DDL', 'DCL', 'TCL'], 'DML — Data Manipulation Language, изменение данных.'],
    ['INSERT, UPDATE, DELETE SQLning qaysi qismiga kiradi?', ['DML', 'DDL', 'DCL', 'TCL'], 'DML — Data Manipulation Language, ma’lumotlarni o‘zgartirish.'],
    ['Which part of SQL do INSERT, UPDATE, DELETE belong to?', ['DML', 'DDL', 'DCL', 'TCL'], 'DML — Data Manipulation Language.'])
  .mcq('2', ['К какой части SQL относятся CREATE TABLE и ALTER TABLE?', ['DDL', 'DML', 'DQL', 'DCL'], 'DDL — Data Definition Language, структура базы.'],
    ['CREATE TABLE va ALTER TABLE SQLning qaysi qismiga kiradi?', ['DDL', 'DML', 'DQL', 'DCL'], 'DDL — Data Definition Language, baza tuzilmasi.'],
    ['Which part of SQL do CREATE TABLE and ALTER TABLE belong to?', ['DDL', 'DML', 'DQL', 'DCL'], 'DDL — Data Definition Language, the structure.'])
  .mcq('2', ['Связь «один покупатель — много счетов» реализуется так:', ['в invoices есть столбец customer_id', 'в customers есть столбцы invoice1, invoice2, …', 'обе таблицы объединяют в одну', 'создают индекс по customers.name'], 'Сторона «много» хранит внешний ключ на сторону «один».'],
    ['«Bitta xaridor — ko‘p hisoblar» bog‘lanishi qanday amalga oshiriladi?', ['invoices da customer_id ustuni bor', 'customers da invoice1, invoice2, … ustunlari bor', 'ikki jadval bittaga birlashtiriladi', 'customers.name bo‘yicha indeks yaratiladi'], '«Ko‘p» tomoni «bitta» tomoniga tashqi kalitni saqlaydi.'],
    ['A “one customer — many invoices” relationship is built by…', ['a customer_id column in invoices', 'columns invoice1, invoice2, … in customers', 'merging both tables into one', 'an index on customers.name'], 'The “many” side holds a foreign key to the “one” side.'])
  .mcq('3', ['Связь «многие ко многим» (счета ↔ товары) обычно реализуют через…', ['промежуточную таблицу (invoice_lines)', 'два внешних ключа в products', 'столбец со списком id через запятую', 'представление'], 'Таблица-связка хранит пары invoice_id + product_id и свои атрибуты (qty, price).'],
    ['«Ko‘pdan ko‘pga» bog‘lanish (hisoblar ↔ tovarlar) odatda nima orqali amalga oshiriladi?', ['oraliq jadval (invoice_lines)', 'products dagi ikki tashqi kalit', 'vergul bilan ajratilgan id ro‘yxati ustuni', 'ko‘rinish'], 'Bog‘lovchi jadval invoice_id + product_id juftlarini va o‘z atributlarini (qty, price) saqlaydi.'],
    ['A many-to-many relationship (invoices ↔ products) is usually built with…', ['a junction table (invoice_lines)', 'two foreign keys in products', 'a column with a comma-separated list of ids', 'a view'], 'The junction table holds invoice_id + product_id pairs and their own attributes (qty, price).']);
TFS('db', 'concepts', '12', [
  [false, ['SQL чувствителен к регистру ключевых слов: select и SELECT — разные команды.', 'Ключевые слова не зависят от регистра; заглавными их пишут для читаемости.'],
    ['SQL kalit so‘zlar registriga sezgir: select va SELECT — turli buyruqlar.', 'Kalit so‘zlar registrga bog‘liq emas; o‘qish oson bo‘lishi uchun katta harflar bilan yoziladi.'],
    ['SQL keywords are case-sensitive: select and SELECT are different commands.', 'Keywords are not case-sensitive; capitals are just for readability.']],
  [true, ['Первичный ключ не может содержать NULL.', 'PK обязан однозначно определять строку, поэтому NULL запрещён.'],
    ['Birlamchi kalitda NULL bo‘lishi mumkin emas.', 'PK qatorni bir ma’noda belgilashi kerak, shuning uchun NULL taqiqlangan.'],
    ['A primary key cannot contain NULL.', 'A PK must identify the row, so NULL is not allowed.']],
  [true, ['Порядок строк в таблице не гарантирован, пока нет ORDER BY.', 'Реляционная таблица — множество строк; порядок задаёт только ORDER BY.'],
    ['ORDER BY bo‘lmasa, jadvaldagi qatorlar tartibi kafolatlanmaydi.', 'Relyatsion jadval — qatorlar to‘plami; tartibni faqat ORDER BY belgilaydi.'],
    ['Row order in a table is not guaranteed without ORDER BY.', 'A relational table is a set of rows; only ORDER BY sets the order.']],
]);
SQS('db', 'explore', [
  ['12', t3('Выведите всю таблицу ' + c('departments') + ' (все столбцы).', c('departments') + ' jadvalini to‘liq chiqaring (barcha ustunlar).', 'Show the whole ' + c('departments') + ' table (all columns).'), 'SELECT * FROM departments;',
    t3('<code>*</code> — все столбцы в порядке их создания.', '<code>*</code> — yaratilish tartibidagi barcha ustunlar.', '<code>*</code> means all columns in their defined order.')],
  ['12', t3('Выведите весь план счетов: таблица ' + c('accounts') + '.', 'Butun hisobvaraqlar rejasini chiqaring: ' + c('accounts') + ' jadvali.', 'Show the whole chart of accounts: the ' + c('accounts') + ' table.'), 'SELECT * FROM accounts;', null],
  ['123', t3('Сколько строк в таблице ' + c('journal') + '? Один столбец с числом.', c('journal') + ' jadvalida nechta qator bor? Son bilan bitta ustun.', 'How many rows are in ' + c('journal') + '? One column with the number.'), 'SELECT COUNT(*) FROM journal;',
    t3('<code>COUNT(*)</code> считает строки.', '<code>COUNT(*)</code> qatorlarni sanaydi.', '<code>COUNT(*)</code> counts rows.')],
  ['234', t3('Посмотрите структуру таблицы ' + c('invoices') + ': в SQLite это ' + c('PRAGMA table_info(invoices)') + '.', c('invoices') + ' jadvali tuzilmasini ko‘ring: SQLite da bu ' + c('PRAGMA table_info(invoices)') + '.', 'Look at the structure of ' + c('invoices') + ': in SQLite it is ' + c('PRAGMA table_info(invoices)') + '.'), 'PRAGMA table_info(invoices);',
    t3('В PostgreSQL/MySQL то же даёт information_schema.columns, в MySQL ещё DESCRIBE invoices.', 'PostgreSQL/MySQL da xuddi shuni information_schema.columns beradi, MySQL da yana DESCRIBE invoices.', 'In PostgreSQL/MySQL use information_schema.columns; MySQL also has DESCRIBE invoices.')],
  ['34', t3('Выведите имена всех таблиц базы из системной таблицы ' + c('sqlite_master') + ' (столбец name, где type = \'table\').', 'Bazadagi barcha jadvallar nomini ' + c('sqlite_master') + ' tizim jadvalidan chiqaring (name ustuni, type = \'table\').', 'List all table names from the system table ' + c('sqlite_master') + ' (column name where type = \'table\').'), "SELECT name FROM sqlite_master WHERE type = 'table';", null],
]);
LS('db', [
  { k: 'explain', title: t3('Таблицы и связи', 'Jadvallar va bog‘lanishlar', 'Tables and links'), html: t3('<p>Покупатель хранится один раз в <code>customers</code>. Каждый счёт в <code>invoices</code> лишь ссылается на него по <code>customer_id</code>. Так нет дублей, а данные собираются запросом через JOIN.</p>', '<p>Xaridor <code>customers</code> da bir marta saqlanadi. <code>invoices</code> dagi har bir hisob unga faqat <code>customer_id</code> orqali havola qiladi. Shunday qilib takrorlar yo‘q, ma’lumotlar esa JOIN orqali yig‘iladi.</p>', '<p>A customer is stored once in <code>customers</code>. Each invoice in <code>invoices</code> only refers to it by <code>customer_id</code>. No duplicates; the data is put together with a JOIN.</p>') },
  { k: 'example', title: t3('Первый запрос', 'Birinchi so‘rov', 'Your first query'), html: t3('<pre>SELECT * FROM customers;</pre><p>Откройте вкладку «SQL» и выполните его. Затем замените <code>*</code> на <code>name, city</code>.</p>', '<pre>SELECT * FROM customers;</pre><p>«SQL» bo‘limini oching va uni bajaring. Keyin <code>*</code> ni <code>name, city</code> ga almashtiring.</p>', '<pre>SELECT * FROM customers;</pre><p>Open the “SQL” tab and run it. Then replace <code>*</code> with <code>name, city</code>.</p>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Хранить список id в одном столбце через запятую.', 'Bitta ustunda id lar ro‘yxatini vergul bilan saqlash.', 'Storing a list of ids in one column separated by commas.'), t3('Ждать определённого порядка строк без ORDER BY.', 'ORDER BY siz qatorlarning ma’lum tartibini kutish.', 'Expecting a row order without ORDER BY.')] },
  { k: 'tip', html: t3('Сначала изучите схему (кнопка «Таблицы» во вкладке SQL), потом пишите запрос.', 'Avval sxemani o‘rganing (SQL bo‘limidagi «Jadvallar» tugmasi), keyin so‘rov yozing.', 'Study the schema first (the “Tables” button in the SQL tab), then write the query.') },
], [
  { q: t3('Внешний ключ — это…', 'Tashqi kalit — bu…', 'A foreign key is…'), o: [t3('ссылка на PK другой таблицы', 'boshqa jadval PK siga havola', 'a reference to another table’s PK'), t3('уникальный id строки', 'qatorning yagona id si', 'a row’s unique id'), t3('пароль', 'parol', 'a password')], a: 0, ex: t3('FK связывает таблицы.', 'FK jadvallarni bog‘laydi.', 'A FK links tables.') },
]);
GL('db', [
  ['Primary key', t3('Первичный ключ', 'Birlamchi kalit', 'Primary key'), t3('Уникальный идентификатор строки, не NULL.', 'Qatorning yagona identifikatori, NULL emas.', 'A unique, non-NULL row identifier.')],
  ['Foreign key', t3('Внешний ключ', 'Tashqi kalit', 'Foreign key'), t3('Столбец, ссылающийся на PK другой таблицы.', 'Boshqa jadval PK siga havola qiluvchi ustun.', 'A column referring to another table’s PK.')],
  ['Schema', t3('Схема', 'Sxema', 'Schema'), t3('Описание таблиц, столбцов, типов и связей.', 'Jadvallar, ustunlar, turlar va bog‘lanishlar tavsifi.', 'The description of tables, columns, types and links.')],
  ['DBMS', t3('СУБД', 'MBBT', 'DBMS'), t3('Система управления базами данных: SQLite, PostgreSQL, MS SQL, Oracle, MySQL.', 'Ma’lumotlar bazasini boshqarish tizimi: SQLite, PostgreSQL, MS SQL, Oracle, MySQL.', 'Database management system: SQLite, PostgreSQL, MS SQL, Oracle, MySQL.')],
]);

/* ============================ select ============================ */
TH('select', t3(
`<h3>SELECT … FROM</h3><pre>SELECT name, price FROM products;</pre><p>Перечислите нужные столбцы через запятую. <code>*</code> — все столбцы (удобно для просмотра, но в отчётах лучше называть столбцы явно).</p>
<h3>Вычисления и псевдонимы</h3><pre>SELECT name, price - cost AS margin,
       ROUND((price - cost) * 100.0 / price, 1) AS margin_pct
FROM products;</pre><p><code>AS</code> даёт столбцу имя (псевдоним). Арифметика: <code>+ - * /</code>. Внимание: в SQLite и MS SQL <b>целое / целое = целое</b> (7/2 = 3), поэтому умножаем на <code>100.0</code>.</p>
<h3>Строки</h3><p>Строковые значения — в <b>одинарных</b> кавычках: <code>'Tashkent'</code>. Склейка строк — <code>||</code> (в MS SQL <code>+</code>, в MySQL <code>CONCAT()</code>).</p>`,
`<h3>SELECT … FROM</h3><pre>SELECT name, price FROM products;</pre><p>Kerakli ustunlarni vergul bilan sanab o‘ting. <code>*</code> — barcha ustunlar (ko‘rish uchun qulay, lekin hisobotlarda ustunlarni aniq nomlagan ma’qul).</p>
<h3>Hisoblashlar va taxalluslar</h3><pre>SELECT name, price - cost AS margin,
       ROUND((price - cost) * 100.0 / price, 1) AS margin_pct
FROM products;</pre><p><code>AS</code> ustunga nom (taxallus) beradi. Arifmetika: <code>+ - * /</code>. Diqqat: SQLite va MS SQL da <b>butun / butun = butun</b> (7/2 = 3), shuning uchun <code>100.0</code> ga ko‘paytiramiz.</p>
<h3>Satrlar</h3><p>Satr qiymatlari <b>bittalik</b> qo‘shtirnoqda: <code>'Tashkent'</code>. Satrlarni ulash — <code>||</code> (MS SQL da <code>+</code>, MySQL da <code>CONCAT()</code>).</p>`,
`<h3>SELECT … FROM</h3><pre>SELECT name, price FROM products;</pre><p>List the columns you need, separated by commas. <code>*</code> means all columns (handy for a look, but name columns explicitly in reports).</p>
<h3>Calculations and aliases</h3><pre>SELECT name, price - cost AS margin,
       ROUND((price - cost) * 100.0 / price, 1) AS margin_pct
FROM products;</pre><p><code>AS</code> names a column (an alias). Arithmetic: <code>+ - * /</code>. Careful: in SQLite and MS SQL <b>integer / integer = integer</b> (7/2 = 3), so multiply by <code>100.0</code>.</p>
<h3>Strings</h3><p>String values go in <b>single</b> quotes: <code>'Tashkent'</code>. Concatenation is <code>||</code> (MS SQL uses <code>+</code>, MySQL <code>CONCAT()</code>).</p>`),
t3('SELECT столбцы FROM таблица; AS — псевдоним; 7/2 = 3, пишите 7.0/2.', 'SELECT ustunlar FROM jadval; AS — taxallus; 7/2 = 3, 7.0/2 deb yozing.', 'SELECT columns FROM table; AS is an alias; 7/2 = 3, write 7.0/2.'));

Q('select', 'syntax')
  .mcq('1', ['Какой запрос выводит название и цену всех товаров?', ['SELECT name, price FROM products;', 'SELECT products FROM name, price;', 'GET name, price FROM products;', 'SELECT name AND price FROM products;'], 'Столбцы через запятую после SELECT, таблица после FROM.'],
    ['Qaysi so‘rov barcha tovarlarning nomi va narxini chiqaradi?', ['SELECT name, price FROM products;', 'SELECT products FROM name, price;', 'GET name, price FROM products;', 'SELECT name AND price FROM products;'], 'Ustunlar SELECT dan keyin vergul bilan, jadval FROM dan keyin.'],
    ['Which query shows the name and price of all products?', ['SELECT name, price FROM products;', 'SELECT products FROM name, price;', 'GET name, price FROM products;', 'SELECT name AND price FROM products;'], 'Columns after SELECT separated by commas, the table after FROM.'])
  .mcq('1', ['Что делает AS в SELECT price * qty AS amount?', ['даёт вычисленному столбцу имя amount', 'фильтрует строки', 'создаёт новый столбец в таблице', 'сортирует по amount'], 'Псевдоним существует только в результате запроса.'],
    ['SELECT price * qty AS amount da AS nima qiladi?', ['hisoblangan ustunga amount nomini beradi', 'qatorlarni filtrlaydi', 'jadvalda yangi ustun yaratadi', 'amount bo‘yicha saralaydi'], 'Taxallus faqat so‘rov natijasida mavjud.'],
    ['What does AS do in SELECT price * qty AS amount?', ['names the calculated column amount', 'filters rows', 'adds a column to the table', 'sorts by amount'], 'An alias exists only in the query result.'])
  .mcq('2', ['Чему равно SELECT 7 / 2; в SQLite?', ['3', '3.5', '4', 'ошибка'], 'Целочисленное деление. Для 3.5 пишите 7.0 / 2 или CAST(7 AS REAL) / 2.'],
    ['SQLite da SELECT 7 / 2; nimaga teng?', ['3', '3.5', '4', 'xato'], 'Butun sonli bo‘lish. 3.5 uchun 7.0 / 2 yoki CAST(7 AS REAL) / 2 yozing.'],
    ['What does SELECT 7 / 2; return in SQLite?', ['3', '3.5', '4', 'an error'], 'Integer division. For 3.5 write 7.0 / 2 or CAST(7 AS REAL) / 2.'])
  .mcq('2', ['Как правильно записать строковое значение в SQL?', ["'Tashkent'", '"Tashkent" (только так)', 'Tashkent', '[Tashkent]'], 'По стандарту строки — в одинарных кавычках; двойные — для имён (идентификаторов).'],
    ['SQL da satr qiymati qanday to‘g‘ri yoziladi?', ["'Tashkent'", '"Tashkent" (faqat shunday)', 'Tashkent', '[Tashkent]'], 'Standart bo‘yicha satrlar bittalik qo‘shtirnoqda; qo‘shaloq — nomlar (identifikatorlar) uchun.'],
    ['How do you write a string value in SQL?', ["'Tashkent'", '"Tashkent" (only this way)', 'Tashkent', '[Tashkent]'], 'By the standard strings use single quotes; double quotes are for identifiers.'])
  .mcq('3', ['Какой оператор склеивает строки в SQLite, PostgreSQL и Oracle?', ['||', '+', '&', '.'], '|| — стандарт; в MS SQL используют +, в MySQL — CONCAT().'],
    ['SQLite, PostgreSQL va Oracle da qaysi operator satrlarni ulaydi?', ['||', '+', '&', '.'], '|| — standart; MS SQL da +, MySQL da CONCAT() ishlatiladi.'],
    ['Which operator concatenates strings in SQLite, PostgreSQL and Oracle?', ['||', '+', '&', '.'], '|| is standard; MS SQL uses +, MySQL CONCAT().']);
TFS('select', 'syntax', '12', [
  [true, ['Псевдоним столбца (AS) не меняет таблицу, он действует только в результате запроса.', 'Таблица остаётся прежней.'], ['Ustun taxallusi (AS) jadvalni o‘zgartirmaydi, u faqat so‘rov natijasida amal qiladi.', 'Jadval o‘zgarmaydi.'], ['A column alias (AS) does not change the table; it only applies to the query result.', 'The table stays the same.']],
  [false, ['SELECT * всегда лучше перечисления столбцов.', 'В отчётах и программах * опасен: добавят столбец — и результат изменится. Называйте столбцы.'], ['SELECT * har doim ustunlarni sanab o‘tishdan yaxshiroq.', 'Hisobot va dasturlarda * xavfli: ustun qo‘shilsa natija o‘zgaradi. Ustunlarni nomlang.'], ['SELECT * is always better than listing columns.', 'In reports and code * is risky: add a column and the result changes. Name the columns.']],
]);
SQS('select', 'columns', [
  ['12', t3('Выведите название (' + c('name') + ') и цену (' + c('price') + ') всех товаров.', 'Barcha tovarlarning nomi (' + c('name') + ') va narxini (' + c('price') + ') chiqaring.', 'Show the name (' + c('name') + ') and price (' + c('price') + ') of all products.'), 'SELECT name, price FROM products;', null],
  ['12', t3('Выведите ФИО, должность и оклад всех сотрудников.', 'Barcha xodimlarning F.I.Sh., lavozimi va maoshini chiqaring.', 'Show the full name, position and salary of every employee.'), 'SELECT full_name, position, salary FROM employees;', null],
  ['12', t3('Для каждого товара выведите название и наценку в тыс. сум: ' + c('price - cost') + ' (псевдоним margin).', 'Har bir tovar uchun nomi va ustamasini chiqaring: ' + c('price - cost') + ' (taxallus margin).', 'For each product show its name and margin: ' + c('price - cost') + ' (alias margin).'), 'SELECT name, price - cost AS margin FROM products;', null],
  ['23', t3('Для каждого товара: название и рентабельность продаж в % с одним знаком: ' + c('(price − cost) × 100 / price') + '.', 'Har bir tovar uchun: nomi va sotuv rentabelligi % da, bitta kasr bilan: ' + c('(price − cost) × 100 / price') + '.', 'For each product: name and margin % to one decimal: ' + c('(price − cost) × 100 / price') + '.'), 'SELECT name, ROUND((price - cost) * 100.0 / price, 1) AS margin_pct FROM products;',
    t3('ROUND(x, 1) округляет до одного знака; 100.0 спасает от целочисленного деления.', 'ROUND(x, 1) bitta kasrgacha yaxlitlaydi; 100.0 butun sonli bo‘lishdan saqlaydi.', 'ROUND(x, 1) rounds to one decimal; 100.0 avoids integer division.')],
  ['23', t3('Годовой фонд оплаты труда по каждому сотруднику: ФИО и ' + c('salary * 12') + ' (псевдоним annual).', 'Har bir xodim bo‘yicha yillik ish haqi fondi: F.I.Sh. va ' + c('salary * 12') + ' (taxallus annual).', 'Annual pay per employee: full name and ' + c('salary * 12') + ' (alias annual).'), 'SELECT full_name, salary * 12 AS annual FROM employees;', null],
  ['234', t3('Выведите строку вида «Laptop Artel 15 (Electronics)» для каждого товара — одним столбцом.', 'Har bir tovar uchun «Laptop Artel 15 (Electronics)» ko‘rinishidagi satrni bitta ustunda chiqaring.', 'Output a string like “Laptop Artel 15 (Electronics)” for each product, as one column.'), "SELECT name || ' (' || category || ')' FROM products;",
    t3('Склейка строк — оператор ||.', 'Satrlarni ulash — || operatori.', 'Concatenation is the || operator.')],
  ['34', t3('По каждой строке счетов (' + c('invoice_lines') + ') выведите id, сумму строки ' + c('qty * price') + ' и НДС 12% сверху с округлением до 2 знаков.', 'Hisob qatorlari (' + c('invoice_lines') + ') bo‘yicha id, qator summasi ' + c('qty * price') + ' va ustiga 12% QQS ni 2 kasrgacha yaxlitlab chiqaring.', 'For each invoice line (' + c('invoice_lines') + ') show id, the line amount ' + c('qty * price') + ' and 12% VAT on top rounded to 2 decimals.'), 'SELECT id, qty * price AS amount, ROUND(qty * price * 0.12, 2) AS vat FROM invoice_lines;', null],
]);
GN('select', '234', 'fx convert', (r) => {
  const cur = r.pick(['USD', 'EUR']), d = r.pick(['2025-03-01', '2025-06-01', '2025-09-01', '2025-12-01', '2026-02-01']);
  return { k: 'sql', q: t3('Цены товаров в тыс. сум. Переведите их в ' + cur + ' по курсу на ' + d + ' (возьмите курс подзапросом из ' + c('fx_rates') + '): выведите name и цену в ' + cur + ' = ' + c('price * 1000 / курс') + ', округлив до 2 знаков.',
    'Tovar narxlari ming so‘mda. Ularni ' + d + ' kursi bo‘yicha ' + cur + ' ga o‘tkazing (kursni ' + c('fx_rates') + ' dan ichki so‘rov bilan oling): name va ' + cur + ' dagi narx = ' + c('price * 1000 / kurs') + ' ni 2 kasrgacha yaxlitlab chiqaring.',
    'Product prices are in thousand sum. Convert them to ' + cur + ' at the rate on ' + d + ' (take the rate from ' + c('fx_rates') + ' with a subquery): show name and the ' + cur + ' price = ' + c('price * 1000 / rate') + ', rounded to 2 decimals.'),
    sol: "SELECT name, ROUND(price * 1000 / (SELECT rate FROM fx_rates WHERE currency = '" + cur + "' AND rate_date = '" + d + "'), 2) AS price_" + cur.toLowerCase() + ' FROM products;',
    ex: t3('Скалярный подзапрос возвращает одно число — его можно использовать в выражении.', 'Skalyar ichki so‘rov bitta son qaytaradi — uni ifodada ishlatish mumkin.', 'A scalar subquery returns one value, so it can be used in an expression.') };
});
LS('select', [
  { k: 'explain', title: t3('Что возвращает SELECT', 'SELECT nima qaytaradi', 'What SELECT returns'), html: t3('<p>Результат запроса — тоже таблица: столбцы, которые вы назвали, и все строки источника (пока нет WHERE).</p>', '<p>So‘rov natijasi ham jadval: siz nomlagan ustunlar va manbaning barcha qatorlari (WHERE bo‘lmaguncha).</p>', '<p>A query’s result is also a table: the columns you named and every source row (until you add WHERE).</p>') },
  { k: 'example', title: t3('Наценка по товарам', 'Tovarlar bo‘yicha ustama', 'Product margin'), html: t3('<pre>SELECT name,\n       price - cost AS margin,\n       ROUND((price - cost) * 100.0 / price, 1) AS pct\nFROM products;</pre>', '<pre>SELECT name,\n       price - cost AS margin,\n       ROUND((price - cost) * 100.0 / price, 1) AS pct\nFROM products;</pre>', '<pre>SELECT name,\n       price - cost AS margin,\n       ROUND((price - cost) * 100.0 / price, 1) AS pct\nFROM products;</pre>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Запятая после последнего столбца перед FROM.', 'FROM oldidan oxirgi ustundan keyin vergul.', 'A comma after the last column before FROM.'), t3('Целочисленное деление: 1/3 = 0.', 'Butun sonli bo‘lish: 1/3 = 0.', 'Integer division: 1/3 = 0.'), t3('Двойные кавычки для строк.', 'Satrlar uchun qo‘shaloq qo‘shtirnoq.', 'Double quotes for strings.')] },
  { k: 'tip', html: t3('Пишите каждый столбец с новой строки — так проще найти лишнюю запятую.', 'Har bir ustunni yangi qatordan yozing — ortiqcha vergulni topish oson.', 'Put each column on its own line, so a stray comma is easy to spot.') },
], [
  { q: t3('SELECT 1 / 4 в SQLite вернёт…', 'SQLite da SELECT 1 / 4 nima qaytaradi…', 'SELECT 1 / 4 in SQLite returns…'), o: ['0', '0.25', '1'], a: 0, ex: t3('Целое / целое = целое.', 'Butun / butun = butun.', 'Integer / integer = integer.') },
]);
FM('select', [[t3('Шаблон SELECT', 'SELECT shabloni', 'SELECT template'), 'SELECT col1, expr AS alias FROM table;']]);
GL('select', [
  ['Alias', t3('Псевдоним (AS)', 'Taxallus (AS)', 'Alias (AS)'), t3('Временное имя столбца или таблицы в запросе.', 'So‘rovdagi ustun yoki jadvalning vaqtinchalik nomi.', 'A temporary name for a column or table in a query.')],
  ['Expression', t3('Выражение', 'Ifoda', 'Expression'), t3('Вычисление из столбцов, чисел и функций: price * qty.', 'Ustunlar, sonlar va funksiyalardan hisoblash: price * qty.', 'A calculation from columns, numbers and functions: price * qty.')],
]);

/* ============================ where ============================ */
TH('where', t3(
`<h3>WHERE</h3><pre>SELECT * FROM invoices WHERE status = 'open';</pre><p>Оставляет строки, для которых условие истинно. Операторы: <code>= &lt;&gt; != &lt; &gt; &lt;= &gt;=</code>.</p>
<h3>Логика</h3><p><code>AND</code>, <code>OR</code>, <code>NOT</code>. AND выполняется раньше OR — ставьте скобки: <code>WHERE (city = 'Tashkent' OR city = 'Samarkand') AND segment = 'retail'</code>.</p>
<h3>Удобные операторы</h3><ul><li><code>BETWEEN a AND b</code> — включая границы.</li><li><code>IN ('open','partial')</code> — из списка.</li><li><code>LIKE 'A%'</code> — по шаблону: <code>%</code> любая строка, <code>_</code> один символ. В SQLite LIKE не различает регистр латиницы.</li><li><code>IS NULL</code> / <code>IS NOT NULL</code> — проверка на пустое значение. <code>= NULL</code> <b>никогда</b> не истинно!</li></ul>
<h3>Даты</h3><p>В учебной базе даты — текст ГГГГ-ММ-ДД, поэтому их можно сравнивать как строки: <code>inv_date BETWEEN '2025-01-01' AND '2025-03-31'</code>.</p>`,
`<h3>WHERE</h3><pre>SELECT * FROM invoices WHERE status = 'open';</pre><p>Shart rost bo‘lgan qatorlarni qoldiradi. Operatorlar: <code>= &lt;&gt; != &lt; &gt; &lt;= &gt;=</code>.</p>
<h3>Mantiq</h3><p><code>AND</code>, <code>OR</code>, <code>NOT</code>. AND OR dan oldin bajariladi — qavs qo‘ying: <code>WHERE (city = 'Tashkent' OR city = 'Samarkand') AND segment = 'retail'</code>.</p>
<h3>Qulay operatorlar</h3><ul><li><code>BETWEEN a AND b</code> — chegaralar bilan birga.</li><li><code>IN ('open','partial')</code> — ro‘yxatdan.</li><li><code>LIKE 'A%'</code> — shablon bo‘yicha: <code>%</code> istalgan satr, <code>_</code> bitta belgi. SQLite da LIKE lotin registrini farqlamaydi.</li><li><code>IS NULL</code> / <code>IS NOT NULL</code> — bo‘sh qiymatni tekshirish. <code>= NULL</code> <b>hech qachon</b> rost emas!</li></ul>
<h3>Sanalar</h3><p>O‘quv bazasida sanalar YYYY-OO-KK matni, shuning uchun ularni satr sifatida solishtirish mumkin: <code>inv_date BETWEEN '2025-01-01' AND '2025-03-31'</code>.</p>`,
`<h3>WHERE</h3><pre>SELECT * FROM invoices WHERE status = 'open';</pre><p>Keeps the rows for which the condition is true. Operators: <code>= &lt;&gt; != &lt; &gt; &lt;= &gt;=</code>.</p>
<h3>Logic</h3><p><code>AND</code>, <code>OR</code>, <code>NOT</code>. AND binds before OR — use brackets: <code>WHERE (city = 'Tashkent' OR city = 'Samarkand') AND segment = 'retail'</code>.</p>
<h3>Handy operators</h3><ul><li><code>BETWEEN a AND b</code> — bounds included.</li><li><code>IN ('open','partial')</code> — from a list.</li><li><code>LIKE 'A%'</code> — pattern: <code>%</code> any string, <code>_</code> one character. In SQLite LIKE ignores the case of Latin letters.</li><li><code>IS NULL</code> / <code>IS NOT NULL</code> — test for a missing value. <code>= NULL</code> is <b>never</b> true!</li></ul>
<h3>Dates</h3><p>Dates in the training database are text YYYY-MM-DD, so they compare as strings: <code>inv_date BETWEEN '2025-01-01' AND '2025-03-31'</code>.</p>`),
t3('WHERE фильтрует строки; AND раньше OR; NULL проверяют только IS NULL.', 'WHERE qatorlarni filtrlaydi; AND OR dan oldin; NULL faqat IS NULL bilan tekshiriladi.', 'WHERE filters rows; AND before OR; test NULL only with IS NULL.'));

Q('where', 'operators')
  .mcq('1', ['Как выбрать товары категории Furniture?', ["SELECT * FROM products WHERE category = 'Furniture';", "SELECT * FROM products IF category = 'Furniture';", "SELECT * WHERE category = 'Furniture' FROM products;", "SELECT * FROM products HAVING 'Furniture';"], 'WHERE идёт после FROM.'],
    ['Furniture toifasidagi tovarlar qanday tanlanadi?', ["SELECT * FROM products WHERE category = 'Furniture';", "SELECT * FROM products IF category = 'Furniture';", "SELECT * WHERE category = 'Furniture' FROM products;", "SELECT * FROM products HAVING 'Furniture';"], 'WHERE FROM dan keyin keladi.'],
    ['How do you select products in the Furniture category?', ["SELECT * FROM products WHERE category = 'Furniture';", "SELECT * FROM products IF category = 'Furniture';", "SELECT * WHERE category = 'Furniture' FROM products;", "SELECT * FROM products HAVING 'Furniture';"], 'WHERE comes after FROM.'])
  .mcq('2', ["Что вернёт WHERE city = NULL?", ['ни одной строки', 'строки, где city пустой', 'все строки', 'ошибку синтаксиса'], 'Сравнение с NULL даёт UNKNOWN, а не TRUE. Нужно IS NULL.'],
    ["WHERE city = NULL nima qaytaradi?", ['birorta ham qator yo‘q', 'city bo‘sh bo‘lgan qatorlar', 'barcha qatorlar', 'sintaksis xatosi'], 'NULL bilan solishtirish TRUE emas, UNKNOWN beradi. IS NULL kerak.'],
    ["What does WHERE city = NULL return?", ['no rows', 'rows where city is empty', 'all rows', 'a syntax error'], 'Comparing with NULL gives UNKNOWN, not TRUE. Use IS NULL.'])
  .mcq('2', ["Шаблон LIKE '_a%' находит строки, у которых…", ['вторая буква a', 'первая буква a', 'ровно две буквы', 'a в конце'], '_ — ровно один любой символ, % — любая последовательность.'],
    ["LIKE '_a%' shabloni qaysi satrlarni topadi…", ['ikkinchi harfi a', 'birinchi harfi a', 'roppa-rosa ikki harf', 'oxirida a'], '_ — istalgan bitta belgi, % — istalgan ketma-ketlik.'],
    ["The pattern LIKE '_a%' matches strings whose…", ['second letter is a', 'first letter is a', 'length is two', 'last letter is a'], '_ is exactly one character, % any sequence.'])
  .mcq('2', ["BETWEEN 100 AND 200 включает…", ['и 100, и 200', 'только числа строго между ними', '100, но не 200', '200, но не 100'], 'BETWEEN включает обе границы.'],
    ["BETWEEN 100 AND 200 nimani o‘z ichiga oladi…", ['100 ni ham, 200 ni ham', 'faqat ular orasidagi sonlarni', '100 ni, lekin 200 ni emas', '200 ni, lekin 100 ni emas'], 'BETWEEN ikkala chegarani ham o‘z ichiga oladi.'],
    ["BETWEEN 100 AND 200 includes…", ['both 100 and 200', 'only numbers strictly between', '100 but not 200', '200 but not 100'], 'BETWEEN includes both bounds.'])
  .mcq('3', ["WHERE a = 1 OR b = 2 AND c = 3 выполняется как…", ['a = 1 OR (b = 2 AND c = 3)', '(a = 1 OR b = 2) AND c = 3', 'слева направо по очереди', 'ошибка'], 'AND имеет приоритет выше, чем OR.'],
    ["WHERE a = 1 OR b = 2 AND c = 3 qanday bajariladi…", ['a = 1 OR (b = 2 AND c = 3)', '(a = 1 OR b = 2) AND c = 3', 'chapdan o‘ngga navbat bilan', 'xato'], 'AND ning ustuvorligi OR dan yuqori.'],
    ["WHERE a = 1 OR b = 2 AND c = 3 is evaluated as…", ['a = 1 OR (b = 2 AND c = 3)', '(a = 1 OR b = 2) AND c = 3', 'left to right in turn', 'an error'], 'AND has higher precedence than OR.'])
  .mcq('3', ["NOT IN (1, 2, NULL) для значения 5 даёт…", ['UNKNOWN — строка не попадёт в результат', 'TRUE', 'FALSE', 'ошибку'], '5 <> NULL — UNKNOWN, поэтому весь NOT IN не TRUE. Классическая ловушка с NULL.'],
    ["5 qiymati uchun NOT IN (1, 2, NULL) nima beradi…", ['UNKNOWN — qator natijaga tushmaydi', 'TRUE', 'FALSE', 'xato'], '5 <> NULL — UNKNOWN, shuning uchun butun NOT IN TRUE emas. NULL bilan klassik tuzoq.'],
    ["For the value 5, NOT IN (1, 2, NULL) gives…", ['UNKNOWN — the row is not returned', 'TRUE', 'FALSE', 'an error'], '5 <> NULL is UNKNOWN, so NOT IN is not TRUE. A classic NULL trap.']);
TFS('where', 'operators', '12', [
  [true, ["Условие IN ('open', 'partial') равносильно status = 'open' OR status = 'partial'.", 'IN — короткая запись нескольких OR.'], ["IN ('open', 'partial') sharti status = 'open' OR status = 'partial' ga teng.", 'IN — bir nechta OR ning qisqa yozuvi.'], ["IN ('open', 'partial') is the same as status = 'open' OR status = 'partial'.", 'IN is a short form of several ORs.']],
  [false, ['В WHERE можно использовать псевдоним, заданный в SELECT этого же запроса (в стандартном SQL).', 'WHERE выполняется до SELECT, псевдонима ещё нет. (SQLite это прощает, другие СУБД — нет.)'], ['Standart SQL da WHERE da shu so‘rovning SELECT idagi taxallusni ishlatish mumkin.', 'WHERE SELECT dan oldin bajariladi, taxallus hali yo‘q. (SQLite buni kechiradi, boshqa MBBTlar — yo‘q.)'], ['In standard SQL, WHERE can use an alias defined in the same query’s SELECT.', 'WHERE runs before SELECT, so the alias does not exist yet. (SQLite forgives it, other DBMSs do not.)']],
]);
SQS('where', 'filter', [
  ['12', t3('Выведите все счета (' + c('invoices') + ') со статусом ' + c("'open'") + '.', 'Holati ' + c("'open'") + ' bo‘lgan barcha hisoblarni (' + c('invoices') + ') chiqaring.', 'Show all invoices with status ' + c("'open'") + '.'), "SELECT * FROM invoices WHERE status = 'open';", null],
  ['12', t3('Товары дороже 2 000: название и цена.', '2 000 dan qimmat tovarlar: nomi va narxi.', 'Products priced above 2,000: name and price.'), 'SELECT name, price FROM products WHERE price > 2000;', null],
  ['12', t3('Сотрудники отдела Finance (' + c('dept_id = 2') + '): ФИО и оклад.', 'Finance bo‘limi (' + c('dept_id = 2') + ') xodimlari: F.I.Sh. va maosh.', 'Employees of the Finance department (' + c('dept_id = 2') + '): full name and salary.'), 'SELECT full_name, salary FROM employees WHERE dept_id = 2;', null],
  ['123', t3('Покупатели из Ташкента сегмента corporate: все столбцы.', 'Toshkentdagi corporate segment xaridorlari: barcha ustunlar.', 'Customers in Tashkent in the corporate segment: all columns.'), "SELECT * FROM customers WHERE city = 'Tashkent' AND segment = 'corporate';", null],
  ['23', t3('Счета, выставленные в I квартале 2025 года (с 1 января по 31 марта включительно): id и дата.', '2025 yil I choragida (1 yanvardan 31 martgacha) yozilgan hisoblar: id va sana.', 'Invoices dated in Q1 2025 (1 January to 31 March inclusive): id and date.'), "SELECT id, inv_date FROM invoices WHERE inv_date BETWEEN '2025-01-01' AND '2025-03-31';", null],
  ['23', t3('Счета со статусом open или partial: id, customer_id, status. Используйте IN.', 'open yoki partial holatidagi hisoblar: id, customer_id, status. IN dan foydalaning.', 'Invoices with status open or partial: id, customer_id, status. Use IN.'), "SELECT id, customer_id, status FROM invoices WHERE status IN ('open', 'partial');", null],
  ['23', t3('Покупатели, у которых не указан город: id и name.', 'Shahri ko‘rsatilmagan xaridorlar: id va name.', 'Customers with no city: id and name.'), 'SELECT id, name FROM customers WHERE city IS NULL;',
    t3('Пустое значение проверяют только IS NULL.', 'Bo‘sh qiymat faqat IS NULL bilan tekshiriladi.', 'A missing value is tested only with IS NULL.')],
  ['23', t3('Товары, в названии которых есть слово «Office»: название и категория.', 'Nomida «Office» so‘zi bor tovarlar: nomi va toifasi.', 'Products whose name contains “Office”: name and category.'), "SELECT name, category FROM products WHERE name LIKE '%Office%';", null],
  ['34', t3('Проводки по дебету счёта 9420 (административные расходы) за 2025 год на сумму больше 100 000: дата, сумма, основание.', '2025 yil uchun 9420 hisobvarag‘i debeti bo‘yicha 100 000 dan ortiq yozuvlar: sana, summa, asos.', 'Entries debiting account 9420 (admin expenses) in 2025 for more than 100,000: date, amount, description.'), "SELECT entry_date, amount, doc FROM journal WHERE debit = '9420' AND entry_date BETWEEN '2025-01-01' AND '2025-12-31' AND amount > 100000;", null],
  ['34', t3('Сотрудники, принятые до 2021 года и с окладом не ниже 5 000, но не руководитель компании (у него ' + c('manager_id') + ' IS NULL): ФИО, дата приёма, оклад.', '2021 yilgacha ishga olingan, maoshi 5 000 dan kam bo‘lmagan, lekin kompaniya rahbari bo‘lmagan (' + c('manager_id') + ' IS NULL) xodimlar: F.I.Sh., qabul sanasi, maosh.', 'Employees hired before 2021 with salary of at least 5,000, excluding the CEO (' + c('manager_id') + ' IS NULL): full name, hire date, salary.'), "SELECT full_name, hire_date, salary FROM employees WHERE hire_date < '2021-01-01' AND salary >= 5000 AND manager_id IS NOT NULL;", null],
]);
GN('where', '1234', 'price range', (r) => {
  const lo = r.pick([100, 200, 500, 1000, 1500]), hi = lo + r.pick([1000, 2000, 3000, 5000]);
  return { k: 'sql', q: t3('Товары с ценой от ' + lo + ' до ' + hi + ' включительно: название и цена.', 'Narxi ' + lo + ' dan ' + hi + ' gacha (ikkalasi ham kiradi) bo‘lgan tovarlar: nomi va narxi.', 'Products priced from ' + lo + ' to ' + hi + ' inclusive: name and price.'),
    sol: 'SELECT name, price FROM products WHERE price BETWEEN ' + lo + ' AND ' + hi + ';', ex: t3('BETWEEN включает границы.', 'BETWEEN chegaralarni o‘z ichiga oladi.', 'BETWEEN includes the bounds.') };
});
GN('where', '234', 'customer city', (r) => {
  const city = r.pick(['Tashkent', 'Samarkand', 'Bukhara', 'Fergana', 'Navoi', 'Andijan', 'Chirchiq']);
  return { k: 'sql', q: t3('Покупатели из города ' + city + ' с кредитным лимитом больше 40 000: name, segment, credit_limit.', city + ' shahridan kredit limiti 40 000 dan ortiq xaridorlar: name, segment, credit_limit.', 'Customers from ' + city + ' with a credit limit above 40,000: name, segment, credit_limit.'),
    sol: "SELECT name, segment, credit_limit FROM customers WHERE city = '" + city + "' AND credit_limit > 40000;", ex: null };
});
LS('where', [
  { k: 'explain', title: t3('Фильтр как в Excel', 'Excel dagidek filtr', 'A filter like in Excel'), html: t3('<p>WHERE — это автофильтр: строки, не прошедшие условие, просто не попадают в результат. Таблица не меняется.</p>', '<p>WHERE — avtofiltr: shartdan o‘tmagan qatorlar natijaga tushmaydi. Jadval o‘zgarmaydi.</p>', '<p>WHERE is an autofilter: rows that fail the condition are left out. The table does not change.</p>') },
  { k: 'example', title: t3('Просроченные к оплате', 'Muddati o‘tgan to‘lovlar', 'Overdue invoices'), html: t3("<pre>SELECT id, customer_id, due_date\nFROM invoices\nWHERE status IN ('open', 'partial')\n  AND due_date &lt; '2026-03-31';</pre>", "<pre>SELECT id, customer_id, due_date\nFROM invoices\nWHERE status IN ('open', 'partial')\n  AND due_date &lt; '2026-03-31';</pre>", "<pre>SELECT id, customer_id, due_date\nFROM invoices\nWHERE status IN ('open', 'partial')\n  AND due_date &lt; '2026-03-31';</pre>") },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('= NULL вместо IS NULL.', 'IS NULL o‘rniga = NULL.', '= NULL instead of IS NULL.'), t3('Забытые скобки при смеси AND и OR.', 'AND va OR aralashganda qavslarni unutish.', 'Missing brackets when mixing AND and OR.'), t3('Даты не в формате ГГГГ-ММ-ДД при сравнении строк.', 'Satrlarni solishtirishda sanalar YYYY-OO-KK formatida emas.', 'Dates not in YYYY-MM-DD when compared as strings.')] },
  { k: 'tip', html: t3('Проверяйте фильтр счётом: SELECT COUNT(*) … WHERE … — быстро видно, сколько строк прошло.', 'Filtrni sanash bilan tekshiring: SELECT COUNT(*) … WHERE … — nechta qator o‘tgani darhol ko‘rinadi.', 'Check a filter with SELECT COUNT(*) … WHERE … to see how many rows pass.') },
], [
  { q: t3('Как найти покупателей без города?', 'Shahri yo‘q xaridorlarni qanday topish mumkin?', 'How do you find customers with no city?'), o: ['WHERE city IS NULL', 'WHERE city = NULL', "WHERE city = ''"], a: 0, ex: t3('NULL проверяют только IS NULL.', 'NULL faqat IS NULL bilan tekshiriladi.', 'NULL is tested only with IS NULL.') },
]);
FM('where', [[t3('Операторы WHERE', 'WHERE operatorlari', 'WHERE operators'), "= <> < > <= >= · AND OR NOT · BETWEEN a AND b · IN (…) · LIKE '%x_' · IS [NOT] NULL"]]);
GL('where', [
  ['Predicate', t3('Предикат (условие)', 'Predikat (shart)', 'Predicate'), t3('Выражение, которое даёт TRUE, FALSE или UNKNOWN.', 'TRUE, FALSE yoki UNKNOWN beradigan ifoda.', 'An expression that gives TRUE, FALSE or UNKNOWN.')],
  ['NULL', t3('NULL (пусто)', 'NULL (bo‘sh)', 'NULL'), t3('Отсутствие значения. Любое сравнение с NULL — UNKNOWN.', 'Qiymatning yo‘qligi. NULL bilan har qanday solishtirish — UNKNOWN.', 'A missing value. Any comparison with NULL is UNKNOWN.')],
  ['Wildcard', t3('Подстановочный знак', 'O‘rinbosar belgi', 'Wildcard'), t3('% и _ в шаблоне LIKE.', 'LIKE shablonidagi % va _.', '% and _ in a LIKE pattern.')],
]);

/* ============================ sort ============================ */
TH('sort', t3(
`<h3>ORDER BY</h3><pre>SELECT name, price FROM products ORDER BY price DESC, name;</pre><p><code>ASC</code> — по возрастанию (по умолчанию), <code>DESC</code> — по убыванию. Можно сортировать по нескольким столбцам, по выражению, по псевдониму или номеру столбца (<code>ORDER BY 2</code>). NULL в SQLite и MS SQL идут первыми при ASC (в PostgreSQL и Oracle — последними; есть <code>NULLS LAST</code>).</p>
<h3>LIMIT / OFFSET</h3><pre>SELECT * FROM invoices ORDER BY inv_date DESC LIMIT 5;</pre><p>«Топ-N». Пропуск: <code>LIMIT 10 OFFSET 20</code>. В MS SQL — <code>SELECT TOP 5</code>, в стандарте и Oracle — <code>FETCH FIRST 5 ROWS ONLY</code>.</p>
<h3>DISTINCT</h3><pre>SELECT DISTINCT city FROM customers;</pre><p>Убирает повторяющиеся строки результата (по всем выбранным столбцам вместе).</p>
<h3>Порядок выполнения запроса</h3><p>FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT. Поэтому в ORDER BY псевдонимы уже доступны, а в WHERE — нет.</p>`,
`<h3>ORDER BY</h3><pre>SELECT name, price FROM products ORDER BY price DESC, name;</pre><p><code>ASC</code> — o‘sish tartibida (sukut bo‘yicha), <code>DESC</code> — kamayish tartibida. Bir nechta ustun, ifoda, taxallus yoki ustun raqami (<code>ORDER BY 2</code>) bo‘yicha saralash mumkin. SQLite va MS SQL da ASC da NULL birinchi keladi (PostgreSQL va Oracle da — oxirida; <code>NULLS LAST</code> bor).</p>
<h3>LIMIT / OFFSET</h3><pre>SELECT * FROM invoices ORDER BY inv_date DESC LIMIT 5;</pre><p>«Top-N». O‘tkazib yuborish: <code>LIMIT 10 OFFSET 20</code>. MS SQL da — <code>SELECT TOP 5</code>, standart va Oracle da — <code>FETCH FIRST 5 ROWS ONLY</code>.</p>
<h3>DISTINCT</h3><pre>SELECT DISTINCT city FROM customers;</pre><p>Natijadagi takroriy qatorlarni olib tashlaydi (tanlangan barcha ustunlar bo‘yicha birga).</p>
<h3>So‘rovning bajarilish tartibi</h3><p>FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT. Shuning uchun ORDER BY da taxalluslar mavjud, WHERE da esa yo‘q.</p>`,
`<h3>ORDER BY</h3><pre>SELECT name, price FROM products ORDER BY price DESC, name;</pre><p><code>ASC</code> ascending (default), <code>DESC</code> descending. You can sort by several columns, an expression, an alias or a column number (<code>ORDER BY 2</code>). In SQLite and MS SQL NULLs come first in ASC order (last in PostgreSQL and Oracle; there is <code>NULLS LAST</code>).</p>
<h3>LIMIT / OFFSET</h3><pre>SELECT * FROM invoices ORDER BY inv_date DESC LIMIT 5;</pre><p>“Top N”. Skipping: <code>LIMIT 10 OFFSET 20</code>. MS SQL uses <code>SELECT TOP 5</code>, the standard and Oracle <code>FETCH FIRST 5 ROWS ONLY</code>.</p>
<h3>DISTINCT</h3><pre>SELECT DISTINCT city FROM customers;</pre><p>Removes duplicate result rows (across all selected columns together).</p>
<h3>Logical order of a query</h3><p>FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT. That is why ORDER BY can use aliases and WHERE cannot.</p>`),
t3('ORDER BY … DESC; LIMIT n — топ-N; DISTINCT убирает дубли; порядок: FROM→WHERE→GROUP→HAVING→SELECT→ORDER→LIMIT.', 'ORDER BY … DESC; LIMIT n — top-N; DISTINCT takrorlarni olib tashlaydi; tartib: FROM→WHERE→GROUP→HAVING→SELECT→ORDER→LIMIT.', 'ORDER BY … DESC; LIMIT n for top N; DISTINCT removes duplicates; order: FROM→WHERE→GROUP→HAVING→SELECT→ORDER→LIMIT.'));

Q('sort', 'order')
  .mcq('1', ['Как отсортировать товары от самых дорогих к дешёвым?', ['ORDER BY price DESC', 'ORDER BY price ASC', 'SORT price DOWN', 'ORDER price BY DESC'], 'DESC — по убыванию.'],
    ['Tovarlarni eng qimmatidan arzoniga qanday saralash mumkin?', ['ORDER BY price DESC', 'ORDER BY price ASC', 'SORT price DOWN', 'ORDER price BY DESC'], 'DESC — kamayish tartibida.'],
    ['How do you sort products from most to least expensive?', ['ORDER BY price DESC', 'ORDER BY price ASC', 'SORT price DOWN', 'ORDER price BY DESC'], 'DESC means descending.'])
  .mcq('1', ['Что делает DISTINCT?', ['убирает повторяющиеся строки результата', 'сортирует результат', 'удаляет дубли из таблицы', 'считает строки'], 'Таблица не меняется, меняется только результат.'],
    ['DISTINCT nima qiladi?', ['natijadagi takroriy qatorlarni olib tashlaydi', 'natijani saralaydi', 'jadvaldan takrorlarni o‘chiradi', 'qatorlarni sanaydi'], 'Jadval o‘zgarmaydi, faqat natija o‘zgaradi.'],
    ['What does DISTINCT do?', ['removes duplicate result rows', 'sorts the result', 'deletes duplicates from the table', 'counts rows'], 'The table is untouched; only the result changes.'])
  .mcq('2', ['Аналог LIMIT 5 в MS SQL Server:', ['SELECT TOP 5 …', 'SELECT FIRST 5 …', 'ROWNUM <= 5 (только так)', 'LIMIT 5 тоже работает'], 'В MS SQL — TOP n или OFFSET … FETCH NEXT n ROWS ONLY.'],
    ['MS SQL Server da LIMIT 5 ning muqobili:', ['SELECT TOP 5 …', 'SELECT FIRST 5 …', 'ROWNUM <= 5 (faqat shunday)', 'LIMIT 5 ham ishlaydi'], 'MS SQL da — TOP n yoki OFFSET … FETCH NEXT n ROWS ONLY.'],
    ['The MS SQL Server equivalent of LIMIT 5:', ['SELECT TOP 5 …', 'SELECT FIRST 5 …', 'ROWNUM <= 5 (only this)', 'LIMIT 5 works too'], 'MS SQL uses TOP n or OFFSET … FETCH NEXT n ROWS ONLY.'])
  .mcq('2', ['LIMIT 10 OFFSET 20 вернёт…', ['строки с 21-й по 30-ю', 'строки с 20-й по 30-ю', 'первые 30 строк', 'строки с 10-й по 20-ю'], 'Пропустить 20, взять 10.'],
    ['LIMIT 10 OFFSET 20 nimani qaytaradi…', ['21-dan 30-gacha qatorlar', '20-dan 30-gacha qatorlar', 'birinchi 30 qator', '10-dan 20-gacha qatorlar'], '20 tasini o‘tkazib, 10 tasini olish.'],
    ['LIMIT 10 OFFSET 20 returns…', ['rows 21 to 30', 'rows 20 to 30', 'the first 30 rows', 'rows 10 to 20'], 'Skip 20, take 10.'])
  .mcq('3', ['Какой этап выполняется последним логически?', ['LIMIT', 'ORDER BY', 'SELECT', 'WHERE'], 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.'],
    ['Mantiqan qaysi bosqich oxirgi bajariladi?', ['LIMIT', 'ORDER BY', 'SELECT', 'WHERE'], 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.'],
    ['Which step runs last logically?', ['LIMIT', 'ORDER BY', 'SELECT', 'WHERE'], 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.'])
  .mcq('3', ['SELECT DISTINCT city, segment FROM customers убирает дубли…', ['по паре (city, segment)', 'только по city', 'только по segment', 'по всем столбцам таблицы'], 'DISTINCT действует на всю строку результата.'],
    ['SELECT DISTINCT city, segment FROM customers takrorlarni nima bo‘yicha olib tashlaydi…', ['(city, segment) jufti bo‘yicha', 'faqat city bo‘yicha', 'faqat segment bo‘yicha', 'jadvalning barcha ustunlari bo‘yicha'], 'DISTINCT natijaning butun qatoriga ta’sir qiladi.'],
    ['SELECT DISTINCT city, segment FROM customers removes duplicates…', ['of the pair (city, segment)', 'of city only', 'of segment only', 'across all table columns'], 'DISTINCT acts on the whole result row.']);
SQS('sort', 'order', [
  ['12', t3('Все товары по убыванию цены: название и цена. Порядок важен.', 'Barcha tovarlar narx kamayishi bo‘yicha: nomi va narxi. Tartib muhim.', 'All products by price, highest first: name and price. Order matters.'), 'SELECT name, price FROM products ORDER BY price DESC;', null],
  ['12', t3('Список городов покупателей без повторов.', 'Xaridorlar shaharlari ro‘yxati takrorlarsiz.', 'The list of customer cities without repeats.'), 'SELECT DISTINCT city FROM customers;', null],
  ['12', t3('Пять сотрудников с самым высоким окладом: ФИО и оклад, по убыванию оклада.', 'Eng yuqori maoshli beshta xodim: F.I.Sh. va maosh, maosh kamayishi bo‘yicha.', 'The five highest-paid employees: full name and salary, highest first.'), 'SELECT full_name, salary FROM employees ORDER BY salary DESC LIMIT 5;', null],
  ['23', t3('Сотрудники: отдел (dept_id) по возрастанию, внутри отдела — оклад по убыванию. Выведите dept_id, full_name, salary.', 'Xodimlar: bo‘lim (dept_id) o‘sish tartibida, bo‘lim ichida — maosh kamayish tartibida. dept_id, full_name, salary chiqaring.', 'Employees: dept_id ascending, then salary descending within each department. Show dept_id, full_name, salary.'), 'SELECT dept_id, full_name, salary FROM employees ORDER BY dept_id, salary DESC;', null],
  ['23', t3('Три последних по дате счёта: id, inv_date, customer_id (сначала самый поздний).', 'Sanasi bo‘yicha oxirgi uchta hisob: id, inv_date, customer_id (eng kechkisi birinchi).', 'The three latest invoices: id, inv_date, customer_id (latest first).'), 'SELECT id, inv_date, customer_id FROM invoices ORDER BY inv_date DESC, id DESC LIMIT 3;', null],
  ['23', t3('Уникальные пары (сегмент, город) покупателей.', 'Xaridorlarning noyob (segment, shahar) juftlari.', 'Unique (segment, city) pairs of customers.'), 'SELECT DISTINCT segment, city FROM customers;', null],
  ['34', t3('Товары с 4-го по 6-й по цене (по убыванию): название и цена. Используйте LIMIT и OFFSET.', 'Narx bo‘yicha (kamayish) 4-dan 6-gacha tovarlar: nomi va narxi. LIMIT va OFFSET dan foydalaning.', 'Products ranked 4th to 6th by price (highest first): name and price. Use LIMIT and OFFSET.'), 'SELECT name, price FROM products ORDER BY price DESC LIMIT 3 OFFSET 3;', null],
  ['34', t3('Три товара с самой высокой наценкой ' + c('price - cost') + ': название и наценка (псевдоним margin), по убыванию.', 'Eng yuqori ustamali ' + c('price - cost') + ' uchta tovar: nomi va ustama (taxallus margin), kamayish bo‘yicha.', 'The three products with the highest margin ' + c('price - cost') + ': name and margin (alias margin), highest first.'), 'SELECT name, price - cost AS margin FROM products ORDER BY margin DESC LIMIT 3;',
    t3('В ORDER BY можно использовать псевдоним из SELECT.', 'ORDER BY da SELECT dagi taxallusdan foydalanish mumkin.', 'ORDER BY can use an alias from SELECT.')],
]);
GN('sort', '234', 'top payments', (r) => {
  const n = r.pick([3, 4, 5, 7, 10]), m = r.pick(['bank', 'card', 'cash']);
  return { k: 'sql', q: t3(n + ' самых крупных оплат способом ' + m + ': id, pay_date, amount — по убыванию суммы.', m + ' usulidagi eng yirik ' + n + ' ta to‘lov: id, pay_date, amount — summa kamayishi bo‘yicha.', 'The ' + n + ' largest ' + m + ' payments: id, pay_date, amount — largest first.'),
    sol: "SELECT id, pay_date, amount FROM payments WHERE method = '" + m + "' ORDER BY amount DESC, id LIMIT " + n + ';', ex: null };
});
LS('sort', [
  { k: 'explain', title: t3('Сначала фильтр, потом сортировка', 'Avval filtr, keyin saralash', 'Filter first, then sort'), html: t3('<p>LIMIT без ORDER BY даёт «какие-то» N строк. Для «топ-5» всегда сортируйте.</p>', '<p>ORDER BY siz LIMIT «qandaydir» N qatorni beradi. «Top-5» uchun doimo saralang.</p>', '<p>LIMIT without ORDER BY gives “some” N rows. For a top 5 always sort.</p>') },
  { k: 'example', title: t3('Топ-5 счетов по дате', 'Sana bo‘yicha top-5 hisob', 'Top 5 invoices by date'), html: t3('<pre>SELECT id, inv_date\nFROM invoices\nORDER BY inv_date DESC\nLIMIT 5;</pre>', '<pre>SELECT id, inv_date\nFROM invoices\nORDER BY inv_date DESC\nLIMIT 5;</pre>', '<pre>SELECT id, inv_date\nFROM invoices\nORDER BY inv_date DESC\nLIMIT 5;</pre>') },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('LIMIT без ORDER BY.', 'ORDER BY siz LIMIT.', 'LIMIT without ORDER BY.'), t3('Ожидать, что DISTINCT действует на один столбец.', 'DISTINCT bitta ustunga ta’sir qiladi deb kutish.', 'Expecting DISTINCT to apply to one column only.')] },
  { k: 'tip', html: t3('При равенстве значений добавляйте второй ключ сортировки (например, id), чтобы порядок был однозначным.', 'Qiymatlar teng bo‘lsa, tartib bir xil bo‘lishi uchun ikkinchi saralash kalitini (masalan, id) qo‘shing.', 'Add a tie-breaker (e.g. id) so the order is deterministic.') },
], [
  { q: t3('Какой запрос даёт топ-3 по цене?', 'Qaysi so‘rov narx bo‘yicha top-3 ni beradi?', 'Which query gives the top 3 by price?'), o: ['ORDER BY price DESC LIMIT 3', 'LIMIT 3 ORDER BY price', 'ORDER BY price LIMIT 3'], a: 0, ex: t3('DESC — от большего к меньшему.', 'DESC — kattadan kichikka.', 'DESC is largest first.') },
]);
FM('sort', [[t3('Логический порядок выполнения', 'Mantiqiy bajarilish tartibi', 'Logical processing order'), 'FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT']]);
GL('sort', [
  ['Top-N query', t3('Запрос «топ-N»', '«Top-N» so‘rovi', 'Top-N query'), t3('ORDER BY + LIMIT: N первых строк по критерию.', 'ORDER BY + LIMIT: mezon bo‘yicha birinchi N qator.', 'ORDER BY + LIMIT: the first N rows by a criterion.')],
  ['Pagination', t3('Постраничный вывод', 'Sahifalab chiqarish', 'Pagination'), t3('LIMIT + OFFSET: страница за страницей.', 'LIMIT + OFFSET: sahifama-sahifa.', 'LIMIT + OFFSET: page by page.')],
]);

/* ============================ func ============================ */
TH('func', t3(
`<h3>Функции строк</h3><p><code>UPPER</code>, <code>LOWER</code>, <code>LENGTH</code>, <code>SUBSTR(s, start, len)</code>, <code>TRIM</code>, <code>REPLACE</code>, <code>INSTR</code>.</p>
<h3>Числа</h3><p><code>ROUND(x, n)</code>, <code>ABS</code>, <code>CAST(x AS REAL)</code>, <code>MAX(a, b)</code>/<code>MIN(a, b)</code> со скобками на двух аргументах (в других СУБД — GREATEST/LEAST).</p>
<h3>Даты (SQLite)</h3><p><code>date('2025-01-31', '+1 month')</code>, <code>strftime('%Y', inv_date)</code> — год, <code>strftime('%m', …)</code> — месяц, <code>julianday(a) - julianday(b)</code> — разница в днях. В PostgreSQL — <code>EXTRACT(YEAR FROM d)</code>, <code>d2 - d1</code>; в MS SQL — <code>YEAR(d)</code>, <code>DATEDIFF(day, d1, d2)</code>.</p>
<h3>CASE</h3><pre>CASE WHEN amount &gt;= 50000 THEN 'large'
     WHEN amount &gt;= 10000 THEN 'medium'
     ELSE 'small' END</pre><p>Первая истинная ветка побеждает. Без ELSE результат — NULL.</p>
<h3>NULL</h3><p><code>COALESCE(a, b, …)</code> — первое не-NULL значение; <code>NULLIF(a, b)</code> — NULL, если a = b (спасает от деления на ноль). Любая арифметика с NULL даёт NULL.</p>`,
`<h3>Satr funksiyalari</h3><p><code>UPPER</code>, <code>LOWER</code>, <code>LENGTH</code>, <code>SUBSTR(s, start, len)</code>, <code>TRIM</code>, <code>REPLACE</code>, <code>INSTR</code>.</p>
<h3>Sonlar</h3><p><code>ROUND(x, n)</code>, <code>ABS</code>, <code>CAST(x AS REAL)</code>, ikki argumentli <code>MAX(a, b)</code>/<code>MIN(a, b)</code> (boshqa MBBTlarda — GREATEST/LEAST).</p>
<h3>Sanalar (SQLite)</h3><p><code>date('2025-01-31', '+1 month')</code>, <code>strftime('%Y', inv_date)</code> — yil, <code>strftime('%m', …)</code> — oy, <code>julianday(a) - julianday(b)</code> — kunlardagi farq. PostgreSQL da — <code>EXTRACT(YEAR FROM d)</code>, <code>d2 - d1</code>; MS SQL da — <code>YEAR(d)</code>, <code>DATEDIFF(day, d1, d2)</code>.</p>
<h3>CASE</h3><pre>CASE WHEN amount &gt;= 50000 THEN 'large'
     WHEN amount &gt;= 10000 THEN 'medium'
     ELSE 'small' END</pre><p>Birinchi rost tarmoq g‘olib. ELSE bo‘lmasa natija — NULL.</p>
<h3>NULL</h3><p><code>COALESCE(a, b, …)</code> — birinchi NULL bo‘lmagan qiymat; <code>NULLIF(a, b)</code> — a = b bo‘lsa NULL (nolga bo‘lishdan saqlaydi). NULL bilan har qanday arifmetika NULL beradi.</p>`,
`<h3>String functions</h3><p><code>UPPER</code>, <code>LOWER</code>, <code>LENGTH</code>, <code>SUBSTR(s, start, len)</code>, <code>TRIM</code>, <code>REPLACE</code>, <code>INSTR</code>.</p>
<h3>Numbers</h3><p><code>ROUND(x, n)</code>, <code>ABS</code>, <code>CAST(x AS REAL)</code>, two-argument <code>MAX(a, b)</code>/<code>MIN(a, b)</code> (GREATEST/LEAST elsewhere).</p>
<h3>Dates (SQLite)</h3><p><code>date('2025-01-31', '+1 month')</code>, <code>strftime('%Y', inv_date)</code> for the year, <code>strftime('%m', …)</code> for the month, <code>julianday(a) - julianday(b)</code> for days between. PostgreSQL: <code>EXTRACT(YEAR FROM d)</code>, <code>d2 - d1</code>; MS SQL: <code>YEAR(d)</code>, <code>DATEDIFF(day, d1, d2)</code>.</p>
<h3>CASE</h3><pre>CASE WHEN amount &gt;= 50000 THEN 'large'
     WHEN amount &gt;= 10000 THEN 'medium'
     ELSE 'small' END</pre><p>The first true branch wins. Without ELSE the result is NULL.</p>
<h3>NULL</h3><p><code>COALESCE(a, b, …)</code> returns the first non-NULL value; <code>NULLIF(a, b)</code> gives NULL when a = b (avoids division by zero). Any arithmetic with NULL gives NULL.</p>`),
t3('CASE WHEN … THEN … ELSE … END; COALESCE заменяет NULL; strftime(\'%Y\', d) — год.', 'CASE WHEN … THEN … ELSE … END; COALESCE NULL ni almashtiradi; strftime(\'%Y\', d) — yil.', 'CASE WHEN … THEN … ELSE … END; COALESCE replaces NULL; strftime(\'%Y\', d) is the year.'));

Q('func', 'functions')
  .mcq('1', ["Что вернёт COALESCE(NULL, 'нет города')?", ["'нет города'", 'NULL', 'ошибку', "''"], 'COALESCE возвращает первое не-NULL значение.'],
    ["COALESCE(NULL, 'shahar yo‘q') nima qaytaradi?", ["'shahar yo‘q'", 'NULL', 'xato', "''"], 'COALESCE birinchi NULL bo‘lmagan qiymatni qaytaradi.'],
    ["What does COALESCE(NULL, 'no city') return?", ["'no city'", 'NULL', 'an error', "''"], 'COALESCE returns the first non-NULL value.'])
  .mcq('1', ['Чему равно 100 + NULL?', ['NULL', '100', '0', 'ошибка'], 'Арифметика с NULL даёт NULL.'],
    ['100 + NULL nimaga teng?', ['NULL', '100', '0', 'xato'], 'NULL bilan arifmetika NULL beradi.'],
    ['What is 100 + NULL?', ['NULL', '100', '0', 'an error'], 'Arithmetic with NULL gives NULL.'])
  .mcq('2', ["Как в SQLite получить год из даты inv_date = '2025-07-14'?", ["strftime('%Y', inv_date)", 'YEAR(inv_date) (только так)', "EXTRACT(inv_date, 'Y')", 'inv_date.year'], "В SQLite — strftime; YEAR() есть в MS SQL и MySQL, EXTRACT — в PostgreSQL и Oracle."],
    ["SQLite da inv_date = '2025-07-14' sanasidan yilni qanday olish mumkin?", ["strftime('%Y', inv_date)", 'YEAR(inv_date) (faqat shunday)', "EXTRACT(inv_date, 'Y')", 'inv_date.year'], 'SQLite da — strftime; YEAR() MS SQL va MySQL da, EXTRACT — PostgreSQL va Oracle da.'],
    ["How do you get the year of inv_date = '2025-07-14' in SQLite?", ["strftime('%Y', inv_date)", 'YEAR(inv_date) (only this)', "EXTRACT(inv_date, 'Y')", 'inv_date.year'], 'SQLite has strftime; YEAR() is MS SQL/MySQL, EXTRACT is PostgreSQL/Oracle.'])
  .mcq('2', ['Что вернёт CASE без ELSE, если ни одно условие не выполнилось?', ['NULL', '0', 'пустую строку', 'ошибку'], 'По умолчанию ELSE NULL.'],
    ['Birorta shart bajarilmasa, ELSE siz CASE nima qaytaradi?', ['NULL', '0', 'bo‘sh satr', 'xato'], 'Sukut bo‘yicha ELSE NULL.'],
    ['What does a CASE without ELSE return when no condition is true?', ['NULL', '0', 'an empty string', 'an error'], 'The default is ELSE NULL.'])
  .mcq('3', ['Как безопасно посчитать a / b, если b может быть 0?', ['a / NULLIF(b, 0)', 'a / COALESCE(b, 0)', 'a / ABS(b)', 'IFZERO(a / b)'], 'NULLIF(b, 0) превращает 0 в NULL, и результат — NULL вместо ошибки.'],
    ['b 0 bo‘lishi mumkin bo‘lsa, a / b ni qanday xavfsiz hisoblash mumkin?', ['a / NULLIF(b, 0)', 'a / COALESCE(b, 0)', 'a / ABS(b)', 'IFZERO(a / b)'], 'NULLIF(b, 0) 0 ni NULL ga aylantiradi va natija xato o‘rniga NULL bo‘ladi.'],
    ['How do you safely compute a / b when b may be 0?', ['a / NULLIF(b, 0)', 'a / COALESCE(b, 0)', 'a / ABS(b)', 'IFZERO(a / b)'], 'NULLIF(b, 0) turns 0 into NULL, so the result is NULL instead of an error.'])
  .mcq('3', ["SUBSTR('5110', 1, 2) вернёт…", ["'51'", "'11'", "'5'", "'511'"], 'С 1-го символа, длиной 2. Удобно для группировки счетов по разделам.'],
    ["SUBSTR('5110', 1, 2) nima qaytaradi…", ["'51'", "'11'", "'5'", "'511'"], '1-belgidan, uzunligi 2. Hisobvaraqlarni bo‘limlar bo‘yicha guruhlash uchun qulay.'],
    ["SUBSTR('5110', 1, 2) returns…", ["'51'", "'11'", "'5'", "'511'"], 'From character 1, length 2. Handy to group accounts by section.']);
TFS('func', 'functions', '23', [
  [true, ['COUNT(column) не считает строки, где column IS NULL.', 'NULL пропускается всеми агрегатами, кроме COUNT(*).'], ['COUNT(ustun) ustun IS NULL bo‘lgan qatorlarni sanamaydi.', 'NULL COUNT(*) dan boshqa barcha agregatlar tomonidan o‘tkazib yuboriladi.'], ['COUNT(column) skips rows where column IS NULL.', 'Every aggregate except COUNT(*) ignores NULL.']],
  [false, ["В CASE выполняются все истинные ветки по очереди.", 'Срабатывает только первая истинная ветка.'], ["CASE da barcha rost tarmoqlar navbat bilan bajariladi.", 'Faqat birinchi rost tarmoq ishlaydi.'], ['CASE runs every true branch in turn.', 'Only the first true branch fires.']],
]);
SQS('func', 'functions', [
  ['12', t3('Выведите имена покупателей заглавными буквами (UPPER) и длину имени (LENGTH).', 'Xaridorlar nomlarini katta harflarda (UPPER) va nom uzunligini (LENGTH) chiqaring.', 'Show customer names in capitals (UPPER) and the length of each name (LENGTH).'), 'SELECT UPPER(name), LENGTH(name) FROM customers;', null],
  ['12', t3('Покупатели: name и город, а если город не указан — текст «—». Используйте COALESCE.', 'Xaridorlar: name va shahar, shahar ko‘rsatilmagan bo‘lsa — «—» matni. COALESCE dan foydalaning.', 'Customers: name and city, or the text “—” when the city is missing. Use COALESCE.'), "SELECT name, COALESCE(city, '—') FROM customers;", null],
  ['23', t3('Счета 2026 года: id и месяц счёта в виде числа-текста ' + c("strftime('%m', inv_date)") + '.', '2026 yil hisoblari: id va hisob oyi ' + c("strftime('%m', inv_date)") + ' ko‘rinishida.', 'Invoices of 2026: id and the month as ' + c("strftime('%m', inv_date)") + '.'), "SELECT id, strftime('%m', inv_date) FROM invoices WHERE strftime('%Y', inv_date) = '2026';", null],
  ['23', t3('Классифицируйте товары по цене: < 500 — «cheap», 500–3000 — «mid», иначе «premium». Выведите name и класс (CASE).', 'Tovarlarni narx bo‘yicha tasniflang: < 500 — «cheap», 500–3000 — «mid», aks holda «premium». name va sinfni chiqaring (CASE).', 'Classify products by price: < 500 “cheap”, 500–3000 “mid”, otherwise “premium”. Show name and the class (CASE).'), "SELECT name, CASE WHEN price < 500 THEN 'cheap' WHEN price <= 3000 THEN 'mid' ELSE 'premium' END AS class FROM products;", null],
  ['23', t3('Для каждого счёта: id и срок отсрочки в днях ' + c('julianday(due_date) - julianday(inv_date)') + ' (целым числом через CAST … AS INTEGER).', 'Har bir hisob uchun: id va kechiktirish muddati kunlarda ' + c('julianday(due_date) - julianday(inv_date)') + ' (CAST … AS INTEGER orqali butun son).', 'For each invoice: id and the payment term in days ' + c('julianday(due_date) - julianday(inv_date)') + ' (as an integer with CAST … AS INTEGER).'), 'SELECT id, CAST(julianday(due_date) - julianday(inv_date) AS INTEGER) AS days FROM invoices;', null],
  ['34', t3('Счета плана: code, name и раздел — первые 2 цифры кода (SUBSTR), только для счетов доходов и расходов (type income или expense).', 'Reja hisobvaraqlari: code, name va bo‘lim — kodning birinchi 2 raqami (SUBSTR), faqat daromad va xarajat hisobvaraqlari uchun (type income yoki expense).', 'Accounts: code, name and section = the first 2 digits of the code (SUBSTR), only income and expense accounts.'), "SELECT code, name, SUBSTR(code, 1, 2) AS section FROM accounts WHERE type IN ('income', 'expense');", null],
  ['34', t3('Сотрудники и стаж в полных годах на 2026-01-01: ФИО и ' + c("CAST((julianday('2026-01-01') - julianday(hire_date)) / 365.25 AS INTEGER)") + ', только те, у кого стаж ≥ 5 лет.', '2026-01-01 holatiga to‘liq yillardagi ish staji: F.I.Sh. va ' + c("CAST((julianday('2026-01-01') - julianday(hire_date)) / 365.25 AS INTEGER)") + ', faqat staji ≥ 5 yil bo‘lganlar.', 'Employees and full years of service at 2026-01-01: full name and ' + c("CAST((julianday('2026-01-01') - julianday(hire_date)) / 365.25 AS INTEGER)") + ', only those with ≥ 5 years.'), "SELECT full_name, CAST((julianday('2026-01-01') - julianday(hire_date)) / 365.25 AS INTEGER) AS yrs FROM employees WHERE (julianday('2026-01-01') - julianday(hire_date)) / 365.25 >= 5;", null],
  ['34', t3('Оплаты: id, amount и метка «on time» / «late», если оплата пришла позже срока счёта. Подсказка: срок — подзапрос ' + c('(SELECT due_date FROM invoices i WHERE i.id = payments.invoice_id)') + '.', 'To‘lovlar: id, amount va «on time» / «late» belgisi — to‘lov hisob muddatidan keyin kelgan bo‘lsa. Maslahat: muddat — ' + c('(SELECT due_date FROM invoices i WHERE i.id = payments.invoice_id)') + ' ichki so‘rovi.', 'Payments: id, amount and the label “on time” / “late” when the payment came after the invoice’s due date. Hint: the due date is ' + c('(SELECT due_date FROM invoices i WHERE i.id = payments.invoice_id)') + '.'), "SELECT id, amount, CASE WHEN pay_date > (SELECT due_date FROM invoices i WHERE i.id = payments.invoice_id) THEN 'late' ELSE 'on time' END AS status FROM payments;", null],
]);
LS('func', [
  { k: 'explain', title: t3('CASE — это ЕСЛИ() из Excel', 'CASE — Excel dagi AGAR()', 'CASE is Excel’s IF()'), html: t3('<p>CASE WHEN условие THEN значение … ELSE … END работает как вложенные ЕСЛИ, но читается легче.</p>', '<p>CASE WHEN shart THEN qiymat … ELSE … END ichma-ich AGAR kabi ishlaydi, lekin oson o‘qiladi.</p>', '<p>CASE WHEN condition THEN value … ELSE … END works like nested IFs but reads more easily.</p>') },
  { k: 'example', title: t3('Корзины по сумме оплаты', 'To‘lov summasi bo‘yicha savatlar', 'Payment size buckets'), html: t3("<pre>SELECT id, amount,\n  CASE WHEN amount &gt;= 50000 THEN 'large'\n       WHEN amount &gt;= 10000 THEN 'medium'\n       ELSE 'small' END AS size\nFROM payments;</pre>", "<pre>SELECT id, amount,\n  CASE WHEN amount &gt;= 50000 THEN 'large'\n       WHEN amount &gt;= 10000 THEN 'medium'\n       ELSE 'small' END AS size\nFROM payments;</pre>", "<pre>SELECT id, amount,\n  CASE WHEN amount &gt;= 50000 THEN 'large'\n       WHEN amount &gt;= 10000 THEN 'medium'\n       ELSE 'small' END AS size\nFROM payments;</pre>") },
  { k: 'mistakes', title: t3('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes'), items: [t3('Порядок веток CASE от меньшего к большему: «>= 10000» перехватит всё.', 'CASE tarmoqlari kichikdan kattaga: «>= 10000» hammasini ushlab qoladi.', 'Ordering CASE branches small to large: “>= 10000” catches everything.'), t3('Забыть END.', 'END ni unutish.', 'Forgetting END.')] },
  { k: 'tip', html: t3('Функции дат разные в каждой СУБД — держите шпаргалку (раздел «Справочник»).', 'Sana funksiyalari har bir MBBT da turlicha — shpargalka tuting («Ma’lumotnoma» bo‘limi).', 'Date functions differ in every DBMS — keep a cheat sheet (the Reference section).') },
], [
  { q: t3('COALESCE(NULL, NULL, 5) =', 'COALESCE(NULL, NULL, 5) =', 'COALESCE(NULL, NULL, 5) ='), o: ['5', 'NULL', '0'], a: 0, ex: t3('Первое не-NULL.', 'Birinchi NULL bo‘lmagan.', 'The first non-NULL.') },
]);
FM('func', [
  [t3('Даты в SQLite', 'SQLite da sanalar', 'Dates in SQLite'), "strftime('%Y-%m', d) · date(d, '+1 month') · date(d, 'start of month') · julianday(d2) - julianday(d1)"],
  [t3('Защита от деления на 0', 'Nolga bo‘lishdan himoya', 'Safe division'), 'a * 1.0 / NULLIF(b, 0)'],
]);
GL('func', [
  ['COALESCE', t3('COALESCE', 'COALESCE', 'COALESCE'), t3('Первое не-NULL из списка; замена пустых значений.', 'Ro‘yxatdagi birinchi NULL bo‘lmagan qiymat; bo‘sh qiymatlarni almashtirish.', 'The first non-NULL in a list; replaces missing values.')],
  ['CASE expression', t3('Выражение CASE', 'CASE ifodasi', 'CASE expression'), t3('Условная логика внутри запроса.', 'So‘rov ichidagi shartli mantiq.', 'Conditional logic inside a query.')],
  ['CAST', t3('Приведение типа', 'Turni o‘zgartirish', 'Type cast'), t3('CAST(x AS INTEGER/REAL/TEXT).', 'CAST(x AS INTEGER/REAL/TEXT).', 'CAST(x AS INTEGER/REAL/TEXT).')],
]);
HC('func', [[t3('Целочисленное деление', 'Butun sonli bo‘lish', 'Integer division'), t3('SQLite и MS SQL: 5/2 = 2. Пишите 5 * 1.0 / 2 или CAST(5 AS REAL) / 2.', 'SQLite va MS SQL: 5/2 = 2. 5 * 1.0 / 2 yoki CAST(5 AS REAL) / 2 deb yozing.', 'SQLite and MS SQL: 5/2 = 2. Write 5 * 1.0 / 2 or CAST(5 AS REAL) / 2.')]]);
