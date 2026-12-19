/* --- 定期アップデート133：部屋割りの過不足、記録のまちがいと平均値、立方体を並べた直方体の表面積、体積の比から表面積、外角と内角の比 --- */
(function(){
const dec=x=>String(Math.round(x*10)/10);
/* 部屋割り：空き部屋ができる過不足（標準） */
addVariants('t1_eqword','share',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=R(3,6),b=a+R(1,2),k=R(1,3),r=R(6,15);const e=b*(r-k)-a*r;if(e<2||e>12)continue;const N=a*r+e;
   return P(`林間学校で、生徒を何部屋かに分けて泊めます。1部屋に ${a} 人ずつ入ると ${e} 人が入れません。1部屋に ${b} 人ずつ入ると、だれも使わない部屋がちょうど ${k} 部屋できます。部屋の数と生徒の人数を求めなさい。`,`部屋 ${r} 部屋、生徒 ${N} 人`,
    eqLines(`部屋の数を ${X} 部屋とする`,`${a} 人ずつのとき　生徒は ${a}${X} + ${e}（人）`,`${b} 人ずつのとき　使う部屋は (${X} − ${k}) 部屋なので、生徒は ${b}(${X} − ${k})（人）`,`${a}${X} + ${e} = ${b}(${X} − ${k})`,`${a}${X} + ${e} = ${b}${X} − ${b*k}　−${b-a===1?'':b-a}${X} = −${e+b*k}　${X} = ${r}`,`生徒は　${a} × ${r} + ${e} = ${N}（人）`),{model:{a,b,k,r,e,N}})}return null});
/* 記録のまちがいを直したときの平均値（標準） */
addVariants('t1_data','rep',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const n=pick([5,8,10]),m=R(55,80),a=R(40,95),b=R(40,95);const df=b-a;if(Math.abs(df)<3||(df*10)%n)continue;const S=m*n,S2=S-a+b,ans=S2/n;
   return P(`${n} 人の生徒が100点満点のテストを受け、得点の平均値を求めたところ ${m} 点でした。ところが、そのうち1人の得点を ${a} 点と記録していたのはまちがいで、正しくは ${b} 点でした。正しい平均値を求めなさい。`,`${dec(ans)} 点`,
    eqLines(`まちがった記録での合計　${m} × ${n} = ${S}（点）`,`正しい合計　${S} − ${a} + ${b} = ${S2}（点）`,`正しい平均値　${S2} × ${fr(1,n)} = ${dec(ans)}（点）`),{model:{n,m,a,b}})}return null});
/* 立方体を一列に並べてできる直方体の表面積（標準） */
addVariants('t1_solid','surface',
 d=>{if(d!==1)return null;
  const a=R(1,4),n=R(2,6);const L=a*n,s=2*(a*L+L*a+a*a),sep=6*a*a*n,diff=sep-s;
  return P(`1辺が ${a}cm の立方体を ${n} 個、面どうしをぴったり合わせて一列に並べ、1つの直方体をつくります。<br>(1) できた直方体の表面積を求めなさい。<br>(2) できた直方体の表面積は、${n} 個の立方体の表面積の合計より何cm${sup(2)}小さいですか。`,`(1) ${s}cm${sup(2)}　(2) ${diff}cm${sup(2)}`,
   eqLines(`(1) できた直方体は、縦 ${a}cm、横 ${a} × ${n} = ${L}cm、高さ ${a}cm`,`表面積は　2 × (${a} × ${L} + ${L} × ${a} + ${a} × ${a}) = ${s}（cm${sup(2)}）`,`(2) ${n} 個の立方体の表面積の合計は　${a} × ${a} × 6 × ${n} = ${sep}（cm${sup(2)}）`,`${sep} − ${s} = ${diff}（cm${sup(2)}）`,`合わせた所は ${n-1} か所で、1か所につき2つの面がかくれる：${a} × ${a} × 2 × ${n-1} = ${diff}（cm${sup(2)}）`),{model:{a,n},blanks:['(1)','(2)']})});
/* 相似な立体の体積の比から表面積を求める（発展） */
addVariants('t3_sim','ratio',
 d=>{if(d!==2)return null;
  const [m,n]=pick([[1,2],[1,3],[2,3],[3,4],[2,5],[3,5],[4,5]]),k=R(2,9),S=m*m*k,ans=n*n*k,sh=pick(['三角すい','四角柱','円錐','円柱']);
  return P(`相似な2つの${sh}P、Qがあり、PとQの体積の比は ${m**3} : ${n**3} です。Pの表面積が ${S}cm${sup(2)} のとき、Qの表面積を求めなさい。`,`${ans}cm${sup(2)}`,
   eqLines(`体積の比は　${m**3} : ${n**3} = ${m}${sup(3)} : ${n}${sup(3)}　なので、相似比は ${m} : ${n}`,`表面積の比は相似比の2乗　${m}${sup(2)} : ${n}${sup(2)} = ${m*m} : ${n*n}`,`Qの表面積を ${X}cm${sup(2)} とすると　${S} : ${X} = ${m*m} : ${n*n}`,m===1?`${X} = ${S} × ${n*n} = ${ans}`:`${m*m}${X} = ${S*n*n}　${X} = ${S*n*n} × ${fr(1,m*m)} = ${ans}`),{model:{m,n,k}})});
/* 外角と、となり合わない2つの内角の比（標準） */
addVariants('t2_angle','triangle',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const E=R(20,32)*5,p=R(1,5),q=R(1,5);if(p===q||gcd(p,q)!==1||E%(p+q))continue;const A=E*p/(p+q),B=E*q/(p+q);if(A<15||B<15)continue;
   return P(`△ABCの辺BCを、Cの方へのばした直線上に点Dをとると、∠ACD = ${E}° です。∠A と ∠B の大きさの比が ${p} : ${q} のとき、∠A、∠B、∠ACB の大きさを求めなさい。`,`∠A = ${A}°、∠B = ${B}°、∠ACB = ${180-E}°`,
    eqLines(`三角形の外角は、そのとなり合わない2つの内角の和に等しいので　∠A + ∠B = ${E}°`,`∠A = ${E}° × ${fr(p,p+q)} = ${A}°、∠B = ${E}° × ${fr(q,p+q)} = ${B}°`,`∠ACB = 180° − ${E}° = ${180-E}°`),{model:{E,p,q}})}return null});
})();
