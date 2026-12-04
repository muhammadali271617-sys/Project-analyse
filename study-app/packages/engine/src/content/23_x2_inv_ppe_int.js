// Pack x2 (doubling): new questions for inv, ppe and int, in Russian, Uzbek (Latin) and English.
'use strict';
import { X, XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== inv: inventory (IAS 2) ===================== */
XB('inv', '123', 'cost of inventory', ST('Inventory'), {
  ru: ['Включается ли эта сумма в себестоимость запасов по IAS 2?', ['Да, включается', 'Нет, это расход периода']],
  uz: ['Bu summa IAS 2 bo‘yicha zaxiralar tannarxiga kiradimi?', ['Ha, kiradi', 'Yo‘q, bu davr xarajati']],
  en: ['Is this amount included in the cost of inventory under IAS 2?', ['Yes, it is included', 'No, it is a period expense']],
}, [
  [0, 'Цена покупки сырья', 'Xom ashyoning xarid narxi', 'The purchase price of raw materials'],
  [0, 'Доставка сырья до склада (carriage inwards)', 'Xom ashyoni omborgacha yetkazish (carriage inwards)', 'Carriage inwards on raw materials'],
  [1, 'Доставка готовой продукции покупателю (carriage outwards)', 'Tayyor mahsulotni xaridorga yetkazish (carriage outwards)', 'Carriage outwards to customers'],
  [0, 'Импортная пошлина, которую нельзя вернуть', 'Qaytarib bo‘lmaydigan import bojlari', 'Non-refundable import duties'],
  [1, 'Затраты на хранение готовой продукции на складе', 'Tayyor mahsulotni omborda saqlash xarajatlari', 'Storage costs of finished goods'],
  [0, 'Зарплата рабочих, собирающих продукцию', 'Mahsulotni yig‘uvchi ishchilar ish haqi', 'Wages of workers assembling the product'],
  [1, 'Зарплата отдела продаж', 'Savdo bo‘limining ish haqi', 'Salaries of the sales team'],
  [0, 'Производственные накладные расходы при нормальной загрузке', 'Normal quvvatdagi ishlab chiqarish ustama xarajatlari', 'Production overheads at normal capacity'],
  [1, 'Сверхнормативные потери материалов', 'Me’yordan ortiq material yo‘qotishlari', 'Abnormal waste of materials'],
  [1, 'Административные расходы головного офиса', 'Bosh ofisning ma’muriy xarajatlari', 'Head office administration costs'],
  [1, 'Реклама новой продукции', 'Yangi mahsulot reklamasi', 'Advertising for a new product'],
  [0, 'Амортизация станков в цехе', 'Sexdagi stanoklar amortizatsiyasi', 'Depreciation of factory machines'],
  [1, 'Возмещаемый входящий налог с продаж', 'Qaytariladigan kiruvchi savdo solig‘i', 'Recoverable input sales tax'],
  [0, 'Упаковка, без которой товар нельзя продать', 'Tovarni sotib bo‘lmaydigan qadoqlash', 'Packaging needed to make the goods saleable'],
]);

XB('inv', '23', 'valuation', ST('Inventory'), {
  ru: ['По какой сумме показать эту позицию запасов (lower of cost and NRV)?', ['По себестоимости', 'По чистой цене продажи (NRV)', 'Одинаково: cost = NRV']],
  uz: ['Bu zaxira pozitsiyasi qaysi summada ko‘rsatiladi (lower of cost and NRV)?', ['Tannarx bo‘yicha', 'Sof sotish qiymati (NRV) bo‘yicha', 'Bir xil: cost = NRV']],
  en: ['At what amount is this inventory item shown (lower of cost and NRV)?', ['At cost', 'At net realisable value (NRV)', 'Either: cost = NRV']],
}, [
  [0, 'Себестоимость 400, цена продажи 700, затраты на продажу 50', 'Tannarx 400, sotish narxi 700, sotish xarajatlari 50', 'Cost 400, selling price 700, selling costs 50'],
  [1, 'Себестоимость 900, цена продажи 950, ремонт перед продажей 120', 'Tannarx 900, sotish narxi 950, sotishdan oldin ta’mir 120', 'Cost 900, selling price 950, repairs before sale 120'],
  [1, 'Себестоимость 300, товар повреждён, продадут за 200', 'Tannarx 300, tovar shikastlangan, 200 ga sotiladi', 'Cost 300, damaged, will sell for 200'],
  [0, 'Себестоимость 50, цена продажи упала со 120 до 90', 'Tannarx 50, sotish narxi 120 dan 90 ga tushdi', 'Cost 50, selling price fell from 120 to 90'],
  [2, 'Себестоимость 600, цена продажи 650, комиссия агенту 50', 'Tannarx 600, sotish narxi 650, agent komissiyasi 50', 'Cost 600, selling price 650, agent’s commission 50'],
  [1, 'Устаревшая модель: себестоимость 1,000, продадут со скидкой за 700', 'Eskirgan model: tannarx 1,000, chegirma bilan 700 ga sotiladi', 'Obsolete model: cost 1,000, will be sold at a discount for 700'],
  [0, 'Себестоимость 250, рыночная цена выросла до 400', 'Tannarx 250, bozor narxi 400 gacha oshdi', 'Cost 250, market price rose to 400'],
  [1, 'Себестоимость 80, NRV 60 после затрат на упаковку', 'Tannarx 80, qadoqlash xarajatlaridan keyin NRV 60', 'Cost 80, NRV 60 after packing costs'],
]);

XB('inv', '23', 'cost formulas', ST('Inventory'), {
  ru: ['О каком методе оценки запасов идёт речь?', ['FIFO', 'Средневзвешенная (AVCO)', 'LIFO (запрещён IAS 2)', 'Специфическая идентификация']],
  uz: ['Zaxiralarni baholashning qaysi usuli haqida gap ketmoqda?', ['FIFO', 'O‘rtacha tortilgan (AVCO)', 'LIFO (IAS 2 taqiqlaydi)', 'Aniq identifikatsiya']],
  en: ['Which inventory cost formula is described?', ['FIFO', 'Weighted average (AVCO)', 'LIFO (not allowed by IAS 2)', 'Specific identification']],
}, [
  [0, 'Первыми списываются самые старые партии', 'Birinchi bo‘lib eng eski partiyalar hisobdan chiqariladi', 'The oldest batches are issued first'],
  [1, 'После каждой закупки пересчитывают среднюю цену единицы', 'Har bir xariddan keyin birlikning o‘rtacha narxi qayta hisoblanadi', 'The average unit cost is recalculated after each purchase'],
  [2, 'Первыми списываются последние закупки', 'Birinchi bo‘lib oxirgi xaridlar hisobdan chiqariladi', 'The latest purchases are issued first'],
  [3, 'Каждый уникальный автомобиль учитывается по своей цене', 'Har bir noyob avtomobil o‘z narxida hisobga olinadi', 'Each unique car is carried at its own cost'],
  [0, 'Остаток на складе оценён по ценам последних закупок', 'Ombordagi qoldiq oxirgi xaridlar narxida baholanadi', 'Closing inventory is valued at the latest purchase prices'],
  [2, 'При росте цен даёт самую низкую прибыль, но запрещён', 'Narxlar o‘sganda eng past foydani beradi, lekin taqiqlangan', 'Gives the lowest profit when prices rise, but is banned'],
  [3, 'Подходит для дорогих неоднородных товаров, например ювелирных изделий', 'Qimmat va bir xil bo‘lmagan tovarlar, masalan, zargarlik buyumlari uchun mos', 'Suits expensive non-interchangeable items such as jewellery'],
  [1, 'Сглаживает колебания цен закупки', 'Xarid narxlari tebranishini tekislaydi', 'Smooths out purchase price changes'],
]);

X('inv', 'calculations', ST('Inventory'))
  .mcq('2',
    ['Запасы на начало 6,000, закупки 40,000, на конец 9,000. Себестоимость продаж?', ['37,000', '43,000', '40,000', '55,000'], '6,000 + 40,000 − 9,000 = 37,000.'],
    ['Boshlang‘ich zaxira 6,000, xaridlar 40,000, yakuniy 9,000. Sotish tannarxi?', ['37,000', '43,000', '40,000', '55,000'], '6,000 + 40,000 − 9,000 = 37,000.'],
    ['Opening inventory 6,000, purchases 40,000, closing 9,000. Cost of sales?', ['37,000', '43,000', '40,000', '55,000'], '6,000 + 40,000 − 9,000 = 37,000.'])
  .mcq('3',
    ['Конечные запасы ошибочно завышены на 2,000. Как это влияет на прибыль этого года?', ['Прибыль завышена на 2,000', 'Прибыль занижена на 2,000', 'Не влияет', 'Прибыль завышена на 4,000'], 'Завышенные конечные запасы уменьшают себестоимость, значит прибыль больше на 2,000; в следующем году — наоборот.'],
    ['Yakuniy zaxiralar xato bilan 2,000 ga oshirib ko‘rsatilgan. Bu yilgi foydaga ta’siri?', ['Foyda 2,000 ga oshib ketgan', 'Foyda 2,000 ga kam', 'Ta’sir qilmaydi', 'Foyda 4,000 ga oshib ketgan'], 'Oshirilgan yakuniy zaxira tannarxni kamaytiradi, demak foyda 2,000 ga ko‘p; keyingi yil — aksincha.'],
    ['Closing inventory was overstated by 2,000. Effect on this year’s profit?', ['Profit overstated by 2,000', 'Profit understated by 2,000', 'No effect', 'Profit overstated by 4,000'], 'Overstated closing inventory cuts cost of sales, so profit is 2,000 too high; next year the reverse happens.'])
  .tf('1', true,
    ['Запасы оцениваются по наименьшей из себестоимости и чистой цены продажи.', 'Это основное правило IAS 2, применяется к каждой позиции отдельно.'],
    ['Zaxiralar tannarx va sof sotish qiymatining eng kichigi bo‘yicha baholanadi.', 'Bu IAS 2 ning asosiy qoidasi, har bir pozitsiyaga alohida qo‘llanadi.'],
    ['Inventory is measured at the lower of cost and net realisable value.', 'This is the core IAS 2 rule, applied item by item.']);

/* ===================== ppe: tangible non-current assets (IAS 16) ===================== */
XB('ppe', '123', 'capital or revenue', ST('Non-current assets'), {
  ru: ['Это капитальные затраты (в стоимость актива) или текущие (в расходы)?', ['Капитальные (capital expenditure)', 'Текущие (revenue expenditure)']],
  uz: ['Bu kapital xarajatmi (aktiv qiymatiga) yoki joriy xarajatmi?', ['Kapital (capital expenditure)', 'Joriy (revenue expenditure)']],
  en: ['Is this capital expenditure (added to the asset) or revenue expenditure (an expense)?', ['Capital expenditure', 'Revenue expenditure']],
}, [
  [0, 'Покупка нового станка', 'Yangi stanok sotib olish', 'Buying a new machine'],
  [0, 'Доставка и монтаж нового станка', 'Yangi stanokni yetkazish va o‘rnatish', 'Delivery and installation of a new machine'],
  [1, 'Ежегодное техобслуживание станка', 'Stanokka har yilgi texnik xizmat', 'Annual servicing of the machine'],
  [0, 'Пристройка нового этажа к складу', 'Omborga yangi qavat qo‘shish', 'Adding a new floor to the warehouse'],
  [1, 'Покраска офиса', 'Ofisni bo‘yash', 'Repainting the office'],
  [0, 'Юридические расходы на покупку здания', 'Bino sotib olish bo‘yicha yuridik xarajatlar', 'Legal fees on buying a building'],
  [1, 'Замена разбитого окна', 'Singan derazani almashtirish', 'Replacing a broken window'],
  [1, 'Топливо для служебного фургона', 'Xizmat furgoni uchun yoqilg‘i', 'Fuel for the delivery van'],
  [0, 'Модернизация, увеличившая мощность станка на 30%', 'Stanok quvvatini 30% ga oshirgan modernizatsiya', 'An upgrade that raises machine capacity by 30%'],
  [1, 'Страховка автомобиля на год', 'Avtomobilning bir yillik sug‘urtasi', 'A year’s insurance on a car'],
  [0, 'Испытания нового оборудования перед запуском', 'Ishga tushirishdan oldin yangi uskunani sinash', 'Testing new equipment before it is brought into use'],
  [1, 'Обучение персонала работе на новом станке', 'Xodimlarni yangi stanokda ishlashga o‘rgatish', 'Training staff to use the new machine'],
  [0, 'Подготовка площадки под установку оборудования', 'Uskuna o‘rnatish uchun maydonni tayyorlash', 'Site preparation for installing equipment'],
  [1, 'Регистрация автомобиля на следующий год', 'Avtomobilni keyingi yilga ro‘yxatdan o‘tkazish', 'Road tax for the coming year'],
  [1, 'Ремонт крыши после бури (без улучшения)', 'Bo‘rondan keyin tomni ta’mirlash (yaxshilanishsiz)', 'Repairing the roof after a storm (no improvement)'],
  [0, 'Установка системы кондиционирования в новом офисе', 'Yangi ofisga konditsioner tizimini o‘rnatish', 'Installing air conditioning in a new office'],
]);

XB('ppe', '23', 'depreciation method', ST('Depreciation'), {
  ru: ['Какой метод амортизации лучше подходит?', ['Линейный (straight line)', 'Уменьшаемого остатка (reducing balance)', 'Не амортизируется']],
  uz: ['Qaysi amortizatsiya usuli ko‘proq mos keladi?', ['To‘g‘ri chiziqli (straight line)', 'Kamayib boruvchi qoldiq (reducing balance)', 'Amortizatsiya qilinmaydi']],
  en: ['Which depreciation approach fits best?', ['Straight line', 'Reducing balance', 'Not depreciated']],
}, [
  [0, 'Здание офиса, приносящее пользу равномерно 40 лет', '40 yil davomida teng foyda keltiradigan ofis binosi', 'An office building giving even benefit over 40 years'],
  [1, 'Компьютеры: больше пользы в первые годы, быстро устаревают', 'Kompyuterlar: birinchi yillarda ko‘proq foyda, tez eskiradi', 'Computers: most benefit early, they go out of date fast'],
  [2, 'Земля под заводом', 'Zavod ostidagi yer', 'Land under the factory'],
  [1, 'Грузовики: ремонт растёт с возрастом, отдача падает', 'Yuk mashinalari: yoshi bilan ta’mir oshadi, samaradorlik pasayadi', 'Lorries: repairs rise with age and output falls'],
  [0, 'Арендованное помещение: улучшения на срок аренды 5 лет', 'Ijara binosi: 5 yillik ijara muddatiga yaxshilanishlar', 'Leasehold improvements over a 5-year lease'],
  [2, 'Оборудование, ещё не введённое в эксплуатацию', 'Hali foydalanishga topshirilmagan uskuna', 'Equipment not yet available for use'],
  [0, 'Офисная мебель, используемая равномерно', 'Bir tekis foydalaniladigan ofis mebeli', 'Office furniture used evenly'],
  [1, 'Автомобили компании, теряющие стоимость сильнее в первые годы', 'Birinchi yillarda qiymatini ko‘proq yo‘qotadigan kompaniya avtomobillari', 'Company cars that lose most value in the early years'],
]);

X('ppe', 'calculations', ST('Depreciation'))
  .mcq('1',
    ['Станок 24,000, остаточная стоимость 4,000, срок 5 лет, линейный метод. Амортизация в год?', ['4,000', '4,800', '5,600', '20,000'], '(24,000 − 4,000) / 5 = 4,000.'],
    ['Stanok 24,000, qoldiq qiymat 4,000, muddat 5 yil, to‘g‘ri chiziqli usul. Yillik amortizatsiya?', ['4,000', '4,800', '5,600', '20,000'], '(24,000 − 4,000) / 5 = 4,000.'],
    ['Machine 24,000, residual value 4,000, life 5 years, straight line. Annual depreciation?', ['4,000', '4,800', '5,600', '20,000'], '(24,000 − 4,000) / 5 = 4,000.'])
  .mcq('2',
    ['Фургон 30,000, уменьшаемый остаток 25%. Амортизация во втором году?', ['5,625', '7,500', '3,750', '22,500'], 'Год 1: 7,500, NBV 22,500. Год 2: 22,500 × 25% = 5,625.'],
    ['Furgon 30,000, kamayib boruvchi qoldiq 25%. Ikkinchi yildagi amortizatsiya?', ['5,625', '7,500', '3,750', '22,500'], '1-yil: 7,500, NBV 22,500. 2-yil: 22,500 × 25% = 5,625.'],
    ['Van 30,000, reducing balance 25%. Depreciation in year 2?', ['5,625', '7,500', '3,750', '22,500'], 'Year 1: 7,500, NBV 22,500. Year 2: 22,500 × 25% = 5,625.'])
  .mcq('2',
    ['Оборудование 60,000 куплено 1 апреля, год заканчивается 31 декабря. Линейно 10% в год, пропорционально по месяцам. Амортизация за первый год?', ['4,500', '6,000', '1,500', '5,000'], '60,000 × 10% × 9/12 = 4,500.'],
    ['Uskuna 60,000 1 aprelda olingan, yil 31 dekabrda tugaydi. To‘g‘ri chiziqli yiliga 10%, oylar bo‘yicha mutanosib. Birinchi yil amortizatsiyasi?', ['4,500', '6,000', '1,500', '5,000'], '60,000 × 10% × 9/12 = 4,500.'],
    ['Equipment 60,000 bought on 1 April, year end 31 December. 10% straight line, time-apportioned. First-year charge?', ['4,500', '6,000', '1,500', '5,000'], '60,000 × 10% × 9/12 = 4,500.'])
  .mcq('3',
    ['Актив: стоимость 50,000, накопленная амортизация 30,000. Продан за 17,000. Результат?', ['Убыток 3,000', 'Прибыль 3,000', 'Прибыль 17,000', 'Убыток 20,000'], 'NBV = 20,000; 17,000 − 20,000 = убыток 3,000.'],
    ['Aktiv: qiymati 50,000, jamg‘arilgan amortizatsiya 30,000. 17,000 ga sotildi. Natija?', ['Zarar 3,000', 'Foyda 3,000', 'Foyda 17,000', 'Zarar 20,000'], 'NBV = 20,000; 17,000 − 20,000 = zarar 3,000.'],
    ['Asset: cost 50,000, accumulated depreciation 30,000. Sold for 17,000. Result?', ['Loss 3,000', 'Profit 3,000', 'Profit 17,000', 'Loss 20,000'], 'NBV = 20,000; 17,000 − 20,000 = loss of 3,000.'])
  .mcq('3',
    ['Станок 40,000, срок 8 лет, без остаточной стоимости. После 3 лет срок пересмотрели: осталось ещё 4 года. Амортизация в 4-м году?', ['6,250', '5,000', '10,000', '8,000'], 'NBV через 3 года = 40,000 − 15,000 = 25,000; 25,000 / 4 = 6,250.'],
    ['Stanok 40,000, muddat 8 yil, qoldiq qiymatsiz. 3 yildan keyin muddat qayta ko‘rildi: yana 4 yil qoldi. 4-yil amortizatsiyasi?', ['6,250', '5,000', '10,000', '8,000'], '3 yildan keyin NBV = 40,000 − 15,000 = 25,000; 25,000 / 4 = 6,250.'],
    ['Machine 40,000, 8-year life, no residual value. After 3 years the remaining life is revised to 4 years. Charge in year 4?', ['6,250', '5,000', '10,000', '8,000'], 'NBV after 3 years = 40,000 − 15,000 = 25,000; 25,000 / 4 = 6,250.'])
  .tf('2', true,
    ['Изменение срока полезного использования отражают перспективно, без пересчёта прошлых лет.', 'Это изменение оценки (IAS 8): новая амортизация считается от текущей NBV.'],
    ['Foydali xizmat muddatining o‘zgarishi istiqbolli aks ettiriladi, o‘tgan yillar qayta hisoblanmaydi.', 'Bu baho o‘zgarishi (IAS 8): yangi amortizatsiya joriy NBV dan hisoblanadi.'],
    ['A change in useful life is applied prospectively, without restating prior years.', 'It is a change in estimate (IAS 8): new depreciation is based on the current NBV.'])
  .tf('1', false,
    ['Амортизация — это способ накопить деньги на замену актива.', 'Амортизация распределяет стоимость актива по периодам использования, денег она не создаёт.'],
    ['Amortizatsiya — aktivni almashtirish uchun pul yig‘ish usuli.', 'Amortizatsiya aktiv qiymatini foydalanish davrlariga taqsimlaydi, pul yaratmaydi.'],
    ['Depreciation is a way of saving cash to replace the asset.', 'Depreciation spreads the asset’s cost over its useful life; it creates no cash.']);

/* ===================== int: intangible assets (IAS 38) ===================== */
XB('int', '123', 'recognition', ST('Intangible assets'), {
  ru: ['Как учитывать эти затраты по IAS 38?', ['Признать нематериальный актив', 'Списать в расходы']],
  uz: ['Bu xarajatlar IAS 38 bo‘yicha qanday hisobga olinadi?', ['Nomoddiy aktiv sifatida tan olish', 'Xarajatga o‘tkazish']],
  en: ['How are these costs treated under IAS 38?', ['Recognise an intangible asset', 'Expense them']],
}, [
  [0, 'Покупка лицензии на программное обеспечение на 5 лет', '5 yillik dasturiy ta’minot litsenziyasini sotib olish', 'Buying a 5-year software licence'],
  [1, 'Исследование новых материалов без ясной цели продукта', 'Aniq mahsulot maqsadisiz yangi materiallarni tadqiq qilish', 'Research into new materials with no specific product in view'],
  [0, 'Разработка продукта, соответствующая всем критериям PIRATE', 'Barcha PIRATE mezonlariga javob beradigan mahsulot ishlanmasi', 'Development meeting all the PIRATE criteria'],
  [1, 'Внутренне созданный бренд', 'Ichki yaratilgan brend', 'An internally generated brand'],
  [0, 'Купленный патент на технологию', 'Sotib olingan texnologiya patenti', 'A purchased patent'],
  [1, 'Обучение сотрудников', 'Xodimlarni o‘qitish', 'Staff training'],
  [1, 'Реклама и продвижение', 'Reklama va targ‘ibot', 'Advertising and promotion'],
  [1, 'Внутренне созданный goodwill', 'Ichki yaratilgan goodwill', 'Internally generated goodwill'],
  [1, 'Разработка, по которой пока неясно, будет ли продукт прибыльным', 'Mahsulot foyda keltirishi hali noaniq bo‘lgan ishlanma', 'Development where commercial viability is not yet clear'],
  [0, 'Купленный список клиентов с юридической защитой', 'Huquqiy himoyaga ega sotib olingan mijozlar ro‘yxati', 'A purchased, legally protected customer list'],
  [1, 'Затраты на запуск нового филиала (start-up)', 'Yangi filialni ishga tushirish xarajatlari (start-up)', 'Start-up costs of a new branch'],
  [0, 'Купленная франшиза на 10 лет', '10 yillik sotib olingan franshiza', 'A purchased 10-year franchise'],
]);

XB('int', '23', 'PIRATE', ST('Development costs'), {
  ru: ['Какой критерий признания затрат на разработку (PIRATE) здесь описан?', ['Probable future economic benefits', 'Intention to complete and use or sell', 'Resources adequate to complete', 'Ability to use or sell', 'Technical feasibility', 'Expenditure can be measured reliably']],
  uz: ['Bu yerda ishlanma xarajatlarini tan olishning qaysi mezoni (PIRATE) tasvirlangan?', ['Probable future economic benefits', 'Intention to complete and use or sell', 'Resources adequate to complete', 'Ability to use or sell', 'Technical feasibility', 'Expenditure can be measured reliably']],
  en: ['Which development cost recognition criterion (PIRATE) is described?', ['Probable future economic benefits', 'Intention to complete and use or sell', 'Resources adequate to complete', 'Ability to use or sell', 'Technical feasibility', 'Expenditure can be measured reliably']],
}, [
  [0, 'Есть рынок, и продукт принесёт прибыль', 'Bozor bor va mahsulot foyda keltiradi', 'There is a market and the product will be profitable'],
  [1, 'Совет директоров решил довести проект до конца', 'Direktorlar kengashi loyihani oxiriga yetkazishga qaror qildi', 'The board has decided to finish the project'],
  [2, 'Банк одобрил финансирование оставшихся работ', 'Bank qolgan ishlarni moliyalashtirishni ma’qulladi', 'The bank has approved funding for the remaining work'],
  [3, 'Компания сможет выпускать и продавать продукт', 'Kompaniya mahsulotni ishlab chiqarib sota oladi', 'The company will be able to make and sell the product'],
  [4, 'Прототип успешно прошёл испытания', 'Prototip sinovlardan muvaffaqiyatli o‘tdi', 'The prototype has passed its tests'],
  [5, 'Затраты проекта учитываются отдельно по табелям и счетам', 'Loyiha xarajatlari tabel va hisoblar bo‘yicha alohida hisobga olinadi', 'Project costs are tracked separately through timesheets and invoices'],
]);

X('int', 'measurement', ST('Intangible assets'))
  .mcq('2',
    ['Лицензия куплена за 18,000 на 6 лет. Амортизация в год?', ['3,000', '18,000', '6,000', '0 — лицензии не амортизируются'], '18,000 / 6 = 3,000. Нематериальные активы с конечным сроком амортизируются.'],
    ['Litsenziya 6 yilga 18,000 ga olingan. Yillik amortizatsiya?', ['3,000', '18,000', '6,000', '0 — litsenziyalar amortizatsiya qilinmaydi'], '18,000 / 6 = 3,000. Cheklangan muddatli nomoddiy aktivlar amortizatsiya qilinadi.'],
    ['A licence costs 18,000 and lasts 6 years. Annual amortisation?', ['3,000', '18,000', '6,000', '0, licences are not amortised'], '18,000 / 6 = 3,000. Intangibles with a finite life are amortised.'])
  .mcq('3',
    ['Затраты на разработку 20,000 до выполнения критериев и 50,000 после. Сколько капитализировать?', ['50,000', '70,000', '20,000', '0'], 'Капитализируются только затраты после выполнения всех критериев; 20,000 — расход, назад не восстанавливается.'],
    ['Ishlanma xarajatlari mezonlar bajarilgunga qadar 20,000 va keyin 50,000. Qanchasi kapitallashtiriladi?', ['50,000', '70,000', '20,000', '0'], 'Faqat barcha mezonlar bajarilgandan keyingi xarajatlar kapitallashtiriladi; 20,000 — xarajat, qayta tiklanmaydi.'],
    ['Development costs were 20,000 before the criteria were met and 50,000 after. How much is capitalised?', ['50,000', '70,000', '20,000', '0'], 'Only costs after all the criteria are met are capitalised; the 20,000 stays expensed.'])
  .mcq('3',
    ['Когда начинается амортизация капитализированных затрат на разработку?', ['Когда продукт начинают продавать или использовать', 'С первого дня исследований', 'Сразу после капитализации', 'Никогда'], 'Амортизация идёт с начала коммерческого выпуска на срок продаж продукта.'],
    ['Kapitallashtirilgan ishlanma xarajatlarining amortizatsiyasi qachon boshlanadi?', ['Mahsulot sotila yoki ishlatila boshlaganda', 'Tadqiqotning birinchi kunidan', 'Kapitallashtirilgandan so‘ng darhol', 'Hech qachon'], 'Amortizatsiya tijorat ishlab chiqarish boshlanishidan mahsulot sotuvi muddatiga hisoblanadi.'],
    ['When does amortisation of capitalised development costs start?', ['When the product starts to be sold or used', 'From the first day of research', 'As soon as costs are capitalised', 'Never'], 'Amortisation starts with commercial production, over the product’s sales life.'])
  .tf('2', true,
    ['Затраты на исследования (research) всегда списываются в расходы.', 'По IAS 38 исследования не капитализируют никогда.'],
    ['Tadqiqot (research) xarajatlari doim xarajatga o‘tkaziladi.', 'IAS 38 bo‘yicha tadqiqotlar hech qachon kapitallashtirilmaydi.'],
    ['Research costs are always expensed.', 'Under IAS 38 research is never capitalised.']);

extEnd();
