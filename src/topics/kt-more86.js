/* --- 定期アップデート84：上り坂と下り坂の連立方程式 --- */
addVariants('t2_simword','speed',
 d=>{if(d!==2)return null;const hm=M=>{const h=Math.floor(M/60),m=M%60;return (h?h+'時間':'')+(m?m+'分':'')};const fq=(n,dd)=>{const g=gcd(n,dd);return dd/g===1?String(n/g):fr(n/g,dd/g)};
  for(let t=0;t<500;t++){const u=R(2,4),v=R(u+1,6),x=R(2,12),y=R(2,12);if(x===y)continue;const M1=60*x/u+60*y/v,M2=60*x/v+60*y/u;if(!Number.isInteger(M1)||!Number.isInteger(M2)||M1>360||M2>360)continue;
   return P(`A町から峠をこえてB町まで行く道があります。A町から峠までは上り坂、峠からB町までは下り坂です。上り坂は時速${u}km、下り坂は時速${v}kmで歩くと、A町からB町まで行くのに${hm(M1)}かかり、同じ道をB町からA町までもどるのに${hm(M2)}かかりました。A町から峠までの道のりと、峠からB町までの道のりをそれぞれ求めなさい。`,`A町から峠まで ${x}km、峠からB町まで ${y}km`,
    eqLines(`A町から峠までを ${X} km、峠からB町までを ${Y} km とする。帰りは、峠からB町までが上り坂、A町から峠までが下り坂になる`,`${hm(M1)} = ${fq(M1,60)}時間、${hm(M2)} = ${fq(M2,60)}時間`,`行き：${fr(1,u).replace('>1<','>'+X+'<')} + ${fr(1,v).replace('>1<','>'+Y+'<')} = ${fq(M1,60)}`,`帰り：${fr(1,v).replace('>1<','>'+X+'<')} + ${fr(1,u).replace('>1<','>'+Y+'<')} = ${fq(M2,60)}`,`それぞれの両辺に60をかけて`,`${60/u}${X} + ${60/v}${Y} = ${M1} …①`,`${60/v}${X} + ${60/u}${Y} = ${M2} …②`,...simSteps(X,Y,[60/u,60/v,M1],[60/v,60/u,M2],x,y)),{blanks:['A町から峠','峠からB町']})}return null});
