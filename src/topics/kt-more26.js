/* --- 定期アップデート22：角の二等分線と比・台形の平行線・ヒストグラムの読みとり・もどさない玉の確率・選び方の数・割引の連立方程式・反比例のグラフ・円柱と半球の表面積 --- */
addVariants('t3_sim','para',
 d=>{if(d!==2)return null;let a,b,c,bd;for(let t=0;t<200;t++){b=R(4,12);c=R(4,12);a=R(4,14);bd=a*c/(b+c);if(b!==c&&a<b+c&&b<a+c&&c<a+b&&Number.isInteger(bd*2)&&bd>=2&&a-bd>=2)break;a=0}if(!a)return null;
  const s=Math.min(4,40/Math.max(a,b,c));const angB=Math.acos((a*a+c*c-b*b)/(2*a*c))*180/Math.PI;if(angB<35||angB>110)return null;const {A,B,C}=triPts(a,c,angB,s);if(A.y>-14)return null;const D=vadd(B,vmul(vsub(C,B),bd/a));
  const f=new Fig();f.poly([A,B,C]).seg(A,D);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.text(vadd(D,V(A.x<D.x?3.2:-3.2,-2.4)),'D',{size:3.3});f.ang(A,B,D,'',{r:5});f.ang(A,D,C,'',{r:5});
  f.side(A,B,c+'cm',C,3,{size:3});f.side(A,C,b+'cm',B,3,{size:3});f.side(B,C,a+'cm',A,3.6,{size:3});
  return P(`右の図の△ABCで、ADは∠Aの二等分線です。AB = ${c}cm、AC = ${b}cm、BC = ${a}cm のとき、BDの長さを求めなさい。`,`${frT(bd*2,2)}cm`,eqLines(`点Cを通りADに平行な直線と、BAを延長した直線の交点をEとすると、AD ∥ EC より同位角・錯角が等しいので ∠AEC = ∠BAD = ∠DAC = ∠ACE となり、AE = AC`,`AD ∥ EC より BA : AE = BD : DC だから BD : DC = AB : AC = ${c} : ${b}`,`BD = ${a} × ${fr(c,b+c)} = ${frT(bd*2,2)}（cm）`),{fig:f.svg()})},
 d=>{if(d!==2)return null;let a,b,p,q,ef;for(let t=0;t<200;t++){a=R(3,9);b=R(a+3,16);p=R(1,4);q=R(1,4);ef=(a*q+b*p)/(p+q);if(gcd(p,q)===1&&Number.isInteger(ef*2)&&Number.isInteger(b*p/(p+q)*2))break;a=0}if(!a)return null;
  const s=Math.min(3.4,46/b);const H=R(16,22);const off=(b-a)*s/2+R(-2,2);const B=V(0,0),C=V(b*s,0),A=V(off,-H),Dp=V(off+a*s,-H);const k=p/(p+q);const E=vadd(A,vmul(vsub(B,A),k)),F=vadd(Dp,vmul(vsub(C,Dp),k));
  const f=new Fig();f.poly([A,B,C,Dp]).seg(E,F);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,Dp]);f.lab(C,'C',[A,Dp]);f.lab(Dp,'D',[B,C]);f.lab(E,'E',F,3);f.lab(F,'F',E,3);parMark(f,A,Dp);parMark(f,E,F);parMark(f,B,C);
  f.side(A,Dp,a+'cm',B,2.8,{size:3});f.side(B,C,b+'cm',A,3,{size:3});
  const eg=b*p/(p+q),gf=a*q/(p+q);
  return P(`右の図の四角形ABCDは AD ∥ BC の台形です。辺AB、DC上にそれぞれ点E、Fを、EF ∥ BC、AE : EB = ${p} : ${q} となるようにとります。AD = ${a}cm、BC = ${b}cm のとき、EFの長さを求めなさい。`,`${frT(ef*2,2)}cm`,eqLines(`対角線ACとEFの交点をGとする`,`△ABCで EG ∥ BC より EG = ${b} × ${fr(p,p+q)} = ${frT(eg*2,2)}（cm）`,`△CDAで GF ∥ AD、CG : CA = BE : BA = ${q} : ${p+q} より GF = ${a} × ${fr(q,p+q)} = ${frT(gf*2,2)}（cm）`,`EF = ${frT(eg*2,2)} + ${frT(gf*2,2)} = ${frT(ef*2,2)}（cm）`),{fig:f.svg()})});
addVariants('t1_data','hist',
 d=>{if(d!==1)return null;const T=pick([20,25,50]);const k=6;let fq=null;for(let t=0;t<3000&&!fq;t++){const g=Array.from({length:k},(_,i)=>R(1,T/4|0)+(i>0&&i<k-1?R(0,3):0));if(sum(g)===T)fq=g}if(!fq)return null;
  const [st,w,u,what]=pick([[0,10,'分','通学時間'],[10,5,'回','上体起こしの回数'],[140,5,'cm','身長']]);const j=R(1,k-2);const m=R(2,k-2);const up=sum(fq.slice(m));
  const cls=i=>`${st+w*i}${u}以上${st+w*(i+1)}${u}未満`;
  return P(`右のヒストグラムは、ある学年の生徒${T}人の${what}を表したものです。<br>(1) ${cls(j)}の階級の相対度数を求めなさい。<br>(2) ${what}が${st+w*m}${u}以上の生徒は、全体の何%ですか。`,`(1) ${rf(fq[j]/T)}　(2) ${up*100/T}%`,eqLines(`(1) その階級の度数は ${fq[j]}人なので ${fq[j]} ÷ ${T} = ${rf(fq[j]/T)}`,`(2) ${st+w*m}${u}以上は ${fq.slice(m).join(' + ')} = ${up}（人）`,`${up} ÷ ${T} × 100 = ${up*100/T}（%）`),{fig:histFig([st,w],fq,{unit:'('+u+')'}),blanks:['(1)','(2)']})},
 d=>{if(d!==2)return null;const k=5;const [st,w,u,what]=pick([[0,10,'分','通学時間'],[0,4,'冊','1か月に読んだ本の冊数'],[20,10,'m','ハンドボール投げの記録']]);let fq=null,T=0,S=0;
  for(let t=0;t<3000&&!fq;t++){const g=Array.from({length:k},(_,i)=>R(1,4)+(i>0&&i<k-1?R(1,6):0));T=sum(g);if(T%2||T<16||T>32)continue;S=sum(g.map((f,i)=>f*(st+w*i+w/2)));if((S*10)%T)continue;
   let c=0,mi=-1,mj=-1;for(let i=0;i<k;i++){if(c<T/2&&c+g[i]>=T/2)mi=i;if(c<T/2+1&&c+g[i]>=T/2+1)mj=i;c+=g[i]}if(mi!==mj)continue;fq=g}if(!fq)return null;
  const mid=i=>st+w*i+w/2;let c=0,mi=0;for(let i=0;i<k;i++){if(c<T/2&&c+fq[i]>=T/2)mi=i;c+=fq[i]}
  return P(`右のヒストグラムは、あるクラスの生徒${T}人の${what}を表したものです。<br>(1) 階級値を使って、平均値を求めなさい。<br>(2) 中央値がふくまれる階級を答えなさい。`,`(1) ${nice(S/T)}${u}　(2) ${st+w*mi}${u}以上${st+w*(mi+1)}${u}未満`,eqLines(`(1) (階級値 × 度数) の合計は ${fq.map((f,i)=>`${mid(i)} × ${f}`).join(' + ')} = ${S}`,`平均値は ${S} × ${fr(1,T)} = ${nice(S/T)}（${u}）`,`(2) 小さい方から ${T/2}番目と ${T/2+1}番目の値は、どちらも ${st+w*mi}${u}以上${st+w*(mi+1)}${u}未満の階級に入る`),{fig:histFig([st,w],fq,{unit:'('+u+')'}),blanks:['(1)','(2)']})});
addVariants('t2_prob','balls',
 d=>{if(d!==2)return null;const r=R(2,4),w=R(1,3);const bl=[...range(1,r).map(i=>'赤'+i),...range(1,w).map(i=>'白'+i)];const all=[];for(const a of bl)for(const b of bl)if(a!==b)all.push([a,b]);const c=s=>s[0];
  const evs=[['2回目に赤玉が出る',s=>c(s[1])==='赤','2回目に白玉が出る'],['1回目と2回目で色がちがう',s=>c(s[0])!==c(s[1]),'2回とも同じ色になる'],['2回とも同じ色の玉が出る',s=>c(s[0])===c(s[1]),'1回目と2回目で色がちがう'],['少なくとも1回は白玉が出る',s=>c(s[0])==='白'||c(s[1])==='白','2回とも赤玉が出る']];const [t,fn,ng]=pick(evs);const ok=all.filter(fn);
  return P(`袋の中に赤玉${r}個と白玉${w}個が入っています。この袋から玉を1個取り出し、それを袋にもどさずに、もう1個取り出します。${t}確率を求めなさい。`,fr(ok.length,all.length),`玉を ${bl.join('、')} と区別すると、もどさないので取り出し方は ${bl.length} × ${bl.length-1} = ${all.length} 通り。${t}のは ${ok.length<=12?ok.map(x=>`(${x[0]}, ${x[1]})`).join('、')+' の ':''}${ok.length} 通り${ok.length>12?`（${ng}のは ${all.filter(x=>!fn(x)).map(x=>`(${x[0]}, ${x[1]})`).join('、')} の ${all.length-ok.length} 通りなので、${all.length} − ${all.length-ok.length} = ${ok.length}）`:''}。確率は ${fPr(ok.length,all.length)}`)});
addVariants('t2_prob','choose',
 d=>{if(d!==0)return null;const n=pick([4,5]);const names=['A','B','C','D','E'].slice(0,n);const pairs=[],ords=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(i<j)pairs.push(names[i]+names[j]);if(i!==j)ords.push(names[i]+names[j])}
  if(R(0,1)){const job=pick(['2人の掃除当番','2人の代表','2人の日直','図書委員2人']);return P(`${names.join('、')} の${n}人の中から、${job}を選びます。選び方は全部で何通りありますか。`,`${pairs.length}通り`,`AとB、BとAは同じ選び方なので、組み合わせを書き出すと ${pairs.join('、')} の ${pairs.length} 通り`)}
  const [r1,r2,obj]=pick([['委員長','副委員長','委員長と副委員長を1人ずつ'],['班長','副班長','班長と副班長を1人ずつ'],['第1走者','第2走者','リレーの第1走者と第2走者を1人ずつ'],['司会','記録係','司会と記録係を1人ずつ']]);
  return P(`${names.join('、')} の${n}人の中から、${obj}選びます。選び方は全部で何通りありますか。`,`${ords.length}通り`,`${r1}の選び方は ${n} 通りで、そのそれぞれについて${r2}は残りの ${n-1} 人から選ぶので ${n} × ${n-1} = ${ords.length}（通り）`)});
addVariants('t2_simword','percent',
 d=>{if(d!==0)return null;let a,b,p,q,T;for(let t=0;t<100;t++){a=R(4,30)*100;b=R(4,30)*100;p=R(1,3);q=R(1,3);T=a*(10-p)/10+b*(10-q)/10;if(a!==b&&p!==q)break;a=0}if(!a)return null;const S=a+b;
  return P(`定価の合計が${S.toLocaleString()}円の品物Aと品物Bがあります。Aを定価の${p}割引き、Bを定価の${q}割引きで買ったところ、代金の合計は${T.toLocaleString()}円でした。品物A、Bの定価をそれぞれ求めなさい。`,`A ${a.toLocaleString()}円、B ${b.toLocaleString()}円`,
   eqLines(`Aの定価を ${X} 円、Bの定価を ${Y} 円とすると`,`${X} + ${Y} = ${S}　…①`,`0.${10-p}${X} + 0.${10-q}${Y} = ${T}　…②`,`②の両辺に10をかけて ${10-p}${X} + ${10-q}${Y} = ${T*10}　…③`,(p>q?`①×${10-q} − ③ より ${cf(p-q)}${X} = ${S*(10-q)-T*10}`:`③ − ①×${10-q} より ${cf(q-p)}${X} = ${T*10-S*(10-q)}`)+`、${X} = ${a}`,`①に代入して ${Y} = ${b}`),{blanks:['A','B']})});
addVariants('t1_propg','draw',
 d=>{if(d!==1)return null;const k1=pick([4,6,8,12]),k2=-pick([4,6,8,12].filter(v=>v!==k1));const f=plane([-6,6],[-6,6],4.2),g=plane([-6,6],[-6,6],4.2);const parts=[],ex=[];
  [k1,k2].forEach((k,i)=>{plot(g,x=>k/x,0.2,6.6,{w:0.6});plot(g,x=>k/x,-6.6,-0.2,{w:0.6});const pts=[];for(let x=-6;x<=6;x++)if(x&&k%x===0&&Math.abs(k/x)<=6){pts.push(`(${mn(x)}, ${mn(k/x)})`);g.dot(g.T(V(x,k/x)),{r:0.6})}
   const tx=k>0?5.2:-5.2;g.text(vadd(g.T(V(tx,k/tx)),V(0,k>0?-3.4:-3.4)),`(${i+1})`,{size:3});
   parts.push(`(${i+1}) <i>y</i> = ${k<0?'−':''}<span class="frac"><span class="top">${Math.abs(k)}</span><span class="bottom"><i>x</i></span></span>`);ex.push(`(${i+1}) 点 ${pts.join('、')} などを通るなめらかな曲線（2つに分かれる）`)});
  return P('次の式のグラフを右の図にかきなさい。<br>'+parts.join('　'),'右の図',ex.join('<br>'),{fig:f.svg(),afig:g.svg(),draw:1})});
addVariants('t1_solid','surface',
 d=>{if(d!==2)return null;const r=R(2,6),h=R(3,10);const side=2*r*h,bot=r*r,hemi=2*r*r;
  return P(`底面の半径が${r}cm、高さが${h}cmの円柱の上に、半径${r}cmの半球をぴったりのせた立体があります。この立体の表面積を求めなさい。ただし、円周率は π とします。`,`${cf(side+bot+hemi)}π cm${sup(2)}`,eqLines(`円柱の側面：${h} × 2π × ${r} = ${side}π`,`円柱の底面：π × ${r}${sup(2)} = ${bot}π（上の面は半球でかくれる）`,`半球の曲面：4π × ${r}${sup(2)} × ${fr(1,2)} = ${hemi}π`,`${side}π + ${bot}π + ${hemi}π = ${side+bot+hemi}π（cm${sup(2)}）`))});
