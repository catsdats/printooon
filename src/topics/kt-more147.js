/* --- 定期アップデート146：街灯と影、半径と中心角を変えたおうぎ形、班を移ったときの平均、二等辺三角形の底辺上の点からの垂線、5人から3人を選ぶ確率 --- */
(function(){
const dd=v=>String(Math.round(v*100)/100);
/* 街灯と影の長さ（標準） */
addVariants('t3_sim','para',
 d=>{if(d!==1)return null;
  const [H,h,num,den]=pick([[4.8,1.6,1,2],[4.5,1.5,1,2],[6,1.5,1,3],[5.4,1.8,1,2],[6.4,1.6,1,3],[4,1.6,2,3],[4.2,1.4,1,2],[6,1.2,1,4]]);
  for(let t=0;t<50;t++){const d0=pick([2,3,4,6,8,9,12]);if((d0*num)%den)continue;const s0=d0*num/den;const s1=pick([1,2,3,4,5,6].filter(v=>v!==s0&&(v*den)%num===0));if(!s1)continue;const d1=s1*den/num;
   return P(`高さ ${dd(H)}m の街灯が、平らな地面に垂直に立っています。身長 ${dd(h)}m の人が、街灯の真下の点から ${d0}m はなれた地点にまっすぐ立っています。人と街灯は同じ平面上にあり、影は街灯から遠ざかる向きにできるものとします。<br>(1) この人の影の長さを求めなさい。<br>(2) 影の長さが ${s1}m になるのは、この人が街灯の真下の点から何mはなれた地点に立つときですか。`,`(1) ${dd(s0)}m　(2) ${dd(d1)}m`,
    eqLines(`街灯の先をA、真下の点をB、人の頭をC、足もとをD、影の先をEとすると、CD ∥ AB なので　△ECD ∽ △EAB`,`CD : AB = ED : EB`,`(1) 影の長さを ${X} m とすると　${dd(h)} : ${dd(H)} = ${X} : (${d0} + ${X})`,`${dd(H)}${X} = ${dd(h)}(${d0} + ${X})　${dd(H-h)}${X} = ${dd(h*d0)}　${X} = ${dd(s0)}`,`(2) 街灯からの距離を ${Y} m とすると　${dd(h)} : ${dd(H)} = ${s1} : (${Y} + ${s1})`,`${dd(h)}(${Y} + ${s1}) = ${dd(H*s1)}　${dd(h)}${Y} = ${dd(H*s1-h*s1)}　${Y} = ${dd(d1)}`),{model:{H,h,d0,s1},blanks:['(1)','(2)']})}return null});
/* 半径と中心角を変えたおうぎ形（標準） */
addVariants('t1_plane','sector',
 d=>{if(d!==1)return null;
  let r,a,k,mm;do{r=pick([3,4,6,8]);a=pick([60,80,90,120,150]);k=pick([2,3]);mm=pick([2,3,4])}while(a%mm||k===mm);
  const L=fr(a*r*2,360),S=fr(a*r*r,360);
  return P(`半径 ${r}cm、中心角 ${a}° のおうぎ形Aがあります。半径をAの ${k} 倍、中心角をAの ${fr(1,mm)} にしたおうぎ形をBとします。（円周率はπ）<br>(1) Bの弧の長さは、Aの弧の長さの何倍ですか。<br>(2) Bの面積は、Aの面積の何倍ですか。<br>(3) Bの面積を求めなさい。`,`(1) ${fr(k,mm)}倍　(2) ${fr(k*k,mm)}倍　(3) ${fr(a*r*r*k*k,360*mm)}π cm${sup(2)}`,
   eqLines(`弧の長さは　2π × 半径 × ${fr(1,360)} × 中心角　なので、半径に比例し、中心角にも比例する`,`(1) ${k} × ${fr(1,mm)} = ${fr(k,mm)}（倍）`,`面積は　π × 半径${sup(2)} × ${fr(1,360)} × 中心角　なので、半径の2乗に比例し、中心角に比例する`,`(2) ${k}${sup(2)} × ${fr(1,mm)} = ${fr(k*k,mm)}（倍）`,`(3) Aの面積は　π × ${r}${sup(2)} × ${fr(a,360)} = ${fr(a*r*r,360)}π`,`Bの面積は　${fr(a*r*r,360)}π × ${fr(k*k,mm)} = ${fr(a*r*r*k*k,360*mm)}π（cm${sup(2)}）`),{model:{r,a,k,mm},blanks:['(1)','(2)','(3)']})});
/* 班を移ったときの平均値（発展） */
addVariants('t1_data','rep',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const nA=R(4,6),nB=R(4,6),mA=R(60,80),mB=R(55,80),x=R(40,95);const SA=nA*mA,SB=nB*mB;const a2=(SA-x)/(nA-1),b2=(SB+x)/(nB+1);if(!Number.isInteger(a2)||Math.round(b2*10)!==b2*10)continue;if(a2===mA)continue;
   return P(`A班 ${nA} 人の数学のテストの平均点は ${mA} 点、B班 ${nB} 人の平均点は ${mB} 点でした。A班のある生徒1人がB班に移ったところ、A班の ${nA-1} 人の平均点は ${a2} 点になりました。<br>(1) B班に移った生徒の得点を求めなさい。<br>(2) 移ったあとのB班 ${nB+1} 人の平均点を求めなさい。`,`(1) ${x}点　(2) ${dd(b2)}点`,
    eqLines(`(1) A班のはじめの合計点は　${mA} × ${nA} = ${SA}（点）`,`移ったあとのA班の合計点は　${a2} × ${nA-1} = ${a2*(nA-1)}（点）`,`移った生徒の得点は　${SA} − ${a2*(nA-1)} = ${x}（点）`,`(2) B班の合計点は　${mB} × ${nB} + ${x} = ${SB+x}（点）`,`平均点は　${SB+x} ÷ ${nB+1} = ${dd(b2)}（点）`),{model:{nA,nB,mA,mB,x},blanks:['(1)','(2)']})}return null});
/* 二等辺三角形の底辺上の点から2辺への垂線の和（発展） */
addVariants('t2_quad','iso',
 d=>{if(d!==2)return null;
  const [a,S]=pick([[10,48],[5,12],[15,108],[10,30],[20,96],[8,24],[12,60],[16,64]]);const sum=2*S/a;
  return P(`AB = AC = ${a}cm、面積が ${S}cm${sup(2)} の二等辺三角形ABCがあります。辺BC上に点Pをとり、点Pから直線AB、ACにそれぞれ垂線PD、PEをひきます。<br>(1) PD + PE の長さを求めなさい。<br>(2) 点Pを辺BC上のどこにとっても、PD + PE の長さは変わりません。その理由を、面積を使って説明しなさい。`,`(1) ${dd(sum)}cm　(2) △ABP + △ACP = △ABC より、${fr(1,2)} × ${a} × PD + ${fr(1,2)} × ${a} × PE = ${S} がいつも成り立ち、PD + PE = ${dd(sum)} と決まるから。`,
   eqLines(`点Aと点Pを結ぶと　△ABP + △ACP = △ABC`,`△ABP は底辺AB = ${a}、高さPD、△ACP は底辺AC = ${a}、高さPE なので`,`${fr(1,2)} × ${a} × PD + ${fr(1,2)} × ${a} × PE = ${S}`,`${a/2}(PD + PE) = ${S}`,`PD + PE = ${S} × ${fr(2,a)} = ${dd(sum)}（cm）`,`この式は点Pの位置に関係なく成り立つ`),{model:{a,S},blanks:['(1)','(2)']})});
/* 5人から3人を選ぶ確率（標準） */
addVariants('t2_prob','choose',
 d=>{if(d!==1)return null;
  const kind=pick(['both','onlyA','neither']);const all=[];const P5=['A','B','C','D','E'];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)all.push([P5[i],P5[j],P5[k]]);
  const ok=t=>kind==='both'?t.includes('A')&&t.includes('B'):kind==='onlyA'?t.includes('A')&&!t.includes('B'):!t.includes('A')&&!t.includes('B');const hit=all.filter(ok);
  const cond=kind==='both'?'AとBがどちらも選ばれる':kind==='onlyA'?'Aは選ばれ、Bは選ばれない':'AもBも選ばれない';
  return P(`A、B、C、D、E の5人の中から、くじびきで3人の係を選びます。${cond}確率を求めなさい。`,fr(hit.length,10),
   eqLines(`選ばれない2人を決めると選ぶ3人が決まるので、選び方は全部で10通り`,`{${all.map(t=>t.join('')).join('、')}}`,`このうち${cond}のは　${hit.map(t=>t.join('')).join('、')}　の ${hit.length} 通り`,`よって、求める確率は　${fPr(hit.length,10)}`),{model:{kind}})});
})();
