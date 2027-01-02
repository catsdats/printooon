/* --- 一括追加174：二次方程式の利用・関数y＝ax²・相似の「まだ無い型」 --- */
(function(){
const fx=(t,b)=>'<span class="frac"><span class="top">'+t+'</span><span class="bottom">'+b+'</span></span>';
const cm3=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const co=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(Math.abs(n),d);n/=g;d/=g;return d===1?cf(n):fr(n,d)};
const rs=(a,b)=>{const g=gcd(a,b);return `${a/g} : ${b/g}`};
const KN=['ア','イ','ウ','エ','オ'];
const t=MI('t');

/* ===== 二次方程式の利用 ===== */
/* 連続する2つの整数（負もふくむ）の積：答えが2組（基礎） */
addVariants('t3_quadword','num',
 d=>{if(d!==0)return null;const n=R(3,14),N=n*(n+1);
  return P(`連続する2つの整数があります。この2つの数の積は ${N} です。2つの整数を求めなさい。`,
   `${n} と ${n+1}、−${n+1} と −${n}`,
   eqLines(`小さい方の数を ${X} とすると、大きい方の数は ${X} + 1`,`${X}(${X} + 1) = ${N}`,`${X}² + ${X} − ${N} = 0`,`(${X} − ${n})(${X} + ${n+1}) = 0　　${X} = ${n}、−${n+1}`,`どちらも整数なので、問題に合う`,`${X} = ${n} のとき、2つの整数は ${n} と ${n+1}`,`${X} = −${n+1} のとき、2つの整数は −${n+1} と −${n}`),
   {model:{n},blanks:['2つの整数']})},
/* 和と積がわかっている2つの自然数（基礎） */
 d=>{if(d!==0)return null;const a=R(2,9),b=R(a+1,16),S=a+b,Q=a*b;
  return P(`和が ${S}、積が ${Q} になる2つの自然数を求めなさい。`,
   `${a} と ${b}`,
   eqLines(`一方の数を ${X} とすると、もう一方の数は ${S} − ${X}`,`${X}(${S} − ${X}) = ${Q}`,`${S}${X} − ${X}² = ${Q}`,`${X}² − ${S}${X} + ${Q} = 0`,`(${X} − ${a})(${X} − ${b}) = 0　　${X} = ${a}、${b}`,`${X} = ${a} のとき、もう一方は ${b}。${X} = ${b} のとき、もう一方は ${a}`,`どちらも自然数なので、2つの数は ${a} と ${b}`),
   {model:{a,b},blanks:['2つの自然数']})},
/* 多角形の対角線の本数（標準） */
 d=>{if(d!==1)return null;const k=R(5,20),N=k*(k-3)/2;
  return P(`ある多角形の対角線の本数は、全部で ${N} 本です。この多角形は何角形ですか。`,
   `${k}角形`,
   eqLines(`${X} 角形とすると、1つの頂点からひける対角線は (${X} − 3) 本`,`${X} 個の頂点から (${X} − 3) 本ずつひくと、同じ対角線を2回ずつ数えることになるので、対角線の本数は ${fr(1,2)}${X}(${X} − 3) 本`,`${fr(1,2)}${X}(${X} − 3) = ${N}`,`${X}² − 3${X} − ${2*N} = 0`,`(${X} − ${k})(${X} + ${k-3}) = 0　　${X} = ${k}、−${k-3}`,`${X} は 3 以上の整数なので ${X} = ${k}`),
   {model:{k},blanks:['答え']})},
/* 1からnまでの自然数の和（標準） */
 d=>{if(d!==1)return null;const n=R(8,25),N=n*(n+1)/2;
  return P(`1から順に、1 + 2 + 3 + … と自然数をたしていきます。1から ${X} までの自然数の和は ${fx('1','2')}${X}(${X} + 1) で求められます。和が ${N} になるのは、1からいくつまでたしたときですか。`,
   `${n}まで`,
   eqLines(`${fr(1,2)}${X}(${X} + 1) = ${N}`,`${X}² + ${X} − ${2*N} = 0`,`(${X} − ${n})(${X} + ${n+1}) = 0　　${X} = ${n}、−${n+1}`,`${X} は自然数なので ${X} = ${n}`),
   {model:{n},blanks:['答え']})},
/* 連続する3つの整数の2乗の和：答えが2組（標準） */
 d=>{if(d!==1)return null;const m=R(3,12),N=3*m*m+2;
  return P(`連続する3つの整数があります。それぞれの数を2乗した数の和は ${N} です。この3つの整数を求めなさい。`,
   `${m-1}、${m}、${m+1} と −${m+1}、−${m}、−${m-1}`,
   eqLines(`真ん中の数を ${X} とすると、3つの数は ${X} − 1、${X}、${X} + 1`,`(${X} − 1)² + ${X}² + (${X} + 1)² = ${N}`,`${X}² − 2${X} + 1 + ${X}² + ${X}² + 2${X} + 1 = ${N}`,`3${X}² = ${N-2}　　${X}² = ${m*m}`,`${X} = ±${m}　どちらも整数なので、問題に合う`,`${X} = ${m} のとき ${m-1}、${m}、${m+1}　　${X} = −${m} のとき −${m+1}、−${m}、−${m-1}`),
   {model:{m},blanks:['3つの整数']})},
/* 2年続けて同じ割合で増える・減る（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<200;k++){const inc=R(0,1)===1;const r=pick([5,10,20,25,30,40,50]);if(!inc&&r>=50)continue;const f=inc?100+r:100-r;const unit=10000/gcd(10000,f*f);const A=unit*R(1,400);if(A<300||A>40000)continue;const B=A*f*f/10000;
   const [ctx,u]=pick([['ある工場の1年間の生産台数','台'],['ある町の人口','人'],['ある店の1年間の来客数','人'],['ある農園の1年間のみかんの収穫量','kg']]);
   const g=gcd(f,100),p=f/g,q=100/g;const sg=inc?'+':'−';const xs=fx(X,'100');
   const tail=inc?[`${xs} = ${fr(p-q,q)}、−${fr(p+q,q)}`,`${X} = ${r}、−${200+r}`,`${X} ＞ 0 より　${X} = ${r}`]:[`${xs} = ${fr(q-p,q)}、${fr(q+p,q)}`,`${X} = ${r}、${200-r}`,`0 ＜ ${X} ＜ 100 なので ${X} = ${r}`];
   return P(`${ctx}は、2年続けて、前の年の ${X}% ずつ${inc?'増え':'減り'}、${cm3(A)}${u}から ${cm3(B)}${u}になりました。${X} の値を求めなさい。`,
    `${X} = ${r}`,
    eqLines(`1年後は ${A}(1 ${sg} ${xs})${u}、2年後は ${A}(1 ${sg} ${xs})²${u}`,`${A}(1 ${sg} ${xs})² = ${B}`,`(1 ${sg} ${xs})² = ${fr(B,A)}`,`1 ${sg} ${xs} = ±${fr(p,q)}`,...tail),
    {model:{A,B,r,inc},blanks:['答え']})}return null},
/* x%値上げしてから x%値下げ（発展） */
 d=>{if(d!==2)return null;const x0=pick([10,20,30,40,50]);const A=100*R(4,150);const dd=A*x0*x0/10000;
  const xs=fx(X,'100');
  return P(`定価 ${cm3(A)}円の品物を、定価の ${X}% だけ値上げして売り出しましたが、売れなかったので、値上げした値段の ${X}% だけ値下げして売りました。売った値段は、定価より ${cm3(dd)}円安くなりました。${X} の値を求めなさい。`,
   `${X} = ${x0}`,
   eqLines(`値上げした値段は ${A}(1 + ${xs}) 円、値下げした値段は ${A}(1 + ${xs})(1 − ${xs}) 円`,`${A}(1 + ${xs})(1 − ${xs}) = ${A-dd}`,`${A}(1 − ${fx(X+'²','10000')}) = ${A-dd}`,`${A} − ${co(A,10000)}${X}² = ${A-dd}`,`${co(A,10000)}${X}² = ${dd}`,`${X}² = ${x0*x0}　　${X} = ±${x0}`,`${X} ＞ 0 より　${X} = ${x0}`),
   {model:{A,x0},blanks:['答え']})});

addVariants('t3_quadword','land',
/* 壁を1辺とする囲い（標準） */
 d=>{if(d!==1)return null;const x1=R(2,8),x2=R(x1+1,12),L=2*(x1+x2),S=2*x1*x2;const lim=R(0,1)===1;const W=lim?R(2*x1,2*x2-1):0;
  const head=[`壁に垂直な辺の長さを ${X} m とすると、壁に平行な辺の長さは (${L} − 2${X}) m`,`${X}(${L} − 2${X}) = ${S}`,`−2${X}² + ${L}${X} − ${S} = 0`,`${X}² − ${L/2}${X} + ${S/2} = 0`,`(${X} − ${x1})(${X} − ${x2}) = 0　　${X} = ${x1}、${x2}`];
  const tail=lim?[`${X} = ${x1} のとき、壁に平行な辺は ${2*x2}m で、壁の長さ ${W}m より長いので、問題に合わない`,`${X} = ${x2} のとき、壁に平行な辺は ${2*x1}m で、問題に合う`]:[`0 ＜ ${X} ＜ ${L/2} なので、どちらも問題に合う`];
  return P(`まっすぐな壁を1辺として、長さ ${L}m のロープで残りの3辺を囲み、長方形の花だんをつくります。${lim?`壁の長さは ${W}m です。`:'壁は十分に長いものとします。'}花だんの面積を ${S}m² にするには、壁に垂直な辺の長さを何mにすればよいですか。${lim?'':'すべて答えなさい。'}`,
   lim?`${x2}m`:`${x1}m と ${x2}m`,eqLines(...head,...tail),{model:{x1,x2,W},blanks:['答え']})},
/* 土地の内側の周りに同じ幅の道（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<200;k++){const W=R(12,30),H=R(8,W),x0=R(1,3);if((W+H)%2||H-2*x0<3)continue;const S=(W-2*x0)*(H-2*x0),x1=(W+H)/2-x0;
   return P(`横 ${W}m、縦 ${H}m の長方形の土地の内側に、周りにそって同じ幅の道をつくり、残りの長方形の部分を花だんにします。花だんの面積を ${S}m² にするには、道の幅を何mにすればよいですか。`,
    `${x0}m`,
    eqLines(`道の幅を ${X} m とすると、花だんは横 (${W} − 2${X}) m、縦 (${H} − 2${X}) m の長方形`,`(${W} − 2${X})(${H} − 2${X}) = ${S}`,`${W*H} − ${2*(W+H)}${X} + 4${X}² = ${S}`,`4${X}² − ${2*(W+H)}${X} + ${W*H-S} = 0`,`${X}² − ${(W+H)/2}${X} + ${(W*H-S)/4} = 0`,`(${X} − ${x0})(${X} − ${x1}) = 0　　${X} = ${x0}、${x1}`,`花だんの縦 ${H} − 2${X} は正なので 0 ＜ ${X} ＜ ${fr(H,2)}`,`よって ${X} = ${x0}`),
    {model:{W,H,x0},blanks:['答え']})}return null},
/* 台形の面積（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<200;k++){const a=R(1,4),b=R(a+2,10);if((b-a)%2)continue;const c=(b-a)/2,h=R(a+2,12),S=h*(h+c);
   return P(`台形があり、上底は高さより ${a}cm 短く、下底は高さより ${b}cm 長くなっています。この台形の面積が ${S}cm² のとき、高さを求めなさい。`,
    `${h}cm`,
    eqLines(`高さを ${X} cm とすると、上底は (${X} − ${a}) cm、下底は (${X} + ${b}) cm`,`${fr(1,2)} × {(${X} − ${a}) + (${X} + ${b})} × ${X} = ${S}`,`${fr(1,2)} × (2${X} + ${b-a}) × ${X} = ${S}`,`${X}² + ${cf(c)}${X} − ${S} = 0`,`(${X} − ${h})(${X} + ${h+c}) = 0　　${X} = ${h}、−${h+c}`,`上底 ${X} − ${a} は正なので ${X} ＞ ${a}。よって ${X} = ${h}`),
    {model:{a,b,h},blanks:['答え']})}return null},
/* 1辺の差がわかっている2つの正方形（標準） */
 d=>{if(d!==1)return null;const a=R(1,6),x0=R(2,12),S=x0*x0+(x0+a)**2;
  return P(`大小2つの正方形があり、1辺の長さの差は ${a}cm、面積の和は ${S}cm² です。小さい方の正方形の1辺の長さを求めなさい。`,
   `${x0}cm`,
   eqLines(`小さい方の1辺を ${X} cm とすると、大きい方の1辺は (${X} + ${a}) cm`,`${X}² + (${X} + ${a})² = ${S}`,`${X}² + ${X}² + ${2*a}${X} + ${a*a} = ${S}`,`2${X}² + ${2*a}${X} − ${S-a*a} = 0`,`${X}² + ${cf(a)}${X} − ${(S-a*a)/2} = 0`,`(${X} − ${x0})(${X} + ${x0+a}) = 0　　${X} = ${x0}、−${x0+a}`,`${X} ＞ 0 より　${X} = ${x0}`),
   {model:{a,x0},blanks:['答え']})},
/* 縦に2本・横に1本の道（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<200;k++){const W=R(14,36),H=R(8,24),x0=R(1,3);if(W-2*x0<4||H-x0<3)continue;const S=(W-2*x0)*(H-x0),kk=W+2*H-2*x0;
   return P(`横 ${W}m、縦 ${H}m の長方形の土地に、縦の道を2本、横の道を1本、どれも同じ幅で、土地の辺に平行につくり、残りを畑にします。畑の面積を ${S}m² にするには、道の幅を何mにすればよいですか。`,
    `${x0}m`,
    eqLines(`道の幅を ${X} m とする。道を土地の端に寄せて考えると、畑は横 (${W} − 2${X}) m、縦 (${H} − ${X}) m の長方形`,`(${W} − 2${X})(${H} − ${X}) = ${S}`,`${W*H} − ${W}${X} − ${2*H}${X} + 2${X}² = ${S}`,`2${X}² − ${W+2*H}${X} + ${W*H-S} = 0`,`(${X} − ${x0})(2${X} − ${kk}) = 0　　${X} = ${x0}、${fr(kk,2)}`,`畑の横 ${W} − 2${X} は正なので 0 ＜ ${X} ＜ ${fr(W,2)}`,`よって ${X} = ${x0}`),
    {model:{W,H,x0},blanks:['答え']})}return null});

addVariants('t3_quadword','move',
/* 正方形の各辺上の点でつくる正方形EFGH（標準） */
 d=>{if(d!==1)return null;const L=R(6,16);let x0;do{x0=R(1,L-1)}while(2*x0===L);const S=L*L-2*x0*(L-x0);const lo=Math.min(x0,L-x0),hi=L-lo;
  return P(`1辺 ${L}cm の正方形ABCDの辺AB、BC、CD、DA上に、それぞれ点E、F、G、Hを AE = BF = CG = DH となるようにとると、四角形EFGHは正方形になります。正方形EFGHの面積が ${S}cm² になるのは、AEの長さが何cmのときですか。すべて答えなさい。`,
   `${lo}cm と ${hi}cm`,
   eqLines(`AE = ${X} cm とすると、EB = (${L} − ${X}) cm`,`四すみの4つの直角三角形は合同で、1つの面積は ${fr(1,2)}${X}(${L} − ${X}) cm²`,`${L}² − 4 × ${fr(1,2)}${X}(${L} − ${X}) = ${S}`,`${L*L} − ${2*L}${X} + 2${X}² = ${S}`,`2${X}² − ${2*L}${X} + ${L*L-S} = 0`,`${X}² − ${L}${X} + ${(L*L-S)/2} = 0`,`(${X} − ${lo})(${X} − ${hi}) = 0　　${X} = ${lo}、${hi}`,`0 ＜ ${X} ＜ ${L} なので、どちらも問題に合う`),
   {model:{L,x0},blanks:['答え']})},
/* 直角二等辺三角形から切り取る台形（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<100;k++){const L=R(6,16),x0=R(1,L-1);if((L*L-x0*x0)%2)continue;const S=(L*L-x0*x0)/2;
   return P(`∠B = 90°、AB = BC = ${L}cm の直角二等辺三角形ABCがあります。点PはCを出発して、辺CB上をBまで毎秒1cmで動きます。点Pを通り辺BCに垂直な直線と、辺ACとの交点をQとします。四角形ABPQの面積が ${S}cm² になるのは、点PがCを出発してから何秒後ですか。`,
    `${x0}秒後`,
    eqLines(`${X} 秒後に CP = ${X} cm`,`∠C = 45°、∠QPC = 90° なので、△QPC は直角二等辺三角形で PQ = CP = ${X} cm`,`四角形ABPQ = △ABC − △QPC`,`${fr(1,2)} × ${L} × ${L} − ${fr(1,2)} × ${X} × ${X} = ${S}`,`${fr(L*L,2)} − ${fr(1,2)}${X}² = ${S}`,`${X}² = ${x0*x0}　　${X} = ±${x0}`,`0 ≦ ${X} ≦ ${L} なので ${X} = ${x0}`),
    {model:{L,x0},blanks:['答え']})}return null});

/* ===== 関数 y = ax² ===== */
addVariants('t3_parab','graph',
/* 表の空らんをうめる（基礎） */
 d=>{if(d!==0)return null;
  for(let k=0;k<200;k++){const a=pick([[2,1],[3,1],[1,2],[-2,1],[-1,2],[-3,1],[1,4],[-1,4],[4,1],[-4,1]]);
   const nz=shuffle([-4,-3,-2,-1,1,2,3,4]).slice(0,4);const cols=nz.concat([0]).sort((u,v)=>u-v);
   const vals=cols.map(x=>a[0]*x*x/a[1]);if(vals.some(v=>Math.abs(v)>64))continue;
   const giv=pick(nz.filter(x=>Number.isInteger(a[0]*x*x/a[1])&&Math.abs(x)>=2));if(giv===undefined)continue;
   const blanks=cols.filter(x=>x!==0&&x!==giv);let bi=0;const lab={};blanks.forEach(x=>{lab[x]=KN[bi++]});
   const gy=a[0]*giv*giv/a[1];
   const tb=`<table class="kt-table"><tr><th>${X}</th>${cols.map(x=>`<td>${mn(x)}</td>`).join('')}</tr><tr><th>${Y}</th>${cols.map(x=>`<td>${x===0?0:x===giv?mn(gy):lab[x]}</td>`).join('')}</tr></table>`;
   return P(`${Y} は ${X} の2乗に比例し、${X} と ${Y} の値は次の表のようになります。${tb}(1) ${Y} を ${X} の式で表しなさい。<br>(2) 表の ア、イ、ウ にあてはまる数を求めなさい。`,
    `(1) ${yeq(a)}　(2) ${blanks.map(x=>`${lab[x]} ${fr(a[0]*x*x,a[1])}`).join('、')}`,
    eqLines(`(1) ${Y} = ${MI('a')}${X}² に ${X} = ${mn(giv)}、${Y} = ${mn(gy)} を代入して　${mn(gy)} = ${MI('a')} × ${pn(giv)}²`,...((giv)*(giv)===1?[`${MI('a')} = ${fr(a[0],a[1])}`]:[`${(giv)*(giv)}${MI('a')} = ${mn(gy)}`,`${MI('a')} = ${pn(gy)} × ${fr(1,(giv)*(giv))} = ${fr(a[0],a[1])}`]),`よって ${yeq(a)}`,...blanks.map((x,i)=>`${i?'':'(2) '}${lab[x]}：${X} = ${mn(x)} のとき ${Y} = ${fr(a[0],a[1])} × ${pn(x)}² = ${fr(a[0]*x*x,a[1])}`)),
    {model:{a,cols,giv},blanks:['(1)','(2)']})}return null},
/* y が x の2乗に比例するものを選ぶ（基礎） */
 d=>{if(d!==0)return null;
  const TT=[[`1辺が ${X} cm の正方形の面積を ${Y} cm² とする`,`${Y} = ${X}²`],[`半径が ${X} cm の円の面積を ${Y} cm² とする`,`${Y} = π${X}²`],[`底面が1辺 ${X} cm の正方形で、高さが 6cm の正四角柱の体積を ${Y} cm³ とする`,`${Y} = 6${X}²`],[`1辺が ${X} cm の立方体の表面積を ${Y} cm² とする`,`${Y} = 6${X}²`],[`底辺も高さも ${X} cm の三角形の面積を ${Y} cm² とする`,`${Y} = ${fr(1,2)}${X}²`],[`半径が ${X} cm の球の表面積を ${Y} cm² とする`,`${Y} = 4π${X}²`]];
  const FF=[[`1辺が ${X} cm の正方形の周の長さを ${Y} cm とする`,`${Y} = 4${X}`],[`半径が ${X} cm の円の周の長さを ${Y} cm とする`,`${Y} = 2π${X}`],[`1辺が ${X} cm の立方体の体積を ${Y} cm³ とする`,`${Y} = ${X}³`],[`面積が 24cm² の長方形の縦の長さを ${X} cm、横の長さを ${Y} cm とする`,`${Y} = ${fx('24',X)}`],[`時速 4km で ${X} 時間歩いたときの道のりを ${Y} km とする`,`${Y} = 4${X}`],[`縦が ${X} cm、横が 5cm の長方形の面積を ${Y} cm² とする`,`${Y} = 5${X}`]];
  const nT=R(2,3);const items=shuffle(shuffle(TT).slice(0,nT).map(v=>[...v,1]).concat(shuffle(FF).slice(0,5-nT).map(v=>[...v,0])));
  const ans=items.map((v,i)=>v[2]?KN[i]:null).filter(Boolean);
  return P(`次のア〜オのうち、${Y} が ${X} の2乗に比例するものをすべて選びなさい。<br>${items.map((v,i)=>`${KN[i]}　${v[0]}`).join('<br>')}`,
   ans.join('、'),
   eqLines(...items.map((v,i)=>`${KN[i]}　${v[1]}${v[2]?'（2乗に比例する）':''}`)),
   {model:{ans:ans.join('')},blanks:['答え']})},
/* グラフ上にある点を選ぶ（基礎） */
 d=>{if(d!==0)return null;
  for(let k=0;k<200;k++){const a=pick([[1,1],[2,1],[-1,1],[-2,1],[1,2],[-1,2],[3,1],[1,3]]);const nT=R(2,3);
   const xs=shuffle([-4,-3,-2,-1,1,2,3,4]).slice(0,5);const pts=[];let ok=true;
   const truth=shuffle(Array(nT).fill(1).concat(Array(5-nT).fill(0)));
   for(let i=0;i<5;i++){const x=xs[i];const yn=a[0]*x*x,yd=a[1];let pn2=yn,pd=yd;
    if(!truth[i]){const ty=R(0,2);if(ty===0){pn2=-yn}else if(ty===1){pn2=2*a[0]*x;}else{pn2=yn+yd}}
    if(!truth[i]&&pn2*yd===yn*pd){ok=false;break}
    pts.push([x,pn2,pd])}
   if(!ok)continue;
   const ans=truth.map((v,i)=>v?KN[i]:null).filter(Boolean);
   return P(`次のア〜オの点のうち、関数 ${yeq(a)} のグラフ上にある点をすべて選びなさい。<br>${pts.map((p,i)=>`${KN[i]} (${mn(p[0])}, ${fr(p[1],p[2])})`).join('　')}`,
    ans.join('、'),
    eqLines(`${X} 座標を ${yeq(a)} に代入して、${Y} 座標と等しくなるかを調べる`,...pts.map((p,i)=>`${KN[i]}　${X} = ${mn(p[0])} のとき ${Y} = ${fr(a[0]*p[0]*p[0],a[1])}${truth[i]?'（グラフ上にある）':''}`)),
    {model:{a,pts},blanks:['答え']})}return null},
/* x軸に平行な直線と2つの放物線（発展） */
 d=>{if(d!==2)return null;const [a1,a2,r]=pick([[[1,1],[1,4],2],[[2,1],[1,2],2],[[1,1],[1,9],3],[[4,1],[1,1],2],[[9,1],[1,1],3],[[3,1],[1,3],3],[[2,1],[1,8],4]]);
  const s=R(2,4),k=a1[0]*s*s,L=(r-1)*s;const kk=MI('k');
  return P(`2つの関数 ${yeq(a1)}、${yeq(a2)} のグラフと、直線 ${Y} = ${kk}（${kk} ＞ 0）があります。直線 ${Y} = ${kk} と関数 ${yeq(a1)} のグラフとの交点のうち ${X} 座標が正の方をA、直線 ${Y} = ${kk} と関数 ${yeq(a2)} のグラフとの交点のうち ${X} 座標が正の方をBとします。座標の1目もりを1cmとすると、線分ABの長さは ${L}cm でした。${kk} の値を求めなさい。`,
   `${kk} = ${k}`,
   eqLines(`点Aの ${X} 座標を ${t}（${t} ＞ 0）とすると、A(${t}, ${co(a1[0],a1[1])}${t}²)`,`点Bの ${Y} 座標も ${co(a1[0],a1[1])}${t}² なので　${co(a2[0],a2[1])}${X}² = ${co(a1[0],a1[1])}${t}²${co(a2[0],a2[1])===''?'':`　　${X}² = ${r*r}${t}²`}`,`${X} ＞ 0 なので、点Bの ${X} 座標は ${r}${t}`,`AB = ${r}${t} − ${t} = ${cf(r-1)}${t} なので　${cf(r-1)}${t} = ${L}${r-1===1?'':`　　${t} = ${s}`}`,`${kk} = ${co(a1[0],a1[1])==='' ? '' : a1[0]+' × '}${s}² = ${k}`),
   {model:{a1,a2,s},blanks:['答え']})});

addVariants('t3_parab','range',
/* yの最大値と最小値の差から a（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<200;k++){const a=pick([[1,2],[1,1],[2,1],[3,1],[1,3],[1,4],[3,2],[2,3]]);const m=R(1,4),n=R(m+1,6);const neg=R(0,1)===1;const lo=neg?-n:m,hi=neg?-m:n;const Dn=a[0]*(n*n-m*m);if(Dn%a[1])continue;const D=Dn/a[1];
   return P(`関数 ${Y} = ${MI('a')}${X}²（${MI('a')} ＞ 0）について、${X} の変域が ${mn(lo)} ≦ ${X} ≦ ${mn(hi)} のとき、${Y} の最大値と最小値の差は ${D} です。${MI('a')} の値を求めなさい。`,
    `${MI('a')} = ${fr(a[0],a[1])}`,
    eqLines(`${X} の変域に 0 をふくまず、${MI('a')} ＞ 0 なので、${X} = ${mn(neg?lo:hi)} のとき最大値 ${n*n}${MI('a')}、${X} = ${mn(neg?hi:lo)} のとき最小値 ${m*m===1?'':m*m}${MI('a')}`,`${n*n}${MI('a')} − ${m*m===1?'':m*m}${MI('a')} = ${D}`,`${n*n-m*m}${MI('a')} = ${D}`,`${MI('a')} = ${fr(a[0],a[1])}`),
    {model:{a,lo,hi},blanks:['答え']})}return null});

addVariants('t3_parab','cross',
/* 放物線上の点と長方形の周の長さ（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<200;k++){const [an,ad]=pick([[1,1],[1,2],[2,1],[1,3],[1,4]]);const t0=R(1,6);if((an*t0*t0)%ad)continue;const y0=an*t0*t0/ad,Lp=2*(t0+y0);
   const A0=2*an,B0=2*ad,C0=ad*Lp;const g=gcd(gcd(A0,B0),C0);const A=A0/g,B=B0/g,C=C0/g;
   return P(`関数 ${yeq([an,ad])} のグラフ上に、${X} 座標が正である点Pをとります。点Pから ${X} 軸、${Y} 軸にそれぞれ垂線をひき、${X} 軸、${Y} 軸との交点をそれぞれQ、Rとします。原点をOとし、座標の1目もりを1cmとすると、長方形OQPRの周の長さは ${Lp}cm でした。点Pの座標を求めなさい。`,
    `P(${t0}, ${y0})`,
    eqLines(`点Pの ${X} 座標を ${t}（${t} ＞ 0）とすると、P(${t}, ${co(an,ad)}${t}²)`,`OQ = ${t} cm、PQ = ${co(an,ad)}${t}² cm なので　2(${t} + ${co(an,ad)}${t}²) = ${Lp}`,`${t} + ${co(an,ad)}${t}² = ${Lp/2}`,...(ad>1?[`両辺に ${ad} をかけて　${ad}${t} + ${cf(an)}${t}² = ${ad*Lp/2}`]:[]),...(g>2?[`${cf(an)}${t}² + ${ad}${t} − ${ad*Lp/2} = 0`,`両辺に ${fr(1,g/2)} をかけて　${cf(A)}${t}² + ${cf(B)}${t} − ${C} = 0`]:[`${cf(A)}${t}² + ${cf(B)}${t} − ${C} = 0`]),`(${t} − ${t0})(${cf(A)}${t} + ${A*t0+B}) = 0　　${t} = ${t0}、−${fr(A*t0+B,A)}`,`${t} ＞ 0 より　${t} = ${t0}　よって P(${t0}, ${y0})`),
    {model:{an,ad,t0},blanks:['答え']})}return null},
/* y軸上の点Pで △PAB = △OAB（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<200;k++){const [an,ad]=pick([[1,1],[1,2],[2,1],[1,4],[1,3]]);const p=-R(1,6),q=R(1,6);if(p===-q)continue;
   const ya=an*p*p/ad,yb=an*q*q/ad,m=an*(p+q)/ad,b=-an*p*q/ad;if(![ya,yb,m,b].every(Number.isInteger)||ya>40||yb>40)continue;
   return P(`関数 ${yeq([an,ad])} のグラフ上に2点A、Bがあり、点Aの ${X} 座標は ${mn(p)}、点Bの ${X} 座標は ${q} です。原点をOとします。${Y} 軸上に、原点Oと異なる点Pをとり、△PABの面積が△OABの面積と等しくなるようにします。点Pの座標を求めなさい。`,
    `P(0, ${2*b})`,
    eqLines(`A(${mn(p)}, ${ya})、B(${q}, ${yb})`,`直線ABの傾きは　(${yb} − ${ya}) ÷ (${q} − ${pn(p)}) = ${mn(m)}`,`${Y} = ${cf(m)}${X} + ${MI('b')} に B の座標を代入して ${yb} = ${mn(m*q)} + ${MI('b')}`,`${MI('b')} = ${yb} − ${pn(m*q)} = ${b}`,`直線ABと ${Y} 軸の交点を C(0, ${b}) とすると、△OAB = ${fr(1,2)} × OC × (${q} − ${pn(p)})、△PAB = ${fr(1,2)} × PC × (${q} − ${pn(p)})`,`△PAB = △OAB より PC = OC = ${b}`,`P は O と異なるので、P の ${Y} 座標は ${b} + ${b} = ${2*b}`),
    {model:{an,ad,p,q},blanks:['答え']})}return null},
/* 放物線上の点Pで △PAB = △OAB（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<200;k++){const [an,ad]=pick([[1,1],[1,2],[1,4],[2,1]]);const q=R(2,6),p=-R(1,q-1);const s=p+q;
   const ya=an*p*p/ad,yb=an*q*q/ad;if(!Number.isInteger(ya)||!Number.isInteger(yb)||yb>40)continue;
   return P(`関数 ${yeq([an,ad])} のグラフ上に2点A、Bがあり、点Aの ${X} 座標は ${mn(p)}、点Bの ${X} 座標は ${q} です。原点をOとします。関数 ${yeq([an,ad])} のグラフ上で、原点Oと点Bの間（${X} 座標が 0 より大きく ${q} より小さい部分）に点Pをとり、△PABの面積が△OABの面積と等しくなるようにします。点Pの座標を求めなさい。`,
    `P(${s}, ${fr(an*s*s,ad)})`,
    eqLines(`A(${mn(p)}, ${ya})、B(${q}, ${yb}) なので、直線ABの傾きは　(${yb} − ${ya}) ÷ (${q} − ${pn(p)}) = ${fr(an*s,ad)}`,`△PAB と △OAB は底辺ABが共通なので、面積が等しいのは OP ∥ AB のとき`,`直線OPの式は ${Y} = ${co(an*s,ad)}${X}`,`${co(an,ad)}${X}² = ${co(an*s,ad)}${X} を解くと　${X}(${X} − ${s}) = 0　　${X} = 0、${s}`,`点Pは O と異なるので ${X} = ${s}、${Y} = ${co(an,ad)==='' ? '' : fr(an,ad)+' × '}${s}² = ${fr(an*s*s,ad)}`),
    {model:{an,ad,p,q},blanks:['答え']})}return null},
/* 放物線上の2点とx軸上の2点でつくる長方形（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<200;k++){const [an,ad]=pick([[1,2],[1,4],[1,1],[1,3],[2,1]]);const [m,n]=pick([[1,1],[1,1],[2,1],[1,2],[3,1],[3,2],[2,3]]);
   const tn=2*n*ad,td=m*an;if(tn%td)continue;const t0=tn/td;if(t0<1||t0>12)continue;const yn=an*t0*t0;
   const sq=m===n;
   return P(`関数 ${yeq([an,ad])} のグラフ上に2点A、Bを、${X} 軸上に2点C、Dをとり、四角形ABCDが${sq?'正方形':'長方形'}になるようにします。辺ABは ${X} 軸に平行で、点Aの ${X} 座標は負、点Bの ${X} 座標は正です。また、点Cは点Bの真下、点Dは点Aの真下にあります。${sq?'':`AB : AD = ${m} : ${n} のとき、`}点Bの座標を求めなさい。`,
    `B(${t0}, ${fr(yn,ad)})`,
    eqLines(`点Bの ${X} 座標を ${t}（${t} ＞ 0）とすると、B(${t}, ${co(an,ad)}${t}²)。AとBは ${Y} 軸について対称なので A(−${t}, ${co(an,ad)}${t}²)`,`AB = 2${t}、AD = ${co(an,ad)}${t}²`,sq?`AB = AD より　${co(an,ad)}${t}² = 2${t}`:`2${t} : ${co(an,ad)}${t}² = ${m} : ${n} より　${co(m*an,ad)}${t}² = ${2*n}${t}`,`${t} ＞ 0 なので、両辺を ${t} でわって　${co(m*an,ad)}${t} = ${2*n}${co(m*an,ad)===''?'':`　　${t} = ${t0}`}`,`よって B(${t0}, ${fr(yn,ad)})`),
    {model:{an,ad,m,n},blanks:['答え']})}return null});

addVariants('t3_parab','use',
/* いろいろな関数：駐車料金（基礎） */
 d=>{if(d!==0)return null;
  for(let k=0;k<200;k++){const T1=pick([30,60]),c1=pick([200,300,400,500]),U=pick([15,20,30]),c2=pick([100,150,200]);
   const k1=R(2,5),rem=R(1,U-1),M1=T1+(k1-1)*U+rem;const k2=R(1,5),M2=T1+k2*U;if(k1===k2)continue;
   const F1=c1+c2*k1,F2=c1+c2*k2;
   return P(`ある駐車場の料金は、駐車した時間が ${T1}分以内なら ${c1}円で、${T1}分をこえると、${U}分ごとに ${c2}円ずつ加算されます（${U}分に満たない時間も ${U}分として計算します）。次の時間だけ駐車したときの料金を求めなさい。<br>(1) ${M1}分<br>(2) ${M2}分`,
    `(1) ${cm3(F1)}円　(2) ${cm3(F2)}円`,
    eqLines(`(1) ${M1} − ${T1} = ${M1-T1}（分）は、${U}分の ${k1-1} 回分と ${rem}分。${rem}分も ${U}分として数えるので ${k1} 回分`,`${c1} + ${c2} × ${k1} = ${F1}（円）`,`(2) ${M2} − ${T1} = ${M2-T1}（分）は、${U}分のちょうど ${k2} 回分`,`${c1} + ${c2} × ${k2} = ${F2}（円）`),
    {model:{T1,c1,U,c2,M1,M2},blanks:['(1)','(2)']})}return null},
/* いろいろな関数：料金が○円になる時間の範囲（標準） */
 d=>{if(d!==1)return null;const T1=pick([30,60]),c1=pick([200,300,400,500]),U=pick([15,20,30]),c2=pick([100,150,200]);const k=R(1,6);const F=c1+c2*k,lo=T1+(k-1)*U,hi=T1+k*U;
  return P(`ある駐車場の料金は、駐車した時間が ${T1}分以内なら ${c1}円で、${T1}分をこえると、${U}分ごとに ${c2}円ずつ加算されます（${U}分に満たない時間も ${U}分として計算します）。料金が ${cm3(F)}円になるのは、駐車した時間が何分をこえて何分以内のときですか。駐車した時間を ${X} 分として、${X} の範囲を不等号を使って表しなさい。`,
   `${lo} ＜ ${X} ≦ ${hi}`,
   eqLines(`${F} − ${c1} = ${F-c1}（円）は、${c2}円の ${k} 回分`,`${T1}分をこえてから ${U}分ごとの区切りが ${k} 回分になるのは、${T1} + ${U} × ${k-1} = ${lo}（分）をこえて、${T1} + ${U} × ${k} = ${hi}（分）以内のとき`,`よって ${lo} ＜ ${X} ≦ ${hi}`),
   {model:{T1,c1,U,c2,k},blanks:['答え']})},
/* 動点がつくる三角形の面積を関数で表す（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<200;k++){const L=pick([6,8,10,12]);const [u,v]=pick([[1,2],[2,1],[1,3],[3,1],[2,3],[3,2]]);const mx=Math.max(u,v);if(L%mx)continue;const T=L/mx;const x0=R(1,T);if((u*v*x0*x0)%2)continue;const S=u*v*x0*x0/2;
   const g=gcd(u*v,2),a=[u*v/g,2/g];
   return P(`1辺 ${L}cm の正方形ABCDがあります。点PはBを出発して辺BA上をAまで毎秒 ${u}cm で、点QはPと同時にBを出発して辺BC上をCまで毎秒 ${v}cm で動きます。どちらかが止まったとき、もう一方も止まるものとします。出発してから ${X} 秒後の△PBQの面積を ${Y} cm² とします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) ${X} の変域を求めなさい。<br>(3) △PBQの面積が ${S}cm² になるのは、出発してから何秒後ですか。`,
    `(1) ${yeq(a)}　(2) 0 ≦ ${X} ≦ ${T}　(3) ${x0}秒後`,
    eqLines(`(1) BP = ${cf(u)}${X} cm、BQ = ${cf(v)}${X} cm なので　${Y} = ${fr(1,2)} × ${cf(u)}${X} × ${cf(v)}${X} = ${co(a[0],a[1])}${X}²`,`(2) 点PがAに着くのは ${fr(L,u)} 秒後、点QがCに着くのは ${fr(L,v)} 秒後。早い方で止まるので 0 ≦ ${X} ≦ ${T}`,`(3) ${S} = ${co(a[0],a[1])}${X}²　　${X}² = ${x0*x0}　　${X} = ±${x0}`,`0 ≦ ${X} ≦ ${T} なので ${X} = ${x0}`),
    {model:{L,u,v,x0},blanks:['(1)','(2)','(3)']})}return null});

/* ===== 相似 ===== */
addVariants('t3_sim','cond',
/* 相似条件・相似の性質（語句・基礎） */
 d=>{if(d!==0)return null;
  const pool=[['相似な図形で、対応する線分の長さの比を（　）という。','相似比'],['相似な図形では、対応する線分の長さの比はすべて（　）。','等しい'],['相似な図形では、対応する角の大きさはそれぞれ（　）。','等しい'],['△ABC と △DEF が相似であることを、記号を使って（　）と表す。','△ABC ∽ △DEF'],['相似比が 1 : 1 の2つの図形は（　）である。','合同']];
  const ch=shuffle(pool).slice(0,2);const C3=['3組の辺の比がすべて等しい','2組の辺の比とその間の角がそれぞれ等しい','2組の角がそれぞれ等しい'];
  return P(`次の問いに答えなさい。<br>(1) 三角形の相似条件を3つ答えなさい。<br>(2) ${ch[0][0]}<br>(3) ${ch[1][0]}`,
   `(1) ${C3.join('、')}　(2) ${ch[0][1]}　(3) ${ch[1][1]}`,
   eqLines(`(1) ${C3.join('<br>　　')}`,`(2) ${ch[0][0].replace('（　）','（'+ch[0][1]+'）')}`,`(3) ${ch[1][0].replace('（　）','（'+ch[1][1]+'）')}`),
   {model:{c:ch.map(v=>v[1])},blanks:['(1)','(2)','(3)']})},
/* 交わる2つの線分と相似（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<300;k++){const p=R(1,5),q=R(1,5);if(p===q||gcd(p,q)!==1)continue;const s=R(2,6),tt=R(2,6);if(s===tt)continue;const u=R(Math.abs(s-tt)+1,s+tt-1);
   const OA=p*s,OD=q*s,OC=p*tt,OB=q*tt,AC=p*u,BD=q*u;if(Math.max(OA,OD,OC,OB,AC,BD)>30)continue;
   return P(`2つの線分AB、CDが点Oで交わっています。OA = ${OA}cm、OB = ${OB}cm、OC = ${OC}cm、OD = ${OD}cm、AC = ${AC}cm です。<br>(1) △OACと相似な三角形を答えなさい。また、そのときに使う相似条件を答えなさい。<br>(2) 線分BDの長さを求めなさい。`,
    `(1) △ODB、2組の辺の比とその間の角がそれぞれ等しい　(2) ${BD}cm`,
    eqLines(`(1) △OAC と △ODB で、OA : OD = ${OA} : ${OD} = ${p} : ${q}、OC : OB = ${OC} : ${OB} = ${p} : ${q}`,`対頂角は等しいので ∠AOC = ∠DOB`,`2組の辺の比とその間の角がそれぞれ等しいので △OAC ∽ △ODB`,`(2) AC : DB = ${p} : ${q} なので　BD = ${AC} × ${fr(q,p)} = ${BD}（cm）`),
    {model:{p,q,s,tt,u},blanks:['(1)','(2)']})}return null},
/* 相似の証明の穴うめ（標準） */
 d=>{if(d!==1)return null;
  if(R(0,1)===0){const v=R(0,1)===0;
   const giv=v?['∠ADE = ∠ACB','∠ADE','∠ACB']:['∠AED = ∠ABC','∠AED','∠ABC'];
   return P(`△ABCの辺AB上に点D、辺AC上に点Eがあり、${giv[0]} です。△ADE ∽ △ACB であることを、次のように証明しました。（ア）〜（ウ）にあてはまる角やことばを答えなさい。<br>【証明】△ADE と △ACB で<br>仮定より　${giv[1]} = （ア）…①<br>共通な角だから　∠DAE = （イ）…②<br>①、②より、（ウ）ので　△ADE ∽ △ACB`,
    `(ア) ${giv[2]}　(イ) ∠CAB　(ウ) 2組の角がそれぞれ等しい`,
    eqLines(`対応する頂点の順に注意する。△ADE ∽ △ACB では A と A、D と C、E と B が対応する`,`(ア) 仮定の ${giv[0]}`,`(イ) ∠DAE と ∠CAB は同じ角（∠BAC と書いてもよい）`,`(ウ) 2組の角がそれぞれ等しい`),
    {model:{v},blanks:['(ア)','(イ)','(ウ)']})}
  for(let k=0;k<200;k++){const a=R(2,8),b=R(2,8);if(a===b)continue;const r=R(2,4);if(a>=b*r||b>=a*r)continue;const w=r*R(2,6);
   return P(`△ABCの辺AB上に点D、辺AC上に点Eがあり、AD = ${a}cm、AE = ${b}cm、AB = ${b*r}cm、AC = ${a*r}cm、BC = ${w}cm です。△ADE ∽ △ACB であることを、次のように証明しました。<br>【証明】△ADE と △ACB で<br>AD : AC = ${a} : ${a*r} = 1 : ${r} …①<br>AE : AB = （ア） = 1 : ${r} …②<br>∠DAE = ∠CAB（共通）…③<br>①、②、③より、（イ）がそれぞれ等しいので　△ADE ∽ △ACB<br>(1) （ア）、（イ）にあてはまる比やことばを答えなさい。<br>(2) DEの長さを求めなさい。`,
    `(1) (ア) ${b} : ${b*r}　(イ) 2組の辺の比とその間の角　(2) ${w/r}cm`,
    eqLines(`(1) (ア) AE : AB = ${b} : ${b*r}`,`(イ) 2組の辺の比とその間の角`,`(2) △ADE ∽ △ACB で相似比は 1 : ${r} なので　DE = ${w} × ${fr(1,r)} = ${w/r}（cm）`),
    {model:{a,b,r,w},blanks:['(1)','(2)']})}return null});

addVariants('t3_sim','para',
/* DE∥BC となるものを選ぶ（平行線と線分の比の逆・標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<300;k++){const nT=R(1,2);const truth=shuffle(Array(nT).fill(1).concat(Array(4-nT).fill(0)));const ops=[];let ok=true;
   for(let i=0;i<4;i++){let p=R(1,5),q=R(1,5);if(p===q){q=p+1}const k1=R(1,4),k2=R(1,4);let AD=k1*p,DB=k1*q,AE,EC;
    if(truth[i]){AE=k2*p;EC=k2*q}else{const ty=R(0,2);if(ty===0){AE=k2*q;EC=k2*p}else if(ty===1){AE=k2*p;EC=k2*(p+q)}else{AE=k2*p+1;EC=k2*q}}
    if(!truth[i]&&AD*EC===DB*AE){ok=false;break}if(Math.max(AD,DB,AE,EC)>20){ok=false;break}ops.push([AD,DB,AE,EC])}
   if(!ok)continue;
   const ans=truth.map((v,i)=>v?KN[i]:null).filter(Boolean);
   return P(`△ABCの辺AB、AC上に、それぞれ点D、Eをとります。次のア〜エのうち、DE ∥ BC となるものをすべて選びなさい。<br>${ops.map((o,i)=>`${KN[i]}　AD = ${o[0]}cm、DB = ${o[1]}cm、AE = ${o[2]}cm、EC = ${o[3]}cm`).join('<br>')}`,
    ans.join('、'),
    eqLines(`AD : DB = AE : EC のとき DE ∥ BC になる`,...ops.map((o,i)=>`${KN[i]}　AD : DB = ${rs(o[0],o[1])}、AE : EC = ${rs(o[2],o[3])}${truth[i]?'（等しいので DE ∥ BC）':''}`)),
    {model:{ops},blanks:['答え']})}return null},
/* 平行四辺形の対角線と線分の比（標準） */
 d=>{if(d!==1)return null;let m,n;do{m=R(1,5);n=R(1,5)}while(gcd(m,n)!==1);
  return P(`平行四辺形ABCDの辺BC上に点Eを、BE : EC = ${m} : ${n} となるようにとります。線分AEと対角線BDの交点をFとします。次の比を、最も簡単な整数の比で表しなさい。<br>(1) BF : FD<br>(2) AF : FE`,
   `(1) ${m} : ${m+n}　(2) ${m+n} : ${m}`,
   eqLines(`AD ∥ BC より、∠FAD = ∠FEB（錯角）、∠FDA = ∠FBE（錯角）`,`2組の角がそれぞれ等しいので △FAD ∽ △FEB`,`AD = BC で、BE : BC = ${m} : ${m+n} なので　BE : AD = ${m} : ${m+n}`,`(1) BF : FD = BE : AD = ${m} : ${m+n}`,`(2) AF : FE = AD : EB = ${m+n} : ${m}`),
   {model:{m,n},blanks:['(1)','(2)']})},
/* 補助線（平行線）をひいて線分の比（発展） */
 d=>{if(d!==2)return null;let m,n;do{m=R(1,5);n=R(1,5)}while(gcd(m,n)!==1);
  return P(`△ABCの辺BC上に点Dを、BD : DC = ${m} : ${n} となるようにとり、辺ACの中点をEとします。線分ADと線分BEの交点をFとします。次の比を、最も簡単な整数の比で表しなさい。<br>(1) AF : FD<br>(2) BF : FE`,
   `(1) ${rs(m+n,m)}　(2) ${rs(2*m,n)}`,
   eqLines(`点Dを通り BE に平行な直線をひき、辺ACとの交点をGとする`,`△CBE で DG ∥ BE より　CG : GE = CD : DB = ${n} : ${m}`,`EC を ${m+n} とすると GE = ${m}、AE = EC = ${m+n}`,`(1) △AGD で EF ∥ GD より　AF : FD = AE : EG = ${rs(m+n,m)}`,`(2) △CBE で GD : EB = CD : CB = ${n} : ${m+n} なので　GD = ${fr(n,m+n)}EB`,`△AGD で FE : GD = AE : AG = ${m+n} : ${2*m+n} なので　FE = ${fr(m+n,2*m+n)}GD = ${fr(n,2*m+n)}EB`,`BF = EB − FE = ${fr(2*m,2*m+n)}EB なので　BF : FE = ${rs(2*m,n)}`),
   {model:{m,n},blanks:['(1)','(2)']})});

addVariants('t3_sim','mid',
/* AB = CD の四角形と中点がつくる二等辺三角形（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<200;k++){const a=R(20,70),b=R(a+20,150);if((b-a)%2)continue;const prq=180+a-b,rpq=(b-a)/2;
   return P(`四角形ABCDで、AB = CD です。辺AD、辺BC、対角線BDの中点を、それぞれP、Q、Rとします。∠ABD = ${a}°、∠BDC = ${b}° のとき、次の角の大きさを求めなさい。<br>(1) ∠PRQ<br>(2) ∠RPQ`,
    `(1) ${prq}°　(2) ${rpq}°`,
    eqLines(`△DAB で、P、R は辺DA、DB の中点なので、中点連結定理より PR ∥ AB、PR = ${fr(1,2)}AB`,`△BCD で、R、Q は辺BD、BC の中点なので、RQ ∥ DC、RQ = ${fr(1,2)}DC`,`AB = CD なので PR = RQ`,`(1) PR ∥ AB より ∠PRD = ∠ABD = ${a}°（同位角）`,`RQ ∥ DC より ∠QRB = ∠CDB = ${b}°（同位角）なので　∠DRQ = 180° − ${b}° = ${180-b}°`,`∠PRQ = ${a}° + ${180-b}° = ${prq}°`,`(2) △RPQ は RP = RQ の二等辺三角形なので　∠RPQ = (180° − ${prq}°) × ${fr(1,2)} = ${rpq}°`),
    {model:{a,b},blanks:['(1)','(2)']})}return null});

addVariants('t3_sim','ratio',
/* 台形の対角線で分けた4つの三角形（標準） */
 d=>{if(d!==1)return null;let m,n;do{m=R(1,4);n=R(m+1,5)}while(gcd(m,n)!==1);const S=m*m*R(1,4);const boc=S*n*n/(m*m),aob=S*n/m,tot=S+boc+2*aob;
  return P(`AD ∥ BC の台形ABCDで、AD : BC = ${m} : ${n} です。対角線AC、BDの交点をOとします。△AODの面積が ${S}cm² のとき、次の面積を求めなさい。<br>(1) △BOC<br>(2) △AOB<br>(3) 台形ABCD`,
   `(1) ${boc}cm²　(2) ${aob}cm²　(3) ${tot}cm²`,
   eqLines(`AD ∥ BC より △AOD ∽ △COB で、相似比は AD : CB = ${m} : ${n}`,`(1) 面積の比は ${m*m} : ${n*n} なので　△BOC = ${S} × ${fr(n*n,m*m)} = ${boc}（cm²）`,`(2) OD : OB = ${m} : ${n}。△AOD と △AOB は、底辺を OD、OB とみると高さが等しいので　△AOB = ${S} × ${fr(n,m)} = ${aob}（cm²）`,`(3) △ABD = △ACD（底辺ADが共通で高さが等しい）なので　△COD = △AOB = ${aob}cm²`,`台形ABCD = ${S} + ${boc} + ${aob} + ${aob} = ${tot}（cm²）`),
   {model:{m,n,S},blanks:['(1)','(2)','(3)']})},
/* 2辺の比がわかっている三角形の面積（標準） */
 d=>{if(d!==1)return null;
  for(let k=0;k<200;k++){const p=R(1,4),q=R(1,4),r=R(1,4),s=R(1,4);if(p*s===q*r||gcd(p,q)!==1||gcd(r,s)!==1)continue;const S=(p+q)*(r+s)*R(1,3);if(S>200)continue;const adc=S*p/(p+q),ade=adc*r/(r+s);
   return P(`△ABCの辺AB上に点Dを AD : DB = ${p} : ${q}、辺AC上に点Eを AE : EC = ${r} : ${s} となるようにとります。△ABCの面積が ${S}cm² のとき、次の面積を求めなさい。<br>(1) △ADE<br>(2) 四角形DBCE`,
    `(1) ${ade}cm²　(2) ${S-ade}cm²`,
    eqLines(`△ADC と △ABC は、底辺を AD、AB とみると高さが等しいので　△ADC = ${S} × ${fr(p,p+q)} = ${adc}（cm²）`,`(1) △ADE と △ADC は、底辺を AE、AC とみると高さが等しいので　△ADE = ${adc} × ${fr(r,r+s)} = ${ade}（cm²）`,`(2) 四角形DBCE = ${S} − ${ade} = ${S-ade}（cm²）`),
    {model:{p,q,r,s,S},blanks:['(1)','(2)']})}return null},
/* 角の二等分線で分けた三角形の面積（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<200;k++){const c=R(3,12),b=R(3,12);if(b===c)continue;const S=(b+c)*R(1,4);if(S*2>b*c)continue;const abd=S*c/(b+c);
   return P(`△ABCで、AB = ${c}cm、AC = ${b}cm です。∠Aの二等分線と辺BCとの交点をDとします。△ABCの面積が ${S}cm² のとき、△ABDの面積を求めなさい。`,
    `${abd}cm²`,
    eqLines(`ADは∠Aの二等分線なので　BD : DC = AB : AC = ${rs(c,b)}`,`△ABD と △ADC は、底辺を BD、DC とみると高さが等しいので、面積の比は BD : DC に等しい`,`△ABD = ${S} × ${fr(c,b+c)} = ${abd}（cm²）`),
    {model:{b,c,S},blanks:['答え']})}return null},
/* 平行四辺形の中の三角形の面積（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<200;k++){const m=R(1,4),n=R(1,4);if(gcd(m,n)!==1)continue;const unit=2*(m+n)*(2*m+n);const S=unit*R(1,3);if(S>400)continue;
   const half=S/2,abf=half*m/(2*m+n),bed=half*m/(m+n),bef=bed*m/(2*m+n);
   return P(`平行四辺形ABCDの辺BC上に点Eを、BE : EC = ${m} : ${n} となるようにとり、線分AEと対角線BDの交点をFとします。平行四辺形ABCDの面積が ${S}cm² のとき、次の面積を求めなさい。<br>(1) △ABF<br>(2) △BEF`,
    `(1) ${abf}cm²　(2) ${bef}cm²`,
    eqLines(`AD ∥ BE より △FAD ∽ △FEB で、BF : FD = BE : AD = ${m} : ${m+n}`,`よって BF : BD = ${m} : ${2*m+n}`,`(1) △ABD = ${S} × ${fr(1,2)} = ${half}（cm²）。△ABF と △ABD は、底辺を BF、BD とみると高さが等しいので　△ABF = ${half} × ${fr(m,2*m+n)} = ${abf}（cm²）`,`(2) △BCD = ${half}cm² で、△BED = ${half} × ${fr(m,m+n)} = ${bed}（cm²）`,`△BEF = △BED × ${fr(m,2*m+n)} = ${bed} × ${fr(m,2*m+n)} = ${bef}（cm²）`),
    {model:{m,n,S},blanks:['(1)','(2)']})}return null},
/* 円錐の容器：水の体積から水面の高さ（発展） */
 d=>{if(d!==2)return null;
  for(let k=0;k<200;k++){const q=pick([2,3,4]),p=R(1,q-1);if(gcd(p,q)!==1)continue;const H=q*R(2,6);const V0=q*q*q*R(2,10);const V1=V0/(q*q*q)*p*p*p,hp=H*p/q;
   return P(`高さが ${H}cm の円錐の形をした容器を、頂点を下にして、底面が水平になるように置きます。この容器いっぱいに入る水の量は ${V0}cm³ です。この容器に ${V1}cm³ の水を入れました。<br>(1) 容器の頂点から水面までの高さを求めなさい。<br>(2) 容器をいっぱいにするには、あと何cm³ の水を入れればよいですか。`,
    `(1) ${hp}cm　(2) ${V0-V1}cm³`,
    eqLines(`水が入っている部分は、容器と相似な円錐`,`体積の比は ${V1} : ${V0} = ${p**3} : ${q**3} = ${p}³ : ${q}³ なので、相似比は ${p} : ${q}`,`(1) ${H} × ${fr(p,q)} = ${hp}（cm）`,`(2) ${V0} − ${V1} = ${V0-V1}（cm³）`),
    {model:{H,V0,p,q},blanks:['(1)','(2)']})}return null});
})();
