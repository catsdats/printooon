/* --- 定期アップデート105：比例のグラフ上の点と三角形の面積 --- */
addVariants('t1_propg','readgraph',
 d=>{if(d!==1)return null;const nm=v=>v<0?'−'+(-v):String(v);
  for(let t=0;t<200;t++){const m=pick([2,3,4,5]),n=pick([1,2,3,4,5,6,-1,-2,-3,-4,-5])*1;if(gcd(Math.abs(n),m)!==1)continue;
   const p=m*pick([1,2]),q=n*p/m;const k=m*pick([2,3,4]);if(k===p)continue;const yk=n*k/m;const S=k*Math.abs(yk)/2;if(!Number.isInteger(S)||Math.abs(yk)>20)continue;
   const aS=fr(n,m);
   return P(`比例 ${Y} = <i>a</i>${X} のグラフが、点A（${p}, ${nm(q)}）を通っています。原点をOとします。<br>(1) <i>a</i> の値を求めなさい。<br>(2) このグラフ上で、${X} 座標が ${k} である点をPとします。点Pの ${Y} 座標を求めなさい。<br>(3) (2)の点Pから ${X} 軸に垂線PHをひきます。△OPH の面積を求めなさい。ただし、座標の1目もりを 1cm とします。`,
    `(1) <i>a</i> = ${aS}　(2) ${nm(yk)}　(3) ${S}cm²`,
    eqLines(`(1) ${Y} = <i>a</i>${X} に ${X} = ${p}、${Y} = ${nm(q)} を代入して、${nm(q)} = ${p}<i>a</i>、<i>a</i> = ${aS}`,
     `(2) ${Y} = ${aS} × ${k} = ${nm(yk)}`,
     `(3) H(${k}, 0) なので、OH = ${k}cm、PH = ${Math.abs(yk)}cm`,
     `△OPH = 1/2 × ${k} × ${Math.abs(yk)} = ${S}（cm²）`),{blanks:['(1)','(2)','(3)']})}
  return null});
