/* --- 定期アップデート68：x軸・y軸との交点／データに1人加わったときの四分位数 --- */
addVariants('t2_linf','draw',
 d=>{if(d!==1)return null;for(let t=0;t<200;t++){const a=pick([-4,-3,-2,-1,1,2,3,4]),p=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);const b=-a*p;if(Math.abs(b)>12)continue;
  const eq=`${Y} = ${cf(a)}${X} ${b>0?'+ '+b:'− '+(-b)}`;
  return P(`一次関数 ${eq} のグラフと、${X} 軸、${Y} 軸との交点の座標を、それぞれ求めなさい。`,`${X} 軸との交点 (${mn(p)}, 0)、${Y} 軸との交点 (0, ${mn(b)})`,
   eqLines(`${Y} 軸との交点の ${Y} 座標は切片なので　(0, ${mn(b)})`,`${X} 軸との交点は ${Y} = 0 のときなので　0 = ${cf(a)}${X} ${b>0?'+ '+b:'− '+(-b)}`,...(a===1?[]:[`${cf(a)}${X} = ${mn(-b)}`]),`${X} = ${Math.abs(a)===1?mn(p):mn(-b)+' × '+(a<0?'('+fr(1,a)+')':fr(1,a))+' = '+mn(p)}`,`よって　(${mn(p)}, 0)`),{blanks:[`${X} 軸との交点`,`${Y} 軸との交点`]})}return null});
addVariants('t2_box','quart',
 d=>{if(d!==2)return null;const nm=v=>Number.isInteger(v)?String(v):v.toFixed(1);for(let t=0;t<300;t++){const v=Array.from({length:11},()=>R(8,30)).sort((x,y)=>x-y);const x=R(v[10]+1,v[10]+12);
  const q1o=v[2],q2o=v[5],q3o=v[8];const w=[...v,x];const q1=(w[2]+w[3])/2,q2=(w[5]+w[6])/2,q3=(w[8]+w[9])/2;if(q1===q1o&&q3===q3o)continue;if(q2===q2o)continue;
  return P(`次のデータは、11人の生徒の1週間の読書時間（時間）を小さい順に並べたものです。<br><span class="kt-data">${v.join('、')}</span><br>ここに、読書時間が${x}時間の生徒が1人加わり、12人のデータになりました。12人のデータの中央値と四分位範囲を求めなさい。`,
   `中央値 ${nm(q2)}時間、四分位範囲 ${nm(q3-q1)}時間`,
   eqLines(`12人のデータは　${w.join('、')}`,`中央値は6番目と7番目の平均なので　(${w[5]} + ${w[6]}) ÷ 2 = ${nm(q2)}（時間）`,`第1四分位数は前半6人の中央値なので　(${w[2]} + ${w[3]}) ÷ 2 = ${nm(q1)}`,`第3四分位数は後半6人の中央値なので　(${w[8]} + ${w[9]}) ÷ 2 = ${nm(q3)}`,`四分位範囲は　${nm(q3)} − ${nm(q1)} = ${nm(q3-q1)}（時間）`),{blanks:['中央値','四分位範囲']})}return null});
