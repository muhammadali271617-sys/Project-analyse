// Generated from acca-f3-trainer.html by tools/extract.py, then edited by hand.
'use strict';
import { CALC, JE, M, MONTHS, MON_G, Mb, N, P, TA, TBL, YRS, bank, con, conMR, conTF, dt, mcqNum, theory, thint, topic, tpl } from '../core.js';

/* ===== Темы 9-12: ОС, НМА, начисления, дебиторка ===== */
topic('ppe','Основные средства и амортизация (IAS 16)','Tangible non-current assets (IAS 16)','🏭','D');
topic('int','Нематериальные активы (IAS 38)','Intangible assets (IAS 38)','💡','D');
topic('acc','Начисления и предоплаты','Accruals & prepayments','📅','D');
topic('rec','Безнадёжные долги и резерв по дебиторке','Irrecoverable debts & allowances','🧮','D');

/* ---------------- PPE ---------------- */
theory('ppe',`
<h3>Признание и первоначальная оценка</h3>
<p><b>Property, plant and equipment (PPE)</b> — материальные активы для производства, аренды или управления, используемые более одного периода. Признаются по <b>cost</b>:</p>
<ul><li>Цена покупки + импортные пошлины + невозмещаемые налоги − trade discounts;</li>
<li><b>Directly attributable costs</b>: подготовка площадки, доставка и разгрузка, монтаж и установка, <b>тестирование</b>, профессиональные гонорары (архитекторы, инженеры);</li>
<li>Оценка затрат на демонтаж и восстановление участка (если есть обязательство).</li></ul>
<p><b>Не капитализируются</b>: обучение персонала, общие административные расходы, затраты на открытие, ремонт и техобслуживание, страховка в период эксплуатации.</p>
<p><b>Capital expenditure</b> (увеличивает актив) vs <b>revenue expenditure</b> (расход периода). Улучшение, увеличивающее мощность/срок, — capital; ремонт, восстанавливающий исходное состояние, — revenue.</p>
<h3>Амортизация (depreciation)</h3>
<ul><li><b>Straight line</b>: (Cost − Residual value) / Useful life.</li>
<li><b>Reducing balance</b>: Carrying amount × %.</li>
<li><b>Units of production</b>: (Cost − RV) × произведено в году / общий ресурс.</li></ul>
<p>Начинается, когда актив <b>доступен для использования</b>. Внимательно читайте политику: <i>pro rata (по месяцам)</i> или <i>full year in year of acquisition, none in year of disposal</i>.</p>
<p>Проводка: <b>Dr Depreciation expense / Cr Accumulated depreciation</b>. Carrying amount = Cost − Accumulated depreciation.</p>
<p>Изменение срока или метода — <b>change in accounting estimate</b>: перспективно, новая амортизация = текущая балансовая стоимость (− RV) / оставшийся срок.</p>
<h3>Переоценка (revaluation model)</h3>
<p>Если применяется, то ко всему классу активов, регулярно. Увеличение: <b>Dr Cost (asset) / Dr Accumulated depreciation (обнуляем) / Cr Revaluation surplus</b> (через OCI). Амортизация далее — от переоценённой стоимости на оставшийся срок. Можно ежегодно переносить «excess depreciation» из revaluation surplus в retained earnings (через SOCIE). Уценка — сначала уменьшает surplus по этому же активу, остаток — в P&L.</p>
<h3>Выбытие (disposal)</h3>
<p><b>Profit/(loss) = Proceeds − Carrying amount на дату выбытия</b>. Через счёт Disposal: Dr Disposal / Cr Cost; Dr Acc. dep / Cr Disposal; Dr Bank (или Cost нового актива при part exchange) / Cr Disposal.</p>
<p><b>Part exchange</b>: скидка за старый актив = proceeds от выбытия; стоимость нового актива — его полная цена.</p>
<div class="plant"><b>Пример с завода.</b> Пресс для штамповки корпусов холодильников: цена $180,000, доставка $6,000, монтаж $9,000, пусконаладка $5,000, обучение операторов $3,000. Cost = <b>$200,000</b> (обучение — расход). Срок 8 лет, RV $20,000, введён 1 апреля, год заканчивается 31 декабря, pro rata: (200,000−20,000)/8 × 9/12 = <b>$16,875</b>.</div>
<div class="trap"><b>Ловушка экзамена:</b> (1) Не забудьте вычесть residual value в straight line, но НЕ в reducing balance. (2) Читайте политику по году покупки и году выбытия. (3) При переоценке amortisation считается по НОВОЙ стоимости на ОСТАВШИЙСЯ срок.</div>
<div class="hack"><b>Лайфхак:</b> для выбытия запишите «Cost − Acc dep = CA; Proceeds − CA = P/L». Две строки — и ответ.</div>
`);
thint('ppe','SL = (Cost − RV)/life; RB = CA × %. Profit on disposal = proceeds − carrying amount. Revaluation: surplus = FV − CA.');
tpl('ppe','1234',function(r,L){const items=[['Цена покупки станка',1,[50000,300000]],['Доставка до завода',1,[1000,8000]],['Монтаж и установка',1,[2000,15000]],['Тестирование перед запуском',1,[500,6000]],['Гонорар инженера-консультанта по установке',1,[1000,9000]],['Подготовка фундамента под станок',1,[2000,12000]],['Импортная пошлина',1,[2000,20000]],['Обучение операторов',0,[1000,8000]],['Страховка станка на первый год эксплуатации',0,[500,5000]],['Техобслуживание в первый год',0,[500,6000]],['Административные расходы отдела закупок',0,[500,4000]]];
 const s=[items[0]].concat(r.sample(items.slice(1),L===1?3:5)).map(x=>[x[0],x[1],r.step(x[2][0],x[2][1],100)]);const tot=s.filter(x=>x[1]).reduce((a,x)=>a+x[2],0),all=s.reduce((a,x)=>a+x[2],0);
 return mcqNum(r,'Завод приобрёл новый станок для сборки стиральных машин. Затраты:'+TBL(['Статья','$'],s.map(x=>[x[0],x[2]]))+'По какой стоимости станок признаётся в PPE (IAS 16)?',tot,[all,s[0][2],tot-s.filter(x=>x[1])[s.filter(x=>x[1]).length-1][2],all-s.filter(x=>!x[1]).slice(-1)[0]?.[2]],s.map(x=>'• '+x[0]+': '+(x[1]?'капитализируется':'<b>расход периода</b>')).join('<br>')+'<br>Cost = <b>'+M(tot)+'</b>');},3);
tpl('ppe','1234',function(r,L){const cost=r.step(20000,500000,1000),rv=L>1?r.step(0,Math.floor(cost*0.2),500):0,life=r.int(3,10),m=r.int(0,11);const pol=L>=2?r.pick(['pro','full']):'pro';
 const ann=(cost-rv)/life;const ch=pol==='pro'?ann*(12-m)/12:ann;
 return mcqNum(r,'Оборудование куплено '+dt(1,m)+' 20X4 за '+M(cost)+'. Residual value '+M(rv)+', useful life '+YRS(life)+', straight line. Финансовый год заканчивается 31 декабря. Политика: '+(pol==='pro'?'амортизация начисляется <b>помесячно (pro rata)</b>':'<b>полный год</b> амортизации в году покупки, ничего в году выбытия')+'. Какова амортизация за 20X4?',Math.round(ch),[Math.round(ann),Math.round(cost/life*(12-m)/12),Math.round(cost/life),Math.round(ann*(m)/12)].filter(x=>x>0),'Годовая: ('+M(cost)+' − '+M(rv)+') / '+life+' = '+M(Math.round(ann))+'. '+(pol==='pro'?'× '+(12-m)+'/12 = <b>'+M(Math.round(ch))+'</b>':'Полный год → <b>'+M(Math.round(ch))+'</b>'));},3);
tpl('ppe','1234',function(r,L){const cost=r.step(10000,200000,1000),pc=r.pick([10,15,20,25,30,40]),k=r.int(2,L>=3?5:3);const ca=cost*Math.pow(1-pc/100,k-1);const ch=Math.round(ca*pc/100);const accEnd=Math.round(cost-ca*(1-pc/100));const ask=L>=3?r.pick(['ch','ca']):'ch';
 if(ask==='ca')return mcqNum(r,'Погрузчик куплен в начале года 1 за '+M(cost)+', reducing balance '+pc+'% в год. Какова его carrying amount в конце года '+k+'?',Math.round(ca*(1-pc/100)),[Math.round(cost*(1-pc*k/100)),Math.round(ca),accEnd],'CA = '+N(cost)+' × (1 − '+pc/100+')<sup>'+k+'</sup> = <b>'+M(Math.round(ca*(1-pc/100)))+'</b>');
 return mcqNum(r,'Погрузчик куплен в начале года 1 за '+M(cost)+'. Амортизация — reducing balance '+pc+'% в год. Какова амортизация за год '+k+'?',ch,[Math.round(cost*pc/100),Math.round(ca),Math.round(ch*(1-pc/100)),Math.round(ca*(1-pc/100)*pc/100)],'CA на начало года '+k+' = '+N(cost)+' × (1 − '+pc/100+')<sup>'+(k-1)+'</sup> = '+M(Math.round(ca))+'. Амортизация = '+M(Math.round(ca))+' × '+pc+'% = <b>'+M(ch)+'</b>. RV в reducing balance не вычитается.');},3);
tpl('ppe','234',function(r,L){const cost=r.step(20000,300000,1000),life=r.int(4,10),yrs=r.int(1,life-1),proc=r.step(1000,Math.floor(cost*0.9),500);const acc=Math.round(cost/life*yrs);const ca=cost-acc;const pl=proc-ca;const pe=L>=3&&r.chance(0.5);
 return {k:'mcq',q:'Линия покраски куплена за '+M(cost)+', амортизировалась straight line '+YRS(life)+' без residual value. После '+YRS(yrs)+' (полных) она '+(pe?'отдана в <b>part exchange</b> при покупке новой линии; поставщик зачёл за неё '+M(proc)+', остаток оплачен деньгами':'продана за '+M(proc))+'. Каков результат от выбытия?',o:[(pl>=0?'Profit ':'Loss ')+M(Math.abs(pl)),(pl>=0?'Loss ':'Profit ')+M(Math.abs(pl)),'Profit '+M(proc),(proc-cost>=0?'Profit ':'Loss ')+M(Math.abs(proc-cost))].filter((v,i,a)=>a.indexOf(v)===i),a:0,
  ex:CALC([['Cost',cost],['Acc. depreciation ('+N(cost/life)+' × '+yrs+')',-acc],{t:'Carrying amount',v:ca},['Proceeds'+(pe?' (part-exchange allowance)':''),proc],{t:pl>=0?'Profit on disposal':'Loss on disposal',v:pl}])+TA('Disposal account',[['Cost',cost],pl>=0?['P&L — profit',pl]:['','']],[['Acc. depreciation',acc],[pe?'Cost of new asset (PX)':'Bank',proc],pl<0?['P&L — loss',-pl]:['','']])};},3);
tpl('ppe','34',function(r){const cost=r.step(100000,900000,10000),life=r.pick([20,25,40,50]),yrs=r.int(2,10),val=r.step(Math.round(cost*0.9),Math.round(cost*1.6),10000);const acc=cost/life*yrs;const ca=cost-acc;const sur=val-ca;if(sur<=0)return null;const nd=val/(life-yrs);const ask=r.pick(['sur','dep']);
 if(ask==='sur')return mcqNum(r,'Здание цеха куплено за '+M(cost)+', срок '+YRS(life)+', straight line. Через '+YRS(yrs)+' его переоценили до fair value '+M(val)+'. Какая сумма будет зачислена в revaluation surplus?',Math.round(sur),[val-cost,val,Math.round(acc),Math.round(sur+acc)],CALC([['Cost',cost],['Acc. dep ('+yrs+'/'+life+')',-Math.round(acc)],{t:'CA',v:Math.round(ca)},['Fair value',val],{t:'Revaluation surplus',v:Math.round(sur)}])+JE([['Dr','Building (cost → valuation)',val-cost],['Dr','Accumulated depreciation',Math.round(acc)],['Cr','Revaluation surplus (OCI)',Math.round(sur)]]));
 return mcqNum(r,'Здание цеха куплено за '+M(cost)+', срок '+YRS(life)+', straight line. В конце года '+yrs+' переоценено до '+M(val)+'; оставшийся срок не изменился. Какова амортизация за следующий год?',Math.round(nd),[Math.round(cost/life),Math.round(val/life),Math.round(sur/(life-yrs))],'Новая амортизация = переоценённая стоимость / оставшийся срок = '+N(val)+' / '+(life-yrs)+' = <b>'+M(Math.round(nd))+'</b>. Excess depreciation '+M(Math.round(nd-cost/life))+' можно ежегодно переносить из revaluation surplus в retained earnings.');},2);
tpl('ppe','34',function(r){const cost=r.step(50000,400000,1000),life=r.int(6,12),k=r.int(2,life-2),nl=r.int(2,8);const ca=cost-cost/life*k;const nd=ca/nl;
 return mcqNum(r,'Станок куплен за '+M(cost)+', straight line, срок '+YRS(life)+', RV ноль. В начале года '+(k+1)+' (после '+YRS(k)+') оставшийся срок пересмотрен: ещё '+YRS(nl)+'. Какова амортизация за год '+(k+1)+'?',Math.round(nd),[Math.round(cost/life),Math.round(cost/nl),Math.round(cost/(k+nl)),Math.round(ca/(life-k))].filter((x,i,a)=>a.indexOf(x)===i),'Изменение оценки — перспективно. CA = '+N(cost)+' − '+N(cost/life*k)+' = '+M(Math.round(ca))+'; / '+YRS(nl)+' = <b>'+M(Math.round(nd))+'</b>.');},2);
tpl('ppe','34',function(r){const bal=r.step(200000,900000,10000),pc=r.pick([10,20]),add=r.step(20000,150000,1000),am=r.int(1,11),dc=r.step(10000,80000,1000),dm=r.int(1,11);
 // SL on cost pro rata: rate pc% of cost per year. Opening cost includes disposed asset; disposal on month dm (end of month)
 const ch=Math.round(((bal-dc)*pc/100)+(dc*pc/100*dm/12)+(add*pc/100*(12-am)/12));
 return mcqNum(r,'PPE (cost) на 1 января '+M(bal)+'. Амортизация — '+pc+'% в год от cost (straight line), <b>помесячно</b>. '+dt(1,am)+' куплен новый станок за '+M(add)+'. В конце '+MON_G[dm-1]+' продан станок с cost '+M(dc)+' (он был в остатке на 1 января). Какова амортизация за год?',ch,[Math.round((bal+add)*pc/100),Math.round((bal+add-dc)*pc/100),Math.round(bal*pc/100),Math.round((bal-dc)*pc/100+add*pc/100*(12-am)/12)],CALC([['Остальные активы: ('+N(bal)+' − '+N(dc)+') × '+pc+'%',Math.round((bal-dc)*pc/100)],['Проданный: '+N(dc)+' × '+pc+'% × '+dm+'/12',Math.round(dc*pc/100*dm/12)],['Новый: '+N(add)+' × '+pc+'% × '+(12-am)+'/12',Math.round(add*pc/100*(12-am)/12)],{t:'Итого амортизация',v:ch}]));},2);
bank('ppe','123',[
 ['Замена двигателя конвейера, увеличивающая его производительность на 30%','Capital expenditure'],
 ['Расширение склада готовой продукции','Capital expenditure'],
 ['Покупка грузовика для доставки','Capital expenditure'],
 ['Юридические расходы при покупке земли под цех','Capital expenditure'],
 ['Плановое техобслуживание станков','Revenue expenditure'],
 ['Покраска стен цеха','Revenue expenditure'],
 ['Ремонт сломанного конвейера до исходного состояния','Revenue expenditure'],
 ['Топливо для грузовиков','Revenue expenditure'],
 ['Обучение рабочих работе на новом станке','Revenue expenditure'],
],['Capital expenditure','Revenue expenditure'],(x)=>'Как классифицировать затраты?<br><b>'+x+'</b>',null,{n:2,def:{'Capital expenditure':'создаёт или улучшает актив — капитализируется в PPE','Revenue expenditure':'поддерживает текущее состояние — расход в P&L'}});
con('ppe','1','Какая проводка отражает годовую амортизацию?',['Dr Depreciation expense / Cr Accumulated depreciation','Dr Accumulated depreciation / Cr PPE cost','Dr PPE / Cr Depreciation expense','Dr Depreciation expense / Cr Bank'],'Накопленная амортизация — контр-актив с кредитовым сальдо.');
con('ppe','1','Carrying amount актива — это:',['Cost (или переоценённая стоимость) минус накопленная амортизация','Рыночная стоимость','Цена покупки','Сумма амортизации за год'],'CA = Cost − Accumulated depreciation (− impairment).');
con('ppe','2','Изменение срока полезного использования актива учитывается:',['Перспективно — как change in accounting estimate','Ретроспективно с пересчётом прошлых лет','Через revaluation surplus','Не учитывается до выбытия'],'IAS 16 / IAS 8: изменение оценки — вперёд.');
con('ppe','2','Какой метод даёт наибольшую амортизацию в первый год (при обычных ставках)?',['Reducing balance','Straight line','Оба одинаково','Невозможно определить'],'RB — ускоренный метод: больше в начале.');
conTF('ppe','3','Если одно здание переоценивается, то весь класс зданий должен переоцениваться.',true,'IAS 16: revaluation применяется ко всему классу активов.');
con('ppe','3','Переоценка здания вниз на $30,000. Ранее по нему признан revaluation surplus $20,000. Как отразить уценку?',['$20,000 — уменьшение revaluation surplus (OCI), $10,000 — расход в P&L','$30,000 — в P&L','$30,000 — уменьшение revaluation surplus','$10,000 — в OCI, $20,000 — в P&L'],'Сначала используется surplus по этому же активу, остаток — в P&L.');
conMR('ppe','4','Какие затраты капитализируются в стоимость PPE? Выберите ВСЕ.',['Доставка и разгрузка','Профессиональные гонорары архитектора','Затраты на тестирование работоспособности','Обучение персонала','Общие административные накладные'],[0,1,2],'Обучение и административные — расход периода.');
con('ppe','4','Актив стоимостью $60,000 и накопленной амортизацией $45,000 продан за $12,000. Какая проводка отражает результат?',['Loss $3,000: Dr P&L (loss on disposal) 3,000 / Cr Disposal 3,000','Profit $12,000','Loss $48,000','Profit $3,000'],'CA = 15,000; 12,000 − 15,000 = loss 3,000.');
conTF('ppe','4','При part exchange сумма зачёта за старый актив отражается как proceeds от его выбытия.',true,'Dr NCA cost (новый) / Cr Disposal на сумму part-exchange allowance.');

/* ---------------- INT ---------------- */
theory('int',`
<h3>Что такое нематериальный актив</h3>
<p><b>Intangible asset</b> — identifiable non-monetary asset without physical substance. <b>Identifiable</b> = отделим (можно продать/лицензировать) или возникает из договорных/юридических прав.</p>
<p>Примеры: патенты, лицензии, торговые марки (купленные), программное обеспечение, капитализированные затраты на разработку.</p>
<h3>Research vs Development</h3>
<p><b>Research</b> (исследования, поиск нового знания) — <b>всегда расход</b>.</p>
<p><b>Development</b> (применение знаний для создания конкретного продукта) — <b>обязательно капитализируется</b>, если выполнены ВСЕ критерии <b>PIRATE</b>:</p>
<ul><li><b>P</b>robable future economic benefits</li><li><b>I</b>ntention to complete and use or sell</li><li><b>R</b>esources adequate to complete</li><li><b>A</b>bility to use or sell</li><li><b>T</b>echnical feasibility</li><li><b>E</b>xpenditure can be measured reliably</li></ul>
<p>Затраты до даты выполнения всех критериев — расход и <b>не восстанавливаются</b> впоследствии.</p>
<h3>Амортизация</h3>
<p>Капитализированная разработка амортизируется <b>с момента начала коммерческого производства/использования</b> (available for use) в течение срока получения выгод. Нематериальные активы с <b>неопределённым сроком</b> не амортизируются, но ежегодно тестируются на обесценение.</p>
<h3>Что нельзя признать</h3>
<p>Внутренне созданные: <b>goodwill, brands, mastheads, publishing titles, customer lists</b>, затраты на обучение, рекламу, старт-ап. Purchased goodwill возникает только при покупке бизнеса.</p>
<p>Оценка после признания: cost model; revaluation — только при наличии <b>active market</b> (редко).</p>
<div class="plant"><b>Пример с завода.</b> «ТехноДом» разрабатывает инверторный компрессор. Январь–апрель: исследование материалов $80,000 → расход. С 1 мая доказана техническая осуществимость, есть финансирование и рынок → затраты мая–декабря $240,000 капитализируются. Производство стартует 1 января следующего года, срок продаж 5 лет → амортизация $48,000 в год с января.</div>
<div class="trap"><b>Ловушка экзамена:</b> development, отвечающая критериям, капитализируется <b>обязательно</b> (не «может»). Амортизация начинается не с даты затрат, а с начала продаж/использования.</div>
<div class="hack"><b>Лайфхак:</b> «PIRATE ищет сокровища в будущем»: нет хоть одной буквы — расход.</div>
`);
thint('int','Research — расход. Development — капитализация, если PIRATE. Амортизация — с начала коммерческого производства.');
tpl('int','1234',function(r,L){const res=r.step(10000,150000,1000),pre=r.step(5000,80000,1000),dev=r.step(20000,300000,1000);const ask=r.pick(['cap','exp']);
 const q='В 20X5 завод потратил на проект «умной» стиральной машины: исследования (research) '+M(res)+'; разработка до момента выполнения всех критериев IAS 38 — '+M(pre)+'; разработка после выполнения всех критериев — '+M(dev)+'. Какая сумма '+(ask==='cap'?'капитализируется как intangible asset':'признаётся расходом в P&L за 20X5')+'?';
 return mcqNum(r,q,ask==='cap'?dev:res+pre,ask==='cap'?[dev+pre,res+pre+dev,dev-pre]:[res,res+pre+dev,pre],'Research '+M(res)+' — расход. Development до выполнения критериев '+M(pre)+' — расход (не восстанавливается). После — <b>капитализация '+M(dev)+'</b>. Расход итого '+M(res+pre)+'.');},3);
tpl('int','234',function(r,L){const cap=r.step(60000,600000,1000),life=r.int(3,10),m=r.int(0,11);const ch=Math.round(cap/life*(12-m)/12);
 return mcqNum(r,'Капитализированные затраты на разработку новой модели кондиционера — '+M(cap)+'. Коммерческое производство началось '+dt(1,m)+' 20X6. Ожидаемый срок продаж модели — '+YRS(life)+'. Год заканчивается 31 декабря, амортизация помесячно. Какова амортизация за 20X6?',ch,[Math.round(cap/life),Math.round(cap/life*m/12),Math.round(cap/(life*12)),0],'Амортизация с начала производства: '+N(cap)+' / '+life+' × '+(12-m)+'/12 = <b>'+M(ch)+'</b>.'+JE([['Dr','Amortisation expense',ch],['Cr','Accumulated amortisation',ch]]));},3);
tpl('int','34',function(r){const cap=r.step(60000,500000,1000),life=r.int(3,8),y=r.int(1,life-1);const ca=Math.round(cap-cap/life*y);
 return mcqNum(r,'Патент на технологию куплен за '+M(cap)+' в начале 20X1 и амортизируется линейно за '+YRS(life)+'. Какова carrying amount патента в конце '+y+'-го года?',ca,[Math.round(cap/life*y),cap,Math.round(cap-cap/life*(y-1))],N(cap)+' − '+N(cap/life)+' × '+y+' = <b>'+M(ca)+'</b>');},1);
bank('int','123',[
 ['Поиск новых материалов для теплоизоляции холодильников','Research'],
 ['Изучение свойств новых хладагентов в лаборатории','Research'],
 ['Поиск альтернативных технологий шумоподавления','Research'],
 ['Проектирование и испытание прототипа новой стиральной машины','Development'],
 ['Строительство пилотной линии для опытного производства','Development'],
 ['Тестирование до серийного производства новой модели компрессора','Development'],
],['Research','Development'],(x)=>'Это research или development по IAS 38?<br><b>'+x+'</b>',null,{n:2,def:{'Research':'всегда расход','Development':'капитализируется, если выполнены критерии PIRATE'}});
bank('int','234',[
 ['Купленный у другой компании патент на технологию','Признаётся как intangible asset'],
 ['Купленная лицензия на программное обеспечение ERP','Признаётся как intangible asset'],
 ['Затраты на разработку, отвечающие всем критериям IAS 38','Признаётся как intangible asset'],
 ['Купленная торговая марка','Признаётся как intangible asset'],
 ['Внутренне созданный бренд «ТехноДом»','Не признаётся (расход)'],
 ['Внутренне созданный goodwill','Не признаётся (расход)'],
 ['Список клиентов, созданный собственными силами','Не признаётся (расход)'],
 ['Расходы на обучение персонала','Не признаётся (расход)'],
 ['Рекламная кампания новой модели','Не признаётся (расход)'],
],['Признаётся как intangible asset','Не признаётся (расход)'],(x)=>'Как учесть по IAS 38?<br><b>'+x+'</b>',null,{n:2});
con('int','1','Затраты на research по IAS 38:',['Всегда признаются расходом','Капитализируются, если проект перспективен','Капитализируются по решению директоров','Относятся в запасы'],'Research — always expensed.');
con('int','1','Что означает буква T в PIRATE?',['Technical feasibility','Total cost','Taxable profit','Time period'],'Техническая осуществимость.');
con('int','2','С какого момента амортизируются капитализированные затраты на разработку?',['С начала коммерческого производства/использования','С даты первых затрат','С конца проекта разработки независимо от продаж','Не амортизируются'],'Когда актив available for use.');
con('int','2','Какое утверждение о goodwill верно для отдельной компании?',['Внутренне созданный goodwill не признаётся','Внутренне созданный goodwill признаётся по оценке директоров','Goodwill амортизируется за 5 лет','Goodwill — это материальный актив'],'Только purchased goodwill (при покупке бизнеса).');
conTF('int','3','Если затраты на разработку отвечают всем критериям IAS 38, компания может выбрать: капитализировать их или списать.',false,'Капитализация обязательна (must).');
conTF('int','3','Затраты на разработку, списанные в расходы в прошлом году, можно восстановить (капитализировать), если критерии выполнены в этом году.',false,'Ранее списанные затраты не восстанавливаются.');
conMR('int','4','Какие критерии нужны для капитализации development? Выберите ВСЕ.',['Техническая осуществимость','Намерение завершить и использовать/продать','Наличие ресурсов для завершения','Гарантия прибыли в течение 1 года','Надёжная оценка затрат'],[0,1,2,4],'Гарантия прибыли не требуется — нужны probable future economic benefits.');
con('int','4','Intangible asset с неопределённым сроком полезного использования:',['Не амортизируется, но ежегодно проверяется на обесценение','Амортизируется за 20 лет','Списывается сразу','Амортизируется за 5 лет'],'Indefinite useful life → annual impairment review.');

/* ---------------- ACC ---------------- */
theory('acc',`
<h3>Принцип начисления (accruals / matching)</h3>
<p>Расходы и доходы относятся к периоду, к которому они относятся, а не к периоду оплаты.</p>
<table class="tbl"><tr><th>Ситуация</th><th>Название</th><th>В балансе</th><th>Проводка на конец года</th></tr>
<tr><td>Расход понесён, не оплачен</td><td><b>Accrued expense</b> (accrual)</td><td>Current liability</td><td>Dr Expense / Cr Accruals</td></tr>
<tr><td>Расход оплачен заранее</td><td><b>Prepayment</b></td><td>Current asset</td><td>Dr Prepayments / Cr Expense</td></tr>
<tr><td>Доход заработан, не получен</td><td><b>Accrued income</b></td><td>Current asset</td><td>Dr Accrued income / Cr Income</td></tr>
<tr><td>Доход получен заранее</td><td><b>Deferred income</b> (income in advance)</td><td>Current liability</td><td>Dr Income / Cr Deferred income</td></tr></table>
<h3>Формула расхода за год</h3>
<p><b>Expense = Paid − Opening accrual + Closing accrual + Opening prepayment − Closing prepayment</b>.</p>
<p>Через T-счёт: на дебете — opening prepayment (b/d), оплаты, closing accrual (c/d); на кредите — opening accrual (b/d), closing prepayment (c/d), и <b>балансирующая цифра = расход в P&L</b>.</p>
<div class="plant"><b>Пример с завода.</b> Электроэнергия цеха оплачивается поквартально в конце следующего месяца. Последний счёт оплачен за период по 30 сентября. Расход за октябрь–декабрь оценивается в $36,000 → на 31 декабря <b>accrual $36,000</b>: Dr Electricity expense / Cr Accruals.<br>Аренда склада $24,000 в год оплачена 1 октября за 12 месяцев вперёд → на 31 декабря <b>prepayment</b> = 24,000 × 9/12 = $18,000; расход года = $6,000.</div>
<div class="trap"><b>Ловушка экзамена:</b> accrual — <b>обязательство</b> (увеличивает расход), prepayment — <b>актив</b> (уменьшает расход). Начальные остатки работают наоборот: opening accrual уменьшает расход года, opening prepayment увеличивает.</div>
<div class="hack"><b>Лайфхак:</b> рисуйте временную шкалу по месяцам: что оплачено и к каким месяцам относится. 90% задач решается линейкой из 12 клеток.</div>
`);
thint('acc','Expense = paid − opening accrual + closing accrual + opening prepayment − closing prepayment. Accrual — обязательство, prepayment — актив.');
tpl('acc','1234',function(r,L){const oa=r.step(0,8000,100),op=L>=2?r.step(0,6000,100):0,paid=r.step(20000,120000,100),ca=r.step(0,9000,100),cp=L>=2?r.step(0,7000,100):0;const exp=paid-oa+ca+op-cp;const kind=r.pick(['электроэнергия цеха','аренда склада','страхование оборудования','связь и интернет','охрана завода']);
 return mcqNum(r,'Статья «'+kind+'». На начало года: accrual '+M(oa)+(L>=2?', prepayment '+M(op):'')+'. Оплачено за год '+M(paid)+'. На конец года: accrual '+M(ca)+(L>=2?', prepayment '+M(cp):'')+'. Какой расход отражается в P&L за год?',exp,[paid+oa-ca-op+cp,paid+oa+ca,paid-oa+ca-op+cp,paid],TA('Expense account',[['Prepayment b/d',op],['Bank',paid],['Accrual c/d',ca]],[['Accrual b/d',oa],['Prepayment c/d',cp],['P&L (balancing)',exp]])+'Расход = '+N(paid)+' − '+N(oa)+' + '+N(ca)+' + '+N(op)+' − '+N(cp)+' = <b>'+M(exp)+'</b>');},3);
tpl('acc','1234',function(r,L){const amt=r.step(6000,60000,600),m=r.int(1,11);const pre=Math.round(amt*(m)/12);const exp=amt-pre;const ask=r.pick(['pre','exp']);
 return mcqNum(r,'1 '+MON_G[m]+' 20X5 завод оплатил годовую страховку склада готовой продукции '+M(amt)+' за 12 месяцев вперёд. Год заканчивается 31 декабря 20X5. '+(ask==='pre'?'Какой prepayment будет в отчёте о финансовом положении на 31.12.20X5?':'Какой расход по страховке за 20X5 (по этому платежу)?'),ask==='pre'?pre:exp,ask==='pre'?[exp,amt,Math.round(amt*(m+1)/12)]:[pre,amt,Math.round(amt*(12-m+1)/12)],'Период: '+MONTHS[m]+' 20X5 – '+MONTHS[(m+11)%12]+' 20X6. В 20X5 — '+(12-m)+' мес. → расход '+M(exp)+'; в 20X6 — '+m+' мес. → <b>prepayment '+M(pre)+'</b> (current asset).');},3);
tpl('acc','234',function(r,L){const q=r.step(3000,20000,100);const inc=r.step(200,3000,100);const lastPaid=r.pick([8,9,10]);// months paid to (end of month index 1-based)
 const est=q;const acc=Math.round(est*(12-lastPaid)/3);
 return mcqNum(r,'Счета за газ для литейного участка приходят поквартально в арьерс. Последний оплаченный счёт покрывает период по 30 '+(lastPaid===9?'сентября':lastPaid===8?'августа':'октября')+'. Ожидается, что следующий квартальный счёт составит '+M(q)+'. Какое accrual нужно отразить на 31 декабря?',acc,[q,Math.round(q*(12-lastPaid-1)/3),Math.round(q/3),q*2].filter(x=>x!==acc),'Не оплачено: '+(12-lastPaid)+' мес. × ('+N(q)+'/3) = <b>'+M(acc)+'</b>. Dr Gas expense / Cr Accruals.');},2);
tpl('acc','234',function(r){const annual=r.step(12000,96000,1200),m=r.int(1,11);const recv=annual;const def=Math.round(annual*m/12);
 return mcqNum(r,'Завод сдаёт в аренду часть склада. 1 '+MON_G[m]+' 20X5 арендатор заплатил '+M(recv)+' за 12 месяцев вперёд. Год заканчивается 31 декабря. Какой deferred income (обязательство) будет на 31.12.20X5?',def,[recv-def,recv,Math.round(annual*(m+1)/12)],'Доход 20X5: '+(12-m)+'/12 → '+M(recv-def)+'. Остальное — <b>deferred income '+M(def)+'</b> (current liability): Dr Rental income / Cr Deferred income.');},2);
tpl('acc','34',function(r){const old=r.step(12000,48000,1200),nw=old+r.step(1200,12000,1200),chm=r.int(3,9);const q1=old/4,q2=nw/4;// rent paid quarterly in advance on 1 Jan,1 Apr,1 Jul,1 Oct; increase effective from chm (quarter start)
 const qs=[0,3,6,9];const chq=qs.find(x=>x>=chm-1)??9;const startQ=qs.indexOf(chq);let exp=0;for(let i=0;i<4;i++)exp+=i<startQ?q1:q2;
 return mcqNum(r,'Аренда склада оплачивается поквартально вперёд 1 января, 1 апреля, 1 июля и 1 октября. Годовая ставка была '+M(old)+'; с 1 '+MON_G[chq]+' она выросла до '+M(nw)+' в год. Какой расход по аренде за год, заканчивающийся 31 декабря?',exp,[nw,old,Math.round(old+((nw-old)*(12-chq)/12))+1000,old*0+ (startQ*q2+(4-startQ)*q1)].filter(x=>x!==exp),'Кварталы до 1 '+MON_G[chq]+': '+startQ+' × '+N(q1)+'; после: '+(4-startQ)+' × '+N(q2)+'. Итого <b>'+M(exp)+'</b>. Платежи вперёд по кварталам совпадают с годом → prepayment на конец нет.');},1);
con('acc','1','Accrued expense в отчёте о финансовом положении — это:',['Current liability','Current asset','Non-current asset','Equity'],'Мы должны заплатить → обязательство.');
con('acc','1','Prepayment в отчёте о финансовом положении — это:',['Current asset','Current liability','Расход','Equity'],'Оплачено вперёд → актив.');
con('acc','2','Как closing prepayment влияет на прибыль года?',['Увеличивает прибыль (уменьшает расход)','Уменьшает прибыль','Не влияет','Уменьшает выручку'],'Dr Prepayment / Cr Expense → расход меньше.');
con('acc','2','Компания забыла начислить accrual $3,000 по зарплате на конец года. Последствия:',['Прибыль завышена на $3,000, обязательства занижены на $3,000','Прибыль занижена на $3,000','Активы завышены на $3,000','Ошибок нет'],'Не начислен расход → прибыль завышена.');
conTF('acc','3','Аренда, полученная от арендатора заранее, — это accrued income.',false,'Получено заранее — deferred income (обязательство). Accrued income — заработано, но не получено (актив).');
con('acc','3','Комиссионный доход $2,000 за декабрь будет получен в январе. Какая проводка на 31 декабря?',['Dr Accrued income 2,000 / Cr Commission income 2,000','Dr Commission income / Cr Deferred income','Dr Bank / Cr Commission income','Проводка не нужна'],'Доход заработан → признаём, актив accrued income.');
conMR('acc','4','Какие статьи являются current assets? Выберите ВСЕ.',['Prepayments','Accrued income','Accrued expenses','Deferred income'],[0,1],'Accruals и deferred income — обязательства.');
con('acc','4','Opening accrual по электроэнергии $1,500, closing prepayment $800, оплачено $14,000. Расход за год:',['$11,700','$16,300','$13,300','$12,700'],'14,000 − 1,500 − 800 = <b>11,700</b>.');

/* ---------------- REC ---------------- */
theory('rec',`
<h3>Irrecoverable (bad) debts</h3>
<p>Если долг точно не будет получен (банкротство покупателя), он списывается: <b>Dr Irrecoverable debts expense / Cr Receivables</b>.</p>
<p>Если ранее списанный долг неожиданно оплачен (<b>debt recovered</b>): <b>Dr Bank / Cr Irrecoverable debts expense</b> (уменьшаем расход). Receivables не трогаем, если долг уже был списан (или восстанавливаем и сразу закрываем — результат тот же).</p>
<h3>Allowance for receivables (резерв)</h3>
<p>Оценка той части дебиторки, которая может не быть получена (IFRS 9 — expected credit losses; на FA — обычно % от дебиторки + специфические суммы).</p>
<ul><li><b>Сначала</b> списываем безнадёжные долги, <b>потом</b> считаем резерв от оставшейся дебиторки.</li>
<li>В P&L идёт только <b>изменение</b> резерва: рост — Dr Irrecoverable debts expense / Cr Allowance; уменьшение — Dr Allowance / Cr Irrecoverable debts expense.</li>
<li>В балансе: <b>Receivables − Allowance</b> = net receivables.</li></ul>
<div class="plant"><b>Пример с завода.</b> Дебиторка дилеров $820,000. Дилер «Maishiy Texnika» обанкротился, долг $20,000 — списываем. Резерв: специфический по спорному дилеру $15,000 + 2% от остальных. Остаток: 800,000; общая часть: 2% × (800,000 − 15,000) = 15,700; итого резерв 30,700. Было 25,000 → увеличение 5,700.<br>Расход в P&L: 20,000 + 5,700 = <b>$25,700</b>; в балансе net receivables = 800,000 − 30,700 = <b>$769,300</b>.</div>
<div class="trap"><b>Ловушка экзамена:</b> (1) в P&L — не весь резерв, а изменение; (2) общий % считают от дебиторки <b>после</b> списания и <b>за минусом</b> долгов, по которым уже есть специфический резерв; (3) резерв не уменьшает receivables control account — это отдельный счёт.</div>
<div class="hack"><b>Лайфхак:</b> порядок «Списал → Посчитал резерв → Сравнил с прошлым → Изменение в P&L».</div>
`);
thint('rec','Сначала списание, потом резерв от остатка. В P&L: списания + изменение резерва − восстановленные долги.');
tpl('rec','1234',function(r,L){const rec=r.step(100000,900000,1000),wo=r.step(0,30000,500),pc=r.pick([1,2,3,4,5]),oa=r.step(1000,30000,100);const spec=L>=3?r.step(2000,20000,500):0;const rcv=L>=3&&r.chance(0.5)?r.step(500,5000,100):0;
 const left=rec-wo;const na=spec+Math.round((left-spec)*pc/100);const chg=na-oa;const ch=wo+chg-rcv;const ask=L>=2?r.pick(['pl','net']):'pl';
 const q='Дебиторская задолженность дилеров на конец года до корректировок — '+M(rec)+'. Нужно списать безнадёжный долг '+M(wo)+'. '+(spec?'Специфический резерв нужен по дилеру с долгом '+M(spec)+' (100%). ':'')+'Общий резерв — '+pc+'% от '+(spec?'остальной ':'')+'дебиторки. Резерв на начало года — '+M(oa)+'.'+(rcv?' В течение года получено '+M(rcv)+' по долгу, списанному в прошлом году.':'')+' '+(ask==='pl'?'Какой общий расход по irrecoverable debts отражается в P&L?':'Какая сумма net receivables будет в отчёте о финансовом положении?');
 const ex=CALC([['Receivables',rec],['− Write off',-wo],{t:'Receivables после списания',v:left},spec?['Специфический резерв',spec]:['',''],['Общий: '+pc+'% × '+N(left-spec),Math.round((left-spec)*pc/100)],{t:'Требуемый резерв',v:na},['− Резерв на начало',-oa],{t:'Изменение резерва',v:chg}])+(ask==='pl'?CALC([['Write off',wo],['Изменение резерва',chg],rcv?['− Recovered debt',-rcv]:['',''],{t:'Расход в P&L',v:ch}]):CALC([['Receivables',left],['− Allowance',-na],{t:'Net receivables',v:left-na}]));
 return ask==='pl'?mcqNum(r,q,ch,[wo+na-rcv,chg,wo+chg+rcv,Math.round(rec*pc/100)-oa+wo],ex,Mb):mcqNum(r,q,left-na,[rec-na,left-oa,rec-na-wo+oa,left-chg],ex);},4);
tpl('rec','12',function(r){const a=r.step(1000,40000,100),b=r.step(1000,40000,100);if(a===b)return null;const up=b>a;
 return {k:'mcq',q:'Резерв по дебиторке (allowance) на начало года '+M(a)+', требуемый на конец года — '+M(b)+'. Какая проводка нужна?',o:[up?'Dr Irrecoverable debts expense '+N(b-a)+' / Cr Allowance '+N(b-a):'Dr Allowance '+N(a-b)+' / Cr Irrecoverable debts expense '+N(a-b),up?'Dr Allowance '+N(b-a)+' / Cr Irrecoverable debts expense '+N(b-a):'Dr Irrecoverable debts expense '+N(a-b)+' / Cr Allowance '+N(a-b),'Dr Irrecoverable debts expense '+N(b)+' / Cr Allowance '+N(b),'Dr Receivables '+N(Math.abs(b-a))+' / Cr Allowance '+N(Math.abs(b-a))],a:0,ex:'В P&L отражается только изменение резерва: '+(up?'увеличение '+M(b-a)+' — расход':'уменьшение '+M(a-b)+' — уменьшает расход (доход)')+'.'};},2);
tpl('rec','123',function(r){const amt=r.step(500,20000,100);const sc=r.pick(['wo','rec']);
 if(sc==='wo')return {k:'mcq',q:'Дилер обанкротился, его долг '+M(amt)+' признан безнадёжным. Какая проводка?',o:['Dr Irrecoverable debts expense / Cr Receivables '+N(amt),'Dr Allowance / Cr Receivables '+N(amt),'Dr Receivables / Cr Irrecoverable debts expense '+N(amt),'Dr Irrecoverable debts expense / Cr Allowance '+N(amt)],a:0,ex:JE([['Dr','Irrecoverable debts expense',amt],['Cr','Receivables',amt]])};
 return {k:'mcq',q:'Долг '+M(amt)+', списанный в прошлом году как безнадёжный, неожиданно оплачен. Какая проводка?',o:['Dr Bank / Cr Irrecoverable debts expense '+N(amt),'Dr Bank / Cr Receivables '+N(amt),'Dr Receivables / Cr Revenue '+N(amt),'Dr Bank / Cr Allowance '+N(amt)],a:0,ex:'Долг уже не числится в receivables, поэтому поступление уменьшает расход (или отражается как доход):'+JE([['Dr','Bank',amt],['Cr','Irrecoverable debts expense (recovered)',amt]])};},2);
con('rec','1','Как отражается списание безнадёжного долга?',['Dr Irrecoverable debts expense / Cr Receivables','Dr Receivables / Cr Irrecoverable debts expense','Dr Allowance / Cr Bank','Dr Revenue / Cr Receivables'],'Расход и уменьшение дебиторки.');
con('rec','1','Как дебиторка показывается в отчёте о финансовом положении?',['Receivables за вычетом allowance','Receivables плюс allowance','Allowance отдельно в обязательствах','Только allowance'],'Net receivables.');
con('rec','2','Резерв уменьшился с $8,000 до $6,500. Влияние на прибыль:',['Прибыль увеличится на $1,500','Прибыль уменьшится на $6,500','Прибыль уменьшится на $1,500','Не влияет'],'Уменьшение резерва — Cr Irrecoverable debts expense.');
conTF('rec','2','Резерв по дебиторке рассчитывается до списания безнадёжных долгов.',false,'Сначала списание, затем резерв от оставшейся суммы.');
con('rec','3','Receivables $50,000 до списания $2,000. Резерв 5%, на начало $1,800. Расход в P&L:',['$2,600','$2,400','$4,500','$600'],'Резерв 5% × 48,000 = 2,400; рост 600; + списание 2,000 = <b>2,600</b>.');
conMR('rec','3','Какие проводки уменьшают расход по irrecoverable debts? Выберите ВСЕ.',['Уменьшение allowance','Получение ранее списанного долга','Списание нового безнадёжного долга','Увеличение allowance'],[0,1],'Списание и рост резерва — увеличивают расход.');
conTF('rec','4','Allowance for receivables уменьшает receivables control account.',false,'Allowance — отдельный счёт с кредитовым сальдо; control account его не включает.');
con('rec','4','Дебиторка $200,000 включает долг $5,000 к списанию. Специфический резерв нужен по $10,000, общий — 2% остальных. Каков итоговый allowance?',['$13,700','$14,000','$13,900','$13,800'],'200 − 5 = 195; 195 − 10 = 185; 2% = 3,700; + 10,000 = <b>13,700</b>.');


export {  };
