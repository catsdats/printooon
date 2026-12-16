/* ===== 型の追加 その11（定期アップデート 2026-12-16）：合同な三角形の移動（平行・回転・対称）・かけ離れた値と四分位範囲 ===== */

/* --- 中1 図形の移動：正方形を8つの直角二等辺三角形に分けた図 --- */
addVariants('t1_plane','move',
 d=>{if(d>1)return null;
  const T8=[[[0,2],[1,2],[0,1]],[[2,2],[1,2],[2,1]],[[0,0],[1,0],[0,1]],[[2,0],[1,0],[2,1]],[[1,1],[1,2],[0,1]],[[1,1],[1,2],[2,1]],[[1,1],[1,0],[0,1]],[[1,1],[1,0],[2,1]]];
  const key=t=>t.map(p=>p.map(v=>Math.round(v*1000)/1000).join(',')).sort().join(';');const idx=t=>T8.findIndex(u=>key(u)===key(t));
  const names=shuffle('アイウエオカキク'.split(''));const src=R(0,7);const S=T8[src];const nm=i=>names[i];
  const tr=[];for(let i=0;i<8;i++){if(i===src)continue;/* 平行移動：頂点の集合がずれただけで一致するか */const cand=[];for(const a of S)for(const b of T8[i]){const dv=[b[0]-a[0],b[1]-a[1]];if(key(S.map(p=>[p[0]+dv[0],p[1]+dv[1]]))===key(T8[i]))cand.push(1)}if(cand.length)tr.push(i)}
  const rot180=idx(S.map(([x,y])=>[2-x,2-y])),refL=idx(S.map(([x,y])=>[2-x,y])),refM=idx(S.map(([x,y])=>[x,2-y]));
  const cw=R(0,1);const rot90=idx(S.map(([x,y])=>cw?[1+(y-1),1-(x-1)]:[1-(y-1),1+(x-1)]));
  if([rot180,refL,refM,rot90].some(i=>i<0)||!tr.length)return null;
  const u=19,f=new Fig();const Tp=([x,y])=>V(x*u,(2-y)*u);
  f.poly([[0,0],[2,0],[2,2],[0,2]].map(Tp),{w:0.45});f.poly([[1,0],[2,1],[1,2],[0,1]].map(Tp),{w:0.4});
  f.seg(Tp([1,-0.35]),Tp([1,2.35]),{w:0.4});f.seg(Tp([-0.35,1]),Tp([2.35,1]),{w:0.4});
  f.text(vadd(Tp([1,2.35]),V(2.4,0.6)),'ℓ',{size:3.6,italic:1});f.text(vadd(Tp([2.35,1]),V(2.6,0)),'m',{size:3.6,italic:1});
  f.text(vadd(Tp([1,1]),V(2.6,3.4)),'O',{size:3.2});
  T8.forEach((t,i)=>{const c=[(t[0][0]+t[1][0]+t[2][0])/3,(t[0][1]+t[1][1]+t[2][1])/3];const cc=i>=4?[1+(c[0]-1)*1.1,1+(c[1]-1)*1.1]:c;f.text(Tp(cc),names[i],{size:3.6})});
  const lead='右の図は、正方形を、合同な8つの直角二等辺三角形に分けたものです。点Oは正方形の対角線の交点で、直線ℓ、mは点Oを通ります。';
  if(d===0){return P(`${lead}次の三角形を答えなさい。<br>(1) ${nm(src)}を平行移動して重ねることができる三角形<br>(2) ${nm(src)}を、点Oを中心として 180° 回転移動して重ねることができる三角形<br>(3) ${nm(src)}を、直線ℓを対称の軸として対称移動して重ねることができる三角形`,`(1) ${tr.map(nm).join('、')}　(2) ${nm(rot180)}　(3) ${nm(refL)}`,eqLines(`(1) 向きを変えずにずらして重なるのは ${tr.map(nm).join('、')}`,`(2) 点Oについて反対側にあり、向きが逆さまになっているのは ${nm(rot180)}`,`(3) 直線ℓについて線対称の位置にあるのは ${nm(refL)}`),{fig:f.svg({pad:2})})}
  const comp=idx(T8[refL].map(([x,y])=>[x,2-y]));
  return P(`${lead}次の(1)、(2)に答えなさい。<br>(1) ${nm(src)}を、点Oを中心として時計の針の回転${cw?'と同じ':'と反対の'}向きに 90° 回転移動して重ねることができる三角形を答えなさい。<br>(2) ${nm(src)}を、直線ℓを対称の軸として対称移動し、さらに直線mを対称の軸として対称移動すると、どの三角形に重なりますか。また、その三角形は${nm(src)}を1回の移動で重ねることもできます。どのような移動か答えなさい。`,`(1) ${nm(rot90)}　(2) ${nm(comp)}、点Oを中心とする 180° の回転移動`,eqLines(`(1) 点Oを中心に${cw?'時計回り':'反時計回り'}に 90° 回すと ${nm(rot90)} に重なる`,`(2) 直線ℓで対称移動すると ${nm(refL)}、さらに直線mで対称移動すると ${nm(comp)}`,`垂直に交わる2直線で続けて対称移動すると、交点Oを中心とする 180° の回転移動と同じになる`),{fig:f.svg({pad:2})})});

/* --- 中2 箱ひげ図：かけ離れた値と範囲・四分位範囲 --- */
addVariants('t2_box','quart',
 d=>{if(d!==1)return null;let a;for(let t=0;t<100;t++){const base=Array.from({length:9},()=>R(10,24));const big=R(40,55);a=shuffle([...base,big]);const q=quart(a);if(Number.isInteger(q[1])&&Number.isInteger(q[3])&&q[3]>q[1])break;a=null}
  if(!a)return null;const q=quart(a);const s=a.slice().sort((x,y)=>x-y);
  return P(`次のデータは、10人の生徒がある日に読書をした時間（分）です。<br><span class="kt-data">${a.join('、')}</span><br>(1) 範囲を求めなさい。<br>(2) 四分位範囲を求めなさい。<br>(3) このデータには、ほかの値とかけ離れた値が1つふくまれています。範囲と四分位範囲のうち、かけ離れた値の影響を受けにくいのはどちらですか。`,`(1) ${q[4]-q[0]}分　(2) ${q[3]-q[1]}分　(3) 四分位範囲`,eqLines(`小さい順：${s.join('、')}`,`(1) 範囲 = 最大値 − 最小値 = ${q[4]} − ${q[0]} = ${q[4]-q[0]}（分）`,`(2) 第1四分位数は ${q[1]}、第3四分位数は ${q[3]} なので、四分位範囲 = ${q[3]} − ${q[1]} = ${q[3]-q[1]}（分）`,`(3) 範囲は最大値の ${q[4]} の影響を直接受けるが、四分位範囲はデータの真ん中あたりの約半分の散らばりなので、かけ離れた値の影響を受けにくい`))});
