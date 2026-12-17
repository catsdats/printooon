/* --- 定期アップデート59：早く着く・遅れる道のり --- */
addVariants('t1_eqword','speed',
 d=>{if(d!==1)return null;let a,b,e,l,x,L;for(let k=0;k<400;k++){a=pick([60,70,75,80,90,100]);b=pick([40,45,50,60,70,75]);e=R(2,8);l=R(2,10);if(b>=a)continue;const t=(e+l)*a*b;if(t%(a-b))continue;x=t/(a-b);if(x%10===0&&x>=600&&x<=3000)break;x=0}if(!x)return null;
  const g=gcd(a,b);L=a*b/g;const p=L/b,q=L/a;const F=(t,u)=>`<span class="frac"><span class="top">${t}</span><span class="bottom">${u}</span></span>`;
  return P(`家から学校まで歩いて行きます。分速${a}mで歩くと始業時刻の${e}分前に着き、分速${b}mで歩くと始業時刻に${l}分遅れます。家から学校までの道のりを求めなさい。`,`${yen(x)}m`,
   eqLines(`家から学校までの道のりを ${X} m とすると、分速${b}mのときにかかる時間は、分速${a}mのときより ${e} + ${l} = ${e+l}（分）長い`,`${F(`<i>x</i>`,b)} − ${F(`<i>x</i>`,a)} = ${e+l}`,`両辺に ${L} をかけて　${p===1?'':p}${X} − ${q===1?'':q}${X} = ${(e+l)*L}`,`${p-q===1?'':p-q}${X} = ${(e+l)*L}`,`${X} = ${x}`))});
