/* --- 定期アップデート91：平行四辺形の4つ目の頂点の座標 --- */
addVariants('t1_propg','coord',
 d=>{if(d!==2)return null;const f=v=>v<0?'−'+(-v):''+v;const pt=(x,y)=>`(${f(x)}, ${f(y)})`;
  let A,B,C,D,ok=false;for(let i=0;i<200&&!ok;i++){A=[R(-5,5),R(-5,5)];B=[R(-5,5),R(-5,5)];C=[R(-5,5),R(-5,5)];D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]];
   const cr=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);ok=Math.abs(cr)>=6&&Math.abs(D[0])<=7&&Math.abs(D[1])<=7&&D.every(v=>v!==0)&&(C[0]!==B[0])&&(C[1]!==B[1]);}
  if(!ok)return null;const dx=C[0]-B[0],dy=C[1]-B[1];const mv=(v,p,n)=>v>0?`${p}へ${v}`:`${n}へ${-v}`;
  return P(`座標平面上に3点 A${pt(...A)}、B${pt(...B)}、C${pt(...C)} があります。四角形ABCDが平行四辺形になるように点Dをとるとき、点Dの座標を求めなさい。`,`D${pt(...D)}`,
   eqLines(`平行四辺形では AD ∥ BC、AD = BC なので、点Bから点Cへの移動と同じだけ、点Aから移動した点がDになる`,`BからCへは　${mv(dx,'右','左')}、${mv(dy,'上','下')}`,`Aから同じだけ移動して　x座標 ${f(A[0])} ${dx<0?'−':'+'} ${Math.abs(dx)} = ${f(D[0])}、y座標 ${f(A[1])} ${dy<0?'−':'+'} ${Math.abs(dy)} = ${f(D[1])}`,`D${pt(...D)}`))});
