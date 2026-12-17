/* --- 定期アップデート52：(x + a)² = b の形の文章題・等脚台形の高さと面積 --- */
addVariants('t3_quadword','num',
 d=>{if(d!==0)return null;for(let t=0;t<100;t++){const a=pick([-5,-4,-3,-2,2,3,4,5,6]),r=R(3,9);const x1=r-a,x2=-r-a;if(x1===0||x2===0)continue;const B=r*r;const nm=v=>v<0?'−'+(-v):String(v);
  const op=a>0?`${a}を加えて`:`${-a}をひいて`;
  return P(`ある数${a>0?'に':'から'}${op}2乗すると${B}になります。ある数をすべて求めなさい。`,`${nm(Math.max(x1,x2))}、${nm(Math.min(x1,x2))}`,
   eqLines(`ある数を ${X} とすると　(${X} ${a>0?'+ '+a:'− '+(-a)})${sup(2)} = ${B}`,`${X} ${a>0?'+ '+a:'− '+(-a)} = ±${r}`,`${X} ${a>0?'+ '+a:'− '+(-a)} = ${r} より ${X} = ${nm(x1)}、${X} ${a>0?'+ '+a:'− '+(-a)} = −${r} より ${X} = ${nm(x2)}`,`「ある数」は負の数でもよいので、どちらも答えになる。`),{blanks:['ある数']})}return null});

addVariants('t3_pyth','side',
 d=>{if(d!==1)return null;const T=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[7,24,25]];for(let t=0;t<100;t++){const [p,h,c]=pick(T);const sw=R(0,1);const e=sw?h:p,H=sw?p:h;const a=R(2,12),b=a+2*e;const S=(a+b)*H/2;if(!Number.isInteger(S))continue;
  return P(`AD ∥ BC、AB = DC の台形ABCDで、AD = ${a}cm、BC = ${b}cm、AB = ${c}cm です。<br>(1) 台形ABCDの高さを求めなさい。<br>(2) 台形ABCDの面積を求めなさい。`,`(1) ${H}cm　(2) ${S}cm${sup(2)}`,
   eqLines(`(1) 頂点A、Dから辺BCに垂線AH、DIをひくと、HI = AD = ${a} なので　BH = (${b} − ${a}) ÷ 2 = ${e}`,`△ABHで三平方の定理より　AH${sup(2)} = ${c}${sup(2)} − ${e}${sup(2)} = ${c*c-e*e}、AH = ${H}`,`(2) ${fr(1,2)} × (${a} + ${b}) × ${H} = ${S}`),{blanks:['(1)','(2)']})}return null});
