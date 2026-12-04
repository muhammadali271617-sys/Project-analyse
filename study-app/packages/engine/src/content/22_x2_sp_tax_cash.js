// Pack x2 (doubling): new questions for sp, tax and cash, in Russian, Uzbek (Latin) and English.
'use strict';
import { X, XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== sp: sales, purchases and discounts ===================== */
XB('sp', '123', 'discount types', ST('Sales and purchases'), {
  ru: ['Какой это вид скидки?', ['Trade discount (торговая)', 'Early settlement discount (за раннюю оплату)', 'Bulk / volume discount (за объём)', 'Не скидка вовсе']],
  uz: ['Bu qanday chegirma turi?', ['Trade discount (savdo chegirmasi)', 'Early settlement discount (erta to‘lov uchun)', 'Bulk / volume discount (hajm uchun)', 'Umuman chegirma emas']],
  en: ['What kind of discount is this?', ['Trade discount', 'Early settlement discount', 'Bulk / volume discount', 'Not a discount at all']],
}, [
  [0, 'Постоянному оптовому клиенту прайс снижен на 10% прямо в счёте', 'Doimiy ulgurji mijozga narx hisobning o‘zida 10% ga kamaytirildi', 'A regular trade customer gets 10% off the list price on the invoice'],
  [1, '2% скидки, если оплатить в течение 10 дней', '10 kun ichida to‘lansa 2% chegirma', '2% off if paid within 10 days'],
  [2, 'При покупке более 1,000 единиц цена за штуку ниже', '1,000 donadan ortiq xaridda dona narxi pastroq', 'A lower unit price for orders over 1,000 units'],
  [3, 'Покупатель вернул бракованные товары и получил кредит-ноту', 'Xaridor brak tovarni qaytarib, kredit-nota oldi', 'The customer returned faulty goods and got a credit note'],
  [1, 'Поставщик предлагает 3% за оплату до конца недели', 'Yetkazib beruvchi hafta oxirigacha to‘lov uchun 3% taklif qiladi', 'A supplier offers 3% for payment by the end of the week'],
  [0, 'Скидка, которая никогда не попадает в учёт отдельной строкой', 'Hisobga hech qachon alohida qator bo‘lib tushmaydigan chegirma', 'A discount never recorded as a separate line in the ledgers'],
  [3, 'Проценты, начисленные покупателю за просрочку', 'Xaridorga kechikish uchun hisoblangan foizlar', 'Interest charged to a customer for paying late'],
  [2, 'Сеть магазинов получает пониженную цену за крупную партию', 'Do‘konlar tarmog‘i katta partiya uchun past narx oladi', 'A store chain gets a reduced price for a large consignment'],
]);

XB('sp', '23', 'discount accounting', ST('Sales and purchases'), {
  ru: ['Как это отражается в учёте?', ['Сразу вычитается из цены, отдельно не учитывается', 'Выручка уменьшается (переменное вознаграждение по IFRS 15)', 'Доход «Discounts received» или уменьшение себестоимости', 'Не отражается вообще']],
  uz: ['Bu hisobda qanday aks etadi?', ['Darhol narxdan ayiriladi, alohida hisobga olinmaydi', 'Tushum kamayadi (IFRS 15 bo‘yicha o‘zgaruvchan to‘lov)', '«Discounts received» daromadi yoki tannarx kamayishi', 'Umuman aks etmaydi']],
  en: ['How is this accounted for?', ['Deducted from the price at once, not recorded separately', 'Revenue is reduced (variable consideration under IFRS 15)', 'Income “Discounts received” or a reduction in cost', 'Not recorded at all']],
}, [
  [0, 'Торговая скидка, которую мы дали покупателю', 'Biz xaridorga bergan savdo chegirmasi', 'A trade discount we give a customer'],
  [1, 'Скидка за раннюю оплату, которой покупатель, скорее всего, воспользуется', 'Xaridor katta ehtimol bilan foydalanadigan erta to‘lov chegirmasi', 'A settlement discount the customer is expected to take'],
  [2, 'Скидка за раннюю оплату, которой воспользовались мы как покупатель', 'Biz xaridor sifatida foydalangan erta to‘lov chegirmasi', 'A settlement discount we took as the buyer'],
  [0, 'Торговая скидка, полученная от поставщика', 'Yetkazib beruvchidan olingan savdo chegirmasi', 'A trade discount received from a supplier'],
  [1, 'Покупатель неожиданно оплатил рано и взял скидку 2%', 'Xaridor kutilmaganda erta to‘lab, 2% chegirma oldi', 'A customer unexpectedly paid early and took the 2% discount'],
  [3, 'Скидку за раннюю оплату предложили, но мы платим через 60 дней', 'Erta to‘lov chegirmasi taklif qilindi, lekin biz 60 kundan keyin to‘laymiz', 'A settlement discount was offered but we pay after 60 days'],
]);

X('sp', 'calculations', ST('Sales and purchases'))
  .mcq('1',
    ['Прайс 5,000, торговая скидка 20%. Какую выручку записать?', ['4,000', '5,000', '1,000', '4,800'], '5,000 × 80% = 4,000. Торговая скидка в учёт не попадает.'],
    ['Narx 5,000, savdo chegirmasi 20%. Qanday tushum yoziladi?', ['4,000', '5,000', '1,000', '4,800'], '5,000 × 80% = 4,000. Savdo chegirmasi hisobga kirmaydi.'],
    ['List price 5,000, trade discount 20%. What revenue is recorded?', ['4,000', '5,000', '1,000', '4,800'], '5,000 × 80% = 4,000. The trade discount is not recorded.'])
  .mcq('2',
    ['Продажа 10,000, скидка за раннюю оплату 3%, покупатель, как ожидается, ею воспользуется. Выручка при продаже?', ['9,700', '10,000', '300', '10,300'], 'Ожидаемую скидку сразу исключают из выручки: 10,000 × 97% = 9,700.'],
    ['Sotuv 10,000, erta to‘lov chegirmasi 3%, xaridor undan foydalanishi kutilmoqda. Sotuvdagi tushum?', ['9,700', '10,000', '300', '10,300'], 'Kutilayotgan chegirma darhol tushumdan chiqariladi: 10,000 × 97% = 9,700.'],
    ['Sale 10,000, 3% settlement discount, the customer is expected to take it. Revenue at the date of sale?', ['9,700', '10,000', '300', '10,300'], 'The expected discount is excluded from revenue at once: 10,000 × 97% = 9,700.'])
  .mcq('2',
    ['Мы купили товары за 8,000 и оплатили рано со скидкой 2%. Какой доход «Discounts received»?', ['160', '8,000', '7,840', '0'], '8,000 × 2% = 160. Дт Payables 8,000 / Кт Bank 7,840, Кт Discounts received 160.'],
    ['Biz 8,000 ga tovar olib, 2% chegirma bilan erta to‘ladik. «Discounts received» daromadi qancha?', ['160', '8,000', '7,840', '0'], '8,000 × 2% = 160. Dt Payables 8,000 / Kt Bank 7,840, Kt Discounts received 160.'],
    ['We bought goods for 8,000 and paid early with a 2% discount. What is “Discounts received”?', ['160', '8,000', '7,840', '0'], '8,000 × 2% = 160. Dr Payables 8,000 / Cr Bank 7,840, Cr Discounts received 160.'])
  .mcq('3',
    ['Прайс 20,000, торговая скидка 10%, затем скидка за раннюю оплату 5% (ожидается). Выручка?', ['17,100', '18,000', '17,000', '19,000'], '20,000 × 90% = 18,000; 18,000 × 95% = 17,100.'],
    ['Narx 20,000, savdo chegirmasi 10%, keyin erta to‘lov chegirmasi 5% (kutilmoqda). Tushum?', ['17,100', '18,000', '17,000', '19,000'], '20,000 × 90% = 18,000; 18,000 × 95% = 17,100.'],
    ['List price 20,000, trade discount 10%, then a 5% settlement discount (expected to be taken). Revenue?', ['17,100', '18,000', '17,000', '19,000'], '20,000 × 90% = 18,000; 18,000 × 95% = 17,100.'])
  .mcq('3',
    ['Выручку записали 9,500 (ждали скидку 5% с 10,000), но покупатель оплатил поздно, всю сумму. Что сделать?', ['Дт Bank 10,000 / Кт Receivables 9,500, Кт Revenue 500', 'Дт Bank 10,000 / Кт Receivables 10,000', 'Дт Discount allowed 500 / Кт Revenue 500', 'Ничего'], 'Скидка не использована, поэтому 500 добавляют к выручке.'],
    ['Tushum 9,500 yozildi (10,000 dan 5% chegirma kutilgan), ammo xaridor kech, to‘liq summani to‘ladi. Nima qilish kerak?', ['Dt Bank 10,000 / Kt Receivables 9,500, Kt Revenue 500', 'Dt Bank 10,000 / Kt Receivables 10,000', 'Dt Discount allowed 500 / Kt Revenue 500', 'Hech narsa'], 'Chegirmadan foydalanilmadi, shuning uchun 500 tushumga qo‘shiladi.'],
    ['Revenue was recorded at 9,500 (a 5% discount on 10,000 was expected), but the customer paid late, in full. What is done?', ['Dr Bank 10,000 / Cr Receivables 9,500, Cr Revenue 500', 'Dr Bank 10,000 / Cr Receivables 10,000', 'Dr Discount allowed 500 / Cr Revenue 500', 'Nothing'], 'The discount was not taken, so 500 is added to revenue.'])
  .tf('1', true,
    ['Торговая скидка уменьшает и выручку продавца, и стоимость закупки покупателя.', 'Обе стороны записывают сумму уже за вычетом торговой скидки.'],
    ['Savdo chegirmasi sotuvchining tushumini ham, xaridorning xarid qiymatini ham kamaytiradi.', 'Ikkala tomon ham summani savdo chegirmasi chiqarilgan holda yozadi.'],
    ['A trade discount reduces both the seller’s revenue and the buyer’s purchase cost.', 'Both sides record the amount after the trade discount.'])
  .tf('2', false,
    ['Скидка за раннюю оплату, полученная нами, уменьшает выручку.', 'Полученная скидка — доход (или уменьшение затрат), а не уменьшение нашей выручки.'],
    ['Biz olgan erta to‘lov chegirmasi tushumni kamaytiradi.', 'Olingan chegirma — daromad (yoki xarajat kamayishi), tushum kamayishi emas.'],
    ['A settlement discount we receive reduces our revenue.', 'A discount received is income (or a cost reduction), not a cut in our revenue.']);

/* ===================== tax: sales tax ===================== */
XB('tax', '123', 'tax treatment', ST('Sales tax'), {
  ru: ['Как поступить с налогом с продаж в этой ситуации?', ['Отдельно на счёт налога (входящий — к возмещению)', 'Включить в стоимость актива или расхода', 'Начислить исходящий налог к уплате', 'Налог не возникает']],
  uz: ['Bu vaziyatda savdo solig‘i bilan nima qilinadi?', ['Alohida soliq schyotiga (kiruvchi — qaytariladi)', 'Aktiv yoki xarajat qiymatiga qo‘shiladi', 'To‘lanadigan chiquvchi soliq hisoblanadi', 'Soliq yuzaga kelmaydi']],
  en: ['How is sales tax treated in this situation?', ['Separately to the tax account (input tax, recoverable)', 'Included in the cost of the asset or expense', 'Output tax charged and payable', 'No tax arises']],
}, [
  [0, 'Зарегистрированная компания купила товар для перепродажи', 'Ro‘yxatdan o‘tgan kompaniya qayta sotish uchun tovar oldi', 'A registered business buys goods for resale'],
  [1, 'Незарегистрированный торговец купил оборудование', 'Ro‘yxatdan o‘tmagan savdogar uskuna sotib oldi', 'An unregistered trader buys equipment'],
  [2, 'Зарегистрированная компания продала товар клиенту', 'Ro‘yxatdan o‘tgan kompaniya mijozga tovar sotdi', 'A registered business sells goods to a customer'],
  [1, 'Купили автомобиль для директора, налог по закону не возмещается', 'Direktor uchun avtomobil olindi, qonun bo‘yicha soliq qaytarilmaydi', 'Bought a car for a director; the tax is irrecoverable by law'],
  [3, 'Продажа товаров, освобождённых от налога (exempt)', 'Soliqdan ozod qilingan (exempt) tovarlarni sotish', 'A sale of exempt goods'],
  [0, 'Зарегистрированная компания оплатила счёт за электричество', 'Ro‘yxatdan o‘tgan kompaniya elektr hisobini to‘ladi', 'A registered business pays an electricity bill'],
  [2, 'Зарегистрированная компания выставила счёт за услуги', 'Ro‘yxatdan o‘tgan kompaniya xizmatlar uchun hisob yubordi', 'A registered business invoices for services'],
  [1, 'Развлечение клиентов, налог по которому возместить нельзя', 'Mijozlarni mehmon qilish, uning solig‘ini qaytarib bo‘lmaydi', 'Client entertaining on which tax cannot be reclaimed'],
  [3, 'Выплата зарплаты сотрудникам', 'Xodimlarga ish haqi to‘lash', 'Paying staff wages'],
  [0, 'Зарегистрированная компания купила офисную мебель', 'Ro‘yxatdan o‘tgan kompaniya ofis mebeli sotib oldi', 'A registered business buys office furniture'],
]);

X('tax', 'calculations', ST('Sales tax'))
  .mcq('1',
    ['Цена без налога 2,000, ставка 20%. Сумма с налогом (gross)?', ['2,400', '2,000', '400', '2,200'], '2,000 × 1.2 = 2,400.'],
    ['Soliqsiz narx 2,000, stavka 20%. Soliq bilan summa (gross)?', ['2,400', '2,000', '400', '2,200'], '2,000 × 1.2 = 2,400.'],
    ['Net price 2,000, tax rate 20%. Gross amount?', ['2,400', '2,000', '400', '2,200'], '2,000 × 1.2 = 2,400.'])
  .mcq('2',
    ['Сумма с налогом 3,600, ставка 20%. Сколько составляет налог?', ['600', '720', '3,000', '300'], '3,600 × 20/120 = 600.'],
    ['Soliq bilan summa 3,600, stavka 20%. Soliq qancha?', ['600', '720', '3,000', '300'], '3,600 × 20/120 = 600.'],
    ['Gross amount 3,600, tax rate 20%. How much is the tax?', ['600', '720', '3,000', '300'], '3,600 × 20/120 = 600.'])
  .mcq('2',
    ['Исходящий налог за квартал 9,000, входящий 6,500. Что происходит?', ['Компания платит 2,500 налоговой', 'Налоговая возвращает 2,500', 'Компания платит 9,000', 'Компания платит 15,500'], 'Output 9,000 − input 6,500 = 2,500 к уплате.'],
    ['Chorak uchun chiquvchi soliq 9,000, kiruvchi 6,500. Nima bo‘ladi?', ['Kompaniya soliq idorasiga 2,500 to‘laydi', 'Soliq idorasi 2,500 qaytaradi', 'Kompaniya 9,000 to‘laydi', 'Kompaniya 15,500 to‘laydi'], 'Output 9,000 − input 6,500 = 2,500 to‘lanadi.'],
    ['Output tax for the quarter is 9,000 and input tax 6,500. What happens?', ['The business pays 2,500 to the tax authority', 'The tax authority refunds 2,500', 'The business pays 9,000', 'The business pays 15,500'], 'Output 9,000 − input 6,500 = 2,500 payable.'])
  .mcq('2',
    ['Продажа в кредит, цена без налога 5,000, налог 20%. Проводка?', ['Дт Receivables 6,000 / Кт Sales 5,000, Кт Sales tax 1,000', 'Дт Receivables 5,000 / Кт Sales 5,000', 'Дт Receivables 6,000 / Кт Sales 6,000', 'Дт Sales tax 1,000, Дт Receivables 5,000 / Кт Sales 6,000'], 'Покупатель должен gross; выручка — net; налог — обязательство.'],
    ['Nasiyaga sotuv, soliqsiz narx 5,000, soliq 20%. Provodka?', ['Dt Receivables 6,000 / Kt Sales 5,000, Kt Sales tax 1,000', 'Dt Receivables 5,000 / Kt Sales 5,000', 'Dt Receivables 6,000 / Kt Sales 6,000', 'Dt Sales tax 1,000, Dt Receivables 5,000 / Kt Sales 6,000'], 'Xaridor gross summani qarzdor; tushum — net; soliq — majburiyat.'],
    ['A credit sale, net price 5,000, tax 20%. The entry?', ['Dr Receivables 6,000 / Cr Sales 5,000, Cr Sales tax 1,000', 'Dr Receivables 5,000 / Cr Sales 5,000', 'Dr Receivables 6,000 / Cr Sales 6,000', 'Dr Sales tax 1,000, Dr Receivables 5,000 / Cr Sales 6,000'], 'The customer owes the gross amount; revenue is net; the tax is a liability.'])
  .mcq('3',
    ['Сальдо счёта налога на начало: 1,200 к уплате. Исходящий 7,000, входящий 4,500, уплачено 1,200. Сальдо на конец?', ['2,500 к уплате', '3,700 к уплате', '2,500 к возмещению', '1,300 к уплате'], '1,200 + 7,000 − 4,500 − 1,200 = 2,500 (кредит, к уплате).'],
    ['Soliq schyotining boshlang‘ich saldosi: 1,200 to‘lanadi. Chiquvchi 7,000, kiruvchi 4,500, to‘langan 1,200. Yakuniy saldo?', ['2,500 to‘lanadi', '3,700 to‘lanadi', '2,500 qaytariladi', '1,300 to‘lanadi'], '1,200 + 7,000 − 4,500 − 1,200 = 2,500 (kredit, to‘lanadi).'],
    ['Opening sales tax balance: 1,200 payable. Output 7,000, input 4,500, paid 1,200. Closing balance?', ['2,500 payable', '3,700 payable', '2,500 receivable', '1,300 payable'], '1,200 + 7,000 − 4,500 − 1,200 = 2,500 (credit, payable).'])
  .tf('1', true,
    ['Для зарегистрированной компании налог с продаж не является ни доходом, ни расходом.', 'Компания лишь собирает налог для государства.'],
    ['Ro‘yxatdan o‘tgan kompaniya uchun savdo solig‘i na daromad, na xarajat.', 'Kompaniya soliqni faqat davlat uchun yig‘adi.'],
    ['For a registered business, sales tax is neither income nor an expense.', 'The business only collects the tax for the government.'])
  .tf('2', false,
    ['Дебетовое сальдо счёта налога с продаж — это сумма к уплате государству.', 'Дебетовое сальдо — налог к возмещению; к уплате — кредитовое.'],
    ['Savdo solig‘i schyotining debet saldosi — davlatga to‘lanadigan summa.', 'Debet saldo — qaytariladigan soliq; to‘lanadigan — kredit.'],
    ['A debit balance on the sales tax account is an amount payable to the government.', 'A debit balance is tax receivable; a payable is a credit balance.']);

/* ===================== cash: cash and petty cash ===================== */
XB('cash', '123', 'cash book side', ST('Cash'), {
  ru: ['На какой стороне кассовой книги (cash book) это записывают?', ['Дебет (поступление)', 'Кредит (выплата)', 'Не записывают в cash book']],
  uz: ['Bu kassa kitobining (cash book) qaysi tomoniga yoziladi?', ['Debet (tushum)', 'Kredit (to‘lov)', 'Cash bookga yozilmaydi']],
  en: ['Which side of the cash book records this?', ['Debit (receipt)', 'Credit (payment)', 'Not recorded in the cash book']],
}, [
  [0, 'Покупатель заплатил по счёту чеком', 'Xaridor hisob bo‘yicha chek bilan to‘ladi', 'A customer paid an invoice by cheque'],
  [1, 'Оплатили аренду переводом', 'Ijara o‘tkazma bilan to‘landi', 'Paid rent by transfer'],
  [2, 'Продали товары в кредит', 'Tovarlar nasiyaga sotildi', 'Sold goods on credit'],
  [0, 'Получили банковский кредит на счёт', 'Hisobga bank krediti olindi', 'A bank loan was paid into the account'],
  [1, 'Банк списал комиссию за обслуживание', 'Bank xizmat ko‘rsatish komissiyasini yechdi', 'The bank deducted service charges'],
  [2, 'Начислили амортизацию', 'Amortizatsiya hisoblandi', 'Charged depreciation'],
  [1, 'Пополнили мелкую кассу с основного счёта', 'Asosiy hisobdan kichik kassa to‘ldirildi', 'Topped up petty cash from the main bank account'],
  [0, 'Банк начислил проценты на остаток', 'Bank qoldiqqa foiz hisobladi', 'The bank credited interest on the balance'],
  [2, 'Получили от поставщика кредит-ноту', 'Yetkazib beruvchidan kredit-nota olindi', 'Received a credit note from a supplier'],
  [1, 'Владелец снял деньги на личные расходы', 'Egasi shaxsiy xarajatlar uchun pul yechdi', 'The owner withdrew cash for personal spending'],
]);

X('cash', 'petty cash', ST('Petty cash'))
  .mcq('1',
    ['Что такое imprest system для мелкой кассы?', ['В начале каждого периода касса пополняется до фиксированной суммы на размер потраченного', 'Касса пополняется на фиксированную сумму каждую неделю, сколько бы ни потратили', 'Мелкая касса не учитывается', 'Касса пополняется только по решению аудитора'], 'Пополнение = сумма расходов по ваучерам, остаток возвращается к imprest.'],
    ['Kichik kassa uchun imprest system nima?', ['Har davr boshida kassa sarflangan summa miqdorida qat’iy summagacha to‘ldiriladi', 'Kassa qancha sarflanganidan qat’i nazar har hafta qat’iy summaga to‘ldiriladi', 'Kichik kassa hisobga olinmaydi', 'Kassa faqat auditor qarori bilan to‘ldiriladi'], 'To‘ldirish = vaucherlar bo‘yicha xarajatlar summasi, qoldiq imprestga qaytadi.'],
    ['What is an imprest system for petty cash?', ['At the start of each period the float is topped up to a fixed amount by the amount spent', 'The float is topped up by a fixed amount each week however much was spent', 'Petty cash is not recorded', 'The float is topped up only when the auditor decides'], 'Top-up = total spent per vouchers, so the balance returns to the imprest.'])
  .mcq('2',
    ['Imprest 400. Ваучеры: такси 45, чай 30, марки 25. Сколько нужно пополнить?', ['100', '400', '300', '0'], '45 + 30 + 25 = 100; остаток 300 + пополнение 100 = 400.'],
    ['Imprest 400. Vaucherlar: taksi 45, choy 30, markalar 25. Qancha to‘ldirish kerak?', ['100', '400', '300', '0'], '45 + 30 + 25 = 100; qoldiq 300 + to‘ldirish 100 = 400.'],
    ['Imprest 400. Vouchers: taxi 45, tea 30, stamps 25. How much is the top-up?', ['100', '400', '300', '0'], '45 + 30 + 25 = 100; balance 300 + top-up 100 = 400.'])
  .mcq('3',
    ['Imprest 250, в кассе 62, ваучеров на 178. Чего не хватает?', ['10 — недостача, нужно расследовать', '62', '178', 'Ничего, всё сходится'], '62 + 178 = 240, а должно быть 250: недостача 10.'],
    ['Imprest 250, kassada 62, vaucherlar 178. Nima yetishmaydi?', ['10 — kamomad, tekshirish kerak', '62', '178', 'Hech narsa, hammasi mos'], '62 + 178 = 240, lekin 250 bo‘lishi kerak: kamomad 10.'],
    ['Imprest 250, cash held 62, vouchers 178. What is missing?', ['10 shortage, to be investigated', '62', '178', 'Nothing, it agrees'], '62 + 178 = 240 instead of 250: a shortage of 10.'])
  .mcq('2',
    ['Как отражают пополнение мелкой кассы на 120 (расходы на канцтовары)?', ['Дт Stationery 120 / Кт Bank 120', 'Дт Bank 120 / Кт Petty cash 120', 'Дт Petty cash 120 / Кт Stationery 120', 'Дт Stationery 120 / Кт Petty cash 120 и больше ничего'], 'Расходы признаются, деньги на пополнение идут с банковского счёта (через petty cash).'],
    ['Kichik kassani 120 ga to‘ldirish (kanselyariya xarajatlari) qanday aks etadi?', ['Dt Stationery 120 / Kt Bank 120', 'Dt Bank 120 / Kt Petty cash 120', 'Dt Petty cash 120 / Kt Stationery 120', 'Dt Stationery 120 / Kt Petty cash 120 va boshqa hech narsa'], 'Xarajat tan olinadi, to‘ldirish puli bank hisobidan keladi (petty cash orqali).'],
    ['How is a petty cash top-up of 120 (stationery spent) recorded overall?', ['Dr Stationery 120 / Cr Bank 120', 'Dr Bank 120 / Cr Petty cash 120', 'Dr Petty cash 120 / Cr Stationery 120', 'Dr Stationery 120 / Cr Petty cash 120 and nothing else'], 'The expense is recognised and the top-up cash comes from the bank (through petty cash).'])
  .tf('1', true,
    ['Каждая выплата из мелкой кассы должна подтверждаться ваучером.', 'Ваучер — основа для записи и контроля.'],
    ['Kichik kassadan har bir to‘lov vaucher bilan tasdiqlanishi kerak.', 'Vaucher — yozuv va nazorat uchun asos.'],
    ['Every petty cash payment should be backed by a voucher.', 'The voucher is the basis for recording and control.'])
  .tf('2', false,
    ['Мелкая касса подходит для оплаты крупных счетов поставщиков.', 'Мелкая касса — только для небольших повседневных расходов.'],
    ['Kichik kassa yirik yetkazib beruvchi hisoblarini to‘lash uchun mos.', 'Kichik kassa — faqat kichik kundalik xarajatlar uchun.'],
    ['Petty cash is suitable for paying large supplier invoices.', 'Petty cash is only for small day-to-day expenses.']);

XB('cash', '23', 'controls', ST('Cash'), {
  ru: ['Какой контроль над денежными средствами здесь описан?', ['Разделение обязанностей', 'Физическая защита', 'Регулярная сверка', 'Авторизация (утверждение)']],
  uz: ['Bu yerda pul mablag‘lari ustidan qaysi nazorat tasvirlangan?', ['Vazifalarni ajratish', 'Jismoniy himoya', 'Muntazam solishtirish', 'Avtorizatsiya (tasdiqlash)']],
  en: ['Which control over cash is described here?', ['Segregation of duties', 'Physical security', 'Regular reconciliation', 'Authorisation']],
}, [
  [0, 'Кто принимает деньги, тот не ведёт учёт дебиторов', 'Pul qabul qiluvchi debitorlar hisobini yuritmaydi', 'The person who receives cash does not keep the receivables ledger'],
  [1, 'Мелкая касса хранится в запирающемся ящике', 'Kichik kassa qulflanadigan qutida saqlanadi', 'Petty cash is kept in a locked box'],
  [2, 'Каждый месяц cash book сверяют с банковской выпиской', 'Har oy cash book bank ko‘chirmasi bilan solishtiriladi', 'The cash book is agreed to the bank statement every month'],
  [3, 'Платежи свыше 5,000 подписывают два директора', '5,000 dan ortiq to‘lovlarni ikki direktor imzolaydi', 'Payments over 5,000 are signed by two directors'],
  [1, 'Выручку каждый день сдают в банк', 'Tushum har kuni bankka topshiriladi', 'Takings are banked every day'],
  [2, 'Внезапный пересчёт кассы сотрудником, не отвечающим за неё', 'Kassaga javobgar bo‘lmagan xodim tomonidan kutilmagan sanash', 'A surprise cash count by someone not responsible for the float'],
  [3, 'Ваучер мелкой кассы подписывает руководитель', 'Kichik kassa vaucherini rahbar imzolaydi', 'A manager signs each petty cash voucher'],
  [0, 'Один сотрудник готовит платёж, другой его отправляет', 'Bir xodim to‘lovni tayyorlaydi, boshqasi yuboradi', 'One person prepares a payment and another releases it'],
]);

extEnd();
