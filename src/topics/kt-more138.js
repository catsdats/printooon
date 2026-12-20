/* --- 定期アップデート137：直角三角形を斜辺を軸に回転させた立体、所持金のやりとりと比、時計の針がえがく弧、相似な図形の周の長さの和、辺が軸に平行な長方形の頂点 --- */
(function(){
const piS=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?`${n===1?'':n}π`:`${fr(n,d)}π`};
const pt=(x,y)=>`(${mn(x)}, ${mn(y)})`;
/* 直角三角形を斜辺を軸に1回転させた立体（発展） */
addVariants('t3_pyth','space',
 d=>{if(d!==2)return null;
  const k=pick([1,2,3,5]),a=3*k,b=4*k,c=5*k;const sw=R(0,1),AC=sw?b:a,BC=sw?a:b;
  return P(`∠C = 90° の直角三角形ABCで、AC = ${AC}cm、BC = ${BC}cm です。頂点Cから辺ABに垂線CHをひきます。<br>(1) 線分CHの長さを求めなさい。<br>(2) △ABCを、辺ABを軸として1回転させてできる立体の体積を求めなさい。ただし、円周率は π とします。`,`(1) ${fr(a*b,c)}cm　(2) ${piS(a*a*b*b,3*c)}cm${sup(3)}`,
   eqLines(`(1) AB${sup(2)} = ${AC}${sup(2)} + ${BC}${sup(2)} = ${c*c}　AB ＞ 0 より　AB = ${c}（cm）`,`△ABCの面積を2通りに表して　${fr(1,2)} × ${c} × CH = ${fr(1,2)} × ${AC} × ${BC}　CH = ${a*b} × ${fr(1,c)} = ${fr(a*b,c)}（cm）`,`(2) できる立体は、底面の半径がCHで、高さがAH、BHの2つの円錐を合わせたもの`,`体積は　${fr(1,3)} × π × CH${sup(2)} × AH + ${fr(1,3)} × π × CH${sup(2)} × BH = ${fr(1,3)} × π × CH${sup(2)} × AB`,`= ${fr(1,3)} × π × (${fr(a*b,c)})${sup(2)} × ${c} = ${piS(a*a*b*b,3*c)}（cm${sup(3)}）`),{model:{a,b,c},blanks:['(1)','(2)']})});
/* 所持金のやりとりと比（標準） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const a=R(2,9),b=R(1,8);if(gcd(a,b)!==1||a===b)continue;const u=pick([50,100,200]),k=R(2,9),A=a*k*u,B=b*k*u,c=pick([100,200,300,400,500,600]);if(c>=A)continue;const A2=A-c,B2=B+c,g=gcd(A2,B2),p=A2/g,q=B2/g;if(p>12||q>12||p*b===q*a)continue;
   return P(`AさんとBさんの持っているお金の比は ${a} : ${b} でした。AさんがBさんに ${c} 円わたしたので、AさんとBさんの持っているお金の比は ${p} : ${q} になりました。はじめにAさんが持っていたお金は何円ですか。`,`${A} 円`,
    eqLines(`2人の持っているお金の合計は、わたす前とあとで変わらない`,`合計を ${X} 円とすると、はじめのAさんは ${X} × ${fr(a,a+b)}、わたしたあとのAさんは ${X} × ${fr(p,p+q)}`,`${X} × ${fr(a,a+b)} − ${c} = ${X} × ${fr(p,p+q)}`,`両辺に ${(a+b)*(p+q)/gcd(a+b,p+q)} をかけると　${cf((a+b)*(p+q)/gcd(a+b,p+q)*a/(a+b))}${X} − ${(a+b)*(p+q)/gcd(a+b,p+q)*c} = ${cf((a+b)*(p+q)/gcd(a+b,p+q)*p/(p+q))}${X}`,`${cf((a+b)*(p+q)/gcd(a+b,p+q)*a/(a+b)-(a+b)*(p+q)/gcd(a+b,p+q)*p/(p+q))}${X} = ${(a+b)*(p+q)/gcd(a+b,p+q)*c}　${X} = ${A+B}`,`はじめのAさんは　${A+B} × ${fr(a,a+b)} = ${A}（円）`),{model:{a,b,c,p,q,A}})}return null});
/* 時計の針の先がえがく弧の長さ（標準） */
addVariants('t1_plane','sector',
 d=>{if(d!==1)return null;
  const r=R(6,15),mins=pick([10,15,20,25,30,40,45,50]),ang=6*mins;
  return P(`時計の長針の長さは ${r}cm です。長針が ${mins} 分間に動くとき、次の問いに答えなさい。（円周率はπ）<br>(1) 長針が動く角度を求めなさい。<br>(2) 長針の先がえがく弧の長さを求めなさい。<br>(3) 長針が通過する部分の面積を求めなさい。`,`(1) ${ang}°　(2) ${piS(2*r*ang,360)}cm　(3) ${piS(r*r*ang,360)}cm${sup(2)}`,
   eqLines(`(1) 長針は60分で360°動くので、1分間に6°動く　6° × ${mins} = ${ang}°`,`(2) 2π × ${r} × ${fr(ang,360)} = ${piS(2*r*ang,360)}（cm）`,`(3) π × ${r}${sup(2)} × ${fr(ang,360)} = ${piS(r*r*ang,360)}（cm${sup(2)}）`),{model:{r,mins},blanks:['(1)','(2)','(3)']})});
/* 相似な図形の面積比と周の長さ（標準） */
addVariants('t3_sim','ratio',
 d=>{if(d!==1)return null;
  const [m,n]=pick([[2,3],[3,4],[3,5],[4,5],[1,2],[2,5],[5,6]]),k=R(4,12),sum=(m+n)*k;
  return P(`△ABC ∽ △DEF で、△ABC と △DEF の面積の比は ${m*m} : ${n*n} です。△ABC と △DEF の周の長さの和が ${sum}cm のとき、△ABC と △DEF の周の長さをそれぞれ求めなさい。`,`△ABC ${m*k}cm、△DEF ${n*k}cm`,
   eqLines(`面積の比 ${m*m} : ${n*n} = ${m}${sup(2)} : ${n}${sup(2)} なので、相似比は ${m} : ${n}`,`周の長さの比は相似比に等しく ${m} : ${n}`,`△ABC：${sum} × ${fr(m,m+n)} = ${m*k}（cm）、△DEF：${sum} × ${fr(n,m+n)} = ${n*k}（cm）`),{model:{m,n,k}})});
/* 辺が座標軸に平行な長方形の頂点（標準） */
addVariants('t1_propg','coord',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const x1=R(-6,5),y1=R(-6,5),x2=R(-6,6),y2=R(-6,6);if(x1===x2||y1===y2)continue;const w=Math.abs(x2-x1),h=Math.abs(y2-y1);if(w===h)continue;
   return P(`座標平面上に、4つの辺が x 軸、y 軸のどちらかに平行な長方形ABCDがあります。頂点Aの座標は ${pt(x1,y1)}、頂点Cの座標は ${pt(x2,y2)} で、辺ABは x 軸に平行です。座標の1目もりを1cmとします。<br>(1) 頂点B、Dの座標を答えなさい。<br>(2) 長方形ABCDの周の長さを求めなさい。<br>(3) 長方形ABCDの面積を求めなさい。`,`(1) B${pt(x2,y1)}、D${pt(x1,y2)}　(2) ${2*(w+h)}cm　(3) ${w*h}cm${sup(2)}`,
    eqLines(`(1) ABは x 軸に平行なので、Bの y 座標はAと同じ ${mn(y1)}、x 座標はCと同じ ${mn(x2)}　→　B${pt(x2,y1)}`,`Dの x 座標はAと同じ ${mn(x1)}、y 座標はCと同じ ${mn(y2)}　→　D${pt(x1,y2)}`,`(2) AB = ${w}cm、BC = ${h}cm なので　2 × (${w} + ${h}) = ${2*(w+h)}（cm）`,`(3) ${w} × ${h} = ${w*h}（cm${sup(2)}）`),{model:{x1,y1,x2,y2},blanks:['(1)','(2)','(3)']})}return null});
})();
