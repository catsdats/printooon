/* --- 定期アップデート82：変化の割合が等しくなる a・放物線上の2点と平行四辺形 --- */
addVariants('t3_parab','range',
 d=>{if(d!==2)return null;for(let t=0;t<300;t++){const m=R(-4,3),k=R(1,4),n=m+k;if(m+n===0||m===0||n===0)continue;const ca=c=>c===1?'':c;const p=pick([-6,-4,-3,-2,-1,1,2,3,4,6]),q=R(-5,5);const g=gcd(Math.abs(p),Math.abs(m+n));const an=p/g,ad=(m+n)/g;const A=ad<0?[-an,-ad]:[an,ad];if(A[1]>4||Math.abs(A[0])>4)continue;
  return P(`関数 ${Y} = ${MI('a')}${X}${sup(2)} について、${X} の値が ${mn(m)} から ${mn(n)} まで増加するときの変化の割合は、一次関数 ${Y} = ${lin(p,q)} の変化の割合と等しくなります。${MI('a')} の値を求めなさい。`,`${MI('a')} = ${fr(A[0],A[1])}`,
   eqLines(`${X} = ${mn(m)} のとき ${Y} = ${ca(m*m)}${MI('a')}、${X} = ${mn(n)} のとき ${Y} = ${ca(n*n)}${MI('a')}`,`変化の割合は　(${ca(n*n)}${MI('a')} − ${ca(m*m)}${MI('a')}) ÷ (${pn(n)} − ${pn(m)}) = ${(n*n-m*m)/k===1?'':(n*n-m*m)/k===-1?'−':mn((n*n-m*m)/k)}${MI('a')}`,`一次関数の変化の割合は傾きの ${mn(p)} なので　${(n*n-m*m)/k===1?'':(n*n-m*m)/k===-1?'−':mn((n*n-m*m)/k)}${MI('a')} = ${mn(p)}`,`${MI('a')} = ${fr(A[0],A[1])}`))}return null});
addVariants('t3_parab','cross',
 d=>{if(d!==1)return null;for(let t=0;t<300;t++){const a=pick([[1,1],[1,2],[2,1],[1,3],[1,4]]),s=R(1,4),u=R(1,4);const ya=a[0]*s*s/a[1],yb=a[0]*u*u/a[1];if(!Number.isInteger(ya)||!Number.isInteger(yb)||s===u)continue;
  const C=[u-s,ya+yb];
  return P(`関数 ${yeq(a)} のグラフ上に、${X} 座標が ${mn(-s)} の点Aと、${X} 座標が ${u} の点Bがあります。原点をOとし、四角形OACBが平行四辺形になるように点Cをとります。<br>(1) 点A、Bの座標を求めなさい。<br>(2) 点Cの座標を求めなさい。`,`(1) A(${mn(-s)}, ${ya})、B(${u}, ${yb})　(2) C(${mn(C[0])}, ${C[1]})`,
   eqLines(`(1) ${X} = ${mn(-s)} を代入して ${Y} = ${ya}、${X} = ${u} を代入して ${Y} = ${yb}`,`(2) 平行四辺形OACBでは OA ∥ BC、OA = BC なので、点Oから点Aへの移動と、点Bから点Cへの移動は同じ`,`Oから A へは、左へ ${s}、上へ ${ya} 移動するので、BからCも左へ ${s}、上へ ${ya} 移動して、C の座標は (${u} − ${s}, ${yb} + ${ya}) = (${mn(C[0])}, ${C[1]})`),{blanks:['(1)','(2)']})}return null});
