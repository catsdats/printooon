/* --- 定期アップデート163：円と相似（辺の比）、直角三角形を斜辺を軸に回転、等積変形でx軸上の点 --- */
(function(){
/* 円周上の4点・2つの三角形の辺の比（標準） */
addVariants('t3_circ','simc',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const p=R(2,5),q=R(2,7);if(p===q||gcd(p,q)!==1)continue;const u=R(1,3),s=R(1,3);const AB=p*u,DC=q*u,PA=p*s,PD=q*s;if(AB===PA)continue;
   return P(`円周上に4点A、B、C、Dがあり、線分ACと線分BDが点Pで交わっています。AB = ${AB}cm、DC = ${DC}cm、PA = ${PA}cm のとき、線分PDの長さを求めなさい。`,
    `${PD}cm`,
    eqLines(`△ABPと△DCPで、弧BCに対する円周角は等しいので　∠BAP = ∠CDP`,`対頂角は等しいので　∠APB = ∠DPC`,`2組の角がそれぞれ等しいので　△ABP ∽ △DCP`,`対応する辺の比は等しいので　AB : DC = PA : PD`,`${AB} : ${DC} = ${PA} : PD`,`${AB} × PD = ${DC} × ${PA} = ${DC*PA}`,`PD = ${DC*PA} × ${fr(1,AB)} = ${PD}（cm）`),
    {model:{AB,DC,PA,PD},blanks:['答え']})}return null});
/* 直角三角形を斜辺を軸に1回転（発展） */
addVariants('t1_solid','rotate',
 d=>{if(d!==2)return null;
  const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]);
  const hn=a*b,hd=c;/* CH = ab/c */
  const vn=hn*hn*c,vd=3*hd*hd;const g=gcd(vn,vd);
  return P(`∠C = 90°、AC = ${b}cm、BC = ${a}cm、AB = ${c}cm の直角三角形ABCを、斜辺ABを軸として1回転させてできる立体の体積を求めなさい。（円周率はπ）`,
   `${fr(vn,vd)}πcm³`.replace(/^1π/,'π'),
   eqLines(`点Cから辺ABに垂線CHをひくと、できる立体は、底面の半径がCHの2つの円すいを、底面どうしで合わせた形になる`,`△ABCの面積を2通りに表すと　${fr(1,2)} × ${c} × CH = ${fr(1,2)} × ${b} × ${a}`,`${c} × CH = ${b*a}`,`CH = ${b*a} × ${fr(1,c)} = ${fr(hn,hd)}（cm）`,`2つの円すいの高さはAHとBHで、AH + BH = AB = ${c}cm だから`,`体積は　${fr(1,3)} × π × (${fr(hn,hd)})² × AH + ${fr(1,3)} × π × (${fr(hn,hd)})² × BH`,`= ${fr(1,3)} × π × ${fr(hn*hn,hd*hd)} × ${c} = ${fr(vn,vd)}π（cm³）`),
   {model:{a,b,c,vn:vn/g,vd:vd/g},blanks:['答え']})});
/* 等積変形でx軸上の点を求める（発展） */
addVariants('t2_linf','area',
 d=>{if(d!==2)return null;
  for(let t=0;t<400;t++){const b1=R(1,4),b2=R(2,8),a1=R(2,9),a2=R(1,6);if(a1*b2<=a2*b1)continue;if((a2*b1)%b2)continue;const px=a1-a2*b1/b2;if(px<=0||px===a1)continue;if(gcd(b1,b2)!==1)continue;
   const m=fr(b2,b1),c2=a2*b1-b2*a1;/* y = (b2/b1)x + c2/b1 */
   return P(`原点をO、2点を A(${a1}, ${a2})、B(${b1}, ${b2}) とします。x 軸上の x 座標が正の部分に点Pをとり、△OPBの面積が△OABの面積と等しくなるようにします。点Pの座標を求めなさい。`,
    `(${px}, 0)`,
    eqLines(`△OABと△OPBは、辺OBが共通なので、点Aを通り直線OBに平行な直線上に点Pをとれば、高さが等しくなり面積も等しくなる`,`直線OBの傾きは　${m}`,`点Aを通り、傾きが ${m} の直線の式を y = ${m}x + b とすると、${a2} = ${m} × ${a1} + b より　b = ${fr(c2,b1)}`,`この直線と x 軸との交点は、0 = ${m}x ${c2<0?'−':'+'} ${fr(Math.abs(c2),b1)} を解いて　x = ${px}`,`よって　P(${px}, 0)`),
    {model:{a1,a2,b1,b2,px},blanks:['答え']})}return null});
})();
