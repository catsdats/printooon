/* --- 定期アップデート112：同じ数字のカードが何枚かあるときの確率 --- */
addVariants('t2_prob','cards',
 d=>{for(let t=0;t<300;t++){const k=pick([3,4]);const vals=shuffle(range(1,(d===2?6:5))).slice(0,k).sort((a,b)=>a-b);const cnt=vals.map(()=>R(1,3));const n=cnt.reduce((s,c)=>s+c,0);
   if(n<5||n>6||cnt.filter(c=>c>1).length<(d===0?2:1))continue;
   const sub='アイウ';const cards=[];vals.forEach((v,i)=>{for(let j=0;j<cnt[i];j++)cards.push({v,l:cnt[i]>1?`${v}<sub>${sub[j]}</sub>`:String(v)})});
   const list=cards.map(c=>c.v).join('、');const lab=cards.filter(c=>c.l!==String(c.v));
   const dupT=vals.filter((v,i)=>cnt[i]>1).map(v=>`${v} のカード`).join('、');
   const head=`${list} の数字を1つずつ書いた${n}枚のカードがあります。`;
   const step0=`同じ数字のカードを区別して、${lab.map(c=>c.l).join('、')} とする`;
   if(d<2){const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([cards[i],cards[j]]);const tot=pairs.length;
    let hit,ask,why;
    if(d===0){hit=pairs.filter(p=>p[0].v===p[1].v);ask='2枚のカードに書かれた数字が同じになる確率';why='2枚の数字が同じになるのは'}
    else{const sums=[...new Set(pairs.map(p=>p[0].v+p[1].v))].filter(s=>{const h=pairs.filter(p=>p[0].v+p[1].v===s).length;return h>=3&&h<tot});if(!sums.length)continue;const s=pick(sums);hit=pairs.filter(p=>p[0].v+p[1].v===s);ask=`2枚のカードに書かれた数の和が ${s} になる確率`;why=`和が ${s} になるのは`}
    if(!hit.some(p=>p[0].l!==String(p[0].v)||p[1].l!==String(p[1].v)))continue;
    return P(head+`このカードをよくきって、同時に2枚取り出すとき、${ask}を求めなさい。`,fr(hit.length,tot),
     eqLines(step0,`取り出し方は全部で ${n} × ${n-1} ÷ 2 = ${tot}（通り）`,`${why}　${hit.map(p=>`{${p[0].l}, ${p[1].l}}`).join('、')} の ${hit.length} 通り`,`確率は　${fPr(hit.length,tot)}`))}
   const ord=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)ord.push([cards[i],cards[j]]);const tot=ord.length;const m=pick([3,4]);
   const hit=ord.filter(p=>(10*p[0].v+p[1].v)%m===0);if(hit.length<3||hit.length>12)continue;
   return P(head+`このカードをよくきって、1枚ずつ2回続けてひき、1枚目の数を十の位、2枚目の数を一の位として2けたの整数をつくります。この整数が ${m} の倍数になる確率を求めなさい。`,fr(hit.length,tot),
    eqLines(step0,`1枚目のひき方は ${n} 通り、そのそれぞれについて2枚目は ${n-1} 通りなので、全部で ${n} × ${n-1} = ${tot}（通り）`,`できる2けたの整数のうち ${m} の倍数は ${[...new Set(hit.map(p=>10*p[0].v+p[1].v))].sort((x,y)=>x-y).join('、')} で、そうなるひき方は（1枚目, 2枚目）が　${hit.map(p=>`(${p[0].l}, ${p[1].l})`).join('、')} の ${hit.length} 通り`,`確率は　${fPr(hit.length,tot)}`))}return null});
