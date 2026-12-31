/* --- 定期アップデート27：証明（平行四辺形の対角線の交点を通る直線）・反比例の表とグラフ・x軸やy軸に平行な直線・歩いて走る道のり・3本の平行線と線分の比・作図のことば・正方形の上を動く2点・正多角形と対角線の角 --- */
PF.push(
 {lv:1,id:'pgcross',setup:'平行四辺形ABCDの対角線の交点をOとします。点Oを通る直線が、辺AD、BCと交わる点をそれぞれE、Fとします。',goal:'OE = OF',tri:'△OAE と △OCF',cond:'1組の辺とその両端の角',
  fig(){const f=new Fig();const A=V(-12,-11),D=V(20,-11),C=V(12,11),B=V(-20,11);const O=vmid(A,C);const E=vadd(A,vmul(vsub(D,A),0.62)),F=vsub(vmul(O,2),E);
   f.poly([A,B,C,D]).seg(A,C).seg(B,D,{w:0.25}).seg(E,F);
   f.lab(A,'A',O,3.2);f.lab(B,'B',O,3.2);f.lab(C,'C',O,3.2);f.lab(D,'D',O,3.2);f.text(vadd(E,V(0,-3.2)),'E',{size:3.3});f.text(vadd(F,V(0,3.4)),'F',{size:3.3});f.text(vadd(O,V(-3.4,0.4)),'O',{size:3.2});
   f.tick(A,O,1).tick(O,C,1);f.ang(A,O,E,'',{r:5}).ang(C,O,F,'',{r:5});return f.svg()},
  lines:['△OAE と △OCF において',['平行四辺形の対角線はそれぞれの中点で交わるので　OA = ',{b:'OC'},'　…①'],['',{b:'対頂角'},' は等しいので　∠AOE = ∠COF　…②'],['AD ∥ BC より、',{b:'錯角'},' は等しいので　∠OAE = ∠',{b:'OCF'},'　…③'],['①、②、③より、',{b:'1組の辺とその両端の角'},' がそれぞれ等しいので'],'△OAE ≡ △OCF',['合同な図形の ',{b:'対応する辺'},' は等しいので　OE = OF']]});
addVariants('t1_propg','draw',
 d=>{if(d!==0)return null;const [k,xs]=pick([[6,[-6,-3,-2,-1,1,2,3,6]],[-6,[-6,-3,-2,-1,1,2,3,6]],[12,[-6,-4,-3,-2,2,3,4,6]],[-12,[-6,-4,-3,-2,2,3,4,6]],[4,[-4,-2,-1,1,2,4]],[-4,[-4,-2,-1,1,2,4]]]);
  const show=new Set(shuffle(xs.map((_,i)=>i)).slice(0,2));const ys=xs.map(x=>k/x);
  const tb=(full)=>'<table class="kt-table"><tr><th>'+X+'</th>'+xs.map(x=>'<td>'+mn(x)+'</td>').join('')+'</tr><tr><th>'+Y+'</th>'+ys.map((y,i)=>'<td>'+(full||show.has(i)?mn(y):'')+'</td>').join('')+'</tr></table>';
  const g=plane([-6,6],[-6,6],4.2),f=plane([-6,6],[-6,6],4.2);plot(g,x=>k/x,0.2,6.6,{w:0.6});plot(g,x=>k/x,-6.6,-0.2,{w:0.6});xs.forEach((x,i)=>g.dot(g.T(V(x,ys[i])),{r:0.6}));
  const hy=(k<0?'−':'')+fx(Math.abs(k));
  return P(`反比例 ${Y} = ${hy} について、次の問いに答えなさい。<br>(1) 下の表のあいているところをうめなさい。<br>${tb(0)}(2) グラフを右の図にかきなさい。`,`(1) ${tb(1)}(2) 右の図`,
   eqLines(`(1) ${Y} = ${mn(k)} ÷ ${X} で求める（例：${X} = ${mn(xs[0])} のとき ${Y} = ${mn(k)} ÷ ${pn(xs[0])} = ${mn(ys[0])}）`,`(2) 表の点をとって、なめらかな2つの曲線で結ぶ（座標軸とは交わらない）`),{fig:f.svg(),afig:g.svg(),blanks:['(1)','(2)'],draw:1})});
addVariants('t2_linf','draw',
 d=>{if(d!==1)return null;let k,a,c;do{k=pick([-4,-3,-2,2,3,4,5]);a=pick([2,3,-2,-3]);c=a*pick([-3,-2,-1,1,2,3,4])}while(Math.abs(c/a)===Math.abs(k));const h=c/a;
  const f=plane([-6,6],[-6,6],4.2),g=plane([-6,6],[-6,6],4.2);g.seg(g.T(V(-6,k)),g.T(V(6,k)),{w:0.6});g.seg(g.T(V(h,-6)),g.T(V(h,6)),{w:0.6});
  g.text(vadd(g.T(V(h>0?-4.5:4.5,k)),V(0,-2.6)),'(1)',{size:3});g.text(vadd(g.T(V(h,k>0?-3:3)),V(h>0?3.4:-3.4,0)),'(2)',{size:3});
  return P(`次の方程式のグラフを右の図にかきなさい。<br>(1) ${Y} = ${mn(k)}　(2) ${mn(a)}${X} = ${mn(c)}`,'右の図',
   eqLines(`(1) ${X} がどんな値でも ${Y} = ${mn(k)} なので、点 (0, ${mn(k)}) を通り、${X} 軸に平行な直線`,`(2) ${X} = ${mn(c)} × ${a<0?'(−'+fr(1,-a)+')':fr(1,a)} = ${mn(h)} なので、点 (${mn(h)}, 0) を通り、${Y} 軸に平行な直線`),{fig:f.svg(),afig:g.svg(),draw:1})});
addVariants('t2_simword','speed',
 d=>{if(d!==0)return null;const v1=pick([10,12,14,15,16,18]),v2=pick([3,4,5]);const h1=pick([0.5,1,1.5,2]),h2=pick([0.5,1,1.5]);const x=v1*h1,y=v2*h2;if(!Number.isInteger(x)||!Number.isInteger(y))return null;const D=x+y,T=h1+h2;
  const hm=t=>{const h=Math.floor(t),m=Math.round((t-h)*60);return (h?h+'時間':'')+(m?m+'分':'')};const L0=v1*v2/gcd(v1,v2)*(Number.isInteger(T)?1:2);const L=L0/gcd(gcd(L0/v1,L0/v2),L0*T);const Tt=Number.isInteger(T)?String(T):fr(2*T,2);
  const pl=pick([['A町からB町まで','A町を出て'],['家からおじさんの家まで','家を出て'],['キャンプ場から駅まで','キャンプ場を出て']]);
  return P(`${pl[0]}の道のりは${D}kmです。${pl[1]}、はじめは自転車で時速${v1}kmで進み、途中から時速${v2}kmで歩いたところ、全部で${hm(T)}かかりました。自転車で進んだ道のりと歩いた道のりをそれぞれ求めなさい。`,`自転車で進んだ道のり ${x}km、歩いた道のり ${y}km`,
   eqLines(`自転車で進んだ道のりを ${X} km、歩いた道のりを ${Y} km とすると`,`${X} + ${Y} = ${D}　…①`,`${Number.isInteger(T)?'':hm(T)+' = '+Tt+' 時間なので　'}${fr(1,v1).replace('>1<','>'+X+'<')} + ${fr(1,v2).replace('>1<','>'+Y+'<')} = ${Tt}　…②`,`② の両辺に ${L} をかけて　${cf(L/v1)}${X} + ${cf(L/v2)}${Y} = ${L*T}　…③`,...simSteps(X,Y,[1,1,D],[L/v1,L/v2,L*T],x,y,'①','③')),{blanks:['自転車で進んだ道のり','歩いた道のり']})});
addVariants('t3_sim','para',
 d=>{if(d!==1)return null;let a,b,c,xx,ask;for(let i=0;i<200;i++){a=R(2,9);b=R(2,9);c=R(2,12);ask=R(0,1);if(a===b)continue;xx=ask?b*c/a:a*c/b;if(Number.isInteger(xx)&&xx!==c&&xx<=20)break;xx=null}if(!xx)return null;
  const f=new Fig();const g1=30*a/(a+b),g2=30*b/(a+b),y0=-15,y1=y0+g1,y2=y1+g2;const s1=-0.35,s2=0.42;const P1=y=>V(-14+s1*(y-y0),y),P2=y=>V(8+s2*(y-y0),y);
  [y0,y1,y2].forEach((y,i)=>{f.seg(V(-26,y),V(26,y));f.text(V(28.5,y),['ℓ','m','n'][i],{size:3.3,italic:1})});f.seg(P1(y0-5),P1(y2+5));f.seg(P2(y0-5),P2(y2+5));
  f.text(vadd(vmid(P1(y0),P1(y1)),V(-3.6,0)),a+'cm',{size:3});f.text(vadd(vmid(P1(y1),P1(y2)),V(-3.6,0)),b+'cm',{size:3});
  f.text(vadd(vmid(P2(y0),P2(y1)),V(4,0)),ask?c+'cm':'<i>x</i>cm',{size:3});f.text(vadd(vmid(P2(y1),P2(y2)),V(4,0)),ask?'<i>x</i>cm':c+'cm',{size:3});
  return P(`右の図で、直線 ℓ、m、n は平行です。<i>x</i> の値を求めなさい。`,`<i>x</i> = ${xx}`,
   eqLines(`平行な3つの直線に2つの直線が交わるとき、切り取られる線分の比は等しいので`,ask?`${a} : ${b} = ${c} : <i>x</i>`:`${a} : ${b} = <i>x</i> : ${c}`,ask?`${a}<i>x</i> = ${b*c}　<i>x</i> = ${xx}`:`${b}<i>x</i> = ${a*c}　<i>x</i> = ${xx}`),{fig:f.svg()})});
addVariants('t1_plane','construct',
 d=>{if(d!==0)return null;const facts=[['線分ABの垂直二等分線上の点は、2点A、Bからの距離が（　　）。','等しい'],['∠XOYの二等分線上の点は、2辺OX、OYからの距離が（　　）。','等しい'],['2点A、Bから等しい距離にある点を作図するには、線分ABの（　　）を作図する。','垂直二等分線'],['∠XOYの2辺から等しい距離にある点を作図するには、∠XOYの（　　）を作図する。','二等分線（角の二等分線）'],['円の接線は、接点を通る（　　）に垂直である。','半径'],['直線ℓ上の点Pを通るℓの垂線は、点Pを頂点とする180°の角の（　　）と考えて作図できる。','二等分線（角の二等分線）'],['線分ABの中点は、線分ABの（　　）と線分ABの交点である。','垂直二等分線']];
  const sel=shuffle(facts.slice()).slice(0,3);
  return P(`次の（　　）にあてはまることばを答えなさい。<br>`+sel.map((s,i)=>`(${i+1}) ${s[0]}`).join('<br>'),sel.map((s,i)=>`(${i+1}) ${s[1]}`).join('　'),
   eqLines('垂直二等分線は「2点から等しい距離にある点の集まり」、角の二等分線は「角の2辺から等しい距離にある点の集まり」と覚えておく'),{blanks:['(1)','(2)','(3)']})});
addVariants('t3_quadword','move',
 d=>{if(d!==1)return null;const a=R(8,14);let t;do{t=R(1,a-1)}while(2*t===a||((a-t)*t)%2);const S=(a-t)*t/2,t2=a-t,lo=Math.min(t,t2),hi=Math.max(t,t2);
  const f=new Fig();const A=V(-12,-12),B=V(-12,12),C=V(12,12),D=V(12,-12);const Pp=vadd(A,vmul(vsub(B,A),0.4)),Q=vadd(B,vmul(vsub(C,B),0.4));f.poly([A,B,C,D]).poly([Pp,B,Q],{fill:'#e6e6e6'});
  f.lab(A,'A',[A,B,C,D],3.2);f.lab(B,'B',[A,B,C,D],3.2);f.lab(C,'C',[A,B,C,D],3.2);f.lab(D,'D',[A,B,C,D],3.2);f.dot(Pp).dot(Q);f.text(vadd(Pp,V(-3.2,0)),'P',{size:3.2});f.text(vadd(Q,V(0,3.4)),'Q',{size:3.2});
  return P(`右の図のような1辺${a}cmの正方形ABCDがあります。点PはAを出発して辺AB上をBまで毎秒1cmで、点QはPと同時にBを出発して辺BC上をCまで毎秒1cmで動きます。△PBQの面積が${S}cm${sup(2)}になるのは、出発してから何秒後ですか。すべて答えなさい。`,`${lo}秒後と${hi}秒後`,
   eqLines(`出発してから ${X} 秒後とすると　PB = ${a} − ${X}（cm）、BQ = ${X}（cm）`,`${fr(1,2)} × (${a} − ${X}) × ${X} = ${S}`,`${X}${sup(2)} − ${a}${X} + ${2*S} = 0`,`(${X} − ${lo})(${X} − ${hi}) = 0　${X} = ${lo}、${hi}`,`0 ＜ ${X} ＜ ${a} なので、どちらも問題に合っている`),{fig:f.svg()})});
addVariants('t2_angle','polygon',
 d=>{if(d===0)return null;const n=pick([5,6,8,9,10,12]);const inn=180*(n-2)/n,b=180/n;const r=21;const pts=range(0,n-1).map(i=>degV(-90-180/n+360*i/n,r));const nm='ABCDEFGHIJKL'.slice(0,n).split('');const [A,B,C,Dv]=pts;
  const f=new Fig();f.poly(pts,{w:0.45});nm.forEach((s,i)=>f.lab(pts[i],s,V(0,0),3.2));f.seg(A,C);const k=d===1?0:1;
  if(k)f.ang(C,A,Dv,'x',{r:4.2});else f.ang(A,B,C,'x',{r:4.2});const ask=k?'∠ACD':'∠BAC';const ans=k?inn-b:b;const nn=['','','','','','五','六','','八','九','十','','十二'][n];
  return P(`右の図の${nn}角形${nm.join('')}は正${nn}角形です。対角線ACをひくとき、∠x（${ask}）の大きさを求めなさい。`,`${ans}°`,
   eqLines(`正${nn}角形の1つの内角は　180° × ${n-2} × ${fr(1,n)} = ${inn}°`,`△ABCは BA = BC の二等辺三角形なので　∠BAC = ∠BCA = (180° − ${inn}°) ÷ 2 = ${b}°`,k?`∠x = ∠BCD − ∠BCA = ${inn}° − ${b}° = ${ans}°`:`∠x = ${ans}°`),{fig:f.svg()})});
