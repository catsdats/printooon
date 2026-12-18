/* --- 定期アップデート98：一部が見えないヒストグラムの度数を求める --- */
addVariants('t1_data','hist',
 d=>{if(d!==2)return null;const [st,w,u,what]=pick([[0,10,'分','通学時間'],[10,5,'回','上体起こしの回数'],[15,5,'m','ハンドボール投げの記録'],[0,4,'冊','1か月に読んだ本の冊数']]);
  for(let t=0;t<4000;t++){const T=pick([20,25,40,50]),k=6;const g=Array.from({length:k},(_,i)=>R(1,3)+(i>0&&i<k-1?R(0,T/5|0):0));if(sum(g)!==T)continue;
   const i=R(1,k-3);const x=g[i],y=g[i+1];if(x===y||x<2||y<2)continue;const up=sum(g.slice(i+1));if((up*100)%T)continue;const pc=up*100/T;
   const rest=T-x-y,after=up-y;const cls=j=>`${st+w*j}${u}以上${st+w*(j+1)}${u}未満`;
   return P(`右のヒストグラムは、ある学年の生徒${T}人の${what}を表したものですが、${cls(i)}と${cls(i+1)}の2つの階級の部分が見えなくなっています。${what}が${st+w*(i+1)}${u}以上の生徒は、全体の${pc}%でした。見えなくなっている2つの階級の度数を、それぞれ求めなさい。`,
    `${cls(i)}：${x}人、${cls(i+1)}：${y}人`,
    eqLines(`見えている階級の度数の合計は ${g.filter((_,j)=>j!==i&&j!==i+1).join(' + ')} = ${rest}（人）`,`見えない2つの階級の度数の合計は ${T} − ${rest} = ${T-rest}（人）`,`${st+w*(i+1)}${u}以上の生徒は ${T} × ${pc/100} = ${up}（人）`,`このうち、${st+w*(i+2)}${u}以上は ${g.slice(i+2).join(' + ')} = ${after}（人）なので、${cls(i+1)}は ${up} − ${after} = ${y}（人）`,`${cls(i)}は ${T-rest} − ${y} = ${x}（人）`),
    {fig:histFig([st,w],g,{unit:'('+u+')',hide:[i,i+1]})})}return null});
