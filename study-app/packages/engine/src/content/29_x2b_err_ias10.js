// Pack x2, second pass: more questions for err and ias10, in Russian, Uzbek (Latin) and English.
'use strict';
import { XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== err: profit effect of errors ===================== */
XB('err', '234', 'profit effect', ST('Errors'), {
  ru: ['Как исправление этой ошибки изменит прибыль?', ['Прибыль вырастет', 'Прибыль уменьшится', 'Прибыль не изменится']],
  uz: ['Bu xatoni tuzatish foydani qanday o‘zgartiradi?', ['Foyda oshadi', 'Foyda kamayadi', 'Foyda o‘zgarmaydi']],
  en: ['How will correcting this error change profit?', ['Profit increases', 'Profit decreases', 'No change in profit']],
}, [
  [0, 'Покупку оборудования записали как расходы на ремонт', 'Uskuna xaridi ta’mir xarajati deb yozilgan', 'Equipment bought was recorded as repairs'],
  [1, 'Ремонт капитализировали в стоимость здания', 'Ta’mir bino qiymatiga kapitallashtirilgan', 'Repairs were capitalised to buildings'],
  [2, 'Оплату поставщику разнесли на счёт другого поставщика', 'Yetkazib beruvchiga to‘lov boshqa yetkazib beruvchi hisobiga yozilgan', 'A supplier payment was posted to another supplier’s account'],
  [1, 'Продажу в кредит записали дважды', 'Nasiyaga sotuv ikki marta yozilgan', 'A credit sale was recorded twice'],
  [0, 'Возврат товара поставщику не записали', 'Yetkazib beruvchiga tovar qaytarish yozilmagan', 'A return of goods to a supplier was not recorded'],
  [1, 'Не начислили амортизацию за год', 'Yillik amortizatsiya hisoblanmagan', 'Depreciation for the year was not charged'],
  [0, 'Изъятия владельца записали как зарплату', 'Egasining olgan mablag‘i ish haqi deb yozilgan', 'Owner’s drawings were recorded as wages'],
  [2, 'Погашение кредита записали на счёт кредиторов вместо кредита', 'Kredit qaytarilishi kredit o‘rniga kreditorlar schyotiga yozilgan', 'A loan repayment was posted to payables instead of the loan'],
  [1, 'Безнадёжный долг не списан', 'Umidsiz qarz hisobdan chiqarilmagan', 'An irrecoverable debt was not written off'],
  [0, 'Предоплату страховки целиком отнесли в расходы', 'Sug‘urta prepaymenti to‘liq xarajatga o‘tkazilgan', 'An insurance prepayment was fully expensed'],
  [1, 'Начисление процентов по кредиту пропущено', 'Kredit foizlarini hisoblash tushirib qoldirilgan', 'An accrual for loan interest was missed'],
  [2, 'Оплату от клиента разнесли на счёт другого клиента', 'Mijozdan to‘lov boshqa mijoz hisobiga yozilgan', 'A customer receipt was posted to another customer’s account'],
  [0, 'Конечные запасы занижены при подсчёте', 'Yakuniy zaxiralar sanashda kam ko‘rsatilgan', 'Closing inventory was undercounted'],
  [1, 'Доход будущих периодов целиком отнесли в выручку', 'Kelgusi davr daromadi to‘liq tushumga o‘tkazilgan', 'Deferred income was all taken to revenue'],
  [2, 'Покупку фургона записали на счёт «Оборудование» вместо «Транспорт»', 'Furgon xaridi «Transport» o‘rniga «Uskunalar» schyotiga yozilgan', 'A van was recorded in equipment instead of motor vehicles'],
  [0, 'Полученные проценты по депозиту не записаны', 'Depozit bo‘yicha olingan foizlar yozilmagan', 'Deposit interest received was not recorded'],
  [1, 'Закупку товаров для перепродажи не записали', 'Qayta sotish uchun tovar xaridi yozilmagan', 'A purchase of goods for resale was not recorded'],
  [0, 'Капитальный взнос владельца записали как расход', 'Egasining kapital badali xarajat deb yozilgan', 'Capital introduced was recorded as an expense'],
]);

XB('err', '234', 'suspense correction', ST('Suspense accounts'), {
  ru: ['С какой стороны счёта suspense будет исправляющая запись?', ['Дт Suspense', 'Кт Suspense', 'Suspense не участвует']],
  uz: ['Tuzatuvchi yozuv suspense schyotining qaysi tomonida bo‘ladi?', ['Dt Suspense', 'Kt Suspense', 'Suspense ishtirok etmaydi']],
  en: ['On which side of suspense is the correcting entry?', ['Dr Suspense', 'Cr Suspense', 'Suspense is not involved']],
}, [
  [0, 'Выручку записали по кредиту на 100 меньше, чем дебиторов', 'Tushum kreditda debitorlardan 100 kam yozilgan', 'Sales were credited 100 less than receivables were debited'],
  [1, 'Расход на аренду не попал на счёт аренды, банк кредитован верно', 'Ijara xarajati ijara schyotiga tushmagan, bank to‘g‘ri kreditlangan', 'Rent was not posted to the rent account; bank was credited correctly'],
  [2, 'Продажу забыли записать полностью', 'Sotuv to‘liq yozilmay qolgan', 'A sale was omitted entirely'],
  [0, 'Оплату поставщику записали по дебету кредиторов дважды, а банк — один раз', 'Yetkazib beruvchiga to‘lov kreditorlar debetida ikki marta, bankda bir marta yozilgan', 'A supplier payment was debited to payables twice and credited to bank once'],
  [1, 'Выручку записали по кредиту, а дебиторов по дебету не записали', 'Tushum kreditda yozilgan, debitorlar esa debetda yozilmagan', 'Sales were credited but receivables were not debited'],
  [2, 'Две ошибки по 50 в разных счетах взаимно погасились', 'Turli schyotlardagi 50 dan ikki xato bir-birini qoplagan', 'Two errors of 50 in different accounts cancelled out'],
  [0, 'Полученные проценты 200 записали только по дебету банка', 'Olingan 200 foiz faqat bank debetida yozilgan', 'Interest received of 200 was debited to bank only'],
  [1, 'Оплату зарплаты 900 записали только по кредиту банка', '900 ish haqi to‘lovi faqat bank kreditida yozilgan', 'Wages of 900 were credited to bank only'],
  [2, 'Ошибка отнесения: расход записан на другой счёт расходов', 'Noto‘g‘ri schyotga yozish: xarajat boshqa xarajat schyotiga yozilgan', 'An error of commission between two expense accounts'],
  [0, 'Сальдо кредиторов в TB занижено на 300', 'TB da kreditorlar saldosi 300 ga kam', 'The payables balance in the TB is 300 too low'],
  [1, 'Сальдо дебиторов в TB занижено на 300', 'TB da debitorlar saldosi 300 ga kam', 'The receivables balance in the TB is 300 too low'],
  [2, 'Счёт-фактуру на 450 записали как 540 в day book', '450 lik hisob-faktura day bookda 540 deb yozilgan', 'An invoice for 450 was entered as 540 in the day book'],
]);

/* ===================== ias10: more events ===================== */
XB('ias10', '234', 'more events', ST('Events after the reporting period'), {
  ru: ['Год закончился 31 декабря, отчётность утверждают 20 марта. Как учитывать событие?', ['Корректирующее', 'Некорректирующее (раскрыть, если существенно)', 'Вне периода IAS 10']],
  uz: ['Yil 31 dekabrda tugadi, hisobot 20 martda tasdiqlanadi. Voqea qanday hisobga olinadi?', ['Tuzatuvchi', 'Tuzatmaydigan (muhim bo‘lsa oshkor qilinadi)', 'IAS 10 davridan tashqari']],
  en: ['The year ended 31 December; the statements are approved on 20 March. How is the event treated?', ['Adjusting', 'Non-adjusting (disclose if material)', 'Outside the IAS 10 period']],
}, [
  [0, '15 января получен акт оценки: здание обесценилось ещё на 31 декабря', '15 yanvarda baholash dalolatnomasi olindi: bino 31 dekabrdayoq qadrsizlangan', 'A valuation received on 15 January shows a building was impaired at 31 December'],
  [1, '10 февраля началась крупная забастовка', '10 fevralda yirik ish tashlash boshlandi', 'A major strike began on 10 February'],
  [0, 'В январе выяснилось, что подсчёт запасов на 31 декабря был с ошибкой', 'Yanvarda 31 dekabrdagi zaxira sanog‘i xato bo‘lgani ma’lum bo‘ldi', 'In January the 31 December inventory count was found to be wrong'],
  [1, 'В феврале решено закрыть одно подразделение', 'Fevralda bitta bo‘linmani yopishga qaror qilindi', 'In February it was decided to close a division'],
  [2, 'Наводнение 2 апреля разрушило склад', '2 aprelda suv toshqini omborni vayron qildi', 'A flood on 2 April destroyed the warehouse'],
  [0, 'В феврале определён размер бонусов сотрудникам за прошлый год', 'Fevralda xodimlarning o‘tgan yil uchun bonuslari miqdori belgilandi', 'In February staff bonuses for last year were finalised'],
  [1, 'В марте взят крупный банковский кредит', 'Martda katta bank krediti olindi', 'A large bank loan was taken out in March'],
  [0, 'Покупатель, должный на 31 декабря, в феврале оплатил только половину по решению суда о банкротстве', '31 dekabrda qarzdor xaridor fevralda bankrotlik sudi qarori bilan faqat yarmini to‘ladi', 'A customer owing at 31 December paid only half in February under a bankruptcy ruling'],
  [1, 'Пожар на заводе 5 января', '5 yanvarda zavodda yong‘in', 'A fire at the factory on 5 January'],
  [2, 'Решение суда в июне по иску, о котором не знали в марте', 'Martda ma’lum bo‘lmagan da’vo bo‘yicha iyundagi sud qarori', 'A June court ruling on a claim unknown in March'],
  [0, 'В феврале страховая компания определила сумму возмещения по аварии в ноябре', 'Fevralda sug‘urta kompaniyasi noyabrdagi avariya bo‘yicha qoplama summasini belgiladi', 'In February the insurer settled a claim for a November accident'],
  [1, 'В январе компания объявила о плане реструктуризации', 'Yanvarda kompaniya qayta tuzish rejasini e’lon qildi', 'In January the company announced a restructuring plan'],
  [1, 'Цена акций компании на бирже упала в феврале', 'Fevralda kompaniya aksiyalarining birjadagi narxi tushdi', 'The company’s share price fell in February'],
  [0, 'В январе обнаружено, что выручка декабря завышена из-за ошибки системы', 'Yanvarda dekabr tushumi tizim xatosi tufayli oshirib ko‘rsatilgani aniqlandi', 'In January December revenue was found overstated by a system error'],
  [1, 'Земля, купленная в феврале, обошлась дорого', 'Fevralda sotib olingan yer qimmatga tushdi', 'Land bought in February was expensive'],
  [0, 'Чек крупного клиента, полученный 30 декабря, вернулся неоплаченным в январе из-за его банкротства', '30 dekabrda olingan yirik mijoz cheki yanvarda uning bankrotligi tufayli to‘lanmay qaytdi', 'A major customer’s cheque received on 30 December bounced in January because of their insolvency'],
  [2, 'Новая модель продукта выпущена через год', 'Mahsulotning yangi modeli bir yildan keyin chiqarildi', 'A new product model launched a year later'],
  [1, 'Национализация части бизнеса в марте до утверждения', 'Tasdiqlashdan oldin martda biznesning bir qismi milliylashtirildi', 'Part of the business was nationalised in March before approval'],
]);

extEnd();
