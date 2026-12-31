/* --- 定期アップデート158：ふりこの長さと周期、二次方程式の解とさいころ、赤玉の個数を求める確率、中点を結んだ三角形の周の長さ--- */
(function(){
const FR=(t,b)=>`<span class="frac"><span class="top">${t}</span><span class="bottom">${b}</span></span>`;
/* ふりこの長さと周期（基礎） */
addVariants('t3_parab','use',
 d=>{if(d!==0)return null;
  const x1=pick([2,4,6]),L1=x1*x1/4;const L2=pick([1,4,9,16]),x2=2*Math.sqrt(L2);
  return P(`ふりこが1往復するのにかかる時間を ${X} 秒、ふりこの長さを ${Y} m とすると、およそ ${Y} = ${fr(1,4)}${X}${sup(2)} という関係があります。<br>(1) 1往復するのに ${x1}秒かかるふりこの長さを求めなさい。<br>(2) 長さが ${L2}m のふりこが1往復するのにかかる時間を求めなさい。`,
   `(1) ${L1}m　(2) ${x2}秒`,
   eqLines(`(1) ${X} = ${x1} を代入して　${Y} = ${fr(1,4)} × ${x1}${sup(2)} = ${L1}`,`(2) ${Y} = ${L2} を代入して　${L2} = ${fr(1,4)}${X}${sup(2)}　　${X}${sup(2)} = ${4*L2}`,`${X} ＞ 0 なので　${X} = ${x2}`),
   {model:{x1,L1,L2,x2},blanks:['(1)','(2)']})});
/* 方程式が決まった解をもつ確率（発展）：中2の範囲なので一次方程式で */
addVariants('t2_prob','dice',
 d=>{if(d!==2)return null;
  const k=pick([2,3]);const H=c=>{const h=[];for(let a=1;a<=6;a++){const b=a*k-c;if(b>=1&&b<=6)h.push([a,b])}return h};const cs=[];for(let c=-5;c<=17;c++)if(H(c).length>=2&&c!==0)cs.push(c);const c=pick(cs),hits=H(c);
  return P(`大小2つのさいころを同時に投げ、大きいさいころの出た目の数を a、小さいさいころの出た目の数を b とします。${X} についての方程式 a${X} − b = ${c<0?'−'+(-c):c} の解が ${X} = ${k} になる確率を求めなさい。`,
   fr(hits.length,36),
   eqLines(`${X} = ${k} を代入すると　${k}a − b = ${c<0?'−'+(-c):c}　より　b = ${k}a ${c<0?'+ '+(-c):'− '+c}`,`これを満たす (a, b) は　${hits.map(h=>`(${h[0]}, ${h[1]})`).join('、')}　の ${hits.length} 通り`,`目の出方は全部で 36 通りなので、求める確率は　${fr(hits.length,36)}`),
   {model:{k,c,hit:hits.length}})});
/* 赤玉の個数を確率から求める（発展） */
addVariants('t2_prob','balls',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const w=pick([1,2,3]),x=R(2,8);const num=x*(x-1),den=(x+w)*(x+w-1);const ok=[];for(let y=2;y<=30;y++)if(y*(y-1)*den===num*(y+w)*(y+w-1))ok.push(y);if(ok.length!==1)continue;
   let QA=den-num,QB=den+num*(2*w-1),QC=num*w*(w-1);{const g=gcd(gcd(QA,QB),QC||QA);QA/=g;QB/=g;QC/=g;}if(QA*x*x-QB*x-QC!==0)continue;
   const QE=`${QA===1?'':QA}${X}${sup(2)} − ${QB===1?'':QB}${X}${QC?' − '+QC:''} = 0`;
   const TT=w===1?`(${X} + 1)${X}`:`(${X} + ${w})(${X} + ${w-1})`;
   return P(`袋の中に、白玉が ${w}個と赤玉が何個か入っています。この袋から同時に2個の玉を取り出すとき、2個とも赤玉である確率は ${fr(num,den)} です。袋の中の赤玉の個数を求めなさい。`,
    `${x}個`,
    eqLines(`赤玉を ${X} 個とすると、玉は全部で (${X} + ${w}) 個`,`2個の取り出し方は全部で　${FR(TT,'2')} 通り、2個とも赤玉の取り出し方は　${FR(`${X}(${X} − 1)`,'2')} 通り`,`確率は　${FR(`${X}(${X} − 1)`,'2')} × ${FR('2',TT)} = ${FR(`${X}(${X} − 1)`,TT)}`,`よって　${FR(`${X}(${X} − 1)`,TT)} = ${fr(num,den)}`,...(()=>{const g0=gcd(num,den),pp=num/g0,qq=den/g0,c1=2*w-1,c0=w*(w-1);const k=v=>v===1?'':v;return [`両辺に ${qq}${TT} をかけて　${k(qq)}${X}(${X} − 1) = ${pp===1?TT:pp+TT}`,`${k(qq)}${X}${sup(2)} − ${k(qq)}${X} = ${k(pp)}${X}${sup(2)} + ${k(pp*c1)}${X}${c0?' + '+pp*c0:''}`,`${k(qq-pp)}${X}${sup(2)} − ${k(qq+pp*c1)}${X}${c0?' − '+pp*c0:''} = 0`+((qq-pp)!==QA?`、両辺を ${(qq-pp)/QA} でわって　${QE}`:'')]})(),`これを解くと　${X} = ${x}、${fr(-QC,QA*x)}　　${X} は 2 以上の整数なので　${X} = ${x}`),
    {model:{w,x,num,den},blanks:['答え']})}return null});
/* 3辺の中点を結んだ三角形の周の長さ（基礎） */
addVariants('t3_sim','mid',
 d=>{if(d!==0)return null;
  for(let t=0;t<100;t++){const a=2*R(3,9),b=2*R(3,9),c=2*R(3,9);if(a+b<=c||b+c<=a||c+a<=b)continue;
   return P(`△ABCで、AB = ${a}cm、BC = ${b}cm、CA = ${c}cm です。辺AB、BC、CAの中点をそれぞれD、E、Fとするとき、△DEFの周の長さを求めなさい。`,
    `${(a+b+c)/2}cm`,
    eqLines(`中点連結定理より　DE = ${fr(1,2)}CA = ${c/2}（cm）、EF = ${fr(1,2)}AB = ${a/2}（cm）、FD = ${fr(1,2)}BC = ${b/2}（cm）`,`△DEFの周の長さは　${c/2} + ${a/2} + ${b/2} = ${(a+b+c)/2}（cm）`,`（△ABCの周の長さ ${a+b+c}cm の半分になっている）`),
    {model:{a,b,c},blanks:['答え']})}return null});
})();
