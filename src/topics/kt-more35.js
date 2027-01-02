/* --- 定期アップデート32：2直線とx軸で囲まれた三角形の面積・円に内接する三角形の高さ（相似） --- */
addVariants('t2_linf','area',
 d=>{if(d!==1)return null;for(let t=0;t<400;t++){const p=R(-6,2),q=R(p+3,8),x0=R(p+1,q-1),y0=R(2,9);if((y0)%(x0-p)||(y0)%(q-x0))continue;const a=y0/(x0-p),c=-y0/(q-x0),b=-a*p,e=-c*q;if(b===0||e===0)continue;const S=(q-p)*y0/2;
  return P(`2直線 ℓ：y = ${lin(a,b)}、m：y = ${lin(c,e)} があります。2直線ℓ、mとx軸で囲まれた三角形の面積を求めなさい。ただし、座標の1目もりを1cmとします。`,`${S}cm${sup(2)}`,
   eqLines(`ℓ とx軸の交点：0 = ${lin(a,b)}`,...(a===1?[]:[`${cf(a)}<i>x</i> = ${mn(-b)}`]),`<i>x</i> = ${Math.abs(a)===1?mn(p):pn(-b)+' × '+(a<0?'('+fr(1,a)+')':fr(1,a))+' = '+mn(p)}`,`m とx軸の交点：0 = ${lin(c,e)}`,...(c===1?[]:[`${cf(c)}<i>x</i> = ${mn(-e)}`]),`<i>x</i> = ${Math.abs(c)===1?mn(q):pn(-e)+' × '+(c<0?'('+fr(1,c)+')':fr(1,c))+' = '+mn(q)}`,`ℓ と m の交点：`,...meetSteps(a,b,c,e,'<i>x</i>','<i>y</i>','ℓ の式'),`底辺 ${mn(q)} − ${p<0?'('+mn(p)+')':p} = ${q-p}、高さ ${y0} なので　${fr(1,2)} × ${q-p} × ${y0} = ${S}（cm${sup(2)}）`))}return null});
addVariants('t3_circ','simc',
 d=>{if(d!==2)return null;for(let t=0;t<400;t++){const AD=pick([10,12,14,15,16,18,20]),AB=R(4,AD-2),AC=R(4,AD-2);if(AB===AC)continue;const tb=2*Math.asin(AB/AD)*180/Math.PI,tc=2*Math.asin(AC/AD)*180/Math.PI;if(tb<100||tc<100)continue;
  const A=cp(90),B=cp(90+tb),C=cp(90-tc),D=cp(270);const bc=vsub(C,B),u=((A.x-B.x)*bc.x+(A.y-B.y)*bc.y)/(bc.x*bc.x+bc.y*bc.y);if(u<0.15||u>0.85)continue;const H=V(B.x+u*bc.x,B.y+u*bc.y);if(Math.hypot(H.x-D.x,H.y-D.y)<4)continue;
  const f=circBase();f.seg(A,B).seg(A,C).seg(B,C).seg(A,D).seg(C,D).seg(A,H);f.right(H,A,C);f.right(C,A,D);cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');cl(f,D,'D');f.lab(H,'H',A,3.4);
  const ah=fr(AB*AC,AD),ahT=AB*AC%AD?`${fr(AB*AC,AD)}cm`:`${AB*AC/AD}cm`;
  return P(`右の図のように、△ABCの3つの頂点は円周上にあり、線分ADはこの円の直径です。また、点Hは頂点Aから辺BCにひいた垂線と辺BCとの交点です。AB = ${AB}cm、AC = ${AC}cm、AD = ${AD}cm のとき、線分AHの長さを求めなさい。`,ahT,
   eqLines(`△ABH と △ADC で`,`∠AHB = 90°、∠ACD = 90°（直径に対する円周角）より　∠AHB = ∠ACD`,`∠ABH = ∠ADC（弧ACに対する円周角）`,`2組の角がそれぞれ等しいので　△ABH ∽ △ADC`,`AB : AD = AH : AC より　${AB} : ${AD} = AH : ${AC}`,`${AD}AH = ${AB} × ${AC} = ${AB*AC}`,`AH = ${AB*AC} × ${fr(1,AD)} = ${AB*AC%AD?ah:AB*AC/AD}（cm）`),{fig:f.svg()})}return null});
