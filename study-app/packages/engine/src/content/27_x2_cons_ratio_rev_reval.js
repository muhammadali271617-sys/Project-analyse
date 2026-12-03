// Pack x2 (doubling): new questions for cons, consPL, ratio, rev and reval, in Russian, Uzbek (Latin) and English.
'use strict';
import { X, XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== cons: consolidated SOFP ===================== */
XB('cons', '123', 'consolidation adjustments', ST('Consolidated SOFP'), {
  ru: ['Как это отражается в консолидированном балансе?', ['Исключить (внутригрупповые остатки)', 'Сложить 100% активов и обязательств дочерней', 'Уменьшить запасы на нереализованную прибыль', 'Показать как неконтролирующую долю (NCI)']],
  uz: ['Bu konsolidatsiyalangan balansda qanday aks etadi?', ['Chiqarib tashlash (guruh ichidagi qoldiqlar)', 'Sho‘ba kompaniyaning 100% aktiv va majburiyatlarini qo‘shish', 'Zaxiralarni amalga oshmagan foydaga kamaytirish', 'Nazorat qilinmaydigan ulush (NCI) sifatida ko‘rsatish']],
  en: ['How is this reflected in the consolidated statement of financial position?', ['Eliminate it (intra-group balance)', 'Add 100% of the subsidiary’s assets and liabilities', 'Reduce inventory by the unrealised profit', 'Show it as non-controlling interest (NCI)']],
}, [
  [0, 'Дочерняя должна материнской 5,000 за товары', 'Sho‘ba kompaniya ona kompaniyaga tovar uchun 5,000 qarzdor', 'The subsidiary owes the parent 5,000 for goods'],
  [1, 'Оборудование дочерней компании, владение 80%', 'Sho‘ba kompaniyaning uskunalari, egalik 80%', 'The subsidiary’s equipment, 80% owned'],
  [2, 'Товары, проданные материнской дочерней с наценкой и ещё не проданные дальше', 'Ona kompaniya sho‘baga ustama bilan sotgan va hali tashqariga sotilmagan tovarlar', 'Goods sold by the parent to the subsidiary at a mark-up and still held'],
  [3, 'Доля 20% других акционеров в чистых активах дочерней', 'Sho‘ba sof aktivlaridagi boshqa aksiyadorlarning 20% ulushi', 'The other shareholders’ 20% share of the subsidiary’s net assets'],
  [0, 'Кредит, выданный материнской компанией дочерней', 'Ona kompaniyaning sho‘baga bergan krediti', 'A loan from the parent to the subsidiary'],
  [0, 'Инвестиция материнской в акции дочерней', 'Ona kompaniyaning sho‘ba aksiyalariga investitsiyasi', 'The parent’s investment in the subsidiary’s shares'],
  [1, 'Дебиторы дочерней от внешних покупателей', 'Sho‘baning tashqi xaridorlardan debitorlari', 'The subsidiary’s receivables from outside customers'],
  [0, 'Дивиденды к получению от дочерней в учёте материнской', 'Ona kompaniya hisobidagi sho‘badan olinadigan dividendlar', 'Dividends receivable from the subsidiary in the parent’s books'],
  [2, 'Дочерняя продала материнской товары с прибылью, они ещё на складе материнской', 'Sho‘ba ona kompaniyaga foyda bilan tovar sotdi, ular hali ona kompaniya omborida', 'The subsidiary sold goods to the parent at a profit; the parent still holds them'],
  [1, 'Банковский кредит дочерней от внешнего банка', 'Sho‘baning tashqi bankdan olgan krediti', 'The subsidiary’s loan from an outside bank'],
]);

X('cons', 'calculations', ST('Consolidated SOFP'))
  .mcq('2',
    ['Материнская: запасы 40,000, дочерняя: 25,000. В запасах материнской нереализованная прибыль 2,000. Запасы группы?', ['63,000', '65,000', '67,000', '40,000'], '40,000 + 25,000 − 2,000 = 63,000.'],
    ['Ona kompaniya: zaxiralar 40,000, sho‘ba: 25,000. Ona kompaniya zaxiralarida 2,000 amalga oshmagan foyda bor. Guruh zaxiralari?', ['63,000', '65,000', '67,000', '40,000'], '40,000 + 25,000 − 2,000 = 63,000.'],
    ['Parent inventory 40,000, subsidiary 25,000. The parent’s inventory includes 2,000 unrealised profit. Group inventory?', ['63,000', '65,000', '67,000', '40,000'], '40,000 + 25,000 − 2,000 = 63,000.'])
  .mcq('2',
    ['Товары себестоимостью 6,000 проданы внутри группы с наценкой 25% на себестоимость, все остались на складе. Нереализованная прибыль?', ['1,500', '1,200', '7,500', '6,000'], 'Цена 7,500; прибыль 7,500 − 6,000 = 1,500.'],
    ['Tannarxi 6,000 bo‘lgan tovarlar guruh ichida tannarxga 25% ustama bilan sotildi, hammasi omborda qoldi. Amalga oshmagan foyda?', ['1,500', '1,200', '7,500', '6,000'], 'Narx 7,500; foyda 7,500 − 6,000 = 1,500.'],
    ['Goods costing 6,000 were sold within the group at a 25% mark-up on cost and are all still held. Unrealised profit?', ['1,500', '1,200', '7,500', '6,000'], 'Price 7,500; profit 7,500 − 6,000 = 1,500.'])
  .mcq('3',
    ['Дебиторы: материнская 30,000, дочерняя 18,000; дочерняя должна материнской 4,000. Дебиторы группы?', ['44,000', '48,000', '52,000', '40,000'], '30,000 + 18,000 − 4,000 = 44,000 (взаимный долг исключается).'],
    ['Debitorlar: ona 30,000, sho‘ba 18,000; sho‘ba onaga 4,000 qarzdor. Guruh debitorlari?', ['44,000', '48,000', '52,000', '40,000'], '30,000 + 18,000 − 4,000 = 44,000 (o‘zaro qarz chiqariladi).'],
    ['Receivables: parent 30,000, subsidiary 18,000; the subsidiary owes the parent 4,000. Group receivables?', ['44,000', '48,000', '52,000', '40,000'], '30,000 + 18,000 − 4,000 = 44,000 (the intra-group balance is eliminated).']);

/* ===================== consPL: consolidated P&L and associates ===================== */
XB('consPL', '123', 'treatment', ST('Consolidated P&L'), {
  ru: ['Как это отражается в консолидированном P&L?', ['Сложить построчно 100%', 'Исключить из выручки и себестоимости', 'Одна строка: доля в прибыли ассоциированной', 'Распределить между владельцами материнской и NCI']],
  uz: ['Bu konsolidatsiyalangan P&L da qanday aks etadi?', ['Qatorma-qator 100% qo‘shish', 'Tushum va tannarxdan chiqarib tashlash', 'Bitta qator: assotsiatsiyalangan kompaniya foydasidagi ulush', 'Ona kompaniya egalari va NCI o‘rtasida taqsimlash']],
  en: ['How is this reflected in the consolidated statement of profit or loss?', ['Add line by line at 100%', 'Eliminate from revenue and cost of sales', 'One line: share of the associate’s profit', 'Split between owners of the parent and NCI']],
}, [
  [0, 'Выручка дочерней от внешних клиентов', 'Sho‘baning tashqi mijozlardan tushumi', 'The subsidiary’s revenue from outside customers'],
  [1, 'Продажи материнской дочерней на 20,000', 'Ona kompaniyaning sho‘baga 20,000 lik sotuvlari', 'Parent’s sales of 20,000 to the subsidiary'],
  [2, 'Прибыль компании, где группе принадлежит 30% и есть значительное влияние', 'Guruhga 30% tegishli va sezilarli ta’sir bo‘lgan kompaniya foydasi', 'Profit of a company 30% owned with significant influence'],
  [3, 'Прибыль за год всей группы', 'Butun guruhning yillik foydasi', 'The group’s profit for the year'],
  [0, 'Операционные расходы дочерней', 'Sho‘baning operatsion xarajatlari', 'The subsidiary’s operating expenses'],
  [1, 'Плата за управление, которую дочерняя платит материнской', 'Sho‘ba onaga to‘laydigan boshqaruv to‘lovi', 'A management fee the subsidiary pays the parent'],
  [2, 'Доля в убытке ассоциированной компании', 'Assotsiatsiyalangan kompaniya zararidagi ulush', 'Share of an associate’s loss'],
  [3, 'Общий совокупный доход группы', 'Guruhning jami umumlashgan daromadi', 'The group’s total comprehensive income'],
]);

X('consPL', 'calculations', ST('Consolidated P&L'))
  .mcq('2',
    ['Выручка: материнская 300,000, дочерняя 120,000, внутригрупповые продажи 25,000. Выручка группы?', ['395,000', '420,000', '445,000', '300,000'], '300,000 + 120,000 − 25,000 = 395,000.'],
    ['Tushum: ona 300,000, sho‘ba 120,000, guruh ichidagi sotuvlar 25,000. Guruh tushumi?', ['395,000', '420,000', '445,000', '300,000'], '300,000 + 120,000 − 25,000 = 395,000.'],
    ['Revenue: parent 300,000, subsidiary 120,000, intra-group sales 25,000. Group revenue?', ['395,000', '420,000', '445,000', '300,000'], '300,000 + 120,000 − 25,000 = 395,000.'])
  .mcq('2',
    ['Прибыль дочерней 40,000, NCI 25%. Сколько прибыли приходится на NCI?', ['10,000', '30,000', '40,000', '25,000'], '40,000 × 25% = 10,000.'],
    ['Sho‘ba foydasi 40,000, NCI 25%. NCI ga qancha foyda to‘g‘ri keladi?', ['10,000', '30,000', '40,000', '25,000'], '40,000 × 25% = 10,000.'],
    ['The subsidiary’s profit is 40,000 and NCI is 25%. Profit attributable to NCI?', ['10,000', '30,000', '40,000', '25,000'], '40,000 × 25% = 10,000.'])
  .mcq('3',
    ['Ассоциированная компания: прибыль 50,000, доля группы 30%. Строка «Доля в прибыли ассоциированной»?', ['15,000', '50,000', '35,000', '0'], '50,000 × 30% = 15,000, одной строкой.'],
    ['Assotsiatsiyalangan kompaniya: foyda 50,000, guruh ulushi 30%. «Assotsiatsiyalangan kompaniya foydasidagi ulush» qatori?', ['15,000', '50,000', '35,000', '0'], '50,000 × 30% = 15,000, bitta qatorda.'],
    ['Associate: profit 50,000, group share 30%. “Share of profit of associate” line?', ['15,000', '50,000', '35,000', '0'], '50,000 × 30% = 15,000, as a single line.']);

/* ===================== ratio: interpretation and ratios ===================== */
XB('ratio', '123', 'ratio type', ST('Ratios'), {
  ru: ['К какой группе относится этот коэффициент?', ['Прибыльность', 'Ликвидность', 'Эффективность (оборачиваемость)', 'Финансовый рычаг (gearing)']],
  uz: ['Bu koeffitsiyent qaysi guruhga tegishli?', ['Rentabellik', 'Likvidlik', 'Samaradorlik (aylanuvchanlik)', 'Moliyaviy richag (gearing)']],
  en: ['Which group does this ratio belong to?', ['Profitability', 'Liquidity', 'Efficiency (working capital)', 'Gearing']],
}, [
  [0, 'Валовая маржа', 'Yalpi marja', 'Gross profit margin'],
  [1, 'Текущая ликвидность (current ratio)', 'Joriy likvidlik (current ratio)', 'Current ratio'],
  [2, 'Срок оборота дебиторов', 'Debitorlar aylanish muddati', 'Receivables collection period'],
  [3, 'Долг / (долг + капитал)', 'Qarz / (qarz + kapital)', 'Debt / (debt + equity)'],
  [0, 'ROCE (рентабельность задействованного капитала)', 'ROCE (jalb qilingan kapital rentabelligi)', 'Return on capital employed'],
  [1, 'Быстрая ликвидность (quick ratio)', 'Tezkor likvidlik (quick ratio)', 'Quick (acid test) ratio'],
  [2, 'Оборачиваемость запасов', 'Zaxiralar aylanuvchanligi', 'Inventory turnover'],
  [3, 'Покрытие процентов (interest cover)', 'Foizlarni qoplash (interest cover)', 'Interest cover'],
  [0, 'Операционная маржа', 'Operatsion marja', 'Operating profit margin'],
  [2, 'Срок оплаты кредиторам', 'Kreditorlarga to‘lash muddati', 'Payables payment period'],
  [2, 'Оборачиваемость активов (asset turnover)', 'Aktivlar aylanuvchanligi (asset turnover)', 'Asset turnover'],
  [1, 'Оборотный капитал / краткосрочные обязательства', 'Aylanma kapital / qisqa muddatli majburiyatlar', 'Current assets / current liabilities'],
]);

XB('ratio', '23', 'interpretation', ST('Interpretation'), {
  ru: ['Какое изменение вероятнее всего вызовет эта ситуация?', ['Рост валовой маржи', 'Падение валовой маржи', 'Рост срока оборота дебиторов', 'Падение текущей ликвидности', 'Рост gearing']],
  uz: ['Bu vaziyat katta ehtimol bilan qanday o‘zgarishga olib keladi?', ['Yalpi marjaning oshishi', 'Yalpi marjaning pasayishi', 'Debitorlar aylanish muddatining oshishi', 'Joriy likvidlikning pasayishi', 'Gearingning oshishi']],
  en: ['Which change is this situation most likely to cause?', ['Higher gross margin', 'Lower gross margin', 'Longer receivables collection period', 'Lower current ratio', 'Higher gearing']],
}, [
  [0, 'Поставщик снизил закупочные цены, цены продажи прежние', 'Yetkazib beruvchi xarid narxini tushirdi, sotish narxi o‘zgarmadi', 'A supplier cut purchase prices while selling prices stayed the same'],
  [1, 'Компания снизила цены, чтобы отбить клиентов у конкурента', 'Kompaniya raqobatchidan mijozlarni tortish uchun narxni tushirdi', 'Prices were cut to win customers from a competitor'],
  [2, 'Новым клиентам дали 90 дней на оплату вместо 30', 'Yangi mijozlarga to‘lov uchun 30 o‘rniga 90 kun berildi', 'New customers were given 90 days to pay instead of 30'],
  [3, 'Взяли краткосрочный кредит на покупку оборудования', 'Uskuna sotib olish uchun qisqa muddatli kredit olindi', 'A short-term loan was taken to buy equipment'],
  [4, 'Компания выпустила облигации на 5 лет', 'Kompaniya 5 yilga obligatsiyalar chiqardi', 'The company issued 5-year loan notes'],
  [1, 'Сырьё подорожало, но цены продажи поднять не удалось', 'Xom ashyo qimmatladi, lekin sotish narxini oshirib bo‘lmadi', 'Raw materials rose in price but selling prices could not be raised'],
  [0, 'Сменили ассортимент на более дорогие товары с большей наценкой', 'Assortiment yuqori ustamali qimmatroq tovarlarga almashtirildi', 'The product mix moved to premium goods with a higher mark-up'],
  [2, 'Отдел взыскания долгов сократили', 'Qarzlarni undirish bo‘limi qisqartirildi', 'The credit control team was cut'],
  [4, 'Выкуп собственных акций за счёт банковского кредита', 'Bank krediti hisobiga o‘z aksiyalarini qaytarib sotib olish', 'Buying back shares funded by a bank loan'],
  [3, 'Деньги со счёта потрачены на покупку здания', 'Hisobdagi pul bino sotib olishga sarflandi', 'Cash was spent on buying a building'],
]);

X('ratio', 'calculations', ST('Ratios'))
  .mcq('2',
    ['Оборотные активы 60,000 (из них запасы 20,000), краткосрочные обязательства 40,000. Quick ratio?', ['1.0 : 1', '1.5 : 1', '0.5 : 1', '2.0 : 1'], '(60,000 − 20,000) / 40,000 = 1.0.'],
    ['Aylanma aktivlar 60,000 (shundan zaxiralar 20,000), qisqa muddatli majburiyatlar 40,000. Quick ratio?', ['1.0 : 1', '1.5 : 1', '0.5 : 1', '2.0 : 1'], '(60,000 − 20,000) / 40,000 = 1.0.'],
    ['Current assets 60,000 (inventory 20,000), current liabilities 40,000. Quick ratio?', ['1.0 : 1', '1.5 : 1', '0.5 : 1', '2.0 : 1'], '(60,000 − 20,000) / 40,000 = 1.0.'])
  .mcq('2',
    ['Дебиторы 36,500, выручка в кредит 365,000. Срок оборота дебиторов?', ['36.5 дней', '10 дней', '100 дней', '3.65 дней'], '36,500 / 365,000 × 365 = 36.5 дня.'],
    ['Debitorlar 36,500, nasiyaga tushum 365,000. Debitorlar aylanish muddati?', ['36.5 kun', '10 kun', '100 kun', '3.65 kun'], '36,500 / 365,000 × 365 = 36.5 kun.'],
    ['Receivables 36,500, credit sales 365,000. Collection period?', ['36.5 days', '10 days', '100 days', '3.65 days'], '36,500 / 365,000 × 365 = 36.5 days.'])
  .mcq('3',
    ['Прибыль до процентов и налога 30,000, капитал 120,000, долгосрочный долг 80,000. ROCE?', ['15%', '25%', '37.5%', '12%'], '30,000 / (120,000 + 80,000) = 15%.'],
    ['Foiz va soliqdan oldingi foyda 30,000, kapital 120,000, uzoq muddatli qarz 80,000. ROCE?', ['15%', '25%', '37.5%', '12%'], '30,000 / (120,000 + 80,000) = 15%.'],
    ['Profit before interest and tax 30,000, equity 120,000, long-term debt 80,000. ROCE?', ['15%', '25%', '37.5%', '12%'], '30,000 / (120,000 + 80,000) = 15%.']);

/* ===================== rev: revenue (IFRS 15) ===================== */
XB('rev', '123', 'five steps', ST('Revenue'), {
  ru: ['Какой шаг пятиступенчатой модели IFRS 15 описан?', ['1. Определить договор', '2. Определить обязательства к исполнению', '3. Определить цену сделки', '4. Распределить цену по обязательствам', '5. Признать выручку при исполнении']],
  uz: ['IFRS 15 besh bosqichli modelining qaysi bosqichi tasvirlangan?', ['1. Shartnomani aniqlash', '2. Bajarish majburiyatlarini aniqlash', '3. Bitim narxini aniqlash', '4. Narxni majburiyatlarga taqsimlash', '5. Bajarilganda tushumni tan olish']],
  en: ['Which step of the IFRS 15 five-step model is described?', ['1. Identify the contract', '2. Identify the performance obligations', '3. Determine the transaction price', '4. Allocate the price to the obligations', '5. Recognise revenue when obligations are satisfied']],
}, [
  [0, 'Проверяем, что стороны утвердили договор и оплата вероятна', 'Tomonlar shartnomani tasdiqlaganini va to‘lov ehtimoli borligini tekshiramiz', 'Check that the parties have approved the contract and payment is probable'],
  [1, 'Телефон и год сервиса в одном договоре — это два отдельных обещания', 'Bitta shartnomadagi telefon va bir yillik xizmat — ikkita alohida va’da', 'A phone and a year of service in one contract are two separate promises'],
  [2, 'Учитываем ожидаемые скидки и бонусы клиенту', 'Mijozga kutilayotgan chegirma va bonuslarni hisobga olamiz', 'Take expected discounts and rebates into account'],
  [3, 'Делим общую цену пропорционально отдельным ценам продажи', 'Umumiy narxni alohida sotish narxlariga mutanosib bo‘lamiz', 'Split the total price in proportion to standalone selling prices'],
  [4, 'Выручку по сервису признаём равномерно в течение года', 'Xizmat tushumini yil davomida teng tan olamiz', 'Recognise service revenue evenly over the year'],
  [4, 'Выручку за товар признаём, когда покупатель получил контроль', 'Tovar tushumini xaridor nazoratni olganda tan olamiz', 'Recognise revenue for goods when the customer obtains control'],
  [2, 'Определяем сумму, которую компания ожидает получить', 'Kompaniya olishni kutayotgan summani aniqlaymiz', 'Work out the amount the company expects to receive'],
  [1, 'Установка оборудования — отдельная услуга или часть товара?', 'Uskunani o‘rnatish — alohida xizmatmi yoki tovarning bir qismimi?', 'Is installation a separate service or part of the goods?'],
]);

XB('rev', '23', 'timing', ST('Revenue'), {
  ru: ['Как признаётся выручка в этом случае?', ['В момент времени (point in time)', 'В течение времени (over time)', 'Пока не признаётся (доход будущих периодов)']],
  uz: ['Bu holda tushum qanday tan olinadi?', ['Bir vaqt nuqtasida (point in time)', 'Vaqt davomida (over time)', 'Hozircha tan olinmaydi (kelgusi davr daromadi)']],
  en: ['How is revenue recognised in this case?', ['At a point in time', 'Over time', 'Not yet (deferred income)']],
}, [
  [0, 'Продажа ноутбука в магазине', 'Do‘konda noutbuk sotish', 'Selling a laptop in a shop'],
  [1, 'Годовой договор на уборку офиса', 'Ofisni tozalash bo‘yicha yillik shartnoma', 'A one-year office cleaning contract'],
  [2, 'Получена предоплата за товар, который отгрузят в следующем месяце', 'Kelgusi oy jo‘natiladigan tovar uchun oldindan to‘lov olindi', 'Payment received for goods to be shipped next month'],
  [1, 'Строительство здания для клиента на его участке', 'Mijoz uchun uning maydonida bino qurish', 'Constructing a building on the customer’s land'],
  [0, 'Доставка партии товаров клиенту', 'Mijozga tovar partiyasini yetkazish', 'Delivering a consignment of goods to a customer'],
  [1, 'Подписка на журнал на 12 месяцев', '12 oylik jurnal obunasi', 'A 12-month magazine subscription'],
  [2, 'Клиент оплатил подарочную карту, но ещё ею не воспользовался', 'Mijoz sovg‘a kartasini to‘ladi, lekin hali undan foydalanmagan', 'A customer bought a gift card and has not used it yet'],
  [1, 'Обслуживание программного обеспечения в течение года', 'Dasturiy ta’minotga yil davomida xizmat ko‘rsatish', 'Software support over a year'],
]);

X('rev', 'calculations', ST('Revenue'))
  .mcq('2',
    ['Пакет: товар (отдельная цена 800) + сервис на 2 года (отдельная цена 400) за 960. Сколько выручки приходится на товар?', ['640', '800', '560', '960'], '960 × 800/1,200 = 640.'],
    ['To‘plam: tovar (alohida narxi 800) + 2 yillik xizmat (alohida narxi 400) 960 ga. Tovarga qancha tushum to‘g‘ri keladi?', ['640', '800', '560', '960'], '960 × 800/1,200 = 640.'],
    ['A bundle: goods (standalone price 800) + 2 years of service (standalone 400) for 960. Revenue allocated to the goods?', ['640', '800', '560', '960'], '960 × 800/1,200 = 640.'])
  .mcq('3',
    ['Договор на 12 месяцев за 24,000 начат 1 октября, год заканчивается 31 декабря, оплачено вперёд. Выручка в этом году и доход будущих периодов?', ['6,000 и 18,000', '24,000 и 0', '18,000 и 6,000', '0 и 24,000'], 'Прошло 3 месяца: 24,000 × 3/12 = 6,000; остальные 18,000 — обязательство.'],
    ['12 oylik 24,000 lik shartnoma 1 oktyabrda boshlangan, yil 31 dekabrda tugaydi, oldindan to‘langan. Bu yilgi tushum va kelgusi davr daromadi?', ['6,000 va 18,000', '24,000 va 0', '18,000 va 6,000', '0 va 24,000'], '3 oy o‘tdi: 24,000 × 3/12 = 6,000; qolgan 18,000 — majburiyat.'],
    ['A 12-month contract for 24,000 started on 1 October, year end 31 December, paid in advance. Revenue this year and deferred income?', ['6,000 and 18,000', '24,000 and 0', '18,000 and 6,000', '0 and 24,000'], '3 months have passed: 24,000 × 3/12 = 6,000; the other 18,000 is a liability.']);

/* ===================== reval: revaluation and disposal ===================== */
XB('reval', '123', 'revaluation', ST('Revaluation'), {
  ru: ['Куда относится это изменение стоимости по IAS 16 (модель переоценки)?', ['В резерв переоценки через OCI', 'В P&L как расход', 'Частично в P&L, частично в OCI', 'В P&L как доход (восстановление прошлого убытка)']],
  uz: ['IAS 16 bo‘yicha (qayta baholash modeli) bu qiymat o‘zgarishi qayerga o‘tadi?', ['OCI orqali qayta baholash zaxirasiga', 'P&L ga xarajat sifatida', 'Qisman P&L ga, qisman OCI ga', 'P&L ga daromad sifatida (o‘tgan zararni tiklash)']],
  en: ['Where does this change in value go under the IAS 16 revaluation model?', ['To the revaluation surplus through OCI', 'To P&L as an expense', 'Partly to P&L, partly to OCI', 'To P&L as income (reversing a past loss)']],
}, [
  [0, 'Здание впервые переоценено вверх с 300,000 до 380,000', 'Bino birinchi marta 300,000 dan 380,000 ga qayta baholandi', 'A building is revalued upwards for the first time from 300,000 to 380,000'],
  [1, 'Земля впервые переоценена вниз, резерва переоценки нет', 'Yer birinchi marta pastga qayta baholandi, qayta baholash zaxirasi yo‘q', 'Land is revalued down for the first time; there is no surplus'],
  [2, 'Снижение на 50,000, а резерв переоценки по этому активу 20,000', '50,000 ga pasayish, bu aktiv bo‘yicha qayta baholash zaxirasi 20,000', 'A fall of 50,000 when the surplus on this asset is 20,000'],
  [3, 'Рост стоимости после того, как ранее был убыток 10,000 в P&L (рост до 10,000)', 'Avval P&L da 10,000 zarar bo‘lgandan keyin qiymat oshishi (10,000 gacha)', 'An increase after a 10,000 loss was charged to P&L earlier (increase up to 10,000)'],
  [0, 'Повторный рост стоимости актива, по которому уже есть резерв', 'Zaxirasi allaqachon bor aktiv qiymatining yana oshishi', 'A further increase on an asset that already has a surplus'],
  [1, 'Снижение стоимости оборудования, учитываемого по модели переоценки, без резерва', 'Qayta baholash modelidagi uskuna qiymatining zaxirasiz pasayishi', 'A fall in value of revalued equipment with no surplus'],
]);

X('reval', 'calculations', ST('Revaluation'))
  .mcq('2',
    ['Здание: стоимость 500,000, накопленная амортизация 100,000. Переоценено до 560,000. Резерв переоценки?', ['160,000', '60,000', '560,000', '100,000'], 'NBV 400,000; 560,000 − 400,000 = 160,000.'],
    ['Bino: qiymati 500,000, jamg‘arilgan amortizatsiya 100,000. 560,000 ga qayta baholandi. Qayta baholash zaxirasi?', ['160,000', '60,000', '560,000', '100,000'], 'NBV 400,000; 560,000 − 400,000 = 160,000.'],
    ['Building: cost 500,000, accumulated depreciation 100,000. Revalued to 560,000. Revaluation surplus?', ['160,000', '60,000', '560,000', '100,000'], 'NBV 400,000; 560,000 − 400,000 = 160,000.'])
  .mcq('3',
    ['После переоценки здание 560,000, остаток срока 40 лет, резерв 160,000. Ежегодный перенос излишней амортизации в нераспределённую прибыль?', ['4,000', '14,000', '10,000', '0'], 'Новая амортизация 14,000, по исторической стоимости 10,000; перенос 160,000 / 40 = 4,000.'],
    ['Qayta baholangandan keyin bino 560,000, qolgan muddat 40 yil, zaxira 160,000. Ortiqcha amortizatsiyaning taqsimlanmagan foydaga yillik o‘tkazmasi?', ['4,000', '14,000', '10,000', '0'], 'Yangi amortizatsiya 14,000, tarixiy qiymat bo‘yicha 10,000; o‘tkazma 160,000 / 40 = 4,000.'],
    ['After revaluation the building is 560,000 with 40 years left and a surplus of 160,000. Annual excess depreciation transfer to retained earnings?', ['4,000', '14,000', '10,000', '0'], 'New depreciation 14,000, historical 10,000; transfer 160,000 / 40 = 4,000.'])
  .mcq('3',
    ['Переоценённую землю (переоценка 600,000, резерв 150,000) продали за 650,000. Что в P&L и что с резервом?', ['Прибыль 50,000 в P&L; резерв 150,000 переносится в нераспределённую прибыль', 'Прибыль 200,000 в P&L', 'Прибыль 50,000; резерв остаётся', 'Убыток 100,000'], 'Прибыль считают от переоценённой суммы; резерв переносят в retained earnings через SOCIE, не через P&L.'],
    ['Qayta baholangan yer (qayta baholash 600,000, zaxira 150,000) 650,000 ga sotildi. P&L da nima va zaxira bilan nima bo‘ladi?', ['P&L da 50,000 foyda; 150,000 zaxira taqsimlanmagan foydaga o‘tkaziladi', 'P&L da 200,000 foyda', '50,000 foyda; zaxira qoladi', '100,000 zarar'], 'Foyda qayta baholangan summadan hisoblanadi; zaxira SOCIE orqali retained earningsga o‘tadi, P&L orqali emas.'],
    ['Revalued land (carried at 600,000, surplus 150,000) is sold for 650,000. What goes to P&L and what happens to the surplus?', ['Profit 50,000 in P&L; the 150,000 surplus moves to retained earnings', 'Profit 200,000 in P&L', 'Profit 50,000; the surplus stays', 'Loss 100,000'], 'Profit is based on the revalued amount; the surplus goes to retained earnings through SOCIE, not P&L.']);

extEnd();
