/* --- 一括追加180：二次方程式の利用・y=ax²・相似・円・三平方・標本調査の「まだ無い型」（3回目の洗い出し） --- */
(function(){
const fx=(t,b)=>'<span class="frac"><span class="top">'+t+'</span><span class="bottom">'+b+'</span></span>';
const cm3=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const co=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(Math.abs(n),d);n/=g;d/=g;return d===1?cf(n):fr(n,d)};
const rs=(a,b)=>{const g=gcd(a,b);return `${a/g} : ${b/g}`};
const lerp=(a,b,t)=>V(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t);
const pm=p=>({x:Math.round(p.x*1000)/1000,y:Math.round(p.y*1000)/1000});
const tbx=svg=>[...svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" font-size="([\d.]+)"[^>]*text-anchor="(\w+)"[^>]*>(.*?)<\/text>/g)].map(m=>{const x=+m[1],y=+m[2],fs=+m[3],t=m[5].replace(/<[^>]+>/g,''),w=fs*0.55*[...t].reduce((a,c)=>a+(c.charCodeAt(0)>255?1.8:1),0);const x0=m[4]==='start'?x:m[4]==='end'?x-w:x-w/2;return {x0,x1:x0+w,y0:y-fs*0.75,y1:y+fs*0.2}});
const ovlAny=svg=>{const b=tbx(svg);for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++)if(Math.min(b[i].x1,b[j].x1)-Math.max(b[i].x0,b[j].x0)>-1.4&&Math.min(b[i].y1,b[j].y1)-Math.max(b[i].y0,b[j].y0)>-0.4)return true;return false};/* 文字の幅は目安なので、少しすき間をあける */
/* x² + Bx + C の表示（係数は整数） */
const tm=(k,s)=>k===0?'':(k<0?' − ':' + ')+(Math.abs(k)===1&&s?'':Math.abs(k))+s;
const q2=(B,C,v=X,A=1)=>(A===1?'':A===-1?'−':A)+v+'²'+tm(B,v)+tm(C,'');
const fac=(r,v=X)=>r===0?v:`(${v} ${r>0?'−':'+'} ${Math.abs(r)})`;
const MA=MI('a'),MB=MI('b'),MC=MI('c');
const CIR=['①','②','③','④'];

/* ===================== 二次方程式の利用 ===================== */
addVariants('t3_quadword','num',
/* (x + a)(x − a) の形（基礎） */
 d=>{if(d!==0)return null;const n=R(3,15),a=R(1,Math.min(6,n-1)),k=n*n-a*a;
  return P(`ある正の数に ${a} を加えた数と、その正の数から ${a} をひいた数の積は ${k} です。この正の数を求めなさい。`,
   `${n}`,
   eqLines(`ある正の数を ${X} とすると　(${X} + ${a})(${X} − ${a}) = ${k}`,`${X}² − ${a*a} = ${k}`,`${X}² = ${n*n}`,`${X} = ±${n}`,`${X} ＞ 0 より　${X} = ${n}`),
   {model:{n,a},blanks:['答え']})},
/* 和と2乗の和がわかっている2つの自然数（標準） */
 d=>{if(d!==1)return null;const a=R(1,9),b=R(a+1,15),S=a+b,Q=a*a+b*b;
  return P(`和が ${S} で、それぞれを2乗した数の和が ${Q} になる2つの自然数を求めなさい。`,
   `${a} と ${b}`,
   eqLines(`一方の数を ${X} とすると、もう一方の数は ${S} − ${X}`,`${X}² + (${S} − ${X})² = ${Q}`,`${X}² + ${S*S} − ${2*S}${X} + ${X}² = ${Q}`,`2${X}² − ${2*S}${X} + ${S*S-Q} = 0`,`${q2(-S,a*b)} = 0`,`${fac(a)}${fac(b)} = 0　　${X} = ${a}、${b}`,`${X} = ${a} のとき、もう一方は ${b}。${X} = ${b} のとき、もう一方は ${a}`,`どちらも自然数なので、2つの数は ${a} と ${b}`),
   {model:{a,b},blanks:['2つの自然数']})},
/* 2けたの整数：各位の数の差と積（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<300;k++){const s=pick([-4,-3,-2,-1,1,2,3,4]);const u=R(1,9),t=u+s;if(t<1||t>9)continue;const N=10*t+u,c=N-t*u;const u2=11-s-u;if(u2===u)continue;
   const ok2=u2>=0&&u2<=9&&u2+s>=1&&u2+s<=9;const want=R(0,2)===0;if(ok2!==!want&&k<250)continue;
   const tens=s>0?`${X} + ${s}`:`${X} − ${-s}`;const N2=10*(u2+s)+u2;
   const why=u2>9?`${X} = ${u2} は一の位の数にならないので、問題に合わない`:`${X} = ${u2} のとき、十の位の数は ${u2+s} になり、1けたの数ではないので、問題に合わない`;
   const tail=ok2?[`${X} = ${u} のとき、もとの整数は ${N}。${X} = ${u2} のとき、もとの整数は ${N2}`,`どちらも問題に合う`]:[why,`${X} = ${u} のとき、もとの整数は ${N}`];
   const ans=ok2?[N,N2].sort((p,q)=>p-q).join('、'):String(N);
   return P(`2けたの正の整数があります。この整数の十の位の数は一の位の数より ${Math.abs(s)} ${s>0?'大きく':'小さく'}、各位の数の積は、もとの整数より ${c} 小さくなります。このような整数をすべて求めなさい。`,
    ans,
    eqLines(`一の位の数を ${X} とすると、十の位の数は ${tens}`,`もとの整数は 10(${tens}) + ${X} = 11${X} ${s>0?'+':'−'} ${Math.abs(10*s)}`,`各位の数の積は ${X}(${tens}) = ${X}²${tm(s,X)}`,`11${X} ${s>0?'+':'−'} ${Math.abs(10*s)} − (${X}²${tm(s,X)}) = ${c}`,`${q2(11-s,10*s-c,X,-1)} = 0`,`${q2(s-11,c-10*s)} = 0`,`${fac(u)}${fac(u2)} = 0　　${X} = ${u}、${u2}`,...tail),
    {model:{s,u},blanks:['答え']})}return null},
/* 仕入れ値のある利益の問題（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<400;k++){const C=10*R(5,15),M=10*R(6,15),p0=C+M;const m=pick([10,20,30,40,50]),kk=m/10;const n0=kk*R(10,60);const x1=10*R(1,Math.floor(M/10)-2);
   const x2=M-n0/kk-x1;if(x2>=0)continue;const G=(M-x1)*(n0+kk*x1);if(G>200000)continue;
   const B=n0/kk-M,Cc=(G-M*n0)/kk;
   return P(`1個 ${C}円で仕入れた品物を、1個 ${p0}円で売ると、1日に ${n0}個売れます。この品物は、1個の値段を 10円値下げするごとに、1日に売れる個数が ${m}個ずつ増えます。1日の利益を ${cm3(G)}円にするには、1個の値段を何円にすればよいですか。ただし、値上げはしないものとします。`,
    `${p0-x1}円`,
    eqLines(`${X} 円値下げするとすると、1個あたりの利益は (${M} − ${X}) 円`,`売れる個数は ${n0} + ${m} × ${fx(X,'10')} = ${n0} + ${cf(kk)}${X}（個）`,`(${M} − ${X})(${n0} + ${cf(kk)}${X}) = ${G}`,`${M*n0} + ${M*kk}${X} − ${n0}${X} − ${cf(kk)}${X}² = ${G}`,`${kk===1?'':kk}${X}²${tm(n0-M*kk,X)}${tm(G-M*n0,'')} = 0`,`${q2(B,Cc)} = 0`,`${fac(x1)}${fac(x2)} = 0　　${X} = ${x1}、${mn(x2)}`,`値上げはしないので ${X} ＞ 0　よって ${X} = ${x1}`,`1個の値段は ${p0} − ${x1} = ${p0-x1}（円）`),
    {model:{C,p0,n0,m,x1},blanks:['答え']})}return null});

addVariants('t3_quadword','land',
/* 半径を長くした円の面積（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const k=R(2,3),a=R(1,6),r=R(2,15);const c=k*r*r-(r+a)**2;if(c<1||c>400)continue;const r2=2*a/(k-1)-r;if(r2>=0)continue;
   const B=-2*a/(k-1),Cc=-(a*a+c)/(k-1);if(!Number.isInteger(B)||!Number.isInteger(Cc))continue;
   return P(`ある円の半径を ${a}cm 長くした円の面積は、もとの円の面積の ${k} 倍より ${c}π cm² 小さくなります。もとの円の半径を求めなさい。（円周率はπ）`,
    `${r}cm`,
    eqLines(`もとの円の半径を ${X} cm とすると　π(${X} + ${a})² = ${k}π${X}² − ${c}π`,`両辺を π でわって　(${X} + ${a})² = ${k}${X}² − ${c}`,`${X}² + ${2*a}${X} + ${a*a} = ${k}${X}² − ${c}`,`${k-1===1?'':k-1}${X}² − ${2*a}${X} − ${a*a+c} = 0`,...(k===3?[`${q2(B,Cc)} = 0`]:[]),`${fac(r)}${fac(r2)} = 0　　${X} = ${r}、${mn(r2)}`,`${X} ＞ 0 より　${X} = ${r}`),
    {model:{k,a,r},blanks:['答え']})}return null},
/* 長方形の縦と横を同じ長さずつのばす（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<400;t++){const a=R(3,14),b=R(a+1,20),x0=R(1,8);const S1=(a+x0)*(b+x0),S0=a*b;const times=S1%S0===0&&S1/S0>=2&&S1/S0<=4;if(!times&&R(0,3)>0&&t<380)continue;
   const add=S1-S0;const x2=-(a+b)-x0;
   const cond=times?`面積がもとの長方形の面積の ${S1/S0} 倍`:`面積がもとの長方形より ${add}cm² 大きい`;
   const rhs=times?`${S1/S0} × ${S0}`:`${S0} + ${add}`;
   return P(`縦 ${a}cm、横 ${b}cm の長方形があります。この長方形の縦と横を、どちらも同じ長さだけ長くして、${cond}長方形をつくります。縦と横を何cmずつ長くすればよいですか。`,
    `${x0}cm`,
    eqLines(`${X} cm ずつ長くするとすると、縦は (${a} + ${X}) cm、横は (${b} + ${X}) cm`,`(${a} + ${X})(${b} + ${X}) = ${rhs}`,`${X}² + ${a+b}${X} + ${S0} = ${S1}`,`${q2(a+b,S0-S1)} = 0`,`${fac(x0)}${fac(x2)} = 0　　${X} = ${x0}、${mn(x2)}`,`${X} ＞ 0 より　${X} = ${x0}`),
    {model:{a,b,x0,times},blanks:['答え']})}return null});

/* ===================== 関数 y = ax² ===================== */
/* 4本の放物線と式を対応させる（基礎） */
addVariants('t3_parab','graph',
 d=>{if(d!==0)return null;
  const POS=[[3,1],[2,1],[1,1],[1,2],[1,3],[1,4]];const v=a=>a[0]/a[1];
  for(let t=0;t<100;t++){const ps=shuffle(POS).slice(0,2),ns=shuffle(POS).slice(0,2).map(a=>[-a[0],a[1]]);if(Math.max(v(ps[0]),v(ps[1]))/Math.min(v(ps[0]),v(ps[1]))<2)continue;if(Math.max(v(ns[0]),v(ns[1]))/Math.min(v(ns[0]),v(ns[1]))>0.5)continue;
   const curves=[...ps,...ns];const ex=a=>{const av=v(a);let xe=Math.sqrt(Math.abs(8/av)),ye=av>0?8:-8;if(xe>5){xe=5;ye=av*25}return [xe,ye]};const sepOK=(c1,c2)=>{const [x1,y1]=ex(c1),[x2,y2]=ex(c2);return Math.hypot(x1-x2,y1-y2)*2.8>=6};if(!sepOK(ps[0],ps[1])||!sepOK(ns[0],ns[1]))continue;const lab=shuffle([0,1,2,3]);/* curves[i] に CIR[lab[i]] */
   const f=plane([-5,5],[-8,8],2.8,{nums:false});const side=[1,-1,1,-1];
   curves.forEach((a,i)=>{plot(f,x=>a[0]*x*x/a[1],-5,5,{w:0.5});const av=v(a);const yl=av>0?8:-8;let xe=Math.sqrt(Math.abs(yl/av)),ye=yl;if(xe>5){xe=5;ye=av*25}const sx=side[i]*xe;const Pt=f.T(V(sx,ye));
    const off=Math.abs(ye)>=7.99?V(side[i]*0.8,av>0?-2.6:2.6):V(side[i]*3,0);f.text(vadd(Pt,off),CIR[lab[i]],{size:3.4})});
   const svg=f.svg();if(ovlAny(svg))continue;
   const ops=shuffle([0,1,2,3]);/* 選択肢の順：KANA[j] は curves[ops[j]] */
   const kanaOf=i=>KANA[ops.indexOf(i)];
   const byNum=[0,1,2,3].map(nn=>curves.findIndex((_,i)=>lab[i]===nn));
   const ans=byNum.map((i,nn)=>`${CIR[nn]} ${kanaOf(i)}`).join('　');
   const big=(x,y)=>Math.abs(v(curves[x]))>Math.abs(v(curves[y]))?[x,y]:[y,x];const [p1,p2]=big(0,1),[n1,n2]=big(2,3);
   return P(`右の図の${CIR.join('、')}は、次のア〜エの関数のグラフです。${CIR[0]}〜${CIR[3]}は、それぞれどの関数のグラフですか。<br>`+ops.map((i,j)=>`${KANA[j]}　${yeq(curves[i])}`).join('　'),
    ans,
    eqLines(`${MI('a')} ＞ 0 のグラフは上に開き、${MI('a')} ＜ 0 のグラフは下に開く`,`${MI('a')} の絶対値が大きいほど、グラフの開き方は小さい`,`上に開く ${CIR[lab[p1]]}、${CIR[lab[p2]]} のうち、開き方が小さい ${CIR[lab[p1]]} が ${yeq(curves[p1])}（${kanaOf(p1)}）、${CIR[lab[p2]]} が ${yeq(curves[p2])}（${kanaOf(p2)}）`,`下に開く ${CIR[lab[n1]]}、${CIR[lab[n2]]} のうち、開き方が小さい ${CIR[lab[n1]]} が ${yeq(curves[n1])}（${kanaOf(n1)}）、${CIR[lab[n2]]} が ${yeq(curves[n2])}（${kanaOf(n2)}）`),
    {fig:svg,model:{curves,lab,ops},blanks:CIR.slice()})}return null});

addVariants('t3_parab','cross',
/* 直線ABと y 軸の交点で分けた比（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<200;k++){const a=pick([[1,1],[1,2],[2,1],[1,4],[1,3]]);const p=-R(1,6),q=R(1,6);if(p===-q)continue;
   const ya=a[0]*p*p/a[1],yb=a[0]*q*q/a[1];if(!Number.isInteger(ya)||!Number.isInteger(yb)||yb>40||ya>40)continue;
   const m=[a[0]*(p+q),a[1]],n0=[-a[0]*p*q,a[1]];
   return P(`関数 ${yeq(a)} のグラフ上に2点A、Bがあり、点Aの ${X} 座標は ${mn(p)}、点Bの ${X} 座標は ${q} です。直線ABと ${Y} 軸との交点をC、原点をOとします。<br>(1) 点Cの座標を求めなさい。<br>(2) AC : CB を最も簡単な整数の比で表しなさい。<br>(3) △OBC の面積は、△OAC の面積の何倍ですか。`,
    `(1) C(0, ${fr(...n0)})　(2) ${rs(-p,q)}　(3) ${fr(q,-p)}倍`,
    eqLines(`(1) A(${mn(p)}, ${ya})、B(${q}, ${yb}) なので、直線ABの傾きは　(${yb} − ${ya}) ÷ {${q} − ${pn(p)}} = ${fr(...m)}`,`${Y} = ${co(...m)}${X} + ${MI('b')} に B の座標を代入して　${yb} = ${fr(m[0]*q,m[1])} + ${MI('b')}`,`${MI('b')} = ${yb} − ${(m[0]*q)<0?'('+fr(m[0]*q,m[1])+')':fr(m[0]*q,m[1])} = ${fr(...n0)}`,`よって C(0, ${fr(...n0)})`,`(2) 3点A、C、Bは一直線上にあり、${X} 座標はそれぞれ ${mn(p)}、0、${q}`,`AC : CB = {0 − ${pn(p)}} : (${q} − 0) = ${-p} : ${q}${gcd(-p,q)>1?' = '+rs(-p,q):''}`,`(3) △OAC と △OBC は、底辺をOCとみると、高さはそれぞれ ${-p}、${q}`,`${q} ÷ ${-p} = ${fr(q,-p)}（倍）`),
    {model:{a,p,q},blanks:['(1)','(2)','(3)']})}return null},
/* 直線上の点と放物線上の点を結ぶ縦の線分（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<400;k++){const a=pick([[1,1],[1,2],[2,1],[1,4]]);const p=-R(1,6),q=R(2,8);if(q-p<4||p+q===0)continue;
   const ya=a[0]*p*p/a[1],yb=a[0]*q*q/a[1];if(!Number.isInteger(ya)||!Number.isInteger(yb)||yb>40||ya>40)continue;
   const t1=R(p+1,q-1),t2=p+q-t1;if(t1===t2)continue;const kq=(t1-p)*(q-t1);const K=a[0]*kq/a[1];if(!Number.isInteger(K))continue;
   const lo=Math.min(t1,t2),hi=Math.max(t1,t2);const pos=hi>0&&lo<=0;const useCond=pos&&R(0,1)===1;
   const m=[a[0]*(p+q),a[1]],n0=[-a[0]*p*q,a[1]];const line=`${Y} = ${lin(m,n0)}`;
   const ans2=useCond?`${MI('t')} = ${mn(hi)}`:`${MI('t')} = ${mn(lo)}、${mn(hi)}`;
   const T=MI('t');
   return P(`関数 ${yeq(a)} のグラフ上に2点A、Bがあり、点Aの ${X} 座標は ${mn(p)}、点Bの ${X} 座標は ${q} です。直線AB上に点Pをとり、点Pの ${X} 座標を ${T}（${mn(p)} ＜ ${T} ＜ ${q}）とします。点Pを通り ${Y} 軸に平行な直線と、関数 ${yeq(a)} のグラフとの交点をQとします。座標の1目もりを1cmとします。<br>(1) 直線ABの式を求めなさい。<br>(2) PQ = ${K}cm となるときの ${T} の値を${useCond?`求めなさい。ただし、${T} ＞ 0 とします。`:'すべて求めなさい。'}`,
    `(1) ${line}　(2) ${ans2}`,
    eqLines(`(1) A(${mn(p)}, ${ya})、B(${q}, ${yb}) なので、傾きは　(${yb} − ${ya}) ÷ (${q} − ${pn(p)}) = ${fr(...m)}`,`${Y} = ${co(...m)}${X} + ${MI('b')} に B の座標を代入して`,`${yb} = ${fr(...m)} × ${q} + ${MI('b')}`,`${MI('b')} = ${yb} − ${m[0]*q<0?'('+fr(m[0]*q,m[1])+')':fr(m[0]*q,m[1])} = ${fr(...n0)}`,`よって ${line}`,`(2) P(${T}, ${lin(m,n0,'t')})、Q(${T}, ${co(...a)}${T}²) で、${mn(p)} ＜ ${T} ＜ ${q} では点Pの方が上にある`,`PQ = (${lin(m,n0,'t')}) − ${co(...a)}${T}² = ${K}`,`${a[0]===1&&a[1]===1?'移項して整理すると':`移項し、両辺に ${fr(a[1],a[0])} をかけて整理すると`}　${q2(-(p+q),p*q+kq,T)} = 0`,`${fac(t1,T)}${fac(t2,T)} = 0　　${T} = ${mn(lo)}、${mn(hi)}`,useCond?`${T} ＞ 0 より　${T} = ${mn(hi)}`:`どちらも ${mn(p)} ＜ ${T} ＜ ${q} を満たすので、問題に合う`),
    {model:{a,p,q,t1,useCond},blanks:['(1)','(2)']})}return null});

/* ===================== 相似な図形 ===================== */
/* 図：長方形とK字 */
function kFig(h,w,b){const sc=Math.min(44/w,30/h);const A=V(0,0),B=V(0,h*sc),C=V(w*sc,h*sc),D=V(w*sc,0),E=V(b*sc,h*sc);const cf_=b*(w-b)/h;const F=V(w*sc,(h-cf_)*sc);
 const f=new Fig();f.poly([A,B,C,D]).seg(A,E).seg(E,F);f.right(E,A,F,2);f.right(B,A,C,1.8);f.right(C,B,D,1.8);
 f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.text(vadd(E,V(0,3.6)),'E',{size:3.3});f.text(vadd(F,V(3.2,0.4)),'F',{size:3.3});return {f,A,B,C,D,E,F}}
const PRF=[
 {id:'K',lv:1,setup:'長方形ABCDの辺BC上に点E、辺CD上に点Fを、∠AEF = 90° となるようにとります。',goal:'△ABE ∽ △ECF',
  fig(){return kFig(10,16,6.5).f.svg()},
  lines:['△ABE と △ECF において','長方形の角だから　∠ABE = ∠ECF = 90°　…①','△ABE で　∠BAE = 180° − 90° − ∠AEB = 90° − ∠AEB　…②','∠AEF = 90° だから　∠CEF = 180° − 90° − ∠AEB = 90° − ∠AEB　…③','②、③より　∠BAE = ∠CEF　…④','①、④より、2組の角がそれぞれ等しいので　△ABE ∽ △ECF']},
 {id:'R',lv:1,setup:'∠BAC = 90° の直角三角形ABCで、頂点Aから辺BCに垂線ADをひきます。',goal:'△ABC ∽ △DBA',
  fig(){const B=V(-24,0),C=V(16,0),O=vmid(B,C),r=20;const A=V(-10,-Math.sqrt(r*r-(-10-O.x)**2));const D=V(A.x,0);const f=new Fig();f.poly([A,B,C]).seg(A,D);f.right(A,B,C,2);f.right(D,A,C,2);
   f.lab(A,'A',D);f.lab(B,'B',C);f.lab(C,'C',B);f.text(vadd(D,V(0,3.6)),'D',{size:3.3});return f.svg()},
  lines:['△ABC と △DBA において','仮定より　∠BAC = ∠BDA = 90°　…①','共通な角だから　∠ABC = ∠DBA　…②','①、②より、2組の角がそれぞれ等しいので　△ABC ∽ △DBA']},
 {id:'S',lv:1,setup:'△ABCの辺AB上に点Dを、∠ACD = ∠ABC となるようにとります。',goal:'△ABC ∽ △ACD',
  fig(){const A=V(8,-26),B=V(-22,8),C=V(22,8);const ab=vdist(A,B),ac=vdist(A,C);const D=lerp(A,B,ac*ac/ab/ab);const f=new Fig();f.poly([A,B,C]).seg(C,D);
   f.ang(B,A,C,'',{r:5});f.ang(C,A,D,'',{r:5});f.lab(A,'A',vmid(B,C));f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.text(vadd(D,V(-3.4,-0.8)),'D',{size:3.3});return f.svg()},
  lines:['△ABC と △ACD において','仮定より　∠ABC = ∠ACD　…①','共通な角だから　∠BAC = ∠CAD　…②','①、②より、2組の角がそれぞれ等しいので　△ABC ∽ △ACD']}];
addVariants('t3_sim','cond',
/* 縮図を使って高さを求める（基礎） */
 d=>{if(d!==0)return null;
  for(let k=0;k<100;k++){const s=pick([200,250,300,400,500]);const ab=R(3,8);const D=ab*s/100;if(!Number.isInteger(D))continue;const L=R(15,60)/10;const BC=Math.round(L*s)/100;const h=pick([1.4,1.5,1.6]);const H=Math.round((BC+h)*100)/100;
   const Ls=Number.isInteger(L)?String(L):dec(L,1),BCs=String(BC),Hs=String(H);
   return P(`木の根もとから ${D}m はなれた地点に立って、木の先端を見上げました。目の位置をA、Aを通る水平な直線と木との交点をB、木の先端をCとします。△ABCの ${fr(1,s)} の縮図△A'B'C'をかいたところ、A'B' = ${ab}cm、B'C' = ${Ls}cm になりました。目の高さを ${h}m とするとき、木の高さを求めなさい。`,
    `${Hs}m`,
    eqLines(`縮図の長さの ${s} 倍が実際の長さなので　BC = ${Ls} × ${s} = ${Math.round(L*s)}（cm）= ${BCs}m`,`木の高さは BC に目の高さをたして　${BCs} + ${h} = ${Hs}（m）`),
    {model:{s,ab,L,h},blanks:['答え']})}return null},
/* 長方形の中のK字型（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<300;k++){const h=R(6,15),w=R(8,20),b=R(2,w-2);const cn=b*(w-b);if(cn>=h*h*0.85||cn<=h*h*0.12)continue;if(cn%h&&h/gcd(cn,h)>6)continue;
   const g=kFig(h,w,b);const svg=g.f.svg();
   return P(`右の図のように、AB = ${h}cm、BC = ${w}cm の長方形ABCDの辺BC上に、BE = ${b}cm となる点Eをとり、辺CD上に、∠AEF = 90° となる点Fをとります。<br>(1) △ABE と相似な三角形を答えなさい。<br>(2) 線分CFの長さを求めなさい。<br>(3) 線分DFの長さを求めなさい。`,
    `(1) △ECF　(2) ${fr(cn,h)}cm　(3) ${fr(h*h-cn,h)}cm`,
    eqLines(`(1) △ABE と △ECF で、∠ABE = ∠ECF = 90°`,`∠BAE = 90° − ∠AEB、∠CEF = 180° − 90° − ∠AEB = 90° − ∠AEB より　∠BAE = ∠CEF`,`2組の角がそれぞれ等しいので　△ABE ∽ △ECF`,`(2) EC = ${w} − ${b} = ${w-b}（cm）`,`AB : EC = BE : CF　より　${h} : ${w-b} = ${b} : CF`,`${h}CF = ${w-b} × ${b} = ${cn}`,`CF = ${cn} × ${fr(1,h)} = ${fr(cn,h)}（cm）`,`(3) DF = ${h} − ${fr(cn,h)} = ${fr(h*h-cn,h)}（cm）`),
    {fig:svg,model:{h,w,b},blanks:['(1)','(2)','(3)']})}return null},
/* 相似の証明を書く（標準） */
 d=>{if(d!==1)return null;
  if(R(0,3)===0){/* 2組の辺の比とその間の角 */
   for(let k=0;k<100;k++){const [m,n]=pick([[2,3],[3,2],[3,4],[4,3],[2,5],[3,5],[4,5],[5,4]]);const g1=R(1,3),g2=R(1,3);if(g1===g2)continue;const OA=m*g1,OD=n*g1,OC=m*g2,OB=n*g2;
    const O=V(0,0),u1=vunit(V(-1,-0.5)),u2=vunit(V(0.6,-1));const sc=26/Math.max(OA,OB,OC,OD);const A=vmul(u1,OA*sc),B=vmul(u1,-OB*sc),C=vmul(u2,OC*sc),D=vmul(u2,-OD*sc);
    const f=new Fig();f.seg(A,B).seg(C,D).seg(A,C).seg(D,B);f.lab(A,'A',O);f.lab(B,'B',O);f.lab(C,'C',O);f.lab(D,'D',O);f.text(vmul(vunit(vsub(u1,u2)),3.6),'O',{size:3.3});const svg=f.svg();if(ovlAny(svg))continue;
    const html=eqLines('△OAC と △ODB において',`OA : OD = ${OA} : ${OD} = ${m} : ${n}　…①`,`OC : OB = ${OC} : ${OB} = ${m} : ${n}　…②`,'対頂角は等しいから　∠AOC = ∠DOB　…③','①、②、③より、2組の辺の比とその間の角がそれぞれ等しいので　△OAC ∽ △ODB');
    return P(`右の図で、2つの線分AB、CDは点Oで交わっていて、OA = ${OA}cm、OB = ${OB}cm、OC = ${OC}cm、OD = ${OD}cm です。このとき、△OAC ∽ △ODB であることを証明しなさい。`,'下の証明','【証明の例】<br>'+html,{fig:svg,space:'proof',model:{id:'O',m,n,g1,g2}})}return null}
  const t=pick(PRF);
  return P(`右の図で、${t.setup}このとき、${t.goal} であることを証明しなさい。`,'下の証明','【証明の例】<br>'+eqLines(...t.lines),{fig:t.fig(),space:'proof',model:{id:t.id}})},
/* 頂角36°の二等辺三角形（発展） */
 d=>{if(d!==2)return null;const k=R(1,5),a=2*k;
  const [A,B,C]=isoTri(36,30);const D=lerp(A,C,(Math.sqrt(5)-1)/2);const f=new Fig();f.poly([A,B,C]).seg(B,D);f.ang(A,B,C,'36°',{r:7});f.ang(B,A,D,'',{r:4});f.ang(B,D,C,'',{r:4.8});
  f.lab(A,'A',vmid(B,C));f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.text(vadd(D,V(3.2,-0.6)),'D',{size:3.3});
  const bc=k===1?'√5 − 1':`${k}√5 − ${k}`;
  return P(`右の図のように、AB = AC = ${a}cm、∠A = 36° の二等辺三角形ABCがあります。∠Bの二等分線と辺ACとの交点をDとします。<br>(1) ∠BDC の大きさを求めなさい。<br>(2) △ABC と相似な三角形を答えなさい。<br>(3) 辺BCの長さを求めなさい。`,
   `(1) 72°　(2) △BCD　(3) (${bc})cm`,
   eqLines(`(1) ∠ABC = ∠ACB = (180° − 36°) ÷ 2 = 72°、∠ABD = ∠DBC = 36°`,`△ABD の外角なので　∠BDC = 36° + 36° = 72°`,`(2) △ABC と △BCD で、∠BAC = ∠CBD = 36°、∠ACB = ∠BCD（共通）`,`2組の角がそれぞれ等しいので　△ABC ∽ △BCD`,`(3) BC = ${X} cm とする。∠BDC = ∠BCD = 72° より BD = BC = ${X}`,`∠ABD = ∠BAD = 36° より AD = BD = ${X}　なので DC = ${a} − ${X}`,`AB : BC = BC : CD より　${a} : ${X} = ${X} : (${a} − ${X})`,`${X}² = ${a}(${a} − ${X})　　${X}² + ${a}${X} − ${a*a} = 0`,`${X} = ${fx(`−${a} ± √(${a*a} + ${4*a*a})`,'2')} = ${fx(`−${a} ± ${a}√5`,'2')} = ${k===1?'':k}(−1 ± √5)`,`${X} ＞ 0 より　${X} = ${bc}`),
   {fig:f.svg(),model:{a},blanks:['(1)','(2)','(3)']})});

/* 台形で AE : EB = m : n のときの EF（発展） */
addVariants('t3_sim','para',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const [m,n]=pick([[1,2],[2,1],[1,3],[3,1],[2,3],[3,2],[3,4],[4,3],[1,4],[4,1]]);const s=m+n;const p=s*R(1,2),q=s*R(2,4);if(q<=p+2)continue;
   const EG=q*m/s,GF=p*n/s,EF=EG+GF;
   const sc=46/q,H=28;const B=V(0,0),C=V(q*sc,0),A=V(R(2,8)+(q-p)*sc*0.25,-H),Dp=V(A.x+p*sc,-H);const E=lerp(A,B,m/s),F=lerp(Dp,C,m/s),G=vint(A,C,E,F);
   const f=new Fig();f.poly([A,B,C,Dp]).seg(E,F).seg(A,C);f.lab(A,'A',C);f.lab(B,'B',Dp);f.lab(C,'C',A);f.lab(Dp,'D',B);f.text(vadd(E,V(-3.2,0)),'E',{size:3.3});f.text(vadd(F,V(3.2,0)),'F',{size:3.3});f.text(vadd(G,V(0.6,-2.6)),'G',{size:3.1});
   const svg=f.svg();if(ovlAny(svg))continue;
   return P(`右の図のように、AD ∥ BC の台形ABCDで、辺AB、DC上にそれぞれ点E、Fを、EF ∥ BC、AE : EB = ${m} : ${n} となるようにとります。対角線ACと線分EFの交点をGとします。AD = ${p}cm、BC = ${q}cm のとき、次の長さを求めなさい。<br>(1) EG<br>(2) GF<br>(3) EF`,
    `(1) ${EG}cm　(2) ${GF}cm　(3) ${EF}cm`,
    eqLines(`(1) △ABC で EG ∥ BC なので　AE : AB = EG : BC`,`${m} : ${s} = EG : ${q}　　EG = ${q} × ${fr(m,s)} = ${EG}（cm）`,`(2) EG ∥ BC より　AG : GC = AE : EB = ${m} : ${n}`,`△CAD で GF ∥ AD なので　CG : CA = GF : AD`,`${n} : ${s} = GF : ${p}　　GF = ${p} × ${fr(n,s)} = ${GF}（cm）`,`(3) EF = EG + GF = ${EG} + ${GF} = ${EF}（cm）`),
    {fig:svg,model:{m,n,p,q},blanks:['(1)','(2)','(3)']})}return null});

/* 三角形の重心（標準） */
addVariants('t3_sim','mid',
 d=>{if(d!==1)return null;
  for(let t=0;t<100;t++){const c=R(6,20),k=R(2,8),j=R(2,8);if(k===j)continue;
   const A=V(R(-6,6),-28),B=V(-22,6),C=V(24,6);const Dm=vmid(B,C),E=vmid(A,C),G=vint(A,Dm,B,E);
   const f=new Fig();f.poly([A,B,C]).seg(A,Dm).seg(B,E);f.tick(B,Dm,1).tick(Dm,C,1).tick(A,E,2).tick(E,C,2);
   f.lab(A,'A',vmid(B,C));f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.text(vadd(Dm,V(0,3.6)),'D',{size:3.3});f.lab(E,'E',vmid(A,B),3.2);f.text(vadd(G,V(-0.6,-3)),'G',{size:3.1});
   const svg=f.svg();if(ovlAny(svg))continue;
   return P(`右の図の△ABCで、点Dは辺BCの中点、点Eは辺ACの中点です。線分ADと線分BEの交点をGとします（この点Gを△ABCの重心といいます）。AB = ${c}cm、AD = ${3*k}cm、BE = ${3*j}cm のとき、次の問いに答えなさい。<br>(1) 線分DEの長さを求めなさい。<br>(2) AG : GD を最も簡単な整数の比で表しなさい。<br>(3) 線分AG、GEの長さを求めなさい。`,
    `(1) ${fr(c,2)}cm　(2) 2 : 1　(3) AG = ${2*k}cm、GE = ${j}cm`,
    eqLines(`(1) △CAB で、D、E はそれぞれ CB、CA の中点なので、中点連結定理より　DE ∥ AB、DE = ${fr(1,2)}AB = ${fr(c,2)}（cm）`,`(2) DE ∥ AB より、錯角が等しいので ∠GAB = ∠GDE、∠GBA = ∠GED`,`2組の角がそれぞれ等しいので　△GAB ∽ △GDE`,`相似比は AB : DE = 2 : 1 なので　AG : GD = 2 : 1`,`(3) AG = ${3*k} × ${fr(2,3)} = ${2*k}（cm）`,`同じように BG : GE = 2 : 1 なので　GE = ${3*j} × ${fr(1,3)} = ${j}（cm）`),
    {fig:svg,model:{c,k,j},blanks:['(1)','(2)','(3)']})}return null});

/* ===================== 円 ===================== */
/* 三角形の内接円と接線の長さ（標準） */
addVariants('t3_circ','angle',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=R(8,16),b=R(6,16),c=R(6,16);if(b+c<=a+3||a+b<=c+3||a+c<=b+3)continue;if((b+c-a)%2)continue;if(b===c&&R(0,2)>0)continue;
   const x=(c*c-b*b+a*a)/(2*a),y=Math.sqrt(c*c-x*x);const sc=Math.min(44/a,34/y);const B=V(0,0),C=V(a*sc,0),A=V(x*sc,-y*sc);
   const angs=[[A,B,C],[B,A,C],[C,A,B]].map(([v,p,q])=>{const u=vsub(p,v),w=vsub(q,v);return Math.acos(vdot(u,w)/vlen(u)/vlen(w))*180/Math.PI});if(Math.min(...angs)<32)continue;
   const s=(a+b+c)/2;const I=vmul(vadd(vadd(vmul(A,a),vmul(B,b)),vmul(C,c)),1/(a+b+c));const area=Math.sqrt(s*(s-a)*(s-b)*(s-c));const r=area/s*sc;
   const Pp=lerp(B,C,(s-b)/a),Q=lerp(C,A,(s-c)/b),Rr=lerp(A,B,(s-a)/c);
   const f=new Fig();f.poly([A,B,C]).circ(I,r);f.dot(I,{r:0.55}).dot(Pp,{r:0.55}).dot(Q,{r:0.55}).dot(Rr,{r:0.55});f.lab(A,'A',I);f.lab(B,'B',I);f.lab(C,'C',I);f.lab(Pp,'P',I,3.2);f.lab(Q,'Q',I,3.2);f.lab(Rr,'R',I,3.2);f.text(vadd(I,V(2.4,-1.6)),'O',{size:3.1});
   const svg=f.svg();if(ovlAny(svg))continue;
   const ar=(b+c-a)/2,bp=(a+c-b)/2;
   return P(`右の図のように、円Oは△ABCの3つの辺BC、CA、ABに、それぞれ点P、Q、Rで接しています。AB = ${c}cm、BC = ${a}cm、CA = ${b}cm のとき、次の線分の長さを求めなさい。<br>(1) AR<br>(2) BP`,
    `(1) ${ar}cm　(2) ${bp}cm`,
    eqLines(`円外の1点からその円にひいた2つの接線の長さは等しいので　AR = AQ、BR = BP、CP = CQ`,`(1) AR = ${X} cm とすると　AQ = ${X}、BP = BR = ${c} − ${X}、CP = CQ = ${b} − ${X}`,`BP + PC = BC より　(${c} − ${X}) + (${b} − ${X}) = ${a}`,`${b+c} − 2${X} = ${a}`,`−2${X} = ${a} − ${b+c} = ${mn(a-b-c)}`,`${X} = (${mn(a-b-c)}) × (${fr(1,-2)}) = ${ar}`,`(2) BP = ${c} − ${ar} = ${bp}（cm）`),
    {fig:svg,model:{a,b,c,A:pm(A),B:pm(B),C:pm(C)},blanks:['(1)','(2)']})}return null});

/* ===================== 三平方の定理 ===================== */
/* 三平方の定理の証明の穴うめ（基礎） */
addVariants('t3_pyth','side',
 d=>{if(d!==0)return null;
  const BL=s=>`<span class="kt-blank">${s}</span>`;const ab=MI('ab');
  if(R(0,1)===0){/* 外側の正方形 */
   const a=R(8,12),b=R(17,22),S=a+b;const P0=V(0,0),P1=V(S,0),P2=V(S,S),P3=V(0,S);const Q0=V(a,0),Q1=V(S,a),Q2=V(S-a,S),Q3=V(0,S-a);
   const f=new Fig();f.poly([P0,P1,P2,P3]).poly([Q0,Q1,Q2,Q3]);f.side(P0,Q0,MA,V(S/2,S/2),2.6,{size:3.4});f.side(Q0,P1,MB,V(S/2,S/2),2.6,{size:3.4});f.side(P1,Q1,MA,V(S/2,S/2),2.6,{size:3.4});f.side(Q1,P2,MB,V(S/2,S/2),2.6,{size:3.4});f.side(Q0,Q1,MC,V(S/2,S/2),-2.8,{size:3.4});f.right(P1,P0,P2,1.8);
   return P(`右の図のように、直角をはさむ2辺が ${MA}、${MB}、斜辺が ${MC} の合同な直角三角形4つを、1辺が (${MA} + ${MB}) の正方形の中にならべると、内側に1辺が ${MC} の正方形ができます。このことを使って、${MA}² + ${MB}² = ${MC}² が成り立つことを次のように証明しました。${BL('ア')}〜${BL('エ')}にあてはまる式を答えなさい。<div class="kt-proof">外側の正方形の面積は、内側の正方形と4つの直角三角形の面積の和なので<br>(${MA} + ${MB})² = ${MC}² + 4 × ${BL('ア')}<br>左辺を展開し、右辺を計算すると　${BL('イ')} = ${MC}² + ${BL('ウ')}<br>両辺から ${BL('ウ')} をひくと　${BL('エ')}</div>`,
    `ア：${fr(1,2)}${ab}　イ：${MA}² + 2${ab} + ${MB}²　ウ：2${ab}　エ：${MA}² + ${MB}² = ${MC}²`,
    eqLines(`1つの直角三角形の面積は ${fr(1,2)}${ab}`,`(${MA} + ${MB})² = ${MC}² + 4 × ${fr(1,2)}${ab}`,`${MA}² + 2${ab} + ${MB}² = ${MC}² + 2${ab}`,`${MA}² + ${MB}² = ${MC}²`),
    {fig:f.svg(),model:{k:'out'},blanks:['ア','イ','ウ','エ'],wide:1})}
  /* 内側の正方形 */
  const a=11,b=20,c=Math.hypot(a,b);const th=Math.atan2(a,b);const Vs=[V(0,0),V(c,0),V(c,c),V(0,c)];
  const Hs=Vs.map((v,i)=>{const w=Vs[(i+1)%4];const u=vunit(vsub(w,v)),nrm=vperp(u);const H=vadd(v,vadd(vmul(u,b*Math.cos(th)),vmul(nrm,b*Math.sin(th))));return H});
  const cen=V(c/2,c/2);const Hin=Hs.map(H=>vdist(H,cen)<c/2?H:null);
  const f=new Fig();f.poly(Vs);Vs.forEach((v,i)=>{const w=Vs[(i+1)%4];f.seg(v,Hs[i]).seg(Hs[i],w)});
  f.side(Vs[0],Hs[0],MB,cen,2.4,{size:3.4});f.side(Hs[0],Vs[1],MA,cen,-2.6,{size:3.4});f.side(Vs[3],Vs[0],MC,cen,2.8,{size:3.4});f.right(Hs[0],Vs[0],Vs[1],1.6);
  return P(`右の図のように、1辺が ${MC} の正方形の中に、直角をはさむ2辺が ${MA}、${MB}（${MA} ＜ ${MB}）、斜辺が ${MC} の合同な直角三角形4つをならべると、真ん中に1辺が (${MB} − ${MA}) の正方形ができます。このことを使って、${MA}² + ${MB}² = ${MC}² が成り立つことを次のように証明しました。${BL('ア')}〜${BL('エ')}にあてはまる式を答えなさい。<div class="kt-proof">外側の正方形の面積は、4つの直角三角形と真ん中の正方形の面積の和なので<br>${MC}² = 4 × ${BL('ア')} + ${BL('イ')}<br>右辺を計算すると　${MC}² = 2${ab} + ${BL('ウ')}<br>よって　${BL('エ')}</div>`,
   `ア：${fr(1,2)}${ab}　イ：(${MB} − ${MA})²　ウ：${MA}² − 2${ab} + ${MB}²　エ：${MA}² + ${MB}² = ${MC}²`,
   eqLines(`1つの直角三角形の面積は ${fr(1,2)}${ab}、真ん中の正方形の面積は (${MB} − ${MA})²`,`${MC}² = 4 × ${fr(1,2)}${ab} + (${MB} − ${MA})²`,`${MC}² = 2${ab} + ${MA}² − 2${ab} + ${MB}²`,`${MC}² = ${MA}² + ${MB}²`),
   {fig:f.svg(),model:{k:'in'},blanks:['ア','イ','ウ','エ'],wide:1})});

addVariants('t3_pyth','space',
/* 円錐に内接する球（発展） */
 d=>{if(d!==2)return null;
  const TR=[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[9,12,15],[12,9,15],[12,16,20],[16,12,20]];const [r,h,l]=pick(TR);
  const rn=r*h,rd=r+l;const vn=4*rn**3,vd=3*rd**3;
  return P(`底面の半径が ${r}cm、高さが ${h}cm の円錐があります。この円錐の中に、円錐の側面と底面のどちらにも接する球がちょうど入っています。（円周率はπ）<br>(1) この円錐の母線の長さを求めなさい。<br>(2) 球の半径を求めなさい。<br>(3) 球の体積を求めなさい。`,
   `(1) ${l}cm　(2) ${fr(rn,rd)}cm　(3) ${co(vn,vd)}π cm³`,
   eqLines(`(1) 母線の長さは　√(${r}² + ${h}²) = √${l*l} = ${l}（cm）`,`(2) 円錐の頂点と底面の中心をふくむ平面で切ると、切り口は 底辺 ${2*r}cm、等しい辺 ${l}cm、高さ ${h}cm の二等辺三角形で、球の切り口はこの三角形の3辺に接する円になる`,`球の半径を ${MI('r')} cm とすると、二等辺三角形の面積について`,`${fr(1,2)} × ${2*r} × ${h} = ${fr(1,2)} × ${MI('r')} × (${l} + ${l} + ${2*r})`,`${r*h} = ${l+r}${MI('r')}　　${MI('r')} = ${fr(rn,rd)}`,`(3) ${fr(4,3)}π × (${fr(rn,rd)})³ = ${co(vn,vd)}π（cm³）`),
   {model:{r,h},blanks:['(1)','(2)','(3)']})},
/* 立方体の中のひし形AMGN（発展） */
 d=>{if(d!==2)return null;const a=pick([2,4,6,8,10]);
  const AM=rt(5*a*a/4),AG=rt(3*a*a),MN=rt(2*a*a),S=rt(6*a**4/4);
  return P(`1辺が ${a}cm の立方体ABCD-EFGHがあります。辺BF、DHの中点をそれぞれM、Nとし、4点A、M、G、Nを結んで四角形AMGNをつくると、四角形AMGNはひし形になります。<br>(1) 線分AMの長さを求めなさい。<br>(2) 対角線AG、MNの長さを求めなさい。<br>(3) ひし形AMGNの面積を求めなさい。`,
   `(1) ${AM}cm　(2) AG = ${AG}cm、MN = ${MN}cm　(3) ${S}cm²`,
   eqLines(`(1) △ABM は ∠ABM = 90° の直角三角形で、BM = ${a/2}cm`,`AM = √(${a}² + ${a/2}²) = √${5*a*a/4}${a===2?'':' = '+AM}（cm）`,`(2) AG は立方体の対角線なので　AG = √(${a}² + ${a}² + ${a}²) = ${AG}（cm）`,`四角形BFHDは長方形で、M、N は BF、DH の中点なので　MN = BD = √(${a}² + ${a}²) = ${MN}（cm）`,`(3) ひし形の面積は（対角線）×（対角線）÷ 2 なので`,`${AG} × ${MN} × ${fr(1,2)} = ${S}（cm²）`),
   {model:{a},blanks:['(1)','(2)','(3)']})});

/* ===================== 標本調査 ===================== */
addVariants('t3_sample','kind',
 d=>{if(d!==1)return null;
  const IT={ア:['かんづめの中身の品質検査','電球の寿命の検査','花火の品質検査','工場でつくった乾電池の使用時間の検査','ペットボトル飲料の味の検査'],
   イ:['テレビ番組の視聴率調査','新聞社が行う世論調査','ある川の水質調査','全国の中学生の1日のすいみん時間の調査','ある湖にいる魚の数の調査'],
   ウ:['学校で行う健康診断','国勢調査','高校の入学試験','空港で行う手荷物検査','学級の生徒の出欠の確認']};
  const kinds=['ア','イ','ウ',pick(['ア','イ','ウ'])];const used=new Set();const items=shuffle(kinds).map(k=>{let s;do{s=pick(IT[k])}while(used.has(s));used.add(s);return [k,s]});
  const name=k=>k==='ウ'?'全数調査':'標本調査';
  return P(`次の(1)〜(4)の調査は、全数調査と標本調査のどちらが適していますか。また、その理由として最も適切なものを、下のア〜ウから1つずつ選びなさい。<br>`+items.map((x,i)=>`(${i+1}) ${x[1]}`).join('<br>')+`<br>ア　全部を調べると、売るもの（使うもの）がなくなってしまうから。<br>イ　全部を調べると、時間や費用がかかりすぎるから。<br>ウ　1つ1つ（1人1人）について、もれなく調べる必要があるから。`,
   items.map((x,i)=>`(${i+1}) ${name(x[0])}・${x[0]}`).join('　'),
   eqLines(...items.map((x,i)=>`(${i+1}) ${name(x[0])}　理由は${x[0]}`)),
   {model:{items},blanks:['(1)','(2)','(3)','(4)']})});
})();
