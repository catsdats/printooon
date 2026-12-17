/* --- 定期アップデート71：相対度数を使って起こりやすさを予想する --- */
addVariants('t1_data','relfreq',
 d=>{if(d!==1)return null;for(let t=0;t<300;t++){const [thing,past,fut]=pick([['画びょう','針が上を向いた','針が上を向く'],['ペットボトルのキャップ','表が上を向いた','表が上を向く'],['紙コップ','底を下にして立った','底を下にして立つ']]);const n=pick([200,400,500,800,1000,1200,1500,2000]);const r=R(25,75)/100;const k=Math.round(n*r);if(Math.abs(k/n-r)>1e-9)continue;const m=pick([300,500,600,1000,2500,3000]);const E=Math.round(m*r);if(Math.abs(m*r-E)>1e-9)continue;
  return P(`ある${thing}を${n.toLocaleString()}回投げたところ、${past}回数は${k}回でした。<br>(1) ${past}回数の相対度数を求めなさい。<br>(2) この${thing}を${m.toLocaleString()}回投げるとき、${fut}のはおよそ何回と考えられますか。`,`(1) ${r}　(2) およそ${E}回`,
   eqLines(`(1) 相対度数 ＝ ${past}回数 ÷ 投げた回数 ＝ ${k} ÷ ${n.toLocaleString()} = ${r}`,`(2) 多数回の実験で求めた相対度数は、そのことがらの起こりやすさ（確率）と考えてよい`,`${m.toLocaleString()} × ${r} = ${E}　より、およそ${E}回`),{blanks:['(1)','(2)']})}return null});
