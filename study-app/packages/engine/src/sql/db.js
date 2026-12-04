// Training database for the SQL trainer: a small trading company («Navo Trade»), 2025 – Q1 2026.
// Built deterministically (fixed seed), so every phone, the web app and the tests get exactly the same rows,
// and a task's reference query always gives the same answer. Amounts are in thousands of sum.
'use strict';
import { mulberry32, hashStr } from '../core.js';
import { t3 } from './kit.js';

const rnd = mulberry32(hashStr('navo-trade-db-v1'));
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = (a) => a[Math.floor(rnd() * a.length)];
const r2 = (x) => Math.round(x * 100) / 100;
const q = (v) => (v === null || v === undefined ? 'NULL' : typeof v === 'number' ? String(v) : "'" + String(v).replace(/'/g, "''") + "'");
const day = (iso, add) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + add); return d.toISOString().slice(0, 10); };
const ins = (table, rows) => rows.length ? 'INSERT INTO ' + table + ' VALUES\n' + rows.map((r) => '(' + r.map(q).join(', ') + ')').join(',\n') + ';\n' : '';

/* ---------------- reference data ---------------- */
const departments = [
  [1, 'Management', 'Tashkent'], [2, 'Finance', 'Tashkent'], [3, 'Sales', 'Tashkent'],
  [4, 'Warehouse', 'Chirchiq'], [5, 'IT', 'Tashkent'], [6, 'Sales Samarkand', 'Samarkand'],
];
// id, name, dept, position, hire date, salary, manager
const employees = [
  [1, 'Karimov Aziz', 1, 'CEO', '2018-03-01', 32000, null],
  [2, 'Yusupova Dilnoza', 2, 'Chief accountant', '2019-02-11', 21000, 1],
  [3, 'Rahimov Bobur', 2, 'Accountant', '2021-06-01', 12500, 2],
  [4, 'Tursunova Malika', 2, 'Accountant', '2023-09-18', 11000, 2],
  [5, 'Alimov Sardor', 2, 'Cashier', '2022-01-10', 8500, 2],
  [6, 'Nazarov Jasur', 3, 'Sales director', '2019-05-20', 24000, 1],
  [7, 'Ergasheva Nodira', 3, 'Sales manager', '2020-11-02', 14500, 6],
  [8, 'Qodirov Ulugbek', 3, 'Sales manager', '2021-04-15', 13800, 6],
  [9, 'Sobirova Kamola', 3, 'Sales manager', '2023-02-01', 12000, 6],
  [10, 'Ismoilov Timur', 3, 'Sales assistant', '2024-07-08', 7800, 7],
  [11, 'Hasanov Rustam', 4, 'Warehouse head', '2018-09-03', 15000, 1],
  [12, 'Mirzaev Akmal', 4, 'Storekeeper', '2020-03-16', 8200, 11],
  [13, 'Saidova Gulnora', 4, 'Storekeeper', '2022-08-22', 8000, 11],
  [14, 'Toshpulatov Eldor', 4, 'Driver', '2021-12-01', 7500, 11],
  [15, 'Juraev Sherzod', 4, 'Driver', '2024-03-04', 7200, 11],
  [16, 'Abdullaev Farrukh', 5, 'IT head', '2020-01-13', 20000, 1],
  [17, 'Xolmatova Zarina', 5, 'Developer', '2022-05-30', 16500, 16],
  [18, 'Pulatov Otabek', 5, 'Developer', '2024-10-01', 14000, 16],
  [19, 'Umarov Davron', 6, 'Branch manager', '2021-02-01', 18000, 6],
  [20, 'Rasulova Shahnoza', 6, 'Sales manager', '2022-10-10', 12800, 19],
  [21, 'Bakirov Islom', 6, 'Sales manager', '2025-01-20', 11500, 19],
  [22, 'Normatova Feruza', 2, 'Economist', '2025-04-01', 13000, 2],
  [23, 'Gafurov Anvar', 3, 'Sales manager', '2025-06-16', 11800, 6],
  [24, 'Ahmedova Lola', 1, 'Office manager', '2023-01-09', 9000, 1],
];
// Salaries above are in sum ×1000 of a bigger firm; scaled to this company's size (thousand sum per month).
for (const e of employees) e[5] = Math.round(e[5] * 0.035) * 10;
const SALES_REPS = [7, 8, 9, 10, 20, 21, 23];
// id, name, city, segment, credit limit
const customers = [
  [1, 'Baraka Market', 'Tashkent', 'retail', 50000], [2, 'Korzinka Plus', 'Tashkent', 'wholesale', 250000],
  [3, 'Makro Savdo', 'Tashkent', 'wholesale', 200000], [4, 'Samarkand Darvoza', 'Samarkand', 'retail', 60000],
  [5, 'Buxoro Invest', 'Bukhara', 'corporate', 150000], [6, 'Farg‘ona Textile', 'Fergana', 'corporate', 120000],
  [7, 'Andijan Auto', 'Andijan', 'corporate', 100000], [8, 'Mini Shop Yunusobod', 'Tashkent', 'retail', 20000],
  [9, 'Navoi Mining Supply', 'Navoi', 'corporate', 300000], [10, 'Chirchiq Agro', 'Chirchiq', 'wholesale', 80000],
  [11, 'Nukus Trade', 'Nukus', 'wholesale', 70000], [12, 'Olmaliq Stroy', 'Olmaliq', 'corporate', 90000],
  [13, 'Termiz Savdo', 'Termez', 'retail', 30000], [14, 'Qarshi Oil Service', 'Qarshi', 'corporate', 180000],
  [15, 'Zarafshon Food', 'Samarkand', 'wholesale', 110000], [16, 'Shop 24', null, 'retail', 15000],
  [17, 'Jizzax Plast', 'Jizzakh', 'wholesale', 60000], [18, 'Urganch Market', 'Urgench', 'retail', 25000],
  [19, 'Toshkent Pharm', 'Tashkent', 'corporate', 140000], [20, 'New Client LLC', 'Tashkent', 'retail', 10000],
];
const suppliers = [
  [1, 'Artel Electronics', 'Tashkent', 'Uzbekistan'], [2, 'Akfa Group', 'Tashkent', 'Uzbekistan'],
  [3, 'Shenzhen Tech Ltd', 'Shenzhen', 'China'], [4, 'Almaty Paper', 'Almaty', 'Kazakhstan'],
  [5, 'Istanbul Office', 'Istanbul', 'Turkey'], [6, 'Moscow Supply', 'Moscow', 'Russia'],
  [7, 'Samarkand Mebel', 'Samarkand', 'Uzbekistan'], [8, 'Global Import', null, null],
];
// id, name, category, price, cost, supplier
const products = [
  [1, 'Laptop Artel 15', 'Electronics', 6500, 5200, 1], [2, 'Monitor 24"', 'Electronics', 1900, 1450, 3],
  [3, 'Printer LaserJet', 'Electronics', 2600, 2050, 3], [4, 'Router Wi-Fi', 'Electronics', 480, 330, 3],
  [5, 'Office chair', 'Furniture', 1250, 820, 7], [6, 'Office desk', 'Furniture', 2100, 1500, 7],
  [7, 'Bookcase', 'Furniture', 1600, 1100, 7], [8, 'Paper A4 (box)', 'Stationery', 210, 150, 4],
  [9, 'Pens (pack)', 'Stationery', 45, 25, 5], [10, 'Folders (pack)', 'Stationery', 60, 38, 5],
  [11, 'Calculator', 'Stationery', 120, 75, 5], [12, 'Air conditioner', 'Appliances', 5400, 4300, 1],
  [13, 'Water cooler', 'Appliances', 1500, 1050, 2], [14, 'Aluminium window', 'Construction', 3200, 2400, 2],
  [15, 'Server rack', 'Electronics', 14500, 11800, 6],
];

/* ---------------- sales, payments, purchases, journal ---------------- */
const invoices = [], lines = [], payments = [], purchases = [], journal = [];
let lineId = 0, payId = 0, jId = 0;
const J = (date, dr, cr, amount, doc) => { if (amount > 0) journal.push([++jId, date, dr, cr, r2(amount), doc]); };
J('2025-01-01', '5110', '8300', 2000000, 'Opening: share capital');
J('2025-01-01', '2900', '5110', 150000, 'Opening: inventory');
J('2025-01-01', '0100', '5110', 120000, 'Opening: equipment');

const custW = customers.slice(0, 19).flatMap((c) => Array(c[3] === 'corporate' || c[3] === 'wholesale' ? 3 : 1).fill(c));
const start = new Date('2025-01-02T00:00:00Z').getTime(), end = new Date('2026-03-28T00:00:00Z').getTime();
const N_INV = 140;
for (let i = 1; i <= N_INV; i++) {
  const date = new Date(start + ((end - start) * (i - 1 + rnd() * 0.8)) / N_INV).toISOString().slice(0, 10);
  const c = pick(custW);
  const terms = c[3] === 'retail' ? 15 : c[3] === 'wholesale' ? 30 : 45;
  const rep = c[2] === 'Samarkand' ? pick([20, 21]) : pick(SALES_REPS.filter((x) => x !== 20 && x !== 21 && (x !== 21 || date >= '2025-01-20') && (x !== 23 || date >= '2025-06-16')));
  const nl = int(1, 4), used = new Set();
  let total = 0, cost = 0;
  const myLines = [];
  for (let k = 0; k < nl; k++) {
    let p = pick(products.slice(0, 14));
    if (used.has(p[0])) continue;
    used.add(p[0]);
    const qty = p[3] < 300 ? int(5, 60) : p[3] < 2000 ? int(1, 12) : int(1, 5);
    const qtyX = qty * (c[3] === 'retail' ? 1 : 4);
    const price = rnd() < 0.25 ? r2(p[3] * 0.95) : p[3];
    myLines.push([++lineId, i, p[0], qtyX, price]);
    total += qtyX * price; cost += qtyX * p[4];
  }
  total = r2(total);
  const age = (end - new Date(date + 'T00:00:00Z').getTime()) / 864e5;
  const roll = rnd();
  let status;
  if (roll < 0.05) status = 'cancelled';
  else if (age < 40) status = roll < 0.45 ? 'open' : roll < 0.65 ? 'partial' : 'paid';
  else status = roll < 0.12 ? 'open' : roll < 0.24 ? 'partial' : 'paid';
  invoices.push([i, c[0], rep, date, day(date, terms), status]);
  lines.push(...myLines);
  if (status === 'cancelled') continue;
  J(date, '4010', '9010', total, 'Invoice ' + i);
  J(date, '9110', '2900', cost, 'Cost of sales, invoice ' + i);
  const pay = (d, amt) => { const a = r2(amt); payments.push([++payId, i, d, a, pick(c[3] === 'retail' ? ['cash', 'card', 'bank'] : ['bank', 'bank', 'bank', 'card'])]); J(d, '5110', '4010', a, 'Payment ' + payId + ', invoice ' + i); };
  const lateBy = rnd() < 0.3 ? int(5, 40) : -int(0, terms - 2);
  if (status === 'paid') {
    if (rnd() < 0.3) { const part = r2(total * 0.5); pay(day(date, int(1, 10)), part); pay(day(date, Math.max(11, terms + lateBy)), total - part); }
    else pay(day(date, Math.max(1, terms + lateBy)), total);
  } else if (status === 'partial') pay(day(date, int(3, Math.max(4, terms))), total * pick([0.3, 0.4, 0.5, 0.6]));
}
// Purchases: twice a month from suppliers 1–7 (supplier 8 has none), paid 20 days later.
let purId = 0;
for (let m = 0; m < 15; m++) for (const d of ['05', '20']) {
  const y = 2025 + Math.floor(m / 12), mm = String((m % 12) + 1).padStart(2, '0');
  const date = y + '-' + mm + '-' + d;
  const s = int(1, 7);
  const amount = int(120, 330) * 1000;
  purchases.push([++purId, s, date, amount]);
  J(date, '2900', '6010', amount, 'Purchase ' + purId);
  const pd = day(date, 20);
  if (pd <= '2026-03-31') J(pd, '6010', '5110', amount, 'Supplier payment, purchase ' + purId);
}
// Payroll: monthly, paid on the 5th of the next month; depreciation monthly; rent quarterly.
for (let m = 0; m < 15; m++) {
  const y = 2025 + Math.floor(m / 12), mm = String((m % 12) + 1).padStart(2, '0');
  const last = day((m === 11 ? y + 1 : y) + '-' + String(((m + 1) % 12) + 1).padStart(2, '0') + '-01', -1);
  const active = employees.filter((e) => e[4] <= last).reduce((s, e) => s + e[5], 0);
  J(last, '9420', '6710', active, 'Payroll ' + y + '-' + mm);
  J(last, '9420', '0200', 2000, 'Depreciation ' + y + '-' + mm);
  const pd = day(last, 5);
  if (pd <= '2026-03-31') J(pd, '6710', '5110', active, 'Salary paid ' + y + '-' + mm);
  if (m % 3 === 0) J(y + '-' + mm + '-10', '9410', '5110', 18000, 'Rent Q' + (Math.floor((m % 12) / 3) + 1) + ' ' + y);
}
journal.sort((a, b) => (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : a[0] - b[0]));
journal.forEach((r, k) => { r[0] = k + 1; });

const accounts = [
  ['0100', 'Fixed assets', 'asset'], ['0200', 'Accumulated depreciation', 'asset'], ['2900', 'Goods for resale', 'asset'],
  ['4010', 'Trade receivables', 'asset'], ['5010', 'Cash on hand', 'asset'], ['5110', 'Bank account', 'asset'],
  ['6010', 'Trade payables', 'liability'], ['6410', 'Taxes payable', 'liability'], ['6710', 'Salaries payable', 'liability'],
  ['8300', 'Share capital', 'equity'], ['8700', 'Retained earnings', 'equity'], ['9010', 'Sales revenue', 'income'],
  ['9110', 'Cost of goods sold', 'expense'], ['9410', 'Selling expenses', 'expense'], ['9420', 'Administrative expenses', 'expense'],
];
const budgets = [];
for (const [d] of departments) for (let m = 1; m <= 12; m++) {
  const base = employees.filter((e) => e[2] === d).reduce((s, e) => s + e[5], 0);
  budgets.push([d, '2025-' + String(m).padStart(2, '0'), Math.round((base * (1 + int(0, 15) / 100)) / 100) * 100]);
}
const fx = [];
for (let m = 0; m < 15; m++) {
  const y = 2025 + Math.floor(m / 12), mm = String((m % 12) + 1).padStart(2, '0');
  fx.push([y + '-' + mm + '-01', 'USD', r2(12900 + m * 45 + int(-60, 60))]);
  fx.push([y + '-' + mm + '-01', 'EUR', r2(13400 + m * 70 + int(-90, 90))]);
  fx.push([y + '-' + mm + '-01', 'RUB', r2(128 + int(-6, 6) + m * 0.4)]);
}

const DDL = `CREATE TABLE departments (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT);
CREATE TABLE employees (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL, dept_id INTEGER REFERENCES departments(id), position TEXT, hire_date TEXT, salary REAL, manager_id INTEGER REFERENCES employees(id));
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT, segment TEXT, credit_limit REAL);
CREATE TABLE suppliers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT, country TEXT);
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT, price REAL, cost REAL, supplier_id INTEGER REFERENCES suppliers(id));
CREATE TABLE invoices (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), employee_id INTEGER REFERENCES employees(id), inv_date TEXT, due_date TEXT, status TEXT);
CREATE TABLE invoice_lines (id INTEGER PRIMARY KEY, invoice_id INTEGER REFERENCES invoices(id), product_id INTEGER REFERENCES products(id), qty INTEGER, price REAL);
CREATE TABLE payments (id INTEGER PRIMARY KEY, invoice_id INTEGER REFERENCES invoices(id), pay_date TEXT, amount REAL, method TEXT);
CREATE TABLE purchases (id INTEGER PRIMARY KEY, supplier_id INTEGER REFERENCES suppliers(id), pur_date TEXT, amount REAL);
CREATE TABLE accounts (code TEXT PRIMARY KEY, name TEXT NOT NULL, type TEXT);
CREATE TABLE journal (id INTEGER PRIMARY KEY, entry_date TEXT, debit TEXT REFERENCES accounts(code), credit TEXT REFERENCES accounts(code), amount REAL, doc TEXT);
CREATE TABLE budgets (dept_id INTEGER REFERENCES departments(id), month TEXT, amount REAL, PRIMARY KEY (dept_id, month));
CREATE TABLE fx_rates (rate_date TEXT, currency TEXT, rate REAL, PRIMARY KEY (rate_date, currency));
`;

/** The whole database as one SQL script: tables, then data. Run it on an empty in-memory SQLite database. */
export const DB_SCRIPT = DDL + ins('departments', departments) + ins('employees', employees) + ins('customers', customers) +
  ins('suppliers', suppliers) + ins('products', products) + ins('invoices', invoices) + ins('invoice_lines', lines) +
  ins('payments', payments) + ins('purchases', purchases) + ins('accounts', accounts) + ins('journal', journal) +
  ins('budgets', budgets) + ins('fx_rates', fx);

const C = (name, type, ru, uz, en) => [name, type, t3(ru, uz, en)];
/** Table descriptions for the schema browser (columns with type and meaning in three languages). */
export const DB_TABLES = [
  { name: 'departments', rows: departments.length, about: t3('Отделы компании', 'Kompaniya bo‘limlari', 'Company departments'), cols: [
    C('id', 'INTEGER PK', 'номер отдела', 'bo‘lim raqami', 'department id'), C('name', 'TEXT', 'название', 'nomi', 'name'), C('city', 'TEXT', 'город', 'shahar', 'city')] },
  { name: 'employees', rows: employees.length, about: t3('Сотрудники', 'Xodimlar', 'Employees'), cols: [
    C('id', 'INTEGER PK', 'табельный номер', 'tabel raqami', 'employee id'), C('full_name', 'TEXT', 'ФИО', 'F.I.Sh.', 'full name'),
    C('dept_id', 'INTEGER FK', 'отдел → departments.id', 'bo‘lim → departments.id', 'department → departments.id'), C('position', 'TEXT', 'должность', 'lavozim', 'position'),
    C('hire_date', 'TEXT', 'дата приёма (ГГГГ-ММ-ДД)', 'ishga qabul sanasi (YYYY-OO-KK)', 'hire date (YYYY-MM-DD)'), C('salary', 'REAL', 'оклад в месяц, тыс. сум', 'oylik maosh, ming so‘m', 'monthly salary, thousand sum'),
    C('manager_id', 'INTEGER FK', 'руководитель → employees.id (NULL у директора)', 'rahbar → employees.id (direktorda NULL)', 'manager → employees.id (NULL for the CEO)')] },
  { name: 'customers', rows: customers.length, about: t3('Покупатели', 'Xaridorlar', 'Customers'), cols: [
    C('id', 'INTEGER PK', 'код покупателя', 'xaridor kodi', 'customer id'), C('name', 'TEXT', 'название', 'nomi', 'name'), C('city', 'TEXT', 'город (может быть NULL)', 'shahar (NULL bo‘lishi mumkin)', 'city (may be NULL)'),
    C('segment', 'TEXT', 'retail / wholesale / corporate', 'retail / wholesale / corporate', 'retail / wholesale / corporate'), C('credit_limit', 'REAL', 'кредитный лимит, тыс. сум', 'kredit limiti, ming so‘m', 'credit limit, thousand sum')] },
  { name: 'suppliers', rows: suppliers.length, about: t3('Поставщики', 'Yetkazib beruvchilar', 'Suppliers'), cols: [
    C('id', 'INTEGER PK', 'код поставщика', 'yetkazib beruvchi kodi', 'supplier id'), C('name', 'TEXT', 'название', 'nomi', 'name'), C('city', 'TEXT', 'город', 'shahar', 'city'), C('country', 'TEXT', 'страна', 'mamlakat', 'country')] },
  { name: 'products', rows: products.length, about: t3('Товары', 'Tovarlar', 'Products'), cols: [
    C('id', 'INTEGER PK', 'код товара', 'tovar kodi', 'product id'), C('name', 'TEXT', 'название', 'nomi', 'name'), C('category', 'TEXT', 'категория', 'toifa', 'category'),
    C('price', 'REAL', 'цена продажи', 'sotish narxi', 'selling price'), C('cost', 'REAL', 'себестоимость', 'tannarx', 'unit cost'), C('supplier_id', 'INTEGER FK', 'поставщик → suppliers.id', 'yetkazib beruvchi → suppliers.id', 'supplier → suppliers.id')] },
  { name: 'invoices', rows: invoices.length, about: t3('Счета-фактуры на продажу', 'Sotuv hisob-fakturalari', 'Sales invoices'), cols: [
    C('id', 'INTEGER PK', 'номер счёта', 'hisob raqami', 'invoice number'), C('customer_id', 'INTEGER FK', 'покупатель → customers.id', 'xaridor → customers.id', 'customer → customers.id'),
    C('employee_id', 'INTEGER FK', 'менеджер → employees.id', 'menejer → employees.id', 'sales rep → employees.id'), C('inv_date', 'TEXT', 'дата счёта', 'hisob sanasi', 'invoice date'),
    C('due_date', 'TEXT', 'срок оплаты', 'to‘lov muddati', 'due date'), C('status', 'TEXT', 'paid / partial / open / cancelled', 'paid / partial / open / cancelled', 'paid / partial / open / cancelled')] },
  { name: 'invoice_lines', rows: lines.length, about: t3('Строки счетов (что продали)', 'Hisob qatorlari (nima sotildi)', 'Invoice lines (what was sold)'), cols: [
    C('id', 'INTEGER PK', 'номер строки', 'qator raqami', 'line id'), C('invoice_id', 'INTEGER FK', 'счёт → invoices.id', 'hisob → invoices.id', 'invoice → invoices.id'),
    C('product_id', 'INTEGER FK', 'товар → products.id', 'tovar → products.id', 'product → products.id'), C('qty', 'INTEGER', 'количество', 'miqdor', 'quantity'), C('price', 'REAL', 'цена в счёте (бывает скидка 5%)', 'hisobdagi narx (5% chegirma bo‘lishi mumkin)', 'price on the invoice (sometimes 5% off)')] },
  { name: 'payments', rows: payments.length, about: t3('Оплаты от покупателей', 'Xaridorlardan to‘lovlar', 'Customer payments'), cols: [
    C('id', 'INTEGER PK', 'номер оплаты', 'to‘lov raqami', 'payment id'), C('invoice_id', 'INTEGER FK', 'счёт → invoices.id', 'hisob → invoices.id', 'invoice → invoices.id'),
    C('pay_date', 'TEXT', 'дата оплаты', 'to‘lov sanasi', 'payment date'), C('amount', 'REAL', 'сумма', 'summa', 'amount'), C('method', 'TEXT', 'bank / cash / card', 'bank / cash / card', 'bank / cash / card')] },
  { name: 'purchases', rows: purchases.length, about: t3('Закупки у поставщиков', 'Yetkazib beruvchilardan xaridlar', 'Purchases from suppliers'), cols: [
    C('id', 'INTEGER PK', 'номер закупки', 'xarid raqami', 'purchase id'), C('supplier_id', 'INTEGER FK', 'поставщик → suppliers.id', 'yetkazib beruvchi → suppliers.id', 'supplier → suppliers.id'),
    C('pur_date', 'TEXT', 'дата', 'sana', 'date'), C('amount', 'REAL', 'сумма', 'summa', 'amount')] },
  { name: 'accounts', rows: accounts.length, about: t3('План счетов (коды как в НСБУ 21)', 'Hisobvaraqlar rejasi (kodlar 21-BHMSdagidek)', 'Chart of accounts (codes as in NAS 21)'), cols: [
    C('code', 'TEXT PK', 'код счёта', 'hisobvaraq kodi', 'account code'), C('name', 'TEXT', 'название', 'nomi', 'name'), C('type', 'TEXT', 'asset / liability / equity / income / expense', 'asset / liability / equity / income / expense', 'asset / liability / equity / income / expense')] },
  { name: 'journal', rows: journal.length, about: t3('Журнал проводок (Дт / Кт)', 'Buxgalteriya yozuvlari jurnali (Dt / Kt)', 'Journal entries (Dr / Cr)'), cols: [
    C('id', 'INTEGER PK', 'номер проводки', 'yozuv raqami', 'entry id'), C('entry_date', 'TEXT', 'дата', 'sana', 'date'), C('debit', 'TEXT FK', 'счёт дебета → accounts.code', 'debet hisobvarag‘i → accounts.code', 'debit account → accounts.code'),
    C('credit', 'TEXT FK', 'счёт кредита → accounts.code', 'kredit hisobvarag‘i → accounts.code', 'credit account → accounts.code'), C('amount', 'REAL', 'сумма', 'summa', 'amount'), C('doc', 'TEXT', 'основание', 'asos', 'description')] },
  { name: 'budgets', rows: budgets.length, about: t3('Бюджет затрат на персонал по отделам, 2025', 'Bo‘limlar bo‘yicha xodimlar xarajatlari byudjeti, 2025', 'Staff cost budget by department, 2025'), cols: [
    C('dept_id', 'INTEGER FK', 'отдел → departments.id', 'bo‘lim → departments.id', 'department → departments.id'), C('month', 'TEXT', 'месяц ГГГГ-ММ', 'oy YYYY-OO', 'month YYYY-MM'), C('amount', 'REAL', 'бюджет', 'byudjet', 'budget')] },
  { name: 'fx_rates', rows: fx.length, about: t3('Курсы валют ЦБ на 1-е число, сум', 'MB valyuta kurslari oyning 1-sanasiga, so‘m', 'Central bank FX rates on the 1st of the month, sum'), cols: [
    C('rate_date', 'TEXT', 'дата', 'sana', 'date'), C('currency', 'TEXT', 'USD / EUR / RUB', 'USD / EUR / RUB', 'USD / EUR / RUB'), C('rate', 'REAL', 'курс в сумах', 'so‘mdagi kurs', 'rate in sum')] },
];
export const DB_NOTE = t3(
  'Учебная база торговой компании «Navo Trade»: 2025 год и I квартал 2026. Суммы — в тысячах сумов, даты — текст ГГГГ-ММ-ДД. Движок — SQLite. Любые изменения (INSERT, UPDATE, DELETE, CREATE) живут только до кнопки «Сбросить базу» или до следующей задачи.',
  '«Navo Trade» savdo kompaniyasining o‘quv bazasi: 2025 yil va 2026 yil I choragi. Summalar ming so‘mda, sanalar YYYY-OO-KK matni. Dvigatel — SQLite. Har qanday o‘zgarishlar (INSERT, UPDATE, DELETE, CREATE) faqat «Bazani tiklash» tugmasigacha yoki keyingi masalagacha saqlanadi.',
  'Training database of the trading company “Navo Trade”: 2025 and Q1 2026. Amounts are in thousand sum, dates are text YYYY-MM-DD. The engine is SQLite. Any changes (INSERT, UPDATE, DELETE, CREATE) last only until “Reset database” or the next task.');
