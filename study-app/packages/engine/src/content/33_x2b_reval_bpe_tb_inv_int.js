// Pack x2, second pass: more questions for reval, bpe, tb, inv and int, in Russian, Uzbek (Latin) and English.
'use strict';
import { XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== reval ===================== */
XB('reval', '234', 'revaluation rules', ST('Revaluation'), {
  ru: ['Верно ли это правило модели переоценки IAS 16?', ['Верно', 'Неверно']],
  uz: ['Bu IAS 16 qayta baholash modeli qoidasi to‘g‘rimi?', ['To‘g‘ri', 'Noto‘g‘ri']],
  en: ['Is this rule of the IAS 16 revaluation model correct?', ['Correct', 'Incorrect']],
}, [
  [0, 'Если переоценивают один актив, переоценивают весь его класс', 'Bitta aktiv qayta baholansa, uning butun sinfi qayta baholanadi', 'If one asset is revalued, its whole class is revalued'],
  [1, 'Можно переоценить только те здания, что подорожали', 'Faqat qimmatlagan binolarni qayta baholash mumkin', 'Only buildings that have gone up in value may be revalued'],
  [0, 'Переоценки проводят достаточно регулярно, чтобы стоимость не отличалась существенно от справедливой', 'Qayta baholash qiymat adolatli qiymatdan sezilarli farq qilmasligi uchun muntazam o‘tkaziladi', 'Revaluations are regular enough that carrying amount stays close to fair value'],
  [1, 'После переоценки амортизацию больше не начисляют', 'Qayta baholangandan keyin amortizatsiya hisoblanmaydi', 'After revaluation the asset is no longer depreciated'],
  [0, 'При переоценке накопленную амортизацию списывают', 'Qayta baholashda jamg‘arilgan amortizatsiya hisobdan chiqariladi', 'Accumulated depreciation is eliminated on revaluation'],
  [1, 'Прирост от переоценки сразу включают в прибыль года', 'Qayta baholashdan o‘sish darhol yillik foydaga qo‘shiladi', 'A revaluation gain is included in the year’s profit at once'],
  [0, 'Новая амортизация считается от переоценённой стоимости', 'Yangi amortizatsiya qayta baholangan qiymatdan hisoblanadi', 'New depreciation is based on the revalued amount'],
  [1, 'Резерв переоценки можно выплатить как дивиденды', 'Qayta baholash zaxirasini dividend sifatida to‘lash mumkin', 'The revaluation surplus can be paid out as a dividend'],
  [0, 'При выбытии резерв переоценки переносят в нераспределённую прибыль', 'Hisobdan chiqarilganda qayta baholash zaxirasi taqsimlanmagan foydaga o‘tkaziladi', 'On disposal the surplus is moved to retained earnings'],
  [1, 'Земля, учитываемая по переоценке, амортизируется', 'Qayta baholash bo‘yicha hisobga olinadigan yer amortizatsiya qilinadi', 'Revalued land is depreciated'],
]);

/* ===================== bpe ===================== */
XB('bpe', '234', 'ledger', ST('Ledgers'), {
  ru: ['В какой книге (ledger) находится этот счёт?', ['Главная книга (general ledger)', 'Книга дебиторов (receivables ledger)', 'Книга кредиторов (payables ledger)']],
  uz: ['Bu schyot qaysi kitobda (ledger) joylashgan?', ['Bosh kitob (general ledger)', 'Debitorlar kitobi (receivables ledger)', 'Kreditorlar kitobi (payables ledger)']],
  en: ['Which ledger holds this account?', ['General ledger', 'Receivables ledger', 'Payables ledger']],
}, [
  [0, 'Счёт выручки', 'Tushum schyoti', 'The sales account'],
  [1, 'Лицевой счёт покупателя ООО «Нур»', '«Nur» MChJ xaridorining shaxsiy hisobi', 'The account of customer Nur Ltd'],
  [2, 'Лицевой счёт поставщика бумаги', 'Qog‘oz yetkazib beruvchining shaxsiy hisobi', 'The account of the paper supplier'],
  [0, 'Контрольный счёт дебиторов', 'Debitorlar nazorat schyoti', 'The receivables control account'],
  [0, 'Счёт расходов на зарплату', 'Ish haqi xarajatlari schyoti', 'The wages expense account'],
  [1, 'Счёт постоянного клиента, покупающего в кредит', 'Nasiyaga sotib oladigan doimiy mijoz hisobi', 'A regular credit customer’s account'],
  [2, 'Счёт оптового поставщика товаров', 'Ulgurji tovar yetkazib beruvchi hisobi', 'A wholesale supplier’s account'],
  [0, 'Контрольный счёт кредиторов', 'Kreditorlar nazorat schyoti', 'The payables control account'],
  [0, 'Счёт основных средств', 'Asosiy vositalar schyoti', 'The non-current assets account'],
  [1, 'Счёт клиента, по которому выставлены 3 счёта за месяц', 'Oy davomida 3 ta hisob yuborilgan mijoz hisobi', 'A customer’s account with three invoices this month'],
]);

XB('bpe', '234', 'purpose of document', ST('Source documents'), {
  ru: ['Кто обычно составляет этот документ?', ['Продавец', 'Покупатель']],
  uz: ['Bu hujjatni odatda kim tuzadi?', ['Sotuvchi', 'Xaridor']],
  en: ['Who normally prepares this document?', ['The seller', 'The buyer']],
}, [
  [0, 'Счёт-фактура (invoice)', 'Hisob-faktura (invoice)', 'Invoice'],
  [1, 'Заказ на покупку (purchase order)', 'Xarid buyurtmasi (purchase order)', 'Purchase order'],
  [0, 'Кредит-нота (credit note)', 'Kredit-nota (credit note)', 'Credit note'],
  [1, 'Накладная о приёмке (goods received note)', 'Qabul nakladnoyi (goods received note)', 'Goods received note'],
  [0, 'Ценовое предложение (quotation)', 'Narx taklifi (quotation)', 'Quotation'],
  [1, 'Платёжное уведомление (remittance advice)', 'To‘lov bildirishnomasi (remittance advice)', 'Remittance advice'],
  [0, 'Выписка по счёту клиента (statement)', 'Mijoz hisobi bo‘yicha ko‘chirma (statement)', 'Statement of account'],
  [1, 'Дебет-нота (debit note) с просьбой уменьшить счёт', 'Hisobni kamaytirishni so‘ragan debet-nota (debit note)', 'Debit note asking for an invoice to be reduced'],
  [0, 'Накладная на отгрузку (delivery note)', 'Jo‘natish nakladnoyi (delivery note)', 'Delivery note'],
]);

/* ===================== tb ===================== */
XB('tb', '234', 'TB limits', ST('Trial balance'), {
  ru: ['Найдёт ли пробный баланс эту ошибку?', ['Найдёт (баланс не сойдётся)', 'Не найдёт']],
  uz: ['Sinov balansi bu xatoni topadimi?', ['Topadi (balans mos kelmaydi)', 'Topmaydi']],
  en: ['Will the trial balance detect this error?', ['Yes (it will not agree)', 'No']],
}, [
  [0, 'Одна сторона проводки записана, другая нет', 'Provodkaning bir tomoni yozilgan, ikkinchisi yo‘q', 'One side of an entry was posted and the other was not'],
  [1, 'Ошибка принципа', 'Tamoyil xatosi', 'An error of principle'],
  [1, 'Ошибка первичной записи', 'Birlamchi yozuv xatosi', 'An error of original entry'],
  [0, 'Дебет 450, кредит 540', 'Debet 450, kredit 540', 'Debit 450, credit 540'],
  [1, 'Ошибка отнесения на другой счёт того же типа', 'Bir xil turdagi boshqa schyotga yozish xatosi', 'An error of commission'],
  [0, 'Счёт закупок посчитан с ошибкой при подведении итога', 'Xaridlar schyoti jami hisoblashda xato qilingan', 'The purchases account was miscast'],
  [1, 'Обратная проводка', 'Teskari provodka', 'A reversal of entries'],
  [0, 'Сальдо дебиторов не перенесено в TB', 'Debitorlar saldosi TB ga o‘tkazilmagan', 'The receivables balance was omitted from the TB'],
  [1, 'Компенсирующие ошибки', 'Kompensatsiyalovchi xatolar', 'Compensating errors'],
  [0, 'Расход записан дважды по дебету, кредит один раз', 'Xarajat debetda ikki marta, kreditda bir marta yozilgan', 'An expense was debited twice but credited once'],
]);

/* ===================== inv ===================== */
XB('inv', '234', 'count adjustments', ST('Inventory'), {
  ru: ['Инвентаризация прошла 3 января, а год закончился 31 декабря. Как скорректировать результат подсчёта, чтобы получить запасы на 31 декабря?', ['Прибавить', 'Вычесть', 'Не корректировать']],
  uz: ['Inventarizatsiya 3 yanvarda o‘tkazildi, yil 31 dekabrda tugagan. 31 dekabrdagi zaxirani olish uchun sanash natijasini qanday tuzatish kerak?', ['Qo‘shish', 'Ayirish', 'Tuzatmaslik']],
  en: ['The count was on 3 January; the year ended 31 December. How is the count adjusted to get inventory at 31 December?', ['Add', 'Deduct', 'No adjustment']],
}, [
  [0, 'Себестоимость товаров, проданных 1–3 января', '1–3 yanvarda sotilgan tovarlar tannarxi', 'Cost of goods sold on 1–3 January'],
  [1, 'Товары, полученные от поставщиков 1–3 января', '1–3 yanvarda yetkazib beruvchilardan olingan tovarlar', 'Goods received from suppliers on 1–3 January'],
  [0, 'Товары, возвращённые поставщику 2 января', '2 yanvarda yetkazib beruvchiga qaytarilgan tovarlar', 'Goods returned to a supplier on 2 January'],
  [1, 'Товары, возвращённые покупателями 2 января (по себестоимости)', '2 yanvarda xaridorlar qaytargan tovarlar (tannarxda)', 'Goods returned by customers on 2 January (at cost)'],
  [2, 'Товары, проданные 29 декабря и отгруженные тогда же', '29 dekabrda sotilib, o‘sha kuni jo‘natilgan tovarlar', 'Goods sold and dispatched on 29 December'],
  [0, 'Товары, отгруженные покупателю 3 января до подсчёта', '3 yanvarda sanashdan oldin xaridorga jo‘natilgan tovarlar', 'Goods dispatched to a customer on 3 January before the count'],
]);

XB('inv', '234', 'IAS 2 scope', ST('Inventory'), {
  ru: ['Это запасы по IAS 2?', ['Да', 'Нет']],
  uz: ['Bu IAS 2 bo‘yicha zaxiralarmi?', ['Ha', 'Yo‘q']],
  en: ['Is this inventory under IAS 2?', ['Yes', 'No']],
}, [
  [0, 'Сырьё на складе завода', 'Zavod omboridagi xom ashyo', 'Raw materials in the factory store'],
  [0, 'Незавершённое производство', 'Tugallanmagan ishlab chiqarish', 'Work in progress'],
  [1, 'Станки, на которых делают продукцию', 'Mahsulot ishlab chiqariladigan stanoklar', 'Machines used to make the products'],
  [0, 'Готовые автомобили у автодилера', 'Avtodilerdagi tayyor avtomobillar', 'Cars held for sale by a car dealer'],
  [1, 'Служебный автомобиль директора', 'Direktorning xizmat avtomobili', 'The director’s company car'],
  [0, 'Товары в пути, право собственности уже перешло к нам', 'Yo‘ldagi tovarlar, mulk huquqi bizga o‘tgan', 'Goods in transit where ownership has passed to us'],
  [1, 'Товары, полученные на консигнацию от другой компании', 'Boshqa kompaniyadan konsignatsiyaga olingan tovarlar', 'Goods held on consignment for another company'],
  [0, 'Упаковочные материалы для продукции', 'Mahsulot uchun qadoqlash materiallari', 'Packing materials for products'],
  [1, 'Купленная лицензия на программу', 'Sotib olingan dastur litsenziyasi', 'A purchased software licence'],
  [0, 'Квартиры, построенные застройщиком для продажи', 'Quruvchi sotish uchun qurgan kvartiralar', 'Flats built by a developer for sale'],
]);

/* ===================== int ===================== */
XB('int', '234', 'research or development', ST('Intangible assets'), {
  ru: ['Это исследование (research) или разработка (development)?', ['Исследование', 'Разработка']],
  uz: ['Bu tadqiqot (research) yoki ishlanma (development)?', ['Tadqiqot', 'Ishlanma']],
  en: ['Is this research or development?', ['Research', 'Development']],
}, [
  [0, 'Поиск новых знаний о свойствах материалов', 'Materiallar xususiyatlari haqida yangi bilimlarni izlash', 'Seeking new knowledge about materials'],
  [1, 'Создание и испытание прототипа нового двигателя', 'Yangi dvigatel prototipini yaratish va sinash', 'Building and testing a prototype engine'],
  [0, 'Изучение возможных альтернатив процесса', 'Jarayonning mumkin bo‘lgan muqobillarini o‘rganish', 'Searching for possible alternative processes'],
  [1, 'Проектирование оснастки для нового продукта', 'Yangi mahsulot uchun jihozlarni loyihalash', 'Designing tools for a new product'],
  [1, 'Пилотная линия, ещё не коммерческого масштаба', 'Hali tijorat miqyosida bo‘lmagan sinov liniyasi', 'A pilot plant not yet at commercial scale'],
  [0, 'Лабораторные эксперименты без конкретного продукта', 'Aniq mahsulotsiz laboratoriya tajribalari', 'Laboratory experiments with no specific product'],
  [1, 'Доработка уже найденной технологии в готовый продукт', 'Topilgan texnologiyani tayyor mahsulotga yetkazish', 'Turning a discovered technology into a product'],
  [0, 'Теоретическое исследование новой химической реакции', 'Yangi kimyoviy reaksiyani nazariy tadqiq qilish', 'Theoretical study of a new chemical reaction'],
]);

XB('int', '234', 'intangible or not', ST('Intangible assets'), {
  ru: ['Это нематериальный актив по IAS 38?', ['Да', 'Нет']],
  uz: ['Bu IAS 38 bo‘yicha nomoddiy aktivmi?', ['Ha', 'Yo‘q']],
  en: ['Is this an intangible asset under IAS 38?', ['Yes', 'No']],
}, [
  [0, 'Купленный товарный знак', 'Sotib olingan tovar belgisi', 'A purchased trademark'],
  [1, 'Опытный персонал компании', 'Kompaniyaning tajribali xodimlari', 'The company’s skilled staff'],
  [0, 'Лицензия на радиочастоту', 'Radiochastota litsenziyasi', 'A radio frequency licence'],
  [1, 'Сайт компании на этапе планирования', 'Rejalashtirish bosqichidagi kompaniya sayti', 'A company website at the planning stage'],
  [0, 'Купленные авторские права на книгу', 'Kitobga sotib olingan mualliflik huquqlari', 'Purchased copyright in a book'],
  [1, 'Лояльность клиентов, созданная собственными силами', 'O‘z kuchi bilan yaratilgan mijozlar sadoqati', 'Internally built customer loyalty'],
  [0, 'Квота на импорт, купленная у государства', 'Davlatdan sotib olingan import kvotasi', 'An import quota bought from the government'],
  [1, 'Затраты на переезд офиса', 'Ofisni ko‘chirish xarajatlari', 'Office relocation costs'],
]);

extEnd();
