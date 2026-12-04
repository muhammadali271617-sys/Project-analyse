// Generated from acca-f3-trainer.html by tools/extract.py, then edited by hand.
'use strict';

/* ================= CORE: RNG, helpers, registry, generator ================= */
function hashStr(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19;}h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return (h^=h>>>16)>>>0;}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function RNG(seed){const f=mulberry32(hashStr(String(seed)));const o={f,
  int(a,b){return a+Math.floor(f()*(b-a+1));},
  step(a,b,s){return s*o.int(Math.ceil(a/s),Math.floor(b/s));},
  pick(a){return a[Math.floor(f()*a.length)];},
  shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;},
  sample(a,n){return o.shuffle(a).slice(0,n);},
  chance(p){return f()<p;}};return o;}

/* ---------- formatting ---------- */
function N(n,d){if(n===undefined||n===null||isNaN(n))return 'NaN';d=d||0;const neg=n<0;let s=Math.abs(n).toFixed(d);let [i,fr]=s.split('.');i=i.replace(/\B(?=(\d{3})+(?!\d))/g,',');return (neg?'-':'')+i+(fr?'.'+fr:'');}
function DP(n){const x=Math.round(Math.abs(n)*100)/100;return Number.isInteger(x)?0:2;}
function M(n){return (n<0?'-':'')+'$'+N(Math.abs(n),DP(n));}          // money
function Mb(n){return n<0?'($'+N(-n,DP(n))+')':'$'+N(n,DP(n));}            // money with brackets
function P(x,d){return N(x,d===undefined?1:d)+'%';}
function r2(x){return Math.round(x*100)/100;}
function r1(x){return Math.round(x*10)/10;}
const MONTHS=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
const MON_G=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const MON_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function dt(d,m,y){return d+' '+MON_G[m]+(y?' '+y+' г.':'');}

/* ---------- html helpers ---------- */
function JE(rows,cap){return '<table class="je">'+(cap?'<caption>'+cap+'</caption>':'')+'<tr><th></th><th>Счёт</th><th>$</th></tr>'+rows.map(r=>'<tr class="'+(r[0]==='Dr'?'dr':'cr')+'"><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+(typeof r[2]==='number'?N(r[2],DP(r[2])):(r[2]||''))+'</td></tr>').join('')+'</table>';}
function TBL(head,rows,cls){return '<table class="tbl '+(cls||'')+'">'+(head?'<tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr>':'')+rows.map(r=>'<tr'+(r._c?' class="'+r._c+'"':'')+'>'+r.map(c=>'<td>'+(typeof c==='number'?N(c):c)+'</td>').join('')+'</tr>').join('')+'</table>';}
// calc lines: [['label',amount], ...,{t:'label',v:total}]
function CALC(lines){return '<table class="calc">'+lines.map(l=>{if(Array.isArray(l))return '<tr><td>'+l[0]+'</td><td>'+(typeof l[1]==='number'?Mb(l[1]):(l[1]===undefined?'':l[1]))+'</td></tr>';return '<tr class="tot"><td>'+l.t+'</td><td>'+(typeof l.v==='number'?Mb(l.v):l.v)+'</td></tr>';}).join('')+'</table>';}
// T-account
function TA(name,dr,cr){const n=Math.max(dr.length,cr.length);let h='<table class="tacc"><caption>'+name+'</caption><tr><th colspan=2>Dr</th><th colspan=2>Cr</th></tr>';for(let i=0;i<n;i++){const a=dr[i]||['',''],b=cr[i]||['',''];h+='<tr><td>'+a[0]+'</td><td>'+(typeof a[1]==='number'?N(a[1]):a[1])+'</td><td>'+b[0]+'</td><td>'+(typeof b[1]==='number'?N(b[1]):b[1])+'</td></tr>';}const sd=dr.reduce((s,x)=>s+(typeof x[1]==='number'?x[1]:0),0),sc=cr.reduce((s,x)=>s+(typeof x[1]==='number'?x[1]:0),0);h+='<tr class="tot"><td></td><td>'+N(sd)+'</td><td></td><td>'+N(sc)+'</td></tr></table>';return h;}
function B(s){return '<b>'+s+'</b>';}

/* ---------- registry ---------- */
const TOPICS=[];const TMAP={};
function topic(id,name,en,icon,area){const t={id,name,en,icon,area,theory:'',tpl:[],con:[],hint:''};TOPICS.push(t);TMAP[id]=t;return t;}
function theory(id,html){TMAP[id].theory=html;}
function thint(id,h){TMAP[id].hint=h;}
// tpl(topic, levels '1234', fn(r,L) -> question)
function tpl(id,lv,fn,w){TMAP[id].tpl.push(Object.assign({lv:String(lv),fn,w:w||1},_ext?{x:1}:{}));}
// concept MCQ: first option correct
function con(id,lv,q,opts,ex,h){TMAP[id].con.push(Object.assign({lv:String(lv),k:'mcq',q,o:opts,a:0,ex,h},_ext?{x:1}:{}));}
function conMR(id,lv,q,opts,ans,ex,h){TMAP[id].con.push(Object.assign({lv:String(lv),k:'mr',q,o:opts,a:ans,ex,h},_ext?{x:1}:{}));}
function conTF(id,lv,stmt,isTrue,ex,h){TMAP[id].con.push(Object.assign({lv:String(lv),k:'mcq',q:'Верно ли утверждение?<br><i>«'+stmt+'»</i>',o:['Верно','Неверно'],a:isTrue?0:1,ex,h,fixed:true},_ext?{x:1}:{}));}
// classification bank template: items [[text,label],..], labels list; makes mcq "which label" or mr "select all with label X"
function bank(id,lv,items,labels,qfn,exfn,opt){opt=opt||{};
  tpl(id,lv,function(r,L){const it=r.pick(items);const correct=it[1];
    const others=r.shuffle(labels.filter(l=>l!==correct)).slice(0,(opt.n||4)-1);
    const o=[correct].concat(others);
    const df=opt.def&&opt.def[correct]?'<br><i>'+correct+'</i>: '+opt.def[correct]:'';
    return {k:'mcq',q:qfn(it[0],r),o,a:0,ex:'Правильный ответ: <b>'+correct+'</b>.'+(it[2]?' ('+it[2]+')':'')+df+(exfn?'<br>'+exfn(it,r):''),h:opt.h};});
  if(opt.mr!==false&&labels.length>=2){
    tpl(id,opt.mrlv||lv,function(r,L){const lab=r.pick(opt.mrLabels||labels);
      const yes=items.filter(i=>i[1]===lab),no=items.filter(i=>i[1]!==lab);
      if(!yes.length||no.length<2)return null;
      const ny=Math.min(yes.length,r.int(1,3)),nn=5-ny>no.length?no.length:5-ny;
      const pick=r.shuffle(r.sample(yes,ny).concat(r.sample(no,nn)));
      return {k:'mr',q:(opt.mrq?opt.mrq(lab):'Выберите ВСЕ пункты, которые относятся к категории <b>«'+lab+'»</b>:'),o:pick.map(i=>i[0]),a:pick.map((x,i)=>x[1]===lab?i:-1).filter(i=>i>=0),ex:pick.map(i=>'• '+i[0]+' — <b>'+i[1]+'</b>'+(i[2]?' ('+i[2]+')':'')).join('<br>'),h:opt.h};});
  }
}

/* numeric option helper: returns {o,a:0} with distinct options */
function numOpts(r,correct,dis,fmt){fmt=fmt||M;const set=[correct];
  for(const d of dis){if(set.length>=4)break;if(fmt===M&&correct>0&&d<0)continue; // a negative amount next to a positive answer is a give-away, not a distractor
    if(Number.isFinite(d)&&!set.some(x=>Math.abs(x-d)<0.005)&&fmt(d)!==fmt(correct))set.push(d);}
  let k=1;const base=Math.abs(correct)>=10?correct:1000;
  while(set.length<4&&k<40){const d=Math.round(correct+(k%2?1:-1)*Math.ceil(k/2)*Math.max(Math.abs(base)*0.1,10));if(!set.some(x=>Math.abs(x-d)<0.005)&&d>=0===correct>=0)set.push(d);k++;}
  return {o:set.map(x=>fmt(x)),a:0};}
function mcqNum(r,q,correct,dis,ex,fmt,h){const o=numOpts(r,correct,dis,fmt);return {k:'mcq',q,o:o.o,a:0,ex,h};}
function numQ(q,ans,ex,opt){opt=opt||{};return {k:'num',q,a:ans,ex,unit:opt.unit===undefined?'$':opt.unit,dp:opt.dp||0,tol:opt.tol,h:opt.h};}

/* ---------- pool & question access ---------- */
const LEVELS=[{n:1,name:'Лёгкие',en:'Easy',size:60},{n:2,name:'Средние',en:'Medium',size:60},{n:3,name:'Сложные',en:'Hard',size:60},{n:4,name:'Экзамен',en:'Exam',size:100}];
const _pools={};
function pool(tid,L){const key=tid+'|'+L;if(_pools[key])return _pools[key];const t=TMAP[tid];const size=LEVELS[L-1].size;
  // Base pool: the original content only (x unset), built exactly as before so saved progress keeps its meaning.
  const cons=t.con.filter(c=>!c.x&&c.lv.includes(String(L)));
  let tps=t.tpl.filter(x=>!x.x&&x.lv.includes(String(L)));
  if(!tps.length)tps=t.tpl.filter(x=>!x.x&&x.lv.includes(String(L===4?3:L+1)))
  const specs=[];cons.slice(0,size).forEach((c,i)=>specs.push({c,v:0}));
  let i=0;const wl=[];tps.forEach(tp=>{for(let k=0;k<tp.w;k++)wl.push(tp);});
  const cnt={};
  while(specs.length<size){if(wl.length){const tp=wl[i%wl.length];cnt[t.tpl.indexOf(tp)]=(cnt[t.tpl.indexOf(tp)]||0)+1;specs.push({t:tp,v:cnt[t.tpl.indexOf(tp)]});}else{specs.push({c:cons[i%cons.length],v:Math.floor(i/cons.length)});}i++;}
  const r=RNG('pool|'+key);const sh=r.shuffle(specs);
  // Extension (content added later, x = 1): appended after the base, so old ids keep pointing at the same questions.
  const ext=[];t.con.filter(c=>c.x&&c.lv.includes(String(L))).forEach(c=>ext.push({c,v:0}));
  t.tpl.filter(x=>x.x&&x.lv.includes(String(L))).forEach(tp=>{for(let k=1;k<=EXT_VARIANTS*tp.w;k++)ext.push({t:tp,v:k});});
  _pools[key]=sh.concat(RNG('pool2|'+key).shuffle(ext));return _pools[key];}
const EXT_VARIANTS=6;
let _ext=false;
/** Content registered between extStart() and extEnd() goes to the pool extension (see pool). */
function extStart(){_ext=true;}
function extEnd(){_ext=false;}
function hasDupOptions(q){if(q.k==='multi')return q.parts.some(hasDupOptions);if(!Array.isArray(q.o))return false;return new Set(q.o.map(o=>String(o).trim())).size!==q.o.length;}
const _qcache={};
function getQ(tid,L,i){const id=tid+'|'+L+'|'+i;if(_qcache[id])return _qcache[id];const sp=pool(tid,L)[i];let q=null;
  for(let attempt=0;attempt<8&&!q;attempt++){const r=RNG(id+'#'+attempt+'#'+sp.v);
    if(sp.c){const c=sp.c;q={k:c.k,q:c.q,o:c.o?c.o.slice():c.o,a:Array.isArray(c.a)?c.a.slice():c.a,ex:c.ex,h:c.h,fixed:c.fixed};if(c.k==='sql')Object.assign(q,{sol:c.sol,chk:c.chk,must:c.must});}
    else{try{q=sp.t.fn(r,L);}catch(e){q=null;if(typeof console!=='undefined')console.error('tpl err',id,e);}}
    if(q&&hasDupOptions(q))q=null; // e.g. change == closing balance makes two distractors identical: regenerate
    if(q)q=finalize(q,r);}
  if(!q)q={k:'mcq',q:'Ошибка генерации вопроса',o:['OK','—'],a:0,ex:''};
  q.id=id;q.tid=tid;q.L=L;q.i=i;_qcache[id]=q;return q;}
function finalize(q,r){
  if(q.k==='mcq'&&!q.fixed){const idx=r.shuffle(q.o.map((_,i)=>i));q.o=idx.map(i=>q.o[i]);q.a=idx.indexOf(q.a);}
  if(q.k==='mr'&&!q.fixed){const idx=r.shuffle(q.o.map((_,i)=>i));q.o=idx.map(i=>q.o[i]);q.a=q.a.map(a=>idx.indexOf(a)).sort((x,y)=>x-y);}
  if(q.k==='multi'){q.parts=q.parts.map(p=>finalize(p,r));q.marks=q.parts.reduce((s,p)=>s+(p.m||2),0);}
  return q;}
function parseNum(s){if(s===null||s===undefined)return NaN;s=String(s).trim().replace(/\s/g,'');if(/^[-−(]?\$?\d*,\d{1,2}\)?%?$/.test(s))s=s.replace(',','.');s=s.replace(/\$|,|%|:1$/g,'').replace(/^\((.*)\)$/,'-$1').replace('−','-');if(s==='')return NaN;return Number(s);}
function checkPart(q,resp){if(resp===undefined||resp===null)return false;
  if(q.k==='mcq')return resp===q.a;
  if(q.k==='mr'){if(!Array.isArray(resp))return false;const a=resp.slice().sort((x,y)=>x-y);return a.length===q.a.length&&a.every((v,i)=>v===q.a[i]);}
  if(q.k==='sql')return !!(resp&&resp.ok); // SQL task: the app runs both queries and passes {ok}
  if(q.k==='num'){const v=parseNum(resp);if(isNaN(v))return false;const tol=q.tol!==undefined?q.tol:(q.dp?0.51*Math.pow(10,-q.dp):0.5);return Math.abs(v-q.a)<=tol+1e-9;}
  return false;}
function scoreQ(q,resp){ // returns {ok, got, max}
  if(q.k==='multi'){let got=0;q.parts.forEach((p,i)=>{if(checkPart(p,resp&&resp[i]))got+=(p.m||2);});return {ok:got===q.marks,got,max:q.marks};}
  const ok=checkPart(q,resp);return {ok,got:ok?2:0,max:2};}
function ansText(q){if(q.k==='mcq')return q.o[q.a];if(q.k==='mr')return q.a.map(i=>q.o[i]).join('; ');if(q.k==='sql')return q.sol;if(q.k==='num')return (q.unit==='$'?M(q.a):N(q.a,q.dp)+(q.unit?' '+q.unit:''));return '';}
function plural(n,a,b,c){n=Math.abs(n)%100;const n1=n%10;if(n>10&&n<20)return c;if(n1>1&&n1<5)return b;if(n1===1)return a;return c;}
function YRS(n){return n+' '+plural(n,'год','года','лет');}


export { extStart, extEnd, hasDupOptions, hashStr, mulberry32, RNG, N, DP, M, Mb, P, r2, r1, MONTHS, MON_G, MON_EN, dt, JE, TBL, CALC, TA, B, TOPICS, TMAP, topic, theory, thint, tpl, con, conMR, conTF, bank, numOpts, mcqNum, numQ, LEVELS, _pools, pool, _qcache, getQ, finalize, parseNum, checkPart, scoreQ, ansText, plural, YRS };
