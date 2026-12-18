/* --- 定期アップデート106：一次関数のグラフの特徴を式から読む --- */
addVariants('t2_linf','draw',
 d=>{if(d!==1)return null;const nm=v=>v<0?'−'+(-v):String(v);
  for(let t=0;t<300;t++){
   const K=[2,3,-2,-3,-1,1,4,-4],B=[0,2,3,-1,-4,5,-2];
   const L=[];const used=new Set();while(L.length<6){const k=pick(K),b=pick(B);const key=k+','+b;if(used.has(key))continue;used.add(key);L.push([k,b])}
   const k1=pick([2,-3,4,-2]),b1=pick([2,-4,3]);
   const up=L.map((l,i)=>l[0]>0?i:-1).filter(i=>i>=0),through=L.map((l,i)=>l[1]===b1?i:-1).filter(i=>i>=0),par=L.map((l,i)=>l[0]===k1?i:-1).filter(i=>i>=0);
   if(!up.length||up.length===6||through.length<1||through.length>2||par.length<1||par.length>2)continue;
   if(L.some(l=>l[0]===k1&&(l[1]===b1||l[1]===0)))continue;
   const lab='アイウエオカ';const ex=l=>{const k=l[0],b=l[1];return 'y = '+(k===1?'':k===-1?'−':nm(k))+'x'+(b===0?'':b>0?' + '+b:' − '+(-b))};
   const sel=a=>a.map(i=>lab[i]).join('、');
   return P(`次のア〜カの一次関数のうち、(1)〜(3)にあてはまるものを、それぞれすべて選び、記号で答えなさい。<br>${L.map((l,i)=>lab[i]+' '+ex(l)).join('　')}<br>(1) グラフが右上がりの直線になるもの<br>(2) グラフが点（0, ${nm(b1)}）を通るもの<br>(3) グラフが直線 ${ex([k1,0])} と平行になるもの`,
    `(1) ${sel(up)}　(2) ${sel(through)}　(3) ${sel(par)}`,
    eqLines(`(1) 傾きが正の数のとき、グラフは右上がりになる。傾きが正なのは ${sel(up)}`,`(2) 点（0, ${nm(b1)}）は y 軸上の点なので、切片が ${nm(b1)} のものを選ぶ。${sel(through)}`,`(3) 平行な直線は傾きが等しい。傾きが ${nm(k1)} のものを選ぶ。${sel(par)}`),{blanks:['(1)','(2)','(3)']})}
  return null});
