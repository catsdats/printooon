/* --- 定期アップデート120：座標平面上の図形の移動 --- */
addVariants('t1_plane','move',
 d=>{for(let t=0;t<200;t++){const pts=[];while(pts.length<3){const p=[R(-5,5),R(-5,5)];if(p[0]===0||p[1]===0)continue;if(pts.some(q=>q[0]===p[0]&&q[1]===p[1]))continue;pts.push(p)}
  const [A,B,C]=pts;const ar=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]);if(Math.abs(ar)<4)continue;
  const c=p=>`(${mn(p[0])}, ${mn(p[1])})`;const ctx=`座標平面上に、3点 A${c(A)}、B${c(B)}、C${c(C)} を頂点とする△ABCがあります。`;
  if(d===0){const dx=R(-6,6),dy=R(-6,6);if(dx===0||dy===0)continue;const T=p=>[p[0]+dx,p[1]+dy];if([T(A),T(B),T(C)].some(p=>Math.abs(p[0])>9||Math.abs(p[1])>9))continue;
   const mv=(v,pos,neg)=>v>0?`${pos}へ${v}`:`${neg}へ${-v}`;
   return P(ctx+`△ABCを平行移動して、点Aが点 A'${c(T(A))} に重なるようにしました。このとき、点B、Cが重なる点B'、C'の座標を求めなさい。`,`B'${c(T(B))}、C'${c(T(C))}`,eqLines(`点Aは A${c(A)} から A'${c(T(A))} へ、x 軸の方向に ${mn(dx)}、y 軸の方向に ${mn(dy)} だけ動いている（${mv(dx,'右','左')}、${mv(dy,'上','下')}）`,`平行移動では、どの点も同じ向きに同じ長さだけ動くので`,`B' の座標は (${mn(B[0])} + (${mn(dx)}), ${mn(B[1])} + (${mn(dy)})) = ${c(T(B))}`,`C' の座標は (${mn(C[0])} + (${mn(dx)}), ${mn(C[1])} + (${mn(dy)})) = ${c(T(C))}`))}
  if(d===1){const Y=p=>[-p[0],p[1]],XY=p=>[-p[0],-p[1]];
   return P(ctx+`<br>(1) △ABCを、y 軸を対称の軸として対称移動したとき、点Aが重なる点の座標を求めなさい。<br>(2) (1)で移した三角形を、さらに x 軸を対称の軸として対称移動したとき、はじめの点Aが重なる点の座標を求めなさい。<br>(3) はじめの△ABCを、1回の移動で(2)の三角形に重ねるには、どのように移動すればよいですか。`,`(1) ${c(Y(A))} (2) ${c(XY(A))} (3) 原点Oを中心として 180° 回転移動する（点対称移動）`,
    eqLines(`(1) y 軸について対称な点は、y 座標はそのままで、x 座標の符号が変わるので ${c(Y(A))}`,`(2) x 軸について対称な点は、x 座標はそのままで、y 座標の符号が変わるので ${c(XY(A))}`,`(3) 点Aと点${c(XY(A))}を結ぶ線分の中点は原点Oになる。B、Cについても同じなので、原点Oを中心とする点対称移動（180° の回転移動）`))}
  const Rt=p=>[-p[1],p[0]];if([A,B].some(p=>p[0]===p[1]||p[0]===-p[1]))continue;
  return P(ctx+`△ABCを、原点Oを中心として時計の針の回転と反対の向きに 90° 回転移動させました。点A、Bが重なる点A'、B'の座標を求めなさい。`,`A'${c(Rt(A))}、B'${c(Rt(B))}`,
   eqLines(`点Aから x 軸に垂線AHをひくと、OH = ${Math.abs(A[0])}、AH = ${Math.abs(A[1])} の直角三角形AOHができる`,`この直角三角形を原点Oを中心に 90° 回すと、OH は y 軸上に、AH は x 軸に平行になる`,`回転移動では OA = OA'、∠AOA' = 90° なので、A' の x 座標は ${mn(-A[1])}、y 座標は ${mn(A[0])}`,`A'${c(Rt(A))}`,`同じように考えて B'${c(Rt(B))}`,`（90° 回すと、点 (x, y) は点 (−y, x) に移る）`))}return null});
