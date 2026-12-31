/* --- 定期アップデート46：三角形と比（平行線・計算）、気温と高さの一次関数、データの訂正と四分位数 --- */
addVariants('t3_sim','para',
 d=>{if(d!==0)return null;let a,b,c,e,x,de;for(let t=0;t<200;t++){a=R(2,9);b=R(2,9);c=R(2,12);if(a===b||(b*c)%a)continue;e=b*c/a;x=(a+b)*R(1,3);de=x*a/(a+b);if(e<=20&&x<=24)break;a=0}if(!a)return null;
  return P(`△ABCの辺AB、AC上にそれぞれ点D、Eがあり、DE ∥ BC です。AD = ${a}cm、DB = ${b}cm、AE = ${c}cm、BC = ${x}cm のとき、次の長さを求めなさい。<br>(1) EC　　(2) DE`,`(1) ${e}cm　(2) ${de}cm`,
   eqLines(`(1) DE ∥ BC より AD : DB = AE : EC`,`${a} : ${b} = ${c} : EC、${a} × EC = ${b} × ${c}、EC = ${e}（cm）`,`(2) DE ∥ BC より AD : AB = DE : BC`,`${a} : ${a+b} = DE : ${x}、${a+b} × DE = ${a} × ${x}、DE = ${de}（cm）`),{blanks:['(1)','(2)']})});
addVariants('t2_linf','use',
 d=>{if(d!==1)return null;const T=R(18,32),k=6;const h1=pick([1.5,2,2.5,3,3.5]);const t1=T-k*h1;let v,h2;for(let i=0;i<50;i++){h2=R(2,8)/2;if(h2!==h1)break}v=T-k*h2;
  const s=x=>String(x).replace('-','−');
  return P(`気温は、地上から1km高くなるごとに6℃ずつ下がるものとします。地上の気温が${T}℃のとき、地上からの高さが <i>x</i> km の地点の気温を <i>y</i>℃とします。<br>(1) <i>y</i> を <i>x</i> の式で表しなさい。<br>(2) 地上からの高さが ${h1}km の地点の気温を求めなさい。<br>(3) 気温が ${s(v)}℃ になるのは、地上からの高さが何kmの地点ですか。`,`(1) <i>y</i> = −6<i>x</i> + ${T}　(2) ${s(t1)}℃　(3) ${h2}km`,
   eqLines(`(1) 1km高くなるごとに6℃下がるので変化の割合は −6、<i>x</i> = 0 のとき <i>y</i> = ${T}　よって <i>y</i> = −6<i>x</i> + ${T}`,`(2) <i>y</i> = −6 × ${h1} + ${T} = ${s(t1)}`,(v===0?`(3) 0 = −6<i>x</i> + ${T}、6<i>x</i> = ${T}、<i>x</i> = ${h2}`:`(3) ${s(v)} = −6<i>x</i> + ${T}、6<i>x</i> = ${T} − ${v<0?'('+s(v)+')':v} = ${T-v}、<i>x</i> = ${h2}`)),{blanks:['(1)','(2)','(3)']})});
addVariants('t2_box','quart',
 d=>{if(d!==2)return null;const q=a=>{const s=a.slice().sort((x,y)=>x-y),n=s.length,md=z=>z.length%2?z[(z.length-1)/2]:(z[z.length/2-1]+z[z.length/2])/2,h=Math.floor(n/2);return {s,q1:md(s.slice(0,h)),q2:md(s),q3:md(s.slice(n-h))}};
  for(let t=0;t<300;t++){const base=Array.from({length:11},()=>R(8,30)).sort((x,y)=>x-y);const i=R(0,10),wrong=base[i];const Y=R(5,33);if(Y===wrong)continue;const good=base.slice();good[i]=Y;
   const A=q(base),B=q(good);const rngA=A.s[10]-A.s[0],rngB=B.s[10]-B.s[0],iqA=A.q3-A.q1,iqB=B.q3-B.q1;if(A.q1===B.q1&&A.q2===B.q2&&A.q3===B.q3&&rngA===rngB)continue;
   const ch=[rngA!==rngB?'範囲':'',iqA!==iqB?'四分位範囲':''].filter(Boolean);if(!ch.length&&R(0,2))continue;const f=x=>String(x);
   return P(`次のデータは、11人の生徒の握力の記録（kg）を小さい順に並べたものです。<br>${base.join('、')}<br>あとで、${wrong}kg と記録した1人の記録がまちがいで、正しくは ${Y}kg であることがわかりました。<br>(1) 正しいデータの第1四分位数、中央値、第3四分位数を求めなさい。<br>(2) 範囲と四分位範囲のうち、訂正の前と後で値が変わるものをすべて答えなさい。どちらも変わらないときは「なし」と答えなさい。`,
    `(1) 第1四分位数 ${f(B.q1)}kg、中央値 ${f(B.q2)}kg、第3四分位数 ${f(B.q3)}kg　(2) ${ch.length?ch.join('、'):'なし'}`,
    eqLines(`正しいデータを小さい順に並べると ${B.s.join('、')}`,`中央値は6番目の値で ${B.q2}kg、第1四分位数は小さい方の5個の中央値（3番目）で ${B.q1}kg、第3四分位数は大きい方の5個の中央値（9番目）で ${B.q3}kg`,`範囲：訂正前 ${A.s[10]} − ${A.s[0]} = ${rngA}、訂正後 ${B.s[10]} − ${B.s[0]} = ${rngB}`,`四分位範囲：訂正前 ${A.q3} − ${A.q1} = ${iqA}、訂正後 ${B.q3} − ${B.q1} = ${iqB}`),{blanks:['(1)','(2)']})}
  return null});
