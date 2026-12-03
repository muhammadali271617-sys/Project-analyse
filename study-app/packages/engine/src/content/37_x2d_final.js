// Pack x2, final top-up: prov, incr, ias10, reval, etb, ppe, rec and rev, in Russian, Uzbek (Latin) and English.
'use strict';
import { XB, ST, extStart, extEnd } from './_meta.js';

extStart();

XB('prov', '234', 'probability', ST('Provisions'), {
  ru: ['Вероятность оттока ресурсов по обязательству такая. Что делать по IAS 37?', ['Признать резерв', 'Раскрыть условное обязательство', 'Ничего не раскрывать']],
  uz: ['Majburiyat bo‘yicha resurslar chiqib ketish ehtimoli shunday. IAS 37 bo‘yicha nima qilinadi?', ['Rezervni tan olish', 'Shartli majburiyatni oshkor qilish', 'Hech narsa oshkor qilmaslik']],
  en: ['This is the likelihood of an outflow on an obligation. What does IAS 37 require?', ['Recognise a provision', 'Disclose a contingent liability', 'Disclose nothing']],
}, [
  [0, 'Вероятно (более 50%), сумму можно оценить', 'Ehtimoli yuqori (50% dan ko‘p), summani baholash mumkin', 'Probable (over 50%) and measurable'],
  [1, 'Возможно, но не вероятно', 'Mumkin, lekin ehtimoli past', 'Possible but not probable'],
  [2, 'Ничтожно мала (remote)', 'Juda kichik (remote)', 'Remote'],
  [1, 'Вероятно, но сумму надёжно оценить невозможно (редкий случай)', 'Ehtimoli yuqori, lekin summani ishonchli baholab bo‘lmaydi (kam uchraydigan holat)', 'Probable but no reliable estimate is possible (rare)'],
  [0, 'Практически наверняка, сумма известна', 'Deyarli aniq, summa ma’lum', 'Virtually certain and the amount is known'],
  [1, 'Юристы оценивают шанс проигрыша в 30%', 'Yuristlar yutqazish ehtimolini 30% deb baholaydi', 'Lawyers put the chance of losing at 30%'],
  [0, 'Юристы оценивают шанс проигрыша в 75%', 'Yuristlar yutqazish ehtimolini 75% deb baholaydi', 'Lawyers put the chance of losing at 75%'],
  [2, 'Юристы считают иск беспочвенным, шанс проигрыша 1%', 'Yuristlar da’voni asossiz deb hisoblaydi, yutqazish ehtimoli 1%', 'Lawyers think the claim is baseless: a 1% chance of losing'],
]);

XB('incr', '234', 'cash or bank account side', ST('Incomplete records'), {
  ru: ['На какой стороне восстановленного счёта кредиторов это записывают?', ['Дебет', 'Кредит']],
  uz: ['Tiklangan kreditorlar schyotining qaysi tomonida bu yoziladi?', ['Debet', 'Kredit']],
  en: ['Which side of a reconstructed payables account records this?', ['Debit', 'Credit']],
}, [
  [1, 'Сальдо на начало года', 'Yil boshidagi saldo', 'Opening balance'],
  [0, 'Оплаты поставщикам', 'Yetkazib beruvchilarga to‘lovlar', 'Payments to suppliers'],
  [1, 'Закупки в кредит (неизвестная сумма)', 'Nasiyaga xaridlar (noma’lum summa)', 'Credit purchases (the missing figure)'],
  [0, 'Скидки, полученные от поставщиков', 'Yetkazib beruvchilardan olingan chegirmalar', 'Discounts received'],
  [0, 'Сальдо на конец года (c/d)', 'Yil oxiridagi saldo (c/d)', 'Closing balance (c/d)'],
  [0, 'Возвраты товаров поставщикам', 'Yetkazib beruvchilarga tovar qaytarishlari', 'Goods returned to suppliers'],
  [0, 'Взаимозачёт с дебиторами (contra)', 'Debitorlar bilan o‘zaro hisob (contra)', 'Contra with receivables'],
  [1, 'Поставщик вернул нам переплату', 'Yetkazib beruvchi bizga ortiqcha to‘lovni qaytardi', 'A supplier refunded our overpayment'],
]);

XB('ias10', '234', 'going concern signs', ST('Events after the reporting period'), {
  ru: ['Указывает ли это событие после отчётной даты на сомнения в непрерывности деятельности (going concern)?', ['Да, может указывать', 'Нет, обычное событие']],
  uz: ['Hisobot sanasidan keyingi bu voqea faoliyat uzluksizligiga (going concern) shubha borligini ko‘rsatadimi?', ['Ha, ko‘rsatishi mumkin', 'Yo‘q, oddiy voqea']],
  en: ['Does this event after the reporting date suggest doubt about going concern?', ['Yes, it may', 'No, an ordinary event']],
}, [
  [0, 'Банк отказался продлить единственный кредит', 'Bank yagona kreditni uzaytirishni rad etdi', 'The bank refused to renew the only loan facility'],
  [1, 'Сотрудник уволился', 'Xodim ishdan bo‘shadi', 'An employee resigned'],
  [0, 'Главный клиент (80% выручки) ушёл к конкуренту', 'Asosiy mijoz (tushumning 80%) raqobatchiga o‘tdi', 'The main customer (80% of revenue) left for a competitor'],
  [1, 'Небольшой спор с поставщиком улажен', 'Yetkazib beruvchi bilan kichik nizo hal qilindi', 'A small dispute with a supplier was settled'],
  [0, 'Отозвана лицензия, без которой работать нельзя', 'Ishlash uchun zarur litsenziya bekor qilindi', 'An operating licence the business cannot work without was revoked'],
  [1, 'Открыт новый магазин', 'Yangi do‘kon ochildi', 'A new shop was opened'],
  [0, 'Директоры решили ликвидировать компанию', 'Direktorlar kompaniyani tugatishga qaror qildi', 'The directors decided to liquidate the company'],
  [1, 'Выплачены обычные дивиденды', 'Oddiy dividendlar to‘landi', 'An ordinary dividend was paid'],
  [0, 'Компания не может платить зарплату уже два месяца', 'Kompaniya ikki oydan beri ish haqi to‘lay olmayapti', 'The company has not been able to pay wages for two months'],
  [1, 'Цена сырья слегка выросла', 'Xom ashyo narxi biroz oshdi', 'Raw material prices rose slightly'],
  [0, 'Крупный иск проигран, сумма больше всех активов компании', 'Yirik da’vo yutqazildi, summa kompaniyaning barcha aktivlaridan ko‘p', 'A major lawsuit was lost for more than all the company’s assets'],
  [1, 'Сменился аудитор по графику ротации', 'Rotatsiya jadvali bo‘yicha auditor almashdi', 'The auditor changed under the normal rotation'],
]);

XB('reval', '234', 'disposal result', ST('Disposals'), {
  ru: ['Каков результат выбытия?', ['Прибыль', 'Убыток', 'Ни прибыли, ни убытка']],
  uz: ['Hisobdan chiqarish natijasi qanday?', ['Foyda', 'Zarar', 'Na foyda, na zarar']],
  en: ['What is the result on disposal?', ['Profit', 'Loss', 'Neither profit nor loss']],
}, [
  [0, 'NBV 12,000, продан за 15,000', 'NBV 12,000, 15,000 ga sotildi', 'NBV 12,000, sold for 15,000'],
  [1, 'NBV 12,000, продан за 9,000', 'NBV 12,000, 9,000 ga sotildi', 'NBV 12,000, sold for 9,000'],
  [2, 'NBV 8,000, продан за 8,000', 'NBV 8,000, 8,000 ga sotildi', 'NBV 8,000, sold for 8,000'],
  [1, 'NBV 3,000, выброшен без выручки', 'NBV 3,000, tushumsiz tashlab yuborildi', 'NBV 3,000, scrapped for nothing'],
  [0, 'Полностью самортизирован, продан за 500', 'To‘liq amortizatsiya qilingan, 500 ga sotildi', 'Fully depreciated, sold for 500'],
  [2, 'Полностью самортизирован, выброшен', 'To‘liq amortizatsiya qilingan, tashlab yuborildi', 'Fully depreciated and scrapped'],
  [0, 'Стоимость 20,000, накопленная амортизация 14,000, продан за 7,000', 'Qiymati 20,000, jamg‘arilgan amortizatsiya 14,000, 7,000 ga sotildi', 'Cost 20,000, accumulated depreciation 14,000, sold for 7,000'],
  [1, 'Стоимость 20,000, накопленная амортизация 11,000, продан за 7,000', 'Qiymati 20,000, jamg‘arilgan amortizatsiya 11,000, 7,000 ga sotildi', 'Cost 20,000, accumulated depreciation 11,000, sold for 7,000'],
]);

XB('etb', '234', 'TB to SOFP', ST('Preparing financial statements'), {
  ru: ['Сальдо из пробного баланса. Что с ним происходит при подготовке отчётности?', ['Переносится в P&L', 'Переносится в SOFP', 'Переносится в SOCIE']],
  uz: ['Sinov balansidagi saldo. Hisobot tayyorlashda u bilan nima bo‘ladi?', ['P&L ga o‘tkaziladi', 'SOFP ga o‘tkaziladi', 'SOCIE ga o‘tkaziladi']],
  en: ['A trial balance item. Where does it go when the statements are prepared?', ['To P&L', 'To the SOFP', 'To the SOCIE']],
}, [
  [0, 'Выручка', 'Tushum', 'Revenue'],
  [1, 'Кредиторы', 'Kreditorlar', 'Trade payables'],
  [2, 'Выплаченные дивиденды', 'To‘langan dividendlar', 'Dividends paid'],
  [0, 'Расходы на рекламу', 'Reklama xarajatlari', 'Advertising expense'],
  [1, 'Земля и здания', 'Yer va binolar', 'Land and buildings'],
  [2, 'Поступления от эмиссии акций за год', 'Yil davomidagi aksiyalar emissiyasidan tushumlar', 'Share issue proceeds for the year'],
  [0, 'Проценты по кредиту', 'Kredit foizlari', 'Loan interest'],
  [1, 'Предоплаты', 'Oldindan to‘lovlar', 'Prepayments'],
  [0, 'Запасы на начало года', 'Yil boshidagi zaxiralar', 'Opening inventory'],
  [1, 'Банковский овердрафт', 'Bank overdrafti', 'Bank overdraft'],
  [0, 'Прибыль от продажи оборудования', 'Uskunani sotishdan foyda', 'Profit on disposal of equipment'],
  [1, 'Накопленная амортизация', 'Jamg‘arilgan amortizatsiya', 'Accumulated depreciation'],
]);

XB('ppe', '234', 'cost elements', ST('Non-current assets'), {
  ru: ['Можно ли включить это в стоимость нового склада по IAS 16?', ['Да, включается', 'Нет, расход']],
  uz: ['Buni IAS 16 bo‘yicha yangi ombor qiymatiga kiritish mumkinmi?', ['Ha, kiradi', 'Yo‘q, xarajat']],
  en: ['Can this be included in the cost of a new warehouse under IAS 16?', ['Yes, included', 'No, an expense']],
}, [
  [0, 'Стоимость строительных материалов', 'Qurilish materiallari qiymati', 'Building materials'],
  [0, 'Гонорар архитектора', 'Me’mor gonorari', 'Architect’s fees'],
  [1, 'Торжественное открытие склада', 'Omborni tantanali ochish', 'The opening ceremony'],
  [0, 'Подготовка фундамента и площадки', 'Poydevor va maydonni tayyorlash', 'Site preparation and foundations'],
  [1, 'Убытки первых месяцев работы', 'Ishning birinchi oylaridagi zararlar', 'Losses in the first months of operation'],
  [0, 'Зарплата строителей, занятых на объекте', 'Ob’ektda ishlagan quruvchilar ish haqi', 'Wages of workers building it'],
  [1, 'Общие административные расходы головного офиса', 'Bosh ofisning umumiy ma’muriy xarajatlari', 'General head office overheads'],
  [0, 'Разрешение на строительство', 'Qurilish ruxsatnomasi', 'Planning permission fees'],
  [1, 'Реклама нового склада', 'Yangi ombor reklamasi', 'Advertising the new warehouse'],
  [0, 'Юридические расходы на покупку участка', 'Yer uchastkasini sotib olish bo‘yicha yuridik xarajatlar', 'Legal costs of buying the plot'],
]);

XB('rec', '234', 'aged receivables', ST('Receivables'), {
  ru: ['По возрастному анализу (aged analysis), какой риск неоплаты у этого долга?', ['Низкий', 'Средний', 'Высокий']],
  uz: ['Yosh tahliliga (aged analysis) ko‘ra, bu qarzning to‘lanmaslik xavfi qanday?', ['Past', 'O‘rtacha', 'Yuqori']],
  en: ['On an aged analysis, how great is the risk that this debt is not paid?', ['Low', 'Medium', 'High']],
}, [
  [0, 'Счёт выставлен 10 дней назад, срок 30 дней', 'Hisob 10 kun oldin yuborilgan, muddat 30 kun', 'Invoiced 10 days ago on 30-day terms'],
  [1, 'Просрочен на 45 дней, клиент обещает оплатить', '45 kunga kechikkan, mijoz to‘lashni va’da qilmoqda', '45 days overdue; the customer promises to pay'],
  [2, 'Просрочен на 9 месяцев, клиент не отвечает', '9 oyga kechikkan, mijoz javob bermayapti', '9 months overdue and the customer does not reply'],
  [0, 'Постоянный клиент, всегда платит вовремя, долг текущий', 'Doimiy mijoz, doim o‘z vaqtida to‘laydi, qarz joriy', 'A regular customer who always pays on time; the debt is current'],
  [2, 'Клиент в процедуре банкротства', 'Mijoz bankrotlik jarayonida', 'The customer is in insolvency proceedings'],
  [1, 'Просрочен на 60 дней, оспаривает часть счёта', '60 kunga kechikkan, hisobning bir qismini bahslashmoqda', '60 days overdue and disputing part of the invoice'],
]);

XB('rev', '234', 'transfer of control', ST('Revenue'), {
  ru: ['Перешёл ли контроль над товаром к покупателю (можно ли признать выручку)?', ['Да', 'Нет']],
  uz: ['Tovar ustidan nazorat xaridorga o‘tdimi (tushumni tan olish mumkinmi)?', ['Ha', 'Yo‘q']],
  en: ['Has control of the goods passed to the customer (can revenue be recognised)?', ['Yes', 'No']],
}, [
  [0, 'Товар доставлен и принят покупателем', 'Tovar yetkazildi va xaridor tomonidan qabul qilindi', 'Goods delivered and accepted by the customer'],
  [1, 'Товар ещё на нашем складе, покупатель только заказал', 'Tovar hali omborimizda, xaridor faqat buyurtma berdi', 'Goods still in our warehouse; the customer has only ordered'],
  [1, 'Товар передан агенту на консигнацию, агент ещё не продал', 'Tovar konsignatsiyaga agentga berildi, agent hali sotmagan', 'Goods sent to an agent on consignment, not yet sold'],
  [0, 'Покупатель получил товар и право собственности, оплата позже', 'Xaridor tovar va mulk huquqini oldi, to‘lov keyinroq', 'The customer has the goods and legal title; payment later'],
  [1, 'Товар отправлен на пробу с правом возврата, срок не истёк', 'Tovar qaytarish huquqi bilan sinovga yuborildi, muddat tugamagan', 'Goods sent on approval with a right of return still open'],
  [0, 'Покупатель забрал товар со склада сам', 'Xaridor tovarni ombordan o‘zi olib ketdi', 'The customer collected the goods from the warehouse'],
]);

extEnd();
