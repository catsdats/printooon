/* ===== 型をふやす その2（図形） ===== */
const degV=(deg,r=1)=>V(r*Math.cos(deg*Math.PI/180),r*Math.sin(deg*Math.PI/180)); /* 画面の向き（下が+） */

/* --- 中2 平行線と角・多角形の角 --- */
addVariants('t2_angle','triangle',
 d=>{if(d!==1)return null;let arcs;for(let t=0;t<200;t++){arcs=Array.from({length:4},()=>2*R(28,44));const l=360-sum(arcs);if(l>=56&&l<=88){arcs.push(l);break}arcs=null}if(!arcs)return null;
  const r=22;const th=[-90];for(let i=0;i<4;i++)th.push(th[i]+arcs[i]);const Pt=th.map(t=>degV(t,r));const tip=i=>arcs[(i+2)%5]/2;const xi=R(0,4);const f=new Fig();
  for(const [i,j] of [[0,2],[2,4],[4,1],[1,3],[3,0]])f.seg(Pt[i],Pt[j],{w:0.4});const nm=['A','B','C','D','E'];
  Pt.forEach((p,i)=>{f.lab(p,nm[i],V(0,0),3.2);f.ang(p,Pt[(i+2)%5],Pt[(i+3)%5],i===xi?'x':tip(i)+'°',{r:6,td:4.6})});
  const others=range(0,4).filter(i=>i!==xi).map(tip);
  return P('右の図のような星形の図形で、∠x の大きさを求めなさい。',tip(xi)+'°',eqLines('星形の5つの先の角の和は 180° になる（三角形の外角の性質を2回使うと、5つの角が1つの三角形の内角に集まる）',`∠x = 180° − (${others.join('° + ')}°) = ${tip(xi)}°`),{fig:f.svg()})},
 d=>{if(d!==2)return null;let a,b,c,A,B,C,Pp;const Bv=V(0,0),Cv=V(34,0);for(let t=0;t<200;t++){a=2*R(15,40);b=R(30,80);c=180-a-b;if(c<25)continue;A=vint(Bv,vadd(Bv,degV(-b)),Cv,vadd(Cv,degV(-(180-c))));const dB=degV(-b/2);const u1=vunit(vsub(A,Cv));const dC=vunit(vadd(u1,V(1,0)));Pp=vint(Bv,vadd(Bv,dB),Cv,vadd(Cv,dC));if(Pp&&Pp.x>36&&Pp.x<72&&Pp.y<-4&&Pp.y>-44)break;Pp=null}if(!Pp)return null;
  const Dv=V(Math.max(Pp.x,Cv.x)+10,0);const f=new Fig();f.poly([A,Bv,Cv]).seg(Cv,Dv).seg(Bv,Pp).seg(Cv,Pp);f.lab(A,'A',[Bv,Cv]);f.lab(Bv,'B',[A,Cv]);f.text(vadd(Cv,V(-1,3.6)),'C',{size:3.3});f.lab(Dv,'D',Cv);f.lab(Pp,'P',[Bv,Cv]);
  f.ang(A,Bv,Cv,a+'°',{r:4.4});f.ang(Bv,Cv,Pp,'',{r:6});f.ang(Bv,Pp,A,'',{r:7});f.ang(Cv,A,Pp,'',{r:4,n:2});f.ang(Cv,Pp,Dv,'',{r:4.8,n:2});f.ang(Pp,Bv,Cv,'x',{r:6,td:4.4});
  return P(`右の図の△ABCで、点Pは∠Bの二等分線と、∠Cの外角∠ACDの二等分線の交点です。∠A = ${a}° のとき、∠x（∠BPC）の大きさを求めなさい。`,(a/2)+'°',eqLines(`∠ABC = 2●、∠ACD = 2○ とすると、△ABCの外角の性質より 2○ = ${a}° + 2●　→　○ = ${a/2}° + ●`,`△PBCの外角の性質より ∠PCD = ∠PBC + ∠x　→　○ = ● + ∠x`,`よって ∠x = ${a/2}°`),{fig:f.svg()})});
addVariants('t2_angle','polygon',
 d=>{if(d!==1)return null;const n=R(5,16);const S=180*(n-2);
  return P(`内角の和が${yen(S)}°である多角形は何角形ですか。`,`${KANJ(n)}角形`,eqLines(`${X}角形とすると 180 × (${X} − 2) = ${S}`,`${X} − 2 = ${n-2}`,`${X} = ${n}`))},
 d=>{if(d!==2)return null;const r=21;const N=pick([5,5,6,10]);const nm=KANJ(N);const L='ABCDEFGHIJ'.slice(0,N).split('');const pts=range(0,N-1).map(i=>degV(-90+360/N*i,r));const [A,B,C,D]=pts;const Pp=vint(A,C,B,D);const f=new Fig();f.poly(pts,{w:0.45}).seg(A,C).seg(B,D);L.forEach((c,i)=>f.lab(pts[i],c,V(0,0),3.3));f.lab(Pp,'P',vmid(A,B),3.2,{size:3.2});const k=R(0,1);
  const inn=180*(N-2)/N,bs=180/N,nmv=L.join('');const head=`右の図の${nm}角形${nmv}は正${nm}角形です。対角線ACとBDの交点をPとするとき、`;const l1=`正${nm}角形の1つの内角は 180° × ${N-2} × ${fr(1,N)} = ${inn}°`;
  if(k){f.ang(Pp,A,B,'x',{r:3.6});return P(head+'∠x（∠APB）の大きさを求めなさい。',`${360/N}°`,eqLines(l1,`△ABCは BA = BC の二等辺三角形なので ∠BAC = (180° − ${inn}°) ÷ 2 = ${bs}°`,`同じように ∠CBD = ${bs}° なので ∠ABP = ${inn}° − ${bs}° = ${inn-bs}°`,`△ABPで ∠x = 180° − ${bs}° − ${inn-bs}° = ${360/N}°`),{fig:f.svg()})}
  f.ang(Pp,B,C,'x',{r:3.6});return P(head+'∠x（∠BPC）の大きさを求めなさい。',`${180-360/N}°`,eqLines(l1,`△ABCは BA = BC の二等辺三角形なので ∠BCA = (180° − ${inn}°) ÷ 2 = ${bs}°`,`同じように △BCD で ∠CBD = ${bs}°`,`△PBCで ∠x = 180° − ${bs}° − ${bs}° = ${180-360/N}°`),{fig:f.svg()})});

/* --- 中2 三角形と四角形 --- */
addVariants('t2_quad','iso',
 d=>{if(d!==1)return null;const a=4*R(6,16);const b=(180-a)/2;const [A,B,C]=isoTri(a,a>=56?38:30);/* ∠Aが大きいとADが短くなり、∠Aの大きさとxが重なるので大きめにかく */const dir=vadd(vunit(vsub(A,B)),vunit(vsub(C,B)));const Dp=vint(B,vadd(B,dir),A,C);const f=new Fig();f.poly([A,B,C]).seg(B,Dp);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.lab(Dp,'D',B,3.2);f.tick(A,B).tick(A,C);
  f.ang(A,B,C,a+'°',{r:5});f.ang(B,Dp,A,'',{r:6});f.ang(B,C,Dp,'',{r:7});const k=R(0,1);
  if(k){f.ang(Dp,B,C,'x',{r:4});return P(`右の図で、AB = AC、線分BDは∠Bの二等分線です。∠A = ${a}° のとき、∠x（∠BDC）の大きさを求めなさい。`,(180-1.5*b)+'°',eqLines(`∠ABC = ∠ACB = (180° − ${a}°) ÷ 2 = ${b}°`,`∠DBC = ${b}° ÷ 2 = ${b/2}°`,`△DBCで ∠x = 180° − ${b/2}° − ${b}° = ${180-1.5*b}°`),{fig:f.svg()})}
  f.ang(Dp,A,B,'x',{r:4});return P(`右の図で、AB = AC、線分BDは∠Bの二等分線です。∠A = ${a}° のとき、∠x（∠ADB）の大きさを求めなさい。`,(1.5*b)+'°',eqLines(`∠ABC = ∠ACB = (180° − ${a}°) ÷ 2 = ${b}°`,`∠DBC = ${b}° ÷ 2 = ${b/2}°`,`∠x は△DBCの外角なので ∠x = ${b/2}° + ${b}° = ${1.5*b}°`),{fig:f.svg()})});
addVariants('t2_quad','para',
 d=>{if(d!==0)return null;let p,q,r,cs;for(let t=0;t<200;t++){p=2*R(4,12);q=2*R(4,12);r=R(4,14);cs=((q/2)**2+(p/2)**2-r*r)/(2*(q/2)*(p/2));if(p!==q&&Math.abs(cs)<0.8)break;cs=null}if(cs===null)return null;
  const s=Math.min(3.2,44/Math.max(p,q,r*1.6));const phi=Math.acos(cs);let C=V(p/2*s,0),Bp=V(q/2*s*Math.cos(phi),q/2*s*Math.sin(phi));const ang=Math.atan2(C.y-Bp.y,C.x-Bp.x);const rot=v=>V(v.x*Math.cos(-ang)-v.y*Math.sin(-ang),v.x*Math.sin(-ang)+v.y*Math.cos(-ang));C=rot(C);Bp=rot(Bp);if(Bp.y<0){C=V(C.x,-C.y);Bp=V(Bp.x,-Bp.y)}
  const A=vmul(C,-1),Dp=vmul(Bp,-1),O=V(0,0);const f=new Fig();f.poly([A,Bp,C,Dp]).seg(A,C,{w:0.3}).seg(Bp,Dp,{w:0.3});f.lab(A,'A',O);f.lab(Bp,'B',O);f.lab(C,'C',O);f.lab(Dp,'D',O);f.text(V(0,-3.2),'O',{size:3.2});
  return P(`右の平行四辺形ABCDで、対角線の交点をOとします。AC = ${p}cm、BD = ${q}cm、BC = ${r}cm のとき、OA、OD、ADの長さをそれぞれ求めなさい。`,`OA = ${p/2}cm、OD = ${q/2}cm、AD = ${r}cm`,eqLines('平行四辺形の対角線はそれぞれの中点で交わるので',`OA = ${p} ÷ 2 = ${p/2}（cm）、OD = ${q} ÷ 2 = ${q/2}（cm）`,`平行四辺形の対辺は等しいので AD = BC = ${r}（cm）`),{fig:f.svg(),blanks:['OA','OD','AD']})});

/* --- 中3 円周角 --- */
addVariants('t3_circ','angle',
 d=>{if(d!==0)return null;const a=R(25,65);const tA=200+R(-10,10),tB=tA+2*a;const tC=tB+R(40,(360-2*a)/2-10),tD=tC+R(30,Math.max(31,360-2*a-(tC-tB)-30));if(tD>=tA+350)return null;const [A,B,C,D]=[tA,tB,tC,tD].map(t=>cp(-t));const f=circBase();f.seg(C,A).seg(C,B).seg(D,A).seg(D,B);cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');cl(f,D,'D');f.ang(C,A,B,a+'°',{r:6});f.ang(D,A,B,'x',{r:6});
  return P('右の図で、4点A、B、C、Dは円周上にあります。∠x の大きさを求めなさい。',a+'°','同じ弧ABに対する円周角は等しいので、∠x = ∠ACB = '+a+'°',{fig:f.svg()})},
 d=>{if(d!==2)return null;const a=2*R(25,45);const O=V(0,0);const dP=CR/Math.sin(a/2*Math.PI/180);const Pp=V(-dP,0);const A=cp(90+a/2),B=cp(270-a/2),C=cp(R(-45,45));const f=circBase();f.seg(Pp,vadd(A,vmul(vunit(vsub(A,Pp)),6)),{w:0.4}).seg(Pp,vadd(B,vmul(vunit(vsub(B,Pp)),6)),{w:0.4}).seg(A,C).seg(B,C);f.dot(O,{r:0.6});f.text(V(2.4,-2.4),'O',{size:3.2});f.text(vadd(Pp,V(-3,0)),'P',{size:3.3});cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');f.ang(Pp,A,B,a+'°',{r:7});f.ang(C,A,B,'x',{r:5.4});
  return P(`右の図で、直線PA、PBはそれぞれ点A、Bで円Oに接しています。∠APB = ${a}° のとき、∠x（∠ACB）の大きさを求めなさい。`,((180-a)/2)+'°',eqLines('円の接線は、接点を通る半径に垂直なので ∠OAP = ∠OBP = 90°',`四角形OAPBの内角の和は 360° なので ∠AOB = 360° − 90° − 90° − ${a}° = ${180-a}°`,`∠x は弧ABに対する円周角なので ∠x = ${180-a}° ÷ 2 = ${(180-a)/2}°`),{fig:f.svg()})});

/* --- 中3 三平方の定理 --- */
addVariants('t3_pyth','side',
 d=>{if(d!==0)return null;const sqr=R(0,3)===0;let a,b;if(sqr){a=b=R(2,9)}else{do{a=R(2,9);b=R(a+1,12)}while(false)}const k=a*a+b*b;const s=Math.min(4,40/b);const f=new Fig();const A=V(0,0),B=V(0,a*s),C=V(b*s,a*s),D=V(b*s,0);f.poly([A,B,C,D]).seg(A,C,{w:0.35});f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.side(A,B,a+'cm',D,3,{size:3});f.side(B,C,b+'cm',A,3,{size:3});
  return P(`${sqr?`1辺が${a}cmの正方形`:`縦${a}cm、横${b}cmの長方形`}ABCDの対角線ACの長さを求めなさい。`,`${rt(k)}cm`,eqLines(`△ABCは∠B = 90° の直角三角形なので`,`AC${sup(2)} = ${a}${sup(2)} + ${b}${sup(2)} = ${k}`,`AC > 0 なので AC = ${rt(k)}（cm）`),{fig:f.svg()})});
addVariants('t3_pyth','plane',
 d=>{if(d!==1)return null;const r=R(3,9),dd=R(r+2,r+10);const k=dd*dd-r*r;const s=Math.min(2.8,16/r);const O=V(0,0);const Pp=V(-dd*s,0);const th=Math.acos(r/dd)*180/Math.PI;const A=degV(180+th,r*s);const f=new Fig();f.circ(O,r*s,{w:0.4});f.seg(Pp,vadd(A,vmul(vunit(vsub(A,Pp)),5)),{w:0.4}).seg(O,A,{w:0.35}).seg(O,Pp,{w:0.35});f.right(A,O,Pp,1.6);f.dot(O,{r:0.6});f.text(V(2.4,1.6),'O',{size:3.2});f.text(vadd(Pp,V(-3,0)),'P',{size:3.3});f.lab(A,'A',O,3.2);
  return P(`半径${r}cmの円Oがあり、中心Oから${dd}cmはなれた点Pから円Oに接線をひき、接点をAとします。線分PAの長さを求めなさい。`,`${rt(k)}cm`,eqLines('円の接線は、接点を通る半径に垂直なので ∠OAP = 90°',`△OAPで PA${sup(2)} = ${dd}${sup(2)} − ${r}${sup(2)} = ${k}`,`PA > 0 なので PA = ${rt(k)}（cm）`),{fig:f.svg()})});
addVariants('t3_pyth','space',
 d=>{if(d!==1)return null;const a=R(2,9);const s=Math.min(5,24/a);const {f,B,T}=prismFig([[0,0],[a,0],[a,a],[0,a]],a,s);f.seg(B[0],T[2],{w:0.35,dash:'1.2 1'});f.lab(B[0],'E',vmid(B[0],T[2]),3);f.lab(T[2],'C',vmid(B[0],T[2]),3);f.side(B[0],B[1],a+'cm',T[2],3,{size:3});
  return P(`1辺が${a}cmの立方体で、右の図の対角線ECの長さを求めなさい。`,`${rt(3,a)}cm`,eqLines(`底面の対角線EGの長さの2乗は ${a}${sup(2)} + ${a}${sup(2)} = ${2*a*a}`,`△ECGは∠G = 90° の直角三角形なので EC${sup(2)} = ${2*a*a} + ${a}${sup(2)} = ${3*a*a}`,`EC = ${rt(3*a*a)}（cm）`),{fig:f.svg()})},
 d=>{if(d!==2)return null;const [m,c,l]=pick([[8,6,10],[12,5,13],[6,8,10],[12,9,15],[8,15,17],[9,12,15]]);const a=R(2,m-2),b=m-a;if(b<2)return null;
  const wa=a>=b?7:5.5,wb=a>=b?5.5:7,wc=c>=Math.max(a,b)?9:7;const {f,B,T}=prismFig([[0,0],[wa,0],[wa,wb],[0,wb]],wc,3);const Pp=vadd(T[1],vmul(vsub(B[1],T[1]),a/m));f.seg(T[0],Pp,{w:0.5}).seg(Pp,B[2],{w:0.5});
  const cen=vmid(T[0],B[2]);f.lab(T[0],'A',cen,3);f.lab(T[1],'B',vadd(T[1],V(4,4)),3);f.lab(B[1],'F',cen,3);f.lab(B[2],'G',cen,3);f.lab(Pp,'P',vadd(Pp,vadd(vunit(vsub(T[0],Pp)),vunit(vsub(B[2],Pp)))),3);
  f.side(B[0],B[1],a+'cm',T[0],3,{size:3});f.side(T[1],T[2],b+'cm',B[1],3.4,{size:3});f.side(B[0],T[0],c+'cm',B[1],3,{size:3});
  return P(`右の図のような、AB = ${a}cm、BC = ${b}cm、AE = ${c}cm の直方体があります。頂点Aから辺BF上の点Pを通って頂点Gまで、糸をたるまないように張ります。糸の長さが最も短くなるときの、糸の長さとBPの長さを求めなさい。`,`糸の長さ ${l}cm、BP = ${frT(c*a,m)}cm`,eqLines('面ABFEと面BCGFを、辺BFでつないで1つの平面に広げると、A、P、Gが一直線になるとき最短',`広げた図で、AからGまで横に ${a} + ${b} = ${m}（cm）、縦に ${c} cm`,`糸の長さ${sup(2)} = ${m}${sup(2)} + ${c}${sup(2)} = ${l*l}　→　${l} cm`,`広げた図で BP ∥ CG なので BP : CG = AB : AC　→　BP : ${c} = ${a} : ${m}`,`${m} × BP = ${c} × ${a} = ${c*a}`,`BP = ${c*a} × ${fr(1,m)} = ${frT(c*a,m)}（cm）`),{fig:f.svg(),blanks:['糸の長さ','BP']})});

/* --- 中3 相似 --- */
addVariants('t3_sim','para',
 d=>{if(d!==1)return null;let a,b,L;for(let t=0;t<100;t++){a=R(2,8);b=R(a+1,14);L=(a+b)*R(1,3);if(L>=8&&L<=30&&gcd(a,b)===1)break;L=0}if(!L)return null;const oc=L*b/(a+b),ao=L-oc;
  const s=Math.min(3.4,48/b);const h=R(14,20);const off=(b-a)*s/2+R(-2,2);const B=V(0,0),C=V(b*s,0),A=V(off,-h),D=V(off+a*s,-h);const O=vint(A,C,B,D);const f=new Fig();f.poly([A,B,C,D]).seg(A,C).seg(B,D);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,D]);f.lab(C,'C',[A,D]);f.lab(D,'D',[B,C]);f.lab(O,'O',vmid(A,D),3.4,{size:3.2});parMark(f,A,D);parMark(f,B,C);f.side(A,D,a+'cm',B,2.8,{size:3});f.side(B,C,b+'cm',A,3,{size:3});
  return P(`右の図で、四角形ABCDは AD ∥ BC の台形で、対角線の交点をOとします。AD = ${a}cm、BC = ${b}cm、AC = ${L}cm のとき、AOの長さを求めなさい。`,`${frT(ao,1)}cm`,eqLines('△OAD と △OCB で、AD ∥ BC より錯角が等しいので ∠OAD = ∠OCB、∠ODA = ∠OBC',`2組の角がそれぞれ等しいので △OAD ∽ △OCB`,`AO : OC = AD : CB = ${a} : ${b}`,`AO = ${L} × ${fr(a,a+b)} = ${frT(ao,1)}（cm）`),{fig:f.svg()})});
addVariants('t3_sim','mid',
 d=>{if(d!==2)return null;const p=R(6,16),q=R(6,16);const f=new Fig();const A=V(R(2,10),-R(22,30)),B=V(0,0),C=V(R(34,42),R(-4,4)),D=V(R(26,36),-R(26,34));const E=vmid(A,B),F=vmid(B,C),G=vmid(C,D),H=vmid(D,A);
  f.poly([A,B,C,D],{w:0.45}).poly([E,F,G,H],{w:0.4}).seg(A,C,{w:0.3,dash:'1.2 1'}).seg(B,D,{w:0.3,dash:'1.2 1'});const cen=vmid(A,C);[['A',A],['B',B],['C',C],['D',D]].forEach(([n,p])=>f.lab(p,n,cen));[['E',E],['F',F],['G',G],['H',H]].forEach(([n,p])=>f.lab(p,n,cen,3.2));f.tick(A,E).tick(E,B).tick(B,F,2).tick(F,C,2).tick(C,G,3).tick(G,D,3);
  return P(`右の図の四角形ABCDで、点E、F、G、Hはそれぞれ辺AB、BC、CD、DAの中点です。対角線 AC = ${p}cm、BD = ${q}cm のとき、四角形EFGHの周の長さを求めなさい。`,`${p+q}cm`,eqLines(`△ABCで中点連結定理より EF = ${fr(1,2)}AC = ${fr(p,2)}（cm）、同じように △ACD で HG = ${fr(p,2)}（cm）`,`△ABDで EH = ${fr(1,2)}BD = ${fr(q,2)}（cm）、△BCD で FG = ${fr(q,2)}（cm）`,`周の長さ = ${fr(p,2)} × 2 + ${fr(q,2)} × 2 = ${p+q}（cm）`),{fig:f.svg()})});
addVariants('t3_sim','ratio',
 d=>{if(d!==2)return null;let m,n;do{m=R(1,4);n=R(m+1,5)}while(gcd(m,n)!==1);const V0=m**3*R(1,4)*pick([2,3,5]);const big=V0/m**3*n**3;const shape=pick(['円柱','円錐','三角柱','正四角錐']);
  return P(`相似な2つの${shape}A、Bがあり、AとBの表面積の比は ${m*m} : ${n*n} です。Aの体積が${V0}cm${sup(3)}のとき、Bの体積を求めなさい。`,`${big}cm${sup(3)}`,eqLines(`表面積の比が ${m*m} : ${n*n} = ${m}${sup(2)} : ${n}${sup(2)} なので、相似比は ${m} : ${n}`,`体積比は ${m}${sup(3)} : ${n}${sup(3)} = ${m**3} : ${n**3}`,`B = ${V0} × ${n**3}${m**3===1?'':' ÷ '+m**3} = ${big}（cm${sup(3)}）`))});

/* --- 中1 空間図形 --- */
addVariants('t1_solid','surface',
 d=>{if(d!==0)return null;const a=R(2,12);return P(`1辺が${a}cmの立方体の表面積を求めなさい。`,`${6*a*a}cm${sup(2)}`,eqLines(`立方体の面は1辺 ${a}cm の正方形が6つ`,`${a} × ${a} × 6 = ${6*a*a}（cm${sup(2)}）`))},
 d=>{if(d!==1)return null;const [p,q,r]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]);const h=R(3,10);const s=Math.min(3.2,30/Math.max(q,h,p*0.6));const {f,B,T}=prismFig([[0,0],[q,0],[0,p]],h,s);f.right(B[0],B[1],B[2],1.6);
  f.side(B[0],B[1],q+'cm',B[2],3,{size:3});f.side(B[1],B[2],r+'cm',B[0],3,{size:3});f.text(vadd(vmid(B[0],B[2]),V(-4.2,0.8)),p+'cm',{size:3,anchor:'end'});f.side(B[1],T[1],h+'cm',B[0],3,{size:3});
  const base=p*q/2,side=(p+q+r)*h;
  return P('右の図は、底面が直角三角形の三角柱です。この三角柱の表面積を求めなさい。',`${2*base+side}cm${sup(2)}`,eqLines(`底面積 = ${fr(1,2)} × ${q} × ${p} = ${base}（cm${sup(2)}）`,`側面積 = 高さ × 底面の周の長さ = ${h} × (${p} + ${q} + ${r}) = ${side}（cm${sup(2)}）`,`表面積 = ${base} × 2 + ${side} = ${2*base+side}（cm${sup(2)}）`),{fig:f.svg()})});
addVariants('t1_solid','volume',
 d=>{if(d!==0)return null;const r=R(2,8),h=R(3,12);return P(`底面の半径が${r}cm、高さが${h}cmの円柱の体積を求めなさい。（円周率はπ）`,`${r*r*h}π cm${sup(3)}`,eqLines(`円柱の体積 = 底面積 × 高さ`,`π × ${r}${sup(2)} × ${h} = ${r*r*h}π（cm${sup(3)}）`))});
addVariants('t1_solid','rotate',
 d=>{if(d!==1)return null;const r=pick([2,3,4,5,6,9]);const s=Math.min(3.2,26/r);const f=new Fig();const R0=r*s;f.path(`M0 ${-R0} A${R0} ${R0} 0 0 1 0 ${R0}`,{w:0.45});f.seg(V(0,-R0-5),V(0,R0+5),{w:0.4,dash:'3 1 0.6 1'});f.pts.push(V(R0,0),V(0,-R0-5),V(0,R0+5));f.seg(V(0,0),V(R0,0),{w:0.3});f.dot(V(0,0),{r:0.6});f.text(V(R0/2,-2.4),r+'cm',{size:3.2});f.text(V(-2,-R0-4),'ℓ',{size:3.4,italic:1});
  return P('右の図の半円を、直線ℓを軸として1回転させてできる立体の体積と表面積を求めなさい。（円周率はπ）',`体積 ${piCoef(4*r**3,3)} cm${sup(3)}、表面積 ${4*r*r}π cm${sup(2)}`,eqLines(`半径 ${r}cm の球になる`,`体積 = ${fr(4,3)}π × ${r}${sup(3)} = ${piCoef(4*r**3,3)}（cm${sup(3)}）`,`表面積 = 4π × ${r}${sup(2)} = ${4*r*r}π（cm${sup(2)}）`),{fig:f.svg(),blanks:['体積','表面積']})});
