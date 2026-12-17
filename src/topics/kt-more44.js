/* --- 定期アップデート42：平均と人数の関係（1人加わったときの平均） --- */
addVariants('t1_data','rep',
 d=>{if(d!==1)return null;for(let i=0;i<200;i++){const n=R(4,9),m=R(50,80),m2=m+pick([-3,-2,-1,1,2,3]);const x=m2*(n+1)-m*n;if(x<30||x>100)continue;const [who,u]=pick([['生徒','点'],['部員','点'],['選手','kg']]);const [what]=pick([[u==='kg'?'体重':'テストの得点']]);
  return P(`ある${n}人の${who}の${what}の平均値は${m}${u}でした。そこに1人の${who}が加わり、${n+1}人の平均値を求めると${m2}${u}になりました。加わった${who}の${what}を求めなさい。`,`${x}${u}`,
   eqLines(`${n}人の合計は　${m} × ${n} = ${m*n}（${u}）`,`${n+1}人の合計は　${m2} × ${n+1} = ${m2*(n+1)}（${u}）`,`加わった${who}の${what}は　${m2*(n+1)} − ${m*n} = ${x}（${u}）`))}return null});
