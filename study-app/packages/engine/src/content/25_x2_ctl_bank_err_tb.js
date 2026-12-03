// Pack x2 (doubling): new questions for ctl, bank, err and tb, in Russian, Uzbek (Latin) and English.
'use strict';
import { X, XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== ctl: control accounts and reconciliations ===================== */
XB('ctl', '123', 'receivables control side', ST('Control accounts'), {
  ru: ['Где это отражается в контрольном счёте дебиторов (receivables control)?', ['Дебет', 'Кредит', 'Не отражается']],
  uz: ['Bu debitorlar nazorat schyotida (receivables control) qayerda aks etadi?', ['Debet', 'Kredit', 'Aks etmaydi']],
  en: ['Where does this go in the receivables control account?', ['Debit', 'Credit', 'Not recorded there']],
}, [
  [0, 'Продажи в кредит', 'Nasiyaga sotuvlar', 'Credit sales'],
  [1, 'Оплаты от покупателей', 'Xaridorlardan to‘lovlar', 'Cash received from customers'],
  [1, 'Возвраты от покупателей (sales returns)', 'Xaridorlardan qaytarishlar (sales returns)', 'Sales returns'],
  [1, 'Списание безнадёжного долга', 'Umidsiz qarzni hisobdan chiqarish', 'Irrecoverable debts written off'],
  [2, 'Продажи за наличные', 'Naqd pulga sotuvlar', 'Cash sales'],
  [0, 'Возврат покупателю его переплаты (refund)', 'Xaridorga ortiqcha to‘lovini qaytarish (refund)', 'A refund paid to a customer who overpaid'],
  [1, 'Взаимозачёт с кредиторами (contra)', 'Kreditorlar bilan o‘zaro hisob (contra)', 'Contra with the payables ledger'],
  [0, 'Чек покупателя вернулся неоплаченным (dishonoured)', 'Xaridor cheki to‘lanmay qaytdi (dishonoured)', 'A customer’s cheque was dishonoured'],
  [2, 'Изменение резерва под кредитные убытки', 'Kredit zararlari zaxirasining o‘zgarishi', 'A change in the allowance for receivables'],
  [1, 'Скидка за раннюю оплату, которой воспользовался покупатель', 'Xaridor foydalangan erta to‘lov chegirmasi', 'A settlement discount taken by a customer'],
  [0, 'Проценты за просрочку, начисленные покупателю', 'Xaridorga kechikish uchun hisoblangan foizlar', 'Interest charged to a customer on an overdue account'],
  [2, 'Торговая скидка покупателю', 'Xaridorga savdo chegirmasi', 'A trade discount to a customer'],
]);

XB('ctl', '23', 'where to correct', ST('Control account reconciliations'), {
  ru: ['При сверке контрольного счёта со списком лицевых счетов: что исправлять?', ['Только контрольный счёт', 'Только список лицевых счетов', 'И то, и другое']],
  uz: ['Nazorat schyotini shaxsiy hisoblar ro‘yxati bilan solishtirishda: nimani tuzatish kerak?', ['Faqat nazorat schyoti', 'Faqat shaxsiy hisoblar ro‘yxati', 'Ikkalasi ham']],
  en: ['Reconciling the control account with the list of ledger balances: what needs correcting?', ['Only the control account', 'Only the list of balances', 'Both']],
}, [
  [0, 'Итог sales day book занижен на 1,000', 'Sales day book jami 1,000 ga kam hisoblangan', 'The sales day book was undercast by 1,000'],
  [1, 'Сальдо одного клиента не включили в список', 'Bitta mijozning saldosi ro‘yxatga kiritilmagan', 'One customer’s balance was left off the list'],
  [1, 'Счёт клиента правильно записан в day book, но разнесён на лицевой счёт с ошибкой', 'Mijoz hisobi day bookda to‘g‘ri, lekin shaxsiy hisobga xato bilan o‘tkazilgan', 'An invoice is right in the day book but posted wrongly to the customer’s account'],
  [0, 'Взаимозачёт (contra) не отражён в контрольном счёте', 'O‘zaro hisob (contra) nazorat schyotida aks ettirilmagan', 'A contra was not recorded in the control account'],
  [2, 'Списание безнадёжного долга не сделано нигде', 'Umidsiz qarzni hisobdan chiqarish hech qayerda qilinmagan', 'An irrecoverable debt was not written off anywhere'],
  [1, 'Кредитовое сальдо клиента в списке показано как дебетовое', 'Ro‘yxatda mijozning kredit saldosi debet sifatida ko‘rsatilgan', 'A customer’s credit balance was listed as a debit'],
  [0, 'Возвраты в контрольном счёте записаны по дебету', 'Nazorat schyotida qaytarishlar debetga yozilgan', 'Returns were debited to the control account'],
  [2, 'Счёт-фактура вообще не попал в sales day book', 'Hisob-faktura umuman sales day bookga kiritilmagan', 'An invoice was left out of the sales day book entirely'],
]);

X('ctl', 'calculations', ST('Control accounts'))
  .mcq('2',
    ['Контрольный счёт кредиторов: на начало 14,000, закупки в кредит 60,000, оплаты 55,000, возвраты 2,000, contra 1,000. Сальдо на конец?', ['16,000', '18,000', '20,000', '14,000'], '14,000 + 60,000 − 55,000 − 2,000 − 1,000 = 16,000.'],
    ['Kreditorlar nazorat schyoti: boshida 14,000, nasiyaga xaridlar 60,000, to‘lovlar 55,000, qaytarishlar 2,000, contra 1,000. Yakuniy saldo?', ['16,000', '18,000', '20,000', '14,000'], '14,000 + 60,000 − 55,000 − 2,000 − 1,000 = 16,000.'],
    ['Payables control: opening 14,000, credit purchases 60,000, payments 55,000, returns 2,000, contra 1,000. Closing balance?', ['16,000', '18,000', '20,000', '14,000'], '14,000 + 60,000 − 55,000 − 2,000 − 1,000 = 16,000.'])
  .mcq('3',
    ['Контрольный счёт дебиторов 31,200, список 30,600. Найдено: оплата 600 не разнесена на лицевой счёт клиента. Что дальше?', ['Список уменьшить на 600: станет 30,000, расхождение 1,200 осталось', 'Контрольный счёт уменьшить на 600: оба 30,600', 'Ничего, всё сошлось', 'Список увеличить на 600'], 'Оплата уменьшает долг клиента, значит список уменьшается до 30,000; разница с 31,200 нужно искать дальше.'],
    ['Debitorlar nazorat schyoti 31,200, ro‘yxat 30,600. Topildi: 600 lik to‘lov mijoz shaxsiy hisobiga o‘tkazilmagan. Keyin nima?', ['Ro‘yxatni 600 ga kamaytirish: 30,000 bo‘ladi, 1,200 farq qoladi', 'Nazorat schyotini 600 ga kamaytirish: ikkalasi 30,600', 'Hech narsa, hammasi mos', 'Ro‘yxatni 600 ga oshirish'], 'To‘lov mijoz qarzini kamaytiradi, demak ro‘yxat 30,000 ga tushadi; 31,200 bilan farqni yana qidirish kerak.'],
    ['Receivables control 31,200, list of balances 30,600. Found: a receipt of 600 was not posted to the customer’s account. What next?', ['Reduce the list by 600 to 30,000; a difference of 1,200 remains', 'Reduce the control account by 600 so both are 30,600', 'Nothing, it agrees', 'Increase the list by 600'], 'The receipt reduces what the customer owes, so the list falls to 30,000; the gap to 31,200 still needs finding.'])
  .tf('1', true,
    ['Контрольный счёт — это итоговый счёт в главной книге, а лицевые счета клиентов ведутся отдельно.', 'Контрольный счёт помогает быстро найти ошибки и проверить точность.'],
    ['Nazorat schyoti — bosh kitobdagi umumiy schyot, mijozlarning shaxsiy hisoblari alohida yuritiladi.', 'Nazorat schyoti xatolarni tez topish va aniqlikni tekshirishga yordam beradi.'],
    ['A control account is a total account in the general ledger; customers’ individual accounts are kept separately.', 'The control account helps find errors quickly and check accuracy.']);

/* ===================== bank: bank reconciliations ===================== */
XB('bank', '123', 'where to adjust', ST('Bank reconciliations'), {
  ru: ['Что делать с этим пунктом при банковской сверке?', ['Исправить кассовую книгу (cash book)', 'Показать в сверке (поправка к выписке банка)', 'Ничего, расхождения нет']],
  uz: ['Bank solishtirishida bu band bilan nima qilinadi?', ['Kassa kitobini (cash book) tuzatish', 'Solishtirishda ko‘rsatish (bank ko‘chirmasiga tuzatish)', 'Hech narsa, farq yo‘q']],
  en: ['How is this item dealt with in a bank reconciliation?', ['Correct the cash book', 'Show it in the reconciliation (adjust the statement balance)', 'Nothing, there is no difference']],
}, [
  [0, 'Банковская комиссия, которую мы не записали', 'Biz yozmagan bank komissiyasi', 'Bank charges we had not recorded'],
  [1, 'Выписанный нами чек, ещё не предъявленный в банк (unpresented)', 'Biz yozgan, bankka hali taqdim etilmagan chek (unpresented)', 'A cheque we wrote that has not yet been presented'],
  [1, 'Деньги, внесённые в последний день, ещё не зачислены (outstanding lodgement)', 'Oxirgi kuni kiritilgan, hali hisobga tushmagan pul (outstanding lodgement)', 'Cash paid in on the last day, not yet credited'],
  [0, 'Автоплатёж по кредиту (direct debit), не записанный в cash book', 'Cash bookga yozilmagan kredit bo‘yicha avtoto‘lov (direct debit)', 'A direct debit for a loan not recorded in the cash book'],
  [0, 'Чек клиента вернулся неоплаченным', 'Mijoz cheki to‘lanmay qaytdi', 'A customer’s cheque was dishonoured'],
  [0, 'Проценты, начисленные банком на остаток', 'Bank qoldiqqa hisoblagan foizlar', 'Interest credited by the bank'],
  [0, 'Ошибка в cash book: платёж 450 записан как 540', 'Cash bookda xato: 450 lik to‘lov 540 deb yozilgan', 'A cash book error: a payment of 450 was entered as 540'],
  [1, 'Ошибка банка: чужой платёж списан с нашего счёта', 'Bank xatosi: boshqa birovning to‘lovi hisobimizdan yechilgan', 'A bank error: someone else’s payment was charged to our account'],
  [0, 'Клиент перевёл деньги напрямую на счёт, мы не знали', 'Mijoz pulni to‘g‘ridan-to‘g‘ri hisobga o‘tkazdi, biz bilmagandik', 'A customer paid directly into the account without our knowledge'],
  [2, 'Платёж записан и в cash book, и в выписке в один день', 'To‘lov bir kunda ham cash bookda, ham ko‘chirmada yozilgan', 'A payment is in both the cash book and the statement on the same day'],
  [0, 'Регулярный платёж (standing order) за аренду не записан', 'Ijara uchun muntazam to‘lov (standing order) yozilmagan', 'A standing order for rent was not recorded'],
  [1, 'Чек поставщику отправлен 30 декабря, банк провёл его 4 января', 'Yetkazib beruvchiga chek 30 dekabrda yuborildi, bank uni 4 yanvarda o‘tkazdi', 'A cheque sent to a supplier on 30 December cleared on 4 January'],
]);

X('bank', 'calculations', ST('Bank reconciliations'))
  .mcq('2',
    ['Сальдо по выписке 8,200 (в плюсе). Непредъявленные чеки 1,500, незачисленные поступления 900. Правильное сальдо по cash book?', ['7,600', '8,800', '9,800', '6,400'], '8,200 − 1,500 + 900 = 7,600.'],
    ['Ko‘chirma bo‘yicha saldo 8,200 (musbat). Taqdim etilmagan cheklar 1,500, hisobga tushmagan tushumlar 900. Cash book bo‘yicha to‘g‘ri saldo?', ['7,600', '8,800', '9,800', '6,400'], '8,200 − 1,500 + 900 = 7,600.'],
    ['Bank statement balance 8,200 (in funds). Unpresented cheques 1,500, outstanding lodgements 900. Correct cash book balance?', ['7,600', '8,800', '9,800', '6,400'], '8,200 − 1,500 + 900 = 7,600.'])
  .mcq('2',
    ['Cash book 3,000 (дебет). Не записаны: комиссия 40, проценты полученные 25, direct debit 300. Исправленное сальдо?', ['2,685', '3,315', '2,735', '3,000'], '3,000 − 40 + 25 − 300 = 2,685.'],
    ['Cash book 3,000 (debet). Yozilmagan: komissiya 40, olingan foizlar 25, direct debit 300. Tuzatilgan saldo?', ['2,685', '3,315', '2,735', '3,000'], '3,000 − 40 + 25 − 300 = 2,685.'],
    ['Cash book 3,000 (debit). Not recorded: charges 40, interest received 25, direct debit 300. Corrected balance?', ['2,685', '3,315', '2,735', '3,000'], '3,000 − 40 + 25 − 300 = 2,685.'])
  .mcq('3',
    ['Выписка показывает овердрафт 1,200. Непредъявленные чеки 800, незачисленные поступления 2,500. Сальдо по cash book?', ['500 в плюсе', '500 овердрафт', '2,900 овердрафт', '1,900 в плюсе'], '−1,200 − 800 + 2,500 = +500.'],
    ['Ko‘chirmada 1,200 overdraft. Taqdim etilmagan cheklar 800, hisobga tushmagan tushumlar 2,500. Cash book bo‘yicha saldo?', ['500 musbat', '500 overdraft', '2,900 overdraft', '1,900 musbat'], '−1,200 − 800 + 2,500 = +500.'],
    ['The statement shows an overdraft of 1,200. Unpresented cheques 800, outstanding lodgements 2,500. Cash book balance?', ['500 in funds', '500 overdrawn', '2,900 overdrawn', '1,900 in funds'], '−1,200 − 800 + 2,500 = +500.'])
  .tf('1', false,
    ['В выписке банка наш остаток в плюсе показан по дебету.', 'Для банка мы кредитор, поэтому положительный остаток в выписке — кредитовый.'],
    ['Bank ko‘chirmasida bizning musbat qoldiq debetda ko‘rsatiladi.', 'Bank uchun biz kreditormiz, shuning uchun ko‘chirmadagi musbat qoldiq — kredit.'],
    ['On the bank statement a positive balance appears as a debit.', 'To the bank we are a creditor, so money in the account shows as a credit.']);

/* ===================== err: correction of errors and suspense ===================== */
XB('err', '123', 'error type', ST('Errors'), {
  ru: ['Какой это тип ошибки?', ['Ошибка пропуска (omission)', 'Ошибка принципа (principle)', 'Ошибка отнесения (commission)', 'Ошибка первичной записи (original entry)', 'Обратная проводка (reversal)', 'Компенсирующая ошибка', 'Ошибка транспозиции цифр']],
  uz: ['Bu qanday xato turi?', ['Tushirib qoldirish xatosi (omission)', 'Tamoyil xatosi (principle)', 'Noto‘g‘ri schyotga yozish (commission)', 'Birlamchi yozuv xatosi (original entry)', 'Teskari provodka (reversal)', 'Kompensatsiyalovchi xato', 'Raqamlar o‘rnini almashtirish xatosi']],
  en: ['What type of error is this?', ['Error of omission', 'Error of principle', 'Error of commission', 'Error of original entry', 'Reversal of entries', 'Compensating error', 'Transposition error']],
}, [
  [0, 'Счёт поставщика потеряли и нигде не записали', 'Yetkazib beruvchi hisobi yo‘qolgan va hech qayerda yozilmagan', 'A supplier invoice was lost and never recorded'],
  [1, 'Покупку фургона записали как расходы на транспорт', 'Furgon xaridi transport xarajatlari deb yozilgan', 'A van purchase was recorded as motor expenses'],
  [2, 'Оплату от клиента Алиева разнесли на счёт клиента Валиева', 'Aliyev mijozidan to‘lov Valiyev mijozining hisobiga yozilgan', 'A payment from customer Allen was posted to customer Ellis'],
  [3, 'Счёт на 1,200 записали в day book как 120, и обе стороны проводки на 120', '1,200 lik hisob day bookga 120 deb yozilgan, provodkaning ikkala tomoni 120', 'An invoice for 1,200 was entered in the day book as 120 and posted both sides at 120'],
  [4, 'Оплату аренды записали Дт Банк / Кт Аренда', 'Ijara to‘lovi Dt Bank / Kt Ijara deb yozilgan', 'A rent payment was recorded Dr Bank / Cr Rent'],
  [5, 'Расходы на рекламу завышены на 200, и продажи тоже завышены на 200', 'Reklama xarajatlari 200 ga oshirilgan, sotuvlar ham 200 ga oshirilgan', 'Advertising was overstated by 200 and sales were also overstated by 200'],
  [6, 'Сумму 5,430 записали как 5,340', '5,430 summasi 5,340 deb yozilgan', '5,430 was recorded as 5,340'],
  [1, 'Ремонт здания капитализировали в стоимость здания', 'Bino ta’miri bino qiymatiga kapitallashtirilgan', 'Building repairs were capitalised to the building'],
  [2, 'Расходы на электричество записали на счёт телефона', 'Elektr xarajatlari telefon schyotiga yozilgan', 'Electricity costs were posted to the telephone account'],
  [0, 'Продажу в кредит забыли занести в sales day book', 'Nasiyaga sotuv sales day bookga kiritilmagan', 'A credit sale was left out of the sales day book'],
  [4, 'Получение денег от клиента записали Дт Дебиторы / Кт Банк', 'Mijozdan pul olish Dt Debitorlar / Kt Bank deb yozilgan', 'Cash from a customer was recorded Dr Receivables / Cr Bank'],
  [1, 'Изъятия владельца записали как зарплату', 'Egasining olgan mablag‘i ish haqi deb yozilgan', 'The owner’s drawings were recorded as wages'],
]);

XB('err', '23', 'suspense', ST('Suspense accounts'), {
  ru: ['Влияет ли эта ошибка на счёт suspense (нарушает ли она баланс)?', ['Да, нужна запись через suspense', 'Нет, пробный баланс сходится']],
  uz: ['Bu xato suspense schyotiga ta’sir qiladimi (balansni buzadimi)?', ['Ha, suspense orqali yozuv kerak', 'Yo‘q, sinov balansi mos keladi']],
  en: ['Does this error affect the suspense account (does it unbalance the TB)?', ['Yes, it is corrected through suspense', 'No, the trial balance still agrees']],
}, [
  [0, 'Дебет записали, а кредит забыли', 'Debet yozilgan, kredit esa unutilgan', 'The debit was posted but the credit was forgotten'],
  [1, 'Обе стороны проводки записаны на неправильный счёт того же типа', 'Provodkaning ikkala tomoni bir xil turdagi noto‘g‘ri schyotga yozilgan', 'Both sides were posted, one to the wrong account of the same type'],
  [0, 'Дебет 300, кредит 30', 'Debet 300, kredit 30', 'Debit of 300 and credit of 30'],
  [1, 'Операция полностью пропущена', 'Operatsiya to‘liq tushirib qoldirilgan', 'The transaction was omitted entirely'],
  [0, 'Итог sales day book занижен, а разнесли его только в счёт продаж', 'Sales day book jami kam hisoblangan va faqat sotuvlar schyotiga o‘tkazilgan', 'The sales day book total was undercast and posted only to sales'],
  [1, 'Обратная проводка: дебет и кредит перепутаны', 'Teskari provodka: debet va kredit almashib qolgan', 'Reversal: debit and credit swapped'],
  [0, 'Две записи по дебету вместо дебета и кредита', 'Debet va kredit o‘rniga ikkita debet yozuvi', 'Two debit entries instead of a debit and a credit'],
  [1, 'Ошибка принципа: актив записан как расход', 'Tamoyil xatosi: aktiv xarajat sifatida yozilgan', 'Error of principle: an asset was recorded as an expense'],
  [0, 'Сальдо счёта не перенесли в пробный баланс', 'Schyot saldosi sinov balansiga o‘tkazilmagan', 'An account balance was left out of the trial balance'],
  [1, 'Ошибка первичной записи в day book', 'Day bookdagi birlamchi yozuv xatosi', 'An error of original entry in the day book'],
]);

X('err', 'corrections', ST('Errors'))
  .mcq('2',
    ['Покупку станка 5,000 записали Дт Ремонт / Кт Банк. Исправляющая проводка?', ['Дт PPE 5,000 / Кт Ремонт 5,000', 'Дт Ремонт 5,000 / Кт PPE 5,000', 'Дт PPE 5,000 / Кт Suspense 5,000', 'Дт PPE 5,000 / Кт Банк 5,000'], 'Банк записан правильно; переносим сумму из расходов в актив.'],
    ['5,000 lik stanok xaridi Dt Ta’mir / Kt Bank deb yozilgan. Tuzatuvchi provodka?', ['Dt PPE 5,000 / Kt Ta’mir 5,000', 'Dt Ta’mir 5,000 / Kt PPE 5,000', 'Dt PPE 5,000 / Kt Suspense 5,000', 'Dt PPE 5,000 / Kt Bank 5,000'], 'Bank to‘g‘ri yozilgan; summani xarajatdan aktivga o‘tkazamiz.'],
    ['A machine costing 5,000 was recorded Dr Repairs / Cr Bank. Correcting entry?', ['Dr PPE 5,000 / Cr Repairs 5,000', 'Dr Repairs 5,000 / Cr PPE 5,000', 'Dr PPE 5,000 / Cr Suspense 5,000', 'Dr PPE 5,000 / Cr Bank 5,000'], 'The bank entry is right; move the amount from expenses to the asset.'])
  .mcq('3',
    ['Оплату поставщику 700 записали только по кредиту банка, дебет кредиторов пропущен. Исправление?', ['Дт Payables 700 / Кт Suspense 700', 'Дт Suspense 700 / Кт Payables 700', 'Дт Bank 700 / Кт Payables 700', 'Дт Payables 1,400 / Кт Suspense 1,400'], 'Не хватает дебета 700, его делают против suspense.'],
    ['Yetkazib beruvchiga 700 to‘lov faqat bank kreditida yozilgan, kreditorlar debeti tushib qolgan. Tuzatish?', ['Dt Payables 700 / Kt Suspense 700', 'Dt Suspense 700 / Kt Payables 700', 'Dt Bank 700 / Kt Payables 700', 'Dt Payables 1,400 / Kt Suspense 1,400'], '700 debet yetishmaydi, u suspensega qarshi yoziladi.'],
    ['A payment of 700 to a supplier was credited to bank only; the payables debit was missed. Correction?', ['Dr Payables 700 / Cr Suspense 700', 'Dr Suspense 700 / Cr Payables 700', 'Dr Bank 700 / Cr Payables 700', 'Dr Payables 1,400 / Cr Suspense 1,400'], 'The missing 700 debit is made against suspense.'])
  .mcq('3',
    ['Расходы на аренду 900 записали по кредиту счёта аренды (вместо дебета), банк записан верно. Исправление?', ['Дт Rent 1,800 / Кт Suspense 1,800', 'Дт Rent 900 / Кт Suspense 900', 'Дт Suspense 1,800 / Кт Rent 1,800', 'Дт Rent 900 / Кт Bank 900'], 'Нужно убрать кредит 900 и сделать дебет 900: всего Дт 1,800 против suspense.'],
    ['900 lik ijara xarajati ijara schyotining kreditiga yozilgan (debet o‘rniga), bank to‘g‘ri. Tuzatish?', ['Dt Rent 1,800 / Kt Suspense 1,800', 'Dt Rent 900 / Kt Suspense 900', 'Dt Suspense 1,800 / Kt Rent 1,800', 'Dt Rent 900 / Kt Bank 900'], '900 kreditni olib tashlab, 900 debet qilish kerak: jami Dt 1,800 suspensega qarshi.'],
    ['Rent of 900 was credited to the rent account (instead of debited); bank is correct. Correction?', ['Dr Rent 1,800 / Cr Suspense 1,800', 'Dr Rent 900 / Cr Suspense 900', 'Dr Suspense 1,800 / Cr Rent 1,800', 'Dr Rent 900 / Cr Bank 900'], 'Remove the 900 credit and post the 900 debit: Dr 1,800 against suspense.']);

/* ===================== tb: trial balance ===================== */
XB('tb', '123', 'side', ST('Trial balance'), {
  ru: ['В какой колонке пробного баланса будет это сальдо?', ['Дебет', 'Кредит']],
  uz: ['Bu saldo sinov balansining qaysi ustunida bo‘ladi?', ['Debet', 'Kredit']],
  en: ['Which column of the trial balance shows this balance?', ['Debit', 'Credit']],
}, [
  [0, 'Земля и здания', 'Yer va binolar', 'Land and buildings'],
  [1, 'Начисленные расходы', 'Hisoblangan xarajatlar', 'Accrued expenses'],
  [0, 'Возвраты покупателей', 'Xaridorlar qaytarishlari', 'Sales returns'],
  [1, 'Резерв под кредитные убытки', 'Kredit zararlari zaxirasi', 'Allowance for receivables'],
  [0, 'Запасы на начало года', 'Yil boshidagi zaxiralar', 'Opening inventory'],
  [1, 'Скидки полученные', 'Olingan chegirmalar', 'Discounts received'],
  [0, 'Банковские комиссии', 'Bank komissiyalari', 'Bank charges'],
  [1, 'Облигации (loan notes)', 'Obligatsiyalar (loan notes)', 'Loan notes'],
  [0, 'Изъятия владельца', 'Egasining olgan mablag‘lari', 'Drawings'],
  [1, 'Капитал на начало года', 'Yil boshidagi kapital', 'Opening capital'],
  [0, 'Предоплаченные расходы', 'Oldindan to‘langan xarajatlar', 'Prepayments'],
  [1, 'Доход от аренды', 'Ijara daromadi', 'Rental income'],
  [0, 'Расходы на проценты', 'Foiz xarajatlari', 'Interest expense'],
  [1, 'Резерв переоценки', 'Qayta baholash zaxirasi', 'Revaluation surplus'],
  [0, 'Carriage inwards', 'Carriage inwards', 'Carriage inwards'],
  [1, 'Налог с продаж к уплате', 'To‘lanadigan savdo solig‘i', 'Sales tax payable'],
]);

XB('tb', '23', 'detected', ST('Trial balance'), {
  ru: ['Покажет ли пробный баланс эту ошибку (перестанет сходиться)?', ['Да, баланс не сойдётся', 'Нет, баланс сойдётся']],
  uz: ['Sinov balansi bu xatoni ko‘rsatadimi (mos kelmay qoladimi)?', ['Ha, balans mos kelmaydi', 'Yo‘q, balans mos keladi']],
  en: ['Will the trial balance reveal this error (fail to agree)?', ['Yes, it will not agree', 'No, it will still agree']],
}, [
  [0, 'Сальдо счёта аренды 2,000 перенесено в TB как 200', 'Ijara schyotining 2,000 saldosi TB ga 200 deb o‘tkazilgan', 'The rent balance of 2,000 was taken to the TB as 200'],
  [1, 'Покупка в кредит полностью пропущена', 'Nasiyaga xarid to‘liq tushirib qoldirilgan', 'A credit purchase was omitted completely'],
  [0, 'Дебетовое сальдо записали в кредитовую колонку', 'Debet saldo kredit ustuniga yozilgan', 'A debit balance was entered in the credit column'],
  [1, 'Зарплату записали на счёт аренды', 'Ish haqi ijara schyotiga yozilgan', 'Wages were posted to the rent account'],
  [0, 'Итог одного счёта посчитан с ошибкой', 'Bitta schyot jami xato hisoblangan', 'One account was miscast'],
  [1, 'Две ошибки на 500 в разные стороны', 'Turli tomonlarga 500 dan ikkita xato', 'Two errors of 500 in opposite directions'],
  [0, 'Счёт банка не включён в TB', 'Bank schyoti TB ga kiritilmagan', 'The bank account was left out of the TB'],
  [1, 'Продажа записана дважды целиком', 'Sotuv ikki marta to‘liq yozilgan', 'A sale was recorded twice in full'],
]);

X('tb', 'basics', ST('Trial balance'))
  .mcq('1',
    ['Для чего составляют пробный баланс?', ['Чтобы проверить, что общий дебет равен общему кредиту, и как основу для отчётности', 'Чтобы найти все ошибки', 'Чтобы рассчитать налог', 'Чтобы заменить баланс'], 'TB проверяет арифметику двойной записи, но находит не все ошибки.'],
    ['Sinov balansi nima uchun tuziladi?', ['Jami debet jami kreditga tengligini tekshirish va hisobot uchun asos sifatida', 'Barcha xatolarni topish uchun', 'Soliqni hisoblash uchun', 'Balansni almashtirish uchun'], 'TB ikki yoqlama yozuv arifmetikasini tekshiradi, lekin hamma xatolarni topmaydi.'],
    ['Why is a trial balance prepared?', ['To check total debits equal total credits and as a basis for the financial statements', 'To find every error', 'To work out tax', 'To replace the statement of financial position'], 'The TB checks the arithmetic of double entry but does not find every error.'])
  .mcq('2',
    ['Дебетовая колонка TB 84,600, кредитовая 85,100. Что открывают и с каким сальдо?', ['Suspense с дебетовым сальдо 500', 'Suspense с кредитовым сальдо 500', 'Suspense с дебетовым сальдо 85,100', 'Ничего не открывают'], 'Дебет меньше на 500, поэтому suspense получает дебетовое сальдо 500.'],
    ['TB debet ustuni 84,600, kredit ustuni 85,100. Qaysi schyot va qanday saldo bilan ochiladi?', ['Debet saldosi 500 bo‘lgan suspense', 'Kredit saldosi 500 bo‘lgan suspense', 'Debet saldosi 85,100 bo‘lgan suspense', 'Hech narsa ochilmaydi'], 'Debet 500 ga kam, shuning uchun suspensega 500 debet saldo beriladi.'],
    ['The TB debit column totals 84,600 and the credit column 85,100. What is opened, and with what balance?', ['Suspense with a debit balance of 500', 'Suspense with a credit balance of 500', 'Suspense with a debit balance of 85,100', 'Nothing is opened'], 'Debits are 500 short, so suspense gets a debit balance of 500.']);

extEnd();
