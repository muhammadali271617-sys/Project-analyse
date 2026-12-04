// Pack x2 (doubling): new questions for de and bpe, in Russian, Uzbek (Latin) and English.
'use strict';
import { X, XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== de: double entry and ledger accounts ===================== */
XB('de', '123', 'elements', ST('Double entry'), {
  ru: ['К какому элементу отчётности относится этот счёт?', ['Актив', 'Обязательство', 'Капитал', 'Доход', 'Расход']],
  uz: ['Bu schyot hisobotning qaysi elementiga tegishli?', ['Aktiv', 'Majburiyat', 'Kapital', 'Daromad', 'Xarajat']],
  en: ['Which element of the financial statements is this account?', ['Asset', 'Liability', 'Equity', 'Income', 'Expense']],
}, [
  [0, 'Дебиторская задолженность (receivables)', 'Debitorlik qarzi (receivables)', 'Trade receivables'],
  [1, 'Кредиторская задолженность (payables)', 'Kreditorlik qarzi (payables)', 'Trade payables'],
  [2, 'Нераспределённая прибыль (retained earnings)', 'Taqsimlanmagan foyda (retained earnings)', 'Retained earnings'],
  [3, 'Выручка от продаж', 'Sotuvdan tushum', 'Sales revenue'],
  [4, 'Аренда офиса за месяц', 'Ofisning oylik ijarasi', 'Office rent for the month'],
  [0, 'Запасы товаров на складе', 'Ombordagi tovar zaxiralari', 'Inventory held in the warehouse'],
  [1, 'Банковский овердрафт', 'Bank overdrafti', 'Bank overdraft'],
  [2, 'Акционерный капитал (share capital)', 'Aksiyadorlik kapitali (share capital)', 'Share capital'],
  [3, 'Полученные проценты по депозиту', 'Depozit bo‘yicha olingan foizlar', 'Interest received on a deposit'],
  [4, 'Амортизация оборудования за год', 'Uskunaning yillik amortizatsiyasi', 'Depreciation of equipment for the year'],
  [0, 'Предоплата страховки на следующий год', 'Keyingi yil sug‘urtasi uchun oldindan to‘lov', 'Insurance prepaid for next year'],
  [1, 'Начисленная, но не оплаченная зарплата', 'Hisoblangan, ammo to‘lanmagan ish haqi', 'Wages accrued but not yet paid'],
  [1, 'Долгосрочный банковский кредит', 'Uzoq muddatli bank krediti', 'Long-term bank loan'],
  [4, 'Списанная безнадёжная задолженность', 'Hisobdan chiqarilgan umidsiz qarz', 'Irrecoverable debt written off'],
  [3, 'Полученная арендная плата от субарендатора', 'Subijarachidan olingan ijara haqi', 'Rent received from a sub-tenant'],
  [0, 'Деньги в кассе', 'Kassadagi pul', 'Cash in hand'],
  [2, 'Взнос владельца в бизнес (capital introduced)', 'Egasining biznesga qo‘shgan mablag‘i (capital introduced)', 'Capital introduced by the owner'],
  [1, 'Задолженность по налогу с продаж перед государством', 'Davlatga savdo solig‘i bo‘yicha qarz', 'Sales tax owed to the tax authority'],
  [4, 'Себестоимость проданных товаров', 'Sotilgan tovarlar tannarxi', 'Cost of goods sold'],
  [0, 'Компьютеры, которыми пользуется бухгалтерия', 'Buxgalteriya foydalanadigan kompyuterlar', 'Computers used by the accounts department'],
]);

XB('de', '123', 'normal balance', ST('Double entry'), {
  ru: ['Какое сальдо обычно у этого счёта?', ['Дебетовое', 'Кредитовое']],
  uz: ['Bu schyotda odatda qanday saldo bo‘ladi?', ['Debet', 'Kredit']],
  en: ['What balance does this account normally have?', ['Debit', 'Credit']],
}, [
  [0, 'Оборудование (PPE)', 'Uskunalar (PPE)', 'Plant and equipment'],
  [1, 'Выручка', 'Tushum', 'Revenue'],
  [0, 'Коммунальные расходы', 'Kommunal xarajatlar', 'Utilities expense'],
  [1, 'Начисленные расходы (accruals)', 'Hisoblangan xarajatlar (accruals)', 'Accruals'],
  [0, 'Изъятия владельца (drawings)', 'Egasining olib qo‘ygan mablag‘i (drawings)', 'Drawings'],
  [1, 'Накопленная амортизация', 'Jamg‘arilgan amortizatsiya', 'Accumulated depreciation'],
  [0, 'Предоплаченные расходы (prepayments)', 'Oldindan to‘langan xarajatlar (prepayments)', 'Prepayments'],
  [1, 'Резерв под ожидаемые кредитные убытки (allowance)', 'Kutilayotgan kredit zararlari uchun zaxira (allowance)', 'Allowance for receivables'],
  [0, 'Возвраты покупателей (sales returns)', 'Xaridorlar qaytargan tovarlar (sales returns)', 'Sales returns'],
  [1, 'Возвраты поставщикам (purchase returns)', 'Yetkazib beruvchilarga qaytarilgan tovarlar (purchase returns)', 'Purchase returns'],
  [1, 'Эмиссионный доход (share premium)', 'Emissiya daromadi (share premium)', 'Share premium'],
  [0, 'Закупки товаров (purchases)', 'Tovar xaridlari (purchases)', 'Purchases'],
]);

XB('de', '23', 'equation effect', ST('Double entry'), {
  ru: ['Как операция влияет на уравнение «Активы = Капитал + Обязательства»?', ['Активы ↑, обязательства ↑', 'Активы ↑, капитал ↑', 'Один актив ↑, другой ↓', 'Активы ↓, обязательства ↓', 'Активы ↓, капитал ↓']],
  uz: ['Operatsiya «Aktivlar = Kapital + Majburiyatlar» tenglamasiga qanday ta’sir qiladi?', ['Aktivlar ↑, majburiyatlar ↑', 'Aktivlar ↑, kapital ↑', 'Bir aktiv ↑, boshqasi ↓', 'Aktivlar ↓, majburiyatlar ↓', 'Aktivlar ↓, kapital ↓']],
  en: ['How does the transaction affect “Assets = Equity + Liabilities”?', ['Assets ↑, liabilities ↑', 'Assets ↑, equity ↑', 'One asset ↑, another ↓', 'Assets ↓, liabilities ↓', 'Assets ↓, equity ↓']],
}, [
  [0, 'Купили товары в кредит у поставщика', 'Yetkazib beruvchidan tovar nasiyaga olindi', 'Bought goods on credit from a supplier'],
  [1, 'Владелец внёс деньги в бизнес', 'Egasi biznesga pul kiritdi', 'The owner paid cash into the business'],
  [2, 'Купили фургон, заплатив с банковского счёта', 'Bank hisobidan to‘lab furgon sotib olindi', 'Bought a van, paying from the bank account'],
  [3, 'Оплатили поставщику долг с банковского счёта', 'Yetkazib beruvchiga qarz bank hisobidan to‘landi', 'Paid a supplier from the bank account'],
  [4, 'Оплатили аренду за текущий месяц наличными', 'Joriy oy ijarasi naqd pulda to‘landi', 'Paid this month’s rent in cash'],
  [2, 'Покупатель погасил долг, деньги пришли на счёт', 'Xaridor qarzini to‘ladi, pul hisobga tushdi', 'A customer paid what they owed into the bank'],
  [0, 'Получили банковский кредит', 'Bank krediti olindi', 'Received a bank loan'],
  [4, 'Владелец забрал деньги на личные нужды', 'Egasi shaxsiy ehtiyoj uchun pul oldi', 'The owner took cash for personal use'],
  [3, 'Погасили часть банковского кредита', 'Bank kreditining bir qismi to‘landi', 'Repaid part of the bank loan'],
  [1, 'Продали услуги клиенту за наличные', 'Mijozga xizmat naqd pulga sotildi', 'Sold services to a client for cash'],
  [2, 'Сняли наличные с банковского счёта в кассу', 'Bank hisobidan kassaga naqd pul olindi', 'Withdrew cash from the bank for the till'],
  [4, 'Начислили амортизацию оборудования', 'Uskunaga amortizatsiya hisoblandi', 'Charged depreciation on equipment'],
]);

XB('de', '23', 'journal entries', ST('Double entry'), {
  ru: ['Какая проводка правильная для этой операции?', ['Дт Банк / Кт Выручка', 'Дт Дебиторы / Кт Выручка', 'Дт Закупки / Кт Кредиторы', 'Дт Кредиторы / Кт Банк', 'Дт Банк / Кт Дебиторы', 'Дт Расходы / Кт Банк']],
  uz: ['Bu operatsiya uchun qaysi provodka to‘g‘ri?', ['Dt Bank / Kt Tushum', 'Dt Debitorlar / Kt Tushum', 'Dt Xaridlar / Kt Kreditorlar', 'Dt Kreditorlar / Kt Bank', 'Dt Bank / Kt Debitorlar', 'Dt Xarajatlar / Kt Bank']],
  en: ['Which double entry is correct for this transaction?', ['Dr Bank / Cr Revenue', 'Dr Receivables / Cr Revenue', 'Dr Purchases / Cr Payables', 'Dr Payables / Cr Bank', 'Dr Bank / Cr Receivables', 'Dr Expenses / Cr Bank']],
}, [
  [0, 'Продажа товаров, покупатель сразу оплатил картой', 'Tovar sotildi, xaridor darhol karta bilan to‘ladi', 'Goods sold and paid for at once by card'],
  [1, 'Продажа товаров с оплатой через 30 дней', 'Tovar 30 kundan keyin to‘lash sharti bilan sotildi', 'Goods sold on 30 days’ credit'],
  [2, 'Получили товары для перепродажи, счёт оплатим позже', 'Qayta sotish uchun tovar olindi, hisob keyin to‘lanadi', 'Goods for resale received, invoice to be paid later'],
  [3, 'Перечислили деньги поставщику по старому счёту', 'Eski hisob bo‘yicha yetkazib beruvchiga pul o‘tkazildi', 'Paid a supplier for an old invoice'],
  [4, 'Покупатель оплатил счёт прошлого месяца', 'Xaridor o‘tgan oy hisobini to‘ladi', 'A customer paid last month’s invoice'],
  [5, 'Оплатили электричество с банковского счёта', 'Elektr energiyasi bank hisobidan to‘landi', 'Paid for electricity from the bank account'],
  [5, 'Перечислили зарплату сотрудникам', 'Xodimlarga ish haqi o‘tkazildi', 'Paid staff wages from the bank'],
  [1, 'Выставили клиенту счёт за консультацию', 'Mijozga konsultatsiya uchun hisob yuborildi', 'Invoiced a client for consulting work'],
]);

X('de', 'ledger', ST('Double entry'))
  .mcq('1',
    ['Что означает «balance c/d» в Т-счёте?', ['Остаток, переносимый на следующий период, чтобы стороны счёта сравнялись', 'Сумма всех дебетовых записей', 'Ошибка, найденная при сверке', 'Сумма, списанная в прибыль'], 'c/d = carried down: балансирующая сумма в конце периода; в начале нового периода она становится b/d.'],
    ['T-schyotdagi «balance c/d» nimani anglatadi?', ['Tomonlar tenglashishi uchun keyingi davrga o‘tkaziladigan qoldiq', 'Barcha debet yozuvlari yig‘indisi', 'Solishtirishda topilgan xato', 'Foydaga o‘tkazilgan summa'], 'c/d = carried down: davr oxiridagi tenglashtiruvchi summa; yangi davr boshida u b/d bo‘ladi.'],
    ['What does “balance c/d” mean in a T-account?', ['The balance carried down to the next period so both sides are equal', 'The total of all debit entries', 'An error found on reconciliation', 'An amount written off to profit'], 'c/d = carried down: the balancing figure at the period end; it becomes b/d at the start of the next period.'])
  .mcq('1',
    ['Какое правило двойной записи верное?', ['Каждая операция записывается дебетом одного счёта и кредитом другого на одну сумму', 'Каждая операция записывается только по дебету', 'Активы всегда записываются по кредиту', 'Дебет всегда означает поступление денег'], 'Общий дебет всегда равен общему кредиту.'],
    ['Ikki yoqlama yozuvning qaysi qoidasi to‘g‘ri?', ['Har bir operatsiya bir schyot debetida va boshqasi kreditida bir xil summada yoziladi', 'Har bir operatsiya faqat debetda yoziladi', 'Aktivlar doim kreditda yoziladi', 'Debet doim pul kelishini bildiradi'], 'Jami debet doim jami kreditga teng.'],
    ['Which rule of double entry is correct?', ['Every transaction is recorded as a debit in one account and a credit in another for the same amount', 'Every transaction is recorded as a debit only', 'Assets are always credited', 'A debit always means cash coming in'], 'Total debits always equal total credits.'])
  .mcq('2',
    ['На счёте дебиторов: сальдо b/d 4,000, продажи в кредит 15,000, оплаты 12,500, возвраты 500. Сальдо c/d?', ['6,000', '7,000', '5,000', '3,000'], '4,000 + 15,000 − 12,500 − 500 = 6,000 (дебетовое).'],
    ['Debitorlar schyotida: saldo b/d 4,000, nasiyaga sotuv 15,000, to‘lovlar 12,500, qaytarishlar 500. Saldo c/d?', ['6,000', '7,000', '5,000', '3,000'], '4,000 + 15,000 − 12,500 − 500 = 6,000 (debet).'],
    ['Receivables: balance b/d 4,000, credit sales 15,000, receipts 12,500, returns 500. Balance c/d?', ['6,000', '7,000', '5,000', '3,000'], '4,000 + 15,000 − 12,500 − 500 = 6,000 (debit).'])
  .mcq('2',
    ['Кредиторы: сальдо b/d 9,000 (Кт), закупки в кредит 21,000, оплаты 18,000, скидки полученные 600. Сальдо c/d?', ['11,400', '12,600', '12,000', '6,600'], '9,000 + 21,000 − 18,000 − 600 = 11,400 (кредитовое).'],
    ['Kreditorlar: saldo b/d 9,000 (Kt), nasiyaga xaridlar 21,000, to‘lovlar 18,000, olingan chegirmalar 600. Saldo c/d?', ['11,400', '12,600', '12,000', '6,600'], '9,000 + 21,000 − 18,000 − 600 = 11,400 (kredit).'],
    ['Payables: balance b/d 9,000 (Cr), credit purchases 21,000, payments 18,000, discounts received 600. Balance c/d?', ['11,400', '12,600', '12,000', '6,600'], '9,000 + 21,000 − 18,000 − 600 = 11,400 (credit).'])
  .mcq('3',
    ['Владелец забрал товары себе по себестоимости 800. Какая проводка?', ['Дт Drawings 800 / Кт Purchases 800', 'Дт Purchases 800 / Кт Drawings 800', 'Дт Drawings 800 / Кт Sales 800', 'Дт Capital 800 / Кт Cash 800'], 'Товары ушли не на продажу: закупки уменьшаются, изъятия растут.'],
    ['Egasi tovarlarni o‘zi uchun tannarxda 800 ga oldi. Qaysi provodka?', ['Dt Drawings 800 / Kt Purchases 800', 'Dt Purchases 800 / Kt Drawings 800', 'Dt Drawings 800 / Kt Sales 800', 'Dt Capital 800 / Kt Cash 800'], 'Tovarlar sotuvga ketmadi: xaridlar kamayadi, drawings oshadi.'],
    ['The owner took goods costing 800 for personal use. Which entry?', ['Dr Drawings 800 / Cr Purchases 800', 'Dr Purchases 800 / Cr Drawings 800', 'Dr Drawings 800 / Cr Sales 800', 'Dr Capital 800 / Cr Cash 800'], 'The goods were not sold: purchases fall and drawings rise.'])
  .mcq('3',
    ['Капитал на начало 30,000, прибыль 12,000, изъятия 7,000, дополнительный взнос 5,000. Капитал на конец?', ['40,000', '30,000', '54,000', '44,000'], '30,000 + 12,000 + 5,000 − 7,000 = 40,000.'],
    ['Boshlang‘ich kapital 30,000, foyda 12,000, drawings 7,000, qo‘shimcha badal 5,000. Yakuniy kapital?', ['40,000', '30,000', '54,000', '44,000'], '30,000 + 12,000 + 5,000 − 7,000 = 40,000.'],
    ['Opening capital 30,000, profit 12,000, drawings 7,000, extra capital introduced 5,000. Closing capital?', ['40,000', '30,000', '54,000', '44,000'], '30,000 + 12,000 + 5,000 − 7,000 = 40,000.'])
  .tf('1', true,
    ['Расходы и активы обычно имеют дебетовое сальдо.', 'Активы и расходы увеличиваются по дебету.'],
    ['Xarajatlar va aktivlar odatda debet saldoga ega.', 'Aktivlar va xarajatlar debetda ko‘payadi.'],
    ['Expenses and assets normally have debit balances.', 'Assets and expenses increase with a debit.'])
  .tf('1', false,
    ['Кредит счёта «Банк» означает поступление денег.', 'Кредит «Банка» — это выплата; поступление записывают по дебету.'],
    ['«Bank» schyotining krediti pul kelishini bildiradi.', '«Bank» krediti — to‘lov; pul kelishi debetda yoziladi.'],
    ['A credit to the bank account means money coming in.', 'A credit to bank is a payment; receipts are debits.'])
  .tf('2', true,
    ['Счёт закупок (purchases) закрывается в отчёт о прибылях и убытках в конце года.', 'Purchases — счёт расходов, его сальдо переносят в P&L (через себестоимость).'],
    ['Xaridlar (purchases) schyoti yil oxirida foyda va zarar hisobotiga yopiladi.', 'Purchases — xarajat schyoti, saldosi P&L ga (tannarx orqali) o‘tkaziladi.'],
    ['The purchases account is cleared to the statement of profit or loss at the year end.', 'Purchases is an expense account; its balance goes to P&L through cost of sales.'])
  .tf('2', false,
    ['Сальдо счёта активов переносится в P&L в конце каждого года.', 'Счета активов, обязательств и капитала переходят в следующий период (b/d); в P&L закрываются доходы и расходы.'],
    ['Aktiv schyotining saldosi har yil oxirida P&L ga o‘tkaziladi.', 'Aktiv, majburiyat va kapital schyotlari keyingi davrga o‘tadi (b/d); P&L ga daromad va xarajatlar yopiladi.'],
    ['Asset account balances are transferred to P&L at each year end.', 'Asset, liability and equity balances carry forward (b/d); income and expenses are cleared to P&L.']);

/* ===================== bpe: source documents and books of prime entry ===================== */
XB('bpe', '123', 'books', ST('Books of prime entry'), {
  ru: ['В какую книгу первичной записи вносят этот документ или операцию?', ['Sales day book', 'Purchase day book', 'Sales returns day book', 'Purchase returns day book', 'Cash book', 'Petty cash book', 'Journal']],
  uz: ['Bu hujjat yoki operatsiya qaysi birlamchi yozuv kitobiga kiritiladi?', ['Sales day book', 'Purchase day book', 'Sales returns day book', 'Purchase returns day book', 'Cash book', 'Petty cash book', 'Journal']],
  en: ['Which book of prime entry records this document or transaction?', ['Sales day book', 'Purchase day book', 'Sales returns day book', 'Purchase returns day book', 'Cash book', 'Petty cash book', 'Journal']],
}, [
  [0, 'Наш счёт-фактура покупателю за товары в кредит', 'Xaridorga nasiyaga tovar uchun bizning hisob-fakturamiz', 'Our invoice to a customer for goods on credit'],
  [1, 'Счёт поставщика за товары, купленные в кредит', 'Nasiyaga olingan tovarlar uchun yetkazib beruvchi hisobi', 'A supplier’s invoice for goods bought on credit'],
  [2, 'Кредит-нота, которую мы выдали покупателю за возврат', 'Qaytarish uchun xaridorga bergan kredit-notamiz', 'A credit note we issued to a customer for a return'],
  [3, 'Кредит-нота от поставщика за возвращённый нами брак', 'Biz qaytargan brak uchun yetkazib beruvchidan kredit-nota', 'A credit note from a supplier for faulty goods we returned'],
  [4, 'Платёж поставщику банковским переводом', 'Yetkazib beruvchiga bank o‘tkazmasi orqali to‘lov', 'A payment to a supplier by bank transfer'],
  [5, 'Оплата такси для курьера из мелкой кассы', 'Kichik kassadan kuryer uchun taksi to‘lovi', 'A taxi fare for a courier paid from petty cash'],
  [6, 'Исправление ошибки, найденной в прошлом месяце', 'O‘tgan oy topilgan xatoni tuzatish', 'Correction of an error found last month'],
  [6, 'Начисление амортизации за год', 'Yillik amortizatsiyani hisoblash', 'The year’s depreciation charge'],
  [4, 'Покупатель перевёл деньги на банковский счёт', 'Xaridor bank hisobiga pul o‘tkazdi', 'A customer paid money into the bank account'],
  [5, 'Покупка марок и канцтоваров наличными на мелкие суммы', 'Kichik summalarga markalar va kanselyariya naqd sotib olindi', 'Small cash purchase of stamps and stationery'],
  [6, 'Списание безнадёжной дебиторской задолженности', 'Umidsiz debitorlik qarzini hisobdan chiqarish', 'Writing off an irrecoverable debt'],
  [4, 'Продажа за наличные в магазине', 'Do‘konda naqd pulga sotuv', 'A cash sale in the shop'],
  [1, 'Счёт за товары для перепродажи с оплатой через 60 дней', 'Qayta sotish uchun tovarlar hisobi, 60 kundan keyin to‘lanadi', 'An invoice for goods for resale payable in 60 days'],
  [6, 'Покупка оборудования в кредит (не для перепродажи)', 'Uskunani nasiyaga sotib olish (qayta sotish uchun emas)', 'Buying equipment on credit (not for resale)'],
]);

XB('bpe', '123', 'source documents', ST('Source documents'), {
  ru: ['Какой это первичный документ?', ['Quotation', 'Purchase order', 'Goods received note', 'Invoice', 'Credit note', 'Debit note', 'Remittance advice', 'Statement of account']],
  uz: ['Bu qaysi birlamchi hujjat?', ['Quotation', 'Purchase order', 'Goods received note', 'Invoice', 'Credit note', 'Debit note', 'Remittance advice', 'Statement of account']],
  en: ['Which source document is this?', ['Quotation', 'Purchase order', 'Goods received note', 'Invoice', 'Credit note', 'Debit note', 'Remittance advice', 'Statement of account']],
}, [
  [0, 'Поставщик сообщает цену до того, как мы что-то заказали', 'Biz buyurtma berishdan oldin yetkazib beruvchi narxni bildiradi', 'The supplier states a price before anything is ordered'],
  [1, 'Мы официально просим поставщика отгрузить товар', 'Biz yetkazib beruvchidan tovarni jo‘natishni rasman so‘raymiz', 'We formally ask the supplier to send goods'],
  [2, 'Склад подтверждает, сколько товара фактически пришло', 'Ombor qancha tovar haqiqatda kelganini tasdiqlaydi', 'The warehouse confirms how many goods actually arrived'],
  [3, 'Документ с требованием оплаты за отгруженный товар', 'Jo‘natilgan tovar uchun to‘lov talab qiladigan hujjat', 'A document requesting payment for goods supplied'],
  [4, 'Продавец уменьшает долг покупателя из-за возврата', 'Sotuvchi qaytarish sababli xaridor qarzini kamaytiradi', 'The seller reduces the customer’s debt because of a return'],
  [5, 'Покупатель сам просит продавца уменьшить счёт', 'Xaridor sotuvchidan hisobni kamaytirishni o‘zi so‘raydi', 'The buyer asks the seller to reduce an invoice'],
  [6, 'Покупатель прикладывает к платежу список оплачиваемых счетов', 'Xaridor to‘lovga to‘lanayotgan hisoblar ro‘yxatini ilova qiladi', 'The customer sends a list of the invoices being paid with the payment'],
  [7, 'Ежемесячная сводка всех счетов, оплат и остатка долга клиента', 'Mijozning barcha hisoblari, to‘lovlari va qarz qoldig‘i oylik jamlanmasi', 'A monthly summary of a customer’s invoices, payments and balance'],
  [2, 'Подписывается при приёмке, чтобы потом сверить со счётом', 'Qabul qilishda imzolanadi, keyin hisob bilan solishtiriladi', 'Signed on delivery so it can later be matched to the invoice'],
  [7, 'Помогает поставщику и клиенту сверить остатки между собой', 'Yetkazib beruvchi va mijozga qoldiqlarni o‘zaro solishtirishga yordam beradi', 'Helps supplier and customer agree their balances'],
]);

X('bpe', 'postings', ST('Books of prime entry'))
  .mcq('1',
    ['Итог sales day book за месяц — 24,000. Как его разносят в главную книгу?', ['Дт Receivables control 24,000 / Кт Sales 24,000', 'Дт Sales 24,000 / Кт Receivables 24,000', 'Дт Bank 24,000 / Кт Sales 24,000', 'Дт Purchases 24,000 / Кт Payables 24,000'], 'Продажи в кредит увеличивают дебиторов и выручку.'],
    ['Oylik sales day book jami — 24,000. U bosh kitobga qanday o‘tkaziladi?', ['Dt Receivables control 24,000 / Kt Sales 24,000', 'Dt Sales 24,000 / Kt Receivables 24,000', 'Dt Bank 24,000 / Kt Sales 24,000', 'Dt Purchases 24,000 / Kt Payables 24,000'], 'Nasiyaga sotuv debitorlar va tushumni oshiradi.'],
    ['The sales day book total for the month is 24,000. How is it posted to the general ledger?', ['Dr Receivables control 24,000 / Cr Sales 24,000', 'Dr Sales 24,000 / Cr Receivables 24,000', 'Dr Bank 24,000 / Cr Sales 24,000', 'Dr Purchases 24,000 / Cr Payables 24,000'], 'Credit sales increase receivables and revenue.'])
  .mcq('2',
    ['Итог purchase returns day book — 1,300. Какая проводка?', ['Дт Payables control 1,300 / Кт Purchase returns 1,300', 'Дт Purchase returns 1,300 / Кт Payables control 1,300', 'Дт Receivables 1,300 / Кт Sales returns 1,300', 'Дт Bank 1,300 / Кт Purchases 1,300'], 'Возврат поставщику уменьшает наш долг (дебет кредиторов) и закупки (кредит возвратов).'],
    ['Purchase returns day book jami — 1,300. Qaysi provodka?', ['Dt Payables control 1,300 / Kt Purchase returns 1,300', 'Dt Purchase returns 1,300 / Kt Payables control 1,300', 'Dt Receivables 1,300 / Kt Sales returns 1,300', 'Dt Bank 1,300 / Kt Purchases 1,300'], 'Yetkazib beruvchiga qaytarish qarzimizni (kreditorlar debeti) va xaridlarni (qaytarishlar krediti) kamaytiradi.'],
    ['The purchase returns day book total is 1,300. Which entry?', ['Dr Payables control 1,300 / Cr Purchase returns 1,300', 'Dr Purchase returns 1,300 / Cr Payables control 1,300', 'Dr Receivables 1,300 / Cr Sales returns 1,300', 'Dr Bank 1,300 / Cr Purchases 1,300'], 'Returns to suppliers reduce what we owe (debit payables) and purchases (credit returns).'])
  .mcq('2',
    ['Счёт-фактура на 300 ошибочно не попал в sales day book. Что будет?', ['Продажи и дебиторы занижены на 300, но пробный баланс сойдётся', 'Пробный баланс не сойдётся на 300', 'Завышены только дебиторы', 'Ничего, ошибка исправится сама'], 'Это ошибка пропуска (omission): обе стороны проводки пропущены, поэтому TB сходится.'],
    ['300 lik hisob-faktura xato bilan sales day bookga kiritilmagan. Nima bo‘ladi?', ['Sotuv va debitorlar 300 ga kam ko‘rsatiladi, ammo sinov balansi mos keladi', 'Sinov balansi 300 ga mos kelmaydi', 'Faqat debitorlar oshib ketadi', 'Hech narsa, xato o‘zi tuzaladi'], 'Bu tushirib qoldirish xatosi (omission): provodkaning ikki tomoni ham yo‘q, shuning uchun TB mos keladi.'],
    ['An invoice for 300 was left out of the sales day book. What happens?', ['Sales and receivables are understated by 300, but the trial balance still agrees', 'The trial balance is out by 300', 'Only receivables are overstated', 'Nothing, the error corrects itself'], 'This is an error of omission: both sides are missing, so the TB still balances.'])
  .mcq('3',
    ['Для чего нужна сверка заказа, накладной о приёмке (GRN) и счёта поставщика?', ['Чтобы платить только за заказанные и реально полученные товары по согласованной цене', 'Чтобы рассчитать амортизацию', 'Чтобы определить налог на прибыль', 'Чтобы заменить банковскую сверку'], 'Это три документа одной закупки: заказ, приёмка, счёт (three-way match).'],
    ['Buyurtma, qabul nakladnoyi (GRN) va yetkazib beruvchi hisobini solishtirish nima uchun kerak?', ['Faqat buyurtma qilingan va haqiqatda olingan tovarlar uchun kelishilgan narxda to‘lash uchun', 'Amortizatsiyani hisoblash uchun', 'Foyda solig‘ini aniqlash uchun', 'Bank solishtirishini almashtirish uchun'], 'Bu bitta xaridning uchta hujjati: buyurtma, qabul, hisob (three-way match).'],
    ['Why match the purchase order, goods received note and supplier invoice?', ['To pay only for goods that were ordered and actually received, at the agreed price', 'To calculate depreciation', 'To work out income tax', 'To replace the bank reconciliation'], 'These are the three documents of one purchase: order, receipt, invoice (three-way match).'])
  .tf('1', true,
    ['Книги первичной записи помогают не загромождать главную книгу: в неё разносят итоги.', 'Операции сначала собирают в day books, а в главную книгу переносят итоги за период.'],
    ['Birlamchi yozuv kitoblari bosh kitobni to‘ldirib yubormaslikka yordam beradi: unga jami summalar o‘tkaziladi.', 'Operatsiyalar avval day booklarga yig‘iladi, bosh kitobga davr jami o‘tkaziladi.'],
    ['Books of prime entry keep the general ledger uncluttered: only totals are posted to it.', 'Transactions are first listed in day books, and period totals go to the general ledger.'])
  .tf('2', false,
    ['Кредит-нота от поставщика записывается в sales returns day book.', 'Кредит-нота от поставщика — это наш возврат, её записывают в purchase returns day book.'],
    ['Yetkazib beruvchidan kelgan kredit-nota sales returns day bookga yoziladi.', 'Yetkazib beruvchidan kredit-nota — bizning qaytarishimiz, u purchase returns day bookga yoziladi.'],
    ['A credit note received from a supplier is recorded in the sales returns day book.', 'A supplier’s credit note is our return, so it goes in the purchase returns day book.'])
  .tf('2', true,
    ['Cash book может одновременно быть книгой первичной записи и частью главной книги.', 'Во многих системах cash book выполняет обе роли.'],
    ['Cash book bir vaqtning o‘zida birlamchi yozuv kitobi va bosh kitobning bir qismi bo‘lishi mumkin.', 'Ko‘p tizimlarda cash book ikkala vazifani bajaradi.'],
    ['The cash book can be both a book of prime entry and part of the general ledger.', 'In many systems the cash book plays both roles.']);

extEnd();
