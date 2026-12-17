/* --- 定期アップデート86：平行四辺形の対角線上の点と三角形の面積 --- */
addVariants('t2_quad','area',
 d=>{if(d!==1)return null;for(let t=0;t<200;t++){const m=R(1,4),n=R(1,5);if(m===n||gcd(m,n)!==1)continue;const k=R(2,8),S=2*(m+n)*k;if(S>120)continue;const which=R(0,1);
  const asks=which?[['△ABP',m*k,`△ABDと△ABPは、頂点Aが共通で、底辺がBD、BPの三角形なので、面積の比は BD : BP = ${m+n} : ${m}`,`△ABP = ${S/2} × ${fr(m,m+n)} = ${m*k}`],['△CDP',n*k,`△CBDと△CDPも同じように、頂点Cが共通で、面積の比は BD : PD = ${m+n} : ${n}`,`△CDP = ${S/2} × ${fr(n,m+n)} = ${n*k}`]]
   :[['△APD',n*k,`△ABDと△APDは、頂点Aが共通で、底辺がBD、PDの三角形なので、面積の比は BD : PD = ${m+n} : ${n}`,`△APD = ${S/2} × ${fr(n,m+n)} = ${n*k}`],['△BCP',m*k,`△CBDと△BCPも同じように、頂点Cが共通で、面積の比は BD : BP = ${m+n} : ${m}`,`△BCP = ${S/2} × ${fr(m,m+n)} = ${m*k}`]];
  return P(`面積が${S}cm${sup(2)}の平行四辺形ABCDがあります。対角線BD上に、BP : PD = ${m} : ${n} となる点Pをとります。<br>(1) ${asks[0][0]}の面積を求めなさい。<br>(2) ${asks[1][0]}の面積を求めなさい。`,`(1) ${asks[0][1]}cm${sup(2)}　(2) ${asks[1][1]}cm${sup(2)}`,
   eqLines(`対角線BDは平行四辺形の面積を2等分するので　△ABD = △CBD = ${S} ÷ 2 = ${S/2}（cm${sup(2)}）`,`(1) ${asks[0][2]}`,asks[0][3]+`（cm${sup(2)}）`,`(2) ${asks[1][2]}`,asks[1][3]+`（cm${sup(2)}）`),{blanks:['(1)','(2)']})}return null});
