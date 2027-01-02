/* --- 定期アップデート53：直線と座標軸で囲まれた三角形・正多角形の回転移動 --- */
addVariants('t2_linf','area',
 d=>{if(d!==0)return null;for(let t=0;t<200;t++){const a=pick([-3,-2,-1,1,2,3]),xi=pick([-6,-4,-3,-2,2,3,4,6]);const b=-a*xi;if(b===0||Math.abs(b)>12)continue;const S=Math.abs(xi*b)/2;if(!Number.isInteger(S*2))continue;const nm=v=>v<0?'−'+(-v):String(v);
  const eq=`${Y} = ${a===1?'':a===-1?'−':nm(a)}${X} ${b>0?'+ '+b:'− '+(-b)}`;
  return P(`直線 ${eq} と ${X} 軸、${Y} 軸で囲まれた三角形の面積を求めなさい。ただし、座標の1目もりを1cmとします。`,`${Number.isInteger(S)?S:fr(2*S,2)}cm${sup(2)}`,
   eqLines(`${Y} 軸との交点は、切片から（0, ${nm(b)}）`,`${X} 軸との交点は、${Y} = 0 を代入して　0 = ${a===1?'':a===-1?'−':nm(a)}${X} ${b>0?'+ '+b:'− '+(-b)}`,...(a===1?[]:[`${a===-1?'−':nm(a)}${X} = ${nm(-b)}`]),`${X} = ${Math.abs(a)===1?nm(xi):nm(-b)+' × '+(a<0?'('+fr(1,a)+')':fr(1,a))+' = '+nm(xi)}　より（${nm(xi)}, 0）`,`面積は　${fr(1,2)} × ${Math.abs(xi)} × ${Math.abs(b)} = ${Number.isInteger(S)?S:fr(2*S,2)}（cm${sup(2)}）`))}return null});

addVariants('t1_plane','move',
 d=>{if(d!==1)return null;const kind=R(0,1);const n=kind===0?pick([3,4,5,6,8]):pick([5,6,8,9,10,12]);const nm=KANJ(n);const PG=n===4?'正方形':'正'+nm+'角形';const a=360/n;const k=R(2,n-1);const L='ABCDEFGHIJKL';const vs=L.slice(0,n).split('').join('、');
  if(kind===0)return P(`${PG}を、その中心を回転の中心として回転移動させます。もとの${PG}にぴったり重なる回転の角度のうち、0° より大きく 360° より小さいものをすべて求めなさい。`,Array.from({length:n-1},(_,i)=>`${a*(i+1)}°`).join('、'),
   eqLines(`${PG}の中心と頂点を結ぶと、中心のまわりの 360° が ${n} 等分される。`,`1つ分は 360 ÷ ${n} = ${a}（°）なので、${a}° の倍数だけ回転すると重なる。`));
  return P(`${PG}の頂点を、時計の針の回転と反対の向きに順に ${vs} とします。この${PG}を、その中心を回転の中心として、時計の針の回転と反対の向きに ${a*k}° 回転移動させると、頂点Aはどの頂点に重なりますか。`,`頂点${L[k]}`,
   eqLines(`中心のまわりの 360° は ${n} 等分されるので、となりの頂点まで回転する角度は 360 ÷ ${n} = ${a}（°）`,`${a*k} ÷ ${a} = ${k} なので、頂点 ${k} つ分進み、Aは${L[k]}に重なる。`))});
