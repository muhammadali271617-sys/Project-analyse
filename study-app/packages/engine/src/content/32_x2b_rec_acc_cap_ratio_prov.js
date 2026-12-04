// Pack x2, second pass: more questions for rec, acc, cap, ratio and prov, in Russian, Uzbek (Latin) and English.
'use strict';
import { XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== rec ===================== */
XB('rec', '234', 'effect', ST('Receivables'), {
  ru: ['Как это влияет на прибыль и на чистые дебиторы в балансе?', ['Прибыль ↓, чистые дебиторы ↓', 'Прибыль ↑, чистые дебиторы ↑', 'Прибыль ↑, дебиторы не меняются', 'Прибыль не меняется, чистые дебиторы не меняются']],
  uz: ['Bu foydaga va balansdagi sof debitorlarga qanday ta’sir qiladi?', ['Foyda ↓, sof debitorlar ↓', 'Foyda ↑, sof debitorlar ↑', 'Foyda ↑, debitorlar o‘zgarmaydi', 'Foyda o‘zgarmaydi, sof debitorlar o‘zgarmaydi']],
  en: ['How does this affect profit and net receivables in the SOFP?', ['Profit ↓, net receivables ↓', 'Profit ↑, net receivables ↑', 'Profit ↑, receivables unchanged', 'No change to profit or net receivables']],
}, [
  [0, 'Списание безнадёжного долга', 'Umidsiz qarzni hisobdan chiqarish', 'Writing off an irrecoverable debt'],
  [0, 'Увеличение резерва под кредитные убытки', 'Kredit zararlari zaxirasini oshirish', 'Increasing the allowance'],
  [1, 'Уменьшение резерва под кредитные убытки', 'Kredit zararlari zaxirasini kamaytirish', 'Reducing the allowance'],
  [2, 'Получены деньги по долгу, списанному в прошлом году', 'O‘tgan yili hisobdan chiqarilgan qarz bo‘yicha pul olindi', 'Cash received on a debt written off last year'],
  [3, 'Списание долга, на который уже был создан специальный резерв', 'Maxsus zaxira yaratilgan qarzni hisobdan chiqarish', 'Writing off a debt already covered by a specific allowance'],
  [3, 'Покупатель погасил обычный текущий долг', 'Xaridor oddiy joriy qarzini to‘ladi', 'A customer paid an ordinary balance'],
  [0, 'Создание резерва впервые', 'Birinchi marta zaxira yaratish', 'Setting up an allowance for the first time'],
  [1, 'Сокращение резерва из-за улучшения платёжной дисциплины', 'To‘lov intizomi yaxshilangani sababli zaxirani qisqartirish', 'Cutting the allowance as customers pay better'],
]);

XB('rec', '234', 'IFRS 9 terms', ST('Receivables'), {
  ru: ['Какой термин описан?', ['Безнадёжный долг (irrecoverable debt)', 'Резерв под ожидаемые кредитные убытки', 'Восстановление списанного долга (recovery)', 'Дебиторская задолженность']],
  uz: ['Qaysi atama tasvirlangan?', ['Umidsiz qarz (irrecoverable debt)', 'Kutilayotgan kredit zararlari zaxirasi', 'Hisobdan chiqarilgan qarzni tiklash (recovery)', 'Debitorlik qarzi']],
  en: ['Which term is described?', ['Irrecoverable debt', 'Allowance for expected credit losses', 'Recovery of a debt written off', 'Trade receivable']],
}, [
  [0, 'Долг, который точно не будет получен', 'Aniq olinmaydigan qarz', 'A debt that will definitely not be received'],
  [1, 'Оценка той части долгов, которая может быть не получена', 'Olinmasligi mumkin bo‘lgan qarzlar qismining bahosi', 'An estimate of the part of debts that may not be received'],
  [2, 'Деньги пришли по долгу, который уже списали', 'Allaqachon hisobdan chiqarilgan qarz bo‘yicha pul keldi', 'Cash arrives on a debt already written off'],
  [3, 'Сумма, которую покупатель должен за товары в кредит', 'Xaridor nasiyaga olingan tovarlar uchun qarzdor summa', 'The amount a customer owes for goods on credit'],
  [1, 'Контрсчёт, уменьшающий дебиторов в балансе', 'Balansda debitorlarni kamaytiradigan qarshi schyot', 'A contra account reducing receivables in the SOFP'],
  [0, 'Списывают со счёта дебиторов в расходы', 'Debitorlar schyotidan xarajatga chiqariladi', 'Removed from receivables and charged as an expense'],
]);

/* ===================== acc ===================== */
XB('acc', '234', 'SOFP side', ST('Accruals and prepayments'), {
  ru: ['Где эта сумма в балансе на конец года?', ['Оборотные активы', 'Краткосрочные обязательства']],
  uz: ['Yil oxirida bu summa balansning qayerida?', ['Aylanma aktivlar', 'Qisqa muddatli majburiyatlar']],
  en: ['Where is this amount in the year-end SOFP?', ['Current assets', 'Current liabilities']],
}, [
  [0, 'Предоплаченная аренда', 'Oldindan to‘langan ijara', 'Prepaid rent'],
  [1, 'Начисленная зарплата', 'Hisoblangan ish haqi', 'Accrued wages'],
  [0, 'Начисленные проценты к получению', 'Olinadigan hisoblangan foizlar', 'Interest receivable accrued'],
  [1, 'Аренда, полученная от субарендатора вперёд', 'Subijarachidan oldindan olingan ijara', 'Rent received in advance from a sub-tenant'],
  [1, 'Неоплаченный счёт за телефон за декабрь', 'Dekabr uchun to‘lanmagan telefon hisobi', 'Unpaid December telephone bill'],
  [0, 'Оплаченная вперёд подписка на программы', 'Oldindan to‘langan dasturlar obunasi', 'Software subscription paid in advance'],
  [1, 'Начисленный аудит', 'Hisoblangan audit', 'Accrued audit fee'],
  [0, 'Комиссия заработана, но ещё не получена', 'Komissiya topilgan, lekin hali olinmagan', 'Commission earned but not yet received'],
  [1, 'Абонентская плата клиентов, полученная за следующий год', 'Mijozlardan kelgusi yil uchun olingan abonent to‘lovi', 'Customer subscriptions received for next year'],
  [0, 'Оплаченная вперёд страховка', 'Oldindan to‘langan sug‘urta', 'Insurance paid in advance'],
]);

XB('acc', '234', 'profit effect', ST('Accruals and prepayments'), {
  ru: ['Если эту корректировку забыли, прибыль будет…', ['Завышена', 'Занижена']],
  uz: ['Agar bu tuzatish unutilsa, foyda…', ['Oshirib ko‘rsatiladi', 'Kam ko‘rsatiladi']],
  en: ['If this adjustment is missed, profit will be…', ['Overstated', 'Understated']],
}, [
  [0, 'Начисление расходов на электричество', 'Elektr xarajatlarini hisoblash', 'An accrual for electricity'],
  [1, 'Предоплата аренды', 'Ijara uchun oldindan to‘lov', 'A rent prepayment'],
  [1, 'Начисленный доход от процентов', 'Foizlardan hisoblangan daromad', 'Accrued interest income'],
  [0, 'Доход будущих периодов (получено вперёд)', 'Kelgusi davr daromadi (oldindan olingan)', 'Deferred income (received in advance)'],
  [0, 'Начисленная зарплата', 'Hisoblangan ish haqi', 'Accrued wages'],
  [1, 'Предоплата страховки', 'Sug‘urta uchun oldindan to‘lov', 'An insurance prepayment'],
  [0, 'Начисленные проценты по кредиту', 'Kredit bo‘yicha hisoblangan foizlar', 'Accrued loan interest'],
  [1, 'Начисленная комиссия к получению', 'Olinadigan hisoblangan komissiya', 'Commission receivable accrued'],
]);

/* ===================== cap ===================== */
XB('cap', '234', 'share types', ST('Capital structure'), {
  ru: ['О каком виде капитала или финансирования идёт речь?', ['Обыкновенные акции', 'Непогашаемые привилегированные акции', 'Погашаемые привилегированные акции', 'Облигации (loan notes)']],
  uz: ['Qaysi kapital yoki moliyalashtirish turi haqida gap ketmoqda?', ['Oddiy aksiyalar', 'Qaytarilmaydigan imtiyozli aksiyalar', 'Qaytariladigan imtiyozli aksiyalar', 'Obligatsiyalar (loan notes)']],
  en: ['Which kind of capital or finance is described?', ['Ordinary shares', 'Irredeemable preference shares', 'Redeemable preference shares', 'Loan notes']],
}, [
  [0, 'Право голоса и право на остаток прибыли после всех выплат', 'Ovoz huquqi va barcha to‘lovlardan keyingi qolgan foydaga huquq', 'Voting rights and the right to what remains after everyone else'],
  [1, 'Фиксированный дивиденд, акции не выкупаются', 'Qat’iy dividend, aksiyalar qaytarib sotib olinmaydi', 'A fixed dividend and the shares are never bought back'],
  [2, 'Фиксированный дивиденд и обязательный выкуп через 5 лет', 'Qat’iy dividend va 5 yildan keyin majburiy qaytarib sotib olish', 'A fixed dividend and a compulsory buy-back in 5 years'],
  [3, 'Фиксированные проценты и возврат долга в срок', 'Qat’iy foizlar va qarzni muddatida qaytarish', 'Fixed interest and repayment on a set date'],
  [0, 'Дивиденды объявляются по усмотрению директоров', 'Dividendlar direktorlar ixtiyori bilan e’lon qilinadi', 'Dividends are paid at the directors’ discretion'],
  [3, 'Проценты — финансовые расходы в P&L', 'Foizlar — P&L dagi moliyaviy xarajatlar', 'Interest is a finance cost in P&L'],
  [2, 'Показываются как обязательство, дивиденды — как финансовые расходы', 'Majburiyat sifatida ko‘rsatiladi, dividendlar — moliyaviy xarajat sifatida', 'Shown as a liability with dividends as finance costs'],
  [1, 'Показываются в капитале, дивиденды — в SOCIE', 'Kapitalda ko‘rsatiladi, dividendlar — SOCIE da', 'Shown in equity with dividends in the SOCIE'],
]);

XB('cap', '234', 'reserves', ST('Reserves'), {
  ru: ['Какой резерв описан?', ['Эмиссионный доход (share premium)', 'Резерв переоценки', 'Нераспределённая прибыль', 'Общий резерв (general reserve)']],
  uz: ['Qaysi zaxira tasvirlangan?', ['Emissiya daromadi (share premium)', 'Qayta baholash zaxirasi', 'Taqsimlanmagan foyda', 'Umumiy zaxira (general reserve)']],
  en: ['Which reserve is described?', ['Share premium', 'Revaluation surplus', 'Retained earnings', 'General reserve']],
}, [
  [0, 'Превышение цены выпуска акций над номиналом', 'Aksiyalarni chiqarish narxining nominaldan oshgan qismi', 'The excess of the issue price over nominal value'],
  [1, 'Рост стоимости PPE при переоценке', 'Qayta baholashda PPE qiymatining oshishi', 'The increase in PPE value on revaluation'],
  [2, 'Накопленная прибыль, не выплаченная как дивиденды', 'Dividend sifatida to‘lanmagan jamg‘arilgan foyda', 'Accumulated profits not paid out as dividends'],
  [3, 'Прибыль, которую директора решили отложить на будущие нужды', 'Direktorlar kelajak ehtiyojlari uchun ajratishga qaror qilgan foyda', 'Profit the directors set aside for future needs'],
  [0, 'Может использоваться для бонусной эмиссии, но не для дивидендов', 'Bonus emissiya uchun ishlatilishi mumkin, lekin dividend uchun emas', 'Can fund a bonus issue but not dividends'],
  [2, 'Из неё обычно выплачивают дивиденды', 'Dividendlar odatda undan to‘lanadi', 'Dividends are usually paid from it'],
  [1, 'Нереализованный прирост, показанный через OCI', 'OCI orqali ko‘rsatilgan amalga oshmagan o‘sish', 'An unrealised gain shown through OCI'],
  [3, 'Создаётся переносом из нераспределённой прибыли по решению директоров', 'Direktorlar qarori bilan taqsimlanmagan foydadan o‘tkazish orqali yaratiladi', 'Created by a transfer from retained earnings on the board’s decision'],
]);

/* ===================== ratio ===================== */
XB('ratio', '234', 'formula', ST('Ratios'), {
  ru: ['Какой коэффициент считается по этой формуле?', ['Валовая маржа', 'ROCE', 'Current ratio', 'Срок оборота запасов', 'Gearing', 'Interest cover']],
  uz: ['Bu formula bo‘yicha qaysi koeffitsiyent hisoblanadi?', ['Yalpi marja', 'ROCE', 'Current ratio', 'Zaxiralar aylanish muddati', 'Gearing', 'Interest cover']],
  en: ['Which ratio uses this formula?', ['Gross profit margin', 'ROCE', 'Current ratio', 'Inventory holding period', 'Gearing', 'Interest cover']],
}, [
  [0, 'Валовая прибыль / выручка × 100%', 'Yalpi foyda / tushum × 100%', 'Gross profit / revenue × 100%'],
  [1, 'Прибыль до процентов и налога / (капитал + долгосрочный долг)', 'Foiz va soliqdan oldingi foyda / (kapital + uzoq muddatli qarz)', 'PBIT / (equity + non-current debt)'],
  [2, 'Оборотные активы / краткосрочные обязательства', 'Aylanma aktivlar / qisqa muddatli majburiyatlar', 'Current assets / current liabilities'],
  [3, 'Запасы / себестоимость продаж × 365', 'Zaxiralar / sotish tannarxi × 365', 'Inventory / cost of sales × 365'],
  [4, 'Долг / (долг + капитал)', 'Qarz / (qarz + kapital)', 'Debt / (debt + equity)'],
  [5, 'Прибыль до процентов и налога / финансовые расходы', 'Foiz va soliqdan oldingi foyda / moliyaviy xarajatlar', 'PBIT / finance costs'],
]);

XB('ratio', '234', 'good or bad', ST('Interpretation'), {
  ru: ['Как обычно оценивают это изменение?', ['Улучшение', 'Ухудшение']],
  uz: ['Bu o‘zgarish odatda qanday baholanadi?', ['Yaxshilanish', 'Yomonlashuv']],
  en: ['How is this change usually viewed?', ['An improvement', 'A deterioration']],
}, [
  [0, 'ROCE вырос с 12% до 16%', 'ROCE 12% dan 16% ga oshdi', 'ROCE rose from 12% to 16%'],
  [1, 'Срок оборота дебиторов вырос с 30 до 55 дней', 'Debitorlar aylanish muddati 30 dan 55 kunga oshdi', 'The collection period rose from 30 to 55 days'],
  [1, 'Interest cover упал с 8 до 2 раз', 'Interest cover 8 dan 2 martaga tushdi', 'Interest cover fell from 8 times to 2 times'],
  [0, 'Валовая маржа выросла с 30% до 34%', 'Yalpi marja 30% dan 34% ga oshdi', 'Gross margin rose from 30% to 34%'],
  [1, 'Срок оборота запасов вырос с 40 до 90 дней', 'Zaxiralar aylanish muddati 40 dan 90 kunga oshdi', 'Inventory days rose from 40 to 90'],
  [0, 'Gearing снизился с 60% до 35%', 'Gearing 60% dan 35% ga pasaydi', 'Gearing fell from 60% to 35%'],
  [1, 'Current ratio упал с 1.8 до 0.7', 'Current ratio 1.8 dan 0.7 ga tushdi', 'The current ratio fell from 1.8 to 0.7'],
  [0, 'Операционная маржа выросла', 'Operatsion marja oshdi', 'Operating margin increased'],
]);

/* ===================== prov ===================== */
XB('prov', '234', 'obligation type', ST('Provisions'), {
  ru: ['Есть ли текущее обязательство на отчётную дату?', ['Да, юридическое (legal)', 'Да, конструктивное (constructive)', 'Нет обязательства']],
  uz: ['Hisobot sanasida joriy majburiyat bormi?', ['Ha, huquqiy (legal)', 'Ha, konstruktiv (constructive)', 'Majburiyat yo‘q']],
  en: ['Is there a present obligation at the reporting date?', ['Yes, legal', 'Yes, constructive', 'No obligation']],
}, [
  [0, 'Договор гарантии с покупателями', 'Xaridorlar bilan kafolat shartnomasi', 'A warranty contract with customers'],
  [1, 'Магазин всегда возвращает деньги недовольным клиентам, хотя закон не требует', 'Do‘kon qonun talab qilmasa ham norozi mijozlarga doim pulni qaytaradi', 'A shop always refunds unhappy customers although the law does not require it'],
  [2, 'Совет директоров обсуждает возможное закрытие завода, решения нет', 'Direktorlar kengashi zavodni yopish mumkinligini muhokama qilmoqda, qaror yo‘q', 'The board is discussing a possible factory closure; nothing is decided'],
  [0, 'Закон требует установить фильтры, срок уже прошёл, штраф начислен', 'Qonun filtrlar o‘rnatishni talab qiladi, muddat o‘tgan, jarima hisoblangan', 'The law required filters; the deadline has passed and a fine is due'],
  [1, 'Компания публично объявила, что очистит загрязнённую землю, и все этого ждут', 'Kompaniya ifloslangan yerni tozalashini ommaviy e’lon qildi va hamma buni kutmoqda', 'The company publicly promised to clean contaminated land and people expect it'],
  [2, 'Компания хочет обучить персонал в следующем году', 'Kompaniya kelgusi yilda xodimlarni o‘qitmoqchi', 'The company wants to train staff next year'],
  [2, 'Будущий ремонт оборудования, требуемый каждые 5 лет', 'Har 5 yilda talab qilinadigan uskunaning kelgusi ta’miri', 'A future overhaul of equipment needed every 5 years'],
  [1, 'Объявлен и сообщён сотрудникам детальный план реструктуризации', 'Batafsil qayta tuzish rejasi e’lon qilinib, xodimlarga yetkazildi', 'A detailed restructuring plan was announced to staff'],
]);

extEnd();
