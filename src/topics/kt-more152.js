/* --- 定期アップデート151：相似比と面積比・体積比の公式、連続する2数の積と和、円に内接する正三角形、直角三角形の斜辺への垂線と相似、正四面体の高さと体積 --- */
(function(){
/* 相似比と、周の長さ・面積・体積の比（基礎・公式） */
addVariants('t3_sim','ratio',
 d=>{if(d!==0)return null;const [m,n]=pick([[1,2],[2,3],[3,4],[2,5],[3,5],[1,3],[4,5]]);const k=R(2,6);
  return P(`相似比が ${m} : ${n} の2つの図形について、次の比や値を答えなさい。<br>(1) 2つの平面図形の周の長さの比<br>(2) 2つの平面図形の面積の比<br>(3) 2つの立体の表面積の比<br>(4) 2つの立体の体積の比<br>(5) 小さい方の平面図形の面積が ${m*m*k}cm${sup(2)} のときの、大きい方の平面図形の面積`,
   `(1) ${m} : ${n}　(2) ${m*m} : ${n*n}　(3) ${m*m} : ${n*n}　(4) ${m*m*m} : ${n*n*n}　(5) ${n*n*k}cm${sup(2)}`,
   eqLines(`相似比が ${MI('m')} : ${MI('n')} のとき、周の長さの比は ${MI('m')} : ${MI('n')}、面積の比（表面積の比）は ${MI('m')}${sup(2)} : ${MI('n')}${sup(2)}、体積の比は ${MI('m')}${sup(3)} : ${MI('n')}${sup(3)}`,`(2)(3) ${m}${sup(2)} : ${n}${sup(2)} = ${m*m} : ${n*n}　(4) ${m}${sup(3)} : ${n}${sup(3)} = ${m*m*m} : ${n*n*n}`,`(5) 大きい方の面積を ${MI('S')}cm${sup(2)} とすると　${m*m*k} : ${MI('S')} = ${m*m} : ${n*n}　${MI('S')} = ${n*n*k}`),
   {model:{m,n,k},blanks:['(1)','(2)','(3)','(4)','(5)']})});
/* 連続する2つの整数の積と和（標準） */
addVariants('t3_quadword','num',
 d=>{if(d!==1)return null;const n=R(6,15);const k=n*n-n-1;
  return P(`連続する2つの正の整数があります。この2つの数の積は、2つの数の和より ${k} 大きくなります。この2つの整数を求めなさい。`,
   `${n}、${n+1}`,
   eqLines(`小さい方の数を ${X} とすると、大きい方の数は ${X} + 1`,`${X}(${X} + 1) = ${X} + (${X} + 1) + ${k}`,`${X}${sup(2)} + ${X} = 2${X} + ${k+1}`,`${X}${sup(2)} − ${X} − ${k+1} = 0`,`(${X} − ${n})(${X} + ${n-1}) = 0　　${X} = ${n}、−${n-1}`,`${X} は正の整数なので ${X} = ${n}。2つの整数は ${n} と ${n+1}`),
   {model:{n,k},blanks:['2つの整数']})});
/* 円に内接する正三角形（標準） */
addVariants('t3_pyth','plane',
 d=>{if(d!==1)return null;const r=pick([2,4,6,8,10]);const A=3*r*r/4;
  return P(`半径 ${r}cm の円Oに、3つの頂点が円周上にある正三角形ABCがあります。<br>(1) 正三角形ABCの1辺の長さを求めなさい。<br>(2) 正三角形ABCの面積を求めなさい。`,
   `(1) ${r}√3cm　(2) ${A}√3cm${sup(2)}`,
   eqLines(`中心Oから辺BCに垂線OMをひくと、Mは辺BCの中点で、∠BOM = 60°`,`△OBMは 30°、60°、90° の直角三角形なので　OM = ${fr(1,2)}OB = ${r/2}（cm）、BM = ${r/2===1?'':r/2}√3（cm）`,`(1) BC = 2BM = ${r}√3（cm）`,`(2) 高さ AM = AO + OM = ${r} + ${r/2} = ${3*r/2}（cm）`,`面積は　${fr(1,2)} × ${r}√3 × ${3*r/2} = ${A}√3（cm${sup(2)}）`),
   {model:{r},blanks:['(1)','(2)']})});
/* 直角三角形の斜辺への垂線と相似（発展） */
addVariants('t3_sim','cond',
 d=>{if(d!==2)return null;const [p,q]=pick([[9,16],[16,9],[4,1],[1,4],[4,9],[9,4],[2,8],[8,2],[3,12],[12,3],[18,32],[32,18]]);const c=p+q;
  const ch=rt(p*q),ac=rt(p*c);
  return P(`∠ACB = 90° の直角三角形ABCで、頂点Cから斜辺ABに垂線CHをひきます。AH = ${p}cm、BH = ${q}cm です。<br>(1) △ACH ∽ △CBH であることを使って、CHの長さを求めなさい。<br>(2) △ACH ∽ △ABC であることを使って、ACの長さを求めなさい。`,
   `(1) ${ch}cm　(2) ${ac}cm`,
   eqLines(`(1) △ACHと△CBHで、∠AHC = ∠CHB = 90°、∠ACH = 90° − ∠BCH = ∠CBH なので △ACH ∽ △CBH`,`AH : CH = CH : BH　より　CH${sup(2)} = AH × BH = ${p} × ${q} = ${p*q}　　CH > 0 より　CH = ${ch}（cm）`,`(2) △ACHと△ABCで、∠A は共通、∠AHC = ∠ACB = 90° なので △ACH ∽ △ABC`,`AH : AC = AC : AB　より　AC${sup(2)} = AH × AB = ${p} × ${c} = ${p*c}　　AC > 0 より　AC = ${ac}（cm）`),
   {model:{p,q},blanks:['(1)','(2)']})});
/* 正四面体の高さと体積（発展） */
addVariants('t3_pyth','space',
 d=>{if(d!==2)return null;const a=pick([3,6,12]);const g=a/3;/* AG = g√3 */const h=g;/* OG = g√6 */const V=[a*a*a,12];/* V = a^3√2/12 */
  const vt=(()=>{const gg=gcd(V[0],V[1]);const nu=V[0]/gg,de=V[1]/gg;return de===1?`${nu}√2`:`${fr(nu,de)}√2`})();
  const base=(()=>{const gg=gcd(a*a,4);const nu=a*a/gg,de=4/gg;return de===1?`${nu}√3`:`${fr(nu,de)}√3`})();
  return P(`1辺が ${a}cm の正四面体OABCがあります。頂点Oから底面ABCに垂線OGをひくと、点Gは正三角形ABCの重心（3本の中線が交わる点）になり、AGは中線の長さの ${fr(2,3)} です。<br>(1) AGの長さを求めなさい。<br>(2) 正四面体の高さOGを求めなさい。<br>(3) 正四面体の体積を求めなさい。`,
   `(1) ${g===1?'':g}√3cm　(2) ${h===1?'':h}√6cm　(3) ${vt}cm${sup(3)}`,
   eqLines(`(1) 正三角形ABCの中線の長さは　${fr(a,2)}√3cm なので　AG = ${fr(a,2)}√3 × ${fr(2,3)} = ${g===1?'':g}√3（cm）`,`(2) △OAGは ∠OGA = 90° の直角三角形なので　OG${sup(2)} = ${a}${sup(2)} − (${g===1?'':g}√3)${sup(2)} = ${a*a} − ${3*g*g} = ${a*a-3*g*g}　　OG = ${h===1?'':h}√6（cm）`,`(3) 底面の正三角形ABCの面積は　${fr(1,2)} × ${a} × ${fr(a,2)}√3 = ${base}（cm${sup(2)}）`,`体積は　${fr(1,3)} × ${base} × ${h===1?'':h}√6 = ${vt}（cm${sup(3)}）`),
   {model:{a},blanks:['(1)','(2)','(3)']})});
})();
