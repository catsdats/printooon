/* --- 定期アップデート88：線分上を動く点と2つの正方形・長方形の面積 --- */
addVariants('t3_quadword','move',
 d=>{if(d!==1)return null;for(let t=0;t<100;t++){const L=pick([10,12,14,16,18,20]);const x1=R(1,L/2-1),x2=L-x1;const sq=R(0,1)===1;const K=sq?x1*x1+x2*x2:x1*x2;const c=sq?(L*L-K)/2:K;
  const q=sq?`長さ${L}cmの線分ABがあります。点Pは線分AB上をAからBまで動きます。APを1辺とする正方形と、PBを1辺とする正方形をつくるとき、2つの正方形の面積の和が${K}cm${sup(2)}になるのは、APの長さが何cmのときですか。すべて答えなさい。`
   :`長さ${L}cmの線分ABがあります。点Pは線分AB上をAからBまで動きます。縦の長さがAP、横の長さがPBの長方形をつくるとき、長方形の面積が${K}cm${sup(2)}になるのは、APの長さが何cmのときですか。すべて答えなさい。`;
  const L1=sq?[`AP = x cm とすると、PB = (${L} − x) cm で、0 < x < ${L}`,`x${sup(2)} + (${L} − x)${sup(2)} = ${K}`,`x${sup(2)} + ${L*L} − ${2*L}x + x${sup(2)} = ${K}`,`2x${sup(2)} − ${2*L}x + ${L*L-K} = 0`,`両辺を2でわって　x${sup(2)} − ${L}x + ${c} = 0`]
   :[`AP = x cm とすると、PB = (${L} − x) cm で、0 < x < ${L}`,`x(${L} − x) = ${K}`,`${L}x − x${sup(2)} = ${K}`,`x${sup(2)} − ${L}x + ${c} = 0`];
  return P(q,`${x1}cm、${x2}cm`,eqLines(...L1,`(x − ${x1})(x − ${x2}) = 0`,`x = ${x1}、x = ${x2}`,`どちらも 0 < x < ${L} を満たすので、APの長さは ${x1}cm と ${x2}cm`))}return null});
