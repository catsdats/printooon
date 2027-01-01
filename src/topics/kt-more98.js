/* --- 定期アップデート97：円に内接する三角形の角の二等分線と円の交点（相似） --- */
addVariants('t3_circ','simc',
 d=>{if(d<1)return null;for(let t=0;t<400;t++){const b=R(4,12),c=R(4,12);if(b===c)continue;const e=R(Math.ceil((b+c)/2)+1,b+c);
  if((b*c)%e||e===b||e===c)continue;const cosh=(b+c)/(2*e);if(cosh>=1)continue;const A=2*Math.acos(cosh)*180/Math.PI;if(A<55||A>110)continue;
  const a=Math.sqrt(b*b+c*c-2*b*c*Math.cos(A*Math.PI/180));const B=Math.acos((a*a+c*c-b*b)/(2*a*c))*180/Math.PI,C=180-A-B;if(B<28||C<28)continue;
  const pA=cp(90),pB=cp(90+2*C),pC=cp(90-2*B),pE=cp(90+2*C+A);
  const k=c/(b+c),pD=V(pB.x+k*(pC.x-pB.x),pB.y+k*(pC.y-pB.y));
  const f=circBase();f.seg(pA,pB).seg(pA,pC).seg(pB,pC).seg(pA,pE).seg(pE,pC);cl(f,pA,'A');cl(f,pB,'B');cl(f,pC,'C');cl(f,pE,'E');f.lab(pD,'D',pA,3.4);
  const ad=b*c%e?fr(b*c,e):String(b*c/e);const den=e,num=e*e-b*c,de=num%den?fr(num,den):String(num/den);
  const ask=d===1?'線分AD':'線分DE',ans=(d===1?ad:de)+'cm';
  const lines=[`△ABD と △AEC で`,`仮定より　∠BAD = ∠EAC`,`弧ACに対する円周角は等しいので　∠ABD = ∠AEC`,`2組の角がそれぞれ等しいので　△ABD ∽ △AEC`,`AB : AE = AD : AC より　${c} : ${e} = AD : ${b}`,`${e}AD = ${c} × ${b} = ${b*c}`,`AD = ${b*c} × ${fr(1,e)} = ${ad}（cm）`];
  if(d===2)lines.push(`DE = AE − AD = ${e} − ${ad} = ${de}（cm）`);
  return P(`右の図のように、△ABCの3つの頂点は円周上にあります。∠BACの二等分線と辺BCとの交点をD、円との交点のうち点Aと異なる点をEとし、点Eと点Cを結びます。AB = ${c}cm、AC = ${b}cm、AE = ${e}cm のとき、${ask}の長さを求めなさい。`,ans,eqLines(...lines),{fig:f.svg()})}return null});
