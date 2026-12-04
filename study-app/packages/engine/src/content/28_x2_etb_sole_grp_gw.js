// Pack x2 (doubling): new questions for etb, sole, grp and gw, in Russian, Uzbek (Latin) and English.
'use strict';
import { X, XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== etb: from trial balance to financial statements ===================== */
XB('etb', '123', 'year-end adjustment', ST('Preparing financial statements'), {
  ru: ['Какая корректировка на конец года нужна?', ['Дт Расход / Кт Accruals', 'Дт Prepayments / Кт Расход', 'Дт Inventory (SOFP) / Кт Cost of sales', 'Дт Depreciation expense / Кт Accumulated depreciation', 'Дт Irrecoverable debts / Кт Receivables', 'Дт Tax expense / Кт Tax payable']],
  uz: ['Yil oxirida qaysi tuzatish kerak?', ['Dt Xarajat / Kt Accruals', 'Dt Prepayments / Kt Xarajat', 'Dt Inventory (SOFP) / Kt Cost of sales', 'Dt Depreciation expense / Kt Accumulated depreciation', 'Dt Irrecoverable debts / Kt Receivables', 'Dt Tax expense / Kt Tax payable']],
  en: ['Which year-end adjustment is needed?', ['Dr Expense / Cr Accruals', 'Dr Prepayments / Cr Expense', 'Dr Inventory (SOFP) / Cr Cost of sales', 'Dr Depreciation expense / Cr Accumulated depreciation', 'Dr Irrecoverable debts / Cr Receivables', 'Dr Tax expense / Cr Tax payable']],
}, [
  [0, 'Счёт за газ за последний месяц ещё не получен', 'Oxirgi oy uchun gaz hisobi hali olinmagan', 'The gas bill for the last month has not arrived'],
  [1, 'В TB аренда включает оплату за первый квартал следующего года', 'TB dagi ijara kelgusi yilning birinchi choragi to‘lovini ham o‘z ichiga oladi', 'Rent in the TB includes the first quarter of next year'],
  [2, 'Инвентаризация на 31 декабря показала товары на 18,000', '31 dekabrdagi inventarizatsiya 18,000 lik tovar ko‘rsatdi', 'The count at 31 December found goods worth 18,000'],
  [3, 'Оборудование служит 5 лет, амортизация за год ещё не начислена', 'Uskuna 5 yil xizmat qiladi, yillik amortizatsiya hali hisoblanmagan', 'Equipment lasts 5 years; this year’s depreciation is not yet charged'],
  [4, 'Клиент ликвидирован, его долг 1,500 не вернётся', 'Mijoz tugatildi, uning 1,500 qarzi qaytmaydi', 'A customer has been liquidated; the 1,500 owed is lost'],
  [5, 'Налог на прибыль за год оценён в 9,000', 'Yillik foyda solig‘i 9,000 deb baholandi', 'Income tax for the year is estimated at 9,000'],
  [0, 'Проценты по кредиту за декабрь не уплачены', 'Dekabr uchun kredit foizlari to‘lanmagan', 'December loan interest has not been paid'],
  [1, 'Страховка, оплаченная в июле на 12 месяцев', 'Iyulda 12 oyga to‘langan sug‘urta', 'Insurance paid in July for 12 months'],
  [3, 'Здания амортизируются 2% в год', 'Binolar yiliga 2% amortizatsiya qilinadi', 'Buildings are depreciated at 2% a year'],
  [0, 'Зарплата за последнюю неделю будет выплачена в январе', 'Oxirgi hafta ish haqi yanvarda to‘lanadi', 'Wages for the last week will be paid in January'],
  [5, 'Налог за этот год ещё не начислен', 'Bu yil uchun soliq hali hisoblanmagan', 'This year’s tax has not yet been provided for'],
  [4, 'Долг покупателя, сбежавшего за границу', 'Chet elga qochib ketgan xaridorning qarzi', 'A debt owed by a customer who has fled abroad'],
]);

X('etb', 'calculations', ST('Preparing financial statements'))
  .mcq('2',
    ['В TB расходы на аренду 13,000, из них 1,000 — предоплата. Начислить ещё электричество 600. Сколько аренды в P&L?', ['12,000', '13,000', '14,000', '12,600'], 'Электричество не влияет на аренду: 13,000 − 1,000 = 12,000.'],
    ['TB da ijara xarajati 13,000, shundan 1,000 — prepayment. Yana 600 elektr hisoblanishi kerak. P&L da qancha ijara?', ['12,000', '13,000', '14,000', '12,600'], 'Elektr ijaraga ta’sir qilmaydi: 13,000 − 1,000 = 12,000.'],
    ['Rent in the TB is 13,000, of which 1,000 is prepaid. Electricity of 600 must also be accrued. Rent in P&L?', ['12,000', '13,000', '14,000', '12,600'], 'Electricity does not affect rent: 13,000 − 1,000 = 12,000.'])
  .mcq('2',
    ['Запасы на начало 10,000, закупки 70,000, carriage inwards 2,000, запасы на конец 14,000. Себестоимость продаж?', ['68,000', '66,000', '70,000', '96,000'], '10,000 + 70,000 + 2,000 − 14,000 = 68,000.'],
    ['Boshidagi zaxira 10,000, xaridlar 70,000, carriage inwards 2,000, oxirgi zaxira 14,000. Sotish tannarxi?', ['68,000', '66,000', '70,000', '96,000'], '10,000 + 70,000 + 2,000 − 14,000 = 68,000.'],
    ['Opening inventory 10,000, purchases 70,000, carriage inwards 2,000, closing inventory 14,000. Cost of sales?', ['68,000', '66,000', '70,000', '96,000'], '10,000 + 70,000 + 2,000 − 14,000 = 68,000.'])
  .mcq('3',
    ['Прибыль по черновику 50,000. Забыли: амортизацию 6,000, начисление 1,000, предоплату 2,000 (расход завышен). Исправленная прибыль?', ['45,000', '41,000', '47,000', '55,000'], '50,000 − 6,000 − 1,000 + 2,000 = 45,000.'],
    ['Qoralama foyda 50,000. Unutilgan: amortizatsiya 6,000, hisoblash 1,000, prepayment 2,000 (xarajat oshib ketgan). Tuzatilgan foyda?', ['45,000', '41,000', '47,000', '55,000'], '50,000 − 6,000 − 1,000 + 2,000 = 45,000.'],
    ['Draft profit 50,000. Omitted: depreciation 6,000, an accrual 1,000, a prepayment 2,000 (expense overstated). Corrected profit?', ['45,000', '41,000', '47,000', '55,000'], '50,000 − 6,000 − 1,000 + 2,000 = 45,000.']);

/* ===================== sole: sole traders vs limited companies ===================== */
XB('sole', '123', 'which entity', ST('Sole traders and companies'), {
  ru: ['Для кого характерна эта статья отчётности?', ['Только индивидуальный предприниматель (sole trader)', 'Только компания с ограниченной ответственностью', 'И для того, и для другого']],
  uz: ['Hisobotning bu moddasi kim uchun xos?', ['Faqat yakka tadbirkor (sole trader)', 'Faqat mas’uliyati cheklangan kompaniya', 'Ikkalasi uchun ham']],
  en: ['Which type of business shows this item?', ['Only a sole trader', 'Only a limited company', 'Both']],
}, [
  [0, 'Изъятия владельца (drawings)', 'Egasining olgan mablag‘lari (drawings)', 'Drawings'],
  [1, 'Акционерный капитал', 'Aksiyadorlik kapitali', 'Share capital'],
  [2, 'Запасы и дебиторы', 'Zaxiralar va debitorlar', 'Inventory and receivables'],
  [1, 'Дивиденды акционерам', 'Aksiyadorlarga dividendlar', 'Dividends to shareholders'],
  [0, 'Счёт капитала владельца (capital account)', 'Egasining kapital schyoti (capital account)', 'The owner’s capital account'],
  [1, 'Налог на прибыль как расход в P&L', 'P&L da xarajat sifatida foyda solig‘i', 'Income tax as an expense in P&L'],
  [1, 'Эмиссионный доход', 'Emissiya daromadi', 'Share premium'],
  [2, 'Амортизация основных средств', 'Asosiy vositalar amortizatsiyasi', 'Depreciation of non-current assets'],
  [1, 'Облигации (loan notes), выпущенные инвесторам', 'Investorlarga chiqarilgan obligatsiyalar (loan notes)', 'Loan notes issued to investors'],
  [0, 'Капитал, внесённый владельцем в течение года', 'Egasi yil davomida kiritgan kapital', 'Capital introduced by the owner during the year'],
  [2, 'Начисленные расходы и предоплаты', 'Hisoblangan xarajatlar va oldindan to‘lovlar', 'Accruals and prepayments'],
  [1, 'Нераспределённая прибыль (retained earnings)', 'Taqsimlanmagan foyda (retained earnings)', 'Retained earnings'],
]);

X('sole', 'comparison', ST('Sole traders and companies'))
  .mcq('1',
    ['Главное отличие ответственности владельцев?', ['У акционеров ответственность ограничена вложенным капиталом, у ИП — нет', 'У ИП ответственность ограничена', 'Ни у кого ответственность не ограничена', 'Акционеры отвечают за долги компании всем имуществом'], 'Limited liability — ключевое преимущество компании.'],
    ['Egalar javobgarligidagi asosiy farq?', ['Aksiyadorlar javobgarligi kiritilgan kapital bilan cheklangan, yakka tadbirkorniki — yo‘q', 'Yakka tadbirkor javobgarligi cheklangan', 'Hech kimning javobgarligi cheklanmagan', 'Aksiyadorlar kompaniya qarzlari uchun butun mol-mulki bilan javob beradi'], 'Limited liability — kompaniyaning asosiy afzalligi.'],
    ['What is the key difference in the owners’ liability?', ['Shareholders’ liability is limited to their investment; a sole trader’s is not', 'A sole trader has limited liability', 'Nobody has limited liability', 'Shareholders are liable for company debts with all their assets'], 'Limited liability is the main advantage of a company.'])
  .mcq('2',
    ['ИП: капитал на начало 25,000, прибыль 18,000, изъятия 12,000. Капитал на конец?', ['31,000', '43,000', '19,000', '37,000'], '25,000 + 18,000 − 12,000 = 31,000.'],
    ['Yakka tadbirkor: boshidagi kapital 25,000, foyda 18,000, olingan mablag‘lar 12,000. Oxiridagi kapital?', ['31,000', '43,000', '19,000', '37,000'], '25,000 + 18,000 − 12,000 = 31,000.'],
    ['Sole trader: opening capital 25,000, profit 18,000, drawings 12,000. Closing capital?', ['31,000', '43,000', '19,000', '37,000'], '25,000 + 18,000 − 12,000 = 31,000.'])
  .tf('2', true,
    ['Налог на прибыль ИП обычно не показывают как расход бизнеса: это личный налог владельца.', 'Если бизнес платит налог владельца, это изъятия.'],
    ['Yakka tadbirkorning foyda solig‘i odatda biznes xarajati sifatida ko‘rsatilmaydi: bu egasining shaxsiy solig‘i.', 'Agar biznes egasining solig‘ini to‘lasa, bu drawings hisoblanadi.'],
    ['A sole trader’s income tax is usually not a business expense: it is the owner’s personal tax.', 'If the business pays it, it is treated as drawings.']);

/* ===================== grp: group concepts ===================== */
XB('grp', '123', 'relationship', ST('Group accounts'), {
  ru: ['Какие это отношения с инвестором?', ['Дочерняя компания (контроль)', 'Ассоциированная компания (значительное влияние)', 'Простая инвестиция']],
  uz: ['Bu investor bilan qanday munosabat?', ['Sho‘ba kompaniya (nazorat)', 'Assotsiatsiyalangan kompaniya (sezilarli ta’sir)', 'Oddiy investitsiya']],
  en: ['What is the relationship with the investor?', ['Subsidiary (control)', 'Associate (significant influence)', 'Simple investment']],
}, [
  [0, 'Владение 60% голосующих акций', 'Ovoz beruvchi aksiyalarning 60% ga egalik', 'Holding 60% of the voting shares'],
  [1, 'Владение 30% акций и одно место в совете директоров', 'Aksiyalarning 30% ga egalik va direktorlar kengashida bitta o‘rin', 'Holding 30% of the shares and one board seat'],
  [2, 'Владение 5% акций без участия в управлении', 'Boshqaruvda ishtiroksiz aksiyalarning 5% ga egalik', 'Holding 5% of the shares with no say in management'],
  [0, 'Владение 45%, но по договору право назначать большинство совета', '45% egalik, lekin shartnoma bo‘yicha kengash ko‘pchiligini tayinlash huquqi', 'Holding 45% but with the right to appoint most of the board'],
  [1, 'Владение 25% и участие в принятии решений о политике', '25% egalik va siyosat bo‘yicha qarorlarda ishtirok', 'Holding 25% and taking part in policy decisions'],
  [2, 'Владение 12% акций ради дивидендов', 'Dividend uchun aksiyalarning 12% ga egalik', 'Holding 12% of the shares for the dividends'],
  [0, 'Владение 100% акций', 'Aksiyalarning 100% ga egalik', 'Holding 100% of the shares'],
  [1, 'Владение 40%, остальные 60% у одного другого акционера, который контролирует', '40% egalik, qolgan 60% nazorat qiladigan boshqa bitta aksiyadorda', 'Holding 40% while one other shareholder holds 60% and controls'],
  [0, 'Владение 51% голосующих акций', 'Ovoz beruvchi aksiyalarning 51% ga egalik', 'Holding 51% of the voting shares'],
  [2, 'Владение 15% привилегированных акций без права голоса', 'Ovoz huquqisiz imtiyozli aksiyalarning 15% ga egalik', 'Holding 15% of the non-voting preference shares'],
]);

XB('grp', '23', 'method', ST('Group accounts'), {
  ru: ['Какой метод учёта применяют в консолидированной отчётности?', ['Полная консолидация', 'Метод долевого участия (equity method)', 'Учёт как финансовой инвестиции']],
  uz: ['Konsolidatsiyalangan hisobotda qaysi hisob usuli qo‘llanadi?', ['To‘liq konsolidatsiya', 'Ulushli ishtirok usuli (equity method)', 'Moliyaviy investitsiya sifatida hisobga olish']],
  en: ['Which accounting method is used in the consolidated statements?', ['Full consolidation', 'Equity method', 'Accounted for as a financial investment']],
}, [
  [0, 'Компания, которую инвестор контролирует', 'Investor nazorat qiladigan kompaniya', 'A company the investor controls'],
  [1, 'Компания, на которую у инвестора значительное влияние', 'Investor sezilarli ta’sirga ega bo‘lgan kompaniya', 'A company over which the investor has significant influence'],
  [2, 'Небольшой пакет акций без влияния', 'Ta’sirsiz kichik aksiyalar paketi', 'A small shareholding without influence'],
  [0, 'Построчно складываем все активы и обязательства', 'Barcha aktiv va majburiyatlarni qatorma-qator qo‘shamiz', 'All assets and liabilities are added line by line'],
  [1, 'Инвестиция = стоимость + доля в прибыли после покупки − дивиденды', 'Investitsiya = qiymat + sotib olingandan keyingi foydadagi ulush − dividendlar', 'Investment = cost + share of post-acquisition profit − dividends'],
  [0, 'Показываем неконтролирующую долю (NCI)', 'Nazorat qilinmaydigan ulushni (NCI) ko‘rsatamiz', 'Non-controlling interest is shown'],
  [1, 'В балансе одна строка «Инвестиции в ассоциированные компании»', 'Balansda bitta qator «Assotsiatsiyalangan kompaniyalarga investitsiyalar»', 'One line in the SOFP: “Investment in associates”'],
]);

X('grp', 'concepts', ST('Group accounts'))
  .mcq('1',
    ['Что такое контроль по IFRS 10?', ['Власть над объектом, право на переменную отдачу и способность влиять на неё через власть', 'Владение хотя бы 20% акций', 'Место в совете директоров', 'Право на дивиденды'], 'Три элемента: power, exposure to variable returns, ability to use power to affect returns.'],
    ['IFRS 10 bo‘yicha nazorat nima?', ['Ob’ekt ustidan hokimiyat, o‘zgaruvchan daromadga huquq va hokimiyat orqali unga ta’sir qilish qobiliyati', 'Kamida 20% aksiyaga egalik', 'Direktorlar kengashidagi o‘rin', 'Dividend olish huquqi'], 'Uch element: power, exposure to variable returns, ability to use power to affect returns.'],
    ['What is control under IFRS 10?', ['Power over the investee, exposure to variable returns and the ability to use power to affect those returns', 'Owning at least 20% of the shares', 'A seat on the board', 'A right to dividends'], 'Three elements: power, exposure to variable returns and the ability to use power to affect returns.'])
  .tf('2', true,
    ['Значительное влияние обычно предполагают при владении от 20% до 50% голосующих акций.', 'Это опровержимое предположение (IAS 28).'],
    ['Sezilarli ta’sir odatda ovoz beruvchi aksiyalarning 20% dan 50% gacha egalikda taxmin qilinadi.', 'Bu rad etiladigan taxmin (IAS 28).'],
    ['Significant influence is usually presumed with 20% to 50% of the voting shares.', 'It is a rebuttable presumption (IAS 28).']);

/* ===================== gw: goodwill and fair value adjustments ===================== */
XB('gw', '123', 'goodwill effect', ST('Goodwill'), {
  ru: ['Как это влияет на goodwill при покупке дочерней?', ['Увеличивает goodwill', 'Уменьшает goodwill', 'Не влияет на goodwill']],
  uz: ['Bu sho‘ba sotib olishdagi goodwillga qanday ta’sir qiladi?', ['Goodwillni oshiradi', 'Goodwillni kamaytiradi', 'Goodwillga ta’sir qilmaydi']],
  en: ['How does this affect goodwill on acquiring a subsidiary?', ['Increases goodwill', 'Reduces goodwill', 'No effect on goodwill']],
}, [
  [0, 'Материнская заплатила за акции больше', 'Ona kompaniya aksiyalar uchun ko‘proq to‘ladi', 'The parent paid more for the shares'],
  [1, 'Справедливая стоимость земли дочерней выше балансовой', 'Sho‘ba yerining adolatli qiymati balans qiymatidan yuqori', 'The fair value of the subsidiary’s land is above its carrying amount'],
  [0, 'Отложенное вознаграждение продавцу (deferred consideration)', 'Sotuvchiga kechiktirilgan to‘lov (deferred consideration)', 'Deferred consideration payable to the seller'],
  [2, 'Прибыль дочерней после даты покупки', 'Sotib olingan sanadan keyingi sho‘ba foydasi', 'The subsidiary’s profit after acquisition'],
  [1, 'Нераспределённая прибыль дочерней на дату покупки выше', 'Sotib olingan sanadagi sho‘baning taqsimlanmagan foydasi yuqoriroq', 'Higher retained earnings of the subsidiary at acquisition'],
  [0, 'NCI оценён по справедливой стоимости, а не по доле в чистых активах', 'NCI sof aktivlardagi ulush emas, adolatli qiymat bo‘yicha baholangan', 'NCI is measured at fair value rather than its share of net assets'],
  [2, 'Юридические расходы на сделку (относятся в P&L)', 'Bitim bo‘yicha yuridik xarajatlar (P&L ga o‘tadi)', 'Legal costs of the deal (expensed to P&L)'],
  [0, 'Справедливая стоимость запасов дочерней ниже балансовой', 'Sho‘ba zaxiralarining adolatli qiymati balans qiymatidan past', 'The fair value of the subsidiary’s inventory is below its carrying amount'],
  [1, 'Выявлен непризнанный ранее нематериальный актив дочерней', 'Sho‘baning avval tan olinmagan nomoddiy aktivi aniqlandi', 'A previously unrecognised intangible asset of the subsidiary is identified'],
  [2, 'Дивиденды, выплаченные дочерней после покупки', 'Sotib olingandan keyin sho‘ba to‘lagan dividendlar', 'Dividends paid by the subsidiary after acquisition'],
]);

X('gw', 'calculations', ST('Goodwill'))
  .mcq('2',
    ['Заплачено 500,000 за 80%. NCI по справедливой стоимости 110,000. Чистые активы дочерней по справедливой стоимости 520,000. Goodwill?', ['90,000', '84,000', '-20,000', '110,000'], '500,000 + 110,000 − 520,000 = 90,000.'],
    ['80% uchun 500,000 to‘langan. NCI adolatli qiymatda 110,000. Sho‘baning adolatli qiymatdagi sof aktivlari 520,000. Goodwill?', ['90,000', '84,000', '-20,000', '110,000'], '500,000 + 110,000 − 520,000 = 90,000.'],
    ['500,000 paid for 80%. NCI at fair value 110,000. Subsidiary’s net assets at fair value 520,000. Goodwill?', ['90,000', '84,000', '-20,000', '110,000'], '500,000 + 110,000 − 520,000 = 90,000.'])
  .mcq('3',
    ['Заплачено 300,000 за 75%. NCI по доле в чистых активах. Чистые активы по справедливой стоимости 360,000. Goodwill?', ['30,000', '60,000', '0', '90,000'], 'NCI = 25% × 360,000 = 90,000; 300,000 + 90,000 − 360,000 = 30,000.'],
    ['75% uchun 300,000 to‘langan. NCI sof aktivlardagi ulush bo‘yicha. Adolatli qiymatdagi sof aktivlar 360,000. Goodwill?', ['30,000', '60,000', '0', '90,000'], 'NCI = 25% × 360,000 = 90,000; 300,000 + 90,000 − 360,000 = 30,000.'],
    ['300,000 paid for 75%. NCI at its share of net assets. Net assets at fair value 360,000. Goodwill?', ['30,000', '60,000', '0', '90,000'], 'NCI = 25% × 360,000 = 90,000; 300,000 + 90,000 − 360,000 = 30,000.'])
  .tf('2', true,
    ['Goodwill не амортизируют, а ежегодно проверяют на обесценение.', 'По IFRS 3 и IAS 36 goodwill тестируют на обесценение не реже раза в год.'],
    ['Goodwill amortizatsiya qilinmaydi, har yili qadrsizlanishga tekshiriladi.', 'IFRS 3 va IAS 36 bo‘yicha goodwill kamida yiliga bir marta qadrsizlanishga tekshiriladi.'],
    ['Goodwill is not amortised; it is tested for impairment every year.', 'Under IFRS 3 and IAS 36 goodwill is tested for impairment at least annually.']);

extEnd();
