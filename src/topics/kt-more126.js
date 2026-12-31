/* --- 定期アップデート125：変化の割合の公式、球の相似、入館料の割引（連立）、売れ残りと利益、円錐の高さと体積、2つの袋の玉・3けたの整数の確率、2組を合わせた中央値 --- */
(function(){
const cfF=(n,d)=>d===1?cf(n):fr(n,d);
const aT=(n,d)=>fr(n,d),pf=(n,d)=>n*d<0?'('+fr(n,d)+')':fr(n,d);
const yen=n=>n.toLocaleString('en-US');
/* y = ax² の変化の割合の公式 a(p + q)（基礎・公式） */
addVariants('t3_parab','range',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const [n,dn]=pick([[1,1],[2,1],[3,1],[-1,1],[-2,1],[-3,1],[1,2],[-1,2],[1,3],[3,2]]);const p=R(-4,4),q=R(-3,5);if(p>=q||p+q===0)continue;
   const C=cfF(n,dn),s=p+q,rate=fr(n*s,dn);
   return P(`関数 ${Y} = ${MI('a')}${X}${sup(2)} で、${X} の値が ${MI('p')} から ${MI('q')} まで増加するときの変化の割合は　${MI('a')}(${MI('p')} + ${MI('q')})　で求められます。この式を使って、関数 ${Y} = ${C}${X}${sup(2)} について、${X} の値が ${mn(p)} から ${mn(q)} まで増加するときの変化の割合を求めなさい。`,rate,
    eqLines(`${MI('a')} = ${aT(n,dn)}、${MI('p')} = ${mn(p)}、${MI('q')} = ${mn(q)} なので`,`変化の割合 = ${aT(n,dn)} × (${mn(p)} + ${pn(q)}) = ${aT(n,dn)} × ${pn(s)} = ${rate}`,`（確かめ）${Y} の増加量 ÷ ${X} の増加量 = (${fr(n*q*q,dn)} − ${pf(n*p*p,dn)}) ÷ (${mn(q)} − ${pn(p)}) = ${fr(n*(q*q-p*p),dn)} × ${fr(1,q-p)} = ${rate}`),{model:{n,dn,p,q}})}return null});
/* 球の相似：相似比・表面積の比・体積の比（基礎・公式） */
addVariants('t3_sim','ratio',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const r1=R(2,9),r2=R(2,9);if(r1===r2)continue;const g=gcd(r1,r2),a=r1/g,b=r2/g;if(a*a*a>400||b*b*b>800)continue;
   return P(`半径が ${r1}cm の球Aと、半径が ${r2}cm の球Bがあります。<br>(1) 球Aと球Bの相似比を求めなさい。<br>(2) 球Aと球Bの表面積の比を求めなさい。<br>(3) 球Aと球Bの体積の比を求めなさい。`,`(1) ${a} : ${b}　(2) ${a*a} : ${b*b}　(3) ${a*a*a} : ${b*b*b}`,
    eqLines(`(1) 球はどれも相似で、相似比は半径の比になる　${r1} : ${r2} = ${a} : ${b}`,`(2) 表面積の比は相似比の2乗　${a}${sup(2)} : ${b}${sup(2)} = ${a*a} : ${b*b}`,`(3) 体積の比は相似比の3乗　${a}${sup(3)} : ${b}${sup(3)} = ${a*a*a} : ${b*b*b}`),{model:{r1,r2},blanks:['(1)','(2)','(3)']})}return null});
/* 入館料の割引（連立方程式）（標準） */
addVariants('t2_simword','percent',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const x=R(6,15)*100,y=R(3,x/100-1)*100,a=R(3,12),b=R(3,15),c=R(3,12),dd=R(3,15),p=pick([10,20,30]),q=pick([10,20,30,40,50]);if(p===q)continue;
   const xa=x*(100-p)/100,ya=y*(100-q)/100,S=a*x+b*y,T=c*xa+dd*ya;const ca=c*(100-p),da=dd*(100-q);if(a*da-b*ca===0)continue;
   const k1=c*(100-p)/100,k2=dd*(100-q)/100;const ten=Number.isInteger(k1)&&Number.isInteger(k2)?1:10;
   return P(`ある博物館の入館料は、大人と子どもで料金がちがいます。昨日は大人 ${a} 人、子ども ${b} 人が入館し、入館料の合計は ${yen(S)} 円でした。今日は割引の日で、大人は ${p}%引き、子どもは ${q}%引きの料金になり、大人 ${c} 人、子ども ${dd} 人が入館して、入館料の合計は ${yen(T)} 円でした。割引のない日の大人1人と子ども1人の入館料を、それぞれ求めなさい。`,`大人 ${yen(x)}円、子ども ${yen(y)}円`,
    eqLines(`割引のない日の大人1人の入館料を ${X} 円、子ども1人の入館料を ${Y} 円とする`,`${a}${X} + ${b}${Y} = ${S}　…①`,`今日の大人の入館料は ${X} × ${(100-p)/100} 円、子どもは ${Y} × ${(100-q)/100} 円なので`,`${k1}${X} + ${k2}${Y} = ${T}　…②`,...(ten>1?[`②の両辺を10倍して　${k1*10}${X} + ${k2*10}${Y} = ${T*10}　…③`]:[]),...simSteps(X,Y,[a,b,S],ten>1?[Math.round(k1*10),Math.round(k2*10),Math.round(T*10)]:[k1,k2,T],x,y,'①',ten>1?'③':'②'),`（確かめ）${a} × ${x} + ${b} × ${y} = ${S}、${k1} × ${x} + ${k2} × ${y} = ${T}`),{model:{x,y,a,b,c,dd,p,q,S,T}})}return null});
/* 売れ残りと利益（1次方程式）（発展） */
addVariants('t1_eqword','cost',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const a=R(6,30)*10,b=R(a/10+2,a/10*2+5)*10,k=R(1,4),n=R(3,30)*10;const sold=n*(10-k)/10,D=b*sold-a*n;if(D<=0)continue;
   const c=b*(10-k)/10-a;if(!Number.isInteger(c)||c<=0)continue;
   return P(`ある店で、品物を1個 ${a} 円で何個か仕入れ、1個 ${b} 円で売りました。仕入れた個数の ${k} 割が売れ残りましたが、利益は ${yen(D)} 円でした。仕入れた品物の個数を求めなさい。`,`${n}個`,
    eqLines(`仕入れた個数を ${X} 個とすると、売れたのは仕入れた個数の ${10-k} 割なので　${fr(10-k,10)}${X} 個`,`利益 = 売れた分の代金 − 仕入れの代金`,`${b} × ${fr(10-k,10)}${X} − ${a}${X} = ${D}`,`${b*(10-k)/10}${X} − ${a}${X} = ${D}`,...(c===1?[`${X} = ${D}`]:[`${c}${X} = ${D}`,`${X} = ${D} × ${fr(1,c)} = ${n}`]),`${n} 個は問題に合っている`),{model:{a,b,k,n,D}})}return null});
/* 円錐の高さと体積（三平方の定理）（標準） */
addVariants('t3_pyth','space',
 d=>{if(d!==1)return null;
  const [r,l,h]=pick([[3,5,4],[4,5,3],[5,13,12],[6,10,8],[8,10,6],[8,17,15],[9,15,12],[12,15,9],[7,25,24],[12,13,5]]);
  const Vn=r*r*h;const Vt=Vn%3?`${fr(Vn,3)}π`:`${Vn/3}π`;
  return P(`底面の半径が ${r}cm、母線の長さが ${l}cm の円錐があります。<br>(1) この円錐の高さを求めなさい。<br>(2) この円錐の体積を求めなさい。`,`(1) ${h}cm　(2) ${Vt} cm${sup(3)}`,
   eqLines(`(1) 円錐の頂点と底面の円の中心を結ぶ線分（高さ）、底面の半径、母線で直角三角形ができる`,`高さを ${MI('h')} cm とすると　${MI('h')}${sup(2)} + ${r}${sup(2)} = ${l}${sup(2)}`,`${MI('h')}${sup(2)} = ${l*l} − ${r*r} = ${h*h}　${MI('h')} ＞ 0 より　${MI('h')} = ${h}`,`(2) 体積 = ${fr(1,3)} × 底面積 × 高さ = ${fr(1,3)} × π × ${r}${sup(2)} × ${h} = ${Vt}（cm${sup(3)}）`),{model:{r,l,h},blanks:['(1)','(2)']})});
/* 2つの袋から1個ずつ：色がちがう確率（標準） */
addVariants('t2_prob','balls',
 d=>{if(d!==1)return null;
  const a=R(1,4),b=R(1,4),c=R(1,4),e=R(1,4);const N=(a+b)*(c+e),y=a*e+b*c;
  return P(`袋Aには赤玉 ${a} 個と白玉 ${b} 個、袋Bには赤玉 ${c} 個と白玉 ${e} 個が入っています。袋A、袋Bから玉を1個ずつ取り出すとき、取り出した2個の玉の色がちがう確率を求めなさい。`,fr(y,N),
   eqLines(`取り出し方は全部で　${a+b} × ${c+e} = ${N}（通り）`,`色がちがうのは「Aが赤、Bが白」か「Aが白、Bが赤」のとき`,`Aが赤、Bが白　${a} × ${e} = ${a*e}（通り）`,`Aが白、Bが赤　${b} × ${c} = ${b*c}（通り）`,`求める確率は　${a*e+b*c}/${N}${gcd(y,N)>1?' = '+fr(y,N):''}`),{model:{a,b,c,e}})});
/* 3枚のカードでつくる3けたの整数が3の倍数になる確率（発展） */
addVariants('t2_prob','cards',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const cs=shuffle(range(1,9)).slice(0,4).sort((x,y)=>x-y);const sets=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++){if((cs[i]+cs[j]+cs[k])%3===0)sets.push([cs[i],cs[j],cs[k]])}
   if(sets.length===0||sets.length===4)continue;const y=sets.length*6;
   return P(`${cs.join('、')} の数字を1つずつ書いた4枚のカードがあります。このカードをよくきって1枚ずつ3回続けてひき、ひいた順に百の位、十の位、一の位として3けたの整数をつくります。この整数が3の倍数になる確率を求めなさい。`,fr(y,24),
    eqLines(`3けたの整数のつくり方は全部で　4 × 3 × 2 = 24（通り）`,`各位の数の和が3の倍数のとき、その整数は3の倍数になる`,`4枚から3枚を選ぶ組のうち、和が3の倍数になるのは　${sets.map(s=>`{${s.join('、')}}（和 ${s[0]+s[1]+s[2]}）`).join('、')}`,`それぞれの組で並べ方は　3 × 2 × 1 = 6（通り）なので　${sets.length} × 6 = ${y}（通り）`,`求める確率は　${y}/24 = ${fr(y,24)}`),{model:{cs,y}})}return null});
/* 2つの組を合わせたときの中央値（発展） */
addVariants('t1_data','rep',
 d=>{if(d!==2)return null;
  const [n1,n2]=pick([[7,6],[5,5],[6,5],[7,7],[5,7]]);const A=Array.from({length:n1},()=>R(2,10)).sort((x,y)=>x-y),B=Array.from({length:n2},()=>R(1,10)).sort((x,y)=>x-y);
  const med=a=>{const n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2};const all=[...A,...B].sort((x,y)=>x-y),N=all.length;const mA=med(A),mAll=med(all);
  const f=v=>Number.isInteger(v)?String(v):v.toFixed(1);
  const pos=n=>n%2?`${(n+1)/2}番目`:`${n/2}番目と${n/2+1}番目の平均`;
  return P(`次のデータは、ある小テスト（10点満点）のA組 ${n1} 人とB組 ${n2} 人の得点を、小さい順に並べたものです。<br>A組：${A.join('、')}（点）<br>B組：${B.join('、')}（点）<br>(1) A組の得点の中央値を求めなさい。<br>(2) A組とB組を合わせた ${N} 人の得点の中央値を求めなさい。`,`(1) ${f(mA)}点　(2) ${f(mAll)}点`,
   eqLines(`(1) A組は ${n1} 人なので、中央値は小さい方から ${pos(n1)}　→　${f(mA)}点`,`(2) 合わせた ${N} 人の得点を小さい順に並べると　${all.join('、')}`,`${N} 人なので、中央値は小さい方から ${pos(N)}　→　${f(mAll)}点`,`2つの組の中央値の平均ではなく、全員を並べ直して求める`),{model:{A,B,mA,mAll},blanks:['(1)','(2)']})});
})();
