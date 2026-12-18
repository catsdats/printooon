/* --- 定期アップデート23：証明（正方形の対角線・外側の正方形）・円と相似の穴うめ・反比例のグラフと長方形・放物線と直線の交点・駐車場の料金・円柱に入る棒・三角形の面積を2等分する直線 --- */
PF.push(
 {lv:1,id:'sqdiag',setup:'正方形ABCDの対角線BD上に点Eをとります。',goal:'AE = CE',tri:'△ABE と △CBE',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(-16,-16),B=V(-16,16),C=V(16,16),D=V(16,-16),E=V(-4,4);f.poly([A,B,C,D]).seg(B,D).seg(A,E).seg(C,E);
   f.text(V(-19,-17),'A',{size:3.3});f.text(V(-19,19.5),'B',{size:3.3});f.text(V(19,19.5),'C',{size:3.3});f.text(V(19,-17),'D',{size:3.3});f.text(V(-2,1.2),'E',{size:3.3});f.tick(A,B,1).tick(B,C,1);return f.svg()},
  lines:['△ABE と △CBE において',['四角形ABCDは正方形だから　AB = ',{b:'CB'},'　…①'],['正方形の対角線は角を2等分するから　∠ABE = ',{b:'∠CBE'},'　…②'],['BE は ',{b:'共通'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABE ≡ △CBE',['合同な図形の ',{b:'対応する辺'},' は等しいので　AE = CE']]},
 {lv:2,id:'outsq',setup:'△ABCの辺AB、ACをそれぞれ1辺とする正方形ABDE、ACFGを、△ABCの外側につくります。',goal:'BG = EC',tri:'△ABG と △AEC',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-14),B=V(-10,8),C=V(14,8),E=V(-22,-24),D=V(-32,-2),G=V(22,-28),F=V(36,-6);f.poly([A,B,C]).poly([A,B,D,E]).poly([A,C,F,G]).seg(B,G,{w:0.35}).seg(E,C,{w:0.35});
   f.text(V(0,-17.4),'A',{size:3.3});f.text(V(-11,11.6),'B',{size:3.3});f.text(V(15,11.6),'C',{size:3.3});f.text(V(-35,-1),'D',{size:3.3});f.text(V(-24,-27),'E',{size:3.3});f.text(V(39,-5),'F',{size:3.3});f.text(V(23,-31),'G',{size:3.3});
   f.right(A,B,E,1.8).right(A,G,C,1.8);return f.svg()},
  lines:['△ABG と △AEC において',['四角形ABDEは正方形だから　AB = ',{b:'AE'},'　…①'],['四角形ACFGは正方形だから　AG = ',{b:'AC'},'　…②'],'∠BAG = ∠BAC + ∠CAG = ∠BAC + 90°　…③','∠EAC = ∠EAB + ∠BAC = 90° + ∠BAC　…④',['③、④より　∠BAG = ',{b:'∠EAC'},'　…⑤'],['①、②、⑤より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABG ≡ △AEC',['合同な図形の ',{b:'対応する辺'},' は等しいので　BG = EC']]});
addVariants('t3_circ','simc',
 d=>{if(d!==0)return null;const f=circBase();const dg=[140+R(-8,8),215+R(-8,8),320+R(-8,8),40+R(-8,8)];const [A,B,C,D]=dg.map(cp);const Pp=vint(A,C,B,D);
  f.seg(A,C).seg(B,D);[[A,'A'],[B,'B'],[C,'C'],[D,'D']].forEach(([p,s])=>cl(f,p,s));f.text(vadd(Pp,V(0,-3.2)),'P',{size:3.3});const k=R(0,1);
  const T=k?['△ADP','△BCP','弧DC','∠DAP','∠CBP','弧AB','∠ADP','∠BCP']:['△ABP','△DCP','弧BC','∠BAP','∠CDP','弧AD','∠ABP','∠DCP'];if(k)f.seg(A,D).seg(B,C);else f.seg(A,B).seg(D,C);
  return P(`右の図のように、円周上の4点A、B、C、Dについて、線分ACとBDが点Pで交わっています。${T[0]} ∽ ${T[1]} であることを次のように示しました。（　　）にあてはまる角やことばを答えなさい。<br>(1) ${T[2]}に対する円周角は等しいので　${T[3]} = ${BL}<br>(2) ${T[5]}に対する円周角は等しいので　${T[6]} = ${BL}<br>(3) ${BL}がそれぞれ等しいので　${T[0]} ∽ ${T[1]}`,
   `(1) ${T[4]}　(2) ${T[7]}　(3) 2組の角`,eqLines(`(1) ${T[3]} と ${T[4]} はどちらも${T[2]}に対する円周角`,`(2) ${T[6]} と ${T[7]} はどちらも${T[5]}に対する円周角`,`(3) 2組の角がそれぞれ等しいので相似（対頂角 ${k?'∠APD = ∠BPC':'∠APB = ∠DPC'} を使ってもよい）`),{fig:f.svg(),blanks:['(1)','(2)','(3)']})});
addVariants('t1_propg','readgraph',
 d=>{if(d!==2)return null;const a=pick([6,8,12,-6,-8,-12]);const xs=range(-6,6).filter(x=>x&&Math.abs(x)>=2&&a%x===0&&Math.abs(a/x)<=6&&Math.abs(a/x)>=1);const p=pick(xs);const q=a/p;
  let m;do{m=pick([5,-5,7,-7,9,-9,10,-10,16,-16,24,-24])}while(Math.abs(m)<=6&&a%m===0);
  const f=plane([-6,6],[-6,6],4.2);plot(f,x=>a/x,0.2,6.6,{w:0.55});plot(f,x=>a/x,-6.6,-0.2,{w:0.55});const At=f.T(V(p,q));f.dot(At);f.text(vadd(At,V(p>0?2.6:-2.6,q>0?-2.4:3.6)),'A',{size:3.3});
  return P(`右の図の曲線は、点Aを通る反比例のグラフです。<br>(1) このグラフの式を求めなさい。<br>(2) このグラフ上で、${X} 座標が ${mn(m)} である点の ${Y} 座標を求めなさい。<br>(3) このグラフ上に点Pをとり、Pから ${X} 軸、${Y} 軸にそれぞれ垂線PQ、PRをひきます。原点をOとするとき、長方形OQPRの面積を求めなさい。`,
   `(1) ${Y} = ${a<0?'−':''}${fS(Math.abs(a),X)}　(2) ${fr(a,m)}　(3) ${Math.abs(a)}`,eqLines(`(1) 点A (${mn(p)}, ${mn(q)}) を通るので、${Y} = ${fS('<i>a</i>',X)} に代入して <i>a</i> = ${mn(p)} × ${pn(q)} = ${mn(a)}`,`(2) ${X} = ${mn(m)} を代入して ${Y} = ${a*m<0?'−':''}${fS(Math.abs(a),Math.abs(m))}${gcd(Math.abs(a),Math.abs(m))>1?' = '+fr(a,m):''}`,`(3) 長方形OQPRの横と縦は、Pの ${X} 座標と ${Y} 座標の絶対値。反比例では ${X}${Y} = ${mn(a)}（一定）なので、面積はPの位置にかかわらず ${Math.abs(a)}`),{fig:f.svg(),blanks:['(1)','(2)','(3)']})});
addVariants('t3_parab','cross',
 d=>{if(d!==0)return null;const a=pick([1,1,2]);let r1,r2;do{r1=R(-4,4);r2=R(-4,4)}while(!r1||!r2||r1>=r2||r1+r2===0);const m=a*(r1+r2),b=-a*r1*r2;
  const fac=r=>`(${X} ${r>0?'−':'+'} ${Math.abs(r)})`;const lineS=`${Y} = ${cf(m)}${X} ${b>0?'+':'−'} ${Math.abs(b)}`;
  return P(`関数 ${Y} = ${a===1?'':a}${X}${sup(2)} のグラフと直線 ${lineS} の交点の座標を求めなさい。`,`(${mn(r1)}, ${a*r1*r1})、(${mn(r2)}, ${a*r2*r2})`,
   eqLines(`2つの式から ${Y} を消去して ${a===1?'':a}${X}${sup(2)} = ${cf(m)}${X} ${b>0?'+':'−'} ${Math.abs(b)}`,a===1?`${X}${sup(2)} ${m>0?'−':'+'} ${Math.abs(m)===1?'':Math.abs(m)}${X} ${b>0?'−':'+'} ${Math.abs(b)} = 0`:`両辺を${a}でわって ${X}${sup(2)} ${m>0?'−':'+'} ${Math.abs(m/a)===1?'':Math.abs(m/a)}${X} ${b>0?'−':'+'} ${Math.abs(b/a)} = 0`,`${fac(r1)}${fac(r2)} = 0 より ${X} = ${mn(r1)}、${mn(r2)}`,`${Y} = ${a===1?'':a}${X}${sup(2)} に代入して ${Y} = ${a*r1*r1}、${a*r2*r2}`))});
addVariants('t2_linf','use',
 d=>{if(d!==0)return null;const a=R(1,5)*100,b=pick([100,150,200,250,300]);const x1=R(2,6);let x2;do{x2=R(3,10)}while(x2===x1);const c=a+b*x2;
  return P(`ある駐車場の料金は、基本料金${a}円に、1時間ごとに${b}円が加わります。${X} 時間とめたときの料金を ${Y} 円とします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) ${x1}時間とめたときの料金を求めなさい。<br>(3) 料金が${c.toLocaleString()}円になるのは、何時間とめたときですか。`,`(1) ${Y} = ${b}${X} + ${a}　(2) ${(a+b*x1).toLocaleString()}円　(3) ${x2}時間`,
   eqLines(`(1) 1時間ごとに ${b}円ずつ増え、${X} = 0 のとき ${a}円なので ${Y} = ${b}${X} + ${a}`,`(2) ${Y} = ${b} × ${x1} + ${a} = ${a+b*x1}`,`(3) ${c} = ${b}${X} + ${a} より ${b}${X} = ${c-a}、${X} = ${x2}`),{blanks:['(1)','(2)','(3)']})});
addVariants('t3_pyth','space',
 d=>{if(d!==0)return null;const [r,h,L]=pick([[3,8,10],[4,6,10],[6,5,13],[6,16,20],[8,12,20],[4,15,17],[5,24,26],[8,30,34],[12,10,26],[9,24,30]]);
  return P(`底面の半径が${r}cm、高さが${h}cmの円柱の形をした容器があります。この容器の中に、まっすぐな棒をななめに入れるとき、容器の中にすっぽり入る棒の長さは最大で何cmですか。ただし、棒の太さは考えないものとします。`,`${L}cm`,
   eqLines(`いちばん長く入るのは、底面の円周上の点から、中心をはさんで反対側にある上の面の円周上の点までの長さ`,`底面の直径 ${2*r}cm と高さ ${h}cm を2辺とする長方形の対角線を考えて`,`${2*r}${sup(2)} + ${h}${sup(2)} = ${L*L}、長さは ${L}cm`))});
addVariants('t2_linf','area',
 d=>{if(d!==2)return null;let p1,p2,mm,c,q1,q2;for(let t=0;t<200;t++){p1=-R(1,4);p2=R(1,5);mm=pick([-2,-1,1,2]);c=R(2,6);q1=mm*p1+c;q2=mm*p2+c;if(q1>0&&q2>0&&p1+p2!==0&&q1+q2!==0&&Math.abs((q1+q2)/(p1+p2))<=6)break;p1=0}if(!p1)return null;
  const S2=c*(p2-p1);/* 面積の2倍 */const lineAB=`${Y} = ${cf(mm)}${X} + ${c}`;
  return P(`座標平面上に、2点 A(${mn(p1)}, ${q1})、B(${p2}, ${q2}) があります。原点をOとし、座標の1目もりを1cmとします。<br>(1) △OABの面積を求めなさい。<br>(2) 原点Oを通り、△OABの面積を2等分する直線の式を求めなさい。`,`(1) ${frT(S2,2)}cm${sup(2)}　(2) ${Y} = ${(q1+q2)/(p1+p2)===1?'':(q1+q2)/(p1+p2)===-1?'−':fr(q1+q2,p1+p2)}${X}`,
   eqLines(`(1) 直線ABの式は ${lineAB} で、${Y} 軸との交点をCとすると C(0, ${c})`,`△OAB = △OAC + △OBC = ${fr(1,2)} × ${c} × ${-p1} + ${fr(1,2)} × ${c} × ${p2} = ${fr(S2,2)}（cm${sup(2)}）`,`(2) ABの中点をMとすると、△OAM と △OBM は底辺 AM = BM、高さが等しいので面積が等しい`,`M (${fr(p1+p2,2)}, ${fr(q1+q2,2)})、直線OMの傾きは ${(p1+p2)===2?fr(q1+q2,2)+'（点Mのx座標が 1 なので、y座標がそのまま傾きになる）':fr(q1+q2,2)+' '+((p1+p2)%2?'× '+((p1+p2)<0?'('+fr(2,p1+p2)+')':fr(2,p1+p2)):'÷ '+((p1+p2)<0?'('+fr(p1+p2,2)+')':fr(p1+p2,2)))+' = '+fr(q1+q2,p1+p2)}`,`${Y} = ${(q1+q2)/(p1+p2)===1?'':(q1+q2)/(p1+p2)===-1?'−':fr(q1+q2,p1+p2)}${X}`),{blanks:['(1)','(2)']})});
