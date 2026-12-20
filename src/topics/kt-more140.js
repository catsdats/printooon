/* --- 定期アップデート139：台形の対角線で分けた三角形、円柱の容器の水を移す、針金の長さと重さ、直角三角形の鋭角の比、針金でつくる長方形 --- */
(function(){
/* 台形の対角線で分けた2つの三角形の面積（標準） */
addVariants('t2_quad','area',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=R(2,10),b=R(a+2,16),h=R(3,12);if(((a+b)*h)%2||(a*h)%2||(b*h)%2)continue;const S=(a+b)*h/2,g=gcd(a,b);
   return P(`AD ∥ BC の台形ABCDで、AD = ${a}cm、BC = ${b}cm、高さは ${h}cm です。<br>(1) 台形ABCDの面積を求めなさい。<br>(2) 対角線BDで分けた △ABD と △BCD の面積をそれぞれ求めなさい。<br>(3) △ABD と △BCD の面積の比を、最も簡単な整数の比で表しなさい。`,`(1) ${S}cm${sup(2)}　(2) △ABD ${a*h/2}cm${sup(2)}、△BCD ${b*h/2}cm${sup(2)}　(3) ${a/g} : ${b/g}`,
    eqLines(`(1) (${a} + ${b}) × ${h} × ${fr(1,2)} = ${S}（cm${sup(2)}）`,`(2) △ABD は底辺 AD = ${a}cm、△BCD は底辺 BC = ${b}cm で、高さはどちらも台形の高さ ${h}cm`,`△ABD = ${a} × ${h} × ${fr(1,2)} = ${a*h/2}（cm${sup(2)}）、△BCD = ${b} × ${h} × ${fr(1,2)} = ${b*h/2}（cm${sup(2)}）`,`(3) 高さが等しいので、面積の比は底辺の比 ${a} : ${b} = ${a/g} : ${b/g}`),{model:{a,b,h},blanks:['(1)','(2)','(3)']})}return null});
/* 円柱の容器の水を別の円柱の容器に移す（標準） */
addVariants('t1_solid','volume',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=R(2,10),b=R(2,10);if(a===b)continue;const h=R(2,20);const h2=a*a*h/(b*b);if(!Number.isInteger(h2)||h2<1||h2>30)continue;
   return P(`底面の半径が ${a}cm の円柱の形をした容器に、深さ ${h}cm まで水が入っています。この水をすべて、底面の半径が ${b}cm の円柱の形をした容器に移すと、水の深さは何cmになりますか。ただし、容器の厚さは考えず、水はこぼれないものとします。`,`${h2}cm`,
    eqLines(`水の体積は　π × ${a}${sup(2)} × ${h} = ${a*a*h}π（cm${sup(3)}）`,`移したあとの水の深さを ${X} cm とすると　π × ${b}${sup(2)} × ${X} = ${a*a*h}π`,`${b*b}${X} = ${a*a*h}　${X} = ${a*a*h} × ${fr(1,b*b)} = ${h2}`),{model:{a,b,h}})}return null});
/* 針金の長さと重さ（比例の利用・標準） */
addVariants('t1_propg','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const L=pick([2,3,4,5,6]),w=R(4,30)*L,k=w/L;const W2=k*R(8,40);if(W2===w)continue;const L2=W2/k;
   return P(`同じ太さの針金があり、この針金 ${L}m の重さをはかったら ${w}g でした。針金の長さ ${X} m のときの重さを ${Y} g とします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) この針金の束の重さをはかったら ${W2}g でした。この束の針金の長さは何mですか。`,`(1) ${Y} = ${k}${X}　(2) ${L2}m`,
    eqLines(`(1) 重さは長さに比例するので　${Y} = ${MI('a')}${X} とおく`,`${w} = ${MI('a')} × ${L}　${MI('a')} = ${w} × ${fr(1,L)} = ${k}　→　${Y} = ${k}${X}`,`(2) ${W2} = ${k}${X}　${X} = ${W2} × ${fr(1,k)} = ${L2}`),{model:{L,w,W2},blanks:['(1)','(2)']})}return null});
/* 直角三角形の2つの鋭角の比（基本） */
addVariants('t2_angle','triangle',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const p=R(1,8),q=R(1,8);if(p>=q||gcd(p,q)!==1||90%(p+q))continue;const A=90*p/(p+q),B=90*q/(p+q);
   return P(`∠C = 90° の直角三角形ABCで、∠A と ∠B の大きさの比は ${p} : ${q} です。∠A と ∠B の大きさをそれぞれ求めなさい。`,`∠A = ${A}°、∠B = ${B}°`,
    eqLines(`三角形の内角の和は 180° なので　∠A + ∠B = 180° − 90° = 90°`,`∠A = 90° × ${fr(p,p+q)} = ${A}°`,`∠B = 90° × ${fr(q,p+q)} = ${B}°`),{model:{p,q}})}return null});
/* 針金でつくる長方形の縦と横（標準） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const p=R(1,6),q=R(2,9);if(p>=q||gcd(p,q)!==1)continue;const k=R(2,8),L=2*(p+q)*k;if(L>120)continue;
   return P(`長さ ${L}cm の針金を全部使って、縦と横の長さの比が ${p} : ${q} の長方形をつくります。<br>(1) 縦と横の長さをそれぞれ求めなさい。<br>(2) この長方形の面積を求めなさい。`,`(1) 縦 ${p*k}cm、横 ${q*k}cm　(2) ${p*q*k*k}cm${sup(2)}`,
    eqLines(`(1) 縦と横の長さの和は　${L} × ${fr(1,2)} = ${(p+q)*k}（cm）`,`縦を ${p===1?'':p}${X} cm、横を ${q===1?'':q}${X} cm とすると　${p===1?'':p}${X} + ${q===1?'':q}${X} = ${(p+q)*k}　${p+q===1?'':p+q}${X} = ${(p+q)*k}　${X} = ${k}`,`縦 ${p} × ${k} = ${p*k}（cm）、横 ${q} × ${k} = ${q*k}（cm）`,`(2) ${p*k} × ${q*k} = ${p*q*k*k}（cm${sup(2)}）`),{model:{p,q,k},blanks:['(1)','(2)']})}return null});
})();
