/* --- 定期アップデート174：平均値からわからない値を求める、2種類の硬貨の枚数 --- */
(function(){
/* 平均値からデータの中のわからない値（基礎） */
addVariants('t1_data','rep',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const n=pick([5,6]),M=R(12,30);const v=Array.from({length:n-1},()=>M+R(-8,8));const x=n*M-v.reduce((a,b)=>a+b,0);if(x<1||Math.abs(x-M)>10)continue;
   const pos=R(0,n-1);const shown=[...v.slice(0,pos),'x',...v.slice(pos)];const sum=v.reduce((a,b)=>a+b,0);
   return P(`次のデータは、${n}人の生徒が1か月に読んだ本の冊数です。このデータの平均値が ${M}冊のとき、x の値を求めなさい。 ${shown.join('、')}（冊）`,
    `x = ${x}`,
    eqLines(`平均値 = データの値の合計 ÷ データの個数 だから、合計は　${M} × ${n} = ${n*M}（冊）`,`x 以外の合計は　${v.join(' + ')} = ${sum}`,`x = ${n*M} − ${sum} = ${x}`),
    {model:{n,M,v,x},blanks:['答え']})}return null});
/* 2種類の硬貨の枚数（基礎） */
addVariants('t2_simword','cost',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const [p,q]=pick([[10,50],[50,100],[10,100],[100,500],[50,500]]);const x=R(2,15),y=R(2,15);if(x===y)continue;const N=x+y,S=p*x+q*y;
   return P(`${p}円硬貨と${q}円硬貨が、合わせて${N}枚あります。金額の合計は${S.toLocaleString()}円です。${p}円硬貨と${q}円硬貨は、それぞれ何枚ありますか。`,
    `${p}円硬貨 ${x}枚、${q}円硬貨 ${y}枚`,
    eqLines(`${p}円硬貨を x 枚、${q}円硬貨を y 枚とすると`,`x + y = ${N}　……①`,`${p}x + ${q}y = ${S}　……②`,`①の両辺を ${p} 倍して　${p}x + ${p}y = ${p*N}　……③`,`② − ③ より　${q-p}y = ${S-p*N}　　y = ${y}`,`①に代入して　x = ${N} − ${y} = ${x}`),
    {model:{p,q,x,y},blanks:['答え']})}return null});
})();
