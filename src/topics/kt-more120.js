/* --- 定期アップデート119：直角三角形の中を動く2点と四角形APQCの面積 --- */
addVariants('t3_quadword','move',
 d=>{for(let t=0;t<300;t++){const a=R(6,16),b=2*R(4,10);const v=d===0?2:pick([1,2]);const T=Math.min(a,b/v);
  const ctx=`∠B = 90°、AB = ${a}cm、BC = ${b}cm の直角三角形ABCがあります。点PはAを出発して辺AB上をBまで毎秒1cmで、点QはPと同時にBを出発して辺BC上をCまで毎秒${v}cmで動きます。`;
  const lim=`0 ≦ ${X} ≦ ${T}`;const tri=a*b/2;
  if(d===0){if(tri!==Math.round(tri))continue;
   return P(ctx+`出発してから ${X} 秒後の四角形APQCの面積を ${Y} cm${sup(2)} とするとき、${Y} を ${X} の式で表しなさい。ただし、${X} の変域は ${lim} とします。`,`${Y} = ${X}${sup(2)} − ${a}${X} + ${tri}`,
    eqLines(`${X} 秒後に AP = ${X} cm なので PB = (${a} − ${X}) cm、BQ = 2${X} cm`,`四角形APQC = △ABC − △PBQ`,`${Y} = ${fr(1,2)} × ${a} × ${b} − ${fr(1,2)} × (${a} − ${X}) × 2${X}`,`= ${tri} − (${a}${X} − ${X}${sup(2)})`,`= ${X}${sup(2)} − ${a}${X} + ${tri}`))}
  /* 根 r1<r2 で r1+r2=a */
  const r1=R(1,Math.floor((a-1)/2)),r2=a-r1;if(r1===r2)continue;const S2=a*b-v*r1*r2;if(S2<=0||S2%2)continue;const S=S2/2;
  const ok1=r1<=T,ok2=r2<=T;if(d===1&&!(ok1&&ok2))continue;if(d===2&&!(ok1&&!ok2))continue;
  const vx=v===1?X:v+X;
  const lines=[`${X} 秒後に PB = (${a} − ${X}) cm、BQ = ${vx} cm（${lim}）`,`四角形APQC = △ABC − △PBQ なので`,`${fr(1,2)} × ${a} × ${b} − ${fr(1,2)} × (${a} − ${X}) × ${vx} = ${S}`];
  if(v===2)lines.push(`${tri} − (${a}${X} − ${X}${sup(2)}) = ${S}`,`${X}${sup(2)} − ${a}${X} + ${tri-S} = 0`);
  else lines.push(`両辺に2をかけて ${a*b} − (${a}${X} − ${X}${sup(2)}) = ${S2}`,`${X}${sup(2)} − ${a}${X} + ${a*b-S2} = 0`);
  lines.push(`(${X} − ${r1})(${X} − ${r2}) = 0　→　${X} = ${r1}、${r2}`);
  if(d===1)lines.push(`どちらも ${lim} を満たす`);else lines.push(`${lim} なので ${X} = ${r2} は問題に合わない（${v*r2>b?'その前に点QがCに着く':'その前に点PがBに着く'}）`,`${X} = ${r1} は問題に合っている`);
  return P(ctx+`四角形APQCの面積が${S}cm${sup(2)}になるのは、出発してから何秒後ですか。${d===1?'すべて答えなさい。':''}`,d===1?`${r1}秒後と${r2}秒後`:`${r1}秒後`,eqLines(...lines))}return null});
