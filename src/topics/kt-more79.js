/* --- 定期アップデート77：相似の位置と相似の中心・放物線と x 軸に平行な直線の交点 --- */
addVariants('t3_sim','cond',
 d=>{if(d!==0)return null;const k=pick([[2,3],[2,5],[3,4],[3,5],[4,5],[2,7]]);const m=R(1,3);const OA=k[0]*m,OAp=k[1]*m;const t=R(2,4);const AB=k[0]*t,ApBp=k[1]*t;
  return P(`次の問いに答えなさい。<br>(1) 2つの図形の対応する点どうしを通る直線がすべて1点 O に集まり、O から対応する点までの距離の比がすべて等しいとき、2つの図形は（ ア ）にあるといい、点 O を（ イ ）という。ア、イにあてはまることばを答えなさい。<br>(2) △ABC と △A′B′C′ は点 O を（ イ ）として（ ア ）にあり、点 A′ は半直線 OA 上にあります。OA = ${OA}cm、OA′ = ${OAp}cm、AB = ${AB}cm のとき、A′B′ の長さを求めなさい。`,`(1) ア 相似の位置　イ 相似の中心　(2) ${ApBp}cm`,
   eqLines('(1) ア 相似の位置、イ 相似の中心',`(2) 相似比は OA : OA′ = ${OA} : ${OAp}${OA===k[0]?'':` = ${k[0]} : ${k[1]}`}`,`AB : A′B′ = ${k[0]} : ${k[1]} より ${AB} : ${X} = ${k[0]} : ${k[1]}`,`${k[0]}${X} = ${AB*k[1]}、${X} = ${ApBp}（cm）`),{blanks:['(1) ア','イ','(2)']})});
addVariants('t3_parab','cross',
 d=>{if(d!==0)return null;const A=pick([[1,1],[2,1],[1,2],[1,3],[-1,1],[-2,1],[-1,2],[3,1]]);for(let i=0;i<40;i++){const t=R(1,4);const kn=A[0]*t*t;if(kn%A[1])continue;const k=kn/A[1];if(Math.abs(k)>48||Math.abs(k)<2)continue;
  const co=A[1]===1?cf(A[0]):(A[0]<0?'−':'')+fr(Math.abs(A[0]),A[1]);const ks=k<0?'−'+(-k):String(k);
  return P(`関数 ${Y} = ${co}${X}${sup(2)} のグラフと直線 ${Y} = ${ks} の交点を A、B とします。点 A の ${X} 座標は負、点 B の ${X} 座標は正です。<br>(1) 点 A、B の座標を求めなさい。<br>(2) 線分 AB の長さを求めなさい。ただし、座標の1目もりを1cmとします。`,`(1) A（−${t}, ${ks}）、B（${t}, ${ks}）　(2) ${2*t}cm`,
   eqLines(`${co}${X}${sup(2)} = ${ks} とおくと ${X}${sup(2)} = ${t*t}、${X} = ±${t}`,`(1) A（−${t}, ${ks}）、B（${t}, ${ks}）`,`(2) A、B は ${Y} 座標が等しいので、AB = ${t} − (−${t}) = ${2*t}（cm）`),{blanks:['(1)','(2)']})}return null});
