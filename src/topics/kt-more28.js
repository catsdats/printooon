/* --- 定期アップデート24：証明（等しい弦と中心角）・へこんだ四角形の角・変域から a を求める・二等辺三角形の高さ・偶数個のデータの中央値・追いつく問題・差と積・四角形と面積が等しい三角形 --- */
PF.push(
 {lv:0,id:'chord',setup:'点Oを中心とする円の周上に4点A、B、C、Dがあり、AB = CD です。',goal:'∠AOB = ∠COD',tri:'△OAB と △OCD',cond:'3組の辺',
  fig(){const f=new Fig();const r=20;const P=deg=>V(r*Math.cos(deg*Math.PI/180),-r*Math.sin(deg*Math.PI/180));const O=V(0,0),A=P(150),B=P(95),C=P(25),D=P(-30);f.circ(O,r,{w:0.4});f.poly([O,A,B]).poly([O,C,D]);
   f.text(V(-1.5,3.6),'O',{size:3.3});f.text(vadd(A,V(-3,-1)),'A',{size:3.3});f.text(vadd(B,V(-1,-2.6)),'B',{size:3.3});f.text(vadd(C,V(3,-1)),'C',{size:3.3});f.text(vadd(D,V(3,2.6)),'D',{size:3.3});f.tick(A,B,2).tick(C,D,2);return f.svg()},
  lines:['△OAB と △OCD において',['円の半径だから　OA = ',{b:'OC'},'　…①'],['円の半径だから　OB = ',{b:'OD'},'　…②'],['仮定より　AB = ',{b:'CD'},'　…③'],['①、②、③より、',{b:'3組の辺'},' がそれぞれ等しいので'],'△OAB ≡ △OCD',['合同な図形の ',{b:'対応する角'},' は等しいので　∠AOB = ∠COD']]});
addVariants('t2_angle','triangle',
 d=>{if(d!==1)return null;let a,b,c;do{a=R(4,9)*5+R(0,4);b=R(15,40);c=R(15,40)}while(a+b+c>=170||a+b+c<100);const x=a+b+c;
  const f=new Fig();const A=V(0,-30),B=V(-24,10),C=V(24,10),D=V(R(-4,4),-2);f.poly([A,B,D,C]);
  f.text(V(0,-33.4),'A',{size:3.3});f.text(V(-27,12),'B',{size:3.3});f.text(V(27,12),'C',{size:3.3});f.text(vadd(D,V(0,-3.6)),'D',{size:3.3});
  f.ang(A,B,C,a+'°',{r:5});f.ang(B,D,A,b+'°',{r:6});f.ang(C,A,D,c+'°',{r:6});f.ang(D,B,C,'x',{r:4});
  return P(`右の図で、∠x の大きさを求めなさい。`,`${x}°`,eqLines(`直線BDを延長し、辺ACとの交点をEとする`,`△ABEの外角より　∠BEC = ${a}° + ${b}° = ${a+b}°`,`△DECの外角より　∠x = ∠DEC + ∠DCE = ${a+b}° + ${c}° = ${x}°`),{fig:f.svg()})});
addVariants('t3_parab','range',
 d=>{if(d!==1)return null;let a,p,q,k;for(let t=0;t<200;t++){const sg=pick([1,-1]);a=pick([[1,1],[2,1],[3,1],[1,2],[1,3],[1,4],[2,3]]).slice();a[0]*=sg;p=-R(1,4);q=R(1,6);const m=Math.max(-p,q);k=a[0]*m*m/a[1];if(-p!==q&&Number.isInteger(k)&&Math.abs(k)<=60)break;a=null}if(!a)return null;
  const m=Math.max(-p,q);const yr=a[0]>0?`0 ≦ ${Y} ≦ ${k}`:`${mn(k)} ≦ ${Y} ≦ 0`;
  return P(`関数 ${Y} = <i>a</i>${X}${sup(2)} について、${X} の変域が ${mn(p)} ≦ ${X} ≦ ${q} のとき、${Y} の変域は ${yr} です。<i>a</i> の値を求めなさい。`,`<i>a</i> = ${fr(a[0],a[1])}`,
   eqLines(`${X} の変域に 0 がふくまれるので、${Y} は ${X} = 0 で ${Y} = 0 となり、${a[0]>0?'最大値':'最小値'}は絶対値がいちばん大きい ${X} = ${mn(m===-p?p:q)} のとき`,`${mn(k)} = <i>a</i> × ${pn(m===-p?p:q)}${sup(2)}`,...(((m===-p?p:q))*((m===-p?p:q))===1?[`<i>a</i> = ${fr(a[0],a[1])}`]:[`${((m===-p?p:q))*((m===-p?p:q))}<i>a</i> = ${mn(k)}`,`<i>a</i> = ${pn(k)} × ${fr(1,((m===-p?p:q))*((m===-p?p:q)))} = ${fr(a[0],a[1])}`])))});
addVariants('t3_pyth','plane',
 d=>{if(d!==0)return null;const [h,hb,s]=pick([[4,3,5],[12,5,13],[8,6,10],[3,4,5],[5,12,13],[15,8,17],[6,8,10],[8,15,17],[12,9,15],[9,12,15]]);const b=2*hb;
  const f=new Fig();const sc=Math.min(3,36/Math.max(b,h));const B=V(-hb*sc,0),C=V(hb*sc,0),A=V(0,-h*sc),H=V(0,0);f.poly([A,B,C]).seg(A,H,{w:0.3,dash:'1.2 1'});f.right(H,C,A,1.6);
  f.lab(A,'A',H);f.lab(B,'B',A);f.lab(C,'C',A);f.text(V(-2.6,-1.4),'H',{size:3.3});f.side(A,B,s+'cm',C,3,{size:3});f.side(A,C,s+'cm',B,3,{size:3});f.side(B,C,b+'cm',A,4,{size:3});
  return P(`右の図のような、AB = AC = ${s}cm、BC = ${b}cm の二等辺三角形ABCがあります。頂点Aから辺BCに垂線AHをひきます。AHの長さと△ABCの面積を求めなさい。`,`AH = ${h}cm、面積 ${h*hb}cm${sup(2)}`,
   eqLines(`二等辺三角形の頂点から底辺にひいた垂線は底辺を2等分するので BH = ${hb}cm`,`△ABHで AH${sup(2)} = ${s}${sup(2)} − ${hb}${sup(2)} = ${h*h}、AH = ${h}（cm）`,`面積 = ${fr(1,2)} × ${b} × ${h} = ${h*hb}（cm${sup(2)}）`),{fig:f.svg(),blanks:['AH','面積']})});
addVariants('t1_data','rep',
 d=>{if(d!==1)return null;const n=pick([8,10]);let a;for(let t=0;t<200;t++){a=Array.from({length:n},()=>R(2,30));const s=a.slice().sort((x,y)=>x-y);if(s[n/2-1]!==s[n/2]&&(s[n/2-1]+s[n/2])%2===1&&new Set(a).size>=n-1)break;a=null}if(!a)return null;
  const s=a.slice().sort((x,y)=>x-y);const med=(s[n/2-1]+s[n/2])/2;const what=pick([['1か月に読んだ本の冊数','冊'],['ある日の家庭学習の時間','分'],['ハンドボール投げの記録','m']]);
  return P(`次のデータは、${n}人の${what[0]}です。中央値と範囲を求めなさい。<br><span class="kt-data">${a.map(v=>v+what[1]).join('、')}</span>`,`中央値 ${med}${what[1]}、範囲 ${s[n-1]-s[0]}${what[1]}`,
   eqLines(`小さい順に並べると ${s.join('、')}`,`データが${n}個（偶数）なので、中央値は ${n/2}番目と ${n/2+1}番目の平均で (${s[n/2-1]} + ${s[n/2]}) ÷ 2 = ${med}`,`範囲 = 最大値 − 最小値 = ${s[n-1]} − ${s[0]} = ${s[n-1]-s[0]}`),{blanks:['中央値','範囲']})});
addVariants('t1_eqword','speed',
 d=>{if(d!==1)return null;let v1,v2,t0,x;for(let t=0;t<200;t++){v1=R(6,9)*10;v2=R(v1/10+2,25)*10;t0=R(4,15);x=v1*t0/(v2-v1);if(Number.isInteger(x)&&x>=3&&x<=20)break;v1=0}if(!v1)return null;
  return P(`弟が家を出発して分速${v1}mで歩いて駅に向かいました。その${t0}分後に、兄が家を出発して${v2<=150?'':'自転車で'}分速${v2}mで${v2<=150?'走って':''}同じ道を追いかけました。兄は出発してから何分後に弟に追いつきますか。`,`${x}分後`,
   eqLines(`兄が出発してから ${X} 分後に追いつくとすると、弟は ${t0} + ${X}（分）歩いている`,`2人が進んだ道のりは等しいので ${v1}(${t0} + ${X}) = ${v2}${X}`,`${v1*t0} + ${v1}${X} = ${v2}${X}　→　${v2-v1}${X} = ${v1*t0}　→　${X} = ${x}`,`これは問題に合っている`))});
addVariants('t3_quadword','num',
 d=>{if(d!==1)return null;const x=R(3,15),dd=R(2,9);const y=x+dd,b=x*y;
  return P(`大小2つの正の整数があり、その差は${dd}で、積は${b}です。この2つの整数を求めなさい。`,`${x}と${y}`,
   eqLines(`小さい方の数を ${X} とすると、大きい方は ${X} + ${dd}`,`${X}(${X} + ${dd}) = ${b}　→　${X}${sup(2)} + ${dd}${X} − ${b} = 0`,`(${X} − ${x})(${X} + ${y}) = 0 より ${X} = ${x}、−${y}`,`${X} は正の整数なので ${X} = ${x}。大きい方は ${y}`))});
addVariants('t2_quad','area',
 d=>{if(d!==2)return null;let c,a1,a2,d1,d2,ex;for(let t=0;t<500;t++){c=R(4,8);a1=R(-2,2);a2=R(4,9);d1=R(c-2,c+2);d2=R(2,a2-1);ex=d1+d2*(c-a1)/a2;if(Number.isInteger(ex)&&ex>c&&ex<=c+10&&d1>a1+1)break;c=0}if(!c)return null;
  const S2=Math.abs(a1*0-0*a2+0*0-c*0+c*d2-d1*0+d1*a2-a1*d2);/* shoelace A(a1,a2)B(0,0)C(c,0)D(d1,d2) */const S=S2/2;
  return P(`座標平面上に4点 A(${mn(a1)}, ${a2})、B(0, 0)、C(${c}, 0)、D(${d1}, ${d2}) があります。点Dを通り直線ACに平行な直線と、${X} 軸との交点をEとします。<br>(1) 点Eの ${X} 座標を求めなさい。<br>(2) 四角形ABCDの面積を求めなさい。`,`(1) ${ex}　(2) ${frT(S2,2)}`,
   eqLines(`(1) ACの傾きは (0 − ${a2}) ÷ (${c} − ${pn(a1)}) = ${fr(-a2,c-a1)}`,`Dを通る傾き ${fr(-a2,c-a1)} の直線が ${Y} = 0 となる点は、${X} = ${d1} + ${d2}${(c-a1)===a2?'':' × '+fr(c-a1,a2)} = ${ex}`,`(2) AC ∥ DE より △ACD = △ACE（底辺ACが共通で高さが等しい）`,`四角形ABCD = △ABC + △ACD = △ABC + △ACE = △ABE = ${fr(1,2)} × ${ex} × ${a2} = ${frT(S2,2)}`),{blanks:['(1)','(2)']})});
