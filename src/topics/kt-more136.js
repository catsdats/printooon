/* --- 定期アップデート135：台形の対角線の交点を通る平行線、直角三角形の中の正方形、立方体の頂点を通る球、三角形の底辺と高さの二次方程式、円周角から弧の長さとおうぎ形の面積 --- */
(function(){
const piS=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?`${n===1?'':n}π`:`${fr(n,d)}π`};
/* 台形の対角線の交点を通り、底辺に平行な線分（発展） */
addVariants('t3_sim','para',
 d=>{if(d!==2)return null;
  const [a,b]=pick([[3,6],[4,12],[6,12],[10,15],[5,20],[9,18],[12,24],[8,24],[6,30]]);const g=gcd(a,b),eo=a*b/(a+b);
  return P(`AD ∥ BC の台形ABCDで、AD = ${a}cm、BC = ${b}cm です。対角線AC、BDの交点をOとし、点Oを通り辺BCに平行な直線と、辺AB、DCとの交点をそれぞれE、Fとします。<br>(1) AO : OC を最も簡単な整数の比で表しなさい。<br>(2) 線分EOの長さを求めなさい。<br>(3) 線分EFの長さを求めなさい。`,`(1) ${a/g} : ${b/g}　(2) ${eo}cm　(3) ${2*eo}cm`,
   eqLines(`(1) AD ∥ BC より △OAD ∽ △OCB なので　AO : OC = AD : CB = ${a} : ${b} = ${a/g} : ${b/g}`,`(2) △ABC で EO ∥ BC なので　EO : BC = AO : AC = ${a/g} : ${(a+b)/g}`,`EO = ${b} × ${fr(a,a+b)} = ${eo}（cm）`,`(3) △DBC で OF ∥ BC、DO : DB = AO : AC = ${a/g} : ${(a+b)/g} なので　OF = ${b} × ${fr(a,a+b)} = ${eo}（cm）`,`EF = EO + OF = ${eo} + ${eo} = ${2*eo}（cm）`),{model:{a,b},blanks:['(1)','(2)','(3)']})});
/* 直角三角形の中にある正方形の1辺（発展） */
addVariants('t3_sim','cond',
 d=>{if(d!==2)return null;
  const [p,q]=pick([[3,6],[4,12],[6,12],[10,15],[5,20],[12,24],[6,30],[12,36],[20,30]]);const sw=R(0,1),a=sw?q:p,b=sw?p:q,x=a*b/(a+b);
  return P(`∠C = 90° の直角三角形ABCで、AC = ${a}cm、BC = ${b}cm です。辺BC上に点D、辺AB上に点E、辺AC上に点Fをとり、四角形CDEFが正方形になるようにします。<br>(1) △AFE と相似な三角形を答えなさい。<br>(2) 正方形CDEFの1辺の長さを求めなさい。`,`(1) △ACB　(2) ${x}cm`,
   eqLines(`(1) FE ∥ CB なので、△AFE と △ACB で、∠A は共通、∠AFE = ∠ACB = 90°`,`2組の角がそれぞれ等しいので　△AFE ∽ △ACB`,`(2) 正方形の1辺を ${X} cm とすると　AF = ${a} − ${X}、FE = ${X}`,`AF : AC = FE : CB より　(${a} − ${X}) : ${a} = ${X} : ${b}`,`${b}(${a} − ${X}) = ${a}${X}　${a*b} − ${b}${X} = ${a}${X}　${a+b}${X} = ${a*b}　${X} = ${a*b} × ${fr(1,a+b)} = ${x}`),{model:{a,b},blanks:['(1)','(2)']})});
/* 立方体の8つの頂点を通る球（発展） */
addVariants('t3_pyth','space',
 d=>{if(d!==2)return null;
  const k=R(1,5),a=2*k;
  return P(`1辺が ${a}cm の立方体ABCD-EFGHがあります。8つの頂点がすべて、ある球の表面上にあります。<br>(1) 立方体の対角線AGの長さを求めなさい。<br>(2) この球の半径を求めなさい。<br>(3) この球の表面積を求めなさい。ただし、円周率は π とします。`,`(1) ${a}√3cm　(2) ${k===1?'':k}√3cm　(3) ${12*k*k}πcm${sup(2)}`,
   eqLines(`(1) AC${sup(2)} = ${a}${sup(2)} + ${a}${sup(2)} = ${2*a*a}、AG${sup(2)} = AC${sup(2)} + CG${sup(2)} = ${2*a*a} + ${a*a} = ${3*a*a}`,`AG ＞ 0 より　AG = ${a}√3（cm）`,`(2) 球の中心は立方体の対角線の中点で、対角線AGは球の直径になる`,`半径は　${a}√3 × ${fr(1,2)} = ${k===1?'':k}√3（cm）`,`(3) 4π × (${k===1?'':k}√3)${sup(2)} = 4π × ${3*k*k} = ${12*k*k}π（cm${sup(2)}）`),{model:{a},blanks:['(1)','(2)','(3)']})});
/* 三角形の底辺と高さ（基本） */
addVariants('t3_quadword','land',
 d=>{if(d!==0)return null;
  let h,k,S;do{h=R(3,14);k=R(1,8);S=h*(h+k)/2}while(!Number.isInteger(S));
  return P(`底辺の長さが、高さより ${k}cm 長い三角形があります。この三角形の面積が ${S}cm${sup(2)} のとき、高さを求めなさい。`,`${h}cm`,
   eqLines(`高さを ${X} cm とすると、底辺は (${X} + ${k}) cm`,`${fr(1,2)} × (${X} + ${k}) × ${X} = ${S}`,`${X}${sup(2)} + ${k===1?'':k}${X} − ${2*S} = 0`,`(${X} − ${h})(${X} + ${h+k}) = 0　${X} = ${h}、${X} = −${h+k}`,`${X} ＞ 0 なので　${X} = ${h}`),{model:{h,k}})});
/* 円周角から、弧の長さとおうぎ形の面積（標準） */
addVariants('t3_circ','arc',
 d=>{if(d!==1)return null;
  const a=pick([15,18,20,24,30,36,40,45,60]),r=R(3,12),c=2*a;
  return P(`半径 ${r}cm の円Oの周上に2点A、Bがあり、短い方の弧ABに対する円周角は ${a}° です。<br>(1) ∠AOB の大きさを求めなさい。<br>(2) 短い方の弧ABの長さを求めなさい。<br>(3) おうぎ形OABの面積を求めなさい。ただし、円周率は π とします。`,`(1) ${c}°　(2) ${piS(r*c,180)}cm　(3) ${piS(r*r*c,360)}cm${sup(2)}`,
   eqLines(`(1) 中心角は円周角の2倍なので　∠AOB = ${a}° × 2 = ${c}°`,`(2) 2π × ${r} × ${fr(c,360)} = ${piS(r*c,180)}（cm）`,`(3) π × ${r}${sup(2)} × ${fr(c,360)} = ${piS(r*r*c,360)}（cm${sup(2)}）`),{model:{a,r},blanks:['(1)','(2)','(3)']})});
})();
