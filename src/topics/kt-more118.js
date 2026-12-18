/* --- 定期アップデート117：立方体の3つの頂点を結ぶ三角形と、頂点から平面までの距離 --- */
addVariants('t3_pyth','space',
 d=>{const a=d===2?pick([3,6,9]):R(2,9);const s=32/a;const {f,B,T}=prismFig([[0,0],[a,0],[a,a],[0,a]],a,s);
  const Ap=T[0],Bp=T[1],Cp=T[2],Fp=B[1];const cen=vmid(vmid(T[0],T[2]),vmid(B[0],B[2]));
  f.seg(Ap,Cp,{w:0.35}).seg(Cp,Fp,{w:0.35}).seg(Fp,Ap,{w:0.35});if(d===2)f.seg(Bp,vmid(vmid(Ap,Cp),Fp),{w:0.3,dash:'1.2 1'});
  ['A','B','C','D'].forEach((n,i)=>f.lab(T[i],n,i===1?T[0]:cen,3));['E','F','G','H'].forEach((n,i)=>f.lab(B[i],n,i===3?B[0]:cen,3));f.side(B[0],B[1],a+'cm',T[2],3,{size:3});
  const ac=rt(2,a),S=rootTerm(a*a,2,3);
  if(d===0)return P(`右の図のように、1辺が${a}cmの立方体ABCD－EFGHの3つの頂点A、C、Fを結んで△ACFをつくります。<br>(1) ACの長さを求めなさい。<br>(2) △ACFはどんな三角形ですか。`,`(1) ${ac}cm (2) 正三角形`,eqLines(`(1) △ABCは∠B = 90° の直角二等辺三角形なので AC${sup(2)} = ${a}${sup(2)} + ${a}${sup(2)} = ${2*a*a}`,`AC > 0 なので AC = ${ac}（cm）`,`(2) AF、CF も、AC と同じ大きさの正方形の面の対角線なので AF = CF = ${ac}cm`,`3辺が等しいので、△ACFは正三角形`),{fig:f.svg()});
  if(d===1)return P(`右の図のように、1辺が${a}cmの立方体ABCD－EFGHの3つの頂点A、C、Fを結んで△ACFをつくります。△ACFの面積を求めなさい。`,`${S}cm${sup(2)}`,eqLines(`AC、CF、FA はどれも1辺${a}cmの正方形の対角線なので、長さはすべて ${ac}cm`,`△ACFは1辺 ${ac}cm の正三角形`,`頂点Aから辺CFに垂線をひくと、30°、60°、90° の直角三角形ができるので`,`高さ = ${ac} × ${fS('√3',2)} = ${rootTerm(a,2,6)}（cm）`,`面積 = ${fr(1,2)} × ${ac} × ${rootTerm(a,2,6)} = ${S}（cm${sup(2)}）`),{fig:f.svg()});
  const vol=fr(a*a*a,6),h=rootTerm(a,3,3);
  return P(`右の図のように、1辺が${a}cmの立方体ABCD－EFGHの3つの頂点A、C、Fを結んで△ACFをつくります。<br>(1) 三角すいB－ACFの体積を求めなさい。<br>(2) 頂点Bから△ACFをふくむ平面にひいた垂線の長さを求めなさい。`,`(1) ${vol}cm${sup(3)} (2) ${h}cm`,eqLines(`(1) 底面を直角二等辺三角形ABC、高さをBFと見ると`,`体積 = ${fr(1,3)} × ${fr(1,2)} × ${a} × ${a} × ${a} = ${vol}（cm${sup(3)}）`,`(2) △ACFは1辺 ${ac}cm の正三角形なので、面積は ${S}cm${sup(2)}`,`垂線の長さを h cm とすると、底面を△ACFと見た体積も同じなので`,`${fr(1,3)} × ${S} × h = ${vol}`,`両辺に3をかけて ${S} × h = ${fr(a*a*a,2)}`,`h = ${fr(a*a*a,2)} × ${a%2===0?fS(1,(a*a/2)+'√3'):fS(2,a*a+'√3')} = ${fS(a,'√3')} = ${h}（cm）`),{fig:f.svg()})});
