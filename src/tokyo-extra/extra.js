/* 都立入試 大問1・3・4・5の新作（定期アップデートで足していく）。報告書が示す各大問のねらいは残し、過去問の場面・数値はなぞらない。 */
(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else{root.registerTokyoExamExtra=m.register;root.TokyoExamExtraVerifier=m.verifier;}})(globalThis,function(){
 'use strict';
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),fr=(n,d)=>{const g=gcd(n,d);return [n/g,d/g]},ft=f=>f[1]===1?String(f[0]):f[0]+'/'+f[1];
 const U='https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/';
 const ref1=(year,file)=>[{year,section:1,item:'問7の同系統応用（本型そのものの出題実績を意味しない）',url:U+file,diagramReviewed:true,solutionReviewed:true}];
 const DICE='ただし、大小2つのさいころはともに、1から6までのどの目が出ることも同様に確からしいものとする。';
 /* ---- 確率：数え上げは検算と同じ関数で行う ---- */
 const COUNT={
  'xt-prob-dice-point':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(m.kind==='hyp'?a*b===m.k:(m.kind==='below'?2*b<a+2*m.t:2*b>a+2*m.t))y++;return [y,36]},
  'xt-prob-two-bags':m=>{let y=0;for(const a of m.A)for(const b of m.B){const n=10*a+b;if(m.kind==='prime'?n>1&&[...Array(n).keys()].slice(2).every(d=>n%d):m.kind==='square'?Number.isInteger(Math.sqrt(a*b)):a%b===0)y++}return [y,m.A.length*m.B.length]},
  'xt-prob-coins-sum':m=>{let y=0;for(let s=0;s<8;s++){let t=0;m.coins.forEach((c,i)=>{if(s>>i&1)t+=c});if(m.ge?t>=m.t:t<=m.t)y++}return [y,8]},
  'xt-prob-dice-remainder':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if((m.swap?b%a:a%b)===m.r)y++;return [y,36]},
  'xt-prob-hexagon-walk':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const pos=(m.mode==='sum'?a+b:a*b)%6;if(pos===m.target)y++}return [y,36]}
 };
 /* ---- 確率以外：答えを元データから計算しなおす ---- */
 const SOLVE={
  'xt-data-add-one':m=>m.mode==='median'?2*m.target-m.v[3]:8*m.target-m.v.reduce((x,y)=>x+y,0)
 };
 const num=v=>Number.isInteger(v)?String(v):String(Math.round(v*10)/10);
 const DEFS=[
  {id:'xt-data-add-one',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'1つ加えたデータと代表値',method:'加えた値を x とし、並べ替えたときの位置や合計から x の式をつくる。',year:2022,file:'02_mondai',gen(H){
   const C=[['7人の生徒が先週、家で読書をした時間','分',20,95],['ある売店で7日間に売れ残ったおにぎりの個数','個',3,30],['7人の生徒が1か月に図書室で借りた本の冊数','冊',1,16],['7人の生徒が1分間にとんだ縄とびの回数','回',60,150],['7人の生徒の家から学校まで歩いてかかる時間','分',4,28]][H.R(0,4)];
   const [ctx,u,lo,hi]=C;const v=[];for(let i=0;i<7;i++)v.push(H.R(lo,hi));v.sort((a,b)=>a-b);if(new Set(v).size<6)return null;
   const mode=H.R(0,1)?'median':'mean';let x,target;
   if(mode==='median'){if(v[4]-v[3]<2)return null;x=H.R(v[3]+1,v[4]-1);target=(v[3]+x)/2;}
   else{const S=v.reduce((a,b)=>a+b,0);const c=[];for(let t=lo;t<=hi;t++)if((S+t)%4===0&&!v.includes(t))c.push(t);if(!c.length)return null;x=c[H.R(0,c.length-1)];target=(S+x)/8;}
   const m={mode,v,target,unit:u};if(SOLVE['xt-data-add-one'](m)!==x)return null;
   const who=/人の生徒/.test(ctx)?'もう1人の生徒':'もう1日';
   return {model:m,questionHtml:'次のデータは、'+ctx+'を調べ、値の小さい順に並べたものである。<br>'+v.map(t=>t+u).join('、')+'<br>このデータに、'+who+'の値 x '+u+'を加えたところ、8個のデータの'+(mode==='median'?'中央値':'平均値')+'が '+num(target)+u+' になった。x の値を求めよ。',
    answer:{value:x,text:'x = '+x},explanationHtml:mode==='median'?'8個のデータの中央値は、小さい順に並べたときの4番目と5番目の値の平均。x が '+v[3]+u+'以下なら中央値は '+v[3]+u+'以下、x が '+v[4]+u+'以上なら中央値は '+num((v[3]+v[4])/2)+u+' になるので、どちらも '+num(target)+u+' にならない。よって x は '+v[3]+' と '+v[4]+' の間にあり、4番目が '+v[3]+'、5番目が x だから ('+v[3]+' + x) ÷ 2 = '+num(target)+'　x = '+x:'8個の合計は '+num(target)+' × 8 = '+(target*8)+'。もとの7個の合計は '+v.reduce((a,b)=>a+b,0)+' なので、x = '+(target*8)+' − '+v.reduce((a,b)=>a+b,0)+' = '+x}}},
  {id:'xt-prob-dice-remainder',label:'さいころの目のわり算の余り',method:'6×6の表に余りを書きこみ、条件に合うますを数える。',year:2023,file:'math_mondai',gen(H){
   const swap=H.R(0,1),r=H.R(0,2);const m={swap,r};const [y,n]=COUNT['xt-prob-dice-remainder'](m),v=fr(y,n);if(y===0||y===n)return null;
   const [P,Q]=swap?['b','a']:['a','b'];
   return {model:m,questionHtml:'大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとするとき、'+P+' を '+Q+' でわったときの余りが '+r+' になる確率を求めよ。'+(r===0?'ただし、わりきれるときの余りは0とする。':'')+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で36通り。'+Q+' の値ごとに '+P+' を '+Q+' でわった余りを調べると、余りが '+r+' になるのは'+y+'通り。よって確率は '+y+'/36 = '+ft(v)+'。'}}},

  {id:'xt-prob-dice-point',label:'さいころの目で決まる点とグラフ',method:'(a, b)を座標平面の点と見て、条件を満たす点を6×6の表で数える。',year:2023,file:'math_mondai',gen(H){
   const kind=['hyp','below','above'][H.R(0,2)];let m;
   if(kind==='hyp')m={kind,k:[4,6,12][H.R(0,2)]};else m={kind,t:H.R(0,2)};
   const [y,n]=COUNT['xt-prob-dice-point'](m),v=fr(y,n);
   const cond=kind==='hyp'?'点Pが関数 y = '+m.k+'/x のグラフ上にある':'点Pが直線 y = 1/2 x'+(m.t?' + '+m.t:'')+' より'+(kind==='below'?'下':'上')+'の部分にある（直線上の点はふくまない）';
   return {model:m,questionHtml:'1から6までの目が出る大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとし、座標が(a, b)である点をPとする。'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'(a, b)の組は36通り。'+(kind==='hyp'?'ab = '+m.k+' となる組を数えると'+y+'通り。':'b '+(kind==='below'?'＜':'＞')+' 1/2 a'+(m.t?' + '+m.t:'')+' を満たす組を、aごとに数えると'+y+'通り。')+'よって確率は '+y+'/36 = '+ft(v)+'。'}}},
  {id:'xt-prob-two-bags',label:'2つの袋のカードでつくる数',method:'袋A・袋Bの組を表にして、すべての組から条件に合うものを数える。',year:2022,file:'02_mondai',gen(H){
   const sets=[[[1,2,3],[1,3,5,7]],[[1,2,3,4],[1,3,7]],[[2,3,4],[1,3,7,9]],[[1,2,4],[2,3,5,9]],[[3,5,7],[1,3,7]]];const kind=['prime','square','div'][H.R(0,2)];const [A,B]=sets[H.R(0,sets.length-1)];const m={kind,A,B};
   const [y,n]=COUNT['xt-prob-two-bags'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='prime'?'袋Aから取り出したカードの数を十の位の数、袋Bから取り出したカードの数を一の位の数として2けたの整数をつくるとき、その整数が素数になる':kind==='square'?'取り出した2枚のカードに書かれた数の積が、ある自然数の2乗になる':'袋Aから取り出したカードの数が、袋Bから取り出したカードの数でわり切れる';
   return {model:m,questionHtml:'袋Aには '+A.join('、')+' の数が1つずつ書かれた'+A.length+'枚のカードが、袋Bには '+B.join('、')+' の数が1つずつ書かれた'+B.length+'枚のカードが入っている。袋A、袋Bからそれぞれ1枚ずつカードを取り出す。'+cond+'確率を求めよ。ただし、それぞれの袋から、どのカードが取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'取り出し方は '+A.length+' × '+B.length+' = '+n+'通り。表をかいて条件に合う組を数えると'+y+'通り。よって確率は '+y+'/'+n+' = '+ft(v)+'。'}}},
  {id:'xt-prob-coins-sum',label:'3枚の硬貨の表の金額',method:'3枚の表裏の出方8通りを樹形図でかき、表の硬貨の金額の合計を調べる。',year:2023,file:'math_mondai',gen(H){
   const coins=[[10,50,100],[1,5,10],[5,10,50],[10,100,500]][H.R(0,3)];const tot=coins.reduce((s,c)=>s+c,0);const ge=H.R(0,1);const cand=[];for(let s=1;s<7;s++){let t=0;coins.forEach((c,i)=>{if(s>>i&1)t+=c});cand.push(t)}const t=cand[H.R(0,cand.length-1)];const m={coins,ge,t};
   const [y,n]=COUNT['xt-prob-coins-sum'](m),v=fr(y,n);if(y===0||y===n)return null;
   return {model:m,questionHtml:coins.map(c=>c+'円').join('、')+'の硬貨が1枚ずつある。この3枚を同時に1回投げるとき、表が出た硬貨の金額の合計が'+t+'円'+(ge?'以上':'以下')+'になる確率を求めよ。ただし、どの硬貨も表と裏のどちらが出ることも同様に確からしいものとし、表が1枚も出ないときの合計は0円とする。',
    answer:{value:v,text:ft(v)},explanationHtml:'表裏の出方は 2 × 2 × 2 = 8通り。樹形図をかいて表の硬貨の金額の合計を調べると、'+t+'円'+(ge?'以上':'以下')+'になるのは'+y+'通り。よって確率は '+y+'/8 = '+ft(v)+'。'}}},
  {id:'xt-prob-hexagon-walk',label:'正六角形の頂点を進むコマ',method:'進む数を6でわった余りで、止まる頂点を決めて数える。',year:2022,file:'02_mondai',gen(H){
   const mode=H.R(0,1)?'sum':'prod',target=H.R(0,5);const m={mode,target};const [y,n]=COUNT['xt-prob-hexagon-walk'](m),v=fr(y,n);if(y===0)return null;const V='ABCDEF';
   return {model:m,questionHtml:'正六角形ABCDEFの頂点Aにコマを置く。大小1つずつのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。コマを頂点Aから、A→B→C→D→E→F→A→…の向きに、'+(mode==='sum'?'a + b':'a × b')+' の値と同じ数だけ頂点を1つずつ移動させるとき、コマが頂点'+V[target]+'に止まる確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'6つ進むと頂点Aにもどるので、'+(mode==='sum'?'a + b':'ab')+'を6でわった余りが'+target+'のとき頂点'+V[target]+'に止まる。'+'36通りのうち、そうなる組は'+y+'通り。よって確率は '+y+'/36 = '+ft(v)+'。'}}}
 ];
 function register(api){
  for(const d of DEFS)api.registerType({id:d.id,label:d.label,slot:d.slot||'short',lane:d.lane||'probability',reviewStatus:'reviewed-original',references:d.item?[{...ref1(d.year,d.file)[0],item:d.item}]:ref1(d.year,d.file),method:d.method,
   constraints:['有限個の全事象を数え上げて独立検算','中学範囲で解け、条件を本文に明示'],originalityChanges:['過去問の確率の領域から、場面と問う条件を変えた新作','題材が出題されることを主張しない'],
   verificationFamily:'extra_short',presentationKind:'short',generate:H=>{let p=null;for(let i=0;i<20&&!p;i++)p=d.gen(H);if(!p)p=d.gen(H);p.model.extraId=d.id;return p},answerText:p=>p.answer.text||ft(p.answer.value)});
 }
 const verifier={check(p){
  const id=p.typeId||p.family||(p.model&&p.model.extraId),m=p.model||{};
  if(SOLVE[id]){const x=SOLVE[id](m);if(!Number.isFinite(x)||!p.answer||p.answer.value!==x||!(p.explanationHtml||'').endsWith('= '+x)||/undefined|NaN|Infinity/.test((p.questionHtml||'')+(p.explanationHtml||'')))throw Error(id+' answer mismatch '+x);return true;}
  const f=COUNT[id];if(!f)throw Error('extra verifier missing '+id);
  const [y,n]=f(m);if(!(y>0&&y<=n))throw Error(id+' bad count');const v=fr(y,n);
  if(!p.answer||p.answer.value[0]!==v[0]||p.answer.value[1]!==v[1])throw Error(id+' answer mismatch '+ft(v));
  if(/undefined|NaN|Infinity/.test((p.questionHtml||'')+(p.explanationHtml||'')))throw Error(id+' invalid printed value');
  if(!(p.explanationHtml||'').includes(ft(v)))throw Error(id+' explanation lacks answer');
  return true;}};
 return {register,verifier,ids:DEFS.map(d=>d.id)};
});
