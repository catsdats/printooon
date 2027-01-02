/* ===== 型の追加 その3：比例・反比例、おうぎ形、データ、一次関数、y=ax² ===== */
const invT=k=>(k<0?'−':'')+'<span class="frac"><span class="top">'+Math.abs(k)+'</span><span class="bottom"><i>x</i></span></span>';
const aOverX='<span class="frac"><span class="top"><i>a</i></span><span class="bottom"><i>x</i></span></span>';
const xOver=n=>'<span class="frac"><span class="top"><i>x</i></span><span class="bottom">'+n+'</span></span>';
const divs=k=>range(1,Math.abs(k)).filter(t=>Math.abs(k)%t===0);
const AI=MI('a');

/* --- 中1 比例・反比例の利用 --- */
addVariants('t1_propg','use',
 d=>{if(d!==0)return null;const [an,ad]=pick([[2,1],[3,1],[4,1],[5,1],[-2,1],[-3,1],[-4,1],[1,2],[3,2],[2,3],[-1,2],[-3,2]]);const opts=[-6,-4,-3,-2,2,3,4,6,8].filter(t=>t%ad===0);const p=pick(opts);const r=pick(opts.concat([-8,9,10,-10]).filter(t=>t%ad===0&&t!==p));const q=an*p/ad;
  return P(`${Y} は ${X} に比例し、${X} = ${mn(p)} のとき ${Y} = ${mn(q)} です。${Y} を ${X} の式で表しなさい。また、${X} = ${mn(r)} のときの ${Y} の値を求めなさい。`,`${Y} = ${lin([an,ad],0)}、${Y} = ${fr(an*r,ad)}`,eqLines(`${Y} = ${AI}${X} とおき、${X} = ${mn(p)}、${Y} = ${mn(q)} を代入すると ${mn(q)} = ${AI} × ${pn(p)}`,...(p===1?[]:[`${cf(p)}${AI} = ${mn(q)}`]),`${AI} = ${p===1?'':mn(q)+' × '+(p<0?'('+fr(1,p)+')':fr(1,p))+' = '}${fr(an,ad)} なので ${Y} = ${lin([an,ad],0)}`,`${X} = ${mn(r)} のとき ${Y} = ${fr(an,ad)} × ${pn(r)} = ${fr(an*r,ad)}`),{blanks:['式','yの値']})},
 d=>{if(d>1)return null;const k=pick([6,8,12,18,20,24,30,36])*(d===1?pick([1,-1]):1);const ds=divs(k).filter(t=>t<=12);const cand=d===1?ds.concat(ds.map(t=>-t)):ds;const p=pick(cand);const r=pick(cand.filter(t=>t!==p));if(r===undefined)return null;
  return P(`${Y} は ${X} に反比例し、${X} = ${mn(p)} のとき ${Y} = ${mn(k/p)} です。${Y} を ${X} の式で表しなさい。また、${X} = ${mn(r)} のときの ${Y} の値を求めなさい。`,`${Y} = ${invT(k)}、${Y} = ${mn(k/r)}`,eqLines(`${Y} = ${aOverX} とおくと、${AI} = ${X}${Y} = ${pn(p)} × ${pn(k/p)} = ${mn(k)}`,`${Y} = ${invT(k)}`,`${X} = ${mn(r)} のとき ${Y} = ${Math.abs(r)===1?'':mn(k)+' × '+(r<0?'('+fr(1,r)+')':fr(1,r))+' = '}${mn(k/r)}`),{blanks:['式','yの値']})},
 d=>{if(d!==1)return null;const a=pick([4,5,6,8,10,12]),b=pick([6,8,9,10,12,15]);const V=a*b;const cs=divs(V).filter(c=>c!==b&&c>=3&&c<=30&&V/c!==a);if(!cs.length)return null;const c=pick(cs);
  return P(`空の水そうに毎分${a}Lずつ水を入れると、${b}分でいっぱいになります。毎分${X} Lずつ入れると、いっぱいになるまでに${Y}分かかるとして、${Y}を${X}の式で表しなさい。また、${c}分でいっぱいにするには、毎分何Lずつ入れればよいですか。`,`${Y} = ${invT(V)}、毎分${V/c}L`,eqLines(`水そうの容積は ${a} × ${b} = ${V}（L）`,`時間 ＝ 容積 ÷ 1分に入れる量 なので ${Y} = ${invT(V)}`,`${Y} = ${c} のとき ${c} = ${V} ÷ ${X}、${X} = ${V/c}`),{blanks:['式','毎分の量']})},
 d=>{if(d!==2)return null;const k=pick([12,18,24,36,48,60])*pick([1,-1]);const ds=divs(k).filter(t=>t<=12);if(ds.length<3)return null;let m=pick(ds),n=pick(ds.filter(t=>t>m));if(n===undefined)return null;
  const lo=k>0?k/n:k/m,hi=k>0?k/m:k/n;
  return P(`関数 ${Y} = ${invT(k)} について、${X} の変域が ${m} ≦ ${X} ≦ ${n} のとき、${Y} の変域を求めなさい。`,`${mn(lo)} ≦ ${Y} ≦ ${mn(hi)}`,eqLines(`${X} = ${m} のとき ${Y} = ${mn(k/m)}、${X} = ${n} のとき ${Y} = ${mn(k/n)}`,k>0?`比例定数が正なので、${X} が増えると ${Y} は減る`:`比例定数が負なので、${X} > 0 では ${X} が増えると ${Y} も増える`,`${mn(lo)} ≦ ${Y} ≦ ${mn(hi)}`))});

/* --- 中1 おうぎ形 --- */
addVariants('t1_plane','sector',
 d=>{if(d!==0)return null;const r=pick([2,3,4,5,6,7,8,9,10]);
  return P(`半径${r}cmの円の周の長さと面積を求めなさい。（円周率はπ）`,`周 ${piCoef(2*r,1)} cm、面積 ${piCoef(r*r,1)} cm${sup(2)}`,eqLines(`周の長さ ＝ 2π × ${r} = ${piCoef(2*r,1)}（cm）`,`面積 ＝ π × ${r}${sup(2)} = ${piCoef(r*r,1)}（cm${sup(2)}）`),{blanks:['周','面積']})},
 d=>{if(d!==1)return null;let r,th;do{r=pick([3,4,6,8,9,12]);th=pick([30,45,60,90,120,135,150,240,270])}while((2*r*th)%360);
  return P(`半径${r}cm、中心角${th}°のおうぎ形の周の長さを求めなさい。（円周率はπ）`,`(${piCoef(2*r*th,360)} + ${2*r}) cm`,eqLines(`弧の長さ ＝ 2π × ${r} × ${fr(th,360)} = ${piCoef(2*r*th,360)}（cm）`,`周の長さは、弧と半径2本の和`,`${piCoef(2*r*th,360)} + ${r} × 2 = ${piCoef(2*r*th,360)} + ${2*r}（cm）`),{fig:sectorFig(r,th,{rl:r+'cm',al:th+'°'})})},
 d=>{if(d!==2)return null;let r,th;do{r=pick([3,4,5,6,8,9,10,12]);th=pick([40,45,60,72,80,90,108,120,135,144,150,216,240])}while((r*r*th)%360||(2*r*th)%180);const S=r*r*th/360;
  return P(`半径${r}cm、面積 ${piCoef(S,1)} cm${sup(2)} のおうぎ形の中心角と弧の長さを求めなさい。（円周率はπ）`,`中心角 ${th}°、弧 ${piCoef(2*r*th,360)} cm`,eqLines(`中心角を ${X}° とすると π × ${r}${sup(2)} × ${xOver(360)} = ${piCoef(S,1)}`,`両辺を π でわって　${fr(r*r,360)}${X} = ${S}`,`${X} = ${S} × ${fr(360,r*r)} = ${th}`,`弧の長さ ＝ 2π × ${r} × ${fr(th,360)} = ${piCoef(2*r*th,360)}（cm）`),{fig:sectorFig(r,th,{rl:r+'cm',al:'?'}),blanks:['中心角','弧']})});

/* --- 中1 データの活用 --- */
addVariants('t1_data','rep',
 d=>{if(d!==0)return null;const n=pick([4,5]);const s=range(1,n-1).map(()=>R(55,95));const tot=sum(s);let A=Math.round((tot+80)/n);const last=n*A-tot;if(last<40||last>100)return null;
  return P(`Aさんの数学の小テストの点数は、1回目から${n-1}回目まで順に ${s.join('点、')}点でした。${n}回目までの平均点を${A}点にするには、${n}回目に何点をとればよいですか。`,`${last}点`,eqLines(`${n}回の合計は ${A} × ${n} = ${n*A}（点）`,`${n}回目 ＝ ${n*A} − (${s.join(' + ')}) = ${n*A} − ${tot} = ${last}（点）`))},
 d=>{if(d!==1)return null;const n=R(4,9),a=R(55,80),b=R(a-6,a+6);if(b===a)return null;const x=(n+1)*b-n*a;if(x<20||x>100)return null;
  return P(`あるグループ${n}人のテストの平均点は${a}点でした。そこに1人が加わったところ、${n+1}人の平均点は${b}点になりました。加わった人の点数は何点ですか。`,`${x}点`,eqLines(`${n}人の合計は ${a} × ${n} = ${n*a}（点）`,`${n+1}人の合計は ${b} × ${n+1} = ${(n+1)*b}（点）`,`加わった人の点数 ＝ ${(n+1)*b} − ${n*a} = ${x}（点）`))},
 d=>{if(d!==2)return null;let n1,n2,a1,a2,T,N,ok=false;for(let t=0;t<400&&!ok;t++){n1=R(12,20);n2=R(12,20);a1=R(55,80);a2=R(55,80);if(a1===a2||Math.abs(n1-n2)<3)continue;T=n1*a1+n2*a2;N=n1+n2;if((T*10)%N)continue;ok=true}if(!ok)return null;const av=T/N;
  return P(`あるクラスで数学のテストをしました。男子${n1}人の平均点は${a1}点、女子${n2}人の平均点は${a2}点でした。クラス全体の平均点を求めなさい。`,`${nice(av)}点`,eqLines(`男子の合計 ${a1} × ${n1} = ${n1*a1}（点）、女子の合計 ${a2} × ${n2} = ${n2*a2}（点）`,`全体の合計 ${n1*a1} + ${n2*a2} = ${T}（点）、人数 ${N} 人`,`平均点 ＝ ${T} ÷ ${N} = ${nice(av)}（点）`,`（男子と女子の平均点をそのまま足して2でわるのはまちがい）`))});

/* --- 中2 一次関数：式を求める --- */
addVariants('t2_linf','readgraph',
 d=>{if(d!==0)return null;const a=pick([-4,-3,-2,-1,1,2,3,4]),p=pick([-3,-2,-1,1,2,3]),b=R(-8,8);const q=a*p+b;
  return P(`傾きが ${mn(a)} で、点 (${mn(p)}, ${mn(q)}) を通る直線の式を求めなさい。`,linEq(a,1,b),eqLines(`${Y} = ${lin(a,0)} + <i>b</i> に ${X} = ${mn(p)}、${Y} = ${mn(q)} を代入`,(a===1||p===1?`${mn(q)} = ${mn(a*p)} + <i>b</i>`:`${mn(q)} = ${mn(a)} × ${pn(p)} + <i>b</i> = ${mn(a*p)} + <i>b</i>`),`<i>b</i> = ${mn(b)} なので ${linEq(a,1,b)}`))},
 d=>{if(d!==1)return null;const dd=pick([1,1,2]);const n=pick([-5,-3,-2,-1,1,2,3,5].filter(t=>dd===1||t%2));const b=R(-6,6);let p1=dd*R(-3,3),p2=dd*R(-3,3);if(p1===p2)return null;if(p1>p2)[p1,p2]=[p2,p1];const q1=n*p1/dd+b,q2=n*p2/dd+b;
  return P(`2点 (${mn(p1)}, ${mn(q1)})、(${mn(p2)}, ${mn(q2)}) を通る直線の式を求めなさい。`,linEq(n,dd,b),eqLines(`傾き ＝ (${mn(q2)} − ${pn(q1)}) ÷ (${mn(p2)} − ${pn(p1)}) = ${fr(q2-q1,p2-p1)}`,`${Y} = ${lin([n,dd],0)} + <i>b</i> に ${X} = ${mn(p1)}、${Y} = ${mn(q1)} を代入して`,`${mn(q1)} = ${dd===1?mn(n):fr(n,dd)} × ${pn(p1)} + <i>b</i>`,`<i>b</i> = ${mn(q1)} − ${dd===1?pn(n*p1):(n*p1<0?'('+fr(n*p1,dd)+')':fr(n*p1,dd))} = ${mn(b)}`,linEq(n,dd,b)))},
 d=>{if(d!==2)return null;const n=pick([-3,-2,2,3]),b=R(-6,6);const p1=R(-3,0),p2=R(1,3);const q1=n*p1+b,q2=n*p2+b;const t=pick([-5,-4,4,5,6]);const q3=n*t+b;
  return P(`3点 A(${mn(p1)}, ${mn(q1)})、B(${mn(p2)}, ${mn(q2)})、C(${MI('t')}, ${mn(q3)}) が一直線上にあるとき、${MI('t')} の値を求めなさい。`,`${MI('t')} = ${mn(t)}`,eqLines(`直線ABの傾き ＝ (${mn(q2)} − ${pn(q1)}) ÷ (${mn(p2)} − ${pn(p1)}) = ${mn(n)}`,`${Y} = ${lin(n,0)} + <i>b</i> に点Aを代入して`,`${mn(q1)} = ${n} × ${pn(p1)} + <i>b</i>`,`<i>b</i> = ${mn(q1)} − ${pn(n*p1)} = ${mn(b)}`,`直線ABは ${linEq(n,1,b)}`,`点Cもこの直線上にあるので ${mn(q3)} = ${lin(n,0,'t')}${b?(b<0?' − ':' + ')+Math.abs(b):''}`,...(b?[`${lin(n,0,'t')} = ${mn(q3-b)}`]:[]),`${MI('t')} = ${mn(t)}`))});

/* --- 中2 一次関数の利用 --- */
addVariants('t2_linf','use',
 d=>{if(d!==0)return null;const a=pick([0.1,0.2,0.3,0.4,0.5]),b=R(8,20);const w1=10*R(1,4),w2=10*R(5,9);const L1=Math.round((b+a*w1)*10)/10,L2=Math.round((b+a*w2)*10)/10;
  return P(`ばねにおもりをつるすと、ばねののびはおもりの重さに比例します。${w1}gのおもりをつるすと${nice(L1)}cm、${w2}gのおもりをつるすと${nice(L2)}cmでした。${X} gのおもりをつるしたときのばねの長さを${Y} cmとして、${Y}を${X}の式で表しなさい。また、おもりをつるさないときのばねの長さを求めなさい。`,`${Y} = ${nice(a)}${X} + ${b}、${b}cm`,eqLines(`変化の割合 ＝ (${nice(L2)} − ${nice(L1)}) ÷ (${w2} − ${w1}) = ${nice(a)}`,`${Y} = ${nice(a)}${X} + <i>b</i> に ${X} = ${w1}、${Y} = ${nice(L1)} を代入して`,`${nice(L1)} = ${nice(a)} × ${w1} + <i>b</i>`,`<i>b</i> = ${nice(L1)} − ${nice(a*w1)} = ${b}`,`おもりをつるさないときは ${X} = 0 なので ${b}cm`),{blanks:['式','長さ']})},
 d=>{if(d<1)return null;let c1,c2,r1,r2,t;for(let i=0;i<60;i++){r1=pick([20,25,30,40]);r2=pick([10,15,20].filter(v=>v<r1));t=R(10,40);c1=pick([500,800,1000,1200,1500]);c2=c1+(r1-r2)*t;if(c2%100===0)break;c2=0}if(!c2)return null;const cost=c1+r1*t;
  const q=`電話の料金プランAは基本料金${yen(c1)}円で、通話1分ごとに${r1}円かかります。プランBは基本料金${yen(c2)}円で、通話1分ごとに${r2}円かかります。`;
  const ex=[`通話時間を ${X} 分、料金を ${Y} 円とすると、A：${Y} = ${r1}${X} + ${c1}、B：${Y} = ${r2}${X} + ${c2}`,`${r1}${X} + ${c1} = ${r2}${X} + ${c2}`,`${r1-r2}${X} = ${c2-c1}、${X} = ${t}`];
  if(d===1)return P(q+'2つのプランの料金が等しくなるのは、通話時間が何分のときですか。また、そのときの料金は何円ですか。',`${t}分、${yen(cost)}円`,eqLines(...ex,`料金は ${r1} × ${t} + ${c1} = ${yen(cost)}（円）`),{blanks:['時間','料金']});
  return P(q+'プランBのほうが安くなるのは、通話時間が何分より長いときですか。',`${t}分より長いとき`,eqLines(...ex,`1分ごとの料金はBのほうが安いので、${t}分より長く話すとBのほうが安くなる`))});

/* --- 中3 y = ax² --- */
addVariants('t3_parab','use',
 d=>{if(d!==0)return null;const a=R(1,5),p=R(2,4),r=pick(range(3,8).filter(t=>t!==p));
  return P(`ボールが斜面を転がり始めてから ${X} 秒間に転がる距離を ${Y} m とすると、${Y} は ${X} の2乗に比例します。転がり始めてから${p}秒間に${a*p*p}m転がりました。${Y} を ${X} の式で表しなさい。また、${r}秒間に転がる距離を求めなさい。`,`${Y} = ${cf(a)}${X}${sup(2)}、${a*r*r}m`,eqLines(`${Y} = ${AI}${X}${sup(2)} に ${X} = ${p}、${Y} = ${a*p*p} を代入して ${a*p*p} = ${p*p}${AI}、${AI} = ${a}`,`${X} = ${r} のとき ${Y} = ${a===1?'':a+' × '}${r}${sup(2)} = ${a*r*r}`),{blanks:['式','距離']})},
 d=>{if(d!==1)return null;const a=R(1,5),p=R(1,4),q=R(p+1,p+4),r=pick(range(2,9).filter(t=>t!==p&&t!==q));const D=a*(q*q-p*p);
  return P(`ボールが斜面を転がり始めてから ${X} 秒間に転がる距離を ${Y} m とすると、${Y} は ${X} の2乗に比例します。このボールは、転がり始めて${p}秒後から${q}秒後までの間に${D}m転がりました。${Y} を ${X} の式で表しなさい。また、転がり始めてから${r}秒間に転がる距離を求めなさい。`,`${Y} = ${cf(a)}${X}${sup(2)}、${a*r*r}m`,eqLines(`${Y} = ${AI}${X}${sup(2)} とすると、${p}秒後までに ${p===1?'':p*p}${AI} m、${q}秒後までに ${q*q}${AI} m 転がる`,`その差が ${D}m なので　${q*q}${AI} − ${p===1?'':p*p}${AI} = ${D}、${q*q-p*p}${AI} = ${D}、${AI} = ${a}`,`${X} = ${r} のとき　${Y} = ${a} × ${r}${sup(2)} = ${a*r*r}`),{blanks:['式','距離']})});
addVariants('t3_parab','graph',
 d=>{if(d!==2)return null;const [an,ad]=pick([[1,1],[2,1],[1,2],[3,1],[1,3],[-1,1],[-2,1],[-1,2]]);let m,n;do{m=R(-3,3);n=R(m+1,6)}while(m+n===0||(an*(m+n))%ad);const k=an*(m+n)/ad;const c=R(-5,5);
  return P(`関数 ${Y} = ${AI}${X}${sup(2)} について、${X} の値が ${mn(m)} から ${mn(n)} まで増加するときの変化の割合は、一次関数 ${linEq(k,1,c)} の変化の割合と等しくなります。${AI} の値を求めなさい。`,`${AI} = ${fr(an,ad)}`,eqLines(`一次関数の変化の割合は傾きと同じで ${mn(k)}`,`${Y} = ${AI}${X}${sup(2)} の変化の割合 ＝ (${n*n?(n*n===1?'':n*n)+AI:'0'} − ${m*m?(m*m===1?'':m*m)+AI:'0'}) ÷ (${mn(n)} − ${pn(m)}) = ${cf(m+n)}${AI}`,`${cf(m+n)}${AI} = ${mn(k)} より ${AI} = ${fr(an,ad)}`))});
