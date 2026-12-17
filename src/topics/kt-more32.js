/* --- 定期アップデート29：食塩水の量の取りちがえ・正四角錐の高さと体積・仮平均を使った平均値・円の弦の長さ --- */
/* 箱ひげ図の題材（0〜20の目もりに合うもの） */
function boxScene(){return pick([['上体起こしの回数','回'],['ハンドボール投げの記録','m'],['1週間の家庭学習の時間','時間'],['1か月に読んだ本の冊数','冊']])}
const pc=v=>fr(1,100).replace('>1<','>'+v+'<');
addVariants('t2_simword','percent',
 d=>{if(d!==2)return null;for(let i=0;i<300;i++){const a=pick([3,4,5,6,8,10,12,15]),b=pick([2,3,4,5,6,8,10]);if(a<=b)continue;const s=pick([200,300,400,500,600]),x=R(2,s/50-2)*50/2,y=s-x;if(x===y||!Number.isInteger(x))continue;const c=(a*x+b*y)/s,e=(a*y+b*x)/s;if(!Number.isInteger(c)||!Number.isInteger(e)||c===e)continue;
  return P(`${a}%の食塩水と${b}%の食塩水を混ぜて、${c}%の食塩水を${s}g作る予定でした。ところが、2つの食塩水の量を取りちがえて混ぜたため、${e}%の食塩水が${s}gできました。はじめに予定していた${a}%の食塩水と${b}%の食塩水の量をそれぞれ求めなさい。`,`${a}%の食塩水 ${x}g、${b}%の食塩水 ${y}g`,
   eqLines(`予定していた ${a}%の食塩水を ${X} g、${b}%の食塩水を ${Y} g とする`,`${X} + ${Y} = ${s}　…①`,`取りちがえたので、${a}%の食塩水を ${Y} g、${b}%の食塩水を ${X} g 混ぜたことになる`,`ふくまれる食塩の量は　${pc(a)}${Y} + ${pc(b)}${X} = ${s} × ${pc(e)}　…②`,`② の両辺に100をかけて　${b}${X} + ${a}${Y} = ${e*s}`,`① と組み合わせて解くと　${X} = ${x}、${Y} = ${y}`,`（確かめ：予定どおりなら食塩は ${a*x/100+b*y/100}g で、${c}% になる）`),{blanks:[`${a}%の食塩水`,`${b}%の食塩水`]})}return null});
addVariants('t3_pyth','space',
 d=>{if(d!==1)return null;const [a,l,h]=pick([[8,9,7],[8,6,2],[12,11,7],[12,9,3],[4,3,1],[16,12,4],[16,18,14],[2,3,Math.sqrt(7)]].filter(t=>Number.isInteger(t[2])));const half=a*a/2;
  return P(`底面が1辺${a}cmの正方形で、ほかの辺の長さがすべて${l}cmの正四角錐O-ABCDがあります。底面の対角線の交点をHとします。<br>(1) AHの長さを求めなさい。<br>(2) この正四角錐の高さOHを求めなさい。<br>(3) この正四角錐の体積を求めなさい。`,`(1) ${a/2}√2cm　(2) ${h}cm　(3) ${fr(a*a*h,3)}cm${sup(3)}`.replace(/(\d+(?:\.\d+)?)√2cm/,(m,v)=>(v==='1'?'':v)+'√2cm'),
   eqLines(`(1) 底面の対角線ACは ${a}√2cm で、Hはその中点なので　AH = ${a/2===1?'':a/2}√2cm`,`(2) △OAHは ∠OHA = 90° の直角三角形なので　OH${sup(2)} = ${l}${sup(2)} − (${a/2===1?'':a/2}√2)${sup(2)} = ${l*l} − ${half} = ${h*h}　OH = ${h}cm`,`(3) ${fr(1,3)} × ${a} × ${a} × ${h} = ${fr(a*a*h,3)}（cm${sup(3)}）`),{blanks:['(1)','(2)','(3)']})});
addVariants('t1_data','rep',
 d=>{if(d!==1)return null;const base=pick([50,60,150,160,40]);const n=pick([5,6,8]);let df;do{df=[...Array(n)].map(()=>R(-9,9))}while(sum(df)%n!==0||sum(df)===0||new Set(df).size<n-1);const vals=df.map(v=>base+v),m=base+sum(df)/n;const unit=base>=150?'cm':'点';const what=base>=150?`${n}人の身長`:`${n}人のテストの点数`;
  return P(`次のデータは、${what}です。<br>${vals.map(v=>v+unit).join('、')}<br>${base}${unit}を仮の平均（仮平均）として、平均値を求めなさい。`,`${m}${unit}`,
   eqLines(`仮平均 ${base}${unit} との差は　${df.map(v=>v>0?'+'+v:(v===0?'0':mn(v))).join('、')}`,`差の合計は ${mn(sum(df))} なので、差の平均は ${mn(sum(df))} ÷ ${n} = ${mn(sum(df)/n)}`,`平均値は　${base} ${sum(df)>=0?'+':'−'} ${Math.abs(sum(df)/n)} = ${m}（${unit}）`))});
addVariants('t3_pyth','plane',
 d=>{if(d!==1)return null;const [r,dd,hf]=pick([[5,3,4],[5,4,3],[13,5,12],[10,6,8],[10,8,6],[13,12,5],[17,8,15],[17,15,8],[25,7,24]]);const rev=R(0,1);
  const f=new Fig();const R0=18,k=R0/r;const O=V(0,0),H=V(0,dd*k),A=V(-hf*k,dd*k),B=V(hf*k,dd*k);f.circ(O,R0).seg(A,B).seg(O,H).seg(O,A,{dash:'1.2 0.8'});f.dot(O,{r:0.6});f.right(H,O,B);f.text(vadd(O,V(0,-3)),'O',{size:3.2});f.lab(A,'A',O,3.2);f.lab(B,'B',O,3.2);f.text(vadd(H,V(2.2,2.6)),'H',{size:3.2});
  return P(rev?`右の図のように、半径${r}cmの円Oに、長さ${2*hf}cmの弦ABがあります。中心Oから弦ABにひいた垂線と弦ABの交点をHとするとき、OHの長さを求めなさい。`:`右の図のように、半径${r}cmの円Oで、中心Oからの距離が${dd}cmである弦ABの長さを求めなさい。ただし、Hは中心Oから弦ABにひいた垂線と弦ABの交点です。`,rev?`${dd}cm`:`${2*hf}cm`,
   eqLines(`中心から弦にひいた垂線は弦を2等分するので　AH = BH`,rev?`AH = ${2*hf} ÷ 2 = ${hf}（cm）`:`△OAHは ∠OHA = 90° の直角三角形`,rev?`△OAHで　OH${sup(2)} = ${r}${sup(2)} − ${hf}${sup(2)} = ${dd*dd}　OH = ${dd}cm`:`AH${sup(2)} = ${r}${sup(2)} − ${dd}${sup(2)} = ${hf*hf}　AH = ${hf}cm`,rev?'':`AB = 2AH = ${2*hf}cm`).replace(/<br>$/,''),{fig:f.svg()})});
