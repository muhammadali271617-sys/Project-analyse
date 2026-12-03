// Pack x2 (doubling): new questions for acc, rec, prov and cap, in Russian, Uzbek (Latin) and English.
'use strict';
import { X, XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== acc: accruals and prepayments ===================== */
XB('acc', '123', 'accrual or prepayment', ST('Accruals and prepayments'), {
  ru: ['Что возникает на конец года в этой ситуации?', ['Начисленный расход (accrual)', 'Предоплаченный расход (prepayment)', 'Начисленный доход (accrued income)', 'Доход будущих периодов (deferred income)']],
  uz: ['Bu vaziyatda yil oxirida nima yuzaga keladi?', ['Hisoblangan xarajat (accrual)', 'Oldindan to‘langan xarajat (prepayment)', 'Hisoblangan daromad (accrued income)', 'Kelgusi davr daromadi (deferred income)']],
  en: ['What arises at the year end in this situation?', ['Accrued expense (accrual)', 'Prepaid expense (prepayment)', 'Accrued income', 'Deferred income']],
}, [
  [0, 'Счёт за электричество за декабрь придёт только в январе', 'Dekabr uchun elektr hisobi faqat yanvarda keladi', 'The December electricity bill will arrive in January'],
  [1, 'В ноябре оплатили страховку на 12 месяцев вперёд', 'Noyabrda 12 oylik sug‘urta oldindan to‘landi', 'In November, insurance for the next 12 months was paid'],
  [2, 'Субарендатор не заплатил аренду за последний месяц года', 'Subijarachi yilning oxirgi oyi ijarasini to‘lamadi', 'A sub-tenant has not paid rent for the last month of the year'],
  [3, 'Клиент заплатил в декабре за подписку на весь следующий год', 'Mijoz dekabrda kelgusi yil uchun obunaga to‘ladi', 'A customer paid in December for next year’s subscription'],
  [0, 'Проценты по кредиту за последний квартал ещё не уплачены', 'Oxirgi chorak uchun kredit foizlari hali to‘lanmagan', 'Loan interest for the final quarter is unpaid'],
  [1, 'Аренда за январь–март оплачена в декабре', 'Yanvar–mart ijarasi dekabrda to‘landi', 'Rent for January to March was paid in December'],
  [2, 'Банк ещё не зачислил проценты по депозиту за декабрь', 'Bank dekabr uchun depozit foizlarini hali o‘tkazmagan', 'The bank has not yet credited December deposit interest'],
  [3, 'Получили аванс за услуги, которые окажем в следующем году', 'Kelgusi yilda ko‘rsatiladigan xizmatlar uchun avans olindi', 'Received an advance for services to be provided next year'],
  [0, 'Сотрудники отработали последнюю неделю, зарплату выплатят в январе', 'Xodimlar oxirgi haftani ishladi, ish haqi yanvarda to‘lanadi', 'Staff worked the last week; they will be paid in January'],
  [1, 'Годовая лицензия на программу оплачена с 1 октября', 'Dastur uchun yillik litsenziya 1 oktyabrdan to‘langan', 'An annual software licence was paid from 1 October'],
  [2, 'Комиссия за декабрь заработана, но счёт агенту ещё не выставлен', 'Dekabr komissiyasi topilgan, lekin agentga hisob hali yuborilmagan', 'December commission is earned but not yet invoiced'],
  [0, 'Аудит за этот год проведут и выставят счёт после конца года', 'Bu yilgi audit yil tugagandan keyin o‘tkaziladi va hisob yuboriladi', 'This year’s audit will be done and billed after the year end'],
]);

X('acc', 'calculations', ST('Accruals and prepayments'))
  .mcq('1',
    ['Год заканчивается 31 декабря. Страховка 2,400 за год оплачена 1 октября. Предоплата на конец года?', ['1,800', '600', '2,400', '0'], 'Оплачено 12 месяцев, использовано 3 (окт–дек): 2,400 × 9/12 = 1,800.'],
    ['Yil 31 dekabrda tugaydi. 2,400 lik yillik sug‘urta 1 oktyabrda to‘langan. Yil oxiridagi prepayment?', ['1,800', '600', '2,400', '0'], '12 oy to‘langan, 3 oy (okt–dek) ishlatilgan: 2,400 × 9/12 = 1,800.'],
    ['Year end 31 December. Insurance of 2,400 for a year was paid on 1 October. Prepayment at the year end?', ['1,800', '600', '2,400', '0'], '12 months paid, 3 used (Oct–Dec): 2,400 × 9/12 = 1,800.'])
  .mcq('2',
    ['Электричество: оплачено за год 3,100, на начало начислено 400, на конец начислено 600. Расход в P&L?', ['3,300', '3,100', '2,900', '4,100'], '3,100 − 400 + 600 = 3,300.'],
    ['Elektr: yil davomida 3,100 to‘langan, boshida 400 hisoblangan, oxirida 600 hisoblangan. P&L dagi xarajat?', ['3,300', '3,100', '2,900', '4,100'], '3,100 − 400 + 600 = 3,300.'],
    ['Electricity: 3,100 paid in the year, opening accrual 400, closing accrual 600. P&L expense?', ['3,300', '3,100', '2,900', '4,100'], '3,100 − 400 + 600 = 3,300.'])
  .mcq('2',
    ['Аренда: на начало предоплата 900, оплачено 4,800, на конец предоплата 1,200. Расход за год?', ['4,500', '4,800', '5,100', '6,900'], '900 + 4,800 − 1,200 = 4,500.'],
    ['Ijara: boshida prepayment 900, to‘langan 4,800, oxirida prepayment 1,200. Yillik xarajat?', ['4,500', '4,800', '5,100', '6,900'], '900 + 4,800 − 1,200 = 4,500.'],
    ['Rent: opening prepayment 900, paid 4,800, closing prepayment 1,200. Expense for the year?', ['4,500', '4,800', '5,100', '6,900'], '900 + 4,800 − 1,200 = 4,500.'])
  .mcq('3',
    ['Начисление 500 за телефон на конец года забыли сделать. Как это влияет?', ['Прибыль завышена на 500, обязательства занижены на 500', 'Прибыль занижена на 500, активы завышены на 500', 'Прибыль завышена на 500, активы занижены на 500', 'Не влияет'], 'Расход не признан, поэтому прибыль выше, а начисленное обязательство не показано.'],
    ['Yil oxirida telefon uchun 500 hisoblash unutilgan. Ta’siri qanday?', ['Foyda 500 ga oshib ketgan, majburiyatlar 500 ga kam', 'Foyda 500 ga kam, aktivlar 500 ga ko‘p', 'Foyda 500 ga ko‘p, aktivlar 500 ga kam', 'Ta’sir qilmaydi'], 'Xarajat tan olinmagan, shuning uchun foyda yuqori va hisoblangan majburiyat ko‘rsatilmagan.'],
    ['A 500 telephone accrual was missed at the year end. The effect?', ['Profit overstated by 500, liabilities understated by 500', 'Profit understated by 500, assets overstated by 500', 'Profit overstated by 500, assets understated by 500', 'No effect'], 'The expense was not recognised, so profit is too high and the accrued liability is missing.'])
  .mcq('1',
    ['Какая проводка у предоплаты аренды 600 на конец года?', ['Дт Prepayments 600 / Кт Rent expense 600', 'Дт Rent expense 600 / Кт Prepayments 600', 'Дт Rent expense 600 / Кт Accruals 600', 'Дт Accruals 600 / Кт Rent expense 600'], 'Предоплата — актив; расход этого года уменьшается.'],
    ['Yil oxirida 600 lik ijara prepaymenti uchun qaysi provodka?', ['Dt Prepayments 600 / Kt Rent expense 600', 'Dt Rent expense 600 / Kt Prepayments 600', 'Dt Rent expense 600 / Kt Accruals 600', 'Dt Accruals 600 / Kt Rent expense 600'], 'Prepayment — aktiv; bu yilgi xarajat kamayadi.'],
    ['What is the entry for a rent prepayment of 600 at the year end?', ['Dr Prepayments 600 / Cr Rent expense 600', 'Dr Rent expense 600 / Cr Prepayments 600', 'Dr Rent expense 600 / Cr Accruals 600', 'Dr Accruals 600 / Cr Rent expense 600'], 'A prepayment is an asset; this year’s expense goes down.'])
  .tf('1', true,
    ['Начисления и предоплаты нужны, чтобы соблюсти принцип начисления (accruals basis).', 'Доходы и расходы признаются в том периоде, к которому относятся, а не когда движутся деньги.'],
    ['Hisoblash va oldindan to‘lovlar hisoblash tamoyiliga (accruals basis) rioya qilish uchun kerak.', 'Daromad va xarajatlar pul harakatlanganda emas, tegishli davrda tan olinadi.'],
    ['Accruals and prepayments are needed to apply the accruals basis.', 'Income and expenses belong to the period they relate to, not to when cash moves.'])
  .tf('2', false,
    ['Доход будущих периодов (deferred income) показывают в балансе как актив.', 'Деньги получены, а обязанность оказать услугу осталась: это обязательство.'],
    ['Kelgusi davr daromadi (deferred income) balansda aktiv sifatida ko‘rsatiladi.', 'Pul olingan, xizmat ko‘rsatish majburiyati qolgan: bu majburiyat.'],
    ['Deferred income is shown as an asset in the statement of financial position.', 'Cash has been received and the duty to perform remains: it is a liability.']);

/* ===================== rec: irrecoverable debts and allowances ===================== */
XB('rec', '123', 'entries', ST('Receivables'), {
  ru: ['Какая проводка нужна в этой ситуации?', ['Дт Irrecoverable debts expense / Кт Receivables', 'Дт Bank / Кт Irrecoverable debts expense', 'Дт Allowance expense / Кт Allowance (увеличение)', 'Дт Allowance / Кт Allowance expense (уменьшение)']],
  uz: ['Bu vaziyatda qaysi provodka kerak?', ['Dt Irrecoverable debts expense / Kt Receivables', 'Dt Bank / Kt Irrecoverable debts expense', 'Dt Allowance expense / Kt Allowance (oshirish)', 'Dt Allowance / Kt Allowance expense (kamaytirish)']],
  en: ['Which entry is needed in this situation?', ['Dr Irrecoverable debts expense / Cr Receivables', 'Dr Bank / Cr Irrecoverable debts expense', 'Dr Allowance expense / Cr Allowance (increase)', 'Dr Allowance / Cr Allowance expense (decrease)']],
}, [
  [0, 'Покупатель обанкротился, его долг точно не вернётся', 'Xaridor bankrot bo‘ldi, uning qarzi aniq qaytmaydi', 'A customer is bankrupt and the debt will not be recovered'],
  [1, 'Неожиданно пришли деньги по долгу, списанному в прошлом году', 'O‘tgan yili hisobdan chiqarilgan qarz bo‘yicha kutilmaganda pul keldi', 'Cash arrived on a debt written off last year'],
  [2, 'Ожидаемые кредитные убытки выросли с 1,000 до 1,600', 'Kutilayotgan kredit zararlari 1,000 dan 1,600 ga oshdi', 'Expected credit losses rose from 1,000 to 1,600'],
  [3, 'Резерв нужно снизить с 2,500 до 2,000', 'Zaxirani 2,500 dan 2,000 ga kamaytirish kerak', 'The allowance must fall from 2,500 to 2,000'],
  [0, 'Клиент исчез, найти его невозможно', 'Mijoz g‘oyib bo‘ldi, uni topib bo‘lmaydi', 'A customer has disappeared and cannot be traced'],
  [2, 'Впервые создают резерв 3% от дебиторов', 'Birinchi marta debitorlarning 3% miqdorida zaxira yaratiladi', 'An allowance of 3% of receivables is set up for the first time'],
  [3, 'Дебиторы уменьшились, процент резерва прежний', 'Debitorlar kamaydi, zaxira foizi o‘zgarmadi', 'Receivables fell and the allowance rate is unchanged'],
  [0, 'Суд подтвердил, что долг взыскать нельзя', 'Sud qarzni undirib bo‘lmasligini tasdiqladi', 'A court confirmed the debt cannot be collected'],
]);

X('rec', 'calculations', ST('Receivables'))
  .mcq('2',
    ['Дебиторы 50,000, из них 2,000 списать. Резерв 4% от остатка, прежний резерв 1,500. Расход на резерв в P&L?', ['420', '1,920', '500', '2,420'], 'Новый резерв = 48,000 × 4% = 1,920; изменение = 1,920 − 1,500 = 420.'],
    ['Debitorlar 50,000, shundan 2,000 hisobdan chiqariladi. Zaxira qoldiqning 4%, oldingi zaxira 1,500. P&L dagi zaxira xarajati?', ['420', '1,920', '500', '2,420'], 'Yangi zaxira = 48,000 × 4% = 1,920; o‘zgarish = 1,920 − 1,500 = 420.'],
    ['Receivables 50,000, of which 2,000 is to be written off. Allowance 4% of the rest, old allowance 1,500. Allowance charge in P&L?', ['420', '1,920', '500', '2,420'], 'New allowance = 48,000 × 4% = 1,920; change = 1,920 − 1,500 = 420.'])
  .mcq('2',
    ['Списали долг 900, резерв увеличили на 300. Общий расход в P&L?', ['1,200', '900', '600', '300'], '900 + 300 = 1,200.'],
    ['900 qarz hisobdan chiqarildi, zaxira 300 ga oshirildi. P&L dagi jami xarajat?', ['1,200', '900', '600', '300'], '900 + 300 = 1,200.'],
    ['A debt of 900 was written off and the allowance raised by 300. Total P&L charge?', ['1,200', '900', '600', '300'], '900 + 300 = 1,200.'])
  .mcq('3',
    ['Дебиторы 80,000, резерв 2,400. Что показать в балансе?', ['77,600', '80,000', '82,400', '2,400'], 'Дебиторы показывают за вычетом резерва: 80,000 − 2,400 = 77,600.'],
    ['Debitorlar 80,000, zaxira 2,400. Balansda nima ko‘rsatiladi?', ['77,600', '80,000', '82,400', '2,400'], 'Debitorlar zaxira chiqarilgan holda ko‘rsatiladi: 80,000 − 2,400 = 77,600.'],
    ['Receivables 80,000, allowance 2,400. What is shown in the statement of financial position?', ['77,600', '80,000', '82,400', '2,400'], 'Receivables are shown net of the allowance: 80,000 − 2,400 = 77,600.'])
  .mcq('3',
    ['Резерв был 3,000, нужен 2,200, списаний нет. Что в P&L?', ['Доход 800 (уменьшение резерва)', 'Расход 800', 'Расход 2,200', 'Ничего'], 'Уменьшение резерва на 800 уменьшает расходы (кредит в P&L).'],
    ['Zaxira 3,000 edi, 2,200 kerak, hisobdan chiqarishlar yo‘q. P&L da nima?', ['Daromad 800 (zaxira kamayishi)', 'Xarajat 800', 'Xarajat 2,200', 'Hech narsa'], 'Zaxiraning 800 ga kamayishi xarajatlarni kamaytiradi (P&L da kredit).'],
    ['The allowance was 3,000 and 2,200 is needed, no write-offs. Effect on P&L?', ['Income of 800 (allowance reduced)', 'Expense of 800', 'Expense of 2,200', 'Nothing'], 'Reducing the allowance by 800 is a credit to P&L.'])
  .tf('1', true,
    ['Списанная безнадёжная задолженность — это расход.', 'Списание уменьшает дебиторов и признаётся в P&L.'],
    ['Hisobdan chiqarilgan umidsiz qarz — xarajat.', 'Hisobdan chiqarish debitorlarni kamaytiradi va P&L da tan olinadi.'],
    ['An irrecoverable debt written off is an expense.', 'The write-off reduces receivables and goes to P&L.'])
  .tf('2', false,
    ['Резерв под ожидаемые кредитные убытки показывают как обязательство.', 'Резерв — контрсчёт к дебиторам, он уменьшает актив.'],
    ['Kutilayotgan kredit zararlari zaxirasi majburiyat sifatida ko‘rsatiladi.', 'Zaxira — debitorlarga qarshi schyot, u aktivni kamaytiradi.'],
    ['The allowance for expected credit losses is shown as a liability.', 'The allowance is a contra account that reduces receivables.']);

/* ===================== prov: provisions and contingencies (IAS 37) ===================== */
XB('prov', '123', 'treatment', ST('Provisions'), {
  ru: ['Как учесть это по IAS 37?', ['Признать резерв (provision)', 'Раскрыть условное обязательство', 'Раскрыть условный актив', 'Ничего не отражать']],
  uz: ['Bu IAS 37 bo‘yicha qanday hisobga olinadi?', ['Rezervni (provision) tan olish', 'Shartli majburiyatni oshkor qilish', 'Shartli aktivni oshkor qilish', 'Hech narsa aks ettirmaslik']],
  en: ['How is this treated under IAS 37?', ['Recognise a provision', 'Disclose a contingent liability', 'Disclose a contingent asset', 'Nothing is shown']],
}, [
  [0, 'Иск против компании: проигрыш вероятен, сумму можно оценить', 'Kompaniyaga qarshi da’vo: yutqazish ehtimoli yuqori, summani baholash mumkin', 'A lawsuit against the company: loss probable, amount can be estimated'],
  [1, 'Иск против компании: проигрыш возможен, но маловероятен', 'Kompaniyaga qarshi da’vo: yutqazish mumkin, lekin ehtimoli past', 'A lawsuit against the company: loss possible but not probable'],
  [2, 'Компания подала иск, выигрыш вероятен', 'Kompaniya da’vo qo‘zg‘atdi, yutish ehtimoli yuqori', 'The company is suing and success is probable'],
  [3, 'Иск против компании: шанс проигрыша ничтожен (remote)', 'Kompaniyaga qarshi da’vo: yutqazish ehtimoli juda kichik (remote)', 'A lawsuit against the company: loss is remote'],
  [0, 'Гарантийные ремонты по проданным товарам ожидаются по опыту прошлых лет', 'Sotilgan tovarlar bo‘yicha kafolat ta’mirlari o‘tgan yillar tajribasiga ko‘ra kutiladi', 'Warranty repairs on goods sold are expected from past experience'],
  [3, 'Компания планирует ремонт здания в следующем году', 'Kompaniya keyingi yil binoni ta’mirlashni rejalashtirmoqda', 'The company plans to refurbish its building next year'],
  [3, 'Ожидаемые операционные убытки следующего года', 'Kelgusi yilning kutilayotgan operatsion zararlari', 'Expected operating losses next year'],
  [1, 'Компания дала гарантию по кредиту другой фирмы, дефолт маловероятен', 'Kompaniya boshqa firma krediti bo‘yicha kafillik berdi, defolt ehtimoli past', 'The company guaranteed another firm’s loan; default is unlikely'],
  [3, 'Компания может выиграть иск, но шансы лишь возможные', 'Kompaniya da’voni yutishi mumkin, lekin imkoniyat faqat ehtimoliy', 'The company may win a claim, but success is only possible'],
  [0, 'Закон требует восстановить участок после добычи, работы уже начались', 'Qonun qazib olishdan keyin maydonni tiklashni talab qiladi, ishlar boshlangan', 'The law requires restoring a site after mining, which has started'],
]);

X('prov', 'measurement', ST('Provisions'))
  .mcq('2',
    ['Продано 1,000 изделий. 80% без дефектов, 15% мелкий ремонт по 50, 5% крупный по 400. Резерв на гарантию?', ['27,500', '7,500', '20,000', '45,000'], 'Ожидаемое значение: 150 × 50 + 50 × 400 = 7,500 + 20,000 = 27,500.'],
    ['1,000 dona sotildi. 80% nuqsonsiz, 15% kichik ta’mir 50 dan, 5% katta ta’mir 400 dan. Kafolat rezervi?', ['27,500', '7,500', '20,000', '45,000'], 'Kutilgan qiymat: 150 × 50 + 50 × 400 = 7,500 + 20,000 = 27,500.'],
    ['1,000 units sold. 80% have no defects, 15% minor repairs at 50, 5% major at 400. Warranty provision?', ['27,500', '7,500', '20,000', '45,000'], 'Expected value: 150 × 50 + 50 × 400 = 7,500 + 20,000 = 27,500.'])
  .mcq('2',
    ['Резерв был 12,000, на конец года нужен 9,000. Что в P&L?', ['Уменьшение расходов на 3,000', 'Расход 9,000', 'Расход 3,000', 'Ничего'], 'Резерв уменьшают: Дт Provision 3,000 / Кт P&L 3,000.'],
    ['Rezerv 12,000 edi, yil oxirida 9,000 kerak. P&L da nima?', ['Xarajatlar 3,000 ga kamayadi', 'Xarajat 9,000', 'Xarajat 3,000', 'Hech narsa'], 'Rezerv kamaytiriladi: Dt Provision 3,000 / Kt P&L 3,000.'],
    ['The provision was 12,000; 9,000 is needed at the year end. Effect on P&L?', ['Expenses fall by 3,000', 'Expense of 9,000', 'Expense of 3,000', 'Nothing'], 'The provision is reduced: Dr Provision 3,000 / Cr P&L 3,000.'])
  .mcq('1',
    ['Какие три условия нужны для признания резерва?', ['Текущее обязательство из прошлого события, вероятный отток ресурсов, надёжная оценка', 'Решение директоров, наличие денег, аудит', 'Будущие убытки, план, бюджет', 'Иск, адвокат, суд'], 'Present obligation + probable outflow + reliable estimate.'],
    ['Rezervni tan olish uchun qaysi uchta shart kerak?', ['O‘tgan voqeadan joriy majburiyat, resurslarning ehtimoliy chiqishi, ishonchli baho', 'Direktorlar qarori, pul mavjudligi, audit', 'Kelgusi zararlar, reja, byudjet', 'Da’vo, advokat, sud'], 'Present obligation + probable outflow + reliable estimate.'],
    ['Which three conditions are needed to recognise a provision?', ['A present obligation from a past event, a probable outflow, a reliable estimate', 'A board decision, available cash, an audit', 'Future losses, a plan, a budget', 'A claim, a lawyer, a court'], 'Present obligation + probable outflow + reliable estimate.'])
  .tf('2', true,
    ['Условный актив раскрывают только тогда, когда приток выгод вероятен.', 'Если поступление практически несомненно, это уже не условный актив, а актив.'],
    ['Shartli aktiv faqat foyda kelishi ehtimoli yuqori bo‘lganda oshkor qilinadi.', 'Agar tushum deyarli aniq bo‘lsa, bu shartli aktiv emas, aktivdir.'],
    ['A contingent asset is disclosed only when an inflow of benefits is probable.', 'If the inflow is virtually certain, it is an asset rather than a contingent asset.'])
  .tf('1', false,
    ['Резерв можно создать на будущие операционные убытки.', 'По IAS 37 резервы на будущие операционные убытки запрещены: нет текущего обязательства.'],
    ['Kelgusi operatsion zararlar uchun rezerv yaratish mumkin.', 'IAS 37 bo‘yicha kelgusi operatsion zararlar uchun rezervlar taqiqlangan: joriy majburiyat yo‘q.'],
    ['A provision can be made for future operating losses.', 'IAS 37 bans provisions for future operating losses: there is no present obligation.']);

/* ===================== cap: capital structure and finance costs ===================== */
XB('cap', '123', 'equity or liability', ST('Capital structure'), {
  ru: ['Где это показывают в балансе компании?', ['Капитал (equity)', 'Долгосрочное обязательство', 'Краткосрочное обязательство']],
  uz: ['Bu kompaniya balansida qayerda ko‘rsatiladi?', ['Kapital (equity)', 'Uzoq muddatli majburiyat', 'Qisqa muddatli majburiyat']],
  en: ['Where is this shown in a company’s statement of financial position?', ['Equity', 'Non-current liability', 'Current liability']],
}, [
  [0, 'Обыкновенные акции по номиналу', 'Nominal qiymatdagi oddiy aksiyalar', 'Ordinary shares at nominal value'],
  [0, 'Эмиссионный доход (share premium)', 'Emissiya daromadi (share premium)', 'Share premium'],
  [1, 'Облигации (loan notes) с погашением через 5 лет', '5 yildan keyin to‘lanadigan obligatsiyalar (loan notes)', 'Loan notes repayable in 5 years'],
  [2, 'Налог на прибыль за этот год, подлежащий уплате', 'Bu yil uchun to‘lanadigan foyda solig‘i', 'Income tax payable for this year'],
  [0, 'Резерв переоценки (revaluation surplus)', 'Qayta baholash zaxirasi (revaluation surplus)', 'Revaluation surplus'],
  [1, 'Погашаемые привилегированные акции (redeemable preference shares)', 'Qaytariladigan imtiyozli aksiyalar (redeemable preference shares)', 'Redeemable preference shares'],
  [2, 'Часть кредита, погашаемая в течение 12 месяцев', 'Kreditning 12 oy ichida to‘lanadigan qismi', 'The part of a loan repayable within 12 months'],
  [2, 'Начисленные, но не уплаченные проценты по облигациям', 'Obligatsiyalar bo‘yicha hisoblangan, ammo to‘lanmagan foizlar', 'Loan note interest accrued but unpaid'],
  [0, 'Нераспределённая прибыль', 'Taqsimlanmagan foyda', 'Retained earnings'],
  [2, 'Банковский овердрафт', 'Bank overdrafti', 'Bank overdraft'],
]);

X('cap', 'calculations', ST('Share issues'))
  .mcq('2',
    ['Выпущено 100,000 акций номиналом $0.50 по цене $1.20. Эмиссионный доход?', ['70,000', '50,000', '120,000', '20,000'], 'Номинал 50,000 в share capital; (1.20 − 0.50) × 100,000 = 70,000 в share premium.'],
    ['Nominal qiymati $0.50 bo‘lgan 100,000 aksiya $1.20 dan chiqarildi. Emissiya daromadi?', ['70,000', '50,000', '120,000', '20,000'], 'Nominal 50,000 share capitalga; (1.20 − 0.50) × 100,000 = 70,000 share premiumga.'],
    ['100,000 shares of $0.50 nominal were issued at $1.20. Share premium?', ['70,000', '50,000', '120,000', '20,000'], 'Nominal 50,000 goes to share capital; (1.20 − 0.50) × 100,000 = 70,000 to share premium.'])
  .mcq('2',
    ['Компания с 400,000 акциями сделала бонусную эмиссию 1 за 4. Сколько акций стало?', ['500,000', '1,600,000', '400,000', '100,000'], '400,000 / 4 = 100,000 новых; всего 500,000. Денег не поступило.'],
    ['400,000 aksiyali kompaniya 4 ga 1 nisbatda bonus emissiya qildi. Aksiyalar soni nechta bo‘ldi?', ['500,000', '1,600,000', '400,000', '100,000'], '400,000 / 4 = 100,000 yangi; jami 500,000. Pul kelmadi.'],
    ['A company with 400,000 shares makes a 1-for-4 bonus issue. How many shares are there now?', ['500,000', '1,600,000', '400,000', '100,000'], '400,000 / 4 = 100,000 new; 500,000 in total. No cash comes in.'])
  .mcq('3',
    ['Облигации 200,000 под 6% годовых выпущены 1 июля, год заканчивается 31 декабря, проценты не платились. Начисленные проценты на конец года?', ['6,000', '12,000', '3,000', '0'], '200,000 × 6% × 6/12 = 6,000.'],
    ['200,000 lik yillik 6% obligatsiyalar 1 iyulda chiqarilgan, yil 31 dekabrda tugaydi, foizlar to‘lanmagan. Yil oxiridagi hisoblangan foizlar?', ['6,000', '12,000', '3,000', '0'], '200,000 × 6% × 6/12 = 6,000.'],
    ['Loan notes of 200,000 at 6% were issued on 1 July, year end 31 December, no interest paid. Accrued interest at the year end?', ['6,000', '12,000', '3,000', '0'], '200,000 × 6% × 6/12 = 6,000.'])
  .mcq('3',
    ['Rights issue 1 за 5 по $2 при 300,000 акциях номиналом $1. Сколько денег получено?', ['120,000', '60,000', '600,000', '300,000'], '300,000 / 5 = 60,000 акций × $2 = 120,000 (60,000 — капитал, 60,000 — премия).'],
    ['300,000 ta $1 nominal aksiyada 5 ga 1 nisbatda $2 dan rights issue. Qancha pul olindi?', ['120,000', '60,000', '600,000', '300,000'], '300,000 / 5 = 60,000 aksiya × $2 = 120,000 (60,000 — kapital, 60,000 — premiya).'],
    ['A 1-for-5 rights issue at $2 on 300,000 shares of $1 nominal. Cash raised?', ['120,000', '60,000', '600,000', '300,000'], '300,000 / 5 = 60,000 shares × $2 = 120,000 (60,000 capital, 60,000 premium).'])
  .tf('2', true,
    ['Дивиденды по обыкновенным акциям показывают в отчёте об изменениях капитала, а не в P&L.', 'Это распределение прибыли владельцам, а не расход.'],
    ['Oddiy aksiyalar bo‘yicha dividendlar P&L da emas, kapital o‘zgarishlari hisobotida ko‘rsatiladi.', 'Bu xarajat emas, egalarga foydani taqsimlash.'],
    ['Ordinary dividends are shown in the statement of changes in equity, not in P&L.', 'They are a distribution to owners, not an expense.'])
  .tf('2', false,
    ['Бонусная эмиссия увеличивает денежные средства компании.', 'Бонусная эмиссия лишь переносит резервы в акционерный капитал, денег не приносит.'],
    ['Bonus emissiya kompaniyaning pul mablag‘larini oshiradi.', 'Bonus emissiya faqat zaxiralarni aksiyadorlik kapitaliga o‘tkazadi, pul keltirmaydi.'],
    ['A bonus issue increases the company’s cash.', 'A bonus issue only moves reserves into share capital; no cash comes in.']);

extEnd();
