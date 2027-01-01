/* --- 定期アップデート173：交わる2つの弦と線分の長さ、円に内接する三角形と中心角 --- */
(function(){
/* 円の中で交わる2つの弦（基礎） */
addVariants('t3_circ','simc',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const a=R(2,9),b=R(2,9),c=R(2,9);if((a*b)%c||c===a||c===b)continue;const x=a*b/c;if(x>12||x===c)continue;
   return P(`円周上に4点A、B、C、Dがあり、線分ACと線分BDが点Pで交わっています。PA = ${a}cm、PC = ${b}cm、PB = ${c}cm のとき、線分PDの長さを求めなさい。`,
    `${x}cm`,
    eqLines(`△ABPと△DCPで、弧BCに対する円周角は等しいので　∠PAB = ∠PDC`,`対頂角は等しいので　∠APB = ∠DPC`,`2組の角がそれぞれ等しいので　△ABP ∽ △DCP`,`対応する辺の比は等しいので　PA : PD = PB : PC`,`${a} : PD = ${c} : ${b}`,`${c} × PD = ${a} × ${b} = ${a*b}`,`PD = ${a*b} × ${fr(1,c)} = ${x}（cm）`),
    {model:{a,b,c},blanks:['答え']})}return null});
/* 円に内接する三角形と中心角（発展） */
addVariants('t3_circ','angle',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const b=R(40,85),c=R(40,85),a=180-b-c;if(a>=90||a<20||b===c)continue;
   return P(`△ABCの3つの頂点は、中心Oの円周上にあります。∠ABC = ${b}°、∠ACB = ${c}° で、点Oは△ABCの内部にあります。次の角の大きさを求めなさい。 (1) ∠AOB (2) ∠OAB (3) ∠OAC`,
    `(1) ${2*c}°　(2) ${90-c}°　(3) ${90-b}°`,
    eqLines(`(1) ∠AOBは、弧ABに対する中心角で、円周角∠ACBの2倍だから　${c}° × 2 = ${2*c}°`,`(2) OA = OB（半径）より、△OABは二等辺三角形だから　∠OAB = (180° − ${2*c}°) ÷ 2 = ${90-c}°`,`(3) 同じように、∠AOC = ${b}° × 2 = ${2*b}°、OA = OC だから　∠OAC = (180° − ${2*b}°) ÷ 2 = ${90-b}°`,`（確かめ　∠OAB + ∠OAC = ${180-b-c}° = ∠BAC）`),
    {model:{b,c},blanks:['(1)','(2)','(3)']})}return null});
})();
