/* ===== 型の追加 その4：合同と証明、円周角 ===== */
const footP=(Pt,A,B)=>{const u=vunit(vsub(B,A));return vadd(A,vmul(u,vdot(vsub(Pt,A),u)))};
PF.push(
 {lv:0,id:'perp',setup:'点Mは線分ABの中点で、直線ℓはMを通りABに垂直です。ℓ上に点Pをとります。',goal:'PA = PB',tri:'△PAM と △PBM',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(-20,0),B=V(20,0),M=V(0,0),Pp=V(0,-24);f.seg(A,B).seg(V(0,6),V(0,-30),{w:0.3}).seg(Pp,A).seg(Pp,B);f.lab(A,'A',M);f.lab(B,'B',M);f.text(V(2.6,3.4),'M',{size:3.3});f.text(V(3.2,-24),'P',{size:3.3});f.text(V(2,-30),'ℓ',{size:3.3});f.right(M,B,Pp,2);f.tick(A,M,1).tick(M,B,1);return f.svg()},
  lines:['△PAM と △PBM において',['Mは線分ABの中点だから　AM = ',{b:'BM'},'　…①'],['ℓ ⊥ AB だから　∠PMA = ∠PMB = ',{b:'90°'},'　…②'],[{b:'共通'},' な辺だから　PM = PM　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△PAM ≡ △PBM',['合同な図形の ',{b:'対応する辺'},' は等しいので　PA = PB']]},
 {lv:0,id:'sss2',setup:'AB = DC、AC = DB です。',goal:'∠BAC = ∠CDB',tri:'△ABC と △DCB',cond:'3組の辺',
  fig(){const f=new Fig();const B=V(-20,0),C=V(20,0),A=V(-9,-18),D=V(9,-18);f.seg(A,B).seg(D,C).seg(A,C).seg(D,B).seg(B,C);f.lab(A,'A',V(0,-6));f.lab(D,'D',V(0,-6));f.lab(B,'B',V(0,-6));f.lab(C,'C',V(0,-6));f.tick(A,B,1).tick(D,C,1);return f.svg()},
  lines:['△ABC と △DCB において',['仮定より　AB = ',{b:'DC'},'　…①'],['仮定より　AC = ',{b:'DB'},'　…②'],[{b:'共通'},' な辺だから　BC = CB　…③'],['①、②、③より、',{b:'3組の辺'},' がそれぞれ等しいので'],'△ABC ≡ △DCB',['合同な図形の ',{b:'対応する角'},' は等しいので　∠BAC = ∠CDB']]},
 {lv:0,id:'common',setup:'AB = AC の三角形ABCで、辺AB上に点D、辺AC上に点Eを AD = AE となるようにとります。',goal:'BE = CD',tri:'△ABE と △ACD',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-30),B=V(-17,0),C=V(17,0);const D=vadd(A,vmul(vsub(B,A),0.45)),E=vadd(A,vmul(vsub(C,A),0.45));f.poly([A,B,C]).seg(B,E).seg(C,D);f.lab(A,'A',V(0,0));f.lab(B,'B',A);f.lab(C,'C',A);f.lab(D,'D',C);f.lab(E,'E',B);f.tick(A,D,1).tick(A,E,1);return f.svg()},
  lines:['△ABE と △ACD において',['仮定より　AB = ',{b:'AC'},'　…①'],['仮定より　AE = ',{b:'AD'},'　…②'],[{b:'共通'},' な角だから　∠BAE = ∠CAD　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABE ≡ △ACD',['合同な図形の ',{b:'対応する辺'},' は等しいので　BE = CD']]},
 {lv:1,id:'rect',setup:'長方形ABCDがあります。',goal:'AC = DB',tri:'△ABC と △DCB',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-20),B=V(0,0),C=V(34,0),D=V(34,-20);f.poly([A,B,C,D]).seg(A,C).seg(D,B);const O=vmid(A,C);f.lab(A,'A',O);f.lab(B,'B',O);f.lab(C,'C',O);f.lab(D,'D',O);f.right(B,A,C,2);f.right(C,B,D,2);return f.svg()},
  lines:['△ABC と △DCB において',['長方形の ',{b:'対辺'},' は等しいから　AB = DC　…①'],['長方形の4つの角は等しいから　∠ABC = ∠DCB = ',{b:'90°'},'　…②'],['共通な辺だから　',{b:'BC = CB'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABC ≡ △DCB','合同な図形の対応する辺は等しいので　AC = DB']},
 {lv:1,id:'square',setup:'正方形ABCDの辺BC上に点E、辺CD上に点Fを、BE = CF となるようにとります。',goal:'AE = BF',tri:'△ABE と △BCF',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-28),B=V(0,0),C=V(28,0),D=V(28,-28);const E=V(11,0),F=V(28,-11);f.poly([A,B,C,D]).seg(A,E).seg(B,F);const O=vmid(A,C);[['A',A],['B',B],['C',C],['D',D]].forEach(([n,p])=>f.lab(p,n,O));f.text(V(11,3.6),'E',{size:3.3});f.text(V(31.4,-11),'F',{size:3.3});f.tick(B,E,1).tick(C,F,1);return f.svg()},
  lines:['△ABE と △BCF において',['正方形の辺はすべて等しいから　AB = ',{b:'BC'},'　…①'],['仮定より　BE = ',{b:'CF'},'　…②'],['正方形の角はすべて90°だから　∠ABE = ',{b:'∠BCF'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABE ≡ △BCF','合同な図形の対応する辺は等しいので　AE = BF']},
 {lv:1,id:'isobase',setup:'AB = AC の二等辺三角形ABCの辺BC上に、BD = CE となる点D、Eをとります。',goal:'AD = AE',tri:'△ABD と △ACE',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-26),B=V(-20,0),C=V(20,0),D=V(-8,0),E=V(8,0);f.poly([A,B,C]).seg(A,D).seg(A,E);f.lab(A,'A',V(0,0));f.lab(B,'B',A);f.lab(C,'C',A);f.text(V(-8,3.6),'D',{size:3.3});f.text(V(8,3.6),'E',{size:3.3});f.tick(A,B,1).tick(A,C,1).tick(B,D,2).tick(E,C,2);return f.svg()},
  lines:['△ABD と △ACE において',['仮定より　AB = ',{b:'AC'},'　…①'],['仮定より　BD = ',{b:'CE'},'　…②'],['二等辺三角形の ',{b:'底角'},' は等しいから　∠ABD = ∠ACE　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABD ≡ △ACE','合同な図形の対応する辺は等しいので　AD = AE']},
 {lv:1,id:'isoperp',setup:'AB = AC の二等辺三角形ABCで、頂点B、Cから辺AC、ABにそれぞれ垂線BD、CEをひきます。',goal:'BD = CE',tri:'△DBC と △ECB',cond:'直角三角形の斜辺と1つの鋭角',
  fig(){const f=new Fig();const A=V(0,-32),B=V(-15,0),C=V(15,0);const D=footP(B,A,C),E=footP(C,A,B);f.poly([A,B,C]).seg(B,D).seg(C,E);f.lab(A,'A',V(0,0));f.lab(B,'B',A);f.lab(C,'C',A);f.lab(D,'D',B);f.lab(E,'E',C);f.right(D,B,C,1.8);f.right(E,C,B,1.8);f.tick(A,B,1).tick(A,C,1);return f.svg()},
  lines:['△DBC と △ECB において',['仮定より　∠BDC = ∠CEB = ',{b:'90°'},'　…①'],[{b:'共通'},' な辺だから　BC = CB　…②'],['二等辺三角形の ',{b:'底角'},' は等しいから　∠DCB = ∠EBC　…③'],['①、②、③より、直角三角形の ',{b:'斜辺と1つの鋭角'},' がそれぞれ等しいので'],'△DBC ≡ △ECB','合同な図形の対応する辺は等しいので　BD = CE']},
 {lv:2,id:'pdiag',setup:'平行四辺形ABCDの対角線BD上に、BE = DF となる点E、Fをとります。',goal:'AE = CF',tri:'△ABE と △CDF',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(9,-20),B=V(0,0),C=V(34,0),D=V(43,-20);const E=vadd(B,vmul(vsub(D,B),0.28)),F=vadd(B,vmul(vsub(D,B),0.72));f.poly([A,B,C,D]).seg(B,D,{w:0.3}).seg(A,E).seg(C,F);const O=vmid(A,C);[['A',A],['B',B],['C',C],['D',D]].forEach(([n,p])=>f.lab(p,n,O));f.lab(E,'E',A,3.2);f.lab(F,'F',C,3.2);f.tick(B,E,1).tick(F,D,1);return f.svg()},
  lines:['△ABE と △CDF において',['平行四辺形の対辺は等しいから　AB = ',{b:'CD'},'　…①'],['仮定より　BE = ',{b:'DF'},'　…②'],['AB ∥ DC より、',{b:'錯角'},' は等しいから　∠ABE = ∠CDF　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABE ≡ △CDF','合同な図形の対応する辺は等しいので　AE = CF']},
 {lv:2,id:'extend',setup:'△ABCの辺ACの中点をMとし、線分BMをMの方に延長した直線上に、BM = MD となる点Dをとります。',goal:'AD ∥ BC',tri:'△AMD と △CMB',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const B=V(0,0),C=V(30,0),A=V(8,-22);const M=vmid(A,C);const D=vadd(M,vsub(M,B));f.poly([A,B,C]).seg(B,D).seg(A,D);f.lab(A,'A',M);f.lab(B,'B',M);f.lab(C,'C',M);f.lab(D,'D',M);f.lab(M,'M',V(M.x,M.y+10),3);f.tick(A,M,1).tick(M,C,1).tick(B,M,2).tick(M,D,2);return f.svg()},
  lines:['△AMD と △CMB において',['Mは辺ACの中点だから　AM = ',{b:'CM'},'　…①'],['仮定より　DM = ',{b:'BM'},'　…②'],[{b:'対頂角'},' は等しいから　∠AMD = ∠CMB　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△AMD ≡ △CMB',['合同な図形の対応する角は等しいので　∠MAD = ∠MCB。',{b:'錯角'},' が等しいので　AD ∥ BC']]}
);

/* --- 中3 円周角 --- */
addVariants('t3_circ','angle',
 d=>{if(d!==0)return null;const a=R(20,70);const A=cp(180),B=cp(0);const C=cp(2*a);const f=circBase();f.seg(A,B).seg(A,C).seg(B,C);f.dot(V(0,0),{r:0.6});f.text(V(0,3.6),'O',{size:3.2});cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');f.ang(A,B,C,a+'°',{r:7});f.ang(B,C,A,'x',{r:5.4});
  return P('右の図で、線分ABは円Oの直径で、点Cは円周上にあります。∠x の大きさを求めなさい。',(90-a)+'°',eqLines('半円の弧に対する円周角は 90° なので ∠ACB = 90°',`三角形の内角の和より ∠x = 180° − 90° − ${a}° = ${90-a}°`),{fig:f.svg()})},
 d=>{if(d!==1)return null;const a=R(20,60);const A=cp(180),B=cp(0);const C=cp(2*a),D=cp(-R(40,140));const f=circBase();f.seg(A,B).seg(A,C).seg(B,C).seg(A,D).seg(C,D);f.dot(V(0,0),{r:0.6});f.text(V(0,-3.2),'O',{size:3.2});cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');cl(f,D,'D');f.ang(A,B,C,a+'°',{r:7});f.ang(D,A,C,'x',{r:5.4});
  return P(`右の図で、線分ABは円Oの直径で、点C、Dは円周上にあります。∠BAC = ${a}° のとき、∠x（∠ADC）の大きさを求めなさい。`,(90-a)+'°',eqLines('ABは直径なので ∠ACB = 90°',`△ABCで ∠ABC = 180° − 90° − ${a}° = ${90-a}°`,`∠x と ∠ABC は同じ弧ACに対する円周角なので ∠x = ${90-a}°`),{fig:f.svg()})});
addVariants('t3_circ','arc',
 d=>{if(d!==0)return null;const n=pick([5,6,8,9,10,12]);const k=R(1,Math.floor(n/2)-1)||1;const tA=90;const pts=range(0,n-1).map(i=>cp(tA-360*i/n));const f=circBase();pts.forEach(p=>f.dot(p,{r:0.5}));const A=pts[0],B=pts[k],C=pts[Math.floor((k+n)/2)+ (k+n)%2];f.seg(C,A).seg(C,B);cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');f.ang(C,A,B,'x',{r:5.4});const ang=180*k/n;if(!Number.isInteger(ang*2))return null;
  return P(`右の図のように、円周を${n}等分する点があります。∠x（∠ACB）の大きさを求めなさい。`,nice(ang)+'°',eqLines(`円周を${n}等分した1つ分の弧に対する中心角は 360° ÷ ${n} = ${nice(360/n)}°`,`弧ABは${k}つ分なので、中心角は ${nice(360*k/n)}°`,`円周角は中心角の半分なので ∠x = ${nice(ang)}°`),{fig:f.svg()})});

/* --- 中1 空間図形 --- */
const SPACE_ST=[['1つの平面に垂直な2つの直線は平行である','○'],['1つの直線に垂直な2つの直線は平行である','×'],['交わらない2つの直線は平行である','×'],['1つの直線に平行な2つの直線は平行である','○'],['1つの平面に平行な2つの直線は平行である','×'],['1つの直線に垂直な2つの平面は平行である','○'],['平行な2つの平面上にある直線どうしは、いつも平行である','×'],['1つの平面に垂直な2つの平面は平行である','×']];
const SPACE_WHY={'1つの直線に垂直な2つの直線は平行である':'空間では、交わったりねじれの位置になったりすることもある','交わらない2つの直線は平行である':'ねじれの位置にあることもある','1つの平面に平行な2つの直線は平行である':'交わることも、ねじれの位置になることもある','平行な2つの平面上にある直線どうしは、いつも平行である':'ねじれの位置になることもある','1つの平面に垂直な2つの平面は平行である':'交わることもある（直方体のとなり合う側面など）'};
addVariants('t1_solid','position',
 d=>{if(d<1)return null;let st;do{st=shuffle(SPACE_ST.slice()).slice(0,d===1?3:4)}while(!st.some(s=>s[1]==='○')||!st.some(s=>s[1]==='×'));
  return P(`空間にある直線や平面について、次のことがらが、いつでも正しいものには○、そうでないものには×を書きなさい。<br>${st.map((s,i)=>`(${i+1}) ${s[0]}`).join('<br>')}`,st.map((s,i)=>`(${i+1}) ${s[1]}`).join('　'),eqLines(...st.map((s,i)=>`(${i+1}) ${s[1]}${s[1]==='×'?'：'+SPACE_WHY[s[0]]:''}`)),{blanks:st.map((s,i)=>`(${i+1})`)})});
addVariants('t1_solid','volume',
 d=>{if(d!==1)return null;const a=pick([3,4,5,6,8,9]),h=pick([4,5,6,7,9,10,12]);
  return P(`底面が1辺${a}cmの正方形で、高さが${h}cmの正四角錐の体積を求めなさい。`,`${fr(a*a*h,3)}cm${sup(3)}`,eqLines(`角錐の体積 ＝ ${fr(1,3)} × 底面積 × 高さ`,`${fr(1,3)} × ${a} × ${a} × ${h} = ${fr(a*a*h,3)}（cm${sup(3)}）`))},
 d=>{if(d!==2)return null;const r=pick([2,3,4,5,6]),h=pick([3,6,9,12]);const V=r*r*h-r*r*h/3;
  return P(`底面の半径が${r}cm、高さが${h}cmの円柱から、同じ底面と高さの円錐をくりぬいた立体の体積を求めなさい。（円周率はπ）`,`${piCoef(2*r*r*h,3)} cm${sup(3)}`,eqLines(`円柱 ＝ π × ${r}${sup(2)} × ${h} = ${piCoef(r*r*h,1)}`,`円錐 ＝ ${fr(1,3)} × π × ${r}${sup(2)} × ${h} = ${piCoef(r*r*h,3)}`,`${piCoef(r*r*h,1)} − ${piCoef(r*r*h,3)} = ${piCoef(2*r*r*h,3)}（cm${sup(3)}）`))});

/* --- 中1 座標 --- */
addVariants('t1_propg','coord',
 d=>{if(d!==1)return null;const x=R(-5,5),y=R(-5,5),p=pick([2,3,4,5,6]),q=pick([2,3,4,5,6]);const h=pick(['右','左']),v=pick(['上','下']);const nx=x+(h==='右'?p:-p),ny=y+(v==='上'?q:-q);
  return P(`点A(${mn(x)}, ${mn(y)}) を、${h}へ${p}、${v}へ${q}だけ移動した点Bの座標を答えなさい。`,`B(${mn(nx)}, ${mn(ny)})`,eqLines(`${h}へ${p}なので x 座標は ${mn(x)} ${h==='右'?'+':'−'} ${p} = ${mn(nx)}`,`${v}へ${q}なので y 座標は ${mn(y)} ${v==='上'?'+':'−'} ${q} = ${mn(ny)}`))},
 d=>{if(d!==2)return null;const y=R(-4,4),x1=R(-6,-1),x2=R(1,6);let y3;do{y3=R(-6,6)}while(Math.abs(y3-y)<2);const x3=R(-5,5);const S=(x2-x1)*Math.abs(y3-y)/2;
  return P(`3点 A(${mn(x1)}, ${mn(y)})、B(${mn(x2)}, ${mn(y)})、C(${mn(x3)}, ${mn(y3)}) を頂点とする △ABC の面積を求めなさい。座標の1目もりを1cmとします。`,`${nice(S)}cm${sup(2)}`,eqLines(`A と B は y 座標が同じなので、AB は x 軸に平行で AB = ${mn(x2)} − ${pn(x1)} = ${x2-x1}（cm）`,`高さは C と直線AB の y 座標の差で ${Math.abs(y3-y)}（cm）`,`面積 ＝ ${x2-x1} × ${Math.abs(y3-y)} × ${fr(1,2)} = ${nice(S)}（cm${sup(2)}）`))});
