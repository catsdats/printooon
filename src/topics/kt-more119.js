/* --- 定期アップデート118：2つの袋から1個ずつ取り出す --- */
addVariants('t2_prob','balls',
 d=>{for(let t=0;t<200;t++){const r1=R(1,4),w1=R(1,3),r2=R(1,3),w2=R(1,4);const n1=r1+w1,n2=r2+w2;if(n1>6||n2>6)continue;const N=n1*n2;
  const ctx=`袋Aには赤玉${r1}個と白玉${w1}個、袋Bには赤玉${r2}個と白玉${w2}個が入っています。袋A、袋Bからそれぞれ玉を1個ずつ取り出します。`;
  const base=[`袋Aの玉の取り出し方は${n1}通り、袋Bの玉の取り出し方は${n2}通りあり、どの組み合わせも同じ程度に起こるので、全部で ${n1} × ${n2} = ${N}（通り）`];
  if(d===0)return P(ctx+'2個とも赤玉である確率を求めなさい。',fr(r1*r2,N),eqLines(...base,`2個とも赤玉になるのは ${r1} × ${r2} = ${r1*r2}（通り）`,`求める確率は ${fS(r1*r2,N)}${gcd(r1*r2,N)>1?' = '+fr(r1*r2,N):''}`));
  const same=r1*r2+w1*w2;
  if(d===1){if(same===N/2&&R(0,1))continue;return P(ctx+'2個の玉の色が同じである確率を求めなさい。',fr(same,N),eqLines(...base,`2個とも赤玉になるのは ${r1} × ${r2} = ${r1*r2}（通り）`,`2個とも白玉になるのは ${w1} × ${w2} = ${w1*w2}（通り）`,`色が同じになるのは ${r1*r2} + ${w1*w2} = ${same}（通り）`,`求める確率は ${fS(same,N)}${gcd(same,N)>1?' = '+fr(same,N):''}`))}
  /* d2: 袋Aに白玉をk個加える */
  const k=R(1,4);const n1k=n1+k,Nk=n1k*n2,sk=r1*r2+(w1+k)*w2;const g=gcd(sk,Nk);if(g===1&&Nk>20)continue;if(sk*2===Nk)continue;const L0=Nk/g*(r1*r2+w2*w1),L1=Nk/g*w2,R0=sk/g*n2*n1,R1=sk/g*n2;if(L1===R1)continue;
  const ctx2=`袋Aには赤玉${r1}個と白玉${w1}個、袋Bには赤玉${r2}個と白玉${w2}個が入っています。袋Aに白玉を何個か加えてから、袋A、袋Bからそれぞれ玉を1個ずつ取り出します。2個の玉の色が同じである確率が ${fr(sk,Nk)} になるとき、袋Aに加えた白玉の個数を求めなさい。`;
  return P(ctx2,`${k}個`,eqLines(`2個とも赤玉になるのは ${r1} × ${r2} = ${r1*r2}（通り）で、加える白玉の個数によって変わらない`,`加える白玉の個数を 1個、2個、…とあてはめて、色が同じになる確率を調べる`,...range(1,k).map(y=>{const NN=(n1+y)*n2,SS=r1*r2+(w1+y)*w2;return `${y}個加えると：全部で ${n1+y} × ${n2} = ${NN}（通り）、2個とも白玉は ${w1+y} × ${w2} = ${(w1+y)*w2}（通り）、色が同じは ${r1*r2} + ${(w1+y)*w2} = ${SS}（通り）で、確率は ${fS(SS,NN)}${gcd(SS,NN)>1?' = '+fr(SS,NN):''}`}),`確率が ${fr(sk,Nk)} になるのは、白玉を ${k}個加えたとき`))}return null});
