/* ===== 型の追加 その5（定期アップデート 2026-12-16）：箱ひげ図・標本調査・三角形と四角形 ===== */

/* --- 中2 箱ひげ図 --- */
addVariants('t2_box','quart',
 /* 発展：データの中の1つがわからないとき、中央値から求める */
 d=>{if(d!==2)return null;let s;for(let t=0;t<300;t++){s=genData(10,2,30).sort((x,y)=>x-y);if(new Set(s).size===10&&s[5]-s[3]>=2)break;s=null}if(!s)return null;
  const m=(s[4]+s[5])/2;const a=s[4];const shown=s.map((v,i)=>i===4?'<i>a</i>':String(v));const iq=s[7]-s[2];
  return P(`次のデータは、10人の生徒が1週間に家で勉強した時間（時間）を、小さい順に並べたものです。中央値が ${nice(m)} 時間のとき、次の(1)、(2)に答えなさい。<br><span class="kt-data">${shown.join('、')}</span><br>(1) ${MI('a')} の値を求めなさい。<br>(2) 四分位範囲を求めなさい。`,`(1) ${MI('a')} = ${a}　(2) ${iq}時間`,eqLines(`10人なので、中央値は小さい方から5番目と6番目の平均`,`(${MI('a')} + ${s[5]}) ÷ 2 = ${nice(m)}`,`${MI('a')} + ${s[5]} = ${nice(m)} × 2 = ${nice(m*2)}`,`${MI('a')} = ${nice(m*2)} − ${s[5]} = ${a}`,`第1四分位数は前半5人の中央値で、小さい方から 3 番目の ${s[2]}`,`第3四分位数は後半5人の中央値で、小さい方から 8 番目の ${s[7]}`,`四分位範囲 = ${s[7]} − ${s[2]} = ${iq}（時間）`),{blanks:['(1)','(2)'],wide:1})});
addVariants('t2_box','draw',
 /* 基礎：5つの値が与えられていて、箱ひげ図をかく */
 d=>{if(d!==0)return null;let q;do{q=[R(1,5),0,0,0,R(15,20)];q[1]=R(q[0]+2,9);q[2]=R(q[1]+1,12);q[3]=R(q[2]+1,q[4]-2)}while(!(q[0]<q[1]&&q[1]<q[2]&&q[2]<q[3]&&q[3]<q[4]));const ax=[0,20,2];
  const blank=boxFig([['',null]],ax,{minor:1,unit:'(点)'}),ans=boxFig([['',q]],ax,{minor:1,unit:'(点)'});
  return P(`ある組の小テストの得点を調べたところ、最小値 ${q[0]}点、第1四分位数 ${q[1]}点、中央値 ${q[2]}点、第3四分位数 ${q[3]}点、最大値 ${q[4]}点でした。この結果を、右の図に箱ひげ図で表しなさい。`,'右の図',eqLines('ひげの左端が最小値、箱の左端が第1四分位数、箱の中の線が中央値、箱の右端が第3四分位数、ひげの右端が最大値',`最小値 ${q[0]}、第1四分位数 ${q[1]}、中央値 ${q[2]}、第3四分位数 ${q[3]}、最大値 ${q[4]}`),{fig:blank,afig:ans,draw:1})});
addVariants('t2_box','read',
 /* 基礎：2つの箱ひげ図をくらべる */
 d=>{if(d!==0)return null;const mk=()=>{let q;do{const a=genData(R(20,30),R(2,6),R(14,20));q=quart(a)}while(q.some(v=>!Number.isInteger(v)));return q};let A,B;for(let t=0;t<200;t++){A=mk();B=mk();if(A[2]!==B[2]&&(A[3]-A[1])!==(B[3]-B[1])&&(A[4]-A[0])!==(B[4]-B[0]))break;A=null}if(!A)return null;
  const big=(f)=>f(A)>f(B)?'1組':'2組';const med=q=>q[2],iq=q=>q[3]-q[1],rg=q=>q[4]-q[0];
  const [W,u]=boxScene();
  return P(`右の箱ひげ図は、1組と2組の生徒の${W}を表したものです。次の(1)〜(3)にあてはまる組を答えなさい。（目もりは1${u}ごと）<br>`+'(1) 中央値が大きいのはどちらの組ですか。<br>(2) 四分位範囲が大きいのはどちらの組ですか。<br>(3) 範囲が大きいのはどちらの組ですか。',`(1) ${big(med)}　(2) ${big(iq)}　(3) ${big(rg)}`,eqLines(`1組：最小 ${A[0]}、Q1 ${A[1]}、中央値 ${A[2]}、Q3 ${A[3]}、最大 ${A[4]}`,`2組：最小 ${B[0]}、Q1 ${B[1]}、中央値 ${B[2]}、Q3 ${B[3]}、最大 ${B[4]}`,`(1) 中央値は箱の中の線。${A[2]} と ${B[2]} で ${big(med)}`,`(2) 四分位範囲は箱の長さ。${iq(A)} と ${iq(B)} で ${big(iq)}`,`(3) 範囲はひげの端から端まで。${rg(A)} と ${rg(B)} で ${big(rg)}`),{fig:boxFig([['1組',A],['2組',B]],[0,20,2],{minor:1,unit:`(${u})`}),blanks:['(1)','(2)','(3)']})});

/* --- 中3 標本調査 --- */
const SAMPLE_WORDS=[['調査の対象となる集団全体を','母集団'],['集団のすべてを調べることを','全数調査'],['集団の一部を調べて、全体の性質を推定する調査を','標本調査'],['母集団から取り出した一部を','標本'],['標本にふくまれるデータの個数を','標本の大きさ'],['かたよりがないように標本を選ぶことを','無作為に抽出する']];
const SAMPLE_WAYS=[['市内の中学生の睡眠時間を調べるため、市内の全中学生の名簿から、乱数を使って200人を選ぶ。',1,''],['全校生徒の好きな教科を調べるため、数学部の部員全員に聞く。',0,'数学部の部員だけでは、数学が好きな生徒にかたよる'],['ある町の住民の意見を調べるため、平日の昼に駅前を通った人に聞く。',0,'平日の昼に駅前にいる人にかたよる（働いている人や学生が少ない）'],['全校生徒の通学時間を調べるため、全校生徒の名簿から、くじで60人を選ぶ。',1,''],['全校生徒の1か月の読書量を調べるため、昼休みに図書室に来た生徒に聞く。',0,'図書室に来る、本をよく読む生徒にかたよる'],['工場で1日に作った製品の品質を調べるため、その日に作った製品すべてに番号をつけ、乱数を使って50個を選ぶ。',1,''],['3年生の1日の運動時間を調べるため、運動部に入っている3年生から選ぶ。',0,'運動部の生徒にかたよる'],['ある中学校の生徒の朝食の様子を調べるため、各学年の名簿から、くじで同じ人数ずつ選ぶ。',1,'']];
addVariants('t3_sample','kind',
 /* 基礎：ことばの確認 */
 d=>{if(d!==0)return null;const it=shuffle(SAMPLE_WORDS).slice(0,4);
  return P('次の文の（　　）にあてはまることばを答えなさい。'+it.map((w,i)=>`<br>(${i+1}) ${w[0]}（　　　　）という。`).join(''),it.map((w,i)=>`(${i+1}) ${w[1]}`).join('　'),eqLines('母集団 … 調べたい集団全体','標本 … 母集団から取り出した一部（取り出した個数が標本の大きさ）','標本は、かたよりがないように無作為に抽出する'),{blanks:it.map((_,i)=>`(${i+1})`)})},
 /* 発展：標本の選び方が適切か */
 d=>{if(d!==2)return null;let it;do{it=shuffle(SAMPLE_WAYS).slice(0,4)}while(!it.some(x=>x[1])||it.every(x=>x[1]));
  return P('次のア〜エの標本の選び方のうち、適切なものをすべて選びなさい。'+it.map((w,i)=>`<br>${KANA[i]}　${w[0]}`).join(''),it.map((w,i)=>w[1]?KANA[i]:null).filter(Boolean).join('、'),eqLines('標本は、母集団からかたよりなく（無作為に）選ばなければならない。',...it.map((w,i)=>`${KANA[i]}：${w[1]?'適切':'適切でない。'+w[2]}`)))});
addVariants('t3_sample','est',
 /* 標準：標本の平均から全体の量を推定する */
 d=>{if(d!==1)return null;const m=8;let v;for(let t=0;t<200;t++){v=Array.from({length:m-1},()=>R(13,22)*10);const s=sum(v);let last=null;for(let c=130;c<=220;c+=10)if((s+c)%(m*10)===0){last=c;break}if(last!==null){v.push(last);break}v=null}if(!v)return null;v=shuffle(v);
  const mean=sum(v)/m;const N=pick([1000,2000,3000,4000,5000]);const kg=mean*N/1000;
  return P(`ある畑でとれたじゃがいも${N}個から、8個を無作為に取り出して重さを量ったところ、次のようになりました。とれたじゃがいも全体の重さはおよそ何kgと考えられますか。<br><span class="kt-data">${v.join('、')}（g）</span>`,`およそ${kg}kg`,eqLines(`取り出した8個の合計は ${v.join(' + ')} = ${sum(v)}（g）`,`平均は ${sum(v)} × ${fr(1,8)} = ${mean}（g）`,`全体の1個あたりの重さも ${mean}g と考えて ${mean} × ${N} = ${mean*N}（g）`,`${mean*N}g = ${kg}kg なので、およそ ${kg}kg`),{wide:1})});

/* --- 中2 三角形と四角形 --- */
addVariants('t2_quad','iso',
 /* 基礎：二等辺三角形の外角 */
 d=>{if(d!==0)return null;const a=2*R(15,50);const b=(180-a)/2;const f=new Fig();const [A,B,C]=isoTri(a);const D=vadd(C,V(14,0));f.poly([A,B,C]).seg(C,D);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.text(vadd(C,V(0,3.6)),'C',{size:3.3});f.lab(D,'D',C);f.tick(A,B).tick(A,C);f.ang(A,B,C,a+'°',{r:5});f.ang(C,A,D,'x',{r:4.2});
  return P('右の図で、AB = AC、点Dは辺BCをCの方に延長した直線上の点です。∠x の大きさを求めなさい。',(180-b)+'°',eqLines(`AB = AC より、底角は等しいので ∠ACB = (180° − ${a}°) ÷ 2 = ${b}°`,`∠x = 180° − ${b}° = ${180-b}°`),{fig:f.svg()})});
addVariants('t2_quad','special',
 /* 標準：長方形の対角線 */
 d=>{if(d!==1)return null;const a=2*R(22,38);const w=36,h=w*Math.tan(a/2*Math.PI/180);const A=V(0,-h),B=V(0,0),C=V(w,0),D=V(w,-h),O=vmid(A,C);const f=new Fig();f.poly([A,B,C,D]).seg(A,C,{w:0.3}).seg(B,D,{w:0.3});[['A',A],['B',B],['C',C],['D',D]].forEach(([n,p])=>f.lab(p,n,O));f.lab(O,'O',V(O.x,O.y-10),3.2,{size:3.2});f.ang(O,A,B,a+'°',{r:4});f.ang(B,C,O,'x',{r:6});
  return P(`右の図のように、長方形ABCDの対角線の交点をOとします。∠AOB = ${a}° のとき、∠x（∠OBC）の大きさを求めなさい。`,(a/2)+'°',eqLines('長方形の対角線は長さが等しく、それぞれの中点で交わるので OB = OC',`∠BOC = 180° − ${a}° = ${180-a}°`,`△OBC は二等辺三角形なので ∠x = (180° − ${180-a}°) ÷ 2 = ${a/2}°`),{fig:f.svg()})});
addVariants('t2_quad','area',
 /* 基礎：平行四辺形の中の三角形 */
 d=>{if(d!==0)return null;const S=2*R(9,30);const f=new Fig();const B=V(0,0),C=V(36,0),A=V(10,-20),D=V(46,-20);const E=vadd(A,vmul(vsub(D,A),R(3,7)/10));f.poly([A,B,C,D]).seg(E,B).seg(E,C);[['A',A],['B',B],['C',C],['D',D]].forEach(([n,p])=>f.lab(p,n,[A,B,C,D]));f.text(vadd(E,V(0,-3.4)),'E',{size:3.3});
  return P(`右の図の平行四辺形ABCDの面積は ${S}cm${sup(2)} です。辺AD上に点Eをとるとき、△EBCの面積を求めなさい。`,`${S/2}cm${sup(2)}`,eqLines('△EBCと平行四辺形ABCDは、底辺BCが共通で、AD ∥ BC より高さも等しい',`三角形の面積は 底辺 × 高さ ÷ 2 なので、平行四辺形の半分`,`${S} ÷ 2 = ${S/2}（cm${sup(2)}）`),{fig:f.svg()})});
