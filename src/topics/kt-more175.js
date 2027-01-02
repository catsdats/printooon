/* --- 定期アップデート：円周角・三平方の定理・標本調査の型を追加（g6） --- */
(function(){
const F2=fr(1,2);
/* ===== t3_circ 円周角の定理 ===== */
/* 直角三角形の3頂点を通る円の中心と半径（基礎） */
addVariants('t3_circ','angle',
 d=>{if(d!==0)return null;
  const ab=R(6,20);
  return P(`∠C = 90° の直角三角形ABCで、AB = ${ab}cm です。3つの頂点A、B、Cを通る円について、次の問いに答えなさい。<br>(1) この円の中心はどこにありますか。<br>(2) この円の半径を求めなさい。`,
   `(1) 辺ABの中点　(2) ${fr(ab,2)}cm`,
   eqLines(`∠ACB = 90° だから、点Cは線分ABを直径とする円の周上にある`,`(1) 円の中心は、直径ABの中点`,`(2) 半径 = ${ab} × ${F2} = ${fr(ab,2)}（cm）`),
   {model:{ab},blanks:['(1)','(2)']})},
/* 鈍角の円周角と中心角（標準） */
 d=>{if(d!==1)return null;
  const c=R(98,168);const o=360-2*c;
  if(R(0,1))return P(`円Oの周上に3点A、B、Cがあり、点Cは短い方の弧AB上にあります。∠ACB = ${c}° のとき、∠AOB の大きさを求めなさい。ただし、∠AOB は 180° より小さい方の角とします。`,
   `${o}°`,
   eqLines(`∠ACB は、点Cをふくまない方の弧AB（長い方の弧）に対する円周角`,`その弧に対する中心角は　${c}° × 2 = ${2*c}°`,`∠AOB = 360° − ${2*c}° = ${o}°`),
   {model:{c},blanks:['答え']});
  return P(`円Oの周上に3点A、B、Cがあり、点Cは短い方の弧AB上にあります。∠AOB = ${o}° のとき、∠ACB の大きさを求めなさい。ただし、∠AOB は 180° より小さい方の角とします。`,
   `${c}°`,
   eqLines(`∠ACB は、点Cをふくまない方の弧AB（長い方の弧）に対する円周角`,`その弧に対する中心角は　360° − ${o}° = ${2*c}°`,`∠ACB = ${2*c}° × ${F2} = ${c}°`),
   {model:{c},blanks:['答え']})},
/* 円周角の定理の逆を使って角度を求める（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=R(20,60),b=R(20,60),q=R(20,60);const p=180-a-b-q;if(p<20||p>70||a===b||b===q||p===b)continue;
   return P(`四角形ABCDで、対角線AC、BDをひきます。∠BAC = ${a}°、∠BDC = ${a}°、∠ABD = ${b}°、∠DBC = ${q}° です。次の角の大きさを求めなさい。<br>(1) ∠ACD<br>(2) ∠ADB`,
    `(1) ${b}°　(2) ${p}°`,
    eqLines(`∠BAC = ∠BDC で、点A、Dは直線BCについて同じ側にあるので、円周角の定理の逆より、4点A、B、C、Dは1つの円周上にある`,`(1) 弧ADに対する円周角だから　∠ACD = ∠ABD = ${b}°`,`(2) △ABCで　∠ACB = 180° − ${a}° − (${b}° + ${q}°) = ${p}°`,`弧ABに対する円周角だから　∠ADB = ∠ACB = ${p}°`),
    {model:{a,b,q},blanks:['(1)','(2)']})}return null},
/* 円の外で交わる2直線のつくる角（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const x=R(50,110),y=R(15,x-15);const rest=180-x-y;if(rest<30)continue;const s=R(15,rest-15),u=rest-s;if(u<15)continue;
   if(R(0,1))return P(`円周上に4点A、B、C、Dがこの順にあり、直線ABと直線DCは円の外の点Pで交わっています（点Bは線分AP上、点Cは線分DP上にあります）。∠ABD = ${x}°、∠BDC = ${y}° のとき、∠APD の大きさを求めなさい。`,
    `${x-y}°`,
    eqLines(`∠ABD は △PBD の外角だから　∠ABD = ∠BPD + ∠BDP`,`∠BDP = ∠BDC = ${y}°`,`∠APD = ∠BPD = ${x}° − ${y}° = ${x-y}°`),
    {model:{x,y,s},blanks:['答え']});
   return P(`円周上に4点A、B、C、Dがこの順にあり、直線ABと直線DCは円の外の点Pで交わっています（点Bは線分AP上、点Cは線分DP上にあります）。∠APD = ${x-y}°、∠BDC = ${y}° のとき、∠ACD の大きさを求めなさい。`,
    `${x}°`,
    eqLines(`△PBD で、∠ABD は外角だから　∠ABD = ∠BPD + ∠BDP = ${x-y}° + ${y}° = ${x}°`,`弧ADに対する円周角だから　∠ACD = ∠ABD = ${x}°`),
    {model:{x,y,s},blanks:['答え']})}return null});

/* 2つの円周角から弧の比（基礎） */
addVariants('t3_circ','arc',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const a=R(2,16)*5,b=R(2,16)*5;if(a===b||a+b>=180)continue;const g=gcd(a,b);if(g===a||g===b)continue;
   return P(`1つの円で、弧ABに対する円周角は ${a}°、弧CDに対する円周角は ${b}° です。弧AB : 弧CD を、もっとも簡単な整数の比で答えなさい。`,
    `${a/g} : ${b/g}`,
    eqLines(`1つの円で、弧の長さは円周角の大きさに比例する`,`弧AB : 弧CD = ${a} : ${b} = ${a/g} : ${b/g}`),
    {model:{a,b},blanks:['答え']})}return null},
/* 弧の長さと円周角から、別の弧の長さ（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const a=R(3,16)*5,b=R(3,16)*5;if(a===b||a+b>=180)continue;const g=gcd(a,b);const L=(a/g)*R(1,3);if(L<2||L>18)continue;const ans=L*b/a;
   return P(`1つの円で、弧ABの長さは ${L}cm で、弧ABに対する円周角は ${a}° です。この円で、円周角が ${b}° になる弧CDの長さを求めなさい。`,
    `${fr(L*b,a)}cm`,
    eqLines(`1つの円で、弧の長さは円周角の大きさに比例する`,`弧CD = ${L} × ${fr(b,a)} = ${fr(L*b,a)}（cm）`),
    {model:{a,b,L},blanks:['答え']})}return null},
/* 弧の長さと円周角から半径（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=pick([10,15,18,20,30,36,40,45,60,72]),r=R(2,12);if((r*a)%90)continue;const m=r*a/90;
   return P(`円Oの周上に3点A、B、Cがあり、点Cをふくまない方の弧ABの長さは ${m===1?'':m}πcm、∠ACB = ${a}° です。（円周率はπ）<br>(1) ∠AOB の大きさを求めなさい。<br>(2) 円Oの半径を求めなさい。`,
    `(1) ${2*a}°　(2) ${r}cm`,
    eqLines(`(1) ∠AOB は弧ABに対する中心角だから　∠AOB = ${a}° × 2 = ${2*a}°`,`(2) 半径を ${MI('r')} cm とすると　2π${MI('r')} × ${fr(2*a,360)} = ${m===1?'':m}π`,`${fr(a,90)}π${MI('r')} = ${m===1?'':m}π`,`${MI('r')} = ${m} × ${fr(90,a)} = ${r}`),
    {model:{a,r},blanks:['(1)','(2)']})}return null});

/* 円の中で交わる弦がつくる相似な三角形の面積比（標準） */
addVariants('t3_circ','simc',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const p=R(2,9),q=R(2,9);if(p===q||gcd(p,q)!==1)continue;const S=p*p*R(1,4);const T=S*q*q/(p*p);if(S>120)continue;
   return P(`円周上に4点A、B、C、Dがあり、線分ACと線分BDが点Pで交わっています。AB = ${p}cm、DC = ${q}cm で、△PAB の面積が ${S}cm${sup(2)} のとき、△PDC の面積を求めなさい。`,
    `${T}cm${sup(2)}`,
    eqLines(`△PAB と △PDC で、∠PAB = ∠PDC（弧BCに対する円周角）、∠APB = ∠DPC（対頂角）`,`2組の角がそれぞれ等しいので　△PAB ∽ △PDC`,`相似比は AB : DC = ${p} : ${q} だから、面積比は ${p*p} : ${q*q}`,`△PDC = ${S} × ${fr(q*q,p*p)} = ${T}（cm${sup(2)}）`),
    {model:{p,q,S},blanks:['答え']})}return null},
/* 円の外の点からの2本の直線と相似の証明（標準） */
 d=>{if(d!==1)return null;
  const sw=R(0,1);/* sw=1 なら、共通な角を先に書く */
  const La=`弧ACに対する円周角は等しいので　∠PDA = （${sw?'イ':'ア'}）`,Lb=`共通な角だから　∠APD = （${sw?'ア':'イ'}）`;
  const lines=sw?[Lb,La]:[La,Lb];
  return P(`円の外の点Pから2本の直線をひき、1本は円と2点A、B（PA < PB）で、もう1本は円と2点C、D（PC < PD）で交わっています。線分AD、BCをひくとき、△PAD ∽ △PCB であることを次のように証明しました。（ ア ）〜（ ウ ）にあてはまる角やことばを答えなさい。<br>△PAD と △PCB で<br>${lines[0]}……①<br>${lines[1]}……②<br>①、②より、（ウ）がそれぞれ等しいので　△PAD ∽ △PCB`,
   sw?`(ア) ∠CPB　(イ) ∠PBC　(ウ) 2組の角`:`(ア) ∠PBC　(イ) ∠CPB　(ウ) 2組の角`,
   eqLines(`∠PDA（∠CDA）と ∠PBC（∠ABC）は、どちらも点Pに近い方の弧ACに対する円周角`,`∠APD と ∠CPB は、2つの三角形に共通な角 ∠P`,`2組の角がそれぞれ等しいので相似`),
   {model:{sw},blanks:['(ア)','(イ)','(ウ)']})},
/* AB = AC の二等辺三角形と弦（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const b=R(4,12),e=R(2,b-1);if((b*b)%e)continue;const ad=b*b/e;if(ad-e<1||ad>40)continue;
   return P(`円周上に3点A、B、Cがあり、AB = AC です。点Aをふくまない方の弧BC上に点Dをとり、線分ADと線分BCの交点をEとします。AB = ${b}cm、AE = ${e}cm のとき、次の問いに答えなさい。<br>(1) 線分ADの長さを求めなさい。<br>(2) 線分DEの長さを求めなさい。`,
    `(1) ${ad}cm　(2) ${ad-e}cm`,
    eqLines(`△ABE と △ADB で、∠BAE = ∠DAB（共通）`,`AB = AC より ∠ABE = ∠ACB、弧ABに対する円周角より ∠ACB = ∠ADB だから　∠ABE = ∠ADB`,`2組の角がそれぞれ等しいので　△ABE ∽ △ADB`,`AB : AD = AE : AB　→　${b} : AD = ${e} : ${b}`,`(1) ${e}AD = ${b} × ${b} = ${b*b}`,`AD = ${b*b} × ${fr(1,e)} = ${ad}（cm）`,`(2) DE = AD − AE = ${ad} − ${e} = ${ad-e}（cm）`),
    {model:{b,e},blanks:['(1)','(2)']})}return null});

/* ===== t3_pyth 三平方の定理 ===== */
const TR=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[6,8,10],[9,12,15],[12,16,20],[15,20,25],[10,24,26]];
/* 垂線で分けた2つの直角三角形（標準） */
addVariants('t3_pyth','side',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const [x,y,c]=pick(TR);const [p,h]=R(0,1)?[x,y]:[y,x];const q=R(2,15);if(q===p)continue;const k=h*h+q*q;
   return P(`△ABCで、頂点Aから辺BCに垂線AHをひくと、点Hは辺BC上にあります。AB = ${c}cm、BH = ${p}cm、HC = ${q}cm のとき、次の問いに答えなさい。<br>(1) AHの長さを求めなさい。<br>(2) ACの長さを求めなさい。`,
    `(1) ${h}cm　(2) ${rt(k)}cm`,
    eqLines(`(1) △ABHは ∠AHB = 90° の直角三角形だから　AH${sup(2)} = ${c}${sup(2)} − ${p}${sup(2)} = ${h*h}`,`AH ＞ 0 より　AH = ${h}（cm）`,`(2) △AHCは ∠AHC = 90° の直角三角形だから　AC${sup(2)} = ${h}${sup(2)} + ${q}${sup(2)} = ${k}`,`AC ＞ 0 より　AC = ${rt(k)}（cm）`),
    {model:{c,p,q},blanks:['(1)','(2)']})}return null},
/* 直角三角形になる x をすべて（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const a=R(2,12),b=R(a+1,15);const s=a*a+b*b,u=b*b-a*a;
   return P(`3辺の長さが ${a}cm、${b}cm、${X} cm の三角形が直角三角形になるとき、${X} の値をすべて求めなさい。`,
    `${X} = ${rt(s)}、${rt(u)}`,
    eqLines(`斜辺がどの辺かで場合を分ける`,`[1] 斜辺が ${X} cm のとき　${X}${sup(2)} = ${a}${sup(2)} + ${b}${sup(2)} = ${s}　→　${X} = ${rt(s)}`,`[2] 斜辺が ${b}cm のとき　${X}${sup(2)} = ${b}${sup(2)} − ${a}${sup(2)} = ${u}　→　${X} = ${rt(u)}`,`斜辺がいちばん長い辺なので、${a}cm は斜辺にならない`),
    {model:{a,b},blanks:['答え']})}return null},
/* 鋭角三角形・直角三角形・鈍角三角形の判定（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const tri=[];const kinds=shuffle(['鋭角三角形','直角三角形','鈍角三角形']);let ok=true;
   for(const kd of kinds){let got=null;for(let u=0;u<200&&!got;u++){let s;if(kd==='直角三角形'){const [x,y,z]=pick(TR);s=[x,y,z]}else{const a=R(3,14),b=R(a,15),c=R(b,Math.min(a+b-1,18));s=[a,b,c];const df=a*a+b*b-c*c;if(df===0||(kd==='鋭角三角形')!==(df>0))continue;if(c===b&&b===a)continue}got=s}
    if(!got){ok=false;break}tri.push(got)}
   if(!ok)continue;
   const show=tri.map(s=>shuffle(s));
   return P(`3辺の長さが次のような三角形は、鋭角三角形、直角三角形、鈍角三角形のどれですか。<br>`+show.map((s,i)=>`(${i+1}) ${s.join('cm、')}cm`).join('<br>'),
    kinds.map((k,i)=>`(${i+1}) ${k}`).join('　'),
    eqLines(`いちばん長い辺を ${MI('c')}、ほかの2辺を ${MI('a')}、${MI('b')} とすると`,`${MI('a')}${sup(2)} + ${MI('b')}${sup(2)} = ${MI('c')}${sup(2)} なら直角三角形、${MI('a')}${sup(2)} + ${MI('b')}${sup(2)} > ${MI('c')}${sup(2)} なら鋭角三角形、${MI('a')}${sup(2)} + ${MI('b')}${sup(2)} < ${MI('c')}${sup(2)} なら鈍角三角形`,...tri.map((s,i)=>{const L=s[0]*s[0]+s[1]*s[1],Rr=s[2]*s[2];return `(${i+1}) ${s[0]}${sup(2)} + ${s[1]}${sup(2)} = ${L}、${s[2]}${sup(2)} = ${Rr}　→　${L>Rr?`${L} > ${Rr}`:L<Rr?`${L} < ${Rr}`:`${L} = ${Rr}`}`})),
    {model:{tri},blanks:kinds.map((_,i)=>`(${i+1})`)})}return null},
/* 直角三角形の内接円の半径（発展） */
 d=>{if(d!==2)return null;
  const [x,y,c]=pick(TR);const [a,b]=R(0,1)?[x,y]:[y,x];const r=a*b/(a+b+c);
  return P(`∠C = 90° の直角三角形ABCで、AC = ${a}cm、BC = ${b}cm です。この三角形の3つの辺に接する円の半径を求めなさい。`,
   `${fr(a*b,a+b+c)}cm`,
   eqLines(`AB${sup(2)} = ${a}${sup(2)} + ${b}${sup(2)} = ${c*c}　→　AB = ${c}cm`,`円の中心を I、半径を ${MI('r')} cm とすると　△ABC = △IBC + △ICA + △IAB`,`${F2} × ${a} × ${b} = ${F2} × ${b} × ${MI('r')} + ${F2} × ${a} × ${MI('r')} + ${F2} × ${c} × ${MI('r')}`,`${a*b} = ${a+b+c}${MI('r')}`,`${MI('r')} = ${a*b} × ${fr(1,a+b+c)} = ${fr(a*b,a+b+c)}`),
   {model:{a,b},blanks:['答え']})},
/* 長方形の周の長さと対角線から縦・横（発展） */
 d=>{if(d!==2)return null;
  const [x,y,z]=pick(TR);const h=x+y,pq=x*y;
  return P(`周の長さが ${2*h}cm、対角線の長さが ${z}cm の長方形があります。この長方形の縦と横の長さを求めなさい。ただし、縦は横より短いものとします。`,
   `縦 ${x}cm、横 ${y}cm`,
   eqLines(`縦と横の長さの和は　${2*h} × ${F2} = ${h}（cm）`,`縦を ${X} cm とすると、横は (${h} − ${X}) cm`,`${X}${sup(2)} + (${h} − ${X})${sup(2)} = ${z}${sup(2)}`,`2${X}${sup(2)} − ${2*h}${X} + ${h*h-z*z} = 0`,`${X}${sup(2)} − ${h}${X} + ${pq} = 0`,`(${X} − ${x})(${X} − ${y}) = 0　→　${X} = ${x}、${y}`,`縦は横より短いので　縦 ${x}cm、横 ${y}cm`),
   {model:{x,y},blanks:['縦','横']})});

/* 正方形の対角線から1辺と面積（基礎） */
addVariants('t3_pyth','special',
 d=>{if(d!==0)return null;
  const k=R(1,10),dg=2*k;
  return P(`対角線の長さが ${dg}cm の正方形があります。この正方形の1辺の長さと面積を求めなさい。`,
   `1辺 ${rt(2,k)}cm、面積 ${2*k*k}cm${sup(2)}`,
   eqLines(`正方形を対角線で分けると直角二等辺三角形になり、1辺 : 対角線 = 1 : √2`,`1辺 = ${dg} × <span class="frac"><span class="top">1</span><span class="bottom">√2</span></span> = <span class="frac"><span class="top">${dg}</span><span class="bottom">√2</span></span> = <span class="frac"><span class="top">${dg}√2</span><span class="bottom">2</span></span> = ${rt(2,k)}（cm）`,`面積 = (${rt(2,k)})${sup(2)} = ${2*k*k}（cm${sup(2)}）`),
   {model:{dg},blanks:['1辺','面積']})},
/* 30°・60°・90°で長い方の辺から残りの辺（標準） */
 d=>{if(d!==1)return null;
  const a=R(2,12);
  return P(`∠C = 90°、∠A = 30° の直角三角形ABCで、AC = ${a}cm です。BC、ABの長さを求めなさい。`,
   `BC = ${rootTerm(a,3,3)}cm、AB = ${rootTerm(2*a,3,3)}cm`,
   eqLines(`BC : AB : AC = 1 : 2 : √3`,`BC = ${a} × <span class="frac"><span class="top">1</span><span class="bottom">√3</span></span> = <span class="frac"><span class="top">${a}</span><span class="bottom">√3</span></span> = ${rootTerm(a,3,3)}（cm）`,`AB = 2BC = 2 × ${rootTerm(a,3,3)} = ${rootTerm(2*a,3,3)}（cm）`),
   {model:{a},blanks:['BC','AB']})},
/* 正三角形の高さから1辺と面積（標準） */
 d=>{if(d!==1)return null;
  if(R(0,1)){const k=R(2,10);
   return P(`高さが ${rt(3,k)}cm の正三角形があります。この正三角形の1辺の長さと面積を求めなさい。`,
    `1辺 ${2*k}cm、面積 ${rt(3,k*k)}cm${sup(2)}`,
    eqLines(`正三角形を高さで2つに分けると 30°、60°、90° の直角三角形になり、(1辺の半分) : 高さ = 1 : √3`,`1辺の半分は　${rt(3,k)} × <span class="frac"><span class="top">1</span><span class="bottom">√3</span></span> = ${k}（cm）だから、1辺は ${2*k}cm`,`面積 = ${F2} × ${2*k} × ${rt(3,k)} = ${rt(3,k*k)}（cm${sup(2)}）`),
    {model:{k},blanks:['1辺','面積']})}
  const h=R(2,12);
  return P(`高さが ${h}cm の正三角形があります。この正三角形の1辺の長さと面積を求めなさい。`,
   `1辺 ${rootTerm(2*h,3,3)}cm、面積 ${rootTerm(h*h,3,3)}cm${sup(2)}`,
   eqLines(`正三角形を高さで2つに分けると 30°、60°、90° の直角三角形になり、1辺 : 高さ = 2 : √3`,`1辺 = ${h} × <span class="frac"><span class="top">2</span><span class="bottom">√3</span></span> = <span class="frac"><span class="top">${2*h}</span><span class="bottom">√3</span></span> = ${rootTerm(2*h,3,3)}（cm）`,`面積 = ${F2} × ${rootTerm(2*h,3,3)} × ${h} = ${rootTerm(h*h,3,3)}（cm${sup(2)}）`),
   {model:{h},blanks:['1辺','面積']})},
/* 頂角が120°の二等辺三角形（標準） */
 d=>{if(d!==1)return null;
  const a=2*R(1,8);
  return P(`AB = AC = ${a}cm、∠BAC = 120° の二等辺三角形ABCがあります。<br>(1) 辺BCの長さを求めなさい。<br>(2) △ABCの面積を求めなさい。`,
   `(1) ${rt(3,a)}cm　(2) ${rootTerm(a*a,4,3)}cm${sup(2)}`,
   eqLines(`頂点Aから辺BCに垂線AHをひくと、Hは辺BCの中点で、∠BAH = 60°、∠ABH = 30°`,`△ABHは 30°、60°、90° の直角三角形だから　AH = ${a} × ${F2} = ${a/2}（cm）、BH = ${a/2} × √3 = ${rt(3,a/2)}（cm）`,`(1) BC = 2BH = ${rt(3,a)}（cm）`,`(2) △ABC = ${F2} × ${rt(3,a)} × ${a/2} = ${rootTerm(a*a,4,3)}（cm${sup(2)}）`),
   {model:{a},blanks:['(1)','(2)']})},
/* 2辺とその間の角から残りの辺（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const th=pick([45,60,120,135]);const m=R(1,6),a=R(2,12);const obt=th>90;if(!obt&&m>=a)continue;
   const hc=obt?a+m:a-m;const h2=(th===45||th===135)?m*m:3*m*m;const k=h2+hc*hc;
   const abS=th===45||th===135?rt(2,m):String(2*m);
   const L1=th===45||th===135?`△ABHは直角二等辺三角形だから　AH = BH = ${abS} × <span class="frac"><span class="top">1</span><span class="bottom">√2</span></span> = ${m}（cm）`:`△ABHは 30°、60°、90° の直角三角形だから　BH = ${2*m} × ${F2} = ${m}（cm）、AH = ${m} × √3 = ${rt(3,m)}（cm）`;
   return P(`△ABCで、AB = ${abS}cm、BC = ${a}cm、∠ABC = ${th}° です。辺ACの長さを求めなさい。`,
    `${rt(k)}cm`,
    eqLines(obt?`頂点Aから直線BCに垂線AHをひくと、Hは辺CBをBの方へのばした直線上にあり、∠ABH = ${180-th}°`:`頂点Aから辺BCに垂線AHをひくと、∠ABH = ${th}°`,L1,`HC = ${obt?`${m} + ${a}`:`${a} − ${m}`} = ${hc}（cm）`,`△AHCで　AC${sup(2)} = AH${sup(2)} + HC${sup(2)} = ${h2} + ${hc*hc} = ${k}`,`AC ＞ 0 より　AC = ${rt(k)}（cm）`),
    {model:{th,m,a},blanks:['答え']})}return null});

addVariants('t3_pyth','plane',
/* 2本の接線がつくる角と四角形OAPB（標準） */
 d=>{if(d!==1)return null;
  const r=R(2,9),th=pick([60,90]);
  const OP=th===60?String(2*r):rt(2,r),PA=th===60?rt(3,r):String(r),S=th===60?rt(3,r*r):String(r*r);
  return P(`半径 ${r}cm の円Oの外にある点Pから円Oに2本の接線をひき、接点をA、Bとすると、∠APB = ${th}° になりました。<br>(1) 線分OPの長さを求めなさい。<br>(2) 線分PAの長さを求めなさい。<br>(3) 四角形OAPBの面積を求めなさい。`,
   `(1) ${OP}cm　(2) ${PA}cm　(3) ${S}cm${sup(2)}`,
   eqLines(`接線は接点を通る半径に垂直なので　∠OAP = ∠OBP = 90°`,`OA = OB、OPは共通なので △OAP ≡ △OBP となり　∠APO = ${th}° × ${F2} = ${th/2}°`,th===60?`△OAPは 30°、60°、90° の直角三角形で、OA : OP : PA = 1 : 2 : √3`:`△OAPは直角二等辺三角形で、OA : PA : OP = 1 : 1 : √2`,th===60?`(1) OP = 2OA = 2 × ${r} = ${OP}（cm）　(2) PA = ${r} × √3 = ${PA}（cm）`:`(1) OP = ${r} × √2 = ${OP}（cm）　(2) PA = OA = ${PA}（cm）`,`(3) 四角形OAPB = 2△OAP = 2 × ${F2} × ${r} × ${PA} = ${S}（cm${sup(2)}）`),
   {model:{r,th},blanks:['(1)','(2)','(3)']})},
/* 原点から直線ABまでの距離（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const a=R(2,9)*pick([1,-1]),b=R(2,9)*pick([1,-1]);const k=a*a+b*b;const A=Math.abs(a),B=Math.abs(b);
   const [s,u]=sq(k);const abS=u===1?String(s):rt(k);const dS=u===1?fr(A*B,s):rootTerm(A*B,k,k);
   return P(`座標平面上に2点 A(${mn(a)}, 0)、B(0, ${mn(b)}) があります。原点をOとし、座標の1目もりを1cmとします。<br>(1) 線分ABの長さを求めなさい。<br>(2) 原点Oから直線ABまでの距離を求めなさい。`,
    `(1) ${abS}cm　(2) ${dS}cm`,
    eqLines(`(1) OA = ${A}cm、OB = ${B}cm、∠AOB = 90° だから　AB${sup(2)} = ${A}${sup(2)} + ${B}${sup(2)} = ${k}　→　AB = ${abS}（cm）`,`(2) Oから直線ABに垂線OHをひく。△OABの面積を2通りに表すと`,`${F2} × ${A} × ${B} = ${F2} × ${abS} × OH`,`OH = ${A*B} × ${u===1?fr(1,s):`<span class="frac"><span class="top">1</span><span class="bottom">${abS}</span></span>`} = ${dS}（cm）`),
    {model:{a,b},blanks:['(1)','(2)']})}return null},
/* 二等辺三角形の3頂点を通る円の半径（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const [x,y,b]=pick(TR);const [c,h]=R(0,1)?[x,y]:[y,x];
   const rS=fr(b*b,2*h);const inside=h*h>c*c;
   return P(`AB = AC = ${b}cm、BC = ${2*c}cm の二等辺三角形ABCがあります。3つの頂点A、B、Cを通る円の半径を求めなさい。`,
    `${rS}cm`,
    eqLines(`頂点Aから辺BCに垂線AHをひくと、BH = ${c}cm で　AH${sup(2)} = ${b}${sup(2)} − ${c}${sup(2)} = ${h*h}　→　AH = ${h}cm`,`円の中心Oは、辺BCの垂直二等分線である直線AH上にある`,`半径を ${MI('r')} cm とすると　OB = ${MI('r')}、OH = ${inside?`${h} − ${MI('r')}`:`${MI('r')} − ${h}`}`,`△OBHで　${MI('r')}${sup(2)} = (${h} − ${MI('r')})${sup(2)} + ${c}${sup(2)}`,`${2*h}${MI('r')} = ${h*h+c*c}`,`${MI('r')} = ${h*h+c*c} × ${fr(1,2*h)} = ${rS}`),
    {model:{b,c},blanks:['答え']})}return null});

/* 直方体の対角線から高さ（標準） */
const CUB=[];for(let a=1;a<=12;a++)for(let b=a;b<=12;b++)for(let x=2;x<=14;x++){const s=Math.sqrt(a*a+b*b+x*x);if(Number.isInteger(s)&&s<=20&&!(a===b&&b===x))CUB.push([a,b,x,s])}
addVariants('t3_pyth','space',
 d=>{if(d!==1)return null;
  const [p,q,x,dg]=pick(CUB);const [a,b]=R(0,1)?[p,q]:[q,p];
  return P(`縦 ${a}cm、横 ${b}cm、高さ ${X} cm の直方体があり、対角線の長さは ${dg}cm です。${X} の値を求めなさい。`,
   `${X} = ${x}`,
   eqLines(`直方体の対角線の長さの2乗は、縦・横・高さのそれぞれの2乗の和`,`${a}${sup(2)} + ${b}${sup(2)} + ${X}${sup(2)} = ${dg}${sup(2)}`,`${X}${sup(2)} = ${dg*dg} − ${a*a+b*b} = ${x*x}`,`${X} ＞ 0 より　${X} = ${x}`),
   {model:{a,b,dg},blanks:['答え']})},
/* 立方体・直方体の頂点から辺の中点まで（標準） */
 d=>{if(d!==1)return null;
  const cube=R(0,1);const p=cube?2*R(1,6):R(2,9),q=cube?p:R(2,9),r=cube?p:2*R(1,5);
  const e=pick(['CG','FG','GH']);
  /* A(0,0,0) B(p,0,0) C(p,q,0) D(0,q,0) E(0,0,r) F(p,0,r) G(p,q,r) H(0,q,r) */
  const M=e==='CG'?[p,q,r/2]:e==='FG'?[p,q/2,r]:[p/2,q,r];const k4=4*(M[0]**2+M[1]**2+M[2]**2);/* AM² × 4 */
  const amS=rootTerm(1,2,k4);
  const pre=cube?`1辺が ${p}cm の立方体ABCD-EFGH`:`AB = ${p}cm、AD = ${q}cm、AE = ${r}cm の直方体ABCD-EFGH`;
  const [mid,base,b2,half]=e==='CG'?['C','AC',p*p+q*q,`CM = ${r} × ${F2} = ${fr(r,2)}`]:e==='FG'?['F','AF',p*p+r*r,`FM = ${q} × ${F2} = ${fr(q,2)}`]:['H','AH',q*q+r*r,`HM = ${p} × ${F2} = ${fr(p,2)}`];
  const hv=e==='CG'?r/2:e==='FG'?q/2:p/2;
  return P(`${pre}で、辺${e}の中点をMとします。線分AMの長さを求めなさい。`,
   `${amS}cm`,
   eqLines(`△A${mid}Mは ∠A${mid}M = 90° の直角三角形`,`${base}${sup(2)} = ${e==='CG'?`${p}${sup(2)} + ${q}${sup(2)}`:e==='FG'?`${p}${sup(2)} + ${r}${sup(2)}`:`${q}${sup(2)} + ${r}${sup(2)}`} = ${b2}、${half}（cm）`,`AM${sup(2)} = ${b2} + ${Number.isInteger(hv)?hv:`(${fr(2*hv,2)})`}${sup(2)} = ${fr(k4,4)}`,`AM ＞ 0 より　AM = ${amS}（cm）`),
   {model:{p,q,r,e},blanks:['答え']})},
/* 正四角錐の辺の長さから表面積（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const a=2*R(1,6),e=R(3,14);if(2*e*e<=a*a)continue;const k=e*e-a*a/4;
   const omS=rt(k);const [s,u]=sq(k);const lat=2*a*s;const surf=u===1?String(a*a+lat):`(${a*a} + ${rt(u,lat)})`;
   return P(`底面が1辺 ${a}cm の正方形で、ほかの辺の長さがすべて ${e}cm の正四角錐O-ABCDがあります。辺BCの中点をMとします。<br>(1) 線分OMの長さを求めなさい。<br>(2) この正四角錐の表面積を求めなさい。`,
    `(1) ${omS}cm　(2) ${surf}cm${sup(2)}`,
    eqLines(`(1) △OBCは OB = OC の二等辺三角形なので OM ⊥ BC、BM = ${a/2}cm`,`OM${sup(2)} = ${e}${sup(2)} − ${a/2}${sup(2)} = ${k}　→　OM = ${omS}（cm）`,`(2) 側面積 = ${F2} × ${a} × ${omS} × 4 = ${rt(k,2*a)}（cm${sup(2)}）`,`表面積 = ${a}${sup(2)} + ${rt(k,2*a)} = ${surf}（cm${sup(2)}）`),
    {model:{a,e},blanks:['(1)','(2)']})}return null},
/* 円錐の半径と高さから表面積（発展） */
 d=>{if(d!==2)return null;
  const [x,y,l]=pick(TR.filter(s=>s[2]<=26));const [r,h]=R(0,1)?[x,y]:[y,x];
  return P(`底面の半径が ${r}cm、高さが ${h}cm の円錐があります。（円周率はπ）<br>(1) 母線の長さを求めなさい。<br>(2) この円錐の表面積を求めなさい。`,
   `(1) ${l}cm　(2) ${r*l+r*r}πcm${sup(2)}`,
   eqLines(`(1) 母線の長さを ${MI('l')} cm とすると　${MI('l')}${sup(2)} = ${r}${sup(2)} + ${h}${sup(2)} = ${l*l}　→　${MI('l')} = ${l}`,`(2) 側面のおうぎ形は半径 ${l}cm、弧の長さ 2π × ${r} = ${2*r}π（cm）`,`側面積 = π × ${l}${sup(2)} × <span class="frac"><span class="top">${2*r}π</span><span class="bottom">${2*l}π</span></span> = ${r*l}π（cm${sup(2)}）`,`底面積 = π × ${r}${sup(2)} = ${r*r}π（cm${sup(2)}）`,`表面積 = ${r*l}π + ${r*r}π = ${r*l+r*r}π（cm${sup(2)}）`),
   {model:{r,h},blanks:['(1)','(2)']})},
/* 円柱の側面に糸を巻きつける最短の長さ（発展） */
 d=>{if(d!==2)return null;
  const n=pick([1,1,2]);let c,h;if(R(0,2)){const [x,y]=pick(TR.filter(s=>s[2]<=29));[c,h]=R(0,1)?[x,y]:[y,x]}else{c=R(4,16);h=R(4,16)}
  const k=(n*c)**2+h*h;
  return P(`底面の円周の長さが ${c}cm、高さが ${h}cm の円柱があります。下の底面の円周上の点Aから、側面にそって糸をちょうど${n===1?'1':'2'}周巻きつけ、点Aの真上にある上の底面の円周上の点Bまで張ります。糸の長さがもっとも短くなるときの長さを求めなさい。`,
   `${rt(k)}cm`,
   eqLines(`側面の展開図は、縦 ${h}cm、横 ${c}cm の長方形`,n===1?`糸がもっとも短くなるのは、展開図で点Aと点Bを結ぶ線分になるとき`:`2周するので、展開図の長方形を2つ横に並べた、縦 ${h}cm、横 ${2*c}cm の長方形の対角線になるとき`,`糸の長さの2乗は　${n*c}${sup(2)} + ${h}${sup(2)} = ${k}`,`糸の長さ = ${rt(k)}（cm）`),
   {model:{c,h,n},blanks:['答え']})},
/* 円錐の側面を1周する最短の長さ（発展） */
 d=>{if(d!==2)return null;
  const th=pick([60,90,120]);const m=R(1,5);const r=m;const l=th===60?6*m:th===90?4*m:3*m;
  const ans=th===60?String(l):th===90?rt(2,l):rt(3,l);
  return P(`母線の長さが ${l}cm、底面の半径が ${r}cm の円錐があります。底面の円周上の点Aから、側面にそって1周して点Aにもどるように糸をかけます。<br>(1) この円錐の側面の展開図で、おうぎ形の中心角を求めなさい。<br>(2) 糸の長さがもっとも短くなるときの長さを求めなさい。`,
   `(1) ${th}°　(2) ${ans}cm`,
   eqLines(`(1) 中心角 = 360° × <span class="frac"><span class="top">2π × ${r}</span><span class="bottom">2π × ${l}</span></span> = ${th}°`,`(2) 展開図で、点Aが移る2点を A、A' とすると、糸がもっとも短いのは線分AA' になるとき（頂点をOとする）`,th===60?`△OAA' は OA = OA' = ${l}cm、∠AOA' = 60° だから正三角形で　AA' = ${l}（cm）`:th===90?`△OAA' は OA = OA' = ${l}cm、∠AOA' = 90° の直角二等辺三角形だから　AA' = ${l} × √2 = ${ans}（cm）`:`△OAA' は OA = OA' = ${l}cm、∠AOA' = 120° の二等辺三角形。Oから AA' に垂線OHをひくと ∠AOH = 60° で　AH = ${fr(l,2)} × √3 = ${rootTerm(l,2,3)}（cm）`,...(th===120?[`AA' = 2AH = ${ans}（cm）`]:[])),
   {model:{l,r,th},blanks:['(1)','(2)']})});

/* ===== t3_sample 標本調査 ===== */
addVariants('t3_sample','est',
/* 重さの比で個数を推定（基礎） */
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){
   if(R(0,1)){const [it,u,lo,hi]=pick([['米','粒',40,55],['大豆','粒',3,4],['小豆','粒',6,8]]);const W=pick([1,2,3,5]),w=pick([10,20,25,50]);const n=Math.round((lo+(hi-lo)*rnd())*w);const est=n*W*1000/w;if(!Number.isInteger(est))continue;
    return P(`ある袋に${it}が ${W}kg 入っています。この${it}から ${w}g を取り出して数えたところ、${n}${u}ありました。袋の中の${it}は、およそ何${u}と考えられますか。`,
     `およそ${est}${u}`,
     eqLines(`重さと${u}の数は比例すると考える`,`${W}kg = ${W*1000}g は ${w}g の　${W*1000} × ${fr(1,w)} = ${W*1000/w}（倍）`,`${n} × ${W*1000/w} = ${est}　→　およそ ${est} ${u}`),
     {model:{W,w,n},blanks:['答え']})}
   const [it,u]=pick([['ねじ','本'],['くぎ','本'],['クリップ','個'],['ビーズ','個']]);const n=pick([20,25,40,50]);const wt=R(30,150);const W=R(1,6)*500;const est=n*W/wt;if(!Number.isInteger(est))continue;
   return P(`箱の中にたくさんの${it}が入っていて、${it}全体の重さは ${W}g です。この中から${it}を ${n}${u}取り出して重さをはかったところ、${wt}g でした。箱の中の${it}は、およそ何${u}と考えられますか。`,
    `およそ${est}${u}`,
    eqLines(`重さと${u}数は比例すると考えて、全体の${u}数を ${X} ${u}とすると`,`${n} : ${X} = ${wt} : ${W}`,`${wt}${X} = ${n*W}　→　${X} = ${n*W} × ${fr(1,wt)} = ${est}`,`およそ ${est} ${u}`),
    {model:{n,wt,W},blanks:['答え']})}return null},
/* 度数分布表から推定（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<400;t++){const N=pick([360,400,480,500,560,600,640,720,800]),n=pick([20,25,30,40,50]);const f=[R(1,Math.floor(n/4)),R(2,Math.floor(n/3)),R(2,Math.floor(n/3))];const last=n-sum(f);if(last<1||last>n/3)continue;f.push(last);
   const cut=R(1,3),up=R(0,1);const k=up?sum(f.slice(cut)):sum(f.slice(0,cut));const est=N*k/n;if(!Number.isInteger(est))continue;
   const rows=f.map((v,i)=>`<tr><td>${10*i}以上 ${10*(i+1)}未満</td><td>${v}</td></tr>`).join('');
   const cond=up?`${10*cut}分以上`:`${10*cut}分未満`;
   return P(`ある中学校の全校生徒 ${N}人から ${n}人を無作為に選び、通学時間を調べたところ、次の表のようになりました。<table class="kt-table"><tr><th>通学時間（分）</th><th>人数（人）</th></tr>${rows}<tr><td>合計</td><td>${n}</td></tr></table>全校生徒のうち、通学時間が${cond}の生徒は、およそ何人と考えられますか。`,
    `およそ${est}人`,
    eqLines(`標本で、通学時間が${cond}の生徒は　${(up?f.slice(cut):f.slice(0,cut)).length>1?(up?f.slice(cut):f.slice(0,cut)).join(' + ')+' = ':''}${k}（人）`,`標本での割合は ${fPr(k,n)} で、全校生徒でも同じ割合と考えて`,`${N} × ${fr(k,n)} = ${est}　→　およそ ${est} 人`),
    {model:{N,n,f,cut,up},blanks:['答え']})}return null},
/* 区画法で推定（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<400;t++){const k=pick([4,5,6,8]);const v=Array.from({length:k},()=>R(1,12));const s=sum(v);const A=pick([200,300,400,500,600,800,1000,1200]);const est=A*s/k;if(!Number.isInteger(est)||s%k&&(s*10)%k)continue;
   const [where,thing,u]=pick([['ある公園の芝生','タンポポ','本'],['ある空き地','クローバー','本'],['ある砂浜','貝がら','個'],['ある畑','雑草','本']]);
   const mean=s/k;const mS=Number.isInteger(mean)?String(mean):String(Math.round(mean*10)/10);
   return P(`${where}の広さは ${A}m${sup(2)} です。ここにある${thing}の数を調べるため、1m${sup(2)} の区画を無作為に ${k}か所選んで数えたところ、次のようになりました。全体の${thing}は、およそ何${u}と考えられますか。<br>${v.join('、')}（${u}）`,
    `およそ${est}${u}`,
    eqLines(`${k}区画の合計は　${v.join(' + ')} = ${s}（${u}）`,`1区画（1m${sup(2)}）あたりの平均は　${s} × ${fr(1,k)} = ${mS}（${u}）`,`全体では　${mS} × ${A} = ${est}　→　およそ ${est} ${u}`),
    {model:{v,A},blanks:['答え']})}return null},
/* 標本の大きさがちがう2つの推定（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<400;t++){const N=pick([360,400,480,600,720,800]);const n1=pick([10,20]),n2=pick([80,100,120]);const k1=R(1,n1-2),k2=R(2,Math.floor(n2/2));const e1=N*k1/n1,e2=N*k2/n2;if(!Number.isInteger(e1)||!Number.isInteger(e2)||Math.abs(e1-e2)<10)continue;
   const what=pick([['朝食を毎日は食べていない','生徒'],['スマートフォンを持っている','生徒'],['自転車で通学している','生徒']]);
   return P(`全校生徒 ${N}人のある中学校で、${what[0]}生徒の数を調べるため、Aさんは全校生徒から無作為に ${n1}人、Bさんは無作為に ${n2}人を選んで調べました。${what[0]}生徒は、Aさんの標本では ${k1}人、Bさんの標本では ${k2}人でした。<br>(1) Aさん、Bさんの結果から、全校生徒のうち${what[0]}生徒の数を、それぞれ推定しなさい。<br>(2) 推定した値が、全校生徒の実際の値に近いと考えられるのは、Aさん、Bさんのどちらの結果ですか。`,
    `(1) Aさん：およそ${e1}人、Bさん：およそ${e2}人　(2) Bさん`,
    eqLines(`(1) Aさん　標本での割合は <span class="frac"><span class="top">${k1}</span><span class="bottom">${n1}</span></span>${gcd(k1,n1)>1?' = '+fr(k1,n1):''} なので　${N} × ${fr(k1,n1)} = ${e1}（人）`,`Bさん　標本での割合は <span class="frac"><span class="top">${k2}</span><span class="bottom">${n2}</span></span>${gcd(k2,n2)>1?' = '+fr(k2,n2):''} なので　${N} × ${fr(k2,n2)} = ${e2}（人）`,`(2) 標本の大きさが大きい方が、推定した値は母集団の値に近くなることが多い。Bさんの標本（${n2}人）の方が大きい`),
    {model:{N,n1,n2,k1,k2},blanks:['(1)','(2)']})}return null},
/* 不良品の割合から、つくる個数を推定（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<400;t++){const n=pick([40,50,80,100,200,250]);const k=R(1,Math.max(2,Math.floor(n/20)));const ms=range(5,400).filter(m=>{const G=m*(n-k);return G%100===0&&G>=1000&&G<=30000});if(!ms.length)continue;const m=pick(ms);const G=m*(n-k);const x=m*n;
   return P(`ある工場でつくる製品を無作為に ${n}個取り出して調べると、そのうち ${k}個が不良品であることがわかりました。この工場で、不良品でない製品を ${G}個そろえるには、製品をおよそ何個つくればよいと考えられますか。`,
    `およそ${x}個`,
    eqLines(`取り出した ${n}個のうち、不良品でない製品は　${n} − ${k} = ${n-k}（個）`,`不良品でない製品の割合は　${fPr(n-k,n)}`,`つくる個数を ${X} 個とすると　${X} × ${fr(n-k,n)} = ${G}`,`${X} = ${G} × ${fr(n,n-k)} = ${x}`,`およそ ${x} 個`),
    {model:{n,k,G},blanks:['答え']})}return null});
})();
