/* --- 定期アップデート155：ヒストグラムの最頻値と累積度数、時間を求める連立方程式、委員長と副委員長の選び方、y＝ax²の平均の速さ、箱ひげ図の5つの値から範囲と四分位範囲 --- */
(function(){
/* ヒストグラムから最頻値・累積度数・累積相対度数（標準） */
addVariants('t1_data','hist',
 d=>{if(d!==1)return null;
  for(let t=0;t<800;t++){const k=6;const fq=Array.from({length:k},(_,i)=>R(1,6)+(i>0&&i<k-1?R(0,5):0));const T=sum(fq);if(![20,25,50].includes(T))continue;const mx=Math.max(...fq);if(fq.filter(v=>v===mx).length>1)continue;
   const [st,w,u,what]=pick([[0,10,'分','通学時間'],[10,5,'回','上体起こしの回数'],[20,5,'m','ハンドボール投げの記録'],[30,10,'分','1日の家庭学習の時間']]);
   const im=fq.indexOf(mx),cv=st+w*im+w/2,cvs=Number.isInteger(cv)?String(cv):dec(cv,1);const j=R(2,4);const cum=sum(fq.slice(0,j)),lim=st+w*j;const rel=cum/T;
   return P(`右のヒストグラムは、ある学年の生徒${T}人の${what}を表したものです。<br>(1) 最頻値を求めなさい。<br>(2) ${what}が ${lim}${u}未満の生徒は何人ですか。<br>(3) ${st+w*(j-1)}${u}以上${lim}${u}未満の階級の累積相対度数を求めなさい。`,
    `(1) ${cvs}${u}　(2) ${cum}人　(3) ${dec(rel,2)}`,
    eqLines(`(1) 度数がいちばん多いのは ${st+w*im}${u}以上${st+w*(im+1)}${u}未満の階級（${mx}人）なので、最頻値はその階級値の ${cvs}${u}`,`(2) ${lim}${u}未満の階級の度数をたして　${fq.slice(0,j).join(' + ')} = ${cum}（人）`,`(3) 累積相対度数 = 累積度数 ÷ 度数の合計 = ${cum} ÷ ${T} = ${dec(rel,2)}`),
    {fig:histFig([st,w],fq,{unit:'('+u+')'}),model:{fq,st,w,T,j,cv,cum},blanks:['(1)','(2)','(3)']})}return null});
/* 歩いた時間と走った時間を求める（基礎） */
addVariants('t2_simword','speed',
 d=>{if(d!==0)return null;
  for(let t=0;t<500;t++){const [a,b,s1,s2]=pick([[60,120,'歩き','走った'],[50,150,'歩き','自転車に乗った'],[70,140,'歩き','走った'],[80,200,'歩き','自転車に乗った']]);const x=R(4,15),y=R(3,12);const T=x+y,D=a*x+b*y;if(T>25)continue;
   const place=pick(['家から図書館','家から駅','学校から公園','家から体育館']);
   return P(`${place}まで ${D}m の道のりを、はじめは分速${a}mで${s1}、途中から分速${b}mで進んだところ、全体で ${T}分かかりました。分速${a}mで進んだ時間と、分速${b}mで進んだ時間をそれぞれ求めなさい。`,
    `分速${a}m ${x}分、分速${b}m ${y}分`,
    eqLines(`分速${a}mで進んだ時間を ${X} 分、分速${b}mで進んだ時間を ${Y} 分とすると`,`${X} + ${Y} = ${T}　…①`,`${a}${X} + ${b}${Y} = ${D}　…②`,`② − ① × ${a}　より　${b-a}${Y} = ${D-a*T}　　${Y} = ${y}`,`①に代入して　${X} = ${T} − ${y} = ${x}`),
    {model:{a,b,x,y,T,D},blanks:[`分速${a}m`,`分速${b}m`]})}return null});
/* 委員長と副委員長の選び方（基礎） */
addVariants('t2_prob','choose',
 d=>{if(d!==0)return null;
  const N=R(4,6);const names='ABCDEF'.slice(0,N).split('');const kind=pick(['chair','either']);
  const all=[];for(const p of names)for(const q of names)if(p!==q)all.push(p+q);const hit=all.filter(s=>kind==='chair'?s[0]==='A':s.includes('A'));
  const cond=kind==='chair'?'Aさんが委員長に選ばれる':'Aさんが委員長か副委員長のどちらかに選ばれる';
  return P(`${names.join('、')} の${N}人の中から、くじびきで委員長と副委員長を1人ずつ選びます。<br>(1) 選び方は全部で何通りありますか。<br>(2) ${cond}確率を求めなさい。`,
   `(1) ${N*(N-1)}通り　(2) ${fr(hit.length,all.length)}`,
   eqLines(`(1) 委員長の選び方が ${N} 通りあり、そのそれぞれについて副委員長の選び方が残りの ${N-1} 通りあるので　${N} × ${N-1} = ${N*(N-1)}（通り）`,`（委員長、副委員長）の順に書くと　${all.slice(0,N-1).join('、')}、…`,`(2) ${cond}のは　${hit.join('、')}　の ${hit.length} 通り`,`よって、求める確率は　${fPr(hit.length,all.length)}`),
   {model:{N,kind,hit:hit.length},blanks:['(1)','(2)']})});
/* 斜面を転がるボールの平均の速さ（基礎） */
addVariants('t3_parab','use',
 d=>{if(d!==0)return null;
  const a=pick([2,3,4,5]);const p=R(1,3),q=p+R(1,3);
  return P(`ボールが斜面を転がり始めてから ${X} 秒間に転がる距離を ${Y} m とすると、${Y} = ${a}${X}${sup(2)} という関係があります。<br>(1) 転がり始めて ${p} 秒後から ${q} 秒後までの間に転がった距離を求めなさい。<br>(2) (1)の間の平均の速さは秒速何mですか。`,
   `(1) ${a*(q*q-p*p)}m　(2) 秒速${a*(p+q)}m`,
   eqLines(`(1) ${X} = ${p} のとき ${Y} = ${a} × ${p}${sup(2)} = ${a*p*p}、${X} = ${q} のとき ${Y} = ${a} × ${q}${sup(2)} = ${a*q*q}`,`転がった距離は　${a*q*q} − ${a*p*p} = ${a*(q*q-p*p)}（m）`,`(2) 平均の速さ = (転がった距離) ÷ (かかった時間) = ${a*(q*q-p*p)} ÷ ${q-p} = ${a*(p+q)}（m/秒）`,`これは、${X} が ${p} から ${q} まで増加するときの変化の割合と等しい`),
   {model:{a,p,q},blanks:['(1)','(2)']})});
/* 5つの値から範囲と四分位範囲（基礎） */
addVariants('t2_box','read',
 d=>{if(d!==0)return null;
  const [what,u,lo]=pick([['1か月に読んだ本の冊数','冊',0],['握力の記録','kg',15],['1日の家庭学習の時間','分',20],['ハンドボール投げの記録','m',10]]);
  const mn=lo+R(0,5),q1=mn+R(2,6),md=q1+R(1,5),q3=md+R(1,5),mx=q3+R(2,8);
  return P(`ある組の生徒の${what}を調べて、箱ひげ図に表すための5つの値にまとめると、次のようになりました。<br>最小値 ${mn}${u}、第1四分位数 ${q1}${u}、中央値 ${md}${u}、第3四分位数 ${q3}${u}、最大値 ${mx}${u}<br>(1) 範囲を求めなさい。<br>(2) 四分位範囲を求めなさい。`,
   `(1) ${mx-mn}${u}　(2) ${q3-q1}${u}`,
   eqLines(`(1) 範囲 = 最大値 − 最小値 = ${mx} − ${mn} = ${mx-mn}（${u}）`,`(2) 四分位範囲 = 第3四分位数 − 第1四分位数 = ${q3} − ${q1} = ${q3-q1}（${u}）`),
   {model:{mn,q1,md,q3,mx},blanks:['(1)','(2)']})});
})();
