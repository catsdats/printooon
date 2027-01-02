/* --- 一気に追加170：方程式の文章題・比例と反比例・平面図形のまだ無かった型 --- */
(function(){
const yen=n=>n.toLocaleString('ja-JP');
const fx=k=>`<span class="frac"><span class="top">${k}</span><span class="bottom"><i>x</i></span></span>`;
const xf=n=>n===1?X:`<span class="frac"><span class="top"><i>x</i></span><span class="bottom">${n}</span></span>`;
const pc=s=>`<span class="frac"><span class="top">${s}</span><span class="bottom">100</span></span>`;
const co=n=>n===1?'':n===-1?'−':mn(n);
const sg=n=>n<0?' − '+(-n):' + '+n;
const lcm=(a,b)=>a/gcd(a,b)*b;

/* ===== 方程式の文章題 ===== */
/* 3人でお金を出し合う（基礎） */
addVariants('t1_eqword','cost',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const x=R(20,150)*10,a=R(1,5)*100,b=R(1,5)*50;const T=3*x+2*a+b;if(T>6000)continue;
   const [g1,g2,g3]=pick([['兄','姉','弟'],['姉','兄','妹'],['Aさん','Bさん','Cさん']]);
   return P(`${yen(T)}円のプレゼントを、${g1}、${g2}、${g3}の3人でお金を出し合って買います。${g2}は${g3}より${a}円多く、${g1}は${g2}より${b}円多く出すことにしました。3人はそれぞれ何円ずつ出せばよいですか。`,
    `${g1} ${yen(x+a+b)}円、${g2} ${yen(x+a)}円、${g3} ${yen(x)}円`,
    eqLines(`${g3}が出す金額を ${X} 円とすると、${g2}は (${X} + ${a}) 円、${g1}は (${X} + ${a+b}) 円`,`${X} + (${X} + ${a}) + (${X} + ${a+b}) = ${T}`,`3${X} + ${2*a+b} = ${T}`,`3${X} = ${T-2*a-b}`,`${X} = ${x}`,`${g2}は ${x+a} 円、${g1}は ${x+a+b} 円で、合計 ${T} 円になり問題に合っている`),
    {model:{x,a,b},blanks:[g1,g2,g3]})}return null});

/* 2つの店の値引きのしかたを比べる（標準） */
addVariants('t1_eqword','cost',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const p=R(1,3),x=R(8,60)*100;const c=x*p/10;if(c%50||c<100)continue;
   const g=gcd(10-p,10),den=10/g,num=(10-p)/g;
   return P(`ある品物を、A店では定価の${p}割引きで、B店では定価から${c}円引きで売っています。<br>(1) 定価が何円の品物のとき、A店とB店の代金が等しくなりますか。<br>(2) 定価が(1)で求めた金額より高い品物は、A店とB店のどちらで買う方が安くなりますか。`,
    `(1) ${yen(x)}円　(2) A店`,
    eqLines(`(1) 定価を ${X} 円とすると、A店の代金は ${fr(10-p,10)}${X} 円、B店の代金は (${X} − ${c}) 円`,`${fr(10-p,10)}${X} = ${X} − ${c}`,`両辺に ${den} をかけて　${co(num)}${X} = ${co(den)}${X} − ${c*den}`,`${co(num-den)}${X} = ${mn(-c*den)}`,`${X} = ${x}`,`(2) 定価が ${yen(x)} 円より高いと、A店の値引き額 ${fr(p,10)}${X} 円は ${c} 円より大きくなるので、A店の方が安い`),
    {model:{p,x},blanks:['(1)','(2)']})}return null});

/* 時間差をつけて向かい合って出発し、出会う（標準） */
addVariants('t1_eqword','speed',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=pick([60,65,70,75,80]),b=pick([50,55,60,70,80,90]),w=R(3,12),x=R(4,25);const L=a*(x+w)+b*x;if(L>4000||L%10)continue;
   return P(`A地点とB地点は${yen(L)}mはなれています。兄はA地点からB地点に向かって分速${a}mで歩き始めました。その${w}分後に、弟はB地点からA地点に向かって分速${b}mで歩き始めました。<br>(1) 2人が出会うのは、弟が出発してから何分後ですか。<br>(2) 2人が出会う地点は、A地点から何mのところですか。`,
    `(1) ${x}分後　(2) ${yen(a*(x+w))}m`,
    eqLines(`(1) 弟が出発してから ${X} 分後に出会うとすると、兄は (${X} + ${w}) 分歩いている`,`2人の歩いた道のりの和がA地点とB地点の間の道のりになるので`,`${a}(${X} + ${w}) + ${b}${X} = ${L}`,`${a}${X} + ${a*w} + ${b}${X} = ${L}`,`${a+b}${X} = ${L-a*w}`,`${X} = ${x}`,`(2) 兄が歩いた道のりだから　${a} × (${x} + ${w}) = ${a*(x+w)}（m）`),
    {model:{a,b,w,x},blanks:['(1)','(2)']})}return null});

/* 流れのある川を船で往復する（発展） */
addVariants('t1_eqword','speed',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const v=R(6,20),c=R(1,4);if(v-c<3)continue;const u=v-c,w=v+c,L=lcm(u,w);const k=R(1,4);const x=L*k;if(x>72)continue;const T=x/u+x/w;if(!Number.isInteger(T)||T>12)continue;
   return P(`静水での速さが時速${v}kmの船で、川の上流にあるA地点と下流にあるB地点の間を往復したところ、全部で${T}時間かかりました。川の流れの速さを時速${c}kmとするとき、A地点とB地点の間の道のりを求めなさい。`,
    `${x}km`,
    eqLines(`上りの速さは　時速 (${v} − ${c}) km ＝ 時速 ${u}km、下りの速さは　時速 (${v} + ${c}) km ＝ 時速 ${w}km`,`A地点とB地点の間の道のりを ${X} km とすると`,`${xf(u)} + ${xf(w)} = ${T}`,`両辺に ${L} をかけて　${co(L/u)}${X} + ${co(L/w)}${X} = ${T*L}`,`${co(L/u+L/w)}${X} = ${T*L}`,`${X} = ${x}`),
    {model:{v,c,T},blanks:['答え']})}return null});

/* 2つの列車のすれちがい（発展） */
addVariants('t1_eqword','speed',
 d=>{if(d!==2)return null;
  for(let t=0;t<400;t++){const v1=R(12,25),x=R(12,28),T=R(6,15),L1=R(10,30)*10;const L2=(v1+x)*T-L1;if(L2<80||L2>360||L2%10||x===v1)continue;
   return P(`長さ${L1}mの上りの列車が、秒速${v1}mで走っています。この列車と、向かい側から走ってきた長さ${L2}mの下りの列車が、出会ってから完全にすれちがうまでに${T}秒かかりました。下りの列車の速さは秒速何mですか。`,
    `秒速${x}m`,
    eqLines(`下りの列車の速さを秒速 ${X} m とする`,`出会ってからすれちがい終わるまでに2つの列車が進む道のりの和は、2つの列車の長さの和に等しいので`,`(${v1} + ${X}) × ${T} = ${L1} + ${L2}`,`${v1*T} + ${T}${X} = ${L1+L2}`,`${T}${X} = ${L1+L2-v1*T}`,`${X} = ${x}`),
    {model:{v1,x,T,L1},blanks:['答え']})}return null});

/* 年齢の和と、何年後の倍数（標準） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const c=R(4,15),n=R(2,12),k=R(2,3);const f=k*(c+n)-n;if(f-c<20||f>50)continue;const S=f+c;const g=pick(['父','母']);
   return P(`現在、${g}と子どもの年齢の和は${S}歳です。${n}年後には、${g}の年齢が子どもの年齢の${k}倍になります。現在の${g}と子どもの年齢をそれぞれ求めなさい。`,
    `${g} ${f}歳、子ども ${c}歳`,
    eqLines(`現在の子どもの年齢を ${X} 歳とすると、${g}の年齢は (${S} − ${X}) 歳`,`${n}年後の年齢について　(${S} − ${X}) + ${n} = ${k}(${X} + ${n})`,`${S+n} − ${X} = ${k}${X} + ${k*n}`,`−${k+1}${X} = ${mn(k*n-S-n)}`,`${X} = ${c}`,`${g}は ${S} − ${c} = ${f}（歳）。${n}年後は ${f+n} 歳と ${c+n} 歳で、${k}倍になっている`),
    {model:{c,n,k},blanks:[g,'子ども']})}return null});

/* 比と差がわかっている人数（標準） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const [a,b]=pick([[2,3],[3,4],[4,5],[5,6],[3,5],[5,7],[7,8],[4,7]]);const m=R(3,25);const tot=(a+b)*m;if(tot>240||tot<30)continue;const dd=(b-a)*m;
   const sw=R(0,1);const [s1,s2]=sw?['男子','女子']:['女子','男子'];
   return P(`ある中学校の1年生の${s1}と${s2}の人数の比は ${a} : ${b} で、${s2}は${s1}より ${dd} 人多いそうです。1年生は全部で何人ですか。`,
    `${tot}人`,
    eqLines(`${s1}の人数を ${X} 人とすると、${s2}は (${X} + ${dd}) 人`,`${X} : (${X} + ${dd}) = ${a} : ${b}`,`${b}${X} = ${a}(${X} + ${dd})`,`${b}${X} = ${a}${X} + ${a*dd}`,`${co(b-a)}${X} = ${a*dd}`,`${X} = ${a*m}`,`${s2}は ${a*m} + ${dd} = ${b*m}（人）なので、全部で ${a*m} + ${b*m} = ${tot}（人）`),
    {model:{a,b,m},blanks:['答え']})}return null});

/* 原価に利益を見込んで定価、○円引きで売る（標準） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const p=R(2,5),x=R(5,40)*100;const up=x*p/10;const c=R(5,up/10-3)*10;const Pf=up-c;if(c<50||Pf<30)continue;
   return P(`ある品物に、原価の${p}割の利益を見込んで定価をつけました。しかし、売れなかったので、定価から${c}円引きで売ったところ、利益は${Pf}円でした。この品物の原価を求めなさい。`,
    `${yen(x)}円`,
    eqLines(`原価を ${X} 円とすると、定価は ${fr(10+p,10)}${X} 円、売った値段は (${fr(10+p,10)}${X} − ${c}) 円`,`利益 ＝ 売った値段 − 原価 だから`,`${fr(10+p,10)}${X} − ${c} − ${X} = ${Pf}`,`${fr(p,10)}${X} = ${Pf+c}`,`${X} = ${Pf+c} × ${fr(10,p)} = ${x}`),
    {model:{p,x,c},blanks:['答え']})}return null});

/* 食塩水：濃度がわからない方を求める（標準） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==1)return null;
  for(let t=0;t<400;t++){const w1=pick([100,150,200,300,400]),w2=pick([100,200,300,400,500]),c=R(2,15),x=R(2,20);if(x===c)continue;const s=x*w1+c*w2;if(s%(w1+w2))continue;const r=s/(w1+w2);if(r===c||r===x)continue;
   return P(`${w1}gの食塩水Aと、${c}%の食塩水${w2}gを混ぜたところ、${r}%の食塩水ができました。食塩水Aの濃度は何%ですか。`,
    `${x}%`,
    eqLines(`食塩水Aの濃度を ${X} % とする`,`混ぜる前と後で、ふくまれる食塩の重さは変わらないので`,`${w1} × ${pc(X)} + ${w2} × ${pc(c)} = ${w1+w2} × ${pc(r)}`,`両辺に 100 をかけて　${w1}${X} + ${c*w2} = ${r*(w1+w2)}`,`${w1}${X} = ${r*(w1+w2)-c*w2}`,`${X} = ${x}`),
    {model:{w1,w2,c,x},blanks:['答え']})}return null});

/* 毎月の貯金（標準） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==1)return null;
  for(let t=0;t<400;t++){const x=R(3,20);const eq=R(0,1);let A,B,a,b;
   if(eq){a=R(3,15)*100;b=R(2,14)*100;if(a<=b)continue;A=R(5,40)*100;B=A+(a-b)*x;if(B>9000)continue}
   else{a=R(2,12)*100;b=R(2,8)*100;if(2*b===a)continue;B=R(5,30)*100;A=2*B+(2*b-a)*x;if(A<500||A>12000||A===2*B)continue}
   const q=eq?'兄と弟の貯金額が等しくなるのは何か月後ですか。':'兄の貯金額が弟の貯金額のちょうど2倍になるのは何か月後ですか。';
   const ex=eq?[`${A} + ${a}${X} = ${B} + ${b}${X}`,`${a-b}${X} = ${B-A}`]:[`${A} + ${a}${X} = 2(${B} + ${b}${X})`,`${A} + ${a}${X} = ${2*B} + ${2*b}${X}`,`${co(a-2*b)}${X} = ${mn(2*B-A)}`];
   return P(`現在、兄の貯金は${yen(A)}円、弟の貯金は${yen(B)}円です。来月から、兄は毎月${yen(a)}円ずつ、弟は毎月${yen(b)}円ずつ貯金していきます。${q}`,
    `${x}か月後`,
    eqLines(`${X} か月後とすると、兄の貯金は (${A} + ${a}${X}) 円、弟の貯金は (${B} + ${b}${X}) 円`,...ex,`${X} = ${x}`,`${x}か月後は、兄 ${yen(A+a*x)}円、弟 ${yen(B+b*x)}円で問題に合っている`),
    {model:{A,B,a,b,eq},blanks:['答え']})}return null});

/* ===== 比例・反比例 ===== */
/* いろいろな数量の関係を式に表し、比例・反比例を見分ける（基礎） */
const SIT=[
 ['比',()=>{const a=pick([60,80,90,120,150]);return [`1本${a}円のえんぴつを ${X} 本買ったときの代金 ${Y} 円`,`${Y} = ${a}${X}`]}],
 ['比',()=>[`1辺の長さが ${X} cm の正方形の周の長さ ${Y} cm`,`${Y} = 4${X}`]],
 ['比',()=>{const v=pick([3,4,5,40,60]);return [`時速 ${v}km で ${X} 時間進んだときの道のり ${Y} km`,`${Y} = ${v}${X}`]}],
 ['比',()=>{const h=pick([4,6,8,10]);return [`底辺が ${X} cm、高さが ${h}cm の三角形の面積 ${Y} cm${sup(2)}`,`${Y} = ${co(h/2)}${X}`]}],
 ['反',()=>{const s=pick([12,18,20,24,30,36]);return [`面積が ${s}cm${sup(2)} の長方形の、縦の長さが ${X} cm のときの横の長さ ${Y} cm`,`${Y} = ${fx(s)}`]}],
 ['反',()=>{const L=pick([12,18,20,24,30]);return [`${L}km の道のりを時速 ${X} km で進むときにかかる時間 ${Y} 時間`,`${Y} = ${fx(L)}`]}],
 ['反',()=>{const v=pick([20,24,30,36,60]);return [`${v}L 入る水そうに、毎分 ${X} L ずつ水を入れるとき、いっぱいになるまでにかかる時間 ${Y} 分`,`${Y} = ${fx(v)}`]}],
 ['反',()=>{const n=pick([24,30,36,40,48]);return [`${n}枚の色紙を ${X} 人で同じ枚数ずつ分けたときの1人分の枚数 ${Y} 枚`,`${Y} = ${fx(n)}`]}],
 ['無',()=>{const L=pick([50,80,100,120]);return [`長さ ${L}cm のひもから ${X} cm 切り取ったときの残りの長さ ${Y} cm`,`${Y} = ${L} − ${X}`]}],
 ['無',()=>{const T=pick([500,1000,2000]);return [`${yen(T)}円持っていて、${X} 円使ったときの残りの金額 ${Y} 円`,`${Y} = ${T} − ${X}`]}],
 ['無',()=>{const n=pick([3,4,5]),b=pick([100,120,150]);return [`1個 ${X} 円のパンを ${n} 個と、${b}円の牛乳を1本買ったときの代金 ${Y} 円`,`${Y} = ${n}${X} + ${b}`]}],
 ['無',()=>{return [`1辺の長さが ${X} cm の正方形の面積 ${Y} cm${sup(2)}`,`${Y} = ${X}${sup(2)}`]}]
];
addVariants('t1_propg','use',
 d=>{if(d!==0)return null;
  const by=k=>SIT.map((s,i)=>i).filter(i=>SIT[i][0]===k);const pk=[pick(by('比')),pick(by('反')),pick(by('無'))];
  let e;do{e=R(0,7)}while(pk.includes(e));pk.push(e);const ord=shuffle(pk);const items=ord.map(i=>[SIT[i][0],...SIT[i][1]()]);
  const K=KANA.slice(0,4);const ofk=k=>K.filter((_,i)=>items[i][0]===k).join('、');
  return P(`次のア〜エについて、${Y} を ${X} の式で表しなさい。また、${Y} が ${X} に比例するもの、反比例するものを、それぞれすべて選びなさい。<br>${items.map((it,i)=>`${K[i]} ${it[1]}`).join('<br>')}`,
   `${items.map((it,i)=>`${K[i]} ${it[2]}`).join('　')}　比例：${ofk('比')}　反比例：${ofk('反')}`,
   eqLines(`${Y} = <i>a</i>${X} の形なら比例、${Y} = ${fx('<i>a</i>')} の形なら反比例`,...items.map((it,i)=>`${K[i]} ${it[2]} → ${it[0]==='比'?'比例':it[0]==='反'?'反比例':'比例でも反比例でもない'}`)),
   {model:{ord},blanks:[...K,'比例','反比例']})});

/* x が n 倍になると y は何倍か（基礎） */
addVariants('t1_propg','use',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const p1=R(1,6),k=pick([-4,-3,-2,2,3,4,5]),n=R(2,4);const q1=p1*k;
   const K=pick([12,18,24,30,36,-12,-18,-24,-36]);const ds=[1,2,3,4,6].filter(v=>Math.abs(K)%v===0&&Math.abs(K/v)>1);const p2=pick(ds);const q2=K/p2;const m=R(2,4);if(q2%m)continue;
   return P(`次の問いに答えなさい。<br>(1) ${Y} は ${X} に比例し、${X} = ${p1} のとき ${Y} = ${mn(q1)} です。${X} の値が ${n} 倍になると、${Y} の値は何倍になりますか。また、そのときの ${Y} の値を求めなさい。<br>(2) ${Y} は ${X} に反比例し、${X} = ${p2} のとき ${Y} = ${mn(q2)} です。${X} の値が ${m} 倍になると、${Y} の値は何倍になりますか。また、そのときの ${Y} の値を求めなさい。`,
    `(1) ${n}倍、${Y} = ${mn(q1*n)}　(2) ${fr(1,m)}倍、${Y} = ${mn(q2/m)}`,
    eqLines(`(1) 比例では、${X} の値が ${n} 倍になると ${Y} の値も ${n} 倍になる　　${pn(q1)} × ${n} = ${mn(q1*n)}`,`(2) 反比例では、${X} の値が ${m} 倍になると ${Y} の値は ${fr(1,m)} 倍になる　　${pn(q2)} × ${fr(1,m)} = ${mn(q2/m)}`),
    {model:{p1,k,n,p2,K,m},blanks:['(1)','(2)']})}return null});

/* 比例の変域（標準） */
addVariants('t1_propg','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const [an,ad]=pick([[2,1],[3,1],[4,1],[-2,1],[-3,1],[-4,1],[1,2],[-1,2],[3,2],[-3,2],[2,3],[-2,3]]);
   const p=ad*pick([1,2,3,-1,-2]),q=an*p/ad;const s=ad*R(-4,1),tt=ad*R(1,4);if(s>=tt||s===0&&tt===0)continue;const ys=an*s/ad,yt=an*tt/ad;const lo=Math.min(ys,yt),hi=Math.max(ys,yt);if(Math.abs(lo)>30||Math.abs(hi)>30)continue;
   return P(`${Y} は ${X} に比例し、${X} = ${mn(p)} のとき ${Y} = ${mn(q)} です。${X} の変域が ${mn(s)} ≦ ${X} ≦ ${mn(tt)} のとき、${Y} の変域を求めなさい。`,
    `${mn(lo)} ≦ ${Y} ≦ ${mn(hi)}`,
    eqLines(`${Y} = <i>a</i>${X} に ${X} = ${mn(p)}、${Y} = ${mn(q)} を代入して　${mn(q)} = ${p===1?'':p===-1?'−':pn(p)}<i>a</i>　　<i>a</i> = ${fr(an,ad)}`,`式は　${Y} = ${lin([an,ad],0)}`,`${X} = ${mn(s)} のとき ${Y} = ${mn(ys)}、${X} = ${mn(tt)} のとき ${Y} = ${mn(yt)}`,an<0?`<i>a</i> ＜ 0 なので、${X} の値が増加すると ${Y} の値は減少する。よって　${mn(lo)} ≦ ${Y} ≦ ${mn(hi)}`:`<i>a</i> ＞ 0 なので、${X} の値が増加すると ${Y} の値も増加する。よって　${mn(lo)} ≦ ${Y} ≦ ${mn(hi)}`),
    {model:{an,ad,p,s,tt},blanks:['答え']})}return null});

/* 長方形の辺上を動く点と三角形の面積（発展） */
addVariants('t1_propg','use',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const h=R(3,10),w=R(6,16),s=R(1,3);if(w%s||w/s<3)continue;const T=w/s;const x0=R(1,T-1);const S=h*s*x0/2;if(!Number.isInteger(S))continue;
   const bp=s===1?X:`${s}${X}`;
   return P(`長方形ABCDで、AB = ${h}cm、BC = ${w}cm です。点Pは頂点Bを出発し、辺BC上を毎秒 ${s}cm の速さで頂点Cまで動きます。点Pが頂点Bを出発してから ${X} 秒後の△ABPの面積を ${Y} cm${sup(2)} とします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) ${X} の変域を求めなさい。<br>(3) △ABPの面積が ${S}cm${sup(2)} になるのは、点Pが頂点Bを出発してから何秒後ですか。`,
    `(1) ${Y} = ${lin([h*s,2],0)}　(2) 0 ≦ ${X} ≦ ${T}　(3) ${x0}秒後`,
    eqLines(`(1) ${X} 秒後の BP の長さは ${bp} cm。△ABPは、底辺 BP、高さ AB = ${h}cm の三角形だから`,`${Y} = ${bp} × ${h} × ${fr(1,2)} = ${lin([h*s,2],0)}`,`(2) 点PがCに着くのは　${s===1?`${w} 秒後`:`${w} × ${fr(1,s)} = ${T}（秒後）`}　よって　0 ≦ ${X} ≦ ${T}`,`(3) ${Y} = ${S} を代入して　${S} = ${lin([h*s,2],0)}　　${X} = ${S} × ${fr(2,h*s)} = ${x0}`,`${x0} は (2) の変域にふくまれるので、問題に合っている`),
    {model:{h,w,s,x0},blanks:['(1)','(2)','(3)']})}return null});

/* 式だけからグラフの特徴を選ぶ（基礎） */
addVariants('t1_propg','readgraph',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const a1=pick([[2,1],[3,1],[1,2],[4,1]]),a2=pick([[-2,1],[-3,1],[-1,3],[-1,1]]);const k1=pick([6,8,12,18]),k2=-pick([6,8,12,16]);
   const fs=shuffle([['p',a1],['p',a2],['i',k1],['i',k2]]);const val=(f,x)=>f[0]==='p'?f[1][0]*x/f[1][1]:f[1]/x;
   const tg=fs[R(0,3)];let px=pick([1,2,3,4,6]);if(tg[0]==='p')px=tg[1][1]*pick([1,2,3]);const py=val(tg,px);if(!Number.isInteger(py))continue;
   const hit=fs.filter(f=>val(f,px)===py);if(hit.length!==1)continue;
   const K=KANA.slice(0,4);const sh=f=>f[0]==='p'?`${Y} = ${lin(f[1],0)}`:`${Y} = ${f[1]<0?'−':''}${fx(Math.abs(f[1]))}`;
   const sel=fn=>K.filter((_,i)=>fn(fs[i])).join('、');
   const isP=f=>f[0]==='p',dn=f=>f[0]==='p'&&f[1][0]<0,on=f=>f===tg,inc=f=>f[0]==='p'?f[1][0]>0:f[1]<0;
   return P(`次のア〜エの関数について、下の(1)〜(4)にあてはまるものを、それぞれすべて選びなさい。<br>${fs.map((f,i)=>`${K[i]} ${sh(f)}`).join('　')}<br>(1) グラフが原点を通る直線になるもの<br>(2) グラフが右下がりの直線になるもの<br>(3) グラフが点 (${px}, ${mn(py)}) を通るもの<br>(4) ${X} ＞ 0 の範囲で、${X} の値が増加すると ${Y} の値も増加するもの`,
    `(1) ${sel(isP)}　(2) ${sel(dn)}　(3) ${sel(on)}　(4) ${sel(inc)}`,
    eqLines(`(1) 比例 ${Y} = <i>a</i>${X} のグラフは原点を通る直線`,`(2) 比例のグラフは、<i>a</i> ＜ 0 のとき右下がり`,`(3) ${X} = ${px} を代入して ${Y} = ${mn(py)} になるもの`,`(4) 比例では <i>a</i> ＞ 0 のとき、反比例では <i>a</i> ＜ 0 のとき、${X} ＞ 0 の範囲で ${X} が増加すると ${Y} も増加する`),
    {model:{fs:fs.map(f=>f[0]+f[1]),px},blanks:['(1)','(2)','(3)','(4)']})}return null});

/* 反比例のグラフ上の点から軸に垂線をひいてできる長方形（発展） */
addVariants('t1_propg','readgraph',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const a=pick([6,8,10,12,16,18,20,24]);const p=R(2,9),q=R(2,9);if(p===q||a%q||a%p)continue;
   return P(`反比例 ${Y} = ${fx('<i>a</i>')}（<i>a</i> ＞ 0）のグラフ上に、${X} 座標が正である点Pがあります。点Pから ${X} 軸、${Y} 軸にそれぞれ垂線をひき、${X} 軸、${Y} 軸との交点をA、Bとすると、長方形OAPBの面積は ${a}cm${sup(2)} でした。原点をO、座標の1目もりを1cmとします。<br>(1) <i>a</i> の値を求めなさい。<br>(2) 点Pの ${X} 座標が ${p} のとき、点Pの ${Y} 座標を求めなさい。<br>(3) このグラフ上の、${X} 座標が ${q} である点をQとします。点Qから ${X} 軸に垂線をひき、${X} 軸との交点をCとするとき、△OCQの面積を求めなさい。`,
    `(1) <i>a</i> = ${a}　(2) ${fr(a,p)}　(3) ${fr(a,2)}cm${sup(2)}`,
    eqLines(`(1) 点Pの ${X} 座標を <i>t</i> とすると、P(<i>t</i>, ${fx('<i>a</i>').replace('<i>x</i>','<i>t</i>')})`,`長方形OAPBの面積は　OA × AP = <i>t</i> × ${fx('<i>a</i>').replace('<i>x</i>','<i>t</i>')} = <i>a</i>　なので　<i>a</i> = ${a}`,`(2) ${Y} = ${fx(a)} に ${X} = ${p} を代入して　${Y} = ${a} × ${fr(1,p)} = ${fr(a,p)}`,`(3) Q(${q}, ${fr(a,q)}) だから　OC = ${q}、CQ = ${fr(a,q)}`,`△OCQ = ${q} × ${fr(a,q)} × ${fr(1,2)} = ${fr(a,2)}（cm${sup(2)}）`),
    {model:{a,p,q},blanks:['(1)','(2)','(3)']})}return null});

/* 変域のある比例のグラフ（標準） */
addVariants('t1_propg','draw',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const [an,ad]=pick([[2,1],[-2,1],[3,1],[-3,1],[-1,1],[1,2],[-1,2],[2,3],[-2,3],[3,2],[-3,2]]);const s=ad*R(-5,2),e=ad*R(-1,5);if(e-s<3||s<-6||e>6)continue;
   const ys=an*s/ad,ye=an*e/ad;if(Math.abs(ys)>6||Math.abs(ye)>6)continue;const lo=Math.min(ys,ye),hi=Math.max(ys,ye);
   const f=plane([-6,6],[-6,6],4.2),g=plane([-6,6],[-6,6],4.2);plot(g,x=>an*x/ad,s,e,{w:0.6});g.dot(g.T(V(s,ys)),{r:0.7});g.dot(g.T(V(e,ye)),{r:0.7});
   return P(`関数 ${Y} = ${lin([an,ad],0)}（${mn(s)} ≦ ${X} ≦ ${mn(e)}）について、次の問いに答えなさい。<br>(1) グラフを右の図にかきなさい。<br>(2) ${Y} の変域を求めなさい。`,
    `(1) 右の図　(2) ${mn(lo)} ≦ ${Y} ≦ ${mn(hi)}`,
    eqLines(`(1) ${X} = ${mn(s)} のとき ${Y} = ${mn(ys)}、${X} = ${mn(e)} のとき ${Y} = ${mn(ye)}`,`2点 (${mn(s)}, ${mn(ys)})、(${mn(e)}, ${mn(ye)}) を結ぶ線分をかく（両はしの点もふくむ）`,`(2) グラフの両はしの ${Y} 座標から　${mn(lo)} ≦ ${Y} ≦ ${mn(hi)}`),
    {fig:f.svg(),afig:g.svg(),blanks:['(1)','(2)'],draw:1,model:{an,ad,s,e}})}return null});

/* 点を座標平面にかき入れる（基礎） */
addVariants('t1_propg','coord',
 d=>{if(d!==0)return null;
  const nz=()=>pick([-4,-3,-2,-1,1,2,3,4]);const sgn=shuffle([[1,1],[-1,1],[-1,-1],[1,-1]]);
  const qd=sg=>{let x,y;do{x=sg[0]*R(1,3);y=sg[1]*R(1,3)}while(x===-1&&y===-1);return [x,y]};const pts=[[nz(),0],[0,nz()],qd(sgn[0]),qd(sgn[1])];const ord=shuffle(pts);const nm=['A','B','C','D'];
  const f=plane([-5,5],[-5,5],4.4),g=plane([-5,5],[-5,5],4.4);ord.forEach(([x,y],i)=>{g.dot(g.T(V(x,y)));g.text(vadd(g.T(V(x,y)),V(2.2,-2.2)),nm[i],{size:3.3})});
  return P(`次の点を、右の図にかき入れなさい。<br>${ord.map(([x,y],i)=>`${nm[i]}(${mn(x)}, ${mn(y)})`).join('　')}`,'右の図',
   eqLines(`原点から、${X} 座標の分だけ右（負の数なら左）へ、${Y} 座標の分だけ上（負の数なら下）へ進んだ点をとる`,`${X} 座標が 0 の点は ${Y} 軸上に、${Y} 座標が 0 の点は ${X} 軸上にある`),
   {fig:f.svg(),afig:g.svg(),draw:1,model:{ord}})});

/* x 軸・y 軸に平行な2点間の距離（基礎） */
addVariants('t1_propg','coord',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const y=R(-6,6),x1=-R(1,7),x2=R(1,7);const x=R(-6,6),y1=R(-7,6),y2=R(-6,7);if(y1>=y2||y2-y1<2)continue;
   const [ax,bx]=R(0,1)?[x1,x2]:[x2,x1];
   return P(`次の2点の間の距離を求めなさい。座標の1目もりを1cmとします。<br>(1) A(${mn(ax)}, ${mn(y)})、B(${mn(bx)}, ${mn(y)})　(2) C(${mn(x)}, ${mn(y2)})、D(${mn(x)}, ${mn(y1)})`,
    `(1) ${x2-x1}cm　(2) ${y2-y1}cm`,
    eqLines(`(1) ${Y} 座標が等しいので、線分ABは ${X} 軸に平行。${X} 座標の差を求めて　${mn(x2)} − ${pn(x1)} = ${x2-x1}（cm）`,`(2) ${X} 座標が等しいので、線分CDは ${Y} 軸に平行。${Y} 座標の差を求めて　${mn(y2)} − ${pn(y1)} = ${y2-y1}（cm）`),
    {model:{x1,x2,y1,y2},blanks:['(1)','(2)']})}return null});

/* x 軸上の点Pで三角形の面積を決める（発展） */
addVariants('t1_propg','coord',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const p=R(-6,6),q=pick([-1,1])*R(2,8),b=R(-6,6),k=R(2,10);const S=k*Math.abs(q)/2;if(!Number.isInteger(S))continue;const x1=b-k,x2=b+k;
   return P(`座標平面上に、2点A(${mn(p)}, ${mn(q)})、B(${mn(b)}, 0) があります。${X} 軸上に点Pをとり、△ABPの面積が ${S}cm${sup(2)} になるようにします。点Pの座標をすべて求めなさい。座標の1目もりを1cmとします。`,
    `(${mn(x1)}, 0)、(${mn(x2)}, 0)`,
    eqLines(`点B、Pはどちらも ${X} 軸上にあるので、△ABPの底辺を BP とすると、高さは点Aと ${X} 軸との距離 ${Math.abs(q)}cm`,`BP × ${Math.abs(q)} × ${fr(1,2)} = ${S}`,...(Math.abs(q)===2?[`BP = ${k}（cm）`]:[`${fr(Math.abs(q),2)}BP = ${S}`,`BP = ${S} × ${fr(2,Math.abs(q))} = ${k}（cm）`]),`点Pは、点Bから左右に ${k} だけはなれた点だから　${mn(b)} − ${k} = ${mn(x1)}、${mn(b)} + ${k} = ${mn(x2)}`,`よって P(${mn(x1)}, 0)、(${mn(x2)}, 0)`),
    {model:{p,q,b,k},blanks:['答え']})}return null});

/* ===== 平面図形 ===== */
/* 円の面積・周の長さから半径を求める（基礎） */
addVariants('t1_plane','sector',
 d=>{if(d!==0)return null;
  const k=R(2,12);let m;do{m=R(2,10)}while(m===k);
  return P(`次の問いに答えなさい。（円周率はπ）<br>(1) 面積が ${k*k}π cm${sup(2)} の円の半径を求めなさい。<br>(2) 周の長さが ${2*m}π cm の円の面積を求めなさい。`,
   `(1) ${k}cm　(2) ${m*m}π cm${sup(2)}`,
   eqLines(`(1) 半径を <i>r</i> cm とすると　π × <i>r</i>${sup(2)} = ${k*k}π　より　<i>r</i>${sup(2)} = ${k*k}`,`2回かけて ${k*k} になる正の数は ${k} だから、半径は ${k}cm`,`(2) 半径を <i>r</i> cm とすると　2π × <i>r</i> = ${2*m}π`,`両辺を π でわって　2<i>r</i> = ${2*m}`,`<i>r</i> = ${2*m} × ${fr(1,2)} = ${m}`,`面積は　π × ${m}${sup(2)} = ${m*m}π（cm${sup(2)}）`),
   {model:{k,m},blanks:['(1)','(2)']})});

/* 正方形からおうぎ形を除いた部分（標準） */
addVariants('t1_plane','sector',
 d=>{if(d!==1)return null;
  const a=pick([2,4,6,8,10,12,14,16,20]);const s=34;const f=new Fig();const A=V(0,0),B=V(0,s),C=V(s,s),D=V(s,0);
  f.path(`M${A.x} ${A.y} L${D.x} ${D.y} L${C.x} ${C.y} A${s} ${s} 0 0 0 ${A.x} ${A.y}`,{fill:'#e6e6e6',w:0.45});f.poly([A,B,C,D],{w:0.45});
  f.text(V(-2.6,-2.4),'A',{size:3.3});f.text(V(-2.6,s+2.4),'B',{size:3.3});f.text(V(s+2.6,s+2.4),'C',{size:3.3});f.text(V(s+2.6,-2.4),'D',{size:3.3});f.side(B,C,a+'cm',A);
  const q=piCoef(a*a,4),l=piCoef(a,2);
  return P(`右の図は、1辺${a}cmの正方形ABCDの中に、点Bを中心とし、半径${a}cmの円の一部（弧AC）をかいたものです。色のついた部分について、次の問いに答えなさい。（円周率はπ）<br>(1) 面積を求めなさい。<br>(2) まわりの長さを求めなさい。`,
   `(1) (${a*a} − ${q}) cm${sup(2)}　(2) (${2*a} + ${l}) cm`,
   eqLines(`(1) 正方形から、半径${a}cm、中心角90°のおうぎ形BACを除いた部分`,`おうぎ形BAC ＝ π × ${a}${sup(2)} × ${fr(90,360)} = ${q}`,`${a} × ${a} − ${q} = ${a*a} − ${q}（cm${sup(2)}）`,`(2) まわりは、辺AD、辺DCと弧ACでできている`,`弧AC ＝ 2π × ${a} × ${fr(90,360)} = ${l}`,`${a} + ${a} + ${l} = ${2*a} + ${l}（cm）`),
   {fig:f.svg(),model:{a},blanks:['(1)','(2)']})});

/* 2つのおうぎ形にはさまれた部分（発展） */
addVariants('t1_plane','sector',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const Rr=R(6,15),r=R(2,Rr-2),th=pick([45,60,72,90,120,135,144,150]);if(r/Rr<0.35||r/Rr>0.7)continue;if(((Rr*Rr-r*r)*th)%360||((Rr+r)*th)%180)continue;
   const Sar=piCoef((Rr*Rr-r*r)*th,360),la=piCoef(2*Rr*th,360),lb=piCoef(2*r*th,360),ls=piCoef(2*(Rr+r)*th,360);
   const f=new Fig();const O=V(0,0),R0=30,r0=R0*r/Rr;const a0=-90-th/2,a1=a0+th;const P2=(rad,ang)=>V(rad*Math.cos(ang*Math.PI/180),rad*Math.sin(ang*Math.PI/180));
   const A=P2(R0,a0),B=P2(R0,a1),C=P2(r0,a0),D=P2(r0,a1);
   f.path(`M${r1(C.x)} ${r1(C.y)} L${r1(A.x)} ${r1(A.y)} A${R0} ${R0} 0 0 1 ${r1(B.x)} ${r1(B.y)} L${r1(D.x)} ${r1(D.y)} A${r1(r0)} ${r1(r0)} 0 0 0 ${r1(C.x)} ${r1(C.y)}`,{fill:'#e6e6e6',w:0.45});
   f.seg(O,C,{w:0.35}).seg(O,D,{w:0.35});f.pts.push(A,B,O,P2(R0,-90));f.dot(O,{r:0.6});f.arcP(O,5,a0,a1,{w:0.3,nob:1});const m=(a0+a1)/2;f.text(P2(8.8,m),th+'°',{size:3.2});
   f.text(vadd(O,V(0,3.4)),'O',{size:3.3});f.text(P2(R0+3.4,a0),'A',{size:3.3});f.text(P2(R0+3.4,a1),'B',{size:3.3});f.text(vadd(C,P2(3.4,a0-90)),'C',{size:3.3});f.text(vadd(D,P2(3.4,a1+90)),'D',{size:3.3});
   return P(`右の図のように、中心角が ${th}° で、半径 OA が ${Rr}cm のおうぎ形OABから、半径 OC が ${r}cm のおうぎ形OCDを取り除きました。点C、Dはそれぞれ半径OA、OB上にあります。色のついた部分について、次の問いに答えなさい。（円周率はπ）<br>(1) 面積を求めなさい。<br>(2) まわりの長さを求めなさい。`,
    `(1) ${Sar} cm${sup(2)}　(2) (${2*(Rr-r)} + ${ls}) cm`,
    eqLines(`(1) π × ${Rr}${sup(2)} × ${fr(th,360)} − π × ${r}${sup(2)} × ${fr(th,360)} = ${piCoef(Rr*Rr*th,360)} − ${piCoef(r*r*th,360)} = ${Sar}（cm${sup(2)}）`,`(2) まわりは、弧AB、弧CD と、線分AC、BD（どちらも ${Rr} − ${r} = ${Rr-r}cm）`,`弧AB ＝ 2π × ${Rr} × ${fr(th,360)} = ${la}、弧CD ＝ 2π × ${r} × ${fr(th,360)} = ${lb}`,`${Rr-r} × 2 + ${la} + ${lb} = ${2*(Rr-r)} + ${ls}（cm）`),
    {fig:f.svg(),model:{Rr,r,th},blanks:['(1)','(2)']})}return null});

/* 対称の軸の本数（基礎） */
const AXES=[['正三角形',3,'各頂点と、向かい合う辺の中点を通る直線'],['正方形',4,'2本の対角線と、向かい合う辺の中点を結ぶ2本の直線'],['長方形',2,'向かい合う辺の中点を結ぶ2本の直線（対角線は対称の軸ではない）'],['ひし形',2,'2本の対角線'],['正五角形',5,'各頂点と、向かい合う辺の中点を通る直線'],['正六角形',6,'向かい合う頂点を結ぶ3本の直線と、向かい合う辺の中点を結ぶ3本の直線'],['二等辺三角形',1,'頂角の二等分線'],['正八角形',8,'向かい合う頂点を結ぶ4本の直線と、向かい合う辺の中点を結ぶ4本の直線'],['平行四辺形',0,'線対称な図形ではない（点対称な図形）']];
addVariants('t1_plane','move',
 d=>{if(d!==0)return null;
  const it=shuffle(AXES).slice(0,4);
  return P(`次の図形の対称の軸は何本ありますか。対称の軸がない図形は「0本」と答えなさい。<br>${it.map((x,i)=>`(${i+1}) ${x[0]}`).join('　')}`,
   it.map((x,i)=>`(${i+1}) ${x[1]}本`).join('　'),
   eqLines(...it.map((x,i)=>`(${i+1}) ${x[0]}：${x[2]}`)),
   {model:{it:it.map(x=>x[0])},blanks:it.map((x,i)=>`(${i+1})`)})});

/* 平行な2直線で2回対称移動する（発展） */
addVariants('t1_plane','move',
 d=>{if(d!==2)return null;
  const dd=R(2,9),u=R(1,dd-1);
  return P(`平行な2直線ℓ、mがあり、ℓとmの間の距離は ${dd}cm です。ある図形を、直線ℓを対称の軸として対称移動し、さらに直線mを対称の軸として対称移動しました。<br>(1) はじめの図形を1回の移動で最後の図形に重ねるには、どのような移動をすればよいですか。移動の名前を答えなさい。<br>(2) はじめの図形上の点で、直線ℓから ${u}cm、直線mから ${dd-u}cm の距離にある点Pが、最後に移った点をP″とします。線分PP″の長さを求めなさい。`,
   `(1) 平行移動　(2) ${2*dd}cm`,
   eqLines(`点Pをℓについて対称移動した点をP′とすると、PP′はℓに垂直で、P′はℓから ${u}cm（mから ${dd+u}cm）のところにある`,`P′をmについて対称移動するとP″になり、P′P″もmに垂直で、P″はmから ${dd+u}cm のところにある`,`P、P′、P″はℓ、mに垂直な1本の直線上に並び、PP′ = ${u} × 2 = ${2*u}（cm）、P′P″ = ${dd+u} × 2 = ${2*(dd+u)}（cm）`,`PP″ = ${2*(dd+u)} − ${2*u} = ${2*dd}（cm）`,`どの点も同じ向きに ${2*dd}cm ずつ動くので、1回の移動では平行移動になる（移動の距離はℓとmの間の距離の2倍）`),
   {model:{dd,u},blanks:['(1)','(2)']})});

/* 線分ABを1辺とする正三角形の作図（基礎） */
addVariants('t1_plane','construct',
 d=>{if(d!==0)return null;
  const rot=R(-20,20);const A=vrot(V(-15,8),rot),B=vrot(V(15,8),rot);const r=vdist(A,B);const C=circX(A,r,B,r).sort((p,q)=>p.y-q.y)[0];
  const f=new Fig(),g=new Fig();for(const F of [f,g]){F.seg(A,B,{w:0.45});F.dot(A).dot(B);F.lab(A,'A',B,3.4);F.lab(B,'B',A,3.4);F.pts.push(vadd(C,V(0,-4)),V(-24,14),V(24,14))}
  arcAround(g,A,r,C,14);arcAround(g,B,r,C,14);g.seg(A,C,{w:0.45}).seg(B,C,{w:0.45});g.lab(C,'C',vmid(A,B),3.4);
  return P('線分ABを1辺とする正三角形ABCを作図しなさい。','右の図',eqLines('点A、Bをそれぞれ中心として、半径ABの円をかく','2つの円の交点をCとし、AとC、BとCを結ぶ（AB = AC = BC になる）'),{fig:f.svg({pad:3}),afig:g.svg({pad:3}),draw:1})});

/* 頂点Aが辺BC上の点Pに重なるように折ったときの折り目（標準） */
addVariants('t1_plane','construct',
 d=>{if(d!==1)return null;
  const B=V(-24,14),C=V(24,14),A=V(R(-12,12),R(-20,-14));const Pp=V(R(-14,14),14);
  const f=new Fig(),g=new Fig();for(const F of [f,g]){F.poly([A,B,C],{w:0.45});F.dot(Pp);F.lab(A,'A',[B,C],3.4);F.lab(B,'B',A,3.4);F.lab(C,'C',A,3.4);F.text(vadd(Pp,V(0,3.8)),'P',{size:3.3})}
  g.seg(A,Pp,{w:0.3,dash:'1.2 1'});const [s,e]=perpBis(g,A,Pp);g.seg(s,e,{w:0.45});for(const F of [f])F.pts.push(s,e);
  return P('右の図の△ABCを、頂点Aが辺BC上の点Pに重なるように折ります。このときの折り目の線を作図しなさい。','右の図',eqLines('折り目の線上の点は、AとPから等しい距離にあるので、折り目は線分APの垂直二等分線になる','A、Pをそれぞれ中心として等しい半径の円をかき、その2つの交点を通る直線をひく'),{fig:f.svg({pad:3}),afig:g.svg({pad:3}),draw:1})});

/* ℓ上の点Pで AP + PB がもっとも短くなる点（発展） */
addVariants('t1_plane','construct',
 d=>{if(d!==2)return null;
  const yl=12;const L1=V(-30,yl),L2=V(30,yl);let A,B;do{A=V(R(-20,-8),R(-14,-2));B=V(R(6,20),R(-16,-2))}while(Math.abs(A.y-B.y)<4);
  const A2=V(A.x,2*yl-A.y);const tt=(yl-A2.y)/(B.y-A2.y);const Pp=vadd(A2,vmul(vsub(B,A2),tt));const E=V(A.x-R(9,13),yl),F2=V(A.x+R(9,13),yl);
  const f=new Fig(),g=new Fig();for(const F of [f,g]){F.seg(L1,L2,{w:0.45});F.text(vadd(L2,V(2.5,-1)),'ℓ',{size:3.6,italic:1});F.dot(A).dot(B);F.text(vadd(A,V(-4,-1)),'A',{size:3.3});F.text(vadd(B,V(0,-3.4)),'B',{size:3.3});F.pts.push(vadd(A2,V(0,4)))}
  for(const c of [E,F2]){const rr=vdist(c,A);arcAround(g,c,rr,A,6);arcAround(g,c,rr,A2,6)}
  g.seg(A,A2,{w:0.3,dash:'1.2 1'});g.seg(A2,Pp,{w:0.3,dash:'1.2 1'});g.seg(A,Pp,{w:0.45}).seg(Pp,B,{w:0.45});g.dot(A2).dot(Pp);g.text(vadd(A2,V(-4.2,1)),"A′",{size:3.3});g.text(vadd(Pp,V(1.6,3.6)),'P',{size:3.3});
  return P('右の図で、直線ℓ上に点Pをとり、AP + PB がもっとも短くなるようにします。点Pを作図しなさい。','右の図',eqLines('直線ℓについて点Aと対称な点A′をとる（ℓ上の2点をそれぞれ中心として、Aを通る円をかき、もう1つの交点をA′とする）','ℓ上のどの点Pでも AP = A′P なので　AP + PB = A′P + PB','A′P + PB がもっとも短くなるのは、A′、P、Bが一直線上にあるとき。線分A′Bとℓの交点をPとする'),{fig:f.svg({pad:3}),afig:g.svg({pad:3}),draw:1})});
})();
