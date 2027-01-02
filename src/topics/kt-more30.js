/* --- 定期アップデート26：証明（二等辺三角形と角の二等分線）・比例と反比例のグラフの交点・比例式の利用・2つの鉄橋と列車・半円の弧の比と円周角・3色の玉の確率・y＝ax²のグラフとx軸について対称なグラフ --- */
PF.push(
 {lv:2,id:'isobis',setup:'AB = AC の二等辺三角形ABCで、∠Bの二等分線と辺ACの交点をD、∠Cの二等分線と辺ABの交点をEとします。',goal:'BD = CE',tri:'△DBC と △ECB',cond:'1組の辺とその両端の角',
  fig(){const f=new Fig();const A=V(0,-26),B=V(-16,10),C=V(16,10);const ab=vlen(vsub(B,A)),bc=vlen(vsub(C,B));const D=vadd(A,vmul(vsub(C,A),ab/(ab+bc))),E=vadd(A,vmul(vsub(B,A),ab/(ab+bc)));
   f.poly([A,B,C]).seg(B,D).seg(C,E);
   f.text(vadd(A,V(0,-3.2)),'A',{size:3.3});f.text(vadd(B,V(-2.8,1.6)),'B',{size:3.3});f.text(vadd(C,V(2.8,1.6)),'C',{size:3.3});f.text(vadd(D,V(3,-0.8)),'D',{size:3.3});f.text(vadd(E,V(-3,-0.8)),'E',{size:3.3});
   f.tick(A,B,2).tick(A,C,2);f.ang(B,D,A,'',{r:5}).ang(B,C,D,'',{r:6});f.ang(C,A,E,'',{r:5}).ang(C,E,B,'',{r:6});return f.svg()},
  lines:['△DBC と △ECB において',['共通な辺だから　BC = ',{b:'CB'},'　…①'],['二等辺三角形の ',{b:'底角'},' は等しいので　∠ABC = ∠ACB　…②'],['BD、CE はそれぞれ ∠B、∠C の二等分線だから、②より　∠DBC = ∠',{b:'ECB'},'　…③'],['②より　∠DCB = ∠',{b:'EBC'},'　…④'],['①、③、④より、',{b:'1組の辺とその両端の角'},' がそれぞれ等しいので'],'△DBC ≡ △ECB',['合同な図形の ',{b:'対応する辺'},' は等しいので　BD = CE']]});
addVariants('t1_propg','draw',
 d=>{if(d!==2)return null;const [p,q,m]=pick([[1,2,4],[1,2,2],[2,1,2],[1,1,3],[2,3,3],[1,3,3],[3,2,2],[1,4,4],[-1,2,4],[-2,1,2],[-1,1,2],[-2,3,3]]);const k=p*m*m/q,ym=p*m/q;
  const f=plane([-6,6],[-6,6],4.2),g=plane([-6,6],[-6,6],4.2);plot(g,x=>p/q*x,-6,6,{w:0.6});plot(g,x=>k/x,0.2,6.6,{w:0.6});plot(g,x=>k/x,-6.6,-0.2,{w:0.6});g.dot(g.T(V(m,ym)),{r:0.7});g.dot(g.T(V(-m,-ym)),{r:0.7});
  const co=q===1?cf(p):(p<0?'−':'')+fr(Math.abs(p),q);const hy=(k<0?'−':'')+fx(Math.abs(k));
  return P(`次の(1)、(2)のグラフを右の図にかきなさい。また、2つのグラフの交点の座標を求めなさい。<br>(1) ${Y} = ${co}${X}　(2) ${Y} = ${hy}`,`右の図、交点 (${m}, ${mn(ym)})、(${mn(-m)}, ${mn(-ym)})`,
   eqLines(`(1) 原点と点 (${q}, ${mn(p)}) を通る直線`,`(2) 点 (${m}, ${mn(ym)})、(${mn(-m)}, ${mn(-ym)}) などを通る2つの曲線`,`グラフから、交点は (${m}, ${mn(ym)})、(${mn(-m)}, ${mn(-ym)})`,`（確かめ：${X} = ${m} のとき、(1) は ${Y} = ${mn(ym)}、(2) も ${Y} = ${mn(k)} ÷ ${m} = ${mn(ym)}）`),{fig:f.svg(),afig:g.svg(),draw:1})});
addVariants('t1_eqword','ratio',
 d=>{if(d!==0)return null;const [a,b]=pick([[2,3],[3,5],[1,4],[4,7],[3,4],[2,5],[5,8]]);const c=b*R(2,12)*10,x=a*c/b;const ctx=pick([['ドレッシングを作るのに、酢とサラダ油を','酢','サラダ油','mL'],['コーヒー牛乳を作るのに、コーヒーと牛乳を','コーヒー','牛乳','mL'],['ジュースを作るのに、果汁と水を','果汁','水','mL']]);
  return P(`${ctx[0]} ${a} : ${b} の割合で混ぜます。${ctx[2]}を ${c}${ctx[3]} 使うとき、${ctx[1]}は何${ctx[3]}使えばよいですか。`,`${x}${ctx[3]}`,
   eqLines(`${ctx[1]}を ${X} ${ctx[3]} とすると　${X} : ${c} = ${a} : ${b}`,(a===1?`${b}${X} = ${c}`:`${b}${X} = ${c} × ${a}`),`${X} = ${x}`))});
addVariants('t2_simword','speed',
 d=>{if(d!==2)return null;let v,L,t1,t2,B1,B2;for(let k=0;k<300;k++){v=R(15,30);L=R(10,30)*10;t1=R(20,40);t2=R(t1+8,t1+40);B1=v*t1-L;B2=v*t2-L;if(B1>=200&&B1%10===0&&B2%10===0)break;v=0}if(!v)return null;
  return P(`一定の速さで走る列車が、長さ${B1.toLocaleString()}mの鉄橋Aを渡り始めてから渡り終わるまでに${t1}秒かかりました。また、長さ${B2.toLocaleString()}mの鉄橋Bを渡り始めてから渡り終わるまでには${t2}秒かかりました。この列車の長さと、秒速何mで走っているかを求めなさい。`,`長さ ${L}m、秒速 ${v}m`,
   eqLines(`列車の長さを ${X} m、速さを秒速 ${Y} m とする`,`渡り始めてから渡り終わるまでに進む道のりは（鉄橋の長さ ＋ 列車の長さ）なので`,`${X} + ${B1} = ${t1}${Y}　…①`,`${X} + ${B2} = ${t2}${Y}　…②`,`② − ① より　${B2-B1} = ${t2-t1}${Y}`,`${Y} = ${B2-B1} × ${fr(1,t2-t1)} = ${v}`,`① に代入して　${X} + ${B1} = ${t1*v}`,`${X} = ${t1*v} − ${B1} = ${L}`),{blanks:['長さ','速さ']})});
addVariants('t3_circ','arc',
 d=>{if(d!==1)return null;let m,n;do{m=R(1,7);n=R(1,8)}while(gcd(m,n)!==1||(90*m)%(m+n)!==0||m===n||m+n<3);const x1=90*m/(m+n),x2=90*n/(m+n);if(x1<15||x2<15)return null;const atB=R(0,1);
  const f=circBase();const O=V(0,0);const A=cp(180),B=cp(0),C=cp(180-180*m/(m+n));f.seg(A,B).seg(A,C).seg(C,B);f.dot(O,{r:0.6});f.text(V(0,3.4),'O',{size:3.2});cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');
  if(atB)f.ang(B,A,C,'x',{r:6});else f.ang(A,C,B,'x',{r:6});
  return P(`右の図で、線分ABは円Oの直径で、点Cは円周上の点です。弧AC : 弧BC = ${m} : ${n} のとき、∠x（${atB?'∠ABC':'∠BAC'}）の大きさを求めなさい。`,`${atB?x1:x2}°`,
   eqLines(`直径に対する円周角なので　∠ACB = 90°`,`円周角の大きさは弧の長さに比例するので　∠ABC : ∠BAC = 弧AC : 弧BC = ${m} : ${n}`,`∠ABC + ∠BAC = 180° − 90° = 90°`,`∠x = 90° × ${fr(atB?m:n,m+n)} = ${atB?x1:x2}°`),{fig:f.svg()})});
addVariants('t2_prob','balls',
 d=>{if(d!==1)return null;const [r,w,b]=pick([[2,1,1],[2,2,1],[3,1,1],[1,2,1],[2,1,2],[3,2,1],[1,1,2]]);const balls=[...Array(r)].map((_,i)=>['赤',r>1?'赤'+(i+1):'赤']).concat([...Array(w)].map((_,i)=>['白',w>1?'白'+(i+1):'白']),[...Array(b)].map((_,i)=>['青',b>1?'青'+(i+1):'青']));
  const pr=[];for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++)pr.push([balls[i],balls[j]]);const diff=R(0,1);const ok=pr.filter(([s,t])=>diff?s[0]!==t[0]:s[0]===t[0]);if(!ok.length)return null;
  return P(`袋の中に赤玉${r}個、白玉${w}個、青玉${b}個が入っています。この袋から同時に2個の玉を取り出すとき、${diff?'2個の玉の色がちがう':'2個の玉が同じ色である'}確率を求めなさい。`,fr(ok.length,pr.length),
   eqLines(`玉を区別して書くと、取り出し方は　${pr.map(([s,t])=>'{'+s[1]+'、'+t[1]+'}').join('、')}　の ${pr.length}通り`,`${diff?'色がちがう':'同じ色の'}組み合わせは　${ok.length<=10?ok.map(([s,t])=>'{'+s[1]+'、'+t[1]+'}').join('、')+'　の ':''}${ok.length}通り${ok.length>10?'（同じ色の組み合わせ '+pr.filter(([s,t])=>s[0]===t[0]).map(([s,t])=>'{'+s[1]+'、'+t[1]+'}').join('、')+' の '+(pr.length-ok.length)+'通りを全体からひいて '+pr.length+' − '+(pr.length-ok.length)+' = '+ok.length+'）':''}`,`確率は　${fPr(ok.length,pr.length)}`))});
addVariants('t3_parab','graph',
 d=>{if(d!==1)return null;const a=pick([[1,2],[2,1],[1,4],[3,1],[-1,2],[-2,1],[1,3],[-1,4]]);let p,t;do{p=pick([-4,-3,-2,-1,1,2,3,4]);t=pick([-6,-5,-4,-3,-2,2,3,4,5,6])}while(Math.abs(p)===Math.abs(t)||(a[0]*p*p)%a[1]||(a[0]*t*t)%a[1]);const q=a[0]*p*p/a[1],yt=a[0]*t*t/a[1];
  const as=a[1]===1?cf(a[0]):(a[0]<0?'−':'')+fr(Math.abs(a[0]),a[1]),ms=a[1]===1?cf(-a[0]):(a[0]>0?'−':'')+fr(Math.abs(a[0]),a[1]);
  return P(`関数 ${Y} = <i>a</i>${X}${sup(2)} のグラフが点 A(${mn(p)}, ${mn(q)}) を通っています。<br>(1) <i>a</i> の値を求めなさい。<br>(2) このグラフ上にあって、${X} 座標が ${mn(t)} である点Bの ${Y} 座標を求めなさい。<br>(3) このグラフと ${X} 軸について対称なグラフの式を求めなさい。`,`(1) <i>a</i> = ${fr(a[0],a[1])}　(2) ${mn(yt)}　(3) ${Y} = ${ms}${X}${sup(2)}`,
   eqLines(`(1) ${mn(q)} = <i>a</i> × ${pn(p)}${sup(2)}`,`${p*p===1?'':p*p}<i>a</i> = ${mn(q)}`,...(p*p===1?[]:[`<i>a</i> = ${mn(q)} × ${fr(1,p*p)} = ${fr(a[0],a[1])}`]),`(2) ${Y} = ${as}${X}${sup(2)} に ${X} = ${mn(t)} を代入して`,`${Y} = ${a[1]===1&&a[0]===1?'':a[1]===1?mn(a[0])+' × ':as+' × '}${pn(t)}${sup(2)} = ${mn(yt)}`,`(3) ${X} 軸について対称なグラフは、${Y} 座標の符号が逆になるので　${Y} = ${ms}${X}${sup(2)}`),{blanks:['(1)','(2)','(3)']})});
