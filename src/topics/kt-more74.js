/* --- 定期アップデート72：正多面体の面・頂点・辺の数 --- */
addVariants('t1_solid','position',
 d=>{if(d!==0)return null;const T=[['正四面体','正三角形',4,4,6],['正六面体','正方形',6,8,12],['正八面体','正三角形',8,6,12],['正十二面体','正五角形',12,20,30],['正二十面体','正三角形',20,12,30]];
  const rows=shuffle(T.slice()).slice(0,3);const cols=['面の形','面の数','頂点の数','辺の数'];const ask=rows.map(r=>{const c=R(0,3);return [r,c]});
  const q=ask.map(([r,c],i)=>`(${i+1}) ${r[0]}の${cols[c]}`).join('<br>');const ans=ask.map(([r,c],i)=>`(${i+1}) ${c===0?r[1]:r[c+1]}`).join('　');
  return P(`正多面体について、次のものを答えなさい。<br>${q}`,ans,eqLines('正多面体は5種類だけ（正四面体・正六面体・正八面体・正十二面体・正二十面体）',...ask.map(([r,c],i)=>`(${i+1}) ${r[0]}：面は${r[1]}が${r[2]}個、頂点は${r[3]}個、辺は${r[4]}本`)),{blanks:ask.map((x,i)=>`(${i+1})`)})});
