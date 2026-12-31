/* --- 定期アップデート132：3組の辺の比と相似、x 軸上の等しい距離の点、立方体の角を切り取った立体の体積、3直線が1点で交わる、年齢の比 --- */
(function(){
const pt=(x,y)=>`(${mn(x)}, ${mn(y)})`;
/* 3組の辺の比で相似を判断し、相似比を答える（標準） */
addVariants('t3_sim','cond',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const base=pick([[2,3,4],[3,4,5],[4,5,6],[2,4,5],[3,5,7],[4,6,7]]);const k1=R(1,3),k2=R(2,5);if(k1===k2)continue;const A=base.map(x=>x*k1),B=shuffle(base.map(x=>x*k2));const g=gcd(k1,k2);
   const sA=A.slice(),sB=B.slice().sort((a,b)=>a-b);
   return P(`△ABC の3辺の長さは AB = ${A[0]}cm、BC = ${A[1]}cm、CA = ${A[2]}cm、△DEF の3辺の長さは DE = ${B[0]}cm、EF = ${B[1]}cm、FD = ${B[2]}cm です。<br>(1) △ABC と △DEF は相似であることを示すために使う相似条件を答えなさい。<br>(2) △ABC と △DEF の相似比を答えなさい。`,`(1) 3組の辺の比がすべて等しい　(2) ${k1/g} : ${k2/g}`,
    eqLines(`それぞれの3辺を短い順に並べて比をくらべる`,`△ABC：${sA.join('、')}　△DEF：${sB.join('、')}`,`${sA.map((x,i)=>`${x} : ${sB[i]}`).join('、')} はどれも ${k1/g} : ${k2/g}`,`(1) 3組の辺の比がすべて等しいので、△ABC と △DEF は相似である（短い辺どうし、長い辺どうしが対応する）`,`(2) 相似比は ${k1/g} : ${k2/g}`),{model:{base,k1,k2},blanks:['(1)','(2)']})}return null});
/* x 軸上の、2点から等しい距離にある点（発展） */
addVariants('t3_pyth','plane',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const a=R(-6,6),b=R(1,6),c=R(-6,6),e=R(1,6);if(a===c||!a||!c)continue;const num=c*c+e*e-a*a-b*b,den=2*(c-a);if(num%den)continue;const x=num/den;if(Math.abs(x)>12)continue;const D2=(x-a)**2+b*b;
   return P(`座標平面上に2点 A${pt(a,b)}、B${pt(c,e)} があります。${X} 軸上に点Pを、PA = PB となるようにとります。座標の1目もりを1cmとします。<br>(1) 点Pの座標を求めなさい。<br>(2) 線分PAの長さを求めなさい。`,`(1) P${pt(x,0)}　(2) ${rt(D2)}cm`,
    eqLines(`(1) P(${MI('t')}, 0) とすると、三平方の定理より`,`PA${sup(2)} = (${MI('t')} − ${pn(a)})${sup(2)} + ${b}${sup(2)}、PB${sup(2)} = (${MI('t')} − ${pn(c)})${sup(2)} + ${e}${sup(2)}`,`PA = PB より PA${sup(2)} = PB${sup(2)} なので　${MI('t')}${sup(2)} ${-2*a>=0?'+ '+(-2*a):'− '+(2*a)}${MI('t')} + ${a*a+b*b} = ${MI('t')}${sup(2)} ${-2*c>=0?'+ '+(-2*c):'− '+(2*c)}${MI('t')} + ${c*c+e*e}`,`${mn(2*(c-a))}${MI('t')} = ${mn(num)}　${MI('t')} = ${mn(x)}　→　P${pt(x,0)}`,`(2) PA${sup(2)} = (${mn(x)} − ${pn(a)})${sup(2)} + ${b}${sup(2)} = ${D2}　PA ＞ 0 より　PA = ${rt(D2)}（cm）`),{model:{a,b,c,e,x,D2},blanks:['(1)','(2)']})}return null});
/* 立方体の角を切り取った立体の体積（標準） */
addVariants('t1_solid','volume',
 d=>{if(d!==1)return null;
  for(let t=0;t<100;t++){const a=R(4,10),b=pick([2,3,4,6]);if(b>=a||(b*b*b)%6)continue;const cut=b*b*b/6;
   return P(`1辺が ${a}cm の立方体ABCD-EFGHがあります。頂点Aに集まる3つの辺 AB、AD、AE 上に、AP = AQ = AR = ${b}cm となる点P、Q、Rをとり、3点P、Q、Rを通る平面で立方体を切って、頂点Aをふくむ三角すいを切り取ります。<br>(1) 切り取った三角すいA-PQRの体積を求めなさい。<br>(2) 残った立体の体積を求めなさい。`,`(1) ${cut}cm${sup(3)}　(2) ${a*a*a-cut}cm${sup(3)}`,
    eqLines(`(1) 三角すいA-PQRは、△APQ を底面、AR を高さとみる（AR は面ABCDに垂直）`,`底面積は　${fr(1,2)} × ${b} × ${b} = ${fr(b*b,2)}（cm${sup(2)}）`,`体積は　${fr(1,3)} × ${fr(b*b,2)} × ${b} = ${cut}（cm${sup(3)}）`,`(2) 立方体の体積は ${a}${sup(3)} = ${a*a*a}（cm${sup(3)}）なので　${a*a*a} − ${cut} = ${a*a*a-cut}（cm${sup(3)}）`),{model:{a,b},blanks:['(1)','(2)']})}return null});
/* 3つの直線が1点で交わる（発展） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const p=R(-4,4),q=R(-6,6),m1=R(-3,3),m2=R(-3,3);if(!p||!m1||!m2||m1===m2)continue;const b1=q-m1*p,b2=q-m2*p;const c=R(1,4)*(R(0,1)?1:-1);if(q-c*p===q&&!p)continue;const k=q-c*p;if(!b1||!b2||k===0)continue;
   const L=(m,b)=>`${Y} = ${cf(m)}${X}${b?(b>0?' + '+b:' − '+(-b)):''}`;
   return P(`3つの直線 ${L(m1,b1)}、${L(m2,b2)}、${Y} = ${cf(c)}${X} + ${MI('k')} が1点で交わるとき、${MI('k')} の値を求めなさい。`,`${MI('k')} = ${mn(k)}`,
    eqLines(`まず、2直線 ${L(m1,b1)} と ${L(m2,b2)} の交点を求める`,`${cf(m1)}${X}${b1>0?' + '+b1:' − '+(-b1)} = ${cf(m2)}${X}${b2>0?' + '+b2:' − '+(-b2)}`,`${cf(m1-m2)}${X} = ${mn(b2-b1)}`,...(m1-m2===1?[]:[`${X} = ${mn(p)}`]),`${Y} = ${cf(m1)}${m1===1||m1===-1?pn(p):' × '+pn(p)}${b1>0?' + '+b1:' − '+(-b1)} = ${mn(q)}　→　交点 ${pt(p,q)}`,`この点を3つ目の直線も通るので　${mn(q)} = ${mn(c)} × ${pn(p)} + ${MI('k')}`,`${MI('k')} = ${mn(q)} − ${pn(c*p)} = ${mn(k)}`),{model:{p,q,m1,m2,b1,b2,c,k}})}return null});
/* 年齢の比（1次方程式）（発展） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==2)return null;
  for(let t=0;t<2000;t++){const [a,b]=pick([[5,2],[3,1],[4,1],[7,3],[5,3],[8,3],[9,4]]),k=R(2,8),n=R(2,15);const A=a*k,B=b*k;if(A>50)continue;const A2=A+n,B2=B+n,g=gcd(A2,B2),c=A2/g,e=B2/g;if(c>9||e>9||(c===a&&e===b))continue;
   const co=e*a-c*b;if(co===0)continue;
   return P(`現在、父と子の年齢の比は ${a} : ${b} です。${n} 年後には、父と子の年齢の比は ${c} : ${e} になります。現在の父と子の年齢をそれぞれ求めなさい。`,`父 ${A}歳、子 ${B}歳`,
    eqLines(`現在の年齢を、父 ${a===1?'':a}${X} 歳、子 ${b===1?'':b}${X} 歳とする`,`${n} 年後は　(${a===1?'':a}${X} + ${n}) : (${b===1?'':b}${X} + ${n}) = ${c} : ${e}`,`${e}(${a===1?'':a}${X} + ${n}) = ${c}(${b===1?'':b}${X} + ${n})`,`${e*a===1?'':e*a}${X} + ${e*n} = ${c*b===1?'':c*b}${X} + ${c*n}`,`${co===1?'':co}${X} = ${c*n-e*n}`,...(co===1?[]:[`${X} = ${c*n-e*n} × ${fr(1,co)} = ${k}`]),`父 ${a===1?'':a+' × '}${k}${a===1?'':' = '+A}（歳）、子 ${b===1?'':b+' × '}${k}${b===1?'':' = '+B}（歳）`),{model:{a,b,c,e,n,k}})}return null});
})();
