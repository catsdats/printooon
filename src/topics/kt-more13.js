/* ===== 型の追加 その13（定期アップデート 2026-12-17）：平行四辺形の対角線の交点を通る直線・ひし形（正方形）と正三角形 ===== */

/* --- 中2 平行四辺形：対角線の交点Oを通る直線（△OAE ≡ △OCF） --- */
addVariants('t2_quad','para',
 d=>{if(d!==1)return null;const b=R(7,12),a=R(2,b-3);let e;do{e=R(6,13)}while(e%2);const w=46,h=R(22,28),sx=R(8,14);
  const B=V(0,h),C=V(w,h),A=V(sx,0),D=V(sx+w,0),O=vmid(A,C);const E=vadd(A,V(w*a/b,0)),F=vsub(vmul(O,2),E);
  const f=new Fig();f.poly([A,B,C,D],{w:0.45});f.seg(A,C,{w:0.3}).seg(B,D,{w:0.3});f.seg(E,F,{w:0.4});f.dot(O,{r:0.5});
  f.lab(A,'A',O,3.4);f.lab(B,'B',O,3.4);f.lab(C,'C',O,3.4);f.lab(D,'D',O,3.4);f.text(vadd(E,V(0,-2.8)),'E',{size:3.3});f.text(vadd(F,V(0,3.2)),'F',{size:3.3});f.text(vadd(O,V(-3.4,0.4)),'O',{size:3.2});
  return P(`右の図の平行四辺形ABCDで、対角線の交点Oを通る直線が辺AD、BCと交わる点をそれぞれE、Fとします。AD = ${b}cm、AE = ${a}cm、EF = ${e}cm のとき、次の長さを求めなさい。<br>(1) BF　(2) OF`,`(1) ${b-a}cm　(2) ${e/2}cm`,eqLines('△OAE と △OCF で、平行四辺形の対角線はそれぞれの中点で交わるので OA = OC','AD ∥ BC より錯角は等しいので ∠OAE = ∠OCF、対頂角は等しいので ∠AOE = ∠COF','1組の辺とその両端の角がそれぞれ等しいので △OAE ≡ △OCF',`(1) CF = AE = ${a}cm、BC = AD = ${b}cm より BF = ${b} − ${a} = ${b-a}（cm）`,`(2) OE = OF なので OF = ${e} ÷ 2 = ${e/2}（cm）`),{fig:f.svg()})});

/* --- 中2 ひし形・正方形の中の正三角形 --- */
addVariants('t2_quad','special',
 d=>{if(d===0)return null;const be=pick([70,76,80,84,90,90,96,100,104,110]);const sq=be===90;const s=34,rd=be*Math.PI/180;
  const B=V(0,0),C=V(s,0),A=V(s*Math.cos(rd),-s*Math.sin(rd)),D=vadd(A,V(s,0)),E=V(s/2,-s*Math.sqrt(3)/2);
  const f=new Fig();f.poly([A,B,C,D],{w:0.45});f.poly([E,B,C],{w:0.4});f.seg(A,E,{w:0.4}).seg(D,E,{w:0.4});
  const ctr=vmid(A,C);f.lab(A,'A',ctr,3.4);f.lab(B,'B',ctr,3.4);f.lab(C,'C',ctr,3.4);f.lab(D,'D',ctr,3.4);f.text(vadd(E,V(0,3.6)),'E',{size:3.3});
  const lead=sq?'右の図の正方形ABCDの内部に、正三角形EBCがあります。':`右の図のひし形ABCDで、∠ABC = ${be}° です。ひし形の内部に正三角形EBCがあります。`;
  const abe=be-60,bae=(180-abe)/2,ead=60-be/2;
  if(!sq&&d===1)f.ang(B,C,A,be+'°',{r:5});
  if(d===1){f.ang(A,E,D,'x',{r:6,td:ead<30?5:undefined});
   return P(`${lead}∠x（∠EAD）の大きさを求めなさい。`,ead+'°',eqLines(`∠ABE = ${be}° − 60° = ${abe}°`,'BA = BC = BE なので △BAE は二等辺三角形',`∠BAE = (180° − ${abe}°) ÷ 2 = ${bae}°`,`∠BAD = 180° − ${be}° = ${180-be}°（${sq?'正方形の1つの角は 90°':'となり合う角の和は 180°'}）`,`∠x = ${180-be}° − ${bae}° = ${ead}°`),{fig:f.svg()})}
  if(!sq)f.ang(B,C,A,be+'°',{r:5});f.ang(E,A,D,'x',{r:4});
  return P(`${lead}∠x（∠AED）の大きさを求めなさい。`,'150°',eqLines(`BA = BE より ∠BEA = (180° − ${abe}°) ÷ 2 = ${bae}°`,`∠BCD = 180° − ${be}° = ${180-be}° より ∠ECD = ${180-be}° − 60° = ${120-be}°`,`CE = CD より ∠CED = (180° − ${120-be}°) ÷ 2 = ${(60+be)/2}°`,`点Eのまわりの角の和は 360° なので ∠x = 360° − ${bae}° − 60° − ${(60+be)/2}° = 150°`),{fig:f.svg()})});
