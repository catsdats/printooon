/* --- 定期アップデート48：二等辺三角形・平行四辺形の角を方程式で求める --- */
const _ex=(k,c)=>`${k===1?'':k}${MI('x')}${c>0?' + '+c:c<0?' − '+(-c):''}`;
addVariants('t2_quad','iso',
 d=>{if(d!==1)return null;for(let t=0;t<200;t++){const x=R(8,30),q=pick([2,3]),p=R(-10,30);const B=x+p;if(B<25||B>80||p===0)continue;const r=q*x-B;if(r<=0)continue;const A=180-2*B;
  return P(`AB = AC の二等辺三角形ABCで、∠B = (${_ex(1,p)})°、∠C = (${_ex(q,-r)})° です。<br>(1) ${MI('x')} の値を求めなさい。<br>(2) ∠A の大きさを求めなさい。`,`(1) ${MI('x')} = ${x}　(2) ${A}°`,
   eqLines(`(1) AB = AC より、底角は等しいので　${_ex(1,p)} = ${_ex(q,-r)}`,`${q}${MI('x')} − ${MI('x')} = ${p<0?'(−'+(-p)+')':p} + ${r}`,`${q-1===1?'':q-1}${MI('x')} = ${p+r}`+(q-1===1?'':`、${MI('x')} = ${x}`),`(2) ∠B = ∠C = ${x} ${p>0?'+ '+p:'− '+(-p)} = ${B}°　なので　∠A = 180° − ${B}° × 2 = ${A}°`),{blanks:['(1)','(2)']})}return null});
addVariants('t2_quad','para',
 d=>{if(d!==1)return null;for(let t=0;t<200;t++){const x=R(10,35),a=R(1,4),c=R(1,4);if(a===c)continue;const A=R(5,27)*5;if(A===90)continue;const b=A-a*x,e=(180-A)-c*x;if(b===0||e===0||Math.abs(b)>60||Math.abs(e)>60)continue;
  return P(`平行四辺形ABCDで、∠A = (${_ex(a,b)})°、∠B = (${_ex(c,e)})° です。<br>(1) ${MI('x')} の値を求めなさい。<br>(2) ∠C、∠D の大きさをそれぞれ求めなさい。`,`(1) ${MI('x')} = ${x}　(2) ∠C = ${A}°、∠D = ${180-A}°`,
   eqLines(`(1) 平行四辺形のとなりあう角の和は 180° なので　(${_ex(a,b)}) + (${_ex(c,e)}) = 180`,`${b+e===0?'':`${a+c}${MI('x')} ${b+e>0?'+ '+(b+e):'− '+(-(b+e))} = 180、`}${a+c}${MI('x')} = ${180-b-e}、${MI('x')} = ${x}`,`(2) ∠A = ${a===1?'':a+' × '}${x} ${b>0?'+ '+b:'− '+(-b)} = ${A}°、∠B = ${180-A}°。対角は等しいので　∠C = ∠A = ${A}°、∠D = ∠B = ${180-A}°`),{blanks:['(1)','(2)']})}return null});
