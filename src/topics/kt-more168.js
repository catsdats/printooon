/* --- 定期アップデート175：1つだけ割引した代金、行きと帰りの速さがちがう往復 --- */
(function(){
/* 一方だけ割引したときの代金（基礎） */
addVariants('t2_simword','percent',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const k=pick([1,2,3]);const a=R(8,40)*100,b=R(3,20)*100;if(a===b)continue;const S=a+b,S2=a*(10-k)/10+b;
   const item=pick([['Tシャツ','くつ下'],['かばん','筆箱'],['シャツ','ぼうし'],['くつ','くつひも']]);
   return P(`ある店で、${item[0]}と${item[1]}を1つずつ定価で買うと、代金の合計は${S.toLocaleString()}円です。${item[0]}を定価の${k}割引き、${item[1]}を定価で買ったところ、代金の合計は${S2.toLocaleString()}円でした。${item[0]}と${item[1]}の定価をそれぞれ求めなさい。`,
    `${item[0]} ${a.toLocaleString()}円、${item[1]} ${b.toLocaleString()}円`,
    eqLines(`${item[0]}の定価を x 円、${item[1]}の定価を y 円とすると`,`x + y = ${S}　……①`,`${(10-k)/10}x + y = ${S2}　……②`,`① − ② より　${k/10}x = ${S-S2}　　x = ${a}`,`①に代入して　y = ${S} − ${a} = ${b}`),
    {model:{a,b,k},blanks:['答え']})}return null});
/* 行きと帰りで速さがちがう往復（基礎） */
addVariants('t2_simword','speed',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const [u,v]=pick([[60,80],[60,90],[50,75],[40,60],[80,120],[60,100],[45,60]]);const g=gcd(u,v);const L=R(1,6)*u*v/g;const x=L/u,y=L/v;if(x>40)continue;const T=x+y;
   return P(`家から公園まで往復しました。行きは分速${u}m、帰りは分速${v}mで歩いたところ、往復で${T}分かかりました。行きにかかった時間と帰りにかかった時間をそれぞれ求めなさい。`,
    `行き ${x}分、帰り ${y}分`,
    eqLines(`行きにかかった時間を x 分、帰りにかかった時間を y 分とすると`,`x + y = ${T}　……①`,`行きと帰りの道のりは等しいので　${u}x = ${v}y　……②`,`②より　y = ${fr(u,v)}x　　①に代入して　x + ${fr(u,v)}x = ${T}　　${fr(u+v,v)}x = ${T}　　x = ${x}`,`y = ${T} − ${x} = ${y}`,`（道のりは ${u} × ${x} = ${L}（m）で、帰りも ${v} × ${y} = ${L}（m）になる）`),
    {model:{u,v,x,y},blanks:['答え']})}return null});
})();
