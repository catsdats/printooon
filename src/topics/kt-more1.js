/* ===== 型をふやす その1（文章題・確率・データ） ===== */
/* 既存の型はそのまま残し、同じ小単元に別の型を足す。その難しさに合わない型は null を返し、別の型が選ばれる。 */
function findTopic(id){return TOPICS.find(t=>t.id===id)}
function addVariants(tid,sid,...fns){const t=findTopic(tid);const s=t&&t.skills.find(k=>k.id===sid);if(!s)return;if(!s.alts)s.alts=[s.gen];s.alts.push(...fns);const alts=s.alts;
 /* 同じ型ばかり続かないよう、難易度ごとに「まだ使っていない型」から順に出す（全部使ったら一巡し直す） */
 /* 問題の種類が多い型ほど多めに出す（1つの問題しかない型が何度も出ないように）。重みは型ごとに何通り出るかを少し試して決める */
 const weight=d=>{const W=s._w||(s._w={});if(W[d])return W[d];W[d]=alts.map(g=>{const seen=new Set();for(let k=0;k<4;k++){let p=null;try{p=g(d)}catch(e){p=null}if(p)seen.add(String(p.q)+String(p.fig||'')+String(p.a))}return Math.max(1,seen.size)});return W[d]};
 s.gen=d=>{const B=s._bags||(s._bags={});for(let pass=0;pass<2;pass++){let bag=B[d];if(!bag||!bag.length){const w=weight(d);bag=[];alts.forEach((g,i)=>{for(let k=0;k<w[i];k++)bag.push(g)});bag=B[d]=shuffle(bag)}
  for(const g of shuffle(bag.slice())){if(bag.indexOf(g)<0)continue;let p=null;for(let k=0;k<3&&!p;k++){try{p=g(d)}catch(e){p=null}}if(p){bag.splice(bag.indexOf(g),1);return p}for(let i;(i=bag.indexOf(g))>=0;)bag.splice(i,1)}
  B[d]=null}return null}}
const solveTxt=(v,val)=>`これを解いて ${v} = ${val}`;
/* 割合は約分しないで a/100 と書く */
const pct=(a,b=100)=>'<span class="frac"><span class="top">'+a+'</span><span class="bottom">'+b+'</span></span>';

/* --- 中1 方程式の文章題 --- */
addVariants('t1_eqword','cost',
 d=>{if(d!==0)return null;const [it,u,ps]=pick([['ノート','冊',[90,110,120,130,150,160]],['ボールペン','本',[80,95,110,120,140]],['パン','個',[130,140,160,180,220]],['ジュース','本',[110,120,130,150,160]]]);let a,x,pay;do{a=pick(ps);x=R(2,8);pay=pick([500,1000,1000,2000])}while(pay<=a*x||pay-a*x<10);const c=pay-a*x;
  return P(`1${u}${a}円の${it}を何${u}か買い、${yen(pay)}円出したら、おつりは${yen(c)}円でした。${it}を何${u}買いましたか。`,`${x}${u}`,eqLines(`${it}を ${X} ${u}買ったとすると`,`${pay} − ${a}${X} = ${c}`,`${a}${X} = ${pay-c}`,`${X} = ${x}`))},
 d=>{if(d!==1)return null;const x=R(8,20)*10,k=R(4,12)*10,p=R(2,4),q=R(2,5);const T=q*x+p*(x+k);
  return P(`ケーキ1個の値段は、プリン1個の値段より${k}円高いです。ケーキ${p}個とプリン${q}個を買ったら、代金は${yen(T)}円でした。プリン1個の値段を求めなさい。`,`${x}円`,eqLines(`プリン1個を ${X} 円とすると、ケーキ1個は (${X} + ${k}) 円`,`${q}${X} + ${p}(${X} + ${k}) = ${T}`,`${p+q}${X} + ${p*k} = ${T}`,`${p+q}${X} = ${T-p*k}`,`${X} = ${x}`))},
 d=>{if(d!==2)return null;let x,a,p,q,c,np;for(let t=0;t<200;t++){x=R(6,30)*10;a=R(1,3);p=R(4,9);q=R(1,3);np=x*(10-a)/10;c=p*x-(p+q)*np;if(Number.isInteger(np)&&c>0&&c<np)break;c=0}if(!c)return null;
  return P(`ある品物を定価で${p}個買うつもりで、ちょうどの金額を持って店に行きました。ところが定価の${a}割引きで売っていたので、${p+q}個買うことができ、${c}円余りました。この品物の定価を求めなさい。`,`${x}円`,eqLines(`定価を ${X} 円とすると、持って行った金額は ${p}${X} 円、割引き後の値段は ${pct(10-a,10)}${X} 円`,`（持って行った金額）−（割引き後の値段）× ${p+q} =（余り）なので`,`${p}${X} − ${p+q} × ${pct(10-a,10)}${X} = ${c}`,`両辺に10をかけて ${10*p}${X} − ${(p+q)*(10-a)}${X} = ${10*c}`,`${cf(10*p-(p+q)*(10-a))}${X} = ${10*c}`,`${X} = ${x}`,`確かめ：持って行った金額は ${p} × ${x} = ${yen(p*x)} 円、割引き後の値段は ${np} 円で ${p+q} 個分は ${yen((p+q)*np)} 円、${yen(p*x)} − ${yen((p+q)*np)} = ${c} 円`))});
addVariants('t1_eqword','share',
 d=>{if(d!==0)return null;let x,a,c,b,e;for(;;){x=R(4,12);a=R(3,8)*100;c=a+R(1,3)*100;b=R(1,9)*50;e=(c-a)*x-b;if(e>0&&e<c)break}const T=a*x+b;
  return P(`何人かでお金を出し合って、プレゼントを買います。1人${a}円ずつ集めると${b}円足りず、1人${c}円ずつ集めると${e}円余ります。人数とプレゼントの値段を求めなさい。`,`${x}人、${yen(T)}円`,eqLines(`人数を ${X} 人とすると、プレゼントの値段は2通りに表せる`,`${a}${X} + ${b} = ${c}${X} − ${e}`,`${mn(a-c)}${X} = ${mn(-e-b)}`,`${X} = ${x}`,`値段は ${a} × ${x} + ${b} = ${T}（円）`),{blanks:['人数','値段']})},
 d=>{if(d===0)return null;let n,a,c,e,r,b;for(let t=0;t<300;t++){n=R(6,15);a=R(3,5);c=a+R(1,2);e=d===2?R(1,2):0;r=R(1,c-1);b=c*(n-e-1)+r-a*n;if(b>0&&b<=12)break;b=0}if(!b)return null;const N=a*n+b;
  return P(`何人かの生徒が長いすに座ります。1脚に${a}人ずつ座ると${b}人が座れません。1脚に${c}人ずつ座ると、最後の1脚には${r}人が座ることになり${e?`、さらに長いすが${e}脚余ります`:'ます'}。長いすの数と生徒の人数を求めなさい。`,`長いす ${n}脚、生徒 ${N}人`,eqLines(`長いすを ${X} 脚とすると、${a}人ずつのとき生徒は (${a}${X} + ${b}) 人`,`${c}人ずつのとき、${c}人座る長いすは (${X} − ${e+1}) 脚なので生徒は（${c}(${X} − ${e+1}) + ${r}）人`,`${a}${X} + ${b} = ${c}(${X} − ${e+1}) + ${r}`,`${a}${X} + ${b} = ${c}${X} − ${c*(e+1)-r}`,`${cf(a-c)}${X} = ${mn(-(c*(e+1)-r)-b)}`,`${X} = ${n}`,`生徒は ${a} × ${n} + ${b} = ${N}（人）`),{blanks:['長いす','生徒']})});
addVariants('t1_eqword','speed',
 d=>{if(d!==0)return null;let a,b,x,L;do{a=pick([60,70,80,90]);b=pick([50,60,70,80,100]);x=R(5,20);L=(a+b)*x}while(L>3000||L<500);
  return P(`周りの長さが${yen(L)}mの池があります。AさんとBさんが同じ地点から反対の方向に同時に出発しました。Aさんは分速${a}m、Bさんは分速${b}mで歩くとき、2人がはじめて出会うのは出発してから何分後ですか。`,`${x}分後`,eqLines(`${X} 分後に出会うとすると、2人の歩いた道のりの和が池の周りの長さになる`,`${a}${X} + ${b}${X} = ${L}`,`${a+b}${X} = ${L}`,`${X} = ${x}`))},
 d=>{if(d!==1)return null;let a,b,x,L;do{a=pick([150,160,180,200,210,240]);b=pick([60,70,80,90]);x=R(5,25);L=(a-b)*x}while(L>3000||L<600);
  return P(`周りの長さが${yen(L)}mの池があります。Aさんは自転車で分速${a}m、Bさんは歩いて分速${b}mで、同じ地点から同じ方向に同時に出発しました。AさんがBさんにはじめて追いつくのは、出発してから何分後ですか。`,`${x}分後`,eqLines(`${X} 分後に追いつくとすると、AさんはBさんより池1周分多く進んでいる`,`${a}${X} − ${b}${X} = ${L}`,`${a-b}${X} = ${L}`,`${X} = ${x}`))},
 d=>{if(d!==2)return null;let v,x,t1,t2,B,T;for(let k=0;k<300;k++){v=R(15,30);x=R(8,30)*10;t1=R(15,50);t2=R(10,60);B=v*t1-x;T=v*t2+x;if(B>=200&&T>=300&&B%10===0&&T%10===0&&B!==T)break;B=0}if(!B)return null;
  return P(`一定の速さで走る列車が、長さ${B}mの鉄橋を渡り始めてから渡り終わるまでに${t1}秒かかりました。また、この列車が長さ${T}mのトンネルに完全にかくれていた時間は${t2}秒でした。この列車の長さを求めなさい。`,`${x}m`,eqLines(`列車の長さを ${X} m とする`,`鉄橋を渡るとき進む道のりは (${B} + ${X}) m、トンネルにかくれている間に進む道のりは (${T} − ${X}) m`,`速さは同じなので ${fr(1,t1).replace('>1<',`>${B} + <i>x</i><`)} = ${fr(1,t2).replace('>1<',`>${T} − <i>x</i><`)}`,`${t2}(${B} + ${X}) = ${t1}(${T} − ${X})`,`${t2*B} + ${t2}${X} = ${t1*T} − ${t1}${X}`,`${t2}${X} + ${t1}${X} = ${t1*T} − ${t2*B}`,`${t1+t2}${X} = ${t1*T-t2*B}`,`${X} = ${x}（このとき速さは秒速 ${v}m）`))});
addVariants('t1_eqword','ratio',
 d=>{if(d!==0)return null;const x=R(5,30),k=R(2,4),c=R(1,9);const L=x+k*x+c;
  return P(`長さ${L}cmのテープを2本に切ったところ、長い方のテープは、短い方のテープの${k}倍より${c}cm長くなりました。短い方のテープの長さを求めなさい。`,`${x}cm`,eqLines(`短い方を ${X} cm とすると、長い方は (${k}${X} + ${c}) cm`,`${X} + ${k}${X} + ${c} = ${L}`,`${k+1}${X} = ${L-c}`,`${X} = ${x}`))},
 d=>{if(d!==1)return null;let p,c,k,x;do{c=R(10,18);k=pick([3,4,5]);x=R(2,c-3);p=k*(c-x)+x}while(p<30||p>60);
  return P(`現在、母は${p}歳、子どもは${c}歳です。母の年齢が子どもの年齢の${k}倍だったのは何年前ですか。`,`${x}年前`,eqLines(`${X} 年前とすると、母は (${p} − ${X}) 歳、子どもは (${c} − ${X}) 歳`,`${p} − ${X} = ${k}(${c} − ${X})`,`${p} − ${X} = ${k*c} − ${k}${X}`,`${k-1}${X} = ${k*c-p}`,`${X} = ${x}`))},
 d=>{if(d!==1)return null;let a,b,w,x;for(let t=0;t<200;t++){a=pick([6,8,10,12,15]);b=pick([3,4,5,6]);w=R(2,6)*100;x=w*(a-b)/b;if(a>b&&Number.isInteger(x))break;x=0}if(!x)return null;
  return P(`${a}%の食塩水が${w}gあります。これに水を加えて${b}%の食塩水にするには、水を何g加えればよいですか。`,`${x}g`,eqLines(`加える水を ${X} g とする。水を加えても食塩の量は変わらない`,`${w} × ${pct(a)} = (${w} + ${X}) × ${pct(b)}`,`両辺に100をかけて ${a*w} = ${b}(${w} + ${X})`,`${b}${X} = ${a*w-b*w}`,`${X} = ${x}`))},
 d=>{if(d!==2)return null;let a,b,c,T,x;for(let t=0;t<300;t++){a=R(8,15);b=R(2,6);c=R(b+1,a-1);T=R(2,8)*100;x=T*(c-b)/(a-b);if(Number.isInteger(x)&&x>0&&x<T)break;x=0}if(!x)return null;
  return P(`${a}%の食塩水と${b}%の食塩水を混ぜて、${c}%の食塩水を${T}g作ります。${a}%の食塩水を何g混ぜればよいですか。`,`${x}g`,eqLines(`${a}%の食塩水を ${X} g とすると、${b}%の食塩水は (${T} − ${X}) g`,`ふくまれる食塩の量について ${X} × ${pct(a)} + (${T} − ${X}) × ${pct(b)} = ${T} × ${pct(c)}`,`両辺に100をかけて ${a}${X} + ${b}(${T} − ${X}) = ${c*T}`,`${a-b}${X} = ${c*T-b*T}`,`${X} = ${x}`))});

/* --- 中2 連立方程式の文章題 --- */
addVariants('t2_simword','cost',
 d=>{if(d!==0)return null;let a,n,x,y;do{a=pick([84,110,120,140]);n=R(8,20);x=R(2,n-2);y=n-x}while(false);const T=50*x+a*y;
  return P(`1枚50円の切手と1枚${a}円の切手を合わせて${n}枚買ったら、代金は${yen(T)}円でした。それぞれの切手を何枚買いましたか。`,`50円切手 ${x}枚、${a}円切手 ${y}枚`,eqLines(`50円切手を ${X} 枚、${a}円切手を ${Y} 枚とすると`,`${X} + ${Y} = ${n} …①`,`50${X} + ${a}${Y} = ${T} …②`,...simSteps(X,Y,[1,1,n],[50,a,T],x,y)),{blanks:['50円切手',a+'円切手']})},
 d=>{if(d===0)return null;let x,y,p,q,T;for(let t=0;t<300;t++){x=R(5,40)*100;y=R(5,40)*100;p=pick(d===1?[10,20,30]:[15,20,25,30]);q=pick(d===1?[10,20,30,40]:[10,15,35,40]);T=x*(100-p)/100+y*(100-q)/100;if(p!==q&&x!==y&&Number.isInteger(T)&&Number.isInteger(x*(100-p)/100))break;T=0}if(!T)return null;const S=x+y;
  const ask2=d===2;const ax=x*(100-p)/100,ay=y*(100-q)/100;
  return P(`商品Aと商品Bの定価の合計は${yen(S)}円です。セールで、Aを定価の${p}%引き、Bを定価の${q}%引きで買ったところ、代金の合計は${yen(T)}円でした。${ask2?'セールでのAとBの値段':'AとBの定価'}をそれぞれ求めなさい。`,ask2?`A ${yen(ax)}円、B ${yen(ay)}円`:`A ${yen(x)}円、B ${yen(y)}円`,eqLines(`Aの定価を ${X} 円、Bの定価を ${Y} 円とすると`,`${X} + ${Y} = ${S} …①`,`${pct(100-p)}${X} + ${pct(100-q)}${Y} = ${T} …②`,...(()=>{const g=gcd(gcd(100-p,100-q),100),M=100/g;return [`② の両辺に ${M} をかけて　${sEq((100-p)/g,(100-q)/g,T*M,X,Y)} …③`,...simSteps(X,Y,[1,1,S],[(100-p)/g,(100-q)/g,T*M],x,y,'①','③')]})(),...(ask2?[`セールの値段は A：${x} × ${pct(100-p)} = ${ax}（円）、B：${y} × ${pct(100-q)} = ${ay}（円）`]:[])),{blanks:['A','B']})});
addVariants('t2_simword','speed',
 d=>{if(d!==1)return null;let x,y,t1,t2,L;for(let k=0;k<300;k++){x=R(6,20);y=R(1,5);if(y>=x)continue;L=pick([12,18,24,30,36,40,48,60]);t1=L/(x-y);t2=L/(x+y);if(Number.isInteger(t1)&&Number.isInteger(t2)&&t1<=8)break;L=0}if(!L)return null;
  return P(`川の上流と下流に${L}kmはなれた2地点があります。船でこの間を上るのに${t1}時間、下るのに${t2}時間かかりました。静水での船の速さと川の流れの速さはそれぞれ時速何kmですか。`,`船 時速${x}km、川の流れ 時速${y}km`,eqLines(`静水での船の速さを時速 ${X} km、川の流れの速さを時速 ${Y} km とすると`,`上りの速さは時速 (${X} − ${Y}) km、下りの速さは時速 (${X} + ${Y}) km`,`${t1}(${X} − ${Y}) = ${L}　→　${X} − ${Y} = ${L/t1} …①`,`${t2}(${X} + ${Y}) = ${L}　→　${X} + ${Y} = ${L/t2} …②`,...simSteps(X,Y,[1,-1,L/t1],[1,1,L/t2],x,y)),{blanks:['船','川の流れ']})},
 d=>{if(d!==2)return null;let a,b,t1,t2,L;for(let k=0;k<300;k++){a=R(7,16)*10;b=R(4,a/10-1)*10;t1=R(4,12);L=(a+b)*t1;t2=L/(a-b);if(Number.isInteger(t2)&&L<=3000&&t2<=60)break;L=0}if(!L)return null;
  return P(`周りの長さが${yen(L)}mの池の周りを、AさんとBさんが同じ地点から同時に出発して回ります。反対の方向に進むと${t1}分後にはじめて出会い、同じ方向に進むと${t2}分後にAさんがBさんにはじめて追いつきます。2人の速さはそれぞれ分速何mですか。`,`A 分速${a}m、B 分速${b}m`,eqLines(`Aの速さを分速 ${X} m、Bの速さを分速 ${Y} m とすると`,`反対方向：${t1}${X} + ${t1}${Y} = ${L}　→　${X} + ${Y} = ${a+b} …①`,`同じ方向：${t2}${X} − ${t2}${Y} = ${L}　→　${X} − ${Y} = ${a-b} …②`,...simSteps(X,Y,[1,1,a+b],[1,-1,a-b],a,b)),{blanks:['A','B']})});
addVariants('t2_simword','percent',
 d=>{if(d===0)return null;let a,b,x,y,c,T;for(let k=0;k<400;k++){a=R(8,16);b=R(2,6);x=R(1,8)*50;y=R(1,8)*50;T=x+y;c=(a*x+b*y)/T;if(Number.isInteger(c)&&c>b&&c<a&&x!==y)break;T=0}if(!T)return null;
  return P(`${a}%の食塩水と${b}%の食塩水を混ぜて、${c}%の食塩水を${T}g作りました。それぞれの食塩水を何g混ぜましたか。`,`${a}%の食塩水 ${x}g、${b}%の食塩水 ${y}g`,eqLines(`${a}%の食塩水を ${X} g、${b}%の食塩水を ${Y} g とすると`,`${X} + ${Y} = ${T} …①`,`食塩の量について ${pct(a)}${X} + ${pct(b)}${Y} = ${T} × ${pct(c)} …②`,`② の両辺に100をかけて ${a}${X} + ${b}${Y} = ${c*T} …③`,...simSteps(X,Y,[1,1,T],[a,b,c*T],x,y,'①','③')),{blanks:[a+'%',b+'%']})},
 d=>{if(d===0)return null;let x,y,p,q,T;for(let k=0;k<300;k++){x=R(3,30)*100;y=R(3,30)*100;p=R(1,5);q=R(1,5);T=x*(10+p)/10+y*(10+q)/10;if(p!==q&&x!==y&&Number.isInteger(T))break;T=0}if(!T)return null;const S=x+y;
  return P(`品物Aと品物Bを合わせて${yen(S)}円で仕入れました。Aには原価の${p}割、Bには原価の${q}割の利益を見込んで定価をつけたところ、定価の合計は${yen(T)}円になりました。AとBの原価をそれぞれ求めなさい。`,`A ${yen(x)}円、B ${yen(y)}円`,eqLines(`Aの原価を ${X} 円、Bの原価を ${Y} 円とすると`,`${X} + ${Y} = ${S} …①`,`${pct(10+p,10)}${X} + ${pct(10+q,10)}${Y} = ${T} …②`,`② の両辺に10をかけて ${10+p}${X} + ${10+q}${Y} = ${10*T} …③`,...simSteps(X,Y,[1,1,S],[10+p,10+q,10*T],x,y,'①','③')),{blanks:['A','B']})});
addVariants('t2_simword','digits',
 d=>{if(d!==0)return null;let x,y;do{x=R(10,60);y=R(3,40)}while(x<=y);
  return P(`大小2つの数があります。2つの数の和は${x+y}、差は${x-y}です。2つの数を求めなさい。`,`大きい数 ${x}、小さい数 ${y}`,eqLines(`大きい数を ${X}、小さい数を ${Y} とすると`,`${X} + ${Y} = ${x+y}`,`${X} − ${Y} = ${x-y}`,`2つの式をたして 2${X} = ${2*x}、${X} = ${x}`,`${Y} = ${x+y} − ${x} = ${y}`),{blanks:['大きい数','小さい数']})},
 d=>{if(d!==1)return null;let x,y,m,r;do{y=R(6,30);m=R(2,5);r=R(1,y-1);x=m*y+r}while(x+y>150);
  return P(`大小2つの自然数があります。2つの数の和は${x+y}で、大きい数を小さい数でわると、商が${m}で余りが${r}になります。2つの数を求めなさい。`,`大きい数 ${x}、小さい数 ${y}`,eqLines(`大きい数を ${X}、小さい数を ${Y} とすると`,`${X} + ${Y} = ${x+y} …①`,`${X} = ${m}${Y} + ${r} …②`,`② を ① に代入して　(${m}${Y} + ${r}) + ${Y} = ${x+y}`,`${m+1}${Y} = ${x+y} − ${r}`,`${m+1}${Y} = ${x+y-r}`,`${Y} = ${y}`,`② に代入して　${X} = ${m} × ${y} + ${r} = ${x}（余り ${r} は ${y} より小さいので問題に合う）`),{blanks:['大きい数','小さい数']})});

/* --- 中3 二次方程式の利用 --- */
addVariants('t3_quadword','num',
 d=>{if(d!==0)return null;let r,s;do{r=R(3,12);s=R(1,9)}while(r<=s);const a=r-s,b=r*s;
  return P(`ある正の数を2乗すると、${a===1?'その数に':`その数を${a}倍して`}${b}を加えた数に等しくなります。この正の数を求めなさい。`,`${r}`,eqLines(`この正の数を ${X} とすると`,`${X}${sup(2)} = ${cf(a)}${X} + ${b}`,`${X}${sup(2)} − ${cf(a)}${X} − ${b} = 0`,`(${X} − ${r})(${X} + ${s}) = 0`,`${X} = ${r}、${X} = −${s}`,`${X} は正の数なので ${X} = ${r}`))},
 d=>{if(d!==1)return null;let x,k,m,y;do{x=R(2,12);k=R(2,5);m=R(2,4);y=x+k}while(y<=m);const N=y*y-m*y;const o=y-m;
  return P(`ある自然数に${k}を加えて2乗するところを、まちがえて${k}を加えてから${m}倍したため、正しい答えより${N}小さくなりました。もとの自然数を求めなさい。`,`${x}`,eqLines(`もとの自然数を ${X} とすると`,`(${X} + ${k})${sup(2)} − ${m}(${X} + ${k}) = ${N}`,`${X} + ${k} = ${MI('A')} とおくと ${MI('A')}${sup(2)} − ${m}${MI('A')} − ${N} = 0`,`(${MI('A')} − ${y})(${MI('A')} + ${o}) = 0`,`${MI('A')} = ${y}、${MI('A')} = −${o}`,`${X} + ${k} = ${y} のとき ${X} = ${x}、${X} + ${k} = −${o} のとき ${X} = −${o+k}`,`${X} は自然数なので ${X} = ${x}`))},
 d=>{if(d!==2)return null;const r=R(4,15),N=r*r-2*r-3;
  return P(`連続する3つの正の整数があります。最も小さい数の2乗と真ん中の数の2乗の和は、最も大きい数の2乗より${N}大きくなります。この3つの整数を求めなさい。`,`${r}、${r+1}、${r+2}`,eqLines(`最も小さい数を ${X} とすると、3つの数は ${X}、${X} + 1、${X} + 2`,`${X}${sup(2)} + (${X} + 1)${sup(2)} = (${X} + 2)${sup(2)} + ${N}`,`2${X}${sup(2)} + 2${X} + 1 = ${X}${sup(2)} + 4${X} + ${4+N}`,`${X}${sup(2)} − 2${X} − ${3+N} = 0`,`(${X} − ${r})(${X} + ${r-2}) = 0`,`${X} = ${r}、${X} = −${r-2}`,`${X} は正の整数なので ${X} = ${r}`),{blanks:['3つの整数']})},
 d=>{if(d===0)return null;let p,k,x0,x1,n,T;for(let t=0;t<300;t++){p=R(8,30)*10;k=pick([5,10,20]);x0=R(1,6);x1=R(x0+1,12);n=k*(x0+x1)+k*p/10;T=(p+10*x0)*(n-k*x0);if(Number.isInteger(n)&&n-k*x1>0&&T===(p+10*x1)*(n-k*x1)&&n<=400)break;T=0}if(!T)return null;
  const p0=p+10*x0,p1=p+10*x1;const two=d===2;
  const lim=two?'':`ただし、値段は${p1-10}円以下とします。`;
  return P(`1個${p}円で売ると1日に${n}個売れる品物があります。この品物は、1個の値段を10円上げるごとに、1日に売れる個数が${k}個ずつ減ります。1日の売り上げを${yen(T)}円にするには、1個の値段を何円にすればよいですか。${two?'すべて答えなさい。':lim}`,two?`${p0}円と${p1}円`:`${p0}円`,eqLines(`値段を 10${X} 円上げるとすると、値段は (${p} + 10${X}) 円、売れる個数は (${n} − ${k}${X}) 個`,`(${p} + 10${X})(${n} − ${k}${X}) = ${T}`,`${10*k}${X}${sup(2)} − ${10*n-k*p}${X} + ${T-p*n} = 0`,`両辺を ${10*k} でわって ${X}${sup(2)} − ${x0+x1}${X} + ${x0*x1} = 0`,`(${X} − ${x0})(${X} − ${x1}) = 0　→　${X} = ${x0}、${x1}`,two?`値段は ${p0} 円、${p1} 円（どちらも売れる個数が正で問題に合う）`:`値段は ${p0} 円か ${p1} 円で、${p1-10}円以下なので ${p0} 円`))});
addVariants('t3_quadword','land',
 d=>{if(d!==0)return null;let a,b;do{a=R(3,12);b=R(a+1,16)}while(false);const L=2*(a+b),S=a*b;
  return P(`周りの長さが${L}cm、面積が${S}cm${sup(2)}の長方形があります。縦の長さが横の長さより短いとき、縦の長さを求めなさい。`,`${a}cm`,eqLines(`縦を ${X} cm とすると、縦と横の和は ${L} ÷ 2 = ${a+b} なので、横は (${a+b} − ${X}) cm`,`${X}(${a+b} − ${X}) = ${S}`,`${X}${sup(2)} − ${a+b}${X} + ${S} = 0`,`(${X} − ${a})(${X} − ${b}) = 0`,`${X} = ${a}、${b}`,`${X} = ${b} のとき横は ${a} cm で縦の方が長くなるので、縦は ${a} cm`))},
 d=>{if(d!==1)return null;let W,H,x,S,h;do{W=R(10,30);H=R(6,W-2);x=R(1,4);h=(W+H)/2;S=4*x*x+2*(W+H)*x}while((W+H)%2);const c=x*x+h*x;
  const s=Math.min(1.8,46/(W+2*x));const f=new Fig();const xx=Math.max(x*s,2.4);const ow=W*s+2*xx,oh=H*s+2*xx;f.poly([V(0,0),V(ow,0),V(ow,oh),V(0,oh)],{fill:'#e8e8e8'});f.poly([V(xx,xx),V(ow-xx,xx),V(ow-xx,oh-xx),V(xx,oh-xx)],{fill:'#fff'});f.text(V(xx+(ow-2*xx)*0.25,xx+(oh-2*xx)*0.4),'池',{size:3.4});/* 下の辺の長さ（中央）と重ならないよう左寄せ */
  f.side(V(xx,oh-xx),V(ow-xx,oh-xx),W+'m',V(ow/2,oh),3,{size:3});f.side(V(ow-xx,xx),V(ow-xx,oh-xx),H+'m',V(ow,oh/2),3.6,{size:3});
  return P(`右の図のように、縦${H}m、横${W}mの長方形の池の周りに、同じ幅の道（色のついた部分）をつくります。道の面積を${S}m${sup(2)}にするには、道の幅を何mにすればよいですか。`,`${x}m`,eqLines(`道の幅を ${X} m とすると、道の外側の長方形は 縦 (${H} + 2${X}) m、横 (${W} + 2${X}) m`,`(${W} + 2${X})(${H} + 2${X}) − ${W} × ${H} = ${S}`,`4${X}${sup(2)} + ${2*(W+H)}${X} − ${S} = 0`,`両辺を4でわって ${X}${sup(2)} + ${h}${X} − ${c} = 0`,`(${X} − ${x})(${X} + ${x+h}) = 0`,`${X} > 0 なので ${X} = ${x}`),{fig:f.svg()})},
 d=>{if(d!==2)return null;const LS=[];const ok=(v,a,b,s1,s2)=>v+s1*a>0&&v+s2*b>0;
  for(let x=3;x<=40;x++)for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(const [s1,s2] of [[1,1],[1,-1],[-1,-1]]){if(s1===s2&&a>b)continue;if(!ok(x,a,b,s1,s2))continue;const B2=s1*a+s2*b,C2=s1*s2*a*b;const L=(x+s1*a)*(x+s2*b);
   for(const k of [2,3,0.5]){if(L!==k*x*x)continue;/* k x² = x² + B2 x + C2 */const [bb,cc]=k===0.5?[2*B2,2*C2]:[-B2/(k-1),-C2/(k-1)];if(!Number.isInteger(bb)||!Number.isInteger(cc))continue;const r2=-bb-x;if(r2!==x&&r2>0&&ok(r2,a,b,s1,s2))continue;LS.push({x,a,b,s1,s2,k,bb,cc,r2})}
   if(x<=20&&a<=6&&b<=6&&a!==b&&!(s1<0&&s2<0)){const c=L;const bb=B2,cc=C2-c,r2=-bb-x;if(!(r2!==x&&r2>0&&ok(r2,a,b,s1,s2))&&r2!==x)LS.push({x,a,b,s1,s2,k:0,c,bb,cc,r2})}}
  const LR=LS.filter(o=>o.k),LC=LS.filter(o=>!o.k);const {x,a,b,s1,s2,k,c,bb,cc,r2}=pick(R(0,1)?LR:LC);const ch=(sg,v,w)=>`${w}を${v}cm${sg>0?'長く':'短く'}`;const pm=(sg,v)=>sg>0?` + ${v}`:` − ${v}`;const sq=(B,C)=>`${X}${sup(2)}${B?(B>0?' + ':' − ')+cf(Math.abs(B))+X:''}${C?(C>0?' + ':' − ')+Math.abs(C):''} = 0`;
  const lhs=`(${X}${pm(s1,a)})(${X}${pm(s2,b)})`;const rel=k===0?`${c}cm${sup(2)}になりました`:`もとの正方形の面積の${k===2?'ちょうど2倍':k===3?'ちょうど3倍':'ちょうど半分'}になりました`;
  return P(`ある正方形の${ch(s1,a,'縦')}、${ch(s2,b,'横')}した長方形をつくったところ、長方形の面積は${k===0?'':'、'}${rel}。もとの正方形の1辺の長さを求めなさい。`,`${x}cm`,eqLines(`もとの正方形の1辺を ${X} cm とすると`,k===0?`${lhs} = ${c}`:k===0.5?`${lhs} = ${fr(1,2)}${X}${sup(2)}`:`${lhs} = ${k}${X}${sup(2)}`,k===0?'展開して整理すると':k===0.5?'両辺を2倍して整理すると':'移項して整理すると',sq(bb,cc),`(${X} − ${x})(${X}${r2>0?' − '+r2:' + '+(-r2)}) = 0`,`${X} = ${x}、${X} = ${mn(r2)}`,`長方形の辺の長さが正になるのは ${X} = ${x}`))});

/* --- 中2 確率 --- */
const pairs2=(arr)=>{const o=[];for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++)o.push([arr[i],arr[j]]);return o};
addVariants('t2_prob','dice',
 d=>{if(d!==0)return null;const evs=[['偶数の目',v=>v%2===0],['3の倍数の目',v=>v%3===0],['5以上の目',v=>v>=5],['4以下の目',v=>v<=4],['素数の目',v=>[2,3,5].includes(v)],['6の約数の目',v=>6%v===0],['奇数の目',v=>v%2===1],['3の倍数でない目',v=>v%3!==0],['2以下の目',v=>v<=2],['4の約数の目',v=>4%v===0]];const [t,fn]=pick(evs);const ok=range(1,6).filter(fn);const g=gcd(ok.length,6);
  return P(`1つのさいころを投げるとき、${t}が出る確率を求めなさい。`,fr(ok.length,6),`目の出方は全部で6通りで、どの目が出ることも同様に確からしい。${t}は ${ok.join('、')} の ${ok.length} 通り。確率は ${g>1?'<span class="frac"><span class="top">'+ok.length+'</span><span class="bottom">6</span></span> = ':''}${fr(ok.length,6)}`)},
 d=>{if(d!==1)return null;const all=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)all.push([a,b]);const k1=R(8,11),k2=pick([10,12,15,18]),k3=R(5,9),k4=R(2,3);const evs=[['異なる目が出る',s=>s[0]!==s[1],'異なる目が出る'],[`出る目の数の和が${k1}以上になる`,s=>s[0]+s[1]>=k1,`和が${k1}以上になる`],[`出る目の数の積が${k2}以上になる`,s=>s[0]*s[1]>=k2,`積が${k2}以上になる`],['大きいさいころの目が小さいさいころの目より大きくなる',s=>s[0]>s[1],'大きいさいころの目の方が大きくなる'],[`出る目の数の和が${k3}になる`,s=>s[0]+s[1]===k3,`和が${k3}になる`],[`出る目の数の差が${k4}になる`,s=>Math.abs(s[0]-s[1])===k4,`差が${k4}になる`],['出る目の数の積が奇数になる',s=>(s[0]*s[1])%2===1,'積が奇数になる']];const [t,fn,lb]=pick(evs);const ok=all.filter(fn);
  return P(`大小2つのさいころを同時に投げるとき、${t}確率を求めなさい。`,fr(ok.length,36),`目の出方は全部で36通り。${lb}のは ${ok.length} 通り${t.startsWith('異なる')?'（同じ目は6通りなので 36 − 6 = 30 通り）':''}。確率は ${fr(ok.length,36)}`)});
addVariants('t2_prob','cards',
 d=>{if(d===2)return null;const cs=d===0?pick([[1,2,3,4],[1,2,3,4,5],[2,3,4,5],[1,3,4,6],[2,3,5,7],[1,2,4,5,6]]):range(1,pick([5,6]));const n=cs.length;const ps=pairs2(cs);const sm=cs.slice().sort((a,b)=>b-a);const th=sm[1]+sm[2];const evs=d===0?[['2枚の数の和が奇数',p=>(p[0]+p[1])%2===1],['2枚の数の和が偶数',p=>(p[0]+p[1])%2===0],['2枚とも奇数',p=>p[0]%2&&p[1]%2],['2枚の数の積が奇数',p=>(p[0]*p[1])%2===1],[`2枚の数の和が${th}以上`,p=>p[0]+p[1]>=th]]:[['2枚の数の積が偶数',p=>(p[0]*p[1])%2===0],['2枚の数の和が3の倍数',p=>(p[0]+p[1])%3===0],['少なくとも1枚は偶数',p=>p[0]%2===0||p[1]%2===0],[`2枚の数の積が${n+2}以上`,p=>p[0]*p[1]>=n+2]];const [t,fn]=pick(evs);const ok=ps.filter(fn);if(!ok.length||ok.length===ps.length)return null;
  return P(`${cs.join('、')} の数字を1つずつ書いた${n}枚のカードから、同時に2枚取り出すとき、${t}になる確率を求めなさい。`,fr(ok.length,ps.length),`取り出し方は ${ps.map(p=>`{${p[0]}, ${p[1]}}`).join('、')} の ${ps.length} 通り。${t}になるのは ${ok.length} 通り（${ok.map(p=>`{${p[0]}, ${p[1]}}`).join('、')}）。確率は ${fr(ok.length,ps.length)}`)},
 d=>{if(d!==2)return null;const n=pick([4,5]);const cs=range(1,n);const all=[];for(const a of cs)for(const b of cs)all.push([a,b]);const evs=[['2回目の数が1回目の数より大きくなる',s=>s[1]>s[0]],['2回の数の積が偶数になる',s=>(s[0]*s[1])%2===0],['2回の数の和が5以上になる',s=>s[0]+s[1]>=5],['1回目の数が2回目の数でわりきれる',s=>s[0]%s[1]===0]];const [t,fn]=pick(evs);const ok=all.filter(fn);
  return P(`${cs.join('、')} の数字を1つずつ書いた${n}枚のカードがあります。1枚ひいて数字を記録してからもとにもどし、よくきってもう1枚ひきます。${t}確率を求めなさい。`,fr(ok.length,all.length),`カードをもどすので、2回のひき方は ${n} × ${n} = ${all.length} 通り。${t}のは ${ok.length} 通り。確率は ${fr(ok.length,all.length)}`)});
addVariants('t2_prob','balls',
 d=>{if(d!==0)return null;const r=R(2,5),w=R(1,4),b=R(0,3);const N=r+w+b;const c=pick([['赤玉',r],['白玉',w],...(b?[['青玉',b]]:[])]);const g=gcd(c[1],N);
  return P(`袋の中に赤玉${r}個、白玉${w}個${b?`、青玉${b}個`:''}が入っています。この袋から玉を1個取り出すとき、${c[0]}が出る確率を求めなさい。`,fr(c[1],N),`玉は全部で ${N} 個で、どの玉が出ることも同様に確からしい。${c[0]}は ${c[1]} 個なので、確率は ${fr(c[1],N)}`)},
 d=>{if(d!==1)return null;const r=R(2,3),w=R(1,2);const bl=[...range(1,r).map(i=>'赤'+i),...range(1,w).map(i=>'白'+i)];const all=[];for(const a of bl)for(const b of bl)all.push([a,b]);const c=s=>s[0];
  const evs=[['2回とも赤玉が出る',s=>c(s[0])==='赤'&&c(s[1])==='赤'],['1回目と2回目で色がちがう',s=>c(s[0])!==c(s[1])],['少なくとも1回は白玉が出る',s=>c(s[0])==='白'||c(s[1])==='白']];const [t,fn]=pick(evs);const ok=all.filter(fn);
  return P(`袋の中に赤玉${r}個と白玉${w}個が入っています。この袋から玉を1個取り出し、色を調べてから袋にもどし、もう一度玉を1個取り出します。${t}確率を求めなさい。`,fr(ok.length,all.length),`玉を ${bl.join('、')} と区別すると、もどすので取り出し方は ${bl.length} × ${bl.length} = ${all.length} 通り。${t}のは ${ok.length} 通り。確率は ${fr(ok.length,all.length)}`)});
addVariants('t2_prob','choose',
 d=>{if(d!==1)return null;const H=['グー','チョキ','パー'];const win=(a,b)=>(a+1)%3===b;/* 0グー勝ちチョキ */const all=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)all.push([a,b]);const evs=[['Aが勝つ',s=>win(s[0],s[1])],['Aが負ける',s=>win(s[1],s[0])],['あいこになる',s=>s[0]===s[1]],['勝負が決まる',s=>s[0]!==s[1]],['Aが負けない',s=>!win(s[1],s[0])],['Aがグーを出して勝つ',s=>s[0]===0&&win(s[0],s[1])]];const [t,fn]=pick(evs);const ok=all.filter(fn);
  return P(`AとBの2人が1回じゃんけんをします。それぞれがグー、チョキ、パーを出すことは同様に確からしいとして、${t}確率を求めなさい。`,fr(ok.length,9),eqLines(`2人の手の出し方は 3 × 3 = 9 通り`,`（Aの手, Bの手）と表すと、${t}のは ${ok.map(x=>`（${H[x[0]]}, ${H[x[1]]}）`).join('、')} の ${ok.length} 通り`,`確率は　${fr(ok.length,9)}`))},
 d=>{if(d!==2)return null;const win=(a,b)=>(a+1)%3===b;const all=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)all.push([a,b,c]);
  const winners=s=>{const k=new Set(s);if(k.size!==2)return [];const [p,q]=[...k];const w=win(p,q)?p:q;return s.map((v,i)=>v===w?i:-1).filter(i=>i>=0)};
  const evs=[['あいこになる',s=>winners(s).length===0],['Aだけが勝つ',s=>{const w=winners(s);return w.length===1&&w[0]===0}],['1人だけが勝つ',s=>winners(s).length===1],['Aがふくまれる2人が勝つ',s=>{const w=winners(s);return w.length===2&&w.includes(0)}],['2人が勝つ',s=>winners(s).length===2],['Aが負ける',s=>{const w=winners(s);return w.length>0&&!w.includes(0)}],['Aが勝つ（ほかの人といっしょに勝つ場合もふくむ）',s=>winners(s).includes(0)],['Aが負けない（あいこもふくむ）',s=>{const w=winners(s);return w.length===0||w.includes(0)}]];const [t,fn]=pick(evs);const ok=all.filter(fn);
  return P(`A、B、Cの3人が1回じゃんけんをします。それぞれがグー、チョキ、パーを出すことは同様に確からしいとして、${t}確率を求めなさい。`,fr(ok.length,27),`3人の手の出し方は 3 × 3 × 3 = 27 通り。${t.replace(/（.*）/,'')}のは ${ok.length} 通り${t==='あいこになる'?'（3人とも同じ手が3通り、3人ともちがう手が6通り）':''}。確率は ${fr(ok.length,27)}`)});

/* --- 中2 箱ひげ図 --- */
addVariants('t2_box','read',
 d=>{if(d!==1)return null;let q;do{const a=genData(R(20,35),R(2,8),R(14,20));q=quart(a)}while(q.some(v=>!Number.isInteger(v))||q[3]===q[1]);const [W,u]=boxScene();
  return P(`右の箱ひげ図は、ある組の生徒の${W}を表したものです。このデータの範囲と四分位範囲を求めなさい。（目もりは1${u}ごと）`,`範囲 ${q[4]-q[0]}${u}、四分位範囲 ${q[3]-q[1]}${u}`,eqLines(`最小値 ${q[0]}、第1四分位数 ${q[1]}、中央値 ${q[2]}、第3四分位数 ${q[3]}、最大値 ${q[4]}`,`範囲 = ${q[4]} − ${q[0]} = ${q[4]-q[0]}（${u}）`,`四分位範囲 = ${q[3]} − ${q[1]} = ${q[3]-q[1]}（${u}）`),{fig:boxFig([['',q]],[0,20,2],{minor:1,unit:`(${u})`}),blanks:['範囲','四分位範囲']})},
 d=>{if(d!==2)return null;const n=pick([20,24,28,32]);let a,q;do{a=genData(n,2,20);q=quart(a)}while(q.some(v=>!Number.isInteger(v)));const s=a.slice().sort((x,y)=>x-y);
  const k=n/4;/* 第1四分位数は下位半分の中央 */
  return P(`右の箱ひげ図は、${n}人の生徒のある記録を表したものです。次の(1)、(2)に答えなさい。<br>(1) 記録が${q[2]}以上の生徒は、少なくとも何人いますか。<br>(2) 記録が${q[3]}以上の生徒は、少なくとも何人いますか。`,`(1) ${n/2}人　(2) ${Math.floor(k)}人`,eqLines(`${n}人の中央値は、小さい方から ${n/2} 番目と ${n/2+1} 番目の平均。${n/2+1}番目から ${n}番目までの ${n/2} 人は中央値以上なので、少なくとも ${n/2} 人`,`第3四分位数は、上位 ${n/2} 人の中央値で、小さい方から ${3*n/4} 番目と ${3*n/4+1} 番目の平均。${3*n/4+1}番目から ${n}番目までの ${n/4} 人は第3四分位数以上なので、少なくとも ${n/4} 人`),{fig:boxFig([['',q]],[0,20,2],{minor:1}),blanks:['(1)','(2)']})});

/* --- 中3 標本調査 --- */
addVariants('t3_sample','est',
 d=>{if(d!==0)return null;let N,n,k,e;for(let t=0;t<100;t++){N=pick([400,480,560,600,720,800]);n=pick([40,50,60,80]);k=R(4,Math.floor(n/2));e=N*k/n;if(Number.isInteger(e))break;e=0}if(!e)return null;const what=pick(['毎朝朝食を食べてくる','通学に自転車を使っている','部活動に入っている','家で本を読む習慣がある']);
  return P(`ある中学校の全校生徒${N}人から${n}人を無作為に選んで調べたところ、${what}生徒は${k}人でした。全校生徒のうち、${what}生徒はおよそ何人と考えられますか。`,`およそ${e}人`,eqLines(`標本で、${what}生徒の割合は ${fr(k,n)}`,`全校でも同じ割合と考えて ${N} × ${fr(k,n)} = ${e}`,`およそ ${e} 人`))},
 d=>{if(d!==2)return null;const m=10;let pages,vals,mean;for(let t=0;t<100;t++){pages=pick([180,240,260,300,320]);vals=Array.from({length:m},()=>R(30,60)*10);mean=sum(vals)/m;if(Number.isInteger(mean))break}const est=mean*pages;const ro=Math.round(est/1000)*1000;
  return P(`ある本は全部で${pages}ページあります。この本から無作為に${m}ページを選び、それぞれのページの文字数を数えたところ、次のようになりました。この本全体の文字数はおよそ何字と考えられますか。千の位までのがい数で答えなさい。<br><span class="kt-data">${vals.join('、')}</span>`,`およそ${yen(ro)}字`,eqLines(`標本の平均は (${vals.join(' + ')}) ÷ ${m} = ${mean}（字）`,`全体も1ページあたり ${mean} 字と考えて ${mean} × ${pages} = ${yen(est)}`,`百の位を四捨五入して およそ ${yen(ro)} 字`))});
addVariants('t3_sample','kind',
 d=>{if(d!==1)return null;const st=shuffle([['標本は、母集団からかたよりなく選ぶ必要がある',true],['標本の大きさが大きいほど、推定した値は母集団の値に近くなることが多い',true],['標本調査では、必ず母集団と同じ結果が得られる',false],['調べやすい人だけを選んで調べても、正しく推定できる',false],['全数調査は、標本調査より時間や費用がかかることが多い',true],['くじびきや乱数を使うと、無作為に選ぶことができる',true]]).slice(0,4);
  return P('標本調査について述べた次の文のうち、正しいものには○、正しくないものには×を書きなさい。'+st.map((s,i)=>`<br>(${i+1}) ${s[0]}`).join(''),st.map((s,i)=>`(${i+1}) ${s[1]?'○':'×'}`).join('　'),eqLines(...st.map((s,i)=>`(${i+1}) ${s[1]?'○':'×'}`),'標本調査は母集団の一部から全体を推定するので、結果は母集団と完全には一致しない。'),{blanks:st.map((_,i)=>`(${i+1})`)})});
