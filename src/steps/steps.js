/* ===== 計算単元の途中式づくり（KSteps.solve） =====
   返り値 {ok, lines:[{k,h}], vals}
   k: 'expr'（もとの式と同じ値の式）, 'eq'（解を代入すると成り立つ等式）, 'note'（ことばの説明）
   ok は、途中式の検算がすべて通り、最後の値が問題の答えと一致したときだけ true */
const KSteps=(function(){
'use strict';
const K=(typeof KS!=='undefined')?KS:require('./steps-core.js');
const {q,Q,P,ONE,ZERO,gcd,lcm,FR,SUP,MINUS,qHtml,ph,phPar,parseHtml,val,ah,answerVals,sameVals,tokenize,split,parse,isSym,sortMs,termsHtml,monoAbs}=K;
const E=h=>({k:'expr',h}),EQ=h=>({k:'eq',h}),N=h=>({k:'note',h});
const num=(x)=>({t:'num',v:x instanceof Q?x:q(x)});
const isNumNode=x=>{try{return val(x).isConst()&&!/"t":"var"/.test(JSON.stringify(x))}catch(e){return false}};
const cHtml=(x,dec)=>qHtml(x,dec);
const parC=(x,dec)=>x.sgn()<0?'('+qHtml(x,dec)+')':qHtml(x,dec);
const toksOf=h=>tokenize(h);
const nodeOf=toks=>parse(toks);

/* ===== 数の計算を1段ずつ ===== */
function clone(x){return JSON.parse(JSON.stringify(x),(k,v)=>v&&typeof v==='object'&&'n' in v&&'d' in v&&Object.keys(v).length===2?q(v.n,v.d):v)}
const isAtom=x=>x.t==='num'||(x.t==='frac'&&x.n.t==='num'&&x.d.t==='num')||(x.t==='neg'&&isAtom(x.x))||(x.t==='par'&&isAtom(x.x));
function atomVal(x){return val(x).cv()}
function mkNum(v,dec){return {t:'num',v,dec}}
function wrapNeg(v,dec){return v.sgn()<0?{t:'par',x:mkNum(v,dec)}:mkNum(v,dec)}
/* 1回分の計算：累乗 → かっこの中 → 乗除 → 加減 */
function hasPow(x){if(!x||typeof x!=='object')return false;if(x.t==='pow'&&isNumNode(x))return true;if(x.t==='sqrt'&&isNumNode(x))return true;return Object.values(x).some(v=>Array.isArray(v)?v.some(e=>hasPow(e.x||e)):typeof v==='object'&&hasPow(v))}
function doPow(x,dec){
 if(!x||typeof x!=='object')return x;
 if((x.t==='pow'||x.t==='sqrt')&&isNumNode(x)){const v=atomVal(x);return wrapNeg(v,dec)}
 const y={...x};
 for(const k in y){if(Array.isArray(y[k]))y[k]=y[k].map(e=>e&&e.x?{...e,x:doPow(e.x,dec)}:e);else if(y[k]&&typeof y[k]==='object'&&y[k].t)y[k]=doPow(y[k],dec)}
 return y;
}
function opsIn(x){if(!x||typeof x!=='object')return 0;let n=(x.t==='add'||x.t==='mul')?1:0;for(const k in x){const v=x[k];if(Array.isArray(v))v.forEach(e=>n+=opsIn(e.x||e));else if(v&&typeof v==='object'&&v.t)n+=opsIn(v)}return n}
/* かっこの中に計算が残っていたら、いちばん内側を1段進める */
function innerPar(x,dec){
 if(!x||typeof x!=='object')return [x,false];
 if(x.t==='par'&&opsIn(x.x)>0){
  const [y,ch]=innerPar(x.x,dec);if(ch)return [{...x,x:y},true];
  const r=stepFlat(x.x,dec);return [r.t==='num'?wrapNeg(r.v,dec):{...x,x:r},true];
 }
 const y={...x};let changed=false;
 for(const k in y){
  if(Array.isArray(y[k])){y[k]=y[k].map(e=>{const node=e.x||e;const [z,ch]=innerPar(node,dec);if(ch)changed=true;return e.x?{...e,x:z}:z})}
  else if(y[k]&&typeof y[k]==='object'&&y[k].t){const [z,ch]=innerPar(y[k],dec);if(ch)changed=true;y[k]=z}
 }
 return [y,changed];
}
/* かっこのない式を1段：乗除をまとめて計算、なければ加減 */
function stepFlat(x,dec){
 if(x.t==='mul'){return mkNum(val(x).cv(),dec)}
 if(x.t==='add'){
  if(x.terms.some(t=>t.x.t==='mul'))return {...x,terms:x.terms.map(foldMul(dec))};
  return mkNum(val(x).cv(),dec);
 }
 if(x.t==='neg')return mkNum(val(x).cv(),dec);
 return mkNum(val(x).cv(),dec);
}
/* 数の式を、ことばを使わず等号でつないでいく */
function arith(x,dec,maxLines=8){
 const lines=[];let cur=x;const seen=new Set([ahs(x,dec)]);
 const pw=powExpand(x,dec);if(pw)lines.push(E(pw));
 const push=n=>{const h=ahs(n,dec);if(!seen.has(h)){seen.add(h);lines.push(E(h))}};
 for(let g=0;g<maxLines;g++){
  if(cur.t==='num'||isAtom(cur)&&cur.t!=='par'&&!cur._done)break;
  let nx;
  if(hasPow(cur))nx=doPow(cur,dec);
  else{const [y,ch]=innerPar(cur,dec);if(ch)nx=y;else nx=flatTop(cur,dec)}
  if(!nx)break;
  // 余分な (数) を外す
  nx=unpar(nx);if(nx.t==='par'&&nx.x.t==='num')nx=nx.x;
  push(nx);cur=nx;
  if(cur.t==='num')break;
 }
 return {lines,last:cur};
}
/* (−3)³ → (−3) × (−3) × (−3)、 −5³ → −(5 × 5 × 5) */
function powExpand(x,dec){
 let neg=false,y=x;if(y.t==='add'&&y.terms.length===1&&y.terms[0].s<0){neg=true;y=y.terms[0].x}if(y.t==='neg'){neg=!neg;y=y.x}
 if(y.t!=='pow'||!isNumNode(y.b))return null;const e=val(y.e).cv();if(!e.isInt()||e.n<2||e.n>4)return null;
 const b=ahs1(y.b,dec,'f');const body=Array(e.n).fill(b).join(' × ');return neg?MINUS+'('+body+')':body;
}
function unpar(x){if(x.t==='par'&&x.x.t==='num'&&x.x.v.sgn()>=0)return x.x;if(x.t==='par'&&x.x.t==='par')return unpar(x.x);return x}
/* いちばん外側の式を1段 */
function flatTop(x,dec){
 if(x.t==='mul'){
  // ÷分数 → ×逆数
  if(x.fs.some((f,i)=>i>0&&f.op==='÷'&&isFracNode(f.x))){return {...x,fs:x.fs.map((f,i)=>i>0&&f.op==='÷'&&isFracNode(f.x)?{op:'×',x:recip(f.x)}:f)}}
  // 3つ以上の乗除：÷整数 も ×逆数 に直す
  if(x.fs.length>=3&&x.fs.some((f,i)=>i>0&&f.op==='÷')&&x.fs.every(f=>isAtom(f.x))){return {...x,fs:x.fs.map((f,i)=>i>0&&f.op==='÷'?{op:'×',x:recip(f.x)}:f)}}
  // (−2) ÷ 8 のように答えが分数になる割り算も ×逆数 に直す
  if(!dec&&x.fs.length===2&&x.fs[1].op==='÷'&&x.fs.every(f=>isAtom(f.x))&&!val(x).cv().isInt()){return {...x,fs:[x.fs[0],{op:'×',x:recip(x.fs[1].x)}]}}
  // 負の数が3つ以上：先に符号
  const negs=x.fs.filter(f=>atomVal(f.x).sgn()<0).length;
  if(x.fs.length>=3&&negs>=1&&x.fs.every(f=>isAtom(f.x))&&!x._signed){
   const abs={t:'mul',fs:x.fs.map(f=>({op:f.op,x:mkNum(atomVal(f.x).abs(),dec)})),_signed:true};
   if(negs%2===1)return {t:'neg',x:{t:'par',x:abs},_signed:true};
   return abs;
  }
  return mkNum(val(x).cv(),dec);
 }
 if(x.t==='neg'&&x._signed){return mkNum(val(x).cv(),dec)}
 if(x.t==='add'){
  // 項の中の ÷分数 → ×逆数
  if(x.terms.some(t=>t.x.t==='mul'&&t.x.fs.some((f,i)=>i>0&&f.op==='÷'&&isFracNode(f.x))))return {...x,terms:x.terms.map(t=>t.x.t==='mul'?{...t,x:{...t.x,fs:t.x.fs.map((f,i)=>i>0&&f.op==='÷'&&isFracNode(f.x)?{op:'×',x:recip(f.x)}:f)}}:t)};
  if(x.terms.some(t=>t.x.t==='mul'||t.x.t==='neg'&&t.x.x.t==='par'))return {...x,terms:x.terms.map(foldMul(dec))};
  // （−3） などのかっこをはずす
  if(x.terms.some((t,i)=>t.x.t==='par'&&isAtom(t.x)||i>0&&t.x.t==='num'&&t.x.v.sgn()<0)){
   return {...x,terms:x.terms.map(t=>{if(t.x.t==='par'&&isAtom(t.x)||t.x.t==='num'&&t.x.v.sgn()<0){const v=atomVal(t.x);return v.sgn()<0?{s:-t.s,x:mkNum(v.abs(),dec)}:{s:t.s,x:mkNum(v,dec)}}return t})};
  }
  // 分母がちがう分数：通分
  const vs=x.terms.map(t=>atomVal(t.x));
  const dens=vs.map(v=>v.d);const L=dens.reduce(lcm,1);
  if(L>1&&!dec&&x.terms.length>=2&&!x._common&&(dens.some(d=>d!==L)||x.terms.every(t=>isFracNode(t.x)))){
   const top={t:'add',terms:x.terms.map((t,i)=>({s:t.s*(vs[i].sgn()<0?-1:1),x:mkNum(vs[i].abs().mul(q(L)),false)}))};
   return {t:'frac',n:top,d:mkNum(q(L)),_common:true};
  }
  return mkNum(val(x).cv(),dec);
 }
 if(x.t==='frac'&&x._common){const top=val(x.n).cv();return {t:'frac',n:mkNum(top),d:x.d,_c2:true,_done:true}}
 if(x.t==='frac'||x.t==='neg'||x.t==='par'){return mkNum(val(x).cv(),dec)}
 return mkNum(val(x).cv(),dec);
}
const foldMul=dec=>(t,i)=>{if(t.x.t!=='mul')return t;const v=val(t.x).cv();return i===0?{s:1,x:mkNum(v.mul(q(t.s)),dec)}:{s:t.s,x:mkNum(v,dec)}};
const isFracNode=x=>x.t==='frac'||(x.t==='par'&&isFracNode(x.x))||(x.t==='neg'&&isFracNode(x.x));
function recip(x){const v=atomVal(x);return wrapNeg(ONE.div(v))}
/* 表示（負の数を足すときは（）をつける） */
function ahs(x,dec){
 if(x.t==='frac'&&x._done){const t=val(x.n).cv(),d=val(x.d).cv();const r=t.div(d);if(r.isInt()||t.abs().n===r.abs().n)return qHtml(r);return (t.sgn()<0?MINUS:'')+FR(String(t.abs().n),String(d.n))}
 if(x.t==='add'){
  return x.terms.map((t,i)=>{let b=ahs1(t.x,dec,'term');if(i>0&&(t.x.t==='num'&&t.x.v.sgn()<0))b='('+b+')';return i===0?(t.s<0?MINUS+b:b):(t.s<0?' '+MINUS+' ':' + ')+b}).join('');
 }
 return ahs1(x,dec,'');
}
function ahs1(x,dec,ctx){
 if(x.t==='add')return (ctx==='term'||ctx===''?'':'')+(ctx===''?ahs(x,dec):'('+ahs(x,dec)+')');
 if(x.t==='par')return (x.br?'{':'(')+ahs(x.x,dec)+(x.br?'}':')');
 if(x.t==='mul')return x.fs.map((f,i)=>{let b=ahs1(f.x,dec,'f');if(i>0&&f.x.t==='num'&&f.x.v.sgn()<0)b='('+b+')';if(i>0&&f.x.t==='neg')b='('+b+')';return i===0?b:(f.op==='·'?'':' '+f.op+' ')+b}).join('');
 if(x.t==='neg')return MINUS+ahs1(x.x,dec,'f');
 if(x.t==='frac')return FR(ahs(x.n,dec),ahs(x.d,dec));
 return ah(x,'',{dec});
}

/* ===== 多項式の行 ===== */
/* 和の形（add ノード）を、かっこをはずした項の並びにする（まだまとめない） */
function termList(x,sign=1){
 // 返り値：単項式の配列（係数つき）
 if(x.t==='add'){let out=[];for(const t of x.terms)out=out.concat(termList(t.x,sign*t.s));return out}
 if(x.t==='par')return termList(x.x,sign);
 if(x.t==='neg')return termList(x.x,-sign);
 if(x.t==='mul'){
  // 数×(多項式) は分配
  const p=val(x);if(isSingle(p))return p.scale(q(sign)).ms();
  // 係数×(…)
  const f0=x.fs[0],rest=x.fs.slice(1);
  if(x.fs.length===2&&x.fs[1].op!=='÷'){const a=val(x.fs[0].x),b=val(x.fs[1].x);if(isSingle(a)){let out=[];for(const m of b.ms())out=out.concat(new P([m]).mul(a).scale(q(sign)).ms());return out}if(isSingle(b)){let out=[];for(const m of a.ms())out=out.concat(new P([m]).mul(b).scale(q(sign)).ms());return out}}
  if(x.fs.length===2&&x.fs[1].op==='÷'){const a=val(x.fs[0].x),b=val(x.fs[1].x);if(isSingle(b)){let out=[];for(const m of a.ms())out=out.concat(new P([m]).div(b).scale(q(sign)).ms());return out}}
  return p.scale(q(sign)).ms();
 }
 return val(x).scale(q(sign)).ms();
}
const isSingle=p=>p.ms().length<=1;
/* 同類項をとなりに並べる */
function groupLike(list){const keys=[];const by={};for(const m of list){const k=Object.keys(m.v).sort().map(v=>v+m.v[v]).join('')+'|'+m.r;if(!by[k]){by[k]=[];keys.push(k)}by[k].push(m)}
 const deg=m=>Object.values(m.v).reduce((a,b)=>a+b,0);keys.sort((a,b)=>deg(by[b][0])-deg(by[a][0]));return keys.flatMap(k=>by[k])}
function sumList(list){return list.reduce((p,m)=>p.addm({...m,v:{...m.v}}),new P())}
/* 式の簡単化：かっこをはずす → 同類項を集める → まとめる */
function simplifyLines(x,dec){
 const lines=[];const seen=new Set();const push=h=>{if(!seen.has(h)){seen.add(h);lines.push(E(h))}};
 seen.add(ah(x,'',{dec}));
 const list=termList(x);
 push(termsHtml(list,dec));
 const g=groupLike(list);
 if(g.length>2)push(termsHtml(g,dec));
 const res=sumList(list);
 push(ph(res,{dec}));
 return {lines,res};
}

/* ===== 等式 ===== */
function sides(h){const parts=split(toksOf(h),['=']);if(parts.length!==2)throw new Error('等式でない');return parts.map(nodeOf)}
function eqLine(L,R,dec){return EQ(L+' = '+R)}
/* 1次方程式 L=R（x）を解く行。 lp, rp は多項式 */
function solveLinear(lp,rp,v='x',lines,dec){
 const lx=lp.coef(v,1),rx=rp.coef(v,1),lc=lp.coef(v,0),rc=rp.coef(v,0);
 // 移項：x の項を左、数を右
 const left=[...lp.ms().filter(m=>m.v[v]),...rp.ms().filter(m=>m.v[v]).map(m=>({...m,c:m.c.neg()}))];
 const right=[...rp.ms().filter(m=>!m.v[v]),...lp.ms().filter(m=>!m.v[v]).map(m=>({...m,c:m.c.neg()}))];
 const a=lx.sub(rx).cv(),b=rc.sub(lc);
 const moved=!(lp.ms().every(m=>m.v[v])&&rp.ms().every(m=>!m.v[v]));
 if(moved)lines.push(EQ(termsHtml(left,dec)+' = '+(right.length?termsHtml(right,dec):'0')));
 const bP=b;const bv=bP.isZero()?ZERO:bP.cv();
 const ax=ph(P.x(v).scale(a),{dec});
 if(moved&&(left.length>1||right.length>1))lines.push(EQ(ax+' = '+qHtml(bv,dec)));
 const sol=bv.div(a);
 /* 両辺を a でわる所は、逆数のかけ算で1行見せる（a = ±1、小数のときは省く） */
 if(!a.eq(ONE)&&!a.eq(ONE.neg())&&!dec&&!bv.isZero())lines.push(EQ(v+' = '+parC(bv)+' × '+parC(ONE.div(a))));
 if(!a.eq(ONE))lines.push(EQ(v+' = '+(a.isInt()&&!dec&&!bv.div(a).isInt()?qHtml(sol):qHtml(sol,dec))));
 return sol;
}
/* 分数・小数・かっこをふくむ1次方程式の「整える」行 */
function clearDen(Ln,Rn,lines){
 // 小数
 const decs=JSON.stringify([Ln,Rn]).match(/"raw":"[^"]*"/g)||[];
 let k=0;for(const d of decs){const m=/\.(\d+)/.exec(d);if(m)k=Math.max(k,m[1].length)}
 let lp=val(Ln),rp=val(Rn);
 if(k>0){const f=q(10**k);lines.push(N('両辺に '+(10**k)+' をかけて'));
  const L2=scaleShow(Ln,f),R2=scaleShow(Rn,f);lines.push(EQ(L2.h+' = '+R2.h));
  if(L2.br||R2.br){lines.push(EQ(ph(lp.scale(f))+' = '+ph(rp.scale(f))))}
  return [lp.scale(f),rp.scale(f),true];}
 const shown=[];(function walk(n){if(!n||typeof n!=='object')return;if(n.t==='frac'){try{const d=val(n.d);if(d.isConst()&&d.cv().isInt())shown.push(Math.abs(d.cv().n))}catch(e){}}for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(e=>walk(e.x||e));else if(v&&typeof v==='object'&&v.t)walk(v)}})({t:'pair',a:Ln,b:Rn});
 const L=[lp.denLcm(),rp.denLcm(),...shown].reduce(lcm,1);
 if(L>1){const f=q(L);lines.push(N('両辺に '+L+' をかけて'));
  const L2=scaleShow(Ln,f),R2=scaleShow(Rn,f);lines.push(EQ(L2.h+' = '+R2.h));
  if(L2.br||R2.br){lines.push(EQ(termsHtml(termList(parseHtml(L2.h)))+' = '+termsHtml(termList(parseHtml(R2.h)))))}
  return [lp.scale(f),rp.scale(f),true];}
 return [lp,rp,false];
}
/* 式全体に f をかけた形を、分数の分子はかっこつきで見せる */
function scaleShow(x,f){
 const terms=x.t==='add'?x.terms:[{s:1,x}];let br=false;
 const parts=terms.map(t=>{
  const node=t.x;const p=val(node).scale(f.mul(q(t.s)));
  if(node.t==='frac'&&val(node.n).ms().length>1&&val(node.d).isConst()&&!(terms.length===1&&f.div(val(node.d).cv()).eq(ONE))){
   const k=f.div(val(node.d).cv()).mul(q(t.s));br=true;const inner=ph(val(node.n),{});
   return {neg:k.sgn()<0,h:(k.abs().eq(ONE)?'':qHtml(k.abs()))+'('+inner+')'};
  }
  if(node.t==='mul'&&node.fs.length===2&&val(node.fs[1].x).ms().length>1&&val(node.fs[0].x).isConst()){
   const k=val(node.fs[0].x).cv().mul(f).mul(q(t.s));br=true;
   return {neg:k.sgn()<0,h:(k.abs().eq(ONE)?'':qHtml(k.abs()))+'('+ph(val(node.fs[1].x))+')'};
  }
  const s=ph(p);return {neg:s.startsWith(MINUS),h:s.startsWith(MINUS)?s.slice(1):s,multi:p.ms().length>1};
 });
 const h=parts.map((p,i)=>i===0?(p.neg?MINUS:'')+p.h:(p.neg?' '+MINUS+' ':' + ')+(p.multi?'('+p.h+')':p.h)).join('');
 return {h,br};
}

/* ===== 単元ごと ===== */
const G={};
function condRange(h){const i=h.indexOf('<span class="given-condition">');if(i<0)return null;const st=i+'<span class="given-condition">'.length;const re=/<(\/?)span\b[^>]*>/g;re.lastIndex=st;let d=1,m;while((m=re.exec(h))){d+=m[1]?-1:1;if(d===0)return [i,st,m.index,re.lastIndex]}return null}
const cond=h=>{const r=condRange(h);return r?h.slice(r[1],r[2]):''};
const stripCond=h=>{const r=condRange(h);return r?h.slice(0,r[0])+h.slice(r[3]):h};
const eqOf=h=>h.replace(/\s*=\s*$/,'');

/* 素因数分解 */
function factorize(n){const f=[];let m=n;for(let p=2;p*p<=m;p++)while(m%p===0){f.push(p);m/=p}if(m>1)f.push(m);return f}
function powForm(f){const c={};for(const p of f)c[p]=(c[p]||0)+1;return Object.keys(c).map(Number).sort((a,b)=>a-b).map(p=>p+(c[p]>1?SUP(c[p]):'')).join(' × ')}
G['integer/factor']=p=>{const n=Number(p.q.replace(/<[^>]+>/g,'').trim());const f=factorize(n);const lines=[];
 let rest=n,done=[];for(const pr of f){if(rest===pr)break;rest/=pr;done.push(pr);lines.push(E(done.join(' × ')+' × '+rest))}
 lines.push(E(powForm(f)));return {lines,vals:[P.c(n)],ansExpr:true}};
G['integer/square']=p=>{const n=Number(p.q.replace(/<[^>]+>/g,'').trim());const f=factorize(n);const c={};f.forEach(x=>c[x]=(c[x]||0)+1);
 const odd=Object.keys(c).map(Number).filter(x=>c[x]%2);const ans=odd.reduce((a,b)=>a*b,1);
 if(/割って|わって/.test(p.ins||''))return {lines:[N(n+' = '+powForm(f)),N('指数が奇数の素因数 '+odd.join('、')+' でわると、すべての指数が偶数になる'),N(n+' ÷ '+ans+' = '+(n/ans)+' = '+Math.sqrt(n/ans)+SUP(2))],vals:[P.c(ans)]};
 const lines=[N(f.length===1?n+' は素数':n+' = '+powForm(f)),N('指数が奇数の素因数 '+odd.join('、')+' をかけると、すべての指数が偶数になる'),N(n+' × '+ans+' = '+(n*ans)+' = '+Math.sqrt(n*ans)+SUP(2))];
 return {lines,vals:[P.c(ans)]}};
G['integer/gcd_lcm']=p=>{const [a,b]=p.q.replace(/<[^>]+>/g,'').split(/[，,]/).map(s=>Number(s.trim()));const g=gcd(a,b),l=lcm(a,b);
 return {lines:[N(a+' = '+(a>1?powForm(factorize(a)):'1')+'、'+b+' = '+(b>1?powForm(factorize(b)):'1')),N('最大公約数は共通な素因数をかけて '+g),N(a+' = '+g+' × '+(a/g)+'、'+b+' = '+g+' × '+(b/g)+' なので、最小公倍数は '+g+' × '+(a/g)+' × '+(b/g)+' = '+l)],vals:[P.c(g),P.c(l)]}};

/* 正負の数・数の計算 */
function arithProblem(h){const x=parseHtml(eqOf(h));const dec=K.hasDec(x);
 if(x.t==='add'&&x.terms.length>=4&&x.terms.every(t=>t.x.t==='num')&&x.terms.some(t=>t.s>0)&&x.terms.some(t=>t.s<0)){
  const pos=x.terms.filter(t=>t.s>0),neg=x.terms.filter(t=>t.s<0);const sP=pos.reduce((a,t)=>a.add(t.x.v),ZERO),sN=neg.reduce((a,t)=>a.add(t.x.v),ZERO);const lines=[];
  if(x.terms.findIndex(t=>t.s<0)<x.terms.length-neg.length||x.terms[0].s<0)lines.push(E(pos.map(t=>qHtml(t.x.v,dec)).join(' + ')+neg.map(t=>' '+MINUS+' '+qHtml(t.x.v,dec)).join('')));
  if(pos.length>1||neg.length>1)lines.push(E(qHtml(sP,dec)+' '+MINUS+' '+qHtml(sN,dec)));
  lines.push(E(qHtml(sP.sub(sN),dec)));return {lines,vals:[val(x)]};
 }
 const r=arith(x,dec);return {lines:r.lines,vals:[val(x)]}}
for(const s of ['add','subtract','multiply','divide','order','power','fraction','decimal'])G['positive_negative/'+s]=p=>arithProblem(p.q);

/* 文字式 */
G['algebra/notation']=p=>{const x=parseHtml(p.q);return {lines:[],vals:[val(x)]}};
function substitute(p,expr,env,simplifyFirst){
 const lines=[];let x=expr;
 if(simplifyFirst&&/\(/.test(ah(expr))&&(expr.t==='add')){const r=simplifyLines(expr);lines.push(...r.lines.map(l=>({...l,k:'expr0'})));x=parseHtml(ph(r.res))}
 const subd=subNode(x,env);const h=ahs(subd,false);
 lines.push(E(h));const r=arith(subd,false);lines.push(...r.lines);
 return {lines,vals:[val(subd)],start:val(subd),start0:val(expr)};
}
function subNode(x,env){
 if(x.t==='var'&&env[x.n])return env[x.n].sgn()<0?{t:'par',x:mkNum(env[x.n]),_sub:true}:mkNum(env[x.n]);
 if(x.t==='mul'){
  // 2x → 2 × (3)、x² → (3)²
  const fs=[];x.fs.forEach((f,i)=>{const y=subNode(f.x,env);fs.push({op:f.op==='·'?'×':f.op,x:y})});
  return {t:'mul',fs};
 }
 if(x.t==='pow')return {t:'pow',b:subNode(x.b,env),e:x.e};
 if(x.t==='neg'){const y=subNode(x.x,env);return y.t==='mul'?{t:'mul',fs:[{op:'',x:mkNum(q(-1))},...y.fs.map(f=>({...f,op:'×'}))]}:{t:'neg',x:y}}
 const y={...x};for(const k in y){if(Array.isArray(y[k]))y[k]=y[k].map(e=>e.x?{...e,x:subNode(e.x,env)}:subNode(e,env));else if(y[k]&&typeof y[k]==='object'&&y[k].t)y[k]=subNode(y[k],env)}return y;
}
function envOf(h){const env={};for(const seg of split(toksOf(h),[',']))if(seg.length>=3&&seg[0].t==='var'&&isSym(seg[1],'=')){env[seg[0].s]=val(parse(seg.slice(2))).cv()}return env}
G['algebra/substitute']=p=>{const env=envOf(cond(p.q).replace(/[：:]\s*$/,''));const x=parseHtml(stripCond(p.q));return substitute(p,x,env)};
G['polynomial/value']=p=>{const c=p.q.split(/[：:]/);const env=envOf(c[0]);const x=parseHtml(c.slice(1).join(':'));return substitute(p,x,env,true)};
G['algebra/collect']=p=>{const x=parseHtml(p.q);const r=simplifyLines(x);return {lines:r.lines,vals:[r.res]}};
G['polynomial/collect']=G['algebra/collect'];
G['algebra/distribute']=G['algebra/collect'];
G['polynomial/distribute']=G['algebra/collect'];
G['expansion/distribute']=p=>{const x=parseHtml(p.q);const lines=[];
 if(x.t==='mul'&&x.fs.length===2){const a=val(x.fs[0].x),b=val(x.fs[1].x);
  const list=[];for(const m of a.ms())for(const n of b.ms())list.push(new P([m]).mul(new P([n])).ms()[0]);
  lines.push(E(termsHtml(list)));const res=sumList(list);lines.push(E(ph(res)));return {lines,vals:[res]}}
 const r=simplifyLines(x);return {lines:r.lines,vals:[r.res]}};
G['algebra/fraction']=p=>{
 const x=parseHtml(p.q);if(x.t!=='add')throw new Error('形');
 const fr=x.terms.map(t=>({s:t.s,n:val(t.x.t==='frac'?t.x.n:t.x),d:t.x.t==='frac'?val(t.x.d).cv():ONE}));
 const L=fr.reduce((a,f)=>lcm(a,f.d.n),1);
 const top=fr.map((f,i)=>{const k=q(L).div(f.d);if(f.d.eq(ONE)&&f.n.ms().length===1){const t=f.n.scale(k.mul(q(f.s))),ng=t.ms()[0].c.sgn()<0,b=ph(ng?t.neg():t);return i===0?(ng?MINUS:'')+b:(ng?' '+MINUS+' ':' + ')+b}const inner=ph(f.n);const multi=f.n.ms().length>1;const body=(k.eq(ONE)?'':qHtml(k))+(multi?'('+inner+')':(k.eq(ONE)?inner:'('+inner+')'));return i===0?(f.s<0?MINUS:'')+body:(f.s<0?' '+MINUS+' ':' + ')+body}).join('');
 const lines=[E(FR(top,L))];
 const list=[];fr.forEach(f=>{const k=q(L).div(f.d).mul(q(f.s));for(const m of f.n.ms())list.push({...m,c:m.c.mul(k)})});
 lines.push(E(FR(termsHtml(list),L)));
 const num=sumList(list);lines.push(E(FR(ph(num),L)));
 const res=num.scale(q(1,L));
 return {lines,vals:[res],cmp:'value'};
};

/* 単項式の乗除 */
function monoMD(p){
 let x=parseHtml(p.q);if(x.t==='add'&&x.terms.length===1&&x.terms[0].x.t==='mul'){const m=x.terms[0].x;x={t:'mul',fs:[{op:'',x:{t:'neg',x:m.fs[0].x}},...m.fs.slice(1)]}}
 if(x.t!=='mul')throw new Error('形');
 const lines=[];
 // となりあう「·」の因数を1つの単項式にまとめる
 const isPowBlock=n=>n.t==='pow'&&n.b.t!=='var'||n.t==='par'&&isPowBlock(n.x);
 const groups=[];x.fs.forEach(f=>{if(f.op==='·'&&groups.length&&!isPowBlock(f.x)&&!groups[groups.length-1].pw)groups[groups.length-1].nodes.push(f.x);else groups.push({op:f.op==='·'?'×':f.op,nodes:[f.x],pw:isPowBlock(f.x)})});
 groups.forEach(g=>{g.v=g.nodes.reduce((a,n)=>a?a.mul(val(n)):val(n),null)});
 // 累乗は先に計算する
 if(groups.some(g=>g.pw)){
  lines.push(E(groups.map((g,i)=>{let b=i>0?phPar(g.v):ph(g.v);if(i>0&&g.op==='÷'&&!/^\(/.test(b)&&!g.v.isConst())b='('+b+')';return i===0?b:' '+g.op+' '+b}).join('')));
 }
 const sign=groups.reduce((s,g)=>s*g.v.ms()[0].c.sgn(),1);
 const res=val(x);
 if(groups.some(g=>!g.v.ms()[0].c.isInt())){
  // 分数の係数：÷ を逆数のかけ算にして 1つの分数にまとめる
  const top=[],bot=[];
  groups.forEach(g=>{const m=g.v.ms()[0],c=m.c.abs(),vs=monoAbs({c:ONE,v:m.v,r:m.r}),has=Object.keys(m.v).length||m.r>1;const whole=has?(c.n===1?vs:c.n+vs):String(c.n);
   if(g.op==='÷'){if(c.d>1)top.push(String(c.d));bot.push(whole)}else{top.push(whole);if(c.d>1)bot.push(String(c.d))}});
  lines.push(E((sign<0?MINUS:'')+FR(top.join(' × ')||'1',bot.join(' × ')||'1')));
 }else{
  // 分数の形にまとめる： 分子＝かける式、分母＝わる式
  const top=groups.filter(g=>g.op!=='÷').map(g=>monoAbs(g.v.ms()[0])),bot=groups.filter(g=>g.op==='÷').map(g=>monoAbs(g.v.ms()[0]));
  if(bot.length)lines.push(E((sign<0?MINUS:'')+FR(top.join(' × '),bot.join(' × '))));
  else if(top.length>1)lines.push(E((sign<0?MINUS:'')+top.join(' × ')));
 }
 lines.push(E(ph(res)));return {lines,vals:[res]};
}
G['polynomial/multiply']=monoMD;G['polynomial/divide']=monoMD;G['polynomial/mixed']=monoMD;

/* 方程式 */
function linEq(p){
 let h=p.q;const lines=[];
 // 比
 if(p.s==='ratio'){
  const lt=split(toksOf(split(toksOf(h),['='])[0].map(t=>t).length?h.split('=')[0]:h),[':']);
  const parts=h.split('=');const a=split(toksOf(parts[0]),[':']).map(nodeOf),b=split(toksOf(parts[1]),[':']).map(nodeOf);
  const ad=ahPar(a[0])+' × '+ahPar(b[1]),bc=ahPar(a[1])+' × '+ahPar(b[0]);
  lines.push(EQ(ad+' = '+bc));
  const lp=val(a[0]).mul(val(b[1])),rp=val(a[1]).mul(val(b[0]));
  if(ad!==ph(lp)||bc!==ph(rp))lines.push(EQ(ph(lp)+' = '+ph(rp)));
  const sol=solveLinear(lp,rp,'x',lines);return {lines,vals:[P.c(sol)]};
 }
 const [Ln,Rn]=sides(h);
 let [lp,rp,changed]=clearDen(Ln,Rn,lines);
 if(!changed){
  const hasBr=/\(/.test(h);
  if(hasBr){const L2=termsHtml(termList(Ln)),R2=termsHtml(termList(Rn));lines.push(EQ(L2+' = '+R2))}
 }
 const dec=false;
 const sol=solveLinear(lp,rp,'x',lines,dec);
 return {lines,vals:[P.c(sol)]};
}
const ahPar=n=>{const s=ah(n,'',{});return val(n).ms().length>1?'('+s.replace(/^\(|\)$/g,'')+')':s.replace(/^\((.*)\)$/,'$1')};
for(const s of ['one','two','both','bracket','fraction','decimal','ratio'])G['equation/'+s]=linEq;

/* 等式の変形 */
const phPos=p=>{const ms=sortMs(p.ms());const k=ms.findIndex(m=>m.c.sgn()>0);if(k>0)ms.unshift(ms.splice(k,1)[0]);return termsHtml(ms)};
G['transform/linear']=G['transform/formula']=p=>{
 const tv=(/([a-zA-Z])\s*について/.exec(p.ins)||[])[1];if(!tv)throw new Error('文字');
 const h=p.q.replace(/（[^）]*）/g,'');const [Ln,Rn]=sides(h);
 const lines=[];
 let lp=val(Ln),rp=val(Rn);
 // 目的の文字をふくむ側を左へ
 let L=lp,R=rp;if(!lp.vars().includes(tv)){L=rp;R=lp;lines.push(EQ(ah(Rn)+' = '+ah(Ln)))}
 const dens=L.denLcm();if(dens>1){L=L.scale(q(dens));R=R.scale(q(dens));lines.push(EQ(ph(L)+' = '+phPos(R)))}
 // 目的の文字の項だけ左に
 const withV=L.ms().filter(m=>m.v[tv]),noV=L.ms().filter(m=>!m.v[tv]);
 if(noV.length){R=R.sub(new P(noV));L=new P(withV);lines.push(EQ(ph(L)+' = '+phPos(R)))}
 // 係数（多項式のこともある）
 let coef=L.coef(tv,1);if(L.deg(tv)!==1)throw new Error('次数');
 if(coef.isConst()&&coef.cv().sgn()<0){L=L.scale(q(-1));R=R.scale(q(-1));lines.push(EQ(ph(L)+' = '+phPos(R)));coef=L.coef(tv,1)}
 const coefH=ph(coef);const multi=coef.ms().length>1;
 const rhs=FR(ph(R),multi?coefH:coefH);
 if(!(coef.isConst()&&coef.cv().eq(ONE)))lines.push(EQ(tv+' = '+(coef.isConst()?FR(phPos(R),coefH):FR(phPos(R),coefH))));
 return {lines,check:{kind:'transform',tv,orig:[Ln,Rn],ans:p.a}};
};

/* 連立方程式 */
function sysParts(h){const toks=toksOf(h);const eqs=split(toks,['sep']).filter(s=>s.some(t=>isSym(t,'=')));return eqs.map(t=>{const [a,b]=split(t,['=']);return [parse(a),parse(b)]})}
function normLin(Ln,Rn,lines,label){
 // ax + by = c の形へ
 let lp=val(Ln),rp=val(Rn);const loc=[];
 const [l2,r2,ch]=clearDen(Ln,Rn,loc);lp=l2;rp=r2;
 if(!ch&&/\(/.test(ah(Ln)+ah(Rn))){loc.push(EQ(termsHtml(termList(Ln))+' = '+termsHtml(termList(Rn))))}
 const d=lp.sub(rp);let a=d.coef('x',1).isZero()?ZERO:d.coef('x',1).cv();let b=d.coef('y',1).isZero()?ZERO:d.coef('y',1).cv();let c=d.coef('x',0).coef('y',0).isZero()?ZERO:d.coef('x',0).coef('y',0).cv().neg();
 const std=ph(P.x('x').scale(a).add(P.x('y').scale(b)))+' = '+qHtml(c);
 const orig=ah(Ln)+' = '+ah(Rn);
 if(loc.length){const nt=loc.find(l=>l.k==='note');lines.push(N(label+(nt?' の'+nt.h:' を整理して')));lines.push(...loc.filter(l=>l.k!=='note'))}
 else if(orig.replace(/\s/g,'')!==std.replace(/\s/g,''))lines.push(N(label+' を整理して'));
 if(lines.length&&lines[lines.length-1].h!==std&&orig.replace(/\s/g,'')!==std.replace(/\s/g,''))lines.push(EQ(std));
 const g=gcd(gcd(a.n,b.n),c.n);
 if(g>1&&a.isInt()&&b.isInt()&&c.isInt()){a=a.div(q(g));b=b.div(q(g));c=c.div(q(g));lines.push(N('両辺を '+g+' でわって'));lines.push(EQ(ph(P.x('x').scale(a).add(P.x('y').scale(b)))+' = '+qHtml(c)))}
 return {a,b,c};
}
G['simultaneous/same']=G['simultaneous/one']=G['simultaneous/both']=G['simultaneous/fraction']=G['simultaneous/prepare']=G['simultaneous/substitution']=p=>sysSolve(sysParts(p.q),[]);
function sysSolve(eqs,lines){
 if(eqs.length!==2)throw new Error('2式でない');
 // 代入法：x = … / y = … の式があるとき
 const iso=eqs.findIndex(([L,R])=>L.t==='var'&&!val(R).vars().includes(L.n));
 if(iso>=0){
  const [L,R]=eqs[iso],o=eqs[1-iso];const v=L.n,w=v==='x'?'y':'x';
  const lab=iso===0?'①':'②',lab2=iso===0?'②':'①';
  lines.push(N(lab+' を '+lab2+' に代入して'));
  const sub=n=>n.t==='var'&&n.n===v?{t:'par',x:R}:(()=>{const y={...n};for(const k in y){if(Array.isArray(y[k]))y[k]=y[k].map(e=>e.x?{...e,x:sub(e.x)}:sub(e));else if(y[k]&&typeof y[k]==='object'&&y[k].t)y[k]=sub(y[k])}return y})();
  const oL=sub(o[0]),oR=sub(o[1]);
  lines.push(EQ(ahm(oL)+' = '+ahm(oR)));
  const lp=val(oL),rp=val(oR);
  lines.push(EQ(termsHtml(termList(oL))+' = '+termsHtml(termList(oR))));
  const wv=solveLinear(lp,rp,w,lines);
  lines.push(N(w+' = '+qHtml(wv)+' を '+lab+' に代入して'));
  const rv=val(R).subst(w,P.c(wv));
  lines.push(EQ(v+' = '+ahs(subNode(R,{[w]:wv}),false)));
  const ar=arith(subNode(R,{[w]:wv}),false);ar.lines.forEach(l=>lines.push(EQ(v+' = '+l.h)));
  const sol={[v]:rv.cv(),[w]:wv};
  return {lines,vals:[P.c(sol.x),P.c(sol.y)],sys:{eqs,sol}};
 }
 // 加減法
 /* 整理した式には新しい番号（③、④）をつけ、あとでどの式を使ったかわかるようにする */
 let lab1='①',lab2='②',nextNo=3;const NUM=['','①','②','③','④','⑤'];
 const b1=lines.length;const n1=normLin(eqs[0][0],eqs[0][1],lines,'①');const pre1=lines.length;
 if(lines.length>b1&&lines[lines.length-1].k==='eq'){lab1=NUM[nextNo++];lines[lines.length-1].tag=lab1}
 const b2=lines.length;const n2=normLin(eqs[1][0],eqs[1][1],lines,'②');
 if(lines.length>b2&&lines[lines.length-1].k==='eq'){lab2=NUM[nextNo++];lines[lines.length-1].tag=lab2}
 const f=[n1,n2];
 // y を消すか x を消すか：係数がそろっているほう、なければ小さい倍数ですむほう
 const co=(e,v)=>v==='x'?e.a:e.b;
 const cost=v=>{const a=co(f[0],v).abs(),b=co(f[1],v).abs();if(a.isZero()||b.isZero())return 1e9;const l=lcm(a.n,b.n);return (l/a.n>1?1:0)+(l/b.n>1?1:0)+l/1000};
 const ev=cost('y')<=cost('x')?'y':'x',kv=ev==='y'?'x':'y';
 const A=co(f[0],ev),B=co(f[1],ev);const l=lcm(A.abs().n,B.abs().n);
 const m1=q(l).div(A.abs()),m2=q(l).div(B.abs());
 const e1={a:f[0].a.mul(m1),b:f[0].b.mul(m1),c:f[0].c.mul(m1)},e2={a:f[1].a.mul(m2),b:f[1].b.mul(m2),c:f[1].c.mul(m2)};
 const show=e=>ph(P.x('x').scale(e.a).add(P.x('y').scale(e.b)))+' = '+qHtml(e.c);
 if(!m1.eq(ONE)){lines.push(N(lab1+' × '+qHtml(m1)));lines.push({...EQ(show(e1)),tag:lab1+'′'})}
 if(!m2.eq(ONE)){lines.push(N(lab2+' × '+qHtml(m2)));lines.push({...EQ(show(e2)),tag:lab2+'′'})}
 const same=co(e1,ev).eq(co(e2,ev));
 const r={a:same?e1.a.sub(e2.a):e1.a.add(e2.a),b:same?e1.b.sub(e2.b):e1.b.add(e2.b),c:same?e1.c.sub(e2.c):e1.c.add(e2.c)};
 const nm=(m,l)=>m.eq(ONE)?l:l+'′';
 lines.push(N(nm(m1,lab1)+(same?' − ':' + ')+nm(m2,lab2)+' より'));
 lines.push(EQ(show(r)));
 const kc=co(r,kv);const kval=r.c.div(kc);
 if(!kc.eq(ONE)&&!kc.eq(ONE.neg())&&!r.c.eq(ZERO))lines.push(EQ(kv+' = '+parC(r.c)+' × '+parC(ONE.div(kc))));
 if(!kc.eq(ONE))lines.push(EQ(kv+' = '+qHtml(kval)));
 // もう一方
 lines.push(N(kv+' = '+qHtml(kval)+' を '+lab1+' に代入して'));
 const pE=P.x(ev).scale(co(f[0],ev)).add(P.c(co(f[0],kv).mul(kval)));
 const tl=['x','y'].map(v=>v===kv?{c:co(f[0],v).mul(kval),v:{},r:1}:{c:co(f[0],v),v:{[v]:1},r:1}).filter(m=>!m.c.isZero());
 lines.push(EQ(termsHtml(tl)+' = '+qHtml(f[0].c)));
 const ov=solveLinear(pE,P.c(f[0].c),ev,lines);
 const sol={[kv]:kval,[ev]:ov};
 return {lines,vals:[P.c(sol.x),P.c(sol.y)],sys:{eqs,sol}};
};
function ahm(n){return ah(n,'',{}).replace(/\(\(([^()]*)\)\)/g,'($1)')}

/* 関数 */
function fnParts(h){const [f,...rest]=h.split(/，/);return {fx:f,rest:rest.join('，')}}
function rhsOf(fx){const [,r]=sides(fx);return r}
const ptOf=h=>{const m=/\(([^,，]+)[,，]\s*([\s\S]+)\)/.exec(h.replace(/<span class="given-condition">|<\/span>$/g,''));return [val(parseHtml(m[1])).cv(),val(parseHtml(m[2])).cv()]};
function fnValue(p){const {fx,rest}=fnParts(p.q);const R=rhsOf(fx);const env=envOf(cond(rest)||rest);const r=substitute(p,R,env);r.lines=r.lines.map(l=>({...l,h:'y = '+l.h,k:'eqv'}));return {lines:r.lines,vals:r.vals}}
G['proportion/value']=G['inverse/value']=G['linear_function/value']=G['square_function/value']=fnValue;
function fnCoef(p){const {fx,rest}=fnParts(p.q);const R=rhsOf(fx);const [X,Y]=ptOf(cond(rest)||rest);
 const subd=subNode(R,{x:X});const lines=[N('x = '+qHtml(X)+'、y = '+qHtml(Y)+' を代入して')];
 lines.push(EQ(qHtml(Y)+' = '+ahs(subd,false)));
 const rp=val(subd);const lp=P.c(Y);
 // a を含む1次方程式
 if(rp.negExp()||R.t==='frac'){ // a/x
  const a=Y.mul(X);lines.push(EQ('a = '+qHtml(Y.sgn()<0?Y:Y)+' × '+parC(X)));lines.push(EQ('a = '+qHtml(a)));return {lines,vals:[P.c(a)]};
 }
 lines.push(EQ(ph(rp)+' = '+qHtml(Y)));
 const sol=solveLinear(rp,lp,'a',lines);return {lines,vals:[P.c(sol)]};}
G['proportion/coefficient']=G['inverse/coefficient']=G['linear_function/coefficient']=G['square_function/coefficient']=fnCoef;
function fnReverse(p){const {fx,rest}=fnParts(p.q);const R=rhsOf(fx);const env=envOf(rest);const Y=env.y;const lines=[];
 lines.push(EQ(qHtml(Y)+' = '+ah(R)));
 const rp=val(R);
 if(R.t==='frac'){const a=val(R.n).cv();const X=a.div(Y);lines.push(EQ('x = '+qHtml(a)+' × '+parC(ONE.div(Y))));lines.push(EQ('x = '+qHtml(X)));return {lines,vals:[P.c(X)]}}
 if(rp.deg('x')===2){const a=rp.coef('x',2).cv();const s=Y.div(a);if(!a.eq(ONE))lines.push(EQ('x'+SUP(2)+' = '+parC(Y)+' × '+parC(ONE.div(a))));lines.push(EQ('x'+SUP(2)+' = '+qHtml(s)));const root=P.sqrt(s);lines.push(EQ('x = ±'+ph(root)));return {lines,vals:[root,root.neg()]}}
 if(rp.deg('x')===1&&rp.coef('x',0).cv().eq(ZERO)){const c=rp.coef('x',1).cv();if(!c.eq(ONE)){const X=Y.div(c);lines.push(EQ((c.eq(ONE.neg())?MINUS:qHtml(c))+'x = '+qHtml(Y)));lines.push(EQ('x = '+parC(Y)+' × '+parC(ONE.div(c))));lines.push(EQ('x = '+qHtml(X)));return {lines,vals:[P.c(X)]}}}
 const sol=solveLinear(rp,P.c(Y),'x',lines);return {lines,vals:[P.c(sol)]};}
G['proportion/reverse']=G['inverse/reverse']=G['linear_function/reverse']=G['square_function/reverse']=fnReverse;
function fnAt(R,x1,y1,x2,y2){const one=(X,Y)=>{const m=ahs(subNode(R,{x:X}),false),v=qHtml(Y);return N('x = '+qHtml(X)+' のとき y = '+(m.replace(/<[^>]+>/g,'').replace(/[()\s]/g,'')===v.replace(/<[^>]+>/g,'').replace(/[()\s]/g,'')?'':m+' = ')+v)};return [one(x1,y1),one(x2,y2)]}
function fnRange(p){const {fx,rest}=fnParts(p.q);const R=rhsOf(fx);const parts=split(toksOf(rest),['≦']);const x1=val(parse(parts[0])).cv(),x2=val(parse(parts[2])).cv();
 const f=x=>val(subNode(R,{x})).cv();const y1=f(x1),y2=f(x2);const lines=[];
 lines.push(...fnAt(R,x1,y1,x2,y2));
 let lo=y1.v<y2.v?y1:y2,hi=y1.v<y2.v?y2:y1;
 const rp=val(R);if(rp.deg('x')===2&&x1.v<0&&x2.v>0){const up=rp.coef('x',2).cv().sgn()>0;lines.push(N('x = 0 をふくむので、x = 0 のとき y = 0 で'+(up?'最小':'最大')));if(up)lo=ZERO;else hi=ZERO}
 return {lines,vals:[P.c(lo),P.c(hi)]};}
G['proportion/range']=G['inverse/range']=G['linear_function/range']=G['square_function/range']=fnRange;
function fnRate(p){const {fx,rest}=fnParts(p.q);const R=rhsOf(fx);const m=/x が (−?-?[\d.]+) から (−?-?[\d.]+) まで/.exec(rest.replace(/<[^>]+>/g,''));const x1=val(parseHtml(m[1])).cv(),x2=val(parseHtml(m[2])).cv();
 const f=x=>val(subNode(R,{x})).cv();const y1=f(x1),y2=f(x2);const lines=[];
 lines.push(...fnAt(R,x1,y1,x2,y2));
 const r=y2.sub(y1).div(x2.sub(x1));
 lines.push(N('変化の割合 = '+FR('(yの増加量)','(xの増加量)')+' = '+FR(qHtml(y2)+' − '+parC(y1),qHtml(x2)+' − '+parC(x1))+' = '+(x2.sub(x1).eq(ONE)||(!r.isInt()&&r.d===x2.sub(x1).n&&x2.sub(x1).isInt())?'':FR(qHtml(y2.sub(y1)),qHtml(x2.sub(x1)))+' = ')+qHtml(r)));
 return {lines,vals:[P.c(r)]};}
G['linear_function/rate']=G['square_function/rate']=fnRate;
G['linear_function/formula']=p=>{const t=p.q.replace(/<[^>]+>/g,'');const lines=[];let a,b;
 const pts=[...t.matchAll(/\(([^,]+),\s*([^)]+)\)/g)].map(m=>[val(parseHtml(m[1])).cv(),val(parseHtml(m[2])).cv()]);
 if(/切片/.test(t)){b=val(parseHtml(/切片が?\s*([\s\S]+?)\s*で/.exec(p.q)[1])).cv();const [X,Y]=pts[0];
  lines.push(N('y = ax '+(b.sgn()<0?MINUS+' '+qHtml(b.neg()):'+ '+qHtml(b))+' に x = '+qHtml(X)+'、y = '+qHtml(Y)+' を代入して'));
  lines.push(EQ(qHtml(Y)+' = a × '+parC(X)+(b.sgn()<0?' '+MINUS+' '+qHtml(b.neg()):' + '+qHtml(b))));
  a=Y.sub(b).div(X);lines.push(EQ('a = '+qHtml(a)));
  return {lines,vals:[P.x('x').scale(a).add(P.c(b))],cmpFn:true,sys:{eqs:[],sol:{a,b}}};}
 if(/に平行/.test(t)){const ex=/y = ([\s\S]+?) に平行/.exec(p.q)[1];a=val(parseHtml(ex)).coef('x',1).cv();lines.push(N('平行な直線は傾きが等しいので、傾きは '+qHtml(a)))}
 else if(/傾き/.test(t)){a=val(parseHtml(/傾き\s*([^，,]+)/.exec(p.q)[1].trim())).cv()}
 else{const [[x1,y1],[x2,y2]]=pts;a=y2.sub(y1).div(x2.sub(x1));lines.push(N('傾き = '+FR(qHtml(y2)+' − '+parC(y1),qHtml(x2)+' − '+parC(x1))+(x2.sub(x1).eq(ONE)?'':' = '+FR(qHtml(y2.sub(y1)),qHtml(x2.sub(x1))))+' = '+qHtml(a)))}
 const [X,Y]=pts[0];lines.push(N('y = '+qHtml(a)+'x + b に x = '+qHtml(X)+'、y = '+qHtml(Y)+' を代入して'));
 lines.push(EQ(qHtml(Y)+' = '+qHtml(a)+' × '+parC(X)+' + b'));
 b=Y.sub(a.mul(X));lines.push(EQ('b = '+qHtml(b)));
 const res=P.x('x').scale(a).add(P.c(b));return {lines,vals:[res],cmpFn:true,sys:{eqs:[],sol:{b}}};};
G['linear_function/intersection']=p=>{const [f1,f2]=p.q.split(/，/);const R1=rhsOf(f1),R2=rhsOf(f2);const lines=[N('2つの式から y を消して')];
 lines.push(EQ(ah(R1)+' = '+ah(R2)));const x=solveLinear(val(R1),val(R2),'x',lines);
 const y=val(subNode(R1,{x})).cv();lines.push(N('x = '+qHtml(x)+' を y = '+ah(R1)+' に代入して'));lines.push(N('y = '+ahs(subNode(R1,{x}),false)+' = '+qHtml(y)));
 return {lines,vals:[P.c(x),P.c(y)]};};

/* 展開 */
G['expansion/square']=p=>{const x=parseHtml(p.q);if(x.t!=='pow')throw new Error('形');const b=val(x.b);const ms=sortMs(b.ms());if(ms.length!==2)throw new Error('2項');
 const a1=new P([ms[0]]),a2=new P([ms[1]]);const lines=[];
 const t1=sqB(a1),t2=sqB(a2);
 lines.push(E(t1+SUP(2)+' + 2 × '+t1+' × '+t2+' + '+t2+SUP(2)));
 const res=val(x);lines.push(E(ph(res)));return {lines,vals:[res]};};
G['expansion/difference']=p=>{const x=parseHtml(p.q);const a=val(x.fs[0].x),b=val(x.fs[1].x);const s=a.add(b).scale(q(1,2));let d=a.sub(b).scale(q(1,2));{const m0=sortMs(d.ms())[0];if(m0&&m0.c.sgn()<0)d=d.neg();}
 const lines=[E(sqB(s)+SUP(2)+' − '+sqB(d)+SUP(2))];const res=val(x);lines.push(E(ph(res)));return {lines,vals:[res]};};
G['expansion/combine']=p=>{const x=parseHtml(p.q);if(x.t!=='add')throw new Error('形');const lines=[];
 const parts=x.terms.map(t=>{const v=val(t.x);const isProd=t.x.t==='mul'||t.x.t==='pow';return {s:t.s,v,isProd}});
 const h=parts.map((pt,i)=>{const inner=ph(pt.v);const body=pt.isProd?(pt.s<0||i>0&&pt.v.ms().length>1?'('+inner+')':inner):inner.replace(/^−/,'');const sg=pt.isProd?(pt.s<0?' '+MINUS+' ':' + '):(pt.v.ms()[0].c.mul(q(pt.s)).sgn()<0?' '+MINUS+' ':' + ');return i===0?(pt.s<0?MINUS:'')+body:sg+body}).join('');
 lines.push(E(h));
 const list=[];parts.forEach(pt=>pt.v.ms().forEach(m=>list.push({...m,c:m.c.mul(q(pt.s))})));lines.push(E(termsHtml(list)));
 const res=sumList(list);lines.push(E(ph(res)));return {lines,vals:[res]};};

/* 因数分解 */
function polyX(p){const ms=p.ms();return {a:p.coef('x',2).isZero()?ZERO:p.coef('x',2).cv(),b:p.coef('x',1).isZero()?ZERO:p.coef('x',1).cv(),c:p.coef('x',0).isZero()?ZERO:p.coef('x',0).cv()}}
function pairFor(s,t){for(let i=-Math.abs(t.n)-1;i<=Math.abs(t.n)+1;i++){if(i===0&&t.n!==0)continue;if(i===0){if(s.isZero())return [0,0];continue}if(t.n%i===0){const j=t.n/i;if(i+j===s.n&&i<=j)return [i,j]}}return null}
/* 2乗の底：係数つきの項・負の数は（）でかこむ */
function sqB(p){const ms=p.ms();if(ms.length!==1)return '('+ph(p)+')';const m=ms[0];const h=ph(p);if(m.c.sgn()<0)return '('+h+')';if(m.r>1)return '('+h+')';if(!m.c.isInt())return '('+h+')';const hasV=Object.keys(m.v).length;if(hasV&&!m.c.eq(ONE))return '('+h+')';return h}
const uniqP=a=>a.filter((v,i)=>a.findIndex(w=>w.eq(v))===i);
const lin=(k)=>ph(P.x('x').add(P.c(k)));
G['factorization/common']=p=>{const x=parseHtml(p.q);const v=val(x);const ms=v.ms();const g=ms.reduce((a,m)=>gcd(a,m.c.n),0);const minx=Math.min(...ms.map(m=>m.v.x||0));
 const cm=new P([{c:q(ms[0].c.sgn()<0&&ms.every(m=>m.c.sgn()<0)?-g:g),v:minx?{x:minx}:{},r:1}]);const rest=v.div(cm);const lines=[];
 lines.push(E(ph(cm)+'('+ph(rest)+')'));
 // さらに a² − b²
 const r=polyX(rest);if(r.b.isZero()&&r.a.eq(ONE)&&r.c.sgn()<0){const k=Math.sqrt(-r.c.v);if(Number.isInteger(k)){lines.push(E(ph(cm)+'(x'+SUP(2)+' − '+k+SUP(2)+')'));lines.push(E(ph(cm)+'('+lin(q(k))+')('+lin(q(-k))+')'))}}
 return {lines,vals:[v],factored:true};};
G['factorization/product']=p=>{const x=parseHtml(p.q);const v=val(x);let {a,b,c}=polyX(v);const lines=[];let pre='';
 if(!a.eq(ONE)){const g=gcd(gcd(a.n,b.n),c.n);pre=qHtml(q(g));lines.push(E(pre+'('+ph(v.scale(q(1,g)))+')'));a=a.div(q(g));b=b.div(q(g));c=c.div(q(g))}
 /* x² ± 2kx + k² は平方の公式で */
 {const k=Math.sqrt(c.v);if(c.sgn()>0&&Number.isInteger(k)&&Math.abs(b.v)===2*k){const sg=b.sgn()<0?'−':'+';lines.push(E(pre+(pre?'{':'')+'x'+SUP(2)+' '+sg+' 2 × x × '+k+' + '+k+SUP(2)+(pre?'}':'')));lines.push(E(pre+'('+lin(q(b.sgn()<0?-k:k))+')'+SUP(2)));return {lines,vals:[v],factored:true}}}
 /* x² − k² は「和と差の積」の公式で */
 if(b.isZero()&&c.sgn()<0&&Number.isInteger(Math.sqrt(-c.v))){const k=Math.sqrt(-c.v);lines.push(E(pre+(pre?'{':'(')+'x'+SUP(2)+' − '+k+SUP(2)+(pre?'}':')').replace(/^\((.*)\)$/,'$1')));lines.push(E(pre+'('+lin(q(k))+')('+lin(q(-k))+')'));return {lines,vals:[v],factored:true}}
 const pr=pairFor(b,c);if(!pr)throw new Error('2数');
 lines.push(N('たして '+qHtml(b)+'、かけて '+qHtml(c)+' になる2数は '+qHtml(q(pr[0]))+' と '+qHtml(q(pr[1]))));
 lines.push(E(pre+'('+lin(q(pr[0]))+')('+lin(q(pr[1]))+')'));return {lines,vals:[v],factored:true};};
G['factorization/square']=p=>{const x=parseHtml(p.q);const v=val(x);let {a,b,c}=polyX(v);const lines=[];let pre='',g=1;
 const sqrt=z=>{const r=Math.sqrt(z.v);return Number.isInteger(r)?r:null};
 if(!sqrt(a.abs())||(!b.isZero()&&!sqrt(c))||(b.isZero()&&!sqrt(c.abs()))){g=gcd(gcd(a.n,b.n),c.n);pre=String(g);a=a.div(q(g));b=b.div(q(g));c=c.div(q(g));lines.push(E(pre+'('+ph(v.scale(q(1,g)))+')'))}
 const ra=sqrt(a),rc=sqrt(c.abs());if(!ra||!rc)throw new Error('平方');
 const X=ra===1?'x':ra+'x';const XX=ra===1?'x':'('+X+')';
 if(b.isZero()){lines.push(E(pre+(pre?'{':'')+XX+SUP(2)+' − '+rc+SUP(2)+(pre?'}':'')));lines.push(E(pre+'('+X+' + '+rc+')('+X+' − '+rc+')'))}
 else{const sg=b.sgn()<0?'−':'+';lines.push(E(pre+(pre?'{':'')+XX+SUP(2)+' '+sg+' 2 × '+X+' × '+rc+' + '+rc+SUP(2)+(pre?'}':'')));lines.push(E(pre+'('+X+' '+sg+' '+rc+')'+SUP(2)))}
 return {lines,vals:[v],factored:true};};
G['factorization/group']=p=>{const x=parseHtml(p.q);const v=val(x);const lines=[];
 // x(x+2) + 2(x+2) の形（係数の1を書かない (x+2) も 1(x+2) として読む）
 if(x.t==='add'&&x.terms.length===2&&x.terms[0].x.t==='mul'&&x.terms[1].x.t==='par')x.terms[1]={...x.terms[1],x:{t:'mul',fs:[{x:{t:'num',v:ONE}},{x:x.terms[1].x}]}};
 if(x.t==='add'&&x.terms.length===2&&x.terms.every(t=>t.x.t==='mul')){
  const f0=x.terms[0].x.fs,f1=x.terms[1].x.fs;const A=ph(val(f0[f0.length-1].x));
  lines.push(N(A+' = A とおくと'));
  const k0=val(f0[0].x),k1=val(f1[0].x).scale(q(x.terms[1].s));
  lines.push(N(ph(k0)+'A '+(k1.ms()[0].c.sgn()<0?'− ':'+ ')+ph(k1.ms()[0].c.sgn()<0?k1.neg():k1)+'A = A('+ph(k0.add(k1))+')'));
  const res='('+A+')('+ph(k0.add(k1))+')';lines.push(E(res));
  return {lines,vals:[v],factored:true};
 }
 // (x+a)² − k² の形
 if(x.t==='add'&&x.terms.length===2&&x.terms[0].x.t==='pow'){
  const Ain=val(x.terms[0].x.b);const A=ph(Ain);const k2=val(x.terms[1].x).cv();const k=Math.sqrt(k2.v);
  lines.push(N(A+' = A とおくと'));lines.push(N('A'+SUP(2)+' − '+k+SUP(2)+' = (A + '+k+')(A − '+k+')'));
  lines.push(E('('+A+' + '+k+')('+A+' − '+k+')'));
  lines.push(E('('+ph(Ain.add(P.c(k)))+')('+ph(Ain.sub(P.c(k)))+')'));
  return {lines,vals:[v],factored:true};
 }
 throw new Error('形');};

/* 平方根 */
function sqrtSimp(n){const [k,r]=K.sqf(n);return {k,r}}
function sqrtLine(nn){const {k,r}=sqrtSimp(nn);if(k===1)return null;return {mid:'√('+(r===1?k+SUP(2):k+SUP(2)+' × '+r)+')',res:r===1?String(k):k+'√'+r}}
G['root/meaning']=p=>{const x=parseHtml(p.q);const lines=[];
 if(/すべて/.test(p.ins)){const v=val(x).cv();const s=P.sqrt(v);
  if(v.isInt()){const sl=sqrtLine(v.n);lines.push(N(qHtml(v)+' の平方根は ±√'+v.n+(sl?' = ±'+sl.res:'')))}
  else{lines.push(N('±√('+qHtml(v)+') = ±'+FR('√'+v.n,'√'+v.d)+' = ±'+ph(s)))}
  return {lines,vals:[s,s.neg()]};}
 if(x.t==='sqrt'&&x.x.t==='num'){const v=x.x.v;if(v.isInt()){const sl=sqrtLine(v.n);if(sl)lines.push(E(sl.mid))}else{const a=Math.round(Math.sqrt(v.n)),b=Math.round(Math.sqrt(v.d));if(a*a===v.n&&b*b===v.d&&(b===10||b===100))lines.push(E('√('+String(a/b)+SUP(2)+')'))}}
 return {lines,vals:[val(x)]};};
G['root/simplify']=p=>{if(/√a の形/.test(p.ins||'')){const x=parseHtml(p.q);const m=val(x).ms()[0];const k=m.c.n;return {lines:[E('√('+k+SUP(2)+' × '+m.r+')')],vals:[val(x)]}}return G['root/meaning'](p)};
G['root/add']=p=>{const x=parseHtml(p.q);const lines=[];
 const terms=x.t==='add'?x.terms:[{s:1,x}];const list=[];let changed=false;
 for(const t of terms){const v=val(t.x).scale(q(t.s));for(const m of v.ms())list.push(m);if(t.x.t==='mul'&&t.x.fs.some(f=>f.x.t==='sqrt'&&K.sqf(f.x.x.v?f.x.x.v.n:1)[0]>1))changed=true;if(t.x.t==='sqrt'&&K.sqf(t.x.x.v.n)[0]>1)changed=true}
 if(changed)lines.push(E(termsHtml(list)));
 const res=sumList(list);lines.push(E(ph(res)));return {lines,vals:[res]};};
G['root/multiply']=p=>{const x=parseHtml(p.q);const lines=[];
 if(x.t==='mul'){const coef=x.fs.map(f=>{const m=val(f.x).ms()[0];return {op:f.op,c:m.c,r:m.r}});
  const C=coef.reduce((a,f,i)=>i===0?f.c:f.op==='÷'?a.div(f.c):a.mul(f.c),ONE);
  const num=coef.filter((f,i)=>f.op!=='÷').map(f=>f.r).filter(r=>r>1),den=coef.filter(f=>f.op==='÷').map(f=>f.r).filter(r=>r>1);
  const cH=C.eq(ONE)?'':qHtml(C);
  const rad=den.length?'√'+FR(num.join(' × ')||'1',den.join(' × ')):'√('+num.join(' × ')+')';
  {const dv=coef.filter(f=>f.op==='÷'),lf=coef.filter(f=>f.op!=='÷'),lr=lf.map(f=>f.r).filter(r=>r>1);
   if(dv.length===1&&coef[coef.length-1].op==='÷'){const c0=lf.reduce((a,f)=>a.mul(f.c),ONE),r0=lr[0]||1,d=dv[0];
    const tH=(c,r)=>(r>1&&c.eq(ONE)?'':qHtml(c))+(r>1?'√'+r:'');{const qp=String(p.q).split(' ÷ ');lines.push(E((lr.length<=1?tH(c0,r0):qp.length===2?qp[0].trim():lf.map(f=>tH(f.c,f.r)).join(' × '))+' × '+FR('1',tH(d.c,d.r))))}}}
  if(num.length+den.length>=2)lines.push(E(cH+(C.eq(ONE)||!cH?'':' × ')+rad));
  const R=num.reduce((a,b)=>a*b,1),D=den.reduce((a,b)=>a*b,1);
  if(D===1&&num.length>=2){const sl=sqrtLine(R);lines.push(E(cH+(cH?' × ':'')+'√'+R));if(sl)lines.push(E(cH+(cH?' × ':'')+sl.res))}
  if(D>1){const g=gcd(R,D);const r2=R/g,d2=D/g;if(d2>1)lines.push(E(cH+(cH?' × ':'')+FR('√'+r2+(r2===1?'':'')+' × √'+d2,'√'+d2+' × √'+d2)))}
 }
 const res=val(x);lines.push(E(ph(res)));return {lines,vals:[res]};};
G['root/rationalize']=p=>{const x=parseHtml(p.q);const lines=[];if(x.t!=='frac')throw new Error('形');
 const d=val(x.d).ms()[0];const n=val(x.n);const rt='√'+d.r;
 lines.push(E(FR(phPar(n)+' × '+rt,ph(val(x.d))+' × '+rt)));
 lines.push(E(FR(ph(n.mul(P.sqrt(q(d.r)))),ph(val(x.d).mul(P.sqrt(q(d.r)))))));
 const res=val(x);lines.push(E(ph(res)));return {lines,vals:[res]};};
G['root/mixed']=p=>{const x=parseHtml(p.q);const lines=[];
 if(x.t==='add'&&x.terms.some(t=>t.x.t==='frac'&&val(t.x.d).hasSurd())){
  lines.push(E(x.terms.map((t,i)=>{let b;if(t.x.t==='frac'&&val(t.x.d).hasSurd()){const d=val(t.x.d).ms()[0];b=FR(ph(val(t.x.n).mul(P.sqrt(q(d.r)))),ph(val(t.x.d).mul(P.sqrt(q(d.r)))))}else b=ph(val(t.x));return i===0?(t.s<0?MINUS:'')+b:(t.s<0?' '+MINUS+' ':' + ')+b}).join('')));
  const list=[];x.terms.forEach(t=>val(t.x).scale(q(t.s)).ms().forEach(m=>list.push(m)));lines.push(E(termsHtml(list)));
  const res=val(x);lines.push(E(ph(res)));return {lines,vals:[res]};}
 if(x.t==='pow'){const b=val(x.b);const ms=sortMs(b.ms());const a1=new P([ms[0]]),a2=new P([ms[1]]);lines.push(E(sqB(a1)+SUP(2)+' + 2 × '+sqB(a1)+' × '+sqB(a2)+' + '+sqB(a2)+SUP(2)))}
 else if(x.t==='mul'&&x.fs.length===2){const a=val(x.fs[0].x),b=val(x.fs[1].x);
  if(a.ms().length===2&&b.ms().length===2&&a.add(b).ms().length===1){const s=a.add(b).scale(q(1,2)),d=a.sub(b).scale(q(1,2));lines.push(E(sqB(s)+SUP(2)+' − '+sqB(d)+SUP(2)))}
  else{const list=[];for(const m of a.ms())for(const n of b.ms())list.push(new P([m]).mul(new P([n])).ms()[0]);lines.push(E(termsHtml(list)))}}
 const res=val(x);lines.push(E(ph(res)));return {lines,vals:[res]};};

/* 二次方程式 */
function quadSolveFrom(lp,rp,lines,how){
 const d=lp.sub(rp);let {a,b,c}=polyX(d);
 const std=()=>EQ(ph(d)+' = 0');
 // 整数に
 const L=d.denLcm();let D=d;if(L>1||!a.isInt()){D=d.scale(q(L));lines.push(N('両辺に '+L+' をかけて'));lines.push(EQ(ph(D)+' = 0'));({a,b,c}=polyX(D))}
 const g=gcd(gcd(a.n,b.n),c.n)*(a.sgn()<0?-1:1);if(g!==1){D=D.scale(q(1,g));lines.push(N('両辺を '+g+' でわって'));lines.push(EQ(ph(D)+' = 0'));({a,b,c}=polyX(D))}
 if(a.eq(ONE)&&c.isZero()&&!b.isZero()&&b.isInt()&&how!=='formula'&&how!=='complete'){lines.push(EQ('x('+lin(b)+') = 0'));lines.push(N('x = 0 または '+lin(b)+' = 0'));lines.push(N(b.neg().sgn()<0?'x = '+qHtml(b.neg())+'、0':'x = 0、'+qHtml(b.neg())));return [P.c(ZERO),P.c(b.neg())]}
 if(a.eq(ONE)&&how!=='formula'&&how!=='complete'){const pr=pairFor(b,c);if(pr){if(pr[0]===pr[1]){lines.push(EQ('('+lin(q(pr[0]))+')'+SUP(2)+' = 0'));lines.push(N(lin(q(pr[0]))+' = 0'))}else{lines.push(EQ('('+lin(q(pr[0]))+')('+lin(q(pr[1]))+') = 0'));lines.push(N(lin(q(pr[0]))+' = 0 または '+lin(q(pr[1]))+' = 0'))}{const rs=[-pr[0],-pr[1]].sort((u,v)=>u-v);lines.push(N('x = '+(pr[0]===pr[1]?qHtml(q(-pr[0])):qHtml(q(rs[0]))+'、'+qHtml(q(rs[1])))))}return [P.c(q(-pr[0])),P.c(q(-pr[1]))]}}
 if(how==='complete'&&a.eq(ONE)){
  lines.push(EQ(ph(P.x('x').pow(2).add(P.x('x').scale(b)))+' = '+qHtml(c.neg())));
  const h=b.div(q(2));const hh=h.mul(h);
  lines.push(EQ(ph(P.x('x').pow(2).add(P.x('x').scale(b)))+' + '+parC(hh)+' = '+qHtml(c.neg())+' + '+parC(hh)));
  const r=c.neg().add(hh);lines.push(EQ('('+ph(P.x('x').add(P.c(h)))+')'+SUP(2)+' = '+qHtml(r)));
  const s=P.sqrt(r);const sm=s.ms()[0];const isRad=!s.isConst()&&s.ms().length===1&&sm.r>1;
  /* (1/2)√13 ではなく √13/2 の形で書く */
  const sH=isRad?(sm.c.d>1?FR((sm.c.n===1?'':sm.c.n)+'√'+sm.r,sm.c.d):ph(s)):ph(s);
  lines.push(EQ(ph(P.x('x').add(P.c(h)))+' = ±'+sH));
  if(s.isConst()){lines.push(EQ('x = '+qHtml(h.neg())+' ± '+qHtml(s.cv())));lines.push(N('x = '+qHtml(h.neg().add(s.cv()))+'、'+qHtml(h.neg().sub(s.cv()))))}
  else if(!h.isZero()){lines.push(EQ('x = '+qHtml(h.neg())+' ± '+sH));
   /* 分母がそろうときは1つの分数にまとめて、答えと同じ形にする */
   if(isRad&&(h.d>1||sm.c.d>1)){const D=h.d*sm.c.d/gcd(h.d,sm.c.d);const k=sm.c.n*D/sm.c.d;lines.push(EQ('x = '+FR(qHtml(h.neg().mul(q(D)))+' ± '+(k===1?'':k)+'√'+sm.r,D)))}}
  return [P.c(h.neg()).add(s),P.c(h.neg()).sub(s)];
 }
 // 解の公式
 lines.push(N('解の公式に a = '+qHtml(a)+'、b = '+qHtml(b)+'、c = '+qHtml(c)+' を代入して'));
 const disc=b.mul(b).sub(q(4).mul(a).mul(c));
 lines.push(EQ('x = '+FR(MINUS+parC(b)+' ± √('+parC(b)+SUP(2)+' − 4 × '+parC(a)+' × '+parC(c)+')','2 × '+parC(a))));
 lines.push(EQ('x = '+FR(qHtml(b.neg())+' ± √'+disc.n,qHtml(a.mul(q(2))))));
 const s=P.sqrt(disc);const {k,r}=sqrtSimp(disc.n);
 if(r===1){const r1=b.neg().add(q(k)).div(a.mul(q(2))),r2=b.neg().sub(q(k)).div(a.mul(q(2)));lines.push(EQ('x = '+FR(qHtml(b.neg())+' ± '+k,qHtml(a.mul(q(2))))));lines.push(N('x = '+qHtml(r1)+'、'+qHtml(r2)));return [P.c(r1),P.c(r2)]}
 if(k>1){lines.push(EQ('x = '+FR(qHtml(b.neg())+' ± '+k+'√'+r,qHtml(a.mul(q(2))))))}
 const den=a.mul(q(2));const gg=gcd(gcd(b.n,k),den.n);
 if(gg>1){lines.push(EQ('x = '+(den.n/gg===1?qHtml(b.neg().div(q(gg)))+' ± '+(k/gg===1?'':k/gg)+'√'+r:FR(qHtml(b.neg().div(q(gg)))+' ± '+(k/gg===1?'':k/gg)+'√'+r,den.n/gg))))}
 const base=P.c(b.neg().div(den)),sp=s.scale(ONE.div(den));return [base.add(sp),base.sub(sp)];
}
G['quadratic/root']=p=>{const [Ln,Rn]=sides(p.q);const lines=[];
 // a(…)² + c = d  の形
 let node=Ln,rhs=val(Rn).cv();let k=ONE,inner=null;
 if(node.t==='add'&&node.terms.length===2&&val(node.terms[1].x).isConst()){const c=val(node.terms[1].x).cv().mul(q(node.terms[1].s));rhs=rhs.sub(c);node=node.terms[0].x;lines.push(EQ(ah(node)+' = '+qHtml(rhs)))}
 if(node.t==='mul'&&val(node.fs[0].x).isConst()){k=val(node.fs[0].x).cv();node=node.fs.length===2?node.fs[1].x:{t:'mul',fs:node.fs.slice(1).map((f,i)=>i===0?{...f,op:''}:f)}}
 if(node.t==='pow'){inner=val(node.b)}else{const v=val(node);if(v.deg('x')===2&&v.ms().length===1){k=k.mul(v.coef('x',2).cv());inner=P.x('x')}else throw new Error('形')}
 const sq=rhs.div(k);const innerH=inner.ms().length>1?'('+ph(inner)+')':ph(inner);
 if(!k.eq(ONE))lines.push(EQ(innerH+SUP(2)+' = '+qHtml(sq)));
 const s=P.sqrt(sq);const sH=s.isConst()?qHtml(s.cv()):ph(s);
 if(sq.isInt()&&sq.n>0&&!Number.isInteger(Math.sqrt(sq.n))&&K.sqf(sq.n)[0]>1)lines.push(EQ(ph(inner)+' = ±√'+sq.n));
 lines.push(EQ(ph(inner)+' = ±'+sH));
 // inner = mx + n
 const m=inner.coef('x',1).cv(),n=inner.coef('x',0).isZero()?ZERO:inner.coef('x',0).cv();
 if(!n.isZero()){lines.push(EQ(ph(P.x('x').scale(m))+' = '+(n.isZero()?'':qHtml(n.neg()))+' ± '+sH))}
 if(!m.eq(ONE)&&!n.isZero())lines.push(EQ('x = '+FR(qHtml(n.neg())+' ± '+sH,qHtml(m))));
 const base=P.c(n.neg().div(m)),sp=s.scale(ONE.div(m));
 return {lines,vals:[base.add(sp),base.sub(sp)].filter((v,i,a)=>i===0||!v.eq(a[0]))};};
G['quadratic/factor']=p=>{const [Ln,Rn]=sides(p.q);const lines=[];
 if(Ln.t==='pow'&&Ln.b.t==='par'&&val(Rn).isZero()&&(()=>{try{return val(Ln.e).cv().eq(q(2))}catch(e){return false}})()){const v=val(Ln.b);lines.push(N(ah(Ln.b.x)+' = 0'));const r=P.c(v.coef('x',0).isZero()?ZERO:v.coef('x',0).cv().neg().div(v.coef('x',1).cv()));lines.push(N('x = '+ph(r)));return {lines,vals:[r]}}
 if(Ln.t==='mul'&&val(Rn).isZero()&&Ln.fs.length===2&&Ln.fs.every(f=>f.x.t==='par'||f.x.t==='var')&&Ln.fs.some(f=>f.x.t==='par')){const inn=f=>f.x.t==='par'?f.x.x:f.x;lines.push(N(Ln.fs.map(f=>ah(inn(f))+' = 0').join(' または ')));const vals=Ln.fs.map(f=>{const v=val(inn(f));return P.c(v.coef('x',0).isZero()?ZERO:v.coef('x',0).cv().neg().div(v.coef('x',1).cv()))});lines.push(N('x = '+vals.map(v=>ph(v)).join('、')));return {lines,vals}}
 if(Ln.t==='mul'&&val(Rn).isZero()&&Ln.fs.every(f=>f.x.t==='par')){lines.push(N(Ln.fs.map(f=>ah(f.x.x)+' = 0').join(' または ')));const vals=Ln.fs.map(f=>{const v=val(f.x);return P.c(v.coef('x',0).isZero()?ZERO:v.coef('x',0).cv().neg().div(v.coef('x',1).cv()))});lines.push(N('x = '+vals.map(v=>ph(v)).join('、')));return {lines,vals}}
 /* 展開や移項が必要な式は、ax² + bx + c = 0 の形にするまでの行も書く */
 const lp=val(Ln),rp=val(Rn);
 if(/\(/.test(ah(Ln))){try{lines.push(EQ(termsHtml(termList(Ln))+' = '+ph(rp)))}catch(e){}}
 if(!rp.isZero()||/\(/.test(ah(Ln)))lines.push(EQ(ph(lp.sub(rp))+' = 0'));
 return {lines,vals:quadSolveFrom(lp,rp,lines,'factor')};};
G['quadratic/formula']=p=>{const [Ln,Rn]=sides(p.q);const lines=[];const lp=val(Ln),rp=val(Rn);if(!rp.isZero())lines.push(EQ(ph(lp.sub(rp))+' = 0'));return {lines,vals:quadSolveFrom(lp,rp,lines,'formula')}};
G['quadratic/complete']=p=>{const [Ln,Rn]=sides(p.q);const lines=[];return {lines,vals:quadSolveFrom(val(Ln),val(Rn),lines,'complete')}};
G['quadratic/prepare']=p=>{const [Ln,Rn]=sides(p.q);const lines=[];const lp=val(Ln),rp=val(Rn);
 if(Ln.t==='frac'&&rp.isZero()&&Ln.d.t==='num'){const dn=val(Ln.d).cv(),num=val(Ln.n);if(num.deg('x')===2){lines.push(N('両辺に '+qHtml(dn)+' をかけて'));lines.push(EQ(ph(num)+' = 0'));return {lines,vals:quadSolveFrom(num,new P(),lines,'factor')}}}
 if(/\(/.test(ah(Ln))){lines.push(EQ(termsHtml(termList(Ln))+' = '+ph(rp)))}
 const d=lp.sub(rp);if(!K.hasDec(Ln))lines.push(EQ(ph(d)+' = 0'));
 if(K.hasDec(Ln)){return {lines,vals:quadSolveFrom(lp,rp,lines,'factor')}}
 return {lines,vals:quadSolveFrom(d,new P(),lines,'factor')};};

/* ===== 追加した型の途中式 ===== */
function numOf(p){let s=0;for(const m of p.ms()){if(Object.keys(m.v).filter(k=>m.v[k]).length)throw new Error('文字');s+=m.c.n/m.c.d*Math.sqrt(m.r)}return s}
const plainT=h=>String(h).replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const sgnJoin=(i,neg)=>i===0?(neg?MINUS:''):(neg?' '+MINUS+' ':' + ');
/* 絶対値・数の大小 */
G['positive_negative/absolute']=p=>{const ins=p.ins||'',h=p.q;
 if(/絶対値を答え/.test(ins)){const v=val(parseHtml(h)).cv();return {lines:[],vals:[P.c(v.abs())]}}
 if(/絶対値が次の数/.test(ins)){const v=val(parseHtml(h)).cv();return {lines:[],vals:[P.c(v),P.c(v.neg())]}}
 if(/整数を/.test(ins)){const m=/絶対値が\s*([\d.]+)\s*(より小さい|以下)/.exec(plainT(h));const k=Number(m[1]),out=[];for(let n=-Math.ceil(k);n<=Math.ceil(k);n++){const a=Math.abs(n);if(m[2]==='以下'?a<=k:a<k)out.push(P.c(q(n)))}return {lines:[],vals:out}}
 const items=split(toksOf(h),[',']).map(t=>val(parse(t)));return {lines:[],vals:[],check:{kind:'order',items}};};
/* 文字式で表す（文章から式をつくる） */
G['algebra/express']=p=>({lines:Array.isArray(p.hint)?p.hint.map(h=>N(h)):[],check:{kind:'none'}});
/* 解から a を求める */
G['equation/solution']=p=>{const env=envOf(cond(p.q));const h=stripCond(p.q).replace(/[，,]\s*$/,'');const [Ln,Rn]=sides(h);const lines=[N('x = '+qHtml(env.x)+' を代入して')];
 const sL=subNode(Ln,env),sR=subNode(Rn,env);lines.push(EQ(ahs(sL,false)+' = '+ahs(sR,false)));
 let vL=val(sL),vR=val(sR);const g2=(x,y)=>y?g2(y,x%y):x,d1=vL.denLcm(),d2=vR.denLcm(),dl=d1*d2/g2(d1,d2);
 if(dl>1){vL=vL.scale(q(dl));vR=vR.scale(q(dl));lines.push(N('両辺に '+dl+' をかけて'));lines.push(EQ(ph(vL)+' = '+ph(vR)))}
 else{const t=ph(vL)+' = '+ph(vR);if(t.replace(/<[^>]+>/g,'')!==(ahs(sL,false)+' = '+ahs(sR,false)).replace(/<[^>]+>/g,''))lines.push(EQ(t))}
 const sol=solveLinear(vL,vR,'a',lines);return {lines,vals:[P.c(sol)]};};
/* 分数をふくむ多項式 */
G['polynomial/fraction']=G['algebra/fraction'];
/* 一次式と数の乗除（÷分数は逆数のかけ算に） */
function distributeLines(p){let x=parseHtml(p.q);const lines=[];if(x.t==='add'&&x.terms.length===1&&x.terms[0].s<0&&x.terms[0].x.t==='mul'){const m=x.terms[0].x;x={t:'mul',fs:[{op:'',x:{t:'neg',x:m.fs[0].x}},...m.fs.slice(1)]}}
 if(x.t==='mul'&&x.fs.length===2&&x.fs[1].op==='÷'&&isNumNode(x.fs[1].x)&&!val(x.fs[0].x).isConst()){/* 割り算は逆数のかけ算に直す（整数でわるときも） */
  const rv=ONE.div(val(x.fs[1].x).cv());const rx={t:'mul',fs:[x.fs[0],{op:'×',x:mkNum(rv)}]};const h0=ahs(rx,false);lines.push(E(h0));
  const r=simplifyLines(rx);r.lines.forEach(l=>{if(l.h!==h0)lines.push(l)});return {lines,vals:[r.res]};}
 const fr=x.t==='mul'&&x.fs.length===2?x.fs.findIndex(f=>f.x.t==='frac'&&isNumNode(f.x.d)&&val(f.x.n).ms().length>1):-1;
 if(fr>=0&&isNumNode(x.fs[1-fr].x)&&x.fs[1].op!=='÷'){const k=val(x.fs[1-fr].x).cv().div(val(x.fs[fr].x.d).cv()),num=val(x.fs[fr].x.n);
  lines.push(E((k.eq(ONE)?'':k.eq(ONE.neg())?MINUS:qHtml(k))+'('+ph(num)+')'));const res=num.scale(k);lines.push(E(ph(res)));return {lines,vals:[res]};}
 const r=simplifyLines(x);return {lines:r.lines,vals:[r.res]};}
G['algebra/distribute']=G['polynomial/distribute']=distributeLines;
/* 連立方程式 A = B = C */
G['simultaneous/abc']=p=>{const parts=split(toksOf(p.q),['=']).map(nodeOf);if(parts.length!==3)throw new Error('3つの式');
 const [A,B,C]=parts;const lines=[N('①　'+ah(A)+' = '+ah(C)),N('②　'+ah(B)+' = '+ah(C))];
 return sysSolve([[A,C],[B,C]],lines);};
/* 連立方程式の解から係数 a, b */
G['simultaneous/coefficient']=p=>{const env=envOf(cond(p.q));const eqs=sysParts(stripCond(p.q));const lines=[N('x = '+qHtml(env.x)+'、y = '+qHtml(env.y)+' を代入して')];
 const rows=eqs.map(([L,R])=>{const d=val(L).sub(val(R)).subst('x',P.c(env.x)).subst('y',P.c(env.y));
  return {a:d.coef('a',1).coef('b',0).isZero()?ZERO:d.coef('a',1).coef('b',0).cv(),b:d.coef('b',1).coef('a',0).isZero()?ZERO:d.coef('b',1).coef('a',0).cv(),c:d.coef('a',0).coef('b',0).isZero()?ZERO:d.coef('a',0).coef('b',0).cv().neg()}});
 const show=r=>ph(P.x('a').scale(r.a).add(P.x('b').scale(r.b)))+' = '+qHtml(r.c);
 rows.forEach((r,i)=>{lines.push({...EQ(show(r)),tag:'①②'[i]})});
 const det=rows[0].a.mul(rows[1].b).sub(rows[0].b.mul(rows[1].a));if(det.isZero())throw new Error('解けない');
 const a=rows[0].c.mul(rows[1].b).sub(rows[0].b.mul(rows[1].c)).div(det),b=rows[0].a.mul(rows[1].c).sub(rows[0].c.mul(rows[1].a)).div(det);
 if(rows.every(r=>!r.a.isZero()&&!r.b.isZero())){const r0=rows[0],r1=rows[1];
  if([r0.a,r0.b,r1.a,r1.b].every(v=>v.isInt())){const g=(x,y)=>y?g(y,x%y):x,b0=Math.abs(r0.b.n),b1=Math.abs(r1.b.n),L=b0*b1/g(b0,b1),m0=q(L/b0),m1=q(L/b1);
   const mul=(r,m)=>({a:r.a.mul(m),b:r.b.mul(m),c:r.c.mul(m)});const e0=mul(r0,m0),e1=mul(r1,m1);
   if(!m0.eq(ONE)){lines.push(N('① × '+qHtml(m0)));lines.push({...EQ(show(e0)),tag:'①′'})}
   if(!m1.eq(ONE)){lines.push(N('② × '+qHtml(m1)));lines.push({...EQ(show(e1)),tag:'②′'})}
   const same=e0.b.sgn()===e1.b.sgn(),ka=same?e0.a.sub(e1.a):e0.a.add(e1.a),kc=same?e0.c.sub(e1.c):e0.c.add(e1.c);
   lines.push(N((m0.eq(ONE)?'①':'①′')+(same?' − ':' + ')+(m1.eq(ONE)?'②':'②′')+' より'));lines.push(EQ(ph(P.x('a').scale(ka))+' = '+qHtml(kc)));
   if(!ka.eq(ONE)&&!ka.eq(ONE.neg())&&!kc.eq(ZERO))lines.push(EQ('a = '+parC(kc)+' × '+parC(ONE.div(ka))));   if(!ka.eq(ONE))lines.push(EQ('a = '+qHtml(a)));
   lines.push(N('a = '+qHtml(a)+' を ① に代入して'));const ra=r0.a.mul(a);
   lines.push(EQ(qHtml(ra)+(r0.b.sgn()<0?' '+MINUS+' ':' + ')+ph(P.x('b').scale(r0.b.abs()))+' = '+qHtml(r0.c)));
   lines.push(EQ(ph(P.x('b').scale(r0.b))+' = '+qHtml(r0.c.sub(ra))));if(!r0.b.eq(ONE)&&!r0.b.eq(ONE.neg())&&!r0.c.sub(ra).eq(ZERO))lines.push(EQ('b = '+parC(r0.c.sub(ra))+' × '+parC(ONE.div(r0.b))));if(!r0.b.eq(ONE))lines.push(EQ('b = '+qHtml(b)));}
  else lines.push(N('これを a、b の連立方程式として解いて'));}
 return {lines,vals:[P.c(a),P.c(b)],sys:{eqs:[],sol:{a,b}}};};
/* (x + a)(x + b) の公式 */
G['expansion/product']=p=>{const x=parseHtml(p.q);if(x.t!=='mul'||x.fs.length!==2)throw new Error('形');const A=val(x.fs[0].x),B=val(x.fs[1].x);
 const T=A.ms().map(m=>new P([m])).find(t=>A.sub(t).ms().length===1&&B.sub(t).ms().length===1);if(!T)throw new Error('共通な項');
 const a=A.sub(T),b=B.sub(T);const bn=b.ms()[0].c.sgn()<0;const tm=T.ms()[0];const bare=tm.c.eq(ONE)&&Object.keys(tm.v).length===1&&tm.r===1;
 const sum='('+ph(a)+(bn?' '+MINUS+' '+ph(b.neg()):' + '+ph(b))+')';
 const lines=[E(sqB(T)+SUP(2)+' + '+sum+(bare?ph(T):' × '+ph(T))+' + '+phPar(a)+' × '+phPar(b))];
 const res=val(x);lines.push(E(ph(res)));return {lines,vals:[res]};};
/* 置き換えによる展開 */
function quadInM(r1,r2,M){/* (M + r1)(M + r2) を M の式で */const s=r1.add(r2),t=r1.mul(r2);const Mh='('+ph(M)+')';
 let h=Mh+SUP(2);if(!s.isZero()){const m=s.ms()[0];const neg=m.c.sgn()<0;const sh=ph(neg?s.neg():s);h+=(neg?' '+MINUS+' ':' + ')+(sh==='1'?'':sh)+Mh}
 if(!t.isZero()){const ms=t.ms();const neg=ms[0].c.sgn()<0;h+=(neg?' '+MINUS+' ':' + ')+ph(neg?t.neg():t)}return h}
G['expansion/replace']=p=>{const x=parseHtml(p.q);let A,B;
 if(x.t==='pow'){A=val(x.b);B=A}else if(x.t==='mul'&&x.fs.length===2){A=val(x.fs[0].x);B=val(x.fs[1].x)}else throw new Error('形');
 let M;if(x.t==='pow'){const ms=x.b.t==='par'?val(x.b.x).ms():A.ms();const keep=ms.filter(m=>Object.keys(m.v).length);M=new P(keep.length>=2?keep.slice(0,2):ms.slice(0,2))}
 else{M=new P(A.ms().filter(m=>B.ms().some(n=>new P([m]).sub(new P([n])).isZero())))}
 if(M.ms().length<2&&x.t==='mul'){const C=M,r=A.sub(C);if(!B.sub(C).eq(r.neg())||r.ms().length<2)throw new Error('置き換え');
  const lines=[N(ph(r)+' = M とおくと'),E(sqB(C)+SUP(2)+' '+MINUS+' ('+ph(r)+')'+SUP(2))];const res=val(x);lines.push(E(ph(C.mul(C))+' '+MINUS+' ('+ph(r.mul(r))+')'));lines.push(E(ph(res)));return {lines,vals:[res]};}
 if(M.ms().length<2)throw new Error('置き換え');
 const r1=A.sub(M),r2=B.sub(M);const lines=[N(ph(M)+' = M とおくと')];
 lines.push(E(quadInM(r1,r2,M)));const res=val(x);lines.push(E(ph(res)));return {lines,vals:[res]};};
/* 多項式 ÷ 単項式（逆数のかけ算に） */
G['expansion/divide']=p=>{const x=parseHtml(p.q);if(x.t!=='mul'||x.fs.length!==2||x.fs[1].op!=='÷')throw new Error('形');
 const Np=val(x.fs[0].x),D=val(x.fs[1].x);if(D.ms().length!==1)throw new Error('単項式');const m=D.ms()[0],c=m.c,neg=c.sgn()<0;
 const dAbs=monoAbs({c:q(Math.abs(c.n)),v:m.v,r:m.r});const rec=FR(String(c.d),dAbs);
 const lines=[E('('+ph(Np)+') × '+(neg?'('+MINUS+rec+')':rec))];
 lines.push(E(sortMs(Np.ms()).map((t,i)=>{const s=t.c.sgn()*(neg?-1:1);return sgnJoin(i,s<0)+FR(monoAbs(t)+(c.d===1?'':' × '+c.d),dAbs)}).join('')));
 const res=val(x);lines.push(E(ph(res)));return {lines,vals:[res]};};
/* 乗法公式を使った数の計算 */
function nearRound(n){for(const b of [1000,100,10]){const r=Math.round(n/b)*b;if(r>0&&Math.abs(n-r)<=Math.max(5,b/10))return r}return null}
G['expansion/numeric']=p=>{const x=parseHtml(eqOf(p.q));const lines=[];const res=val(x);const pm=d=>d<0?' '+MINUS+' '+(-d):' + '+d;
 if(x.t==='pow'){const n=val(x.b).cv().n,B=nearRound(n),d=n-B;
  lines.push(E('('+B+pm(d)+')'+SUP(2)));lines.push(E(B+SUP(2)+(d<0?' '+MINUS+' ':' + ')+'2 × '+B+' × '+Math.abs(d)+' + '+Math.abs(d)+SUP(2)));lines.push(E((B*B)+pm(2*B*d)+' + '+d*d))}
 else if(x.t==='mul'&&x.fs.length===2){const a=val(x.fs[0].x).cv().n,b=val(x.fs[1].x).cv().n;
  if((a+b)%2===0&&nearRound((a+b)/2)===(a+b)/2){const B=(a+b)/2,d=Math.abs(a-B);lines.push(E('('+B+' + '+d+')('+B+' '+MINUS+' '+d+')'));lines.push(E(B+SUP(2)+' '+MINUS+' '+d+SUP(2)));lines.push(E((B*B)+' '+MINUS+' '+d*d))}
  else{const B=nearRound(a),u=a-B,v=b-B;lines.push(E('('+B+pm(u)+')('+B+pm(v)+')'));lines.push(E(B+SUP(2)+' + ('+(u<0?MINUS+(-u):u)+pm(v)+') × '+B+' + '+(u<0?'('+MINUS+(-u)+')':u)+' × '+(v<0?'('+MINUS+(-v)+')':v)));lines.push(E((B*B)+pm((u+v)*B)+pm(u*v)))}}
 else throw new Error('形');
 lines.push(E(qHtml(res.cv())));return {lines,vals:[res]};};
/* 因数分解（共通因数・公式・二文字） */
function monoGcd(ms){const g=ms.reduce((a,m)=>gcd(a,m.c.n),0);const vs={};const keys=[...new Set(ms.flatMap(m=>Object.keys(m.v)))];for(const k of keys){const e=Math.min(...ms.map(m=>m.v[k]||0));if(e>0)vs[k]=e}
 const sg=sortMs(ms)[0].c.sgn()<0?-1:1;return new P([{c:q(sg*g),v:vs,r:1}])}
function isSq(m){const r=Math.round(Math.sqrt(Math.abs(m.c.n)));return m.c.isInt()&&r*r===Math.abs(m.c.n)&&Object.values(m.v).every(e=>e%2===0)&&m.r===1}
function sqRoot(m){return new P([{c:q(Math.round(Math.sqrt(Math.abs(m.c.n)))),v:Object.fromEntries(Object.entries(m.v).map(([k,e])=>[k,e/2])),r:1}])}
const linH=(X,k)=>'('+ph(X.add(k))+')';
/* 多項式 R を因数分解：{factors:[{p,e}], lines} */
function factorRest(R,pre,lines){const ms=sortMs(R.ms());const brace=s=>pre?pre+'{'+s+'}':s;
 if(ms.length===2){const [m1,m2]=ms;if(isSq(m1)&&isSq(m2)&&m1.c.sgn()>0&&m2.c.sgn()<0){const A=sqRoot(m1),B=sqRoot(m2);lines.push(E(brace(sqB(A)+SUP(2)+' '+MINUS+' '+sqB(B)+SUP(2))));return [{p:A.add(B),e:1},{p:A.sub(B),e:1}]}}
 if(ms.length===3){const [m1,m2,m3]=ms;
  if(isSq(m1)&&isSq(m3)&&m1.c.sgn()>0&&m3.c.sgn()>0){const A=sqRoot(m1),B=sqRoot(m3);const two=A.mul(B).scale(q(2));if(new P([m2]).eq(two)||new P([m2]).eq(two.neg())){const neg=m2.c.sgn()<0;
    lines.push(E(brace(sqB(A)+SUP(2)+(neg?' '+MINUS+' ':' + ')+'2 × '+ph(A)+' × '+ph(B)+' + '+sqB(B)+SUP(2))));return [{p:neg?A.sub(B):A.add(B),e:2}]}}
  if(m1.c.eq(ONE)&&Object.values(m1.v).reduce((a,b)=>a+b,0)===2&&Object.keys(m1.v).length===1){const X=new P([{c:ONE,v:{...Object.fromEntries(Object.entries(m1.v).map(([k,e])=>[k,1]))},r:1}]);
   const u=new P([m2]).div(X),w=new P([m3]);// u = s·Y, w = t·Y²
   const Y=new P([{c:ONE,v:u.ms()[0].v,r:1}]);const s=u.ms()[0].c,t=w.div(Y.mul(Y));if(!t.isConst())return null;const pr=pairFor(s,t.cv());if(!pr)return null;
   lines.push(N('たして '+qHtml(s)+'、かけて '+qHtml(t.cv())+' になる2数は '+qHtml(q(pr[0]))+' と '+qHtml(q(pr[1]))));
   const f1=X.add(Y.scale(q(pr[0]))),f2=X.add(Y.scale(q(pr[1])));return f1.eq(f2)?[{p:f1,e:2}]:[{p:f1,e:1},{p:f2,e:1}]}}
 return null}
function factorHtml(cm,fs){const c=ph(cm);let h=(c==='1'?'':c===MINUS+'1'?MINUS:c);for(const f of fs)h+='('+ph(f.p)+')'+(f.e===2?SUP(2):'');return h}
function factorGeneral(v,lines){const cm=monoGcd(v.ms());const unit=cm.eq(P.c(1));const R=unit?v:v.div(cm);const pre=unit?'':ph(cm);
 if(!unit)lines.push(E(pre+'('+ph(R)+')'));
 const fs=factorRest(R,pre,lines);if(!fs){if(unit)throw new Error('因数分解');return {cm,fs:[{p:R,e:1}]}}
 lines.push(E(factorHtml(cm,fs)));return {cm,fs}}
const oldCommon=G['factorization/common'],oldProduct=G['factorization/product'],oldSquare=G['factorization/square'],oldGroup=G['factorization/group'];
function routeFactor(old){return p=>{const v=val(parseHtml(p.q));if(v.vars().join()==='x')return old(p);const lines=[];factorGeneral(v,lines);return {lines,vals:[v],factored:true}}}
G['factorization/common']=routeFactor(oldCommon);G['factorization/product']=routeFactor(oldProduct);
G['factorization/square']=p=>{const v=val(parseHtml(p.q));if(v.vars().join()==='x'&&v.numGcd()>1){const lines=[];factorGeneral(v,lines);return {lines,vals:[v],factored:true}}return routeFactor(oldSquare)(p)};
G['factorization/group']=p=>{const x=parseHtml(p.q);const v=val(x);
 // M² + pM + q
 if(x.t==='add'&&x.terms.length===3&&x.terms[0].x.t==='pow'&&x.terms[0].x.b.t==='par'){const M=val(x.terms[0].x.b);const lines=[N(ph(M)+' = M とおくと')];
  const t1=x.terms[1],k=val(t1.x).sub(P.c(0));const pcoef=val(t1.x.t==='mul'?t1.x.fs[0].x:{t:'num',v:ONE}).cv().mul(q(t1.s));const qq=val(x.terms[2].x).cv().mul(q(x.terms[2].s));
  const pr=pairFor(pcoef,qq);if(!pr)throw new Error('2数');
  const Mh=k=>'(M'+(k<0?' '+MINUS+' '+(-k):' + '+k)+')';lines.push(N('M'+SUP(2)+(pcoef.sgn()<0?' '+MINUS+' ':' + ')+(pcoef.abs().eq(ONE)?'':qHtml(pcoef.abs()))+'M'+(qq.sgn()<0?' '+MINUS+' ':' + ')+qHtml(qq.abs())+' = '+Mh(pr[0])+Mh(pr[1])));
  const Mt='('+ph(M)+')';const sh=k=>'('+ph(M)+(k<0?' '+MINUS+' '+(-k):' + '+k)+')';lines.push(E(sh(pr[0])+sh(pr[1])));
  const f1=M.add(P.c(q(pr[0]))),f2=M.add(P.c(q(pr[1])));lines.push(E(f1.eq(f2)?'('+ph(f1)+')'+SUP(2):'('+ph(f1)+')('+ph(f2)+')'));return {lines,vals:[v],factored:true};}
 // 4つの項を2つずつ組み合わせる
 if(x.t==='add'&&x.terms.length===4){const ts=x.terms.map(t=>val(t.x).scale(q(t.s)).ms()[0]);const g1=monoGcd([ts[0],ts[1]]);let g2=monoGcd([ts[2],ts[3]]);
  const R1=new P([ts[0],ts[1]]).div(g1);let R2=new P([ts[2],ts[3]]).div(g2);if(R2.eq(R1.neg())){g2=g2.neg();R2=R1}if(!R2.eq(R1))throw new Error('組み合わせ');
  const lines=[];const g2n=g2.ms()[0].c.sgn()<0;const gH=g=>{const h=ph(g);return h==='1'?'':h===MINUS+'1'?MINUS:h};
  lines.push(E(gH(g1)+'('+ph(R1)+')'+(g2n?' '+MINUS+' ':' + ')+gH(g2n?g2.neg():g2)+'('+ph(R1)+')'));
  lines.push(E('('+ph(R1)+')('+ph(g1.add(g2))+')'));return {lines,vals:[v],factored:true};}
 return oldGroup(p);};
/* 式の値（因数分解・乗法公式を利用） */
function envP(h){const env={};for(const seg of split(toksOf(h),[',']))if(seg.length>=3&&seg[0].t==='var'&&isSym(seg[1],'='))env[seg[0].s]=val(parse(seg.slice(2)));return env}
function substP(v,env){let out=v;for(const k in env)out=out.subst(k,env[k]);return out}
function valueByFactor(p){const c=cond(p.q).replace(/[：:]\s*$/,'');const expr=stripCond(p.q);const lines=[];
 if(!c){const x=parseHtml(eqOf(expr));const v=val(x);if(x.t!=='add'||x.terms.length!==2)throw new Error('形');
  const ab=x.terms.map(t=>val(t.x.t==='pow'?t.x.b:t.x).cv());const [a,b]=ab;lines.push(E('('+qHtml(a)+' + '+qHtml(b)+')('+qHtml(a)+' '+MINUS+' '+qHtml(b)+')'));lines.push(E(qHtml(a.add(b))+' × '+qHtml(a.sub(b))));lines.push(E(qHtml(v.cv())));return {lines,vals:[v]}}
 const env=envP(c);const X=parseHtml(expr);const v=val(X);const res=substP(v,env);const fl=[];let shown;
 const rootNotes=gs=>{const rr={};{const tt=plainT(c);let mm;const re2=/([a-z])\s*=\s*([^，、,：:]+)/g;while((mm=re2.exec(tt)))rr[mm[1]]=mm[2].trim()}
    const vs=Object.keys(rr);if(vs.length===2&&vs.some(k=>/√/.test(rr[k]))){const [a,b]=vs;const pa='('+rr[a]+')',pb='('+rr[b]+')';
     for(const g of gs){if(g.isConst())continue;const h=plainT(ph(g)).replace(/\s+/g,' ').trim();let t=null;
      if(h===a+b||h===b+a)t=pa+pb;else if(h===a+' + '+b)t=pa+' + '+pb;else if(h===a+' − '+b)t=pa+' − '+pb;if(!t)continue;
      let mid='';const m1=rr[a].match(/^(.+?) \+ (.+)$/),m2=rr[b].match(/^(.+?) − (.+)$/);
      if((h===a+b||h===b+a)&&m1&&m2&&m1[1]===m2[1]&&m1[2]===m2[2]){const sq=x=>/^\d+$/.test(x)?x+SUP(2):'('+x+')'+SUP(2);mid=' = '+sq(m1[1])+' − '+sq(m1[2])}
      lines.push(N(ph(g)+' = '+t+mid+' = '+ph(substP(g,env))))}}};
 const vars=v.vars();
 // x² + y² = (x + y)² − 2xy
 const xx=vars.length===2?P.x(vars[0]).pow(2).add(P.x(vars[1]).pow(2)):null;
 if(xx&&v.eq(xx)){const s=P.x(vars[0]).add(P.x(vars[1])),pr=P.x(vars[0]).mul(P.x(vars[1]));lines.push({k:'expr0',h:'('+ph(s)+')'+SUP(2)+' '+MINUS+' 2'+ph(pr)});rootNotes([s,pr]);
  const sv=substP(s,env),pv=substP(pr,env);lines.push(E(sqB(sv)+SUP(2)+' '+MINUS+' 2 × '+phPar(pv)));lines.push(E(ph(sv.pow(2))+' '+MINUS+' '+phPar(pv.scale(q(2))).replace(/^\((.*)\)$/,'($1)')));}
 else{const tmp=[];const f=factorGeneral(v,tmp);lines.push({k:'expr0',h:factorHtml(f.cm,f.fs)});
  /* 値を代入した形（例：(7 − 9)²）を、計算する前に1行見せる */
  {const raw={};{const tt=plainT(c);let mm;const re=/([a-z])\s*=\s*([−-]?[0-9.]+)(?![0-9.\/√])/g;while((mm=re.exec(tt)))raw[mm[1]]=mm[2].replace('-',MINUS)}
   const subT=g=>{const ms=sortMs(g.ms());let h='';for(let i=0;i<ms.length;i++){const m=ms[i],ks=Object.keys(m.v);if(m.r!==1||ks.length>1||(ks.length===1&&m.v[ks[0]]!==1)||!(ks.length===0||env[ks[0]]))return null;const neg=m.c.sgn()<0,ac=m.c.sgn()<0?m.c.neg():m.c;let body;if(!ks.length)body=qHtml(ac);else{const vv=env[ks[0]];const vh=raw[ks[0]]?(/^−/.test(raw[ks[0]])?'('+raw[ks[0]]+')':raw[ks[0]]):phPar(vv);if(!vv.isConst())return null;body=(ac.eq(ONE)?'':qHtml(ac)+' × ')+vh}h+=i===0?(neg?MINUS:'')+body:(neg?' '+MINUS+' ':' + ')+body}return h};
   const sp=[];let ok=true;const cmS=f.cm.isConst()?null:subT(f.cm);if(!f.cm.isConst()){if(cmS===null)ok=false;else sp.push(f.cm.ms().length>1?'('+cmS+')':cmS)}else{const c0=ph(f.cm);if(c0!=='1')sp.push(c0===MINUS+'1'?MINUS:c0)}
   for(const g of f.fs){const t=subT(g.p);if(t===null){ok=false;break}sp.push('('+t+')'+(g.e===2?SUP(2):''))}
   if(ok&&sp.length)lines.push(E(sp.join(f.cm.isConst()?'':' × ').replace(/\) \(/g,')(')));
   /* 根号をふくむ値（x = √3 + √2 など）のときは、因数ごとに代入した計算を1行ずつ見せる */
   if(!(ok&&sp.length))rootNotes([f.cm,...f.fs.map(x=>x.p)]);}
  const parts=[];const cmv=substP(f.cm,env);if(!cmv.eq(P.c(1)))parts.push(phPar(cmv));for(const g of f.fs){const gv=substP(g.p,env);parts.push(g.e===2?sqB(gv)+SUP(2):phPar(gv))}
  lines.push(E(parts.join(' × ').replace(/^\((−[^()]*)\)(?!<sup)/,'$1')));}
 lines.push(E(ph(res)));return {lines,vals:[res],start:res,start0:v};}
G['factorization/value']=valueByFactor;G['root/value']=valueByFactor;
/* 平方根の大小 */
G['root/compare']=p=>{const t=plainT(p.q);
 const mc=/([\d.]+)\s*<\s*√n\s*<\s*([\d.]+)/.exec(t);if(mc){const a=Number(mc[1]),b=Number(mc[2]);const cnt=b*b-a*a-1;return {lines:[N(a+SUP(2)+' < n < '+b+SUP(2)+' より、'+(a*a)+' < n < '+(b*b))],check:{kind:'text',expect:cnt+' 個'}}}
 const items=split(toksOf(p.q),[',']).map(s=>val(parse(s)));
 const raw=t.split(/[，,、]/).map(x=>x.trim().split(/\s+/)[0]).filter(Boolean);/* 問題に書いてある形のまま2乗する（√76 を 2√19 に直さない） */
 const sq=items.map((v,i)=>{const a=numOf(v)<0?v.neg():v;let lab=raw.length===items.length?raw[i].replace(/^[−-]\s*/,''):'';const shown=lab?(/[√\/]/.test(lab)&&!/^√\d+$/.test(lab)||/^√\d+$/.test(lab)?'('+lab+')':lab):sqB(a);return shown+SUP(2)+' = '+qHtml(a.mul(a).cv())});
 const lines=[N(sq.join('、'))];if(items.some(v=>numOf(v)<0))lines.push(N('負の数は、絶対値が大きいほど小さい'));
 return {lines,vals:[],check:{kind:'order',items}};};
/* √ の中を整数にする自然数 n */
G['root/natural']=p=>{const t=plainT(p.q).replace(/\s+/g,'');const lines=[];let m,vals;
 if(/class="frac"/.test(p.q)){const a=Number((/class="top">(\d+)</.exec(p.q)||[])[1]);const all=[];for(let n=1;n<=a;n++)if(a%n===0&&Number.isInteger(Math.sqrt(a/n)))all.push(n);
  lines.push(N(a+' = '+powForm(factorize(a))));if(/最小/.test(t)){lines.push(N('n = '+all[0]+' のとき '+a+' ÷ '+all[0]+' = '+(a/all[0])+' = '+Math.sqrt(a/all[0])+SUP(2)));vals=[P.c(all[0])]}else{vals=all.map(n=>P.c(n));lines.push(N(all.map(n=>a+' ÷ '+n+' = '+(a/n)+' = '+Math.sqrt(a/n)+SUP(2)).join('、')))}}
 else if((m=/√(\d+)[−-]n/.exec(t))){const a=Number(m[1]);const sqs=[];for(let k=1;k*k<a;k++)sqs.push(k*k);if(!/自然数となる/.test(t))sqs.unshift(0);
  lines.push(N(a+' '+MINUS+' n = '+sqs.join('、')));vals=sqs.map(s=>P.c(a-s))}
 else if((m=/√(\d+)n/.exec(t))){const a=Number(m[1]),f=factorize(a),c={};f.forEach(x=>c[x]=(c[x]||0)+1);const odd=Object.keys(c).map(Number).filter(x=>c[x]%2),n=odd.reduce((x,y)=>x*y,1);
  lines.push(N(a+'n = '+powForm(f)+' × n'));lines.push(N('n = '+n+' のとき '+a+'n = '+(a*n)+' = '+Math.sqrt(a*n)+SUP(2)));vals=[P.c(n)]}
 else throw new Error('形');return {lines,vals};};
/* 整数部分・小数部分・近似値 */
G['root/parts']=p=>{const t=plainT(p.q).replace(/\s+/g,'');let m;const lines=[];
 if((m=/√(\d+)=([\d.]+)として/.exec(t))){const r=Number(m[1]),ap=qDecS(m[2]);const x=parseHtml(p.q.split('として')[1].replace(/^[\s、，,]+/,''));const v=val(x);const k=v.div(P.sqrt(q(r)));if(!k.isConst())throw new Error('近似');
  lines.push(N(ah(x)+' = '+ph(v)));const res=k.cv().mul(ap);lines.push(N(ph(v)+' = '+qHtml(k.cv())+' × '+m[2]+' = '+K.decStr(res)));return {lines,vals:[P.c(res)]}}
 const n=Number((/√(\d+)/.exec(t)||[])[1]);const k=Math.floor(Math.sqrt(n));lines.push(N('√'+(k*k)+' < √'+n+' < √'+((k+1)*(k+1))+' より、'+k+' < √'+n+' < '+(k+1)));
 if(/小数部分/.test(t+(p.ins||''))){lines.push(N('小数部分は √'+n+' '+MINUS+' '+k));return {lines,vals:[P.sqrt(q(n)).sub(P.c(k))]}}
 return {lines,vals:[P.c(k)]};};
function qDecS(s){return K.qDec(s)}
/* 解から係数ともう一つの解 */
G['quadratic/coefficient']=p=>{const c=plainT(cond(p.q));const h=stripCond(p.q).replace(/[，,]\s*$/,'');const [Ln,Rn]=sides(h);const d=val(Ln).sub(val(Rn));
 const roots=[...c.matchAll(/(−|-)?\d+/g)].map(m=>q(Number(m[0].replace('−','-'))));const lines=[];
 if(d.vars().includes('b')){const [r1,r2]=roots;const f1=P.x('x').sub(P.c(r1)),f2=P.x('x').sub(P.c(r2));lines.push(N('解が '+qHtml(r1)+' と '+qHtml(r2)+' だから'));
  lines.push(EQ('('+ph(f1)+')('+ph(f2)+') = 0'));const e=f1.mul(f2);lines.push(EQ(ph(e)+' = 0'));const a=e.coef('x',1).isZero()?ZERO:e.coef('x',1).cv(),b=e.coef('x',0).cv();
  lines.push(N('係数を比べて a = '+qHtml(a)+'、b = '+qHtml(b)));return {lines,vals:[P.c(a),P.c(b)],sys:{eqs:[],sol:{x:r1,a,b}}}}
 const r=roots[0];lines.push(N('x = '+qHtml(r)+' を代入して'));const sL=subNode(Ln,{x:r}),sR=subNode(Rn,{x:r});lines.push(EQ(ahs(sL,false)+' = '+ahs(sR,false)));
 {const t=ph(val(sL))+' = '+ph(val(sR));if(t.replace(/<[^>]+>/g,'')!==(ahs(sL,false)+' = '+ahs(sR,false)).replace(/<[^>]+>/g,''))lines.push(EQ(t))}
 const a=solveLinear(val(sL),val(sR),'a',lines);const e=d.subst('a',P.c(a));lines.push(N('a = '+qHtml(a)+' をもとの式に代入して'));lines.push(EQ(ph(e)+' = 0'));
 const A=e.coef('x',2).cv(),B=e.coef('x',1).isZero()?ZERO:e.coef('x',1).cv();const other=B.neg().div(A).sub(r);
 const f1=P.x('x').sub(P.c(r)),f2=P.x('x').sub(P.c(other));if(A.eq(ONE))lines.push(EQ('('+ph(f1)+')('+ph(f2)+') = 0'));
 lines.push(N('もう一つの解は x = '+qHtml(other)));return {lines,vals:[P.c(a),P.c(other)],sys:{eqs:[],sol:{x:other,a}}};};
/* 比例・反比例・y = ax² の式を求める */
function fnFormula(p){const t=p.q;const m=/x = ([\s\S]+?) のとき y = ([\s\S]+)$/.exec(t);if(!m)throw new Error('形');const X=val(parseHtml(m[1])).cv(),Y=val(parseHtml(m[2])).cv();
 const lines=[];let a,res,form;
 if(/反比例/.test(plainT(t))){form=FR('a','x');a=Y.mul(X);lines.push(N('y = '+form+' より a = xy、これに x = '+qHtml(X)+'、y = '+qHtml(Y)+' を代入して'));lines.push(EQ('a = '+parC(X)+' × '+parC(Y)));lines.push(EQ('a = '+qHtml(a)));res=P.c(a).div(P.x('x'))}
 else if(/2乗に比例|<sup/.test(t)&&/2乗/.test(plainT(t))){a=Y.div(X.mul(X));lines.push(N('y = ax'+SUP(2)+' に x = '+qHtml(X)+'、y = '+qHtml(Y)+' を代入して'));lines.push(EQ(qHtml(Y)+' = a × '+parC(X)+SUP(2)));{const X2=X.mul(X);if(!X2.eq(ONE)){lines.push(EQ(qHtml(X2)+'a = '+qHtml(Y)));lines.push(EQ('a = '+parC(Y)+' × '+qHtml(ONE.div(X2))))}}lines.push(EQ('a = '+qHtml(a)));res=P.x('x').pow(2).scale(a)}
 else{a=Y.div(X);lines.push(N('y = ax に x = '+qHtml(X)+'、y = '+qHtml(Y)+' を代入して'));lines.push(EQ(qHtml(Y)+' = a × '+parC(X)));if(!X.eq(ONE)){lines.push(EQ((X.eq(ONE.neg())?MINUS:qHtml(X))+'a = '+qHtml(Y)));lines.push(EQ('a = '+parC(Y)+' × '+parC(ONE.div(X))))}lines.push(EQ('a = '+qHtml(a)));res=P.x('x').scale(a)}
 return {lines,vals:[res],cmpFn:true,sys:{eqs:[],sol:{a}}};}
G['proportion/formula']=G['inverse/formula']=G['square_function/formula']=fnFormula;

/* ===== 検算 ===== */
function evalF(x,env){
 switch(x.t){case 'num':return x.v.v;case 'var':if(!(x.n in env))throw new Error('未定義 '+x.n);return env[x.n];
  case 'add':return x.terms.reduce((s,t)=>s+t.s*evalF(t.x,env),0);
  case 'mul':return x.fs.reduce((s,f,i)=>i===0?evalF(f.x,env):f.op==='÷'?s/evalF(f.x,env):s*evalF(f.x,env),1);
  case 'neg':return -evalF(x.x,env);case 'par':return evalF(x.x,env);case 'pow':return Math.pow(evalF(x.b,env),evalF(x.e,env));
  case 'sqrt':return Math.sqrt(evalF(x.x,env));case 'frac':return evalF(x.n,env)/evalF(x.d,env)}
 throw new Error('?')}
const near=(a,b)=>Math.abs(a-b)<=1e-7*Math.max(1,Math.abs(a),Math.abs(b));
function verify(p,r){
 const why=s=>({ok:false,why:s});
 // 答え
 if(r.check&&r.check.kind==='none')return {ok:true};
 if(r.check&&r.check.kind==='text'){const norm=h=>String(h).replace(/<[^>]+>/g,'').replace(/[\s　]/g,'').replace(/-/g,'−').replace(/，/g,',');return norm(p.a)===norm(r.check.expect)?{ok:true}:why('答えが違う: '+r.check.expect)}
 if(r.check&&r.check.kind==='order'){
  const h=String(p.a).replace(/<span class="given-condition">[\s\S]*?<\/span>/g,'');const toks=tokenize(h);const parts=split(toks,['<','>']);const rel=toks.filter((t,i)=>isSym(t,['<','>'])).map(t=>t.s);
  let vs;try{vs=parts.map(s=>numOf(val(parse(s))))}catch(e){return why('答えが読めない')}
  for(let i=0;i<rel.length;i++){if(rel[i]==='<'?!(vs[i]<vs[i+1]-1e-12):!(vs[i]>vs[i+1]+1e-12))return why('大小が違う')}
  const want=r.check.items.map(numOf).sort((a,b)=>a-b),got=vs.slice().sort((a,b)=>a-b);if(want.length!==got.length||want.some((v,i)=>Math.abs(v-got[i])>1e-12))return why('数が違う');
  return {ok:true};
 }
 if(r.check&&r.check.kind==='transform'){
  const {tv,orig,ans}=r.check;const ansR=sides(ans.replace(/^\s*/,''))[1];
  const vars=[...new Set((JSON.stringify(orig).match(/"n":"[a-zA-Z]"/g)||[]).map(s=>s.slice(5,6)))];
  for(let t=0;t<3;t++){const env={};vars.forEach((v,i)=>env[v]=1.37+i*0.71+t*0.53);
   const myLast=r.lines.filter(l=>l.k==='eq').pop();const myR=myLast?sides(myLast.h)[1]:null;
   env[tv]=evalF(ansR,env);const l=evalF(orig[0],env),rr=evalF(orig[1],env);if(!near(l,rr))return why('答えが式を満たさない');
   for(const ln of r.lines.filter(l=>l.k==='eq')){const [A,B]=sides(ln.h);if(!near(evalF(A,env),evalF(B,env)))return why('途中の式 '+ln.h)}
   if(myLast){const mL=sides(myLast.h)[0];if(!(mL.t==='var'&&mL.n===tv))return why('最後が '+tv+' = でない')}}
  return {ok:true};
 }
 let ans;try{ans=answerVals(p.a)}catch(e){return why('答えが読めない '+e.message)}
 if(r.cmpFn){// 一次関数の式 y = ax + b
  const rhs=sides(p.a)[1];if(!val(rhs).eq(r.vals[0]))return why('式が違う');}
 else if(r.cmp==='value'){const a=answerVals(p.a);if(!(a.length===1&&a[0].eq(r.vals[0])))return why('値が違う')}
 else if(!sameVals(r.vals,ans))return why('答えが違う: '+r.vals.map(v=>ph(v)).join(',')+' / '+ans.map(v=>ph(v)).join(','));
 // 途中の式
 let start=null;try{start=val(parseHtml(p.s==='add'||p.u==='positive_negative'?eqOf(p.q):p.q))}catch(e){}
 const sol=r.sys?r.sys.sol:null;
 for(const l of r.lines){
  if(l.k==='expr0'){let v;try{v=val(parseHtml(l.h))}catch(e){return why('途中式が読めない '+l.h)}if(!v.eq(r.start0))return why('途中式の値がちがう '+l.h)}
  if(l.k==='expr'&&r.start)start=r.start;
  if(l.k==='expr'){if(!start)return why('もとの式が読めない');let v;try{v=val(parseHtml(l.h))}catch(e){return why('途中式が読めない '+l.h+' '+e.message)}if(!v.eq(start))return why('途中式の値がちがう '+l.h)}
  if(l.k==='eqv'){/* y = … の連鎖：右辺が答えと同じ値 */let v;try{v=val(sides(l.h)[1])}catch(e){return why('読めない '+l.h)}if(!v.eq(r.vals[0])&&!r.lines.every(x=>x.k!=='eqv'))return why('値の連鎖 '+l.h)}
  if(l.k==='eq'){
   const variants=l.h.includes('±')?[l.h.replace(/±/g,'+'),l.h.replace(/±/g,'−')]:[l.h];
   const sols=sol?[sol]:r.vals.map(v=>({x:v}));
   const vname=(l.h.match(/\b([a-z])\b/)||[])[1];
   for(const hh of variants){
    let A,B;try{[A,B]=sides(hh)}catch(e){return why('等式が読めない '+hh)}
    const okAny=sols.some(s=>{try{const env={};for(const k in s){env[k]=s[k] instanceof P?s[k]:P.c(s[k])}
      let d=val(A).sub(val(B));for(const k in env){if(k==='x'&&r.coefVar){}d=d.subst(k,env[k])}
      // a の方程式（係数を求める）は a に答えを入れる
      if(d.vars().includes('a'))d=d.subst('a',r.vals[0]);
      return d.isZero()}catch(e){return false}});
    if(!okAny)return why('等式が成り立たない '+hh);
   }
  }
 }
 return {ok:true};
}
const DROP_EQ_FOR_A=new Set(['proportion/coefficient','inverse/coefficient','linear_function/coefficient','square_function/coefficient']);
function solve(p){
 const key=p.u+'/'+p.s;const g=G[key];if(!g)return {ok:false,why:'未対応'};
 let r;try{r=g(p)}catch(e){return {ok:false,why:'作れない '+e.message}}
 if(p.u==='quadratic'&&r.vals)r.vals=uniqP(r.vals);
 if(DROP_EQ_FOR_A.has(key)){r.sys={sol:{a:r.vals[0]}}}
 if(key.startsWith('linear_function/intersection')){r.sys={sol:{x:r.vals[0],y:r.vals[1]}}}
 r.lines=r.lines.filter((l,i,a)=>i===0||l.h!==a[i-1].h);
 const v=verify(p,r);
 if(!v.ok)return {ok:false,why:v.why,lines:r.lines};
 /* 因数分解：途中式の最後の行を、答えと同じ因数の並びにそろえる */
 if(r.factored&&r.lines.length){const L=r.lines[r.lines.length-1];const fz=h=>{const t=String(h).replace(/<[^>]+>/g,'').replace(/&minus;|−/g,'-').replace(/\s+/g,'');const i=t.indexOf('(');if(i<0)return null;const fs=t.slice(i).match(/\([^()]*\)\d?/g)||[];if(fs.join('')!==t.slice(i))return null;return t.slice(0,i)+'|'+fs.sort().join('')};
  const a=fz(p.a),b=fz(L.h);if(L.k==='expr'&&a&&a===b&&String(L.h)!==String(p.a))L.h=String(p.a)}
 return {ok:true,lines:r.lines};
}
return {solve};
})();
if(typeof module!=='undefined')module.exports=KSteps;
