/* --- 定期アップデート12：円の中心の作図・2つの組の箱ひげ図 --- */
addVariants('t1_plane','construct',
 d=>{if(d!==1)return null;const r=20,O=V(0,0);const a0=R(-215,-195),a1=a0+R(195,215);
  const ta=a0+R(10,22),tc=a1-R(10,22),tb=(ta+tc)/2+R(-12,12);const pt=a=>V(r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180));const A=pt(ta),B=pt(tb),C=pt(tc);
  const f=new Fig(),g=new Fig();for(const F of [f,g]){F.arcP(O,r,a0,a1,{w:0.45});F.dot(A).dot(B).dot(C);F.lab(A,'A',O,3.4);F.lab(B,'B',O,3.4);F.lab(C,'C',O,3.4)}
  for(const [X1,X2] of [[A,B],[B,C]]){const [,,p,q]=perpBis(g,X1,X2);const u=vunit(vsub(q,p));const pr=[p,q,O].map(z=>(z.x-p.x)*u.x+(z.y-p.y)*u.y);const lo=Math.min(...pr)-5,hi=Math.max(...pr)+5;g.seg(vadd(p,vmul(u,lo)),vadd(p,vmul(u,hi)),{w:0.4})}
  g.dot(O);g.text(vadd(O,V(3,3.6)),'O',{size:3.2});
  return P('右の図の曲線は、ある円の周の一部です。この曲線上の3点A、B、Cを利用して、円の中心Oを作図しなさい。','右の図',eqLines('円の中心は、弦の垂直二等分線上にある（中心から弦の両はしまでの距離は等しい）','線分ABの垂直二等分線と線分BCの垂直二等分線をかき、その交点をOとする'),{fig:f.svg(),afig:g.svg(),draw:1})});
addVariants('t2_box','draw',
 d=>{if(d!==2)return null;const mk=n=>{let a,q;do{a=genData(n,2,20);q=quart(a)}while(q.some(v=>!Number.isInteger(v))||!(q[0]<q[1]&&q[1]<q[2]&&q[2]<q[3]&&q[3]<q[4]));return [a,q]};
  let A,B;for(let t=0;t<100;t++){A=mk(12)[1];B=mk(11);if(A[3]-A[1]!==B[1][3]-B[1][1])break;B=null}if(!B)return null;const [b,qb]=B;const ax=[0,20,2];
  const blank=boxFig([['1組',A],['2組',null]],ax,{minor:1,unit:'(回)'}),ans=boxFig([['1組',A],['2組',qb]],ax,{minor:1,unit:'(回)'});
  const iA=A[3]-A[1],iB=qb[3]-qb[1];const big=iA>iB?'1組':'2組';
  return P(`右の図の上の箱ひげ図は、1組の生徒が1分間にとんだ長なわの回数を表したものです。次のデータは、2組の11人の回数です。<br><span class="kt-data">${b.join('、')}</span><br>(1) 2組の箱ひげ図を、右の図の下の段にかきなさい。<br>(2) 四分位範囲が大きいのは、1組と2組のどちらですか。また、その四分位範囲を求めなさい。`,`(1) 右の図　(2) ${big}、${Math.max(iA,iB)}回`,eqLines(`2組を小さい順に並べると ${b.slice().sort((x,y)=>x-y).join('、')}`,...quartHow(b.slice().sort((x,y)=>x-y)),`最小値 ${qb[0]}、第1四分位数 ${qb[1]}、中央値 ${qb[2]}、第3四分位数 ${qb[3]}、最大値 ${qb[4]}`,`四分位範囲は 1組 ${A[3]} − ${A[1]} = ${iA}（回）、2組 ${qb[3]} − ${qb[1]} = ${iB}（回）`),{fig:blank,afig:ans,draw:1})});
