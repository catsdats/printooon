/* --- 定期アップデート171：わからない値をふくむデータと四分位範囲、2つの正方形の面積の和 --- */
(function(){
/* 四分位範囲からデータの中の値を求める（標準） */
addVariants('t2_box','quart',
 d=>{if(d!==1)return null;
  for(let t=0;t<400;t++){const v=[];let x=R(2,8);for(let i=0;i<8;i++){v.push(x);x+=R(1,5)}const a=v[6];if(a-v[5]<2||v[7]-a<2)continue;
   const q1=(v[1]+v[2])/2,q3=(v[5]+a)/2,iqr=q3-q1;if(iqr%1||q1%1)continue;
   const shown=v.map((y,i)=>i===6?'a':String(y)).join('、');
   return P(`次のデータは、8人の生徒が1週間に家で勉強した時間（時間）を、小さい順に並べたものです。四分位範囲が ${iqr} 時間のとき、a の値を求めなさい。 ${shown}`,
    `a = ${a}`,
    eqLines(`8個のデータなので、前半の4個（${v.slice(0,4).join('、')}）の中央値が第1四分位数、後半の4個（${v[4]}、${v[5]}、a、${v[7]}）の中央値が第3四分位数`,`第1四分位数は　(${v[1]} + ${v[2]}) ÷ 2 = ${q1}`,`第3四分位数は　(${v[5]} + a) ÷ 2`,`四分位範囲が ${iqr} だから　(${v[5]} + a) ÷ 2 − ${q1} = ${iqr}`,`(${v[5]} + a) ÷ 2 = ${iqr} + ${q1} = ${q3}`,`${v[5]} + a = ${q3} × 2 = ${2*q3}`,`a = ${2*q3} − ${v[5]} = ${a}`,`a は ${v[5]} 以上 ${v[7]} 以下になっているので、問題に合う`),
    {model:{v},blanks:['答え']})}return null});
/* 線分を2つに分けてつくる2つの正方形の面積の和（標準） */
addVariants('t3_quadword','move',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const L=R(8,20),p=R(1,Math.floor((L-1)/2));if(2*p===L)continue;const S=p*p+(L-p)*(L-p);
   return P(`長さ${L}cmの線分ABがあります。線分AB上に点Pをとり、APを1辺とする正方形と、PBを1辺とする正方形をつくります。2つの正方形の面積の和が${S}cm²になるのは、APの長さが何cmのときですか。すべて答えなさい。`,
    `${p}cm、${L-p}cm`,
    eqLines(`APの長さを x cm とすると、PBの長さは (${L} − x) cm`,`x² + (${L} − x)² = ${S}`,`x² + ${L*L} − ${2*L}x + x² = ${S}　　2x² − ${2*L}x + ${L*L-S} = 0`,`両辺を2でわって　x² − ${L}x + ${(L*L-S)/2} = 0　　(x − ${p})(x − ${L-p}) = 0`,`x = ${p}、${L-p}`,`0 ＜ x ＜ ${L} だから、どちらも問題に合う`),
    {model:{L,p},blanks:['答え']})}return null});
})();
