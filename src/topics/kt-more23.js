/* --- 定期アップデート19：特別な直角三角形・座標と三平方・相似の条件・中点連結・累積相対度数・平行四辺形と台形の面積 --- */
function F1(b,t=1){return `<span class="frac"><span class="top">${t}</span><span class="bottom">${b}</span></span>`}
addVariants('t3_pyth','special',
 d=>{if(d!==1)return null;const a=R(2,9);const giveHyp=R(0,1)===1;
  return P(`∠C = 90°、∠A = 30° の直角三角形ABCで、${giveHyp?`AB = ${2*a}cm`:`BC = ${a}cm`} です。${giveHyp?'BC、AC':'AB、AC'}の長さを求めなさい。`,giveHyp?`BC = ${a}cm、AC = ${a}√3cm`:`AB = ${2*a}cm、AC = ${a}√3cm`,
   eqLines('∠A = 30°、∠B = 60° なので、BC : AB : AC = 1 : 2 : √3',giveHyp?`BC = ${2*a} × ${fr(1,2)} = ${a}（cm）`:`AB = ${a} × 2 = ${2*a}（cm）`,`AC = ${a} × √3 = ${a}√3（cm）`),{blanks:giveHyp?['BC','AC']:['AB','AC']})},
 d=>{if(d!==2)return null;const c30=R(0,2)===0;const h=c30?R(2,10):3*R(1,5),k=h/3;
  if(c30)return P(`△ABCで、∠B = 45°、∠C = 30°、AB = ${h}√2cm です。頂点Aから辺BCに垂線AHをひきます。<br>(1) AHの長さを求めなさい。<br>(2) BCの長さを求めなさい。<br>(3) ACの長さを求めなさい。`,`(1) ${h}cm　(2) (${h} + ${rt(3,h)})cm　(3) ${2*h}cm`,
   eqLines(`(1) △ABHは直角二等辺三角形なので AH : AB = 1 : √2、AH = ${h}√2 × ${F1('√2')} = ${h}（cm）。また BH = ${h} cm`,`(2) △AHCは ∠C = 30° の直角三角形なので AH : HC = 1 : √3、HC = ${h} × √3 = ${rt(3,h)}（cm）`,`BC = BH + HC = ${h} + ${rt(3,h)}（cm）`,`(3) AC = 2AH = ${2*h}（cm）`),{blanks:['(1)','(2)','(3)']});
  return P(`△ABCで、∠B = 45°、∠C = 60°、AB = ${h}√2cm です。頂点Aから辺BCに垂線AHをひきます。<br>(1) AHの長さを求めなさい。<br>(2) BCの長さを求めなさい。<br>(3) ACの長さを求めなさい。`,`(1) ${h}cm　(2) (${h} + ${rt(3,k)})cm　(3) ${rt(3,2*k)}cm`,
   eqLines(`(1) △ABHは直角二等辺三角形なので AH : AB = 1 : √2、AH = ${h}√2 × ${F1('√2')} = ${h}（cm）。また BH = ${h} cm`,`(2) △AHCは ∠C = 60° の直角三角形なので HC : AH = 1 : √3、HC = ${h} × ${F1('√3')} = ${F1('√3',h)} = ${rt(3,k)}（cm）`,`BC = BH + HC = ${h} + ${rt(3,k)}（cm）`,`(3) AC = 2HC = ${rt(3,2*k)}（cm）`),{blanks:['(1)','(2)','(3)']})});
addVariants('t3_pyth','side',
 d=>{if(d!==2)return null;for(let _t=0;_t<300;_t++){const _r=(()=>{const p=R(1,4),q=R(1,4),k=pick([1,2]);const px=R(-3,2),py=R(-3,2);const P0=[px,py],P1=[px+p,py+q],P2=[px-k*q,py+k*p];
  if([P1,P2].some(v=>Math.abs(v[0])>8||Math.abs(v[1])>9))return null;const names=shuffle(['A','B','C']);const pt={[names[0]]:P0,[names[1]]:P1,[names[2]]:P2};
  const L=(u,v)=>(u[0]-v[0])**2+(u[1]-v[1])**2;const AB=L(pt.A,pt.B),BC=L(pt.B,pt.C),CA=L(pt.C,pt.A);const S=k*(p*p+q*q);if(S%2)return null;const area=S/2;
  const sides=[['AB',AB],['BC',BC],['CA',CA]];const hyp=sides.reduce((m,s)=>s[1]>m[1]?s:m);const legs=sides.filter(s=>s!==hyp);
  const c=v=>`(${mn(v[0])}, ${mn(v[1])})`;
  return P(`座標平面上に3点 A${c(pt.A)}、B${c(pt.B)}、C${c(pt.C)} があります。座標の1目もりを1cmとします。<br>(1) AB、BC、CAの長さをそれぞれ求めなさい。<br>(2) △ABCの面積を求めなさい。`,`(1) AB = ${rt(AB)}cm、BC = ${rt(BC)}cm、CA = ${rt(CA)}cm　(2) ${area}cm${sup(2)}`,
   eqLines(`(1) 2点間の距離は、横の差と縦の差を2辺とする直角三角形の斜辺として求める`,...sides.map(s=>`${s[0]}${sup(2)} = ${s[1]} なので ${s[0]} = ${rt(s[1])}（cm）`),`(2) ${legs[0][0]}${sup(2)} + ${legs[1][0]}${sup(2)} = ${legs[0][1]} + ${legs[1][1]} = ${hyp[1]} = ${hyp[0]}${sup(2)} なので、△ABCは ${hyp[0]} を斜辺とする直角三角形`,`面積は ${rt(legs[0][1])} × ${rt(legs[1][1])} × ${fr(1,2)} = ${area}（cm${sup(2)}）`),{blanks:['(1)','(2)']})})();if(_r)return _r}return null});
addVariants('t3_sim','cond',
 d=>{if(d!==2)return null;for(let _t=0;_t<300;_t++){const _r=(()=>{const [p,q]=pick([[1,2],[1,3],[2,3],[2,5],[3,4],[3,5]]);const m=R(2,6),n=R(2,6),w=R(2,7);if(m===n||!(p*m<q*n&&p*n<q*m)||!(Math.abs(m-n)<w&&w<m+n))return null;
  const AD=p*m,AB=q*n,AE=p*n,AC=q*m,BC=q*w,DE=p*w;
  return P(`△ABCの辺AB上に点D、辺AC上に点Eがあり、AD = ${AD}cm、DB = ${AB-AD}cm、AE = ${AE}cm、EC = ${AC-AE}cm、BC = ${BC}cm です。<br>(1) △ADEと相似な三角形を答え、そのときの相似条件を答えなさい。<br>(2) DEの長さを求めなさい。`,`(1) △ACB、2組の辺の比とその間の角がそれぞれ等しい　(2) ${DE}cm`,
   eqLines(`(1) AB = ${AB} cm、AC = ${AC} cm`,`AD : AC = ${AD} : ${AC} = ${p} : ${q}、AE : AB = ${AE} : ${AB} = ${p} : ${q}、∠A は共通`,`2組の辺の比とその間の角がそれぞれ等しいので △ADE ∽ △ACB`,`(2) DE : CB = ${p} : ${q} だから DE : ${BC} = ${p} : ${q}`,...(q===1?[`DE = ${BC} × ${p} = ${DE}（cm）`]:[`${q}DE = ${BC} × ${p} = ${p*BC}`,`DE = ${p*BC} × ${fr(1,q)} = ${DE}（cm）`])),{blanks:['(1)','(2)']})})();if(_r)return _r}return null});
addVariants('t3_sim','mid',
 d=>{if(d!==1)return null;const a=R(4,16),b=R(4,16);const same=a===b;
  return P(`四角形ABCDの辺AB、BC、CD、DAの中点をそれぞれP、Q、R、Sとします。対角線の長さが AC = ${a}cm、BD = ${b}cm のとき、次の問いに答えなさい。<br>(1) 四角形PQRSの周の長さを求めなさい。<br>(2) 四角形PQRSはどんな四角形ですか。`,`(1) ${a+b}cm　(2) ${same?'ひし形':'平行四辺形'}`,
   eqLines(`△ABCで中点連結定理より PQ ∥ AC、PQ = ${fr(1,2)}AC = ${fr(a,2)}（cm）`,`同じように △ACDで SR ∥ AC、SR = ${fr(a,2)} cm、△ABDと△BCDで PS = QR = ${fr(1,2)}BD = ${fr(b,2)}（cm）`,`(1) 周の長さは (${fr(a,2)} + ${fr(b,2)}) × 2 = ${a+b}（cm）`,same?`(2) 2組の向かい合う辺がそれぞれ平行で、4つの辺がすべて等しいので、ひし形`:`(2) 2組の向かい合う辺がそれぞれ平行なので、平行四辺形`),{blanks:['(1)','(2)']})});
addVariants('t1_data','relfreq',
 d=>{if(d!==1)return null;const T=pick([20,25,40,50]);const k=5,w=10;let fq;for(let t=0;t<50;t++){fq=Array.from({length:k},()=>R(1,Math.floor(T/3)));fq[2]+=T-sum(fq);if(fq[2]>=1)break;fq=null}if(!fq)return null;
  const cum=fq.map((_,i)=>sum(fq.slice(0,i+1)));const ri=R(1,3);if((cum[ri]*100)%T)return null;const rows=fq.map((v,i)=>[`${w*i} 以上 ${w*(i+1)} 未満`,v]);rows.push(['計',T]);
  return P(`右の表は、ある${T}人の1日の読書時間をまとめたものです。<br>(1) ${w*(ri+1)}分未満の累積度数を求めなさい。<br>(2) ${w*ri}分以上${w*(ri+1)}分未満の階級の累積相対度数を、小数第2位まで求めなさい。`,`(1) ${cum[ri]}人　(2) ${rf(cum[ri]/T)}`,
   eqLines(`(1) 最初の階級から順に度数を加えて ${fq.slice(0,ri+1).join(' + ')} = ${cum[ri]}（人）`,`(2) 累積相対度数は、累積度数 ÷ 度数の合計 なので ${cum[ri]} ÷ ${T} = ${rf(cum[ri]/T)}`),{fig:freqTable(rows,['時間（分）','度数（人）']),blanks:['(1)','(2)']})},
 d=>{if(d!==2)return null;const N1=pick([25,50]),N2=pick([100,200]);const st=N1===25?4:2;const r1=pick(range(5,15).map(v=>v*st)),r2=R(8,r1-2);const a1=r1*N1/100,a2=r2*N2/100;if(!Number.isInteger(a2)||a2<=a1)return null;const it=pick([['1日の家庭学習の時間','2時間以上'],['50m走の記録','8.0秒未満'],['1か月に読んだ本の冊数','5冊以上']]);
  return P(`A中学校の1年生${N1}人とB中学校の1年生${N2}人について、${it[0]}を調べたところ、${it[1]}の生徒は、A中学校が${a1}人、B中学校が${a2}人でした。${it[1]}の生徒の割合が大きいのはどちらの中学校ですか。それぞれの相対度数を求めて答えなさい。`,`A中学校（相対度数 A ${dec(r1/100)}、B ${dec(r2/100)}）`,
   eqLines('人数の合計がちがうので、人数ではなく相対度数で比べる',`A中学校：${a1} ÷ ${N1} = ${dec(r1/100)}`,`B中学校：${a2} ÷ ${N2} = ${dec(r2/100)}`,`${dec(r1/100)} ＞ ${dec(r2/100)} なので、A中学校の方が割合が大きい`))});
addVariants('t2_quad','area',
 d=>{if(d!==1)return null;const [m,n]=pick([[1,2],[2,1],[1,3],[3,1],[2,3],[3,2],[3,4]]);const S=(m+n)*2*R(3,12);
  return P(`面積が${S}cm${sup(2)}の平行四辺形ABCDがあります。辺BC上に、BE : EC = ${m} : ${n} となる点Eをとります。<br>(1) △AEDの面積を求めなさい。<br>(2) △ABEの面積を求めなさい。`,`(1) ${S/2}cm${sup(2)}　(2) ${S/2*m/(m+n)}cm${sup(2)}`,
   eqLines(`(1) △AEDは底辺AD、高さが平行四辺形の高さと同じなので、面積は平行四辺形の半分。${S} × ${fr(1,2)} = ${S/2}（cm${sup(2)}）`,`(2) △ABCの面積も ${S/2} cm${sup(2)}`,`△ABEと△ABCは高さが同じで、底辺の比は BE : BC = ${m} : ${m+n}`,`${S/2} × ${fr(m,m+n)} = ${S/2*m/(m+n)}（cm${sup(2)}）`),{blanks:['(1)','(2)']})},
 d=>{if(d!==2)return null;const s=R(4,15),t=R(4,20);
  return P(`AD ∥ BC の台形ABCDで、対角線AC、BDの交点をOとします。△ABCの面積が${s+t}cm${sup(2)}、△OBCの面積が${t}cm${sup(2)}のとき、△OCDの面積を求めなさい。`,`${s}cm${sup(2)}`,
   eqLines(`AD ∥ BC なので、△ABCと△DBCは底辺BCが共通で高さが等しく、面積は等しい`,`△OAB = △ABC − △OBC = ${s+t} − ${t} = ${s}（cm${sup(2)}）`,`△OCD = △DBC − △OBC = △ABC − △OBC = ${s}（cm${sup(2)}）`))});
