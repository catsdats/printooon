/* ===== 中1 ===== */
/* 文の中の文字 x、y、a、b など（単位の m・g などは除く）を斜体にする（タグの中・<i>の中・図の中はそのまま） */
function IXY(h){if(typeof h!=='string'||!/[abcdhnpqrstxy']/.test(h))return h;let out='',inI=0,inSvg=0;const parts=h.split(/(<\/?[A-Za-z][^<>]*>)/);
 for(let s of parts){if(!s)continue;if(/^<\/?[A-Za-z]/.test(s)&&s.endsWith('>')){const tg=s.toLowerCase();if(/^<i[\s>]/.test(tg))inI++;else if(tg.startsWith('</i>'))inI=Math.max(0,inI-1);else if(tg.startsWith('<svg'))inSvg++;else if(tg.startsWith('</svg'))inSvg=Math.max(0,inSvg-1);out+=s;continue}
  s=s.replace(/([A-Z])'(?!')/g,'$1′');
  out+=(inI||inSvg)?s:s.replace(/(^|[^A-Za-z])([abcdhnpqrstxy]{1,2})(?![A-Za-z])/g,'$1<i>$2</i>')}
 return out}
/* 「12 = 5a、a = 12/5」のように係数でわる所を「a = 12 × 1/5 = 12/5」と逆数のかけ算で書く（すでに × があるときはそのまま） */
function RECIP(h){if(typeof h!=='string'||h.indexOf('<i>')<0)return h;
 return h.replace(/(^|<br>|<br\/>|、|　|[^\d.,\/>−+=×(\s]|[^\d+−=×,(] )(−?\d+) = (\d+)<i>([abtxy])<\/i>(?:、|　+| |　?より　?| より )<i>\4<\/i> = (?!−?\d+ × |\(−?\d+\) × )/g,(m,pre,N,M,v)=>{if(M==='1'||M==='0')return m;return `${pre}${N} = ${M}<i>${v}</i>、<i>${v}</i> = ${N} × ${fr(1,+M)} = `})
  .replace(/(^|<br>|<br\/>|、|　|[^\d.,\/>−+=×(\s]|[^\d+−=×,(] )(−?\d+)<i>([abtxy])<\/i> = (−?\d+)(?:、|　+| |　?より　?| より )<i>\3<\/i> = (?!−?\d+ × |\(−?\d+\) × )/g,(m,pre,M,v,N)=>{const k=+M.replace('−','-');if(!Number.isFinite(k)||k===1||k===0||k===-1)return m;const r=fr(1,k);return `${pre}${M}<i>${v}</i> = ${N}、<i>${v}</i> = ${N.startsWith('−')&&k<0?'('+N+')':N} × ${k<0?'('+r+')':r} = `})
  .replace(/(^|<br>|<br\/>|、|　)(−?\d+)<i>([abtxy])<\/i> = (−?\d+)(<br>|<br\/>)<i>\3<\/i> = (?!−?\d+ × |\(−?\d+\) × )/g,(m,pre,M,v,N,br)=>{const k=+M.replace('−','-');if(!Number.isFinite(k))return m;if(k===1||k===0||k===-1)return m;const r=fr(1,k);return `${pre}${M}<i>${v}</i> = ${N}${br}<i>${v}</i> = ${N.startsWith('−')&&k<0?'('+N+')':N} × ${k<0?'('+r+')':r} = `})}
/* 2乗・3乗は ² の文字と <sup>2</sup> がまざっていたので、<sup> にそろえる（大きさと位置を同じにする） */
const SUP=h=>typeof h==='string'?h.replace(/²/g,'<sup>2</sup>').replace(/³/g,'<sup>3</sup>'):h;
/* 1行に「3x + 14 = 4x − 5　　−x = −19　　x = 19」のように式を全角の空白でならべていた所を、式ごとに行を分ける */
function SPLITEQ(h){if(typeof h!=='string'||h.indexOf('　')<0)return h;
 /* 全角の空白でならべた式を、式ごとに行を分ける。空白2つは前からのしくみ。空白1つは、前が式で終わり（「より」「ので」「解いて」などで終わらない）、後ろが式で始まるときだけ分ける */
 const T=x=>x.replace(/<[^>]*>/g,'');
 return h.split(/(<br\s*\/?>)/).map(line=>{if(/^<br/.test(line))return line;const ps=line.split(/(　+)/);if(ps.length<3)return line;
  let out=ps[0],prevAll=ps[0];for(let i=2;i<ps.length;i+=2){const sep=ps[i-1],prev=ps[i-2],cur=ps[i];const tp=T(prev),tc=T(cur);let br=false;
   if(!/<(span|sup|i)[^>]*>[^<]*$/.test(prevAll)){
    if(sep.length>=2)br=/ = |＝/.test(tp)&&/^[^、。]{0,4}[^=]* = /.test(tc);
    else br=/ = /.test(tp)&&!/[ぁ-んァ-ヶ一-龥々]$/.test(tp.trim())&&!/[ぁ-んァ-ヶ一-龥々、。]/.test(tp.slice(tp.lastIndexOf(' = ')))&&/^(\(\d\)\s?)?[(−A-Za-z0-9√∠△]/.test(tc)&&/^[^ぁ-んァ-ヶ一-龥々]{0,30} = /.test(tc)}
   out+=br?'<br>'+cur:sep+cur;prevAll+=sep+cur}return out}).join('')}
/* 大きな数の書き方をそろえる：「およそ〜」「約〜」の個数と、答えの金額は3けたごとに「,」を入れる（式の中の数はそのまま） */
const CM=n=>n.replace(/\B(?=(\d{3})+$)/g,',');
const COMMA_EST=t=>String(t).replace(/(およそ|約)(\s?)(\d{4,})(?![\d.,])(?=\s?(?:匹|粒|個|本|語|字|回|枚|人|円|羽|冊|台|ページ|kg|t\b))/g,(m,w,sp,n)=>w+sp+CM(n));
const COMMA_ANS=t=>COMMA_EST(t).replace(/(^|[^\d.,\/×÷+−=])(\d{4,})(?=\s?円)/g,(m,p,n)=>p+CM(n));
const COMMA_Q=t=>String(t).replace(/(^|[^\d.,\/×÷+−=])(\d{4,})(?=\s?(?:個|人|ページ|匹|粒|本|語|字|羽|冊|円|枚|台|回))/g,(m,p,n)=>p+CM(n));
/* 式の中（=、×、÷、+、− のとなり）の数は「,」なしにそろえる（「およそ〜」の数はそのあと COMMA_EST で「,」を入れる） */
const CALC_PLAIN=t=>String(t).replace(/([=×÷+−]\s?)(\d{1,3}(?:,\d{3})+)(?![\d])/g,(m,p,n)=>p+n.replace(/,/g,'')).replace(/(^|[^\d.,])(\d{1,3}(?:,\d{3})+)(?=\s?(?:（[^）]{0,4}）|[a-zA-Z]{1,3})?\s?[=×÷+−])/g,(m,p,n)=>p+n.replace(/,/g,''));
const P=(q,a,ex,o={})=>Object.assign({q:COMMA_Q(SUP(IXY(q))),a:COMMA_ANS(SUP(IXY(a))),ex:COMMA_EST(CALC_PLAIN(SUP(RECIP(SPLITEQ(IXY(ex))))))},o);
/* 同じ行が続いたときは1行にする（係数が1のとき「x = 7」が2回続くなど） */
/* 「= 15² − 12² = 81」のように数の2乗の和・差からすぐ答えを書いている所に、「= 225 − 144」の行を自動で入れる（計算が合うときだけ） */
const sqExpand=line=>String(line).replace(/(=\s*)((?:\(−?\d+\)|\d+)(?:<sup>2<\/sup>|²)(?:\s*[+−]\s*(?:\(−?\d+\)|\d+)(?:<sup>2<\/sup>|²))+)(\s*=\s*)(−?\d+)(?![\d.√π\/<]|\s*[+−×])/g,(m,eq,expr,eq2,res)=>{const terms=[];const re=/([+−]?)\s*(\(−?\d+\)|\d+)(?:<sup>2<\/sup>|²)/g;let t,tot=0;while((t=re.exec(expr))){const v=+t[2].replace(/[()]/g,'').replace('−','-');const sq=v*v;const sg=t[1]==='−'?-1:1;tot+=sg*sq;terms.push((terms.length?(sg<0?' − ':' + '):'')+sq)}const R=+res.replace('−','-');if(tot!==R||terms.length<2)return m;return eq+expr+eq2+terms.join('')+eq2+res});
/* 長さの2乗から長さを出すところ（AB² = 100 → AB = 10）に「AB ＞ 0 より」がなければ入れる */
const posNote=html=>{const S='\u0001';let h=String(html).replace(/<sup>2<\/sup>/g,S);h=h.replace(/(^|[^A-Za-z])([A-Z]{1,3}|h|l|r)\u0001 = ((?:(?!<br>|＞ ?0|> ?0)[^\u0001]|\u0001)*?= [\d.]+(?:（[^）]*）)?)(\s*→\s*|、|\s+|<br>)\2 = (?=√|\d)/g,(m,pre,X,mid,sep)=>{if(/＞ ?0|> ?0/.test(mid))return m;const s2=sep==='<br>'?'<br>':sep==='、'?'、':'　';return pre+X+S+' = '+mid+s2+X+' ＞ 0 より　'+X+' = '});return h.replace(/\u0001/g,'<sup>2</sup>')};
const eqLines=(...l)=>posNote(l.map(sqExpand).filter((v,i,a)=>i===0||String(v).replace(/\s+/g,'')!==String(a[i-1]).replace(/\s+/g,'')).join('<br>'));
const yen=n=>n.toLocaleString('ja-JP');
const ITEMS=[['えんぴつ','本'],['あめ','個'],['色紙','枚'],['カード','枚']];

topic('t1_eqword','中1','方程式の文章題','文',[
 ['cost','代金の問題','個数を x とおいて代金の式を作る',d=>{
  if(d===0){const a=pick([80,90,120,130,150]),n=R(3,8),b=pick([100,120,150]),T=a*n+b;const [g1,c1,g2,c2]=pick([['パン','個','ジュース','本'],['おにぎり','個','お茶','本'],['ノート','冊','ペン','本'],['ドーナツ','個','牛乳','本']]);
   return P(`1${c1}${a}円の${g1}を何${c1}かと、${b}円の${g2}を1${c2}買ったら、代金は${yen(T)}円でした。${g1}を何${c1}買いましたか。`,`${n}${c1}`,eqLines(`${g1}を ${X} ${c1}買ったとすると`,`${a}${X} + ${b} = ${T}`,`${a}${X} = ${T-b}`,`${X} = ${n}`))}
  if(d===1){let a,b,n,x;do{a=pick([60,80,90,100,120,150]);b=pick([50,70,80,110,130,140]);n=R(8,15);x=R(2,n-2)}while(a===b);const T=a*x+b*(n-x);
   return P(`1個${a}円のりんごと1個${b}円のみかんを合わせて${n}個買ったら、代金は${yen(T)}円でした。りんごを何個買いましたか。`,`${x}個`,eqLines(`りんごを ${X} 個買ったとすると、みかんは (${n} − ${X}) 個`,`${a}${X} + ${b}(${n} − ${X}) = ${T}`,`${a}${X} + ${b*n} − ${b}${X} = ${T}`,`${a}${X} − ${b}${X} = ${T} − ${b*n}`,`${a-b>0?'':'−'}${Math.abs(a-b)===1?'':Math.abs(a-b)}${X} = ${mn(T-b*n)}`,`${X} = ${x}`,`みかんは ${n-x} 個で、問題に合っている。`))}
  let a,b,k,x,pay,T;do{a=pick([60,80,90,100,120]);b=pick([110,120,130,150,160]);k=R(1,3);x=R(2,5);T=a*(x+k)+b*x;pay=Math.ceil((T+1)/500)*500}while(a===b||pay-T<20);
  return P(`1本${a}円のペンと1冊${b}円のノートを買います。ペンをノートより${k}本多く買い、${yen(pay)}円出したら、おつりは${yen(pay-T)}円でした。ノートを何冊買いましたか。`,`${x}冊`,eqLines(`ノートを ${X} 冊買ったとすると、ペンは (${X} + ${k}) 本`,`${a}(${X} + ${k}) + ${b}${X} = ${pay} − ${pay-T}`,`${a+b}${X} + ${a*k} = ${T}`,`${a+b}${X} = ${T-a*k}`,`${X} = ${x}`))}],
 ['share','過不足の問題','配り方を2通り式にして等しいとおく',d=>{
  const [it,u]=pick(ITEMS);let a,c,r1,r2,x;
  for(;;){a=R(2,6);c=a+R(1,3);
   if(d===0){r1=R(2,9);r2=-R(2,9)}else if(d===1){if(R(0,1)){r1=-R(2,9);r2=-R(r1*-1+1,r1*-1+12)}else{r1=R(2,9);r2=-R(1,12)}}else{r1=R(3,20);r2=R(1,r1-1)}
   x=(r2-r1)/(a-c);if(Number.isInteger(x)&&x>=4&&x<=16&&a*x+r1>=2*x)break}
  const N=a*x+r1;const say=r=>r>0?`${r}${u}余り`:r<0?`${-r}${u}足りません`:'ちょうど配れます';
  const say2=r=>r>0?`${r}${u}余ります`:r<0?`${-r}${u}足りません`:'ちょうど配れます';
  const t=r=>r>0?` + ${r}`:r<0?` − ${-r}`:'';
  return P(`何人かの子どもに${it}を配ります。1人に${a}${u}ずつ配ると${say(r1).replace('足りません','足りず')}、1人に${c}${u}ずつ配ると${say2(r2)}。子どもの人数と${it}の数を求めなさい。`,`子ども ${x}人、${it} ${N}${u}`,eqLines(`子どもの人数を ${X} 人とすると、${it}の数は2通りに表せる`,`${a}${X}${t(r1)} = ${c}${X}${t(r2)}`,`${cf(a-c)}${X} = ${mn(r2-r1)}`,`${X} = ${x}`,`${it}は ${a} × ${x}${t(r1)} = ${N}（${u}）`),{blanks:['人数','数']})}],
 ['speed','速さの問題','道のり＝速さ×時間、時間＝道のり÷速さ',d=>{
  if(d===0){let a,b,x,t;const mt=R(0,1);do{a=pick([2,3,4,5,6]);b=pick([2,3,4,5,6]);x=R(1,6)*a*b/gcd(a,b);t=x/a+x/b}while(a===b||(mt&&a>b)||x>30||t>8||!Number.isInteger(t));
   return P(mt?`山のふもとから頂上までの道を往復しました。登りは時速${a}km、下りは時速${b}kmで歩いたら、往復で${t}時間かかりました。ふもとから頂上までの道のりを求めなさい。`:`A地点とB地点の間を往復しました。行きは時速${a}km、帰りは時速${b}kmで歩いたら、往復で${t}時間かかりました。A地点とB地点の間の道のりを求めなさい。`,`${x}km`,eqLines(`道のりを ${X} km とすると`,`${fr(1,a).replace('1','<i>x</i>')} + ${fr(1,b).replace('1','<i>x</i>')} = ${t}`,`両辺に ${a*b/gcd(a,b)} をかけて ${a*b/gcd(a,b)/a===1?'':a*b/gcd(a,b)/a}${X} + ${a*b/gcd(a,b)/b===1?'':a*b/gcd(a,b)/b}${X} = ${t*a*b/gcd(a,b)}`,`${X} = ${x}`))}
  if(d===1){let a,b,x,t;do{a=pick([50,60,70,80]);b=pick([150,180,200,240,250]);const L=a*b/gcd(a,b);x=L*R(1,4);t=x/a-x/b}while(!Number.isInteger(t)||x>3000||t<4);
   const L=a*b/gcd(a,b);const G=pick(['図書館','駅','市民プール','おばあさんの家','公園']);return P(`家から${G}まで、分速${a}mで歩くと、分速${b}mで自転車で行くより${t}分多くかかります。家から${G}までの道のりを求めなさい。`,`${yen(x)}m`,eqLines(`道のりを ${X} m とすると`,`${fr(1,a).replace('>1<','><i>x</i><')} − ${fr(1,b).replace('>1<','><i>x</i><')} = ${t}`,`両辺に ${L} をかけて ${L/a===1?'':L/a}${X} − ${L/b===1?'':L/b}${X} = ${t*L}`,`${X} = ${x}`))}
  let a,b,t,x;do{a=pick([50,60,70,80]);b=pick([150,180,200,210,240]);t=R(5,15);x=a*t/(b-a)}while(!Number.isInteger(x)||x<2);
  return P(`弟が家を出発してから${t}分後に、兄が同じ道を追いかけました。弟は分速${a}m、兄は分速${b}mで進むとき、兄は出発してから何分後に弟に追いつきますか。`,`${x}分後`,eqLines(`兄が出発してから ${X} 分後に追いつくとすると、2人の進んだ道のりは等しい`,`${a}(${X} + ${t}) = ${b}${X}`,`${a}${X} + ${a*t} = ${b}${X}`,`${b-a}${X} = ${a*t}`,`${X} = ${x}`,`このとき家から ${yen(b*x)}m の地点で、問題に合っている。`))}],
 ['ratio','年齢・割合の問題','何年後・原価などを x とおく',d=>{
  if(d===0){let p,c,k,x;do{c=R(3,12);k=pick([2,3,4]);p=R(28,48);x=(p-k*c)/(k-1)}while(!Number.isInteger(x)||x<1||x>20);
   const [g1,g2]=pick([['父','子ども'],['母','娘'],['父','息子'],['母','子ども'],['おじ','おい']]);
   return P(`現在、${g1}は${p}歳、${g2}は${c}歳です。${g1}の年齢が${g2}の年齢の${k}倍になるのは何年後ですか。`,`${x}年後`,eqLines(`${X} 年後とすると`,`${p} + ${X} = ${k}(${c} + ${X})`,`${p} + ${X} = ${k*c} + ${k}${X}`,`${cf(1-k)}${X} = ${mn(k*c-p)}`,`${X} = ${x}`))}
  if(d===1){let w,x,b;do{w=R(1,4);x=R(8,60)*100;b=x*(10-w)/10}while(!Number.isInteger(b));
   return P(`ある品物を定価の${w}割引きで買ったら、代金は${yen(b)}円でした。この品物の定価を求めなさい。`,`${yen(x)}円`,eqLines(`定価を ${X} 円とすると`,`${X} × ${fr(10-w,10)} = ${b}`,`${X} = ${b} × ${fr(10,10-w)} = ${x}`))}
  let up,off,x,pr;do{up=R(2,5);off=R(1,up-1);x=R(4,30)*100;pr=x*(10+up)*(10-off)/100-x}while(!Number.isInteger(pr)||pr<=0);
  return P(`ある品物に、原価の${up}割の利益を見込んで定価をつけましたが、売れないので定価の${off}割引きで売ったところ、利益は${yen(pr)}円でした。この品物の原価を求めなさい。`,`${yen(x)}円`,eqLines(`原価を ${X} 円とすると、定価は ${fr(10+up,10)}${X} 円、売り値は ${fr(10+up,10)}${X} × ${fr(10-off,10)} 円`,`${fr((10+up)*(10-off),100)}${X} − ${X} = ${pr}`,`${fr((10+up)*(10-off)-100,100)}${X} = ${pr}`,`${X} = ${pr} × ${fr(100,(10+up)*(10-off)-100)} = ${x}`))}]
]);

/* --- 比例と反比例（グラフ・利用） --- */
function g1line(f,a,col){plot(f,x=>a*x,f.xr[0],f.xr[1],{w:0.55,col});return f}
topic('t1_propg','中1','比例・反比例のグラフと利用','比',[
 ['readgraph','グラフから式を求める','通る点の座標を読んで a を求める',d=>{
  const f=plane([-6,6],[-6,6],4.2);let ans=[],ex=[];
  const lines=[];
  if(d<2){const p=d===0?pick([1,2]):pick([3,4,5]);let q;do{q=R(-6,6)}while(q===0||(d===1&&gcd(p,q)!==1)||(d===0&&q%p!==0));const q2=q;const a=[q2,p];
   plot(f,x=>q2/p*x,-6,6,{w:0.55});f.dot(f.T(V(p,q2)));const lab=f.T(V(6,6*q2/p));
   ans.push('<i>y</i> = '+lin(a,0));ex.push(`グラフは点 (${p}, ${mn(q2)}) を通るので、<i>y</i> = <i>ax</i> に代入して ${mn(q2)} = ${p===1?'':p}<i>a</i>${p===1?'、<i>a</i>':`、<i>a</i> = ${mn(q2)} × ${fr(1,p)}`} = ${fr(q2,p)}`);
   return P('右の図の直線は比例のグラフです。このグラフの式を求めなさい。',ans[0],ex.join('<br>'),{fig:f.svg()})}
  const k=pick([4,6,8,12,-6,-8,-12]);const ps=[];for(let x=1;x<=6;x++)if(k%x===0&&Math.abs(k/x)<=6)ps.push(x);const px=pick(ps);
  plot(f,x=>k/x,0.2,6.6,{w:0.55});plot(f,x=>k/x,-6.6,-0.2,{w:0.55});f.dot(f.T(V(px,k/px)));
  let p;do{p=pick([1,2,3])}while(false);let q;do{q=R(-6,6)}while(!q||q*k>0===false&&false);q=k>0?-R(1,6):R(1,6);const g=gcd(p,q);
  plot(f,x=>q/p*x,-6,6,{w:0.55});f.dot(f.T(V(p,q)));
  f.text(vadd(f.T(V(5.4,k/5.4)),V(0,k>0?-3:3)),'②',{size:3.2});f.text(vadd(f.T(V(p*5/Math.max(p,Math.abs(q)*5/6),q*5/Math.max(p,Math.abs(q)*5/6))),V(3,0)),'①',{size:3.2});
  return P('右の図で、①は比例のグラフ、②は反比例のグラフです。①、②の式をそれぞれ求めなさい。',`① <i>y</i> = ${lin([q,p],0)}　② <i>y</i> = ${k<0?'−':''}${fr(Math.abs(k),1)}/<i>x</i>`.replace(/(\d+)\/<i>x<\/i>/,'<span class="frac"><span class="top">$1</span><span class="bottom"><i>x</i></span></span>'),
   `① 点 (${p}, ${mn(q)}) を通るので、<i>y</i> = <i>ax</i> に代入して ${mn(q)} = ${p===1?'':p}<i>a</i>${p===1?'':`、<i>a</i> = ${mn(q)} × ${fr(1,p)}`} = ${fr(q,p)}<br>② 点 (${px}, ${mn(k/px)}) を通るので <i>a</i> = ${px} × ${pn(k/px)} = ${mn(k)}`,{fig:f.svg(),blanks:['①','②']})}],
 ['draw','グラフをかく','原点ともう1点（反比例は何点か）をとる',d=>{
  const f=plane([-6,6],[-6,6],4.2);const g=plane([-6,6],[-6,6],4.2);let cases;
  if(d===0){const a=pick([2,3,-1,-2]);let b;do{b=pick([1,-3,3,-1,2])}while(b===a);cases=[[a,1],[b,1]]}
  else if(d===1){cases=shuffle([[2,3],[-3,2],[1,2],[-2,3],[3,4],[-1,3]]).slice(0,2)}
  else cases=[[pick([1,-1])*pick([2,3]),pick([3,4])].map((v,i)=>v),'inv'];
  const parts=[],ex=[];
  if(cases[1]!=='inv'){cases.forEach(([n,dd],i)=>{plot(g,x=>n/dd*x,-6,6,{w:0.6});const ex2=dd===1?n:n;let lx=Math.min(6,6*dd/Math.abs(n))*0.9;if(i===1){const [n0,d0]=cases[0];const l0=Math.min(6,6*d0/Math.abs(n0))*0.9;if(Math.hypot(lx-l0,n/dd*lx-n0/d0*l0)<2.2)lx*=0.55}g.text(vadd(g.T(V(lx,n/dd*lx)),V(3,0)),i?'(2)':'(1)',{size:3});parts.push(`(${i+1}) <i>y</i> = ${lin([n,dd],0)}`);ex.push(`(${i+1}) 原点と点 (${dd}, ${mn(n)}) を通る直線`)})}
  else{const [n,dd]=cases[0];const k=pick([6,-6,12,-8,8]);plot(g,x=>n/dd*x,-6,6,{w:0.6});plot(g,x=>k/x,0.2,6.6,{w:0.6});plot(g,x=>k/x,-6.6,-0.2,{w:0.6});
   const pts=[];for(let x=-6;x<=6;x++)if(x&&k%x===0&&Math.abs(k/x)<=6){pts.push(`(${mn(x)}, ${mn(k/x)})`);g.dot(g.T(V(x,k/x)),{r:0.6})}
   parts.push(`(1) <i>y</i> = ${lin([n,dd],0)}`,`(2) <i>y</i> = ${k<0?'−':''}<span class="frac"><span class="top">${Math.abs(k)}</span><span class="bottom"><i>x</i></span></span>`);ex.push(`(1) 原点と点 (${dd}, ${mn(n)}) を通る直線`,`(2) 点 ${pts.join('、')} などを通るなめらかな曲線（2つに分かれる）`)}
  return P('次の関数のグラフを右の図にかきなさい。<br>'+parts.join('　'),'右の図',ex.join('<br>'),{fig:f.svg(),afig:g.svg(),draw:1})}],
 ['use','比例・反比例の利用','y を x の式で表してから考える',d=>{
  if(d===0){const it=pick([['くぎ',20,'g'],['画びょう',50,'g'],['紙',100,'g']]);const n=it[1],w=R(2,9)*n/10*pick([1,2]);const W=w*R(8,30);const cnt=W/w*n;
   if(!Number.isInteger(cnt)||!Number.isInteger(w*10)||w===n)return null;
   return P(`同じ${it[0]}${n}${it[0]==='紙'?'枚':'本'}の重さをはかったら${w}gでした。この${it[0]}全部の重さをはかったら${W}gでした。${it[0]}は全部で約何${it[0]==='紙'?'枚':'本'}ありますか。`,`約${cnt}${it[0]==='紙'?'枚':'本'}`,eqLines(`${X}${it[0]==='紙'?'枚':'本'}の重さを ${Y} g とすると、${Y} は ${X} に比例し、${Y} = ${fr(w*10,n*10)}${X}`,`${Y} = ${W} のとき ${W} = ${fr(w*10,n*10)}${X}`,`${X} = ${W} × ${fr(n*10,w*10)} = ${cnt}`))}
  if(d===1){const a=pick([24,30,36,40,48]),b=pick([2,3,4,5]);const ab=a*b;const cs=[12,15,16,18,20,24,30,40,45,48,60].filter(c=>c!==a&&ab%c===0);const c=pick(cs);
   return P(`歯の数が${a}の歯車Aが毎分${b}回転し、それにかみ合う歯車Bがあります。Bの歯の数を${X}、毎分の回転数を${Y}とするとき、${Y}を${X}の式で表しなさい。また、Bの歯の数が${c}のとき、Bは毎分何回転しますか。`,`${Y} = <span class="frac"><span class="top">${ab}</span><span class="bottom"><i>x</i></span></span>、毎分${ab/c}回転`,eqLines(`かみ合う歯の数は等しいので ${X}${Y} = ${a} × ${b} = ${ab}`,`${Y} = <span class="frac"><span class="top">${ab}</span><span class="bottom">${X}</span></span>（反比例）`,`${X} = ${c} のとき ${Y} = ${ab/c}`),{blanks:['式','回転数']})}
  const L=pick([1200,1500,1800,2400]);const vs=[40,50,60,75,80,100,120,150].filter(v=>L%v===0);const v=pick(vs);
  return P(`家から${yen(L)}m離れた駅まで、分速${X} mで進むと${Y}分かかります。${Y}を${X}の式で表しなさい。また、${L/v}分で着くには分速何mで進めばよいですか。`,`${Y} = <span class="frac"><span class="top">${L}</span><span class="bottom"><i>x</i></span></span>、分速${v}m`,eqLines(`時間 ＝ 道のり ÷ 速さ より ${Y} = <span class="frac"><span class="top">${L}</span><span class="bottom">${X}</span></span>`,`${Y} = ${L/v} のとき ${L/v} = <span class="frac"><span class="top">${L}</span><span class="bottom">${X}</span></span>`,`両辺に ${X} をかけて　${L/v}${X} = ${L}`,`${X} = ${L} × ${fr(1,L/v)} = ${v}`),{blanks:['式','速さ']})}],
 ['coord','座標と点','x 座標、y 座標の順に書く',d=>{
  if(d===0){const f=plane([-5,5],[-5,5],4.4);const names=['A','B','C','D'];const used=new Set();const pts=names.map(n=>{let x,y;do{x=R(-5,5);y=R(-5,5)}while(!x||!y||used.has(x+','+y));used.add(x+','+y);return [n,x,y]});
   pts.forEach(([n,x,y])=>{f.dot(f.T(V(x,y)));f.text(vadd(f.T(V(x,y)),V(2.2*Math.sign(x),-2.2*Math.sign(y))),n,{size:3.3})});/* 名前は原点から遠ざかる向きに置き、Oや軸の数と重ならないようにする */
   return P('右の図の点A、B、C、Dの座標を答えなさい。',pts.map(([n,x,y])=>`${n}(${mn(x)}, ${mn(y)})`).join('　'),'点から x 軸、y 軸に垂直に下ろした目もりを読む。',{fig:f.svg(),blanks:['A','B','C','D']})}
  if(d===1){let x,y;do{x=R(-6,6);y=R(-6,6)}while(!x||!y);const kinds=[['x軸',x,-y],['y軸',-x,y],['原点',-x,-y]];
   return P(`点A(${mn(x)}, ${mn(y)}) について、次の点の座標を答えなさい。<br>(1) x軸について対称な点　(2) y軸について対称な点　(3) 原点について対称な点`,kinds.map((k,i)=>`(${i+1}) (${mn(k[1])}, ${mn(k[2])})`).join('　'),'x軸について対称 → y座標の符号が変わる。y軸について対称 → x座標の符号が変わる。原点について対称 → 両方の符号が変わる。',{blanks:['(1)','(2)','(3)']})}
  const k=pick([6,8,10,12,15,16,18,20,24,28,30,36]),neg=R(0,2)===0,pos=!neg&&R(0,1)===1;let c=0;for(let x=1;x<=k;x++)if(k%x===0)c++;const dv=range(1,k).filter(x=>k%x===0).join('、');
  const top=neg?'−'+k:String(k);const ask=pos?`${X}座標、${Y}座標がともに正の整数である点`:`${X}座標、${Y}座標がともに整数である点`;
  const ex=pos?`${X}が ${k} の正の約数のとき ${Y} も正の整数になる。${k} の正の約数は ${dv} の ${c} 個なので ${c} 個。`:neg?`${X}の絶対値が ${k} の約数のとき ${Y} も整数になる（${X}と${Y}は異符号）。${k} の正の約数は ${dv} の ${c} 個で、${X}が正の場合と負の場合があるので ${2*c} 個。`:`${X}が ${k} の約数のとき ${Y} も整数になる。正の約数は ${c} 個（${dv}）で、負の数も同じ数あるので ${2*c} 個。`;
  return P(`反比例 ${Y} = <span class="frac"><span class="top">${top}</span><span class="bottom"><i>x</i></span></span> のグラフ上の点で、${ask}は何個ありますか。`,`${pos?c:2*c}個`,ex)}]
]);

/* --- 平面図形 --- */
const ANGS=[30,45,60,72,90,120,135,144,150,210,240,270];
function piCoef(n,d){const g=gcd(n,d);n/=g;d/=g;return (d===1?(n===1?'':n):fr(n,d))+'π'}
function sectorFig(r,th,opt={}){const f=new Fig();const R0=26;const c=V(0,0);const a0=-90-th/2+ (opt.rot||0);const A=vadd(c,V(R0*Math.cos(a0*Math.PI/180),R0*Math.sin(a0*Math.PI/180))),B=vadd(c,V(R0*Math.cos((a0+th)*Math.PI/180),R0*Math.sin((a0+th)*Math.PI/180)));
 f.seg(c,A).seg(c,B).arcP(c,R0,a0,a0+th,{w:0.45});f.dot(c,{r:0.6});f.lab(c,'O',th>180?vsub(c,vsub(vmid(A,B),c)):vmid(A,B),3.2,{italic:1});if(opt.rl)f.side(c,A,opt.rl,B);f.arcP(c,5,a0,a0+th,{w:0.3,nob:1});if(opt.al){const m=(a0+th/2)*Math.PI/180,rr=th<50?9.5:8.6;f.text(vadd(c,V(rr*Math.cos(m),rr*Math.sin(m))),opt.al,{size:3.3})}
 if(opt.arc){opt.arc=strip(opt.arc);const m=(a0+th/2)*Math.PI/180;f.text(vadd(c,V((R0+5)*Math.cos(m),(R0+5)*Math.sin(m))),opt.arc,{size:3.2})}return f.svg()}
topic('t1_plane','中1','平面図形（おうぎ形・移動・作図）','形',[
 ['sector','おうぎ形の弧と面積','弧＝2πr×a/360、面積＝πr²×a/360',d=>{
  if(d<=1){const th=d===0?pick([45,60,90,120,135,150]):pick([72,144,210,240,270,300]);const r=pick(d===0?[3,4,6,8,9,12]:[5,6,9,10,12,15]);
   return P(`半径${r}cm、中心角${th}°のおうぎ形の弧の長さと面積を求めなさい。（円周率はπ）`,`弧 ${piCoef(2*r*th,360)} cm、面積 ${piCoef(r*r*th,360)} cm${sup(2)}`,eqLines(`弧 ＝ 2π × ${r} × ${fr(th,360)} = ${piCoef(2*r*th,360)}（cm）`,`面積 ＝ π × ${r}${sup(2)} × ${fr(th,360)} = ${piCoef(r*r*th,360)}（cm${sup(2)}）`),{fig:sectorFig(r,th,{rl:r+'cm',al:th+'°'}),blanks:['弧','面積']})}
  let r,th,l;do{r=pick([3,4,5,6,8,9,10,12]);th=pick([40,60,72,80,90,100,108,120,135,144,150,160,200,216,240]);l=[2*r*th,360]}while(!Number.isInteger(2*r*th/360*2));
  return P(`半径${r}cm、弧の長さ ${piCoef(l[0],l[1])} cm のおうぎ形の中心角と面積を求めなさい。`,`中心角 ${th}°、面積 ${piCoef(r*r*th,360)} cm${sup(2)}`,eqLines(`中心角を ${X}° とすると 2π × ${r} × ${fr(1,360).replace('>1<','><i>x</i><')} = ${piCoef(l[0],l[1])}`,`両辺を π でわって　${fr(r,180)}${X} = ${fr(l[0],l[1])}`,`${X} = ${fr(l[0],l[1])} × ${fr(180,r)} = ${th}`,`面積 ＝ ${fr(1,2)} × 弧 × 半径 ＝ ${fr(1,2)} × ${piCoef(l[0],l[1])} × ${r} = ${piCoef(r*r*th,360)}（cm${sup(2)}）`),{fig:sectorFig(r,th,{rl:r+'cm',al:'?',arc:piCoef(l[0],l[1])+'cm'}),blanks:['中心角','面積']})}],
 ['move','図形の移動','頂点を1つずつ移してから結ぶ',d=>{
  const W=12,H=9,u=4.6;let tri,res,desc,mk;
  for(let tries=0;tries<200;tries++){
   const bx=d===0?R(1,4):R(1,5),by=R(1,H-4);tri=[[bx,by],[bx+R(1,3),by+R(2,3)],[bx+R(2,4),by+R(0,1)]].map(([x,y])=>[x,y]);
   if(d===0){const dx=R(3,6),dy=R(-2,2);res=tri.map(([x,y])=>[x+dx,y+dy]);desc='矢印 PQ の向きと長さだけ平行移動';mk={dx,dy}}
   else if(d===1){if(R(0,1)){const lx=Math.max(...tri.map(p=>p[0]))+R(1,2);res=tri.map(([x,y])=>[2*lx-x,y]);desc='直線 ℓ を対称の軸として対称移動';mk={lx}}else{const o=[Math.max(...tri.map(p=>p[0]))+1,R(2,H-2)];res=tri.map(([x,y])=>[2*o[0]-x,2*o[1]-y]);desc='点 O を中心として 180° 回転移動';mk={o}}}
   else{const o=[R(4,8),R(2,7)];const cw=R(0,1);res=tri.map(([x,y])=>{const dx=x-o[0],dy=y-o[1];return cw?[o[0]+dy,o[1]-dx]:[o[0]-dy,o[1]+dx]});desc=`点 O を中心として時計の針の回転${cw?'と同じ':'と反対の'}向きに 90° 回転移動`;mk={o}}
   const bb=a=>[Math.min(...a.map(p=>p[0])),Math.max(...a.map(p=>p[0])),Math.min(...a.map(p=>p[1])),Math.max(...a.map(p=>p[1]))];const [a0,a1,b0,b1]=bb(tri),[c0,c1,d0,d1]=bb(res);const apart=a1<c0||c1<a0||b1<d0||d1<b0;
   /* 回転の中心Oが頂点に重なる・近すぎると、Oと頂点の名前が重なるので選び直す */
   const farO=!(mk&&mk.o)||[...tri,...res].every(([x,y])=>Math.hypot(x-mk.o[0],y-mk.o[1])>=1.5);
   /* もとの頂点と移した頂点が近すぎると、名前（CとA'など）が重なるので選び直す */
   const gap=Math.min(...tri.flatMap(([x,y])=>res.map(([u,v])=>Math.hypot(x-u,y-v))))>=2;
   if(apart&&farO&&gap&&res.every(([x,y])=>x>=0&&x<=W&&y>=0&&y<=H)&&tri.every(([x,y])=>x>=0&&x<=W&&y>=0&&y<=H))break}
  const mkfig=(withRes)=>{const f=new Fig();const T=([x,y])=>V(x*u,(H-y)*u);for(let x=0;x<=W;x++)f.seg(T([x,0]),T([x,H]),{w:0.15,col:'#999'});for(let y=0;y<=H;y++)f.seg(T([0,y]),T([W,y]),{w:0.15,col:'#999'});
   f.poly(tri.map(T),{w:0.5});['A','B','C'].forEach((n,i)=>f.lab(T(tri[i]),n,tri.map(T),3,{size:3.2}));
   if(mk.dx!==undefined){const p=[0.5+0,H-0.5],q=[p[0]+mk.dx,p[1]+mk.dy];const pp=[p[0],Math.min(H,Math.max(0,p[1]))];f.arrow(T(pp),T([pp[0]+mk.dx,pp[1]+mk.dy]),{w:0.45});f.text(vadd(T(pp),V(-2,-2)),'P',{size:3});f.text(vadd(T([pp[0]+mk.dx,pp[1]+mk.dy]),V(2,-2)),'Q',{size:3})}
   if(mk.lx!==undefined){f.seg(T([mk.lx,-0.3]),T([mk.lx,H+0.3]),{w:0.5});f.text(vadd(T([mk.lx,H]),V(2,-2)),'ℓ',{size:3.4,italic:1})}
   if(mk.o){f.dot(T(mk.o),{r:0.8});f.text(vadd(T(mk.o),V(2.2,2.4)),'O',{size:3.2})}
   if(withRes){f.poly(res.map(T),{w:0.5});["A'","B'","C'"].forEach((n,i)=>f.lab(T(res[i]),n,res.map(T),3,{size:3.2}))}
   return f.svg()};
  if(mk.dx!==undefined){/* 矢印は図形と重ならないよう左上に。重なる時も読みやすさ優先 */}
  return P(`右の図の△ABCを、${desc}させた△A'B'C'をかきなさい。`,'右の図',`各頂点を同じきまりで移して、A'、B'、C' を結ぶ。`,{fig:mkfig(false),afig:mkfig(true),draw:1})}],
 ['construct','基本の作図','コンパスで同じ長さをとって交点を作る',d=>conGen(d)]
]);
/* 作図：図は画面座標（mm） */
function circX(c1,r1_,c2,r2_){const dd=vdist(c1,c2);const a=(r1_*r1_-r2_*r2_+dd*dd)/(2*dd);const h=Math.sqrt(Math.max(0,r1_*r1_-a*a));const m=vadd(c1,vmul(vsub(c2,c1),a/dd));const p=vperp(vunit(vsub(c2,c1)));return [vadd(m,vmul(p,h)),vsub(m,vmul(p,h))]}
function arcAround(f,c,r,p,span=18){const a=Math.atan2(p.y-c.y,p.x-c.x)*180/Math.PI;f.arcP(c,r,a-span,a+span,{w:0.3,col:'#555',nob:1});return f}
function perpBis(f,A,B){const r=vdist(A,B)*0.68;const [p,q]=circX(A,r,B,r);arcAround(f,A,r,p);arcAround(f,A,r,q);arcAround(f,B,r,p);arcAround(f,B,r,q);const u=vunit(vsub(q,p));return [vsub(p,vmul(u,6)),vadd(q,vmul(u,6)),p,q]}
function conGen(d){
 const rot=R(-25,25);const Rt=p=>vrot(p,rot);
 const t=d===0?pick(['bis','ang']):d===1?pick(['perp','ang','bis']):pick(['eqd','tan','perpOn']);
 const f=new Fig(),g=new Fig();const both=(fn)=>{fn(f);fn(g)};let q,ex;
 const box=(pts)=>{for(const F of [f,g])F.pts.push(...pts)};
 if(t==='bis'){const A=Rt(V(-17,4)),B=Rt(V(17,-4));both(F=>{F.seg(A,B,{w:0.45});F.dot(A).dot(B);F.lab(A,'A',B,3.4);F.lab(B,'B',A,3.4)});const [s,e]=perpBis(g,A,B);g.seg(s,e,{w:0.45});box([V(-22,-22),V(22,22)]);
  q='線分ABの垂直二等分線を作図しなさい。';ex='A、Bを中心として等しい半径の円をかき、その2つの交点を通る直線をひく。'}
 if(t==='ang'){const th=R(50,110);const O=V(-18,12);const X1=vadd(O,V(40,0)),Y1=vadd(O,vrot(V(40,0),-th));both(F=>{F.seg(O,X1,{w:0.45}).seg(O,Y1,{w:0.45});F.lab(O,'O',vmid(X1,Y1),3.4);F.text(vadd(X1,V(2.5,0)),'X',{size:3.4});F.text(vadd(Y1,vmul(vunit(vsub(Y1,O)),3)),'Y',{size:3.4})});
  const r=14;const P1=vadd(O,V(r,0)),P2=vadd(O,vrot(V(r,0),-th));g.arcP(O,r,-th-8,8,{w:0.3,col:'#555',nob:1});const r2=r*0.9;const [z]=circX(P1,r2,P2,r2).sort((a,b)=>vdist(b,O)-vdist(a,O));arcAround(g,P1,r2,z,14);arcAround(g,P2,r2,z,14);g.seg(O,vadd(O,vmul(vunit(vsub(z,O)),42)),{w:0.45});
  q='∠XOYの二等分線を作図しなさい。';ex='Oを中心とする円とOX、OYの交点をとり、その2点を中心として等しい半径の円をかく。その交点とOを結ぶ。'}
 if(t==='perp'){const L1=V(-25,8),L2=V(25,8);const Pp=V(R(-8,8),-14);both(F=>{F.seg(L1,L2,{w:0.45});F.text(vadd(L2,V(2.5,-1)),'ℓ',{size:3.6,italic:1});F.dot(Pp);F.text(vadd(Pp,V(-3,-1.5)),'P',{size:3.4})});
  const r=26;const [a,b]=[V(Pp.x-Math.sqrt(r*r-22*22),8),V(Pp.x+Math.sqrt(r*r-22*22),8)];g.arcP(Pp,r,90-35,90+35,{w:0.3,col:'#555',nob:1});const [z]=circX(a,r*0.9,b,r*0.9).sort((p,q2)=>q2.y-p.y);arcAround(g,a,r*0.9,z,12);arcAround(g,b,r*0.9,z,12);g.seg(vadd(Pp,V(0,-4)),vadd(z,V(0,3)),{w:0.45});
  q='点Pを通り、直線ℓに垂直な直線を作図しなさい。';ex='Pを中心とする円とℓの交点を2つとり、その2点を中心として等しい半径の円をかく。その交点とPを通る直線をひく。'}
 if(t==='eqd'){const L1=V(-28,10),L2=V(28,10);const A=V(R(-16,-6),R(-16,-8)),B=V(R(6,18),R(-6,2));both(F=>{F.seg(L1,L2,{w:0.45});F.text(vadd(L2,V(2.5,-1)),'ℓ',{size:3.6,italic:1});F.dot(A).dot(B);F.lab(A,'A',V(A.x,20),3.2);F.lab(B,'B',V(B.x,20),3.2)});
  const [s,e,p,qq]=perpBis(g,A,B);const Px=vint(s,e,L1,L2);g.seg(p,Px,{w:0.3,dash:'1.2 1'});g.dot(Px);g.text(vadd(Px,V(0,3.6)),'P',{size:3.2});
  q='直線ℓ上にあって、2点A、Bから等しい距離にある点Pを作図しなさい。';ex='2点から等しい距離にある点は、線分ABの垂直二等分線上にある。垂直二等分線とℓの交点がP。'}
 if(t==='tan'){const O=V(0,0),r=15;const a=R(200,330);const A=V(r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180));both(F=>{F.circ(O,r,{w:0.45});F.dot(O).dot(A);F.text(vadd(O,V(-2.4,2.6)),'O',{size:3.2});F.lab(A,'A',vsub(A,vrot(vsub(A,O),40)),3.6)});
  const u=vunit(vsub(A,O));const ext=vadd(A,vmul(u,15));g.seg(O,ext,{w:0.3,dash:'1.2 1'});const [s,e]=perpBis(g,vsub(A,vmul(u,9)),vadd(A,vmul(u,9)));g.seg(vsub(A,vmul(vperp(u),26)),vadd(A,vmul(vperp(u),26)),{w:0.45});box([V(-30,-30),V(30,30)]);
  q='円Oの周上の点Aを接点とする接線を作図しなさい。';ex='直線OAをひき、点Aを通りOAに垂直な直線をひく（接線は接点を通る半径に垂直）。'}
 if(t==='perpOn'){const A=V(-24,6),B=V(24,6);const Pp=V(R(-10,10),6);both(F=>{F.seg(A,B,{w:0.45});F.dot(Pp);F.text(vadd(Pp,V(0,3.6)),'P',{size:3.2});F.text(vadd(B,V(2.5,-1)),'ℓ',{size:3.6,italic:1})});
  const r=9;const a=V(Pp.x-r,6),b=V(Pp.x+r,6);g.arcP(Pp,r,-185,5,{w:0.3,col:'#555',nob:1});const r2=15;const [z]=circX(a,r2,b,r2).sort((p,q2)=>p.y-q2.y);arcAround(g,a,r2,z,12);arcAround(g,b,r2,z,12);g.seg(Pp,vadd(z,V(0,-6)),{w:0.45});
  const ang=pick([45,30]);
  if(ang===45){/* 45° まで */const z2=vadd(Pp,V(0,-20));}
  box([V(-28,-26),V(28,14)]);
  q='直線ℓ上の点Pを通り、ℓに垂直な直線を作図しなさい。';ex='Pを中心とする円とℓの交点を2つとり、その2点を中心として等しい半径の円をかく。その交点とPを結ぶ（180°の角の二等分線）。'}
 box([V(-24,-20),V(24,18)]);
 return P(q,'右の図',ex,{fig:f.svg({pad:3}),afig:g.svg({pad:3}),draw:1})}

/* --- 空間図形 --- */
/* 斜投影（キャビネット図）：奥行き方向 (cos30,−sin30)*0.5 */
function obl(x,y,z,s=1){return V((x+z*0.45*0.866)*s,(-y-z*0.45*0.5)*s)}
function prismFig(base,h,s,lab=[]){/* base: [[x,z],...] in floor, 高さ h */const f=new Fig();const B=base.map(([x,z])=>obl(x,0,z,s)),T=base.map(([x,z])=>obl(x,h,z,s));
 const n=base.length;/* 隠れる辺：奥側の頂点（zが最大）に接する辺を点線 */const zmax=Math.max(...base.map(p=>p[1]));const back=base.map((p,i)=>i).filter(i=>base[i][1]===zmax);const hi=back.reduce((m,i)=>base[i][0]<base[m][0]?i:m,back[0]);const hid=i=>i===hi;
 for(let i=0;i<n;i++){const j=(i+1)%n;f.seg(T[i],T[j],{w:0.4});f.seg(B[i],B[j],{w:0.4,dash:(hid(i)||hid(j))?'1.2 1':null});f.seg(B[i],T[i],{w:0.4,dash:hid(i)?'1.2 1':null})}
 return {f,B,T}}
function cylFig(r,h,s,cone){const f=new Fig();s=Math.max(s,10/r);if(h*s>52)s=Math.max(52/h,Math.min(s,10/r));const rx=r*s,ry=r*s*0.4,H=h*s;const c0=V(0,0),c1=V(0,-H);
 f.path(`M${-rx} 0 A${rx} ${ry} 0 0 0 ${rx} 0`,{w:0.4});f.path(`M${-rx} 0 A${rx} ${ry} 0 0 1 ${rx} 0`,{w:0.35,dash:'1.2 1'});
 if(cone){f.seg(V(-rx,0),c1,{w:0.4}).seg(V(rx,0),c1,{w:0.4})}else{f.path(`M${-rx} ${-H} A${rx} ${ry} 0 1 0 ${rx} ${-H} A${rx} ${ry} 0 1 0 ${-rx} ${-H}`,{w:0.4});f.seg(V(-rx,0),V(-rx,-H),{w:0.4}).seg(V(rx,0),V(rx,-H),{w:0.4})}
 f.pts.push(V(-rx,ry),V(rx,-H-ry));return {f,rx,ry,H}}
topic('t1_solid','中1','空間図形（体積・表面積・位置関係）','立',[
 ['volume','体積','柱体＝底面積×高さ、錐体＝1/3×底面積×高さ',d=>{
  if(d===0){if(R(0,1)){const a=R(3,8),b=R(3,7),h=R(4,10);const {f,B,T}=prismFig([[0,0],[a,0],[a,b],[0,b]],h,4.6);f.side(B[0],B[1],a+'cm',T[0]);f.side(B[1],B[2],b+'cm',B[0],3.2);f.side(B[0],T[0],h+'cm',B[1]);
    return P('右の図の直方体の体積を求めなさい。',`${a*b*h} cm${sup(3)}`,`${a} × ${b} × ${h} = ${a*b*h}（cm${sup(3)}）`,{fig:f.svg()})}
   const r=R(2,6),h=R(4,10);const {f,rx,H}=cylFig(r,h,3.4);f.seg(V(0,0),V(rx,0),{w:0.3});f.dot(V(0,0),{r:0.5});f.text(V(rx/2,-1.7),r+'cm',{size:3});f.text(V(rx+2,-H/2),h+'cm',{size:3.2,anchor:'start'});
   return P('右の図の円柱の体積を求めなさい。（円周率はπ）',`${r*r*h}π cm${sup(3)}`,`π × ${r}${sup(2)} × ${h} = ${r*r*h}π（cm${sup(3)}）`,{fig:f.svg()})}
  if(d===1){if(R(0,1)){const r=R(2,6),h=pick([3,4,5,6,8,9,12]);const {f,rx,H}=cylFig(r,h,3.4,1);f.seg(V(0,0),V(rx,0),{w:0.3});f.seg(V(0,0),V(0,-H),{w:0.3,dash:'1.2 1'});f.right(V(0,0),V(rx,0),V(0,-H),1.8);f.text(V(rx/2,-1.7),r+'cm',{size:3});f.text(V(-1.5,-H/2),h+'cm',{size:3.2,anchor:'end'});
    return P('右の図の円錐の体積を求めなさい。（円周率はπ）',`${piCoef(r*r*h,3)} cm${sup(3)}`,`${fr(1,3)} × π × ${r}${sup(2)} × ${h} = ${piCoef(r*r*h,3)}（cm${sup(3)}）`,{fig:f.svg()})}
   const a=pick([3,4,5,6,8]),h=pick([3,4,6,7,9,10]);const f=new Fig();const s=3.4;const b=[[0,0],[a,0],[a,a],[0,a]].map(([x,z])=>obl(x,0,z,s));const top=obl(a/2,h,a/2,s);
   f.seg(b[0],b[1]).seg(b[1],b[2]).seg(b[2],b[3],{dash:'1.2 1'}).seg(b[3],b[0],{dash:'1.2 1'});b.forEach((p,i)=>f.seg(p,top,{dash:i===3?'1.2 1':null}));const foot=obl(a/2,0,a/2,s);f.seg(top,foot,{dash:'1.2 1',w:0.3});f.side(b[0],b[1],a+'cm',top);
   return P(`右の図は、底面が1辺${a}cmの正方形で、高さが${h}cmの正四角錐です。体積を求めなさい。`,`${a*a*h/3===Math.round(a*a*h/3)?a*a*h/3:frT(a*a*h,3)} cm${sup(3)}`.replace(/(\d+)\/(\d+)/,(m,p,q)=>fr(+p,+q)),`${fr(1,3)} × ${a}${sup(2)} × ${h} = ${fr(a*a*h,3)}（cm${sup(3)}）`,{fig:f.svg()})}
  const r=pick([2,3,4,5,6,9]);if(R(0,1))return P(`半径${r}cmの球の体積と表面積を求めなさい。（円周率はπ）`,`体積 ${piCoef(4*r*r*r,3)} cm${sup(3)}、表面積 ${4*r*r}π cm${sup(2)}`,eqLines(`体積 ＝ ${fr(4,3)}π × ${r}${sup(3)} = ${piCoef(4*r*r*r,3)}（cm${sup(3)}）`,`表面積 ＝ 4π × ${r}${sup(2)} = ${4*r*r}π（cm${sup(2)}）`),{blanks:['体積','表面積']});
  const r2=pick([3,6]);const h=pick([4,5,8]);return P(`底面の半径が${r2}cm、高さが${h}cmの円柱の上に、同じ半径の半球をのせた立体の体積を求めなさい。（円周率はπ）`,`${r2*r2*h+2*r2*r2*r2/3}π cm${sup(3)}`,eqLines(`円柱：π × ${r2}${sup(2)} × ${h} = ${r2*r2*h}π`,`半球：${fr(4,3)}π × ${r2}${sup(3)} × ${fr(1,2)} = ${2*r2*r2*r2/3}π`,`合計 ${r2*r2*h+2*r2*r2*r2/3}π（cm${sup(3)}）`))}],
 ['surface','表面積','展開図を考えて、底面積＋側面積',d=>{
  if(d===0){const a=R(2,6),b=R(3,7),c=R(3,9);return P(`縦${a}cm、横${b}cm、高さ${c}cmの直方体の表面積を求めなさい。`,`${2*(a*b+b*c+c*a)} cm${sup(2)}`,`(${a}×${b} + ${b}×${c} + ${c}×${a}) × 2 = ${2*(a*b+b*c+c*a)}（cm${sup(2)}）`)}
  if(d===1){const r=R(2,5),h=R(3,10);const {f,rx,H}=cylFig(r,h,3.4);f.seg(V(0,0),V(rx,0),{w:0.3});f.text(V(rx/2,-1.7),r+'cm',{size:3});f.text(V(rx+2,-H/2),h+'cm',{size:3.2,anchor:'start'});
   return P('右の図の円柱の表面積を求めなさい。（円周率はπ）',`${2*r*r+2*r*h}π cm${sup(2)}`,eqLines(`底面積 π × ${r}${sup(2)} = ${r*r}π を2つ`,`側面は 縦 ${h}、横 2π × ${r} の長方形で ${2*r*h}π`,`${2*r*r}π + ${2*r*h}π = ${2*r*r+2*r*h}π（cm${sup(2)}）`),{fig:f.svg()})}
  let r,l;do{r=R(2,6);l=R(r+2,15)}while(360*r%l!==0);const {f,rx,H}=cylFig(r,Math.sqrt(l*l-r*r),2.6,1);f.seg(V(0,0),V(rx,0),{w:0.3});f.text(V(rx/2,-1.7),r+'cm',{size:3});f.text(vadd(vmid(V(rx,0),V(0,-H)),V(2.5,0)),l+'cm',{size:3.2,anchor:'start'});
  return P(`右の図は、母線の長さが${l}cm、底面の半径が${r}cmの円錐です。展開図で側面になるおうぎ形の中心角と、この円錐の表面積を求めなさい。（円周率はπ）`,`中心角 ${360*r/l}°、表面積 ${r*r+r*l}π cm${sup(2)}`,eqLines(`おうぎ形の弧 ＝ 底面の円周 ＝ ${2*r}π`,`中心角 ＝ 360° × ${fr(2*r,2*l)} = ${360*r/l}°`,`側面積 ＝ π × ${l}${sup(2)} × ${fr(r,l)} = ${r*l}π、底面積 ${r*r}π`,`表面積 ${r*r+r*l}π（cm${sup(2)}）`),{fig:f.svg(),blanks:['中心角','表面積']})}],
 ['position','直線や平面の位置関係','平行・交わる・ねじれの位置を見分ける',d=>{
  const cub=d<2;const s=4;let V3,E,names,faces;
  if(cub){const a=6,b=4,c=4;names=['A','B','C','D','E','F','G','H'];V3=[[0,c,0],[a,c,0],[a,c,b],[0,c,b],[0,0,0],[a,0,0],[a,0,b],[0,0,b]];E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];faces=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]}
  else{names=['A','B','C','D','E','F'];V3=[[0,5,0],[6,5,0],[2,5,4],[0,0,0],[6,0,0],[2,0,4]];E=[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[1,4],[2,5]];faces=[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]]}
  const f=new Fig();const Pp=V3.map(([x,y,z])=>obl(x,y,z,s));const hidV=cub?7:5;
  E.forEach(([i,j])=>f.seg(Pp[i],Pp[j],{w:0.4,dash:(i===hidV||j===hidV)?'1.2 1':null}));const LD=cub?[[-1,-0.6],[0.75,0.75],[0.8,-0.8],[-0.3,-1],[-1,0.6],[0,1],[1,0.3],[0.8,-0.8]]:[[-1,-0.3],[1,-0.3],[0,-1],[-1,0.4],[1,0.4],[0.9,-0.7]];names.forEach((n,i)=>f.text(vadd(Pp[i],vmul(vunit(V(...LD[i])),3.4)),n,{size:3.3}));
  const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const dir=([i,j])=>sub(V3[j],V3[i]);const par=(e1,e2)=>cross(dir(e1),dir(e2)).every(v=>Math.abs(v)<1e-9);const share=(e1,e2)=>e1.some(v=>e2.includes(v));
  const eN=e=>'辺'+names[e[0]]+names[e[1]];const tgt=pick(E);
  const lineInt=(e1,e2)=>{if(share(e1,e2))return true;if(par(e1,e2))return false;const n=cross(dir(e1),dir(e2));return Math.abs(dot3(sub(V3[e2[0]],V3[e1[0]]),n))<1e-9};
  const kind=d===0?pick(['par','skew']):d===1?pick(['skew','perpF','parF']):pick(['skew','perpF','parE']);
  let q,list;
  if(kind==='par'){list=E.filter(e=>e!==tgt&&par(e,tgt)).map(eN);q=`${eN(tgt)}と平行な辺をすべて答えなさい。`}
  if(kind==='skew'){list=E.filter(e=>e!==tgt&&!par(e,tgt)&&!lineInt(e,tgt)).map(eN);q=`${eN(tgt)}とねじれの位置にある辺をすべて答えなさい。`}
  const nrm=fc=>cross(sub(V3[fc[1]],V3[fc[0]]),sub(V3[fc[2]],V3[fc[0]]));const fN=fc=>'面'+fc.map(i=>names[i]).join('');
  let tf=pick(faces);
  if(kind==='perpF'){list=E.filter(e=>cross(dir(e),nrm(tf)).every(v=>Math.abs(v)<1e-9)).map(eN);q=`${fN(tf)}に垂直な辺をすべて答えなさい。`}
  if(kind==='parF'){list=E.filter(e=>Math.abs(dot3(dir(e),nrm(tf)))<1e-9&&!e.every(v=>tf.includes(v))&&!e.some(v=>tf.includes(v))).map(eN);q=`${fN(tf)}と平行な辺をすべて答えなさい。`}
  if(kind==='parE'){list=faces.filter(fc=>Math.abs(dot3(dir(tgt),nrm(fc)))<1e-9&&!tgt.some(v=>fc.includes(v))).map(fN);q=`${eN(tgt)}と平行な面をすべて答えなさい。`}
  if(!list.length)return null;
  return P(`右の図は${cub?'直方体':'三角柱'}です。${q}`,list.join('、'),kind==='skew'?'平行でなく、交わらない辺がねじれの位置にある。':kind==='perpF'?'面のどの直線とも垂直に交わる辺を探す。':'面と交わらない辺（面）を探す。',{fig:f.svg()})}],
 ['rotate','回転体','回転させると円柱・円錐になる',d=>{
  const s=4.6;const f=new Fig();let a,b,c,ans,ex,q;
  if(d===0){a=R(2,5);b=R(3,7);/* 長方形 横a 縦b を辺(縦)を軸に */const p=[V(0,0),V(a*s,0),V(a*s,-b*s),V(0,-b*s)];f.poly(p,{w:0.45});f.seg(V(0,2.5),V(0,-b*s-5),{w:0.4,dash:'3 1 0.6 1'});f.text(V(-2,-b*s-4),'ℓ',{size:3.4,italic:1});f.text(V(a*s/2+1,3.6),a+'cm',{size:3.2});f.side(p[1],p[2],b+'cm',p[0]);
   q='右の図の長方形を、直線ℓを軸として1回転させてできる立体の体積を求めなさい。（円周率はπ）';ans=`${a*a*b}π cm${sup(3)}`;ex=`底面の半径 ${a}cm、高さ ${b}cm の円柱になる。π × ${a}${sup(2)} × ${b} = ${a*a*b}π（cm${sup(3)}）`}
  else if(d===1){a=R(2,6);b=pick([3,4,5,6,9]);const p=[V(0,0),V(a*s,0),V(0,-b*s)];f.poly(p,{w:0.45});f.right(p[0],p[1],p[2],1.8);f.seg(V(0,2.5),V(0,-b*s-5),{w:0.4,dash:'3 1 0.6 1'});f.text(V(-2,-b*s-4),'ℓ',{size:3.4,italic:1});f.text(V(a*s/2+1,3.6),a+'cm',{size:3.2});f.text(V(-1.8,-b*s/2),b+'cm',{size:3.2,anchor:'end'});
   q='右の図の直角三角形を、直線ℓを軸として1回転させてできる立体の体積を求めなさい。（円周率はπ）';ans=`${piCoef(a*a*b,3)} cm${sup(3)}`;ex=`底面の半径 ${a}cm、高さ ${b}cm の円錐になる。${fr(1,3)} × π × ${a}${sup(2)} × ${b} = ${piCoef(a*a*b,3)}（cm${sup(3)}）`}
  else{a=R(2,5);b=R(2,5);c=pick([3,6]);/* 直角台形：下底a 上（円錐部分）: 長方形 a×b の上に高さ c の円錐 */const p=[V(0,0),V(a*s,0),V(a*s,-b*s),V(0,-(b+c)*s)];f.poly(p,{w:0.45});f.seg(V(0,2.5),V(0,-(b+c)*s-5),{w:0.4,dash:'3 1 0.6 1'});f.text(V(-2,-(b+c)*s-4),'ℓ',{size:3.4,italic:1});f.text(V(a*s/2+1,3.6),a+'cm',{size:3.2});f.side(p[1],p[2],b+'cm',p[0]);f.seg(p[2],V(0,-b*s),{w:0.25,dash:'1 1'});f.text(V(-1.5,-(b+c/2)*s),c+'cm',{size:3,anchor:'end'});
   q='右の図の台形を、直線ℓを軸として1回転させてできる立体の体積を求めなさい。（円周率はπ）';ans=`${piCoef(3*a*a*b+a*a*c,3)} cm${sup(3)}`;ex=eqLines(`円柱（半径${a}、高さ${b}）と円錐（半径${a}、高さ${c}）を合わせた立体`,`π × ${a}${sup(2)} × ${b} + ${fr(1,3)} × π × ${a}${sup(2)} × ${c} = ${piCoef(3*a*a*b+a*a*c,3)}（cm${sup(3)}）`)}
  return P(q,ans,ex,{fig:f.svg()})}]
]);

/* --- データの活用（中1） --- */
function median(a){const s=a.slice().sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2}
const nice=v=>Number.isInteger(v)?String(v):String(Math.round(v*100)/100);
function histFig(cls,freq,o={}){const f=new Fig();const bw=7,hu=o.hu||3;const n=freq.length;const mx=Math.max(...freq);
 const top=Math.ceil(mx/2)*2;for(let y=0;y<=top;y+=2){f.seg(V(0,-y*hu),V(n*bw,-y*hu),{w:0.15,col:'#999',nob:1});f.text(V(-1.5,-y*hu),String(y),{size:2.8,anchor:'end'})}
 freq.forEach((v,i)=>{if(v&&!(o.hide||[]).includes(i))f.poly([V(i*bw,0),V(i*bw,-v*hu),V((i+1)*bw,-v*hu),V((i+1)*bw,0)],{w:0.4,fill:'#e8e8e8'})});
 if(o.hide){const a=Math.min(...o.hide),b=Math.max(...o.hide)+1;f.poly([V(a*bw,0),V(a*bw,-top*hu),V(b*bw,-top*hu),V(b*bw,0)],{w:0.3,dash:'1.2,1',fill:'#fff'});f.text(V((a+b)*bw/2,-top*hu/2),'？',{size:4})}
 f.seg(V(0,0),V(n*bw+2,0),{w:0.4});f.seg(V(0,0),V(0,-top*hu-2),{w:0.4});
 for(let i=0;i<=n;i++)f.text(V(i*bw,3),String(cls[0]+cls[1]*i),{size:2.7});f.text(V(n*bw+2,6.5),o.unit||'',{size:2.8,anchor:'end'});f.text(V(-1,-top*hu-4.5),'(人)',{size:2.8});
 f.pts.push(V(-6,-top*hu-6),V(n*bw+4,8));return f.svg()}
function freqTable(rows,head){return '<table class="kt-table"><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table>'}
topic('t1_data','中1','データの活用（代表値・度数分布）','デ',[
 ['rep','代表値と範囲','平均値・中央値・最頻値・範囲',d=>{
  let a,ok=false;const n=d===0?pick([7,9]):pick([8,10,12]);
  for(let t=0;t<500&&!ok;t++){const base=R(10,30);a=Array.from({length:n},()=>base+R(-8,8));const m=pick(a);a[R(0,n-1)]=m;a[R(0,n-1)]=m;
   const cnt={};a.forEach(v=>cnt[v]=(cnt[v]||0)+1);const mx=Math.max(...Object.values(cnt));const modes=Object.keys(cnt).filter(k=>cnt[k]===mx);ok=modes.length===1&&mx>=2&&(sum(a)*10)%n===0}
  const cnt={};a.forEach(v=>cnt[v]=(cnt[v]||0)+1);const mode=+Object.keys(cnt).sort((x,y)=>cnt[y]-cnt[x])[0];const mean=sum(a)/n,med=median(a),rg=Math.max(...a)-Math.min(...a);
  const ctx=pick([['あるクラスの'+n+'人の40点満点の小テストの得点','点'],[n+'人のハンドボール投げの記録','m'],[n+'日間の最高気温','℃'],[n+'人の握力の記録','kg']]);
  const s=a.slice().sort((x,y)=>x-y);
  return P(`次のデータは、${ctx[0]}です。平均値、中央値、最頻値、範囲を求めなさい。<br><span class="kt-data">${a.join('、')}</span>（${ctx[1]}）`,`平均値 ${nice(mean)}${ctx[1]}、中央値 ${nice(med)}${ctx[1]}、最頻値 ${mode}${ctx[1]}、範囲 ${rg}${ctx[1]}`,eqLines(`小さい順：${s.join('、')}`,`平均値：合計は ${a.join(' + ')} = ${sum(a)}`,`${sum(a)} ÷ ${n} = ${nice(mean)}`,n%2?`中央値：${n}個なので、小さい方から ${(n+1)/2} 番目の ${med}`:`中央値：${n}個なので、小さい方から ${n/2} 番目と ${n/2+1} 番目の平均で (${s[n/2-1]} + ${s[n/2]}) ÷ 2 = ${nice(med)}`,`最頻値 ${mode}（${cnt[mode]}回）、範囲 ${Math.max(...a)} − ${Math.min(...a)} = ${rg}`),{blanks:['平均値','中央値','最頻値','範囲'],wide:1})}],
 ['table','度数分布表','相対度数＝度数÷合計、累積度数は上から足す',d=>{
  const ag=R(0,1);const w=5;const st=ag?pick([15,20,25]):pick([10,15]);const k=5;let fq;
  for(;;){const T=pick([20,25,40]);fq=Array.from({length:k},()=>R(1,T===40?12:8));fq[2]+=T-sum(fq);if(fq[2]>=1&&fq[2]<=16&&fq.filter(v=>v===Math.max(...fq)).length===1)break}
  const T=sum(fq);const hid=R(0,k-1);const cum=fq.map((_,i)=>sum(fq.slice(0,i+1)));const unit=ag?'kg':'m';
  const rows=fq.map((v,i)=>[`${st+w*i} 以上 ${st+w*(i+1)} 未満`,i===hid?'<i>ア</i>':v]);rows.push(['計',T]);
  const ri=R(0,k-1);const mi=fq.indexOf(Math.max(...fq));const medi=cum.findIndex(c=>c>=T/2+(T%2?0.5:0.5));
  const qs=[`(1) <i>ア</i> にあてはまる数`,`(2) ${st+w*ri}${unit}以上${st+w*(ri+1)}${unit}未満の階級の相対度数`,`(3) ${st+w*(k-2)}${unit}未満の累積度数`,`(4) 最頻値`];
  const midIdx=(()=>{const a=T/2;/* 中央値はT/2番目とT/2+1番目 → 同じ階級か */const i1=cum.findIndex(c=>c>=Math.ceil(a)),i2=cum.findIndex(c=>c>=Math.floor(a)+1);return i1===i2?i1:-1})();
  return P(`右の表は、ある${T}人の${ag?'握力':'ボール投げ'}の記録をまとめたものです。<br>${qs.join('<br>')}`,`(1) ${fq[hid]}　(2) ${rf(fq[ri]/T)}　(3) ${cum[k-3]}人　(4) ${st+w*mi+w/2}${unit}`,eqLines(`(1) ${T} − (${fq.filter((_,i)=>i!==hid).join(' + ')}) = ${fq[hid]}`,`(2) ${fq[ri]} ÷ ${T} = ${rf(fq[ri]/T)}`,`(3) ${fq.slice(0,k-2).join(' + ')} = ${cum[k-3]}`,`(4) 度数がいちばん多い階級の階級値 (${st+w*mi} + ${st+w*(mi+1)}) ÷ 2 = ${st+w*mi+w/2}`),{fig:freqTable(rows,[`記録(${unit})`,'度数(人)']),blanks:['(1)','(2)','(3)','(4)']})}],
 ['hist','ヒストグラム','柱の高さが度数',d=>{
  const w=5,st=pick([10,15,20,25]);const k=6;let fq;do{fq=Array.from({length:k},(_,i)=>Math.max(0,R(0,4)+(i>0&&i<k-1?R(1,4):0)))}while(sum(fq)<18||sum(fq)>32||fq.filter(v=>v===Math.max(...fq)).length>1);
  const T=sum(fq);const cum=fq.map((_,i)=>sum(fq.slice(0,i+1)));const th=R(2,k-2);const over=sum(fq.slice(th));const mi=fq.indexOf(Math.max(...fq));
  const i1=cum.findIndex(c=>c>=Math.ceil(T/2)),i2=cum.findIndex(c=>c>=Math.floor(T/2)+1);if(i1!==i2)return null;
  const pct=over/T;
  return P(`右のヒストグラムは、あるクラスの生徒の通学時間を表したものです。<br>(1) 生徒は全部で何人ですか。<br>(2) 通学時間が${st+w*th}分以上の生徒は全体の何%ですか（小数第1位を四捨五入）。<br>(3) 中央値がふくまれる階級を答えなさい。`,`(1) ${T}人　(2) ${(over*100)%T?'約':''}${Math.round(pct*100)}%　(3) ${st+w*i1}分以上${st+w*(i1+1)}分未満`,eqLines(`(1) ${fq.join(' + ')} = ${T}`,((over*100)%T?`(2) ${over} ÷ ${T} = ${dec(pct,3)} … 約 ${Math.round(pct*100)}%`:`(2) ${over} ÷ ${T} = ${+pct.toFixed(4)} なので ${(over*100)/T}%`),`(3) ${T}人なので、中央値は小さい方から ${T%2?(T+1)/2+' 番目の値':T/2+' 番目と '+(T/2+1)+' 番目の値の平均'}`,`小さい方から度数をたしていくと　${cum.slice(0,i1+1).join('、')}（人）`,`よって、${T%2?(T+1)/2+' 番目':T/2+' 番目と '+(T/2+1)+' 番目'}は ${st+w*i1}分以上${st+w*(i1+1)}分未満の階級にふくまれる`),{fig:histFig([st,w],fq,{unit:'(分)'}),blanks:['(1)','(2)','(3)']})}],
 ['relfreq','相対度数と確率','多数回の結果から確率を考える',d=>{
  const p=pick([0.42,0.38,0.55,0.61,0.28]);const ns=[100,200,500,1000,2000];const xs=ns.map(n=>Math.round(n*(p+(rnd()-0.5)*(0.12*100/n+0.01))));const rel=ns.map((n,i)=>xs[i]/n);
  const thing=pick(['ペットボトルのキャップを投げたとき、上向きになった','画びょうを投げたとき、針が上を向いた']);
  return P(`右の表は、${thing}回数を記録したものです。相対度数を小数第2位まで求め、上向きになる確率はおよそいくつと考えられるか答えなさい。`,`相対度数 ${rel.map(r=>dec(r)).join('、')}　確率 およそ ${dec(rel[4])}`,`回数が多くなるほど相対度数は一定の値に近づく。その値を確率と考える。いちばん多い ${ns[4]} 回のときの ${dec(rel[4])}。`,{fig:freqTable(ns.map((n,i)=>[n,xs[i],'']),['投げた回数','上向き','相対度数']),wide:1})}]
]);
