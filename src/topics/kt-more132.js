/* --- 定期アップデート131：3つの代表値の大小、放物線上の2点を通る直線の式の公式、温度（セ氏と華氏）、二等辺三角形の頂角の二等分線、割引の値段から定価 --- */
(function(){
/* 平均値・中央値・最頻値を求めて大小を比べる（標準） */
addVariants('t1_data','rep',
 d=>{if(d!==1)return null;
  for(let t=0;t<2000;t++){const n=pick([7,8,9]);const v=Array.from({length:n},()=>R(1,10)).sort((a,b)=>a-b);const cnt={};v.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mx=Math.max(...Object.values(cnt));const modes=Object.keys(cnt).filter(k=>cnt[k]===mx);if(modes.length!==1||mx<2)continue;const mo=+modes[0];
   const sum=v.reduce((a,b)=>a+b,0);if((sum*10)%n)continue;const mean=sum/n;const med=n%2?v[(n-1)/2]:(v[n/2-1]+v[n/2])/2;const S=[['平均値',mean],['中央値',med],['最頻値',mo]];if(new Set(S.map(x=>x[1])).size<3)continue;
   const f=x=>Number.isInteger(x)?String(x):x.toFixed(1);const order=S.slice().sort((a,b)=>b[1]-a[1]).map(x=>x[0]);const shown=shuffle(v.slice());
   return P(`次のデータは、${n}人の生徒が10点満点の小テストでとった得点です。<br>${shown.join('、')}（点）<br>(1) 平均値、中央値、最頻値をそれぞれ求めなさい。<br>(2) 平均値、中央値、最頻値を、値の大きい順に並べなさい。`,`(1) 平均値 ${f(mean)}点、中央値 ${f(med)}点、最頻値 ${mo}点　(2) ${order.join('、')}`,
    eqLines(`小さい順に並べると　${v.join('、')}`,`平均値：合計 ${sum} × ${fr(1,n)} = ${f(mean)}（点）`,`中央値：${n} 人なので ${n%2?`小さい方から ${(n+1)/2} 番目`:`${n/2} 番目と ${n/2+1} 番目の平均`}　→　${f(med)}点`,`最頻値：いちばん多く出てくる値（${cnt[mo]} 回）　→　${mo}点`,`(2) ${f(mean)}、${f(med)}、${mo} をくらべて　${order.join(' ＞ ')}`),{model:{v,mean,med,mo},blanks:['(1)','(2)']})}return null});
/* 放物線上の2点を通る直線の式（基礎・公式） */
addVariants('t3_parab','cross',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const [n,dn]=pick([[1,1],[2,1],[1,2],[3,1],[-1,1],[1,4],[-2,1]]);const p=R(-5,-1),q=R(1,5);const kN=n*(p+q),bN=-n*p*q;if(kN%dn||bN%dn)continue;const k=kN/dn,b=bN/dn;
   const aT=dn===1?mn(n):fr(n,dn),line=`${Y} = ${k===1?'':k===-1?'−':k===0?'':mn(k)}${k===0?'':X}${k===0?mn(b):(b?(b>0?' + '+b:' − '+(-b)):'')}`;
   return P(`関数 ${Y} = ${MI('a')}${X}${sup(2)} のグラフ上の、${X} 座標が ${MI('p')}、${MI('q')} である2点を通る直線の式は　${Y} = ${MI('a')}(${MI('p')} + ${MI('q')})${X} − ${MI('a')}${MI('p')}${MI('q')}　で表されます。この式を使って、関数 ${Y} = ${dn===1?cf(n):fr(n,dn)}${X}${sup(2)} のグラフ上の、${X} 座標が ${mn(p)}、${q} である2点A、Bを通る直線の式を求めなさい。`,line,
    eqLines(`${MI('a')} = ${aT}、${MI('p')} = ${mn(p)}、${MI('q')} = ${q} なので`,`傾きは　${MI('a')}(${MI('p')} + ${MI('q')}) = ${n<0?'('+aT+')':aT} × (${mn(p)} + ${q}) = ${mn(k)}`,`切片は　−${MI('a')}${MI('p')}${MI('q')} = −${n<0?'('+aT+')':aT} × ${pn(p)} × ${q} = ${mn(b)}`,`よって　${line}`,`（確かめ）A(${mn(p)}, ${fr(n*p*p,dn)})、B(${q}, ${fr(n*q*q,dn)}) を代入すると、どちらも成り立つ`),{model:{n,dn,p,q,k,b}})}return null});
/* セ氏温度と華氏温度（一次関数の利用）（標準） */
addVariants('t2_linf','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const c1=pick([5,10,15,20,25,30,35,40]),f2=pick([41,50,59,68,77,86,95,104,113,122]);const f1=9*c1/5+32,c2=(f2-32)*5/9;if(!Number.isInteger(c2)||c2===c1)continue;
   return P(`温度の表し方には、セ氏（℃）のほかに、カ氏（°F）があります。セ氏 0℃ はカ氏 32°F、セ氏 100℃ はカ氏 212°F で、カ氏の温度はセ氏の温度の一次関数になっています。セ氏 ${X}℃ をカ氏 ${Y}°F とします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) セ氏 ${c1}℃ は、カ氏何°Fですか。<br>(3) カ氏 ${f2}°F は、セ氏何℃ですか。`,`(1) ${Y} = ${fr(9,5)}${X} + 32　(2) ${f1}°F　(3) ${c2}℃`,
    eqLines(`(1) 2点 (0, 32)、(100, 212) を通る直線なので、傾きは　(212 − 32) × ${fr(1,100)} = ${fr(9,5)}、切片は 32`,`${Y} = ${fr(9,5)}${X} + 32`,`(2) ${Y} = ${fr(9,5)} × ${c1} + 32 = ${9*c1/5} + 32 = ${f1}`,`(3) ${f2} = ${fr(9,5)}${X} + 32　${fr(9,5)}${X} = ${f2-32}　${X} = ${f2-32} × ${fr(5,9)} = ${c2}`),{model:{c1,f2},blanks:['(1)','(2)','(3)']})}return null});
/* 二等辺三角形の頂角の二等分線（基礎） */
addVariants('t2_quad','iso',
 d=>{if(d!==0)return null;
  const A=R(10,70)*2,b=R(3,10)*2;const B=(180-A)/2;
  return P(`AB = AC の二等辺三角形ABCで、∠A = ${A}°、BC = ${b}cm です。∠Aの二等分線と辺BCの交点をDとします。<br>(1) BDの長さを求めなさい。<br>(2) ∠ADB の大きさを求めなさい。<br>(3) ∠B の大きさを求めなさい。`,`(1) ${b/2}cm　(2) 90°　(3) ${B}°`,
   eqLines(`二等辺三角形の頂角の二等分線は、底辺を垂直に2等分する`,`(1) BD = ${b} × ${fr(1,2)} = ${b/2}（cm）`,`(2) AD ⊥ BC なので　∠ADB = 90°`,`(3) 底角は等しいので　∠B = (180° − ${A}°) × ${fr(1,2)} = ${B}°`),{model:{A,b},blanks:['(1)','(2)','(3)']})});
/* 割引した代金から定価を求める（基礎） */
addVariants('t1_eqword','cost',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const p=pick([10,15,20,25,30,40]),x=R(6,40)*100;const T=x*(100-p)/100;if(!Number.isInteger(T))continue;const yen=n=>n.toLocaleString('en-US');
   return P(`ある品物を、定価の ${p}% 引きで買ったところ、代金は ${yen(T)} 円でした。<br>(1) この品物の定価を求めなさい。<br>(2) 定価より何円安く買えましたか。`,`(1) ${yen(x)}円　(2) ${yen(x-T)}円`,
    eqLines(`(1) 定価を ${X} 円とすると、${p}% 引きの値段は定価の ${100-p}% なので`,`${X} × ${(100-p)/100} = ${T}　${X} = ${T} × ${fr(100,100-p)} = ${x}`,`(2) ${x} − ${T} = ${x-T}（円）`),{model:{p,x,T},blanks:['(1)','(2)']})}return null});
})();
