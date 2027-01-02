/* --- 定期アップデート114：変化の割合から x の値を求める --- */
addVariants('t3_parab','range',
 d=>{if(d===0)return null;const T=MI('t');
  for(let z=0;z<400;z++){
   const a=pick([1,2,3,-1,-2,-3,4,-4]),w=pick([1,2,3,4]),t=R(-6,5);if(t===0||t+w===0)continue;
   const k=a*(2*t+w);if(k===0||Math.abs(k)>40)continue;
   const inc=lin(2*a*w,a*w*w,'t'),rate=lin(2*a,a*w,'t');
   const tw=`${T} + ${w}`;
   const core=[`${X} = ${T} のとき ${Y} = ${cf(a)}${T}${sup(2)}、${X} = ${tw} のとき ${Y} = ${cf(a)}(${tw})${sup(2)}`,
    `${Y} の増加量は　${cf(a)}(${tw})${sup(2)} − ${a<0?'('+cf(a)+T+sup(2)+')':cf(a)+T+sup(2)} = ${cf(a)}${T}${sup(2)} ${lin(2*a*w,a*w*w,'t').replace(/^−/,'− ').replace(/^(?![−])/,'+ ')} ${a<0?'+':'−'} ${cf(Math.abs(a))}${T}${sup(2)} = ${inc}`,
    (w===1?`${X} の増加量は 1 なので、変化の割合は ${Y} の増加量と同じ ${rate}`:`${X} の増加量は ${w} なので、変化の割合は　(${inc}) × ${fr(1,w)} = ${rate}`),
    `${rate} = ${mn(k)}`,`${cf(2*a)}${T} = ${mn(k)} ${a*w>0?'− '+(a*w):'+ '+(-a*w)}`,`${cf(2*a)}${T} = ${mn(k-a*w)}`,(k-a*w===0?`${T} = 0`:`${T} = ${pn(k-a*w)} × ${2*a<0?'('+fr(1,2*a)+')':fr(1,2*a)} = ${mn(t)}`)];
   if(d===1)return P(`関数 ${Y} = ${cf(a)}${X}${sup(2)} について、${X} の値が ${T} から ${tw} まで増加するときの変化の割合は ${mn(k)} です。${T} の値を求めなさい。`,`${T} = ${mn(t)}`,eqLines(...core));
   // d===2：まず別の区間から a を求める
   const m=R(-4,3),n=m+R(1,4);if(m===0||n===0||m+n===0)continue;const r=a*(m+n);if(Math.abs(r)>40)continue;
   return P(`関数 ${Y} = ${MI('a')}${X}${sup(2)} について、${X} の値が ${mn(m)} から ${mn(n)} まで増加するときの変化の割合は ${mn(r)} です。また、${X} の値が ${T} から ${tw} まで増加するときの変化の割合は ${mn(k)} です。<br>(1) ${MI('a')} の値を求めなさい。<br>(2) ${T} の値を求めなさい。`,`(1) ${MI('a')} = ${mn(a)}　(2) ${T} = ${mn(t)}`,
    eqLines(`(1) ${X} = ${mn(m)} のとき ${Y} = ${cf(m*m)}${MI('a')}、${X} = ${mn(n)} のとき ${Y} = ${cf(n*n)}${MI('a')}`,`変化の割合は　(${cf(n*n)}${MI('a')} − ${cf(m*m)}${MI('a')}) × ${fr(1,n-m)} = ${cf(m+n)}${MI('a')}`,...(m+n===1?[`${MI('a')} = ${mn(a)}`]:[`${cf(m+n)}${MI('a')} = ${mn(r)}`,`${MI('a')} = ${pn(r)} × ${m+n<0?'('+fr(1,m+n)+')':fr(1,m+n)} = ${mn(a)}`]),`(2) ${Y} = ${cf(a)}${X}${sup(2)} で考える`,...core),{blanks:['(1)','(2)']})}
  return null});
