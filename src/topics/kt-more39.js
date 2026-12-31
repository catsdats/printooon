/* --- 定期アップデート36：ばねののび（比例と変域）・連続する3つの奇数 --- */
addVariants('t1_propg','use',
 d=>{if(d!==1)return null;for(let t=0;t<300;t++){const w=pick([10,20,25,40,50]),c=R(1,6);const g=gcd(c,w);const kn=c/g,kd=w/g;const Yv=R(2,15)*(kd>1?1:1)/2;const xv=Yv*w/c;if(!Number.isInteger(xv)||xv===w||Yv*2%1)continue;const L=pick([12,15,18,20]);const xm=L*w/c;if(!Number.isInteger(xm)||xm<=xv)continue;
  const kT=kd===1?String(kn):fr(kn,kd);const yT=Number.isInteger(Yv)?Yv:dec(Yv,1);
  return P(`あるばねに ${X} g のおもりをつるしたときのばねののびを ${Y} cm とすると、${Y} は ${X} に比例し、${w}gのおもりをつるすと ${c}cmのびました。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) ばねが ${yT}cmのびたとき、つるしたおもりは何gですか。<br>(3) このばねは、のびが ${L}cmまでなら正しく使えます。正しく使えるときの ${X} の変域を、不等号を使って表しなさい。`,`(1) ${Y} = ${kT}${X}　(2) ${xv}g　(3) 0 ≦ ${X} ≦ ${xm}`,
   eqLines(`(1) ${Y} = ${MI('a')}${X} に ${X} = ${w}、${Y} = ${c} を代入して　${c} = ${w}${MI('a')}、${MI('a')} = ${c} × ${fr(1,w)} = ${kT}`,`(2) ${yT} = ${kT}${X}、${X} = ${yT} × ${kn===1?kd:fr(kd,kn)} = ${xv}`,`(3) ${Y} = ${L} のとき ${L} = ${kT}${X}、${X} = ${L} × ${kn===1?kd:fr(kd,kn)} = ${xm}。おもりの重さは0g以上なので　0 ≦ ${X} ≦ ${xm}`),{blanks:['(1)','(2)','(3)']})}return null});
addVariants('t3_quadword','num',
 d=>{if(d!==2)return null;const ev=pick([0,1]);const n=ev?pick([10,12,14,16,18,20]):pick([9,11,13,15,17,19,21]);const m=n*n-8*n-4;const kd=ev?'偶数':'奇数';
  return P(`連続する3つの正の${kd}があります。最も大きい数の2乗は、残りの2つの数の積の2倍より${m}小さくなります。この3つの${kd}を求めなさい。`,`${n-2}、${n}、${n+2}`,
   eqLines(`真ん中の${kd}を ${X} とすると、3つの${kd}は ${X} − 2、${X}、${X} + 2`,`(${X} + 2)${sup(2)} = 2${X}(${X} − 2) − ${m}`,`${X}${sup(2)} + 4${X} + 4 = 2${X}${sup(2)} − 4${X} − ${m}`,`${X}${sup(2)} − 8${X} − ${m+4} = 0`,`(${X} − ${n})(${X} + ${n-8}) = 0　→　${X} = ${n}、${mn(8-n)}`,`${X} − 2 は正の${kd}なので　${X} = ${n}`,`3つの${kd}は ${n-2}、${n}、${n+2}`))});
