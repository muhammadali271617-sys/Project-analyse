// Generated from acca-f3-trainer.html by tools/extract.py, then edited by hand.
'use strict';
import { B, CALC, JE, M, Mb, N, P, TA, TBL, bank, con, conMR, conTF, mcqNum, numQ, r2, theory, thint, topic, tpl } from '../core.js';

/* ===== Темы 5-8: продажи и закупки, sales tax, касса, запасы ===== */
topic('sp','Продажи, закупки и скидки','Sales, purchases & discounts','🛒','D');
topic('tax','Sales tax (НДС)','Sales tax','🧾','D');
topic('cash','Cash book и petty cash','Cash & petty cash (imprest)','💵','D');
topic('inv','Запасы (IAS 2)','Inventory (IAS 2)','📦','D');

/* ---------------- SP ---------------- */
theory('sp',`
<h3>Выручка и себестоимость продаж</h3>
<p><b>Cost of sales = Opening inventory + Purchases + Carriage inwards − Purchase returns − Closing inventory</b>.<br><b>Gross profit = Revenue (net of sales returns) − Cost of sales</b>.</p>
<p><b>Carriage inwards</b> (доставка закупок до нас) → в cost of sales. <b>Carriage outwards</b> (доставка покупателям) → <b>distribution costs</b> (расходы на продажу), не в COS.</p>
<h3>Trade discount (торговая скидка)</h3>
<p>Скидка с прайс-листа за объём или постоянство. Вычитается <b>прямо в счёте</b> и <b>нигде отдельно не отражается</b>: выручка и закупки записываются уже за минусом trade discount.</p>
<h3>Settlement (early settlement / cash) discount — IFRS 15</h3>
<p>Скидка за раннюю оплату. Это <b>variable consideration</b>:</p>
<ul><li>При выставлении счёта оцениваем: <b>ожидаем, что покупатель воспользуется скидкой?</b> Если да — revenue записываем <b>за вычетом</b> скидки; если нет — по полной сумме.</li>
<li>Если ожидали, что НЕ воспользуется, а он воспользовался: <b>Dr Revenue / Cr Receivables</b> на сумму скидки.</li>
<li>Если ожидали, что воспользуется, а он не уложился в срок и заплатил полную сумму: <b>Dr Receivables (или Bank) / Cr Revenue</b> на сумму скидки.</li></ul>
<p><b>Discount received</b> (у покупателя): закупка записывается по полной сумме; если скидка получена — <b>Dr Payables (полная) / Cr Bank (оплачено) / Cr Discounts received</b> (прочий доход).</p>
<div class="plant"><b>Пример с завода.</b> «ТехноДом» продаёт дилеру 100 холодильников по прайсу $500, trade discount 10%, settlement discount 3% при оплате за 10 дней. Дилер обычно платит рано.<br>После trade discount: 100 × 500 × 90% = $45,000. Ожидаем оплату со скидкой → revenue = 45,000 × 97% = <b>$43,650</b>.<br>${JE([['Dr','Receivables',43650],['Cr','Revenue',43650]])}Если дилер заплатит через 30 дней полную сумму $45,000: Dr Bank 45,000 / Cr Receivables 43,650 / Cr Revenue 1,350.</div>
<div class="trap"><b>Ловушка экзамена:</b> trade discount никогда не попадает в учёт отдельной строкой. А settlement discount по IFRS 15 — не «расход», а корректировка выручки.</div>
<div class="hack"><b>Лайфхак:</b> сначала всегда вычитайте trade discount, потом думайте о settlement discount и налоге.</div>
`);
thint('sp','Trade discount вычитается сразу. Settlement discount: ожидаем, что возьмут → revenue за вычетом скидки. COS = OI + Purchases + carriage inwards − returns − CI.');
tpl('sp','123',function(r,L){const q=r.int(5,200),p=r.step(150,1200,10),td=r.pick([0,5,10,15,20]),sd=r.pick([2,3,4,5]);const expect=r.chance(0.5);
 const afterTd=q*p*(100-td)/100;const rev=expect?afterTd*(100-sd)/100:afterTd;
 return mcqNum(r,'Завод продал дилеру '+q+' стиральных машин по прайсу '+M(p)+' за штуку'+(td?', trade discount '+td+'%':'')+'. Дилеру предложен settlement discount '+sd+'% при оплате в течение 10 дней. На дату продажи завод '+(expect?'<b>ожидает</b>, что дилер воспользуется скидкой':'<b>не ожидает</b>, что дилер воспользуется скидкой')+'. Какую выручку (revenue) нужно признать на дату продажи?',
  r2(rev),[r2(afterTd),r2(q*p),r2(q*p*(100-sd)/100),r2(afterTd*(100+sd)/100),r2(q*p*(100-td-sd)/100)],
  CALC([['Прайс: '+q+' × '+M(p),q*p],td?['− Trade discount '+td+'%',-(q*p*td/100)]:['',''],['Сумма счёта',r2(afterTd)],expect?['− Settlement discount '+sd+'% (ожидаем)',-r2(afterTd*sd/100)]:['Settlement discount не ожидается',0],{t:'Revenue',v:r2(rev)}])+'IFRS 15: ожидаемая settlement discount уменьшает выручку сразу (variable consideration).');},3);
tpl('sp','234',function(r,L){const amt=r.step(2000,40000,100),sd=r.pick([2,2.5,3,4,5]);const disc=r2(amt*sd/100);const sc=r.int(0,1);
 if(sc===0){return {k:'mcq',q:'Счёт дилеру на '+M(amt)+' с settlement discount '+sd+'%. При продаже завод ожидал, что дилер НЕ возьмёт скидку, и признал выручку '+M(amt)+'. Однако дилер оплатил в срок со скидкой. Какая проводка отражает скидку?',o:['Dr Revenue '+N(disc,2)+' / Cr Receivables '+N(disc,2),'Dr Discount allowed expense '+N(disc,2)+' / Cr Receivables '+N(disc,2),'Dr Receivables '+N(disc,2)+' / Cr Revenue '+N(disc,2),'Проводка не нужна'],a:0,ex:'По IFRS 15 скидка корректирует выручку: '+JE([['Dr','Bank',r2(amt-disc)],['Dr','Revenue',disc],['Cr','Receivables',amt]])};}
 return {k:'mcq',q:'Счёт дилеру на '+M(amt)+' с settlement discount '+sd+'%. Завод ожидал, что дилер возьмёт скидку, и признал выручку '+M(r2(amt-disc))+'. Дилер оплатил полную сумму '+M(amt)+' после истечения срока скидки. Какая проводка верна при получении оплаты?',o:['Dr Bank '+N(amt)+'; Cr Receivables '+N(r2(amt-disc),2)+'; Cr Revenue '+N(disc,2),'Dr Bank '+N(amt)+'; Cr Receivables '+N(amt),'Dr Bank '+N(amt)+'; Cr Receivables '+N(r2(amt-disc),2)+'; Cr Discount received '+N(disc,2),'Dr Bank '+N(r2(amt-disc),2)+'; Cr Receivables '+N(r2(amt-disc),2)],a:0,ex:'Скидка не использована → выручка увеличивается на '+M(disc)+'.'+JE([['Dr','Bank',amt],['Cr','Receivables',r2(amt-disc)],['Cr','Revenue',disc]])};},2);
tpl('sp','123',function(r,L){const oi=r.step(5000,60000,500),pu=r.step(50000,400000,1000),ci_=r.step(1000,9000,100),pr=r.step(500,6000,100),co=r.step(1000,8000,100),cl=r.step(5000,70000,500);
 const cos=oi+pu+ci_-pr-cl;
 return mcqNum(r,'Данные за год: opening inventory '+M(oi)+', purchases '+M(pu)+', carriage inwards '+M(ci_)+', carriage outwards '+M(co)+', purchase returns '+M(pr)+', closing inventory '+M(cl)+'. Чему равна cost of sales?',cos,[cos+co,cos+pr*2,oi+pu-cl,cos-ci_],CALC([['Opening inventory',oi],['+ Purchases',pu],['+ Carriage inwards',ci_],['− Purchase returns',-pr],['− Closing inventory',-cl],{t:'Cost of sales',v:cos}])+'Carriage outwards '+M(co)+' — это distribution costs, в COS не включается.');},3);
tpl('sp','234',function(r){const rev=r.step(200000,900000,1000),sr=r.step(1000,15000,500),oi=r.step(10000,80000,500),pu=r.step(100000,500000,1000),cl=r.step(10000,90000,500);const cos=oi+pu-cl;const gp=rev-sr-cos;if(gp<=0)return null;
 return numQ('Revenue '+M(rev)+', sales returns '+M(sr)+', opening inventory '+M(oi)+', purchases '+M(pu)+', closing inventory '+M(cl)+'. Рассчитайте gross profit.',gp,CALC([['Revenue',rev],['− Sales returns',-sr],['Net revenue',rev-sr],['− Cost of sales ('+N(oi)+' + '+N(pu)+' − '+N(cl)+')',-cos],{t:'Gross profit',v:gp}]));},2);
tpl('sp','123',function(r){const list=r.step(1000,20000,100),td=r.pick([5,10,15,20]),sd=r.pick([2,3,5]);const after=list*(100-td)/100;const paid=r2(after*(100-sd)/100);const dr=r2(after-paid);
 return mcqNum(r,'Завод купил у поставщика компрессоры по прайсу '+M(list)+', trade discount '+td+'%, settlement discount '+sd+'% при оплате в течение 14 дней. Завод оплатил в срок. Какую сумму он отразит как <b>discount received</b>?',dr,[r2(list*sd/100),r2(list*td/100),r2(list*(td+sd)/100),paid],'Сумма счёта после trade discount: '+M(after)+'. Скидка '+sd+'% = '+M(dr)+'.'+JE([['Dr','Payables',after],['Cr','Bank',paid],['Cr','Discounts received',dr]])+'Trade discount отдельно не отражается.',x=>'$'+N(x,2));},2);
bank('sp','12',[
 ['Доставка купленных комплектующих на завод (carriage inwards)','Cost of sales'],
 ['Доставка готовых холодильников дилерам (carriage outwards)','Distribution costs'],
 ['Зарплата бухгалтерии','Administrative expenses'],
 ['Реклама новой модели кондиционера','Distribution costs'],
 ['Purchase returns (возвраты поставщикам)','Cost of sales'],
 ['Аренда офиса дирекции','Administrative expenses'],
],['Cost of sales','Distribution costs','Administrative expenses'],(x)=>'В какую строку P&L (по функции расходов) попадёт статья?<br><b>'+x+'</b>',null,{n:3,mr:false});
con('sp','1','Как отражается trade discount в учёте продавца?',['Не отражается отдельно — выручка записывается за вычетом скидки','Dr Discount allowed / Cr Receivables','Dr Revenue / Cr Discount','Как расход на продажу'],'Trade discount уменьшает цену в самом счёте.');
con('sp','1','Куда относится carriage outwards?',['Distribution costs','Cost of sales','Purchases','Inventory'],'Доставка покупателю — расход на продажу.');
con('sp','2','По IFRS 15 settlement discount, которой покупатель, как ожидается, воспользуется, учитывается как:',['Уменьшение выручки в момент продажи','Финансовый расход при оплате','Административный расход','Увеличение дебиторки'],'Variable consideration — revenue признаётся в ожидаемой сумме.');
conTF('sp','2','Discount received отражается как прочий доход (или уменьшение затрат) у покупателя, когда скидка фактически получена.',true,'Dr Payables / Cr Bank / Cr Discounts received.');
conTF('sp','3','Если продавец ожидал, что покупатель не возьмёт settlement discount, но тот взял, продавец признаёт discount allowed как отдельный операционный расход.',false,'По IFRS 15 это уменьшение revenue: Dr Revenue / Cr Receivables.');
con('sp','3','Сумма, на которую выручка отражается в отчётности, если продажа $10,000 со скидкой trade 10% и settlement 5% (ожидается использование):',['$8,550','$8,500','$9,000','$10,000'],'10,000 × 90% = 9,000; 9,000 × 95% = <b>8,550</b>.');
con('sp','4','Какая статья НЕ включается в cost of sales в отчёте по функции?',['Carriage outwards','Carriage inwards','Opening inventory','Purchase returns'],'Carriage outwards — distribution costs.');
conMR('sp','4','Выберите ВСЕ верные утверждения:',['Trade discount вычитается в счёте и отдельно не учитывается','Settlement discount может уменьшать выручку уже в момент продажи','Carriage inwards увеличивает cost of sales','Sales returns увеличивают выручку'],[0,1,2],'Sales returns уменьшают выручку.');

/* ---------------- TAX ---------------- */
theory('tax',`
<h3>Как работает sales tax (VAT, НДС)</h3>
<p>Зарегистрированный плательщик собирает налог для государства. <b>Output tax</b> — налог в цене продаж (обязательство). <b>Input tax</b> — налог в цене закупок (возмещается). <b>К уплате = Output − Input</b>. Если input больше — налог к возмещению (актив).</p>
<p>Ни выручка, ни закупки зарегистрированного плательщика <b>не включают</b> налог: они записываются <b>net</b>.</p>
<h3>Проводки</h3>
${'<table class="tbl"><tr><th>Операция</th><th>Проводка</th></tr><tr><td>Продажа в кредит $1,000 + 20%</td><td>Dr Receivables 1,200 / Cr Revenue 1,000 / Cr Sales tax 200</td></tr><tr><td>Закупка в кредит $600 + 20%</td><td>Dr Purchases 600 / Dr Sales tax 120 / Cr Payables 720</td></tr><tr><td>Уплата налога</td><td>Dr Sales tax / Cr Bank</td></tr></table>'}
<h3>Пересчёт gross ↔ net</h3>
<p>Налог из суммы <b>с налогом</b> (gross): <b>Gross × r / (100 + r)</b>. При 20%: gross × 20/120 = gross × 1/6. При 12% (Узбекистан): gross × 12/112.<br>Налог из суммы <b>без налога</b> (net): net × r/100.</p>
<div class="plant"><b>Пример с завода (ставка 12%).</b> Дилер заплатил за партию кондиционеров $56,000 с НДС. Net = 56,000 × 100/112 = $50,000; НДС = $6,000.</div>
<h3>Незарегистрированный плательщик / невозмещаемый налог</h3>
<p>Если компания не зарегистрирована (или налог не возмещается — например, по легковым автомобилям в ряде юрисдикций), налог <b>включается в стоимость</b> закупки или актива.</p>
<div class="trap"><b>Ловушка экзамена:</b> вычисляя налог из gross суммы, нельзя брать 20% от gross — нужно 20/120. И сальдо счёта sales tax обычно <b>кредитовое</b> (долг перед бюджетом).</div>
<div class="hack"><b>Лайфхак:</b> при 20% налог = gross ÷ 6; при 17.5% = gross × 7/47; при 12% = gross × 3/28.</div>
`);
thint('tax','Tax from gross = gross × r/(100+r). Payable = output − input. Нерегистрированный — налог в стоимости.');
tpl('tax','123',function(r){const rate=r.pick([20,15,12,10,17.5]);const net=r.step(1000,80000,100);const tax=r2(net*rate/100),gross=r2(net+tax);const mode=r.int(0,1);
 if(mode===0)return mcqNum(r,'Сумма продажи <b>с учётом</b> sales tax (gross) — '+M(gross)+'. Ставка налога '+rate+'%. Какова сумма налога?',tax,[r2(gross*rate/100),r2(net*rate/(100+rate)),r2(gross-net*rate/100)],'Tax = gross × '+rate+'/(100+'+rate+') = '+N(gross,2)+' × '+rate+'/'+(100+rate)+' = <b>'+M(tax)+'</b>. Net = '+M(net)+'.',x=>'$'+N(x,2));
 return mcqNum(r,'Сумма продажи <b>с учётом</b> налога '+M(gross)+', ставка '+rate+'%. Какую сумму выручки (revenue) нужно признать?',net,[gross,r2(gross*(100-rate)/100),r2(gross+tax)],'Revenue = gross × 100/(100+'+rate+') = <b>'+M(net)+'</b>. Налог '+M(tax)+' — обязательство перед бюджетом.',x=>'$'+N(x,2));},3);
tpl('tax','234',function(r,L){const rate=r.pick([20,12,15]);const ob=r.step(1000,15000,100);const sales=r.step(50000,300000,1000),pur=r.step(20000,Math.floor(sales*0.8/1000)*1000,1000),paid=ob;
 const out=sales*rate/100,inp=pur*rate/100;const grossSales=L>=3;const cb=ob+out-inp-paid;if(cb<=0)return null;
 const q='На начало квартала по счёту sales tax кредитовое сальдо '+M(ob)+' (оно было уплачено в течение квартала). За квартал: продажи '+(grossSales?'<b>с налогом</b> '+M(sales+out):'без налога '+M(sales))+', закупки без налога '+M(pur)+'. Ставка '+rate+'%. Каково сальдо счёта sales tax на конец квартала?';
 return {k:'mcq',q,o:[M(cb)+' Cr (к уплате)',M(cb)+' Dr (к возмещению)',M(cb+ob)+' Cr (к уплате)',M(r2((grossSales?sales+out:sales)*rate/100-inp))+' Cr (к уплате)'].filter((v,i,a)=>a.indexOf(v)===i),a:0,ex:TA('Sales tax',[['Bank (оплата)',paid],['Input tax',inp],['Balance c/d',cb]],[['Balance b/d',ob],['Output tax',out]])+(grossSales?'Output tax из gross: '+N(sales+out)+' × '+rate+'/'+(100+rate)+' = '+N(out)+'. ':'')+'Сальдо кредитовое → долг перед бюджетом.'};},3);
tpl('tax','12',function(r){const rate=r.pick([20,12]);const net=r.step(500,30000,50);const tax=net*rate/100;const kind=r.int(0,1);
 if(kind===0)return {k:'mcq',q:'Зарегистрированный плательщик НДС продал товары в кредит на '+M(net)+' плюс налог '+rate+'%. Какая проводка верна?',o:['Dr Receivables '+N(net+tax)+'; Cr Revenue '+N(net)+'; Cr Sales tax '+N(tax),'Dr Receivables '+N(net+tax)+'; Cr Revenue '+N(net+tax),'Dr Receivables '+N(net)+'; Dr Sales tax '+N(tax)+'; Cr Revenue '+N(net+tax),'Dr Revenue '+N(net)+'; Dr Sales tax '+N(tax)+'; Cr Receivables '+N(net+tax)],a:0,ex:JE([['Dr','Receivables',net+tax],['Cr','Revenue',net],['Cr','Sales tax payable',tax]])};
 return {k:'mcq',q:'Зарегистрированный плательщик купил материалы в кредит на '+M(net)+' плюс налог '+rate+'%. Какая проводка верна?',o:['Dr Purchases '+N(net)+'; Dr Sales tax '+N(tax)+'; Cr Payables '+N(net+tax),'Dr Purchases '+N(net+tax)+'; Cr Payables '+N(net+tax),'Dr Purchases '+N(net)+'; Cr Sales tax '+N(tax)+'; Cr Payables '+N(net-tax),'Dr Payables '+N(net+tax)+'; Cr Purchases '+N(net)+'; Cr Sales tax '+N(tax)],a:0,ex:JE([['Dr','Purchases',net],['Dr','Sales tax (input)',tax],['Cr','Payables',net+tax]])};},2);
tpl('tax','234',function(r){const rate=r.pick([20,12,15]);const cost=r.step(5000,50000,100);const del=r.step(200,2000,50);const reg=r.chance(0.5);const tax=(cost+del)*rate/100;const ans=reg?cost+del:cost+del+tax;
 return mcqNum(r,'Компания '+(reg?'<b>зарегистрирована</b>':'<b>НЕ зарегистрирована</b>')+' как плательщик sales tax. Она купила станок за '+M(cost)+' + доставка '+M(del)+', плюс налог '+rate+'% на всю сумму. По какой стоимости станок признаётся в PPE?',ans,[reg?cost+del+tax:cost+del,cost,cost+tax],reg?'Налог возмещается (input tax) → в стоимость не включается: '+M(cost+del)+'.':'Налог не возмещается → включается в стоимость актива: '+M(cost+del)+' + '+M(tax)+' = '+M(ans)+'.');},2);
con('tax','1','Сальдо счёта sales tax обычно:',['Кредитовое — долг перед налоговым органом','Дебетовое — расход компании','Всегда нулевое','Входит в выручку'],'Output tax обычно больше input tax → кредитовое сальдо.');
con('tax','1','Для зарегистрированного плательщика sales tax на продажах — это:',['Обязательство перед бюджетом, а не доход','Часть выручки','Расход компании','Актив'],'Компания — сборщик налога.');
con('tax','2','Сумма с налогом $4,800 при ставке 20%. Сумма налога:',['$800','$960','$4,000','$600'],'4,800 × 20/120 = <b>800</b>.');
con('tax','2','Если input tax за период больше output tax, то:',['Возникает требование к налоговому органу (актив)','Возникает обязательство','Разница идёт в выручку','Разница списывается в расходы'],'Дебетовое сальдо — налог к возмещению.');
conTF('tax','3','Компания, не зарегистрированная как плательщик налога, включает уплаченный налог в стоимость закупок.',true,'Налог не возмещается → это часть затрат.');
con('tax','3','Завод (НДС 12%) продал товары на $112,000 с НДС и купил материалы на $56,000 с НДС. Сколько налога к уплате?',['$6,000','$12,000','$6,720','$7,200'],'Output: 112,000 × 12/112 = 12,000; input: 56,000 × 12/112 = 6,000; к уплате <b>6,000</b>.');
conMR('tax','4','Выберите ВСЕ верные утверждения о sales tax:',['Revenue отражается без налога','Input tax возмещается у зарегистрированного плательщика','Налог из суммы gross при 20% = gross × 20%','Уплата налога: Dr Sales tax / Cr Bank'],[0,1,3],'Из gross налог = gross × 20/120.');
con('tax','4','Ошибочно продажа $5,000 + налог 20% записана как Dr Receivables 6,000 / Cr Revenue 6,000. Влияние на отчётность?',['Revenue завышена на $1,000, обязательство по налогу занижено на $1,000','Receivables завышены на $1,000','Ошибок нет','Revenue занижена на $1,000'],'Налог должен быть отражён по Cr Sales tax, а не в выручке.');

/* ---------------- CASH ---------------- */
theory('cash',`
<h3>Cash book</h3>
<p>Cash book учитывает все поступления (receipts — дебет) и платежи (payments — кредит) по банку и/или наличным. Часто ведётся <b>двухколоночным</b> (cash & bank). Остаток Dr — деньги есть; Cr — <b>overdraft</b>.</p>
<h3>Petty cash и система imprest</h3>
<p><b>Imprest system</b>: касса мелких расходов имеет фиксированный лимит (float, например $300). Каждый расход подтверждается <b>petty cash voucher</b>. В конце периода кассу <b>пополняют ровно на сумму расходов</b>, чтобы вернуть остаток к imprest.</p>
<p>Правило: <b>Наличные в кассе + сумма ваучеров = imprest</b>. Если наличных меньше — недостача (shortage), которую нужно расследовать.</p>
<p>Проводки: расходы — <b>Dr Expenses (по видам) / Cr Petty cash</b>; пополнение — <b>Dr Petty cash / Cr Bank</b>.</p>
<div class="plant"><b>Пример с завода.</b> У мастера сборочного цеха imprest $500. За месяц: перчатки $120, такси для доставки срочной детали $45, чай для совещаний $35 = $200. В кассе должно остаться $300. Пополнение — <b>$200</b>. Если начальник решил увеличить лимит до $600, пополнение = 200 + 100 = $300.</div>
<div class="trap"><b>Ловушка экзамена:</b> пополнение = <b>израсходовано</b> (ваучеры), а не imprest. При увеличении лимита добавьте разницу. При недостаче пополнение = imprest − фактические наличные.</div>
<div class="hack"><b>Лайфхак:</b> «Кассу доливают до краёв»: сколько не хватает до imprest, столько и пополняем.</div>
`);
thint('cash','Imprest = наличные + ваучеры. Пополнение = imprest (новый) − фактические наличные.');
tpl('cash','123',function(r,L){const imp=r.step(200,1500,50);const v=[];const n=r.int(3,6);const cats=['канцтовары','такси','чай и кофе','почтовые расходы','мелкий ремонт','моющие средства','перчатки для цеха'];r.sample(cats,n).forEach(c=>v.push([c,r.step(5,Math.floor(imp/n),1)]));const sp=v.reduce((s,x)=>s+x[1],0);const newImp=L>=2&&r.chance(0.5)?imp+r.step(50,300,50):imp;const cash=imp-sp;const reimb=newImp-cash;
 return mcqNum(r,'Petty cash ведётся по imprest system с лимитом '+M(imp)+'. Ваучеры за месяц:'+TBL(['Статья','$'],v)+(newImp!==imp?'Руководство решило увеличить imprest до '+M(newImp)+'. ':'')+'Какую сумму нужно перевести с банка в кассу в конце месяца?',reimb,[sp,imp,cash,newImp+sp,reimb+sp].filter(x=>x!==reimb),'Расходы: '+M(sp)+'. Остаток наличных: '+M(imp)+' − '+M(sp)+' = '+M(cash)+'. Пополнение до '+M(newImp)+': '+M(newImp)+' − '+M(cash)+' = <b>'+M(reimb)+'</b>.'+JE([['Dr','Petty cash',reimb],['Cr','Bank',reimb]]));},3);
tpl('cash','234',function(r){const imp=r.step(300,1000,50),vou=r.step(50,Math.floor(imp*0.8),5),short=r.step(5,60,5);const cash=imp-vou-short;
 return mcqNum(r,'Imprest кассы мелких расходов — '+M(imp)+'. В конце месяца в кассе ваучеры на '+M(vou)+' и наличные '+M(cash)+'. Какая недостача (shortage) обнаружена?',short,[imp-cash,vou-short,imp-vou],'Должно быть наличными: '+M(imp)+' − '+M(vou)+' = '+M(imp-vou)+'. Фактически '+M(cash)+' → недостача <b>'+M(short)+'</b>.');},2);
tpl('cash','12',function(r){const ob=r.step(-5000,20000,100),rec=r.step(5000,60000,100),pay=r.step(5000,70000,100);const cb=ob+rec-pay;
 return mcqNum(r,'Cash book (bank column): начальный остаток '+(ob<0?'overdraft '+M(-ob):M(ob))+', поступления '+M(rec)+', платежи '+M(pay)+'. Конечный остаток:',cb,[ob-rec+pay,-cb,rec-pay],CALC([['Opening',ob],['+ Receipts',rec],['− Payments',-pay],{t:'Closing',v:cb}])+(cb<0?'Отрицательное значение — overdraft (кредитовое сальдо).':''),Mb);},2);
con('cash','1','При imprest system пополнение кассы в конце периода равно:',['Сумме расходов по ваучерам за период','Сумме imprest','Остатку наличных в кассе','Половине imprest'],'Restore to imprest = spent.');
con('cash','1','Какая проводка отражает пополнение кассы мелких расходов с банковского счёта?',['Dr Petty cash / Cr Bank','Dr Bank / Cr Petty cash','Dr Expenses / Cr Bank','Dr Petty cash / Cr Expenses'],'Деньги переходят из банка в кассу.');
con('cash','2','Документ, подтверждающий расход из petty cash:',['Petty cash voucher','Remittance advice','Credit note','Goods received note'],'Voucher подписывается получателем и утверждается ответственным лицом.');
conTF('cash','2','Кредитовое сальдо в cash book (bank column) означает overdraft.',true,'Деньги банку должны мы → обязательство.');
con('cash','3','Imprest $400. В кассе наличные $95 и ваучеры $290. Что следует сделать?',['Расследовать недостачу $15 и пополнить кассу на $305','Пополнить на $290, недостачи нет','Пополнить на $95','Пополнить на $400'],'95 + 290 = 385 → недостача 15. Пополнение до 400: 400 − 95 = 305.');
conMR('cash','3','Какие преимущества даёт imprest system? Выберите ВСЕ.',['Контроль: в любой момент наличные + ваучеры = imprest','Мелкие расходы не загромождают основную cash book','Устраняет необходимость в ваучерах','Ограничивает сумму наличных под ответственностью кассира'],[0,1,3],'Ваучеры обязательны — это основа контроля.');
conTF('cash','4','Если imprest увеличен с $500 до $700, а расходы за месяц $320, пополнение составит $520.',true,'Остаток 180; до 700 не хватает 520 = 320 + 200.');
con('cash','4','Расходы petty cash за месяц: канцтовары $60, почта $25, такси $40. Какой проводкой они отражаются в nominal ledger?',['Dr Stationery 60, Dr Postage 25, Dr Travel 40; Cr Petty cash 125','Dr Petty cash 125; Cr Expenses 125','Dr Bank 125; Cr Petty cash 125','Dr Expenses 125; Cr Bank 125'],'Расходы по статьям за счёт petty cash.');

/* ---------------- INV ---------------- */
theory('inv',`
<h3>IAS 2 Inventories — главное правило</h3>
<p>Запасы оцениваются по <b>lower of cost and net realisable value (NRV)</b>, <b>по каждой позиции отдельно</b> (item by item), а не по итогу.</p>
<h3>Что входит в cost</h3>
<ul><li><b>Cost of purchase</b>: цена покупки, импортные пошлины, невозмещаемые налоги, доставка до склада (carriage inwards) − trade discounts.</li>
<li><b>Cost of conversion</b>: прямой труд, прямые материалы и <b>производственные накладные расходы</b> (fixed production overheads по <b>нормальной мощности</b>).</li>
<li><b>Other costs</b> — чтобы довести запас до текущего состояния и местоположения.</li></ul>
<p><b>Не входят</b>: сверхнормативные потери (abnormal waste), хранение (если оно не необходимо в процессе производства), административные накладные расходы, <b>selling costs</b> (реклама, доставка покупателю, комиссии продавцов).</p>
<h3>NRV</h3>
<p><b>NRV = Estimated selling price − Costs to complete − Costs to sell</b>.</p>
<h3>Методы списания (cost formulas)</h3>
<ul><li><b>FIFO</b> — первым поступил, первым выбыл: остаток — по последним ценам.</li>
<li><b>AVCO</b> — средневзвешенная: <i>periodic</i> (одна средняя за период) или <i>continuous/perpetual</i> (новая средняя после каждой закупки).</li>
<li><b>LIFO запрещён</b> по IAS 2.</li></ul>
<p>При росте цен FIFO даёт <b>более высокий</b> closing inventory и прибыль, чем AVCO.</p>
<h3>Влияние ошибок</h3>
<p>Завышение closing inventory на X → COS занижен, <b>прибыль текущего года завышена на X</b>; в следующем году opening inventory завышен → <b>прибыль следующего года занижена на X</b>.</p>
<div class="plant"><b>Пример с завода.</b> На складе 40 стиральных машин с повреждённым корпусом. Себестоимость $250/шт. Цена продажи после замены панели $260, замена панели $30, комиссия дилеру 5% от цены ($13).<br>NRV = 260 − 30 − 13 = $217 &lt; 250 → оцениваем по $217: 40 × 217 = <b>$8,680</b>, списание $1,320 в COS.</div>
<div class="trap"><b>Ловушка экзамена:</b> сравнивают cost и NRV <b>построчно</b>. Если у позиции A NRV выше cost, а у B ниже — нельзя «зачесть» разницу. И не путайте NRV с replacement cost.</div>
<div class="hack"><b>Лайфхак:</b> пересчёт инвентаризации после отчётной даты: <b>продажи после даты по себестоимости прибавляем</b>, <b>закупки после даты вычитаем</b> (возвращаем «время назад»).</div>
`);
thint('inv','Lower of cost and NRV по каждой позиции. NRV = цена − затраты на доработку − затраты на продажу. FIFO: остаток по последним ценам.');
tpl('inv','1234',function(r,L){const n=L===1?2:3;const items=[];const names=['Холодильник XR-200','Стиральная машина WM-7','Кондиционер AC-12','Микроволновка MW-20','Пылесос VC-5'];const nm=r.sample(names,n);
 for(let i=0;i<n;i++){const qty=r.int(10,200),cost=r.step(60,600,5);const sp=r.step(Math.round(cost*0.6),Math.round(cost*1.5),5);const sell=L>=2?r.step(0,Math.round(cost*0.15),1):0;const comp=L>=3&&r.chance(0.4)?r.step(5,40,1):0;items.push({nm:nm[i],qty,cost,sp,sell,comp});}
 let tot=0,totCost=0,totNrv=0;const rows=items.map(x=>{const nrv=x.sp-x.sell-x.comp;const v=Math.min(x.cost,nrv);tot+=x.qty*v;totCost+=x.qty*x.cost;totNrv+=x.qty*nrv;return [x.nm,x.qty,M(x.cost),M(nrv),M(v),N(x.qty*v)];});
 if(!items.some(x=>x.sp-x.sell-x.comp<x.cost))return null;
 const q='Данные о запасах завода на отчётную дату:'+TBL(['Позиция','Кол-во','Cost/шт','Цена продажи/шт'].concat(L>=2?['Затраты на продажу/шт']:[]).concat(L>=3?['Доработка/шт']:[]),items.map(x=>[x.nm,x.qty,M(x.cost),M(x.sp)].concat(L>=2?[M(x.sell)]:[]).concat(L>=3?[M(x.comp)]:[])))+'По какой сумме запасы отражаются в отчёте о финансовом положении по IAS 2?';
 return mcqNum(r,q,tot,[totCost,Math.min(totCost,totNrv),totNrv,items.reduce((s,x)=>s+x.qty*Math.min(x.cost,x.sp),0)],TBL(['Позиция','Кол-во','Cost','NRV','Lower','Итого $'],rows)+'Итого: <b>'+M(tot)+'</b>. Сравнение — по каждой позиции отдельно.');},3);
tpl('inv','234',function(r,L){const o=r.int(50,200),oc=r.step(10,40,1);const p1=r.int(100,300),c1=oc+r.int(1,6),s1=r.int(50,Math.min(o+p1-20,350));const p2=r.int(100,300),c2=c1+r.int(1,6);const s2=r.int(50,Math.min(o+p1-s1+p2-10,400));
 const units=o+p1-s1+p2-s2;if(units<=0)return null;
 // FIFO closing
 let rem=units,fifo=0;const layers=[[p2,c2],[p1,c1],[o,oc]];for(const [q_,c] of layers){const t=Math.min(rem,q_);fifo+=t*c;rem-=t;}
 // continuous AVCO
 let u=o,val=o*oc;u+=p1;val+=p1*c1;let avg=val/u;u-=s1;val=u*avg;u+=p2;val+=p2*c2;avg=val/u;u-=s2;val=u*avg;const avco=Math.round(val);
 const per=Math.round(units*(o*oc+p1*c1+p2*c2)/(o+p1+p2));const m=r.pick(['FIFO','AVCO']);
 const q='Движение компрессоров на складе за месяц:'+TBL(['Дата','Операция','Шт','$/шт'],[['1','Остаток',o,oc],['5','Закупка',p1,c1],['12','Отпуск в производство',s1,''],['18','Закупка',p2,c2],['25','Отпуск в производство',s2,'']])+'Какова стоимость остатка на конец месяца по методу <b>'+(m==='FIFO'?'FIFO':'AVCO (continuous / perpetual — новая средняя после каждой закупки)')+'</b>?';
 const ans=m==='FIFO'?fifo:avco;
 return mcqNum(r,q,ans,[m==='FIFO'?avco:fifo,per,units*c2,units*oc],m==='FIFO'?'Остаток '+units+' шт. по FIFO — из последних партий: '+(units<=p2?units+' × '+c2:p2+' × '+c2+' + '+Math.min(units-p2,p1)+' × '+c1+(units>p1+p2?' + '+(units-p1-p2)+' × '+oc:''))+' = <b>'+M(fifo)+'</b>.':'Continuous AVCO: после 1-й закупки средняя = ('+o+'×'+oc+' + '+p1+'×'+c1+')/'+(o+p1)+' = '+N((o*oc+p1*c1)/(o+p1),3)+'; после отпуска '+(o+p1-s1)+' шт.; после 2-й закупки новая средняя; остаток '+units+' шт. ≈ <b>'+M(avco)+'</b>. Для сравнения FIFO = '+M(fifo)+'.');},3);
tpl('inv','234',function(r){const cnt=r.step(50000,300000,500),sales=r.step(2000,20000,100),mk=r.pick([20,25,50]),pur=r.step(1000,15000,100);const cost=Math.round(sales*100/(100+mk));const ye=cnt+cost-pur;const dir=r.int(0,1);
 return mcqNum(r,'Инвентаризация проведена <b>через 5 дней после</b> отчётной даты: '+M(cnt)+' по себестоимости. За эти 5 дней: продажи '+M(sales)+' (по цене продажи, mark-up на себестоимость '+mk+'%), получены закупки '+M(pur)+'. Какова стоимость запасов на отчётную дату?',ye,[cnt+sales-pur,cnt-cost+pur,cnt+cost+pur,cnt-sales+pur],CALC([['По инвентаризации',cnt],['+ Себестоимость продаж после даты ('+N(sales)+' × 100/'+(100+mk)+')',cost],['− Закупки после даты',-pur],{t:'Запасы на отчётную дату',v:ye}])+'Возвращаемся «назад во времени»: проданное ещё было на складе, купленное ещё не пришло.');},2);
tpl('inv','234',function(r){const x=r.step(1000,30000,500);const yr=r.int(0,1);const over=r.chance(0.5);
 const o=over?['Прибыль 20X1 завышена на '+M(x)+', прибыль 20X2 занижена на '+M(x),'Прибыль 20X1 занижена на '+M(x)+', прибыль 20X2 завышена на '+M(x),'Прибыль 20X1 завышена на '+M(x)+', на 20X2 не влияет','Прибыль 20X1 завышена на '+M(2*x)]:['Прибыль 20X1 занижена на '+M(x)+', прибыль 20X2 завышена на '+M(x),'Прибыль 20X1 завышена на '+M(x)+', прибыль 20X2 занижена на '+M(x),'Прибыль 20X1 занижена на '+M(x)+', на 20X2 не влияет','Прибыль 20X1 занижена на '+M(2*x)];
 return {k:'mcq',q:'Closing inventory на 31.12.20X1 ошибочно '+(over?'<b>завышен</b>':'<b>занижен</b>')+' на '+M(x)+'. Ошибка не исправлена. Как она повлияет на прибыль 20X1 и 20X2?',o,a:0,ex:(over?'Завышенный closing inventory → COS занижен → прибыль 20X1 завышена. В 20X2 этот же запас — opening inventory → COS завышен → прибыль 20X2 занижена.':'Заниженный closing inventory → COS завышен → прибыль 20X1 занижена; в 20X2 opening inventory занижен → прибыль 20X2 завышена.')+' Ошибка «разворачивается» за два года.'};},1);
tpl('inv','123',function(r){const items=[['Цена покупки стали',1],['Импортная пошлина на компрессоры',1],['Доставка материалов на завод (carriage inwards)',1],['Зарплата рабочих сборочной линии',1],['Производственные накладные (по нормальной мощности)',1],['Сверхнормативный брак (abnormal waste)',0],['Хранение готовой продукции на складе',0],['Административные расходы дирекции',0],['Реклама продукции',0],['Доставка покупателям (carriage outwards)',0],['Комиссия торговым агентам',0]];const s=r.sample(items,5);const a=s.map((x,i)=>x[1]?i:-1).filter(i=>i>=0);if(!a.length)return null;
 return {k:'mr',q:'Какие затраты включаются в себестоимость запасов (cost of inventory) по IAS 2? Выберите ВСЕ.',o:s.map(x=>x[0]),a,ex:s.map(x=>'• '+x[0]+' — '+(x[1]?'<b>включается</b>':'не включается')).join('<br>')};},2);
tpl('inv','123',function(r){const c=r.step(100,600,5),sp=r.step(Math.round(c*0.5),Math.round(c*1.1),5),rep=r.step(5,60,5),com=r.pick([0,5,10]);const qty=r.int(5,80);const nrv=sp-rep-sp*com/100;const v=Math.min(c,nrv)*qty;
 return mcqNum(r,qty+' кондиционеров с дефектом: себестоимость '+M(c)+'/шт. После ремонта ('+M(rep)+'/шт) их можно продать по '+M(sp)+'/шт'+(com?' с комиссией дилеру '+com+'% от цены':'')+'. По какой сумме отразить эти запасы?',Math.round(v),[qty*c,qty*sp,Math.round(qty*(sp-rep)),Math.round(qty*(c-rep))],'NRV = '+M(sp)+' − '+M(rep)+(com?' − '+N(sp*com/100,2):'')+' = '+N(nrv,2)+'/шт. Lower of cost ('+M(c)+') and NRV → '+N(Math.min(c,nrv),2)+' × '+qty+' = <b>'+M(Math.round(v))+'</b>.');},2);
con('inv','1','По IAS 2 запасы оцениваются по:',['Lower of cost and net realisable value','Higher of cost and NRV','Replacement cost','Selling price'],'Lower of cost and NRV, item by item.');
con('inv','1','Какой метод списания запасов запрещён IAS 2?',['LIFO','FIFO','Weighted average (AVCO)','Specific identification'],'LIFO не разрешён.');
con('inv','2','Как рассчитывается NRV?',['Estimated selling price − costs to complete − costs to sell','Cost + mark-up','Replacement cost − selling costs','Selling price − cost'],'NRV — net realisable value.');
con('inv','2','В период роста цен какой метод даёт более высокую стоимость closing inventory?',['FIFO','AVCO','Оба одинаково','Зависит от количества'],'По FIFO остаток оценён по последним (более высоким) ценам.');
conTF('inv','3','Сравнение cost и NRV по IAS 2 можно делать по итогу всех запасов, если так проще.',false,'Item by item (или группами схожих позиций), но не по итогу.');
con('inv','3','Владелец взял со склада товар себестоимостью $800 для личного пользования. Проводка:',['Dr Drawings 800 / Cr Purchases 800','Dr Purchases 800 / Cr Drawings 800','Dr Drawings 800 / Cr Revenue 800','Dr Cost of sales 800 / Cr Inventory 800'],'Изъятие товара уменьшает purchases (и COS).');
conMR('inv','4','Какие затраты НЕ включаются в себестоимость запасов по IAS 2? Выберите ВСЕ.',['Selling costs','Abnormal wastage','Administrative overheads','Carriage inwards','Fixed production overheads по нормальной мощности'],[0,1,2],'Carriage inwards и производственные накладные включаются.');
con('inv','4','Closing inventory 20X5 завышен на $6,000. Прибыль 20X5 — $50,000, 20X6 — $40,000 (обе до исправления). Какова скорректированная прибыль 20X6?',['$46,000','$34,000','$40,000','$52,000'],'Завышенный closing 20X5 = завышенный opening 20X6 → прибыль 20X6 занижена на 6,000 → 46,000.');


export {  };
