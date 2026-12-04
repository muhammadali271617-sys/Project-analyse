// Generated from acca-f3-trainer.html by tools/extract.py, then edited by hand.
'use strict';
import { B, CALC, JE, M, Mb, N, P, TA, bank, con, conMR, conTF, dt, mcqNum, theory, thint, topic, tpl } from '../core.js';

/* ===== Темы 13-16: IAS 37, капитал, контрольные счета, банковская сверка ===== */
topic('prov','Провизии и условные обязательства (IAS 37)','Provisions & contingencies (IAS 37)','⚠️','D');
topic('cap','Капитал, резервы и финансирование','Capital structure & finance costs','🏦','D');
topic('ctl','Контрольные счета и сверки','Control accounts & reconciliations','🔁','E');
topic('bank','Банковская сверка','Bank reconciliations','🏧','E');

/* ---------------- PROV ---------------- */
theory('prov',`
<h3>Provision (провизия, оценочное обязательство)</h3>
<p><b>Provision</b> — liability of uncertain timing or amount. Признаётся, если выполнены <b>все три</b> условия:</p>
<ol><li><b>Present obligation</b> (legal или <b>constructive</b> — сложившаяся практика, публичное заявление) в результате <b>past event</b>;</li>
<li><b>Probable</b> outflow of economic benefits (more likely than not, &gt;50%);</li>
<li><b>Reliable estimate</b> возможна.</li></ol>
<p>Оценка — <b>best estimate</b>: для большого числа однородных случаев (гарантии) — <b>expected value</b> (взвешенная по вероятностям); для единичного обязательства — <b>most likely outcome</b>.</p>
<p>Проводки: создание/увеличение — <b>Dr Expense / Cr Provision</b>; уменьшение — <b>Dr Provision / Cr Expense</b>. В P&L идёт <b>изменение</b> провизии.</p>
<h3>Contingent liabilities and assets</h3>
<table class="tbl"><tr><th>Вероятность</th><th>Обязательство</th><th>Актив</th></tr>
<tr><td>Virtually certain</td><td>Provision (признать)</td><td>Признать (это уже не contingent)</td></tr>
<tr><td>Probable</td><td>Provision (признать)</td><td>Раскрыть (disclose)</td></tr>
<tr><td>Possible</td><td>Раскрыть (contingent liability)</td><td>Ничего</td></tr>
<tr><td>Remote</td><td>Ничего</td><td>Ничего</td></tr></table>
<p>Нельзя создавать провизии на <b>future operating losses</b>, на будущие ремонты (нет present obligation). Restructuring — только при constructive obligation (детальный план объявлен затронутым сторонам).</p>
<div class="plant"><b>Пример с завода — гарантия.</b> За год продано 20,000 стиральных машин с гарантией 1 год. Опыт: 90% без дефектов, 8% — мелкий ремонт $40, 2% — крупный ремонт $250.<br>Expected value = 20,000 × (8% × 40 + 2% × 250) = 20,000 × (3.2 + 5) = <b>$164,000</b>. Если на начало года провизия была $150,000 → расход года по изменению $14,000.</div>
<div class="trap"><b>Ловушка экзамена:</b> «possible» → только раскрытие; «probable» → признание. Contingent asset при probable — только раскрытие, не признание! Также провизия — это обязательство, а не «резерв в капитале».</div>
<div class="hack"><b>Лайфхак:</b> для обязательств «VC и P — провизия, Possible — пиши, Remote — молчи». Для активов шаг сдвигается: VC — признать, P — пиши, остальное — молчи.</div>
`);
thint('prov','Provision: present obligation + probable + reliable estimate. Contingent liability (possible) — disclose; remote — nothing. Contingent asset: probable — disclose, virtually certain — recognise.');
tpl('prov','1234',function(r,L){const n=r.step(2000,50000,500);const pm=r.pick([5,6,8,10,12]),pM=r.pick([1,2,3,4]),cm=r.step(20,80,5),cM=r.step(150,500,10);const ev=Math.round(n*(pm/100*cm+pM/100*cM));const op=L>=3?r.step(Math.round(ev*0.6/1000)*1000,Math.round(ev*1.3/1000)*1000,1000):0;const chg=ev-op;const ask=L>=3?'chg':'ev';
 const q='Завод продал за год '+N(n)+' холодильников с гарантией 12 месяцев. По опыту: '+(100-pm-pM)+'% не потребуют ремонта, '+pm+'% — мелкий ремонт ('+M(cm)+' за единицу), '+pM+'% — крупный ремонт ('+M(cM)+' за единицу).'+(op?' Провизия на начало года — '+M(op)+'.':'')+' '+(ask==='ev'?'Какую провизию по гарантии нужно признать на конец года?':'Какая сумма будет отражена в P&L за год в связи с изменением провизии? (отрицательное — уменьшение расхода)');
 return mcqNum(r,q,ask==='ev'?ev:chg,ask==='ev'?[n*cM*pM/100,Math.round(n*(cm+cM)/2),n*pm/100*cm,Math.round(n*(pm+pM)/100*cM)]:[ev,ev+op,op-ev,Math.round(n*pM/100*cM)-op],CALC([['Мелкий: '+N(n)+' × '+pm+'% × '+cm,Math.round(n*pm/100*cm)],['Крупный: '+N(n)+' × '+pM+'% × '+cM,Math.round(n*pM/100*cM)],{t:'Expected value (provision)',v:ev}].concat(op?[['− Провизия на начало',-op],{t:'Изменение → P&L',v:chg}]:[]))+'Для большого числа однородных случаев — expected value.',Mb);},3);
const PROV_L=[
 ['Против завода подан иск; юристы считают проигрыш вероятным (probable), сумма оценивается надёжно','Признать provision'],
 ['Завод публично объявил и всегда выполнял политику возврата денег недовольным покупателям сверх закона','Признать provision','constructive obligation'],
 ['Против завода подан иск; юристы считают проигрыш возможным (possible), но не вероятным','Раскрыть contingent liability'],
 ['Завод выступил гарантом по кредиту дилера; дефолт дилера возможен, но маловероятен','Раскрыть contingent liability'],
 ['Против завода подан иск, но юристы считают шанс проигрыша ничтожным (remote)','Ничего не отражать'],
 ['Директора ожидают операционные убытки нового цеха в следующем году','Ничего не отражать','future operating losses не провизируются'],
 ['Через 3 года по плану нужен капремонт печи; законного требования нет','Ничего не отражать','нет present obligation'],
];
bank('prov','1234',PROV_L,['Признать provision','Раскрыть contingent liability','Ничего не отражать'],(x)=>'Как отразить по IAS 37?<br><b>'+x+'</b>',null,{n:3,mr:false});
const PROV_A=[
 ['Завод подал иск к поставщику; получение компенсации virtually certain','Признать актив'],
 ['Завод подал иск к поставщику; выигрыш вероятен (probable)','Раскрыть contingent asset'],
 ['Завод подал иск к поставщику; выигрыш лишь возможен (possible)','Ничего не отражать'],
];
bank('prov','234',PROV_A,['Признать актив','Раскрыть contingent asset','Ничего не отражать'],(x)=>'Как отразить потенциальный актив по IAS 37?<br><b>'+x+'</b>',null,{n:3,mr:false});
tpl('prov','234',function(r){const a=r.step(10000,200000,1000),b=r.step(10000,200000,1000);if(a===b)return null;
 return {k:'mcq',q:'Провизия по судебному иску на начало года '+M(a)+'. На конец года юристы оценивают вероятный отток в '+M(b)+'. Какая проводка?',o:[b>a?'Dr Expense '+N(b-a)+' / Cr Provision '+N(b-a):'Dr Provision '+N(a-b)+' / Cr Expense '+N(a-b),b>a?'Dr Provision '+N(b-a)+' / Cr Expense '+N(b-a):'Dr Expense '+N(a-b)+' / Cr Provision '+N(a-b),'Dr Expense '+N(b)+' / Cr Provision '+N(b),'Dr Retained earnings '+N(Math.abs(b-a))+' / Cr Provision '+N(Math.abs(b-a))],a:0,ex:'В P&L — только изменение провизии ('+M(Math.abs(b-a))+').'};},2);
tpl('prov','34',function(r){const outs=[[r.step(10000,50000,1000),r.pick([10,20,30])],[r.step(60000,150000,1000),0]];outs[1][1]=0;const p1=r.pick([20,25,30]),p2=r.pick([45,50,55,60]),p3=100-p1-p2;const v=[r.step(0,20000,5000),r.step(30000,90000,5000),r.step(100000,200000,5000)];
 const probs=[p1,p2,p3];const ml=v[probs.indexOf(Math.max(...probs))];const evv=Math.round((v[0]*p1+v[1]*p2+v[2]*p3)/100);
 return mcqNum(r,'Против завода один судебный иск. Юристы оценивают исходы: '+M(v[0])+' с вероятностью '+p1+'%, '+M(v[1])+' — '+p2+'%, '+M(v[2])+' — '+p3+'%. Какую провизию признать по IAS 37 (единичное обязательство)?',ml,[evv,v[2],Math.round((v[0]+v[1]+v[2])/3)],'Для <b>единичного</b> обязательства best estimate — <b>most likely outcome</b>: '+M(ml)+' (вероятность '+Math.max(...probs)+'%). Expected value ('+M(evv)+') используется для большой совокупности (гарантии). Также учитываются иные возможные исходы — если они в основном выше, оценка может быть скорректирована вверх.');},1);
con('prov','1','Что такое provision по IAS 37?',['Обязательство с неопределённым сроком или суммой','Резерв в составе капитала','Скидка с выручки','Резерв по дебиторке'],'Liability of uncertain timing or amount.');
con('prov','1','Contingent liability, вероятность которой «possible», отражается:',['Раскрытием в примечаниях','Признанием провизии','Никак','Уменьшением капитала'],'Possible → disclose.');
con('prov','2','Какое из условий НЕ требуется для признания provision?',['Наличие договора с контрагентом','Present obligation из прошлого события','Probable outflow','Reliable estimate'],'Обязательство может быть constructive — договор не обязателен.');
con('prov','2','Contingent asset с вероятностью «probable»:',['Раскрывается в примечаниях','Признаётся в балансе','Не отражается','Уменьшает провизии'],'Признаётся только virtually certain.');
conTF('prov','3','Можно создать провизию на будущие операционные убытки, чтобы «сгладить» прибыль.',false,'IAS 37 прямо запрещает provisions for future operating losses.');
conTF('prov','3','Constructive obligation может возникнуть из устоявшейся практики компании и её публичных заявлений.',true,'Например, политика возврата денег сверх закона.');
conMR('prov','4','В каких случаях нужно признать provision? Выберите ВСЕ.',['Гарантийные обязательства по проданной технике','Иск, проигрыш по которому вероятен, сумма оценена','Плановый ремонт оборудования в следующем году','Будущие операционные убытки'],[0,1],'Ремонт и будущие убытки — нет present obligation.');
con('prov','4','Гарантийная провизия на начало года $80,000, на конец — $65,000. Как это повлияет на прибыль?',['Увеличит прибыль на $15,000','Уменьшит прибыль на $65,000','Уменьшит прибыль на $15,000','Не повлияет'],'Уменьшение провизии: Dr Provision / Cr Expense.');

/* ---------------- CAP ---------------- */
theory('cap',`
<h3>Капитал компании (equity)</h3>
<ul><li><b>Share capital</b> — количество акций × <b>nominal (par) value</b>.</li>
<li><b>Share premium</b> — превышение цены выпуска над номиналом.</li>
<li><b>Revaluation surplus</b> — переоценка PPE.</li>
<li><b>Retained earnings</b> — накопленная прибыль минус дивиденды.</li></ul>
<h3>Выпуск акций</h3>
<p><b>Issue at full price</b>: Dr Bank (кол-во × цена) / Cr Share capital (кол-во × номинал) / Cr Share premium (разница).</p>
<p><b>Rights issue</b> — новым акционерам предлагают купить акции пропорционально (например, 1 за 4) по цене ниже рыночной. Учёт как обычный выпуск за деньги.</p>
<p><b>Bonus issue</b> (capitalisation) — бесплатные акции из резервов: <b>Dr Share premium (или Retained earnings) / Cr Share capital</b>. Денег нет!</p>
<h3>Дивиденды</h3>
<p>Ordinary dividends — распределение прибыли: <b>Dr Retained earnings / Cr Bank</b> (показываются в <b>SOCIE</b>, не в P&L). Дивиденды, объявленные <b>после</b> отчётной даты, — не обязательство (IAS 10), раскрываются. Дивиденд на акцию считается на <b>количество</b> акций, а не на номинальный капитал.</p>
<p><b>Preference shares</b>: redeemable — <b>liability</b>, дивиденды — finance cost; irredeemable — обычно equity.</p>
<h3>Loan notes и finance costs</h3>
<p>Проценты начисляются за период независимо от оплаты: <b>Dr Finance costs / Cr Interest payable (accrual)</b>.</p>
<h3>Income tax</h3>
<p>В P&L: оценка налога за текущий год ± недоначисление/переначисление прошлого года.<br><b>Under-provision</b> прошлого года (заплатили больше, чем начислили) → <b>увеличивает</b> расход этого года. <b>Over-provision</b> → уменьшает. В баланс — оценка за текущий год.</p>
<div class="plant"><b>Пример с завода.</b> Акций 2,000,000 по $0.50. Rights issue 1 за 4 по $1.20 → 500,000 акций: Share capital +250,000, Share premium +350,000, Bank +600,000. Затем bonus issue 1 за 5 из share premium: 2,500,000/5 = 500,000 акций × 0.50 = 250,000: Dr Share premium / Cr Share capital.</div>
<div class="trap"><b>Ловушка экзамена:</b> (1) номинал не всегда $1 — всегда считайте количество акций = share capital / номинал; (2) порядок rights и bonus важен; (3) дивиденды — не расход P&L.</div>
<div class="hack"><b>Лайфхак:</b> налог: «Tax charge = текущая оценка + under − over». Under — «недоплатили в учёте», доплачиваем расходом сейчас.</div>
`);
thint('cap','Кол-во акций = share capital / nominal. Bonus: Dr SP/RE, Cr SC. Rights: деньги, SC + SP. Tax charge = estimate + under − over.');
tpl('cap','1234',function(r,L){const nom=r.pick([0.25,0.5,1]);const n=r.step(100000,2000000,50000);const price=nom+r.pick([0.2,0.3,0.5,0.75,1,1.5]);const sc=n*nom,sp=Math.round(n*(price-nom));const ask=r.pick(['sc','sp','cash']);
 const ans=ask==='sc'?sc:ask==='sp'?sp:Math.round(n*price);
 return mcqNum(r,'Компания выпустила '+N(n)+' обыкновенных акций номиналом $'+nom.toFixed(2)+' по цене $'+price.toFixed(2)+' за акцию. На какую сумму '+(ask==='sc'?'увеличится share capital':ask==='sp'?'увеличится share premium':'поступят деньги')+'?',ans,[sc,sp,Math.round(n*price),Math.round(n*price-n*nom*0.5),n].filter(x=>x!==ans),JE([['Dr','Bank',Math.round(n*price)],['Cr','Share capital ('+N(n)+' × '+nom.toFixed(2)+')',sc],['Cr','Share premium ('+N(n)+' × '+(price-nom).toFixed(2)+')',sp]]));},3);
tpl('cap','34',function(r){const nom=r.pick([0.5,1]);const n=r.step(400000,4000000,400000);const sc0=n*nom,sp0=r.step(100000,900000,10000);const rk=r.pick([2,4,5]),rp=nom+r.pick([0.3,0.5,0.8,1]);const bk=r.pick([2,4,5,10]);const order=r.pick(['rb','br']);
 let shares=n,sc=sc0,sp=sp0;const steps=[];
 function rights(){const ns=shares/rk;sc+=ns*nom;sp+=ns*(rp-nom);steps.push(['Rights 1 за '+rk+': '+N(ns)+' акций; SC +'+N(ns*nom)+', SP +'+N(ns*(rp-nom))]);shares+=ns;}
 function bonus(){const ns=shares/bk;sc+=ns*nom;sp-=ns*nom;steps.push(['Bonus 1 за '+bk+' (из share premium): '+N(ns)+' акций; SC +'+N(ns*nom)+', SP −'+N(ns*nom)]);shares+=ns;}
 if(order==='rb'){rights();bonus();}else{bonus();rights();}if(sp<0||!Number.isInteger(shares))return null;const ask=r.pick(['sc','sp']);
 const alt=(()=>{let s2=n,c2=sc0,p2=sp0;if(order==='rb'){const b=s2/bk;c2+=b*nom;p2-=b*nom;s2+=b;const x=s2/rk;c2+=x*nom;p2+=x*(rp-nom);}else{const x=s2/rk;c2+=x*nom;p2+=x*(rp-nom);s2+=x;const b=s2/bk;c2+=b*nom;p2-=b*nom;}return ask==='sc'?c2:p2;})();
 return mcqNum(r,'На начало года: share capital '+M(sc0)+' (акции номиналом $'+nom.toFixed(2)+'), share premium '+M(sp0)+'. В течение года '+(order==='rb'?'сначала rights issue 1 за '+rk+' по $'+rp.toFixed(2)+', затем bonus issue 1 за '+bk+' из share premium':'сначала bonus issue 1 за '+bk+' из share premium, затем rights issue 1 за '+rk+' по $'+rp.toFixed(2))+'. Каков '+(ask==='sc'?'share capital':'share premium')+' на конец года?',Math.round(ask==='sc'?sc:sp),[Math.round(alt),Math.round(ask==='sc'?sp:sc),Math.round(ask==='sc'?sc0+n/rk*nom:sp0+n/rk*(rp-nom))],'Акций на начало: '+N(sc0)+' / '+nom+' = '+N(n)+'.<br>'+steps.map(s=>s[0]).join('<br>')+'<br>Итог: SC = <b>'+M(Math.round(sc))+'</b>, SP = <b>'+M(Math.round(sp))+'</b>. Порядок операций важен!');},2);
tpl('cap','123',function(r){const nom=r.pick([0.25,0.5,1]);const sc=r.step(100000,2000000,50000);const dps=r.pick([5,8,10,12,15,20]);const n=sc/nom;const div=Math.round(n*dps/100);
 return mcqNum(r,'Share capital компании '+M(sc)+' (обыкновенные акции номиналом $'+nom.toFixed(2)+'). Выплачен дивиденд '+dps+' центов на акцию. Какова сумма дивиденда?',div,[Math.round(sc*dps/100),Math.round(sc*nom*dps/100),Math.round(div/2)],'Кол-во акций = '+N(sc)+' / '+nom+' = '+N(n)+'. Дивиденд = '+N(n)+' × $'+(dps/100).toFixed(2)+' = <b>'+M(div)+'</b>. Отражается в SOCIE: Dr Retained earnings / Cr Bank.');},2);
tpl('cap','1234',function(r,L){const ln=r.step(50000,1000000,10000),rate=r.pick([5,6,8,10,12]),m=r.int(0,9);const months=12-m;const fc=Math.round(ln*rate/100*months/12);const paid=L>=2?Math.round(ln*rate/100*Math.min(6,months)/12*(r.chance(0.5)?1:0)):0;const acc=fc-paid;const ask=L>=2?r.pick(['fc','acc']):'fc';
 return mcqNum(r,'Завод выпустил '+rate+'% loan notes на '+M(ln)+' '+dt(1,m)+' 20X5. Год заканчивается 31 декабря. '+(paid?'В течение года выплачено процентов '+M(paid)+'. ':'Проценты за год не выплачивались. ')+(ask==='fc'?'Какие finance costs отражаются в P&L за 20X5?':'Какая сумма interest payable (accrual) будет на 31.12.20X5?'),ask==='fc'?fc:acc,[Math.round(ln*rate/100),paid||Math.round(fc/2),fc+paid,Math.round(ln*rate/100*(m)/12)],'Finance cost = '+N(ln)+' × '+rate+'% × '+months+'/12 = <b>'+M(fc)+'</b>'+(ask==='acc'?'; оплачено '+M(paid)+' → accrual <b>'+M(acc)+'</b>':'')+'. Проценты начисляются независимо от оплаты.');},2);
tpl('cap','234',function(r){const prev=r.step(10000,90000,1000),paid=prev+r.step(-8000,8000,500),cur=r.step(20000,150000,1000);if(paid===prev)return null;const diff=paid-prev;const ch=cur+diff;
 return mcqNum(r,'Провизия по налогу на прибыль на конец прошлого года — '+M(prev)+'. В этом году налог за прошлый год окончательно уплачен в сумме '+M(paid)+'. Оценка налога за текущий год — '+M(cur)+'. Какой расход по income tax отражается в P&L текущего года?',ch,[cur,cur-diff,paid,cur+prev],(diff>0?'<b>Under-provision</b> '+M(diff)+' (заплатили больше, чем начислили) — увеличивает расход.':'<b>Over-provision</b> '+M(-diff)+' — уменьшает расход.')+'<br>Tax charge = '+N(cur)+' '+(diff>0?'+ ':'− ')+N(Math.abs(diff))+' = <b>'+M(ch)+'</b>. В балансе — обязательство '+M(cur)+'.');},2);
tpl('cap','34',function(r){const ore=r.step(100000,900000,10000),pr=r.step(50000,400000,1000),dv=r.step(10000,Math.floor(pr*0.7/1000)*1000,1000),bon=r.chance(0.4)?r.step(10000,100000,10000):0,tr=r.chance(0.5)?r.step(2000,20000,500):0;const cre=ore+pr-dv-bon+tr;
 return mcqNum(r,'Retained earnings на начало года '+M(ore)+'. Прибыль за год '+M(pr)+'. Выплачены дивиденды '+M(dv)+'.'+(bon?' Bonus issue на '+M(bon)+' сделан из retained earnings.':'')+(tr?' Из revaluation surplus перенесено excess depreciation '+M(tr)+'.':'')+' Каковы retained earnings на конец года?',cre,[ore+pr-dv,ore+pr+dv-bon+tr,ore+pr-dv-bon-tr,ore+pr],CALC([['Opening RE',ore],['+ Profit',pr],['− Dividends paid',-dv],bon?['− Bonus issue',-bon]:['',''],tr?['+ Transfer from revaluation surplus',tr]:['',''],{t:'Closing RE',v:cre}])+'Всё это видно в Statement of changes in equity.');},2);
con('cap','1','Ordinary dividends paid отражаются в:',['Statement of changes in equity','Statement of profit or loss как расход','Cost of sales','Other comprehensive income'],'Дивиденды — распределение прибыли, не расход.');
con('cap','1','Share premium возникает, когда:',['Акции выпускаются по цене выше номинала','Компания получает прибыль','Акции выпускаются по номиналу','Выплачиваются дивиденды'],'Разница цены и номинала.');
con('cap','2','Bonus issue 1 за 4 из share premium. Влияние на денежные средства:',['Не влияет','Увеличивает','Уменьшает','Увеличивает на сумму share premium'],'Бесплатные акции — без денег.');
con('cap','2','Redeemable preference shares классифицируются как:',['Liability, а дивиденды — finance cost','Equity, дивиденды — в SOCIE','Revenue','Current asset'],'Обязанность выкупа → обязательство.');
conTF('cap','3','Under-provision налога прошлого года уменьшает расход по налогу в текущем году.',false,'Under-provision увеличивает расход (недоначисляли).');
con('cap','3','Компания с share capital $500,000 (акции по $0.50) делает rights issue 1 за 5 по $1.10. Поступление денег:',['$220,000','$110,000','$100,000','$550,000'],'Акций 1,000,000; новых 200,000 × 1.10 = <b>220,000</b>.');
conMR('cap','4','Какие статьи входят в equity? Выберите ВСЕ.',['Share premium','Revaluation surplus','Retained earnings','Redeemable preference shares','Loan notes'],[0,1,2],'Redeemable prefs и loan notes — обязательства.');
con('cap','4','10% loan notes $200,000 выпущены 1 апреля; год до 31 декабря; выплачено $10,000. Accrual на конец года:',['$5,000','$15,000','$10,000','$20,000'],'Начислено 200,000 × 10% × 9/12 = 15,000; оплачено 10,000 → accrual <b>5,000</b>.');

/* ---------------- CTL ---------------- */
theory('ctl',`
<h3>Control accounts</h3>
<p><b>Receivables ledger control account (RLCA)</b> — итоговый счёт дебиторки в главной книге; <b>receivables ledger</b> — аналитика по каждому покупателю (memorandum). Итог аналитики должен равняться сальдо control account.</p>
<table class="tbl"><tr><th>RLCA — Debit</th><th>RLCA — Credit</th></tr>
<tr><td>Balance b/d<br>Credit sales (из sales day book)<br>Dishonoured cheques<br>Refunds to customers</td><td>Cash received from customers<br>Sales returns<br>Irrecoverable debts written off<br>Contra с payables<br>Settlement discounts (если не учтены в выручке)<br>Balance c/d</td></tr></table>
<table class="tbl"><tr><th>PLCA — Debit</th><th>PLCA — Credit</th></tr>
<tr><td>Cash paid to suppliers<br>Purchase returns<br>Discounts received<br>Contra<br>Balance c/d</td><td>Balance b/d<br>Credit purchases (из purchase day book)</td></tr></table>
<p><b>НЕ попадают</b> в control accounts: cash sales/purchases, allowance for receivables, трейд-скидки.</p>
<p><b>Contra</b> — взаимозачёт с контрагентом, который одновременно покупатель и поставщик: Dr Payables / Cr Receivables.</p>
<h3>Сверка control account со списком</h3>
<p>Ошибки делят на две группы: (1) влияющие на <b>control account</b> (ошибки в итогах day books, проводки только в аналитике не сделаны в главной книге и т.д.); (2) влияющие на <b>список (list of balances)</b> — ошибки разноски на счёт конкретного клиента, пропуск сальдо в списке.</p>
<h3>Supplier statement reconciliation</h3>
<p>Выписка поставщика vs наш payables ledger: различия — платежи в пути (cash in transit), счета, ещё не полученные нами, возвраты, не учтённые поставщиком, ошибки.</p>
<div class="plant"><b>Пример с завода.</b> Поставщик пластика одновременно покупает у завода бракованные корпуса на переработку. Он должен заводу $3,000, завод ему — $18,000. Contra: Dr Payables 3,000 / Cr Receivables 3,000; завод доплачивает $15,000.</div>
<div class="trap"><b>Ловушка экзамена:</b> исправляя «итог sales day book занижен», вы меняете <b>control account</b>, а не список. А ошибка «счёт разнесён на неправильного клиента» вообще не влияет на итог списка!</div>
<div class="hack"><b>Лайфхак:</b> спросите себя: «Где сделали ошибку — в итогах (day book → главная книга) или в разноске по клиентам?» Итоги → control; клиенты → list.</div>
`);
thint('ctl','RLCA: Dr — b/d, credit sales, dishonoured cheques; Cr — cash, returns, bad debts, contra. Cash sales и allowance не входят.');
tpl('ctl','1234',function(r,L){const ob=r.step(20000,200000,500),cs=r.step(100000,900000,1000),cash=r.step(80000,Math.round(cs*0.95/1000)*1000,1000),ret=r.step(1000,15000,100),bd=r.step(0,10000,100),con_=L>=2?r.step(0,8000,100):0,dis=L>=3?r.step(0,5000,100):0,csales=L>=2?r.step(5000,40000,500):0,allow=L>=3?r.step(1000,9000,100):0;
 const cb=ob+cs+dis-cash-ret-bd-con_;if(cb<=0)return null;
 const facts=['Сальдо на начало '+M(ob),'продажи в кредит '+M(cs)].concat(csales?['продажи за наличные '+M(csales)]:[]).concat(['получено от покупателей '+M(cash),'возвраты от покупателей '+M(ret),'списаны безнадёжные долги '+M(bd)]).concat(con_?['contra с payables '+M(con_)]:[]).concat(dis?['возвращены банком неоплаченные чеки покупателей (dishonoured) '+M(dis)]:[]).concat(allow?['увеличение allowance for receivables '+M(allow)]:[]);
 return mcqNum(r,'Данные для receivables ledger control account: '+facts.join('; ')+'. Каково сальдо на конец периода?',cb,[cb+csales,cb-allow,cb+2*con_+1000,cb+ret*2,cb-dis*2].filter(x=>x!==cb),TA('Receivables ledger control',[['Balance b/d',ob],['Credit sales',cs]].concat(dis?[['Dishonoured cheques',dis]]:[]),[['Bank',cash],['Sales returns',ret],['Irrecoverable debts',bd]].concat(con_?[['Contra (PLCA)',con_]]:[]).concat([['Balance c/d',cb]]))+(csales?'Cash sales '+M(csales)+' не проходят через RLCA. ':'')+(allow?'Allowance '+M(allow)+' ведётся на отдельном счёте и в RLCA не отражается.':''));},3);
tpl('ctl','234',function(r,L){const ob=r.step(10000,150000,500),cp=r.step(80000,700000,1000),paid=r.step(60000,Math.round(cp*0.95/1000)*1000,1000),pr=r.step(500,10000,100),dr_=r.step(0,6000,100),con_=r.step(0,7000,100),cpur=r.step(0,20000,500);const cb=ob+cp-paid-pr-dr_-con_;if(cb<=0)return null;
 return mcqNum(r,'Payables ledger control account: сальдо на начало '+M(ob)+'; закупки в кредит '+M(cp)+(cpur?'; закупки за наличные '+M(cpur):'')+'; оплачено поставщикам '+M(paid)+'; purchase returns '+M(pr)+'; discounts received '+M(dr_)+'; contra с receivables '+M(con_)+'. Каково сальдо на конец?',cb,[cb+cpur,cb+2*con_+500,cb+2*pr,ob+cp-paid].filter(x=>x!==cb),TA('Payables ledger control',[['Bank',paid],['Purchase returns',pr],['Discounts received',dr_],['Contra (RLCA)',con_],['Balance c/d',cb]],[['Balance b/d',ob],['Credit purchases',cp]])+(cpur?'Закупки за наличные не проходят через PLCA.':''));},2);
tpl('ctl','34',function(r){const ctl=r.step(50000,300000,10),e1=r.step(100,2000,10),e2=r.step(100,2000,10),e3=r.step(100,3000,10),e4=r.step(100,1500,10);
 // e1: sales day book undercast -> control +e1 ; e2: irrecoverable debt written off in ledger but not control -> control -e2; e3: customer balance omitted from list -> list +e3; e4: invoice posted to wrong customer -> no effect
 const corrected=ctl+e1-e2;const listOrig=corrected-e3;
 return mcqNum(r,'Сальдо receivables ledger control account — '+M(ctl)+', итог списка дебиторов — '+M(listOrig)+'. Найдены ошибки:<br>1) итог sales day book занижен (undercast) на '+M(e1)+';<br>2) безнадёжный долг '+M(e2)+' списан в аналитике клиента, но не в главной книге;<br>3) сальдо клиента '+M(e3)+' пропущено в списке;<br>4) счёт на '+M(e4)+' разнесён не тому клиенту.<br>Каково исправленное сальдо control account?',corrected,[ctl-e1+e2,corrected+e3,corrected-e4,ctl+e1+e2],CALC([['Control account',ctl],['+ Undercast SDB',e1],['− Bad debt not posted',-e2],{t:'Исправленный control',v:corrected}])+CALC([['Список',listOrig],['+ Пропущенное сальдо',e3],{t:'Исправленный список',v:listOrig+e3}])+'Ошибка 4 не меняет ни итог списка, ни control (только аналитику клиентов). Исправленные суммы совпадают.');},2);
tpl('ctl','234',function(r){const st=r.step(10000,90000,10),cit=r.step(1000,9000,10),inv=r.step(500,7000,10),ret=r.step(100,2000,10);const led=st-cit-inv-ret;if(led<=0)return null;
 return mcqNum(r,'Выписка поставщика стали показывает долг завода '+M(st)+'. Различия: платёж завода '+M(cit)+' ещё не получен поставщиком (в пути); счёт поставщика на '+M(inv)+' ещё не получен заводом; возврат брака на '+M(ret)+' не учтён поставщиком. Каково сальдо по счёту этого поставщика в payables ledger завода (если в нём нет ошибок)?',led,[st+cit-inv-ret,st-cit+inv-ret,st,st-cit],CALC([['По выписке поставщика',st],['− Платёж в пути',-cit],['− Счёт, ещё не полученный заводом',-inv],['− Возврат, не учтённый поставщиком',-ret],{t:'По нашему учёту',v:led}])+'Это timing differences — наш учёт верен; ничего исправлять не нужно, кроме проверки.');},1);
bank('ctl','123',[
 ['Продажи в кредит','Отражается в RLCA'],['Поступления от покупателей','Отражается в RLCA'],['Возвраты от покупателей','Отражается в RLCA'],['Списание безнадёжного долга','Отражается в RLCA'],['Contra с payables','Отражается в RLCA'],['Dishonoured cheque покупателя','Отражается в RLCA'],
 ['Продажи за наличные','Не отражается в RLCA'],['Увеличение allowance for receivables','Не отражается в RLCA'],['Trade discount','Не отражается в RLCA'],['Закупки в кредит','Не отражается в RLCA']],
 ['Отражается в RLCA','Не отражается в RLCA'],(x)=>'Отражается ли операция в receivables ledger control account?<br><b>'+x+'</b>',null,{n:2});
con('ctl','1','Где отражается contra между receivables и payables?',['Dr Payables control / Cr Receivables control','Dr Receivables control / Cr Payables control','Только в аналитике','Dr Bank / Cr Receivables'],'Взаимозачёт уменьшает и дебиторку, и кредиторку.');
con('ctl','2','Итог sales day book завышен (overcast) на $500. Что нужно исправить?',['Уменьшить RLCA на $500','Уменьшить список дебиторов на $500','Увеличить RLCA на $500','Ничего'],'Итоги day book попадают в control account.');
conTF('ctl','2','Если счёт клиента A ошибочно разнесён на клиента B, итог списка дебиторов будет неверным.',false,'Итог не меняется: у одного завышено, у другого занижено на ту же сумму.');
con('ctl','3','Какая запись по дебету RLCA?',['Dishonoured cheque покупателя','Sales returns','Contra','Cash received'],'Возвращённый банком чек восстанавливает долг покупателя.');
conMR('ctl','4','Какие различия между выпиской поставщика и нашим учётом являются timing differences? Выберите ВСЕ.',['Наш платёж в пути','Счёт поставщика, ещё не полученный нами','Возврат, ещё не учтённый поставщиком','Ошибка разноски у нас'],[0,1,2],'Ошибка требует исправления, остальное — время.');
con('ctl','4','Discounts received в payables ledger control account отражаются:',['По дебету','По кредиту','Не отражаются','Только в P&L'],'Уменьшают задолженность → дебет PLCA.');

/* ---------------- BANK ---------------- */
theory('bank',`
<h3>Зачем сверка</h3>
<p>Сальдо в <b>cash book</b> и в <b>bank statement</b> обычно различаются. Сверка выявляет причины и даёт верную сумму для баланса.</p>
<h3>Шаг 1. Исправить cash book</h3>
<p>Записываем то, о чём узнали только из выписки, и исправляем свои ошибки:</p>
<ul><li>Bank charges, interest charged, direct debits, standing orders — <b>уменьшают</b> cash book.</li>
<li>Credit transfers (BACS) от покупателей, interest received — <b>увеличивают</b>.</li>
<li>Dishonoured cheques (чек покупателя не прошёл) — <b>уменьшают</b> (и восстанавливают дебиторку).</li>
<li>Ошибки в cash book (транспозиция, неверная сумма).</li></ul>
<p>Исправленное сальдо cash book = сумма в SOFP.</p>
<h3>Шаг 2. Сверить выписку банка с исправленным cash book</h3>
<p><b>Balance per bank statement</b><br>+ <b>Outstanding lodgements</b> (uncleared deposits — внесли, банк ещё не зачислил)<br>− <b>Unpresented cheques</b> (выписали, ещё не предъявлены к оплате)<br>± Ошибки банка<br>= <b>Corrected cash book balance</b></p>
<h3>Знаки</h3>
<p>В выписке банка «credit balance» = у нас деньги (для банка это его долг нам). «Debit balance / overdrawn» = overdraft. В cash book наоборот: debit = деньги, credit = overdraft.</p>
<div class="plant"><b>Пример с завода.</b> Cash book: $45,000 Dr. Выписка: $52,300 Cr. Банк списал комиссию $300 и прямой дебет за газ $4,000; дилер перевёл $6,500 напрямую. Исправленный cash book: 45,000 − 300 − 4,000 + 6,500 = <b>$47,200</b>. Сверка: 52,300 + неучтённые взносы 8,900 − непредъявленные чеки 14,000 = 47,200 ✓.</div>
<div class="trap"><b>Ловушка экзамена:</b> unpresented cheques и outstanding lodgements — <b>НЕ</b> корректируют cash book (они там уже записаны). А bank charges не корректируют выписку — они там уже есть.</div>
<div class="hack"><b>Лайфхак:</b> «Банк знает раньше — правим cash book. Мы знаем раньше — правим выписку в сверке».</div>
`);
thint('bank','Шаг 1: исправить cash book (charges, DD, SO, BACS, dishonoured, ошибки). Шаг 2: выписка + outstanding lodgements − unpresented cheques = исправленный cash book.');
tpl('bank','1234',function(r,L){const cb=r.step(-20000,90000,10);const ch=r.step(20,600,5),dd=r.step(0,8000,10),bacs=r.step(0,12000,10),dis=L>=2?r.step(0,4000,10):0,err=L>=3?r.pick([0,90,180,270,450,540,900]):0;const errDir=r.pick([1,-1]);const ip=L>=3?r.step(0,300,5):0;
 const corr=cb-ch-dd+bacs-dis+err*errDir+ip;const items=['банковская комиссия '+M(ch)].concat(dd?['direct debit за электроэнергию '+M(dd)]:[]).concat(bacs?['поступление от дилера по BACS '+M(bacs)+' (не записано в cash book)']:[]).concat(dis?['чек покупателя '+M(dis)+' возвращён банком как неоплаченный (dishonoured)']:[]).concat(err?['поступление записано в cash book на '+M(err)+(errDir>0?' меньше':' больше')+' фактического (ошибка транспозиции)']:[]).concat(ip?['проценты, начисленные банком на остаток, '+M(ip)]:[]);
 const unp=r.step(1000,20000,10),out=r.step(1000,15000,10);
 return mcqNum(r,'Сальдо по cash book завода: '+(cb>=0?M(cb)+' (debit)':M(-cb)+' overdraft (credit)')+'. При сверке с выпиской выявлено: '+items.join('; ')+'. Кроме того, есть непредъявленные чеки '+M(unp)+' и не зачисленные банком взносы '+M(out)+'. Какое сальдо денежных средств будет в отчёте о финансовом положении? (отрицательное = overdraft)',corr,[corr+unp-out,cb,cb+ch+dd-bacs+dis,corr-2*ip-err*errDir*2,corr+2*dis].filter(x=>x!==corr),CALC([['Cash book',cb],['− Bank charges',-ch],dd?['− Direct debit',-dd]:['',''],bacs?['+ BACS receipt',bacs]:['',''],dis?['− Dishonoured cheque',-dis]:['',''],err?['± Ошибка',err*errDir]:['',''],ip?['+ Interest received',ip]:['',''],{t:'Corrected cash book',v:corr}])+'Unpresented cheques и outstanding lodgements — timing differences; cash book они не меняют.',Mb);},3);
tpl('bank','1234',function(r,L){const bs=r.step(-30000,90000,10),unp=r.step(1000,30000,10),out=r.step(1000,25000,10);const be=L>=3?r.step(0,2000,10):0;const corr=bs+out-unp-be;
 return mcqNum(r,'Сальдо по выписке банка: '+(bs>=0?M(bs)+' в нашу пользу (credit в выписке)':M(-bs)+' overdrawn')+'. Непредъявленные чеки (unpresented cheques) — '+M(unp)+'; взносы, ещё не зачисленные банком (outstanding lodgements) — '+M(out)+'.'+(be?' Банк по ошибке зачислил на наш счёт '+M(be)+' другого клиента.':'')+' Каким должно быть исправленное сальдо cash book? (отрицательное = overdraft)',corr,[bs-out+unp-be,bs+out+unp,bs-out-unp,corr+2*be].filter(x=>x!==corr),CALC([['Balance per bank statement',bs],['+ Outstanding lodgements',out],['− Unpresented cheques',-unp],be?['− Ошибка банка',-be]:['',''],{t:'Balance per cash book (corrected)',v:corr}]),Mb);},3);
bank('bank','123',[
 ['Bank charges, указанные в выписке','Корректировать cash book'],['Direct debit, не записанный в cash book','Корректировать cash book'],['Standing order, не записанный в cash book','Корректировать cash book'],['Credit transfer (BACS) от покупателя, не записанный в cash book','Корректировать cash book'],['Dishonoured cheque покупателя','Корректировать cash book'],['Ошибка транспозиции в cash book','Корректировать cash book'],
 ['Unpresented cheque','Пункт сверки с выпиской'],['Outstanding lodgement (uncleared)','Пункт сверки с выпиской'],['Ошибка банка (чужой платёж на нашем счёте)','Пункт сверки с выпиской']],
 ['Корректировать cash book','Пункт сверки с выпиской'],(x)=>'Как учесть этот пункт при банковской сверке?<br><b>'+x+'</b>',null,{n:2});
con('bank','1','Unpresented cheques — это:',['Чеки, выписанные компанией, но ещё не предъявленные к оплате в банк','Чеки покупателей, не прошедшие в банке','Взносы, не зачисленные банком','Комиссии банка'],'Timing difference: в cash book уже есть, в выписке ещё нет.');
con('bank','1','Банковская комиссия, указанная в выписке, должна быть:',['Записана в cash book (уменьшить остаток)','Добавлена к выписке в сверке','Проигнорирована','Записана в receivables'],'Узнали из выписки — правим cash book.');
con('bank','2','Выписка банка показывает «credit balance $5,000». Для компании это:',['Деньги на счёте (актив) $5,000','Overdraft $5,000','Долг компании банку','Ошибка банка'],'С точки зрения банка — его обязательство перед клиентом.');
conTF('bank','2','Outstanding lodgements вычитаются из сальдо выписки при сверке.',false,'Прибавляются: деньги внесены, но банк ещё не зачислил.');
con('bank','3','Cash book $8,000 Dr. Не учтены: комиссия $50, BACS-поступление $1,200, dishonoured cheque $700. Исправленное сальдо:',['$8,450','$7,550','$9,950','$8,550'],'8,000 − 50 + 1,200 − 700 = <b>8,450</b>.');
conMR('bank','4','Какие пункты требуют корректировки cash book? Выберите ВСЕ.',['Standing order не записан','Dishonoured cheque','Unpresented cheque','Interest received от банка','Outstanding lodgement'],[0,1,3],'Unpresented и outstanding — только в сверке.');
con('bank','4','Выписка: overdrawn $3,000. Unpresented cheques $4,500, outstanding lodgements $6,000. Исправленный cash book:',['$1,500 overdraft','$1,500 debit (деньги)','$4,500 overdraft','$7,500 overdraft'],'−3,000 + 6,000 − 4,500 = −1,500 → overdraft.');


export { PROV_L, PROV_A };
