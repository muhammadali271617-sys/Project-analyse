// Content pack 5b: more hand-written questions across the course.
'use strict';
import { C, ST } from './_meta.js';

C('ctx', 'context', ST('The context and purpose of financial reporting'))
  .mcq('1', 'Кто главный пользователь финансовой отчётности по Conceptual Framework?', ['Инвесторы, кредиторы и заимодавцы', 'Менеджмент', 'Налоговая', 'Сотрудники'], 'Primary users — existing and potential investors, lenders, other creditors.')
  .mcq('1', 'Financial accounting в отличие от management accounting:', ['Готовится для внешних пользователей по стандартам', 'Только для менеджеров', 'Не регулируется', 'Содержит только прогнозы'], 'Внешняя отчётность по IFRS/закону.')
  .tf('1', 'IASB разрабатывает и выпускает IFRS.', true, 'Под надзором IFRS Foundation.')
  .mcq('2', 'Роль IFRS Interpretations Committee:', ['Даёт разъяснения по применению IFRS', 'Проверяет отчётность компаний', 'Собирает налоги', 'Утверждает аудиторов'], 'Interpretations (IFRIC).')
  .mr('2', 'Кто входит в структуру IFRS Foundation? Выберите ВСЕ.', ['IASB', 'IFRS Interpretations Committee', 'IFRS Advisory Council', 'Центральный банк'], [0, 1, 2], 'Центробанк — нет.')
  .tf('2', 'Отчётность компании готовит и за неё отвечает аудитор.', false, 'Отвечают директора; аудитор даёт мнение.')
  .mcq('3', 'True and fair view означает:', ['Отчётность без существенных искажений, честно отражает положение', 'Отчётность точна до цента', 'Отчётность проверена налоговой', 'Отчётность без ошибок'], 'Существенность важна, а не абсолютная точность.')
  .tf('3', 'Limited liability означает, что акционеры не отвечают по долгам компании сверх своих вложений.', true, 'Компания — отдельное лицо.');

C('cf', 'framework', ST('Conceptual Framework'))
  .mcq('1', 'Две фундаментальные качественные характеристики:', ['Relevance и faithful representation', 'Comparability и timeliness', 'Prudence и consistency', 'Materiality и verifiability'], 'Остальные — enhancing.')
  .mcq('1', 'Asset по Framework — это:', ['Present economic resource, контролируемый в результате past events', 'Любая вещь в собственности', 'Будущая прибыль', 'Деньги в банке только'], 'Economic resource = право, способное создать экономическую выгоду.')
  .tf('1', 'Comparability — enhancing qualitative characteristic.', true, 'Вместе с verifiability, timeliness, understandability.')
  .mr('2', 'Составляющие faithful representation? Выберите ВСЕ.', ['Complete', 'Neutral', 'Free from error', 'Timely'], [0, 1, 2], 'Timeliness — enhancing.')
  .mcq('2', 'Информация material, если:', ['Её пропуск или искажение может повлиять на решения пользователей', 'Сумма больше $1,000', 'Её проверил аудитор', 'Она касается денег'], 'Materiality — специфична для компании.')
  .tf('2', 'Prudence означает, что можно намеренно занижать активы.', false, 'Осторожность без намеренного искажения (neutrality).')
  .mcq('3', 'Substance over form: компания «продала» склад банку, но обязана выкупить его через год дороже. Как учесть?', ['Как заём под залог склада', 'Как продажу склада', 'Как аренду', 'Не отражать'], 'По сути — финансирование.')
  .mcq('3', 'Going concern basis предполагает, что:', ['Компания будет работать в обозримом будущем', 'Компания будет ликвидирована', 'Активы оцениваются по ликвидационной стоимости', 'Компания прибыльна'], 'Иначе — break-up basis.');

C('de', 'more', ST('Double entry'))
  .mcq('2', 'Купили товар для перепродажи $2,000: $500 сразу деньгами, остальное в кредит. Проводка:', ['Dr Purchases 2,000; Cr Bank 500; Cr Payables 1,500', 'Dr Purchases 1,500; Cr Payables 1,500', 'Dr Inventory 2,000; Cr Bank 2,000', 'Dr Payables 2,000; Cr Purchases 2,000'], 'Одна покупка, два источника оплаты.')
  .tf('2', 'Сальдо по счёту purchases переносится в следующий год.', false, 'P&L-счета закрываются в конце года.')
  .mcq('3', 'Какой счёт закрывается в P&L в конце года?', ['Rent expense', 'Bank', 'Payables', 'Capital'], 'Доходы и расходы — temporary accounts.')
  .mr('3', 'Какие операции не меняют сумму активов? Выберите ВСЕ.', ['Покупатель оплатил долг', 'Купили станок за деньги', 'Получили кредит', 'Оплатили поставщику'], [0, 1], 'Кредит увеличивает активы, оплата поставщику уменьшает.')
  .mcq('4', 'Запись Dr Payables / Cr Bank сделана как Dr Bank / Cr Payables на $700. Сальдо Bank после исправления изменится на:', ['−$1,400', '−$700', '+$1,400', '0'], 'Убираем лишний дебет 700 и ставим нужный кредит 700.');

C('bpe', 'more', ST('Books of prime entry'))
  .mcq('2', 'Debit note отправляет:', ['Покупатель поставщику, прося credit note', 'Поставщик покупателю', 'Банк компании', 'Аудитор'], 'Наш запрос на уменьшение долга.')
  .tf('2', 'Сверка goods received note со счётом поставщика помогает не платить за непоставленный товар.', true, 'Three-way match: order, GRN, invoice.')
  .mcq('3', 'Итоги purchase day book за месяц: net $40,000, tax $8,000. Проводка:', ['Dr Purchases 40,000; Dr Sales tax 8,000; Cr Payables control 48,000', 'Dr Purchases 48,000; Cr Payables control 48,000', 'Dr Payables control 48,000; Cr Purchases 40,000; Cr Sales tax 8,000', 'Dr Purchases 40,000; Cr Payables 40,000'], 'Налог — input tax.')
  .mr('3', 'Что содержит обычный sales invoice? Выберите ВСЕ.', ['Номер и дата', 'Описание и количество товара', 'Сумма налога', 'Подпись аудитора'], [0, 1, 2], 'Аудитор счета не подписывает.');

C('ctl', 'more', ST('Control accounts'))
  .mcq('2', 'Dishonoured cheque покупателя в receivables control:', ['Дебет (долг восстанавливается)', 'Кредит', 'Не отражается', 'В payables control'], 'Деньги не пришли.')
  .tf('2', 'Credit balances в receivables ledger показывают в балансе как payables.', true, 'Это наши долги покупателям.')
  .mcq('3', 'Receivables control: начало $30,000, продажи в кредит $200,000, оплаты $180,000, discounts allowed $3,000, списания $2,000, contra $4,000. Конец:', ['$41,000', '$45,000', '$49,000', '$37,000'], '30 + 200 − 180 − 3 − 2 − 4 = <b>41,000</b>.')
  .mr('3', 'Что идёт в ДЕБЕТ payables control? Выберите ВСЕ.', ['Оплаты поставщикам', 'Discounts received', 'Purchase returns', 'Credit purchases'], [0, 1, 2], 'Credit purchases — кредит.')
  .mcq('4', 'Purchase returns $1,200 записаны в purchase day book как покупка. Эффект на payables control:', ['Завышен на $2,400', 'Завышен на $1,200', 'Занижен на $1,200', 'Не меняется'], 'Вместо −1,200 записали +1,200.');

C('fs', 'more', ST('IAS 1'))
  .mcq('1', 'Полный комплект отчётности по IAS 1 включает:', ['SOFP, P&L и OCI, SOCIE, cash flows, notes', 'Только баланс и P&L', 'Баланс, P&L и налоговую декларацию', 'Только cash flows'], 'Плюс сравнительные данные.')
  .tf('1', 'Accruals basis не применяется к statement of cash flows.', true, 'Cash flows — по движению денег.')
  .mcq('2', 'Расходы по функциям (cost of sales method) группируют:', ['COS, distribution, administrative', 'Зарплата, амортизация, сырьё', 'Только денежные расходы', 'По месяцам'], 'Альтернатива — by nature.')
  .mr('3', 'Что показывают в OCI? Выберите ВСЕ.', ['Revaluation surplus', 'Прибыль за год', 'Дивиденды', 'Выпуск акций'], [0], 'Прибыль — P&L; дивиденды и акции — SOCIE.')
  .mcq('3', 'Total comprehensive income =', ['Profit for the year + other comprehensive income', 'Revenue − expenses', 'Profit − dividends', 'Equity на конец'], 'Итог statement of P&L and OCI.')
  .tf('4', 'Изменение accounting policy по IAS 8 применяется ретроспективно.', true, 'С пересчётом сравнительных данных (если практически возможно).');

C('consPL', 'more', ST('Consolidated statement of P&L'))
  .mcq('2', 'Consolidated COS: P $300,000, S $200,000, intragroup sales $40,000, URP $5,000:', ['$465,000', '$500,000', '$455,000', '$505,000'], '300 + 200 − 40 + 5 = <b>465,000</b>.')
  .tf('2', 'Проценты, которые S платит P по внутригрупповому кредиту, исключаются.', true, 'Доход P и расход S взаимно уничтожаются.')
  .mcq('3', 'Profit for the year группы $120,000, NCI share $15,000. Profit attributable to owners of P:', ['$105,000', '$120,000', '$135,000', '$15,000'], '120 − 15 = <b>105,000</b>.')
  .mr('4', 'Что уменьшает NCI share of profit? Выберите ВСЕ.', ['URP, если продавала S', 'Доп. амортизация по FV adjustment S', 'URP, если продавала P', 'Impairment goodwill (NCI по FV)'], [0, 1, 3], 'URP продавца P на NCI не влияет.');

C('gw', 'more', ST('Consolidated SOFP: goodwill'))
  .mcq('2', 'NCI proportionate: S net assets $400,000, NCI 25%. NCI при покупке:', ['$100,000', '$300,000', '$400,000', '$25,000'], '25% × 400,000.')
  .tf('3', 'Goodwill при NCI по fair value больше, чем при proportionate методе (обычно).', true, 'Включает долю goodwill, относящуюся к NCI.')
  .mcq('3', 'Contingent consideration при покупке S учитывают:', ['По fair value на дату покупки в consideration', 'Только когда выплатят', 'Не учитывают', 'Как расход'], 'IFRS 3.')
  .mcq('4', 'Deferred consideration $110,000 через год, ставка 10%. Сумма в consideration:', ['$100,000', '$110,000', '$121,000', '$99,000'], 'PV: 110,000 / 1.10 = <b>100,000</b>.');

C('reval', 'more2', ST('Tangible non-current assets'))
  .tf('2', 'Revaluation surplus можно сразу распределить как дивиденды.', false, 'Он не реализован.')
  .mcq('3', 'Земля cost $200,000 переоценена до $260,000, через год до $230,000. Surplus после второй переоценки:', ['$30,000', '$60,000', '$0', '$90,000'], '60,000 − 30,000 = <b>30,000</b>, расхода в P&L нет.')
  .mcq('4', 'Здание: cost $1m, прошло 10 из 50 лет, переоценено до $1.2m. Амортизация в следующем году:', ['$30,000', '$20,000', '$24,000', '$40,000'], '1,200,000 / 40 = <b>30,000</b>.');

C('grp', 'more2', ST('Group accounts'))
  .mcq('2', 'Дочерняя компания исключается из консолидации, если:', ['Почти никогда — при контроле консолидируют все дочерние', 'Она убыточна', 'Она в другой стране', 'Её деятельность отличается'], 'IFRS 10 не разрешает исключать из-за отличий.')
  .tf('3', 'Учётные политики S приводят к политикам группы до консолидации.', true, 'Uniform accounting policies.');

C('ratio', 'more', ST('Interpretation'))
  .mcq('2', 'Inventory days выросли с 40 до 70. Возможная причина:', ['Закупили запасы на будущее или продажи упали', 'Покупатели стали платить быстрее', 'Снизились проценты', 'Выросла цена акций'], 'Запасы лежат дольше.')
  .tf('2', 'Asset turnover показывает, сколько выручки приносит каждый доллар capital employed.', true, 'Revenue ÷ capital employed.')
  .mcq('3', 'ROCE = operating margin × ?', ['Asset turnover', 'Current ratio', 'Gearing', 'Interest cover'], 'PBIT/revenue × revenue/CE = PBIT/CE.')
  .mr('4', 'Ограничения анализа коэффициентов? Выберите ВСЕ.', ['Разные учётные политики компаний', 'Исторические данные', 'Сезонность на отчётную дату', 'Коэффициенты всегда точны'], [0, 1, 2], 'Ratios — только сигналы.');

C('bank', 'more', ST('Bank reconciliations'))
  .mcq('2', 'Standing order $250 за страховку есть в выписке, нет в cash book. Действие:', ['Записать в cash book (кредит)', 'Добавить в сверку', 'Игнорировать', 'Сообщить банку об ошибке'], 'Банк знает, мы нет.')
  .tf('2', 'Outstanding lodgement прибавляют к сальдо выписки при сверке.', true, 'Банк ещё не зачислил.')
  .mcq('3', 'Выписка $3,000 Cr (в нашу пользу). Unpresented cheques $1,800, outstanding lodgements $900, банк ошибочно списал $200. Исправленный cash book:', ['$2,300', '$1,900', '$2,100', '$3,500'], '3,000 + 200 − 1,800 + 900 = <b>2,300</b>.');

C('prov', 'more', ST('IAS 37'))
  .mcq('2', 'Компания публично пообещала очищать загрязнённую землю. Это:', ['Constructive obligation → provision, если отток вероятен и оценим', 'Ничего, закона нет', 'Contingent asset', 'Только раскрытие'], 'Сложившаяся практика и публичные обещания создают обязательство.')
  .tf('3', 'Провизию на реструктуризацию признают, когда утверждён детальный план и о нём объявлено затронутым лицам.', true, 'Иначе нет constructive obligation.')
  .mcq('4', 'Провизии в отчётности пересматривают:', ['На каждую отчётную дату', 'Только при создании', 'Раз в 5 лет', 'Только по требованию аудитора'], 'Корректируют до лучшей текущей оценки.');

C('sp', 'more', ST('Sales & purchases'))
  .mcq('2', 'Товары взяты на продажу с правом возврата (sale or return), ещё не приняты покупателем. Где их учесть?', ['В inventory продавца по cost', 'В revenue продавца', 'В inventory покупателя', 'Нигде'], 'Контроль ещё не перешёл.')
  .tf('3', 'Discounts allowed по IFRS 15 обычно уменьшают revenue, а не показываются как расход.', true, 'Это variable consideration.')
  .mcq('3', 'Revenue $400,000, gross margin 30%, carriage outwards $6,000. Cost of sales:', ['$280,000', '$286,000', '$274,000', '$120,000'], '70% × 400,000 = 280,000. Carriage outwards — distribution.');

export {};
