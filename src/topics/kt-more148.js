/* --- 定期アップデート147：円に内接する正方形、円形の池のまわりの道、さいころの目でつくる分数、相似な容器の値段、反比例のグラフ上の点と直線 --- */
(function(){
/* 円に内接する正方形（標準） */
addVariants('t3_pyth','plane',
 d=>{if(d!==1)return null;
  const r=pick([2,3,4,5,6,8,10]);
  return P(`半径 ${r}cm の円Oに、4つの頂点が円周上にある正方形ABCDがあります。（円周率はπ）<br>(1) 正方形ABCDの1辺の長さを求めなさい。<br>(2) 円Oの内側で、正方形ABCDの外側にある部分の面積を求めなさい。`,`(1) ${rt(2,r)}cm　(2) (${r*r}π − ${2*r*r})cm${sup(2)}`,
   eqLines(`(1) 正方形の対角線ACは円の直径なので　AC = ${2*r}`,`△ABC は直角二等辺三角形で、AB : AC = 1 : √2 より　AB = ${2*r} × <span class="frac"><span class="top">1</span><span class="bottom">√2</span></span> = <span class="frac"><span class="top">${2*r}</span><span class="bottom">√2</span></span> = <span class="frac"><span class="top">${2*r}√2</span><span class="bottom">2</span></span> = ${rt(2,r)}（cm）`,`(2) 正方形の面積は　（対角線）×（対角線）÷ 2 = ${2*r} × ${2*r} × ${fr(1,2)} = ${2*r*r}`,`円の面積は　π × ${r}${sup(2)} = ${r*r}π`,`求める面積は　${r*r}π − ${2*r*r}（cm${sup(2)}）`),{model:{r},blanks:['(1)','(2)']})});
/* 円形の池のまわりの道（標準） */
addVariants('t3_quadword','land',
 d=>{if(d!==1)return null;
  const r=R(3,10),x=R(1,5);const A=x*x+2*r*x;
  return P(`半径 ${r}m の円形の池のまわりに、同じ幅の道があります。道の面積は ${A}π m${sup(2)} です。道の幅は何mですか。（円周率はπ）`,`${x}m`,
   eqLines(`道の幅を ${X} m とすると、池と道を合わせた円の半径は (${r} + ${X}) m`,`π(${r} + ${X})${sup(2)} − π × ${r}${sup(2)} = ${A}π`,`両辺を π でわって　${X}${sup(2)} + ${2*r}${X} + ${r*r} − ${r*r} = ${A}`,`${X}${sup(2)} + ${2*r}${X} − ${A} = 0　(${X} − ${x})(${X} + ${x+2*r}) = 0`,`${X} ＞ 0 より　${X} = ${x}`),{model:{r,x}})});
/* さいころの目でつくる分数（標準） */
addVariants('t2_prob','dice',
 d=>{if(d!==1)return null;
  const kind=pick(['lt1','range','half']);const hit=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){if(kind==='lt1'?b<a:kind==='range'?(2*b>=a&&b<=a):2*b===a)hit.push(`(${a}, ${b})`)}
  const cond=kind==='lt1'?`1 より小さくなる`:kind==='range'?`${fr(1,2)} 以上 1 以下になる`:`${fr(1,2)} になる`;
  return P(`大小2つのさいころを同時に投げ、大きいさいころの出た目の数を ${MI('a')}、小さいさいころの出た目の数を ${MI('b')} とします。分数 ${fr('b','a')} の値が${cond}確率を求めなさい。`.replace(fr('b','a'),`${MI('b')}/${MI('a')}`),fr(hit.length,36),
   eqLines(`目の出方は全部で36通り`,`条件に合う (${MI('a')}, ${MI('b')}) は　${hit.join('、')}　の ${hit.length} 通り`,`よって、求める確率は　${fPr(hit.length,36)}`),{model:{kind}})});
/* 相似な容器と値段（標準） */
addVariants('t3_sim','ratio',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const [p,q]=pick([[2,3],[3,4],[4,5]]);const h=pick([3,4,5]);const hS=p*h,hL=q*h;const vS=p**3,vL=q**3;const priceS=pick([100,120,150,160,200]);const priceL=Math.round(priceS*vL/vS*pick([0.8,0.85,0.9,1.1,1.2])/10)*10;if(priceL*vS===priceS*vL)continue;const cheapL=priceL*vS<priceS*vL;
   return P(`高さが ${hS}cm と ${hL}cm の、相似な2つのびんに、同じジュースがいっぱいに入っています。小さいびんは ${priceS} 円、大きいびんは ${priceL} 円です。<br>(1) 小さいびんと大きいびんの容積の比を求めなさい。<br>(2) 同じ量あたりの値段が安いのは、どちらのびんですか。`,`(1) ${vS} : ${vL}　(2) ${cheapL?'大きいびん':'小さいびん'}`,
    eqLines(`(1) 相似比は　${hS} : ${hL} = ${p} : ${q}　容積の比は相似比の3乗なので　${p}${sup(3)} : ${q}${sup(3)} = ${vS} : ${vL}`,`(2) 小さいびんの容積を ${vS}、大きいびんの容積を ${vL} とすると、容積1あたりの値段は`,`小さいびん　${priceS} ÷ ${vS}　大きいびん　${priceL} ÷ ${vL}`,`くらべやすくするため、容積を ${vS*vL} にそろえると　小さいびん ${priceS*vL} 円、大きいびん ${priceL*vS} 円`,`よって、${cheapL?'大きいびん':'小さいびん'}の方が安い`),{model:{p,q,h,priceS,priceL},blanks:['(1)','(2)']})}return null});
/* 反比例のグラフ上の点と原点を通る直線（標準） */
addVariants('t1_propg','readgraph',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const a=pick([6,8,12,18,24,36]);const p=pick([1,2,3,4,6].filter(v=>a%v===0));const q=pick([2,3,4,6].filter(v=>a%v===0&&v!==p));if(!q)continue;const yA=a/p,yB=a/q;const g=gcd(yB,q);
   const sl=q/g===1?(yB/g===1?'':String(yB/g)):fr(yB/g,q/g);
   return P(`反比例のグラフが、点A(${p}, ${yA}) を通っています。<br>(1) このグラフの式を求めなさい。<br>(2) このグラフ上にあって、${X} 座標が ${q} である点Bの ${Y} 座標を求めなさい。<br>(3) 原点と点Bを通る直線は、比例のグラフです。この比例の式を求めなさい。`,`(1) ${Y} = <span class="frac"><span class="top">${a}</span><span class="bottom">${X}</span></span>　(2) ${yB}　(3) ${Y} = ${sl}${X}`,
    eqLines(`(1) ${Y} = ${MI('a')}/${X} に ${X} = ${p}、${Y} = ${yA} を代入して　${MI('a')} = ${p} × ${yA} = ${a}`,`(2) ${Y} = ${a} ÷ ${q} = ${yB}`,`(3) ${Y} = ${MI('a')}${X} に ${X} = ${q}、${Y} = ${yB} を代入して　${yB} = ${q}${MI('a')}　${MI('a')} = ${sl===''?'1':sl}`),{model:{a,p,q},blanks:['(1)','(2)','(3)']})}return null});
})();
