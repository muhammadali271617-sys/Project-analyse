// Уроки, пачка 4: ctl, fs, de, ppe, bpe, cf, ctx. Собственный текст курса.
export default {
  ctl: {
    blocks: [
      { k: 'explain', title: 'Control accounts', html: 'Когда покупателей и поставщиков много, личные счета каждого ведут в отдельных книгах: <b>receivables ledger</b> и <b>payables ledger</b>. В главной книге — один итоговый счёт на всех: <b>receivables ledger control account (RLCA)</b> и <b>payables ledger control account (PLCA)</b>.<br>Control account входит в двойную запись, а личные счета — memorandum. Сумма сальдо личных счетов (list of balances) должна равняться сальдо control account.' },
      { k: 'taccount', title: 'Receivables control за год', name: 'Receivables ledger control account', dr: [['Сальдо на начало', 30000], ['Продажи в кредит', 200000], ['Возвращённый чек покупателя', 1000]], cr: [['Получено от покупателей', 180000], ['Discounts allowed', 3000], ['Списанные безнадёжные долги', 2000], ['Contra с payables', 4000], ['Сальдо на конец', 42000]] },
      { k: 'explain', title: 'Что куда в PLCA', html: '<b>Кредит PLCA</b>: сальдо на начало, закупки в кредит (итог purchase day book).<br><b>Дебет PLCA</b>: оплаты поставщикам, discounts received, purchase returns, contra с receivables, сальдо на конец.' },
      { k: 'journal', title: 'Contra: покупатель одновременно наш поставщик', rows: [['Payables control', 4000, null], ['Receivables control', null, 4000]], note: 'Взаимозачёт уменьшает оба счёта.' },
      { k: 'explain', title: 'Сверка control account со списком', html: 'Если суммы не совпали, ищут ошибки. Важно понять, где ошибка:<ul><li><b>в control account</b>: ошибки в итогах day books (overcast/undercast), пропущенные записи в главной книге — исправляют журнальной записью;</li><li><b>в списке</b>: ошибка разноски на личный счёт, пропущенное сальдо, ошибка сложения — исправляют только список.</li></ul>' },
      { k: 'example', title: 'Пример: сверка', html: 'Control $48,500, список $47,900.<ol><li>Сальдо $600 пропущено в списке → список +600.</li><li>Sales day book переписан на $500 → control −500.</li><li>Счёт $250 разнесён на личный счёт дважды → список −250.</li></ol>Control: 48,500 − 500 = <b>48,000</b>. Список: 47,900 + 600 − 250 = 48,250 — ещё не сходится, ищем дальше (разница 250).' },
      { k: 'explain', title: 'Supplier statement reconciliation', html: 'Выписка поставщика сверяется с нашим счётом этого поставщика. Разницы бывают из-за времени (наш платёж в пути, счёт поставщика, который мы ещё не получили, возврат, ещё не учтённый поставщиком) и из-за ошибок (нужно исправить).' },
      { k: 'mistakes', title: 'Типичные ошибки', items: ['Ставить возвращённый чек покупателя в кредит RLCA — он увеличивает долг (дебет).', 'Исправлять control account из-за ошибки на личном счёте.', 'Ставить discounts received в кредит PLCA.', 'Думать, что сверка найдёт полностью пропущенный счёт — обе стороны занижены одинаково.', 'Включать allowance for receivables в RLCA.'] },
      { k: 'tip', html: 'Для каждой ошибки решите: она попала в итоги day book (→ control account) или только в разноску по личному счёту (→ список). Иногда задевает оба.' },
    ],
    check: [
      { q: 'Итог sales day book занижен на $400. Исправление:', o: ['RLCA +400', 'Список −400', 'RLCA −400', 'Ничего'], a: 0, ex: 'Итоги идут в control account.' },
      { q: 'Что идёт в дебет PLCA?', o: ['Purchase returns', 'Закупки в кредит', 'Сальдо на начало', 'Interest charged'], a: 0, ex: 'Уменьшает долг.' },
      { q: 'Credit balance в receivables ledger показывают в балансе как:', o: ['Payables', 'Receivables', 'Revenue', 'Не показывают'], a: 0, ex: 'Мы должны покупателю.' },
    ],
  },

  fs: {
    blocks: [
      { k: 'explain', title: 'Комплект отчётности по IAS 1', html: 'Полный комплект:<ul><li><b>Statement of financial position</b> (SOFP, баланс);</li><li><b>Statement of profit or loss and other comprehensive income</b>;</li><li><b>Statement of changes in equity</b> (SOCIE);</li><li><b>Statement of cash flows</b>;</li><li><b>Notes</b> — учётная политика и пояснения;</li><li>сравнительные данные за прошлый год.</li></ul>Активы и обязательства не сворачиваются (no offsetting), если стандарт этого не требует или не разрешает.' },
      { k: 'explain', title: 'Баланс: current и non-current', html: '<b>Current</b> — ожидается погасить или использовать в течение 12 месяцев (или операционного цикла): запасы, дебиторка, prepayments, деньги; кредиторка, accruals, overdraft, налог, часть кредита к погашению в 12 месяцев.<br><b>Non-current</b> — всё остальное: PPE, intangibles, долгосрочные кредиты, loan notes, redeemable preference shares.' },
      { k: 'explain', title: 'P&L по функциям', html: 'Revenue<br>− Cost of sales (закупки, запасы, производственная амортизация, carriage inwards)<br>= <b>Gross profit</b><br>− Distribution costs (доставка покупателям, продажи, реклама)<br>− Administrative expenses (офис, директора, бухгалтерия, безнадёжные долги)<br>+ Other income<br>= <b>Profit from operations</b><br>− Finance costs<br>= <b>Profit before tax</b><br>− Income tax expense<br>= <b>Profit for the year</b><br>+ OCI (revaluation surplus) = <b>Total comprehensive income</b>.' },
      { k: 'formula', title: 'Налог в P&L и в балансе', f: 'Tax expense = оценка текущего года ± under/over-provision прошлого года; в балансе — только оценка текущего года', calc: 'Оценка 30,000, over-provision 2,000 → expense 28,000, tax payable 30,000' },
      { k: 'example', title: 'Пример: SOCIE', html: 'На начало: share capital 100,000, share premium 20,000, revaluation surplus 15,000, retained earnings 80,000 (итого 215,000).<br>За год: выпуск акций 40,000 (номинал 25,000, premium 15,000); прибыль 35,000; переоценка +10,000; дивиденды 12,000.<br>Total equity на конец: 215,000 + 40,000 + 35,000 + 10,000 − 12,000 = <b>288,000</b>.' },
      { k: 'journal', title: 'Начисление процентов за полгода по 8% loan notes $100,000', rows: [['Finance costs', 4000, null], ['Accruals (interest payable)', null, 4000]], note: 'Finance cost — за весь год, независимо от оплаты.' },
      { k: 'explain', title: 'IAS 8 коротко', html: '<b>Change in accounting policy</b> (например, cost → revaluation, FIFO → AVCO) применяется ретроспективно. <b>Change in accounting estimate</b> (срок службы, процент резерва) — перспективно. Существенные ошибки прошлых лет исправляют ретроспективно.' },
      { k: 'mistakes', title: 'Типичные ошибки', items: ['Показывать дивиденды в P&L — они в SOCIE.', 'Ставить весь кредит в non-current, не выделив часть к погашению в 12 месяцев.', 'Включать over-provision в tax payable баланса.', 'Показывать revaluation surplus в profit for the year — это OCI.', 'Путать distribution и administrative expenses.'] },
      { k: 'tip', html: 'В задаче Section B сначала делайте рабочие расчёты (COS, амортизация, резерв, accruals, налог), потом переносите итоги в шаблон отчёта. Так легче найти ошибку.' },
    ],
    check: [
      { q: 'Где показываются дивиденды компании?', o: ['В SOCIE', 'В P&L как расход', 'В OCI', 'В cash flow только'], a: 0, ex: 'Это распределение прибыли.' },
      { q: 'Кредит $500,000 погашается по $100,000 в год. В current liabilities:', o: ['$100,000', '$500,000', '$400,000', '$0'], a: 0, ex: 'Часть в 12 месяцев.' },
      { q: 'Revaluation surplus за год показывается в:', o: ['OCI', 'Revenue', 'Other income в P&L', 'Current liabilities'], a: 0, ex: 'Other comprehensive income.' },
    ],
  },

  de: {
    blocks: [
      { k: 'explain', title: 'Уравнение баланса', html: 'Основа учёта: <b>Assets = Capital + Liabilities</b>. Любая операция меняет минимум две статьи так, что равенство сохраняется. Например, купили станок за деньги: один актив вырос, другой уменьшился. Взяли кредит: активы и обязательства выросли на одну сумму.' },
      { k: 'explain', title: 'Дебет и кредит', html: 'У каждой записи есть <b>дебет</b> (левая сторона счёта) и <b>кредит</b> (правая), и они всегда равны.<ul><li><b>Дебет увеличивает:</b> активы, расходы, drawings.</li><li><b>Кредит увеличивает:</b> обязательства, капитал, доходы.</li></ul>Подсказка DEAD CLIC: Debit — Expenses, Assets, Drawings; Credit — Liabilities, Income, Capital.' },
      { k: 'journal', title: 'Купили грузовик за $40,000: $10,000 с банка, остальное в кредит', rows: [['Non-current assets (vehicle)', 40000, null], ['Bank', null, 10000], ['Other payables', null, 30000]], note: 'Составная запись: один дебет, два кредита.' },
      { k: 'journal', title: 'Продали товар в кредит за $2,000', rows: [['Receivables', 2000, null], ['Revenue', null, 2000]], note: 'Когда покупатель заплатит: Dr Bank / Cr Receivables.' },
      { k: 'taccount', title: 'Закрываем счёт Bank за месяц', name: 'Bank', dr: [['Вклад владельца', 20000], ['От покупателей', 12000]], cr: [['Оплата поставщикам', 9000], ['Аренда', 3000], ['Сальдо на конец (c/d)', 20000]] },
      { k: 'explain', title: 'Закрытие счетов в конце года', html: 'Счета доходов и расходов (<b>temporary</b>) в конце года закрываются в P&L: их сальдо переносят, и год начинается с нуля. Счета активов, обязательств и капитала переносят сальдо на следующий год (balance b/d).' },
      { k: 'example', title: 'Пример: ошибка в стороне записи', html: 'Покупатель заплатил $2,000 за ранее записанную продажу в кредит, но бухгалтер записал Dr Bank / Cr Revenue. Выручка учтена второй раз (завышена на 2,000), а дебиторка не уменьшена (завышена на 2,000). Нужно было Cr Receivables.' },
      { k: 'mistakes', title: 'Типичные ошибки', items: ['Считать, что дебет — это всегда «хорошо», а кредит — «плохо».', 'Записывать продажу основного актива как revenue — это прибыль от выбытия.', 'Забывать, что sales returns — дебетовый счёт.', 'Вести личные расходы владельца как расходы бизнеса.', 'Переносить сальдо purchases на следующий год.'] },
      { k: 'tip', html: 'Перед записью спросите: «Какие две статьи меняются и в какую сторону?» Затем примените правило: рост актива или расхода — дебет; рост обязательства, капитала или дохода — кредит.' },
    ],
    check: [
      { q: 'Assets $120,000, liabilities $45,000. Capital?', o: ['$75,000', '$165,000', '$45,000', '$120,000'], a: 0, ex: '120 − 45.' },
      { q: 'Оплата поставщику с банка:', o: ['Dr Payables / Cr Bank', 'Dr Bank / Cr Payables', 'Dr Purchases / Cr Bank', 'Dr Payables / Cr Purchases'], a: 0, ex: 'Долг и деньги уменьшаются.' },
      { q: 'Какое сальдо обычно дебетовое?', o: ['Drawings', 'Capital', 'Revenue', 'Payables'], a: 0, ex: 'DEAD.' },
    ],
  },

  ppe: {
    blocks: [
      { k: 'explain', title: 'Что такое PPE', html: '<b>Property, plant and equipment</b> (IAS 16) — материальные активы, которые используются больше одного периода: здания, станки, транспорт, мебель. Признаются по <b>cost</b>, затем амортизируются в течение срока полезного использования. Земля обычно не амортизируется.' },
      { k: 'explain', title: 'Что входит в cost', html: 'Входит: цена покупки (за вычетом trade discount), пошлины, невозмещаемые налоги, доставка, подготовка площадки, установка, тестирование, профессиональные гонорары (архитектор, инженер).<br>Не входит: обучение персонала, общие административные расходы, ремонт, который просто поддерживает состояние (revenue expenditure).' },
      { k: 'formula', title: 'Straight line', f: '(Cost − Residual value) / Useful life', calc: '(50,000 − 5,000) / 5 = <b>9,000</b> в год' },
      { k: 'formula', title: 'Reducing balance', f: 'Carrying amount на начало года × %', calc: 'Cost 50,000, 20%: год 1 — 10,000 (CA 40,000); год 2 — 20% × 40,000 = <b>8,000</b>' },
      { k: 'example', title: 'Пример: покупка в середине года', html: 'Станок $60,000 куплен 1 апреля, 10% straight line, амортизация помесячно. Год до 31 декабря.<br>60,000 × 10% × 9/12 = <b>$4,500</b>. Если политика «полный год в год покупки» — 6,000.' },
      { k: 'journal', title: 'Амортизация за год', rows: [['Depreciation expense', 4500, null], ['Accumulated depreciation', null, 4500]], note: 'В балансе: cost − accumulated depreciation = carrying amount.' },
      { k: 'explain', title: 'Изменение оценок', html: 'Если пересмотрели срок службы или residual value, это <b>change in accounting estimate</b>: прошлые годы не пересчитывают. Новую амортизацию считают от текущего CA на оставшийся срок.<br>Пример: CA $36,000, осталось 4 года (было 6) → 36,000 / 4 = <b>9,000</b> в год.' },
      { k: 'taccount', title: 'Продажа станка: cost 60,000, амортизация 45,000, продан за 12,000', name: 'Disposal account', dr: [['Cost', 60000]], cr: [['Accumulated depreciation', 45000], ['Proceeds', 12000], ['Loss on disposal', 3000]] },
      { k: 'mistakes', title: 'Типичные ошибки', items: ['Включать обучение персонала в cost.', 'Амортизировать землю.', 'При reducing balance брать процент от cost, а не от CA.', 'Пересчитывать прошлые годы при изменении срока службы.', 'Считать прибыль от выбытия как proceeds − cost.'] },
      { k: 'tip', html: 'Всегда смотрите, как в задаче считается амортизация в год покупки и продажи: помесячно или полный год. Это одна строка в условии, но она меняет ответ.' },
    ],
    check: [
      { q: 'Cost $80,000, residual $8,000, срок 6 лет. Straight line в год?', o: ['$12,000', '$13,333', '$14,667', '$10,000'], a: 0, ex: '72,000/6.' },
      { q: 'Reducing balance 25%, cost $40,000. Амортизация за 2-й год?', o: ['$7,500', '$10,000', '$5,000', '$8,750'], a: 0, ex: '25% × 30,000.' },
      { q: 'Что НЕ входит в cost станка?', o: ['Обучение персонала', 'Доставка', 'Установка', 'Пошлина'], a: 0, ex: 'Расход периода.' },
    ],
  },

  bpe: {
    blocks: [
      { k: 'explain', title: 'Путь операции в учёте', html: '<ol><li><b>Документ</b>: счёт (invoice), credit note, debit note, goods received note, remittance advice, petty cash voucher.</li><li><b>Book of prime entry</b>: операции сначала записывают в книги первичной записи — списком, по виду.</li><li><b>Ledger</b>: итоги книг разносят в главную книгу (nominal ledger), а отдельные суммы — на личные счета покупателей и поставщиков.</li><li><b>Trial balance</b> и отчётность.</li></ol>' },
      { k: 'explain', title: 'Книги первичной записи', html: '<ul><li><b>Sales day book</b> — продажи в кредит (по счетам покупателям).</li><li><b>Purchase day book</b> — закупки в кредит.</li><li><b>Sales returns day book</b> и <b>purchase returns day book</b> — возвраты (по credit notes).</li><li><b>Cash book</b> — поступления и выплаты денег.</li><li><b>Petty cash book</b> — мелкие наличные расходы.</li><li><b>Journal</b> — всё нестандартное: исправления ошибок, амортизация, резервы, покупка ОС в кредит, закрытие счетов.</li></ul>' },
      { k: 'explain', title: 'Документы', html: '<b>Invoice</b> — счёт продавца. <b>Credit note</b> — продавец уменьшает долг покупателя (возврат, брак). <b>Debit note</b> — покупатель просит у поставщика credit note. <b>Goods received note</b> — подтверждает, что товар получен. <b>Remittance advice</b> — сопровождает оплату и говорит, какие счета оплачены.<br>Сверка заказа, GRN и счёта (<b>three-way match</b>) защищает от оплаты за непоставленный товар.' },
      { k: 'journal', title: 'Разноска итога purchase day book за месяц', rows: [['Purchases', 50000, null], ['Sales tax (input tax)', 10000, null], ['Payables control', null, 60000]], note: 'Отдельные суммы по каждому поставщику идут ещё и на личные счета в payables ledger.' },
      { k: 'journal', title: 'Получили credit note от поставщика на $600', rows: [['Payables control', 600, null], ['Purchase returns', null, 600]], note: 'Запись через purchase returns day book.' },
      { k: 'example', title: 'Пример: в какую книгу?', html: 'Продажа в кредит → sales day book. Оплата поставщику → cash book. Начисление амортизации → journal. Покупка станка в кредит → journal. Возврат товара покупателем → sales returns day book. Такси за $15 → petty cash book.' },
      { k: 'mistakes', title: 'Типичные ошибки', items: ['Путать credit note и debit note: debit note выставляет покупатель.', 'Записывать продажу в кредит в cash book.', 'Записывать амортизацию не через journal.', 'Считать личные счета в ledger частью двойной записи при наличии control account.', 'Забывать input tax при разноске purchase day book.'] },
      { k: 'tip', html: 'Задайте два вопроса: «Есть ли движение денег?» (да → cash book) и «Есть ли документ от третьей стороны?» (нет → journal).' },
    ],
    check: [
      { q: 'В какую книгу записывается амортизация?', o: ['Journal', 'Cash book', 'Purchase day book', 'Petty cash book'], a: 0, ex: 'Нестандартная запись.' },
      { q: 'Debit note отправляет:', o: ['Покупатель поставщику', 'Поставщик покупателю', 'Банк', 'Аудитор'], a: 0, ex: 'Просьба о credit note.' },
      { q: 'Итог purchase day book: net $40,000, tax $8,000. Кредит payables control?', o: ['$48,000', '$40,000', '$8,000', '$32,000'], a: 0, ex: 'Gross.' },
    ],
  },

  cf: {
    blocks: [
      { k: 'explain', title: 'Conceptual Framework', html: '<b>Conceptual Framework</b> — основа, на которой IASB строит стандарты. Он не стандарт и не отменяет IFRS, но помогает понять, почему правила такие, и решить вопросы, для которых стандарта нет.<br>Цель отчётности общего назначения — давать <b>полезную</b> информацию существующим и потенциальным инвесторам, кредиторам и займодавцам для решений о ресурсах компании.' },
      { k: 'explain', title: 'Фундаментальные характеристики', html: '<b>Relevance</b> — информация влияет на решения (predictive и confirmatory value). Её аспект — <b>materiality</b>: пропуск или искажение могут повлиять на решения; порог зависит от компании, единой цифры нет.<br><b>Faithful representation</b> — полно (complete), нейтрально (neutral), без ошибок (free from error). Сюда же <b>substance over form</b>: отражаем экономическую суть, а не юридическую форму. Prudence (осторожность в суждениях) поддерживает нейтральность, но не разрешает намеренно занижать.' },
      { k: 'explain', title: 'Усиливающие характеристики', html: '<ul><li><b>Comparability</b> — можно сравнить периоды и компании; одинаковое выглядит одинаково, разное — по-разному.</li><li><b>Verifiability</b> — независимые наблюдатели придут к схожему выводу.</li><li><b>Timeliness</b> — информация вовремя.</li><li><b>Understandability</b> — ясно для пользователя с разумными знаниями.</li></ul>' },
      { k: 'explain', title: 'Элементы отчётности', html: '<b>Asset</b> — present economic resource, <b>controlled</b> компанией в результате past events.<br><b>Liability</b> — present obligation передать economic resource в результате past events.<br><b>Equity</b> — остаточная доля в активах после вычета обязательств.<br><b>Income</b> и <b>expenses</b> — увеличения и уменьшения активов или обязательств, меняющие equity, кроме вкладов и выплат владельцам.' },
      { k: 'example', title: 'Пример: substance over form', html: 'Компания «продаёт» склад банку и обязуется выкупить его через год дороже, продолжая им пользоваться. Юридически — продажа. По сути — <b>заём под залог склада</b>: склад остаётся активом, полученные деньги — обязательство, разница в цене — проценты.' },
      { k: 'explain', title: 'Going concern и accruals', html: '<b>Going concern</b> — основное допущение: компания будет работать в обозримом будущем. Если нет — отчётность готовят на <b>break-up basis</b>.<br><b>Accruals</b> — операции отражают в периоде, когда они происходят, а не когда платят деньги.<br>Оценка (measurement): historical cost и current value (fair value, value in use, current cost).' },
      { k: 'mistakes', title: 'Типичные ошибки', items: ['Считать prudence фундаментальной характеристикой.', 'Требовать, чтобы актив был в собственности — нужен контроль.', 'Путать comparability с одинаковостью (uniformity).', 'Думать, что materiality — фиксированные 5% прибыли.', 'Считать timeliness частью faithful representation.'] },
      { k: 'tip', html: 'Запомните структуру: 2 фундаментальные (relevance, faithful representation) + 4 усиливающие (comparability, verifiability, timeliness, understandability). Вопросы часто проверяют, к какой группе относится характеристика.' },
    ],
    check: [
      { q: 'Какая характеристика усиливающая?', o: ['Timeliness', 'Relevance', 'Faithful representation', 'Materiality'], a: 0, ex: 'Enhancing.' },
      { q: 'Актив по Framework должен быть:', o: ['Под контролем компании', 'В собственности компании', 'Материальным', 'Оплачен'], a: 0, ex: 'Controlled.' },
      { q: 'Аренда склада на весь срок службы с сохранением контроля — пример:', o: ['Substance over form', 'Going concern', 'Timeliness', 'Consistency'], a: 0, ex: 'Суть важнее формы.' },
    ],
  },

  ctx: {
    blocks: [
      { k: 'explain', title: 'Зачем нужна финансовая отчётность', html: 'Финансовая отчётность рассказывает внешним пользователям, какое у компании <b>финансовое положение</b> (баланс), какой <b>результат</b> (прибыль) и как двигались <b>деньги</b>. Её главные пользователи — существующие и потенциальные <b>инвесторы, кредиторы и займодавцы</b>. Руководство не считается главным пользователем: оно получает информацию внутри компании.' },
      { k: 'explain', title: 'Пользователи и их интересы', html: '<ul><li><b>Инвесторы</b> — прибыльность, дивиденды, рост стоимости.</li><li><b>Банки и займодавцы</b> — способность вернуть кредит и проценты.</li><li><b>Поставщики</b> — заплатят ли вовремя.</li><li><b>Покупатели</b> — продолжит ли компания работать (гарантии, поставки).</li><li><b>Сотрудники</b> — стабильность, зарплата.</li><li><b>Государство и налоговые органы</b> — налоги, статистика.</li><li><b>Общество</b> — влияние на местную экономику и среду.</li></ul>' },
      { k: 'explain', title: 'Формы бизнеса', html: '<b>Sole trader</b> — один владелец, неограниченная ответственность, юридически не отделён (но в учёте отделён — business entity concept).<br><b>Partnership</b> — несколько владельцев.<br><b>Limited liability company</b> — отдельное юридическое лицо, может судиться от своего имени, акционеры отвечают только вложениями, обязана вести учёт и публиковать отчётность.' },
      { k: 'explain', title: 'Кто отвечает за отчётность', html: 'Отчётность компании готовят и подписывают <b>директора</b>. <b>Внешний аудитор</b> не готовит её, а выражает мнение, даёт ли она <b>true and fair view</b>, с разумной (не абсолютной) уверенностью. True and fair — без существенных искажений, а не точность до цента.' },
      { k: 'explain', title: 'Corporate governance', html: '<b>Corporate governance</b> — система, по которой компанией управляют и контролируют. Директора отвечают перед акционерами. <b>Audit committee</b> (обычно независимые non-executive directors) следит за подготовкой отчётности, внутренним контролем и работой внешних аудиторов.' },
      { k: 'explain', title: 'Кто устанавливает правила', html: '<b>IFRS Foundation</b> — наблюдательная организация. В неё входят:<ul><li><b>IASB</b> — разрабатывает и выпускает стандарты IFRS;</li><li><b>IFRS Interpretations Committee</b> — выпускает разъяснения (IFRIC);</li><li><b>IFRS Advisory Council</b> — консультирует, но ничего не выпускает.</li></ul>' },
      { k: 'example', title: 'Пример: financial и management accounting', html: '<b>Financial accounting</b> — для внешних пользователей, по стандартам (IFRS), за прошлый период, обязательна для компаний.<br><b>Management accounting</b> — для руководства, формат свободный, часто прогнозы и бюджеты, не регулируется стандартами. Бюджет производства — management accounting, в комплект IAS 1 не входит.' },
      { k: 'mistakes', title: 'Типичные ошибки', items: ['Считать, что отчётность готовит аудитор.', 'Думать, что аудитор гарантирует отсутствие ошибок.', 'Называть руководство главным пользователем отчётности общего назначения.', 'Приписывать Advisory Council выпуск интерпретаций.', 'Считать, что sole trader в учёте не отделён от владельца.'] },
      { k: 'tip', html: 'В вопросах о пользователях ищите связку «кто → какое решение». Банк решает о кредите → ликвидность и способность платить; инвестор решает о покупке акций → прибыль и рост.' },
    ],
    check: [
      { q: 'Кто отвечает за подготовку отчётности компании?', o: ['Директора', 'Аудиторы', 'Акционеры', 'IASB'], a: 0, ex: 'Аудитор даёт мнение.' },
      { q: 'Интерпретации IFRIC выпускает:', o: ['IFRS Interpretations Committee', 'IFRS Advisory Council', 'IASB', 'Аудиторы'], a: 0, ex: 'Advisory Council только консультирует.' },
      { q: 'Аудитор даёт:', o: ['Reasonable assurance', 'Absolute assurance', 'Гарантию отсутствия ошибок', 'Налоговую декларацию'], a: 0, ex: 'Разумная уверенность.' },
    ],
  },
};
