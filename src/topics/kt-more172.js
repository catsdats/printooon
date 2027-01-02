/* --- 定期アップデート：一次関数・平行線と角・合同と証明の型を追加 --- */
(function(){
const LQ=(a,b)=>`${Y} = ${lin(a,b)}`;
const F=(t,b)=>`<span class="frac"><span class="top">${t}</span><span class="bottom">${b}</span></span>`;
const A_=MI('a'),B_=MI('b'),N_=MI('n');
const sg=c=>c<0?` − ${Math.abs(c)}`:` + ${c}`;              /* 定数項の符号つき表示 */
const ex=(k,c)=>`${cf(k)}${X}${c?sg(c):''}`;                  /* kx + c */
const eqS=(a,b,c)=>`${cf(a)}${X} ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}${Y} = ${mn(c)}`;
const kan=n=>{const k=['','一','二','三','四','五','六','七','八','九'];if(n<10)return k[n];if(n<20)return '十'+k[n-10];return k[Math.floor(n/10)]+'十'+k[n%10]};
const pt=(x,y)=>`(${mn(x)}, ${mn(y)})`;

/* ===== 一次関数：グラフから式を求める ===== */
/* yがxの一次関数であるものを選ぶ（基礎） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==0)return null;
  const p=pick([60,80,120,150]),q=pick([100,150,200]),S=pick([12,18,24,36]),L=pick([15,20,24]),k=pick([2,3]),s=pick([8,10,12]),D=pick([60,90,120]),w=pick([30,40,50]),b=pick([150,200,300]),N=pick([180,240,300]),a=pick([4,6,8]);
  const pool=[
   [`1本 ${p}円のペンを ${X}本と、${q}円のノートを1冊買ったときの代金 ${Y}円`,1,`${Y} = ${p}${X} + ${q}`],
   [`面積が ${S}cm${sup(2)} の長方形の縦の長さ ${X}cm と横の長さ ${Y}cm`,0,`${Y} = ${F(S,X)}`],
   [`1辺が ${X}cm の正方形の面積 ${Y}cm${sup(2)}`,0,`${Y} = ${X}${sup(2)}`],
   [`長さ ${L}cm のろうそくが1分間に ${k}cm ずつ短くなるとき、火をつけてから ${X}分後のろうそくの長さ ${Y}cm`,1,`${Y} = −${k}${X} + ${L}`],
   [`周の長さが ${2*s}cm の長方形の縦の長さ ${X}cm と横の長さ ${Y}cm`,1,`${Y} = −${X} + ${s}`],
   [`${D}km の道のりを時速 ${X}km で進むときにかかる時間 ${Y}時間`,0,`${Y} = ${F(D,X)}`],
   [`1個 ${w}g の品物 ${X}個を、重さ ${b}g の箱に入れたときの全体の重さ ${Y}g`,1,`${Y} = ${w}${X} + ${b}`],
   [`${N}ページの本を ${X}ページ読んだときの残りのページ数 ${Y}ページ`,1,`${Y} = −${X} + ${N}`],
   [`底辺が ${a}cm、高さが ${X}cm の三角形の面積 ${Y}cm${sup(2)}`,1,`${Y} = ${a/2}${X}`],
   [`半径が ${X}cm の円の面積 ${Y}cm${sup(2)}`,0,`${Y} = π${X}${sup(2)}`]];
  for(let t=0;t<100;t++){const s5=shuffle(pool).slice(0,5);const yes=s5.filter(x=>x[1]).length;if(yes<2||yes>4)continue;
   const ans=s5.map((x,i)=>x[1]?KANA[i]:null).filter(Boolean);
   return P(`次のア〜オのうち、${Y} が ${X} の一次関数であるものをすべて選び、記号で答えなさい。<br>${s5.map((x,i)=>`${KANA[i]}　${x[0]}`).join('<br>')}`,
    ans.join('、'),
    eqLines(...s5.map((x,i)=>`${KANA[i]}　${x[2]}　${x[1]?(x[0].includes('三角形')?'（比例は一次関数の特別な場合）一次関数である':'一次関数である'):'一次関数ではない'}`)),
    {model:{ans},blanks:['答え']})}
  return null});
/* 分数の傾きと増加量（基礎） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const dd=pick([2,3,4]),n=R(-5,5),b=R(-5,5),m=R(1,3);if(!n||gcd(n,dd)!==1)continue;const k=dd*m;
   return P(`一次関数 ${LQ([n,dd],b)} で、${X} の増加量が ${k} のときの ${Y} の増加量を求めなさい。`,
    `${mn(n*m)}`,
    eqLines(`（${Y} の増加量）＝（変化の割合）×（${X} の増加量）`,`= ${fr(n,dd)} × ${k} = ${mn(n*m)}`),
    {model:{n,dd,b,k},blanks:['答え']})}
  return null});
/* 表から一次関数の式を求め、表をうめる（標準） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=R(-4,4),b=R(-6,6),s=R(1,3),x1=R(-5,-1);if(!a)continue;const xs=[0,1,2,3].map(i=>x1+i*s),ys=xs.map(x=>a*x+b);if(ys.some(y=>Math.abs(y)>30))continue;
   return P(`${Y} が ${X} の一次関数で、${X} と ${Y} の値の関係が次のようになっています。<br>${X} の値：${xs.map(mn).join('、')}<br>${Y} の値：${mn(ys[0])}、ア、${mn(ys[2])}、イ<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) ア、イにあてはまる数を求めなさい。`,
    `(1) ${LQ(a,b)}　(2) ア：${mn(ys[1])}、イ：${mn(ys[3])}`,
    eqLines(`(1) 変化の割合は　${F(`${mn(ys[2])} − ${pn(ys[0])}`,`${mn(xs[2])} − ${pn(xs[0])}`)} = ${fr(ys[2]-ys[0],xs[2]-xs[0])}`,
     `${Y} = ${cf(a)}${X} + ${B_} に ${X} = ${mn(xs[0])}、${Y} = ${mn(ys[0])} を代入して　${mn(ys[0])} = ${mn(a*xs[0])} + ${B_}`,`${B_} = ${mn(ys[0])} − ${pn(a*xs[0])} = ${mn(b)}`,
     `(2) ア　${X} = ${mn(xs[1])} を代入して　${Y} = ${a===1?mn(xs[1]):a===-1?'−'+pn(xs[1]):mn(a)+' × '+pn(xs[1])} ${b>=0?'+ '+b:'− '+(-b)} = ${mn(ys[1])}`,`イ　${X} = ${mn(xs[3])} を代入して　${Y} = ${a===1?mn(xs[3]):a===-1?'−'+pn(xs[3]):mn(a)+' × '+pn(xs[3])} ${b>=0?'+ '+b:'− '+(-b)} = ${mn(ys[3])}`),
    {model:{a,b,xs,ys},blanks:['(1)','(2)']})}
  return null});
/* y軸上で交わる直線の式（標準） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const p=R(-4,4),q=R(-6,6),a=R(-4,4),s=R(-4,4);if(!p||!q||!a||!s||a===p)continue;const tt=a*s+q;if(Math.abs(tt)>15)continue;
   return P(`直線 ${LQ(p,q)} と ${Y} 軸上で交わり、点 ${pt(s,tt)} を通る直線の式を求めなさい。`,
    LQ(a,q),
    eqLines(`直線 ${LQ(p,q)} と ${Y} 軸との交点は (0, ${mn(q)}) なので、求める直線の切片は ${mn(q)}`,
     `${Y} = ${A_}${X}${sg(q)} に ${X} = ${mn(s)}、${Y} = ${mn(tt)} を代入して　${mn(tt)} = ${cf(s)}${A_}${sg(q)}　　${A_} = ${mn(a)}`),
    {model:{p,q,s,tt,a},blanks:['答え']})}
  return null});
/* 平行で、別の直線とx軸上で交わる直線（標準） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=R(-4,4),c=R(-6,6),p=R(-3,3),r=R(-5,5);if(!a||!p||!r||p===a)continue;const q=-p*r;if(!q||-a*r===c||Math.abs(a*r)>20)continue;
   return P(`直線 ${LQ(a,c)} に平行で、直線 ${LQ(p,q)} と ${X} 軸上で交わる直線の式を求めなさい。`,
    LQ(a,-a*r),
    eqLines(`平行な直線は傾きが等しいので、求める直線の傾きは ${mn(a)}`,
     `${LQ(p,q)} に ${Y} = 0 を代入して　0 = ${lin(p,q)}　　${X} = ${mn(r)}　よって、点 (${mn(r)}, 0) を通る`,
     `${Y} = ${cf(a)}${X} + ${B_} に ${X} = ${mn(r)}、${Y} = 0 を代入して　0 = ${mn(a*r)} + ${B_}`,`${B_} = 0 − ${pn(a*r)} = ${mn(-a*r)}`),
    {model:{a,c,p,q,r},blanks:['答え']})}
  return null});
/* 直線が線分と交わるときの傾きの範囲（発展） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==2)return null;
  for(let t=0;t<400;t++){const c=R(-3,3),x1=R(1,6),x2=R(1,6),y1=R(-4,8),y2=R(-4,8);if(x1===x2)continue;const s1=(y1-c)/x1,s2=(y2-c)/x2;if(Math.abs(s1-s2)<1e-9)continue;
   const [lo,hi]=s1<s2?[[y1-c,x1],[y2-c,x2]]:[[y2-c,x2],[y1-c,x1]];
   const line=`${Y} = ${A_}${X}${c?sg(c):''}`;
   return P(`2点 A(${x1}, ${mn(y1)})、B(${x2}, ${mn(y2)}) があります。直線 ${line} が線分AB（両端をふくむ）と交わるとき、${A_} の値の範囲を求めなさい。`,
    `${fr(...lo)} ≦ ${A_} ≦ ${fr(...hi)}`,
    eqLines(`直線 ${line} は、${A_} の値に関係なく点 (0, ${mn(c)}) を通る`,
     `点Aを通るとき　${mn(y1)} = ${cf(x1)}${A_}${c?sg(c):''}`,`${cf(x1)}${A_} = ${mn(y1-c)}`,`${A_} = ${fr(y1-c,x1)}`,
     `点Bを通るとき　${mn(y2)} = ${cf(x2)}${A_}${c?sg(c):''}`,`${cf(x2)}${A_} = ${mn(y2-c)}`,`${A_} = ${fr(y2-c,x2)}`,
     `直線が点Aを通るときと点Bを通るときの間で動くので　${fr(...lo)} ≦ ${A_} ≦ ${fr(...hi)}`),
    {model:{c,x1,y1,x2,y2},blanks:['答え']})}
  return null});
/* 変域から一次関数の式を求める（発展） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=R(-4,4),b=R(-6,6),p=R(-4,3),q=R(-2,6);if(!a||q-p<2)continue;const yp=a*p+b,yq=a*q+b;const lo=Math.min(yp,yq),hi=Math.max(yp,yq);if(Math.abs(lo)>25||Math.abs(hi)>25)continue;
   const e=(k,v)=>`${mn(v)} = ${k?cf(k)+A_+' + ':''}${B_}`;
   return P(`一次関数 ${Y} = ${A_}${X} + ${B_}（${A_} ${a>0?'＞':'＜'} 0）で、${X} の変域が ${mn(p)} ≦ ${X} ≦ ${mn(q)} のとき、${Y} の変域は ${mn(lo)} ≦ ${Y} ≦ ${mn(hi)} です。${A_}、${B_} の値を求めなさい。`,
    `${A_} = ${mn(a)}、${B_} = ${mn(b)}`,
    eqLines(`${A_} ${a>0?'＞':'＜'} 0 なので、${X} の値が増加すると ${Y} の値は${a>0?'増加':'減少'}する`,
     `よって、${X} = ${mn(p)} のとき ${Y} = ${mn(yp)}、${X} = ${mn(q)} のとき ${Y} = ${mn(yq)}`,
     `${e(p,yp)}　…①`,`${e(q,yq)}　…②`,
     `②−①より　${cf(q-p)}${A_} = ${mn(yq-yp)}　　${A_} = ${mn(a)}`,
     `②に代入して　${mn(yq)} = ${mn(a*q)} + ${B_}`,`${B_} = ${mn(yq)} − ${pn(a*q)} = ${mn(b)}`),
    {model:{a,b,p,q},blanks:[A_,B_]})}
  return null});
/* x軸・y軸について対称な直線の式（発展） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const a=R(-4,4),b=R(-6,6);if(!a||!b)continue;
   return P(`直線 ${LQ(a,b)} について、次の直線の式を求めなさい。<br>(1) ${X} 軸について対称な直線<br>(2) ${Y} 軸について対称な直線`,
    `(1) ${LQ(-a,-b)}　(2) ${LQ(-a,b)}`,
    eqLines(`直線 ${LQ(a,b)} は、2点 (0, ${mn(b)})、(1, ${mn(a+b)}) を通る`,
     `(1) ${X} 軸について対称に移すと、2点は (0, ${mn(-b)})、(1, ${mn(-a-b)}) に移る。切片は ${mn(-b)}、傾きは ${mn(-a-b)} − ${pn(-b)} = ${mn(-a)}　よって　${LQ(-a,-b)}`,
     `(2) ${Y} 軸について対称に移すと、2点は (0, ${mn(b)})、(−1, ${mn(a+b)}) に移る。切片は ${mn(b)}、${X} が 1 増加すると ${Y} は ${mn(-a)} 増加するので傾きは ${mn(-a)}　よって　${LQ(-a,b)}`),
    {model:{a,b},blanks:['(1)','(2)']})}
  return null});

/* ===== 一次関数：2直線と面積 ===== */
/* 2直線と座標軸でできる四角形の面積（発展） */
addVariants('t2_linf','area',
 d=>{if(d!==2)return null;
  for(let t=0;t<600;t++){const bx=R(1,5),by=R(1,6),a=R(1,8),c=R(1,8);if(a===bx||c===by)continue;if(by%(bx-a)!==0||(by-c)%bx!==0)continue;
   const m1=by/(bx-a),m2=(by-c)/bx;if((bx-a)*(c-by)+by*bx<=0)continue;if(Math.abs(m1*a)>20)continue;
   const S=(a*by+c*bx)/2;
   return P(`直線ℓ：${LQ(m1,-m1*a)} と ${X} 軸との交点をA、直線m：${LQ(m2,c)} と ${Y} 軸との交点をC、ℓとmの交点をBとします。原点をOとするとき、四角形OABCの面積を求めなさい。ただし、座標の1目もりを1cmとします。`,
    `${nice(S)}cm${sup(2)}`,
    eqLines(`ℓ の式に ${Y} = 0 を代入して　A(${a}, 0)　　mの切片より　C(0, ${c})`,
     `ℓ、m の式を連立方程式として解くと　${X} = ${bx}、${Y} = ${by}　よって B(${bx}, ${by})`,
     `四角形OABC ＝ △OAB ＋ △OBC`,`= ${fr(1,2)} × ${a} × ${by} + ${fr(1,2)} × ${c} × ${bx} = ${nice(S)}`),
    {model:{a,c,bx,by},blanks:['答え']})}
  return null});
/* 3直線で囲まれた三角形の面積（発展） */
addVariants('t2_linf','area',
 d=>{if(d!==2)return null;
  for(let t=0;t<2000;t++){const P3=[0,1,2].map(()=>[R(-5,6),R(-5,6)]);
   const xs=P3.map(p=>p[0]),ys=P3.map(p=>p[1]);if(new Set(xs).size<3||new Set(ys).size<3)continue;
   const sl=(i,j)=>(P3[j][1]-P3[i][1])/(P3[j][0]-P3[i][0]);const S1=sl(0,1),S2=sl(1,2),S3=sl(2,0);if(![S1,S2,S3].every(s=>Number.isInteger(s)&&s!==0&&Math.abs(s)<=4))continue;
   const minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys);const W=maxx-minx,H=maxy-miny;if(W>9||H>9)continue;
   let ok=false;for(let i=0;i<3;i++){const [x,y]=P3[i];if((x!==minx&&x!==maxx)||(y!==miny&&y!==maxy))continue;const ox=x===minx?maxx:minx,oy=y===miny?maxy:miny;const o=[0,1,2].filter(j=>j!==i);const [u,w]=o.map(j=>P3[j]);if((u[0]===ox&&w[1]===oy)||(w[0]===ox&&u[1]===oy))ok=true}
   if(!ok)continue;
   const area=Math.abs((P3[1][0]-P3[0][0])*(P3[2][1]-P3[0][1])-(P3[2][0]-P3[0][0])*(P3[1][1]-P3[0][1]))/2;
   const tri=[[0,1],[1,2],[2,0]].map(([i,j])=>[Math.abs(P3[j][0]-P3[i][0]),Math.abs(P3[j][1]-P3[i][1])]);
   if(Math.abs(W*H-tri.reduce((s,[p,q])=>s+p*q/2,0)-area)>1e-9)continue;
   const ln=(i,s)=>LQ(s,P3[i][1]-s*P3[i][0]);
   return P(`3つの直線 ℓ：${ln(0,S1)}、m：${ln(1,S2)}、n：${ln(2,S3)} で囲まれた三角形の面積を求めなさい。ただし、座標の1目もりを1cmとします。`,
    `${nice(area)}cm${sup(2)}`,
    eqLines(`ℓとnの交点は ${pt(...P3[0])}、ℓとmの交点は ${pt(...P3[1])}、mとnの交点は ${pt(...P3[2])}`,
     `3つの交点を頂点とする三角形は、横 ${W}、縦 ${H} の長方形から、まわりの3つの直角三角形をひいたものになる`,
     `${W} × ${H} − ${tri.map(([p,q])=>`${fr(1,2)} × ${p} × ${q}`).join(' − ')} = ${nice(area)}`),
    {model:{P3},blanks:['答え']})}
  return null});

/* ===== 一次関数：グラフをかく（方程式とグラフ） ===== */
/* 方程式 ax + by = c のグラフの傾きと切片（基礎） */
addVariants('t2_linf','draw',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const a=R(1,5),b=pick([-5,-4,-3,-2,2,3,4,5]),k=R(-4,4);if(!k||gcd(a,b)!==1)continue;const c=b*k;
   return P(`方程式 ${eqS(a,b,c)} のグラフの傾きと切片を答えなさい。`,
    `傾き ${fr(-a,b)}、切片 ${mn(k)}`,
    eqLines(`${Y} について解く。${cf(a)}${X} を移項して　${cf(b)}${Y} = ${lin(-a,c)}`,`両辺に ${fr(1,b)} をかけて　${LQ([-a,b],k)}`),
    {model:{a,b,c},blanks:['傾き','切片']})}
  return null});
/* 直線上にある点を選ぶ（基礎） */
addVariants('t2_linf','draw',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const a=pick([-3,-2,-1,1,2,3]),b=R(-4,4);const xs=shuffle(range(-4,4)).slice(0,4);const on=R(1,3);
   const pts=xs.map((x,i)=>{const y=a*x+b;return i<on?[x,y,1]:[x,y+pick([-3,-2,-1,1,2,3]),0]});const sp=shuffle(pts);if(sp.some(p=>Math.abs(p[1])>12))continue;
   return P(`次のア〜エの点のうち、直線 ${LQ(a,b)} 上にある点をすべて選び、記号で答えなさい。<br>${sp.map((p,i)=>`${KANA[i]}　${pt(p[0],p[1])}`).join('　')}`,
    sp.map((p,i)=>p[2]?KANA[i]:null).filter(Boolean).join('、'),
    eqLines(`それぞれの点の ${X} 座標を ${LQ(a,b)} に代入して、${Y} 座標と等しくなるかを調べる`,...sp.map((p,i)=>`${KANA[i]}　${X} = ${mn(p[0])} のとき ${Y} = ${mn(a*p[0]+b)}　→　${p[2]?'直線上にある':'直線上にない'}`)),
    {model:{a,b},blanks:['答え']})}
  return null});
/* 2つの方程式のグラフの交点（標準） */
addVariants('t2_linf','draw',
 d=>{if(d!==1)return null;
  const cs=[-5,-4,-3,-2,-1,1,2,3,4,5];
  for(let t=0;t<300;t++){const x0=R(-4,4),y0=R(-4,4),a1=R(1,5),b1=pick(cs),a2=R(1,5),b2=pick(cs);const D=a1*b2-a2*b1;if(!D||!y0)continue;if(gcd(a1,b1)!==1||gcd(a2,b2)!==1)continue;
   const c1=a1*x0+b1*y0,c2=a2*x0+b2*y0;
   return P(`2つの方程式 ${eqS(a1,b1,c1)}、${eqS(a2,b2,c2)} のグラフの交点の座標を求めなさい。`,
    pt(x0,y0),
    eqLines(`グラフの交点の座標は、2つの方程式を組にした連立方程式の解になる`,`${eqS(a1,b1,c1)} を①、${eqS(a2,b2,c2)} を②とする`,
     ...simSteps(X,Y,[a1,b1,c1],[a2,b2,c2],x0,y0)),
    {model:{x0,y0},blanks:['答え']})}
  return null});
/* 連立方程式の解がないとき（発展） */
addVariants('t2_linf','draw',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const q=R(1,4),r=pick([-5,-4,-3,-2,2,3,4,5]),m=pick([2,3]),c2=R(-6,6),c1=R(-9,9);if(gcd(q,r)!==1||!c2||!c1||c1===m*c2)continue;const p=m*q,a=m*r;
   return P(`連立方程式 ${cf(p)}${X} + ${A_}${Y} = ${mn(c1)}、${eqS(q,r,c2)} の解がないとき、${A_} の値を求めなさい。`,
    `${A_} = ${mn(a)}`,
    eqLines(`2つの方程式のグラフが平行で交点がないとき、連立方程式の解はない`,
     `${eqS(q,r,c2)} を ${Y} について解くと　${LQ([-q,r],[c2,r])}`,
     `もう一方の式を ${Y} について解くと　${Y} = −${F(p,A_)}${X} ${c1<0?'−':'+'} ${F(Math.abs(c1),A_)}`,
     `傾きが等しいので　−${F(p,A_)} = ${fr(-q,r)}`,`両辺に ${pn(r)}${A_} をかけて　${mn(-p*r)} = ${cf(-q)}${A_}`,`${A_} = ${pn(-p*r)} × ${q===1?'(−1)':'('+fr(-1,q)+')'} = ${mn(a)}`,
     `このとき切片は ${fr(c1,a)} と ${fr(c2,r)} で異なるので、2つのグラフは平行になる`),
    {model:{p,q,r,c1,c2},blanks:['答え']})}
  return null});

/* ===== 一次関数の利用 ===== */
/* 一定時間をこえると加算される料金（標準） */
addVariants('t2_linf','use',
 d=>{if(d!==1)return null;
  const T=pick([30,60]),base=pick([200,300,500]),k=pick([5,10,20]),m=R(5,40);const Y0=base+k*m,b=base-k*T;
  return P(`あるレンタサイクルの料金は、利用時間が ${T}分までは ${base}円で、${T}分をこえると、こえた時間1分につき ${k}円ずつ加わります。${X}分利用したときの料金を ${Y}円とします。<br>(1) ${X} ≧ ${T} のとき、${Y} を ${X} の式で表しなさい。<br>(2) 料金が ${Y0}円のとき、利用時間は何分ですか。`,
   `(1) ${LQ(k,b)}　(2) ${T+m}分`,
   eqLines(`(1) ${T}分をこえた時間は (${X} − ${T})分なので　${Y} = ${base} + ${k}(${X} − ${T})`,`${Y} = ${base} + ${k}${X} − ${k*T}`,`${LQ(k,b)}`,
    `(2) ${Y0} = ${lin(k,b)}　　${k}${X} = ${Y0-b}　　${X} = ${T+m}`),
   {model:{T,base,k,Y0},blanks:['(1)','(2)']})});
/* 途中で水を入れる割合が変わる水そう（発展） */
addVariants('t2_linf','use',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const r1=pick([2,3,4]),r2=pick([5,6,8]),t1=pick([5,8,10,12]),e=R(4,15);const V=r1*t1+r2*e,b=(r1-r2)*t1;
   return P(`空の水そうに水を入れます。はじめの ${t1}分間は毎分 ${r1}L、その後は毎分 ${r2}L の割合で水を入れたところ、水そうは ${V}L で満水になりました。水を入れ始めてから ${X}分後の水の量を ${Y}L とします。<br>(1) ${X} ≧ ${t1} のとき、${Y} を ${X} の式で表しなさい。<br>(2) 満水になったのは、水を入れ始めてから何分後ですか。`,
    `(1) ${LQ(r2,b)}　(2) ${t1+e}分後`,
    eqLines(`(1) ${t1}分後の水の量は　${r1} × ${t1} = ${r1*t1}（L）`,`${X} ≧ ${t1} のとき　${Y} = ${r1*t1} + ${r2}(${X} − ${t1})`,`${Y} = ${r1*t1} + ${r2}${X} − ${r2*t1}`,`${LQ(r2,b)}`,
     `(2) ${V} = ${lin(r2,b)}　　${r2}${X} = ${V-b}　　${X} = ${t1+e}`),
    {model:{r1,r2,t1,V},blanks:['(1)','(2)']})}
  return null});
/* 正方形の辺上を動く点と三角形の面積（発展） */
addVariants('t2_linf','use',
 d=>{if(d!==2)return null;
  const a=pick([4,6,8,10]),t=R(1,a-1),v=a*t/2;
  return P(`1辺が ${a}cm の正方形ABCDがあります。点PはAを出発し、辺AB、BC、CD上を毎秒1cmの速さでDまで動きます。点PがAを出発してから ${X}秒後の△APDの面積を ${Y}cm${sup(2)} とします。<br>(1) 点Pが辺AB上にあるとき、${Y} を ${X} の式で表しなさい。<br>(2) 点Pが辺CD上にあるとき、${Y} を ${X} の式で表しなさい。<br>(3) △APDの面積が ${v}cm${sup(2)} になるのは、点PがAを出発してから何秒後と何秒後ですか。`,
   `(1) ${LQ(a/2,0)}（0 ≦ ${X} ≦ ${a}）　(2) ${LQ(-a/2,3*a*a/2)}（${2*a} ≦ ${X} ≦ ${3*a}）　(3) ${t}秒後と${3*a-t}秒後`,
   eqLines(`(1) AD = ${a}cm を底辺とすると、高さは AP = ${X}cm なので　${Y} = ${fr(1,2)} × ${a} × ${X}　　${LQ(a/2,0)}`,
    `(2) 高さは DP = ${3*a} − ${X}（cm）なので　${Y} = ${fr(1,2)} × ${a} × (${3*a} − ${X})`,`${Y} = ${a/2}(${3*a} − ${X})`,`${LQ(-a/2,3*a*a/2)}`,
    `(3) 点Pが辺BC上にあるとき、${Y} = ${a*a/2} で一定なので、面積が ${v}cm${sup(2)} になるのは点Pが辺AB上と辺CD上にあるとき`,
    `辺AB上のとき　${v} = ${lin(a/2,0)}`,`${X} = ${v} × ${fr(2,a)} = ${t}`,`辺CD上のとき　${v} = ${lin(-a/2,3*a*a/2)}`,`${a/2}${X} = ${3*a*a/2} − ${v}`,`${a/2}${X} = ${3*a*a/2-v}`,`${X} = ${3*a*a/2-v} × ${fr(2,a)} = ${3*a-t}`),
   {model:{a,v},blanks:['(1)','(2)','(3)']})});

/* ===== 平行線と角 ===== */
/* 対頂角（基礎） */
addVariants('t2_angle','parallel',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){let a=R(35,144);if(a===90)continue;const x0=R(8,30),p=R(2,4),r=R(p+1,7),V=R(30,150);const q=V-p*x0,s=r*x0-V;if(q<=0||s<=0)continue;
   return P(`2直線が1点で交わっています。<br>(1) 交わってできる角の1つが ${a}° のとき、その角の対頂角と、その角ととなり合う角の大きさを、それぞれ求めなさい。<br>(2) 交わってできる角のうち、対頂角の関係にある2つの角の大きさが (${p}${X} + ${q})°、(${r}${X} − ${s})° のとき、${X} の値を求めなさい。`,
    `(1) 対頂角 ${a}°、となり合う角 ${180-a}°　(2) ${X} = ${x0}`,
    eqLines(`(1) 対頂角は等しいので　${a}°`,`となり合う角は、${a}° の角と合わせて一直線（180°）になるので　180° − ${a}° = ${180-a}°`,
     `(2) 対頂角は等しいので　${p}${X} + ${q} = ${r}${X} − ${s}`,`${cf(p-r)}${X} = ${mn(-s-q)}　　${X} = ${x0}`),
    {model:{a,p,q,r,s},blanks:['(1)','(2)']})}
  return null});
/* 2直線が平行であるための条件（基礎） */
addVariants('t2_angle','parallel',
 d=>{if(d!==0)return null;
  const kinds=shuffle(['同位角','錯角','同側']);let tf=kinds.map(()=>R(0,1));if(tf.every(v=>v===tf[0]))tf[R(0,2)]^=1;
  const items=kinds.map((k,i)=>{let u=R(40,140);if(u===90)u=95;let v;
   if(k==='同側'){v=tf[i]?180-u:180-u+pick([-15,-10,10,15]);if(!tf[i]&&R(0,1))v=u;
    return [`直線nについて同じ側にあり、ℓとmの間にある2つの角が ${u}° と ${v}°`,tf[i],tf[i]?`2つの角の和が 180° なので、${v}° の角ととなり合う角は ${180-v}° となり、これは ${u}° の角の錯角にあたる。錯角が等しいので ℓ ∥ m`:`2つの角の和が ${u+v}° で 180° ではないので、${v}° の角ととなり合う角 ${180-v}° は、錯角の ${u}° と等しくない。よって ℓ ∥ m とはいえない`]}
   v=tf[i]?u:(R(0,1)?180-u:u+pick([-12,-8,8,12]));
   return [`${k}の関係にある2つの角が ${u}° と ${v}°`,tf[i],tf[i]?`${k}が等しいので ℓ ∥ m`:`${k}が等しくないので、ℓ ∥ m とはいえない`]});
  return P(`2直線ℓ、mに、1本の直線nが交わっています。次の(1)〜(3)のとき、ℓ ∥ m といえるものには○、いえないものには×を書きなさい。<br>${items.map((x,i)=>`(${i+1}) ${x[0]}`).join('<br>')}`,
   items.map((x,i)=>`(${i+1}) ${x[1]?'○':'×'}`).join('　'),
   eqLines(...items.map((x,i)=>`(${i+1}) ${x[2]}`)),
   {model:{tf},blanks:['(1)','(2)','(3)']})});
/* 紙テープを折り返したときの角（標準） */
addVariants('t2_angle','parallel',
 d=>{if(d!==1)return null;
  const a=R(35,80);
  return P(`幅が一定の長方形の紙テープを、1本の線分を折り目にして折り返しました。折り目とテープのへりがつくる角のうち、小さいほうの角が ${a}° のとき、テープが重なった部分にできる三角形の3つの角の大きさを求めなさい。`,
   `${a}°、${a}°、${180-2*a}°`,
   eqLines(`折り返した角は等しいので、折り目と折り返したへりがつくる角は ${a}°`,`テープの2つのへりは平行で、錯角は等しいので、折り目ともう一方のへりがつくる角も ${a}°`,`残りの角は　180° − ${a}° × 2 = ${180-2*a}°`),
   {model:{a},blanks:['答え']})});

/* ===== 三角形の内角と外角 ===== */
/* 鋭角三角形・直角三角形・鈍角三角形の区別（基礎） */
addVariants('t2_angle','triangle',
 d=>{if(d!==0)return null;
  const types=shuffle(['鋭角三角形','直角三角形','鈍角三角形']);
  const items=types.map(k=>{for(;;){let a,b;
   if(k==='鋭角三角形'){a=R(40,85);b=R(40,85);if(a+b<=95||a+b>=140)continue}
   else if(k==='直角三角形'){if(R(0,1)){a=90;b=R(20,70)}else{a=R(20,70);b=90-a}if(a===b)continue}
   else{if(R(0,1)){a=R(95,140);b=R(10,180-a-15)}else{a=R(15,50);b=R(15,80-a)}}
   const c=180-a-b;if(c<=0)continue;const pr=shuffle([a,b]);return [pr[0],pr[1],c,k]}});
  return P(`2つの内角の大きさが次のような三角形は、鋭角三角形、直角三角形、鈍角三角形のどれですか。<br>${items.map((x,i)=>`(${i+1}) ${x[0]}°、${x[1]}°`).join('<br>')}`,
   items.map((x,i)=>`(${i+1}) ${x[3]}`).join('　'),
   eqLines(...items.map((x,i)=>`(${i+1}) 残りの角は　180° − (${x[0]}° + ${x[1]}°) = ${x[2]}°　いちばん大きい角が ${Math.max(x[0],x[1],x[2])}° なので　${x[3]}`)),
   {model:{items},blanks:['(1)','(2)','(3)']})});
/* 三角形の内部の点とへこんだ四角形の角（標準） */
addVariants('t2_angle','triangle',
 d=>{if(d!==1)return null;
  const a=R(30,80),b=R(15,40),c=R(15,40);
  return P(`△ABCの内部に点Dをとり、DとB、DとCを結びます。∠BAC = ${a}°、∠ABD = ${b}°、∠ACD = ${c}° のとき、∠BDC の大きさを求めなさい。`,
   `${a+b+c}°`,
   eqLines(`直線BDをのばし、辺ACとの交点をEとする`,`△ABEで、外角は内角の和に等しいので　∠BEC = ${a}° + ${b}° = ${a+b}°`,`△DECで、同じように　∠BDC = ∠DEC + ∠DCE = ${a+b}° + ${c}° = ${a+b+c}°`),
   {model:{a,b,c},blanks:['答え']})});
/* 外角と内角の関係を使った方程式（標準） */
addVariants('t2_angle','triangle',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const x0=R(10,30),p=R(1,3),r=R(1,4),tt=R(2,6);if(p+r===tt)continue;const A=R(30,80),B=R(30,80);const q=A-p*x0,s=r*x0-B;const E=A+B;if(E>=170||!q||s<=0)continue;const u=E-tt*x0;if(!u)continue;
   const C=180-E;
   return P(`△ABCで、∠A = (${ex(p,q)})°、∠B = (${ex(r,-s)})° で、頂点Cにおける外角の大きさが (${ex(tt,u)})° です。${X} の値と、∠ACB の大きさを求めなさい。`,
    `${X} = ${x0}、∠ACB = ${C}°`,
    eqLines(`三角形の外角は、それととなり合わない2つの内角の和に等しいので`,`(${ex(p,q)}) + (${ex(r,-s)}) = ${ex(tt,u)}`,`${cf(p+r-tt)}${X} = ${mn(u-q+s)}　　${X} = ${x0}`,
     `頂点Cにおける外角は　${tt} × ${x0}${sg(u)} = ${E}（°）なので　∠ACB = 180° − ${E}° = ${C}°`),
    {model:{x0,C},blanks:[X,'∠ACB']})}
  return null});
/* 2つの線分が交わってできる角（標準） */
addVariants('t2_angle','triangle',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const a=R(40,80),b=R(40,80),c=R(40,80);const x=a+b-c;if(x<30||x>100||a+b>=160)continue;
   return P(`線分ADと線分BCが点Oで交わっています。∠OAB = ${a}°、∠OBA = ${b}°、∠OCD = ${c}° のとき、∠ODC の大きさを求めなさい。`,
    `${x}°`,
    eqLines(`△OABで　∠AOB = 180° − (${a}° + ${b}°) = ${180-a-b}°`,`対頂角は等しいので　∠COD = ∠AOB = ${180-a-b}°`,`△OCDで　∠ODC = 180° − (${c}° + ${180-a-b}°) = ${x}°`),
    {model:{a,b,c},blanks:['答え']})}
  return null});
/* 内角の二等分線の交点の角から∠Aを求める（発展） */
addVariants('t2_angle','triangle',
 d=>{if(d!==2)return null;
  const A=2*R(18,60),v=90+A/2;
  return P(`△ABCで、∠Bの二等分線と∠Cの二等分線の交点をPとすると、∠BPC = ${v}° でした。<br>(1) ∠BAC の大きさを求めなさい。<br>(2) 辺BCをCの方へのばした直線上に点Eをとります。∠Bの二等分線と∠ACEの二等分線の交点をQとするとき、∠BQC の大きさを求めなさい。`,
   `(1) ${A}°　(2) ${A/2}°`,
   eqLines(`(1) △PBCで　∠PBC + ∠PCB = 180° − ${v}° = ${180-v}°`,`∠ABC + ∠ACB = 2(∠PBC + ∠PCB) = ${360-2*v}°`,`∠BAC = 180° − ${360-2*v}° = ${A}°`,
    `(2) △ABCの外角より　∠ACE = ∠BAC + ∠ABC`,`両辺に ${fr(1,2)} をかけて　∠QCE = ${fr(1,2)}∠BAC + ∠QBC`,`△QBCの外角より　∠QCE = ∠BQC + ∠QBC`,`よって　∠BQC = ${fr(1,2)}∠BAC = ${fr(1,2)} × ${A}° = ${A/2}°`),
   {model:{v},blanks:['(1)','(2)']})});

/* ===== 多角形の角 ===== */
/* 外角の和を使って残りの外角・内角を求める（基礎） */
addVariants('t2_angle','polygon',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const n=pick([5,6]);const L='ABCDEF'.slice(0,n).split('');const vs=Array.from({length:n-1},()=>R(40,95));const rem=360-vs.reduce((s,x)=>s+x,0);if(rem<30||rem>110)continue;
   return P(`${kan(n)}角形${L.join('')}で、頂点${L.slice(0,n-1).join('、')}における外角の大きさは、それぞれ ${vs.map(v=>v+'°').join('、')} です。頂点${L[n-1]}における外角と内角の大きさを求めなさい。`,
    `外角 ${rem}°、内角 ${180-rem}°`,
    eqLines(`多角形の外角の和は 360° なので`,`頂点${L[n-1]}における外角は　360° − (${vs.map(v=>v+'°').join(' + ')}) = ${rem}°`,`内角は　180° − ${rem}° = ${180-rem}°`),
    {model:{vs,rem},blanks:['外角','内角']})}
  return null});
/* 内角の和と外角の和の関係から何角形かを求める（標準） */
addVariants('t2_angle','polygon',
 d=>{if(d!==1)return null;
  if(R(0,1)){const k=R(2,6),n=2*k+2;
   return P(`内角の和が、外角の和の ${k} 倍になる多角形は何角形ですか。`,`${kan(n)}角形`,
    eqLines(`${N_}角形とすると、内角の和は 180° × (${N_} − 2)、外角の和は 360° なので`,`180 × (${N_} − 2) = 360 × ${k}`,`両辺に ${fr(1,180)} をかけて　${N_} − 2 = ${2*k}　　${N_} = ${n}`),{model:{k,n},blanks:['答え']})}
  const n=R(6,12),D=180*(n-4);
  return P(`内角の和が、外角の和より ${D.toLocaleString('ja-JP')}° 大きい多角形は何角形ですか。`,`${kan(n)}角形`,
   eqLines(`${N_}角形とすると、内角の和は 180° × (${N_} − 2)、外角の和は 360° なので`,`180 × (${N_} − 2) − 360 = ${D}`,`180 × (${N_} − 2) = ${D+360}`,`両辺に ${fr(1,180)} をかけて　${N_} − 2 = ${n-2}　　${N_} = ${n}`),{model:{D,n},blanks:['答え']})});
/* 文字で表された五角形の内角（標準） */
addVariants('t2_angle','polygon',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const x=R(70,110),p=R(10,40),q=R(20,80),c1=R(90,150);const C=2*x-q;const c2=540-(4*x+p-q+c1);if(C<70||C>170||x+p>170||c2<70||c2>170)continue;
   const k=p-q+c1+c2;
   return P(`五角形ABCDEで、∠A = ${X}°、∠B = (${X} + ${p})°、∠C = (2${X} − ${q})°、∠D = ${c1}°、∠E = ${c2}° です。${X} の値と、∠C の大きさを求めなさい。`,
    `${X} = ${x}、∠C = ${C}°`,
    eqLines(`五角形の内角の和は　180° × (5 − 2) = 540°`,`${X} + (${X} + ${p}) + (2${X} − ${q}) + ${c1} + ${c2} = 540`,`4${X}${sg(k)} = 540　　4${X} = ${540-k}　　${X} = ${x}`,`∠C = 2 × ${x} − ${q} = ${C}（°）`),
    {model:{x,C},blanks:[X,'∠C']})}
  return null});
/* 正多角形の外側につくった正方形・正三角形の角（発展） */
addVariants('t2_angle','polygon',
 d=>{if(d!==2)return null;
  const [n,m]=pick([[5,4],[6,4],[9,3],[9,4],[10,3],[10,4],[12,3],[12,4]]);const I=180*(n-2)/n,Q=m===4?90:60,ang=360-I-Q,bs=(180-ang)/2;
  const sh=m===4?'正方形ABDE':'正三角形ABE';
  return P(`正${kan(n)}角形の1つの頂点をA、Aととなり合う2つの頂点をB、Cとします。辺ABを1辺とする${sh}を、正${kan(n)}角形の外側につくります。このとき、∠CAE と ∠ACE の大きさを求めなさい。`,
   `∠CAE = ${ang}°、∠ACE = ${bs}°`,
   eqLines(`正${kan(n)}角形の1つの内角は　180° × (${n} − 2) × ${fr(1,n)} = ${I}°`,`${m===4?'正方形':'正三角形'}の1つの角は ${Q}° なので、点Aのまわりの角を考えて　∠CAE = 360° − (${I}° + ${Q}°) = ${ang}°`,
    `AC = AB = AE より、△ACE は二等辺三角形なので　∠ACE = (180° − ${ang}°) × ${fr(1,2)} = ${bs}°`),
   {model:{n,m},blanks:['∠CAE','∠ACE']})});
/* 対角線の総数から何角形かを求める（発展） */
addVariants('t2_angle','polygon',
 d=>{if(d!==2)return null;
  const n=R(6,13),D=n*(n-3)/2;
  return P(`対角線の総数が ${D}本である多角形は何角形ですか。`,`${kan(n)}角形`,
   eqLines(`${N_}角形の1つの頂点からひける対角線は (${N_} − 3)本で、${N_} 個の頂点からひくと、同じ対角線を2回ずつ数えることになるので、対角線の総数は　${N_}(${N_} − 3) × ${fr(1,2)}（本）`,
    `${N_}(${N_} − 3) × ${fr(1,2)} = ${D}　　${N_}(${N_} − 3) = ${2*D}`,`差が3である2つの自然数の積が ${2*D} になるのは　${n} × ${n-3} = ${2*D}`,`よって　${N_} = ${n}`),
   {model:{D,n},blanks:['答え']})});

/* ===== 合同と証明 ===== */
/* 文章だけで書ける新しい証明の題材 */
const NS=[
 {lv:0,id:'sas2',setup:'線分BCについて同じ側に2点A、Dがあり、AB = DC、∠ABC = ∠DCB です。',goal:'AC = DB',tri:'△ABC と △DCB',cond:'2組の辺とその間の角',
  lines:['△ABC と △DCB において','仮定より　AB = DC　…①',['仮定より　∠ABC = ',{b:'∠DCB'},'　…②'],[{b:'共通'},' な辺だから　BC = CB　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABC ≡ △DCB',['合同な図形の ',{b:'対応する辺'},' は等しいので　AC = DB']]},
 {lv:1,id:'midfoot',setup:'線分ABの中点をMとし、Mを通る直線ℓ（直線ABと垂直ではない直線）に、点A、Bからそれぞれ垂線AP、BQをひきます。',goal:'AP = BQ',tri:'△APM と △BQM',cond:'直角三角形の斜辺と1つの鋭角',
  lines:['△APM と △BQM において',['仮定より　∠APM = ',{b:'∠BQM'},' = 90°　…①'],['Mは線分ABの中点だから　',{b:'AM = BM'},'　…②'],[{b:'対頂角'},' は等しいから　∠AMP = ∠BMQ　…③'],['①、②、③より、直角三角形の ',{b:'斜辺と1つの鋭角'},' がそれぞれ等しいので'],'△APM ≡ △BQM',['合同な図形の対応する辺は等しいので　',{b:'AP = BQ'}]]},
 {lv:2,id:'qpar',setup:'四角形ABCDで、AB = CD、AD = CB です。',goal:'AB ∥ DC',tri:'△ABD と △CDB',cond:'3組の辺',
  lines:['対角線BDをひく。','△ABD と △CDB において','仮定より　AB = CD　…①','仮定より　AD = CB　…②',['共通な辺だから　',{b:'BD = DB'},'　…③'],['①、②、③より、',{b:'3組の辺'},' がそれぞれ等しいので'],'△ABD ≡ △CDB',['合同な図形の対応する角は等しいので　∠ABD = ',{b:'∠CDB'}],[{b:'錯角'},' が等しいので　AB ∥ DC']]}];
const nsPick=d=>NS.find(t=>t.lv===d);
/* 合同な図形の対応する辺と角（基礎） */
addVariants('t2_proof','cond',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const T=shuffle(['D','E','F']).join('');const ab=R(4,9),bc=R(4,9),A=R(40,80),B=R(40,80);if(ab===bc||A===B||A+B>=150)continue;
   const askAB=R(0,1);const sd=askAB?[T[0]+T[1],ab,'AB']:[T[1]+T[2],bc,'BC'];
   return P(`△ABC ≡ △${T} で、AB = ${ab}cm、BC = ${bc}cm、∠A = ${A}°、∠${T[1]} = ${B}° です。<br>(1) 辺${sd[0]}の長さを求めなさい。<br>(2) ∠${T[0]} の大きさを求めなさい。<br>(3) ∠C の大きさを求めなさい。`,
    `(1) ${sd[1]}cm　(2) ${A}°　(3) ${180-A-B}°`,
    eqLines(`合同な図形では、対応する辺の長さや角の大きさは等しい。△ABC ≡ △${T} より、Aと${T[0]}、Bと${T[1]}、Cと${T[2]}が対応する`,`(1) 辺${sd[0]} = 辺${sd[2]} = ${sd[1]}cm`,`(2) ∠${T[0]} = ∠A = ${A}°`,`(3) ∠B = ∠${T[1]} = ${B}° なので　∠C = 180° − (${A}° + ${B}°) = ${180-A-B}°`),
    {model:{T,ab,bc,A,B},blanks:['(1)','(2)','(3)']})}
  return null});
/* 三角形・直角三角形の合同条件を書く（基礎） */
addVariants('t2_proof','cond',
 d=>{if(d!==0)return null;
  const T=shuffle([['3組の','辺',''],['2組の辺と','その間の角',''],['1組の辺と','その両端の角','']]),Rr=shuffle([['','斜辺','と1つの鋭角'],['斜辺と','他の1辺','']]);const all=[...T,...Rr];
  const bl=i=>`（ ${KANA[i]} ）`;
  return P(`次の文は、三角形の合同条件と、直角三角形の合同条件をまとめたものです。${bl(0)}〜${bl(4)}にあてはまることばを答えなさい。<br>【三角形の合同条件】<br>${T.map((x,i)=>`・${x[0]}${bl(i)}${x[2]}がそれぞれ等しい`).join('<br>')}<br>【直角三角形の合同条件】<br>${Rr.map((x,i)=>`・${x[0]}${bl(i+3)}${x[2]}がそれぞれ等しい`).join('<br>')}`,
   all.map((x,i)=>`${KANA[i]}：${x[1]}`).join('　'),
   eqLines(...T.map(x=>`${x[0]}${x[1]}がそれぞれ等しい`),...Rr.map(x=>`直角三角形で、${x[0]}${x[1]}${x[2]}がそれぞれ等しい`)),
   {model:{keys:all.map(x=>x[1])},blanks:['ア','イ','ウ','エ','オ']})});
/* 合同になるためにつけ加える条件（標準） */
addVariants('t2_proof','cond',
 d=>{if(d!==1)return null;
  const [p,q,r]=shuffle([0,1,2]);const L1='ABC',L2='DEF';
  const sd=(i,j)=>{const [u,v]=i<j?[i,j]:[j,i];return `${L1[u]}${L1[v]} = ${L2[u]}${L2[v]}`},an=i=>`∠${L1[i]} = ∠${L2[i]}`;
  let known,opts;
  if(R(0,1)){known=[sd(p,q),sd(q,r)];opts=[[sd(r,p),1,'3組の辺がそれぞれ等しくなるので、合同といえる'],[an(q),1,'2組の辺とその間の角がそれぞれ等しくなるので、合同といえる'],[an(p),0,'等しい角が、等しい2組の辺の間の角ではないので、合同とはいえない'],[an(r),0,'等しい角が、等しい2組の辺の間の角ではないので、合同とはいえない']]}
  else{known=[sd(p,q),an(q)];opts=[[sd(q,r),1,'2組の辺とその間の角がそれぞれ等しくなるので、合同といえる'],[an(p),1,'1組の辺とその両端の角がそれぞれ等しくなるので、合同といえる'],[sd(r,p),0,'等しい角が、等しい2組の辺の間の角ではないので、合同とはいえない']]}
  const o=shuffle(opts);const last=KANA[o.length-1];
  return P(`△ABC と △DEF で、${known.join('、')} です。次のア〜${last}のうち、このほかにどれか1つが成り立てば △ABC ≡ △DEF といえるものをすべて選び、記号で答えなさい。<br>${o.map((x,i)=>`${KANA[i]}　${x[0]}`).join('　')}`,
   o.map((x,i)=>x[1]?KANA[i]:null).filter(Boolean).join('、'),
   eqLines(...o.map((x,i)=>`${KANA[i]}　${x[0]}：${x[2]}`)),
   {model:{known},blanks:['答え']})});
/* 合同な三角形の組を選ぶ（標準） */
addVariants('t2_proof','cond',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const s=shuffle(range(3,9)).slice(0,3).sort((x,y)=>x-y);if(s[0]+s[1]<=s[2])continue;
   const a=R(3,9),b=R(3,9),th=R(4,13)*10,e=R(3,9),al=R(3,8)*10,be=R(3,8)*10;if(a===b||al===be||al+be>=160)continue;
   const SSS=v=>['S',`3辺の長さが ${v[0]}cm、${v[1]}cm、${v[2]}cm の三角形`,'S:'+v.slice().sort((x,y)=>x-y).join(',')];
   const SAS=(x,y,z)=>['A',`2辺の長さが ${x}cm、${y}cm で、その間の角が ${z}° の三角形`,'A:'+[x,y].sort((p,q)=>p-q).join(',')+':'+z];
   const ASA=(x,y,z)=>['B',`1辺の長さが ${x}cm で、その両端の角が ${y}°、${z}° の三角形`,'B:'+x+':'+[y,z].sort((p,q)=>p-q).join(',')];
   const items=[SSS(s),SSS(shuffle(s)),SAS(a,b,th),SAS(b,a,th),ASA(e,al,be),ASA(e,be,al)];
   const dec=shuffle([SSS([s[0],s[1],s[2]+1]),SAS(a,b+1,th),SAS(a,b,th+10),ASA(e+1,al,be),ASA(e,al,be+10)]).slice(0,2);
   if(dec[0][2]===dec[1][2])continue;if(s[0]+s[1]<=s[2]+1&&dec.some(x=>x[2].startsWith('S')))continue;
   if(dec.some(x=>x[2].startsWith('B')&&x[2].split(':')[2].split(',').map(Number).reduce((p,q)=>p+q)>=170))continue;
   const all=shuffle([...items,...dec]);const nm={S:'3組の辺',A:'2組の辺とその間の角',B:'1組の辺とその両端の角'};
   const pairs=[];for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++)if(all[i][2]===all[j][2])pairs.push([i,j,all[i][0]]);
   if(pairs.length!==3)continue;
   return P(`次のア〜クの三角形の中から、合同な三角形の組を3組選び、記号で答えなさい。また、そのときに使った三角形の合同条件を答えなさい。<br>${all.map((x,i)=>`${KANA[i]}　${x[1]}`).join('<br>')}`,
    pairs.map(([i,j,k])=>`${KANA[i]}と${KANA[j]}（${nm[k]}）`).join('、'),
    eqLines(...pairs.map(([i,j,k])=>`${KANA[i]}と${KANA[j]}は、${nm[k]}がそれぞれ等しい`),`残りの${dec.map(x=>KANA[all.indexOf(x)]).join('、')}は、どの三角形とも合同にならない`),
    {model:{n:3},blanks:['答え']})}
  return null});
/* いくつかのことがらの逆とその真偽（発展） */
addVariants('t2_proof','cond',
 d=>{if(d!==2)return null;
  const pool=[
   [`${X} = 2 ならば 3${X} − 1 = 5 である`,`3${X} − 1 = 5 ならば ${X} = 2 である`,1,''],
   [`${A_} = 2、${B_} = 3 ならば ${A_} + ${B_} = 5 である`,`${A_} + ${B_} = 5 ならば ${A_} = 2、${B_} = 3 である`,0,`${A_} = 1、${B_} = 4`],
   [`${X} が4の倍数ならば、${X} は2の倍数である`,`${X} が2の倍数ならば、${X} は4の倍数である`,0,`${X} = 6`],
   [`2直線に1つの直線が交わるとき、2直線が平行ならば、同位角は等しい`,`2直線に1つの直線が交わるとき、同位角が等しいならば、2直線は平行である`,1,''],
   [`${X} ＞ 3 ならば ${X} ＞ 1 である`,`${X} ＞ 1 ならば ${X} ＞ 3 である`,0,`${X} = 2`],
   [`${A_}、${B_} がともに奇数ならば、${A_} + ${B_} は偶数である`,`${A_} + ${B_} が偶数ならば、${A_}、${B_} はともに奇数である`,0,`${A_} = 2、${B_} = 4`],
   [`△ABCで、∠A = 90° ならば、∠B + ∠C = 90° である`,`△ABCで、∠B + ∠C = 90° ならば、∠A = 90° である`,1,''],
   [`四角形ABCDが正方形ならば、4つの辺の長さは等しい`,`四角形ABCDの4つの辺の長さが等しいならば、四角形ABCDは正方形である`,0,`1つの角が 60° のひし形`],
   [`△ABC ≡ △DEF ならば、△ABC と △DEF の面積は等しい`,`△ABC と △DEF の面積が等しいならば、△ABC ≡ △DEF である`,0,`底辺 4cm、高さ 3cm の直角三角形と、底辺 6cm、高さ 2cm の直角三角形`]];
  let s;do{s=shuffle(pool).slice(0,3)}while(s.every(x=>x[2])||s.every(x=>!x[2]));
  return P(`次の(1)〜(3)のことがらの逆を答えなさい。また、その逆が正しいかどうかを答え、正しくない場合は反例を1つ答えなさい。<br>${s.map((x,i)=>`(${i+1}) ${x[0]}`).join('<br>')}`,
   s.map((x,i)=>`(${i+1}) 逆：${x[1]}　${x[2]?'正しい':`正しくない（反例：${x[3]}）`}`).join('<br>'),
   eqLines(`「◯◯ならば△△」の逆は「△△ならば◯◯」で、仮定と結論を入れかえたものになる`,...s.map((x,i)=>`(${i+1}) ${x[2]?'逆も正しい':`${x[3]} のとき、仮定は成り立つが結論は成り立たないので、逆は正しくない`}`)),
   {model:{keys:s.map(x=>x[2])},blanks:['(1)','(2)','(3)'],wide:1,lines:2})});
/* 新しい題材：合同な三角形と合同条件（標準・発展） */
addVariants('t2_proof','cond',
 d=>{if(d===0)return null;const t=nsPick(d);
  return P(`${t.setup}このとき、${t.goal} であることを証明するには、どの三角形とどの三角形が合同であることを示せばよいですか。また、そのときに使う合同条件を答えなさい。`,`${t.tri}、${t.cond}がそれぞれ等しい`,'【証明の例】<br>'+pfLines(t).html,{model:{id:t.id},blanks:['三角形','合同条件']})});

/* 証明のことば（基礎） */
addVariants('t2_proof','fill',
 d=>{if(d!==0)return null;const p=MI('p'),q=MI('q');
  const pool=[[`「${p} ならば ${q}」ということがらで、${p} の部分を（　）という。`,'仮定'],[`「${p} ならば ${q}」ということがらで、${q} の部分を（　）という。`,'結論'],
   ['ことばの意味をはっきりと述べたものを（　）という。','定義'],['証明されたことがらのうち、大切なもので、よく使われるものを（　）という。','定理'],
   ['あることがらの仮定と結論を入れかえたものを、もとのことがらの（　）という。','逆'],['あることがらが正しくないことを示すための例を（　）という。','反例']];
  const s=shuffle(pool).slice(0,4);
  return P(`次の文の（ ア ）〜（ エ ）にあてはまることばを答えなさい。<br>${s.map((x,i)=>`(${i+1}) `+x[0].replace('（　）',`（ ${KANA[i]} ）`)).join('<br>')}`,
   s.map((x,i)=>`${KANA[i]}：${x[1]}`).join('　'),
   eqLines(...s.map((x,i)=>`(${i+1}) `+x[0].replace('（　）',`<b>${x[1]}</b>`))),
   {model:{keys:s.map(x=>x[1])},blanks:['ア','イ','ウ','エ']})});
/* 証明の根拠を語群から選ぶ（基礎） */
addVariants('t2_proof','fill',
 d=>{if(d!==0)return null;
  const W=['対頂角は等しい','平行線の錯角は等しい','2組の辺とその間の角がそれぞれ等しい','1組の辺とその両端の角がそれぞれ等しい','3組の辺がそれぞれ等しい','直角三角形の斜辺と1つの鋭角がそれぞれ等しい','合同な図形の対応する辺は等しい','合同な図形の対応する角は等しい'];
  const bk=k=>`<span class="kt-blank">${k}</span>`;
  const S=pick([
   {setup:'線分ABの中点をMとし、Mを通る直線ℓ（直線ABと垂直ではない直線）に、点A、Bからそれぞれ垂線AP、BQをひきます。',goal:'AP = BQ',
    lines:['△APM と △BQM において','仮定より　∠APM = ∠BQM = 90°　…①','Mは線分ABの中点だから　AM = BM　…②',`${bk('ア')}から　∠AMP = ∠BMQ　…③`,`①、②、③より、${bk('イ')}から　△APM ≡ △BQM`,`${bk('ウ')}から　AP = BQ`],
    key:['対頂角は等しい','直角三角形の斜辺と1つの鋭角がそれぞれ等しい','合同な図形の対応する辺は等しい']},
   {setup:'四角形ABCDで、AB ∥ DC、AB = DC です。対角線ACをひきます。',goal:'BC = DA',
    lines:['△ABC と △CDA において','仮定より　AB = CD　…①',`AB ∥ DC で、${bk('ア')}から　∠BAC = ∠DCA　…②`,'ACは共通だから　AC = CA　…③',`①、②、③より、${bk('イ')}から　△ABC ≡ △CDA`,`${bk('ウ')}から　BC = DA`],
    key:['平行線の錯角は等しい','2組の辺とその間の角がそれぞれ等しい','合同な図形の対応する辺は等しい']}]);
  return P(`${S.setup}このとき、${S.goal} となることを次のように証明しました。<span class="kt-blank-w">ア</span>〜<span class="kt-blank-w">ウ</span>にあてはまる根拠を、下の【語群】から選んで答えなさい。<div class="kt-proof">${S.lines.join('<br>')}</div>【語群】${shuffle(W).join('／')}`,
   S.key.map((k,i)=>`${KANA[i]}：${k}`).join('<br>'),
   '【証明】<br>'+S.lines.map(l=>l.replace(/<span class="kt-blank">(.)<\/span>/g,(m,k)=>S.key[KANA.indexOf(k)])).join('<br>'),
   {model:{key:S.key},blanks:['ア','イ','ウ'],wide:1})});
/* 新しい題材の証明の穴うめ（基礎・標準・発展） */
addVariants('t2_proof','fill',
 d=>{const t=nsPick(d);if(!t)return null;const n=pfLines(t).count;const idx=new Set(shuffle(range(0,n-1)).slice(0,Math.min(n,d===0?3:4)));const r=pfLines(t,idx);
  return P(`${t.setup}このとき、${t.goal} となることを次のように証明しました。<span class="kt-blank-w">ア</span>〜<span class="kt-blank-w">${KANA[r.keys.length-1]}</span>にあてはまることばや式を答えなさい。<div class="kt-proof">${r.html}</div>`,r.keys.map(([k,v])=>`${k}：${v}`).join('　'),'【証明】<br>'+pfLines(t).html,{model:{id:t.id},blanks:r.keys.map(x=>x[0]),wide:1})});
/* 新しい題材の証明を書く（基礎・標準・発展） */
addVariants('t2_proof','write',
 d=>{const t=nsPick(d);if(!t)return null;
  return P(`${t.setup}このとき、${t.goal} であることを証明しなさい。`,'下の証明','【証明の例】<br>'+pfLines(t).html,{model:{id:t.id},space:'proof'})});
})();
