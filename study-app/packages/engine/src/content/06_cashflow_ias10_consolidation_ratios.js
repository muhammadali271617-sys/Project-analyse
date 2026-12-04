// Generated from acca-f3-trainer.html by tools/extract.py, then edited by hand.
'use strict';
import { B, CALC, JE, M, Mb, N, P, TA, TBL, YRS, bank, con, conMR, conTF, dt, mcqNum, numQ, theory, thint, topic, tpl } from '../core.js';

/* ===== Темы 21-25: cash flow, IAS 10, консолидация SOFP, консолидация P&L и associates, коэффициенты ===== */
topic('scf','Отчёт о движении денежных средств (IAS 7)','Statement of cash flows (IAS 7)','💧','F');
topic('ias10','События после отчётной даты (IAS 10)','Events after the reporting period (IAS 10)','⏰','F');
topic('cons','Консолидированный баланс (дочерние)','Consolidated SOFP (subsidiaries)','🏢','G');
topic('consPL','Консолидированный P&L и ассоциированные','Consolidated P&L & associates','🤝','G');
topic('ratio','Интерпретация отчётности и коэффициенты','Interpretation & ratios','📈','H');

/* ---------------- SCF ---------------- */
theory('scf',`
<h3>Структура (IAS 7)</h3>
<p>Три раздела: <b>Operating activities</b>, <b>Investing activities</b>, <b>Financing activities</b>. Итог — изменение cash and cash equivalents (деньги + краткосрочные высоколиквидные вложения − овердрафт).</p>
<h3>Indirect method (косвенный) — операционная деятельность</h3>
<table class="calc"><tr><td>Profit before tax</td><td>X</td></tr><tr><td>+ Depreciation / amortisation</td><td>X</td></tr><tr><td>+ Loss on disposal / − Profit on disposal</td><td>X</td></tr><tr><td>+ Finance costs (− investment income)</td><td>X</td></tr><tr><td>− Increase in inventories (+ decrease)</td><td>(X)</td></tr><tr><td>− Increase in receivables (+ decrease)</td><td>(X)</td></tr><tr><td>+ Increase in payables (− decrease)</td><td>X</td></tr><tr class="tot"><td>Cash generated from operations</td><td>X</td></tr><tr><td>− Interest paid</td><td>(X)</td></tr><tr><td>− Income taxes paid</td><td>(X)</td></tr><tr class="tot"><td>Net cash from operating activities</td><td>X</td></tr></table>
<p><b>Direct method</b>: cash received from customers − cash paid to suppliers and employees.</p>
<h3>Investing</h3><p>Purchase of PPE / intangibles (−), proceeds from sale of PPE (+), interest и dividends received (+).</p>
<h3>Financing</h3><p>Proceeds from share issue (+), loans raised (+) / repaid (−), dividends paid (−; IAS 7 разрешает и в operating — на FA обычно financing), lease payments.</p>
<h3>Рабочие T-счета (workings)</h3>
<ul><li><b>PPE</b>: Opening CA + Revaluation + <b>Additions (баланс.)</b> − Depreciation − CA of disposals = Closing CA.</li>
<li><b>Tax paid</b> = Opening liability + Charge in P&L − Closing liability.</li>
<li><b>Interest paid</b> = Opening accrual + Finance cost − Closing accrual.</li>
<li><b>Share issue</b> = Δ(Share capital + Share premium) − bonus issue из retained earnings.</li>
<li><b>Dividends paid</b> = Opening RE + Profit − Closing RE (если других движений нет).</li></ul>
<div class="plant"><b>Пример с завода.</b> PBT $820k, амортизация $310k, прибыль от продажи старого пресса $40k, проценты $60k. Запасы холодильников выросли на $150k, дебиторка дилеров снизилась на $30k, кредиторка выросла на $70k. Cash generated = 820 + 310 − 40 + 60 − 150 + 30 + 70 = <b>$1,100k</b>.</div>
<div class="trap"><b>Ловушка экзамена:</b> рост запасов и дебиторки — <b>минус</b> (деньги «заморожены»), рост кредиторки — <b>плюс</b>. Profit on disposal <b>вычитается</b> (сами proceeds — в investing). Bonus issue — не денежная операция.</div>
<div class="hack"><b>Лайфхак:</b> «Актив вырос — деньги ушли; обязательство выросло — деньги остались».</div>
`);
thint('scf','Indirect: PBT + dep ± disposal + finance cost − ↑inventory − ↑receivables + ↑payables. Tax paid = opening + charge − closing.');
tpl('scf','1234',function(r,L){const pbt=r.step(100,900,5),dep=r.step(20,200,5),dp=L>=2?r.step(-30,30,5):0,fc=L>=2?r.step(0,60,5):0,di=r.step(-80,80,5),dr=r.step(-80,80,5),dpay=r.step(-60,60,5);const cg=pbt+dep-dp+fc-di-dr+dpay;
 const lines=[['Profit before tax',pbt],['+ Depreciation',dep]];if(dp)lines.push([dp>0?'− Profit on disposal':'+ Loss on disposal',-dp]);if(fc)lines.push(['+ Finance costs',fc]);lines.push([(di>=0?'− Increase':'+ Decrease')+' in inventories',-di],[(dr>=0?'− Increase':'+ Decrease')+' in receivables',-dr],[(dpay>=0?'+ Increase':'− Decrease')+' in payables',dpay],{t:'Cash generated from operations',v:cg});
 const ch=(x,n)=>(x>=0?'рост ':'снижение ')+n+' на '+Math.abs(x);
 return mcqNum(r,'Данные ($000): profit before tax '+pbt+', амортизация '+dep+(dp?', '+(dp>0?'прибыль':'убыток')+' от выбытия ОС '+Math.abs(dp):'')+(fc?', finance costs '+fc:'')+'; '+ch(di,'запасов')+', '+ch(dr,'дебиторки')+', '+ch(dpay,'кредиторки')+'. Какова сумма <b>cash generated from operations</b> ($000)?',cg,[pbt+dep+dp+fc+di+dr-dpay,pbt+dep-dp+fc+di+dr-dpay,cg-2*dpay,cg+2*dp+2*fc].filter(x=>x!==cg),CALC(lines).replace(/\$/g,''),N);},3);
tpl('scf','234',function(r,L){const o=r.step(500,3000,10),dep=r.step(50,400,5),dca=r.step(0,200,5),rev=L>=3?r.step(0,300,10):0,add=r.step(100,900,5);const c=o+rev+add-dep-dca;
 return mcqNum(r,'PPE (carrying amount, $000): на начало года '+o+', на конец '+c+'. Амортизация за год '+dep+'; выбыло ОС с carrying amount '+dca+(rev?'; прирост от переоценки '+rev:'')+'. Сколько потрачено на покупку PPE (cash outflow, $000)?',add,[c-o,c-o+dep,c-o+dep+dca+rev,add+2*rev+10].filter(x=>x!==add&&x>0),TA('PPE (CA)',[['Balance b/d',o]].concat(rev?[['Revaluation',rev]]:[]).concat([['Additions (баланс.)',add]]),[['Depreciation',dep],['Disposals (CA)',dca],['Balance c/d',c]]).replace(/\$/g,''),N);},3);
tpl('scf','1234',function(r){const o=r.step(20,200,5),ch=r.step(40,300,5),c=r.step(20,250,5);const pd=o+ch-c;if(pd<=0)return null;
 return mcqNum(r,'Income tax liability ($000): на начало года '+o+', на конец '+c+'. Расход по налогу в P&L '+ch+'. Сколько налога уплачено за год ($000)?',pd,[ch,ch+c-o,o+ch+c,ch-o].filter(x=>x>0&&x!==pd),TA('Tax payable',[['Bank (paid, баланс.)',pd],['Balance c/d',c]],[['Balance b/d',o],['P&L charge',ch]]).replace(/\$/g,''),N);},2);
tpl('scf','234',function(r){const o=r.step(0,30,1),fc=r.step(10,80,1),c=r.step(0,30,1);const pd=o+fc-c;
 return mcqNum(r,'Interest payable ($000): на начало '+o+', на конец '+c+'. Finance costs в P&L '+fc+'. Сколько процентов уплачено ($000)?',pd,[fc,fc+c-o,fc+o+c].filter(x=>x!==pd),'Interest paid = '+o+' + '+fc+' − '+c+' = <b>'+pd+'</b>',N);},1);
tpl('scf','234',function(r){const sc0=r.step(200,1000,50),sp0=r.step(0,300,10),bon=r.pick([0,0,50,100]),src=r.pick(['RE','SP']);const iss=r.step(50,400,10),prem=r.step(0,200,10);const sc1=sc0+iss+bon,sp1=sp0+prem-(src==='SP'?bon:0);if(sp1<0)return null;const cash=iss+prem;
 return mcqNum(r,'Share capital ($000): начало '+sc0+', конец '+sc1+'. Share premium: начало '+sp0+', конец '+sp1+'.'+(bon?' В течение года сделан bonus issue на '+bon+' из '+(src==='RE'?'retained earnings':'share premium')+'.':'')+' Каковы proceeds from issue of shares ($000)?',cash,[sc1+sp1-sc0-sp0,sc1-sc0,cash+bon].filter(x=>x!==cash&&x>0),'Δ(SC+SP) = '+(sc1+sp1)+' − '+(sc0+sp0)+(bon&&src==='RE'?' = '+(sc1+sp1-sc0-sp0)+'; минус bonus issue из RE '+bon:'')+' = <b>'+cash+'</b>. Bonus issue — не денежная операция.'+(bon&&src==='SP'?' Bonus из share premium не меняет сумму SC + SP.':''),N);},2);
tpl('scf','234',function(r){const o=r.step(200,900,5),p=r.step(50,400,5),d=r.step(10,Math.round(p*0.8/5)*5,5);const c=o+p-d;
 return mcqNum(r,'Retained earnings ($000): начало '+o+', конец '+c+'. Profit for the year '+p+'. Других движений, кроме дивидендов, нет. Сколько дивидендов выплачено ($000)?',d,[c-o,p,o+p,d+10].filter(x=>x!==d),'Dividends = '+o+' + '+p+' − '+c+' = <b>'+d+'</b> (financing activities).',N);},1);
bank('scf','1234',[
 ['Покупка нового пресса','Investing activities'],['Поступление от продажи старого грузовика','Investing activities'],['Проценты, полученные по депозиту','Investing activities'],['Покупка лицензии на ПО','Investing activities'],
 ['Выпуск новых акций за деньги','Financing activities'],['Получение долгосрочного кредита','Financing activities'],['Погашение loan notes','Financing activities'],['Выплата дивидендов акционерам','Financing activities'],
 ['Оплата поставщикам комплектующих','Operating activities'],['Получение денег от дилеров','Operating activities'],['Уплата налога на прибыль','Operating activities'],['Выплата зарплаты рабочим','Operating activities'],['Проценты, уплаченные по кредиту','Operating activities'],
 ['Bonus issue акций','Не отражается (неденежная)'],['Переоценка здания','Не отражается (неденежная)'],['Начисление амортизации','Не отражается (неденежная)']],
 ['Operating activities','Investing activities','Financing activities','Не отражается (неденежная)'],(x)=>'В каком разделе statement of cash flows (по типичной практике ACCA FA)?<br><b>'+x+'</b>',null,{n:4,def:{'Operating activities':'основная деятельность; проценты уплаченные и налог обычно здесь','Investing activities':'покупка/продажа долгосрочных активов, полученные проценты и дивиденды','Financing activities':'акции, займы, выплаченные дивиденды'}});
/* Section B: statement of cash flows */
tpl('scf','4',function(r){
 const pbt=r.step(300,900,5),fc=r.step(10,60,5),dep=r.step(80,300,5),pd=r.step(-20,30,5);
 const inv0=r.step(150,400,5),inv1=inv0+r.step(-60,100,5),rec0=r.step(150,400,5),rec1=rec0+r.step(-60,80,5),pay0=r.step(100,300,5),pay1=pay0+r.step(-40,70,5);
 const tx0=r.step(30,120,5),txc=r.step(60,200,5),tx1=r.step(40,150,5);const int0=r.step(0,15,1),int1=r.step(0,15,1);
 const ppe0=r.step(1000,2500,10),dca=r.step(20,150,5),add=r.step(150,600,5);const ppe1=ppe0+add-dep-dca;const proc=dca+pd;
 const sc0=r.step(500,1000,50),iss=r.step(0,300,50),sp0=r.step(50,200,10),prem=iss?r.step(20,150,10):0;const ln0=r.step(0,400,50),ln1=Math.max(0,ln0+r.step(-200,300,50));
 const re0=r.step(300,800,5),pft=pbt-txc,dv=r.step(20,Math.max(25,Math.round(pft*0.6/5)*5),5);const re1=re0+pft-dv;
 const cg=pbt+dep-pd+fc-(inv1-inv0)-(rec1-rec0)+(pay1-pay0);const ip=int0+fc-int1;const tp=tx0+txc-tx1;if(tp<=0||proc<=0)return null;const nop=cg-ip-tp;const ninv=proc-add;const nfin=iss+prem+(ln1-ln0)-dv;const net=nop+ninv+nfin;
 const data=TBL(['$000','20X7','20X6'],[['PPE (carrying amount)',ppe1,ppe0],['Inventories',inv1,inv0],['Trade receivables',rec1,rec0],['Trade payables',pay1,pay0],['Interest payable',int1,int0],['Income tax payable',tx1,tx0],['Loan notes',ln1,ln0],['Share capital',sc0+iss,sc0],['Share premium',sp0+prem,sp0],['Retained earnings',re1,re0]]);
 const info='<ul><li>Profit before tax '+pbt+' (после finance costs '+fc+'); income tax expense '+txc+'.</li><li>Амортизация '+dep+'. Продано оборудование с carrying amount '+dca+' с '+(pd>=0?'прибылью ':'убытком ')+Math.abs(pd)+'.</li><li>Других движений по PPE (кроме покупок) нет. Единственное движение по retained earnings, кроме прибыли, — дивиденды.</li></ul>';
 const parts=[
  {k:'num',q:'a) Cash generated from operations ($000)',a:cg,unit:'$000',m:4,ex:CALC([['PBT',pbt],['+ Depreciation',dep],[pd>=0?'− Profit on disposal':'+ Loss on disposal',-pd],['+ Finance costs',fc],['Inventories '+inv0+' → '+inv1,-(inv1-inv0)],['Receivables '+rec0+' → '+rec1,-(rec1-rec0)],['Payables '+pay0+' → '+pay1,pay1-pay0],{t:'Cash generated from operations',v:cg}]).replace(/\$/g,'')},
  {k:'num',q:'b) Income tax paid ($000)',a:tp,unit:'$000',m:2,ex:tx0+' + '+txc+' − '+tx1+' = <b>'+tp+'</b>'},
  {k:'num',q:'c) Interest paid ($000)',a:ip,unit:'$000',m:1,ex:int0+' + '+fc+' − '+int1+' = <b>'+ip+'</b>'},
  {k:'num',q:'d) Purchase of PPE ($000)',a:add,unit:'$000',m:3,ex:'Closing = opening + additions − depreciation − disposals → additions = '+ppe1+' − '+ppe0+' + '+dep+' + '+dca+' = <b>'+add+'</b>'},
  {k:'num',q:'e) Proceeds from sale of PPE ($000)',a:proc,unit:'$000',m:2,ex:'CA '+dca+' '+(pd>=0?'+ profit ':'− loss ')+Math.abs(pd)+' = <b>'+proc+'</b>'},
  {k:'num',q:'f) Net cash from financing activities ($000; отток — со знаком минус)',a:nfin,unit:'$000',m:3,ex:CALC([['Share issue (Δ SC + SP)',iss+prem],['Loan notes (Δ)',ln1-ln0],['Dividends paid ('+re0+' + '+pft+' − '+re1+')',-dv],{t:'Net cash from financing',v:nfin}]).replace(/\$/g,'')}];
 return {k:'multi',sb:true,q:'<b>Section B — statement of cash flows (15 баллов).</b> Извлечения из отчётности TexnoDom Co:'+data+info+'Рассчитайте для отчёта о движении денежных средств за 20X7 (indirect method):',parts,ex:''};},6);
con('scf','1','При indirect method амортизация:',['Прибавляется к profit before tax','Вычитается','Показывается в investing','Не учитывается'],'Неденежный расход.');
con('scf','1','Увеличение запасов за год в операционной деятельности:',['Вычитается','Прибавляется','Показывается в investing','Не влияет'],'Деньги вложены в запасы.');
con('scf','2','Прибыль от продажи ОС при indirect method:',['Вычитается из PBT; поступление показывается в investing','Прибавляется к PBT','Показывается в financing','Не корректируется'],'Иначе поступление учтётся дважды.');
conTF('scf','2','Bonus issue акций отражается в financing activities.',false,'Неденежная операция.');
con('scf','3','Tax payable на начало $40k, на конец $55k, расход в P&L $70k. Уплачено:',['$55k','$85k','$70k','$25k'],'40 + 70 − 55 = 55.');
conMR('scf','4','Что входит в operating activities при indirect method? Выберите ВСЕ.',['Изменение дебиторки','Амортизация','Уплаченный налог на прибыль','Покупка PPE','Выпуск акций'],[0,1,2],'PPE — investing; акции — financing.');
con('scf','4','PPE CA: начало $800k, конец $950k, амортизация $120k, выбытия по CA $30k, переоценка $50k. Покупки PPE:',['$250k','$300k','$150k','$200k'],'950 − 800 + 120 + 30 − 50 = 250.');

/* ---------------- IAS10 ---------------- */
theory('ias10',`
<h3>Период</h3>
<p>События между <b>отчётной датой</b> (reporting date) и <b>датой утверждения отчётности к выпуску</b> (date FS authorised for issue).</p>
<h3>Adjusting events (корректирующие)</h3>
<p>Дают <b>дополнительные доказательства об условиях, существовавших на отчётную дату</b> → корректируем цифры:</p>
<ul><li>Продажа запасов после даты ниже себестоимости (доказательство NRV на дату);</li><li>Банкротство покупателя, долг которого был на дату (доказательство невозвратности);</li><li>Решение суда по делу, начатому до даты;</li><li>Обнаружение мошенничества или ошибок;</li><li>Уточнение стоимости актива, купленного/проданного до даты.</li></ul>
<h3>Non-adjusting events (некорректирующие)</h3>
<p>Условия возникли <b>после</b> отчётной даты → не корректируем, но <b>раскрываем</b> (характер и оценку эффекта), если существенно:</p>
<ul><li>Пожар, наводнение после даты;</li><li>Крупная покупка бизнеса, выпуск акций;</li><li>Падение рыночной стоимости инвестиций после даты;</li><li>Объявление реструктуризации;</li><li>Дивиденды, <b>объявленные после</b> отчётной даты — не обязательство, только раскрытие.</li></ul>
<p><b>Исключение — going concern</b>: если после даты выяснилось, что компания не может продолжать деятельность, отчётность готовится не на going concern basis, даже если причина возникла после даты.</p>
<div class="plant"><b>Пример с завода.</b> Отчётная дата 31.12. В январе: (1) сгорел склад с кондиционерами на $400k — <b>non-adjusting</b>, раскрыть; (2) дилер, должный $90k на 31.12, объявлен банкротом — <b>adjusting</b>, списать; (3) партия устаревших микроволновок (cost $60k) продана за $35k — <b>adjusting</b>, уценить запас до NRV.</div>
<div class="trap"><b>Ловушка экзамена:</b> ключевой вопрос — <b>когда возникло условие</b>, а не когда о нём узнали. Пожар после даты — non-adjusting, даже если сумма огромная.</div>
<div class="hack"><b>Лайфхак:</b> «Было ли это <b>уже</b> на 31.12?» Да — adjusting. Нет — non-adjusting.</div>
`);
thint('ias10','Условие существовало на отчётную дату → adjusting (корректировать). Возникло после → non-adjusting (раскрыть, если существенно).');
const E10=[
 ['Через месяц после отчётной даты дилер, задолжавший заводу на отчётную дату, объявлен банкротом','Adjusting'],
 ['После отчётной даты запасы устаревших моделей проданы ниже себестоимости','Adjusting'],
 ['Суд после отчётной даты вынес решение по иску, поданному против завода до отчётной даты','Adjusting'],
 ['После отчётной даты обнаружено мошенничество кладовщика, совершённое в отчётном году','Adjusting'],
 ['После отчётной даты определена окончательная цена станка, купленного до отчётной даты','Adjusting'],
 ['После отчётной даты пожар уничтожил склад готовой продукции','Non-adjusting'],
 ['После отчётной даты компания выпустила новые акции','Non-adjusting'],
 ['После отчётной даты директора объявили дивиденды за отчётный год','Non-adjusting'],
 ['После отчётной даты рыночная стоимость инвестиций в акции упала','Non-adjusting'],
 ['После отчётной даты завод купил контрольный пакет поставщика компрессоров','Non-adjusting'],
 ['После отчётной даты объявлена реструктуризация с закрытием цеха','Non-adjusting'],
 ['После отчётной даты на заводе началась забастовка','Non-adjusting'],
];
bank('ias10','1234',E10,['Adjusting','Non-adjusting'],(x)=>'Как классифицировать событие по IAS 10?<br><b>'+x+'</b>',null,{n:2,def:{'Adjusting':'даёт доказательства условий, существовавших на отчётную дату — корректировать цифры','Non-adjusting':'условие возникло после даты — не корректировать, раскрыть если существенно'}});
tpl('ias10','234',function(r,L){const dp=r.step(100000,900000,1000);const ev=[
  ()=>{const a=r.step(5000,60000,500);return ['Дилер, долг которого на 31.12 составлял '+M(a)+', объявлен банкротом (возврат ожидается нулевой)',-a];},
  ()=>{const c=r.step(10000,80000,500),s=r.step(Math.round(c*0.4/500)*500,Math.round(c*0.9/500)*500,500);return ['Запасы с себестоимостью '+M(c)+' (в отчётности по cost) проданы в январе за '+M(s),s-c];},
  ()=>{const a=r.step(20000,200000,1000);return ['Пожар 15 января уничтожил запасы на '+M(a),0];},
  ()=>{const a=r.step(10000,80000,1000);return ['Объявлены дивиденды '+M(a)+' за отчётный год',0];},
  ()=>{const a=r.step(5000,50000,1000),b=r.step(5000,50000,1000);return ['Суд обязал завод выплатить '+M(a)+' по иску, поданному в ноябре; провизия на 31.12 была '+M(b),b-a];},
  ()=>{const a=r.step(10000,100000,1000);return ['Рыночная стоимость инвестиций упала на '+M(a)+' в феврале',0];}];
 const s=r.sample(ev,L>=3?4:3).map(f=>f());const np=dp+s.reduce((t,x)=>t+x[1],0);
 return mcqNum(r,'Черновая прибыль за год, заканчивающийся 31 декабря, — '+M(dp)+'. До утверждения отчётности стали известны события:<br>'+s.map((x,i)=>(i+1)+') '+x[0]).join('<br>')+'<br>Какова скорректированная прибыль?',np,[dp,dp+s.reduce((t,x)=>t-Math.abs(x[1]),0)-(s.find(x=>x[1]===0)?20000:0),np-(s.length*1000),dp-s.reduce((t,x)=>t+x[1],0)].filter(x=>x!==np),CALC([['Черновая прибыль',dp]].concat(s.map((x,i)=>[(i+1)+') '+(x[1]===0?'non-adjusting — только раскрытие':'adjusting'),x[1]])).concat([{t:'Скорректированная прибыль',v:np}])),Mb);},3);
con('ias10','1','Дивиденды, объявленные после отчётной даты, по IAS 10:',['Не признаются обязательством, раскрываются в примечаниях','Признаются обязательством','Уменьшают прибыль отчётного года','Не раскрываются'],'На отчётную дату обязательства не было.');
con('ias10','1','Период событий после отчётной даты заканчивается:',['Датой утверждения отчётности к выпуску','Через 12 месяцев','Датой годового собрания','Датой подачи налоговой декларации'],'Date FS authorised for issue.');
con('ias10','2','Что нужно раскрыть по существенному non-adjusting event?',['Характер события и оценку финансового эффекта (или заявление, что оценка невозможна)','Ничего','Только сумму','Только дату'],'IAS 10 disclosure.');
conTF('ias10','3','Если после отчётной даты выяснилось, что компания не сможет продолжать деятельность, отчётность нельзя готовить на основе going concern.',true,'Исключение IAS 10.');
conMR('ias10','4','Какие события являются adjusting? Выберите ВСЕ.',['Банкротство покупателя, долг которого был на отчётную дату','Обнаружение ошибки в отчётности','Наводнение после даты','Продажа запасов ниже себестоимости после даты','Выпуск акций после даты'],[0,1,3],'Наводнение и выпуск акций — non-adjusting.');
con('ias10','4','Иск подан в феврале (после отчётной даты 31.12) за событие, произошедшее в январе. Это:',['Non-adjusting event','Adjusting event','Не событие по IAS 10','Contingent asset'],'Условие возникло после даты.');

/* ---------------- CONS (SOFP) ---------------- */
theory('cons',`
<h3>Контроль (IFRS 10)</h3>
<p>Инвестор контролирует объект, если у него есть <b>power</b> (обычно &gt;50% голосов), <b>exposure to variable returns</b> и <b>ability to use power</b> для влияния на доходы. Parent + subsidiaries = group; консолидация — построчное сложение 100% активов и обязательств.</p>
<h3>Goodwill (IFRS 3)</h3>
<table class="calc"><tr><td>Consideration transferred (cash + FV акций parent + deferred/contingent)</td><td>X</td></tr><tr><td>+ NCI at acquisition (по fair value ИЛИ доля NCI × net assets)</td><td>X</td></tr><tr><td>− Fair value of net assets at acquisition (SC + reserves на дату + FV adjustments)</td><td>(X)</td></tr><tr class="tot"><td>Goodwill</td><td>X</td></tr></table>
<p>Goodwill не амортизируется, тестируется на обесценение ежегодно.</p>
<h3>NCI на отчётную дату</h3>
<p>NCI at acquisition + NCI% × post-acquisition reserves of S (после корректировок: доп. амортизация FV adjustments, PURP если продаёт S) − NCI% × impairment (только если NCI по FV).</p>
<h3>Group retained earnings</h3>
<p>P's RE + P% × S's post-acq RE (скорректированные) − PURP (если продаёт P) − P% × impairment (при NCI по FV; 100% при пропорциональном методе).</p>
<h3>Внутригрупповые операции</h3>
<ul><li>Взаимная дебиторка/кредиторка исключаются. Сначала учесть <b>cash in transit</b> (Dr Cash / Cr Receivables) и <b>goods in transit</b> (Dr Inventory / Cr Payables).</li>
<li><b>PURP</b> (provision for unrealised profit) — прибыль по товарам, проданным внутри группы и оставшимся в запасах покупателя: Dr RE (продавца) / Cr Inventory.<br>Mark-up 25% на cost: PURP = остаток × 25/125. Margin 20%: PURP = остаток × 20%.</li>
<li>Investment in S в балансе P заменяется goodwill.</li></ul>
<div class="plant"><b>Пример с завода.</b> «ТехноДом» купил 80% «KompressorPro» за $900k, когда у KP: SC $500k, RE $300k. NCI по FV $210k. Goodwill = 900 + 210 − 800 = <b>$310k</b>. Через год RE KP = $420k → post-acq 120; NCI = 210 + 20% × 120 = <b>$234k</b>; group RE = RE ТехноДом + 80% × 120 = +96.</div>
<div class="trap"><b>Ловушка экзамена:</b> share capital и share premium дочерней компании <b>никогда</b> не попадают в group equity. PURP вычитается у <b>продавца</b>: если продавал S — делим с NCI.</div>
<div class="hack"><b>Лайфхак:</b> делайте 5 стандартных workings (W1 структура группы, W2 net assets S, W3 goodwill, W4 NCI, W5 group RE) — так делают все экзаменаторы ACCA.</div>
`);
thint('cons','Goodwill = consideration + NCI − FV net assets at acq. NCI = NCI at acq + NCI% × post-acq. Group RE = P + P% × post-acq − PURP.');
function _consData(r){const own=r.pick([60,70,75,80,90]);const sc=r.step(200,800,50),reA=r.step(50,400,10),fv=r.pick([0,0,50,100,150]),fvLife=r.pick([5,10]),yrs=r.int(1,3);const reN=reA+r.step(20,300,10);const naA=sc+reA+fv;
 const cash=Math.round(naA*own/100*r.pick([1.1,1.2,1.3,1.4])/10)*10;const shP=r.pick([2,2.5,3,4]);const shN=r.chance(0.5)?0:Math.max(10,Math.round(naA*own/100*0.3/shP/10)*10);const cons_=cash+Math.round(shN*shP);const nciFVps=Math.round(r.pick([1.5,2,2.5,3])*10)/10;const sharesS=sc;const nciFV=Math.round(sharesS*(100-own)/100*nciFVps);
 return {own,sc,reA,reN,fv,fvLife,yrs,naA,cash,shN,shP,cons:cons_,nciFV,nciPct:100-own,sharesS,nciFVps};}
function _consText(d){return 'P купила '+d.own+'% из '+N(d.sharesS)+' тыс. акций S ($1). Consideration: cash '+d.cash+(d.shN?' + '+d.shN+' тыс. акций P (рыночная цена $'+d.shP+')':'')+' ($000). На дату покупки у S: share capital '+d.sc+', retained earnings '+d.reA+'.'+(d.fv?' Fair value здания S превышала carrying amount на '+d.fv+' (оставшийся срок '+d.fvLife+' лет).':'');}
tpl('cons','234',function(r,L){const d=_consData(r);const fvM=L>=3?'fv':(r.chance(0.5)?'fv':'prop');const nciA=fvM==='fv'?d.nciFV:Math.round(d.naA*d.nciPct/100);const gw=d.cons+nciA-d.naA;if(gw<=0)return null;
 return mcqNum(r,_consText(d)+' NCI оценивается '+(fvM==='fv'?'по <b>fair value</b>: рыночная цена акции S на дату покупки — $'+d.nciFVps:'по <b>пропорциональной доле</b> в net assets')+'. Каков goodwill ($000)?',gw,[d.cons-Math.round(d.naA*d.own/100),fvM==='fv'?d.cons+Math.round(d.naA*d.nciPct/100)-d.naA:d.cons+d.nciFV-d.naA,d.cons+nciA-d.sc-d.reA,d.cash+nciA-d.naA].filter(x=>x!==gw&&x>0),CALC([['Consideration: cash',d.cash],d.shN?['Consideration: shares '+d.shN+' × $'+d.shP,Math.round(d.shN*d.shP)]:['',''],['NCI at acquisition'+(fvM==='fv'?' ('+N(d.sharesS*d.nciPct/100)+' × $'+d.nciFVps+')':' ('+d.nciPct+'% × '+d.naA+')'),nciA],['− Net assets at acq: SC '+d.sc+' + RE '+d.reA+(d.fv?' + FV adj '+d.fv:''),-d.naA],{t:'Goodwill',v:gw}]).replace(/\$(?=\d|\()/g,'').replace(/\(\$/g,'('),N);},3);
tpl('cons','34',function(r,L){const d=_consData(r);const nciA=d.nciFV;const extra=d.fv?Math.round(d.fv/d.fvLife*d.yrs):0;const purp=r.chance(0.5)?r.step(5,40,1):0;const post=d.reN-d.reA-extra-purp;const nci=Math.round(nciA+post*d.nciPct/100);
 return mcqNum(r,_consText(d)+' NCI по fair value на дату покупки — '+nciA+'. Сейчас, через '+YRS(d.yrs)+' после покупки, retained earnings S = '+d.reN+'.'+(purp?' S продавала P товары; PURP в запасах P на отчётную дату — '+purp+'.':'')+' Каков NCI в консолидированном балансе ($000)?',nci,[Math.round(nciA+(d.reN-d.reA)*d.nciPct/100),Math.round(nciA+d.reN*d.nciPct/100),Math.round(nciA+post*d.own/100),nciA].filter(x=>x!==nci),'Post-acq reserves S: '+d.reN+' − '+d.reA+(extra?' − доп. амортизация FV ('+d.fv+'/'+d.fvLife+' × '+d.yrs+' = '+extra+')':'')+(purp?' − PURP '+purp+' (продавец S)':'')+' = '+post+'.<br>NCI = '+nciA+' + '+d.nciPct+'% × '+post+' = <b>'+nci+'</b>',N);},2);
tpl('cons','234',function(r,L){const d=_consData(r);const pre=r.step(500,3000,10);const extra=d.fv?Math.round(d.fv/d.fvLife*d.yrs):0;const purpS=L>=3&&r.chance(0.5)?r.step(5,30,1):0,purpP=r.chance(0.5)?r.step(5,30,1):0;const imp=L>=3?r.step(0,50,5):0;const post=d.reN-d.reA-extra-purpS;const gre=Math.round(pre+post*d.own/100-purpP-imp*d.own/100);
 return mcqNum(r,'Retained earnings P на отчётную дату — '+pre+', S — '+d.reN+'. P владеет '+d.own+'% S; на дату покупки RE S были '+d.reA+'.'+(extra?' Дополнительная амортизация по FV adjustment с даты покупки — '+extra+'.':'')+(purpP?' P продавала S товары: PURP '+purpP+'.':'')+(purpS?' S продавала P товары: PURP '+purpS+'.':'')+(imp?' Обесценение goodwill '+imp+' (NCI по fair value).':'')+' Каковы group retained earnings ($000)?',gre,[Math.round(pre+(d.reN-d.reA)*d.own/100),Math.round(pre+d.reN*d.own/100),Math.round(pre+post*d.own/100-purpP-imp),Math.round(pre+post-purpP)].filter(x=>x!==gre),CALC([['RE P',pre],['P '+d.own+'% × post-acq S ('+d.reN+' − '+d.reA+(extra?' − '+extra:'')+(purpS?' − '+purpS:'')+' = '+post+')',Math.round(post*d.own/100)],purpP?['− PURP (продавец P)',-purpP]:['',''],imp?['− Impairment × '+d.own+'%',-Math.round(imp*d.own/100)]:['',''],{t:'Group RE',v:gre}]).replace(/\$(?=\d)/g,'').replace(/\(\$/g,'('),N);},3);
tpl('cons','1234',function(r,L){const sales=r.step(2,25,1)*12000,kind=r.pick(['mk','mg']),pc=kind==='mk'?r.pick([20,25,100/3,50]):r.pick([20,25,30,40]),frac=r.pick([0.25,1/3,0.5,0.6,0.75,1]);const left=Math.round(sales*frac);const purp=Math.round(kind==='mk'?left*pc/(100+pc):left*pc/100);
 const fr=frac===1?'все':frac===0.25?'четверть':frac===0.5?'половина':frac===0.75?'три четверти':frac===0.6?'60%':'треть';
 return mcqNum(r,'P продала S товары на '+M(sales)+' с '+(kind==='mk'?'mark-up '+(pc===100/3?'33⅓':pc)+'% на себестоимость':'gross margin '+pc+'%')+'. На отчётную дату у S осталась '+fr+' этих товаров. Каков PURP?',purp,[Math.round(kind==='mk'?left*pc/100:left*pc/(100+pc)),Math.round(kind==='mk'?sales*pc/(100+pc):sales*pc/100),left].filter(x=>x!==purp&&x>0),'Остаток в запасах: '+M(left)+'. Прибыль в нём: '+(kind==='mk'?(pc===100/3?N(left)+' × 1/4':N(left)+' × '+pc+'/'+(100+pc)):N(left)+' × '+pc+'%')+' = <b>'+M(purp)+'</b>.'+JE([['Dr','Retained earnings (P — продавец)',purp],['Cr','Group inventory',purp]]));},3);
tpl('cons','234',function(r){const pr=r.step(200,900,5),sr=r.step(100,600,5),ig=r.step(20,100,5),cit=r.chance(0.5)?r.step(5,Math.min(ig-5,40),5):0;const cr=pr+sr-ig;
 return mcqNum(r,'Trade receivables ($000): P — '+pr+', S — '+sr+'. В дебиторке P есть долг S на '+ig+'; в учёте S кредиторка перед P — '+(ig-cit)+(cit?' (разница — платёж S на '+cit+' в пути на отчётную дату)':'')+'. Каковы консолидированные trade receivables ($000)?',cr,[pr+sr,pr+sr-ig+cit,pr+sr-2*ig].filter(x=>x!==cr),(cit?'Сначала cash in transit: Dr Cash '+cit+' / Cr Receivables P '+cit+'. Затем исключаем взаимную задолженность '+(ig-cit)+'.<br>'+pr+' + '+sr+' − '+cit+' − '+(ig-cit):'Исключаем взаимную задолженность '+ig+'.<br>'+pr+' + '+sr+' − '+ig)+' = <b>'+N(cr)+'</b>',N);},2);
bank('cons','123',[['P владеет 80% голосующих акций S','Subsidiary'],['P владеет 55% голосующих акций S','Subsidiary'],['P владеет 40% акций, но по соглашению назначает большинство совета директоров','Subsidiary'],['P владеет 30% акций и имеет место в совете директоров','Associate'],['P владеет 25% акций и участвует в принятии политики','Associate'],['P владеет 8% акций без какого-либо влияния','Simple investment (IFRS 9)']],['Subsidiary','Associate','Simple investment (IFRS 9)'],(x)=>'Как классифицировать вложение?<br><b>'+x+'</b>',null,{n:3,mr:false,def:{'Subsidiary':'контроль — полная консолидация','Associate':'significant influence (обычно 20–50%) — equity method','Simple investment (IFRS 9)':'нет контроля и существенного влияния'}});
/* Section B consolidation SOFP */
tpl('cons','4',function(r){const d=_consData(r);const pRE=r.step(800,3000,10);const extra=d.fv?Math.round(d.fv/d.fvLife*d.yrs):0;const sales=r.step(60,240,30),mk=r.pick([20,25,50]),left=Math.max(30,Math.round(sales*r.pick([0.25,0.5,0.4])/30)*30);const purp=Math.round(left*mk/(100+mk));
 const pInv=r.step(200,600,5),sInv=r.step(100,400,5),pRec=r.step(200,700,5),sRec=r.step(100,400,5),ig=r.step(20,80,5),cit=r.step(0,Math.min(15,ig-5),5);const nciA=d.nciFV;const gw=d.cons+nciA-d.naA;if(gw<=0)return null;
 const post=d.reN-d.reA-extra;const nci=Math.round(nciA+post*d.nciPct/100);const gre=Math.round(pRE+post*d.own/100-purp);const inv=pInv+sInv-purp;const rec=pRec+sRec-ig;
 const q='<b>Section B — консолидированный баланс (15 баллов).</b> '+_consText(d)+' Покупка была '+YRS(d.yrs)+' назад. NCI оценивается по fair value: $'+d.nciFVps+' за акцию S.<br>На отчётную дату ($000): RE P — '+pRE+', RE S — '+d.reN+'; inventories P — '+pInv+', S — '+sInv+'; trade receivables P — '+pRec+', S — '+sRec+'.<br>Внутригрупповые операции: P продала S товары за '+sales+' с mark-up '+mk+'%; у S на складе осталось этих товаров на '+left+'. В дебиторке P — долг S '+ig+'; S отразила задолженность '+(ig-cit)+(cit?', разница — платёж в пути '+cit:'')+'.';
 const parts=[
  {k:'num',q:'a) Goodwill ($000)',a:gw,unit:'$000',m:4,ex:'Consideration '+d.cons+' + NCI '+nciA+' ('+N(d.sharesS*d.nciPct/100)+' × '+d.nciFVps+') − net assets '+d.naA+' (SC '+d.sc+' + RE '+d.reA+(d.fv?' + FV '+d.fv:'')+') = <b>'+gw+'</b>'},
  {k:'num',q:'b) Non-controlling interest ($000)',a:nci,unit:'$000',m:3,ex:'Post-acq S = '+d.reN+' − '+d.reA+(extra?' − доп. амортизация '+extra:'')+' = '+post+'. NCI = '+nciA+' + '+d.nciPct+'% × '+post+' = <b>'+nci+'</b> (PURP у продавца P — NCI не затрагивает)'},
  {k:'num',q:'c) Group retained earnings ($000)',a:gre,unit:'$000',m:3,ex:pRE+' + '+d.own+'% × '+post+' − PURP '+purp+' = <b>'+gre+'</b>. PURP = '+left+' × '+mk+'/'+(100+mk)+' = '+purp+'.'},
  {k:'num',q:'d) Consolidated inventories ($000)',a:inv,unit:'$000',m:2,ex:pInv+' + '+sInv+' − PURP '+purp+' = <b>'+inv+'</b>'},
  {k:'num',q:'e) Consolidated trade receivables ($000)',a:rec,unit:'$000',m:2,ex:'Cash in transit '+cit+' переводим в cash; взаимный долг исключаем: '+pRec+' + '+sRec+' − '+cit+' − '+(ig-cit)+' = <b>'+rec+'</b>'},
  {k:'mcq',q:'f) Какой элемент капитала S включается в консолидированный капитал группы?',o:['Только доля группы в post-acquisition reserves S','Share capital S','Share premium S','Pre-acquisition retained earnings S'],a:0,m:1,ex:'Share capital и pre-acq reserves S уходят в расчёт goodwill.'}];
 return {k:'multi',sb:true,q,parts,ex:''};},5);
con('cons','1','Какой признак обычно означает контроль над компанией?',['Владение более чем 50% голосующих акций','Владение 20% акций','Наличие договора поставки','Совпадение адреса офиса'],'Majority of voting rights.');
con('cons','1','Goodwill по IFRS 3 после признания:',['Не амортизируется, ежегодно тестируется на обесценение','Амортизируется за 10 лет','Списывается сразу','Переоценивается по рыночной стоимости'],'Annual impairment test.');
con('cons','2','Share capital дочерней компании в консолидированном балансе:',['Не показывается — исключается при расчёте goodwill','Прибавляется к share capital P','Показывается как NCI','Показывается в share premium'],'Group share capital = только P.');
con('cons','2','Внутригрупповая дебиторская задолженность:',['Исключается против внутригрупповой кредиторки','Прибавляется к консолидированной дебиторке','Переносится в goodwill','Показывается как NCI'],'Группа не может быть должна самой себе.');
conTF('cons','3','Если PURP возникает по продажам S материнской компании, его часть приходится на NCI.',true,'Продавец — S, прибыль S уменьшается → делится между группой и NCI.');
con('cons','3','Mark-up 25%, в запасах S осталось товаров от P на $50,000. PURP:',['$10,000','$12,500','$40,000','$2,500'],'50,000 × 25/125 = 10,000.');
conMR('cons','4','Какие корректировки уменьшают group retained earnings? Выберите ВСЕ.',['PURP, если продавец — P','Обесценение goodwill (доля группы)','Дополнительная амортизация FV adjustment (доля группы)','Исключение внутригрупповой дебиторки'],[0,1,2],'Исключение взаимных долгов не влияет на RE.');
con('cons','4','NCI оценивается по пропорциональному методу. Это означает, что goodwill:',['Включает только долю группы','Включает 100% goodwill','Равен нулю','Включает долю NCI'],'Proportionate method → только parent\'s goodwill.');

/* ---------------- CONS P&L & ASSOCIATES ---------------- */
theory('consPL',`
<h3>Консолидированный P&L</h3>
<ul><li>Построчно складываем 100% доходов и расходов P и S, <b>S — только за период после покупки</b> (time-apportion при покупке в середине года).</li>
<li><b>Intra-group sales</b>: вычитаем из revenue и из cost of sales (Dr Revenue / Cr COS) на сумму внутригрупповых продаж.</li>
<li><b>PURP</b>: увеличивает cost of sales (уменьшает прибыль) в колонке продавца.</li>
<li>Внутригрупповые проценты/дивиденды исключаются; дивиденды от S не являются доходом группы.</li>
<li>В конце: Profit attributable to: <b>owners of the parent</b> и <b>non-controlling interest</b> = NCI% × прибыль S (после покупки, после PURP если продаёт S, после доп. амортизации FV и impairment при FV NCI).</li></ul>
<h3>Associates (IAS 28)</h3>
<p><b>Significant influence</b> — право участвовать в принятии финансовой и операционной политики (обычно <b>20–50%</b> голосов, представительство в совете).</p>
<p><b>Equity method</b> (не построчно!):</p>
<ul><li>SOFP: <b>Investment in associate = Cost + Share of post-acquisition retained earnings − Impairment</b>.</li>
<li>P&L: одна строка <b>Share of profit of associate</b> = % × profit for the year associate (× месяцы после покупки) − impairment за год.</li>
<li>Дивиденды от associate — не доход группы (уже в share of profit); уменьшают investment.</li></ul>
<div class="plant"><b>Пример с завода.</b> «ТехноДом» (выручка $8m) купил 75% «KompressorPro» (выручка $2.4m за год) 1 апреля. Завод продал KP после покупки детали на $300k. Consolidated revenue = 8,000 + 2,400 × 9/12 − 300 = <b>$9,500k</b>. Плюс 30% в дилере «MaishiyServis» (associate) с прибылью $200k → share of profit = <b>$60k</b>.</div>
<div class="trap"><b>Ловушка экзамена:</b> intra-group sales вычитаются <b>полностью</b> (не × %), а PURP — только по товарам, оставшимся на складе. Associate не консолидируется построчно и PURP с ним — × % доли.</div>
<div class="hack"><b>Лайфхак:</b> «Subsidiary — складываем всё (100%), потом отдаём NCI его долю; Associate — берём только свою долю одной строкой».</div>
`);
thint('consPL','Revenue = P + S × месяцы/12 − intra-group. COS = ... − intra-group + PURP. NCI = NCI% × прибыль S (после PURP, если S продавец). Associate: % × прибыль, одна строка.');
tpl('consPL','1234',function(r,L){const pR=r.step(2000,9000,10),sR=r.step(800,4000,10),m=L>=2?r.pick([0,3,4,6,9]):0;const ig=r.step(50,600,10);const cr=Math.round(pR+sR*(12-m)/12-ig);
 return mcqNum(r,'Revenue за год ($000): P — '+pR+', S — '+sR+' (равномерно в течение года). P купила 80% S '+(m?dt(1,m):'в начале года')+'. После покупки P продала S товары на '+ig+'. Какова consolidated revenue ($000)?',cr,[pR+sR-ig,Math.round(pR+sR*(12-m)/12),Math.round(pR+sR*(12-m)/12*0.8-ig),Math.round(pR+sR*m/12-ig)].filter(x=>x!==cr),'Revenue = '+pR+' + '+sR+(m?' × '+(12-m)+'/12':'')+' − '+ig+' = <b>'+cr+'</b>. Intra-group sales исключаются полностью.',N);},3);
tpl('consPL','234',function(r,L){const pC=r.step(1000,6000,10),sC=r.step(400,2500,10),ig=r.step(60,420,30),mk=r.pick([20,25,50]),fr=r.pick([0.25,0.5,1/3]);const left=Math.max(30,Math.round(ig*fr/30)*30);const purp=Math.round(left*mk/(100+mk));const cc=pC+sC-ig+purp;
 return mcqNum(r,'Cost of sales ($000): P — '+pC+', S — '+sC+' (S — дочерняя с начала года). P продала S товары за '+ig+' с mark-up '+mk+'%; на конец года у S осталось '+left+' из этих товаров. Каков consolidated cost of sales ($000)?',cc,[pC+sC-ig,pC+sC+purp,pC+sC-ig-purp].filter(x=>x!==cc),'COS = '+pC+' + '+sC+' − intra-group '+ig+' + PURP ('+left+' × '+mk+'/'+(100+mk)+' = '+purp+') = <b>'+cc+'</b>',N);},2);
tpl('consPL','234',function(r,L){const sp=r.step(100,800,5),own=r.pick([60,70,75,80,90]),m=r.pick([0,3,6]),purp=L>=3&&r.chance(0.5)?r.step(5,30,1):0,ex=L>=3&&r.chance(0.5)?r.step(5,20,1):0;const base=sp*(12-m)/12-purp-ex;const nci=Math.round(base*(100-own)/100*10)/10;
 return mcqNum(r,'Profit for the year S — '+sp+' ($000, равномерно). P владеет '+own+'% S, куплена '+(m?dt(1,m):'в начале года')+'.'+(purp?' S продавала P товары; PURP на конец года '+purp+'.':'')+(ex?' Доп. амортизация FV adjustment за период — '+ex+'.':'')+' Какая прибыль приходится на NCI ($000)?',nci,[Math.round(sp*(100-own)/100*10)/10,Math.round(base*own/100*10)/10,Math.round((sp*(12-m)/12)*(100-own)/100*10)/10+(purp||ex?0:5)].filter(x=>x!==nci),'Прибыль S после покупки: '+sp+(m?' × '+(12-m)+'/12':'')+(purp?' − PURP '+purp:'')+(ex?' − доп. амортизация '+ex:'')+' = '+N(base,1)+'; × '+(100-own)+'% = <b>'+N(nci,1)+'</b>',x=>N(x,1));},3);
tpl('consPL','1234',function(r,L){const cost=r.step(100,900,10),pc=r.pick([20,25,30,35,40]),reA=r.step(50,500,10),reN=reA+r.step(-30,300,10),imp=L>=3?r.step(0,40,5):0;const inv=Math.round(cost+(reN-reA)*pc/100-imp);
 return mcqNum(r,'P купила '+pc+'% акций A (significant influence) за '+cost+' ($000), когда RE A были '+reA+'. Сейчас RE A — '+reN+'.'+(imp?' Обесценение инвестиции '+imp+'.':'')+' Какова сумма investment in associate в консолидированном балансе ($000)?',inv,[cost,Math.round(cost+reN*pc/100),Math.round(cost+(reN-reA)-imp),Math.round(cost+(reN-reA)*pc/100+imp)].filter(x=>x!==inv),'Equity method: cost '+cost+' + '+pc+'% × ('+reN+' − '+reA+')'+(imp?' − impairment '+imp:'')+' = <b>'+inv+'</b>',N);},3);
tpl('consPL','234',function(r){const pa=r.step(50,600,5),pc=r.pick([20,25,30,40]),m=r.pick([0,3,6,9]);const sh=Math.round(pa*(12-m)/12*pc/100*10)/10;
 return mcqNum(r,'Associate A получила profit for the year '+pa+' ($000, равномерно). Группа купила '+pc+'% A '+(m?dt(1,m):'в начале года')+'. Какую сумму share of profit of associate показать в консолидированном P&L ($000)?',sh,[Math.round(pa*pc/100*10)/10,Math.round(pa*(12-m)/12*10)/10,Math.round(pa*m/12*pc/100*10)/10].filter(x=>x!==sh&&x>0),pa+(m?' × '+(12-m)+'/12':'')+' × '+pc+'% = <b>'+N(sh,1)+'</b>. Одна строка, без построчного сложения.',x=>N(x,1));},2);
/* Section B: consolidated P&L */
tpl('consPL','4',function(r){const own=r.pick([60,75,80]),m=r.pick([0,3,6]);const pR=r.step(3000,8000,10),sR=r.step(1200,3600,12),pC=Math.round(pR*r.pick([0.55,0.6,0.65])/10)*10,sC=Math.round(sR*r.pick([0.55,0.6,0.65])/12)*12,pO=r.step(300,800,5),sO=r.step(120,480,12),pT=r.step(100,400,5),sT=r.step(48,240,12);
 const f=(12-m)/12;const ig=r.step(120,480,30),mk=r.pick([25,50]),left=Math.max(30,Math.round(ig*0.25/30)*30);const purp=Math.round(left*mk/(100+mk));const seller=r.pick(['P','S']);const apc=r.pick([25,30,40]),aP=r.step(80,400,5);
 const rev=Math.round(pR+sR*f-ig);const cos=Math.round(pC+sC*f-ig+purp);const gp=rev-cos;const sProfit=(sR-sC-sO-sT)*f-(seller==='S'?purp:0);if(sProfit<=0)return null;const nci=Math.round(sProfit*(100-own)/100*10)/10;const assoc=Math.round(aP*apc/100*10)/10;const pft=Math.round((gp-pO-sO*f+assoc-pT-sT*f)*10)/10;
 const tbl=TBL(['$000','P','S'],[['Revenue',pR,sR],['Cost of sales',pC,sC],['Operating expenses',pO,sO],['Income tax',pT,sT]]);
 const q='<b>Section B — консолидированный P&L (15 баллов).</b> P купила '+own+'% S '+(m?dt(1,m):'1 января')+' (год до 31 декабря; доходы и расходы S равномерны). Также P давно владеет '+apc+'% associate A, profit for the year A — '+aP+'.'+tbl+'После покупки '+(seller==='P'?'P продала S':'S продала P')+' товары за '+ig+' с mark-up '+mk+'%; на конец года у покупателя осталось '+left+' этих товаров.';
 const parts=[
  {k:'num',q:'a) Consolidated revenue ($000)',a:rev,unit:'$000',m:3,ex:pR+' + '+sR+(m?' × '+(12-m)+'/12':'')+' − '+ig+' = <b>'+rev+'</b>'},
  {k:'num',q:'b) Consolidated cost of sales ($000)',a:cos,unit:'$000',m:3,ex:pC+' + '+sC+(m?' × '+(12-m)+'/12':'')+' − '+ig+' + PURP '+purp+' ('+left+' × '+mk+'/'+(100+mk)+') = <b>'+cos+'</b>'},
  {k:'num',q:'c) Share of profit of associate ($000)',a:assoc,dp:1,unit:'$000',m:2,ex:apc+'% × '+aP+' = <b>'+N(assoc,1)+'</b>'},
  {k:'num',q:'d) Profit for the year группы ($000, 1 знак)',a:pft,dp:1,unit:'$000',m:3,ex:'GP '+gp+' − opex ('+pO+' + '+N(sO*f,1)+') + associate '+N(assoc,1)+' − tax ('+pT+' + '+N(sT*f,1)+') = <b>'+N(pft,1)+'</b>'},
  {k:'num',q:'e) Profit attributable to NCI ($000, 1 знак)',a:nci,dp:1,unit:'$000',m:3,ex:'Прибыль S после покупки: ('+sR+' − '+sC+' − '+sO+' − '+sT+')'+(m?' × '+(12-m)+'/12':'')+(seller==='S'?' − PURP '+purp:'')+' = '+N(sProfit,1)+'; × '+(100-own)+'% = <b>'+N(nci,1)+'</b>'+(seller==='P'?' (PURP у продавца P — на NCI не влияет)':'')},
  {k:'mcq',q:'f) Как отражаются в консолидированном P&L дивиденды, полученные P от S?',o:['Исключаются (внутригрупповые)','Показываются как investment income','Увеличивают revenue','Уменьшают cost of sales'],a:0,m:1,ex:'Внутригрупповые дивиденды взаимно исключаются.'}];
 return {k:'multi',sb:true,q,parts,ex:''};},5);
bank('consPL','123',[['Доля 35%, место в совете директоров','Associate — equity method'],['Доля 22% и участие в определении политики','Associate — equity method'],['Доля 70% голосующих акций','Subsidiary — полная консолидация'],['Доля 51% голосующих акций','Subsidiary — полная консолидация'],['Доля 5%, без влияния','Investment — IFRS 9']],['Associate — equity method','Subsidiary — полная консолидация','Investment — IFRS 9'],(x)=>'Как учитывать вложение в консолидированной отчётности?<br><b>'+x+'</b>',null,{n:3,mr:false});
con('consPL','1','Associate учитывается в консолидированной отчётности методом:',['Equity method','Полной консолидации','Пропорциональной консолидации','По себестоимости без изменений'],'IAS 28.');
con('consPL','2','Внутригрупповые продажи $200k: как корректируется консолидированный P&L?',['Revenue и cost of sales уменьшаются на $200k','Только revenue уменьшается','Только cost of sales увеличивается','Не корректируется'],'Dr Revenue / Cr COS.');
con('consPL','2','Дочерняя компания куплена 1 октября (год до 31 декабря). Её выручка за год $1,200k. Включаем в консолидированную выручку:',['$300k','$1,200k','$900k','$0'],'3 месяца из 12.');
conTF('consPL','3','Дивиденды, полученные группой от associate, показываются как доход в консолидированном P&L.',false,'Доход уже включён в share of profit; дивиденды уменьшают investment.');
con('consPL','3','Significant influence обычно предполагается при доле:',['20%–50%','Более 50%','Менее 10%','Ровно 100%'],'IAS 28 presumption.');
conMR('consPL','4','Что увеличивает profit attributable to NCI? Выберите ВСЕ.',['Рост прибыли S','Увеличение доли NCI','PURP по продажам S материнской компании','Рост выручки P'],[0,1],'PURP по продажам S уменьшает прибыль S; выручка P на NCI не влияет.');

/* ---------------- RATIO ---------------- */
theory('ratio',`
<h3>Profitability</h3>
<p><b>Gross profit margin</b> = GP / Revenue × 100%. <b>Operating profit margin</b> = PBIT / Revenue × 100%.<br><b>ROCE</b> = PBIT / Capital employed × 100%, где <b>capital employed = Equity + Non-current liabilities</b> (или total assets − current liabilities).<br><b>Asset turnover</b> = Revenue / Capital employed (раз). ROCE = margin × asset turnover.</p>
<h3>Liquidity</h3>
<p><b>Current ratio</b> = Current assets / Current liabilities. <b>Quick ratio (acid test)</b> = (Current assets − Inventory) / Current liabilities.</p>
<h3>Efficiency (working capital)</h3>
<p><b>Inventory days</b> = Inventory / COS × 365. <b>Receivables days</b> = Trade receivables / Revenue (credit sales) × 365. <b>Payables days</b> = Trade payables / COS (или purchases) × 365. <b>Inventory turnover</b> = COS / Inventory.</p>
<h3>Gearing</h3>
<p><b>Gearing</b> = Debt / (Debt + Equity) × 100% (или Debt / Equity). <b>Interest cover</b> = PBIT / Interest (finance costs).</p>
<h3>Интерпретация</h3>
<ul><li>Рост GP margin: повышение цен, дешевле сырьё, смена ассортимента.</li><li>Рост inventory days: накопление запасов, неликвиды, подготовка к сезону.</li><li>Рост receivables days: слабый кредитный контроль, новые крупные клиенты с отсрочкой.</li><li>Рост payables days: проблемы с ликвидностью или лучшие условия от поставщиков.</li><li>Высокий gearing: выше финансовый риск, проценты обязательны.</li></ul>
<div class="plant"><b>Пример с завода.</b> «ТехноДом»: revenue $12m, GP $3m, PBIT $1.2m, equity $6m, loans $2m. GP margin = 25%; ROCE = 1.2 / 8 = 15%; asset turnover = 12 / 8 = 1.5; operating margin = 10% (проверка: 10% × 1.5 = 15% ✓).</div>
<div class="trap"><b>Ловушка экзамена:</b> PBIT = profit <b>до</b> процентов и налога. Capital employed включает долгосрочные займы. Quick ratio исключает именно inventory.</div>
<div class="hack"><b>Лайфхак:</b> оплата кредиторки деньгами при current ratio &gt; 1 <b>повышает</b> его (и снижает при ratio &lt; 1). Проверяйте на числах: 200/100 → 150/50.</div>
`);
thint('ratio','ROCE = PBIT / (equity + NCL). Quick = (CA − inventory)/CL. Days = balance / (revenue или COS) × 365.');
tpl('ratio','1234',function(r,L){const rev=r.step(2000,20000,10),cos=Math.round(rev*r.pick([0.55,0.6,0.65,0.7,0.75])),opx=Math.round(rev*r.pick([0.08,0.1,0.12,0.15])),fc=r.step(20,300,5);const gp=rev-cos,pbit=gp-opx;const eq=r.step(2000,15000,10),ncl=r.step(0,6000,10);const inv=r.step(200,3000,5),rec=r.step(200,4000,5),cash=r.step(0,1500,5),pay=r.step(200,3000,5),od=r.step(0,800,5);const ca=inv+rec+cash,cl=pay+od;
 const all=[['GP margin (%)',gp/rev*100,'%',1,'GP / Revenue × 100 = '+gp+' / '+rev],['Operating profit margin (%)',pbit/rev*100,'%',1,'PBIT / Revenue × 100 = '+pbit+' / '+rev],['ROCE (%)',pbit/(eq+ncl)*100,'%',1,'PBIT / (Equity + NCL) × 100 = '+pbit+' / ('+eq+' + '+ncl+')'],['Asset turnover (раз)',rev/(eq+ncl),'раз',2,'Revenue / (Equity + NCL) = '+rev+' / '+(eq+ncl)],['Current ratio (:1)',ca/cl,':1',2,'CA / CL = '+ca+' / '+cl],['Quick ratio (:1)',(ca-inv)/cl,':1',2,'(CA − Inventory) / CL = ('+ca+' − '+inv+') / '+cl],['Inventory days',inv/cos*365,'дней',1,'Inventory / COS × 365 = '+inv+' / '+cos+' × 365'],['Receivables days',rec/rev*365,'дней',1,'Receivables / Revenue × 365 = '+rec+' / '+rev+' × 365'],['Payables days',pay/cos*365,'дней',1,'Payables / COS × 365 = '+pay+' / '+cos+' × 365'],['Gearing — Debt/(Debt+Equity) (%)',ncl/(ncl+eq)*100,'%',1,'NCL / (NCL + Equity) × 100 = '+ncl+' / '+(ncl+eq)],['Interest cover (раз)',pbit/fc,'раз',1,'PBIT / Finance costs = '+pbit+' / '+fc]];
 const pick=r.pick(L===1?all.slice(0,6):all);if(!isFinite(pick[1])||pick[1]<=0)return null;
 const data=TBL(['$000',''],[['Revenue',rev],['Cost of sales',cos],['Operating expenses',opx],['Finance costs',fc],['Equity',eq],['Non-current liabilities (loans)',ncl],['Inventory',inv],['Trade receivables',rec],['Cash',cash],['Trade payables',pay],['Bank overdraft',od]]);
 const ans=Math.round(pick[1]*Math.pow(10,pick[3]))/Math.pow(10,pick[3]);
 if(L>=3)return numQ('Данные завода ($000):'+data+'Рассчитайте <b>'+pick[0]+'</b> (округлите до '+pick[3]+' знака после запятой).',ans,pick[4]+' = <b>'+N(ans,pick[3])+' '+pick[2]+'</b>',{unit:pick[2],dp:pick[3],tol:Math.pow(10,-pick[3])*1.01});
 const fm=x=>N(x,pick[3])+(pick[2]==='%'?'%':' '+pick[2]);
 return mcqNum(r,'Данные завода ($000):'+data+'Чему равен <b>'+pick[0]+'</b>?',ans,all.filter(x=>x!==pick&&x[2]===pick[2]).map(x=>Math.round(x[1]*Math.pow(10,pick[3]))/Math.pow(10,pick[3])).concat([Math.round(ans*1.2*100)/100,Math.round(ans*0.8*100)/100]),pick[4]+' = <b>'+fm(ans)+'</b>',fm);},5);
tpl('ratio','234',function(r){const ca=r.step(100,500,10),cl=r.step(50,400,10);if(ca===cl)return null;const x=r.step(10,Math.min(ca,cl)-10,5);const before=ca/cl,after=(ca-x)/(cl-x);const up=after>before;
 return {k:'mcq',q:'Current assets $'+ca+'k, current liabilities $'+cl+'k (current ratio '+N(before,2)+':1). Завод оплатил поставщику $'+x+'k с банковского счёта. Как изменится current ratio?',o:[(up?'Увеличится':'Уменьшится')+' до '+N(after,2)+':1',(up?'Уменьшится':'Увеличится')+' до '+N(after,2)+':1','Не изменится',(up?'Уменьшится':'Увеличится')+' до '+N((ca-x)/cl,2)+':1'].filter((v,i,a)=>a.indexOf(v)===i),a:0,ex:'После: ('+ca+' − '+x+') / ('+cl+' − '+x+') = '+N(after,2)+'. При ratio '+(before>1?'&gt; 1 уменьшение обеих частей на одну сумму повышает ratio':'&lt; 1 — понижает')+'.'};},2);
bank('ratio','1234',[
 ['Завод поднял цены на холодильники на 8% без потери объёмов','Рост gross profit margin'],
 ['Поставщик стали предоставил скидку за объём','Рост gross profit margin'],
 ['Дилерам предоставлена отсрочка платежа 90 дней вместо 30','Рост receivables days'],
 ['Ослаблен контроль за взысканием долгов','Рост receivables days'],
 ['Перед летним сезоном накоплены запасы кондиционеров','Рост inventory days'],
 ['На складе скопились устаревшие модели','Рост inventory days'],
 ['Из-за нехватки денег завод задерживает оплату поставщикам','Рост payables days'],
 ['Взят крупный долгосрочный кредит на новую линию','Рост gearing'],
],['Рост gross profit margin','Рост receivables days','Рост inventory days','Рост payables days','Рост gearing'],(x)=>'Какое изменение коэффициентов наиболее вероятно вызовет это событие?<br><b>'+x+'</b>',null,{n:4,mr:false});
con('ratio','1','Quick ratio рассчитывается как:',['(Current assets − Inventory) / Current liabilities','Current assets / Current liabilities','Cash / Current liabilities','(Current assets − Receivables) / Current liabilities'],'Acid test исключает inventory.');
con('ratio','1','ROCE = ',['PBIT / Capital employed × 100','Profit for the year / Revenue × 100','Revenue / Capital employed','PBT / Equity × 100'],'Capital employed = equity + non-current liabilities.');
con('ratio','2','Что из перечисленного НЕ объясняет рост receivables days?',['Ужесточение кредитной политики','Предоставление более длинной отсрочки клиентам','Крупная продажа в конце года','Проблемы с взысканием долгов'],'Ужесточение снизит дни.');
con('ratio','2','Interest cover показывает:',['Сколько раз PBIT покрывает finance costs','Долю долга в капитале','Скорость оборота запасов','Ликвидность'],'PBIT / interest.');
conTF('ratio','3','ROCE = operating profit margin × asset turnover.',true,'(PBIT/Rev) × (Rev/CE) = PBIT/CE.');
con('ratio','3','Revenue $5m, receivables $0.6m. Receivables days (365):',['43.8 дня','36.5 дня','60 дней','12 дней'],'0.6/5 × 365 = 43.8.');
conMR('ratio','4','Какие факторы могут объяснить падение GP margin? Выберите ВСЕ.',['Рост цен на сырьё без повышения цен продаж','Скидки дилерам для захвата рынка','Рост расходов на рекламу','Смена ассортимента на менее маржинальные модели'],[0,1,3],'Реклама — distribution costs, не влияет на GP.');
con('ratio','4','Компания выпустила акции, а полученные деньги направила на погашение долгосрочного кредита. Gearing:',['Снизится','Повысится','Не изменится','Станет отрицательным'],'Долг ↓, equity ↑.');


export { E10, _consData, _consText };
