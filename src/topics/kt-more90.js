/* --- 定期アップデート89：直線上の点Pと三角形の面積から座標を求める --- */
addVariants('t2_linf','area',
 d=>{if(d!==1)return null;for(let t=0;t<200;t++){const m=R(1,3),p=R(2,8);const n=m*p;const xP=R(1,p-1),yP=n-m*xP;const useA=R(0,1)===1;const k=useA?p*yP/2:n*xP/2;if(!Number.isInteger(k))continue;
  const mx=m===1?'−'+X:'−'+m+X;const line=`${Y} = ${mx} + ${n}`;
  const q=`直線ℓ：${line} と ${useA?X+' 軸':Y+' 軸'}との交点を${useA?'A':'B'}とし、原点をOとします。直線ℓ上に、${X} 座標も ${Y} 座標も正である点Pをとります。△${useA?'OAP':'OBP'}の面積が${k}cm${sup(2)}になるとき、点Pの座標を求めなさい。ただし、座標の1目もりを1cmとします。`;
  const L=useA?[`${Y} = 0 を代入して　0 = ${mx} + ${n}　${X} = ${p}　よって A(${p}, 0)、OA = ${p} cm`,`△OAPの底辺をOAとすると、高さは点Pの ${Y} 座標になる`,`点Pの ${Y} 座標を t とすると　${fr(1,2)} × ${p} × t = ${k}　t = ${yP}`,`${Y} = ${yP} を ℓ の式に代入して　${yP} = ${mx} + ${n}　${X} = ${xP}`]
   :[`${X} = 0 を代入して　${Y} = −${m===1?'':m+' × '}0 + ${n} = ${n}`,`よって B(0, ${n})、OB = ${n} cm`,`△OBPの底辺をOBとすると、高さは点Pの ${X} 座標になる`,`点Pの ${X} 座標を s とすると　${fr(1,2)} × ${n} × s = ${k}　s = ${xP}`,`${X} = ${xP} を ℓ の式に代入して　${Y} = ${m===1?'−':'−'+m+' × '}${xP} + ${n} = ${yP}`];
  return P(q,`P(${xP}, ${yP})`,eqLines(...L,`よって　P(${xP}, ${yP})`))}return null});
