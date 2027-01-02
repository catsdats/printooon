/* --- 定期アップデート152：平行線と面積の語句、池のまわりを2人が回る、2つの駅から向かい合って走る電車、ピザの大きさと値段、放物線上の2点とy軸上の点までの長さの和の最小 --- */
(function(){
/* 平行線と面積の語句（基礎） */
addVariants('t2_quad','area',
 d=>{if(d!==0)return null;return wordQ([
  ['底辺BCが共通な△ABCと△DBCで、AD ∥ BC ならば、△ABCと△DBCの面積は□。','等しい'],
  ['図形の形を変えて、面積を変えないようにすることを□という。','等積変形'],
  ['三角形の面積は、底辺 × 高さ × □ で求められる。',fS(1,2)],
  ['高さが等しい2つの三角形の面積の比は、□の比に等しい。','底辺'],
  ['平行四辺形は、1本の対角線によって、面積の等しい□つの三角形に分けられる。','2'],
  ['AD ∥ BC の台形ABCDで、△ABCと面積が等しい三角形は、△□である。','DBC'],
  ['平行な2直線の間の距離は、どこで測っても□。','等しい']],4,['平行な2直線の間の距離はどこでも等しいので、底辺が共通で高さの等しい三角形の面積は等しい','三角形の面積 = 底辺 × 高さ × 1/2、高さが同じなら面積の比 = 底辺の比'])});
/* 池のまわりを2人が反対向き・同じ向きに回る（標準） */
addVariants('t2_simword','speed',
 d=>{if(d!==1)return null;
  for(let t=0;t<600;t++){const a=5*R(14,30),b=5*R(10,24);if(a<=b)continue;const s=a+b,df=a-b;const L0=s*df/gcd(s,df);const L=L0*R(1,4);if(L<600||L>3000)continue;const t1=L/s,t2=L/df;if(t2>40)continue;
   return P(`1周 ${L.toLocaleString('ja-JP')}m の池のまわりを、AさんとBさんが同じ地点から同時に出発して、それぞれ一定の速さで歩きます。2人が反対の向きに歩くと ${t1}分後にはじめて出会い、同じ向きに歩くと ${t2}分後にAさんがBさんにはじめて追いつきます。Aさん、Bさんの歩く速さは、それぞれ分速何mですか。`,
    `Aさん 分速${a}m、Bさん 分速${b}m`,
    eqLines(`Aさんの速さを分速 ${X}m、Bさんの速さを分速 ${Y}m とすると`,`反対の向き：2人の歩いた道のりの和が1周になるので　${t1}${X} + ${t1}${Y} = ${L}　より　${X} + ${Y} = ${s}　…①`,`同じ向き：Aさんが1周多く歩いたときに追いつくので　${t2}${X} − ${t2}${Y} = ${L}　より　${X} − ${Y} = ${df}　…②`,`① + ② より　2${X} = ${s+df}　　${X} = ${a}`,`①に代入して　${a} + ${Y} = ${s}　　${Y} = ${b}`),
    {model:{a,b,L,t1,t2},blanks:['Aさん','Bさん']})}return null});
/* 2つの駅から向かい合って走る電車（発展） */
addVariants('t2_linf','use',
 d=>{if(d!==2)return null;
  for(let t=0;t<800;t++){const v1=pick([30,36,40,45,48,54,72,75,90]),v2=pick([30,36,40,45,48,54,72,75,90]),dl=R(3,12),D=R(20,60);if((v2*dl)%60)continue;const c=D+v2*dl/60;if((60*c)%(v1+v2))continue;const x=60*c/(v1+v2);if(x<=dl||x>=60)continue;if((v1*x)%60)continue;const y=v1*x/60;if(y<=0||y>=D)continue;
   return P(`A駅とB駅は ${D}km はなれていて、その間を電車がまっすぐな線路で結んでいます。電車PはA駅を9時ちょうどに出発してB駅へ時速 ${v1}km で、電車QはB駅を9時${dl}分に出発してA駅へ時速 ${v2}km で、それぞれ一定の速さで走ります。9時から ${X}分後に、電車がA駅から ${Y}km の地点にいるとします。<br>(1) 電車Pについて、${Y} を ${X} の式で表しなさい。<br>(2) 電車Qについて、${dl} ≦ ${X} のときの ${Y} を ${X} の式で表しなさい。<br>(3) 2つの電車がすれちがうのは何時何分で、A駅から何kmの地点ですか。`,
    `(1) ${Y} = ${fr(v1,60)}${X}　(2) ${Y} = −${fr(v2,60)}${X} + ${c}　(3) 9時${x}分、A駅から ${y}km の地点`,
    eqLines(`(1) 時速 ${v1}km は分速 ${fr(v1,60)}km なので　${Y} = ${fr(v1,60)}${X}`,`(2) 電車Qは分速 ${fr(v2,60)}km でA駅に近づき、${X} = ${dl} のとき ${Y} = ${D} なので　${Y} = −${fr(v2,60)}(${X} − ${dl}) + ${D} = −${fr(v2,60)}${X} + ${c}`,`(3) ${fr(v1,60)}${X} = −${fr(v2,60)}${X} + ${c}`,`${fr(v1,60)}${X} + ${fr(v2,60)}${X} = ${c}`,...((v1+v2)===60?[`${X} = ${c}`]:[`${fr(v1+v2,60)}${X} = ${c}`,`${X} = ${c} × ${fr(60,v1+v2)} = ${x}`]),`${Y} = ${fr(v1,60)} × ${x} = ${y}　なので、9時${x}分に、A駅から ${y}km の地点ですれちがう`),
    {model:{v1,v2,dl,D,c,x,y},blanks:['(1)','(2)','(3)']})}return null});
/* ピザの大きさと値段（標準） */
addVariants('t3_sim','ratio',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const [m,n]=pick([[4,5],[3,4],[5,6],[2,3]]);const k=pick([5,6,7,8]);const dm=m*k,dn=n*k;const pm=pick([800,900,1000,1200,1400,1500,1600,1800]);if((pm*n*n)%(m*m))continue;const eq=pm*n*n/(m*m);if(eq%10)continue;const pl=eq+pick([-300,-200,-100,100,200,300]);const cheap=pl<eq?'L':'M';
   return P(`あるお店では、同じ厚さのピザを、直径 ${dm}cm のMサイズと、直径 ${dn}cm のLサイズで売っています。2つのピザの形は相似な円と考えます。<br>(1) MサイズとLサイズのピザの面積の比を、もっとも簡単な整数の比で答えなさい。<br>(2) Mサイズの値段は ${pm.toLocaleString('ja-JP')}円です。面積が同じ割合で値段が決まっているとすると、Lサイズの値段は何円になりますか。<br>(3) 実際のLサイズの値段は ${pl.toLocaleString('ja-JP')}円です。面積のわりに安いのは、MサイズとLサイズのどちらですか。`,
    `(1) ${m*m} : ${n*n}　(2) ${eq.toLocaleString('ja-JP')}円　(3) ${cheap}サイズ`,
    eqLines(`(1) 相似比は ${dm} : ${dn} = ${m} : ${n} なので、面積の比は　${m}${sup(2)} : ${n}${sup(2)} = ${m*m} : ${n*n}`,`(2) ${pm} × ${fr(n*n,m*m)} = ${eq}（円）`,`(3) 面積の割合で決めた値段 ${eq}円 より、実際の値段 ${pl}円 の方が${pl<eq?'安い':'高い'}ので、面積のわりに安いのは ${cheap}サイズ`),
    {model:{m,n,k,pm,pl,eq},blanks:['(1)','(2)','(3)']})}return null});
/* 放物線上の2点とy軸上の点までの長さの和の最小（発展） */
addVariants('t3_parab','cross',
 d=>{if(d!==2)return null;
  const [an,ad]=pick([[1,1],[1,2]]);const xs=ad===1?[1,2,3,4]:[2,4,6];const p=shuffle(xs.slice()).slice(0,2).sort((u,v)=>u-v);const [xa,xb]=p;
  const f=x=>an*x*x/ad;const ya=f(xa),yb=f(xb);const m=(yb-ya)/(xb+xa);const n=ya+m*xa;const L2=(xa+xb)**2+(yb-ya)**2;
  if(!Number.isInteger(m)||!Number.isInteger(n))return null;
  const A=ad===1?'':fr(an,ad);
  return P(`関数 ${Y} = ${A}${X}${sup(2)} のグラフ上に、${X} 座標が ${xa} の点Aと、${X} 座標が ${xb} の点Bがあります。${Y} 軸上に点Pをとり、AP + PB の長さが最も短くなるようにします。座標の1目もりを1cmとします。<br>(1) 点Pの座標を求めなさい。<br>(2) AP + PB の長さを求めなさい。`,
   `(1) P(0, ${n})　(2) ${rt(L2)}cm`,
   eqLines(`A(${xa}, ${ya})、B(${xb}, ${yb})。${Y} 軸について点Aと対称な点を A'(−${xa}, ${ya}) とすると、AP = A'P なので　AP + PB = A'P + PB`,`これが最も短くなるのは、A'、P、Bが一直線上にあるとき`,`(1) 直線A'Bの傾きは　(${yb} − ${ya}) ÷ (${xb} − (−${xa})) = ${m}`,`${Y} = ${cf(m)}${X} + ${MI('b')} に A'(−${xa}, ${ya}) を代入して　${ya} = ${mn(-m*xa)} + ${MI('b')}`,`${MI('b')} = ${ya} − ${pn(-m*xa)} = ${n}`,`よって P(0, ${n})`,`(2) AP + PB = A'B = √(${xb+xa}${sup(2)} + ${yb-ya}${sup(2)}) = √${L2} = ${rt(L2)}（cm）`),
   {model:{an,ad,xa,xb,n,L2},blanks:['(1)','(2)']})});
})();
