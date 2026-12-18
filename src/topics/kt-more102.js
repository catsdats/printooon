/* --- 定期アップデート101：人数のちがう2つの組を相対度数でくらべる --- */
addVariants('t1_data','table',
 d=>{if(d!==1)return null;const [what,u,st,w]=pick([['通学時間','分',0,10],['1日の読書時間','分',0,15],['50m走の記録','秒',7,0.5],['ハンドボール投げの記録','m',10,5]]);
  const fmt=v=>String(Math.round(v*10)/10);
  for(let t=0;t<3000;t++){const NA=pick([20,25]),NB=pick([40,50]);const mk=N=>{const c=Array.from({length:5},(_,i)=>R(1,N/4|0)+(i>0&&i<4?R(0,N/5|0):0));return c.reduce((a,b)=>a+b,0)===N?c:null};const A=mk(NA),B=mk(NB);if(!A||!B)continue;
   const th=R(2,3);const sa=sum(A.slice(th)),sb=sum(B.slice(th));const ra=sa/NA,rb=sb/NB;if(Math.abs(ra-rb)<0.04||(sa>sb)===(ra>rb))continue;if((ra*100)%1||(rb*100)%1)continue;
   const rows=A.map((_,i)=>[`${fmt(st+w*i)}以上 ${fmt(st+w*(i+1))}未満`,A[i],B[i]]).concat([['合計',NA,NB]]);const win=ra>rb?'1組':'2組';
   return P(`右の表は、ある中学校の1年1組${NA}人と1年2組${NB}人の${what}を、度数分布表にまとめたものです。${what}が${fmt(st+w*th)}${u}以上の生徒の割合が大きいのは、どちらの組ですか。相対度数を使って、理由とともに答えなさい。`,
    `${win}（1組 ${dec(ra,2)}、2組 ${dec(rb,2)}）`,
    eqLines(`${fmt(st+w*th)}${u}以上の生徒は、1組 ${A.slice(th).join(' + ')} = ${sa}（人）、2組 ${B.slice(th).join(' + ')} = ${sb}（人）`,`人数が多いのは${sa>sb?'1組':'2組'}だが、組の人数がちがうので、相対度数でくらべる`,`1組 ${sa} ÷ ${NA} = ${dec(ra,2)}、2組 ${sb} ÷ ${NB} = ${dec(rb,2)}`,`${dec(Math.max(ra,rb),2)} > ${dec(Math.min(ra,rb),2)} なので、割合が大きいのは${win}`),
    {fig:freqTable(rows,[`${what}（${u}）`,'1組（人）','2組（人）'])})}return null});
