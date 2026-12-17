/* --- 定期アップデート39：円柱と体積が等しい円錐の高さ・正方形の厚紙でつくる箱 --- */
addVariants('t1_solid','volume',
 d=>{if(d!==1)return null;for(let t=0;t<200;t++){const r=R(2,6),h=R(2,10),r2=R(2,6);if(r2===r)continue;const h2=3*r*r*h/(r2*r2);if(!Number.isInteger(h2)||h2>40)continue;
  return P(`底面の半径が${r}cm、高さが${h}cmの円柱と、底面の半径が${r2}cmの円錐があります。この2つの立体の体積が等しいとき、円錐の高さを求めなさい。（円周率はπ）`,`${h2}cm`,
   eqLines(`円柱の体積は　π × ${r}<sup>2</sup> × ${h} = ${r*r*h}π（cm<sup>3</sup>）`,`円錐の高さを ${X} cm とすると　${fr(1,3)} × π × ${r2}<sup>2</sup> × ${X} = ${r*r*h}π`,`${r2*r2%3===0?(r2*r2/3)+X:fr(r2*r2,3)+X} = ${r*r*h}`,`${X} = ${h2}`))}return null});
addVariants('t3_quadword','land',
 d=>{if(d!==1)return null;const a=pick([2,3,4,5]),y=pick(range(4,12).filter(v=>v!==2*a)),V=a*y*y,x=y+2*a;
  return P(`正方形の厚紙の四すみから、1辺が${a}cmの正方形を切り取り、残りを折り曲げてふたのない箱をつくったところ、箱の容積は${V}cm<sup>3</sup>になりました。もとの厚紙の1辺の長さを求めなさい。`,`${x}cm`,
   eqLines(`もとの厚紙の1辺を ${X} cm とすると、箱の底面は1辺 (${X} − ${2*a}) cm の正方形で、高さは ${a} cm`,`${a}(${X} − ${2*a})<sup>2</sup> = ${V}`,`(${X} − ${2*a})<sup>2</sup> = ${y*y}`,`${X} − ${2*a} = ±${y}`,`${X} = ${x}、${X} = ${2*a-y<0?'−'+(y-2*a):2*a-y}`,`箱の底面の1辺 ${X} − ${2*a} は正の数なので　${X} = ${x}`))});
