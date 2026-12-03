// Pack x2 (doubling): new questions for incr, fs, scf and ias10, in Russian, Uzbek (Latin) and English.
'use strict';
import { X, XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== incr: incomplete records ===================== */
XB('incr', '123', 'technique', ST('Incomplete records'), {
  ru: ['Какой приём неполных записей поможет найти эту сумму?', ['Уравнение баланса (net assets)', 'Восстановление счёта дебиторов', 'Восстановление счёта кредиторов', 'Наценка или маржа (mark-up / margin)', 'Восстановление кассы и банка']],
  uz: ['Bu summani topishga to‘liq bo‘lmagan yozuvlarning qaysi usuli yordam beradi?', ['Balans tenglamasi (net assets)', 'Debitorlar schyotini tiklash', 'Kreditorlar schyotini tiklash', 'Ustama yoki marja (mark-up / margin)', 'Kassa va bankni tiklash']],
  en: ['Which incomplete records technique finds this figure?', ['Accounting equation (net assets)', 'Reconstructing the receivables account', 'Reconstructing the payables account', 'Mark-up or margin', 'Reconstructing cash and bank']],
}, [
  [0, 'Прибыль за год, если известны чистые активы на начало и конец, взносы и изъятия', 'Boshi va oxiridagi sof aktivlar, badallar va olingan mablag‘lar ma’lum bo‘lsa, yillik foyda', 'Profit for the year from opening and closing net assets, capital introduced and drawings'],
  [1, 'Продажи в кредит по оплатам покупателей и остаткам дебиторов', 'Xaridorlar to‘lovlari va debitorlar qoldig‘i bo‘yicha nasiyaga sotuvlar', 'Credit sales from customer receipts and receivables balances'],
  [2, 'Закупки в кредит по платежам поставщикам и остаткам', 'Yetkazib beruvchilarga to‘lovlar va qoldiqlar bo‘yicha nasiyaga xaridlar', 'Credit purchases from payments to suppliers and balances'],
  [3, 'Себестоимость продаж, если известны выручка и процент наценки', 'Tushum va ustama foizi ma’lum bo‘lsa, sotish tannarxi', 'Cost of sales when revenue and the mark-up are known'],
  [4, 'Сколько наличных украдено, если известны все поступления и платежи', 'Barcha tushum va to‘lovlar ma’lum bo‘lsa, qancha naqd pul o‘g‘irlangan', 'How much cash was stolen when all receipts and payments are known'],
  [3, 'Стоимость запасов, уничтоженных пожаром', 'Yong‘inda yo‘q bo‘lgan zaxiralar qiymati', 'The cost of inventory destroyed in a fire'],
  [4, 'Изъятия владельца наличными, которые он не записывал', 'Egasining yozib bormagan naqd olgan mablag‘lari', 'Cash drawings the owner never recorded'],
  [0, 'Капитал на начало года, если есть список активов и обязательств', 'Aktiv va majburiyatlar ro‘yxati bo‘lsa, yil boshidagi kapital', 'Opening capital from a list of assets and liabilities'],
  [1, 'Сколько покупатели заплатили за год', 'Xaridorlar yil davomida qancha to‘lagani', 'How much customers paid during the year'],
  [2, 'Скидки, полученные от поставщиков, если известны остальные цифры', 'Boshqa raqamlar ma’lum bo‘lsa, yetkazib beruvchilardan olingan chegirmalar', 'Discounts received when all other figures are known'],
]);

X('incr', 'calculations', ST('Incomplete records'))
  .mcq('1',
    ['Наценка 25% на себестоимость. Себестоимость продаж 80,000. Выручка?', ['100,000', '106,667', '64,000', '120,000'], '80,000 × 125% = 100,000.'],
    ['Tannarxga 25% ustama. Sotish tannarxi 80,000. Tushum?', ['100,000', '106,667', '64,000', '120,000'], '80,000 × 125% = 100,000.'],
    ['Mark-up 25% on cost. Cost of sales 80,000. Revenue?', ['100,000', '106,667', '64,000', '120,000'], '80,000 × 125% = 100,000.'])
  .mcq('2',
    ['Маржа 20% от выручки. Выручка 150,000. Себестоимость продаж?', ['120,000', '125,000', '30,000', '180,000'], 'Себестоимость = 80% выручки = 120,000.'],
    ['Marja tushumning 20%. Tushum 150,000. Sotish tannarxi?', ['120,000', '125,000', '30,000', '180,000'], 'Tannarx = tushumning 80% = 120,000.'],
    ['Margin 20% of sales. Revenue 150,000. Cost of sales?', ['120,000', '125,000', '30,000', '180,000'], 'Cost of sales = 80% of revenue = 120,000.'])
  .mcq('2',
    ['Дебиторы: на начало 7,000, на конец 9,500, получено от покупателей 64,000, списано 500. Продажи в кредит?', ['67,000', '61,500', '66,500', '64,000'], '9,500 + 64,000 + 500 − 7,000 = 67,000.'],
    ['Debitorlar: boshida 7,000, oxirida 9,500, xaridorlardan olingan 64,000, hisobdan chiqarilgan 500. Nasiyaga sotuvlar?', ['67,000', '61,500', '66,500', '64,000'], '9,500 + 64,000 + 500 − 7,000 = 67,000.'],
    ['Receivables: opening 7,000, closing 9,500, cash received 64,000, written off 500. Credit sales?', ['67,000', '61,500', '66,500', '64,000'], '9,500 + 64,000 + 500 − 7,000 = 67,000.'])
  .mcq('3',
    ['Чистые активы на начало 40,000, на конец 52,000, изъятия 9,000, новый взнос 6,000. Прибыль?', ['15,000', '12,000', '3,000', '21,000'], '52,000 − 40,000 + 9,000 − 6,000 = 15,000.'],
    ['Boshidagi sof aktivlar 40,000, oxirida 52,000, olingan mablag‘lar 9,000, yangi badal 6,000. Foyda?', ['15,000', '12,000', '3,000', '21,000'], '52,000 − 40,000 + 9,000 − 6,000 = 15,000.'],
    ['Opening net assets 40,000, closing 52,000, drawings 9,000, new capital 6,000. Profit?', ['15,000', '12,000', '3,000', '21,000'], '52,000 − 40,000 + 9,000 − 6,000 = 15,000.'])
  .mcq('3',
    ['Выручка 90,000, маржа 30%. Запасы на начало 8,000, закупки 62,000, после пожара осталось на 3,000. Сколько запасов сгорело?', ['4,000', '7,000', '3,000', '1,000'], 'Себестоимость = 63,000; запасы на конец должны быть 8,000 + 62,000 − 63,000 = 7,000; сгорело 7,000 − 3,000 = 4,000.'],
    ['Tushum 90,000, marja 30%. Boshidagi zaxira 8,000, xaridlar 62,000, yong‘indan keyin 3,000 qoldi. Qancha zaxira yondi?', ['4,000', '7,000', '3,000', '1,000'], 'Tannarx = 63,000; oxirgi zaxira 8,000 + 62,000 − 63,000 = 7,000 bo‘lishi kerak; yongan 7,000 − 3,000 = 4,000.'],
    ['Revenue 90,000, margin 30%. Opening inventory 8,000, purchases 62,000, goods worth 3,000 left after a fire. How much inventory was lost?', ['4,000', '7,000', '3,000', '1,000'], 'Cost of sales = 63,000; closing inventory should be 8,000 + 62,000 − 63,000 = 7,000; lost 7,000 − 3,000 = 4,000.']);

/* ===================== fs: P&L, SOFP and SOCIE (IAS 1) ===================== */
XB('fs', '123', 'where shown', ST('Financial statements'), {
  ru: ['В каком отчёте или разделе это показывают?', ['P&L: себестоимость продаж', 'P&L: операционные расходы', 'P&L: финансовые расходы', 'SOFP: оборотные активы', 'SOFP: краткосрочные обязательства', 'SOCIE (изменения капитала)', 'Прочий совокупный доход (OCI)']],
  uz: ['Bu qaysi hisobot yoki bo‘limda ko‘rsatiladi?', ['P&L: sotish tannarxi', 'P&L: operatsion xarajatlar', 'P&L: moliyaviy xarajatlar', 'SOFP: aylanma aktivlar', 'SOFP: qisqa muddatli majburiyatlar', 'SOCIE (kapital o‘zgarishlari)', 'Boshqa umumlashgan daromad (OCI)']],
  en: ['In which statement or section is this shown?', ['P&L: cost of sales', 'P&L: operating expenses', 'P&L: finance costs', 'SOFP: current assets', 'SOFP: current liabilities', 'SOCIE (changes in equity)', 'Other comprehensive income (OCI)']],
}, [
  [0, 'Carriage inwards', 'Carriage inwards', 'Carriage inwards'],
  [1, 'Carriage outwards', 'Carriage outwards', 'Carriage outwards'],
  [2, 'Проценты по облигациям', 'Obligatsiyalar bo‘yicha foizlar', 'Interest on loan notes'],
  [3, 'Предоплаченная страховка', 'Oldindan to‘langan sug‘urta', 'Prepaid insurance'],
  [4, 'Налог на прибыль к уплате', 'To‘lanadigan foyda solig‘i', 'Income tax payable'],
  [5, 'Выплаченные дивиденды', 'To‘langan dividendlar', 'Dividends paid'],
  [6, 'Прирост от переоценки земли', 'Yerni qayta baholashdan o‘sish', 'Gain on revaluation of land'],
  [1, 'Зарплата бухгалтерии', 'Buxgalteriya ish haqi', 'Accounts department salaries'],
  [0, 'Закупки товаров за вычетом возвратов', 'Qaytarishlar chiqarilgan tovar xaridlari', 'Purchases less purchase returns'],
  [3, 'Дебиторская задолженность за вычетом резерва', 'Zaxira chiqarilgan debitorlik qarzi', 'Receivables net of the allowance'],
  [4, 'Банковский овердрафт', 'Bank overdrafti', 'Bank overdraft'],
  [5, 'Эмиссия новых акций за год', 'Yil davomida yangi aksiyalar emissiyasi', 'New shares issued in the year'],
  [1, 'Амортизация офисного оборудования', 'Ofis uskunalari amortizatsiyasi', 'Depreciation of office equipment'],
  [4, 'Часть кредита к погашению в следующем году', 'Kelgusi yilda to‘lanadigan kredit qismi', 'The part of a loan due next year'],
  [3, 'Запасы на конец года', 'Yil oxiridagi zaxiralar', 'Closing inventory'],
  [1, 'Безнадёжные долги и изменение резерва', 'Umidsiz qarzlar va zaxira o‘zgarishi', 'Irrecoverable debts and change in allowance'],
]);

X('fs', 'presentation', ST('Financial statements'))
  .mcq('1',
    ['Какой из этих отчётов НЕ входит в полный комплект по IAS 1?', ['Бюджет на следующий год', 'Отчёт о финансовом положении', 'Отчёт о движении денежных средств', 'Примечания к отчётности'], 'Полный комплект: SOFP, P&L и OCI, SOCIE, cash flows, примечания. Бюджет туда не входит.'],
    ['Quyidagilardan qaysi biri IAS 1 bo‘yicha to‘liq to‘plamga KIRMAYDI?', ['Kelgusi yil byudjeti', 'Moliyaviy holat hisoboti', 'Pul oqimlari hisoboti', 'Hisobotga izohlar'], 'To‘liq to‘plam: SOFP, P&L va OCI, SOCIE, pul oqimlari, izohlar. Byudjet kirmaydi.'],
    ['Which of these is NOT part of a complete set of financial statements under IAS 1?', ['Next year’s budget', 'Statement of financial position', 'Statement of cash flows', 'Notes'], 'A complete set: SOFP, P&L and OCI, SOCIE, cash flows and notes. A budget is not included.'])
  .mcq('2',
    ['Выручка 200,000, себестоимость 120,000, операционные расходы 45,000, проценты 5,000, налог 6,000. Прибыль за год?', ['24,000', '35,000', '30,000', '80,000'], 'Валовая 80,000 − 45,000 = 35,000 операционная; − 5,000 − 6,000 = 24,000.'],
    ['Tushum 200,000, tannarx 120,000, operatsion xarajatlar 45,000, foizlar 5,000, soliq 6,000. Yillik foyda?', ['24,000', '35,000', '30,000', '80,000'], 'Yalpi 80,000 − 45,000 = 35,000 operatsion; − 5,000 − 6,000 = 24,000.'],
    ['Revenue 200,000, cost of sales 120,000, operating expenses 45,000, interest 5,000, tax 6,000. Profit for the year?', ['24,000', '35,000', '30,000', '80,000'], 'Gross 80,000 − 45,000 = 35,000 operating; − 5,000 − 6,000 = 24,000.'])
  .mcq('3',
    ['Нераспределённая прибыль на начало 60,000, прибыль 25,000, дивиденды 8,000, перенос из резерва переоценки 2,000. На конец?', ['79,000', '77,000', '85,000', '83,000'], '60,000 + 25,000 − 8,000 + 2,000 = 79,000.'],
    ['Boshidagi taqsimlanmagan foyda 60,000, foyda 25,000, dividendlar 8,000, qayta baholash zaxirasidan o‘tkazma 2,000. Oxirida?', ['79,000', '77,000', '85,000', '83,000'], '60,000 + 25,000 − 8,000 + 2,000 = 79,000.'],
    ['Retained earnings b/f 60,000, profit 25,000, dividends 8,000, transfer from revaluation surplus 2,000. Closing?', ['79,000', '77,000', '85,000', '83,000'], '60,000 + 25,000 − 8,000 + 2,000 = 79,000.']);

/* ===================== scf: statement of cash flows (IAS 7) ===================== */
XB('scf', '123', 'section', ST('Statement of cash flows'), {
  ru: ['В каком разделе отчёта о движении денег (IAS 7) это показывают?', ['Операционная деятельность', 'Инвестиционная деятельность', 'Финансовая деятельность', 'Не показывают (нет движения денег)']],
  uz: ['Bu pul oqimlari hisobotining (IAS 7) qaysi bo‘limida ko‘rsatiladi?', ['Operatsion faoliyat', 'Investitsiya faoliyati', 'Moliyaviy faoliyat', 'Ko‘rsatilmaydi (pul harakati yo‘q)']],
  en: ['In which section of the statement of cash flows (IAS 7) is this shown?', ['Operating activities', 'Investing activities', 'Financing activities', 'Not shown (no cash flow)']],
}, [
  [0, 'Деньги, полученные от покупателей', 'Xaridorlardan olingan pul', 'Cash received from customers'],
  [1, 'Покупка нового оборудования за деньги', 'Yangi uskunani pulga sotib olish', 'Cash paid for new equipment'],
  [2, 'Поступления от эмиссии акций', 'Aksiyalar emissiyasidan tushumlar', 'Proceeds from issuing shares'],
  [3, 'Бонусная эмиссия акций', 'Bonus aksiyalar emissiyasi', 'A bonus issue of shares'],
  [0, 'Уплаченный налог на прибыль', 'To‘langan foyda solig‘i', 'Income tax paid'],
  [1, 'Продажа старого фургона', 'Eski furgonni sotish', 'Proceeds from selling an old van'],
  [2, 'Погашение банковского кредита', 'Bank kreditini qaytarish', 'Repayment of a bank loan'],
  [3, 'Переоценка здания', 'Binoni qayta baholash', 'Revaluation of a building'],
  [0, 'Зарплата, выплаченная сотрудникам', 'Xodimlarga to‘langan ish haqi', 'Wages paid to employees'],
  [2, 'Выплата дивидендов (по выбору компании, частый вариант)', 'Dividendlar to‘lovi (kompaniya tanlovi, ko‘p uchraydigan variant)', 'Dividends paid (a common choice)'],
  [3, 'Начисление амортизации', 'Amortizatsiya hisoblash', 'Charging depreciation'],
  [1, 'Покупка патента', 'Patent sotib olish', 'Buying a patent'],
  [2, 'Новый выпуск облигаций', 'Yangi obligatsiyalar chiqarish', 'Issuing new loan notes'],
  [0, 'Оплата поставщикам за товары', 'Yetkazib beruvchilarga tovar uchun to‘lov', 'Cash paid to suppliers for goods'],
]);

XB('scf', '23', 'indirect method', ST('Statement of cash flows'), {
  ru: ['Как это корректирует прибыль до налога в косвенном методе?', ['Прибавить', 'Вычесть']],
  uz: ['Bilvosita usulda bu soliqdan oldingi foydani qanday tuzatadi?', ['Qo‘shish', 'Ayirish']],
  en: ['How does this adjust profit before tax under the indirect method?', ['Add', 'Deduct']],
}, [
  [0, 'Амортизация за год', 'Yillik amortizatsiya', 'Depreciation for the year'],
  [1, 'Прибыль от продажи оборудования', 'Uskunani sotishdan foyda', 'Profit on disposal of equipment'],
  [0, 'Убыток от продажи оборудования', 'Uskunani sotishdan zarar', 'Loss on disposal of equipment'],
  [1, 'Рост запасов', 'Zaxiralarning o‘sishi', 'Increase in inventory'],
  [0, 'Снижение дебиторов', 'Debitorlarning kamayishi', 'Decrease in receivables'],
  [0, 'Рост кредиторов', 'Kreditorlarning o‘sishi', 'Increase in payables'],
  [1, 'Снижение кредиторов', 'Kreditorlarning kamayishi', 'Decrease in payables'],
  [1, 'Рост дебиторов', 'Debitorlarning o‘sishi', 'Increase in receivables'],
  [0, 'Финансовые расходы (проценты), если их показывают отдельно', 'Moliyaviy xarajatlar (foizlar), agar alohida ko‘rsatilsa', 'Finance costs, when shown separately'],
  [0, 'Снижение запасов', 'Zaxiralarning kamayishi', 'Decrease in inventory'],
  [0, 'Увеличение резерва на гарантию (provision)', 'Kafolat rezervining oshishi (provision)', 'Increase in a warranty provision'],
  [1, 'Амортизация гранта (доход без движения денег)', 'Grant amortizatsiyasi (pul harakatisiz daromad)', 'Release of a government grant (non-cash income)'],
]);

X('scf', 'calculations', ST('Statement of cash flows'))
  .mcq('2',
    ['PPE: на начало 120,000, на конец 150,000, амортизация 18,000, продано по балансовой стоимости 7,000. Сколько заплатили за новые PPE?', ['55,000', '30,000', '41,000', '48,000'], '150,000 − 120,000 + 18,000 + 7,000 = 55,000.'],
    ['PPE: boshida 120,000, oxirida 150,000, amortizatsiya 18,000, balans qiymati 7,000 bo‘lgan aktiv sotilgan. Yangi PPE uchun qancha to‘langan?', ['55,000', '30,000', '41,000', '48,000'], '150,000 − 120,000 + 18,000 + 7,000 = 55,000.'],
    ['PPE: opening 120,000, closing 150,000, depreciation 18,000, disposals at carrying amount 7,000. Cash paid for new PPE?', ['55,000', '30,000', '41,000', '48,000'], '150,000 − 120,000 + 18,000 + 7,000 = 55,000.'])
  .mcq('3',
    ['Налог к уплате: на начало 9,000, на конец 11,000, расход по налогу в P&L 14,000. Уплачено налога?', ['12,000', '14,000', '16,000', '2,000'], '9,000 + 14,000 − 11,000 = 12,000.'],
    ['To‘lanadigan soliq: boshida 9,000, oxirida 11,000, P&L dagi soliq xarajati 14,000. Qancha soliq to‘langan?', ['12,000', '14,000', '16,000', '2,000'], '9,000 + 14,000 − 11,000 = 12,000.'],
    ['Tax payable: opening 9,000, closing 11,000, tax charge in P&L 14,000. Tax paid?', ['12,000', '14,000', '16,000', '2,000'], '9,000 + 14,000 − 11,000 = 12,000.']);

/* ===================== ias10: events after the reporting period ===================== */
XB('ias10', '123', 'adjusting', ST('Events after the reporting period'), {
  ru: ['Год закончился 31 декабря, отчётность утверждают в марте. Как учитывать это событие?', ['Корректирующее: изменить суммы в отчётности', 'Некорректирующее: раскрыть в примечаниях, если существенно', 'Не относится к IAS 10']],
  uz: ['Yil 31 dekabrda tugadi, hisobot martda tasdiqlanadi. Bu voqea qanday hisobga olinadi?', ['Tuzatuvchi: hisobotdagi summalarni o‘zgartirish', 'Tuzatmaydigan: muhim bo‘lsa izohlarda oshkor qilish', 'IAS 10 ga tegishli emas']],
  en: ['The year ended 31 December and the statements are approved in March. How is this event treated?', ['Adjusting: change the amounts in the statements', 'Non-adjusting: disclose in the notes if material', 'Outside IAS 10']],
}, [
  [0, 'В январе крупный покупатель обанкротился; долг был на 31 декабря', 'Yanvarda yirik xaridor bankrot bo‘ldi; qarz 31 dekabrda bor edi', 'In January a major customer went bankrupt; the debt existed at 31 December'],
  [1, 'В феврале склад сгорел', 'Fevralda ombor yonib ketdi', 'The warehouse burned down in February'],
  [0, 'В январе запасы проданы ниже себестоимости, цена упала ещё до конца года', 'Yanvarda zaxiralar tannarxdan past sotildi, narx yil tugashidan oldin tushgan', 'In January inventory sold below cost; prices had fallen before the year end'],
  [1, 'В феврале объявлена эмиссия новых акций', 'Fevralda yangi aksiyalar emissiyasi e’lon qilindi', 'A new share issue was announced in February'],
  [0, 'Суд в январе определил сумму штрафа по иску, поданному в ноябре', 'Sud yanvarda noyabrda berilgan da’vo bo‘yicha jarima summasini belgildi', 'In January a court set damages for a claim filed in November'],
  [1, 'В январе купили другую компанию', 'Yanvarda boshqa kompaniya sotib olindi', 'Another company was acquired in January'],
  [0, 'В феврале обнаружено мошенничество, искажавшее отчётность за прошлый год', 'Fevralda o‘tgan yil hisobotini buzgan firibgarlik aniqlandi', 'Fraud found in February showed last year’s figures were wrong'],
  [1, 'Курс валюты резко изменился в январе', 'Yanvarda valyuta kursi keskin o‘zgardi', 'Exchange rates changed sharply in January'],
  [1, 'Дивиденды объявлены в феврале за прошлый год', 'O‘tgan yil uchun dividendlar fevralda e’lon qilindi', 'Dividends for last year were declared in February'],
  [0, 'Получена окончательная цена актива, купленного до конца года', 'Yil tugashidan oldin sotib olingan aktivning yakuniy narxi ma’lum bo‘ldi', 'The final cost of an asset bought before the year end was settled'],
  [2, 'Пожар в мае, после утверждения отчётности', 'Hisobot tasdiqlangandan keyin, mayda yong‘in', 'A fire in May, after the statements were approved'],
  [1, 'Рыночная стоимость инвестиций упала в январе из-за событий января', 'Yanvar voqealari tufayli investitsiyalarning bozor qiymati yanvarda tushdi', 'Investments lost value in January because of January events'],
]);

X('ias10', 'rules', ST('Events after the reporting period'))
  .mcq('1',
    ['Какой период охватывает IAS 10?', ['От конца отчётного периода до даты утверждения отчётности к выпуску', 'Только первый месяц после конца года', 'До даты годового собрания акционеров', 'Весь следующий год'], 'События между отчётной датой и датой утверждения (authorised for issue).'],
    ['IAS 10 qaysi davrni qamrab oladi?', ['Hisobot davri oxiridan hisobot chiqarish uchun tasdiqlangan sanagacha', 'Faqat yil tugaganidan keyingi birinchi oy', 'Aksiyadorlarning yillik yig‘ilishi sanasigacha', 'Butun keyingi yil'], 'Hisobot sanasi va tasdiqlash sanasi (authorised for issue) orasidagi voqealar.'],
    ['Which period does IAS 10 cover?', ['From the end of the reporting period to the date the statements are authorised for issue', 'Only the first month after the year end', 'Up to the annual general meeting', 'The whole of the next year'], 'Events between the reporting date and the date of authorisation for issue.'])
  .mcq('3',
    ['После конца года выяснилось, что компания не сможет продолжать деятельность (going concern). Что делать?', ['Готовить отчётность не на основе going concern', 'Только раскрыть в примечаниях', 'Ничего, это событие следующего года', 'Отложить отчётность на год'], 'Если going concern больше не применим, это меняет основу подготовки отчётности.'],
    ['Yil tugagandan keyin kompaniya faoliyatini davom ettira olmasligi (going concern) aniqlandi. Nima qilish kerak?', ['Hisobotni going concern asosida tayyorlamaslik', 'Faqat izohlarda oshkor qilish', 'Hech narsa, bu keyingi yil voqeasi', 'Hisobotni bir yilga kechiktirish'], 'Agar going concern endi qo‘llanmasa, bu hisobot tayyorlash asosini o‘zgartiradi.'],
    ['After the year end it becomes clear that the company cannot continue as a going concern. What is done?', ['Prepare the statements on a basis other than going concern', 'Only disclose it in the notes', 'Nothing, it is next year’s event', 'Delay the statements for a year'], 'If going concern no longer applies, the basis of preparation changes.']);

extEnd();
