/* --- 定期アップデート41：yの変域からxの変域の端を求める・0のカードをふくむ2けたの整数の確率 --- */
addVariants('t3_parab','range',
 d=>{if(d!==1)return null;const [an,ad]=pick([[1,2],[1,4],[1,3],[2,1],[1,1],[3,1]]);const a=an/ad;const ts=range(3,8).filter(t=>an*t*t%ad===0&&an*t*t/ad<=100);if(!ts.length)return null;const t=pick(ts),s=pick(range(1,t-1)),M=an*t*t/ad;
  const aT=ad===1?(an===1?'':String(an)):`${fr(an,ad)}`;
  return P(`関数 ${Y} = ${aT}${X}${sup(2)} について、${X} の変域が −${s} ≦ ${X} ≦ ${MI('t')} のとき、${Y} の変域は 0 ≦ ${Y} ≦ ${M} になりました。${MI('t')} の値を求めなさい。ただし、${MI('t')} ＞ ${s} とします。`,`${MI('t')} = ${t}`,
   eqLines(`${X} の変域に 0 がふくまれるので、${Y} の最小値は 0`,`${X} = −${s} のとき ${Y} = ${an*s*s%ad===0?an*s*s/ad:fr(an*s*s,ad)} で、${M} より小さいので、最大値 ${M} は ${X} = ${MI('t')} のとき`,`${aT}${MI('t')}${sup(2)} = ${M}`,`${MI('t')}${sup(2)} = ${t*t}`,`${MI('t')} ＞ ${s} より　${MI('t')} = ${t}`))});
addVariants('t2_prob','cards',
 d=>{if(d!==1)return null;const set=pick([[0,1,2,3],[0,1,2,3,4],[0,2,3,5],[0,1,3,4]]);const all=[];for(const a of set)for(const b of set)if(a!==b&&a!==0)all.push(10*a+b);
  const evs=[['偶数',v=>v%2===0],['3の倍数',v=>v%3===0],['5の倍数',v=>v%5===0],[`${pick([20,30])}以上`,null]];let [t,fn]=pick(evs);if(!fn){const L=+t.slice(0,2);fn=v=>v>=L}const ok=all.filter(fn);if(!ok.length||ok.length===all.length)return null;
  return P(`${set.join('、')} の数字を1つずつ書いた${set.length}枚のカードがあります。このカードをよくきって1枚ずつ2回続けてひき、1枚目を十の位、2枚目を一の位として2けたの整数をつくります。ただし、1枚目に 0 をひいたときは2けたの整数にならないので、ひき直すものとします。できる2けたの整数が${t}になる確率を求めなさい。`,fr(ok.length,all.length),
   `十の位は 0 以外の ${set.length-1} 通り、一の位は残りの ${set.length-1} 通りなので、できる整数は ${set.length-1} × ${set.length-1} = ${all.length} 通り。そのうち${t}は ${ok.join('、')} の ${ok.length} 通り。確率は ${fPr(ok.length,all.length)}`)});
