/* --- 定期アップデート94：中点連結定理を2回使う（辺を3等分する点） --- */
addVariants('t3_sim','mid',
 d=>{if(d!==2)return null;const kind=R(0,1);
  if(kind===0){const a=pick([4,6,8,10,12,14]);
   return P(`△ABCで、辺ABの中点をDとし、辺AC上に AE = EF = FC となるように点E、Fをとります。線分BFと線分CDの交点をGとします。DE = ${a}cm のとき、次の長さを求めなさい。<br>(1) BF　(2) BG`,`(1) ${2*a}cm　(2) ${3*a/2}cm`,
    eqLines(`(1) △ABFで、点D、Eはそれぞれ辺AB、AFの中点なので、中点連結定理より　DE ∥ BF、DE = ${fr(1,2)}BF`,`BF = 2DE = 2 × ${a} = ${2*a}（cm）`,`(2) △CDEで、点Fは辺CEの中点で、GF ∥ DE なので、点Gは辺CDの中点`,`中点連結定理より　GF = ${fr(1,2)}DE = ${fr(1,2)} × ${a} = ${a/2}（cm）`,`BG = BF − GF = ${2*a} − ${a/2} = ${3*a/2}（cm）`),{blanks:['(1)','(2)']})}
  const g=pick([2,3,4,5,6]);const bf=4*g;
  return P(`△ABCで、辺ABの中点をDとし、辺AC上に AE = EF = FC となるように点E、Fをとります。線分BFと線分CDの交点をGとします。BF = ${bf}cm のとき、次の問いに答えなさい。<br>(1) GFの長さを求めなさい。<br>(2) BG : GF を、最も簡単な整数の比で表しなさい。`,`(1) ${g}cm　(2) 3 : 1`,
   eqLines(`(1) △ABFで、点D、Eはそれぞれ辺AB、AFの中点なので、中点連結定理より　DE ∥ BF、DE = ${fr(1,2)}BF = ${2*g}（cm）`,`△CDEで、点Fは辺CEの中点で、GF ∥ DE なので、点Gは辺CDの中点`,`中点連結定理より　GF = ${fr(1,2)}DE = ${g}（cm）`,`(2) BG = BF − GF = ${bf} − ${g} = ${3*g}（cm）`,`BG : GF = ${3*g} : ${g} = 3 : 1`),{blanks:['(1)','(2)']})});
