/* --- 定期アップデート66：三角柱の辺と面の位置関係・3辺の中点を結んだ三角形 --- */
addVariants('t1_solid','position',
 d=>{if(d!==2)return null;const qs=shuffle([['辺ADとねじれの位置にある辺','辺BC、辺EF','辺ADと交わる辺（AB、AC、DE、DF）と平行な辺（BE、CF）を除いた残りが、ねじれの位置にある辺'],['面ABCと平行な辺','辺DE、辺EF、辺FD','面ABCと向かい合う面DEF上の辺は、面ABCと交わらない'],['面ABCと垂直な辺','辺AD、辺BE、辺CF','側面が長方形なので、AD、BE、CF は面ABC上の交わる2直線（たとえば AB と AC）に垂直'],['辺BEと平行な面','面ADFC','辺BEをふくまない面のうち、BEと交わらない面']]).slice(0,3);
  return P(`側面がすべて長方形である三角柱ABC-DEFがあります。面ABCと面DEFが向かい合い、AとD、BとE、CとFがそれぞれ辺で結ばれています。次のものをすべて答えなさい。`+qs.map((t,i)=>`<br>(${i+1}) ${t[0]}`).join(''),qs.map((t,i)=>`(${i+1}) ${t[1]}`).join('　'),eqLines(...qs.map((t,i)=>`(${i+1}) ${t[2]}`)),{blanks:qs.map((_,i)=>`(${i+1})`)})});
addVariants('t3_sim','mid',
 d=>{if(d!==1)return null;for(let t=0;t<100;t++){const a=R(6,16),b=R(6,16),c=R(6,16);if(a+b<=c||b+c<=a||c+a<=b||(a+b+c)%2)continue;if(a===b||b===c||c===a)continue;const S=pick([24,36,40,48,60,72,80]);
  return P(`AB = ${a}cm、BC = ${b}cm、CA = ${c}cm の△ABCがあります。辺AB、BC、CAの中点をそれぞれD、E、Fとします。<br>(1) △DEFの周の長さを求めなさい。<br>(2) △ABCの面積が ${S}cm${sup(2)} のとき、△DEFの面積を求めなさい。`,`(1) ${(a+b+c)/2}cm　(2) ${S/4}cm${sup(2)}`,
   eqLines(`(1) 中点連結定理より　DE = ${fr(1,2)}CA = ${c/2}、EF = ${fr(1,2)}AB = ${a/2}、FD = ${fr(1,2)}BC = ${b/2}`,`周の長さは　${c/2} + ${a/2} + ${b/2} = ${(a+b+c)/2}（cm）`,`(2) 3組の辺の比がすべて 1 : 2 なので　△DEF ∽ △ABC で、相似比は 1 : 2`,`面積の比は 1${sup(2)} : 2${sup(2)} = 1 : 4　なので　${S} × ${fr(1,4)} = ${S/4}（cm${sup(2)}）`),{blanks:['(1)','(2)']})}return null});
