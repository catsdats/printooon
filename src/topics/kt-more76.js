/* --- 定期アップデート74：座標から三角形の形を調べる・外角の二等分線 --- */
addVariants('t3_pyth','plane',
 d=>{if(d!==1)return null;for(let _t=0;_t<300;_t++){const C=V(R(-3,3),R(-3,3));const p=R(-3,3),q=R(-3,3);if(!p||!q)continue;const kind=R(0,2);let A,B;
  if(kind<2){const k=kind?2:1,s=pick([1,-1]);A=V(C.x+p,C.y+q);B=V(C.x-q*k*s,C.y+p*k*s)}else{if(Math.abs(p)===Math.abs(q))continue;A=V(C.x+p,C.y+q);B=V(C.x+q,C.y+p)}
  const P0=[C,A,B];if(P0.some(v=>Math.abs(v.x)>7||Math.abs(v.y)>7))continue;
  const nm=shuffle(['A','B','C']);const pts={};P0.forEach((v,i)=>pts[nm[i]]=v);const d2=(u,v)=>(u.x-v.x)**2+(u.y-v.y)**2;
  const sides=[['A','B'],['B','C'],['C','A']].map(([u,v])=>[u+v,d2(pts[u],pts[v]),u,v]);
  const rightAt=['A','B','C'].filter(X=>{const o=['A','B','C'].filter(Y=>Y!==X);const a=pts[o[0]],b=pts[o[1]],x=pts[X];return (a.x-x.x)*(b.x-x.x)+(a.y-x.y)*(b.y-x.y)===0});
  const eq=sides.filter((s1,i)=>sides.some((s2,j)=>j!==i&&s2[1]===s1[1]));if(rightAt.length>1)continue;
  const isoTxt=eq.length===2?`${eq[0][0]} = ${eq[1][0]}`:'';if(kind<2&&!rightAt.length)continue;if(kind===2&&(rightAt.length||!isoTxt))continue;
  const type=rightAt.length&&isoTxt?`∠${rightAt[0]} = 90° の直角二等辺三角形`:rightAt.length?`∠${rightAt[0]} = 90° の直角三角形`:`${isoTxt} の二等辺三角形`;
  const pa=v=>v<0?`(${mn(v)})`:String(v);const co=X=>`${X}(${mn(pts[X].x)}, ${mn(pts[X].y)})`;const len=s=>rt(s[1]);
  const ex=sides.map(([n,v,u,w])=>`${n==='AB'?'(1) ':''}${n}${sup(2)} = {${mn(pts[u].x)} − ${pa(pts[w].x)}}${sup(2)} + {${mn(pts[u].y)} − ${pa(pts[w].y)}}${sup(2)} = ${v}　より　${n} = ${rt(v)}`);
  const big=sides.slice().sort((a,b)=>b[1]-a[1])[0],oth=sides.filter(s=>s!==big);
  const why=rightAt.length?`${oth[0][0]}${sup(2)} + ${oth[1][0]}${sup(2)} = ${oth[0][1]} + ${oth[1][1]} = ${big[1]} = ${big[0]}${sup(2)} なので、${big[0]}を斜辺とする直角三角形`:`${big[0]}${sup(2)} = ${big[1]}、${oth[0][0]}${sup(2)} + ${oth[1][0]}${sup(2)} = ${oth[0][1]+oth[1][1]} で等しくないので、直角三角形ではない`;
  return P(`3点 ${co('A')}、${co('B')}、${co('C')} を頂点とする△ABCについて、次の問いに答えなさい。<br>(1) 3辺AB、BC、CAの長さを求めなさい。<br>(2) △ABCはどんな三角形ですか。`,`(1) AB = ${len(sides[0])}、BC = ${len(sides[1])}、CA = ${len(sides[2])}　(2) ${type}`,
   eqLines(...ex,why,`(2) ${type}`),{blanks:['(1)','(2)']})}return null});
addVariants('t2_angle','triangle',
 d=>{if(d!==2)return null;const a=2*R(15,40),b=2*R(15,40);if(a+b>150)return null;
  return P(`△ABCで、辺BCをCの方に延長した直線上に点Eをとります。∠ABCの二等分線と、∠ACEの二等分線の交点をDとします。∠BAC = ${a}°、∠ABC = ${b}° のとき、∠BDC の大きさを求めなさい。`,`${a/2}°`,
   eqLines(`∠ACE は△ABCの外角なので、∠ACE = ${a}° + ${b}° = ${a+b}°`,`∠DCE = ${a+b}° ÷ 2 = ${(a+b)/2}°、∠DBC = ${b}° ÷ 2 = ${b/2}°`,`∠DCE は△DBCの外角なので、∠BDC = ∠DCE − ∠DBC`,`∠BDC = ${(a+b)/2}° − ${b/2}° = ${a/2}°`,`（∠BDC はいつも ∠BAC の半分になる）`))});
