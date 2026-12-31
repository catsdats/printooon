/* --- 定期アップデート35：直方体の辺と面の位置関係・おつりと不足の連立・度数分布表の平均値 --- */
addVariants('t1_solid','position',
 d=>{if(d!==1)return null;const P3={A:[0,0,1],B:[1,0,1],C:[1,1,1],D:[0,1,1],E:[0,0,0],F:[1,0,0],G:[1,1,0],H:[0,1,0]};
  const E=['AB','BC','CD','AD','EF','FG','GH','EH','AE','BF','CG','DH'],FC=['ABCD','EFGH','ABFE','BCGF','CDHG','AEHD'];
  const dir=e=>{const p=P3[e[0]],q=P3[e[1]];return [0,1,2].findIndex(i=>p[i]!==q[i])};const nrm=f=>{const pts=[...f].map(v=>P3[v]);return [0,1,2].findIndex(i=>pts.every(p=>p[i]===pts[0][i]))};
  const e=pick(E),f=pick(FC.filter(x=>nrm(x)!==dir(e)));const so=a=>a.slice().sort((x,y)=>E.indexOf(x)-E.indexOf(y));
  const par=so(E.filter(x=>x!==e&&dir(x)===dir(e))),perp=so(E.filter(x=>dir(x)===nrm(f))),skew=E.filter(x=>dir(x)!==dir(e)&&![...x].some(v=>e.includes(v)));
  const parF=FC.filter(x=>nrm(x)!==dir(e)&&![...e].every(v=>x.includes(v)));
  return P(`直方体ABCD-EFGHがあります。面ABCDと面EFGHが向かい合い、AとE、BとF、CとG、DとHがそれぞれ辺で結ばれています。<br>(1) 辺${e}と平行な辺をすべて答えなさい。<br>(2) 面${f}と垂直な辺をすべて答えなさい。<br>(3) 辺${e}とねじれの位置にある辺は何本ありますか。<br>(4) 辺${e}と平行な面をすべて答えなさい。`,
   `(1) ${par.map(x=>'辺'+x).join('、')}　(2) ${perp.map(x=>'辺'+x).join('、')}　(3) ${skew.length}本　(4) ${parF.map(x=>'面'+x).join('、')}`,
   eqLines(`(1) 辺${e}と同じ向きの辺：${par.map(x=>'辺'+x).join('、')}`,`(2) 面${f}と垂直に交わる辺：${perp.map(x=>'辺'+x).join('、')}`,`(3) 辺${e}と平行でもなく交わりもしない辺：${so(skew).map(x=>'辺'+x).join('、')}`,`(4) 辺${e}をふくまず、辺${e}と交わらない面：${parF.map(x=>'面'+x).join('、')}`),{blanks:['(1)','(2)','(3)','(4)']})});
addVariants('t2_simword','cost',
 d=>{if(d!==2)return null;for(let t=0;t<300;t++){const [A,B,u]=pick([['ノート','ボールペン','冊','本'],['りんご','なし','個','個'],['シュークリーム','プリン','個','個']].map(x=>[x[0],x[1],x.slice(2)]));const a=R(8,30)*10,b=R(8,30)*10;if(a===b)continue;
  const p=R(2,6),q=R(2,6),r=R(2,6),s2=R(2,6);if(p*s2===q*r)continue;const M=pick([1000,1500,2000,2500,3000]);const o=M-(p*a+q*b),sh=(r*a+s2*b)-M;if(o<=0||sh<=0)continue;
  return P(`${A}を${p}${u[0]}と${B}を${q}${u[1]}買うと、持っている${M.toLocaleString('ja-JP')}円で${o}円のおつりがあります。${A}を${r}${u[0]}と${B}を${s2}${u[1]}買おうとすると、${sh}円たりません。${A}1${u[0]}、${B}1${u[1]}の値段をそれぞれ求めなさい。`,`${A} ${a}円、${B} ${b}円`,
   eqLines(`${A}1${u[0]}を ${X} 円、${B}1${u[1]}を ${Y} 円とすると`,`${p}${X} + ${q}${Y} = ${M} − ${o} = ${M-o}　…①`,`${r}${X} + ${s2}${Y} = ${M} + ${sh} = ${M+sh}　…②`,...simSteps(X,Y,[p,q,M-o],[r,s2,M+sh],a,b)))}return null});
addVariants('t1_data','table',
 d=>{if(d!==1)return null;const [what,u,w,lo]=pick([['通学時間','分',10,0],['ハンドボール投げの記録','m',5,10],['1日の家庭学習の時間','分',20,0],['握力の記録','kg',5,15]]);
  for(let t=0;t<400;t++){const f=[R(1,4),R(3,8),R(4,10),R(2,7),R(1,4)];const N=sum(f);const cm=f.map((_,i)=>lo+w*i+w/2);const S=sum(f.map((v,i)=>v*cm[i]));if((S*10)%N)continue;const m=S/N;
   const rows=f.map((v,i)=>`<tr><td>${lo+w*i}以上 ${lo+w*(i+1)}未満</td><td>${cm[i]}</td><td>${v}</td></tr>`).join('');
   return P(`次の表は、ある${N}人の${what}を度数分布表にまとめたものです。この表から、${what}の平均値を求めなさい。<table class="kt-table"><tr><th>階級（${u}）</th><th>階級値（${u}）</th><th>度数（人）</th></tr>${rows}<tr><td>合計</td><td></td><td>${N}</td></tr></table>`,`${dec(m,m%1?1:0)}${u}`,
    eqLines(`（階級値 × 度数）の合計：${f.map((v,i)=>`${cm[i]} × ${v}`).join(' + ')} = ${S}`,`平均値 = ${S} × ${fr(1,N)} = ${dec(m,m%1?1:0)}（${u}）`))}return null});
