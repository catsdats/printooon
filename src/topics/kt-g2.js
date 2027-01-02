/* ===== 中2 ===== */
function KANJ(n){const d=['','一','二','三','四','五','六','七','八','九'];if(n<10)return d[n];const t=Math.floor(n/10),r=n%10;return (t>1?d[t]:'')+'十'+d[r]}
topic('t2_simword','中2','連立方程式の文章題','連',[
 ['cost','代金・個数の問題','個数の式と代金の式を2つ作る',d=>{
  if(d<2){let a,b,n,x;do{a=pick(d===0?[80,100,120,150]:[500,800,1000,1200]);b=pick(d===0?[50,60,70,90]:[200,300,400,600]);n=R(8,20);x=R(2,n-2)}while(a===b);const y=n-x,T=a*x+b*y;
   const [A,B,u,w]=d===0?['りんご','みかん','個','買い']:['大人','子ども','人','入館し'];
   return P(d===0?`1個${a}円の${A}と1個${b}円の${B}を合わせて${n}個買ったら、代金は${yen(T)}円でした。${A}と${B}をそれぞれ何個買いましたか。`:`ある美術館の入館料は大人1人${yen(a)}円、子ども1人${yen(b)}円です。大人と子ども合わせて${n}人が入館し、入館料の合計は${yen(T)}円でした。大人と子どもはそれぞれ何人ですか。`,
    `${A} ${x}${u}、${B} ${y}${u}`,eqLines(`${A}を ${X} ${u}、${B}を ${Y} ${u}とすると`,`${X} + ${Y} = ${n} …①`,`${a}${X} + ${b}${Y} = ${T} …②`,...simSteps(X,Y,[1,1,n],[a,b,T],x,y)),{blanks:[A,B]})}
  let a,b,p,q,r,s,T1,T2;do{a=R(8,20)*10;b=R(5,15)*10;p=R(2,5);q=R(2,6);r=R(1,5);s=R(2,6);T1=p*a+q*b;T2=r*a+s*b}while(a===b||p*s===q*r);
  return P(`ノート${p}冊と鉛筆${q}本を買うと${yen(T1)}円、ノート${r}冊と鉛筆${s}本を買うと${yen(T2)}円です。ノート1冊、鉛筆1本の値段をそれぞれ求めなさい。`,`ノート ${a}円、鉛筆 ${b}円`,eqLines(`ノート1冊を ${X} 円、鉛筆1本を ${Y} 円とすると`,`${cf(p)}${X} + ${cf(q)}${Y} = ${T1} …①`,`${cf(r)}${X} + ${cf(s)}${Y} = ${T2} …②`,...simSteps(X,Y,[p,q,T1],[r,s,T2],a,b)),{blanks:['ノート','鉛筆']})}],
 ['speed','速さ・道のりの問題','道のりの式と時間の式を作る',d=>{
  let a,b,x,y,t,L;
  if(d===0){do{a=pick([3,4,5]);b=pick([6,8,10,12,15]);x=R(1,4)*a;y=R(1,4)*b;t=x/a+y/b}while(a>=b||!Number.isInteger(t)||t>5);L=x+y;
   return P(`A町から${L}km離れたC町まで行くのに、途中のB町までは時速${a}kmで歩き、B町からC町までは時速${b}kmで自転車に乗ったら、全体で${t}時間かかりました。A町からB町、B町からC町の道のりをそれぞれ求めなさい。`,`AB ${x}km、BC ${y}km`,eqLines(`AB を ${X} km、BC を ${Y} km とすると`,`${X} + ${Y} = ${L} …①`,`${fr(1,a).replace('>1<','><i>x</i><')} + ${fr(1,b).replace('>1<','><i>y</i><')} = ${t} …②`,...(()=>{const M=a*b/gcd(a,b);return [`② の両辺に ${M} をかけて　${sEq(M/a,M/b,t*M,X,Y)} …③`,...simSteps(X,Y,[1,1,L],[M/a,M/b,t*M],x,y,'①','③')]})()),{blanks:['AB','BC']})}
  a=pick([60,70,80]);b=pick([150,160,180,200]);const tw=R(4,12),tr=R(2,8);x=a*tw;y=b*tr;t=tw+tr;L=x+y;
  return P(`家から${yen(L)}m離れた駅まで行くのに、はじめは分速${a}mで歩き、途中から分速${b}mで走ったら、${t}分で着きました。歩いた道のりと走った道のりをそれぞれ求めなさい。`,`歩いた道のり ${yen(x)}m、走った道のり ${yen(y)}m`,eqLines(`歩いた道のりを ${X} m、走った道のりを ${Y} m とすると`,`${X} + ${Y} = ${L} …①`,`${fr(1,a).replace('>1<','><i>x</i><')} + ${fr(1,b).replace('>1<','><i>y</i><')} = ${t} …②`,...(()=>{const M=a*b/gcd(a,b);return [`② の両辺に ${M} をかけて　${sEq(M/a,M/b,t*M,X,Y)} …③`,...simSteps(X,Y,[1,1,L],[M/a,M/b,t*M],x,y,'①','③')]})()),{blanks:['歩いた','走った']})}],
 ['percent','割合の問題','去年の人数を x、y とおき、増減を式にする',d=>{
  let N,x,y,p,q,k,up;do{x=R(5,20)*20;y=R(5,20)*20;p=pick([5,10,15,20]);q=pick([5,10,15,20]);up=d===0?1:R(0,1);k=(p*x*(up?1:1)-q*y)/100}while(!Number.isInteger(k)||k===0||!Number.isInteger(p*x/100)||!Number.isInteger(q*y/100));N=x+y;
  const X1=x+p*x/100,Y1=y-q*y/100;const kk=k>0?`${k}人増えて`:`${-k}人減って`;
  return P(`ある中学校の昨年の生徒数は${N}人でした。今年は、昨年と比べて男子が${p}%増え、女子が${q}%減ったので、全体では${kk}${N+k}人になりました。今年の男子と女子の人数をそれぞれ求めなさい。`,`男子 ${X1}人、女子 ${Y1}人`,eqLines(`昨年の男子を ${X} 人、女子を ${Y} 人とすると`,`${X} + ${Y} = ${N} …①`,`${fr(p,100)}${X} − ${fr(q,100)}${Y} = ${mn(k)} …②`,...(()=>{const g=gcd(gcd(p,q),100),M=100/g;return [`② の両辺に ${M} をかけて　${sEq(p/g,-q/g,k*M,X,Y)} …③`,...simSteps(X,Y,[1,1,N],[p/g,-q/g,k*M],x,y,'①','③')]})(),`今年は 男子 ${x} × ${fr(100+p,100)} = ${X1}、女子 ${y} × ${fr(100-q,100)} = ${Y1}`),{blanks:['男子','女子']})}],
 ['digits','整数の問題','2けたの整数は 10x + y と表す',d=>{
  let a,b;do{a=R(1,9);b=R(1,9)}while(a===b);const s=a+b,k=9*(b-a);const n=10*a+b;
  if(d===2){let m;do{a=R(1,9);b=R(0,9);m=R(2,6)}while(!(10*a+b===m*(a+b)+R(0,0))&&true?(()=>{const r=10*a+b-m*(a+b);return r<0||r>=a+b||b===a})():false);const n2=10*a+b,r=n2-m*(a+b);const k2=9*(b-a);
   return P(`2けたの正の整数があります。この整数は、十の位の数と一の位の数の和の${m}倍より${r}大きく、十の位の数と一の位の数を入れかえてできる整数は、もとの整数より${k2>=0?k2+'大きく':-k2+'小さく'}なります。もとの整数を求めなさい。`.replace('より0大きく','と等しく'),`${n2}`,eqLines(`十の位を ${X}、一の位を ${Y} とすると`,`10${X} + ${Y} = ${m}(${X} + ${Y})${r?' + '+r:''}`,`整理して　${sEq(10-m,1-m,r,X,Y)} …①`,`10${Y} + ${X} = 10${X} + ${Y}${k2>=0?' + '+k2:' − '+(-k2)}`,`整理して　${sEq(-9,9,k2,X,Y)}`,`両辺を −9 でわって　${sEq(1,-1,-k2/9,X,Y)} …②`,...simSteps(X,Y,[10-m,1-m,r],[1,-1,-k2/9],a,b)))}
  return P(`2けたの正の整数があります。十の位の数と一の位の数の和は${s}で、十の位の数と一の位の数を入れかえてできる整数は、もとの整数より${Math.abs(k)}${k>0?'大きく':'小さく'}なります。もとの整数を求めなさい。`,`${n}`,eqLines(`十の位を ${X}、一の位を ${Y} とすると`,`${X} + ${Y} = ${s} …①`,`10${Y} + ${X} = 10${X} + ${Y} ${k>0?'+':'−'} ${Math.abs(k)}`,`整理して　${sEq(-9,9,k,X,Y)}`,`両辺を −9 でわって　${sEq(1,-1,-k/9,X,Y)} …②`,...simSteps(X,Y,[1,1,s],[1,-1,-k/9],a,b)))}]
]);

/* --- 一次関数 --- */
const linEq=(n,dd,b)=>`<i>y</i> = ${lin([n,dd],b)}`;
topic('t2_linf','中2','一次関数（グラフ・利用）','一',[
 ['readgraph','グラフから式を求める','切片と傾きを読む',d=>{
  const f=plane([-6,6],[-6,6],4.2);
  if(d<2){let n,dd,b;do{dd=d===0?1:pick([2,3]);n=R(-3,3);b=R(-4,4)}while(!n||!b||(d===1&&gcd(n,dd)!==1)||Math.abs(n*4/dd+b)>6&&Math.abs(-n*4/dd+b)>6);
   plot(f,x=>n/dd*x+b,-6,6,{w:0.55});f.dot(f.T(V(0,b)));f.dot(f.T(V(dd,n+b)));
   return P('右の図の直線の式を求めなさい。',linEq(n,dd,b),`切片は ${mn(b)}。点 (0, ${mn(b)}) から右へ ${dd} 進むと ${n>0?'上':'下'}へ ${Math.abs(n)} 進むので、傾きは ${fr(n,dd)}`,{fig:f.svg()})}
  let L;for(;;){const n1=R(-3,3),b1=R(-4,4),n2=R(-3,3),b2=R(-4,4);if(!n1||!n2||n1===n2||b1===b2)continue;const x=(b2-b1)/(n1-n2);L=[n1,b1,n2,b2,x];if(Math.abs(x)<=5&&Math.abs(n1*x+b1)<=5)break}
  const [n1,b1,n2,b2,x]=L;plot(f,t=>n1*t+b1,-6,6,{w:0.55});plot(f,t=>n2*t+b2,-6,6,{w:0.55});f.dot(f.T(V(0,b1)));f.dot(f.T(V(0,b2)));
  const lx1=[6,-6].find(t=>Math.abs(n1*t+b1)<=6)??(6-b1)/n1,lx2=[6,-6].find(t=>Math.abs(n2*t+b2)<=6)??(6*Math.sign(n2)-b2)/n2;
  const e1=Math.abs(n1*6+b1)<=6?V(6,n1*6+b1):V((6*Math.sign(n1)-b1)/n1,6*Math.sign(n1)),e2=Math.abs(n2*6+b2)<=6?V(6,n2*6+b2):V((6*Math.sign(n2)-b2)/n2,6*Math.sign(n2));
  f.text(vadd(f.T(e1),V(2.4,-1.6)),'ℓ',{size:3.4,italic:1});f.text(vadd(f.T(e2),V(2.4,1.8)),'m',{size:3.4,italic:1});
  const [xn,xd]=[b2-b1,n1-n2];
  return P('右の図の2直線ℓ、mの式をそれぞれ求めなさい。また、ℓとmの交点の座標を求めなさい。',`ℓ：${linEq(n1,1,b1)}　m：${linEq(n2,1,b2)}　交点 (${fr(xn,xd)}, ${fr(n1*xn+b1*xd,xd)})`,eqLines(`ℓ は切片 ${mn(b1)}、傾き ${mn(n1)}。m は切片 ${mn(b2)}、傾き ${mn(n2)}`,`交点は、連立方程式 ${linEq(n1,1,b1)}、${linEq(n2,1,b2)} の解`,...meetSteps(n1,b1,n2,b2,X,Y,'ℓ の式')),{fig:f.svg(),blanks:['ℓ','m','交点']})}],
 ['area','2直線と三角形の面積','交点を求め、y軸上の辺を底辺にする',d=>{
  let n1,b1,n2,b2,px,py;for(;;){n1=R(-3,3);n2=R(-3,3);b1=R(2,6);b2=R(-5,-2);if(!n1||!n2||n1===n2)continue;px=(b2-b1)/(n1-n2);py=n1*px+b1;if(Number.isInteger(px)&&px!==0&&Math.abs(px)<=5&&Math.abs(py)<=6)break}
  const f=plane([-6,6],[-6,7],3.9,{grid:false,nums:false});plot(f,t=>n1*t+b1,-6,6,{w:0.5});plot(f,t=>n2*t+b2,-6,6,{w:0.5});const A=f.T(V(0,b1)),B=f.T(V(0,b2)),Pp=f.T(V(px,py));
  f.poly([A,B,Pp],{fill:'#e6e6e6',w:0.1,nob:1});f.dot(A).dot(B).dot(Pp);f.text(vadd(A,V(px>0?-2.6:2.6,-1.6)),'A',{size:3.3});f.text(vadd(B,V(px>0?-2.6:2.6,1.6)),'B',{size:3.3});f.text(vadd(Pp,V(0,-3)),'P',{size:3.3});
  const S=Math.abs(b1-b2)*Math.abs(px)/2;
  const q=`右の図のように、直線ℓ：${linEq(n1,1,b1)} と直線m：${linEq(n2,1,b2)} が点Pで交わり、ℓ、mとy軸との交点をそれぞれA、Bとします。`;
  if(d===0)return P(q+'点Pの座標を求めなさい。',`P(${mn(px)}, ${mn(py)})`,eqLines(...meetSteps(n1,b1,n2,b2,X,Y,'ℓ の式')),{fig:f.svg()});
  if(d===1)return P(q+'△PABの面積を求めなさい。ただし、座標の1目もりを1cmとします。',`${nice(S)} cm${sup(2)}`,eqLines(`交点 P(${mn(px)}, ${mn(py)})`,`AB = ${b1} − ${pn(b2)} = ${b1-b2} を底辺とすると、高さは P の x 座標の絶対値 ${Math.abs(px)}`,`${fr(1,2)} × ${b1-b2} × ${Math.abs(px)} = ${nice(S)}`),{fig:f.svg()});
  const m=b1+b2;/* 中点 M(0,m/2) */const sl=[2*py-m,2*px];
  return P(q+'点Pを通り、△PABの面積を2等分する直線の式を求めなさい。',`<i>y</i> = ${lin(sl,[m,2])}`,eqLines(`ABの中点を M(0, ${fr(m,2)}) とすると、△PAM と △PBM は底辺 AM = BM で高さが共通なので面積が等しい。よって直線PMは △PAB の面積を2等分する`,`P(${mn(px)}, ${mn(py)}) と M を通るので 傾き ＝ (${mn(py)} − ${m<0?'('+fr(m,2)+')':fr(m,2)}) ÷ (${mn(px)} − 0) = ${fr(sl[0],sl[1])}`,`<i>y</i> = ${lin(sl,[m,2])}`),{fig:f.svg()})}],
 ['draw','グラフをかく','切片の点から傾きの分だけ進む',d=>{
  const f=plane([-6,6],[-6,6],4.2),g=plane([-6,6],[-6,6],4.2);const parts=[],ex=[];
  if(d<2){const cs=[];while(cs.length<2){const dd=d===0?1:pick([2,3]),n=R(-3,3),b=R(-4,4);if(n&&(d===0||gcd(n,dd)===1)&&!cs.some(c=>c[0]===n&&c[1]===dd))cs.push([n,dd,b])}
   cs.forEach(([n,dd,b],i)=>{plot(g,x=>n/dd*x+b,-6,6,{w:0.6});g.dot(g.T(V(0,b)),{r:0.6});const sp=Math.abs(n+b)<=6?[dd,n+b]:[-dd,b-n];g.dot(g.T(V(sp[0],sp[1])),{r:0.6});const [n2,d2,b2]=cs[1-i];/* (1)(2)の文字が軸の目もりの数（5など）と重ならない所を選ぶ */const farT=t=>{const k=n/dd,ln=Math.hypot(k,1),q=vadd(g.T(V(t,k*t+b)),V(-k/ln*3.4,-1/ln*3.4));return (g.ticks||[]).every(o=>o.gone||Math.hypot(o.p.x-q.x,o.p.y-q.y)>=5)&&(g._lp||[]).every(o=>Math.abs(o.x-q.x)>=6||Math.abs(o.y-q.y)>=4)};const tx=[5.5,5,4.5,4,3.5,3,2.5,2,1.5,-5.5,-5,-4.5,-4,-3.5,-3,-2.5,-2,-1.5].find(t=>{const y=n/dd*t+b;return Math.abs(y)<=5.2&&Math.abs(y)>=1&&Math.abs(y-(n2/d2*t+b2))>=2.2&&farT(t)})??[5.5,5,4.5,4,3.5,3,2.5,2,1.5,1,-5.5,-5,-4.5,-4,-3.5,-3,-2.5,-2,-1.5,-1].find(t=>Math.abs(n/dd*t+b)<=5.4&&Math.abs(n/dd*t+b-(n2/d2*t+b2))>=1.2&&farT(t))??[5.5,5,4.5,4,3.5,3,2.5,2,1.5,-5.5,-5,-4.5,-4,-3.5,-3,-2.5,-2,-1.5].find(t=>{const y=n/dd*t+b;return Math.abs(y)<=5.2&&Math.abs(y)>=1&&Math.abs(y-(n2/d2*t+b2))>=2.2})??[5.5,5,4.5,4,3.5,3,2.5,2,1.5,1,-5.5,-5,-4.5,-4,-3.5,-3,-2.5,-2,-1.5,-1].find(t=>Math.abs(n/dd*t+b)<=5.4&&Math.abs(n/dd*t+b-(n2/d2*t+b2))>=1.2)??[5.5,5,4.5,4,3.5,3,2.5,2,-5.5,-5,-4.5,-4,-3.5,-3].find(t=>Math.abs(n/dd*t+b)<=5.4);if(tx!==undefined){const k=n/dd,ln=Math.hypot(k,1);(g._lp=g._lp||[]).push(vadd(g.T(V(tx,k*tx+b)),V(-k/ln*3.4,-1/ln*3.4)));g.text(vadd(g.T(V(tx,k*tx+b)),V(-k/ln*3.4,-1/ln*3.4)),`(${i+1})`,{size:3})}parts.push(`(${i+1}) ${linEq(n,dd,b)}`);ex.push(`(${i+1}) 点 (0, ${mn(b)}) と点 (${mn(sp[0])}, ${mn(sp[1])}) を通る直線`)})}
  else{const a=pick([2,3]),bb=pick([3,-3,2]);const c=a*bb*pick([1,2]);/* a x + b y = c */parts.push(`(1) ${a}<i>x</i> ${bb>0?'+':'−'} ${Math.abs(bb)}<i>y</i> = ${mn(c)}`);const n=-a,dd=bb,b0=[c,bb];plot(g,x=>(c-a*x)/bb,-6,6,{w:0.6});ex.push(`(1) <i>y</i> = ${lin([-a,bb],[c,bb])} の直線`);
   const k=pick([3,-2,4,-4]);const v=R(0,1);parts.push(v?`(2) <i>y</i> = ${mn(k)}`:`(2) <i>x</i> = ${mn(k)}`);if(v)g.seg(g.T(V(-6,k)),g.T(V(6,k)),{w:0.6});else g.seg(g.T(V(k,-6)),g.T(V(k,6)),{w:0.6});ex.push(v?`(2) 点 (0, ${mn(k)}) を通り x 軸に平行な直線`:`(2) 点 (${mn(k)}, 0) を通り y 軸に平行な直線`)}
  return P('次の式のグラフを右の図にかきなさい。<br>'+parts.join('　'),'右の図',ex.join('<br>'),{fig:f.svg(),afig:g.svg(),draw:1})}],
 ['use','一次関数の利用','変化の割合を読んで式にする',d=>{
  if(d===0){const L=R(12,30),k=pick([0.5,1,1.5,2]);const end=L/k;if(!Number.isInteger(end))return null;const x=R(2,Math.floor(end)-1);
   return P(`長さ${L}cmのろうそくに火をつけると、1分間に${k}cmずつ短くなります。火をつけてから${X}分後のろうそくの長さを${Y} cmとして、${Y}を${X}の式で表しなさい。また、${X}の変域と、${x}分後の長さを求めなさい。`,`${Y} = ${k===1?'−':'−'+k}${X} + ${L}、0 ≦ ${X} ≦ ${end}、${nice(L-k*x)}cm`,eqLines(`1分に ${k}cm 短くなるので ${Y} = −${k===1?'':k}${X} + ${L}`,`${Y} = 0 のとき ${X} = ${end} なので 0 ≦ ${X} ≦ ${end}`,`${X} = ${x} のとき ${Y} = ${nice(L-k*x)}`),{blanks:['式','変域','長さ']})}
  if(d===1){const t0=R(5,15),v0=R(10,30)*10;const k=pick([20,30,40,50]);const t1=R(t0+3,t0+15);const v1=v0+k*(t1-t0);const tq=R(t0+1,t1+10);
   const f=new Fig();/* 表 */
   return P(`水が入っている水そうに、一定の割合で水を入れます。水を入れ始めてから${t0}分後の水の量は${v0}L、${t1}分後は${v1}Lでした。水を入れ始めてから${X}分後の水の量を${Y} Lとして、${Y}を${X}の式で表しなさい。また、${tq}分後の水の量を求めなさい。`,`${Y} = ${lin(k,v0-k*t0)}、${v0+k*(tq-t0)}L`,eqLines(`変化の割合 ＝ (${v1} − ${v0}) ÷ (${t1} − ${t0}) = ${k}`,`${Y} = ${k}${X} + <i>b</i> に ${X} = ${t0}、${Y} = ${v0} を代入して`,`${v0} = ${k} × ${t0} + <i>b</i>`,`<i>b</i> = ${v0} − ${k*t0} = ${mn(v0-k*t0)}`,`${X} = ${tq} のとき ${Y} = ${v0+k*(tq-t0)}`),{blanks:['式','水の量']})}
  const a=R(3,6),b=R(4,8);const s=4.6;const f=new Fig();const A=V(0,0),B=V(0,a*s),C=V(b*s,a*s),D=V(b*s,0);f.poly([A,B,C,D],{w:0.45});const t=R(1,b-1);const Pp=V(t*s,a*s);f.poly([A,B,Pp],{fill:'#e6e6e6',w:0.35});f.dot(Pp);
  f.lab(A,'A',[A,B,C,D]);f.lab(B,'B',[A,B,C,D]);f.lab(C,'C',[A,B,C,D]);f.lab(D,'D',[A,B,C,D]);f.text(vadd(Pp,V(0,3.4)),'P',{size:3.3});f.side(A,B,a+'cm',C);f.side(A,D,b+'cm',B);
  const xq=R(1,b-1),xr=R(b+1,a+b-1);
  return P(`右の図の長方形ABCDで、点PはBを出発し、辺BC、CD上をDまで毎秒1cmで動きます。Pが出発してから${X}秒後の△ABPの面積を${Y} cm${sup(2)}とします。<br>(1) Pが辺BC上にあるとき、${Y}を${X}の式で表しなさい。<br>(2) ${X} = ${xr} のときの${Y}の値を求めなさい。`,`(1) ${Y} = ${fr(a,2)}${X}（0 ≦ ${X} ≦ ${b}）　(2) ${nice(a*b/2)}`,eqLines(`(1) 底辺 AB = ${a}、高さ BP = ${X} なので ${Y} = ${fr(1,2)} × ${a} × ${X} = ${fr(a,2)}${X}`,`(2) ${X} = ${xr} のとき P は辺CD上にあり、高さは BC = ${b} で一定。${Y} = ${fr(1,2)} × ${a} × ${b} = ${nice(a*b/2)}`),{fig:f.svg(),blanks:['(1)','(2)']})}]
]);

/* --- 平行線と角・多角形 --- */
function angText(v){return v+'°'}
topic('t2_angle','中2','平行線と角・多角形の角','角',[
 ['parallel','平行線と角','同位角・錯角は等しい',d=>{
  const f=new Fig();const h=12,W=34;
  if(d===0){const a=R(40,80)*1;const tilt=R(0,1)?a:180-a;/* 直線の傾き */const dir=V(Math.cos(tilt*Math.PI/180),-Math.sin(tilt*Math.PI/180));
   /* 交点が直線の端に近いと角の大きさとℓ・mの文字が重なるので、平行線を交点より十分長くする */
   const W0=Math.max(W,2*Math.abs(h/Math.tan(tilt*Math.PI/180))+22);
   const L1=[V(-W0/2,-h),V(W0/2,-h)],L2=[V(-W0/2,h),V(W0/2,h)];f.seg(...L1,{w:0.45}).seg(...L2,{w:0.45});f.text(vadd(L1[1],V(2.6,0)),'ℓ',{size:3.6,italic:1});f.text(vadd(L2[1],V(2.6,0)),'m',{size:3.6,italic:1});
   const P1=V(h/Math.tan(tilt*Math.PI/180),-h),P2=V(-h/Math.tan(tilt*Math.PI/180),h);const e1=vadd(P1,vmul(dir,10)),e2=vsub(P2,vmul(dir,10));f.seg(e1,e2,{w:0.45});
   /* 角の位置：P1で右上(0)、右下(1)、左上(2)、左下(3) */
   const R1=V(1,0),Up=dir,Dn=vmul(dir,-1),Lf=V(-1,0);const pos=[[R1,Up],[R1,Dn],[Lf,Up],[Lf,Dn]];
   const i=R(0,3);let j;const kind=pick(['同位角','錯角','その他']);
   if(kind==='同位角')j=i;else if(kind==='錯角')j=[3,2,1,0][i];else j=[2,3,0,1][i];/* その他＝同側内角などでは180-a */
   const val=(k)=>{const [u,w]=pos[k];const t=Math.acos(vdot(vunit(vmul(u,1)),vunit(V(w.x,w.y))))*180/Math.PI;return Math.round(t)};
   const known=val(i),ans=val(j);
   const mk=(Pc,k,s)=>{const [u,w]=pos[k];f.ang(Pc,vadd(Pc,vmul(u,5)),vadd(Pc,vmul(w,5)),s,{r:3.6})};
   mk(P1,i,angText(known));mk(P2,j,'x');
   return P('右の図で、ℓ ∥ m のとき、∠x の大きさを求めなさい。',angText(ans),kind==='同位角'?'平行線の同位角は等しい。':kind==='錯角'?'平行線の錯角は等しい。':`平行線の同位角（錯角）と、一直線の角 180° を使う。180° − ${known}° = ${ans}°`,{fig:f.svg()})}
  if(d===1){const a=R(25,60),b=R(25,60);const P0=V(10,0);const A=vadd(P0,V(-h/Math.tan(a*Math.PI/180),-h)),B=vadd(P0,V(-h/Math.tan(b*Math.PI/180),h));
   const L1=[V(Math.min(A.x,B.x)-8,-h),V(P0.x+8,-h)],L2=[V(Math.min(A.x,B.x)-8,h),V(P0.x+8,h)];f.seg(...L1,{w:0.45}).seg(...L2,{w:0.45});f.text(vadd(L1[1],V(2.6,0)),'ℓ',{size:3.6,italic:1});f.text(vadd(L2[1],V(2.6,0)),'m',{size:3.6,italic:1});
   f.seg(A,P0,{w:0.45}).seg(P0,B,{w:0.45});f.ang(A,vadd(A,V(5,0)),P0,angText(a),{r:4});f.ang(B,vadd(B,V(5,0)),P0,angText(b),{r:4});f.ang(P0,A,B,'x',{r:3.6});
   return P('右の図で、ℓ ∥ m のとき、∠x の大きさを求めなさい。',angText(a+b),`点を通り ℓ に平行な直線をひくと、錯角が等しいので ∠x = ${a}° + ${b}° = ${a+b}°`,{fig:f.svg()})}
  let t1,t2,t3;do{t1=R(25,65);t2=R(115,160);t3=R(25,65)}while(180+t1-t2<35||180-t2+t3<35);
  const D=t=>V(Math.cos(t*Math.PI/180),Math.sin(t*Math.PI/180));const A=V(0,0);const s1=R(13,17),s2=R(9,12);const Pp=vadd(A,vmul(D(t1),s1)),Q=vadd(Pp,vmul(D(t2),s2));const yB=Q.y+R(8,11);const B=vadd(Q,vmul(D(t3),(yB-Q.y)/Math.sin(t3*Math.PI/180)));
  const xs=[A.x,Pp.x,Q.x,B.x];const x0=Math.min(...xs)-8,x1=Math.max(...xs)+8;f.seg(V(x0,A.y),V(x1,A.y),{w:0.45}).seg(V(x0,B.y),V(x1,B.y),{w:0.45});f.text(V(x1+2.6,A.y),'ℓ',{size:3.6,italic:1});f.text(V(x1+2.6,B.y),'m',{size:3.6,italic:1});
  f.poly([A,Pp,Q,B],{open:1,w:0.45});const aA=t1,aP=180+t1-t2,aQ=180-t2+t3,aB=t3;
  f.ang(A,vadd(A,V(5,0)),Pp,angText(aA),{r:4});f.ang(Pp,A,Q,'x',{r:3.6});f.ang(Q,Pp,B,angText(aQ),{r:3.6});f.ang(B,vadd(B,V(-5,0)),Q,angText(aB),{r:4});
  return P('右の図で、ℓ ∥ m のとき、∠x の大きさを求めなさい。',angText(aP),`折れ曲がった点を通り ℓ に平行な直線をそれぞれひいて、錯角を順に移す。右向きの角の和と左向きの角の和は等しいので ∠x + ${aB}° = ${aA}° + ${aQ}°、∠x = ${aP}°`,{fig:f.svg()})}],
 ['triangle','三角形の内角と外角','外角＝となりにない2つの内角の和',d=>{
  const f=new Fig();
  if(d===0){let b,c;do{b=R(35,80);c=R(35,80)}while(b+c>140);const Bv=V(0,0),Cv=V(32,0);const A=vint(Bv,vadd(Bv,V(Math.cos(b*Math.PI/180),-Math.sin(b*Math.PI/180))),Cv,vadd(Cv,V(-Math.cos(c*Math.PI/180),-Math.sin(c*Math.PI/180))));const Dv=V(46,0);
   f.poly([A,Bv,Cv]).seg(Cv,Dv);f.lab(A,'A',[Bv,Cv]);f.lab(Bv,'B',[A,Cv]);f.lab(Cv,'C',V(Cv.x,-10));f.lab(Dv,'D',Cv);
   const ask=R(0,1);f.ang(A,Bv,Cv,ask?angText(180-b-c):'',{r:4});f.ang(Bv,Cv,A,angText(b),{r:4});f.ang(Cv,A,Dv,ask?'x':angText(180-c),{r:4});if(!ask)f.ang(A,Bv,Cv,'x',{r:4});
   return P('右の図で、∠x の大きさを求めなさい。',angText(ask?180-c:180-b-c),ask?`外角は、となりにない2つの内角の和に等しい。∠x = ${180-b-c}° + ${b}° = ${180-c}°`:`∠x = ${180-c}° − ${b}° = ${180-b-c}°（外角の性質）`,{fig:f.svg()})}
  if(d===1){let a,B2,C2;do{a=R(15,50)*2;B2=R(30,120)}while(180-a-B2<30);C2=180-a-B2;const Bv=V(0,0),Cv=V(40,0);const A=vint(Bv,vadd(Bv,V(Math.cos(B2*Math.PI/180),-Math.sin(B2*Math.PI/180))),Cv,vadd(Cv,V(-Math.cos(C2*Math.PI/180),-Math.sin(C2*Math.PI/180))));
   const ib=vadd(Bv,V(Math.cos(B2/2*Math.PI/180),-Math.sin(B2/2*Math.PI/180))),ic=vadd(Cv,V(-Math.cos(C2/2*Math.PI/180),-Math.sin(C2/2*Math.PI/180)));const Pp=vint(Bv,ib,Cv,ic);
   f.poly([A,Bv,Cv]).seg(Bv,Pp).seg(Cv,Pp);f.lab(A,'A',[Bv,Cv]);f.lab(Bv,'B',[A,Cv]);f.lab(Cv,'C',[A,Bv]);f.lab(Pp,'P',V(Pp.x-1,Pp.y),3.2);f.ang(A,Bv,Cv,angText(a),{r:4});f.ang(Bv,Cv,Pp,'',{r:5});f.ang(Bv,Pp,A,'',{r:5.6});f.ang(Cv,Bv,Pp,'',{r:5,n:2});f.ang(Cv,Pp,A,'',{r:5.6,n:2});f.ang(Pp,Bv,Cv,'x',{r:3.4});
   return P(`右の図の△ABCで、点Pは∠Bの二等分線と∠Cの二等分線の交点です。∠A = ${a}° のとき、∠x の大きさを求めなさい。`,angText(90+a/2),eqLines(`∠B + ∠C = 180° − ${a}° = ${180-a}°`,`∠PBC + ∠PCB = ${180-a}° ÷ 2 = ${(180-a)/2}°`,`∠x = 180° − ${(180-a)/2}° = ${90+a/2}°`),{fig:f.svg()})}
  let b,g2,bb,cc,A,Dv;const Bv=V(0,0),Cv=V(38,0);
  /* 点Dが点Aに近いと、Dの名前と∠Aの大きさが重なるので、ADが短い形は選び直す */
  for(let t=0;t<100;t++){do{b=R(50,72);g2=R(50,72);bb=R(12,28);cc=R(12,28)}while(b+g2>140||b-bb<22||g2-cc<22);
   A=vint(Bv,vadd(Bv,V(Math.cos(b*Math.PI/180),-Math.sin(b*Math.PI/180))),Cv,vadd(Cv,V(-Math.cos(g2*Math.PI/180),-Math.sin(g2*Math.PI/180))));
   Dv=vint(Bv,vadd(Bv,V(Math.cos((b-bb)*Math.PI/180),-Math.sin((b-bb)*Math.PI/180))),Cv,vadd(Cv,V(-Math.cos((g2-cc)*Math.PI/180),-Math.sin((g2-cc)*Math.PI/180))));
   if(Math.hypot(A.x-Dv.x,A.y-Dv.y)>=13)break}
  const a=180-b-g2;
  f.poly([A,Bv,Dv,Cv]);f.lab(A,'A',[Bv,Cv]);f.lab(Bv,'B',[A,Cv]);f.lab(Cv,'C',[A,Bv]);f.text(vadd(Dv,V(3.4,-1.2)),'D',{size:3.3});
  f.ang(A,Bv,Cv,angText(a),{r:4});f.ang(Bv,A,Dv,angText(bb),{r:7,td:4.5});f.ang(Cv,Dv,A,angText(cc),{r:7,td:4.5});f.ang(Dv,Bv,Cv,'x',{r:3.4});
  return P('右の図で、∠x の大きさを求めなさい。',angText(a+bb+cc),`ADを延長して考えると、外角の性質を2回使って ∠x = ${a}° + ${bb}° + ${cc}° = ${a+bb+cc}°`,{fig:f.svg()})}],
 ['polygon','多角形の角','n角形の内角の和 180°×(n−2)、外角の和 360°',d=>{
  if(d===0){const n=R(5,12);const reg=R(0,1)&&360%n===0;
   if(reg)return P(`正${KANJ(n)}角形の1つの内角と1つの外角の大きさを求めなさい。`,`内角 ${180-360/n}°、外角 ${360/n}°`,eqLines(`外角の和は 360° なので 1つの外角は 360° ÷ ${n} = ${360/n}°`,`内角は 180° − ${360/n}° = ${180-360/n}°`),{blanks:['内角','外角']});
   return P(`${KANJ(n)}角形の内角の和を求めなさい。`,`${180*(n-2)}°`,`180° × (${n} − 2) = ${180*(n-2)}°`)}
  if(d===1){const n=pick([5,6,8,9,10,12,15,18,20]);const k=R(0,1);
   return P(k?`1つの外角が${360/n}°である正多角形は正何角形ですか。`:`1つの内角が${180-360/n}°である正多角形は正何角形ですか。`,`正${KANJ(n)}角形`,k?`360° ÷ ${360/n}° = ${n} より 正${KANJ(n)}角形`:`1つの外角は 180° − ${180-360/n}° = ${360/n}°。360° ÷ ${360/n}° = ${n} より 正${KANJ(n)}角形`)}
  /* 五角形：内角を決めて閉じるように辺の長さを解く */
  for(let t=0;t<400;t++){const ang=[R(85,135),R(85,135),R(85,135),R(85,135)];const last=540-sum(ang);if(last<80||last>145)continue;const A5=[...ang,last];
   const s=[R(22,30),R(22,30),R(22,30)];let dir=0;const u=[];for(let i=0;i<5;i++){u.push(V(Math.cos(dir*Math.PI/180),Math.sin(dir*Math.PI/180)));dir+=180-A5[(i+1)%5]}
   const Sx=s[0]*u[0].x+s[1]*u[1].x+s[2]*u[2].x,Sy=s[0]*u[0].y+s[1]*u[1].y+s[2]*u[2].y;const det=u[3].x*u[4].y-u[3].y*u[4].x;const s4=(-Sx*u[4].y+Sy*u[4].x)/det,s5=(-u[3].x*Sy+u[3].y*Sx)/det;if(!(s4>17&&s5>17&&s4<36&&s5<36))continue;
   const S=[...s,s4,s5];const pts=[V(0,0)];for(let i=0;i<4;i++)pts.push(vadd(pts[i],vmul(u[i],S[i])));
   const f=new Fig();f.poly(pts,{w:0.45});const xi=R(0,4);const ext=R(0,1);
   pts.forEach((p,i)=>{const pr=pts[(i+4)%5],nx=pts[(i+1)%5];if(i===xi)f.ang(p,pr,nx,'x',{r:4});else f.ang(p,pr,nx,angText(A5[i]),{r:4.4})});
   return P('右の図で、∠x の大きさを求めなさい。',angText(A5[xi]),`五角形の内角の和は 180° × 3 = 540°。∠x = 540° − (${A5.filter((_,i)=>i!==xi).join('° + ')}°) = ${A5[xi]}°`,{fig:f.svg()})}
  return null}]
]);
