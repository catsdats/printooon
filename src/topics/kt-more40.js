/* --- 定期アップデート37：弧の長さからおうぎ形の中心角・最後の1人だけ少ない配り方・同じ金額を使ったあとの比 --- */
addVariants('t1_plane','sector',
 d=>{if(d!==1)return null;const pT=k=>k===1?'π':k+'π';for(let t=0;t<200;t++){const r=pick([3,4,5,6,8,9,10,12]),a=pick([30,40,45,60,72,80,90,100,120,135,144,150,160,200,216,240,270,300]);const L=2*r*a/360,S=r*r*a/360;if(!Number.isInteger(L)||!Number.isInteger(S))continue;
  const g=gcd(a,360);const fT=fr(a/g,360/g);
  return P(`半径${r}cm、弧の長さが ${pT(L)} cm のおうぎ形があります。このおうぎ形の中心角と面積を求めなさい。（円周率はπ）`,`中心角 ${a}°、面積 ${pT(S)} cm<sup>2</sup>`,
   eqLines(`円周は　2π × ${r} = ${pT(2*r)}（cm）`,`弧の長さは円周の　${pT(L)} ÷ ${pT(2*r)} = ${fT}`,`中心角は　360° × ${fT} = ${a}°`,`面積 ＝ π × ${r}<sup>2</sup> × ${fT} ＝ ${pT(S)}（cm<sup>2</sup>）`))}return null});
addVariants('t1_eqword','share',
 d=>{if(d!==2)return null;for(let t=0;t<200;t++){const a=R(3,6),c=a+R(1,3),x=R(6,15),dd=R(1,c-1);const b=(c-a)*x-c+dd;if(b<2)continue;const thing=pick([['えんぴつ','本'],['みかん','個'],['折り紙','枚'],['クッキー','枚']]);const [it,u]=thing;const tot=a*x+b;
  return P(`何人かの子どもに${it}を配ります。1人に${a}${u}ずつ配ると${b}${u}余ります。また、1人に${c}${u}ずつ配ると、最後の1人だけは${dd}${u}になります。子どもの人数と${it}の数を求めなさい。`,`${x}人、${tot}${u}`,
   eqLines(`子どもの人数を ${X} 人とする。${c}${u}ずつ配るとき、最後の1人をのぞいた (${X} − 1) 人に${c}${u}ずつ配り、最後の1人に${dd}${u}配るので`,`${a}${X} + ${b} = ${c}(${X} − 1) + ${dd}`,`${a}${X} + ${b} = ${c}${X} − ${c-dd}`,`${a-c===-1?'−':'−'+(c-a)}${X} = ${-(b+c-dd)===0?0:'−'+(b+c-dd)}`,`${X} = ${x}`,`${it}の数は　${a} × ${x} + ${b} = ${tot}（${u}）`))}return null});
addVariants('t1_eqword','ratio',
 d=>{if(d!==1)return null;for(let t=0;t<200;t++){const [m,n]=pick([[2,1],[3,1],[3,2],[4,1],[5,2],[5,3],[4,3]]);const k=R(2,9)*100,x=R(3,15)*100;const A=m*k+x,B=n*k+x;if(A>6000)continue;const yen=v=>v.toLocaleString('ja-JP');
  return P(`兄は${yen(A)}円、弟は${yen(B)}円持っています。2人が同じ金額ずつ出して本を買ったところ、兄と弟の残りの金額の比は ${m} : ${n} になりました。1人何円ずつ出しましたか。`,`${yen(x)}円`,
   eqLines(`1人 ${X} 円ずつ出したとすると`,`(${A} − ${X}) : (${B} − ${X}) = ${m} : ${n}`,`${n===1?'':n}(${A} − ${X}) = ${m}(${B} − ${X})`,`${n*A} − ${n===1?'':n}${X} = ${m*B} − ${m}${X}`,`${m-n===1?'':m-n}${X} = ${m*B-n*A<0?'−'+(n*A-m*B):m*B-n*A}`,`${X} = ${x}`))}return null});
