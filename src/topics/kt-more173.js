/* --- 定期アップデート173：三角形と四角形・確率・箱ひげ図の出題パターンを追加 --- */
(function(){
const fU=(n,d)=>{const g=gcd(n,d);return g>1&&d!==0?`<span class="frac"><span class="top">${n}</span><span class="bottom">${d}</span></span> = ${fr(n,d)}`:fr(n,d)};
const deg=v=>v+'°';
const EQ='ただし、どの目が出ることも同様に確からしいものとします。';
const isPrime=v=>{if(v<2)return false;for(let k=2;k*k<=v;k++)if(v%k===0)return false;return true};
const DICE=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)DICE.push([a,b]);
const pl=a=>a.map(s=>`(${s[0]}, ${s[1]})`).join('、');

/* ===== 三角形と四角形 ===== */
/* 辺BC上に DA = DB となる点D（標準） */
addVariants('t2_quad','iso',
 d=>{if(d!==1)return null;
  const b=R(24,56);
  return P(`AB = AC の二等辺三角形ABCで、辺BC上に、DA = DB となる点Dをとります。∠B = ${b}° のとき、次の角の大きさを求めなさい。<br>(1) ∠ADC<br>(2) ∠DAC`,
   `(1) ${2*b}°　(2) ${180-3*b}°`,
   eqLines(`(1) DA = DB より △DAB は二等辺三角形なので　∠DAB = ∠B = ${b}°`,`∠ADC は △DAB の外角なので　∠ADC = ${b}° + ${b}° = ${2*b}°`,`(2) AB = AC より　∠C = ∠B = ${b}°`,`△ADC で　∠DAC = 180° − ${2*b}° − ${b}° = ${180-3*b}°`),
   {model:{b},blanks:['(1)','(2)']})});
/* 辺AC上に DA = DB となる点D、∠DBC から頂角（発展） */
addVariants('t2_quad','iso',
 d=>{if(d!==2)return null;
  const c=3*R(4,16),a=(180-2*c)/3;
  return P(`AB = AC の二等辺三角形ABCで、辺AC上に、DA = DB となる点Dをとります。∠DBC = ${c}° のとき、∠A の大きさを求めなさい。`,
   `${a}°`,
   eqLines(`∠A = ${X}° とすると、DA = DB より　∠ABD = ∠A = ${X}°`,`∠ABC = ${X}° + ${c}°、AB = AC より　∠C = ∠ABC = ${X}° + ${c}°`,`△ABC の内角の和から　${X} + (${X} + ${c}) × 2 = 180`,`3${X} = ${180-2*c}　　${X} = ${a}`),
   {model:{c,a},blanks:['答え']})});
/* 頂角36°の二等辺三角形と角の二等分線（標準） */
addVariants('t2_quad','iso',
 d=>{if(d!==1)return null;
  const k=R(3,9);
  return P(`AB = AC、∠A = 36° の二等辺三角形ABCで、∠B の二等分線と辺ACの交点をDとします。BC = ${k}cm のとき、次の問いに答えなさい。<br>(1) ∠BDC の大きさを求めなさい。<br>(2) 線分ADの長さを求めなさい。`,
   `(1) 72°　(2) ${k}cm`,
   eqLines(`(1) ∠ABC = ∠C = (180° − 36°) ÷ 2 = 72°、∠ABD = ∠DBC = 72° ÷ 2 = 36°`,`△DBC で　∠BDC = 180° − 36° − 72° = 72°`,`(2) △DBC は ∠BDC = ∠C の二等辺三角形なので　BD = BC = ${k}cm`,`△DAB は ∠DAB = ∠DBA = 36° の二等辺三角形なので　AD = BD = ${k}cm`),
   {model:{k},blanks:['(1)','(2)']})});
/* 辺BCの延長上に CD = CA（標準） */
addVariants('t2_quad','iso',
 d=>{if(d!==1)return null;
  const a=4*R(6,25),x=(180-a)/4;
  return P(`AB = AC、∠A = ${a}° の二等辺三角形ABCで、辺BCをCの方へ延長した直線上に、CD = CA となる点Dをとります。次の角の大きさを求めなさい。<br>(1) ∠ADC<br>(2) ∠BAD`,
   `(1) ${x}°　(2) ${a+x}°`,
   eqLines(`(1) ∠ACB = (180° − ${a}°) ÷ 2 = ${2*x}°`,`CD = CA より　∠CAD = ∠CDA で、∠ACB は △ACD の外角なので　∠ADC = ${2*x}° ÷ 2 = ${x}°`,`(2) ∠BAD = ∠BAC + ∠CAD = ${a}° + ${x}° = ${a+x}°`),
   {model:{a,x},blanks:['(1)','(2)']})});
/* 2つの正三角形と角（発展） */
addVariants('t2_quad','iso',
 d=>{if(d!==2)return null;
  const a=R(12,48);
  return P(`線分AB上に点Cをとり、線分AC、CBをそれぞれ1辺とする正三角形ACD、CBEを、直線ABについて同じ側につくります。線分AEと線分DBの交点をPとします。∠CAE = ${a}° のとき、次の角の大きさを求めなさい。<br>(1) ∠CDB<br>(2) ∠CBD<br>(3) ∠APB`,
   `(1) ${a}°　(2) ${60-a}°　(3) 120°`,
   eqLines(`△ACE と △DCB で、AC = DC、CE = CB、∠ACE = ∠DCB = 60° + ∠DCE`,`2組の辺とその間の角がそれぞれ等しいので　△ACE ≡ △DCB`,`(1) ∠CDB = ∠CAE = ${a}°`,`(2) ∠ACE = 180° − 60° = 120° なので　∠CEA = 180° − 120° − ${a}° = ${60-a}°、∠CBD = ∠CEA = ${60-a}°`,`(3) △APB で　∠APB = 180° − ${a}° − ${60-a}° = 120°`),
   {model:{a},blanks:['(1)','(2)','(3)']})});
/* 平行四辺形と垂線（基礎） */
addVariants('t2_quad','para',
 d=>{if(d!==0)return null;
  const a=R(14,42);
  return P(`平行四辺形ABCDで、頂点Aから辺BCに垂線AHをひくと、∠BAH = ${a}° でした。∠B、∠C、∠D の大きさをそれぞれ求めなさい。`,
   `∠B = ${90-a}°、∠C = ${90+a}°、∠D = ${90-a}°`,
   eqLines(`△ABH で　∠B = 180° − 90° − ${a}° = ${90-a}°`,`となりあう角の和は 180° なので　∠C = 180° − ${90-a}° = ${90+a}°`,`対角は等しいので　∠D = ∠B = ${90-a}°`),
   {model:{a},blanks:['∠B','∠C','∠D']})});
/* 平行四辺形で AE = AB となる点E（標準） */
addVariants('t2_quad','para',
 d=>{if(d!==1)return null;
  let dd;do{dd=R(52,80)}while(dd===60);
  return P(`平行四辺形ABCDで、辺BC上に、AE = AB となる点Eをとります。∠D = ${dd}° のとき、次の角の大きさを求めなさい。<br>(1) ∠BAE<br>(2) ∠EAD<br>(3) ∠AEC`,
   `(1) ${180-2*dd}°　(2) ${dd}°　(3) ${180-dd}°`,
   eqLines(`対角は等しいので　∠B = ∠D = ${dd}°`,`(1) AE = AB より　∠AEB = ∠B = ${dd}°　　∠BAE = 180° − ${dd}° × 2 = ${180-2*dd}°`,`(2) AD ∥ BC より錯角が等しいので　∠EAD = ∠AEB = ${dd}°`,`(3) ∠AEC = 180° − ∠AEB = 180° − ${dd}° = ${180-dd}°`),
   {model:{dd},blanks:['(1)','(2)','(3)']})});
/* 平行四辺形の面積と2つの高さ（標準） */
addVariants('t2_quad','para',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const p=R(5,15),q=R(6,18),h=R(3,p-1);if(p===q||(q*h)%p)continue;const h2=q*h/p;if(h2===h||h2>=q)continue;
   return P(`平行四辺形ABCDで、AB = ${p}cm、BC = ${q}cm です。頂点Aから辺BCにひいた垂線の長さが ${h}cm のとき、次の問いに答えなさい。<br>(1) 平行四辺形ABCDの面積を求めなさい。<br>(2) 頂点Aから直線CDにひいた垂線の長さを求めなさい。`,
    `(1) ${q*h}cm${sup(2)}　(2) ${h2}cm`,
    eqLines(`(1) 底辺をBCとみると　${q} × ${h} = ${q*h}（cm${sup(2)}）`,`(2) 底辺をCDとみる。CD = AB = ${p}cm なので、求める長さを ${X}cm とすると`,`${p} × ${X} = ${q*h}　　${X} = ${h2}`),
    {model:{p,q,h,h2},blanks:['(1)','(2)']})}return null});
/* 2本の角の二等分線でできる平行四辺形の周（発展） */
addVariants('t2_quad','para',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const a=R(4,10),b=R(a+2,a+9),c=R(a+1,2*a-1);
   const per=2*(b-a)+2*c;
   return P(`平行四辺形ABCDで、AB = ${a}cm、AD = ${b}cm です。∠B の二等分線と辺ADの交点をE、∠D の二等分線と辺BCの交点をFとすると、BE = ${c}cm でした。四角形EBFDの周の長さを求めなさい。`,
    `${per}cm`,
    eqLines(`AD ∥ BC より　∠AEB = ∠EBC = ∠ABE なので、AE = AB = ${a}cm　　ED = ${b} − ${a} = ${b-a}（cm）`,`同じようにして　CF = CD = ${a}cm　　BF = ${b} − ${a} = ${b-a}（cm）`,`ED ∥ BF、ED = BF なので、四角形EBFD は平行四辺形で　DF = BE = ${c}cm`,`周の長さは　(${b-a} + ${c}) × 2 = ${per}（cm）`),
    {model:{a,b,c,per},blanks:['答え']})}return null});
/* 正方形で BE = CF、AEとBFの交点（発展） */
addVariants('t2_quad','special',
 d=>{if(d!==2)return null;
  const a=R(12,40);
  return P(`正方形ABCDで、辺BC上に点E、辺CD上に点Fを、BE = CF となるようにとり、線分AEと線分BFの交点をGとします。∠BAE = ${a}° のとき、次の角の大きさを求めなさい。<br>(1) ∠CBF<br>(2) ∠AGB<br>(3) ∠BFC`,
   `(1) ${a}°　(2) 90°　(3) ${90-a}°`,
   eqLines(`△ABE と △BCF で、AB = BC、BE = CF、∠ABE = ∠BCF = 90°`,`2組の辺とその間の角がそれぞれ等しいので　△ABE ≡ △BCF`,`(1) ∠CBF = ∠BAE = ${a}°`,`(2) ∠ABG = 90° − ${a}° = ${90-a}° なので、△ABG で　∠AGB = 180° − ${a}° − ${90-a}° = 90°`,`(3) △BCF で　∠BFC = 180° − 90° − ${a}° = ${90-a}°`),
   {model:{a},blanks:['(1)','(2)','(3)']})});
/* 長方形の紙を線分EFで折り返す（発展） */
addVariants('t2_quad','special',
 d=>{if(d!==2)return null;
  const b=2*R(6,35),x=90+b/2;
  return P(`長方形ABCDの紙を、辺AD上の点Eと辺BC上の点Fを結ぶ線分EFを折り目として折り返し、頂点Cが移った点をG、頂点Dが移った点をHとします。∠BFG = ${b}° のとき、次の角の大きさを求めなさい。<br>(1) ∠EFC<br>(2) ∠DEF<br>(3) ∠AEH`,
   `(1) ${x}°　(2) ${180-x}°　(3) ${b}°`,
   eqLines(`(1) ∠EFC = ${X}° とすると、折り返した角は等しいので　∠EFG = ${X}°、∠EFB = 180° − ${X}°`,`∠BFG = ∠EFG − ∠EFB より　${X} − (180 − ${X}) = ${b}`,`2${X} − 180 = ${b}`,`2${X} = ${b+180}`,`${X} = ${b+180} × ${fr(1,2)} = ${x}`,`(2) AD ∥ BC より　∠DEF = 180° − ∠EFC = ${180-x}°`,`(3) ∠HEF = ∠DEF = ${180-x}° なので　∠AEH = 180° − ${180-x}° × 2 = ${b}°`),
   {model:{b,x},blanks:['(1)','(2)','(3)']})});
/* 平行四辺形の内部の点P（標準） */
addVariants('t2_quad','area',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const S=2*R(15,40),s1=R(3,S/2-3),s2=R(3,S/2-3);if(s1===s2)continue;
   return P(`面積が ${S}cm${sup(2)} の平行四辺形ABCDの内部に点Pをとります。△PAB の面積が ${s1}cm${sup(2)}、△PDA の面積が ${s2}cm${sup(2)} のとき、△PCD と △PBC の面積をそれぞれ求めなさい。`,
    `△PCD ${S/2-s1}cm${sup(2)}、△PBC ${S/2-s2}cm${sup(2)}`,
    eqLines(`AB = DC、AB ∥ DC なので、△PAB と △PCD の高さの和は、平行四辺形の高さに等しい`,`よって　△PAB + △PCD = 平行四辺形ABCD × ${fr(1,2)} = ${S/2}（cm${sup(2)}）　　△PCD = ${S/2} − ${s1} = ${S/2-s1}（cm${sup(2)}）`,`同じようにして　△PDA + △PBC = ${S/2}（cm${sup(2)}）　　△PBC = ${S/2} − ${s2} = ${S/2-s2}（cm${sup(2)}）`),
    {model:{S,s1,s2},blanks:['△PCD','△PBC']})}return null});
/* EF ∥ AC の平行四辺形で面積が等しい三角形（発展） */
addVariants('t2_quad','area',
 d=>{if(d!==2)return null;
  const chain=['△ABE','△ACE','△ACF','△BCF'];const k=pick([0,3]);const others=chain.filter((_,i)=>i!==k);
  return P(`平行四辺形ABCDで、辺AD上に点E、辺CD上に点Fを、EF ∥ AC となるようにとります。${chain[k]}と面積が等しい三角形を、${chain[k]}のほかに3つ答えなさい。`,
   others.join('、'),
   eqLines(`△ABE と △ACE は、底辺AEが共通で、AE ∥ BC より高さが等しい`,`△ACE と △ACF は、底辺ACが共通で、EF ∥ AC より高さが等しい`,`△ACF と △BCF は、底辺CFが共通で、AB ∥ CF より高さが等しい`,`よって　△ABE = △ACE = △ACF = △BCF`),
   {model:{k},blanks:['答え']})});

/* ===== 確率 ===== */
/* 2つのさいころ：同じ目・大小・和の範囲（基礎） */
addVariants('t2_prob','dice',
 d=>{if(d!==0)return null;
  const evs=[['同じ目が出る',s=>s[0]===s[1]],['大きいさいころの出た目の数が、小さいさいころの出た目の数より大きくなる',s=>s[0]>s[1]]];
  const k1=R(3,5);evs.push([`出る目の数の和が ${k1} 以下になる`,s=>s[0]+s[1]<=k1]);const k2=R(9,11);evs.push([`出る目の数の和が ${k2} 以上になる`,s=>s[0]+s[1]>=k2]);
  const [t,f]=pick(evs);const ok=DICE.filter(f);
  return P(`大小2つのさいころを同時に投げるとき、${t}確率を求めなさい。${EQ}`,
   fr(ok.length,36),
   eqLines(`目の出方は全部で　6 × 6 = 36（通り）`,...(ok.length<=10?[`(大, 小) と表すと、あてはまるのは ${pl(ok)} の ${ok.length} 通り`]:(()=>{const cs=[1,2,3,4,5,6].map(a=>[a,ok.filter(x=>x[0]===a).length]).filter(x=>x[1]);return [`大きいさいころの目ごとに数えると　${cs.map(x=>x[0]+' のとき '+x[1]+'通り').join('、')}`,`あてはまるのは　${cs.map(x=>x[1]).join(' + ')} = ${ok.length}（通り）`]})()),`確率は　${fU(ok.length,36)}`),
   {model:{n:ok.length},blanks:['答え']})});
/* 2つのさいころで2けたの整数（標準） */
addVariants('t2_prob','dice',
 d=>{if(d!==1)return null;
  const evs=[['3の倍数',v=>v%3===0],['4の倍数',v=>v%4===0],['6の倍数',v=>v%6===0],['7の倍数',v=>v%7===0],['素数',isPrime],['9の倍数',v=>v%9===0]];
  const [t,f]=pick(evs);const ok=DICE.map(s=>10*s[0]+s[1]).filter(f);
  return P(`大小2つのさいころを同時に投げ、大きいさいころの出た目の数を十の位、小さいさいころの出た目の数を一の位として、2けたの整数をつくります。この整数が${t}になる確率を求めなさい。${EQ}`,
   fr(ok.length,36),
   eqLines(`つくられる整数は　11、12、…、16、21、…、66 の 36 通り`,`${t}になるのは　${ok.join('、')} の ${ok.length} 通り`,`確率は　${fU(ok.length,36)}`),
   {model:{n:ok.length},blanks:['答え']})});
/* 正多角形の頂点を点が動く（発展） */
addVariants('t2_prob','dice',
 d=>{if(d!==2)return null;
  for(let t=0;t<50;t++){const n=pick([4,5]);const L='ABCDE'.slice(0,n).split('');const shape=n===4?'正方形ABCD':'正五角形ABCDE';const mode=R(0,1);const tg=R(0,n-1);
   const pos=s=>mode?(((s[0]-s[1])%n)+n)%n:(s[0]+s[1])%n;const ok=DICE.filter(s=>pos(s)===tg);if(!ok.length||ok.length===36)continue;
   const fw=L.join('→')+'→A→…',bw=['A',...L.slice(1).reverse()].join('→')+'→A→…';
   const rule=mode?`大きいさいころの出た目の数だけ ${fw} の向きに1つずつ動かし、続けて、小さいさいころの出た目の数だけ反対の ${bw} の向きに1つずつ動かします。`:`出た目の数の和だけ、${fw} の順に1つずつ動かします。`;
   return P(`${shape}の頂点Aに点Pがあります。大小2つのさいころを同時に投げ、${rule}点Pが頂点${L[tg]}にある確率を求めなさい。${EQ}`,
    fr(ok.length,36),
    eqLines(...(()=>{const vs=(mode?range(-5,5):range(2,12)).filter(v=>((v%n)+n)%n===tg);const key=s=>mode?s[0]-s[1]:s[0]+s[1];const gs=vs.map(v=>[v,ok.filter(s=>key(s)===v)]).filter(g=>g[1].length);const W=mode?'差':'和';
     const L1=mode?`点Pは、(大きいさいころの目) − (小さいさいころの目) だけ ${fw} の向きに進んだ位置にある（差が負のときは、反対の向きに進む）`:`点Pは、目の数の和だけ ${fw} の向きに進んだ位置にある`;
     const L2=`${n}つ進むとAにもどるので、頂点${L[tg]}にあるのは、${W}が ${gs.map(g=>mode?(g[0]>0?g[0]:g[0]<0?'−'+(-g[0]):'0'):g[0]).join('、')} のとき`+(mode?`（${gs.map(g=>g[0]>0?`${g[0]} のときは ${g[0]}つ進む`:g[0]<0?`−${-g[0]} のときは反対の向きに ${-g[0]}つ進む`:'0 のときは動かない').join('、')}）`:'');
     return [L1,L2,...gs.map(g=>`${W}が ${g[0]<0?'−'+(-g[0]):g[0]} になるのは　${pl(g[1])} の ${g[1].length}通り`),...(gs.length>1?[`あてはまるのは　${gs.map(g=>g[1].length).join(' + ')} = ${ok.length}（通り）`]:[])]})(),`確率は　${fU(ok.length,36)}`),
    {model:{n,mode,tg,cnt:ok.length},blanks:['答え']})}return null});
/* 点P(a, b) が直線の上側・下側にある（発展） */
addVariants('t2_prob','dice',
 d=>{if(d!==2)return null;
  for(let t=0;t<50;t++){const typ=R(0,2);let ls,fn,m=0;
   if(typ===0){fn=x=>2*x;ls=`${Y} = 2${X}`}else if(typ===1){fn=x=>x/2;ls=`${Y} = ${fr(1,2)}${X}`}else{m=R(5,9);fn=x=>-x+m;ls=`${Y} = −${X} + ${m}`}
   const up=R(0,1);const ok=DICE.filter(s=>up?s[1]>fn(s[0]):s[1]<fn(s[0]));if(ok.length<3||ok.length>30)continue;
   const sw=up?'上側':'下側';
   return P(`大小2つのさいころを同時に投げ、大きいさいころの出た目の数を a、小さいさいころの出た目の数を b とします。座標平面上の点P(a, b) が、直線 ${ls} より${sw}にある確率を求めなさい。ただし、直線上の点は${sw}にふくまないものとします。また、どの目が出ることも同様に確からしいものとします。`,
    fr(ok.length,36),
    eqLines(`点Pが直線より${sw}にあるのは、b ${up?'＞':'＜'} ${typ===0?'2a':typ===1?`${fr(1,2)}a`:`−a + ${m}`} のとき`,`a = 1、2、…、6 のそれぞれについて b の値を調べると`,...(()=>{const rows=[1,2,3,4,5,6].map(a=>[a,ok.filter(s=>s[0]===a).map(s=>s[1])]);const nz=rows.filter(r=>r[1].length),zs=rows.filter(r=>!r[1].length).map(r=>r[0]);return [...nz.map(([a,bs])=>`a = ${a} のとき　b = ${bs.join('、')} の ${bs.length}通り`),...(zs.length?[`a = ${zs.join('、')} のときは、あてはまる b はない`]:[]),`あてはまる (a, b) は　${nz.length>1?nz.map(r=>r[1].length).join(' + ')+' = ':''}${ok.length}（通り）`]})(),`確率は　${fU(ok.length,36)}`),
    {model:{typ,m,up,cnt:ok.length},blanks:['答え']})}return null});
/* カードを1枚ひく（基礎） */
addVariants('t2_prob','cards',
 d=>{if(d!==0)return null;
  for(let t=0;t<50;t++){const n=R(8,12);const evs=[['偶数',v=>v%2===0],['3の倍数',v=>v%3===0],['4の倍数',v=>v%4===0],['素数',isPrime],[`${n}の約数`,v=>n%v===0]];const [tt,f]=pick(evs);const ok=range(1,n).filter(f);if(ok.length<2)continue;
   return P(`1 から ${n} までの数字を1つずつ書いた ${n} 枚のカードがあります。このカードをよくきって1枚ひくとき、ひいたカードの数が${tt}である確率を求めなさい。ただし、どのカードをひくことも同様に確からしいものとします。`,
    fr(ok.length,n),
    eqLines(`カードのひき方は全部で ${n} 通り`,`${tt}は　${ok.join('、')} の ${ok.length} 通り`,`確率は　${fU(ok.length,n)}`),
    {model:{n,cnt:ok.length},blanks:['答え']})}return null});
/* 2枚のカードで分数をつくる（標準） */
addVariants('t2_prob','cards',
 d=>{if(d!==1)return null;
  for(let t=0;t<50;t++){const cs=pick([[1,2,3,4],[1,2,3,6],[2,3,4,6],[1,2,4,8],[1,3,6,9],[2,4,5,8],[1,2,3,4,6]]);const ev=pick([['整数',(a,b)=>a%b===0],['2以上',(a,b)=>a>=2*b]]);
   const all=[],ok=[];for(const a of cs)for(const b of cs)if(a!==b){all.push([a,b]);if(ev[1](a,b))ok.push([a,b])}if(!ok.length)continue;
   return P(`${cs.join('、')} の数字を1つずつ書いた ${cs.length} 枚のカードがあります。このカードをよくきって1枚ずつ2回続けてひき、1枚目の数を分子、2枚目の数を分母とする分数をつくります。この分数の値が${ev[0]}になる確率を求めなさい。ただし、どのカードをひくことも同様に確からしいものとします。`,
    fr(ok.length,all.length),
    eqLines(`ひき方は全部で　${cs.length} × ${cs.length-1} = ${all.length}（通り）`,`(分子, 分母) と表すと、分数の値が${ev[0]}になるのは　${pl(ok)} の ${ok.length} 通り`,`確率は　${fU(ok.length,all.length)}`),
    {model:{cs,cnt:ok.length,tot:all.length},blanks:['答え']})}return null});
/* 2つの箱から1枚ずつ（標準） */
addVariants('t2_prob','cards',
 d=>{if(d!==1)return null;
  for(let t=0;t<100;t++){const A=shuffle(range(1,6)).slice(0,3).sort((x,y)=>x-y),B=shuffle(range(1,7)).slice(0,R(3,4)).sort((x,y)=>x-y);
   const k=R(6,9);const evs=[['取り出した2枚のカードの数の和が奇数になる',(a,b)=>(a+b)%2===1],['取り出した2枚のカードの数の積が偶数になる',(a,b)=>a*b%2===0],['箱Aから取り出したカードの数の方が大きくなる',(a,b)=>a>b],[`取り出した2枚のカードの数の和が ${k} 以上になる`,(a,b)=>a+b>=k]];
   const [tt,f]=pick(evs);const all=[],ok=[];for(const a of A)for(const b of B){all.push([a,b]);if(f(a,b))ok.push([a,b])}if(!ok.length||ok.length===all.length)continue;
   return P(`箱Aには ${A.join('、')} の数字を1つずつ書いたカードが ${A.length} 枚、箱Bには ${B.join('、')} の数字を1つずつ書いたカードが ${B.length} 枚入っています。箱A、箱Bからそれぞれ1枚ずつカードを取り出すとき、${tt}確率を求めなさい。ただし、どのカードが取り出されることも同様に確からしいものとします。`,
    fr(ok.length,all.length),
    eqLines(`取り出し方は全部で　${A.length} × ${B.length} = ${all.length}（通り）`,`(Aの数, Bの数) と表すと、あてはまるのは　${pl(ok)} の ${ok.length} 通り`,`確率は　${fU(ok.length,all.length)}`),
    {model:{A,B,cnt:ok.length},blanks:['答え']})}return null});
/* もどさずに続けて2個：1個目と2個目の色（標準） */
addVariants('t2_prob','balls',
 d=>{if(d!==1)return null;
  const r=R(2,4),w=R(1,3),N=r+w;const k=R(0,1);const tt=k?'1個目が白玉で、2個目が赤玉である':'1個目が赤玉で、2個目が白玉である';
  return P(`袋の中に赤玉 ${r} 個、白玉 ${w} 個が入っています。この袋から玉を1個取り出し、それを袋にもどさずに、続けてもう1個取り出します。${tt}確率を求めなさい。ただし、どの玉が取り出されることも同様に確からしいものとします。`,
   fr(r*w,N*(N-1)),
   eqLines(`赤玉を ${range(1,r).map(i=>'赤'+i).join('、')}、白玉を ${range(1,w).map(i=>'白'+i).join('、')} と区別する`,`取り出し方は全部で　${N} × ${N-1} = ${N*(N-1)}（通り）`,`あてはまる取り出し方は　${k?w+' × '+r:r+' × '+w} = ${r*w}（通り）`,`確率は　${fU(r*w,N*(N-1))}`),
   {model:{r,w,k},blanks:['答え']})});
/* 同時に3個取り出す（発展） */
addVariants('t2_prob','balls',
 d=>{if(d!==2)return null;
  for(let t=0;t<50;t++){const r=R(3,4),w=R(2,3);const N=r+w;const balls=[...range(1,r).map(i=>['赤'+i,'r']),...range(1,w).map(i=>['白'+i,'w'])];
   const tri=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++)tri.push([balls[i],balls[j],balls[k]]);
   const nr=s=>s.filter(b=>b[1]==='r').length;const evs=[['赤玉が2個、白玉が1個である',s=>nr(s)===2],['3個とも赤玉である',s=>nr(s)===3],['少なくとも1個は白玉である',s=>nr(s)<3],['白玉がちょうど2個である',s=>nr(s)===1]];
   const [tt,f]=pick(evs);const ok=tri.filter(f);if(!ok.length)continue;
   return P(`袋の中に赤玉 ${r} 個、白玉 ${w} 個が入っています。この袋から同時に3個の玉を取り出すとき、${tt}確率を求めなさい。ただし、どの玉が取り出されることも同様に確からしいものとします。`,
    fr(ok.length,tri.length),
    eqLines(`玉を ${balls.map(b=>b[0]).join('、')} と区別すると、3個の取り出し方は全部で ${tri.length} 通り`,tt.startsWith('少なくとも')?`3個とも赤玉である取り出し方は ${tri.length-ok.length} 通りなので、少なくとも1個は白玉であるのは　${tri.length} − ${tri.length-ok.length} = ${ok.length}（通り）`:`あてはまる取り出し方は ${ok.length<=10?ok.map(x=>'{'+x.map(b=>b[0]).join(', ')+'}').join('、')+' の ':''}${ok.length} 通り`,`確率は　${fU(ok.length,tri.length)}`),
    {model:{r,w,cnt:ok.length,tot:tri.length},blanks:['答え']})}return null});
/* 〜が出ない確率（基礎） */
addVariants('t2_prob','balls',
 d=>{if(d!==0)return null;
  const r=R(2,6),w=R(1,5),b=R(1,4),N=r+w+b;const cl=pick([['赤玉',r],['白玉',w],['青玉',b]]);
  return P(`袋の中に赤玉 ${r} 個、白玉 ${w} 個、青玉 ${b} 個が入っています。この袋から玉を1個取り出すとき、${cl[0]}が出ない確率を求めなさい。ただし、どの玉が取り出されることも同様に確からしいものとします。`,
   fr(N-cl[1],N),
   eqLines(`玉は全部で ${N} 個なので、${cl[0]}が出る確率は　${fU(cl[1],N)}`,`(${cl[0]}が出ない確率) = 1 − (${cl[0]}が出る確率)`,`= 1 − ${fr(cl[1],N)} = ${fr(N-cl[1],N)}`),
   {model:{r,w,b},blanks:['答え']})});
/* 2枚の硬貨（基礎） */
addVariants('t2_prob','choose',
 d=>{if(d!==0)return null;
  const ev=pick([['1枚は表で、1枚は裏',2],['2枚とも表',1],['2枚とも裏',1],['少なくとも1枚は表',3]]);
  return P(`2枚の硬貨A、Bを同時に投げるとき、${ev[0]}になる確率を求めなさい。ただし、表と裏の出方は同様に確からしいものとします。`,
   fr(ev[1],4),
   eqLines(`(A, B) の出方は　(表, 表)、(表, 裏)、(裏, 表)、(裏, 裏) の 4 通り`,`${ev[0]}になるのは ${ev[1]} 通り`,`確率は　${fU(ev[1],4)}`),
   {model:{c:ev[1]},blanks:['答え']})});
/* 硬貨の表の金額の合計（標準） */
addVariants('t2_prob','choose',
 d=>{if(d!==1)return null;
  for(let t=0;t<50;t++){const cs=pick([[10,50,100],[10,50,100,500],[5,10,50,100],[1,5,10,50],[10,10,50,100]]);const n=cs.length;const sums=[];for(let m=0;m<2**n;m++){let s=0;for(let i=0;i<n;i++)if(m>>i&1)s+=cs[i];sums.push(s)}
   const cand=[...new Set(sums)].sort((a,b)=>a-b).slice(1);const X0=pick(cand);const ok=sums.filter(s=>s>=X0).length;if(ok<2||ok>=sums.length-1)continue;
   const cnt={};cs.forEach(v=>cnt[v]=(cnt[v]||0)+1);const desc=Object.keys(cnt).map(Number).sort((a,b)=>a-b).map(v=>`${v}円硬貨${cnt[v]}枚`).join('、');
   return P(`${desc}があります。この ${n} 枚の硬貨を同時に投げるとき、表が出た硬貨の金額の合計が ${X0} 円以上になる確率を求めなさい。ただし、どの硬貨も表と裏の出方は同様に確からしいものとします。`,
    fr(ok,sums.length),
    eqLines(`${n} 枚の硬貨を区別すると、表と裏の出方は全部で　2${sup(n)} = ${sums.length}（通り）`,`表が出た硬貨の金額の合計を樹形図で調べると、${X0} 円以上になるのは ${ok} 通り`,`確率は　${fU(ok,sums.length)}`),
    {model:{cs,X0,ok},blanks:['答え']})}return null});
/* 正多角形の頂点を3つ選んで三角形（発展） */
addVariants('t2_prob','choose',
 d=>{if(d!==2)return null;
  const [n,nm,ev]=pick([[6,'正六角形ABCDEF','直角三角形'],[6,'正六角形ABCDEF','正三角形'],[8,'正八角形ABCDEFGH','直角三角形'],[8,'正八角形ABCDEFGH','二等辺三角形'],[6,'正六角形ABCDEF','辺を1つもふくまない三角形']]);
  const tri=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)tri.push([j-i,k-j,n-k+i]);/* 弧の数 */
  const f=ev==='直角三角形'?a=>a.includes(n/2):ev==='正三角形'?a=>a[0]===a[1]&&a[1]===a[2]:ev==='二等辺三角形'?a=>a[0]===a[1]||a[1]===a[2]||a[0]===a[2]:a=>!a.includes(1);
  const ok=tri.filter(f).length;
  const why=ev==='直角三角形'?`直角三角形になるのは、最も長い対角線 ${n===6?'AD、BE、CF':'AE、BF、CG、DH'} のどれかを1辺にふくむとき。それぞれ残りの1点の選び方が ${n-2} 通りなので　${n/2} × ${n-2} = ${ok}（通り）`
   :ev==='正三角形'?`正三角形になるのは、△ACE と △BDF の ${ok} 通り`:ev==='二等辺三角形'?`二等辺三角形は、頂角の頂点の選び方が ${n} 通り、それぞれ ${ok/n} 通りずつあるので　${n} × ${ok/n} = ${ok}（通り）`:`辺を1つもふくまないのは、となり合わない3点を選ぶときで、△ACE と △BDF の ${ok} 通り`;
  return P(`${nm}の ${n} 個の頂点から、くじびきで3個の頂点を選び、それらを結んで三角形をつくります。この三角形が${ev}になる確率を求めなさい。ただし、どの3個の頂点が選ばれることも同様に確からしいものとします。`,
   fr(ok,tri.length),
   eqLines(`3個の頂点の選び方は全部で ${tri.length} 通り`,why,`確率は　${fU(ok,tri.length)}`),
   {model:{n,ev,ok,tot:tri.length},blanks:['答え']})});
/* プレゼント交換（発展） */
addVariants('t2_prob','choose',
 d=>{if(d!==2)return null;
  const n=pick([3,4]);const names=['A','B','C','D'].slice(0,n);const perms=[];const rec=(cur,rest)=>{if(!rest.length){perms.push(cur);return}rest.forEach((x,i)=>rec([...cur,x],rest.filter((_,j)=>j!==i)))};rec([],range(0,n-1));
  const fx=p=>p.filter((v,i)=>v===i).length;const ev=pick([['全員が自分以外の人のプレゼントを受け取る',0],['ちょうど1人だけが自分のプレゼントを受け取る',1]]);const ok=perms.filter(p=>fx(p)===ev[1]);
  const show=ok.length<=12?'　'+ok.map(p=>'('+p.map(v=>names[v]).join(', ')+')').join('、'):'';
  return P(`${names.join('、')} の ${n} 人が、それぞれ1つずつプレゼントを持ち寄り、くじびきで1人1つずつ受け取ります。${ev[0]}確率を求めなさい。ただし、どの受け取り方も同様に確からしいものとします。`,
   fr(ok.length,perms.length),
   eqLines(`受け取り方は全部で　${range(1,n).reverse().join(' × ')} = ${perms.length}（通り）`,`${names.join('、')} が受け取ったプレゼントの持ち主を、この順に並べて表すと、あてはまるのは${show} の ${ok.length} 通り`,`確率は　${fU(ok.length,perms.length)}`),
   {model:{n,k:ev[1],cnt:ok.length},blanks:['答え']})});
/* 正多角形の頂点から2つ選んで線分（標準） */
addVariants('t2_prob','choose',
 d=>{if(d!==1)return null;
  const n=R(5,8);const nm=['','','','','','正五角形ABCDE','正六角形ABCDEF','正七角形ABCDEFG','正八角形ABCDEFGH'][n];const tot=n*(n-1)/2,dg=n*(n-3)/2;const k=R(0,1);const ok=k?dg:n;
  return P(`${nm}の ${n} 個の頂点から、くじびきで2個の頂点を選び、それらを結んで線分をつくります。この線分が${k?'対角線':nm.replace(/[A-H]+$/,'')+'の辺'}になる確率を求めなさい。ただし、どの2個の頂点が選ばれることも同様に確からしいものとします。`,
   fr(ok,tot),
   eqLines(`2個の頂点の選び方は全部で　${n} × ${n-1} ÷ 2 = ${tot}（通り）`,k?`対角線は、1つの頂点から ${n-3} 本ずつひけるので　${n} × ${n-3} ÷ 2 = ${dg}（本）`:`辺は ${n} 本`,`確率は　${fU(ok,tot)}`),
   {model:{n,k},blanks:['答え']})});

/* ===== 箱ひげ図 ===== */
/* 2つの文字の値を第1・第3四分位数から求める（発展） */
addVariants('t2_box','quart',
 d=>{if(d!==2)return null;
  for(let t=0;t<400;t++){const n=pick([8,12]);let a=genData(n,3,30).sort((x,y)=>x-y);if(new Set(a).size<n)continue;
   const h=n/2,qi=h/2;/* Q1 = (a[qi-1]+a[qi])/2 */const iA=qi,iB=h+qi-1;/* 0-index: a は第1四分位数の後ろ側、b は第3四分位数の前側 */
   const Q1=(a[qi-1]+a[qi])/2,Q3=(a[h+qi-1]+a[h+qi])/2;const av=a[iA],bv=a[iB];
   const shown=a.map((v,i)=>i===iA?'<i>a</i>':i===iB?'<i>b</i>':v);const [what,u]=pick([['1週間の読書時間','時間'],['握力の記録','kg'],['小テストの得点','点'],['1か月に借りた本の冊数','冊']]);
   return P(`次のデータは、${n}人の生徒の${what}（${u}）を小さい順に並べたものです。第1四分位数が ${nice(Q1)}${u}、第3四分位数が ${nice(Q3)}${u} のとき、<i>a</i>、<i>b</i> の値を求めなさい。<br><span class="kt-data">${shown.join('、')}</span>`,
    `<i>a</i> = ${av}、<i>b</i> = ${bv}`,
    eqLines(`${n}個のデータなので、前半は ${h} 個、後半は ${h} 個`,`第1四分位数は前半の中央値で、小さい方から ${qi} 番目と ${qi+1} 番目の値の平均　(${a[qi-1]} + <i>a</i>) ÷ 2 = ${nice(Q1)}`,`${a[qi-1]} + <i>a</i> = ${nice(Q1)} × 2 = ${nice(Q1*2)}`,`<i>a</i> = ${nice(Q1*2)} − ${a[qi-1]} = ${av}`,`第3四分位数は後半の中央値で、小さい方から ${h+qi} 番目と ${h+qi+1} 番目の値の平均　(<i>b</i> + ${a[h+qi]}) ÷ 2 = ${nice(Q3)}`,`<i>b</i> + ${a[h+qi]} = ${nice(Q3)} × 2 = ${nice(Q3*2)}`,`<i>b</i> = ${nice(Q3*2)} − ${a[h+qi]} = ${bv}`),
    {model:{n,data:a},blanks:['<i>a</i>','<i>b</i>']})}return null});
/* 2つの組の四分位範囲をくらべる（発展） */
addVariants('t2_box','quart',
 d=>{if(d!==2)return null;
  for(let t=0;t<400;t++){const nA=pick([9,11]),nB=pick([10,12]);const A=genData(nA,5,30),B=genData(nB,5,30);const qa=quart(A),qb=quart(B);
   if([...qa,...qb].some(v=>!Number.isInteger(v*2)))continue;const ia=qa[3]-qa[1],ib=qb[3]-qb[1];if(ia===ib)continue;
   const big=ia>ib?'A組':'B組';
   return P(`次のデータは、A組 ${nA} 人とB組 ${nB} 人の小テストの得点（点）です。四分位範囲が大きいのはどちらの組ですか。また、2つの組の四分位範囲の差を求めなさい。<br>A組：<span class="kt-data">${A.join('、')}</span><br>B組：<span class="kt-data">${B.join('、')}</span>`,
    `${big}、差は ${nice(Math.abs(ia-ib))}点`,
    eqLines(...(()=>{const qp=(D,q)=>{const v=D.slice().sort((x,y)=>x-y),n=v.length,h=Math.floor(n/2),off=n-h;const one=(st,val,name)=>h%2?`${name}は小さい方から ${st+(h+1)/2} 番目の ${nice(val)}点`:`${name}は小さい方から ${st+h/2} 番目と ${st+h/2+1} 番目の平均で (${v[st+h/2-1]} + ${v[st+h/2]}) ÷ 2 = ${nice(val)}（点）`;return [`${n}人なので、前半 ${h} 人と後半 ${h} 人に分ける${n%2?`（真ん中の ${(n+1)/2} 番目は入れない）`:''}`,one(0,q[1],'第1四分位数'),one(off,q[3],'第3四分位数')]};
     return [`A組を小さい順に並べると　${A.slice().sort((x,y)=>x-y).join('、')}`,...qp(A,qa),`四分位範囲は　${nice(qa[3])} − ${nice(qa[1])} = ${nice(ia)}（点）`,`B組を小さい順に並べると　${B.slice().sort((x,y)=>x-y).join('、')}`,...qp(B,qb),`四分位範囲は　${nice(qb[3])} − ${nice(qb[1])} = ${nice(ib)}（点）`]})(),`四分位範囲が大きいのは${big}で、差は　${nice(Math.max(ia,ib))} − ${nice(Math.min(ia,ib))} = ${nice(Math.abs(ia-ib))}（点）`),
    {model:{A,B},blanks:['組','差']})}return null});
})();
