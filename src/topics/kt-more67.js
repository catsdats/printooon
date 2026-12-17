/* --- 定期アップデート65：二等辺三角形の頂角と底角 --- */
addVariants('t2_quad','iso',
 d=>{if(d!==0)return null;const b=pick([42,46,48,52,54,56,58,62,64,66,68,72,74]);const a=180-2*b;const k=a-b;if(k===0)return null;
  const rel=k>0?`∠A は ∠B より ${k}° 大きい`:`∠A は ∠B より ${-k}° 小さい`;
  return P(`AB = AC の二等辺三角形ABCで、${rel}です。∠A、∠B の大きさをそれぞれ求めなさい。`,`∠A = ${a}°、∠B = ${b}°`,
   eqLines(`二等辺三角形の底角は等しいので　∠C = ∠B`,`∠B = ${X}° とすると、∠A = (${X} ${k>0?'+ '+k:'− '+(-k)})°`,`三角形の内角の和は180° なので　${X} ${k>0?'+ '+k:'− '+(-k)} + ${X} + ${X} = 180`,`3${X} = ${180-k}　より　${X} = ${b}`,`∠A = ${a}°、∠B = ${b}°`),{blanks:['∠A','∠B']})});
addVariants('t2_quad','para',
 d=>{if(d!==0)return null;const [p,q]=pick([[2,1],[3,2],[4,1],[5,1],[5,4],[7,2],[7,3],[7,5],[11,7],[13,5]]);const u=180/(p+q);if(!Number.isInteger(u))return null;const A=p*u,Bv=q*u;
  return P(`平行四辺形ABCDで、∠A : ∠B = ${p} : ${q} です。∠A、∠B、∠C、∠D の大きさをそれぞれ求めなさい。`,`∠A = ${A}°、∠B = ${Bv}°、∠C = ${A}°、∠D = ${Bv}°`,
   eqLines(`平行四辺形の となり合う角の和は180° なので　∠A + ∠B = 180°`,`∠A = 180° × ${fr(p,p+q)} = ${A}°、∠B = 180° × ${fr(q,p+q)} = ${Bv}°`,`平行四辺形の2組の対角はそれぞれ等しいので　∠C = ∠A = ${A}°、∠D = ∠B = ${Bv}°`),{blanks:['∠A','∠B','∠C','∠D']})});
