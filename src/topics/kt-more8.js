/* ===== 型の追加 その8（定期アップデート 2026-12-16）：作図の利用・y＝ax²と一次関数の変域 ===== */

/* --- 中1 作図：2辺から等しい距離にある点（角の二等分線の利用） --- */
addVariants('t1_plane','construct',
 d=>{if(d!==2)return null;const f=new Fig(),g=new Fig();const B=V(0,0),C=V(R(40,48),0),A=V(R(8,20),-R(26,32));
  for(const F of [f,g]){F.poly([A,B,C],{w:0.45});F.lab(A,'A',[B,C],3.4);F.lab(B,'B',[A,C],3.4);F.lab(C,'C',[A,B],3.4)}
  const r=11;const uB=vunit(vsub(B,A)),uC=vunit(vsub(C,A));const P1=vadd(A,vmul(uB,r)),P2=vadd(A,vmul(uC,r));
  const a0=Math.atan2(uB.y,uB.x)*180/Math.PI,a1=Math.atan2(uC.y,uC.x)*180/Math.PI;g.arcP(A,r,Math.min(a0,a1)-6,Math.max(a0,a1)+6,{w:0.3,col:'#555',nob:1});
  const r2=r*0.85;const zs=circX(P1,r2,P2,r2).sort((p,q)=>vdist(q,A)-vdist(p,A));const z=zs[0];arcAround(g,P1,r2,z,14);arcAround(g,P2,r2,z,14);
  const Px=vint(A,z,B,C);if(!Px||Px.x<4||Px.x>C.x-4)return null;g.seg(A,Px,{w:0.4});g.dot(Px);g.text(vadd(Px,V(0,3.8)),'P',{size:3.2});
  return P('右の図の△ABCで、辺BC上にあって、辺ABと辺ACから等しい距離にある点Pを作図しなさい。','右の図',eqLines('角の2辺から等しい距離にある点は、その角の二等分線上にある','∠BACの二等分線を作図し、辺BCとの交点をPとする'),{fig:f.svg({pad:2}),afig:g.svg({pad:2}),draw:1})});

/* --- 中3 y＝ax² と一次関数の変域が等しい --- */
addVariants('t3_parab','range',
 d=>{if(d!==2)return null;const m=R(-4,-1),n=R(1,4);if(m+n===0)return null;const e=Math.max(-m,n);const k=-R(1,3);/* y = kx + b（k<0）*/const b=-k*n;/* 最小値 0（x=n）*/const top=k*m+b;/* 最大値 */const g=gcd(top,e*e);const a=[top/g,e*e/g];
  const lo=0,hi=top;
  return P(`2つの関数 ${Y} = ${MI('a')}${X}${sup(2)}（${MI('a')} > 0）と ${Y} = ${cf(k)}${X} + ${MI('b')} について、${X} の変域が ${mn(m)} ≦ ${X} ≦ ${mn(n)} のとき、${Y} の変域が同じになりました。${MI('a')}、${MI('b')} の値を求めなさい。`,`${MI('a')} = ${fr(a[0],a[1])}、${MI('b')} = ${b}`,eqLines(`${Y} = ${MI('a')}${X}${sup(2)}（${MI('a')} > 0）は ${X} = 0 をふくむので、最小値は 0、最大値は ${X} = ${mn(m<0&&-m>=n?m:n)} のとき ${e*e}${MI('a')}`,`${Y} = ${cf(k)}${X} + ${MI('b')} は右下がりなので、${X} = ${mn(n)} のとき最小、${X} = ${mn(m)} のとき最大`,`最小値が 0 なので ${mn(k)} × ${n} + ${MI('b')} = 0 → ${MI('b')} = ${b}`,`最大値は ${X} = ${mn(m)} のときの ${mn(k)} × ${pn(m)} + ${b} = ${hi} なので ${e*e}${MI('a')} = ${hi} → ${MI('a')} = ${fr(a[0],a[1])}`,`${Y} の変域は ${lo} ≦ ${Y} ≦ ${hi}`),{blanks:['a','b']})});
