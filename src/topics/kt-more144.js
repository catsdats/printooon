/* --- 定期アップデート143：直角二等辺三角形の中の長方形、面積の比から直線上の点、長方形の紙の折り返し、箱ひげ図の5つの値と人数、動く歩道 --- */
(function(){
const dd=v=>String(Math.round(v*100)/100);const pt=(x,y)=>`(${mn(x)}, ${mn(y)})`;
/* 直角二等辺三角形の斜辺上の点からつくる長方形（標準） */
addVariants('t3_quadword','move',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const a=R(10,20),r1=R(2,Math.floor((a-1)/2));const r2=a-r1;if(r1===r2)continue;const S=r1*r2;
   return P(`∠B = 90°、AB = BC = ${a}cm の直角二等辺三角形ABCがあります。斜辺AC上に点Pをとり、点Pから辺AB、BCにそれぞれ垂線PD、PEをひいて、長方形DBEPをつくります。長方形DBEPの面積が ${S}cm${sup(2)} になるとき、BEの長さを求めなさい。すべて答えなさい。`,`${r1}cm、${r2}cm`,
    eqLines(`BE = ${X} cm とする。PE ∥ AB なので △PEC も直角二等辺三角形になり　PE = EC = ${a} − ${X}（cm）`,`長方形DBEPの面積は　BE × PE = ${X}(${a} − ${X})`,`${X}(${a} − ${X}) = ${S}　${X}${sup(2)} − ${a}${X} + ${S} = 0`,`(${X} − ${r1})(${X} − ${r2}) = 0　${X} = ${r1}、${r2}`,`どちらも 0 ＜ ${X} ＜ ${a} を満たすので、問題に適している`),{model:{a,r1}})}return null});
/* 面積の比から直線上の点を求める（発展） */
addVariants('t2_linf','area',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=R(2,12),b=R(2,12),m=R(1,4),n=R(1,4);if(m===n||gcd(m,n)!==1)continue;if((n*a)%(m+n)||(m*b)%(m+n))continue;const px=n*a/(m+n),py=m*b/(m+n);
   const g=gcd(a,b),sn=b/g,sd=a/g;const sl=sd===1?(sn===1?'':String(sn)):fr(sn,sd);
   return P(`2点 A(${a}, 0)、B(0, ${b}) を通る直線があります。原点をOとします。<br>(1) 直線ABの式を求めなさい。<br>(2) 線分AB上に点Pを、△OAPと△OBPの面積の比が ${m} : ${n} となるようにとります。点Pの座標を求めなさい。`,`(1) ${Y} = −${sl}${X} + ${b}　(2) P${pt(px,py)}`,
    eqLines(`(1) 切片は ${b}、傾きは　(0 − ${b}) ÷ (${a} − 0) = −${sl===''?'1':sl}`,`(2) 点Pの座標を (${MI('p')}, ${MI('q')}) とする`,`△OAP は底辺OA = ${a}、高さ ${MI('q')}　△OBP は底辺OB = ${b}、高さ ${MI('p')}`,`${fr(1,2)} × ${a} × ${MI('q')} : ${fr(1,2)} × ${b} × ${MI('p')} = ${m} : ${n}`,`また、AP : PB = △OAP : △OBP = ${m} : ${n}（高さが共通）なので、点Pは線分ABを ${m} : ${n} に分ける点`,`${MI('p')} = ${a} × ${fr(n,m+n)} = ${px}　${MI('q')} = ${b} × ${fr(m,m+n)} = ${py}`),{model:{a,b,m,n},blanks:['(1)','(2)']})}return null});
/* 長方形の紙を折り返して頂点を辺上に重ねる（発展） */
addVariants('t3_pyth','plane',
 d=>{if(d!==2)return null;
  const [a,f,b]=pick([[6,8,10],[8,6,10],[12,5,13],[4,3,5],[12,9,15],[5,12,13],[15,8,17],[8,15,17],[9,12,15]]);const c=b-f;const num=a*a+c*c,den=2*a;
  const xt=fr(num,den);
  return P(`AB = ${a}cm、AD = ${b}cm の長方形ABCDの紙があります。この紙を、頂点Aを通る線分AEを折り目として折り返したところ、頂点Dが辺BC上の点Fに重なりました。点Eは辺CD上にあります。<br>(1) 線分BFの長さを求めなさい。<br>(2) 線分DEの長さを求めなさい。`,`(1) ${f}cm　(2) ${xt}cm`,
   eqLines(`(1) 折り返したので　AF = AD = ${b}`,`△ABF で三平方の定理より　BF${sup(2)} = ${b}${sup(2)} − ${a}${sup(2)} = ${b*b-a*a}　BF ＞ 0 より　BF = ${f}`,`(2) FC = ${b} − ${f} = ${c}。DE = ${X} cm とすると、折り返したので EF = ${X}、EC = ${a} − ${X}`,`△EFC で三平方の定理より　${X}${sup(2)} = (${a} − ${X})${sup(2)} + ${c}${sup(2)}`,`${X}${sup(2)} = ${a*a} − ${2*a}${X} + ${X}${sup(2)} + ${c*c}　${2*a}${X} = ${num}　${X} = ${xt}`),{model:{a,b},blanks:['(1)','(2)']})});
/* 箱ひげ図の5つの値と人数（発展） */
addVariants('t2_box','read',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const n=pick([27,28,30,31,32,35]),mn=R(15,22),q1=mn+R(3,6),md=q1+R(2,5),q3=md+R(2,5),mx=q3+R(3,7);
   const h=Math.floor(n/2),lowQ=h%2?(h+1)/2:h/2,geMed=n%2?(n+1)/2:n/2;
   const posQ=h%2?`小さい方から ${(h+1)/2} 番目の値`:`小さい方から ${h/2} 番目と ${h/2+1} 番目の値の平均`;
   const posM=n%2?`小さい方から ${(n+1)/2} 番目の値`:`小さい方から ${n/2} 番目と ${n/2+1} 番目の値の平均`;
   return P(`ある学年の生徒 ${n} 人の握力の記録を、箱ひげ図に表すための5つの値にまとめると、次のようになりました。<br>最小値 ${mn}kg、第1四分位数 ${q1}kg、中央値 ${md}kg、第3四分位数 ${q3}kg、最大値 ${mx}kg<br>(1) 四分位範囲を求めなさい。<br>(2) 記録が ${q1}kg 以下の生徒は、少なくとも何人いますか。<br>(3) 記録が ${md}kg 以上の生徒は、少なくとも何人いますか。`,`(1) ${q3-q1}kg　(2) ${lowQ}人　(3) ${geMed}人`,
    eqLines(`(1) 四分位範囲 = 第3四分位数 − 第1四分位数 = ${q3} − ${q1} = ${q3-q1}（kg）`,`(2) 中央値で分けた小さい方の ${h} 人の中央値が第1四分位数なので、第1四分位数は ${posQ}`,`よって、${lowQ} 番目までの ${lowQ} 人は、記録が ${q1}kg 以下`,`(3) 中央値は ${posM}`,`よって、${n%2?(n+1)/2:n/2+1} 番目から ${n} 番目までの ${geMed} 人は、記録が ${md}kg 以上`),{model:{n,mn,q1,md,q3,mx},blanks:['(1)','(2)','(3)']})}return null});
/* 動く歩道（発展） */
addVariants('t2_simword','speed',
 d=>{if(d!==2)return null;
  for(let t=0;t<400;t++){const x10=pick([10,12,14,15,16,18,20]),y10=pick([2,4,5,6,8]);if(x10-y10<4)continue;const L=pick([30,40,48,50,60,72,80,90,96,100,120]);
   if((L*10)%(x10+y10)||(L*10)%(x10-y10))continue;const t1=L*10/(x10+y10),t2=L*10/(x10-y10);if(t2>240||t1<10)continue;const x=x10/10,y=y10/10,s1=(x10+y10)/10,s2=(x10-y10)/10;
   return P(`長さ ${L}m の動く歩道があります。Aさんがこの動く歩道の上を、歩道が進む向きに歩くと、端から端まで ${t1} 秒かかりました。また、歩道が進む向きと反対の向きに歩くと、端から端まで ${t2} 秒かかりました。Aさんの歩く速さと動く歩道の速さは、それぞれ一定であるものとします。Aさんの歩く速さと動く歩道の速さは、それぞれ秒速何mですか。`,`Aさん 秒速${dd(x)}m、動く歩道 秒速${dd(y)}m`,
    eqLines(`Aさんの歩く速さを秒速 ${X} m、動く歩道の速さを秒速 ${Y} m とする`,`進む向きに歩くと速さは (${X} + ${Y})、反対の向きでは (${X} − ${Y}) になるので`,`${t1}(${X} + ${Y}) = ${L}　…①　　${t2}(${X} − ${Y}) = ${L}　…②`,`① より　${X} + ${Y} = ${dd(s1)}　② より　${X} − ${Y} = ${dd(s2)}`,`2式をたして　2${X} = ${dd(s1+s2)}　${X} = ${dd(x)}　　${Y} = ${dd(s1)} − ${dd(x)} = ${dd(y)}`),{model:{x10,y10,L}})}return null});
})();
