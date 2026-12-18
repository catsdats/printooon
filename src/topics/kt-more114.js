/* --- 定期アップデート113：AB ∥ EF ∥ DC で、対角線の交点を通る平行線の長さ --- */
addVariants('t3_sim','para',
 d=>{for(let t=0;t<200;t++){const a=R(2,24),b=R(2,24);if(a===b||Math.max(a,b)>3*Math.min(a,b))continue;const g=gcd(a,b);if(d===0&&(g===1||a>16||b>16))continue;
   if(d>0&&(a+b)/gcd(a*b,a+b)>(d===1?3:1))continue;const L=(a+b)/g*R(1,4);if(d===2&&(L>30||L<6||L===a+b))continue;
   const s=30/Math.max(a,b),w=40;const A=V(0,-a*s),B=V(0,0),C=V(w,0),D=V(w,-b*s),E=V(w*a/(a+b),-a*b*s/(a+b)),F=V(w*a/(a+b),0);
   const f=new Fig();f.seg(A,B);f.seg(B,C);f.seg(C,D);f.seg(A,C);f.seg(B,D);f.seg(E,F);const cen=[A,B,C,D];
   f.lab(A,'A',cen);f.lab(B,'B',cen);f.lab(C,'C',cen);f.lab(D,'D',cen);f.lab(E,'E',V(E.x,E.y+5));f.lab(F,'F',V(F.x,F.y-5));
   const head=`右の図で、AB ∥ EF ∥ DC です。点Eは線分ACとBDの交点、点Fは線分BC上の点です。`;
   const s1=`AB ∥ DC より、△ABE ∽ △CDE（2組の角がそれぞれ等しい）なので　BE : ED = AB : DC = ${a} : ${b}`;
   if(d===0)return P(head+`AB = ${a}cm、DC = ${b}cm のとき、BE : ED を最も簡単な整数の比で表しなさい。`,`${a/g} : ${b/g}`,eqLines(s1+(g>1?` = ${a/g} : ${b/g}`:'')),{fig:f.svg()});
   const ef=fr(a*b,a+b);
   const s2=`△BDCで EF ∥ DC より　EF : DC = BE : BD = ${a} : ${a+b}`,s3=`${a+b} × EF = ${b} × ${a}、EF = ${ef}（cm）`;
   if(d===1)return P(head+`AB = ${a}cm、DC = ${b}cm のとき、EFの長さを求めなさい。`,`${ef}cm`,eqLines(s1,s2,`EF : ${b} = ${a} : ${a+b}`,s3),{fig:f.svg()});
   const bf=fr(L*a,a+b);if(!Number.isInteger(L*a/(a+b)))continue;
   return P(head+`AB = ${a}cm、DC = ${b}cm、BC = ${L}cm のとき、次の長さを求めなさい。<br>(1) EF　　(2) BF`,`(1) ${ef}cm　(2) ${bf}cm`,
    eqLines(s1,`(1) `+s2,`EF : ${b} = ${a} : ${a+b}　`+s3,`(2) △BDCで EF ∥ DC より　BF : BC = BE : BD = ${a} : ${a+b}`,`BF : ${L} = ${a} : ${a+b}、${a+b} × BF = ${a} × ${L}、BF = ${bf}（cm）`),{fig:f.svg(),blanks:['(1)','(2)']})}return null});
