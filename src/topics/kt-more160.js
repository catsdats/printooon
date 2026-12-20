/* --- 定期アップデート159：リボンを決まった比に分ける、平行四辺形の2つの角の二等分線 --- */
(function(){
/* リボンを決まった比に分ける（基礎） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const [a,b]=pick([[2,3],[3,5],[4,5],[3,4],[5,7],[2,5],[1,3]]);const k=R(4,15);const L=(a+b)*k;if(L>150)continue;
   return P(`長さ ${L}cm のリボンを、短い方と長い方の長さの比が ${a} : ${b} になるように2本に切ります。短い方のリボンの長さを求めなさい。`,
    `${a*k}cm`,
    eqLines(`短い方の長さを ${X} cm とすると、長い方は (${L} − ${X}) cm なので`,`${X} : (${L} − ${X}) = ${a} : ${b}`,`${b===1?'':b}${X} = ${a===1?'':a}(${L} − ${X})`,`${b===1?'':b}${X} = ${a*L} − ${a===1?'':a}${X}　　${a+b}${X} = ${a*L}　　${X} = ${a*k}`),
    {model:{a,b,k,L},blanks:['答え']})}return null});
/* 平行四辺形の2つの角の二等分線（発展） */
addVariants('t2_quad','para',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const a=R(3,9),b=R(5,20);if(b===2*a||b<=a)continue;const ef=Math.abs(b-2*a);
   return P(`平行四辺形ABCDで、AB = ${a}cm、AD = ${b}cm です。∠Aの二等分線と辺BCの交点をE、∠Dの二等分線と辺BCの交点をFとします。線分EFの長さを求めなさい。`,
    `${ef}cm`,
    eqLines(`AD // BC より、錯角が等しいので ∠DAE = ∠AEB。∠DAE = ∠BAE なので ∠BAE = ∠AEB`,`よって△ABEは二等辺三角形で　BE = AB = ${a}cm`,`同じように、∠ADF = ∠DFC、∠ADF = ∠CDF より△DCFは二等辺三角形で　CF = DC = AB = ${a}cm`,b>2*a?`BC = AD = ${b}cm なので　EF = BC − BE − CF = ${b} − ${a} − ${a} = ${ef}（cm）`:`BE + CF = ${2*a}cm は BC = ${b}cm より長いので、EとFは入れかわって重なり　EF = BE + CF − BC = ${a} + ${a} − ${b} = ${ef}（cm）`),
    {model:{a,b,ef},blanks:['答え']})}return null});
})();
