// Pack x2, second pass: more questions for gw, scf, sp, sole, ctx and cf, in Russian, Uzbek (Latin) and English.
'use strict';
import { XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== gw ===================== */
XB('gw', '234', 'consideration', ST('Goodwill'), {
  ru: ['Как это учитывают в вознаграждении (consideration) при расчёте goodwill?', ['Включить по справедливой стоимости', 'Включить по дисконтированной стоимости', 'Не включать (расход в P&L)']],
  uz: ['Goodwill hisobida bu to‘lovda (consideration) qanday hisobga olinadi?', ['Adolatli qiymatda kiritish', 'Diskontlangan qiymatda kiritish', 'Kiritmaslik (P&L ga xarajat)']],
  en: ['How is this treated in the consideration when calculating goodwill?', ['Include at fair value', 'Include at present (discounted) value', 'Exclude (expense to P&L)']],
}, [
  [0, 'Деньги, уплаченные сразу', 'Darhol to‘langan pul', 'Cash paid immediately'],
  [0, 'Акции материнской, выданные продавцам', 'Sotuvchilarga berilgan ona kompaniya aksiyalari', 'Parent shares issued to the sellers'],
  [1, 'Оплата, которая будет через 2 года', '2 yildan keyin bo‘ladigan to‘lov', 'A payment due in 2 years'],
  [2, 'Гонорар юристов за сделку', 'Bitim uchun yuristlar gonorari', 'Lawyers’ fees on the deal'],
  [0, 'Условное вознаграждение (contingent consideration)', 'Shartli to‘lov (contingent consideration)', 'Contingent consideration'],
  [2, 'Затраты на due diligence', 'Due diligence xarajatlari', 'Due diligence costs'],
  [1, 'Отложенный платёж через год', 'Bir yildan keyingi kechiktirilgan to‘lov', 'A deferred payment in one year'],
  [2, 'Внутренние расходы отдела M&A', 'M&A bo‘limining ichki xarajatlari', 'Internal costs of the M&A team'],
]);

XB('gw', '234', 'negative goodwill and impairment', ST('Goodwill'), {
  ru: ['Как это отражают?', ['Сразу в P&L как доход (выгодная покупка)', 'В P&L как расход (обесценение)', 'Не отражают']],
  uz: ['Bu qanday aks ettiriladi?', ['Darhol P&L ga daromad sifatida (foydali xarid)', 'P&L ga xarajat sifatida (qadrsizlanish)', 'Aks ettirilmaydi']],
  en: ['How is this reflected?', ['In P&L at once as a gain (bargain purchase)', 'In P&L as an expense (impairment)', 'Not reflected']],
}, [
  [0, 'Справедливая стоимость чистых активов больше уплаченной суммы и NCI', 'Sof aktivlarning adolatli qiymati to‘langan summa va NCI dan ko‘p', 'Fair value of net assets exceeds the consideration plus NCI'],
  [1, 'Возмещаемая сумма подразделения ниже его балансовой стоимости с goodwill', 'Bo‘linmaning qoplanadigan summasi goodwill bilan birga balans qiymatidan past', 'The unit’s recoverable amount is below its carrying amount with goodwill'],
  [2, 'Goodwill по тесту не обесценился', 'Test bo‘yicha goodwill qadrsizlanmadi', 'Goodwill passed its impairment test'],
  [1, 'Дочерняя потеряла главного клиента, goodwill стоит меньше', 'Sho‘ba asosiy mijozini yo‘qotdi, goodwill kamroq turadi', 'The subsidiary lost its main customer and goodwill is worth less'],
  [0, 'Продавец был вынужден продать срочно и дёшево', 'Sotuvchi shoshilinch va arzon sotishga majbur bo‘ldi', 'The seller had to sell quickly and cheaply'],
  [2, 'Goodwill не амортизировали в этом году', 'Bu yil goodwill amortizatsiya qilinmadi', 'Goodwill was not amortised this year'],
]);

/* ===================== scf ===================== */
XB('scf', '234', 'cash effect', ST('Statement of cash flows'), {
  ru: ['Как это влияет на денежные средства?', ['Приток денег', 'Отток денег', 'Нет движения денег']],
  uz: ['Bu pul mablag‘lariga qanday ta’sir qiladi?', ['Pul kirimi', 'Pul chiqimi', 'Pul harakati yo‘q']],
  en: ['What is the effect on cash?', ['Cash inflow', 'Cash outflow', 'No cash movement']],
}, [
  [0, 'Получен банковский кредит', 'Bank krediti olindi', 'A bank loan received'],
  [1, 'Куплено здание за деньги', 'Bino pulga sotib olindi', 'A building bought for cash'],
  [2, 'Конвертация облигаций в акции', 'Obligatsiyalarni aksiyalarga aylantirish', 'Loan notes converted into shares'],
  [2, 'Обесценение goodwill', 'Goodwillning qadrsizlanishi', 'Goodwill impairment'],
  [0, 'Продажа инвестиций', 'Investitsiyalarni sotish', 'Selling investments'],
  [1, 'Выплата процентов по кредиту', 'Kredit foizlarini to‘lash', 'Paying loan interest'],
  [2, 'Покупка оборудования в кредит у поставщика (оплата в следующем году)', 'Uskunani yetkazib beruvchidan nasiyaga olish (to‘lov kelgusi yil)', 'Buying equipment on credit, paid next year'],
  [0, 'Получены дивиденды от ассоциированной компании', 'Assotsiatsiyalangan kompaniyadan dividend olindi', 'Dividends received from an associate'],
  [1, 'Выкуп собственных акций', 'O‘z aksiyalarini qaytarib sotib olish', 'Buying back own shares'],
  [2, 'Начисление резерва под кредитные убытки', 'Kredit zararlari zaxirasini hisoblash', 'Charging an allowance for receivables'],
]);

/* ===================== sp ===================== */
XB('sp', '234', 'credit or cash', ST('Sales and purchases'), {
  ru: ['Какая это операция?', ['Продажа в кредит', 'Продажа за наличные', 'Закупка в кредит', 'Закупка за наличные']],
  uz: ['Bu qanday operatsiya?', ['Nasiyaga sotuv', 'Naqd sotuv', 'Nasiyaga xarid', 'Naqd xarid']],
  en: ['What kind of transaction is this?', ['Credit sale', 'Cash sale', 'Credit purchase', 'Cash purchase']],
}, [
  [0, 'Отправили товар клиенту, оплата через 45 дней', 'Mijozga tovar jo‘natildi, to‘lov 45 kundan keyin', 'Goods sent to a customer, payment in 45 days'],
  [1, 'Клиент оплатил картой на кассе', 'Mijoz kassada karta bilan to‘ladi', 'A customer paid by card at the till'],
  [2, 'Получили товар, счёт поставщика оплатим в конце месяца', 'Tovar olindi, yetkazib beruvchi hisobi oy oxirida to‘lanadi', 'Goods received; the supplier will be paid at the month end'],
  [3, 'Купили товар на рынке, сразу заплатили наличными', 'Bozordan tovar olinib, darhol naqd to‘landi', 'Goods bought at a market and paid in cash at once'],
  [0, 'Выставили счёт оптовому покупателю', 'Ulgurji xaridorga hisob yuborildi', 'Invoiced a trade customer'],
  [3, 'Оплатили товар переводом в момент получения', 'Tovar olinishi bilan o‘tkazma orqali to‘landi', 'Paid by transfer on delivery'],
  [1, 'Продали товар, деньги пришли на счёт сразу', 'Tovar sotildi, pul darhol hisobga tushdi', 'Sold goods and the money arrived at once'],
  [2, 'Заказали сырьё с отсрочкой платежа 60 дней', '60 kunlik to‘lov kechiktirish bilan xom ashyo buyurtma qilindi', 'Ordered raw materials on 60 days’ credit'],
]);

/* ===================== sole ===================== */
XB('sole', '234', 'capital effect', ST('Sole traders'), {
  ru: ['Как это влияет на капитал индивидуального предпринимателя?', ['Увеличивает капитал', 'Уменьшает капитал', 'Не влияет на капитал']],
  uz: ['Bu yakka tadbirkor kapitaliga qanday ta’sir qiladi?', ['Kapitalni oshiradi', 'Kapitalni kamaytiradi', 'Kapitalga ta’sir qilmaydi']],
  en: ['How does this affect a sole trader’s capital?', ['Increases capital', 'Reduces capital', 'No effect on capital']],
}, [
  [0, 'Прибыль за год', 'Yillik foyda', 'Profit for the year'],
  [1, 'Владелец забрал товары для себя', 'Egasi tovarlarni o‘zi uchun oldi', 'The owner took goods for personal use'],
  [0, 'Владелец внёс свой автомобиль в бизнес', 'Egasi o‘z avtomobilini biznesga kiritdi', 'The owner brought a personal car into the business'],
  [2, 'Бизнес взял банковский кредит', 'Biznes bank krediti oldi', 'The business took a bank loan'],
  [1, 'Убыток за год', 'Yillik zarar', 'A loss for the year'],
  [1, 'Бизнес оплатил личный счёт владельца за свет дома', 'Biznes egasining uyidagi elektr hisobini to‘ladi', 'The business paid the owner’s home electricity bill'],
  [2, 'Купили оборудование за деньги бизнеса', 'Biznes puli bilan uskuna sotib olindi', 'Equipment bought with business cash'],
  [0, 'Владелец положил личные сбережения на счёт бизнеса', 'Egasi shaxsiy jamg‘armasini biznes hisobiga qo‘ydi', 'The owner paid savings into the business account'],
]);

/* ===================== ctx ===================== */
XB('ctx', '234', 'accounting standards', ST('Context'), {
  ru: ['Какой документ регулирует этот вопрос?', ['IAS 2', 'IAS 16', 'IAS 37', 'IFRS 15', 'IAS 10', 'IAS 38']],
  uz: ['Bu masalani qaysi hujjat tartibga soladi?', ['IAS 2', 'IAS 16', 'IAS 37', 'IFRS 15', 'IAS 10', 'IAS 38']],
  en: ['Which standard deals with this?', ['IAS 2', 'IAS 16', 'IAS 37', 'IFRS 15', 'IAS 10', 'IAS 38']],
}, [
  [0, 'Оценка запасов', 'Zaxiralarni baholash', 'Measuring inventory'],
  [1, 'Амортизация оборудования', 'Uskunalar amortizatsiyasi', 'Depreciating equipment'],
  [2, 'Резерв по судебному иску', 'Sud da’vosi bo‘yicha rezerv', 'A provision for a lawsuit'],
  [3, 'Признание выручки по договору с клиентом', 'Mijoz bilan shartnoma bo‘yicha tushumni tan olish', 'Recognising revenue from a customer contract'],
  [4, 'Пожар через месяц после конца года', 'Yil tugaganidan bir oy keyin yong‘in', 'A fire one month after the year end'],
  [5, 'Капитализация затрат на разработку', 'Ishlanma xarajatlarini kapitallashtirish', 'Capitalising development costs'],
  [1, 'Переоценка зданий', 'Binolarni qayta baholash', 'Revaluing buildings'],
  [2, 'Условные обязательства', 'Shartli majburiyatlar', 'Contingent liabilities'],
  [0, 'Методы FIFO и AVCO', 'FIFO va AVCO usullari', 'FIFO and weighted average'],
  [3, 'Пятиступенчатая модель выручки', 'Tushumning besh bosqichli modeli', 'The five-step revenue model'],
  [5, 'Амортизация купленной лицензии', 'Sotib olingan litsenziya amortizatsiyasi', 'Amortising a purchased licence'],
  [4, 'Корректирующие и некорректирующие события', 'Tuzatuvchi va tuzatmaydigan voqealar', 'Adjusting and non-adjusting events'],
]);

/* ===================== cf ===================== */
XB('cf', '234', 'principles', ST('Conceptual Framework'), {
  ru: ['О каком понятии Концептуальной основы идёт речь?', ['Непрерывность деятельности (going concern)', 'Метод начисления (accruals)', 'Осмотрительность (prudence)', 'Существенность (materiality)', 'Приоритет содержания над формой']],
  uz: ['Konseptual asosning qaysi tushunchasi haqida gap ketmoqda?', ['Faoliyat uzluksizligi (going concern)', 'Hisoblash usuli (accruals)', 'Ehtiyotkorlik (prudence)', 'Muhimlik (materiality)', 'Mazmunning shakldan ustunligi']],
  en: ['Which Conceptual Framework idea is described?', ['Going concern', 'Accruals', 'Prudence', 'Materiality', 'Substance over form']],
}, [
  [0, 'Предполагаем, что компания будет работать в обозримом будущем', 'Kompaniya yaqin kelajakda ishlaydi deb taxmin qilamiz', 'We assume the business will continue for the foreseeable future'],
  [1, 'Расход признаётся, когда он понесён, а не когда оплачен', 'Xarajat to‘langanda emas, yuzaga kelganda tan olinadi', 'An expense is recognised when incurred, not when paid'],
  [2, 'Осторожность при суждениях в условиях неопределённости', 'Noaniqlik sharoitida mulohazalarda ehtiyotkorlik', 'Caution when making judgements under uncertainty'],
  [3, 'Ошибку на 50 при прибыли в миллион можно не исправлять', 'Million foydada 50 lik xatoni tuzatmaslik mumkin', 'An error of 50 in a profit of a million need not be corrected'],
  [4, 'Арендованный на весь срок службы актив учитывают как свой', 'Butun xizmat muddatiga ijaraga olingan aktiv o‘ziniki kabi hisobga olinadi', 'An asset leased for its whole life is accounted for as owned'],
  [0, 'Из-за этого активы оценивают не по ликвидационной стоимости', 'Shu sababli aktivlar tugatish qiymatida baholanmaydi', 'Because of it, assets are not valued at break-up value'],
  [3, 'Информация важна, если её пропуск может повлиять на решения пользователей', 'Agar uning tushib qolishi foydalanuvchilar qarorlariga ta’sir qilsa, ma’lumot muhim', 'Information matters if leaving it out could affect users’ decisions'],
  [1, 'Доход признаётся, когда заработан', 'Daromad topilganda tan olinadi', 'Income is recognised when earned'],
  [4, 'Продажа с обязательным обратным выкупом — по сути кредит', 'Majburiy qaytarib sotib olish bilan sotuv — aslida kredit', 'A sale with a compulsory buy-back is in substance a loan'],
  [2, 'Не завышать активы и доходы, не занижать обязательства и расходы', 'Aktiv va daromadlarni oshirmaslik, majburiyat va xarajatlarni kamaytirmaslik', 'Do not overstate assets and income or understate liabilities and expenses'],
]);

extEnd();
