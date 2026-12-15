/* ===== 計算単元の途中式：数・式の部品（有理数、多項式、問題文の読み取り、表示） ===== */
const KS=(function(){
'use strict';
/* ---------- 有理数 ---------- */
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
class Q{
 constructor(n,d=1){if(d===0)throw new Error('0で割る');if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;this.n=n/g;this.d=d/g;if(!Number.isSafeInteger(this.n)||!Number.isSafeInteger(this.d))throw new Error('数が大きすぎる')}
 add(o){return new Q(this.n*o.d+o.n*this.d,this.d*o.d)}
 sub(o){return this.add(o.neg())}
 mul(o){return new Q(this.n*o.n,this.d*o.d)}
 div(o){return new Q(this.n*o.d,this.d*o.n)}
 neg(){return new Q(-this.n,this.d)}
 abs(){return new Q(Math.abs(this.n),this.d)}
 isZero(){return this.n===0}
 isInt(){return this.d===1}
 eq(o){return this.n===o.n&&this.d===o.d}
 sgn(){return Math.sign(this.n)}
 get v(){return this.n/this.d}
}
const q=(n,d)=>new Q(n,d===undefined?1:d);
const ONE=q(1),ZERO=q(0);
function qDec(s){const [a,b='']=String(s).split('.');return q(Number(a+b),10**b.length)}
const isDecimalable=x=>{let d=x.d;while(d%2===0)d/=2;while(d%5===0)d/=5;return d===1};

/* ---------- 単項式・多項式（√も扱う） ---------- */
function sqf(n){let k=1,r=n;for(let p=2;p*p<=r;p++){while(r%(p*p)===0){r/=p*p;k*=p}}return [k,r]}
function mkey(m){return Object.keys(m.v).filter(k=>m.v[k]).sort().map(k=>k+'^'+m.v[k]).join('')+'|'+m.r}
function mmul(a,b){const v={...a.v};for(const k in b.v){v[k]=(v[k]||0)+b.v[k];if(!v[k])delete v[k]}const [k,r]=sqf(a.r*b.r);return {c:a.c.mul(b.c).mul(q(k)),v,r}}
class P{
 constructor(ms){this.t=new Map();for(const m of ms||[])this.addm(m)}
 addm(m){if(m.c.isZero())return this;const k=mkey(m),o=this.t.get(k);if(o){const c=o.c.add(m.c);if(c.isZero())this.t.delete(k);else this.t.set(k,{c,v:o.v,r:o.r})}else this.t.set(k,{c:m.c,v:{...m.v},r:m.r});return this}
 static c(x){return new P([{c:x instanceof Q?x:q(x),v:{},r:1}])}
 static x(n){return new P([{c:ONE,v:{[n]:1},r:1}])}
 static sqrt(x){x=x instanceof Q?x:q(x);if(x.sgn()<0)throw new Error('負の数の√');if(x.isZero())return new P();const [k,r]=sqf(x.n*x.d);return new P([{c:q(k,x.d),v:{},r}])}
 ms(){return [...this.t.values()]}
 add(o){const p=new P(this.ms());for(const m of o.ms())p.addm(m);return p}
 neg(){return new P(this.ms().map(m=>({...m,c:m.c.neg()})))}
 sub(o){return this.add(o.neg())}
 mul(o){const p=new P();for(const a of this.ms())for(const b of o.ms())p.addm(mmul(a,b));return p}
 scale(x){return this.mul(P.c(x))}
 div(o){const t=o.ms();if(t.length!==1)throw new Error('多項式で割る');const m=t[0];const inv={c:ONE.div(m.c).div(q(m.r)),v:{},r:m.r};for(const k in m.v)inv.v[k]=-m.v[k];return this.mul(new P([inv]))}
 pow(n){let p=P.c(1);for(let i=0;i<n;i++)p=p.mul(this);return p}
 isZero(){return this.t.size===0}
 eq(o){return this.sub(o).isZero()}
 isConst(){return this.ms().every(m=>!Object.keys(m.v).length&&m.r===1)}
 cv(){if(this.isZero())return ZERO;if(!this.isConst())throw new Error('定数でない');return this.ms()[0].c}
 vars(){const s=new Set();for(const m of this.ms())for(const k in m.v)s.add(k);return [...s].sort()}
 deg(v){let d=0;for(const m of this.ms())d=Math.max(d,m.v[v]||0);return d}
 coef(v,e){const p=new P();for(const m of this.ms())if((m.v[v]||0)===e){const w={...m.v};delete w[v];p.addm({c:m.c,v:w,r:m.r})}return p}
 negExp(){return this.ms().some(m=>Object.values(m.v).some(e=>e<0))}
 hasSurd(){return this.ms().some(m=>m.r>1)}
 subst(v,val){let out=new P();for(const m of this.ms()){const w={...m.v};const e=w[v]||0;delete w[v];const t=new P([{c:m.c,v:w,r:m.r}]);out=out.add(e>=0?t.mul(val.pow(e)):t.div(val.pow(-e)))}return out}
 denLcm(){return this.ms().reduce((a,m)=>lcm(a,m.c.d),1)}
 numGcd(){return this.ms().reduce((a,m)=>gcd(a,m.c.n),0)}
}

/* ---------- 表示 ---------- */
const MINUS='−';
const FR=(t,b)=>'<span class="frac"><span class="top">'+t+'</span><span class="bottom">'+b+'</span></span>';
const SUP=e=>'<sup class="power">'+e+'</sup>';
const VORDER=['S','a','b','c','h','x','y'];
const vrank=k=>{const i=VORDER.indexOf(k);return i<0?50:i};
function qAbsHtml(x,dec){x=x.abs();if(x.isInt())return String(x.n);if(dec&&isDecimalable(x))return decStr(x);return FR(x.n,x.d)}
function decStr(x){let s=(x.n/x.d).toFixed(10);s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('-',MINUS)}
function qHtml(x,dec){return (x.sgn()<0?MINUS:'')+qAbsHtml(x,dec)}
function varsHtml(v){return Object.keys(v).filter(k=>v[k]).sort((a,b)=>vrank(a)-vrank(b)).map(k=>k+(v[k]===1?'':SUP(v[k]))).join('')}
function monoAbs(m,dec){const vs=varsHtml(m.v),rt=m.r>1?'√'+m.r:'';const c=m.c.abs();if(!vs&&!rt)return qAbsHtml(c,dec);if(c.eq(ONE))return vs+rt;return qAbsHtml(c,dec)+vs+rt}
function mdeg(m){return Object.values(m.v).reduce((a,b)=>a+b,0)}
function sortMs(ms){
 return ms.slice().sort((a,b)=>{
  const da=mdeg(a),db=mdeg(b);
  if(!da&&!db){if((a.r>1)!==(b.r>1))return a.r>1?1:-1;return a.r-b.r}
  if(da!==db)return db-da;
  const ka=Object.keys(a.v).sort((x,y)=>vrank(x)-vrank(y)),kb=Object.keys(b.v).sort((x,y)=>vrank(x)-vrank(y));
  for(let i=0;i<Math.max(ka.length,kb.length);i++){const x=ka[i],y=kb[i];if(x!==y){if(x===undefined)return 1;if(y===undefined)return -1;return vrank(x)-vrank(y)}const e=(b.v[x]||0)-(a.v[x]||0);if(e)return e}
  return a.r-b.r});
}
function ph(p,o={}){
 const ms=o.keep?p.ms():sortMs(p.ms());if(!ms.length)return '0';
 return ms.map((m,i)=>{const s=m.c.sgn()<0;const body=monoAbs(m,o.dec);return i===0?(s?MINUS:'')+body:(s?' '+MINUS+' ':' + ')+body}).join('');
}
/* 項の並び（まだまとめない式）を表示 */
function termsHtml(list,dec){if(!list.length)return '0';return list.map((m,i)=>{const s=m.c.sgn()<0,b=monoAbs(m,dec);return i===0?(s?MINUS:'')+b:(s?' '+MINUS+' ':' + ')+b}).join('')}
const isSingleTerm=p=>p.ms().length<=1;
function phPar(p,o){const h=ph(p,o);return p.ms().length>1?'('+h+')':(p.ms().length===1&&p.ms()[0].c.sgn()<0?'('+h+')':h)}
/* 多項式を分数の形で（分母をまとめて）表示 */
function phFrac(p,o={}){const L=p.denLcm();if(L===1)return ph(p,o);const top=p.scale(q(L));const g=top.numGcd();if(top.ms().length===1){return ph(p,o)}
 // 分子の符号：先頭がマイナスなら外に出す
 const ms=sortMs(top.ms());if(o.pullSign&&ms[0].c.sgn()<0)return MINUS+FR(ph(top.neg(),o),L);return FR(ph(top,o),L)}

/* ---------- 問題文（HTML）の読み取り ---------- */
function tokenize(html){
 const out=[];const stack=[];let i=0;
 const re=/<(\/?)(\w+)([^>]*)>/g;let m,last=0;
 const text=s=>{
  if(stack.includes('brace'))return;
  s=s.replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
  const r=/(\d+(?:\.\d+)?)|([a-zA-Z])|(\s+)|(.)/g;let t;
  while((t=r.exec(s))){if(t[1])out.push({t:'num',s:t[1]});else if(t[2])out.push({t:'var',s:t[2]});else if(t[3]);else out.push({t:'sym',s:t[4]==='-'?'−':t[4]==='（'?'(':t[4]==='）'?')':t[4]==='，'?',':t[4]==='：'?':':t[4]})}
 };
 while((m=re.exec(html))){
  text(html.slice(last,m.index));last=re.lastIndex;
  const close=!!m[1],tag=m[2],cls=(/class="([^"]*)"/.exec(m[3])||[])[1]||'';
  if(!close){
   const kind=tag==='span'&&cls==='frac'?'frac':tag==='span'&&cls==='top'?'top':tag==='span'&&cls==='bottom'?'bottom':tag==='sup'?'sup':tag==='div'&&cls==='brace'?'brace':tag==='div'&&cls==='eqs'?'eqs':tag==='div'&&!cls&&stack[stack.length-1]==='eqs'?'eqline':tag==='br'?'br':'other';
   if(kind==='br'){out.push({t:'sep'});continue}
   stack.push(kind);
   if(kind==='frac')out.push({t:'FO'});else if(kind==='sup')out.push({t:'PO'});
  }else{
   const kind=stack.pop();
   if(kind==='top')out.push({t:'FM'});else if(kind==='frac')out.push({t:'FC'});else if(kind==='sup')out.push({t:'PC'});else if(kind==='eqline')out.push({t:'sep'});
  }
 }
 text(html.slice(last));
 return out;
}
const isSym=(t,s)=>t&&t.t==='sym'&&(s===undefined||(Array.isArray(s)?s.includes(t.s):t.s===s));
function split(toks,syms){const parts=[[]];let d=0;for(const t of toks){if(t.t==='FO'||t.t==='PO'||isSym(t,['(','{']))d++;if(t.t==='FC'||t.t==='PC'||isSym(t,[')','}']))d--;if(d===0&&(isSym(t,syms)||(syms.includes('sep')&&t.t==='sep'))){parts.push([]);continue}parts[parts.length-1].push(t)}return parts.filter(p=>p.length)}

function parse(toks){
 let i=0;const peek=()=>toks[i],next=()=>toks[i++];
 const startsPrimary=t=>t&&(t.t==='num'||t.t==='var'||t.t==='FO'||isSym(t,['(','{','√']));
 function expr(){
  const terms=[];let s=1;
  if(isSym(peek(),['+','−'])){s=next().s==='−'?-1:1}
  terms.push({s,x:term()});
  while(isSym(peek(),['+','−'])){s=next().s==='−'?-1:1;terms.push({s,x:term()})}
  return terms.length===1&&terms[0].s===1?terms[0].x:{t:'add',terms};
 }
 function term(){
  const fs=[{op:'',x:factor()}];
  for(;;){const t=peek();
   if(isSym(t,['×','÷'])){next();fs.push({op:t.s,x:factor()})}
   else if(startsPrimary(t)){fs.push({op:'·',x:power()})}
   else break}
  return fs.length===1?fs[0].x:{t:'mul',fs};
 }
 function factor(){if(isSym(peek(),'−')){next();return {t:'neg',x:factor()}}if(isSym(peek(),'+')){next();return factor()}return power()}
 function power(){let b=primary();while(peek()&&peek().t==='PO'){next();const e=expr();if(!peek()||peek().t!=='PC')throw new Error('指数');next();b={t:'pow',b,e}}return b}
 function primary(){
  const t=next();if(!t)throw new Error('式が途中で終わる');
  if(t.t==='num')return {t:'num',v:t.s.includes('.')?qDec(t.s):q(Number(t.s)),dec:t.s.includes('.'),raw:t.s};
  if(t.t==='var')return {t:'var',n:t.s};
  if(isSym(t,['(','{'])){const x=expr();const c=next();if(!isSym(c,[')','}']))throw new Error('かっこ');return {t:'par',x,br:t.s==='{'}}
  if(isSym(t,'√')){const x=primary();return {t:'sqrt',x}}
  if(t.t==='FO'){const n=expr();if(!peek()||peek().t!=='FM')throw new Error('分数');next();const d=expr();if(!peek()||peek().t!=='FC')throw new Error('分数');next();return {t:'frac',n,d}}
  throw new Error('読めない記号 '+(t.s||t.t));
 }
 const x=expr();if(i<toks.length)throw new Error('読み残し '+(toks[i].s||toks[i].t));return x;
}
const parseHtml=h=>parse(tokenize(h));

/* AST → 多項式 */
function val(x){
 switch(x.t){
  case 'num':return P.c(x.v);
  case 'var':return P.x(x.n);
  case 'add':return x.terms.reduce((p,t)=>t.s<0?p.sub(val(t.x)):p.add(val(t.x)),new P());
  case 'mul':return x.fs.reduce((p,f,i)=>i===0?val(f.x):f.op==='÷'?p.div(val(f.x)):p.mul(val(f.x)),null);
  case 'neg':return val(x.x).neg();
  case 'par':return val(x.x);
  case 'pow':{const e=val(x.e).cv();if(!e.isInt()||e.n<0||e.n>12)throw new Error('指数');return val(x.b).pow(e.n)}
  case 'sqrt':return P.sqrt(val(x.x).cv());
  case 'frac':return val(x.n).div(val(x.d));
 }
 throw new Error('?'+x.t);
}
const hasDec=x=>JSON.stringify(x).includes('"dec":true');

/* AST の表示（式の形をそのまま見せる） */
function ah(x,ctx='',o={}){
 const wrap=s=>'('+s+')';
 switch(x.t){
  case 'num':{const s=qHtml(x.v,o.dec||x.dec);return x.v.sgn()<0&&ctx==='in'?wrap(s):s}
  case 'var':return x.n;
  case 'add':{const s=x.terms.map((t,i)=>{const b=ah(t.x,'term',o);return i===0?(t.s<0?MINUS+b:b):(t.s<0?' '+MINUS+' ':' + ')+b}).join('');return ctx==='in'||ctx==='pow'||ctx==='neg'||(ctx==='mulf'&&x.terms.length>1)||(ctx==='mulf'&&x.terms[0].s<0)?wrap(s):s}
  case 'mul':{const s=x.fs.map((f,i)=>{const b=ah(f.x,i===0?'mul0':'mulf',o);return i===0?b:f.op==='·'?b:' '+f.op+' '+b}).join('');return ctx==='pow'||ctx==='neg'?wrap(s):s}
  case 'neg':{const s=MINUS+ah(x.x,'neg',o);return ctx==='mulf'||ctx==='in'||ctx==='pow'?wrap(s):s}
  case 'par':return (x.br?'{':'(')+ah(x.x,'',o)+(x.br?'}':')');
  case 'pow':{const b=ah(x.b,'pow',o);return b+SUP(ah(x.e,'',o))}
  case 'sqrt':return '√'+(x.x.t==='num'?ah(x.x,'',o):x.x.t==='frac'?'('+ah(x.x,'',o)+')':wrap(ah(x.x,'',o)));
  case 'frac':return FR(ah(x.n,'',o),ah(x.d,'',o));
 }
 return '?';
}
/* ctx 'mulf' の数：負なら（）。'mul0' は先頭なのでそのまま */
const _ah=ah;
ah=function(x,ctx,o){if(x.t==='num'&&x.v.sgn()<0&&(ctx==='mulf'||ctx==='pow'||ctx==='neg'))return '('+qHtml(x.v,(o&&o.dec)||x.dec)+')';return _ah(x,ctx,o)};

/* 答え（HTML）→ 値の一覧（± や「,」で分ける） */
function answerVals(html){
 let h=html.replace(/<span class="given-condition">|<\/span>(?=[^<]*$)/g,m=>m.startsWith('<span class="g')?'':m);
 const pm=h.includes('±');const range=h.includes('≦');
 const variants=pm?[h.replace(/±/g,'+'),h.replace(/±/g,'−')]:[h];
 const out=[];
 for(const v of variants){
  let toks=tokenize(v);
  if(isSym(toks[0],'(')&&isSym(toks[toks.length-1],')')&&split(toks.slice(1,-1),[',']).length===2)toks=toks.slice(1,-1);
  for(const seg of split(toks,[',','≦'])){
   let s=seg;const eqs=split(s,['=']);if(eqs.length>1)s=eqs[eqs.length-1];
   if(range&&s.length===1&&s[0].t==='var')continue;
   if(s.length&&isSym(s[0],'+'))s=s.slice(1);
   out.push(val(parse(s)));
  }
 }
 if(!pm)return out;
 const uniq=[];for(const p of out)if(!uniq.some(u=>u.eq(p)))uniq.push(p);
 return uniq;
}
function sameVals(a,b){if(a.length!==b.length)return false;const used=new Set();for(const x of a){const j=b.findIndex((y,k)=>!used.has(k)&&x.eq(y));if(j<0)return false;used.add(j)}return true}

return {gcd,lcm,Q,q,ONE,ZERO,qDec,isDecimalable,P,sqf,MINUS,FR,SUP,qHtml,qAbsHtml,ph,phPar,phFrac,termsHtml,sortMs,monoAbs,tokenize,split,parse,parseHtml,val,ah,hasDec,answerVals,sameVals,isSym,decStr};
})();
if(typeof module!=='undefined')module.exports=KS;
