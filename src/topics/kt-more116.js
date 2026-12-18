/* --- 定期アップデート115：正方形の対角線と、頂点から辺にひいた線分の交点の角 --- */
addVariants('t2_quad','special',
 d=>{const a=pick([16,18,20,22,24,25,26,28,30,32,34,35,36,38,40]);const s=34,e=s*Math.tan(a*Math.PI/180);
  const A=V(0,0),B=V(0,s),C=V(s,s),D=V(s,0),E=V(e,s),t=s/(e+s),F=V(t*e,t*s);
  const f=new Fig();f.poly([A,B,C,D],{w:0.45});f.seg(B,D,{w:0.4}).seg(A,E,{w:0.4});if(d===2)f.seg(F,C,{w:0.4});
  const ctr=vmid(A,C);f.lab(A,'A',ctr,3.4);f.lab(B,'B',ctr,3.4);f.lab(C,'C',ctr,3.4);f.lab(D,'D',ctr,3.4);f.text(vadd(E,V(0,3.8)),'E',{size:3.3});f.text(vadd(F,V(3.4,0.6)),'F',{size:3.3});
  f.ang(A,B,E,a+'°',{r:5});f.dot(F,{r:0.5});
  const lead=`右の図の正方形ABCDで、辺BC上に点Eをとり、線分AEと対角線BDの交点をFとします。∠BAE = ${a}° です。`;
  const s45=`正方形の対角線BDは ∠ABC（90°）を2等分するので、∠ABF = 45°`;
  if(d===0)return P(`${lead}次の角の大きさを求めなさい。<br>(1) ∠ABF<br>(2) ∠AFD`,`(1) 45°　(2) ${a+45}°`,
   eqLines(`(1) ${s45}`,`（△ABD は AB = AD の直角二等辺三角形と考えてもよい）`,`(2) ∠AFD は△ABFの外角なので、∠AFD = ∠BAF + ∠ABF = ${a}° + 45° = ${a+45}°`),{fig:f.svg(),blanks:['(1)','(2)']});
  if(d===1)return P(`${lead}次の角の大きさを求めなさい。<br>(1) ∠AFB<br>(2) ∠AEC`,`(1) ${135-a}°　(2) ${90+a}°`,
   eqLines(`(1) ${s45}`,`△ABFの内角の和より　∠AFB = 180° − (${a}° + 45°) = ${135-a}°`,`(2) △ABEで ∠ABE = 90° なので、∠AEB = 90° − ${a}° = ${90-a}°`,`∠AEC = 180° − ${90-a}° = ${90+a}°`,`（∠AEC は△ABEの外角なので、∠BAE + ∠ABE = ${a}° + 90° と求めてもよい）`),{fig:f.svg(),blanks:['(1)','(2)']});
  return P(`${lead}点Cと点Fを結びます。<br>(1) △ABF ≡ △CBF です。このときに使う合同条件を答えなさい。<br>(2) ∠BCF の大きさを求めなさい。<br>(3) ∠DFC の大きさを求めなさい。`,`(1) 2組の辺とその間の角がそれぞれ等しい　(2) ${a}°　(3) ${a+45}°`,
   eqLines(`(1) △ABFと△CBFで、AB = CB（正方形の辺）、BF は共通`,`対角線BDは ∠ABC を2等分するので、∠ABF = ∠CBF = 45°`,`2組の辺とその間の角がそれぞれ等しいので、△ABF ≡ △CBF`,`(2) 合同な図形の対応する角は等しいので、∠BCF = ∠BAF = ${a}°`,`(3) ∠DFC は△CBFの外角なので、∠DFC = ∠BCF + ∠CBF = ${a}° + 45° = ${a+45}°`),{fig:f.svg(),blanks:['(1)','(2)','(3)']})});
