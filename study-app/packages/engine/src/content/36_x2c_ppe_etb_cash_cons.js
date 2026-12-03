// Pack x2, third pass: more questions for ppe, etb, cash, cons, consPL, fs, tax and bank, in Russian, Uzbek (Latin) and English.
'use strict';
import { XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== ppe ===================== */
XB('ppe', '234', 'depreciation effect', ST('Depreciation'), {
  ru: ['Как это изменит амортизацию этого года (по сравнению с прошлым)?', ['Амортизация вырастет', 'Амортизация уменьшится', 'Не изменится']],
  uz: ['Bu bu yilgi amortizatsiyani (o‘tgan yilga nisbatan) qanday o‘zgartiradi?', ['Amortizatsiya oshadi', 'Amortizatsiya kamayadi', 'O‘zgarmaydi']],
  en: ['How will this change this year’s depreciation (compared with last year)?', ['Depreciation rises', 'Depreciation falls', 'No change']],
}, [
  [0, 'Срок полезного использования сократили', 'Foydali xizmat muddati qisqartirildi', 'The useful life was shortened'],
  [1, 'Срок полезного использования продлили', 'Foydali xizmat muddati uzaytirildi', 'The useful life was extended'],
  [0, 'Остаточную стоимость снизили', 'Qoldiq qiymat pasaytirildi', 'The residual value was reduced'],
  [1, 'Остаточную стоимость повысили', 'Qoldiq qiymat oshirildi', 'The residual value was increased'],
  [1, 'Метод уменьшаемого остатка, второй год', 'Kamayib boruvchi qoldiq usuli, ikkinchi yil', 'Reducing balance, year two'],
  [2, 'Линейный метод, ничего не менялось', 'To‘g‘ri chiziqli usul, hech narsa o‘zgarmadi', 'Straight line with no changes'],
  [0, 'Здание переоценили вверх', 'Bino yuqoriga qayta baholandi', 'A building was revalued upwards'],
  [1, 'Обесценение актива в прошлом году', 'O‘tgan yili aktivning qadrsizlanishi', 'The asset was impaired last year'],
  [0, 'Добавили к станку дорогую модернизацию', 'Stanokka qimmat modernizatsiya qo‘shildi', 'An expensive upgrade was added to a machine'],
  [2, 'Земля без изменений', 'O‘zgarishsiz yer', 'Land with no changes'],
]);

XB('ppe', '234', 'register and controls', ST('Non-current assets'), {
  ru: ['Какой инструмент контроля над основными средствами описан?', ['Реестр основных средств (asset register)', 'Физическая проверка наличия', 'Авторизация покупок', 'Сверка реестра с главной книгой']],
  uz: ['Asosiy vositalar ustidan qaysi nazorat vositasi tasvirlangan?', ['Asosiy vositalar reestri (asset register)', 'Mavjudligini jismoniy tekshirish', 'Xaridlarni avtorizatsiya qilish', 'Reestrni bosh kitob bilan solishtirish']],
  en: ['Which control over non-current assets is described?', ['Asset register', 'Physical verification', 'Authorisation of purchases', 'Reconciling the register to the ledger']],
}, [
  [0, 'Список всех активов с датой покупки, стоимостью и местом', 'Barcha aktivlarning xarid sanasi, qiymati va joyi bilan ro‘yxati', 'A list of every asset with purchase date, cost and location'],
  [1, 'Сотрудник обходит офис и находит каждый компьютер по номеру', 'Xodim ofisni aylanib, har bir kompyuterni raqami bo‘yicha topadi', 'Someone walks round the office and finds each computer by its tag'],
  [2, 'Покупка свыше 10,000 требует одобрения совета', '10,000 dan ortiq xarid kengash roziligini talab qiladi', 'Purchases over 10,000 need board approval'],
  [3, 'Итог реестра сравнивают со счетами PPE в главной книге', 'Reestr jami bosh kitobdagi PPE schyotlari bilan solishtiriladi', 'The register total is compared with the PPE ledger accounts'],
  [1, 'Обнаружено, что проданный фургон всё ещё числится в учёте', 'Sotilgan furgon hali ham hisobda turgani aniqlandi', 'A van that was sold is found still on the books'],
  [0, 'Каждому активу присвоен инвентарный номер и ответственный', 'Har bir aktivga inventar raqami va mas’ul shaxs berilgan', 'Each asset has an ID tag and a responsible person'],
  [3, 'Найдена разница между реестром и счётом накопленной амортизации', 'Reestr va jamg‘arilgan amortizatsiya schyoti o‘rtasida farq topildi', 'A difference between the register and accumulated depreciation is found'],
  [2, 'Заявку на новый станок подписывает финансовый директор', 'Yangi stanok uchun arizani moliyaviy direktor imzolaydi', 'The finance director signs the request for a new machine'],
]);

/* ===================== etb ===================== */
XB('etb', '234', 'adjustment effect', ST('Preparing financial statements'), {
  ru: ['Как эта корректировка на конец года влияет на прибыль?', ['Уменьшает прибыль', 'Увеличивает прибыль', 'Не влияет на прибыль']],
  uz: ['Yil oxiridagi bu tuzatish foydaga qanday ta’sir qiladi?', ['Foydani kamaytiradi', 'Foydani oshiradi', 'Foydaga ta’sir qilmaydi']],
  en: ['How does this year-end adjustment affect profit?', ['Reduces profit', 'Increases profit', 'No effect on profit']],
}, [
  [0, 'Начисление расходов на телефон', 'Telefon xarajatlarini hisoblash', 'Accruing telephone costs'],
  [1, 'Предоплата аренды на конец года', 'Yil oxirida ijara uchun oldindan to‘lov', 'A rent prepayment at the year end'],
  [0, 'Амортизация за год', 'Yillik amortizatsiya', 'The year’s depreciation'],
  [1, 'Запасы на конец года', 'Yil oxiridagi zaxiralar', 'Closing inventory'],
  [2, 'Перенос части кредита в краткосрочные обязательства', 'Kreditning bir qismini qisqa muddatli majburiyatlarga o‘tkazish', 'Moving part of a loan to current liabilities'],
  [0, 'Налог на прибыль за год', 'Yillik foyda solig‘i', 'Income tax for the year'],
  [1, 'Начисленный доход от аренды', 'Ijaradan hisoblangan daromad', 'Accrued rental income'],
  [2, 'Объявленные после конца года дивиденды', 'Yil tugagandan keyin e’lon qilingan dividendlar', 'Dividends declared after the year end'],
  [0, 'Списание запасов до NRV', 'Zaxiralarni NRV gacha qadrsizlantirish', 'Writing inventory down to NRV'],
  [1, 'Уменьшение резерва под кредитные убытки', 'Kredit zararlari zaxirasini kamaytirish', 'Reducing the receivables allowance'],
  [2, 'Перенос излишней амортизации из резерва переоценки', 'Qayta baholash zaxirasidan ortiqcha amortizatsiyani o‘tkazish', 'The excess depreciation transfer from the revaluation surplus'],
  [0, 'Резерв на гарантийный ремонт', 'Kafolat ta’miri rezervi', 'A warranty provision'],
]);

/* ===================== cash ===================== */
XB('cash', '234', 'petty cash voucher', ST('Petty cash'), {
  ru: ['На какой счёт расходов разнести этот ваучер мелкой кассы?', ['Канцтовары и почта', 'Транспорт и командировки', 'Представительские расходы', 'Ремонт и уборка']],
  uz: ['Bu kichik kassa vaucherini qaysi xarajat schyotiga o‘tkazish kerak?', ['Kanselyariya va pochta', 'Transport va xizmat safari', 'Vakillik xarajatlari', 'Ta’mir va tozalash']],
  en: ['Which expense account does this petty cash voucher go to?', ['Stationery and postage', 'Travel', 'Entertaining', 'Repairs and cleaning']],
}, [
  [0, 'Марки для отправки писем', 'Xat jo‘natish uchun markalar', 'Stamps for posting letters'],
  [1, 'Такси до клиента', 'Mijozga taksi', 'A taxi to a client'],
  [2, 'Обед с клиентом', 'Mijoz bilan tushlik', 'Lunch with a client'],
  [3, 'Замена замка на двери', 'Eshik qulfini almashtirish', 'Replacing a door lock'],
  [0, 'Бумага для принтера', 'Printer uchun qog‘oz', 'Printer paper'],
  [1, 'Билет на автобус для курьера', 'Kuryer uchun avtobus chiptasi', 'A bus fare for the courier'],
  [3, 'Средства для уборки офиса', 'Ofisni tozalash vositalari', 'Office cleaning materials'],
  [2, 'Кофе и печенье для гостей', 'Mehmonlar uchun qahva va pechenye', 'Coffee and biscuits for visitors'],
  [0, 'Отправка посылки курьерской службой', 'Kuryer xizmati orqali posilka jo‘natish', 'Sending a parcel by courier'],
]);

/* ===================== cons and consPL ===================== */
XB('cons', '234', 'parent or group', ST('Consolidated SOFP'), {
  ru: ['Где это показывают: только в отдельной отчётности материнской или в консолидированной тоже?', ['Только в отдельной отчётности материнской', 'В консолидированной отчётности']],
  uz: ['Bu qayerda ko‘rsatiladi: faqat ona kompaniyaning alohida hisobotida yoki konsolidatsiyalanganida ham?', ['Faqat ona kompaniyaning alohida hisobotida', 'Konsolidatsiyalangan hisobotda']],
  en: ['Where is this shown: only in the parent’s own statements, or in the consolidated ones too?', ['Only in the parent’s own statements', 'In the consolidated statements']],
}, [
  [0, 'Инвестиция в дочернюю по стоимости покупки', 'Sho‘baga sotib olish qiymatidagi investitsiya', 'The investment in the subsidiary at cost'],
  [1, 'Goodwill от покупки дочерней', 'Sho‘bani sotib olishdan goodwill', 'Goodwill on acquiring the subsidiary'],
  [1, 'Неконтролирующая доля', 'Nazorat qilinmaydigan ulush', 'Non-controlling interest'],
  [0, 'Дебиторская задолженность дочерней перед материнской', 'Sho‘baning ona kompaniya oldidagi debitorlik qarzi', 'The subsidiary’s balance owed to the parent'],
  [1, 'Инвестиция в ассоциированную по методу долевого участия', 'Ulushli ishtirok usulidagi assotsiatsiyalangan kompaniyaga investitsiya', 'The investment in an associate under the equity method'],
  [0, 'Дивиденды от дочерней как доход', 'Sho‘badan dividendlar daromad sifatida', 'Dividends from the subsidiary as income'],
  [1, 'Здания дочерней по справедливой стоимости на дату покупки', 'Sotib olish sanasidagi adolatli qiymatda sho‘ba binolari', 'The subsidiary’s buildings at fair value from acquisition'],
  [0, 'Займ, выданный материнской дочерней', 'Ona kompaniyaning sho‘baga bergan qarzi', 'A loan from the parent to the subsidiary'],
]);

XB('consPL', '234', 'associate', ST('Associates'), {
  ru: ['Как это влияет на инвестицию в ассоциированную компанию (метод долевого участия)?', ['Увеличивает инвестицию', 'Уменьшает инвестицию', 'Не влияет']],
  uz: ['Bu assotsiatsiyalangan kompaniyaga investitsiyaga (ulushli ishtirok usuli) qanday ta’sir qiladi?', ['Investitsiyani oshiradi', 'Investitsiyani kamaytiradi', 'Ta’sir qilmaydi']],
  en: ['How does this affect the investment in an associate (equity method)?', ['Increases the investment', 'Reduces the investment', 'No effect']],
}, [
  [0, 'Доля в прибыли ассоциированной после покупки', 'Sotib olingandan keyin assotsiatsiyalangan kompaniya foydasidagi ulush', 'Share of the associate’s post-acquisition profit'],
  [1, 'Дивиденды, полученные от ассоциированной', 'Assotsiatsiyalangan kompaniyadan olingan dividendlar', 'Dividends received from the associate'],
  [1, 'Обесценение инвестиции', 'Investitsiyaning qadrsizlanishi', 'Impairment of the investment'],
  [1, 'Доля в убытке ассоциированной', 'Assotsiatsiyalangan kompaniya zararidagi ulush', 'Share of the associate’s loss'],
  [2, 'Прибыль ассоциированной до даты покупки', 'Sotib olish sanasigacha assotsiatsiyalangan kompaniya foydasi', 'The associate’s profit before acquisition'],
  [2, 'Выручка ассоциированной от продаж', 'Assotsiatsiyalangan kompaniyaning sotuvdan tushumi', 'The associate’s sales revenue'],
  [0, 'Доля в приросте от переоценки у ассоциированной', 'Assotsiatsiyalangan kompaniyadagi qayta baholash o‘sishidagi ulush', 'Share of the associate’s revaluation gain'],
]);

XB('consPL', '234', 'NCI share', ST('Consolidated P&L'), {
  ru: ['Влияет ли эта корректировка на долю NCI в прибыли?', ['Да', 'Нет']],
  uz: ['Bu tuzatish NCI ning foydadagi ulushiga ta’sir qiladimi?', ['Ha', 'Yo‘q']],
  en: ['Does this adjustment affect the NCI share of profit?', ['Yes', 'No']],
}, [
  [0, 'Нереализованная прибыль, продавец — дочерняя', 'Amalga oshmagan foyda, sotuvchi — sho‘ba', 'Unrealised profit where the subsidiary sold the goods'],
  [1, 'Нереализованная прибыль, продавец — материнская', 'Amalga oshmagan foyda, sotuvchi — ona kompaniya', 'Unrealised profit where the parent sold the goods'],
  [0, 'Дополнительная амортизация по справедливой стоимости активов дочерней', 'Sho‘ba aktivlarining adolatli qiymati bo‘yicha qo‘shimcha amortizatsiya', 'Extra depreciation on the subsidiary’s fair value uplift'],
  [1, 'Исключение внутригрупповой выручки и себестоимости', 'Guruh ichidagi tushum va tannarxni chiqarish', 'Eliminating intra-group revenue and cost of sales'],
  [0, 'Обесценение goodwill при NCI по справедливой стоимости', 'NCI adolatli qiymatda bo‘lganda goodwill qadrsizlanishi', 'Goodwill impairment with NCI at fair value'],
  [1, 'Внутригрупповые дивиденды', 'Guruh ichidagi dividendlar', 'Intra-group dividends'],
]);

/* ===================== fs, tax, bank ===================== */
XB('fs', '234', 'current or non-current', ST('Financial statements'), {
  ru: ['Это оборотное (краткосрочное) или внеоборотное (долгосрочное)?', ['Оборотное / краткосрочное', 'Внеоборотное / долгосрочное']],
  uz: ['Bu aylanma (qisqa muddatli) yoki uzoq muddatlimi?', ['Aylanma / qisqa muddatli', 'Uzoq muddatli']],
  en: ['Is this current or non-current?', ['Current', 'Non-current']],
}, [
  [0, 'Товары, которые продадут в обычном цикле', 'Oddiy tsiklda sotiladigan tovarlar', 'Goods to be sold in the normal cycle'],
  [1, 'Кредит, который погасят через 3 года', '3 yildan keyin to‘lanadigan kredit', 'A loan repayable in 3 years'],
  [0, 'Налог к уплате через 4 месяца', '4 oydan keyin to‘lanadigan soliq', 'Tax due in 4 months'],
  [1, 'Инвестиция в ассоциированную компанию', 'Assotsiatsiyalangan kompaniyaga investitsiya', 'An investment in an associate'],
  [0, 'Часть долгосрочного кредита к погашению через 6 месяцев', 'Uzoq muddatli kreditning 6 oydan keyin to‘lanadigan qismi', 'The part of a long-term loan due in 6 months'],
  [1, 'Патент со сроком 10 лет', '10 yillik muddatli patent', 'A patent with a 10-year life'],
  [0, 'Деньги на депозите на 1 месяц', '1 oylik depozitdagi pul', 'Cash on a one-month deposit'],
  [1, 'Резерв на восстановление участка через 15 лет', '15 yildan keyin maydonni tiklash rezervi', 'A site restoration provision due in 15 years'],
]);

XB('tax', '234', 'registered or not', ST('Sales tax'), {
  ru: ['Как незарегистрированный плательщик учитывает налог с продаж в этой ситуации?', ['Включает налог в стоимость покупки', 'Не начисляет налог покупателям', 'Ничего не платит и не учитывает']],
  uz: ['Ro‘yxatdan o‘tmagan to‘lovchi bu vaziyatda savdo solig‘ini qanday hisobga oladi?', ['Soliqni xarid qiymatiga qo‘shadi', 'Xaridorlarga soliq hisoblamaydi', 'Hech narsa to‘lamaydi va hisobga olmaydi']],
  en: ['How does a business that is not registered for sales tax deal with tax here?', ['Includes the tax in the cost of the purchase', 'Does not charge tax to customers', 'Neither pays nor records anything']],
}, [
  [0, 'Покупка товаров у зарегистрированного поставщика', 'Ro‘yxatdan o‘tgan yetkazib beruvchidan tovar xaridi', 'Buying goods from a registered supplier'],
  [1, 'Продажа товаров клиенту', 'Mijozga tovar sotish', 'Selling goods to a customer'],
  [0, 'Покупка оборудования со счётом, где выделен налог', 'Soliq ajratilgan hisob bilan uskuna xaridi', 'Buying equipment on an invoice showing tax'],
  [1, 'Оказание услуг клиентам', 'Mijozlarga xizmat ko‘rsatish', 'Providing services to customers'],
  [2, 'Подача декларации по налогу с продаж', 'Savdo solig‘i bo‘yicha deklaratsiya topshirish', 'Filing a sales tax return'],
  [0, 'Оплата счёта за электричество с налогом', 'Soliqli elektr hisobini to‘lash', 'Paying an electricity bill that includes tax'],
]);

XB('bank', '234', 'statement side', ST('Bank reconciliations'), {
  ru: ['Как это выглядит в выписке банка (с точки зрения банка)?', ['Кредит в выписке (деньги поступили)', 'Дебет в выписке (деньги ушли)']],
  uz: ['Bu bank ko‘chirmasida qanday ko‘rinadi (bank nuqtai nazaridan)?', ['Ko‘chirmada kredit (pul tushdi)', 'Ko‘chirmada debet (pul ketdi)']],
  en: ['How does this appear on the bank statement (from the bank’s view)?', ['Credit on the statement (money in)', 'Debit on the statement (money out)']],
}, [
  [0, 'Клиент перевёл нам оплату', 'Mijoz bizga to‘lov o‘tkazdi', 'A customer transferred payment to us'],
  [1, 'Мы оплатили счёт поставщика', 'Biz yetkazib beruvchi hisobini to‘ladik', 'We paid a supplier'],
  [1, 'Банк списал комиссию', 'Bank komissiya yechdi', 'The bank charged a fee'],
  [0, 'Банк начислил проценты на остаток', 'Bank qoldiqqa foiz hisobladi', 'The bank credited interest'],
  [1, 'Автоплатёж за аренду', 'Ijara uchun avtoto‘lov', 'A direct debit for rent'],
  [0, 'Получен кредит на счёт', 'Hisobga kredit olindi', 'A loan was paid into the account'],
  [1, 'Чек клиента вернулся неоплаченным', 'Mijoz cheki to‘lanmay qaytdi', 'A customer’s cheque bounced'],
  [0, 'Внесли наличные из кассы в банк', 'Kassadan bankka naqd pul topshirildi', 'Cash from the till was paid in'],
]);

extEnd();
