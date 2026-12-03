// Pack x2 (doubling): new questions for ctx and cf, written in Russian, Uzbek (Latin) and English together.
// Registered as a pool extension, so ids of the earlier questions do not move.
'use strict';
import { X, XB, ST, extStart, extEnd } from './_meta.js';

extStart();

/* ===================== ctx: context and purpose of financial reporting ===================== */
XB('ctx', '123', 'users', ST('Context'), {
  ru: ['Какой пользователь отчётности больше всего интересуется этим вопросом?', ['Инвесторы (акционеры)', 'Кредиторы и банки', 'Сотрудники', 'Покупатели', 'Государство и налоговые органы', 'Поставщики']],
  uz: ['Hisobotning qaysi foydalanuvchisi bu savolga eng ko‘p qiziqadi?', ['Investorlar (aksiyadorlar)', 'Kreditorlar va banklar', 'Xodimlar', 'Xaridorlar', 'Davlat va soliq organlari', 'Yetkazib beruvchilar']],
  en: ['Which user of financial statements is most interested in this question?', ['Investors (shareholders)', 'Lenders and banks', 'Employees', 'Customers', 'Government and tax authorities', 'Suppliers']],
}, [
  [0, 'Будут ли расти дивиденды и стоит ли докупать акции?', 'Dividendlar o‘sadimi va aksiyalarni yana sotib olish kerakmi?', 'Will dividends grow, and should we buy more shares?'],
  [1, 'Сможет ли компания вовремя платить проценты по кредиту?', 'Kompaniya kredit foizlarini o‘z vaqtida to‘lay oladimi?', 'Can the company pay interest on its loan on time?'],
  [2, 'Сохранятся ли рабочие места и будет ли расти зарплата?', 'Ish o‘rinlari saqlanadimi va ish haqi oshadimi?', 'Will jobs be kept and will wages rise?'],
  [3, 'Будет ли производитель обслуживать гарантию через три года?', 'Ishlab chiqaruvchi uch yildan keyin ham kafolatga xizmat ko‘rsatadimi?', 'Will the manufacturer still honour the warranty in three years?'],
  [4, 'Правильно ли рассчитан налог на прибыль?', 'Foyda solig‘i to‘g‘ri hisoblanganmi?', 'Has income tax been calculated correctly?'],
  [5, 'Заплатит ли завод за поставленные материалы через 30 дней?', 'Zavod yetkazilgan materiallar uchun 30 kundan keyin to‘laydimi?', 'Will the factory pay for delivered materials in 30 days?'],
  [1, 'Достаточно ли залога, чтобы выдать новый кредит?', 'Yangi kredit berish uchun garov yetarlimi?', 'Is there enough security to grant a new loan?'],
  [0, 'Как изменилась прибыль на одну акцию по сравнению с прошлым годом?', 'Bir aksiyaga foyda o‘tgan yilga nisbatan qanday o‘zgardi?', 'How has earnings per share changed since last year?'],
  [4, 'Соблюдает ли компания требования к раскрытию информации?', 'Kompaniya ma’lumotlarni oshkor qilish talablariga rioya qiladimi?', 'Does the company comply with disclosure requirements?'],
  [2, 'Сможет ли компания выплатить пенсионные обязательства?', 'Kompaniya pensiya majburiyatlarini to‘lay oladimi?', 'Will the company be able to meet its pension obligations?'],
]);

XB('ctx', '123', 'regulatory bodies', ST('Context'), {
  ru: ['Какой орган выполняет эту функцию?', ['IASB', 'IFRS Interpretations Committee', 'IFRS Advisory Council', 'IFRS Foundation (trustees)']],
  uz: ['Bu vazifani qaysi organ bajaradi?', ['IASB', 'IFRS Interpretations Committee', 'IFRS Advisory Council', 'IFRS Foundation (trustees)']],
  en: ['Which body performs this role?', ['IASB', 'IFRS Interpretations Committee', 'IFRS Advisory Council', 'IFRS Foundation (trustees)']],
}, [
  [0, 'Утверждает и выпускает новые стандарты IFRS', 'Yangi IFRS standartlarini tasdiqlaydi va chiqaradi', 'Approves and issues new IFRS Standards'],
  [1, 'Рассматривает спорные вопросы применения действующих стандартов', 'Amaldagi standartlarni qo‘llashdagi bahsli masalalarni ko‘rib chiqadi', 'Reviews difficult issues in applying existing standards'],
  [2, 'Даёт IASB советы о приоритетах в работе', 'IASB ga ish ustuvorliklari bo‘yicha maslahat beradi', 'Advises the IASB on its work priorities'],
  [3, 'Назначает членов IASB и обеспечивает финансирование', 'IASB a’zolarini tayinlaydi va moliyalashtirishni ta’minlaydi', 'Appoints IASB members and secures funding'],
  [0, 'Публикует exposure drafts для обсуждения', 'Muhokama uchun exposure draftlarni e’lon qiladi', 'Publishes exposure drafts for comment'],
  [3, 'Контролирует работу всей структуры, разрабатывающей стандарты (governance)', 'Standart ishlab chiqadigan butun tizim faoliyatini nazorat qiladi (governance)', 'Oversees the whole standard-setting structure (governance)'],
]);

XB('ctx', '123', 'business forms', ST('Context'), {
  ru: ['К какой форме бизнеса относится признак?', ['Sole trader', 'Partnership', 'Limited liability company']],
  uz: ['Belgi biznesning qaysi shakliga tegishli?', ['Sole trader', 'Partnership', 'Limited liability company']],
  en: ['Which form of business does this feature describe?', ['Sole trader', 'Partnership', 'Limited liability company']],
}, [
  [2, 'Обязана публиковать годовую отчётность и проходить аудит (если крупная)', 'Yillik hisobotni e’lon qilishi va (yirik bo‘lsa) auditdan o‘tishi shart', 'Must publish annual accounts and be audited (if large)'],
  [0, 'Один владелец получает всю прибыль и несёт все убытки', 'Yagona egasi barcha foydani oladi va barcha zararni ko‘taradi', 'One owner takes all the profit and bears all losses'],
  [1, 'Прибыль делится между владельцами по договору', 'Foyda egalar o‘rtasida shartnoma bo‘yicha taqsimlanadi', 'Profit is shared between the owners under an agreement'],
  [2, 'Может привлечь капитал, выпустив новые акции', 'Yangi aksiyalar chiqarib kapital jalb qilishi mumkin', 'Can raise capital by issuing new shares'],
  [2, 'Продолжает существовать при смене владельцев', 'Egalari almashganda ham mavjudligini davom ettiradi', 'Continues to exist when its owners change'],
  [0, 'Проще всего открыть: минимум формальностей', 'Ochish eng oson: rasmiyatchilik minimal', 'Easiest to set up: minimal formalities'],
]);

X('ctx', 'purpose', ST('Context'))
  .mcq('1',
    ['Чем financial accounting отличается от management accounting?', ['Financial accounting готовится для внешних пользователей по стандартам, management — для руководства в свободной форме', 'Financial accounting касается только налогов', 'Management accounting обязательно проверяет аудитор', 'Разницы нет'], 'Внешние пользователи и стандарты против внутренних нужд.'],
    ['Financial accounting management accounting dan nimasi bilan farq qiladi?', ['Financial accounting tashqi foydalanuvchilar uchun standartlar bo‘yicha, management — rahbariyat uchun erkin shaklda tayyorlanadi', 'Financial accounting faqat soliqlarga tegishli', 'Management accountingni auditor albatta tekshiradi', 'Farqi yo‘q'], 'Tashqi foydalanuvchilar va standartlar — ichki ehtiyojlarga qarshi.'],
    ['How does financial accounting differ from management accounting?', ['Financial accounting is prepared for external users under standards; management accounting is for managers in any format', 'Financial accounting deals only with tax', 'Management accounting must be audited', 'There is no difference'], 'External users and standards versus internal needs.'])
  .mcq('2',
    ['Директоры компании отвечают за отчётность. Что из этого входит в их обязанности?', ['Вести надлежащие учётные записи и готовить отчётность, дающую true and fair view', 'Выражать мнение аудитора об отчётности', 'Утверждать стандарты IFRS', 'Проверять работу налоговой'], 'Ответственность за подготовку — на директорах.'],
    ['Kompaniya direktorlari hisobot uchun javobgar. Ularning vazifasiga nima kiradi?', ['To‘g‘ri hisob yozuvlarini yuritish va true and fair view beradigan hisobot tayyorlash', 'Hisobot bo‘yicha auditor fikrini bildirish', 'IFRS standartlarini tasdiqlash', 'Soliq idorasi ishini tekshirish'], 'Tayyorlash uchun javobgarlik direktorlarda.'],
    ['Directors are responsible for the financial statements. Which of these is their duty?', ['Keep proper accounting records and prepare statements that give a true and fair view', 'Give the auditor’s opinion on the statements', 'Approve IFRS Standards', 'Check the work of the tax office'], 'Responsibility for preparation lies with the directors.'])
  .tf('1', true,
    ['Внешний аудитор независим от компании и проверяет отчётность, подготовленную директорами.', 'Аудитор выражает мнение, но отчётность не готовит.'],
    ['Tashqi auditor kompaniyadan mustaqil va direktorlar tayyorlagan hisobotni tekshiradi.', 'Auditor fikr bildiradi, lekin hisobotni tayyorlamaydi.'],
    ['The external auditor is independent of the company and checks the statements prepared by the directors.', 'The auditor gives an opinion but does not prepare the statements.'])
  .tf('2', false,
    ['Положительное мнение аудитора гарантирует, что в отчётности нет ни одной ошибки.', 'Аудит даёт разумную, а не абсолютную уверенность; мелкие ошибки возможны.'],
    ['Auditorning ijobiy fikri hisobotda birorta ham xato yo‘qligini kafolatlaydi.', 'Audit mutlaq emas, oqilona ishonch beradi; mayda xatolar bo‘lishi mumkin.'],
    ['A clean audit opinion guarantees that the financial statements contain no errors at all.', 'An audit gives reasonable, not absolute, assurance; small errors are possible.'])
  .mcq('2',
    ['Какая цель НЕ относится к corporate governance?', ['Максимизировать налоговые вычеты любой ценой', 'Подотчётность директоров акционерам', 'Эффективный внутренний контроль', 'Прозрачность и честность отчётности'], 'Governance — это управление, контроль и подотчётность.'],
    ['Qaysi maqsad corporate governance ga tegishli EMAS?', ['Har qanday yo‘l bilan soliq imtiyozlarini maksimal qilish', 'Direktorlarning aksiyadorlar oldida hisobdorligi', 'Samarali ichki nazorat', 'Hisobotning shaffofligi va halolligi'], 'Governance — boshqaruv, nazorat va hisobdorlik.'],
    ['Which aim is NOT part of corporate governance?', ['Maximise tax deductions at any cost', 'Directors’ accountability to shareholders', 'Effective internal control', 'Transparent and honest reporting'], 'Governance is about direction, control and accountability.'])
  .mcq('3',
    ['Non-executive directors в совете директоров в первую очередь нужны, чтобы:', ['Независимо контролировать работу исполнительных директоров', 'Вести ежедневные операции компании', 'Готовить бухгалтерские проводки', 'Заменять внешнего аудитора'], 'NED — независимый взгляд и контроль.'],
    ['Direktorlar kengashidagi non-executive directors birinchi navbatda nima uchun kerak?', ['Ijrochi direktorlar ishini mustaqil nazorat qilish uchun', 'Kompaniyaning kundalik ishlarini olib borish uchun', 'Buxgalteriya yozuvlarini tayyorlash uchun', 'Tashqi auditorni almashtirish uchun'], 'NED — mustaqil nigoh va nazorat.'],
    ['Non-executive directors sit on the board mainly to:', ['Independently monitor the executive directors', 'Run the day-to-day operations', 'Prepare the bookkeeping entries', 'Replace the external auditor'], 'NEDs bring an independent view and oversight.'])
  .mr('3', [0, 1, 3],
    ['Какие утверждения о компании с ограниченной ответственностью верны? Выберите ВСЕ.', ['Капитал разделён на акции', 'Управляют директора, которых назначают акционеры', 'Акционеры лично отвечают по всем долгам компании', 'Компания может владеть имуществом от своего имени'], 'Акционеры рискуют только вложенным капиталом.'],
    ['Mas’uliyati cheklangan kompaniya haqida qaysi gaplar to‘g‘ri? BARCHASINI tanlang.', ['Kapital aksiyalarga bo‘lingan', 'Aksiyadorlar tayinlagan direktorlar boshqaradi', 'Aksiyadorlar kompaniyaning barcha qarzlari uchun shaxsan javob beradi', 'Kompaniya o‘z nomidan mulkka ega bo‘lishi mumkin'], 'Aksiyadorlar faqat kiritgan kapitali bilan tavakkal qiladi.'],
    ['Which statements about a limited liability company are true? Select ALL.', ['Its capital is divided into shares', 'It is run by directors appointed by the shareholders', 'Shareholders are personally liable for all company debts', 'The company can own property in its own name'], 'Shareholders risk only the capital they invested.'])
  .tf('3', true,
    ['IFRS Interpretations Committee разрабатывает интерпретации, но окончательно их утверждает IASB.', 'Интерпретации ратифицирует IASB.'],
    ['IFRS Interpretations Committee talqinlarni ishlab chiqadi, lekin ularni yakuniy IASB tasdiqlaydi.', 'Talqinlarni IASB ratifikatsiya qiladi.'],
    ['The IFRS Interpretations Committee develops interpretations, but the IASB gives final approval.', 'Interpretations are ratified by the IASB.'])
  .mcq('3',
    ['Почему отчётность составляют по единым стандартам (IFRS)?', ['Чтобы отчётность разных компаний и стран была сопоставима', 'Чтобы уменьшить налог', 'Чтобы скрыть информацию от конкурентов', 'Чтобы не нужен был аудит'], 'Единые правила → сравнимость и доверие.'],
    ['Nega hisobot yagona standartlar (IFRS) bo‘yicha tuziladi?', ['Turli kompaniya va mamlakatlar hisobotlari taqqoslanadigan bo‘lishi uchun', 'Soliqni kamaytirish uchun', 'Raqobatchilardan ma’lumotni yashirish uchun', 'Audit kerak bo‘lmasligi uchun'], 'Yagona qoidalar → taqqoslash va ishonch.'],
    ['Why are financial statements prepared under common standards (IFRS)?', ['So that statements of different companies and countries are comparable', 'To reduce tax', 'To hide information from competitors', 'So that no audit is needed'], 'Common rules give comparability and trust.'])
  .mcq('4',
    ['Акционер владеет 5% компании. Что он реально может сделать, если не доверяет директорам?', ['Голосовать на общем собрании, в том числе против переизбрания директоров', 'Самостоятельно изменить отчётность', 'Уволить аудитора своим решением', 'Перестать платить по долгам компании'], 'Права акционера реализуются через голосование.'],
    ['Aksiyador kompaniyaning 5% iga egalik qiladi. Direktorlarga ishonmasa, u amalda nima qila oladi?', ['Umumiy yig‘ilishda ovoz berish, jumladan direktorlarni qayta saylashga qarshi', 'Hisobotni o‘zi o‘zgartirish', 'Auditorni o‘z qarori bilan ishdan bo‘shatish', 'Kompaniya qarzlarini to‘lashni to‘xtatish'], 'Aksiyador huquqlari ovoz berish orqali amalga oshadi.'],
    ['A shareholder owns 5% of a company and does not trust the directors. What can they actually do?', ['Vote at the general meeting, including against re-electing directors', 'Change the financial statements themselves', 'Dismiss the auditor on their own', 'Stop paying the company’s debts'], 'Shareholder rights are exercised by voting.'])
  .tf('4', true,
    ['Сотрудники и местные сообщества — тоже пользователи отчётности, хотя Conceptual Framework называет основными инвесторов и кредиторов.', 'Другие пользователи тоже могут извлекать пользу из отчётности.'],
    ['Xodimlar va mahalliy jamoalar ham hisobot foydalanuvchilari, garchi Conceptual Framework asosiylari deb investor va kreditorlarni atasa ham.', 'Boshqa foydalanuvchilar ham hisobotdan foyda olishi mumkin.'],
    ['Employees and local communities are also users of financial statements, even though the Conceptual Framework names investors and lenders as primary users.', 'Other users may also find the statements useful.']);

/* ===================== cf: Conceptual Framework and qualitative characteristics ===================== */
XB('cf', '123', 'qualitative characteristics', ST('Conceptual Framework'), {
  ru: ['Какая качественная характеристика описана?', ['Relevance', 'Faithful representation', 'Comparability', 'Verifiability', 'Timeliness', 'Understandability']],
  uz: ['Qaysi sifat xususiyati tasvirlangan?', ['Relevance', 'Faithful representation', 'Comparability', 'Verifiability', 'Timeliness', 'Understandability']],
  en: ['Which qualitative characteristic is described?', ['Relevance', 'Faithful representation', 'Comparability', 'Verifiability', 'Timeliness', 'Understandability']],
}, [
  [0, 'Информация помогает подтвердить или изменить прошлые ожидания пользователей', 'Ma’lumot foydalanuvchilarning oldingi kutishlarini tasdiqlash yoki o‘zgartirishga yordam beradi', 'The information helps users confirm or correct their past expectations'],
  [1, 'Описание полное, нейтральное и без ошибок', 'Tavsif to‘liq, neytral va xatosiz', 'The depiction is complete, neutral and free from error'],
  [2, 'Компания применяет одну и ту же учётную политику из года в год', 'Kompaniya yildan yilga bir xil hisob siyosatini qo‘llaydi', 'The company applies the same accounting policy year after year'],
  [3, 'Два независимых специалиста пришли бы к одинаковому выводу о сумме', 'Ikki mustaqil mutaxassis summa haqida bir xil xulosaga keladi', 'Two independent experts would reach the same conclusion about the amount'],
  [4, 'Отчётность опубликована вскоре после конца года, пока она ещё влияет на решения', 'Hisobot yil tugaganidan so‘ng tez orada, hali qarorlarga ta’sir qilayotganda e’lon qilingan', 'The statements are published soon after the year end, while they can still influence decisions'],
  [5, 'Сложные операции классифицированы и описаны ясно и кратко', 'Murakkab operatsiyalar aniq va qisqa tasniflangan hamda tavsiflangan', 'Complex transactions are classified and described clearly and concisely'],
  [0, 'Информация обладает predictive value — помогает прогнозировать будущие денежные потоки', 'Ma’lumot predictive value ga ega — kelajakdagi pul oqimlarini bashorat qilishga yordam beradi', 'The information has predictive value — it helps forecast future cash flows'],
  [1, 'Аренда, которая по сути является покупкой, показана как актив и обязательство', 'Mohiyatan xarid bo‘lgan ijara aktiv va majburiyat sifatida ko‘rsatilgan', 'A lease that is in substance a purchase is shown as an asset and a liability'],
  [2, 'Отчётность содержит данные прошлого года для сравнения', 'Hisobotda taqqoslash uchun o‘tgan yil ma’lumotlari bor', 'The statements include last year’s figures for comparison'],
  [1, 'Директора не завышают оптимистично стоимость запасов', 'Direktorlar zaxiralar qiymatini optimistik tarzda oshirib ko‘rsatmaydi', 'The directors do not optimistically overstate inventory'],
]);

XB('cf', '123', 'elements', ST('Conceptual Framework'), {
  ru: ['К какому элементу финансовой отчётности относится статья?', ['Asset', 'Liability', 'Equity', 'Income', 'Expense']],
  uz: ['Modda moliyaviy hisobotning qaysi elementiga tegishli?', ['Asset', 'Liability', 'Equity', 'Income', 'Expense']],
  en: ['Which element of the financial statements is this item?', ['Asset', 'Liability', 'Equity', 'Income', 'Expense']],
}, [
  [0, 'Лицензия на программное обеспечение, купленная на 3 года', '3 yilga sotib olingan dasturiy ta’minot litsenziyasi', 'A software licence bought for 3 years'],
  [1, 'Аванс, полученный от покупателя за товар, который ещё не отгружен', 'Hali jo‘natilmagan tovar uchun xaridordan olingan avans', 'An advance received from a customer for goods not yet shipped'],
  [4, 'Амортизация оборудования цеха за год', 'Sex uskunasining yillik amortizatsiyasi', 'Depreciation of factory equipment for the year'],
  [3, 'Проценты, полученные по банковскому депозиту', 'Bank depozitidan olingan foizlar', 'Interest received on a bank deposit'],
  [2, 'Резерв переоценки (revaluation surplus)', 'Qayta baholash zaxirasi (revaluation surplus)', 'Revaluation surplus'],
  [1, 'Гарантийные обязательства по проданным кондиционерам', 'Sotilgan konditsionerlar bo‘yicha kafolat majburiyatlari', 'Warranty obligations on air conditioners sold'],
  [0, 'Предоплата аренды склада на следующий год', 'Keyingi yil uchun ombor ijarasining oldindan to‘lovi', 'Warehouse rent prepaid for next year'],
  [4, 'Списанный безнадёжный долг покупателя', 'Hisobdan chiqarilgan umidsiz xaridor qarzi', 'A customer debt written off as irrecoverable'],
  [3, 'Прибыль от продажи старого станка', 'Eski stanokni sotishdan olingan foyda', 'Profit on the sale of an old machine'],
  [2, 'Нераспределённая прибыль прошлых лет', 'O‘tgan yillarning taqsimlanmagan foydasi', 'Retained earnings of prior years'],
]);

XB('cf', '23', 'measurement and concepts', ST('Conceptual Framework'), {
  ru: ['Какой принцип или база оценки применяется?', ['Historical cost', 'Fair value', 'Going concern', 'Accruals', 'Substance over form', 'Materiality']],
  uz: ['Qaysi tamoyil yoki baholash asosi qo‘llanilmoqda?', ['Historical cost', 'Fair value', 'Going concern', 'Accruals', 'Substance over form', 'Materiality']],
  en: ['Which principle or measurement basis applies?', ['Historical cost', 'Fair value', 'Going concern', 'Accruals', 'Substance over form', 'Materiality']],
}, [
  [0, 'Станок показан по цене покупки за вычетом амортизации', 'Stanok xarid narxidan amortizatsiya ayirilgan holda ko‘rsatilgan', 'A machine is shown at purchase price less depreciation'],
  [1, 'Инвестиция оценена по цене, которую получили бы при продаже на рынке сегодня', 'Investitsiya bugun bozorda sotilganda olinadigan narxda baholangan', 'An investment is measured at the price it would fetch in the market today'],
  [2, 'Активы не оцениваются по цене ликвидации, так как компания продолжит работу', 'Kompaniya ishini davom ettirgani uchun aktivlar tugatish narxida baholanmaydi', 'Assets are not valued at break-up value because the company will keep operating'],
  [3, 'Зарплата за декабрь учтена в декабре, хотя выплачена в январе', 'Dekabr ish haqi yanvarda to‘langan bo‘lsa ham dekabrda hisobga olingan', 'December wages are recognised in December although paid in January'],
  [4, 'Товар продан с обязательным обратным выкупом — это показано как заём', 'Majburiy qayta sotib olish sharti bilan sotilgan tovar qarz sifatida ko‘rsatilgan', 'Goods sold with a compulsory buy-back are shown as a loan'],
  [5, 'Степлер за $15 списан в расходы сразу, хотя прослужит несколько лет', '$15 lik stepler bir necha yil xizmat qilsa ham darhol xarajatga yozilgan', 'A $15 stapler is expensed at once although it will last several years'],
  [3, 'Выручка за услугу признана по мере оказания, а не при получении денег', 'Xizmat tushumi pul olinganda emas, xizmat ko‘rsatilishiga qarab tan olingan', 'Service revenue is recognised as the service is given, not when cash is received'],
  [5, 'Ошибка $200 в отчётности компании с выручкой $50 млн не исправляется отдельно', 'Tushumi $50 mln bo‘lgan kompaniya hisobotidagi $200 lik xato alohida tuzatilmaydi', 'A $200 error in the statements of a company with $50m revenue is not separately corrected'],
]);

X('cf', 'framework', ST('Conceptual Framework'))
  .mcq('1',
    ['Что является целью Conceptual Framework?', ['Помогать IASB разрабатывать стандарты и помогать составителям, когда стандарта нет', 'Заменять все стандарты IFRS', 'Устанавливать налоговые ставки', 'Определять зарплату директоров'], 'Framework — основа для стандартов, но не стандарт.'],
    ['Conceptual Framework ning maqsadi nima?', ['IASB ga standartlar ishlab chiqishda va standart bo‘lmaganda tuzuvchilarga yordam berish', 'Barcha IFRS standartlarini almashtirish', 'Soliq stavkalarini belgilash', 'Direktorlar maoshini belgilash'], 'Framework — standartlar uchun asos, lekin o‘zi standart emas.'],
    ['What is the purpose of the Conceptual Framework?', ['To help the IASB develop standards and help preparers when no standard applies', 'To replace all IFRS Standards', 'To set tax rates', 'To set directors’ pay'], 'The Framework underpins the standards but is not itself a standard.'])
  .tf('2', false,
    ['Если Conceptual Framework противоречит конкретному стандарту, применяется Framework.', 'Стандарт имеет приоритет над Framework.'],
    ['Agar Conceptual Framework muayyan standartga zid bo‘lsa, Framework qo‘llaniladi.', 'Standart Framework dan ustun turadi.'],
    ['If the Conceptual Framework conflicts with a specific standard, the Framework is applied.', 'The standard overrides the Framework.'])
  .mcq('2',
    ['Компания закупила сырьё на $10,000 и ещё не использовала его. Почему это актив?', ['Это present economic resource под контролем компании в результате прошлого события', 'Потому что за него уже заплатили', 'Потому что оно лежит на складе компании', 'Потому что так решили директора'], 'Определение актива: ресурс, контроль, прошлое событие.'],
    ['Kompaniya $10,000 lik xom ashyo sotib oldi va hali ishlatmadi. Nega bu aktiv?', ['Bu o‘tgan voqea natijasida kompaniya nazoratidagi present economic resource', 'Chunki uning puli allaqachon to‘langan', 'Chunki u kompaniya omborida turibdi', 'Chunki direktorlar shunday qaror qilgan'], 'Aktiv ta’rifi: resurs, nazorat, o‘tgan voqea.'],
    ['A company bought raw materials for $10,000 and has not used them yet. Why are they an asset?', ['They are a present economic resource controlled by the company as a result of a past event', 'Because they have already been paid for', 'Because they are in the company’s warehouse', 'Because the directors decided so'], 'Asset definition: resource, control, past event.'])
  .mcq('3',
    ['Какая ситуация нарушает нейтральность (neutrality)?', ['Директора занижают резерв по гарантии, чтобы показать прибыль выше', 'Компания раскрывает все существенные риски', 'Запасы оценены по lower of cost and NRV', 'Отчётность опубликована вовремя'], 'Нейтральность — без перекоса в пользу желаемого результата.'],
    ['Qaysi holat neytrallikni (neutrality) buzadi?', ['Direktorlar foydani yuqoriroq ko‘rsatish uchun kafolat zaxirasini kamaytiradi', 'Kompaniya barcha muhim risklarni oshkor qiladi', 'Zaxiralar lower of cost and NRV bo‘yicha baholangan', 'Hisobot o‘z vaqtida e’lon qilingan'], 'Neytrallik — kerakli natija tomonga og‘ishsiz.'],
    ['Which situation breaks neutrality?', ['The directors understate the warranty provision to show higher profit', 'The company discloses all material risks', 'Inventory is measured at the lower of cost and NRV', 'The statements are published on time'], 'Neutrality means no bias towards a desired result.'])
  .tf('3', true,
    ['Повышение relevance иногда снижает verifiability, и наоборот — между характеристиками нужен баланс.', 'Например, fair value более уместна, но её сложнее проверить, чем historical cost.'],
    ['Relevance ni oshirish ba’zan verifiability ni pasaytiradi va aksincha — xususiyatlar o‘rtasida muvozanat kerak.', 'Masalan, fair value ko‘proq mos, lekin uni historical cost ga qaraganda tekshirish qiyinroq.'],
    ['Improving relevance can sometimes reduce verifiability, and vice versa — a balance is needed.', 'For example, fair value is more relevant but harder to verify than historical cost.'])
  .mcq('3',
    ['Компания сменила метод амортизации и не раскрыла это. Какая характеристика пострадает сильнее всего?', ['Comparability', 'Timeliness', 'Understandability', 'Relevance'], 'Пользователь не сможет корректно сравнить годы.'],
    ['Kompaniya amortizatsiya usulini o‘zgartirdi va buni oshkor qilmadi. Qaysi xususiyat ko‘proq zarar ko‘radi?', ['Comparability', 'Timeliness', 'Understandability', 'Relevance'], 'Foydalanuvchi yillarni to‘g‘ri taqqoslay olmaydi.'],
    ['A company changed its depreciation method and did not disclose it. Which characteristic suffers most?', ['Comparability', 'Timeliness', 'Understandability', 'Relevance'], 'Users cannot compare the years properly.'])
  .mr('4', [0, 2],
    ['Какие из этого — enhancing qualitative characteristics? Выберите ВСЕ.', ['Verifiability', 'Relevance', 'Timeliness', 'Faithful representation'], 'Fundamental: relevance и faithful representation; остальные четыре — enhancing.'],
    ['Quyidagilardan qaysilari enhancing qualitative characteristics? BARCHASINI tanlang.', ['Verifiability', 'Relevance', 'Timeliness', 'Faithful representation'], 'Fundamental: relevance va faithful representation; qolgan to‘rttasi — enhancing.'],
    ['Which of these are enhancing qualitative characteristics? Select ALL.', ['Verifiability', 'Relevance', 'Timeliness', 'Faithful representation'], 'Fundamental: relevance and faithful representation; the other four are enhancing.'])
  .tf('4', false,
    ['По Conceptual Framework компания может признать актив только если она юридически им владеет.', 'Важен контроль над ресурсом, а не юридическое право собственности.'],
    ['Conceptual Framework bo‘yicha kompaniya aktivni faqat unga yuridik egalik qilsagina tan olishi mumkin.', 'Muhimi resurs ustidan nazorat, yuridik mulk huquqi emas.'],
    ['Under the Conceptual Framework a company can recognise an asset only if it legally owns it.', 'Control of the resource matters, not legal ownership.'])
  .mcq('4',
    ['Взнос владельца в капитал компании — это:', ['Увеличение equity, но не income', 'Income, так как растут активы', 'Liability перед владельцем', 'Expense'], 'Взносы владельцев исключены из определения income.'],
    ['Egasining kompaniya kapitaliga hissasi bu:', ['Equity ning oshishi, lekin income emas', 'Income, chunki aktivlar o‘sadi', 'Egaga nisbatan liability', 'Expense'], 'Egalarning hissalari income ta’rifidan chiqarilgan.'],
    ['A contribution by the owner to the company’s capital is:', ['An increase in equity, but not income', 'Income, because assets rise', 'A liability to the owner', 'An expense'], 'Contributions from owners are excluded from the definition of income.']);

extEnd();
