// Generated from acca-f3-trainer.html by tools/extract.py, then edited by hand.
'use strict';
import { B, CALC, JE, M, Mb, N, P, TA, TBL, bank, con, conMR, conTF, mcqNum, theory, thint, topic, tpl } from '../core.js';

/* ===== Темы 17-20: ошибки и suspense, пробный баланс, неполные записи, отчётность ===== */
topic('err','Исправление ошибок и suspense account','Correction of errors & suspense','🛠️','E');
topic('tb','Пробный баланс','Trial balance','📋','E');
topic('incr','Неполные записи','Incomplete records','🧩','F');
topic('fs','Отчёт о прибылях и убытках и баланс','Statement of P&L, SOFP & SOCIE (IAS 1)','📊','F');

/* ---------------- ERR ---------------- */
theory('err',`
<h3>Ошибки, которые НЕ нарушают баланс TB</h3>
<table class="tbl"><tr><th>Тип</th><th>Пример</th></tr>
<tr><td><b>Omission</b> (пропуск)</td><td>Счёт поставщика вообще не записан</td></tr>
<tr><td><b>Commission</b> (не тот счёт того же типа)</td><td>Оплата от клиента A записана на клиента B; телефон записан на электричество</td></tr>
<tr><td><b>Principle</b> (не тот тип счёта)</td><td>Покупка станка записана как ремонт (capital vs revenue)</td></tr>
<tr><td><b>Original entry</b> (неверная сумма в обеих частях)</td><td>Счёт $1,520 записан как $1,250 в обе стороны</td></tr>
<tr><td><b>Reversal of entries</b></td><td>Dr и Cr перепутаны местами</td></tr>
<tr><td><b>Compensating</b></td><td>Две ошибки на равные суммы взаимно гасятся</td></tr></table>
<h3>Ошибки, которые нарушают баланс → suspense account</h3>
<ul><li>Записана только одна сторона (single-sided entry);</li><li>Обе стороны на одной стороне (два дебета);</li><li>Разные суммы в Dr и Cr (транспозиция в одной стороне);</li><li>Неверное сложение (casting) счёта; сальдо пропущено при составлении TB.</li></ul>
<p>Если TB не сходится, разница временно ставится на <b>suspense account</b>: если дебет больше — suspense <b>кредитовый</b>, и наоборот. После исправления всех ошибок suspense = 0.</p>
<h3>Как писать корректирующий журнал</h3>
<ol><li>Что было сделано? 2. Что должно было быть? 3. Разница → проводка. Если одна сторона «отсутствует» — второй стороной будет suspense.</li></ol>
<div class="plant"><b>Пример с завода.</b> Оплата поставщику комплектующих $7,450 записана в cash book верно, но в счёт payables — как $7,540. Дебет завышен на $90 → в TB suspense Cr $90. Исправление: <b>Dr Suspense 90 / Cr Payables 90</b>.</div>
<h3>Влияние на прибыль</h3>
<p>Исправление влияет на прибыль, только если затрагивает счёт P&L (доходы/расходы, COS, запасы на конец). Перенос между балансовыми счетами прибыль не меняет.</p>
<div class="trap"><b>Ловушка экзамена:</b> «Discount received $200 записан в дебет счёта discount received» — ошибка на 2 × 200 = $400 (вместо кредита дебет). А ошибка транспозиции всегда кратна 9 (например, 7,540 − 7,450 = 90).</div>
<div class="hack"><b>Лайфхак:</b> делите разницу TB на 9 — если делится, ищите транспозицию; делите на 2 — ищите запись не на той стороне.</div>
`);
thint('err','Шаги: что сделано → что должно быть → разница. Нет второй стороны — используем suspense. Ошибки omission/commission/principle/original entry/reversal/compensating TB не нарушают.');
const ERRS=[
 (r)=>{const a=r.step(200,9000,10);return {d:'Покупка материалов в кредит на '+M(a)+' отражена по дебету purchases, но не отражена в payables control',diff:a,j:[['Dr','Suspense',a],['Cr','Payables control',a]],p:0};},
 (r)=>{const a=r.step(1000,9000,1);let b=String(a).split('');const i=r.int(0,b.length-2);if(b[i]===b[i+1])return null;[b[i],b[i+1]]=[b[i+1],b[i]];b=+b.join('');return {d:'Оплата аренды '+M(a)+' верно отражена в cash book, но в счёт rent expense записана как '+M(b),diff:b-a,j:b>a?[['Dr','Suspense',b-a],['Cr','Rent expense',b-a]]:[['Dr','Rent expense',a-b],['Cr','Suspense',a-b]],p:a-b};},
 (r)=>{const a=r.step(100,3000,10);return {d:'Discount received '+M(a)+' записан в дебет счёта discounts received (payables отражены верно)',diff:2*a,j:[['Dr','Suspense',2*a],['Cr','Discounts received',2*a]],p:2*a};},
 (r)=>{const a=r.step(100,5000,10);return {d:'Остаток petty cash '+M(a)+' пропущен при составлении пробного баланса',diff:-a,j:[['Dr','Petty cash (включить в TB)',a],['Cr','Suspense',a]],p:0};},
 (r)=>{const a=r.step(50,800,5);return {d:'Bank charges '+M(a)+' отражены по кредиту cash book и по кредиту счёта bank charges',diff:-2*a,j:[['Dr','Bank charges',2*a],['Cr','Suspense',2*a]],p:-2*a};},
 (r)=>{const a=r.step(500,9000,10);return {d:'Возврат товара покупателем '+M(a)+' полностью не отражён',diff:0,j:[['Dr','Sales returns',a],['Cr','Receivables control',a]],p:-a};},
 (r)=>{const a=r.step(500,9000,10);return {d:'Оплата поставщику '+M(a)+' отражена по дебету receivables control вместо payables control (cash book верно)',diff:0,j:[['Dr','Payables control',a],['Cr','Receivables control',a]],p:0};},
 (r)=>{const a=r.step(200,6000,10);return {d:'Продажа в кредит '+M(a)+' отражена по кредиту revenue, а дебет receivables не сделан',diff:-a,j:[['Dr','Receivables control',a],['Cr','Suspense',a]],p:0};},
 (r)=>{const a=r.step(1000,20000,100);return {d:'Покупка станка '+M(a)+' в кредит отражена по дебету repairs expense (кредит payables верно)',diff:0,j:[['Dr','Plant & machinery (PPE)',a],['Cr','Repairs expense',a]],p:a};},
];
tpl('err','234',function(r,L){const n=L===2?2:L===3?3:4;const picks=r.sample(ERRS,ERRS.length).map(f=>f(r)).filter(Boolean).slice(0,n);if(picks.length<n)return null;const diff=picks.reduce((s,x)=>s+x.diff,0);if(diff===0)return null;
 const side=diff>0?'Cr':'Dr';const amt=Math.abs(diff);
 return {k:'mcq',q:'Пробный баланс завода не сошёлся, разница поставлена на suspense account. Позже найдены ошибки (других нет):<br>'+picks.map((x,i)=>(i+1)+') '+x.d).join('<br>')+'<br>Каким было первоначальное сальдо suspense account?',o:[M(amt)+' '+side,M(amt)+' '+(side==='Cr'?'Dr':'Cr'),M(picks.reduce((s,x)=>s+Math.abs(x.diff),0)+(amt===picks.reduce((s,x)=>s+Math.abs(x.diff),0)?10:0))+' '+side,M(amt*2)+' '+side],a:0,
  ex:'Влияние каждой ошибки на (Дебет − Кредит) в TB:<br>'+picks.map((x,i)=>(i+1)+') '+(x.diff===0?'не влияет на баланс TB':(x.diff>0?'дебет больше на ':'кредит больше на ')+M(Math.abs(x.diff)))).join('<br>')+'<br>Итого '+(diff>0?'дебет больше':'кредит больше')+' на '+M(amt)+' → suspense <b>'+M(amt)+' '+side+'</b>.<br>Исправления:'+picks.map(x=>JE(x.j)).join('')};},4);
tpl('err','123',function(r){const e=r.pick(ERRS)(r);if(!e)return null;const fmt=(j)=>j.map(x=>x[0]+' '+x[1]+' '+N(x[2])).join('; ');const wrong1=e.j.map(x=>[x[0]==='Dr'?'Cr':'Dr',x[1],x[2]]);const wrong2=e.j.map(x=>[x[0],x[1],x[2]*2]);const wrong3=e.j.map((x,i)=>[x[0],i===0?'Suspense':x[1],x[2]]);
 return {k:'mcq',q:'Какая корректирующая проводка исправит ошибку?<br><b>'+e.d+'</b>',o:[fmt(e.j),fmt(wrong1),fmt(wrong2),fmt(wrong3)].filter((v,i,a)=>a.indexOf(v)===i),a:0,ex:JE(e.j)+(e.diff===0?'Ошибка не нарушает баланс TB → suspense не используется.':'Ошибка нарушила баланс TB → одна из сторон — suspense.')};},4);
tpl('err','34',function(r){const dp=r.step(50000,400000,1000);const pool_=[
  ()=>{const a=r.step(2000,30000,500);return ['Покупка оборудования '+M(a)+' отражена как repairs expense (амортизацию не учитывать)',a];},
  ()=>{const a=r.step(1000,20000,500);return ['Closing inventory занижен на '+M(a),a];},
  ()=>{const a=r.step(500,8000,100);return ['Не начислено accrual по электроэнергии '+M(a),-a];},
  ()=>{const a=r.step(500,9000,100);return ['Получение долга от дилера '+M(a)+' отражено по кредиту revenue вместо receivables',-a];},
  ()=>{const a=r.step(500,6000,100);return ['Не отражён prepayment по страховке '+M(a),a];},
  ()=>{const a=r.step(500,6000,100);return ['Drawings владельца '+M(a)+' записаны как wages expense',a];},
  ()=>{const a=r.step(500,6000,100);return ['Оплата поставщику '+M(a)+' записана на счёт другого поставщика',0];},
  ()=>{const a=r.step(1000,15000,500);return ['Получен кредит банка '+M(a)+', отражён как revenue',-a];}];
 const s=r.sample(pool_,4).map(f=>f());const np=dp+s.reduce((t,x)=>t+x[1],0);
 return mcqNum(r,'Черновая прибыль завода — '+M(dp)+'. Обнаружены ошибки:<br>'+s.map((x,i)=>(i+1)+') '+x[0]).join('<br>')+'<br>Какова исправленная прибыль?',np,[dp-s.reduce((t,x)=>t+x[1],0),dp+s.reduce((t,x)=>t+Math.abs(x[1]),0),dp,np+2*(s.find(x=>x[1]<0)||[0,1000])[1]].filter(x=>x!==np),CALC([['Черновая прибыль',dp]].concat(s.map((x,i)=>[(i+1)+') '+(x[1]===0?'не влияет':x[1]>0?'увеличивает':'уменьшает'),x[1]])).concat([{t:'Исправленная прибыль',v:np}])),Mb);},3);
bank('err','123',[
 ['Счёт поставщика на $800 вообще не записан','Error of omission'],
 ['Оплата от клиента Akfa записана на счёт клиента Artel','Error of commission'],
 ['Расход на телефон записан на счёт электроэнергии','Error of commission'],
 ['Покупка станка записана как ремонт (repairs expense)','Error of principle'],
 ['Счёт на $1,520 записан как $1,250 и в Dr, и в Cr','Error of original entry'],
 ['Продажа в кредит записана как Dr Revenue / Cr Receivables','Error of reversal of entries'],
 ['Счёт расходов завышен на $100, и счёт выручки тоже завышен на $100','Compensating error'],
 ['Дебет записан на $540, а кредит на $450','Ошибка, нарушающая баланс TB'],
 ['Записана только дебетовая сторона проводки','Ошибка, нарушающая баланс TB'],
],['Error of omission','Error of commission','Error of principle','Error of original entry','Error of reversal of entries','Compensating error','Ошибка, нарушающая баланс TB'],(x)=>'Какой это тип ошибки?<br><b>'+x+'</b>',null,{mrLabels:['Ошибка, нарушающая баланс TB'],mrq:()=>'Какие ошибки приведут к тому, что пробный баланс НЕ сойдётся? Выберите ВСЕ.'});
con('err','1','Пробный баланс: дебет $205,000, кредит $203,500. Каким будет suspense account?',['$1,500 credit','$1,500 debit','$3,000 credit','$408,500 debit'],'Дебет больше → нужно добавить кредит 1,500.');
con('err','1','Какая ошибка будет выявлена пробным балансом?',['Сумма записана в дебет $360, а в кредит $630','Пропуск счёта целиком','Запись на счёт не того клиента','Перепутаны дебет и кредит'],'Только разные суммы в Dr и Cr нарушают равенство.');
con('err','2','Разница TB $270. Какая ошибка вероятнее всего?',['Транспозиция цифр (например, 5,470 вместо 5,740)','Пропуск счёта','Error of principle','Reversal of entries'],'Разница от транспозиции кратна 9: 270 = 30 × 9.');
conTF('err','2','Error of principle нарушает баланс пробного баланса.',false,'Обе стороны записаны на равные суммы — TB сходится.');
con('err','3','Sales day book за месяц занижен на $1,000 (итог разнесён в revenue и receivables control). Исправление:',['Dr Receivables control 1,000 / Cr Revenue 1,000','Dr Suspense / Cr Revenue 1,000','Dr Revenue / Cr Receivables 1,000','Dr Receivables / Cr Suspense'],'Обе стороны занижены одинаково → suspense не нужен.');
con('err','3','Discount allowed $300 записан в кредит счёта discount allowed (receivables — верно). Исправление:',['Dr Discount allowed 600 / Cr Suspense 600','Dr Discount allowed 300 / Cr Suspense 300','Dr Suspense 600 / Cr Discount allowed 600','Dr Receivables 300 / Cr Discount allowed 300'],'Нужно было Dr 300, сделано Cr 300 → разница 600.');
conMR('err','4','Какие исправления изменят прибыль? Выберите ВСЕ.',['Покупка станка ошибочно записана в repairs','Оплата поставщику записана на счёт другого поставщика','Не начислен accrual','Закрывающий запас завышен'],[0,2,3],'Перенос между двумя счетами payables прибыль не меняет.');
con('err','4','После исправления всех ошибок сальдо suspense account должно быть:',['Нулевым','Равным разнице TB','Перенесено в retained earnings','Перенесено в P&L'],'Suspense — временный счёт.');

/* ---------------- TB ---------------- */
theory('tb',`
<h3>Trial balance (пробный баланс)</h3>
<p>Список всех сальдо счетов главной книги: дебетовые в одну колонку, кредитовые в другую. Итоги должны совпасть — это проверка арифметики двойной записи, но <b>не</b> гарантия отсутствия ошибок.</p>
<p><b>Дебетовые сальдо</b>: активы, расходы, drawings, purchases, sales returns, carriage. <b>Кредитовые</b>: обязательства, капитал, выручка, purchase returns, accumulated depreciation, allowance, revaluation surplus, retained earnings.</p>
<h3>От TB к отчётности</h3>
<ol><li>Составить TB, разобраться с suspense.</li><li>Сделать корректировки на конец года (year-end adjustments): закрывающие запасы, амортизация, accruals/prepayments, безнадёжные долги и allowance, провизии, налог, проценты.</li><li>Подготовить P&L и SOFP (часто через <b>extended trial balance</b>).</li><li>Закрыть счета доходов и расходов в P&L, прибыль — в retained earnings (или capital у sole trader).</li></ol>
<p><b>Closing inventory</b>: Dr Inventory (SOFP) / Cr Cost of sales (P&L). <b>Opening inventory</b> из TB идёт в COS.</p>
<p><b>Closing entries</b>: Dr Revenue / Cr P&L; Dr P&L / Cr Expenses; прибыль: Dr P&L / Cr Retained earnings.</p>
<div class="plant"><b>Пример с завода.</b> В TB «ТехноДом» inventory $95,000 — это <b>opening</b> inventory (на начало года). По инвентаризации на конец года — $112,000. В P&L: COS = 95,000 + purchases − 112,000; в SOFP — 112,000.</div>
<div class="trap"><b>Ловушка экзамена:</b> inventory в TB — почти всегда <b>opening</b>. Closing inventory дают в примечаниях и он в TB не входит (иначе TB не сойдётся).</div>
<div class="hack"><b>Лайфхак:</b> каждую корректировку записывайте как проводку Dr/Cr — тогда видно, какие две строки отчётности она меняет.</div>
`);
thint('tb','Дебетовые: активы, расходы, drawings. Кредитовые: обязательства, капитал, доходы. Inventory в TB — opening.');
tpl('tb','1234',function(r,L){const accs=[['Plant & machinery (cost)',r.step(100000,500000,1000),'D'],['Inventory (opening)',r.step(20000,90000,500),'D'],['Receivables',r.step(30000,150000,500),'D'],['Purchases',r.step(200000,600000,1000),'D'],['Wages',r.step(50000,200000,1000),'D'],['Rent',r.step(10000,50000,500),'D'],['Drawings',r.step(10000,40000,500),'D'],
  ['Revenue',r.step(500000,1100000,1000),'C'],['Payables',r.step(20000,90000,500),'C'],['Accumulated depreciation',r.step(20000,150000,1000),'C'],['Loan',r.step(20000,100000,1000),'C']];
 const s=L>=3?accs:r.sample(accs,8);const d=s.filter(x=>x[2]==='D').reduce((a,x)=>a+x[1],0),c=s.filter(x=>x[2]==='C').reduce((a,x)=>a+x[1],0);const bank_=r.step(5000,60000,500);const cap=d+bank_-c;if(cap<=0)return null;
 return mcqNum(r,'Пробный баланс sole trader (все сальдо, кроме capital):'+TBL(['Счёт','$'],s.map(x=>[x[0],x[1]]).concat([['Bank (положительный)',bank_]]))+'Каким должно быть сальдо capital, чтобы TB сошёлся?',cap,[c+bank_-d+2*cap,Math.abs(d-c),cap+2*s.find(x=>x[0]==='Drawings'||x[2]==='C')[1],d+bank_].filter(x=>x>0&&x!==cap),'Дебет: '+N(d+bank_)+' (вкл. bank). Кредит без capital: '+N(c)+'. Capital (кредит) = <b>'+M(cap)+'</b>.<br>Помните, какие счета дебетовые (активы, расходы, drawings) и кредитовые (обязательства, доходы, accumulated depreciation).');},3);
tpl('tb','123',function(r,L){const rev=r.step(300000,900000,1000),oi=r.step(20000,90000,500),pu=r.step(150000,Math.round(rev*0.6/1000)*1000,1000),ci=r.step(20000,100000,500),exp=r.step(30000,150000,1000),dep=L>=2?r.step(5000,30000,500):0;const gp=rev-(oi+pu-ci);const np=gp-exp-dep;const ask=r.pick(['gp','np']);
 return mcqNum(r,'Из TB: revenue '+M(rev)+', inventory '+M(oi)+', purchases '+M(pu)+', operating expenses '+M(exp)+'. Закрывающий запас по инвентаризации '+M(ci)+'.'+(dep?' Нужно начислить амортизацию '+M(dep)+'.':'')+' '+(ask==='gp'?'Какова gross profit?':'Какова net profit?'),ask==='gp'?gp:np,ask==='gp'?[rev-(ci+pu-oi),rev-pu,gp-exp]:[gp-exp,rev-(ci+pu-oi)-exp-dep,gp,np+2*dep],CALC([['Revenue',rev],['− COS ('+N(oi)+' + '+N(pu)+' − '+N(ci)+')',-(oi+pu-ci)],{t:'Gross profit',v:gp},['− Expenses',-exp],dep?['− Depreciation',-dep]:['',''],{t:'Net profit',v:np}])+'Inventory в TB — opening, закрывающий — из примечаний.',Mb);},3);
bank('tb','12',[
 ['Плата за аренду офиса (Rent expense)','Дебетовое сальдо'],['Drawings','Дебетовое сальдо'],['Carriage inwards','Дебетовое сальдо'],['Sales returns','Дебетовое сальдо'],['Prepayments','Дебетовое сальдо'],['Opening inventory','Дебетовое сальдо'],
 ['Accumulated depreciation','Кредитовое сальдо'],['Allowance for receivables','Кредитовое сальдо'],['Revaluation surplus','Кредитовое сальдо'],['Purchase returns','Кредитовое сальдо'],['Accruals','Кредитовое сальдо'],['Bank overdraft','Кредитовое сальдо'],['Discounts received','Кредитовое сальдо']],
 ['Дебетовое сальдо','Кредитовое сальдо'],(x)=>'Какое сальдо обычно имеет этот счёт в TB?<br><b>'+x+'</b>',null,{n:2});
tpl('tb','234',function(r){const opts=[
  ['Закрывающий запас','Dr Inventory (SOFP) / Cr Cost of sales (P&L)',['Dr Cost of sales / Cr Inventory','Dr Inventory / Cr Purchases','Dr Purchases / Cr Inventory']],
  ['Перенос выручки в P&L при закрытии года','Dr Revenue / Cr P&L account',['Dr P&L account / Cr Revenue','Dr Revenue / Cr Retained earnings','Dr Receivables / Cr Revenue']],
  ['Перенос прибыли компании в нераспределённую прибыль','Dr P&L account / Cr Retained earnings',['Dr Retained earnings / Cr P&L account','Dr P&L account / Cr Share capital','Dr Bank / Cr Retained earnings']],
  ['Закрытие drawings sole trader на капитал','Dr Capital / Cr Drawings',['Dr Drawings / Cr Capital','Dr P&L / Cr Drawings','Dr Drawings / Cr Bank']],
  ['Начисление амортизации на конец года','Dr Depreciation expense / Cr Accumulated depreciation',['Dr Accumulated depreciation / Cr Depreciation expense','Dr PPE / Cr Accumulated depreciation','Dr Depreciation expense / Cr PPE cost']]];
 const o=r.pick(opts);return {k:'mcq',q:'Какая проводка нужна при подготовке отчётности?<br><b>'+o[0]+'</b>',o:[o[1]].concat(o[2]),a:0,ex:'Верно: <b>'+o[1]+'</b>.'};},2);
con('tb','1','Что доказывает сбалансированный пробный баланс?',['Что сумма дебетов равна сумме кредитов','Что в учёте нет ошибок','Что прибыль рассчитана верно','Что все операции записаны'],'Только арифметическое равенство.');
con('tb','1','Inventory в пробном балансе на конец года обычно — это:',['Opening inventory','Closing inventory','Средний запас','Запас по NRV'],'Закрывающий запас дают отдельно.');
con('tb','2','Какое сальдо имеет allowance for receivables?',['Кредитовое','Дебетовое','Нулевое','Зависит от года'],'Контр-актив.');
conTF('tb','3','Extended trial balance помогает перейти от TB к отчётности, добавляя колонки корректировок, P&L и SOFP.',true,'ETB — рабочий инструмент.');
con('tb','3','Какая проводка закрывает закупки (purchases) в конце года?',['Dr P&L (cost of sales) / Cr Purchases','Dr Purchases / Cr P&L','Dr Inventory / Cr Purchases','Dr Purchases / Cr Payables'],'Расходные счета закрываются в P&L.');
conMR('tb','4','Какие ошибки НЕ обнаружит пробный баланс? Выберите ВСЕ.',['Error of omission','Error of principle','Транспозиция только в дебете','Compensating error','Error of original entry'],[0,1,3,4],'Транспозиция в одной стороне нарушает баланс.');

/* ---------------- INCR ---------------- */
theory('incr',`
<h3>Когда учёт неполный</h3>
<p>У маленьких бизнесов (sole traders) часто нет полной двойной записи. Задача — восстановить недостающие цифры.</p>
<h3>Приём 1 — Net assets (accounting equation)</h3>
<p><b>Closing net assets − Opening net assets = Profit + Capital introduced − Drawings</b>.<br>Отсюда: <b>Profit = ΔNet assets − Capital introduced + Drawings</b>.</p>
<h3>Приём 2 — Восстановление счетов (T-accounts)</h3>
<ul><li><b>Receivables</b>: Opening + Credit sales = Cash received + Discounts + Irrecoverable debts + Returns + Closing → находим credit sales.</li>
<li><b>Payables</b>: Opening + Credit purchases = Cash paid + Discounts received + Returns + Closing → находим purchases.</li>
<li><b>Cash/Bank</b>: находим drawings или украденные деньги как балансирующую цифру.</li></ul>
<h3>Приём 3 — Mark-up и margin</h3>
<p><b>Mark-up</b> — % от себестоимости; <b>margin</b> — % от выручки.<br>Mark-up 25% ⇒ Cost 100, GP 25, Sales 125 ⇒ margin = 25/125 = 20%.<br>Формулы: margin = mark-up/(100+mark-up); mark-up = margin/(100−margin).</p>
<h3>Потерянные запасы (fire, theft)</h3>
<p>Ожидаемый закрывающий запас = Opening + Purchases − COS (из продаж через margin). Потеря = ожидаемый − фактический.</p>
<div class="plant"><b>Пример.</b> Сервисный центр ремонта техники (sole trader) — пожар на складе запчастей. Opening $12,000, purchases $70,000, sales $96,000, margin 25%. COS = 96,000 × 75% = 72,000. Ожидаемый запас = 12,000 + 70,000 − 72,000 = 10,000. Уцелело $2,500 → потеря <b>$7,500</b>.</div>
<div class="trap"><b>Ловушка экзамена:</b> путаница margin/mark-up — №1 ошибка. Margin 20% ≠ mark-up 20%! Проверяйте, от чего процент.</div>
<div class="hack"><b>Лайфхак:</b> всегда стройте строку «Cost — GP — Sales» в процентах (например, 100 / 25 / 125) и считайте пропорцией.</div>
`);
thint('incr','Profit = ΔNA − capital introduced + drawings. Mark-up — от cost; margin — от sales. Стройте T-счета receivables/payables/cash.');
tpl('incr','1234',function(r,L){const ona=r.step(20000,200000,500),pr=r.step(5000,80000,500),dr=r.step(3000,40000,500),ci=L>=2?r.step(0,30000,500):0;const cna=ona+pr+ci-dr;
 return mcqNum(r,'Sole trader не ведёт полный учёт. Net assets на начало года '+M(ona)+', на конец года '+M(cna)+'. Drawings за год '+M(dr)+'.'+(ci?' В течение года владелец внёс '+M(ci)+' (наследство).':'')+' Какова прибыль за год?',pr,[cna-ona,cna-ona-dr+ci,pr+2*ci,cna-ona+dr+ci].filter(x=>x!==pr),'Profit = ΔNA − capital introduced + drawings = ('+N(cna)+' − '+N(ona)+') − '+N(ci)+' + '+N(dr)+' = <b>'+M(pr)+'</b>',Mb);},3);
tpl('incr','1234',function(r,L){const mk=r.pick([20,25,100/3,40,50,60]);const mg=Math.round(mk/(100+mk)*10000)/100;const isMk=r.chance(0.5);const sales=r.step(60000,600000,600);const cost=isMk?sales*100/(100+mk):sales*(100-mg)/100;const ask=r.pick(['cos','gp']);
 const pct=isMk?(mk===100/3?'33⅓':mk)+'% mark-up':(mg)+'% gross margin';const cos=Math.round(cost);const gp=sales-cos;const wrong=isMk?Math.round(sales*(100-mk)/100):Math.round(sales*100/(100+mg));
 return mcqNum(r,'Выручка '+M(sales)+'. Бизнес работает с '+pct+'. '+(ask==='cos'?'Какова cost of sales?':'Какова gross profit?'),ask==='cos'?cos:gp,ask==='cos'?[wrong,sales-wrong,gp]:[sales-wrong,cos,Math.round(sales*mk/100)],isMk?'Mark-up от себестоимости: Cost 100, GP '+N(mk,mk===100/3?2:0)+', Sales '+N(100+mk,mk===100/3?2:0)+'. COS = '+N(sales)+' × 100/'+N(100+mk,mk===100/3?2:0)+' = '+M(cos)+'; GP = '+M(gp)+'.':'Margin от выручки: Sales 100, GP '+mg+', Cost '+(100-mg)+'. COS = '+N(sales)+' × '+(100-mg)+'% = '+M(cos)+'; GP = '+M(gp)+'.');},3);
tpl('incr','234',function(r){const oi=r.step(5000,40000,500),pu=r.step(40000,250000,500),mg=r.pick([20,25,30,40]);const sales=r.step(Math.round((oi+pu)*0.6/(1-mg/100)/100)*100,Math.round((oi+pu)*0.95/(1-mg/100)/100)*100,100);const cos=sales*(100-mg)/100;const exp=oi+pu-cos;const left=r.step(0,Math.floor(exp*0.5/100)*100,100);const lost=exp-left;if(exp<=0||lost<=0)return null;
 return mcqNum(r,'Склад запчастей пострадал от пожара. Opening inventory '+M(oi)+', purchases '+M(pu)+', sales '+M(sales)+'. Gross margin '+mg+'%. Уцелевшие запасы — '+M(left)+'. Какова стоимость уничтоженных запасов?',Math.round(lost),[Math.round(oi+pu-sales*100/(100+mg)-left),Math.round(exp),Math.round(oi+pu-sales-left+sales*mg/100*2)].filter(x=>x>0),CALC([['Opening inventory',oi],['+ Purchases',pu],['− COS ('+N(sales)+' × '+(100-mg)+'%)',-cos],{t:'Ожидаемый запас',v:exp},['− Фактически уцелело',-left],{t:'Потеря',v:lost}]));},2);
tpl('incr','1234',function(r,L){const ob=r.step(5000,60000,500),cb=r.step(5000,60000,500),cash=r.step(80000,500000,1000),bd=L>=2?r.step(0,5000,100):0,ret=L>=3?r.step(0,6000,100):0,con_=L>=3?r.step(0,4000,100):0;const cs=cash+bd+ret+con_+cb-ob;
 return mcqNum(r,'Дебиторка на начало '+M(ob)+', на конец '+M(cb)+'. Получено от покупателей '+M(cash)+'.'+(bd?' Списаны безнадёжные долги '+M(bd)+'.':'')+(ret?' Возвраты '+M(ret)+'.':'')+(con_?' Contra с payables '+M(con_)+'.':'')+' Каковы продажи в кредит за год?',cs,[cash+ob-cb,cash+cb-ob,cs-2*bd-2*ret-1000,cash].filter(x=>x!==cs),TA('Receivables',[['Balance b/d',ob],['Credit sales (баланс.)',cs]],[['Bank',cash]].concat(bd?[['Irrecoverable debts',bd]]:[]).concat(ret?[['Sales returns',ret]]:[]).concat(con_?[['Contra',con_]]:[]).concat([['Balance c/d',cb]])));},2);
tpl('incr','234',function(r){const ob=r.step(3000,40000,500),cb=r.step(3000,40000,500),paid=r.step(50000,300000,1000),dr=r.step(0,5000,100);const pu=paid+dr+cb-ob;
 return mcqNum(r,'Кредиторка на начало '+M(ob)+', на конец '+M(cb)+'. Оплачено поставщикам '+M(paid)+', получены discounts received '+M(dr)+'. Каковы закупки в кредит за год?',pu,[paid+ob-cb,paid-dr+cb-ob,paid].filter(x=>x!==pu),TA('Payables',[['Bank',paid],['Discounts received',dr],['Balance c/d',cb]],[['Balance b/d',ob],['Credit purchases (баланс.)',pu]]));},2);
tpl('incr','34',function(r){const ob=r.step(200,3000,50),rec=r.step(50000,200000,500),bnk=r.step(30000,Math.round(rec*0.7/500)*500,500),exp=r.step(5000,20000,100),cb=r.step(200,3000,50);const dr=ob+rec-bnk-exp-cb;if(dr<=0)return null;
 return mcqNum(r,'Владелец магазина бытовой техники все выручки получает наличными. Касса на начало '+M(ob)+', на конец '+M(cb)+'. Наличная выручка '+M(rec)+'. Из кассы внесено в банк '+M(bnk)+', оплачены расходы наличными '+M(exp)+'. Остальное владелец забрал себе. Каковы drawings из кассы?',dr,[rec-bnk-exp,dr+cb*2,ob+rec-bnk-exp+cb].filter(x=>x>0&&x!==dr),TA('Cash',[['Balance b/d',ob],['Cash sales',rec]],[['Bank (lodged)',bnk],['Expenses',exp],['Drawings (баланс.)',dr],['Balance c/d',cb]]));},1);
con('incr','1','Mark-up 25% соответствует gross margin:',['20%','25%','33⅓%','80%'],'25/125 = 20%.');
con('incr','1','Gross margin 40% соответствует mark-up:',['66⅔%','40%','28.6%','60%'],'40/60 = 66.7%.');
con('incr','2','Net assets выросли на $15,000. Drawings $20,000, новых взносов нет. Прибыль:',['$35,000','$5,000','$15,000','$(5,000)'],'15,000 + 20,000 = 35,000.');
conTF('incr','3','Чтобы найти продажи в кредит, достаточно сложить поступления от покупателей и закрывающую дебиторку.',false,'Нужно ещё вычесть начальную дебиторку и учесть списания/возвраты/контры.');
con('incr','3','Продажи $120,000, mark-up 20%. Opening inventory $10,000, closing $14,000. Purchases:',['$104,000','$100,000','$96,000','$92,000'],'COS = 120,000 × 100/120 = 100,000. Purchases = COS − OI + CI = 100,000 − 10,000 + 14,000 = 104,000.');
conMR('incr','4','Какие показатели можно найти как балансирующую цифру в T-счёте cash? Выберите ВСЕ.',['Drawings владельца','Украденные наличные','Выручка за наличные (если известны все платежи)','Амортизация'],[0,1,2],'Амортизация — неденежная статья.');

/* ---------------- FS ---------------- */
theory('fs',`
<h3>Statement of profit or loss (IAS 1, расходы по функции)</h3>
<table class="calc"><tr><td>Revenue</td><td>X</td></tr><tr><td>Cost of sales</td><td>(X)</td></tr><tr class="tot"><td>Gross profit</td><td>X</td></tr><tr><td>Distribution costs</td><td>(X)</td></tr><tr><td>Administrative expenses</td><td>(X)</td></tr><tr><td>Other income</td><td>X</td></tr><tr class="tot"><td>Profit from operations</td><td>X</td></tr><tr><td>Finance costs</td><td>(X)</td></tr><tr class="tot"><td>Profit before tax</td><td>X</td></tr><tr><td>Income tax expense</td><td>(X)</td></tr><tr class="tot"><td>Profit for the year</td><td>X</td></tr><tr><td>Other comprehensive income: revaluation gain</td><td>X</td></tr><tr class="tot"><td>Total comprehensive income</td><td>X</td></tr></table>
<h3>Statement of financial position</h3>
<p><b>Non-current assets</b> (PPE, intangibles, investments) → <b>Current assets</b> (inventories, trade receivables, prepayments, cash) → <b>Equity</b> (share capital, share premium, revaluation surplus, retained earnings) → <b>Non-current liabilities</b> (loan notes, long-term loans, redeemable preference shares) → <b>Current liabilities</b> (trade payables, accruals, tax payable, overdraft, interest payable, current portion of loans).</p>
<p>Актив/обязательство <b>текущее (current)</b>, если ожидается реализация/погашение в течение 12 месяцев или в рамках операционного цикла.</p>
<h3>Statement of changes in equity (SOCIE)</h3>
<p>Колонки: Share capital | Share premium | Revaluation surplus | Retained earnings | Total. Строки: opening balance, issue of shares, total comprehensive income (profit → RE, revaluation → RS), dividends paid, transfer of excess depreciation (RS → RE), closing balance.</p>
<div class="plant"><b>Пример с завода.</b> В P&L «ТехноДом»: амортизация пресс-линии → cost of sales; доставка холодильников дилерам → distribution costs; зарплата бухгалтерии → administrative expenses; проценты по кредиту → finance costs; переоценка здания цеха → OCI.</div>
<div class="trap"><b>Ловушка экзамена:</b> дивиденды — в SOCIE, а не в P&L. Revaluation gain — в OCI, а не в profit. Loan, погашаемый частями: часть, подлежащая погашению в ближайшие 12 месяцев, — current liability.</div>
<div class="hack"><b>Лайфхак:</b> в Section B сначала заполните «лёгкие» строки (выручка, share capital), затем делайте рабочие расчёты (workings) для COS, расходов и PPE — баллы дают за каждую строку.</div>
`);
thint('fs','Порядок: Revenue − COS = GP; − distribution − admin = operating profit; − finance costs = PBT; − tax = profit for the year. Dividends — SOCIE; revaluation — OCI.');
bank('fs','1234',[
 ['Здание цеха','Non-current assets'],['Капитализированные затраты на разработку','Non-current assets'],
 ['Готовая продукция на складе','Current assets'],['Предоплата страховки на 6 месяцев','Current assets'],['Дебиторская задолженность дилеров','Current assets'],
 ['Loan notes к погашению через 5 лет','Non-current liabilities'],['Redeemable preference shares (выкуп через 7 лет)','Non-current liabilities'],
 ['Задолженность поставщикам','Current liabilities'],['Налог на прибыль к уплате','Current liabilities'],['Банковский овердрафт','Current liabilities'],['Начисленные проценты к уплате','Current liabilities'],
 ['Share premium','Equity'],['Revaluation surplus','Equity'],['Retained earnings','Equity'],
 ['Прирост от переоценки здания за год','Other comprehensive income'],
 ['Выплаченные дивиденды','Statement of changes in equity (не P&L)'],
],['Non-current assets','Current assets','Non-current liabilities','Current liabilities','Equity','Other comprehensive income','Statement of changes in equity (не P&L)'],(x)=>'Где эта статья показывается в финансовой отчётности?<br><b>'+x+'</b>',null,{n:4,mrLabels:['Current liabilities','Current assets','Equity']});
bank('fs','12',[['Амортизация производственного оборудования','Cost of sales'],['Зарплата сборщиков','Cost of sales'],['Доставка продукции дилерам','Distribution costs'],['Комиссия торговым агентам','Distribution costs'],['Зарплата финансового директора','Administrative expenses'],['Аудиторские услуги','Administrative expenses'],['Проценты по банковскому кредиту','Finance costs'],['Дивиденды по redeemable preference shares','Finance costs']],['Cost of sales','Distribution costs','Administrative expenses','Finance costs'],(x)=>'В какую строку P&L (расходы по функции)?<br><b>'+x+'</b>',null,{n:4,mr:false});
tpl('fs','234',function(r,L){const rev=r.step(500,3000,10),cos=r.step(Math.round(rev*0.45),Math.round(rev*0.7),5),dc=r.step(20,150,5),ae=r.step(30,200,5),oi=r.step(0,30,5),fc=r.step(5,60,5),tx=r.step(10,80,5),rg=L>=3?r.step(0,100,5):0;const gp=rev-cos,op=gp-dc-ae+oi,pbt=op-fc,pft=pbt-tx,tci=pft+rg;if(pft<=0)return null;const ask=r.pick(L>=3?['op','pbt','pft','tci']:['op','pbt','pft']);
 const nm={op:'Profit from operations',pbt:'Profit before tax',pft:'Profit for the year',tci:'Total comprehensive income'};const vals={op,pbt,pft,tci};
 return mcqNum(r,'Данные ($000): revenue '+rev+', cost of sales '+cos+', distribution costs '+dc+', administrative expenses '+ae+', other income '+oi+', finance costs '+fc+', income tax '+tx+(rg?', прирост от переоценки здания '+rg:'')+'. Чему равен показатель <b>'+nm[ask]+'</b> ($000)?',vals[ask],Object.values(vals).filter(v=>v!==vals[ask]).concat([vals[ask]+fc,vals[ask]-oi*2-5]),CALC([['Revenue',rev],['Cost of sales',-cos],{t:'Gross profit',v:gp},['Distribution costs',-dc],['Administrative expenses',-ae],['Other income',oi],{t:'Profit from operations',v:op},['Finance costs',-fc],{t:'Profit before tax',v:pbt},['Income tax',-tx],{t:'Profit for the year',v:pft}].concat(rg?[['OCI: revaluation gain',rg],{t:'Total comprehensive income',v:tci}]:[])).replace(/\$/g,''),N);},3);
tpl('fs','34',function(r){const sc=r.step(100,1000,50),sp=r.step(0,300,10),rs=r.step(0,200,10),re=r.step(100,900,10);const isN=r.step(20,200,20),isP=r.pick([0.5,1,1.5]);const pft=r.step(50,400,5),rg=r.step(0,80,5),dv=r.step(10,100,5),ex=rs>0?r.step(0,10,1):0;const ask=r.pick(['eq','re']);
 const nomSC=isN,prem=Math.round(isN*isP);const tot=sc+sp+rs+re+nomSC+prem+pft+rg-dv;const cre=re+pft-dv+ex;
 return mcqNum(r,'SOCIE ($000). На начало года: share capital '+sc+' (акции по $1), share premium '+sp+', revaluation surplus '+rs+', retained earnings '+re+'. За год: выпущено '+isN+' тыс. акций по $'+(1+isP).toFixed(2)+'; profit for the year '+pft+'; прирост переоценки '+rg+'; дивиденды выплачены '+dv+(ex?'; перенос excess depreciation из revaluation surplus в RE '+ex:'')+'. Каков '+(ask==='eq'?'<b>итог капитала (total equity)</b>':'<b>retained earnings</b>')+' на конец года ($000)?',ask==='eq'?tot:cre,ask==='eq'?[tot+dv*2,tot-prem,tot-rg,tot+ex]:[re+pft,cre-ex*2-5,re+pft-dv+rg,cre+dv],ask==='eq'?'Total = '+sc+' + '+sp+' + '+rs+' + '+re+' + выпуск '+(nomSC+prem)+' + прибыль '+pft+' + OCI '+rg+' − дивиденды '+dv+' = <b>'+tot+'</b>. Перенос excess depreciation — внутри капитала, итог не меняет.':'RE = '+re+' + '+pft+' − '+dv+(ex?' + '+ex:'')+' = <b>'+cre+'</b>',N);},2);
/* Section B: accounts preparation */
tpl('fs','4',function(r){
 const R=r.step(2400,4800,10),OI=r.step(150,350,5),PU=r.step(Math.round(R*0.45),Math.round(R*0.55),5),CI=r.step(160,380,5),DC=r.step(150,350,5),AE=r.step(200,400,5);
 const B=r.step(800,1600,50),Bad=r.step(100,400,10),PL=r.step(400,900,10),PLad=r.step(100,Math.round(PL*0.5),10);
 const W=r.step(5,30,1);const REC=r.step(300,700,10)+W,AL=r.step(5,25,1),PAY=r.step(200,500,5),LN=r.pick([200,300,400,500]),ir=r.pick([5,6,8,10]),IP=LN*ir/100/2;
 const SC=r.step(500,1000,50),SP=r.step(50,300,10),DV=r.step(40,150,5);
 const alPc=r.pick([2,3,4,5]),PRE=r.step(5,30,1),ACC=r.step(5,30,1),TX=r.step(80,250,5),bRate=2,pRate=r.pick([15,20,25]);
 let RE=r.step(200,800,5);const credits=R+Bad+PLad+AL+PAY+LN+SC+SP;const od=OI+PU+DC+AE+B+PL+REC+IP+DV;let BK=credits+RE-od;if(BK<30){RE+=30-BK+r.step(0,150,5);BK=credits+RE-od;}
 const debits=od+BK;
 const depB=B*bRate/100,depP=Math.round((PL-PLad)*pRate/100*10)/10;const COS=OI+PU-CI+depB+depP;
 const rec2=REC-W;const alNew=Math.round(rec2*alPc/100*10)/10;const alCh=alNew-AL;const ADM=AE-PRE+ACC+W+alCh;
 const FC=LN*ir/100;const PFT=R-COS-DC-ADM-FC-TX;const NETREC=rec2-alNew;const CL=PAY+ACC+(FC-IP)+TX;const CRE=RE+PFT-DV;
 const f1=(x)=>Math.round(x*10)/10;
 const tb=TBL(['','Dr $000','Cr $000'],[['Revenue','',R],['Inventory at 1 January',OI,''],['Purchases',PU,''],['Distribution costs',DC,''],['Administrative expenses',AE,''],['Buildings — cost',B,''],['Buildings — accumulated depreciation','',Bad],['Plant — cost',PL,''],['Plant — accumulated depreciation','',PLad],['Trade receivables',REC,''],['Allowance for receivables','',AL],['Bank',BK,''],['Trade payables','',PAY],[ir+'% loan notes (выпущены давно)','',LN],['Loan note interest paid',IP,''],['Share capital ($1)','',SC],['Share premium','',SP],['Retained earnings at 1 January','',RE],['Dividends paid',DV,''],['<b>Итого</b>',debits,credits+RE]]);
 const notes='<ol><li>Closing inventory — '+CI+'.</li><li>Амортизация: здания 2% от cost (straight line), оборудование '+pRate+'% reducing balance. Вся амортизация относится в cost of sales.</li><li>Нужно списать безнадёжный долг '+W+'; allowance — '+alPc+'% от оставшейся дебиторки (изменение — в administrative expenses, как и списание).</li><li>В administrative expenses включена страховка '+PRE+', оплаченная за следующий год.</li><li>Не начислены коммунальные расходы (administrative) '+ACC+'.</li><li>Проценты по loan notes оплачены только за полгода.</li><li>Налог на прибыль за год оценивается в '+TX+'.</li></ol>';
 const parts=[
  {k:'num',q:'a) Cost of sales ($000, до 1 знака после запятой)',a:f1(COS),dp:1,unit:'$000',m:3,ex:CALC([['Opening inventory',OI],['+ Purchases',PU],['− Closing inventory',-CI],['+ Dep. buildings '+B+' × 2%',depB],['+ Dep. plant ('+PL+' − '+PLad+') × '+pRate+'%',depP],{t:'Cost of sales',v:f1(COS)}]).replace(/\$/g,'')},
  {k:'num',q:'b) Administrative expenses ($000)',a:f1(ADM),dp:1,unit:'$000',m:3,ex:CALC([['Per TB',AE],['− Prepayment',-PRE],['+ Accrual',ACC],['+ Irrecoverable debt',W],['+ Change in allowance ('+f1(alNew)+' − '+AL+')',f1(alCh)],{t:'Administrative expenses',v:f1(ADM)}]).replace(/\$/g,'')+'Новый allowance = ('+REC+' − '+W+') × '+alPc+'% = '+f1(alNew)+'.'},
  {k:'num',q:'c) Profit for the year ($000)',a:f1(PFT),dp:1,unit:'$000',m:3,ex:CALC([['Revenue',R],['Cost of sales',-f1(COS)],['Distribution costs',-DC],['Administrative expenses',-f1(ADM)],['Finance costs ('+LN+' × '+ir+'%)',-FC],['Income tax',-TX],{t:'Profit for the year',v:f1(PFT)}]).replace(/\$/g,'')+'Finance cost — за полный год, независимо от оплаты.'},
  {k:'num',q:'d) Trade receivables (net) в SOFP ($000)',a:f1(NETREC),dp:1,unit:'$000',m:2,ex:REC+' − '+W+' − '+f1(alNew)+' = <b>'+f1(NETREC)+'</b>'},
  {k:'num',q:'e) Итого current liabilities ($000)',a:f1(CL),dp:1,unit:'$000',m:2,ex:'Payables '+PAY+' + accrual '+ACC+' + interest payable '+f1(FC-IP)+' + tax '+TX+' = <b>'+f1(CL)+'</b>'},
  {k:'num',q:'f) Retained earnings на 31 декабря ($000)',a:f1(CRE),dp:1,unit:'$000',m:2,ex:RE+' + '+f1(PFT)+' − '+DV+' = <b>'+f1(CRE)+'</b> (дивиденды — через SOCIE)'}];
 return {k:'multi',sb:true,q:'<b>Section B — подготовка отчётности (15 баллов).</b> Ниже пробный баланс завода TexnoDom Co на 31 декабря 20X6 ($000):'+tb+'Дополнительная информация:'+notes+'Рассчитайте:',parts,ex:'Пошаговые расчёты — в каждой подзадаче.'};},6);
con('fs','1','Где показываются выплаченные дивиденды?',['Statement of changes in equity','Statement of profit or loss','Other comprehensive income','Cost of sales'],'Распределение прибыли владельцам.');
con('fs','1','Прирост от переоценки здания отражается в:',['Other comprehensive income и revaluation surplus','Revenue','Profit for the year','Share premium'],'OCI → revaluation surplus.');
con('fs','2','Банковский кредит $500,000 погашается по $100,000 ежегодно. Как показать его в балансе?',['$100,000 — current, $400,000 — non-current','$500,000 — non-current','$500,000 — current','$400,000 — current, $100,000 — non-current'],'Часть к погашению в 12 месяцев — current.');
conTF('fs','2','Finance costs показываются до строки profit before tax.',true,'Operating profit − finance costs = PBT.');
con('fs','3','Какое из утверждений об IAS 1 верно?',['Активы и обязательства не сворачиваются, если стандарт этого не разрешает','Сравнительные данные за прошлый год не обязательны','Отчётность обязательно готовится раз в квартал','Резервы показываются в составе обязательств'],'Offsetting запрещён (общий принцип).');
conMR('fs','4','Какие статьи являются current liabilities? Выберите ВСЕ.',['Bank overdraft','Income tax payable','Trade payables','Loan notes к погашению через 4 года','Accrued interest'],[0,1,2,4],'Loan notes через 4 года — non-current.');


export { ERRS };
