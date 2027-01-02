/* --- 定期アップデート：空間図形・データの活用・連立方程式の文章題のまだ無い型をまとめて追加 --- */
(function(){
const KN=['','','','三','四','五','六','七','八'];
/* ===== 空間図形：体積 ===== */
/* 平面図形をその面に垂直な方向に動かしてできる立体（基礎） */
addVariants('t1_solid','volume',
 d=>{if(d!==0)return null;
  const h=R(3,10);
  if(R(0,1)){const r=R(2,7);
   return P(`半径 ${r}cm の円を、その円をふくむ平面に垂直な方向に ${h}cm 動かすと、立体ができます。この立体の名前と体積を答えなさい。（円周率はπ）`,
    `円柱、${r*r*h}πcm³`,
    eqLines(`円が動いたあとは、底面の半径が ${r}cm、高さが ${h}cm の円柱になる`,`体積は　π × ${r}² × ${h} = ${r*r*h}π（cm³）`),
    {model:{r,h},blanks:['名前','体積']})}
  for(let t=0;t<100;t++){const a=R(2,9),b=R(2,9);if(a===b||(a*b)%2)continue;
   return P(`直角をはさむ2辺が ${a}cm、${b}cm の直角三角形を、その三角形をふくむ平面に垂直な方向に ${h}cm 動かすと、立体ができます。この立体の名前と体積を答えなさい。`,
    `三角柱、${a*b/2*h}cm³`,
    eqLines(`三角形が動いたあとは、底面がこの直角三角形で、高さが ${h}cm の三角柱になる`,`底面積は　${fr(1,2)} × ${a} × ${b} = ${a*b/2}（cm²）`,`体積は　${a*b/2} × ${h} = ${a*b/2*h}（cm³）`),
    {model:{a,b,h},blanks:['名前','体積']})}
  return null});
/* 円柱にぴったり入る球（標準） */
addVariants('t1_solid','volume',
 d=>{if(d!==1)return null;
  const r=pick([2,3,4,5,6,9]);
  return P(`半径 ${r}cm の球が、円柱の形をした容器にぴったり入っています（球は、円柱の側面と2つの底面にふれています）。（円周率はπ） (1) 球の体積を求めなさい。 (2) 円柱の体積を求めなさい。 (3) 球の体積は、円柱の体積の何倍ですか。`,
   `(1) ${piCoef(4*r*r*r,3)}cm³　(2) ${2*r*r*r}πcm³　(3) ${fr(2,3)}倍`,
   eqLines(`(1) ${fr(4,3)}π × ${r}³ = ${piCoef(4*r*r*r,3)}（cm³）`,`(2) 円柱は、底面の半径が ${r}cm、高さが球の直径 ${2*r}cm だから　π × ${r}² × ${2*r} = ${2*r*r*r}π（cm³）`,`(3) ${piCoef(4*r*r*r,3)} ÷ ${2*r*r*r}π = ${fr(4*r*r*r,3)} × ${fr(1,2*r*r*r)} = ${fr(2,3)}（倍）`),
   {model:{r},blanks:['(1)','(2)','(3)']})});
/* 円錐の体積と高さから底面の半径（標準） */
addVariants('t1_solid','volume',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const r=R(2,9),h=R(2,12);if((r*r*h)%3)continue;const v=r*r*h/3;
   return P(`高さが ${h}cm で、体積が ${v}πcm³ の円錐があります。この円錐の底面の半径を求めなさい。（円周率はπ）`,
    `${r}cm`,
    eqLines(`底面の半径を r cm とすると　${fr(1,3)} × π × r² × ${h} = ${v}π`,`両辺を π でわって、${fr(1,3)} × ${h} = ${h%3?fr(h,3):h/3} だから　${h%3?fr(h,3):(h/3===1?'':h/3)}r² = ${v}`,...(h===3?[]:[`r² = ${v} × ${fr(3,h)} = ${r*r}`]),`r は正の数だから　r = ${r}`),
    {model:{r,h},blanks:['答え']})}
  return null});
/* 直方体の容器を傾ける（発展） */
addVariants('t1_solid','volume',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=R(6,20),b=R(4,15),c=R(6,20),h=R(2,10);if(2*h>=c||(2*a*h)%c)continue;const x=2*a*h/c;if(x>=a)continue;
   return P(`直方体の形をした容器ABCD-EFGHがあり、面EFGHが底面で、辺AE、BF、CG、DHは底面に垂直です。容器の内側の長さは、EF = ${a}cm、FG = ${b}cm、AE = ${c}cm で、この容器に深さ ${h}cm まで水が入っています。辺FGを床につけたまま容器を静かに傾けていったところ、水面が辺BCにちょうど重なりました。水はこぼれていません。このときの水面と辺EFとの交点をPとします。 (1) 容器に入っている水の体積を求めなさい。 (2) 線分FPの長さを求めなさい。`,
    `(1) ${a*b*h}cm³　(2) ${x}cm`,
    eqLines(`(1) ${a} × ${b} × ${h} = ${a*b*h}（cm³）`,`(2) 傾けたあとの水は、△BFP（∠BFP = 90°）を底面とし、高さが FG = ${b}cm の三角柱になる`,`FP = x cm とすると　${fr(1,2)} × x × ${c} × ${b} = ${a*b*h}`,`${c*b/2===Math.round(c*b/2)?c*b/2:fr(c*b,2)}x = ${a*b*h}　　x = ${x}`),
    {model:{a,b,c,h},blanks:['(1)','(2)']})}
  return null});
/* ===== 空間図形：表面積 ===== */
/* 立方体の表面積から1辺と体積（基礎） */
addVariants('t1_solid','surface',
 d=>{if(d!==0)return null;
  const a=R(2,12);
  return P(`表面積が ${6*a*a}cm² の立方体があります。 (1) この立方体の1辺の長さを求めなさい。 (2) この立方体の体積を求めなさい。`,
   `(1) ${a}cm　(2) ${a*a*a}cm³`,
   eqLines(`(1) 立方体の6つの面は合同な正方形だから、1つの面の面積は　${6*a*a} × ${fr(1,6)} = ${a*a}（cm²）`,`${a} × ${a} = ${a*a} だから、1辺の長さは ${a}cm`,`(2) ${a} × ${a} × ${a} = ${a*a*a}（cm³）`),
   {model:{a},blanks:['(1)','(2)']})});
/* 球の表面積から半径と体積（標準） */
addVariants('t1_solid','surface',
 d=>{if(d!==1)return null;
  const r=pick([2,3,4,5,6,7,9]);
  return P(`表面積が ${4*r*r}πcm² の球があります。（円周率はπ） (1) この球の半径を求めなさい。 (2) この球の体積を求めなさい。`,
   `(1) ${r}cm　(2) ${piCoef(4*r*r*r,3)}cm³`,
   eqLines(`(1) 半径を r cm とすると　4πr² = ${4*r*r}π`,`r² = ${r*r}　　r は正の数だから　r = ${r}`,`(2) ${fr(4,3)}π × ${r}³ = ${piCoef(4*r*r*r,3)}（cm³）`),
   {model:{r},blanks:['(1)','(2)']})});
/* 円錐を転がす（発展） */
addVariants('t1_solid','surface',
 d=>{if(d!==2)return null;
  const r=R(2,6),n=R(2,5),l=n*r;
  return P(`母線の長さが ${l}cm の円錐を、平面上で頂点Oを中心として、すべらないように転がしたところ、円錐は底面の円がちょうど ${n} 回転して、はじめて元の位置にもどりました。（円周率はπ） (1) この円錐の底面の半径を求めなさい。 (2) この円錐の表面積を求めなさい。`,
   `(1) ${r}cm　(2) ${r*r+r*l}πcm²`,
   eqLines(`(1) 底面の円周がえがく円は、Oを中心とする半径 ${l}cm の円で、その円周は　2π × ${l} = ${2*l}π（cm）`,`これが底面の円周 ${n} 回分にあたるので、底面の半径を r cm とすると　2πr × ${n} = ${2*l}π`,`${2*n}πr = ${2*l}π　　r = ${2*l} × ${fr(1,2*n)} = ${r}`,`(2) 側面積は　π × ${l} × ${r} = ${r*l}π（cm²）、底面積は　π × ${r}² = ${r*r}π（cm²）`,`表面積は　${r*l}π + ${r*r}π = ${r*r+r*l}π（cm²）`),
   {model:{r,n},blanks:['(1)','(2)']})});
/* 円柱から円柱をくりぬいた立体（発展） */
addVariants('t1_solid','surface',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const R0=R(3,8),r=R(1,R0-1),h=R(3,12);
   const V=(R0*R0-r*r)*h,S=2*R0*h+2*r*h+2*(R0*R0-r*r);
   return P(`底面の半径が ${R0}cm、高さが ${h}cm の円柱から、同じ中心線をもつ底面の半径が ${r}cm、高さが ${h}cm の円柱をくりぬいて、つつの形の立体をつくりました。（円周率はπ） (1) この立体の体積を求めなさい。 (2) この立体の表面積を求めなさい。`,
    `(1) ${V}πcm³　(2) ${S}πcm²`,
    eqLines(`(1) π × ${R0}² × ${h} − π × ${r}² × ${h} = ${R0*R0*h}π − ${r*r*h}π = ${V}π（cm³）`,`(2) 外側の側面積は　${h} × 2π × ${R0} = ${2*R0*h}π（cm²）`,`内側の側面積は　${h} × 2π × ${r} = ${2*r*h}π（cm²）`,`上下の面（ドーナツ形）は　(π × ${R0}² − π × ${r}²) × 2 = ${2*(R0*R0-r*r)}π（cm²）`,`合わせて　${2*R0*h}π + ${2*r*h}π + ${2*(R0*R0-r*r)}π = ${S}π（cm²）`),
    {model:{R0,r,h},blanks:['(1)','(2)']})}
  return null});
/* ===== 空間図形：位置関係 ===== */
/* 角柱・角錐の面・辺・頂点の数（基礎） */
addVariants('t1_solid','position',
 d=>{if(d!==0)return null;
  const n=pick([3,4,5,6,8]);let m=pick([3,4,5,6,8]);if(m===n)m=n===8?6:n+1;
  return P(`次の立体の、面の数、辺の数、頂点の数をそれぞれ答えなさい。 (1) ${KN[n]}角柱 (2) ${KN[m]}角錐`,
   `(1) 面 ${n+2}、辺 ${3*n}、頂点 ${2*n}　(2) 面 ${m+1}、辺 ${2*m}、頂点 ${m+1}`,
   eqLines(`(1) 面：底面2つと側面 ${n} つで　${n} + 2 = ${n+2}`,`辺：上の底面 ${n}、下の底面 ${n}、側面の辺 ${n} で　${n} × 3 = ${3*n}`,`頂点：上の底面 ${n}、下の底面 ${n} で　${n} × 2 = ${2*n}`,`(2) 面：底面1つと側面 ${m} つで　${m} + 1 = ${m+1}`,`辺：底面 ${m}、側面の辺 ${m} で　${m} × 2 = ${2*m}`,`頂点：底面 ${m} と頂点1つで　${m} + 1 = ${m+1}`),
   {model:{n,m},blanks:['(1)','(2)']})});
/* 正多面体の辺の数・頂点の数（標準） */
addVariants('t1_solid','position',
 d=>{if(d!==1)return null;
  const S=[['正六面体',6,'正方形',4,3],['正八面体',8,'正三角形',3,4],['正十二面体',12,'正五角形',5,3],['正二十面体',20,'正三角形',3,5]];
  const [A,B]=shuffle(S).slice(0,2);
  const e=s=>s[1]*s[3]/2,v=s=>s[1]*s[3]/s[4];
  const line=(k,s)=>[`(${k}) ${s[0]}の面は ${s[2]} が ${s[1]} 個で、1つの辺には2つの面が集まり、1つの頂点には ${s[4]} つの面が集まる`,`辺の数は　${s[3]} × ${s[1]} ÷ 2 = ${e(s)}、頂点の数は　${s[3]} × ${s[1]} ÷ ${s[4]} = ${v(s)}`];
  return P(`次の正多面体の、辺の数と頂点の数をそれぞれ求めなさい。 (1) ${A[0]} (2) ${B[0]}`,
   `(1) 辺 ${e(A)}、頂点 ${v(A)}　(2) 辺 ${e(B)}、頂点 ${v(B)}`,
   eqLines(...line(1,A),...line(2,B)),
   {model:{A:A[0],B:B[0]},blanks:['(1)','(2)']})});
/* 直方体での点と平面・辺と平面の距離（標準） */
addVariants('t1_solid','position',
 d=>{if(d!==1)return null;
  let a,b,c;do{a=R(3,10);b=R(3,10);c=R(3,10)}while(a===b||b===c||a===c);
  const p1=pick(['A','B','C','D']),p2=pick([['C','CB'],['D','DA'],['G','GF'],['H','HE']]),e3=pick([['BF','BA'],['CG','CD']]);
  return P(`直方体ABCD-EFGHがあります。面ABCDと面EFGHが向かい合い、AとE、BとF、CとG、DとHがそれぞれ辺で結ばれていて、AB = ${a}cm、AD = ${b}cm、AE = ${c}cm です。次の距離を求めなさい。 (1) 点${p1}と面EFGHとの距離 (2) 点${p2[0]}と面ABFEとの距離 (3) 辺${e3[0]}と面AEHDとの距離`,
   `(1) ${c}cm　(2) ${b}cm　(3) ${a}cm`,
   eqLines(`(1) 辺${p1}${({A:'E',B:'F',C:'G',D:'H'})[p1]}は面EFGHに垂直だから、距離は ${p1}${({A:'E',B:'F',C:'G',D:'H'})[p1]} = AE = ${c}cm`,`(2) 辺${p2[1]}は面ABFEに垂直だから、距離は ${p2[1]} = AD = ${b}cm`,`(3) 辺${e3[0]}は面AEHDに平行で、辺${e3[1]}は面AEHDに垂直だから、距離は ${e3[1]} = AB = ${a}cm`),
   {model:{a,b,c},blanks:['(1)','(2)','(3)']})});
/* ===== 空間図形：回転体 ===== */
/* 直角三角形を回転させた円錐の側面積・表面積（標準） */
addVariants('t1_solid','rotate',
 d=>{if(d!==1)return null;
  const [p,q,s]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]]);const sw=R(0,1);const bc=sw?q:p,ac=sw?p:q;
  return P(`∠C = 90°、AC = ${ac}cm、BC = ${bc}cm、AB = ${s}cm の直角三角形ABCを、辺ACを軸として1回転させてできる立体について、次の問いに答えなさい。（円周率はπ） (1) 側面積を求めなさい。 (2) 表面積を求めなさい。`,
   `(1) ${bc*s}πcm²　(2) ${bc*s+bc*bc}πcm²`,
   eqLines(`できる立体は、底面の半径が BC = ${bc}cm、母線の長さが AB = ${s}cm の円錐`,`(1) 側面積は　π × ${s} × ${bc} = ${bc*s}π（cm²）`,`(2) 底面積は　π × ${bc}² = ${bc*bc}π（cm²）だから　${bc*s}π + ${bc*bc}π = ${bc*s+bc*bc}π（cm²）`),
   {model:{ac,bc,s},blanks:['(1)','(2)']})});
/* 中心角90°のおうぎ形を回転させた半球（標準） */
addVariants('t1_solid','rotate',
 d=>{if(d!==1)return null;
  const r=pick([2,3,4,5,6,9]);
  return P(`半径が ${r}cm、中心角が 90° のおうぎ形OABを、半径OAを軸として1回転させてできる立体について、次の問いに答えなさい。（円周率はπ） (1) 体積を求めなさい。 (2) 表面積を求めなさい。`,
   `(1) ${piCoef(2*r*r*r,3)}cm³　(2) ${3*r*r}πcm²`,
   eqLines(`できる立体は、半径 ${r}cm の球を半分にした半球`,`(1) ${fr(4,3)}π × ${r}³ × ${fr(1,2)} = ${piCoef(2*r*r*r,3)}（cm³）`,`(2) 曲面の部分は　4π × ${r}² × ${fr(1,2)} = ${2*r*r}π（cm²）`,`平らな円の部分は　π × ${r}² = ${r*r}π（cm²）`,`合わせて　${2*r*r}π + ${r*r}π = ${3*r*r}π（cm²）`),
   {model:{r},blanks:['(1)','(2)']})});
/* 2つの長方形を組み合わせた図形の回転体（発展） */
addVariants('t1_solid','rotate',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const a=R(4,7),b=R(2,a-2),p=R(2,5),q=R(2,5);
   const s=4.2;const f=new Fig();const pt=[V(0,0),V(a*s,0),V(a*s,-p*s),V(b*s,-p*s),V(b*s,-(p+q)*s),V(0,-(p+q)*s)];
   f.poly(pt,{w:0.45});f.seg(V(0,3),V(0,-(p+q)*s-5),{w:0.4,dash:'3 1 0.6 1'});f.text(V(-2.2,-(p+q)*s-4),'ℓ',{size:3.4,italic:1});
   f.text(V(a*s/2,3.8),a+'cm',{size:3.2});f.side(pt[1],pt[2],p+'cm',pt[0]);f.text(V(b*s/2,-(p+q)*s-3.2),b+'cm',{size:3.2});f.side(pt[3],pt[4],q+'cm',pt[0]);
   const Vv=a*a*p+b*b*q,S=2*a*a+2*a*p+2*b*q;
   return P(`右の図は、2つの長方形を組み合わせた図形です。この図形を、直線ℓを軸として1回転させてできる立体について、次の問いに答えなさい。（円周率はπ） (1) 体積を求めなさい。 (2) 表面積を求めなさい。`,
    `(1) ${Vv}πcm³　(2) ${S}πcm²`,
    eqLines(`できる立体は、底面の半径 ${a}cm・高さ ${p}cm の円柱の上に、底面の半径 ${b}cm・高さ ${q}cm の円柱をのせた形`,`(1) π × ${a}² × ${p} + π × ${b}² × ${q} = ${a*a*p}π + ${b*b*q}π = ${Vv}π（cm³）`,`(2) 上から見える面を合わせると、下の円柱の底面と同じ半径 ${a}cm の円になるので、上下の面は　π × ${a}² × 2 = ${2*a*a}π（cm²）`,`側面は　${p} × 2π × ${a} + ${q} × 2π × ${b} = ${2*a*p}π + ${2*b*q}π（cm²）`,`合わせて　${2*a*a}π + ${2*a*p}π + ${2*b*q}π = ${S}π（cm²）`),
    {model:{a,b,p,q},blanks:['(1)','(2)'],fig:f.svg()})}
  return null});
/* ===== データの活用 ===== */
/* 中央値から x を求める（標準） */
addVariants('t1_data','rep',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const n=pick([8,10]);const s=Array.from({length:n},()=>R(10,40)).sort((u,v)=>u-v);const k=n/2;/* x は小さい方から k+1 番目 */
   if(s[k-1]===s[k]||s[k]===s[k+1])continue;const x=s[k];const m=(s[k-1]+x)/2;
   const shown=s.map((v,i)=>i===k?'x':v);
   return P(`次のデータは、${n}人の生徒の上体起こしの回数を、少ない順に並べたものです。このデータの中央値が ${m}回のとき、x の値を求めなさい。 ${shown.join('、')}（回）`,
    `x = ${x}`,
    eqLines(`データは ${n} 個だから、中央値は少ない方から ${k} 番目と ${k+1} 番目の値の平均値`,`${k} 番目は ${s[k-1]}、${k+1} 番目は x だから　(${s[k-1]} + x) ÷ 2 = ${m}`,`${s[k-1]} + x = ${2*m}　　x = ${x}`),
    {model:{s,k},blanks:['答え']})}
  return null});
/* 1人分のデータが加わったときの中央値と平均値（標準） */
addVariants('t1_data','rep',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const a=Array.from({length:8},()=>R(3,15));const s8=a.reduce((u,w)=>u+w,0);const c9=range(3,15).filter(w=>(s8+w)%9===0);a.splice(R(0,8),0,pick(c9));const S=a.reduce((u,w)=>u+w,0);const v=pick(range(1,18).filter(w=>(S+w)%10===0));
   const s=a.slice().sort((u,w)=>u-w);const m9=s[4];const s2=[...a,v].sort((u,w)=>u-w);const m10=(s2[4]+s2[5])/2;if(m10===m9)continue;
   const M9=S/9,M10=(S+v)/10;
   return P(`次のデータは、9人の生徒が1か月に図書室で借りた本の冊数です。 ${a.join('、')}（冊） (1) 9人の冊数の平均値と中央値を求めなさい。 (2) この9人に、${v}冊借りた生徒1人を加えた10人の冊数の平均値と中央値を求めなさい。`,
    `(1) 平均値 ${M9}冊、中央値 ${m9}冊　(2) 平均値 ${M10}冊、中央値 ${m10}冊`,
    eqLines(`(1) 合計は ${S} 冊だから、平均値は　${S} ÷ 9 = ${M9}（冊）`,`少ない順：${s.join('、')}　中央値は5番目の ${m9} 冊`,`(2) 合計は ${S} + ${v} = ${S+v}（冊）だから、平均値は　${S+v} ÷ 10 = ${M10}（冊）`,`少ない順：${s2.join('、')}　中央値は5番目と6番目の平均値で　(${s2[4]} + ${s2[5]}) ÷ 2 = ${m10}（冊）`),
    {model:{a,v},blanks:['(1)','(2)']})}
  return null});
/* 平均値と範囲から最小値・最大値を求める（発展） */
addVariants('t1_data','rep',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const k=Array.from({length:4},()=>R(12,30));const lo=Math.min(...k),hi=Math.max(...k);const x=R(5,lo-1),y=R(hi+1,40);const tot=x+y+k.reduce((u,w)=>u+w,0);if(tot%6)continue;const M=tot/6,Rg=y-x;
   const arr=shuffle(['x','y',...k]);if(arr.indexOf('x')>arr.indexOf('y'))continue;const ks=k.reduce((u,w)=>u+w,0);
   return P(`次のデータは、6人の生徒のある日の家庭学習の時間です。x はこのデータの最小値、y は最大値です。このデータの平均値が ${M}分、範囲が ${Rg}分のとき、x、y の値を求めなさい。 ${arr.join('、')}（分）`,
    `x = ${x}、y = ${y}`,
    eqLines(`合計は　${M} × 6 = ${tot}（分）だから　x + y = ${tot} − (${k.join(' + ')}) = ${tot-ks}`,`範囲は 最大値 − 最小値 だから　y − x = ${Rg}`,`和が ${tot-ks}、差が ${Rg} だから　y = (${tot-ks} + ${Rg}) ÷ 2 = ${y}、x = ${tot-ks} − ${y} = ${x}`),
    {model:{k,x,y},blanks:['x','y']})}
  return null});
/* 度数分布表の2つの度数を合計と平均値から求める（発展） */
addVariants('t1_data','table',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const st=pick([0,10,20]),w=10,k=5;const f=Array.from({length:k},()=>R(1,9));const N=f.reduce((u,v)=>u+v,0);if(N!==20&&N!==25&&N!==30)continue;
   const cv=f.map((_,i)=>st+w*i+w/2);const tot=f.reduce((u,v,i)=>u+v*cv[i],0);if((tot*2)%N)continue;const M=tot/N;
   const i=R(1,3),j=i+1;const rest=N-f[i]-f[j];const restS=tot-f[i]*cv[i]-f[j]*cv[j];
   const rows=f.map((v,q)=>`<tr><td>${st+w*q} 以上 ${st+w*(q+1)} 未満</td><td>${cv[q]}</td><td>${q===i?'x':q===j?'y':v}</td></tr>`).join('');
   const s=f[i]+f[j];
   return P(`次の表は、ある${N}人の1日のスマートフォンの使用時間を度数分布表にまとめたもので、2つの階級の度数が x、y になっています。使用時間の平均値が ${M}分のとき、x、y の値を求めなさい。<table class="kt-table"><tr><th>階級（分）</th><th>階級値（分）</th><th>度数（人）</th></tr>${rows}<tr><td>合計</td><td></td><td>${N}</td></tr></table>`,
    `x = ${f[i]}、y = ${f[j]}`,
    eqLines(`人数から　x + y = ${N} − ${rest} = ${s}`,`（階級値 × 度数）の合計は　${M} × ${N} = ${tot} だから　${cv[i]}x + ${cv[j]}y = ${tot} − ${restS} = ${tot-restS}`,`${s} 人がすべて ${cv[i]} 分の階級だとすると　${cv[i]} × ${s} = ${cv[i]*s}`,`実際との差は　${tot-restS} − ${cv[i]*s} = ${tot-restS-cv[i]*s} で、1人を ${cv[j]} 分の階級に移すと ${w} ふえるから　y = ${tot-restS-cv[i]*s} × ${fr(1,w)} = ${f[j]}`,`x = ${s} − ${f[j]} = ${f[i]}`),
    {model:{f,st,i},blanks:['x','y']})}
  return null});
/* 確率の意味についての○×（基礎） */
addVariants('t1_data','relfreq',
 d=>{if(d!==0)return null;
  const pool=[
   ['さいころを6回投げると、1の目は必ず1回出る。','×','6回投げても、1の目が1回も出ないことも、何回も出ることもある。'],
   ['さいころを投げる回数を多くしていくと、1の目が出る相対度数は '+fr(1,6)+' に近づいていく。','○','多数回の実験では、相対度数は確率に近づく。'],
   ['さいころを600回投げると、1の目はちょうど100回出る。','×','100回くらいと考えられるが、ちょうど100回とは限らない。'],
   ['さいころを投げて5回続けて1の目が出たとき、次に1の目が出る確率は '+fr(1,6)+' より小さい。','×','前の結果に関係なく、1の目が出る確率は '+fr(1,6)+' のまま。'],
   ['コインを投げて表が出る確率が '+fr(1,2)+' であるとは、多数回投げると表が出る相対度数が 0.5 に近づくということである。','○','確率は、多数回の実験での相対度数が近づく値。'],
   ['コインを2回投げると、表と裏が必ず1回ずつ出る。','×','2回とも表や、2回とも裏になることもある。'],
   ['画びょうを投げて針が上を向く確率は、多数回投げた実験の相対度数から考えることができる。','○','起こりやすさが同じとはいえないときは、実験の相対度数で確率を考える。'],
   ['画びょうを投げると、針は上を向くか下を向くかの2通りだから、針が上を向く確率は '+fr(1,2)+' である。','×','2通りの起こりやすさが同じとはいえないので、'+fr(1,2)+' とは限らない。'],
   ['確率が 0.7 のことがらは、確率が 0.3 のことがらより起こりやすい。','○','確率の値が大きいほど、起こりやすい。']];
  let ch;do{ch=shuffle(pool.slice()).slice(0,4)}while(!ch.some(c=>c[1]==='○')||!ch.some(c=>c[1]==='×'));
  return P(`確率について、次のことがらが正しいものには○、正しくないものには×を書きなさい。 ${ch.map((c,i)=>`(${i+1}) ${c[0]}`).join(' ')}`,
   ch.map((c,i)=>`(${i+1}) ${c[1]}`).join('　'),
   eqLines(...ch.map((c,i)=>`(${i+1}) ${c[1]}　${c[2]}`)),
   {model:{ch:ch.map(c=>c[0])},blanks:ch.map((_,i)=>`(${i+1})`)})});
/* ===== 連立方程式の文章題 ===== */
/* 過不足（配ると余る・たりない）（標準） */
addVariants('t2_simword','cost',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const a=R(2,6),b=a+R(1,3),x=R(5,20),p=R(1,15);const y=a*x+p,q=b*x-y;if(q<=0)continue;
   return P(`何人かの子どもにあめを配ります。1人に ${a} 個ずつ配ると ${p} 個あまり、1人に ${b} 個ずつ配ると ${q} 個たりません。子どもの人数とあめの個数をそれぞれ求めなさい。`,
    `子ども ${x}人、あめ ${y}個`,
    eqLines(`子どもの人数を x 人、あめの個数を y 個とすると`,`y = ${a}x + ${p}　……①`,`y = ${b}x − ${q}　……②`,`①を②に代入して　${a}x + ${p} = ${b}x − ${q}　　${cf(a-b)}x = ${mn(-(p+q))}　　x = ${x}`,`①に代入して　y = ${a} × ${x} + ${p} = ${y}`),
    {model:{a,b,p,q},blanks:['子ども','あめ']})}
  return null});
/* 2人の所持金のやりとり（標準） */
addVariants('t2_simword','cost',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const k=R(2,4),m=R(1,10)*100,x0=R(5,40)*100;const yAfter=k*(x0-m);const y0=yAfter-m;if(y0<=0||x0-m<=0)continue;const S=x0+y0;
   return P(`AさんとBさんの所持金の合計は ${yen(S)}円です。AさんがBさんに ${yen(m)}円わたすと、Bさんの所持金はAさんの所持金の ${k} 倍になります。AさんとBさんのはじめの所持金をそれぞれ求めなさい。`,
    `Aさん ${yen(x0)}円、Bさん ${yen(y0)}円`,
    eqLines(`はじめの所持金を、Aさん x 円、Bさん y 円とすると`,`x + y = ${S}　……①`,`y + ${m} = ${k}(x − ${m})　より　${k}x − y = ${m+k*m}　……②`,`① + ② より　${k+1}x = ${S+m+k*m}　　x = ${x0}`,`①に代入して　y = ${S} − ${x0} = ${y0}`),
    {model:{S,m,k},blanks:['Aさん','Bさん']})}
  return null});
/* 長いすに座る（発展） */
addVariants('t2_simword','cost',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=R(3,6),b=a+R(1,3),x=R(8,20),p=R(2,15),e=R(1,3);const y=a*x+p;const c=y-b*(x-e-1);if(c<1||c>=b)continue;
   return P(`講堂の長いすに生徒が座ります。長いす1脚に ${a} 人ずつ座ると、${p} 人が座れません。また、長いす1脚に ${b} 人ずつ座ると、最後の1脚には ${c} 人が座り、長いすが ${e} 脚あまります。長いすの数と生徒の人数をそれぞれ求めなさい。`,
    `長いす ${x}脚、生徒 ${y}人`,
    eqLines(`長いすの数を x 脚、生徒の人数を y 人とすると`,`y = ${a}x + ${p}　……①`,`${b} 人ずつ座るとき、${b} 人座る長いすは x − ${e+1}（脚）だから　y = ${b}(x − ${e+1}) + ${c}　……②`,`②を整理して　y = ${b}x − ${b*(e+1)-c}`,`①を代入して　${a}x + ${p} = ${b}x − ${b*(e+1)-c}　　${cf(a-b)}x = ${mn(-(p+b*(e+1)-c))}　　x = ${x}`,`①に代入して　y = ${a} × ${x} + ${p} = ${y}`),
    {model:{a,b,c,p,e},blanks:['長いす','生徒']})}
  return null});
/* 個数を逆にして買ってしまった（発展） */
addVariants('t2_simword','cost',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=R(6,20)*10,b=R(6,20)*10,x=R(2,12),y=R(2,12);if(a===b||x===y)continue;const T=a*x+b*y,T2=b*x+a*y,D=T2-T;
   return P(`1個 ${a} 円のりんごと1個 ${b} 円のももを買う予定で、代金は ${yen(T)}円になるはずでした。ところが、りんごとももの個数を逆にして買ってしまったため、代金は予定より ${yen(Math.abs(D))}円${D>0?'高く':'安く'}なりました。はじめに買う予定だったりんごとももの個数をそれぞれ求めなさい。`,
    `りんご ${x}個、もも ${y}個`,
    eqLines(`予定していたりんごの個数を x 個、ももの個数を y 個とすると`,`${a}x + ${b}y = ${T}　……①`,`${b}x + ${a}y = ${T2}　……②`,`① + ② より　${a+b}x + ${a+b}y = ${T+T2}　　x + y = ${x+y}　……③`,`② − ① より　${mn(b-a)}x ${a-b<0?'−':'+'} ${Math.abs(a-b)}y = ${mn(T2-T)}　　両辺を ${mn(b-a)} でわって　x − y = ${mn(x-y)}　……④`,...simSteps('x','y',[1,1,x+y],[1,-1,x-y],x,y,'③','④')),
    {model:{a,b,x,y},blanks:['りんご','もも']})}
  return null});
/* 速さを変えると遅刻・早く着く（標準） */
addVariants('t2_simword','speed',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const v1=pick([50,60,70,75,80]),v2=pick([90,100,120,150,180]),y=R(10,30),L=R(2,8);const x=v1*(y+L);if(x%v2)continue;const E=y-x/v2;if(E<=0||E%1)continue;
   return P(`Aさんは、家から学校まで歩いて行きます。分速 ${v1}m で歩くと始業時刻に ${L} 分おくれ、分速 ${v2}m で歩くと始業時刻の ${E} 分前に着きます。家から学校までの道のりと、Aさんが家を出てから始業時刻までの時間をそれぞれ求めなさい。`,
    `道のり ${yen(x)}m、時間 ${y}分`,
    eqLines(`家から学校までの道のりを x m、家を出てから始業時刻までの時間を y 分とすると`,`x = ${v1}(y + ${L})　……①`,`x = ${v2}(y − ${E})　……②`,`①、②から　${v1}y + ${v1*L} = ${v2}y − ${v2*E}　　${cf(v1-v2)}y = ${mn(-(v1*L+v2*E))}　　y = ${y}`,`①に代入して　x = ${v1} × ${y+L} = ${x}`),
    {model:{v1,v2,L,E},blanks:['道のり','時間']})}
  return null});
/* 定価で売れた個数と値引きして売れた個数（標準） */
addVariants('t2_simword','percent',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const n=R(30,100),a=R(10,60)*10,r=R(1,4),x=R(5,n-5),y=n-x;const b=a*(10-r)/10;if(b%1)continue;const S=a*x+b*y;
   return P(`ある店で、品物を ${n} 個仕入れ、1個 ${yen(a)}円の定価をつけて売ったところ、何個か売れました。残りを定価の ${r} 割引きで売ったところ、すべて売れて、売り上げの合計は ${yen(S)}円になりました。定価で売れた個数と、値引きして売れた個数をそれぞれ求めなさい。`,
    `定価で売れた個数 ${x}個、値引きして売れた個数 ${y}個`,
    eqLines(`定価で売れた個数を x 個、値引きして売れた個数を y 個とすると`,`値引きした値段は　${a} × (1 − ${fr(r,10)}) = ${b}（円）`,`x + y = ${n}　……①`,`${a}x + ${b}y = ${S}　……②`,`② − ① × ${b} より　${a-b}x = ${S-b*n}　　x = ${x}`,`①に代入して　y = ${n} − ${x} = ${y}`),
    {model:{n,a,r},blanks:['定価','値引き']})}
  return null});
/* 分数の問題（標準） */
addVariants('t2_simword','digits',
 d=>{if(d!==1)return null;
  for(let t=0;t<800;t++){const y=R(5,30),x=R(1,y-1);if(gcd(x,y)!==1)continue;const al=R(1,9),be=R(1,9);
   const g1=gcd(x+al,y),n1=(x+al)/g1,d1=y/g1,g2=gcd(x,y+be),n2=x/g2,d2=(y+be)/g2;
   if(g1===1||g2===1||d1>9||d2>9||n1>=d1)continue;if(d1*n2===n1*d2)continue;
   return P(`ある分数があります。この分数の分子に ${al} を加えると ${fr(n1,d1)} になり、分母に ${be} を加えると ${fr(n2,d2)} になります。もとの分数を求めなさい。`,
    `${fr(x,y)}`,
    eqLines(`もとの分数を <span class="frac"><span class="top">x</span><span class="bottom">y</span></span> とすると`,`<span class="frac"><span class="top">x + ${al}</span><span class="bottom">y</span></span> = ${fr(n1,d1)}　より　${cf(d1)}(x + ${al}) = ${cf(n1)}y　　${cf(d1)}x − ${cf(n1)}y = ${mn(-d1*al)}　……①`,`<span class="frac"><span class="top">x</span><span class="bottom">y + ${be}</span></span> = ${fr(n2,d2)}　より　${cf(d2)}x = ${n2===1?`y + ${be}`:`${n2}(y + ${be})`}　　${cf(d2)}x − ${cf(n2)}y = ${n2*be}　……②`,...simSteps('x','y',[d1,-n1,-d1*al],[d2,-n2,n2*be],x,y)),
    {model:{x,y,al,be},blanks:['答え']})}
  return null});
})();
