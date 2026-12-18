/* --- 定期アップデート116：累積相対度数の表から度数や代表値を読みとる --- */
addVariants('t1_data','relfreq',
 d=>{const T=pick([20,25,50]);const k=5,w=10;/* 累積相対度数が小数第2位までちょうどになる人数だけ */
  for(let t=0;t<200;t++){const fq=Array.from({length:k},()=>R(1,Math.floor(T/3)));fq[2]+=T-sum(fq);if(fq[2]<1)continue;
   const cum=fq.map((_,i)=>sum(fq.slice(0,i+1)));const cr=cum.map(c=>c/T);const cl=i=>`${w*i}分以上${w*(i+1)}分未満`;
   const rows=cr.map((v,i)=>[`${w*i} 以上 ${w*(i+1)} 未満`,dec(v)]);const tb=freqTable(rows,['時間（分）','累積相対度数']);
   const lead=`右の表は、ある中学校の生徒${T}人の1日の家庭学習の時間を調べ、各階級の累積相対度数をまとめたものです。`;
   const why=i=>`${cl(i)}の階級の相対度数は、累積相対度数の差で ${dec(cr[i])} − ${dec(cr[i-1])} = ${dec(fq[i]/T)}`;
   if(d===0){const i=R(1,3);return P(`${lead}<br>(1) ${cl(i)}の階級の相対度数を求めなさい。<br>(2) ${cl(i)}の階級の度数を求めなさい。`,`(1) ${dec(fq[i]/T)}　(2) ${fq[i]}人`,
     eqLines(`(1) ${why(i)}`,`(2) 度数 ＝ 相対度数 × 度数の合計 なので　${dec(fq[i]/T)} × ${T} = ${fq[i]}（人）`),{fig:tb,blanks:['(1)','(2)']})}
   if(d===1){const i=R(1,3),j=R(1,3);return P(`${lead}<br>(1) ${cl(i)}の階級の度数を求めなさい。<br>(2) ${w*(j+1)}分以上の生徒は何人ですか。`,`(1) ${fq[i]}人　(2) ${T-cum[j]}人`,
     eqLines(`(1) ${why(i)}`,`度数は　${dec(fq[i]/T)} × ${T} = ${fq[i]}（人）`,`(2) ${w*(j+1)}分未満の累積相対度数は ${dec(cr[j])} なので、${w*(j+1)}分以上の生徒の割合は 1 − ${dec(cr[j])} = ${dec(1-cr[j])}`,`人数は　${dec(1-cr[j])} × ${T} = ${T-cum[j]}（人）`),{fig:tb,blanks:['(1)','(2)']})}
   const mi=cr.findIndex(v=>v>0.5);if(mi<0||cr.some(v=>Math.abs(v-0.5)<1e-9))continue;const mx=Math.max(...fq);if(fq.filter(v=>v===mx).length>1)continue;const mo=fq.indexOf(mx);if(mo===mi)continue;
   return P(`${lead}<br>(1) 中央値がふくまれる階級を答えなさい。<br>(2) 最頻値を求めなさい。`,`(1) ${cl(mi)}　(2) ${w*mo+w/2}分`,
    eqLines(`(1) 累積相対度数が初めて 0.5 をこえる階級に、真ん中の順位の生徒がふくまれる`,`${mi?w*mi+'分未満の累積相対度数は '+dec(cr[mi-1])+'、':''}${w*(mi+1)}分未満は ${dec(cr[mi])} なので、${cl(mi)}`,`(2) 各階級の相対度数を累積相対度数の差で求めると ${fq.map(v=>dec(v/T)).join('、')}`,`相対度数（度数）がいちばん大きいのは ${cl(mo)}の階級なので、最頻値はその階級値の ${w*mo+w/2}分`),{fig:tb,blanks:['(1)','(2)']})}
  return null});
