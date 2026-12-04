// Pack x2, second pass: more questions for bank, fs, consPL, incr, rev and tax, in Russian, Uzbek (Latin) and English.
'use strict';
import { XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== bank ===================== */
XB('bank', '234', 'cash book effect', ST('Bank reconciliations'), {
  ru: ['Как исправление в кассовой книге (cash book) изменит её сальдо?', ['Увеличит сальдо', 'Уменьшит сальдо', 'Cash book не исправляют']],
  uz: ['Kassa kitobidagi (cash book) tuzatish uning saldosini qanday o‘zgartiradi?', ['Saldoni oshiradi', 'Saldoni kamaytiradi', 'Cash book tuzatilmaydi']],
  en: ['How will correcting the cash book change its balance?', ['Increase the balance', 'Reduce the balance', 'The cash book is not corrected']],
}, [
  [0, 'Банк зачислил проценты 60', 'Bank 60 foiz hisobladi', 'The bank credited interest of 60'],
  [1, 'Комиссия банка 35', 'Bank komissiyasi 35', 'Bank charges of 35'],
  [2, 'Непредъявленный чек 700', 'Taqdim etilmagan 700 lik chek', 'An unpresented cheque of 700'],
  [1, 'Чек клиента на 400 не оплачен банком (dishonoured)', 'Mijozning 400 lik cheki bank tomonidan to‘lanmadi (dishonoured)', 'A customer’s cheque for 400 was dishonoured'],
  [0, 'Клиент перевёл 1,200 прямо на счёт', 'Mijoz 1,200 ni to‘g‘ridan-to‘g‘ri hisobga o‘tkazdi', 'A customer paid 1,200 directly into the bank'],
  [1, 'Direct debit за страховку 250', 'Sug‘urta uchun 250 direct debit', 'A direct debit of 250 for insurance'],
  [2, 'Незачисленное поступление 900', 'Hisobga tushmagan 900 tushum', 'An outstanding lodgement of 900'],
  [0, 'Платёж 380 ошибочно записан как 830', '380 to‘lov xato bilan 830 deb yozilgan', 'A payment of 380 was entered as 830'],
  [1, 'Поступление 520 ошибочно записано как 1,520', '520 tushum xato bilan 1,520 deb yozilgan', 'A receipt of 520 was entered as 1,520'],
  [2, 'Банк ошибочно списал чужой платёж 300', 'Bank xato bilan boshqa birovning 300 to‘lovini yechdi', 'The bank wrongly charged someone else’s payment of 300'],
  [1, 'Standing order на аренду 1,000', 'Ijara uchun 1,000 standing order', 'A standing order of 1,000 for rent'],
  [0, 'Дивиденды 150 зачислены банком напрямую', '150 dividend bank tomonidan to‘g‘ridan-to‘g‘ri hisobga o‘tkazildi', 'Dividends of 150 were credited directly by the bank'],
]);

/* ===================== fs ===================== */
XB('fs', '234', 'P&L or OCI', ST('Financial statements'), {
  ru: ['Где это признаётся?', ['В прибыли или убытке (P&L)', 'В прочем совокупном доходе (OCI)', 'Напрямую в капитале (SOCIE), не в доходах']],
  uz: ['Bu qayerda tan olinadi?', ['Foyda yoki zararda (P&L)', 'Boshqa umumlashgan daromadda (OCI)', 'To‘g‘ridan-to‘g‘ri kapitalda (SOCIE), daromadda emas']],
  en: ['Where is this recognised?', ['In profit or loss', 'In other comprehensive income (OCI)', 'Directly in equity (SOCIE), not as income']],
}, [
  [0, 'Прибыль от продажи старого станка', 'Eski stanokni sotishdan foyda', 'Profit on selling an old machine'],
  [1, 'Рост стоимости здания по модели переоценки', 'Qayta baholash modelida bino qiymatining oshishi', 'An upward revaluation of a building'],
  [2, 'Выплата дивидендов акционерам', 'Aksiyadorlarga dividend to‘lash', 'Paying dividends to shareholders'],
  [0, 'Обесценение goodwill', 'Goodwillning qadrsizlanishi', 'Goodwill impairment'],
  [2, 'Выпуск новых акций за деньги', 'Yangi aksiyalarni pulga chiqarish', 'Issuing new shares for cash'],
  [0, 'Списание безнадёжного долга', 'Umidsiz qarzni hisobdan chiqarish', 'Writing off an irrecoverable debt'],
  [1, 'Снижение стоимости переоценённой земли в пределах её резерва', 'Qayta baholangan yer qiymatining o‘z zaxirasi doirasida pasayishi', 'A fall in revalued land covered by its own surplus'],
  [0, 'Снижение стоимости земли без резерва переоценки', 'Qayta baholash zaxirasi yo‘q yer qiymatining pasayishi', 'A fall in the value of land with no surplus'],
  [2, 'Перенос излишней амортизации из резерва в нераспределённую прибыль', 'Ortiqcha amortizatsiyani zaxiradan taqsimlanmagan foydaga o‘tkazish', 'Transfer of excess depreciation from the surplus to retained earnings'],
  [0, 'Налог на прибыль за год', 'Yillik foyda solig‘i', 'Income tax for the year'],
  [2, 'Бонусная эмиссия акций', 'Bonus aksiyalar emissiyasi', 'A bonus issue of shares'],
  [0, 'Резерв на гарантийный ремонт', 'Kafolat ta’miri rezervi', 'A warranty provision'],
]);

/* ===================== consPL ===================== */
XB('consPL', '234', 'adjustment', ST('Consolidated P&L'), {
  ru: ['Какая корректировка нужна в консолидированном P&L?', ['Уменьшить выручку и себестоимость на сумму внутригрупповых продаж', 'Увеличить себестоимость на нереализованную прибыль', 'Исключить внутригрупповые дивиденды из доходов материнской', 'Учесть прибыль дочерней только с даты покупки']],
  uz: ['Konsolidatsiyalangan P&L da qaysi tuzatish kerak?', ['Tushum va tannarxni guruh ichidagi sotuvlar summasiga kamaytirish', 'Tannarxni amalga oshmagan foydaga oshirish', 'Guruh ichidagi dividendlarni ona kompaniya daromadidan chiqarish', 'Sho‘ba foydasini faqat sotib olingan sanadan hisobga olish']],
  en: ['Which adjustment is needed in the consolidated P&L?', ['Reduce revenue and cost of sales by intra-group sales', 'Increase cost of sales by the unrealised profit', 'Remove intra-group dividends from the parent’s income', 'Include the subsidiary’s profit only from acquisition']],
}, [
  [0, 'Материнская продала дочерней товары на 50,000', 'Ona kompaniya sho‘baga 50,000 lik tovar sotdi', 'The parent sold goods worth 50,000 to the subsidiary'],
  [1, 'Часть товаров из внутригрупповой продажи осталась на складе покупателя', 'Guruh ichidagi sotuv tovarlarining bir qismi xaridor omborida qoldi', 'Some intra-group goods are still in the buyer’s inventory'],
  [2, 'Дочерняя выплатила материнской дивиденд 8,000', 'Sho‘ba onaga 8,000 dividend to‘ladi', 'The subsidiary paid the parent a dividend of 8,000'],
  [3, 'Дочерняя куплена 1 июля, год заканчивается 31 декабря', 'Sho‘ba 1 iyulda sotib olingan, yil 31 dekabrda tugaydi', 'The subsidiary was bought on 1 July; the year ends 31 December'],
  [0, 'Дочерняя продала материнской товары на 30,000', 'Sho‘ba onaga 30,000 lik tovar sotdi', 'The subsidiary sold goods worth 30,000 to the parent'],
  [3, 'Покупка дочерней в середине года', 'Sho‘bani yil o‘rtasida sotib olish', 'A subsidiary acquired mid-year'],
  [2, 'Доход от инвестиций материнской включает дивиденды дочерней', 'Ona kompaniyaning investitsiya daromadi sho‘ba dividendlarini o‘z ichiga oladi', 'The parent’s investment income includes the subsidiary’s dividend'],
  [1, 'На конец года у дочерней остались товары от материнской с наценкой', 'Yil oxirida sho‘bada ona kompaniyadan ustama bilan olingan tovarlar qoldi', 'At the year end the subsidiary holds goods bought from the parent at a mark-up'],
]);

/* ===================== incr ===================== */
XB('incr', '234', 'mark-up or margin', ST('Incomplete records'), {
  ru: ['Если наценка (mark-up) на себестоимость такая, какая это маржа от выручки?', ['20%', '25%', '33⅓%', '50%', '40%']],
  uz: ['Tannarxga ustama (mark-up) shunday bo‘lsa, tushumdan marja qancha?', ['20%', '25%', '33⅓%', '50%', '40%']],
  en: ['If the mark-up on cost is as follows, what is the margin on sales?', ['20%', '25%', '33⅓%', '50%', '40%']],
}, [
  [0, 'Наценка 25%', 'Ustama 25%', 'Mark-up 25%'],
  [1, 'Наценка 33⅓%', 'Ustama 33⅓%', 'Mark-up 33⅓%'],
  [2, 'Наценка 50%', 'Ustama 50%', 'Mark-up 50%'],
  [3, 'Наценка 100%', 'Ustama 100%', 'Mark-up 100%'],
  [4, 'Наценка 66⅔%', 'Ustama 66⅔%', 'Mark-up 66⅔%'],
]);

XB('incr', '234', 'missing figure side', ST('Incomplete records'), {
  ru: ['На какой стороне восстановленного счёта дебиторов это записывают?', ['Дебет', 'Кредит']],
  uz: ['Tiklangan debitorlar schyotining qaysi tomonida bu yoziladi?', ['Debet', 'Kredit']],
  en: ['Which side of a reconstructed receivables account records this?', ['Debit', 'Credit']],
}, [
  [0, 'Сальдо на начало года', 'Yil boshidagi saldo', 'Opening balance'],
  [1, 'Деньги от покупателей', 'Xaridorlardan pul', 'Cash received from customers'],
  [0, 'Продажи в кредит (неизвестная сумма)', 'Nasiyaga sotuvlar (noma’lum summa)', 'Credit sales (the missing figure)'],
  [1, 'Списанные долги', 'Hisobdan chiqarilgan qarzlar', 'Debts written off'],
  [1, 'Сальдо на конец года (c/d)', 'Yil oxiridagi saldo (c/d)', 'Closing balance (c/d)'],
  [1, 'Скидки, которыми воспользовались покупатели', 'Xaridorlar foydalangan chegirmalar', 'Discounts taken by customers'],
  [0, 'Возвращённые банком чеки покупателей', 'Bank qaytargan xaridor cheklari', 'Customers’ cheques returned by the bank'],
  [1, 'Возвраты товаров покупателями', 'Xaridorlarning tovar qaytarishlari', 'Goods returned by customers'],
]);

/* ===================== rev ===================== */
XB('rev', '234', 'principal or agent', ST('Revenue'), {
  ru: ['Компания — принципал (выручка = полная цена) или агент (выручка = комиссия)?', ['Принципал', 'Агент']],
  uz: ['Kompaniya — printsipal (tushum = to‘liq narx) yoki agent (tushum = komissiya)?', ['Printsipal', 'Agent']],
  en: ['Is the company a principal (revenue = full price) or an agent (revenue = commission)?', ['Principal', 'Agent']],
}, [
  [0, 'Магазин покупает товар, хранит его и сам устанавливает цену', 'Do‘kon tovarni sotib oladi, saqlaydi va narxni o‘zi belgilaydi', 'A shop buys goods, holds them and sets the price'],
  [1, 'Сайт бронирования получает 10% от стоимости гостиницы', 'Bron qilish sayti mehmonxona narxining 10% ni oladi', 'A booking site earns 10% of the hotel price'],
  [1, 'Компания продаёт билеты авиакомпании за комиссию, не отвечая за перелёт', 'Kompaniya parvoz uchun javob bermasdan aviakompaniya chiptalarini komissiyaga sotadi', 'A company sells airline tickets for a commission and is not responsible for the flight'],
  [0, 'Компания отвечает перед клиентом за качество и несёт риск по запасам', 'Kompaniya mijoz oldida sifat uchun javob beradi va zaxira xatarini ko‘taradi', 'The company is responsible for quality and bears inventory risk'],
  [1, 'Маркетплейс передаёт деньги продавцу, оставляя себе сбор', 'Marketpleys pulni sotuvchiga o‘tkazadi va yig‘imni o‘zida qoldiradi', 'A marketplace passes cash to the seller and keeps a fee'],
  [0, 'Дистрибьютор покупает товар у производителя и перепродаёт со своей наценкой', 'Distribyutor tovarni ishlab chiqaruvchidan olib, o‘z ustamasi bilan qayta sotadi', 'A distributor buys from the maker and resells at its own mark-up'],
  [1, 'Агентство недвижимости получает 3% от цены квартиры', 'Ko‘chmas mulk agentligi kvartira narxining 3% ni oladi', 'An estate agent earns 3% of a flat’s price'],
  [0, 'Ресторан готовит и продаёт блюда клиентам', 'Restoran taom tayyorlab mijozlarga sotadi', 'A restaurant cooks and sells meals'],
]);

XB('rev', '234', 'contract balances', ST('Revenue'), {
  ru: ['Что возникает в балансе в этой ситуации?', ['Contract asset (выполнено, но право на оплату ещё условное)', 'Receivable (безусловное право на оплату)', 'Contract liability (получена оплата, работа не выполнена)']],
  uz: ['Bu vaziyatda balansda nima yuzaga keladi?', ['Contract asset (bajarilgan, lekin to‘lov huquqi hali shartli)', 'Receivable (to‘lovga shartsiz huquq)', 'Contract liability (to‘lov olingan, ish bajarilmagan)']],
  en: ['What arises in the SOFP in this situation?', ['Contract asset (work done, right to payment still conditional)', 'Receivable (unconditional right to payment)', 'Contract liability (paid in advance, work not done)']],
}, [
  [0, 'Первая часть работ выполнена, но счёт можно выставить только после второй', 'Ishlarning birinchi qismi bajarildi, lekin hisob faqat ikkinchisidan keyin yuboriladi', 'The first stage is done but can be invoiced only after the second'],
  [1, 'Товар доставлен, счёт выставлен, срок оплаты 30 дней', 'Tovar yetkazildi, hisob yuborildi, to‘lov muddati 30 kun', 'Goods delivered and invoiced on 30-day terms'],
  [2, 'Клиент заплатил аванс за работу следующего месяца', 'Mijoz kelgusi oy ishi uchun avans to‘ladi', 'A customer paid in advance for next month’s work'],
  [1, 'Услуга оказана и выставлен счёт', 'Xizmat ko‘rsatildi va hisob yuborildi', 'A service was performed and invoiced'],
  [2, 'Абонемент в спортзал оплачен на год вперёд', 'Sport zaliga abonement bir yil oldin to‘langan', 'A gym membership paid a year in advance'],
  [0, 'Строитель выполнил 40% работ, право на оплату наступит по завершении этапа', 'Quruvchi ishlarning 40% ni bajardi, to‘lov huquqi bosqich tugagach yuzaga keladi', 'A builder has done 40% of the work; payment falls due at the end of the stage'],
]);

/* ===================== tax ===================== */
XB('tax', '234', 'sales tax account side', ST('Sales tax'), {
  ru: ['На какой стороне счёта налога с продаж это записывают?', ['Дебет', 'Кредит', 'Не попадает на счёт налога']],
  uz: ['Savdo solig‘i schyotining qaysi tomonida bu yoziladi?', ['Debet', 'Kredit', 'Soliq schyotiga tushmaydi']],
  en: ['Which side of the sales tax account records this?', ['Debit', 'Credit', 'Not in the sales tax account']],
}, [
  [0, 'Входящий налог по закупкам', 'Xaridlar bo‘yicha kiruvchi soliq', 'Input tax on purchases'],
  [1, 'Исходящий налог по продажам', 'Sotuvlar bo‘yicha chiquvchi soliq', 'Output tax on sales'],
  [0, 'Уплата налога в бюджет', 'Soliqni byudjetga to‘lash', 'Payment of tax to the authority'],
  [1, 'Возврат налога от государства', 'Davlatdan soliq qaytarilishi', 'A refund of tax from the authority'],
  [2, 'Невозмещаемый налог на автомобиль директора', 'Direktor avtomobili uchun qaytarilmaydigan soliq', 'Irrecoverable tax on a director’s car'],
  [1, 'Налог по возврату товара поставщику', 'Yetkazib beruvchiga tovar qaytarish bo‘yicha soliq', 'Tax on goods returned to a supplier'],
  [0, 'Налог по возврату товара покупателем', 'Xaridor tovar qaytarishi bo‘yicha soliq', 'Tax on goods returned by a customer'],
  [2, 'Налог на прибыль компании', 'Kompaniya foyda solig‘i', 'The company’s income tax'],
  [0, 'Входящий налог по покупке оборудования', 'Uskuna xaridi bo‘yicha kiruvchi soliq', 'Input tax on buying equipment'],
  [1, 'Исходящий налог по продаже старого фургона', 'Eski furgonni sotish bo‘yicha chiquvchi soliq', 'Output tax on selling an old van'],
]);

extEnd();
