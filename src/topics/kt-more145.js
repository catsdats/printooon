/* --- 定期アップデート144：カードを3枚取り出す確率、正四角すいの側面の高さと表面積、隣り合う角の二等分線、途中から走る道のり、2つの放物線の間の線分 --- */
(function(){
/* カードを同時に3枚取り出す（標準） */
addVariants('t2_prob','cards',
 d=>{if(d!==1)return null;
  const n=pick([5,6]),kind=pick(['mul3','odd','ge']);const k=kind==='ge'?(n===5?R(9,11):R(11,13)):0;const all=[],hit=[];
  for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++)for(let c=b+1;c<=n;c++){const s=a+b+c;all.push([a,b,c]);if(kind==='mul3'?s%3===0:kind==='odd'?s%2===1:s>=k)hit.push([a,b,c])}
  if(!hit.length||hit.length===all.length)return null;const T=all.length,y=hit.length;const cond=kind==='mul3'?'3枚の数の和が3の倍数になる':kind==='odd'?'3枚の数の和が奇数になる':`3枚の数の和が ${k} 以上になる`;
  const nums=Array.from({length:n},(_,i)=>i+1).join('、');const sh=t=>`{${t.join(', ')}}`;
  return P(`${nums} の数字を1つずつ書いた${n}枚のカードがあります。このカードをよくきって、同時に3枚取り出すとき、${cond}確率を求めなさい。`,fr(y,T),
   eqLines(`3枚の取り出し方は、組を書き出すと全部で ${T} 通り`,`そのうち${cond}のは　${hit.map(sh).join('、')}　の ${y} 通り`,`よって、求める確率は　${fPr(y,T)}`),{model:{n,kind,k}})});
/* 正四角すいの側面の高さと表面積（標準） */
addVariants('t3_pyth','space',
 d=>{if(d!==1)return null;
  const [hb,h,l]=pick([[3,4,5],[4,3,5],[5,12,13],[6,8,10],[8,6,10],[9,12,15],[12,5,13],[8,15,17]]);const a=2*hb;const S=a*a+2*a*l;
  return P(`底面が1辺 ${a}cm の正方形で、高さが ${h}cm の正四角すい O-ABCD があります。底面の対角線の交点を H、辺 BC の中点を M とします。<br>(1) 側面の △OBC で、頂点Oから辺BCにひいた垂線の長さ OM を求めなさい。<br>(2) この正四角すいの表面積を求めなさい。`,`(1) ${l}cm　(2) ${S}cm${sup(2)}`,
   eqLines(`(1) HM = ${a} × ${fr(1,2)} = ${hb}。△OHM は ∠OHM = 90° の直角三角形なので`,`OM${sup(2)} = OH${sup(2)} + HM${sup(2)} = ${h}${sup(2)} + ${hb}${sup(2)} = ${l*l}　OM ＞ 0 より　OM = ${l}`,`△OBC は二等辺三角形なので、M は BC の中点で OM ⊥ BC`,`(2) 側面の三角形1つの面積は　${fr(1,2)} × ${a} × ${l} = ${a*l/2}`,`表面積 = 底面積 + 側面積 = ${a} × ${a} + ${a*l/2} × 4 = ${a*a} + ${2*a*l} = ${S}（cm${sup(2)}）`),{model:{a,h},blanks:['(1)','(2)']})});
/* 平行四辺形の隣り合う角の二等分線（標準） */
addVariants('t2_quad','para',
 d=>{if(d!==1)return null;
  const b=pick([50,56,60,64,68,70,72,76,80,84,100,104,110,116]);const a=180-b;
  return P(`平行四辺形ABCDで、∠ABC = ${b}° です。∠DAB の二等分線と ∠ABC の二等分線の交点を P とします。<br>(1) ∠PAB の大きさを求めなさい。<br>(2) ∠APB の大きさを求めなさい。<br>(3) ∠ABC の大きさを変えても、∠APB の大きさは変わりません。その理由を説明しなさい。`,`(1) ${a/2}°　(2) 90°　(3) 平行四辺形のとなり合う角の和は 180° なので、∠PAB + ∠PBA はいつもその半分の 90° になり、∠APB = 180° − 90° = 90° になるから。`,
   eqLines(`(1) AD ∥ BC より、となり合う角の和は 180° なので　∠DAB = 180° − ${b}° = ${a}°`,`∠PAB = ${a}° ÷ 2 = ${a/2}°`,`(2) ∠PBA = ${b}° ÷ 2 = ${b/2}°`,`△ABP で　∠APB = 180° − (${a/2}° + ${b/2}°) = 90°`,`(3) ∠PAB + ∠PBA = (∠DAB + ∠ABC) ÷ 2 = 180° ÷ 2 = 90° がいつも成り立つ`),{model:{b},blanks:['(1)','(2)','(3)']})});
/* 途中から走ったときの道のり（標準） */
addVariants('t1_eqword','speed',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const w=pick([60,65,70,75,80]),r=pick([140,150,160,180,200]),tw=R(4,15),tr=R(3,10);const D=w*tw+r*tr,T=tw+tr;if(D%10)continue;
   return P(`家から ${D}m はなれた公園まで行きました。はじめは分速 ${w}m で歩き、途中から分速 ${r}m で走ったところ、家を出てから ${T} 分で公園に着きました。歩いた道のりは何mですか。`,`${w*tw}m`,
    eqLines(`歩いた時間を ${X} 分とすると、走った時間は (${T} − ${X}) 分`,`${w}${X} + ${r}(${T} − ${X}) = ${D}`,`${w}${X} + ${r*T} − ${r}${X} = ${D}　−${r-w}${X} = ${mn(D-r*T)}　${X} = ${tw}`,`歩いた道のりは　${w} × ${tw} = ${w*tw}（m）`),{model:{w,r,tw,tr}})}return null});
/* 2つの放物線の間の、y軸に平行な線分（標準） */
addVariants('t3_parab','graph',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const [an,ad]=pick([[1,1],[2,1],[1,2],[3,1],[1,4]]),[bn,bd]=pick([[1,1],[1,2],[1,4],[2,1],[1,3]]);const a=an/ad,b=bn/bd;const c=a+b;const p=R(2,4);const L1=c*p*p;if(!Number.isInteger(L1))continue;const q=R(2,6);if(q===p)continue;const L2=c*q*q;if(!Number.isInteger(L2))continue;
   const aT=ad===1?(an===1?'':String(an)):fr(an,ad),bT=bd===1?(bn===1?'':String(bn)):fr(bn,bd);
   return P(`関数 ${Y} = ${aT}${X}${sup(2)} のグラフ上の点を A、関数 ${Y} = −${bT}${X}${sup(2)} のグラフ上の点を B とし、2点 A、B の ${X} 座標はどちらも ${MI('t')}（${MI('t')} ＞ 0）とします。座標の1目もりを1cmとします。<br>(1) ${MI('t')} = ${p} のとき、線分ABの長さを求めなさい。<br>(2) 線分ABの長さが ${L2}cm になるときの ${MI('t')} の値を求めなさい。`,`(1) ${L1}cm　(2) ${MI('t')} = ${q}`,
    eqLines(`A(${MI('t')}, ${aT}${MI('t')}${sup(2)})、B(${MI('t')}, −${bT}${MI('t')}${sup(2)}) で、AB は ${Y} 軸に平行なので`,`AB = ${aT}${MI('t')}${sup(2)} − (−${bT}${MI('t')}${sup(2)}) = ${fr(an*bd+bn*ad,ad*bd)===String(1)?'':fr(an*bd+bn*ad,ad*bd)}${MI('t')}${sup(2)}`,`(1) ${MI('t')} = ${p} を代入して　AB = ${(an*bd+bn*ad)===(ad*bd)?'':fr(an*bd+bn*ad,ad*bd)+' × '}${p}${sup(2)} = ${L1}（cm）`,`(2) ${fr(an*bd+bn*ad,ad*bd)===String(1)?'':fr(an*bd+bn*ad,ad*bd)}${MI('t')}${sup(2)} = ${L2}`,`${MI('t')}${sup(2)} = ${(an*bd+bn*ad)===(ad*bd)?L2:L2+' × '+fr(ad*bd,an*bd+bn*ad)+' = '+q*q}`,`${MI('t')} ＞ 0 より　${MI('t')} = ${q}`),{model:{an,ad,bn,bd,p,q},blanks:['(1)','(2)']})}return null});
})();
