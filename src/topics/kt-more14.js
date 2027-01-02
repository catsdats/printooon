/* ===== 型の追加 その14（定期アップデート 2026-12-17）：三平方の定理の逆・放物線上の2点間の距離・y＝ax²のグラフの特徴 ===== */

/* --- 中3 三平方の定理の逆：直角三角形をえらぶ --- */
addVariants('t3_pyth','side',
 d=>{if(d>1)return null;const K='アイウエ'.split('');const isR=t=>{const s=t.slice().sort((x,y)=>x-y);return s[2]===s[0]+s[1]};const tri=t=>{const s=t.map(Math.sqrt).sort((x,y)=>x-y);return s[0]+s[1]>s[2]+1e-9};
  let right;if(d===0){const [a,b,c]=pick([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15],[12,16,20],[7,24,25],[10,24,26]]);right=[a*a,b*b,c*c]}
  else{for(;;){const u=R(1,20),v=R(1,20);if(u===v)continue;const w=u+v;const sq=n=>Number.isInteger(Math.sqrt(n));if([u,v,w].filter(sq).length<=1){right=[u,v,w];break}}}
  const wrong=[];let t=0;while(wrong.length<3&&t++<500){let c;if(d===0){const s=[R(2,14),R(2,14),R(3,16)];c=s.map(x=>x*x)}else{c=[R(1,20),R(1,20),R(2,30)];if(c.filter(n=>Number.isInteger(Math.sqrt(n))).length===3)continue}
   if(isR(c)||!tri(c)||new Set(c).size<3)continue;const k=c.slice().sort((x,y)=>x-y).join();if(wrong.some(w=>w.slice().sort((x,y)=>x-y).join()===k))continue;wrong.push(c)}
  if(wrong.length<3)return null;const all=shuffle([right,...wrong]);const ans=K[all.indexOf(right)];const disp=c=>shuffle(c.slice()).map(n=>rt(n)+'cm').join('、');
  const s=right.slice().sort((x,y)=>x-y);const sq2=n=>Number.isInteger(Math.sqrt(n))?rt(n):'('+rt(n)+')';
  return P(`3辺の長さが次のようになる三角形のうち、直角三角形はどれですか。ア〜エから1つえらびなさい。<br>${all.map((c,i)=>`${K[i]}　${disp(c)}`).join('<br>')}`,ans,eqLines('いちばん長い辺の2乗が、ほかの2辺の2乗の和に等しければ直角三角形（三平方の定理の逆）',`${ans}：${sq2(s[0])}${sup(2)} + ${sq2(s[1])}${sup(2)} = ${s[0]} + ${s[1]} = ${s[2]}、${sq2(s[2])}${sup(2)} = ${s[2]} で等しい`,'ほかは、いちばん長い辺の2乗とほかの2辺の2乗の和が等しくならない'))});

/* --- 中3 三平方の定理：放物線上の2点間の距離 --- */
addVariants('t3_pyth','plane',
 d=>{if(d!==2)return null;const a=pick([[1,2],[1,1],[1,4]]);const k=a[1];const xs={1:[1,2,3,4],2:[2,4],4:[2,4,6]}[k];const p=-pick(xs),r=pick(xs);if(p===-r)return null;
  const yp=p*p/k,yr=r*r/k;if(!Number.isInteger(yp)||!Number.isInteger(yr)||yp>16||yr>16)return null;const dx=r-p,dy=yr-yp,n=dx*dx+dy*dy;
  return P(`関数 ${yeq(a)} のグラフ上に、${X} 座標がそれぞれ ${mn(p)}、${r} である2点A、Bがあります。座標の1目もりを1cmとして、次の問いに答えなさい。<br>(1) 点A、Bの座標を求めなさい。<br>(2) 線分ABの長さを求めなさい。`,`(1) A(${mn(p)}, ${yp})、B(${r}, ${yr})　(2) ${rt(n)}cm`,eqLines(`(1) ${X} = ${mn(p)} を代入して ${Y} = ${k===1?'':fr(1,k)+' × '}${pn(p)}${sup(2)} = ${yp}`,`${X} = ${r} を代入して ${Y} = ${k===1?'':fr(1,k)+' × '}${r}${sup(2)} = ${yr}`,`(2) ${X} 座標の差は ${r} − ${pn(p)} = ${dx}、${Y} 座標の差は ${Math.abs(dy)}`,`AB${sup(2)} = ${dx}${sup(2)} + ${Math.abs(dy)}${sup(2)} = ${n}、AB ＞ 0 より　AB = ${rt(n)}cm`))});

/* --- 中3 y＝ax² のグラフの特徴 --- */
addVariants('t3_parab','graph',
 d=>{if(d!==0)return null;const pool=[[3,1],[2,1],[1,1],[1,2],[1,3],[1,4],[-1,4],[-1,3],[-1,2],[-1,1],[-2,1],[-3,1]];let fs;
  for(;;){fs=shuffle(pool).slice(0,4);const ab=fs.map(([n,dd])=>Math.abs(n/dd));if(new Set(ab).size===4&&fs.some(f=>f[0]<0)&&fs.some(f=>f[0]>0))break}
  const K='アイウエ'.split('');const down=fs.map((f,i)=>f[0]<0?K[i]:null).filter(Boolean);const wide=K[fs.reduce((bi,f,i,ar)=>Math.abs(f[0]/f[1])<Math.abs(ar[bi][0]/ar[bi][1])?i:bi,0)];
  const j=R(0,3);const sym=[-fs[j][0],fs[j][1]];
  return P(`次のア〜エの関数について、下の(1)〜(3)に答えなさい。<br>${fs.map((f,i)=>`${K[i]}　${yeq(f)}`).join('　')}<br>(1) グラフが下に開いているものをすべてえらびなさい。<br>(2) グラフの開き方がいちばん大きいものをえらびなさい。<br>(3) ${K[j]}のグラフと ${X} 軸について対称なグラフになる関数の式を答えなさい。`,`(1) ${down.join('、')}　(2) ${wide}　(3) ${yeq(sym)}`,eqLines(`(1) 比例定数 ${MI('a')} が負のとき、グラフは下に開く`,`(2) ${MI('a')} の絶対値が小さいほど、グラフの開き方は大きい`,`(3) ${X} 軸について対称なグラフは、比例定数の符号を変えた ${yeq(sym)}`))});
