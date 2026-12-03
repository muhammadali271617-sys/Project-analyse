// Generated from acca-f3-trainer.html by tools/extract.py, then edited by hand.
'use strict';
import { B, CALC, JE, M, Mb, N, P, TA, TBL, bank, con, conMR, conTF, mcqNum, numQ, theory, thint, topic, tpl } from '../core.js';

/* ===== Темы 1-4: контекст, Conceptual Framework, двойная запись, первичные документы ===== */
topic('ctx','Контекст и цели финотчётности','Context and purpose of financial reporting','🏛️','A');
topic('cf','Концептуальная основа и качественные характеристики','Conceptual Framework & qualitative characteristics','🧭','B');
topic('de','Двойная запись и леджеры','Double entry & ledger accounts','⚖️','C');
topic('bpe','Документы и книги первичного учёта','Source documents & books of prime entry','📒','C');

/* ---------------- CTX ---------------- */
theory('ctx',`
<h3>Зачем нужна финансовая отчётность</h3>
<p><b>Financial reporting</b> — это представление финансовой информации о компании внешним пользователям. Цель (<b>objective of general purpose financial reporting</b> по Conceptual Framework): дать информацию, <b>полезную существующим и потенциальным инвесторам, кредиторам (lenders) и прочим кредиторам (other creditors)</b> для принятия решений о предоставлении ресурсов компании.</p>
<p><b>Financial accounting</b> — учёт и отчётность для внешних пользователей, по стандартам (IFRS), обычно за прошлый период. <b>Management accounting</b> — информация для внутренних решений (бюджеты, себестоимость, план-факт), формат свободный, взгляд вперёд.</p>
<h3>Пользователи (users) и их интересы</h3>
<table class="tbl"><tr><th>Пользователь</th><th>Что ему важно</th></tr>
<tr><td>Investors / shareholders (инвесторы)</td><td>Риск и доходность, дивиденды, стоимость акций, качество управления (stewardship)</td></tr>
<tr><td>Lenders (банки, держатели облигаций)</td><td>Способность платить проценты и вернуть долг, залог (security)</td></tr>
<tr><td>Suppliers / trade payables (поставщики)</td><td>Заплатят ли вовремя за поставки</td></tr>
<tr><td>Customers (покупатели)</td><td>Продолжит ли компания работу (гарантии, запчасти)</td></tr>
<tr><td>Employees (работники)</td><td>Стабильность, зарплата, пенсии, перспективы</td></tr>
<tr><td>Government & agencies (государство)</td><td>Налоги, статистика, регулирование</td></tr>
<tr><td>Public (общество)</td><td>Рабочие места, экология, вклад в регион</td></tr>
<tr><td>Management (руководство)</td><td>Внутреннее управление — но им доступна вся информация, поэтому они <b>не основной</b> адресат general purpose FS</td></tr></table>
<div class="plant"><b>Пример с завода.</b> Завод бытовой техники «ТехноДом» берёт кредит на новую линию по сборке холодильников. Банк смотрит на interest cover и залог; поставщик компрессоров — на payables days; дилеры — на то, будет ли завод обслуживать гарантию через 3 года.</div>
<h3>Формы бизнеса (types of business entity)</h3>
<ul><li><b>Sole trader</b> (ИП) — один владелец, <b>unlimited liability</b> (отвечает личным имуществом). Юридически бизнес не отделён от владельца, но в учёте действует <b>business entity concept</b> — бизнес учитывается отдельно.</li>
<li><b>Partnership</b> (товарищество) — 2+ партнёра, как правило неограниченная ответственность.</li>
<li><b>Limited liability company</b> — <b>separate legal entity</b> (отдельное юрлицо), ответственность акционеров ограничена суммой вклада в акции; управление отделено от собственности (директора vs акционеры); обязательна публикация отчётности и часто аудит.</li></ul>
<h3>Регулирование (regulatory framework)</h3>
<ul><li><b>IFRS Foundation</b> — надзорный орган: финансирует, назначает членов IASB, контролирует.</li>
<li><b>IASB</b> (International Accounting Standards Board) — разрабатывает и выпускает <b>IFRS</b>.</li>
<li><b>IFRS Interpretations Committee</b> — выпускает <b>интерпретации</b> (IFRIC) по спорным вопросам применения.</li>
<li><b>IFRS Advisory Council</b> — консультирует IASB и Foundation.</li>
<li>Национальное законодательство (законы о компаниях, налоговое право) + фондовые биржи.</li></ul>
<h3>Corporate governance</h3>
<p><b>Directors</b> отвечают за подготовку отчётности и систему внутреннего контроля. <b>External auditors</b> выражают <b>мнение</b> (opinion) о том, даёт ли отчётность «true and fair view» — они НЕ готовят отчётность и не гарантируют отсутствие ошибок. <b>Audit committee</b> (из независимых non-executive directors) — надзор за отчётностью и аудитом.</p>
<h3>Состав полного комплекта (IAS 1)</h3>
<p>Statement of financial position (баланс), Statement of profit or loss and other comprehensive income (ОПиУ и прочий совокупный доход), Statement of changes in equity (изменения капитала), Statement of cash flows, Notes (примечания), а также сравнительные данные.</p>
<div class="trap"><b>Ловушка экзамена:</b> «Аудитор несёт ответственность за подготовку отчётности» — неверно. Отвечают <b>директора</b>. А «IASB выпускает интерпретации» — тоже неверно: это делает <b>IFRS Interpretations Committee</b>.</div>
<div class="hack"><b>Лайфхак:</b> запомните цепочку «<b>F</b>oundation <b>F</b>inances, <b>B</b>oard <b>B</b>uilds standards, <b>C</b>ommittee <b>C</b>larifies, <b>C</b>ouncil <b>C</b>onsults».</div>
`);
thint('ctx','Подумайте, кто КРЕДИТУЕТ компанию, кто ВЛАДЕЕТ, кто РЕГУЛИРУЕТ. IASB — стандарты, Interpretations Committee — интерпретации.');

bank('ctx','123',[
 ['Банк, выдавший заводу долгосрочный кредит','Способность выплачивать проценты и погасить долг'],
 ['Держатель облигаций (loan notes) компании','Способность выплачивать проценты и погасить долг'],
 ['Акционер, владеющий 5% акций','Доходность и риск вложений, дивиденды'],
 ['Потенциальный инвестор на фондовой бирже','Доходность и риск вложений, дивиденды'],
 ['Поставщик компрессоров, продающий в кредит на 60 дней','Способность вовремя оплатить поставки'],
 ['Дилерская сеть, продающая холодильники с гарантией 3 года','Непрерывность деятельности (будут ли гарантия и запчасти)'],
 ['Профсоюз работников завода','Стабильность занятости и оплаты труда'],
 ['Налоговый комитет','Налоги, статистика и регулирование'],
 ['Хокимият города, где расположен завод','Вклад в местную экономику и занятость'],
],['Способность выплачивать проценты и погасить долг','Доходность и риск вложений, дивиденды','Способность вовремя оплатить поставки','Непрерывность деятельности (будут ли гарантия и запчасти)','Стабильность занятости и оплаты труда','Налоги, статистика и регулирование','Вклад в местную экономику и занятость'],
(x)=>'Какая информация в первую очередь интересует этого пользователя отчётности?<br><b>'+x+'</b>',
()=>'У каждого пользователя свой основной интерес: кредиторы смотрят на погашение долга, инвесторы на риск/доходность, поставщики на краткосрочную платёжеспособность.',{mr:false});

bank('ctx','1234',[
 ['Выпускает International Financial Reporting Standards (IFRS)','IASB'],
 ['Разрабатывает стандарты и публикует exposure drafts','IASB'],
 ['Выпускает интерпретации по спорным вопросам применения IFRS','IFRS Interpretations Committee'],
 ['Назначает членов IASB и обеспечивает финансирование','IFRS Foundation'],
 ['Осуществляет надзор (governance) за всей структурой разработки стандартов','IFRS Foundation'],
 ['Даёт IASB рекомендации по приоритетам и повестке работы','IFRS Advisory Council'],
 ['Готовят финансовую отчётность компании и отвечают за неё','Директора (directors)'],
 ['Выражают мнение о том, даёт ли отчётность true and fair view','Внешние аудиторы'],
],['IASB','IFRS Interpretations Committee','IFRS Foundation','IFRS Advisory Council','Директора (directors)','Внешние аудиторы'],
(x)=>'Кто выполняет эту функцию?<br><b>'+x+'</b>',null,{mr:false});

bank('ctx','123',[
 ['Владелец отвечает по долгам бизнеса всем личным имуществом','Sole trader'],
 ['Один владелец, который сам управляет бизнесом','Sole trader'],
 ['Бизнес является отдельным юридическим лицом (separate legal entity)','Limited liability company'],
 ['Ответственность владельцев ограничена суммой, вложенной в акции','Limited liability company'],
 ['Собственность (акционеры) отделена от управления (директора)','Limited liability company'],
 ['Капитал разделён на акции, которые можно передавать','Limited liability company'],
 ['Два и более владельцев совместно ведут бизнес, прибыль делится по соглашению','Partnership'],
],['Sole trader','Partnership','Limited liability company'],
(x)=>'К какой форме бизнеса относится признак?<br><b>'+x+'</b>',null,{n:3,mrq:(l)=>'Выберите ВСЕ признаки формы <b>'+l+'</b>:'});

bank('ctx','23',[
 ['Готовится в основном для внешних пользователей','Financial accounting'],
 ['Регулируется стандартами (IFRS) и законодательством','Financial accounting'],
 ['Обычно отражает прошлые операции за период','Financial accounting'],
 ['Формат строго определён (IAS 1)','Financial accounting'],
 ['Готовится для руководства компании','Management accounting'],
 ['Включает бюджеты и прогнозы','Management accounting'],
 ['Формат свободный, определяется потребностями менеджеров','Management accounting'],
 ['Расчёт себестоимости одной стиральной машины для ценообразования','Management accounting'],
],['Financial accounting','Management accounting'],(x)=>'К какому виду учёта относится признак?<br><b>'+x+'</b>',null,{n:2});

con('ctx','1','Какова цель general purpose financial reporting согласно Conceptual Framework?',['Предоставить финансовую информацию, полезную инвесторам, кредиторам и другим заимодавцам для решений о предоставлении ресурсов компании','Рассчитать налог на прибыль к уплате','Показать руководству себестоимость каждого продукта','Гарантировать отсутствие мошенничества в компании'],'Objective — usefulness for <b>existing and potential investors, lenders and other creditors</b>. Налоговые расчёты и себестоимость — другие задачи.');
con('ctx','1','Кто несёт ответственность за подготовку финансовой отчётности компании с ограниченной ответственностью?',['Директора (directors)','Внешние аудиторы','Акционеры','IASB'],'Отчётность готовят и подписывают <b>directors</b>. Аудитор лишь выражает мнение.');
con('ctx','1','Какой из перечисленных документов НЕ входит в полный комплект отчётности по IAS 1?',['Отчёт директора о бюджете на следующий год','Statement of cash flows','Statement of changes in equity','Notes to the financial statements'],'Полный комплект: SOFP, SPLOCI, SOCIE, SOCF, notes (+ сравнительные данные). Бюджет — management accounting.');
con('ctx','2','Что означает принцип business entity concept?',['Бизнес учитывается отдельно от его владельца, даже если юридически он не отделён (sole trader)','Компания всегда является отдельным юридическим лицом','Все предприятия должны применять IFRS','Владелец не может забирать деньги из бизнеса'],'Даже у sole trader в учёте личные расходы владельца не смешиваются с бизнесом — поэтому изъятия оформляются как <b>drawings</b>.');
con('ctx','2','Почему руководство (management) не считается основным пользователем general purpose financial statements?',['Руководство может получить любую нужную информацию внутри компании','Руководство не интересуется прибылью','Руководству запрещено читать отчётность','Отчётность готовится только для налоговых органов'],'Conceptual Framework: management may obtain information internally, so it does not need to rely on general purpose reports.');
con('ctx','2','Какое утверждение о внешнем аудите верно?',['Аудитор выражает мнение о том, даёт ли отчётность true and fair view','Аудитор гарантирует, что в отчётности нет ни одной ошибки','Аудитор готовит отчётность за директоров','Аудитор назначается IASB'],'Audit gives <b>reasonable assurance</b> (не абсолютную) и мнение (opinion).');
conMR('ctx','3','Выберите ВСЕ верные утверждения о компании с ограниченной ответственностью (limited liability company):',['Компания — отдельное юридическое лицо','Акционеры отвечают по долгам компании лишь в пределах вклада в акции','Директора лично отвечают по всем долгам компании','Компания может подать в суд и быть ответчиком от своего имени','Компания не обязана вести учёт'],[0,1,3],'Separate legal entity, limited liability, может судиться от своего имени. Директора не несут неограниченной ответственности; учёт обязателен.');
con('ctx','3','Чем занимается audit committee в системе corporate governance?',['Контролирует процесс подготовки отчётности, внутренний контроль и работу внешних аудиторов','Готовит управленческие бюджеты','Выпускает стандарты IFRS для компании','Утверждает дивиденды вместо акционеров'],'Audit committee — обычно независимые non-executive directors; надзор за отчётностью, контролем и аудитом.');
conTF('ctx','3','Sole trader не является отдельным юридическим лицом, но в бухгалтерском учёте его бизнес учитывается отдельно от личных дел владельца.',true,'Это и есть business entity concept.');
conTF('ctx','4','IFRS Advisory Council выпускает обязательные к применению интерпретации IFRIC.',false,'Интерпретации выпускает IFRS Interpretations Committee. Advisory Council только консультирует.');
conMR('ctx','4','Какие из перечисленных отчётов входят в полный комплект финансовой отчётности по IAS 1? Выберите ВСЕ подходящие.',['Statement of financial position','Statement of changes in equity','Statement of cash flows','Production budget','Notes'],[0,1,2,4],'Production budget — management accounting, не входит в IAS 1.');
conTF('ctx','1','Management accounting обязательно готовится по IFRS.',false,'Management accounting не регулируется стандартами — формат определяет руководство.');

/* ---------------- CF ---------------- */
theory('cf',`
<h3>Conceptual Framework for Financial Reporting</h3>
<p>Концептуальная основа — это <b>не стандарт</b>; она задаёт понятия, на которых строятся IFRS, и помогает, когда стандарта нет.</p>
<h3>Качественные характеристики полезной информации</h3>
<p><b>Fundamental (фундаментальные):</b></p>
<ul><li><b>Relevance (уместность)</b> — информация способна повлиять на решения: имеет <b>predictive value</b> (прогнозная) и/или <b>confirmatory value</b> (подтверждающая). Часть relevance — <b>materiality</b> (существенность): пропуск или искажение могут повлиять на решения пользователей; оценивается по величине и характеру (nature) статьи.</li>
<li><b>Faithful representation (правдивое представление)</b> — <b>complete</b> (полная), <b>neutral</b> (нейтральная, без предвзятости; поддерживается <b>prudence</b> — осмотрительностью при неопределённости), <b>free from error</b> (без ошибок). Сюда же <b>substance over form</b> — отражаем экономическую суть, а не юридическую форму.</li></ul>
<p><b>Enhancing (усиливающие):</b> <b>Comparability</b> (сопоставимость между периодами и компаниями; <i>consistency</i> помогает её достичь), <b>Verifiability</b> (разные независимые наблюдатели придут к согласию), <b>Timeliness</b> (своевременность), <b>Understandability</b> (понятность для пользователя с разумными знаниями).</p>
<div class="hack"><b>Лайфхак:</b> фундаментальные — <b>R</b>elevance и <b>F</b>aithful representation («RF» как «Радио Фундамент»). Усиливающие — <b>CVTU</b>: «<b>C</b>an <b>V</b>alerie <b>T</b>ake <b>U</b>mbrella».</div>
<h3>Underlying assumption — going concern</h3>
<p>Отчётность готовится исходя из того, что компания продолжит работу в обозримом будущем. Если нет — активы оцениваются на основе ликвидации (break-up basis).</p>
<h3>Элементы отчётности (elements)</h3>
<ul><li><b>Asset</b> — a present <b>economic resource controlled</b> by the entity as a result of <b>past events</b>. Economic resource — право, способное приносить экономические выгоды.</li>
<li><b>Liability</b> — a <b>present obligation</b> of the entity to <b>transfer an economic resource</b> as a result of past events.</li>
<li><b>Equity</b> — residual interest: assets − liabilities.</li>
<li><b>Income</b> — увеличение активов / уменьшение обязательств, увеличивающее капитал (кроме взносов владельцев).</li>
<li><b>Expenses</b> — уменьшение активов / увеличение обязательств, уменьшающее капитал (кроме выплат владельцам).</li></ul>
<p><b>Recognition</b> — элемент признаётся, если соответствует определению и признание даёт уместную и правдивую информацию.</p>
<h3>Measurement bases</h3>
<p><b>Historical cost</b>; <b>current value</b>: fair value (цена продажи актива между участниками рынка), value in use (для активов) / fulfilment value (для обязательств), current cost (стоимость замещения).</p>
<h3>Прочие концепции, которые любят на экзамене</h3>
<p><b>Accruals (matching)</b> — доходы и расходы признаются, когда возникают, а не когда оплачены. <b>Consistency</b> — одинаковая учётная политика из года в год. <b>Duality</b> — каждая операция имеет два эффекта. <b>Offsetting</b> — активы и обязательства, доходы и расходы не сворачиваются, если стандарт не разрешает.</p>
<div class="plant"><b>Пример с завода.</b> Завод получил по аренде (lease) на 5 лет линию покраски корпусов стиральных машин. Юридически линия принадлежит лизингодателю, но завод контролирует её всё время полезного использования → по <b>substance over form</b> отражается right-of-use asset и обязательство.</div>
<div class="trap"><b>Ловушка экзамена:</b> prudence НЕ означает «занижать активы и завышать резервы». Сознательное занижение нарушает neutrality. Также materiality — аспект <b>relevance</b>, а не отдельная фундаментальная характеристика.</div>
`);
thint('cf','Фундаментальные: relevance (с materiality) и faithful representation (complete, neutral, free from error). Усиливающие: comparability, verifiability, timeliness, understandability.');
const CF_CHAR=[
 ['Информация помогает пользователям прогнозировать будущие денежные потоки','Relevance','predictive value'],
 ['Информация подтверждает или корректирует прошлые оценки пользователей','Relevance','confirmatory value'],
 ['Пропуск статьи мог бы повлиять на решения пользователей','Relevance','materiality — аспект relevance'],
 ['Описание включает всю информацию, необходимую для понимания явления','Faithful representation','completeness'],
 ['Информация подобрана и представлена без предвзятости','Faithful representation','neutrality'],
 ['В описании явления нет ошибок или упущений','Faithful representation','free from error'],
 ['Сделка отражается по экономической сути, а не по юридической форме','Faithful representation','substance over form'],
 ['Пользователь может сравнить показатели компании с прошлым годом и с конкурентами','Comparability','enhancing'],
 ['Разные знающие и независимые наблюдатели пришли бы к согласию, что описание правдиво','Verifiability','enhancing'],
 ['Информация доступна пользователям вовремя, чтобы повлиять на их решения','Timeliness','enhancing'],
 ['Информация классифицирована и представлена ясно и кратко','Understandability','enhancing'],
];
bank('cf','1234',CF_CHAR,['Relevance','Faithful representation','Comparability','Verifiability','Timeliness','Understandability'],
 (x)=>'Какую качественную характеристику описывает утверждение?<br><b>'+x+'</b>',null,{mrLabels:['Relevance','Faithful representation']});
bank('cf','1234',[
 ['Готовая продукция (холодильники) на складе завода','Asset'],
 ['Дебиторская задолженность дилеров','Asset'],
 ['Права на запатентованную технологию инверторного компрессора','Asset'],
 ['Деньги на расчётном счёте','Asset'],
 ['Кредит банка, подлежащий погашению','Liability'],
 ['Задолженность поставщику стали','Liability'],
 ['Обязательство по гарантийному ремонту проданных стиральных машин','Liability'],
 ['Начисленная, но не выплаченная зарплата','Liability'],
 ['Выпущенные обыкновенные акции (share capital)','Equity'],
 ['Нераспределённая прибыль (retained earnings)','Equity'],
 ['Выручка от продажи кондиционеров','Income'],
 ['Проценты, полученные по депозиту','Income'],
 ['Амортизация производственной линии','Expense'],
 ['Зарплата рабочих сборочного цеха','Expense'],
 ['Списание безнадёжной дебиторской задолженности','Expense'],
],['Asset','Liability','Equity','Income','Expense'],(x)=>'К какому элементу финансовой отчётности относится статья?<br><b>'+x+'</b>',null,{n:4});
bank('cf','23',[
 ['Стоимость актива на дату покупки, включая затраты на сделку','Historical cost'],
 ['Цена, которая была бы получена при продаже актива участникам рынка на дату оценки','Fair value'],
 ['Приведённая стоимость денежных потоков от продолжения использования актива и его выбытия','Value in use'],
 ['Стоимость, по которой можно сегодня приобрести эквивалентный актив','Current cost'],
],['Historical cost','Fair value','Value in use','Current cost'],(x)=>'Какая база оценки (measurement basis) описана?<br><b>'+x+'</b>',null,{mr:false});
conMR('cf','1','Какие характеристики являются ФУНДАМЕНТАЛЬНЫМИ (fundamental) по Conceptual Framework? Выберите ВСЕ.',['Relevance','Faithful representation','Comparability','Timeliness','Understandability'],[0,1],'Fundamental — relevance и faithful representation. Остальные — enhancing.');
conMR('cf','2','Какие характеристики являются УСИЛИВАЮЩИМИ (enhancing)? Выберите ВСЕ.',['Comparability','Verifiability','Timeliness','Understandability','Relevance'],[0,1,2,3],'Enhancing: comparability, verifiability, timeliness, understandability.');
con('cf','1','Какое допущение (underlying assumption) прямо названо в Conceptual Framework?',['Going concern','Prudence','Historical cost','Money measurement'],'Единственное underlying assumption — <b>going concern</b>.');
con('cf','2','Определение актива по Conceptual Framework (2018):',['A present economic resource controlled by the entity as a result of past events','A resource owned by the entity from which future profits are certain','Any item with a physical substance used in the business','A right to receive cash in the next 12 months'],'Ключевые слова: present, economic resource, <b>controlled</b> (не обязательно owned), past events.');
con('cf','2','Определение обязательства по Conceptual Framework:',['A present obligation of the entity to transfer an economic resource as a result of past events','A possible obligation depending on future events','Any amount the entity plans to pay next year','An amount owed by customers to the entity'],'Present obligation + transfer of economic resource + past events.');
con('cf','2','Компания продаёт склад банку и одновременно берёт его в аренду на весь оставшийся срок службы, сохраняя контроль. Какой принцип требует показать это как кредит под залог, а не как продажу?',['Substance over form','Going concern','Consistency','Timeliness'],'Экономически это заём, обеспеченный активом → substance over form (часть faithful representation).');
con('cf','3','Какое утверждение о prudence верно согласно Conceptual Framework?',['Prudence — осмотрительность при суждениях в условиях неопределённости; поддерживает нейтральность','Prudence требует всегда занижать активы и прибыль','Prudence — фундаментальная качественная характеристика','Prudence разрешает создавать скрытые резервы'],'Prudence supports neutrality; намеренное занижение недопустимо.');
con('cf','3','Materiality по Conceptual Framework — это:',['Аспект relevance, зависящий от величины и/или характера статьи для конкретной компании','Отдельная фундаментальная характеристика','Фиксированный порог 5% от прибыли, установленный IFRS','Требование округлять суммы до тысяч'],'Materiality — entity-specific aspect of relevance; единого числового порога в IFRS нет.');
con('cf','3','Какая концепция требует отражать расходы на электроэнергию цеха за декабрь в декабре, даже если счёт придёт в январе?',['Accruals','Going concern','Consistency','Business entity'],'Accruals basis: операции отражаются в периоде, когда возникают.');
conTF('cf','4','Если компания собирается прекратить деятельность, её отчётность больше не готовится на основе going concern, и активы оцениваются по ликвидационной стоимости (break-up basis).',true,'Going concern — underlying assumption; при его нарушении — break-up basis.');
conTF('cf','4','Comparability означает, что одинаковые операции у разных компаний обязательно выглядят одинаково, даже если они экономически различаются.',false,'Comparability требует, чтобы одинаковое выглядело одинаково, а РАЗНОЕ — по-разному. Uniformity ≠ comparability.');
conMR('cf','4','Какие утверждения об элементах отчётности верны? Выберите ВСЕ.',['Equity — остаточная доля в активах после вычета обязательств','Актив должен находиться в собственности компании','Взносы владельцев в капитал не являются income','Обязательство требует наличия текущей (present) обязанности'],[0,2,3],'Актив должен быть <b>под контролем</b>, а не обязательно в собственности (пример — аренда).');
con('cf','4','Компания впервые сменила метод оценки запасов с FIFO на AVCO без раскрытия. Какая характеристика пострадает больше всего?',['Comparability','Timeliness','Verifiability','Relevance'],'Смена политики без пересчёта/раскрытия мешает сравнению периодов → comparability (consistency).');

/* ---------------- DE ---------------- */
theory('de',`
<h3>Уравнение бухгалтерского баланса</h3>
<p><b>Assets = Liabilities + Capital (Equity)</b>. Расширенное: <b>Assets = Liabilities + Opening capital + Profit + Capital introduced − Drawings</b>.</p>
<h3>Правило двойной записи (double entry)</h3>
<p>Каждая операция — минимум один <b>Debit</b> и один <b>Credit</b> на равные суммы (принцип duality).</p>
<div class="hack"><b>Лайфхак DEAD CLIC:</b><br><b>D</b>ebit увеличивает: <b>E</b>xpenses, <b>A</b>ssets, <b>D</b>rawings.<br><b>C</b>redit увеличивает: <b>L</b>iabilities, <b>I</b>ncome, <b>C</b>apital.</div>
<h3>Типовые операции</h3>
<table class="tbl"><tr><th>Операция</th><th>Dr</th><th>Cr</th></tr>
<tr><td>Владелец вносит деньги</td><td>Cash/Bank</td><td>Capital</td></tr>
<tr><td>Продажа в кредит</td><td>Receivables</td><td>Revenue (Sales)</td></tr>
<tr><td>Продажа за наличные</td><td>Cash</td><td>Revenue</td></tr>
<tr><td>Покупка товаров в кредит</td><td>Purchases</td><td>Payables</td></tr>
<tr><td>Оплата поставщику</td><td>Payables</td><td>Bank</td></tr>
<tr><td>Получение от покупателя</td><td>Bank</td><td>Receivables</td></tr>
<tr><td>Покупка ОС в кредит</td><td>Non-current assets</td><td>Payables (other payables)</td></tr>
<tr><td>Владелец забирает деньги</td><td>Drawings</td><td>Bank</td></tr>
<tr><td>Владелец забирает товар</td><td>Drawings</td><td>Purchases</td></tr>
<tr><td>Возврат от покупателя (sales return)</td><td>Sales returns (Revenue)</td><td>Receivables</td></tr>
<tr><td>Возврат поставщику (purchase return)</td><td>Payables</td><td>Purchase returns</td></tr>
<tr><td>Получен кредит банка</td><td>Bank</td><td>Loan</td></tr></table>
<h3>Ledger accounts (T-счета) и закрытие</h3>
<p>Счёт «балансируется»: сумма бо́льшей стороны ставится итогом обеих сторон, разница — <b>balance c/d</b> (carried down) на меньшей стороне и <b>balance b/d</b> (brought down) на противоположной в начале следующего периода. Счета баланса (assets, liabilities, capital) переносят остаток; счета доходов и расходов закрываются на <b>P&L account</b> (statement of profit or loss).</p>
<div class="plant"><b>Пример с завода.</b> «ТехноДом» продал дилеру 50 стиральных машин по $300 в кредит: <b>Dr Receivables 15,000 / Cr Revenue 15,000</b>. Дилер заплатил половину: <b>Dr Bank 7,500 / Cr Receivables 7,500</b>. Остаток на Receivables — Dr 7,500 (актив).</div>
<div class="trap"><b>Ловушка экзамена:</b> «Bank statement показывает credit balance» — с точки зрения <b>банка</b> это его долг перед вами, т.е. у вас деньги на счёте (в вашей cash book — <b>debit</b>). Также помните: drawings товаром кредитуют <b>Purchases</b>, а не Revenue.</div>
`);
thint('de','DEAD CLIC: Debit — Expenses, Assets, Drawings; Credit — Liabilities, Income, Capital.');
(function(){
 const TX=[
  {d:'Владелец вносит в бизнес деньги на банковский счёт',dr:'Bank',cr:'Capital',w:[['Capital','Bank'],['Bank','Revenue'],['Bank','Loan']]},
  {d:'Завод продаёт холодильники дилеру в кредит',dr:'Receivables',cr:'Revenue',w:[['Revenue','Receivables'],['Bank','Revenue'],['Receivables','Inventory']]},
  {d:'Продажа кондиционеров за наличные',dr:'Cash',cr:'Revenue',w:[['Revenue','Cash'],['Receivables','Revenue'],['Cash','Receivables']]},
  {d:'Покупка комплектующих для перепродажи в кредит',dr:'Purchases',cr:'Payables',w:[['Payables','Purchases'],['Purchases','Bank'],['Inventory','Receivables']]},
  {d:'Оплата поставщику с банковского счёта',dr:'Payables',cr:'Bank',w:[['Bank','Payables'],['Purchases','Bank'],['Payables','Purchases']]},
  {d:'Получение денег от дилера (покупателя в кредит) на банковский счёт',dr:'Bank',cr:'Receivables',w:[['Receivables','Bank'],['Bank','Revenue'],['Revenue','Receivables']]},
  {d:'Покупка станка в кредит у поставщика оборудования',dr:'Non-current assets',cr:'Payables',w:[['Payables','Non-current assets'],['Purchases','Payables'],['Non-current assets','Bank']]},
  {d:'Владелец снял деньги с банковского счёта бизнеса для личных нужд',dr:'Drawings',cr:'Bank',w:[['Bank','Drawings'],['Capital','Bank'],['Expenses','Bank']]},
  {d:'Владелец забрал домой товар (стиральную машину) по себестоимости',dr:'Drawings',cr:'Purchases',w:[['Purchases','Drawings'],['Drawings','Revenue'],['Capital','Purchases']]},
  {d:'Оплачена аренда склада с банковского счёта',dr:'Rent expense',cr:'Bank',w:[['Bank','Rent expense'],['Rent expense','Payables'],['Prepayments','Rent expense']]},
  {d:'Получен банковский кредит',dr:'Bank',cr:'Loan',w:[['Loan','Bank'],['Bank','Capital'],['Bank','Revenue']]},
  {d:'Погашена часть банковского кредита',dr:'Loan',cr:'Bank',w:[['Bank','Loan'],['Interest expense','Bank'],['Loan','Capital']]},
  {d:'Покупатель вернул бракованные товары, проданные в кредит',dr:'Sales returns',cr:'Receivables',w:[['Receivables','Sales returns'],['Purchases','Receivables'],['Sales returns','Bank']]},
  {d:'Завод вернул поставщику бракованные детали, купленные в кредит',dr:'Payables',cr:'Purchase returns',w:[['Purchase returns','Payables'],['Payables','Sales returns'],['Purchases','Payables']]},
  {d:'Выплачены проценты по кредиту с банковского счёта',dr:'Interest expense',cr:'Bank',w:[['Bank','Interest expense'],['Loan','Bank'],['Interest expense','Loan']]},
  {d:'Получены проценты по депозиту на банковский счёт',dr:'Bank',cr:'Interest income',w:[['Interest income','Bank'],['Bank','Capital'],['Interest expense','Bank']]},
 ];
 tpl('de','12',function(r){const t=r.pick(TX);const amt=r.step(500,90000,50);const fm=(p)=>'Dr '+p[0]+' / Cr '+p[1];
  return {k:'mcq',q:'Какая проводка верна?<br><b>'+t.d+'</b> — $'+N(amt),o:[fm([t.dr,t.cr])].concat(t.w.map(fm)),a:0,
   ex:JE([['Dr',t.dr,amt],['Cr',t.cr,amt]])+'DEAD CLIC: рост актива/расхода/drawings — дебет; рост обязательства/дохода/капитала — кредит.'};},3);
 // which balances are debit
 const ACC=[['Inventory','Dr'],['Receivables','Dr'],['Bank (положительный остаток)','Dr'],['Drawings','Dr'],['Purchases','Dr'],['Wages expense','Dr'],['Non-current assets','Dr'],['Carriage inwards','Dr'],['Sales returns','Dr'],['Prepayments','Dr'],
  ['Payables','Cr'],['Revenue','Cr'],['Capital','Cr'],['Loan','Cr'],['Bank overdraft','Cr'],['Accumulated depreciation','Cr'],['Purchase returns','Cr'],['Accruals','Cr'],['Allowance for receivables','Cr'],['Interest income','Cr']];
 tpl('de','123',function(r){const s=r.sample(ACC,5);const side=r.pick(['Dr','Cr']);const a=s.map((x,i)=>x[1]===side?i:-1).filter(i=>i>=0);if(!a.length)return null;
  return {k:'mr',q:'Выберите ВСЕ счета, которые обычно имеют <b>'+(side==='Dr'?'дебетовый (debit)':'кредитовый (credit)')+'</b> остаток в пробном балансе:',o:s.map(x=>x[0]),a,ex:s.map(x=>'• '+x[0]+' — '+x[1]).join('<br>')+'<br>Помните: accumulated depreciation и allowance — «контр-активы» с кредитовым сальдо.'};},2);
 // accounting equation
 tpl('de','123',function(r,L){const oc=r.step(20000,200000,1000),pr=r.step(5000,60000,500),dr=r.step(2000,30000,500),ci=L>1?r.step(0,20000,1000):0;const cc=oc+pr+ci-dr;
  const mode=r.int(0,1);
  if(mode===0){return mcqNum(r,'Капитал владельца на начало года '+M(oc)+'. Прибыль за год '+M(pr)+', изъятия (drawings) '+M(dr)+(ci?', дополнительный взнос капитала '+M(ci):'')+'. Каков капитал на конец года?',cc,[oc+pr-dr-ci,oc+pr+dr+ci,oc-pr-dr+ci,oc+pr],CALC([['Opening capital',oc],['+ Profit',pr],ci?['+ Capital introduced',ci]:['',''],['− Drawings',-dr],{t:'Closing capital',v:cc}]));}
  return numQ('Капитал на начало года '+M(oc)+', на конец года '+M(cc)+'. Drawings за год '+M(dr)+(ci?', дополнительно внесено '+M(ci):'')+'. Найдите прибыль за год.',pr,CALC([['Closing capital',cc],['− Opening capital',-oc],['+ Drawings',dr],ci?['− Capital introduced',-ci]:['',''],{t:'Profit',v:pr}])+'Closing = Opening + Profit + Introduced − Drawings.');},2);
 tpl('de','12',function(r){const a=r.step(50000,400000,1000),l=r.step(10000,Math.floor(a*0.7/1000)*1000,1000);
  return mcqNum(r,'У бизнеса активы '+M(a)+' и обязательства '+M(l)+'. Чему равен капитал?',a-l,[a+l,l-a,a],'Capital = Assets − Liabilities = '+M(a)+' − '+M(l)+' = <b>'+M(a-l)+'</b>');});
 // balancing T account
 tpl('de','234',function(r){const ob=r.step(1000,20000,100),sales=[r.step(2000,30000,100),r.step(2000,30000,100)],rec=[r.step(1000,20000,100),r.step(1000,25000,100)],ret=r.step(100,2000,50);
  const dr=ob+sales[0]+sales[1],cr=rec[0]+rec[1]+ret;const bal=dr-cr;if(bal<=0)return null;
  const tacc=TA('Receivables',[['Balance b/d',ob],['Sales',sales[0]],['Sales',sales[1]]],[['Bank',rec[0]],['Bank',rec[1]],['Sales returns',ret],['Balance c/d',bal]]);
  return {k:'mcq',q:'Счёт Receivables: начальное сальдо '+M(ob)+', продажи в кредит '+M(sales[0])+' и '+M(sales[1])+', поступления от покупателей '+M(rec[0])+' и '+M(rec[1])+', возвраты '+M(ret)+'. Каково сальдо на конец периода?',
   o:['Debit balance b/d '+M(bal),'Credit balance b/d '+M(bal),'Debit balance b/d '+M(dr+cr-2*ob),'Credit balance b/d '+M(dr)],a:0,ex:tacc+'Дебетовая сторона больше → остаток c/d ставится на кредит, а balance b/d — на <b>дебет</b>: '+M(bal)+'.'};});
 // effect on equation
 const EF=[['Покупка товаров в кредит','Активы ↑, обязательства ↑'],['Оплата поставщику','Активы ↓, обязательства ↓'],['Получен кредит банка','Активы ↑, обязательства ↑'],['Владелец вносит деньги','Активы ↑, капитал ↑'],['Drawings деньгами','Активы ↓, капитал ↓'],['Получение денег от дебитора','Активы: одни ↑, другие ↓ (без изменения итога)'],['Покупка станка за деньги с банковского счёта','Активы: одни ↑, другие ↓ (без изменения итога)'],['Оплата аренды деньгами','Активы ↓, капитал ↓']];
 bank('de','12',EF,['Активы ↑, обязательства ↑','Активы ↓, обязательства ↓','Активы ↑, капитал ↑','Активы ↓, капитал ↓','Активы: одни ↑, другие ↓ (без изменения итога)'],(x)=>'Как операция влияет на уравнение A = L + C?<br><b>'+x+'</b>',(it)=>({'Активы ↑, обязательства ↑':'Получили актив и одновременно долг.','Активы ↓, обязательства ↓':'Деньги ушли на погашение долга.','Активы ↑, капитал ↑':'Владелец вложил ресурсы — капитал растёт.','Активы ↓, капитал ↓':'Деньги ушли владельцу или на расход — капитал уменьшается.','Активы: одни ↑, другие ↓ (без изменения итога)':'Один актив превратился в другой, итог не меняется.'})[it[1]]||'',{mr:false});
})();
con('de','1','Какой счёт имеет КРЕДИТОВЫЙ остаток в норме?',['Payables','Drawings','Inventory','Wages expense'],'Payables — обязательство → credit (CLIC).');
con('de','1','Что означает «balance b/d»?',['Остаток, перенесённый на начало следующего периода','Сумма всех дебетовых записей','Остаток, закрытый на P&L','Ошибка в проводке'],'b/d — brought down; c/d — carried down.');
con('de','2','Какие счета закрываются в конце года на statement of profit or loss?',['Счета доходов и расходов','Счета активов','Счета обязательств','Счёт капитала'],'Income and expense accounts переносятся в P&L; балансовые счета переносят остатки.');
con('de','2','Владелец взял товар для личного пользования. Какая проводка верна?',['Dr Drawings / Cr Purchases','Dr Purchases / Cr Drawings','Dr Drawings / Cr Revenue','Dr Capital / Cr Inventory'],'Товар уходит из бизнеса не как продажа: уменьшаем purchases (стоимость закупок), Dr Drawings.');
con('de','3','Бизнес купил грузовик за $40,000: $10,000 оплачено с банка, остальное в кредит. Какая проводка верна?',['Dr NCA 40,000; Cr Bank 10,000; Cr Payables 30,000','Dr NCA 30,000; Cr Payables 30,000','Dr Bank 10,000; Dr Payables 30,000; Cr NCA 40,000','Dr NCA 40,000; Cr Bank 40,000'],JE([['Dr','Non-current assets (vehicle)',40000],['Cr','Bank',10000],['Cr','Other payables',30000]])+'Составная проводка (compound entry).');
conTF('de','3','Если пробный баланс сходится, значит в учёте нет ошибок.',false,'Ошибки omission, commission, principle, original entry, reversal, compensating не нарушают равенство дебета и кредита.');
conTF('de','4','Sales returns увеличиваются по дебету и уменьшают выручку.',true,'Sales returns (returns inwards) — дебетовый счёт, вычитается из revenue.');
con('de','4','Бизнес получил от покупателя $2,000 за продажу, ранее записанную в кредит, но бухгалтер провёл Dr Bank / Cr Revenue. Как это влияет на отчётность?',['Revenue завышена на $2,000, receivables завышена на $2,000','Ошибок нет','Revenue занижена на $2,000','Только bank завышен на $2,000'],'Нужно было Cr Receivables. Выручка учтена дважды, дебиторка не уменьшена.');

/* ---------------- BPE ---------------- */
theory('bpe',`
<h3>Первичные документы (source documents)</h3>
<table class="tbl"><tr><th>Документ</th><th>Назначение</th></tr>
<tr><td>Quotation</td><td>Коммерческое предложение с ценой</td></tr>
<tr><td>Purchase order</td><td>Заказ покупателя поставщику</td></tr>
<tr><td>Sales order</td><td>Внутреннее подтверждение заказа продавцом</td></tr>
<tr><td>Delivery note / Despatch note</td><td>Сопровождает отгрузку товара (без цен)</td></tr>
<tr><td>Goods received note (GRN)</td><td>Внутренний документ склада о приёмке товара</td></tr>
<tr><td>Invoice</td><td>Счёт-фактура: требование оплаты</td></tr>
<tr><td>Credit note</td><td>Выставляется ПРОДАВЦОМ: уменьшение долга покупателя (возврат, брак, скидка)</td></tr>
<tr><td>Debit note</td><td>Выставляется ПОКУПАТЕЛЕМ продавцу как запрос на credit note</td></tr>
<tr><td>Statement of account</td><td>Выписка поставщика: все счета, платежи, остаток долга</td></tr>
<tr><td>Remittance advice</td><td>Уведомление покупателя о том, какие счета оплачены</td></tr>
<tr><td>Receipt</td><td>Подтверждение получения денег</td></tr></table>
<h3>Книги первичного учёта (books of prime entry)</h3>
<ul><li><b>Sales day book</b> — счета, выставленные покупателям в кредит.</li>
<li><b>Purchase day book</b> — счета поставщиков в кредит.</li>
<li><b>Sales returns day book</b> — выданные credit notes.</li>
<li><b>Purchase returns day book</b> — полученные credit notes от поставщиков.</li>
<li><b>Cash book</b> — все поступления и платежи банка (и наличных). Часто одновременно и ledger account.</li>
<li><b>Petty cash book</b> — мелкие наличные расходы.</li>
<li><b>The journal</b> — всё нестандартное: исправление ошибок, амортизация, начисления, резервы, покупка ОС в кредит, закрывающие проводки.</li></ul>
<h3>Разноска итогов (posting)</h3>
<p>Итоги Sales day book (с НДС): <b>Dr Receivables control (gross) / Cr Revenue (net) / Cr Sales tax (VAT)</b>. Каждый отдельный счёт разносится в <b>receivables ledger</b> (memorandum — аналитика по покупателям, не часть двойной записи). Аналогично Purchase day book: Dr Purchases (net), Dr Sales tax, Cr Payables control (gross).</p>
<div class="plant"><b>Пример с завода.</b> Склад «ТехноДом» принял 2,000 корпусов от поставщика — оформлен <b>GRN</b>. Через 3 дня пришёл <b>invoice</b> — записан в <b>purchase day book</b>. 30 корпусов брак — завод выписал <b>debit note</b>, поставщик ответил <b>credit note</b> → purchase returns day book.</div>
<div class="trap"><b>Ловушка экзамена:</b> credit note, полученный ОТ поставщика, идёт в <b>purchase returns day book</b>, а выданный покупателю — в <b>sales returns day book</b>. Delivery note и GRN не являются основанием для записи в day book — им является invoice.</div>
<div class="hack"><b>Лайфхак:</b> «Всё, что не влезло в специализированные книги — в journal».</div>
`);
thint('bpe','Credit sales → sales day book; credit purchases → purchase day book; возвраты → returns day books; деньги → cash book; всё нестандартное → journal.');
bank('bpe','1234',[
 ['Счёт (invoice), выставленный дилеру за отгруженные в кредит холодильники','Sales day book'],
 ['Счёт поставщика за листовую сталь, купленную в кредит','Purchase day book'],
 ['Credit note, выданный покупателю за возвращённые кондиционеры','Sales returns day book'],
 ['Credit note, полученный от поставщика за бракованные компрессоры','Purchase returns day book'],
 ['Чек, полученный от покупателя в оплату задолженности','Cash book'],
 ['Оплата поставщику банковским переводом','Cash book'],
 ['Покупка канцтоваров на $15 из кассы мелких расходов','Petty cash book'],
 ['Начисление годовой амортизации станков','Journal'],
 ['Исправление ошибки, обнаруженной в учёте','Journal'],
 ['Покупка производственной линии в кредит','Journal'],
 ['Списание безнадёжного долга дилера','Journal'],
],['Sales day book','Purchase day book','Sales returns day book','Purchase returns day book','Cash book','Petty cash book','Journal'],(x)=>'В какой книге первичного учёта (book of prime entry) будет впервые записана операция?<br><b>'+x+'</b>',null,{mrLabels:['Journal','Cash book']});
bank('bpe','123',[
 ['Документ, который склад оформляет при приёмке товара от поставщика','Goods received note'],
 ['Документ, сопровождающий отгрузку товара покупателю, без цен','Delivery note'],
 ['Документ, которым покупатель официально заказывает товар у поставщика','Purchase order'],
 ['Документ продавца, уменьшающий задолженность покупателя (например, за возврат)','Credit note'],
 ['Документ покупателя, запрашивающий у поставщика уменьшение долга','Debit note'],
 ['Документ с перечнем счетов, которые покупатель оплачивает этим платежом','Remittance advice'],
 ['Периодическая выписка поставщика со всеми счетами, оплатами и остатком долга','Statement of account'],
 ['Документ продавца с требованием оплаты за поставленный товар','Invoice'],
 ['Предварительное предложение цены до размещения заказа','Quotation'],
],['Goods received note','Delivery note','Purchase order','Credit note','Debit note','Remittance advice','Statement of account','Invoice','Quotation'],(x)=>'Как называется документ?<br><b>'+x+'</b>',null,{mr:false});
tpl('bpe','234',function(r,L){const rate=r.pick([20,15,12,10]);const n=r.int(3,5);const inv=[];for(let i=0;i<n;i++){inv.push(r.step(400,9000,10));}
 const net=inv.reduce((s,x)=>s+x,0),tax=Math.round(net*rate)/100,gross=net+tax;const ask=r.pick(['rev','rec','tax']);
 const rows=inv.map((x,i)=>['INV-'+(101+i),x,N(Math.round(x*rate)/100,2),N(x+Math.round(x*rate)/100,2)]);
 const q='Sales day book завода за неделю (sales tax '+rate+'%):'+TBL(['Счёт','Net $','Tax $','Gross $'],rows)+'Какую сумму нужно отразить '+(ask==='rev'?'по кредиту счёта <b>Revenue</b>':ask==='rec'?'по дебету <b>Receivables control account</b>':'по кредиту счёта <b>Sales tax</b>')+'?';
 const ans=ask==='rev'?net:ask==='rec'?gross:tax;const ex=JE([['Dr','Receivables control',N(gross,2)],['Cr','Revenue',N(net,2)],['Cr','Sales tax payable',N(tax,2)]]);
 return mcqNum(r,q,ans,[net,gross,tax,gross+tax,gross-tax],ex,x=>'$'+N(x,2));},2);
tpl('bpe','123',function(r){const ob=r.step(2000,30000,100),rc=r.step(10000,90000,100),pm=r.step(8000,95000,100);const cb=ob+rc-pm;
 return mcqNum(r,'Cash book (банк): остаток на начало '+M(ob)+' (debit), поступления за месяц '+M(rc)+', платежи '+M(pm)+'. Каков остаток по cash book на конец месяца?',cb,[ob-rc+pm,rc-pm,ob+rc+pm],CALC([['Opening (Dr)',ob],['+ Receipts',rc],['− Payments',-pm],{t:'Closing',v:cb}])+(cb<0?'Отрицательный остаток — <b>overdraft</b> (кредитовое сальдо в cash book).':''),Mb);});
con('bpe','1','Какой документ является основанием для записи в purchase day book?',['Invoice от поставщика','Goods received note','Purchase order','Delivery note'],'В day book записываются счета (invoices). GRN и PO лишь подтверждают заказ и приёмку.');
con('bpe','1','Receivables ledger (sales ledger) — это:',['Аналитический учёт задолженности по каждому покупателю (memorandum)','Книга, где записываются все продажи за наличные','Счёт главной книги с итоговой дебиторской задолженностью','Отчёт о выручке'],'Индивидуальные счета покупателей; итог сверяется с receivables control account.');
con('bpe','2','В какую книгу записывается начисление амортизации?',['Journal','Cash book','Purchase day book','Petty cash book'],'Амортизация — нестандартная бухгалтерская запись без документа от третьих лиц → journal.');
con('bpe','2','Итог purchase day book за месяц: net $50,000, sales tax $10,000. Как разносится итог в nominal ledger?',['Dr Purchases 50,000; Dr Sales tax 10,000; Cr Payables control 60,000','Dr Payables 60,000; Cr Purchases 60,000','Dr Purchases 60,000; Cr Payables 60,000','Dr Purchases 50,000; Cr Sales tax 10,000; Cr Payables 40,000'],JE([['Dr','Purchases',50000],['Dr','Sales tax (input tax)',10000],['Cr','Payables control',60000]]));
con('bpe','3','Поставщик прислал credit note на $600 за возвращённые бракованные детали. В какой книге и как это отразится?',['Purchase returns day book; Dr Payables 600 / Cr Purchase returns 600','Sales returns day book; Dr Sales returns / Cr Receivables','Journal; Dr Purchases / Cr Payables','Cash book; Dr Bank / Cr Payables'],'Полученный credit note уменьшает долг перед поставщиком.');
conMR('bpe','3','Какие операции записываются в journal? Выберите ВСЕ.',['Исправление ошибок','Начисление резерва по сомнительным долгам','Продажа товаров в кредит','Покупка ОС в кредит','Получение денег от покупателя'],[0,1,3],'Продажи в кредит → sales day book; поступления денег → cash book.');
conTF('bpe','4','Cash book может одновременно быть и book of prime entry, и частью double entry (ledger account).',true,'Если cash book ведётся как часть главной книги, отдельный счёт Bank в nominal ledger не нужен.');
conTF('bpe','4','Debit note выставляется продавцом покупателю для уменьшения его задолженности.',false,'Debit note выставляет ПОКУПАТЕЛЬ поставщику; продавец уменьшает долг через credit note.');


export { CF_CHAR };
