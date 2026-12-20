/* --- 定期アップデート172：長方形の対角線の性質と方程式、2枚のカードの大きい方の数 --- */
(function(){
/* 長方形の対角線は長さが等しく、それぞれの中点で交わる（標準） */
addVariants('t2_quad','special',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const x=R(2,9),p=R(2,4),q=R(1,6);const OA=x+q,s=p*x-OA;if(s<=0)continue;
   return P(`長方形ABCDの対角線AC、BDの交点をOとします。OA = (x + ${q})cm、OB = (${p}x − ${s})cm のとき、x の値と、対角線ACの長さを求めなさい。`,
    `x = ${x}、AC = ${2*OA}cm`,
    eqLines(`長方形の対角線は長さが等しく、それぞれの中点で交わるので　OA = OB`,`x + ${q} = ${p}x − ${s}　　${p===2?'':p-1}x = ${q+s}　　x = ${x}`,`OA = ${x} + ${q} = ${OA}（cm）だから　AC = 2OA = ${2*OA}（cm）`),
    {model:{x,p,q,s},blanks:['答え']})}return null});
/* 同時に2枚取り出したときの大きい方の数（標準） */
addVariants('t2_prob','cards',
 d=>{if(d!==1)return null;
  const n=R(5,7),k=R(3,n);const all=n*(n-1)/2,y=k-1,g=gcd(y,all);
  const nums=Array.from({length:n},(_,i)=>i+1);
  return P(`${nums.join('、')} の数字を1つずつ書いた${n}枚のカードがあります。このカードをよくきって、同時に2枚取り出すとき、取り出した2枚のうち大きい方の数が ${k} になる確率を求めなさい。`,
   `${fr(y/g,all/g)}`,
   eqLines(`2枚の取り出し方は全部で　${n} × ${n-1} ÷ 2 = ${all}（通り）`,`大きい方の数が ${k} になるのは、${k} と、${k} より小さい数のカードを1枚取り出すときで　${Array.from({length:k-1},(_,i)=>'{'+(i+1)+', '+k+'}').join('、')} の ${y} 通り`,`確率は　${g>1?`<span class="frac"><span class="top">${y}</span><span class="bottom">${all}</span></span> = `:''}${fr(y,all)}`),
   {model:{n,k},blanks:['答え']})});
})();
