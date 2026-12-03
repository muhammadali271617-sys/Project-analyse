// Pack x2, second pass: more questions for etb, ppe, cash and cons, in Russian, Uzbek (Latin) and English.
'use strict';
import { XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== etb: classification in the statements ===================== */
XB('etb', '234', 'SOFP classification', ST('Preparing financial statements'), {
  ru: ['Где это показывают в отчёте о финансовом положении?', ['Внеоборотные активы', 'Оборотные активы', 'Капитал', 'Долгосрочные обязательства', 'Краткосрочные обязательства']],
  uz: ['Bu moliyaviy holat hisobotida qayerda ko‘rsatiladi?', ['Uzoq muddatli aktivlar', 'Aylanma aktivlar', 'Kapital', 'Uzoq muddatli majburiyatlar', 'Qisqa muddatli majburiyatlar']],
  en: ['Where is this shown in the statement of financial position?', ['Non-current assets', 'Current assets', 'Equity', 'Non-current liabilities', 'Current liabilities']],
}, [
  [0, 'Здание офиса за вычетом амортизации', 'Amortizatsiya chiqarilgan ofis binosi', 'Office building net of depreciation'],
  [1, 'Предоплата аренды за следующий квартал', 'Kelgusi chorak ijarasi uchun oldindan to‘lov', 'Rent prepaid for next quarter'],
  [2, 'Резерв переоценки', 'Qayta baholash zaxirasi', 'Revaluation surplus'],
  [3, 'Облигации с погашением через 6 лет', '6 yildan keyin to‘lanadigan obligatsiyalar', 'Loan notes repayable in 6 years'],
  [4, 'Кредиторы по закупкам', 'Xaridlar bo‘yicha kreditorlar', 'Trade payables'],
  [0, 'Капитализированные затраты на разработку', 'Kapitallashtirilgan ishlanma xarajatlari', 'Capitalised development costs'],
  [1, 'Деньги на банковском счёте', 'Bank hisobidagi pul', 'Cash at bank'],
  [2, 'Акционерный капитал', 'Aksiyadorlik kapitali', 'Share capital'],
  [4, 'Начисленные проценты по облигациям', 'Obligatsiyalar bo‘yicha hisoblangan foizlar', 'Accrued loan note interest'],
  [3, 'Резерв на восстановление участка через 10 лет', '10 yildan keyin maydonni tiklash rezervi', 'A provision to restore a site in 10 years'],
  [1, 'Начисленный доход (accrued income)', 'Hisoblangan daromad (accrued income)', 'Accrued income'],
  [4, 'Доход будущих периодов на ближайшие месяцы', 'Yaqin oylar uchun kelgusi davr daromadi', 'Deferred income for the coming months'],
  [0, 'Купленная лицензия на 8 лет', '8 yilga sotib olingan litsenziya', 'An 8-year purchased licence'],
  [2, 'Нераспределённая прибыль', 'Taqsimlanmagan foyda', 'Retained earnings'],
  [4, 'Резерв на гарантийный ремонт в течение года', 'Bir yil ichidagi kafolat ta’miri rezervi', 'A warranty provision for repairs within a year'],
  [1, 'Готовая продукция на складе', 'Ombordagi tayyor mahsulot', 'Finished goods in the warehouse'],
]);

XB('etb', '234', 'P&L line', ST('Preparing financial statements'), {
  ru: ['В какую строку P&L это попадает?', ['Выручка', 'Себестоимость продаж', 'Расходы на продажу и распространение', 'Административные расходы', 'Финансовые расходы']],
  uz: ['Bu P&L ning qaysi qatoriga tushadi?', ['Tushum', 'Sotish tannarxi', 'Sotish va tarqatish xarajatlari', 'Ma’muriy xarajatlar', 'Moliyaviy xarajatlar']],
  en: ['Which P&L line does this go to?', ['Revenue', 'Cost of sales', 'Distribution costs', 'Administrative expenses', 'Finance costs']],
}, [
  [0, 'Продажи за вычетом возвратов покупателей', 'Xaridorlar qaytarishlari chiqarilgan sotuvlar', 'Sales less sales returns'],
  [1, 'Запасы на начало года', 'Yil boshidagi zaxiralar', 'Opening inventory'],
  [2, 'Зарплата продавцов и комиссия', 'Sotuvchilar ish haqi va komissiya', 'Salespeople’s wages and commission'],
  [3, 'Аудиторские услуги', 'Auditorlik xizmatlari', 'Audit fees'],
  [4, 'Проценты по банковскому кредиту', 'Bank krediti bo‘yicha foizlar', 'Interest on a bank loan'],
  [2, 'Доставка товаров покупателям', 'Xaridorlarga tovar yetkazish', 'Delivering goods to customers'],
  [3, 'Зарплата директоров', 'Direktorlar ish haqi', 'Directors’ salaries'],
  [1, 'Доставка закупленных товаров на склад', 'Sotib olingan tovarlarni omborga yetkazish', 'Carriage on goods bought'],
  [2, 'Реклама', 'Reklama', 'Advertising'],
  [3, 'Амортизация компьютеров офиса', 'Ofis kompyuterlari amortizatsiyasi', 'Depreciation of office computers'],
  [4, 'Проценты по облигациям', 'Obligatsiyalar bo‘yicha foizlar', 'Loan note interest'],
  [1, 'Обесценение запасов до NRV', 'Zaxiralarni NRV gacha qadrsizlantirish', 'Writing inventory down to NRV'],
  [3, 'Изменение резерва под кредитные убытки (частый вариант)', 'Kredit zararlari zaxirasining o‘zgarishi (ko‘p uchraydigan variant)', 'Change in the receivables allowance (a common choice)'],
  [0, 'Выручка от оказанных услуг', 'Ko‘rsatilgan xizmatlardan tushum', 'Revenue from services provided'],
]);

/* ===================== ppe: more on non-current assets ===================== */
XB('ppe', '234', 'disposal entries', ST('Disposals'), {
  ru: ['Какая запись по счёту выбытия (disposal account) нужна?', ['Дт Disposal / Кт PPE cost', 'Дт Accumulated depreciation / Кт Disposal', 'Дт Bank / Кт Disposal', 'Дт Disposal / Кт P&L (прибыль)', 'Дт P&L (убыток) / Кт Disposal']],
  uz: ['Hisobdan chiqarish schyoti (disposal account) bo‘yicha qaysi yozuv kerak?', ['Dt Disposal / Kt PPE cost', 'Dt Accumulated depreciation / Kt Disposal', 'Dt Bank / Kt Disposal', 'Dt Disposal / Kt P&L (foyda)', 'Dt P&L (zarar) / Kt Disposal']],
  en: ['Which disposal account entry is needed?', ['Dr Disposal / Cr PPE cost', 'Dr Accumulated depreciation / Cr Disposal', 'Dr Bank / Cr Disposal', 'Dr Disposal / Cr P&L (profit)', 'Dr P&L (loss) / Cr Disposal']],
}, [
  [0, 'Списываем первоначальную стоимость проданного станка', 'Sotilgan stanokning boshlang‘ich qiymatini hisobdan chiqaramiz', 'Remove the original cost of the machine sold'],
  [1, 'Списываем накопленную амортизацию по проданному станку', 'Sotilgan stanok bo‘yicha jamg‘arilgan amortizatsiyani chiqaramiz', 'Remove the accumulated depreciation on the machine sold'],
  [2, 'Покупатель заплатил за старый станок', 'Xaridor eski stanok uchun to‘ladi', 'The buyer paid for the old machine'],
  [3, 'Выручка от продажи выше балансовой стоимости', 'Sotishdan tushum balans qiymatidan yuqori', 'Proceeds exceed the carrying amount'],
  [4, 'Выручка от продажи ниже балансовой стоимости', 'Sotishdan tushum balans qiymatidan past', 'Proceeds are below the carrying amount'],
  [4, 'Актив с NBV 500 выброшен, ничего за него не получили', 'NBV 500 bo‘lgan aktiv tashlab yuborildi, uning uchun hech narsa olinmadi', 'An asset with NBV of 500 was scrapped for nothing'],
  [3, 'Старый компьютер с NBV 0 продан за 150', 'NBV 0 bo‘lgan eski kompyuter 150 ga sotildi', 'An old computer with NBV of 0 was sold for 150'],
]);

XB('ppe', '234', 'IAS 16 terms', ST('Non-current assets'), {
  ru: ['Какой термин IAS 16 описан?', ['Себестоимость (cost)', 'Балансовая стоимость (carrying amount)', 'Остаточная стоимость (residual value)', 'Срок полезного использования (useful life)', 'Амортизируемая сумма (depreciable amount)']],
  uz: ['IAS 16 ning qaysi atamasi tasvirlangan?', ['Tannarx (cost)', 'Balans qiymati (carrying amount)', 'Qoldiq qiymat (residual value)', 'Foydali xizmat muddati (useful life)', 'Amortizatsiya qilinadigan summa (depreciable amount)']],
  en: ['Which IAS 16 term is described?', ['Cost', 'Carrying amount', 'Residual value', 'Useful life', 'Depreciable amount']],
}, [
  [0, 'Цена покупки плюс все затраты, чтобы привести актив в рабочее состояние', 'Xarid narxi va aktivni ishchi holatga keltirish uchun barcha xarajatlar', 'Purchase price plus all costs of getting the asset ready for use'],
  [1, 'Стоимость минус накопленная амортизация и обесценение', 'Qiymat minus jamg‘arilgan amortizatsiya va qadrsizlanish', 'Cost less accumulated depreciation and impairment'],
  [2, 'Сколько компания получит за актив в конце срока использования', 'Foydalanish muddati oxirida kompaniya aktiv uchun qancha oladi', 'What the company expects to get for the asset at the end of its use'],
  [3, 'Период, в течение которого компания будет пользоваться активом', 'Kompaniya aktivdan foydalanadigan davr', 'The period over which the company will use the asset'],
  [4, 'Стоимость минус остаточная стоимость', 'Qiymat minus qoldiq qiymat', 'Cost less residual value'],
  [1, 'Сумма, по которой актив показан в балансе', 'Aktiv balansda ko‘rsatiladigan summa', 'The amount at which the asset is shown in the SOFP'],
  [3, 'Может быть короче физического срока службы', 'Jismoniy xizmat muddatidan qisqaroq bo‘lishi mumkin', 'May be shorter than the asset’s physical life'],
  [4, 'Сумма, которую распределяют по годам через амортизацию', 'Amortizatsiya orqali yillarga taqsimlanadigan summa', 'The amount spread over the years by depreciation'],
]);

/* ===================== cash: more cash questions ===================== */
XB('cash', '234', 'cash or not', ST('Cash'), {
  ru: ['Это денежные средства или их эквиваленты (cash and cash equivalents)?', ['Да', 'Нет']],
  uz: ['Bu pul mablag‘lari yoki ularning ekvivalentlarimi (cash and cash equivalents)?', ['Ha', 'Yo‘q']],
  en: ['Is this cash or a cash equivalent?', ['Yes', 'No']],
}, [
  [0, 'Наличные в кассе', 'Kassadagi naqd pul', 'Cash in the till'],
  [0, 'Остаток на текущем банковском счёте', 'Joriy bank hisobidagi qoldiq', 'A current account balance'],
  [0, 'Депозит на 2 месяца с возможностью снять', 'Yechib olish mumkin bo‘lgan 2 oylik depozit', 'A 2-month deposit that can be withdrawn'],
  [1, 'Акции другой компании', 'Boshqa kompaniya aksiyalari', 'Shares in another company'],
  [1, 'Депозит на 2 года', '2 yillik depozit', 'A 2-year deposit'],
  [1, 'Дебиторская задолженность', 'Debitorlik qarzi', 'Trade receivables'],
  [0, 'Мелкая касса', 'Kichik kassa', 'Petty cash'],
  [1, 'Запасы товаров', 'Tovar zaxiralari', 'Inventory'],
  [0, 'Краткосрочные казначейские векселя на 60 дней', '60 kunlik qisqa muddatli g‘azna veksellari', '60-day treasury bills'],
  [1, 'Предоплата аренды', 'Ijara uchun oldindan to‘lov', 'Prepaid rent'],
]);

XB('cash', '234', 'cash book column', ST('Cash book'), {
  ru: ['В какой колонке трёхколоночной кассовой книги это записывают?', ['Колонка «Касса» (cash)', 'Колонка «Банк» (bank)', 'Колонка «Скидки» (discounts)']],
  uz: ['Bu uch ustunli kassa kitobining qaysi ustuniga yoziladi?', ['«Kassa» ustuni (cash)', '«Bank» ustuni (bank)', '«Chegirmalar» ustuni (discounts)']],
  en: ['Which column of a three-column cash book records this?', ['Cash column', 'Bank column', 'Discount column']],
}, [
  [0, 'Покупатель заплатил наличными в магазине', 'Xaridor do‘konda naqd to‘ladi', 'A customer paid in notes and coins in the shop'],
  [1, 'Перевод от покупателя на счёт', 'Xaridordan hisobga o‘tkazma', 'A transfer from a customer to the bank account'],
  [2, 'Скидка за раннюю оплату, которую мы получили', 'Biz olgan erta to‘lov chegirmasi', 'A settlement discount we received'],
  [1, 'Оплата поставщику переводом', 'Yetkazib beruvchiga o‘tkazma orqali to‘lov', 'Paying a supplier by transfer'],
  [0, 'Наличные из кассы потрачены на марки', 'Kassadagi naqd pul markalarga sarflandi', 'Cash from the till spent on stamps'],
  [2, 'Скидка за раннюю оплату, которую взял покупатель', 'Xaridor olgan erta to‘lov chegirmasi', 'A settlement discount taken by a customer'],
  [1, 'Банк списал комиссию', 'Bank komissiya yechdi', 'Bank charges deducted'],
  [0, 'Наличная выручка за день до сдачи в банк', 'Bankka topshirishdan oldingi kunlik naqd tushum', 'The day’s cash takings before banking'],
]);

/* ===================== cons: more on the consolidated SOFP ===================== */
XB('cons', '234', 'pre or post', ST('Consolidated SOFP'), {
  ru: ['Куда относится эта сумма при консолидации?', ['Чистые активы на дату покупки (расчёт goodwill)', 'Прибыль после покупки (в резервы группы и NCI)', 'Не участвует в консолидации']],
  uz: ['Konsolidatsiyada bu summa qayerga tegishli?', ['Sotib olish sanasidagi sof aktivlar (goodwill hisobi)', 'Sotib olingandan keyingi foyda (guruh zaxiralari va NCI ga)', 'Konsolidatsiyada ishtirok etmaydi']],
  en: ['Where does this amount belong on consolidation?', ['Net assets at acquisition (goodwill calculation)', 'Post-acquisition profit (group reserves and NCI)', 'Not part of the consolidation']],
}, [
  [0, 'Нераспределённая прибыль дочерней на дату покупки', 'Sotib olish sanasidagi sho‘baning taqsimlanmagan foydasi', 'The subsidiary’s retained earnings at the acquisition date'],
  [1, 'Прибыль дочерней, заработанная после покупки', 'Sho‘baning sotib olingandan keyingi topgan foydasi', 'Profit the subsidiary earned after acquisition'],
  [0, 'Акционерный капитал дочерней', 'Sho‘baning aksiyadorlik kapitali', 'The subsidiary’s share capital'],
  [0, 'Корректировка до справедливой стоимости земли дочерней на дату покупки', 'Sotib olish sanasida sho‘ba yerini adolatli qiymatga tuzatish', 'The fair value uplift on the subsidiary’s land at acquisition'],
  [1, 'Дополнительная амортизация по корректировке до справедливой стоимости', 'Adolatli qiymat tuzatmasi bo‘yicha qo‘shimcha amortizatsiya', 'Extra depreciation on a fair value adjustment'],
  [2, 'Личные сбережения директоров дочерней', 'Sho‘ba direktorlarining shaxsiy jamg‘armalari', 'The personal savings of the subsidiary’s directors'],
  [1, 'Нереализованная прибыль от продаж дочерней материнской', 'Sho‘baning onaga sotuvlaridan amalga oshmagan foyda', 'Unrealised profit on the subsidiary’s sales to the parent'],
  [0, 'Эмиссионный доход дочерней на дату покупки', 'Sotib olish sanasidagi sho‘baning emissiya daromadi', 'The subsidiary’s share premium at acquisition'],
  [1, 'Обесценение goodwill после покупки', 'Sotib olingandan keyin goodwillning qadrsizlanishi', 'Goodwill impairment after acquisition'],
  [2, 'Будущие планы дочерней на следующий год', 'Sho‘baning kelgusi yilga rejalari', 'The subsidiary’s plans for next year'],
]);

XB('cons', '234', 'NCI', ST('Consolidated SOFP'), {
  ru: ['Как это влияет на неконтролирующую долю (NCI) в балансе?', ['Увеличивает NCI', 'Уменьшает NCI', 'Не влияет на NCI']],
  uz: ['Bu balansdagi nazorat qilinmaydigan ulushga (NCI) qanday ta’sir qiladi?', ['NCI ni oshiradi', 'NCI ni kamaytiradi', 'NCI ga ta’sir qilmaydi']],
  en: ['How does this affect non-controlling interest (NCI) in the SOFP?', ['Increases NCI', 'Reduces NCI', 'No effect on NCI']],
}, [
  [0, 'Дочерняя заработала прибыль после покупки', 'Sho‘ba sotib olingandan keyin foyda topdi', 'The subsidiary made profits after acquisition'],
  [1, 'Обесценение goodwill при NCI по справедливой стоимости', 'NCI adolatli qiymatda bo‘lganda goodwillning qadrsizlanishi', 'Goodwill impairment when NCI is at fair value'],
  [2, 'Обесценение goodwill при NCI по доле в чистых активах', 'NCI sof aktivlardagi ulush bo‘yicha bo‘lganda goodwillning qadrsizlanishi', 'Goodwill impairment when NCI is at its share of net assets'],
  [1, 'Нереализованная прибыль, когда продавец — дочерняя', 'Sotuvchi sho‘ba bo‘lganda amalga oshmagan foyda', 'Unrealised profit when the subsidiary is the seller'],
  [2, 'Нереализованная прибыль, когда продавец — материнская', 'Sotuvchi ona kompaniya bo‘lganda amalga oshmagan foyda', 'Unrealised profit when the parent is the seller'],
  [1, 'Дочерняя понесла убыток после покупки', 'Sho‘ba sotib olingandan keyin zarar ko‘rdi', 'The subsidiary made a loss after acquisition'],
  [2, 'Материнская заработала прибыль', 'Ona kompaniya foyda topdi', 'The parent made a profit'],
  [1, 'Доп. амортизация по корректировке до справедливой стоимости в дочерней', 'Sho‘badagi adolatli qiymat tuzatmasi bo‘yicha qo‘shimcha amortizatsiya', 'Extra depreciation on a fair value adjustment in the subsidiary'],
]);

extEnd();
