/* --- 定期アップデート156：同じ向きに進む2人の間の道のり、2回の買い物の代金、2つの割合の連立方程式、放物線上の2点を通る直線の傾き、累積相対度数から度数を求める --- */
(function(){
/* 同じ向きに進む2人の間の道のり（基礎） */
addVariants('t1_eqword','speed',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const a=pick([60,70,75,80,90]),b=pick([40,45,50,55,60]);if(a<=b)continue;const x=R(5,20);const L=(a-b)*x;if(L%10)continue;
   return P(`AさんとBさんが同じ地点から同じ方向に同時に歩き始めます。Aさんは分速${a}m、Bさんは分速${b}mで歩くとき、2人の間の道のりが ${L}m になるのは、歩き始めてから何分後ですか。`,
    `${x}分後`,
    eqLines(`${X} 分後に ${L}m はなれるとすると、Aさんは ${a}${X} m、Bさんは ${b}${X} m 進むので`,`${a}${X} − ${b}${X} = ${L}`,`${a-b}${X} = ${L}`,`${X} = ${x}`),
    {model:{a,b,x,L},blanks:['答え']})}return null});
/* 2回の買い物の代金（基礎） */
addVariants('t2_simword','cost',
 d=>{if(d!==0)return null;
  for(let t=0;t<500;t++){const [A,B,ua,ub]=pick([['鉛筆','ノート','本','冊'],['おにぎり','お茶','個','本'],['消しゴム','ボールペン','個','本'],['パン','牛乳','個','本']]);const x=10*R(6,15),y=10*R(8,20);if(x===y)continue;
   const a1=R(2,5),b1=R(1,3),a2=R(1,4),b2=R(2,5);if(a1*b2===a2*b1)continue;const s1=a1*x+b1*y,s2=a2*x+b2*y;
   const k1=b2,k2=b1,c=a1*b2-a2*b1;
   return P(`${A}${a1}${ua}と${B}${b1}${ub}を買うと代金は ${s1}円、${A}${a2}${ua}と${B}${b2}${ub}を買うと代金は ${s2}円です。${A}1${ua}と${B}1${ub}の値段をそれぞれ求めなさい。`,
    `${A} ${x}円、${B} ${y}円`,
    eqLines(`${A}1${ua}を ${X} 円、${B}1${ub}を ${Y} 円とすると`,`${cf(a1)}${X} + ${cf(b1)}${Y} = ${s1}　…①`,`${cf(a2)}${X} + ${cf(b2)}${Y} = ${s2}　…②`,`①${k1===1?'':' × '+k1} − ②${k2===1?'':' × '+k2}　より　${c<0?'−':''}${cf(Math.abs(c))}${X} = ${mn(k1*s1-k2*s2)}　　${X} = ${x}`,`①に代入して　${b1===1?'':b1}${Y} = ${s1} − ${a1*x}${b1===1?'':'　　'+Y+' = '+y}${b1===1?'　'+Y+' = '+y:''}`),
    {model:{x,y,a1,b1,a2,b2,s1,s2},blanks:[A,B]})}return null});
/* 2つの割合と人数（基礎） */
addVariants('t2_simword','percent',
 d=>{if(d!==0)return null;
  for(let t=0;t<500;t++){const N=R(30,40);const p=pick([20,25,40,50,60,75]),q=pick([20,25,40,50,60,75]);if(p===q)continue;const x=R(12,N-12),y=N-x;if((p*x)%100||(q*y)%100)continue;const K=p*x/100+q*y/100;
   const what=pick(['運動部に入っています','自転車で通学しています','図書委員会の活動に参加しました','朝の読書をしています']);
   return P(`あるクラスの生徒は${N}人です。このうち、男子の${p}%と女子の${q}%、合わせて${K}人が${what}。このクラスの男子と女子の人数をそれぞれ求めなさい。`,
    `男子 ${x}人、女子 ${y}人`,
    eqLines(`男子を ${X} 人、女子を ${Y} 人とすると`,`${X} + ${Y} = ${N}　…①`,`${dec(p/100,2)}${X} + ${dec(q/100,2)}${Y} = ${K}　…②`,`②の両辺に 100 をかけて　${p}${X} + ${q}${Y} = ${100*K}　…②′`,...simSteps(X,Y,[1,1,N],[p,q,100*K],x,y,'①','②′')),
    {model:{N,p,q,x,y,K},blanks:['男子','女子']})}return null});
/* 放物線上の2点を通る直線の傾きから a を求める（発展） */
addVariants('t3_parab','graph',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const [an,ad]=pick([[1,2],[1,1],[2,1],[1,4],[3,2],[1,3]]);const p=-R(1,4),q=R(1,6);if(p+q===0)continue;if((an*(p+q))%ad||(an*p*q)%ad)continue;const m=an*(p+q)/ad,c=-an*p*q/ad;if(m===0)continue;
   const aS=fr(an,ad);
   return P(`関数 ${Y} = a${X}${sup(2)} のグラフ上に、${X} 座標がそれぞれ ${mn(p)}、${q} である2点A、Bがあります。直線ABの傾きが ${mn(m)} のとき、a の値を求めなさい。また、直線ABの式を求めなさい。`,
    `a = ${aS}、${Y} = ${m===1?'':m===-1?'−':mn(m)}${X} + ${c}`,
    eqLines(`A(${mn(p)}, ${p*p===1?'':p*p}a)、B(${q}, ${q*q===1?'':q*q}a) なので、直線ABの傾きは　(${q*q===1?'':q*q}a − ${p*p===1?'':p*p}a) ÷ {${q} − (${mn(p)})} = ${q+p===1?'':q+p===-1?'−':mn(q+p)}a`,`${q+p===1?'':q+p===-1?'−':mn(q+p)}a = ${mn(m)}　より　a = ${aS}`,`直線ABの式を ${Y} = ${m===1?'':m===-1?'−':mn(m)}${X} + b とすると、Bの座標は (${q}, ${fr(an*q*q,ad)}) なので`,`${fr(an*q*q,ad)} = ${mn(m*q)} + b　　b = ${c}`),
    {model:{an,ad,p,q,m,c},blanks:['a','直線AB']})}return null});
/* 累積相対度数から度数を求める（発展） */
addVariants('t1_data','relfreq',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const N=pick([20,40,50]);const k=5;const g=N===40?2:1;const fq=Array.from({length:k-1},()=>g*R(1,Math.floor(14/g)));fq.push(N-sum(fq));if(fq[k-1]<1||fq[k-1]>14)continue;let cum=0;const cr=fq.map(f=>(cum+=f)/N);if(cr.some(v=>Math.abs(Math.round(v*100)-v*100)>1e-9))continue;
   const [st,w,u,what]=pick([[0,10,'分','通学時間'],[30,10,'分','1日の家庭学習の時間'],[10,5,'回','上体起こしの回数']]);const j=R(1,3);
   const rows=fq.map((f,i)=>`<tr><td>${st+w*i}以上 ${st+w*(i+1)}未満</td><td>${dec(cr[i],2)}</td></tr>`).join('');
   const tb=`<table class="kt-table"><tr><th>${what}（${u}）</th><th>累積相対度数</th></tr>${rows}</table>`;
   return P(`次の表は、ある学年の生徒${N}人の${what}を調べ、各階級の累積相対度数をまとめたものです。${st+w*j}${u}以上${st+w*(j+1)}${u}未満の階級の度数を求めなさい。${tb}`,
    `${fq[j]}人`,
    eqLines(`${st+w*j}${u}以上${st+w*(j+1)}${u}未満の階級の相対度数は　${dec(cr[j],2)} − ${dec(cr[j-1],2)} = ${dec(fq[j]/N,2)}`,`度数 = 相対度数 × 度数の合計 = ${dec(fq[j]/N,2)} × ${N} = ${fq[j]}（人）`),
    {model:{N,fq,j},blanks:['答え']})}return null});
})();
