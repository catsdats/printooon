/* --- 定期アップデート61：平行な直線の式・x軸、y軸との交点から直線の式 --- */
addVariants('t2_linf','readgraph',
 d=>{if(d!==0)return null;let a,b0,p,q;do{a=pick([-4,-3,-2,-1,1,2,3,4]);b0=R(-6,6);p=R(-4,4);q=R(-6,6)}while(p===0||q===a*p+b0);const b=q-a*p;
  return P(`直線 ${Y} = ${lin(a,b0)} に平行で、点 (${mn(p)}, ${mn(q)}) を通る直線の式を求めなさい。`,`${Y} = ${lin(a,b)}`,
   eqLines(`平行な直線は傾きが等しいので、求める式を ${Y} = ${lin(a,0)} + ${MI('b')} とおく`,`点 (${mn(p)}, ${mn(q)}) を通るので　${mn(q)} = ${a===1?'':a===-1?'−':mn(a)}${a===1||a===-1?pn(p):' × '+pn(p)} + ${MI('b')}`,`${MI('b')} = ${mn(q)} − ${pn(a*p)} = ${mn(b)}`,`よって　${Y} = ${lin(a,b)}`))},
 d=>{if(d!==1)return null;let s,t;s=pick([-6,-4,-3,-2,2,3,4,6]);t=pick([-6,-4,-3,-2,2,3,4,6]);let n=-t,dd=s;if(dd<0){n=-n;dd=-dd}
  const slope=dd/gcd(Math.abs(n),dd)===1?mn(n/gcd(Math.abs(n),dd)):fr(n/gcd(Math.abs(n),dd),dd/gcd(Math.abs(n),dd));
  return P(`x軸と点 (${mn(s)}, 0) で交わり、y軸と点 (0, ${mn(t)}) で交わる直線の式を求めなさい。`,`${Y} = ${lin([n,dd],t)}`,
   eqLines(`y軸との交点が (0, ${mn(t)}) なので、切片は ${mn(t)}`,`2点 (${mn(s)}, 0)、(0, ${mn(t)}) を通るので、傾きは <span class="frac"><span class="top">${mn(t)} − 0</span><span class="bottom">0 − ${pn(s)}</span></span> = ${slope}`,`よって　${Y} = ${lin([n,dd],t)}`))});
