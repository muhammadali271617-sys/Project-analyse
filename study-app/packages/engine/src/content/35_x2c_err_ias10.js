// Pack x2, third pass: more questions for err and ias10, in Russian, Uzbek (Latin) and English.
'use strict';
import { XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== err: correcting entries ===================== */
XB('err', '234', 'correcting entry', ST('Errors'), {
  ru: ['Какая проводка исправит эту ошибку?', ['Дт PPE / Кт Repairs', 'Дт Repairs / Кт PPE', 'Дт Drawings / Кт Wages', 'Дт Purchases / Кт Payables', 'Дт Receivables / Кт Sales', 'Дт Suspense / Кт Sales', 'Дт Rent / Кт Suspense']],
  uz: ['Bu xatoni qaysi provodka tuzatadi?', ['Dt PPE / Kt Repairs', 'Dt Repairs / Kt PPE', 'Dt Drawings / Kt Wages', 'Dt Purchases / Kt Payables', 'Dt Receivables / Kt Sales', 'Dt Suspense / Kt Sales', 'Dt Rent / Kt Suspense']],
  en: ['Which entry corrects this error?', ['Dr PPE / Cr Repairs', 'Dr Repairs / Cr PPE', 'Dr Drawings / Cr Wages', 'Dr Purchases / Cr Payables', 'Dr Receivables / Cr Sales', 'Dr Suspense / Cr Sales', 'Dr Rent / Cr Suspense']],
}, [
  [0, 'Новый станок записали в расходы на ремонт', 'Yangi stanok ta’mir xarajatlariga yozilgan', 'A new machine was charged to repairs'],
  [1, 'Покраску цеха добавили к стоимости здания', 'Sexni bo‘yash bino qiymatiga qo‘shilgan', 'Painting the workshop was added to the building’s cost'],
  [2, 'Личные расходы владельца записали как зарплату', 'Egasining shaxsiy xarajatlari ish haqi deb yozilgan', 'The owner’s personal spending was recorded as wages'],
  [3, 'Счёт поставщика за товары не записан совсем', 'Yetkazib beruvchining tovar hisobi umuman yozilmagan', 'A supplier invoice for goods was not recorded at all'],
  [4, 'Счёт клиенту за товары не записан совсем', 'Mijozga tovar hisobi umuman yozilmagan', 'A customer invoice for goods was not recorded at all'],
  [5, 'Продажи в кредит не попали на счёт продаж, дебиторы записаны верно', 'Nasiyaga sotuvlar sotuv schyotiga tushmagan, debitorlar to‘g‘ri yozilgan', 'Credit sales were not posted to sales; receivables are right'],
  [6, 'Оплату аренды записали только по кредиту банка', 'Ijara to‘lovi faqat bank kreditida yozilgan', 'A rent payment was credited to bank only'],
  [0, 'Установку нового оборудования отнесли в расходы', 'Yangi uskunani o‘rnatish xarajatga o‘tkazilgan', 'Installation of new equipment was expensed'],
  [1, 'Годовое техобслуживание капитализировали', 'Yillik texnik xizmat kapitallashtirilgan', 'Annual servicing was capitalised'],
  [2, 'Владелец оплатил отпуск из бизнеса, записано как зарплата', 'Egasi ta’tilini biznesdan to‘ladi, ish haqi deb yozilgan', 'The owner’s holiday paid by the business was recorded as wages'],
  [5, 'Итог sales day book занижен, дебиторы разнесены правильно', 'Sales day book jami kam, debitorlar to‘g‘ri o‘tkazilgan', 'The sales day book was undercast in sales only; receivables are correct'],
  [6, 'Аренда за месяц не попала на счёт аренды, банк кредитован', 'Oylik ijara ijara schyotiga tushmagan, bank kreditlangan', 'A month’s rent missed the rent account; bank was credited'],
]);

XB('err', '234', 'IAS 8', ST('IAS 8'), {
  ru: ['Как по IAS 8 отражают это изменение?', ['Ретроспективно (пересчитать прошлые периоды)', 'Перспективно (с текущего периода)']],
  uz: ['IAS 8 bo‘yicha bu o‘zgarish qanday aks ettiriladi?', ['Retrospektiv (o‘tgan davrlarni qayta hisoblash)', 'Istiqbolli (joriy davrdan boshlab)']],
  en: ['How does IAS 8 require this change to be reflected?', ['Retrospectively (restate prior periods)', 'Prospectively (from the current period)']],
}, [
  [0, 'Исправление существенной ошибки прошлого года', 'O‘tgan yilning muhim xatosini tuzatish', 'Correcting a material prior-period error'],
  [1, 'Изменение срока полезного использования станков', 'Stanoklarning foydali xizmat muddatini o‘zgartirish', 'A change in machines’ useful lives'],
  [0, 'Переход с FIFO на средневзвешенную оценку запасов', 'Zaxiralarni baholashda FIFO dan o‘rtacha tortilganga o‘tish', 'Changing from FIFO to weighted average'],
  [1, 'Изменение процента резерва под кредитные убытки', 'Kredit zararlari zaxirasi foizini o‘zgartirish', 'A change in the allowance percentage'],
  [1, 'Пересмотр остаточной стоимости фургона', 'Furgonning qoldiq qiymatini qayta ko‘rish', 'Revising a van’s residual value'],
  [0, 'Добровольная смена учётной политики для более уместной информации', 'Ko‘proq tegishli ma’lumot uchun hisob siyosatini ixtiyoriy o‘zgartirish', 'A voluntary change in accounting policy for more relevant information'],
  [1, 'Новая оценка гарантийного резерва', 'Kafolat rezervining yangi bahosi', 'A new estimate of the warranty provision'],
  [0, 'Обнаружено, что запасы прошлого года были существенно завышены', 'O‘tgan yil zaxiralari sezilarli oshirib ko‘rsatilgani aniqlandi', 'Last year’s inventory is found to be materially overstated'],
  [1, 'Смена метода амортизации с линейного на уменьшаемый остаток', 'Amortizatsiya usulini to‘g‘ri chiziqlidan kamayib boruvchi qoldiqqa o‘zgartirish', 'Switching from straight line to reducing balance'],
  [0, 'Пропущенная в прошлом году крупная выручка', 'O‘tgan yili tushirib qoldirilgan yirik tushum', 'A large sale omitted last year'],
]);

XB('err', '234', 'balance effect', ST('Errors'), {
  ru: ['Как эта ошибка искажает баланс (до исправления)?', ['Активы завышены', 'Активы занижены', 'Обязательства занижены', 'Баланс не искажён']],
  uz: ['Bu xato balansni qanday buzadi (tuzatishdan oldin)?', ['Aktivlar oshirib ko‘rsatilgan', 'Aktivlar kam ko‘rsatilgan', 'Majburiyatlar kam ko‘rsatilgan', 'Balans buzilmagan']],
  en: ['How does this error distort the SOFP (before correction)?', ['Assets overstated', 'Assets understated', 'Liabilities understated', 'SOFP not affected']],
}, [
  [0, 'Ремонт капитализировали в PPE', 'Ta’mir PPE ga kapitallashtirilgan', 'Repairs were capitalised in PPE'],
  [1, 'Покупку компьютера списали в расходы', 'Kompyuter xaridi xarajatga yozilgan', 'A computer purchase was expensed'],
  [2, 'Начисленные проценты не записаны', 'Hisoblangan foizlar yozilmagan', 'Accrued interest was not recorded'],
  [3, 'Расход на газ записан на счёт электричества', 'Gaz xarajati elektr schyotiga yozilgan', 'Gas was posted to electricity'],
  [0, 'Безнадёжный долг не списан', 'Umidsiz qarz hisobdan chiqarilmagan', 'An irrecoverable debt was not written off'],
  [1, 'Предоплату страховки отнесли в расходы', 'Sug‘urta prepaymenti xarajatga o‘tkazilgan', 'An insurance prepayment was expensed'],
  [2, 'Счёт поставщика за декабрь не записан (товар продан)', 'Dekabr uchun yetkazib beruvchi hisobi yozilmagan (tovar sotilgan)', 'A December supplier invoice was not recorded (the goods were sold)'],
  [3, 'Зарплату отдела продаж записали как зарплату администрации', 'Savdo bo‘limi ish haqi ma’muriyat ish haqi deb yozilgan', 'Sales staff wages were posted to admin wages'],
  [0, 'Не начислена амортизация', 'Amortizatsiya hisoblanmagan', 'Depreciation was not charged'],
  [1, 'Запасы на конец года недосчитаны', 'Yil oxiridagi zaxiralar kam sanalgan', 'Closing inventory was undercounted'],
]);

/* ===================== ias10: dating and disclosure ===================== */
XB('ias10', '234', 'IAS 10 dates', ST('Events after the reporting period'), {
  ru: ['Год закончился 31 декабря 2025, отчётность утверждена 15 марта 2026. Когда произошло событие относительно периода IAS 10?', ['До отчётной даты (обычный учёт года)', 'В периоде IAS 10', 'После утверждения (IAS 10 не применяется)']],
  uz: ['Yil 2025 yil 31 dekabrda tugadi, hisobot 2026 yil 15 martda tasdiqlandi. Voqea IAS 10 davriga nisbatan qachon sodir bo‘lgan?', ['Hisobot sanasidan oldin (yilning oddiy hisobi)', 'IAS 10 davrida', 'Tasdiqlangandan keyin (IAS 10 qo‘llanmaydi)']],
  en: ['Year end 31 December 2025, statements approved 15 March 2026. When did the event happen relative to the IAS 10 period?', ['Before the reporting date (normal accounting for the year)', 'Within the IAS 10 period', 'After approval (IAS 10 does not apply)']],
}, [
  [0, 'Пожар 20 декабря 2025', '2025 yil 20 dekabrda yong‘in', 'A fire on 20 December 2025'],
  [1, 'Пожар 20 января 2026', '2026 yil 20 yanvarda yong‘in', 'A fire on 20 January 2026'],
  [2, 'Пожар 20 марта 2026', '2026 yil 20 martda yong‘in', 'A fire on 20 March 2026'],
  [1, 'Суд вынес решение 1 марта 2026', 'Sud 2026 yil 1 martda qaror chiqardi', 'A court ruling on 1 March 2026'],
  [0, 'Покупатель обанкротился 30 декабря 2025', 'Xaridor 2025 yil 30 dekabrda bankrot bo‘ldi', 'A customer went bankrupt on 30 December 2025'],
  [2, 'Слияние с конкурентом в апреле 2026', '2026 yil aprelda raqobatchi bilan birlashish', 'A merger with a competitor in April 2026'],
  [1, 'Эмиссия акций 10 февраля 2026', '2026 yil 10 fevralda aksiyalar emissiyasi', 'A share issue on 10 February 2026'],
  [0, 'Ограбление склада 31 декабря 2025', '2025 yil 31 dekabrda omborni o‘g‘irlash', 'A warehouse theft on 31 December 2025'],
  [1, 'Резкое падение курса валюты 5 января 2026', '2026 yil 5 yanvarda valyuta kursining keskin tushishi', 'A sharp currency fall on 5 January 2026'],
  [2, 'Забастовка в мае 2026', '2026 yil mayda ish tashlash', 'A strike in May 2026'],
]);

XB('ias10', '234', 'disclosure content', ST('Events after the reporting period'), {
  ru: ['Что раскрывают в примечаниях о существенном некорректирующем событии?', ['Нужно раскрыть', 'Не требуется']],
  uz: ['Muhim tuzatmaydigan voqea haqida izohlarda nima oshkor qilinadi?', ['Oshkor qilish kerak', 'Talab qilinmaydi']],
  en: ['What is disclosed in the notes about a material non-adjusting event?', ['Must be disclosed', 'Not required']],
}, [
  [0, 'Характер события', 'Voqeaning xususiyati', 'The nature of the event'],
  [0, 'Оценка финансового влияния или заявление, что оценить нельзя', 'Moliyaviy ta’sir bahosi yoki uni baholab bo‘lmasligi haqida bayonot', 'An estimate of its financial effect, or a statement that it cannot be estimated'],
  [1, 'Пересчёт всех сумм в отчётности', 'Hisobotdagi barcha summalarni qayta hisoblash', 'Restating all amounts in the statements'],
  [0, 'Дата утверждения отчётности и кто её утвердил', 'Hisobot tasdiqlangan sana va uni kim tasdiqlagani', 'The date of authorisation and who authorised it'],
  [1, 'Мнение конкурентов о событии', 'Raqobatchilarning voqea haqidagi fikri', 'Competitors’ views on the event'],
  [1, 'Новый прогноз прибыли на 5 лет', '5 yillik yangi foyda prognozi', 'A new five-year profit forecast'],
]);

XB('ias10', '234', 'dividends', ST('Events after the reporting period'), {
  ru: ['Как поступить с этими дивидендами в отчётности за год, закончившийся 31 декабря?', ['Обязательство на 31 декабря', 'Не обязательство, раскрыть в примечаниях']],
  uz: ['31 dekabrda tugagan yil hisobotida bu dividendlar bilan nima qilinadi?', ['31 dekabrdagi majburiyat', 'Majburiyat emas, izohlarda oshkor qilish']],
  en: ['How are these dividends treated in the statements for the year to 31 December?', ['A liability at 31 December', 'Not a liability; disclosed in the notes']],
}, [
  [0, 'Объявлены 15 декабря, выплата в январе', '15 dekabrda e’lon qilingan, to‘lov yanvarda', 'Declared on 15 December, paid in January'],
  [1, 'Предложены директорами 20 февраля', 'Direktorlar tomonidan 20 fevralda taklif qilingan', 'Proposed by the directors on 20 February'],
  [1, 'Объявлены 10 января за прошлый год', 'O‘tgan yil uchun 10 yanvarda e’lon qilingan', 'Declared on 10 January for last year'],
  [0, 'Промежуточные дивиденды объявлены в ноябре, не выплачены', 'Oraliq dividendlar noyabrda e’lon qilingan, to‘lanmagan', 'An interim dividend declared in November, unpaid'],
  [1, 'Финальные дивиденды утверждены собранием в апреле', 'Yakuniy dividendlar aprelda yig‘ilish tomonidan tasdiqlangan', 'A final dividend approved at the April meeting'],
  [0, 'Дивиденды, объявленные 30 декабря', '30 dekabrda e’lon qilingan dividendlar', 'Dividends declared on 30 December'],
]);

extEnd();
