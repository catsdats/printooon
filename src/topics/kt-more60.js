/* --- 定期アップデート58：平行四辺形の対角線と面積 --- */
addVariants('t2_quad','para',
 d=>{if(d!==2)return null;const [m,n]=pick([[1,2],[2,1],[1,3],[3,1],[2,3],[3,2],[1,4],[3,4]]);const k=R(2,6),S=4*(m+n)*k;const q4=S/4,oec=n*k,dbe=S/2*m/(m+n),ode=m*k;
  return P(`面積が${S}cm${sup(2)}の平行四辺形ABCDがあり、対角線の交点をOとします。辺BC上に、BE : EC = ${m} : ${n} となる点Eをとります。<br>(1) △OECの面積を求めなさい。<br>(2) △ODEの面積を求めなさい。`,`(1) ${oec}cm${sup(2)}　(2) ${ode}cm${sup(2)}`,
   eqLines(`(1) 平行四辺形の対角線はそれぞれの中点で交わるので、△OBCの面積は平行四辺形の ${fr(1,4)} で ${S} × ${fr(1,4)} = ${q4}（cm${sup(2)}）`,`△OECと△OBCは高さが同じなので、面積の比は底辺の比 EC : BC = ${n} : ${m+n}　△OEC = ${q4} × ${fr(n,m+n)} = ${oec}（cm${sup(2)}）`,`(2) △DBEは、底辺BE、高さが平行四辺形の高さと同じなので　${S} × ${fr(1,2)} × ${fr(m,m+n)} = ${dbe}（cm${sup(2)}）`,`Oは対角線BDの中点なので、△ODEは△DBEの半分で　${dbe} ÷ 2 = ${ode}（cm${sup(2)}）`),{blanks:['(1)','(2)']})});
