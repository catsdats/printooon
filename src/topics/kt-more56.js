/* --- 定期アップデート54：台形と中点連結定理・台形を回転させた立体 --- */
addVariants('t3_sim','mid',
 d=>{if(d!==1)return null;const a=2*R(2,7),b=a+2*R(1,5);const h=x=>x/2;
  return P(`AD ∥ BC の台形ABCDで、辺AB、DCの中点をそれぞれM、Nとすると、MN ∥ BC になります。線分MNと対角線AC、BDとの交点をそれぞれP、Qとします。AD = ${a}cm、BC = ${b}cm のとき、次の長さを求めなさい。<br>(1) MN<br>(2) PQ`,`(1) ${(a+b)/2}cm　(2) ${(b-a)/2}cm`,
   eqLines(`△ABCで、Mは辺ABの中点で MP ∥ BC なので、Pは辺ACの中点になり、中点連結定理より MP = ${fr(1,2)}BC = ${h(b)}（cm）`,`△ACDで、Pは辺ACの中点、Nは辺DCの中点なので PN = ${fr(1,2)}AD = ${h(a)}（cm）`,`(1) MN = MP + PN = ${h(b)} + ${h(a)} = ${(a+b)/2}（cm）`,`△ABDで同じように MQ = ${fr(1,2)}AD = ${h(a)}（cm）`,`(2) PQ = MP − MQ = ${h(b)} − ${h(a)} = ${(b-a)/2}（cm）`),{blanks:['(1)','(2)']})});

addVariants('t1_solid','rotate',
 d=>{if(d!==1&&d!==2)return null;const h=R(2,6),a=R(2,8),c=pick([3,6]),b=a+c;const r2=h*h;
  const head=`AD ∥ BC、∠ABC = 90° の台形ABCDがあり、AB = ${h}cm、AD = ${a}cm、BC = ${b}cm です。`;const foot0='点Dから辺BCに垂線DEをひくと、BE = '+a+'cm、EC = '+b+' − '+a+' = '+c+'（cm）、DE = '+h+'cm';
  if(d===1){const Vc=r2*a,Vk=r2*c/3,V=Vc+Vk;
   return P(head+`この台形を、辺BCを軸として1回転させてできる立体の体積を求めなさい。（円周率はπ）`,`${V}π cm${sup(3)}`,
    eqLines(foot0,`できる立体は、底面の半径${h}cm・高さ${a}cmの円柱と、底面の半径${h}cm・高さ${c}cmの円錐を合わせたもの`,`円柱は π × ${h}${sup(2)} × ${a} = ${Vc}π（cm${sup(3)}）`,`円錐は ${fr(1,3)} × π × ${h}${sup(2)} × ${c} = ${Vk}π（cm${sup(3)}）`,`合わせて ${Vc}π + ${Vk}π = ${V}π（cm${sup(3)}）`))}
  const Vc=r2*b,Vk=r2*c/3,V=Vc-Vk;
  return P(head+`この台形を、直線ADを軸として1回転させてできる立体の体積を求めなさい。（円周率はπ）`,`${V}π cm${sup(3)}`,
   eqLines(`直線ADを延ばし、CF ⊥ AD となる点Fをとると、DF = ${c}cm、CF = ${h}cm`,`できる立体は、長方形ABCFが回ってできる円柱（底面の半径${h}cm・高さ${b}cm）から、△DFCが回ってできる円錐（底面の半径${h}cm・高さ${c}cm）をくりぬいた形になる`,`円柱は π × ${h}${sup(2)} × ${b} = ${Vc}π（cm${sup(3)}）`,`円錐は ${fr(1,3)} × π × ${h}${sup(2)} × ${c} = ${Vk}π（cm${sup(3)}）`,`${Vc}π − ${Vk}π = ${V}π（cm${sup(3)}）`))});
