/* --- 一気に追加178：数の問題・平均の問題（新しいスキル）と、比例・平面図形・空間図形・データの残りの型 --- */
(function(){
const yen=n=>n.toLocaleString('ja-JP');
const FR=(t,b)=>`<span class="frac"><span class="top">${t}</span><span class="bottom">${b}</span></span>`;
const co=n=>n===1?'':n===-1?'−':mn(n);
const KN=['','一','二','三','四','五','六','七','八','九','十'];
const piS=k=>(k===1?'':nice(k))+'π';
const lerp=(a,b,t)=>V(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t);
/* 2点A、Bの垂直二等分線（弧2組と直線） */
function pbFig(g,A,B,tg=[]){const r=vdist(A,B)*0.68;const Z=circX(A,r,B,r);arcAround(g,A,r,Z[0],11);arcAround(g,B,r,Z[0],11);arcAround(g,A,r,Z[1],11);arcAround(g,B,r,Z[1],11);
 const u=vunit(vsub(Z[0],Z[1])),m=vmid(A,B);const ts=[...Z,...tg].map(q=>vdot(vsub(q,m),u));const t0=Math.min(...ts)-5,t1=Math.max(...ts)+5;
 g.seg(vadd(m,vmul(u,t0)),vadd(m,vmul(u,t1)),{w:0.45});g.pts.push(...Z.map(z=>vadd(z,V(0,0))));return [m,u]}
/* 点の名前を、まわりの線からいちばん離れた向きに置く（lines は [点, 点] の組） */
function labAway(g,Pp,s,lines,d=3.6){const dl=(q,[a,b])=>{const u=vunit(vsub(b,a));const w=vsub(q,a);return Math.abs(w.x*u.y-w.y*u.x)};let best=null,bv=-1;
 for(let k=0;k<16;k++){const t=k*Math.PI/8;const q=vadd(Pp,V(d*Math.cos(t),d*Math.sin(t)));const v=Math.min(...lines.map(l=>dl(q,l)));if(v>bv){bv=v;best=q}}g.text(best,s,{size:3.3});return g}
/* 角の二等分線（頂点O、辺の上の点A、B） */
function bisFig(g,O,A,B,r,len){const u=vunit(vsub(A,O)),w=vunit(vsub(B,O));const P1=vadd(O,vmul(u,r)),P2=vadd(O,vmul(w,r));
 const a0=Math.atan2(u.y,u.x)*180/Math.PI;let a1=Math.atan2(w.y,w.x)*180/Math.PI;while(a1-a0>180)a1-=360;while(a1-a0<-180)a1+=360;g.arcP(O,r,Math.min(a0,a1)-6,Math.max(a0,a1)+6,{w:0.3,col:'#555',nob:1});
 const r2=vdist(P1,P2)*0.75;const Z=circX(P1,r2,P2,r2).sort((p,q)=>vdist(q,O)-vdist(p,O))[0];arcAround(g,P1,r2,Z,12);arcAround(g,P2,r2,Z,12);const e=vadd(O,vmul(vunit(vsub(Z,O)),len));g.seg(O,e,{w:0.45});return e}
const angAt=(P0,P1,P2)=>Math.acos(Math.max(-1,Math.min(1,vdot(vunit(vsub(P1,P0)),vunit(vsub(P2,P0))))))*180/Math.PI;
const inTri=(p,A,B,C)=>{const s=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);const d1=s(A,B,p),d2=s(B,C,p),d3=s(C,A,p);return (d1>0&&d2>0&&d3>0)||(d1<0&&d2<0&&d3<0)};
/* 線分どうしが交わるか */
const segX=(a,b,c,d)=>{const s=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x);return s(a,b,c)*s(a,b,d)<0&&s(c,d,a)*s(c,d,b)<0};
const triX=(T,U)=>{for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(segX(T[i],T[(i+1)%3],U[j],U[(j+1)%3]))return true;return inTri(T[0],...U)||inTri(U[0],...T)};

/* ===== 方程式の文章題：新しいスキル「数の問題」「平均の問題」 ===== */
const EQ=findTopic('t1_eqword');
function addSkill(t,id,label,why,fns){if(!t||t.skills.some(s=>s.id===id))return;t.skills.push({id,label,why,gen:fns[0]});if(fns.length>1)addVariants(t.id,id,...fns.slice(1))}

/* 式 ax + b を文字列に（x の係数 a、定数 b） */
const L=(a,b)=>lin(a,b);

addSkill(EQ,'number','数の問題','わからない数を x とおき、数どうしの関係を式にする',[
 /* ある数（基礎） */
 d=>{if(d!==0)return null;
  for(let t=0;t<400;t++){const x=R(-9,15);if(!x)continue;const a=R(2,6),dd=R(2,7);if(a===dd)continue;const b=R(1,20);const fa=R(0,1),fd=R(0,2);
   const lv=fa?a*x+b:a*x-b;let e,rv,txtR,eqR,ex2=null;
   if(fd===0){e=dd*x-lv;if(e<1||e>40)continue;txtR=`ある数の${dd}倍から${e}をひいた数`;eqR=L(dd,-e)}
   else if(fd===1){e=lv-dd*x;if(e<1||e>40)continue;txtR=`ある数の${dd}倍に${e}を加えた数`;eqR=L(dd,e)}
   else{if(lv%dd)continue;e=lv/dd-x;if(e<1||e>15)continue;txtR=`ある数に${e}を加えて${dd}倍した数`;eqR=`${dd}(${X} + ${e})`;ex2=`${L(a,fa?b:-b)} = ${L(dd,dd*e)}`}
   const eqL=L(a,fa?b:-b);const rhsC=fd===0?-e:fd===1?e:dd*e;
   return P(`ある数を${a}倍して${b}を${fa?'加える':'ひく'}と、${txtR}に等しくなります。ある数を求めなさい。`,mn(x),
    eqLines(`ある数を ${X} とすると`,`${eqL} = ${eqR}`,...(ex2?[ex2]:[]),`${co(a-dd)}${X} = ${mn(rhsC-(fa?b:-b))}`,`${X} = ${mn(x)}`),{model:{a,b,dd,e,x},blanks:['答え']})}return null},
 /* 連続する3つの整数の和（基礎） */
 d=>{if(d!==0)return null;const x=R(-20,40);const N=3*x+3;
  return P(`連続する3つの整数があり、その和は ${mn(N)} です。3つの整数を求めなさい。`,`${mn(x)}、${mn(x+1)}、${mn(x+2)}`,
   eqLines(`いちばん小さい整数を ${X} とすると、3つの整数は ${X}、${X} + 1、${X} + 2`,`${X} + (${X} + 1) + (${X} + 2) = ${mn(N)}`,`3${X} + 3 = ${mn(N)}`,`3${X} = ${mn(N-3)}`,`${X} = ${mn(x)}`),{model:{x},blanks:['答え']})},
 /* 連続する3つの偶数・奇数・整数（まん中を x とおく）（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const kind=pick(['偶数','奇数','整数']);const st=kind==='整数'?1:2;const form=R(0,1);const k=R(1,20);
   const x=form===0?2*st+k:4*st+k;if(kind==='偶数'&&x%2)continue;if(kind==='奇数'&&x%2===0)continue;if(x-st<1)continue;
   const q=form===0?`3つの数の和は、いちばん大きい数の2倍より ${k} 大きくなります。`:`3つの数の和は、いちばん小さい数の4倍より ${k} 小さくなります。`;
   const lines=form===0?[`3${X} = 2(${X} + ${st}) + ${k}`,`3${X} = 2${X} + ${2*st} + ${k}`,`3${X} − 2${X} = ${2*st+k}`]:[`3${X} = 4(${X} − ${st}) − ${k}`,`3${X} = 4${X} − ${4*st} − ${k}`,`3${X} − 4${X} = −${4*st+k}`,`−${X} = −${4*st+k}`];
   return P(`連続する3つの${kind}があります。${q}3つの${kind}を求めなさい。`,`${x-st}、${x}、${x+st}`,
    eqLines(`まん中の数を ${X} とすると、3つの${kind}は ${X} − ${st}、${X}、${X} + ${st}`,`3つの数の和は　(${X} − ${st}) + ${X} + (${X} + ${st}) = 3${X}`,...lines,`${X} = ${x}`),{model:{kind,form,k,x},blanks:['答え']})}return null},
 /* 和がわかっている2つの数（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const x=R(3,40),k=R(2,5),m=R(1,25),s=R(0,1);const y=s?k*x+m:k*x-m;if(y<=x)continue;const N=x+y;
   return P(`和が ${N} である2つの数があります。大きい方の数は、小さい方の数の${k}倍より ${m} ${s?'大きい':'小さい'}です。2つの数を求めなさい。`,`${x}、${y}`,
    eqLines(`小さい方の数を ${X} とすると、大きい方の数は ${L(k,s?m:-m)}`,`${X} + (${L(k,s?m:-m)}) = ${N}`,`${k+1}${X} = ${s?N-m:N+m}`,`${X} = ${x}`,`大きい方の数は　${k} × ${x} ${s?'+':'−'} ${m} = ${y}`),{model:{x,k,m,s,N},blanks:['答え']})}return null},
 /* 2けたの数（1つの文字で）（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=R(1,9),b=R(1,9);if(a===b)continue;const s=a+b;const n=10*a+b,m=10*b+a;const D=m-n;
   const q=D>0?`十の位の数と一の位の数を入れかえてできる数は、もとの数より ${D} 大きくなります。`:`十の位の数と一の位の数を入れかえてできる数は、もとの数より ${-D} 小さくなります。`;
   const rhs=D>0?`10${X} + (${s} − ${X}) + ${D}`:`10${X} + (${s} − ${X}) − ${-D}`;
   return P(`十の位の数と一の位の数の和が ${s} である2けたの数があります。${q}もとの数を求めなさい。`,String(n),
    eqLines(`もとの数の十の位の数を ${X} とすると、一の位の数は ${s} − ${X}`,`もとの数は 10${X} + (${s} − ${X})、入れかえた数は 10(${s} − ${X}) + ${X}`,`10(${s} − ${X}) + ${X} = ${rhs}`,`${10*s} − 9${X} = ${lin(9,s+D)}`,`−18${X} = ${mn(s+D-10*s)}`,`${X} = ${a}`,`一の位の数は ${s} − ${a} = ${b}`),{model:{a,b,s,D},blanks:['答え']})}return null},
 /* まちがえた計算（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=R(2,6),form=R(0,1);
   if(form===0){const x=a*R(1,12);const m=a*x-x/a;if(m<=0)continue;
    return P(`ある数に ${a} をかけるところを、まちがえて ${a} でわってしまったため、答えは正しい答えより ${m} 小さくなりました。<br>(1) ある数を求めなさい。<br>(2) 正しい答えを求めなさい。`,`(1) ${x}　(2) ${a*x}`,
     eqLines(`(1) ある数を ${X} とすると、正しい答えは ${a}${X}、まちがえた答えは ${FR('<i>x</i>',a)}`,`${FR('<i>x</i>',a)} = ${a}${X} − ${m}`,`両辺に ${a} をかけて　${X} = ${a*a}${X} − ${a*m}`,`${X} − ${a*a}${X} = −${a*m}`,`${co(1-a*a)}${X} = −${a*m}`,`${X} = ${x}`,`(2) ${a} × ${x} = ${a*x}`),{model:{a,form,m,x},blanks:['(1)','(2)']})}
   const x=R(3,30);const m=a*x-(x+a);if(m<=0)continue;
   return P(`ある数を ${a} 倍するところを、まちがえて ${a} を加えてしまったため、答えは正しい答えより ${m} 小さくなりました。<br>(1) ある数を求めなさい。<br>(2) 正しい答えを求めなさい。`,`(1) ${x}　(2) ${a*x}`,
    eqLines(`(1) ある数を ${X} とすると、正しい答えは ${a}${X}、まちがえた答えは ${X} + ${a}`,`${X} + ${a} = ${a}${X} − ${m}`,`${X} − ${a}${X} = −${m} − ${a}`,`${co(1-a)}${X} = −${m+a}`,`${X} = ${x}`,`(2) ${a} × ${x} = ${a*x}`),{model:{a,form,m,x},blanks:['(1)','(2)']})}return null},
 /* 2けたの数：位の数の関係と、各位の和の何倍か（発展） */
 d=>{if(d!==2)return null;
  const cand=[];for(let a=1;a<=9;a++)for(let b=1;b<=9;b++){if(a===b)continue;const n=10*a+b;if(n%(a+b))continue;const m=n/(a+b);if(m<2)continue;cand.push([a,b,m])}
  const [a,b,m]=pick(cand);const up=b>a;const k=Math.abs(b-a);
  const q=up?`一の位の数は十の位の数より ${k} 大きく`:`十の位の数は一の位の数より ${k} 大きく`;
  const one=up?`${X} + ${k}`:`${X} − ${k}`;
  return P(`2けたの数があります。この数の${q}、この数は、十の位の数と一の位の数の和の ${m} 倍になっています。この2けたの数を求めなさい。`,String(10*a+b),
   eqLines(`十の位の数を ${X} とすると、一の位の数は ${one}`,`10${X} + (${one}) = ${m}{${X} + (${one})}`,`11${X} ${up?'+':'−'} ${k} = ${2*m}${X} ${up?'+':'−'} ${m*k}`,`${co(11-2*m)}${X} = ${mn(up?m*k-k:k-m*k)}`,`${X} = ${a}`,`一の位の数は ${up?`${a} + ${k}`:`${a} − ${k}`} = ${b}`),{model:{a,b,m},blanks:['答え']})}
]);

addSkill(EQ,'average','平均の問題','合計 ＝ 平均 × 個数 の関係を使って式をつくる',[
 /* 3人の身長（基礎） */
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const [it,u,lo,hi,nm]=pick([['身長','cm',140,170,['Aさん','Bさん','Cさん']],['体重','kg',38,60,['兄','わたし','弟']],['テストの点数','点',50,90,['Aさん','Bさん','Cさん']]]);
   const x=R(lo,hi),a=R(1,12),b=R(1,12);if(a===b||(a-b)%3)continue;const M=(3*x+a-b)/3;
   return P(`${nm[0]}、${nm[1]}、${nm[2]}の3人の${it}について、${nm[0]}は${nm[1]}より ${a}${u} ${it==='テストの点数'?'高く':it==='体重'?'重く':'高く'}、${nm[2]}は${nm[1]}より ${b}${u} ${it==='体重'?'軽い':'低い'}そうです。3人の${it}の平均は ${M}${u} でした。3人の${it}をそれぞれ求めなさい。`,
    `${nm[0]} ${x+a}${u}、${nm[1]} ${x}${u}、${nm[2]} ${x-b}${u}`,
    eqLines(`${nm[1]}の${it}を ${X} ${u}とすると、${nm[0]}は (${X} + ${a}) ${u}、${nm[2]}は (${X} − ${b}) ${u}`,`3人の合計は　${M} × 3 = ${3*M}（${u}）なので`,`(${X} + ${a}) + ${X} + (${X} − ${b}) = ${3*M}`,`3${X} ${a-b>=0?'+':'−'} ${Math.abs(a-b)} = ${3*M}`,`3${X} = ${3*x}`,`${X} = ${x}`),{model:{x,a,b,M},blanks:[nm[0],nm[1],nm[2]]})}return null},
 /* 5教科と3教科の平均（基礎） */
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const M=R(60,85),N=R(55,90),x=(5*M-3*N)/2;if(!Number.isInteger(x)||x<40||x>100)continue;
   return P(`Aさんの5教科のテストの平均点は ${M} 点でした。このうち、国語・数学・英語の3教科の平均点は ${N} 点で、理科と社会は同じ点数でした。理科の点数を求めなさい。`,`${x}点`,
    eqLines(`理科の点数を ${X} 点とすると、社会も ${X} 点`,`5教科の合計点は　${M} × 5 = ${5*M}（点）、3教科の合計点は　${N} × 3 = ${3*N}（点）なので`,`${3*N} + 2${X} = ${5*M}`,`2${X} = ${5*M-3*N}`,`${X} = ${x}`),{model:{M,N,x},blanks:['答え']})}return null},
 /* 1人加わって・ぬけて平均が変わる → はじめの人数（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<400;t++){const x=R(4,30),a=R(50,80),c=a+pick([-3,-2,-1,1,2,3]);const add=R(0,1);
   if(add){const b=c*(x+1)-a*x;if(b<20||b>100||b===c)continue;
    return P(`あるグループで数学のテストをしたところ、平均点は ${a} 点でした。あとからテストを受けた1人の得点が ${b} 点だったので、その人をふくめた平均点は ${c} 点になりました。はじめのグループの人数を求めなさい。`,`${x}人`,
     eqLines(`はじめの人数を ${X} 人とすると、はじめの合計点は ${a}${X} 点`,`1人加わると ${X} + 1 人で、合計点は ${c}(${X} + 1) 点なので`,`${a}${X} + ${b} = ${c}(${X} + 1)`,`${a}${X} + ${b} = ${c}${X} + ${c}`,`${co(a-c)}${X} = ${mn(c-b)}`,`${X} = ${x}`),{model:{a,b,c,x,add},blanks:['答え']})}
   const b=a*x-c*(x-1);if(b<20||b>100||b===c||x<5)continue;
   return P(`ある部の部員全員で数学のテストをしたところ、平均点は ${a} 点でした。このうち、${b} 点だった1人の記録を除いて平均点を求めると、${c} 点になりました。部員は全部で何人ですか。`,`${x}人`,
    eqLines(`部員の人数を ${X} 人とすると、全員の合計点は ${a}${X} 点`,`1人を除くと ${X} − 1 人で、合計点は ${c}(${X} − 1) 点なので`,`${a}${X} − ${b} = ${c}(${X} − 1)`,`${a}${X} − ${b} = ${c}${X} − ${c}`,`${co(a-c)}${X} = ${mn(b-c)}`,`${X} = ${x}`),{model:{a,b,c,x,add},blanks:['答え']})}return null},
 /* 男女別の平均と全体の平均から人数（標準） */
 d=>{if(d!==1)return null;
  for(let t=0;t<600;t++){const n=R(24,38),x=R(8,n-8),a=R(55,80),b=R(55,80);if(Math.abs(a-b)<3)continue;const S=a*x+b*(n-x);if(S%n)continue;const c=S/n;
   return P(`あるクラスの生徒 ${n} 人が数学のテストを受けました。男子の平均点は ${a} 点、女子の平均点は ${b} 点で、クラス全体の平均点は ${c} 点でした。このクラスの男子と女子の人数をそれぞれ求めなさい。`,`男子 ${x}人、女子 ${n-x}人`,
    eqLines(`男子の人数を ${X} 人とすると、女子は (${n} − ${X}) 人`,`クラス全体の合計点は　${c} × ${n} = ${S}（点）なので`,`${a}${X} + ${b}(${n} − ${X}) = ${S}`,`${a}${X} + ${b*n} − ${b}${X} = ${S}`,`${co(a-b)}${X} = ${mn(S-b*n)}`,`${X} = ${x}`,`女子は　${n} − ${x} = ${n-x}（人）`),{model:{n,a,b,c,x},blanks:['男子','女子']})}return null},
 /* これから何回か同じ点をとると平均が上がる（発展） */
 d=>{if(d!==2)return null;
  for(let t=0;t<600;t++){const n=R(3,12),a=R(55,80),b=R(85,100),x=R(2,10);const S=a*n+b*x;if(S%(n+x))continue;const c=S/(n+x);if(c<=a||c>=b)continue;
   return P(`Aさんは、これまでに受けた ${n} 回の小テストの平均点が ${a} 点です。これから何回か続けて ${b} 点をとると、全部の小テストの平均点が ${c} 点になります。あと何回続けて ${b} 点をとればよいですか。`,`${x}回`,
    eqLines(`あと ${X} 回続けて ${b} 点をとるとすると、全部で (${n} + ${X}) 回`,`これまでの合計点は　${a} × ${n} = ${a*n}（点）なので`,`${a*n} + ${b}${X} = ${c}(${n} + ${X})`,`${a*n} + ${b}${X} = ${c*n} + ${c}${X}`,`${co(b-c)}${X} = ${c*n-a*n}`,`${X} = ${x}`),{model:{n,a,b,c,x},blanks:['答え']})}return null}
]);

/* 所持金のやりとり（基礎） */
addVariants('t1_eqword','cost',
 d=>{if(d!==0)return null;
  for(let t=0;t<400;t++){const [p1,p2]=pick([['兄','弟'],['姉','妹'],['Aさん','Bさん']]);const k=R(2,5),x=R(3,30)*100;const eq=k===2||R(0,1);
   if(eq){const m=x*(k-1)/2;if(m%100)continue;
    return P(`${p1}は${p2}の ${k} 倍のお金を持っています。${p1}が${p2}に ${yen(m)}円わたすと、2人の持っているお金が等しくなります。はじめに${p1}と${p2}が持っていたお金は、それぞれ何円ですか。`,`${p1} ${yen(k*x)}円、${p2} ${yen(x)}円`,
     eqLines(`はじめに${p2}が持っていたお金を ${X} 円とすると、${p1}は ${k}${X} 円`,`${k}${X} − ${m} = ${X} + ${m}`,`${k}${X} − ${X} = ${m} + ${m}`,`${co(k-1)}${X} = ${2*m}`,`${X} = ${x}`,`${p1}は　${k} × ${x} = ${k*x}（円）`),{model:{k,m,x},blanks:[p1,p2]})}
   const j=R(2,k-1);const m=x*(k-j)/(1+j);if(!Number.isInteger(m)||m%100||m<=0)continue;
   return P(`${p1}は${p2}の ${k} 倍のお金を持っています。${p1}が${p2}に ${yen(m)}円わたすと、${p1}の持っているお金は、${p2}の持っているお金の ${j} 倍になります。はじめに${p1}と${p2}が持っていたお金は、それぞれ何円ですか。`,`${p1} ${yen(k*x)}円、${p2} ${yen(x)}円`,
    eqLines(`はじめに${p2}が持っていたお金を ${X} 円とすると、${p1}は ${k}${X} 円`,`${k}${X} − ${m} = ${j}(${X} + ${m})`,`${k}${X} − ${m} = ${j}${X} + ${j*m}`,`${co(k-j)}${X} = ${j*m+m}`,`${X} = ${x}`,`${p1}は　${k} × ${x} = ${k*x}（円）`),{model:{k,m,x,j},blanks:[p1,p2]})}return null});

/* 追いつけるかどうかを判断する（標準） */
addVariants('t1_eqword','speed',
 d=>{if(d!==1)return null;
  for(let t=0;t<600;t++){const a=pick([50,60,70,75,80]),b=pick([150,180,200,210,240,250]),tt=R(4,15);const x=a*tt/(b-a);if(!Number.isInteger(x))continue;const D=b*x;
   const yes=R(0,1);const Ld=yes?D+R(2,12)*100:D-R(2,8)*100;if(Ld%100||Ld<=a*tt+300||Ld>5000)continue;
   const G=pick(['駅','図書館','公園','市民プール']);
   return P(`弟は家を出発して、分速 ${a}m で${G}に向かいました。弟が出発してから ${tt} 分後に、兄は家を出発して、分速 ${b}m で同じ道を追いかけました。家から${G}までの道のりは ${yen(Ld)}m です。兄は、弟が${G}に着くまでに弟に追いつくことができますか。追いつくことができる場合は、追いつくのは家から何mの地点かも答えなさい。`,
    yes?`追いつくことができる（家から ${yen(D)}m の地点）`:'追いつくことができない',
    eqLines(`兄が出発してから ${X} 分後に追いつくとすると、弟は (${tt} + ${X}) 分進んでいるので`,`${b}${X} = ${a}(${tt} + ${X})`,`${b}${X} = ${a*tt} + ${a}${X}`,`${b-a}${X} = ${a*tt}`,`${X} = ${x}`,`追いつくのは家から　${b} × ${x} = ${D}（m）の地点`,yes?`${D}m は ${Ld}m より短いので、${G}に着くまでに追いつくことができる`:`${D}m は ${Ld}m より長いので、弟は先に${G}に着いてしまい、追いつくことができない`),{model:{a,b,tt,Ld,x,D,yes},blanks:['答え']})}return null});

/* 3つの量を a : b : c に分ける（基礎） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const a=R(1,6),b=R(1,6),c=R(1,6);if(a===b||b===c||a===c||gcd(gcd(a,b),c)!==1)continue;
   const [ctx,u,xs]=pick([['円のお金を、姉、兄、弟の3人で','円',()=>R(2,30)*50],['cm のひもを3本に切って、長さの比が','cm',()=>R(2,12)],['個のあめを、A、B、Cの3つの箱に','個',()=>R(2,10)]]);const x=xs();const T=(a+b+c)*x;
   let q,ans,nm;
   if(u==='円'){nm=['姉','兄','弟'];q=`${yen(T)}円のお金を、姉、兄、弟の3人で、${a} : ${b} : ${c} の割合で分けます。それぞれ何円ずつになりますか。`}
   else if(u==='cm'){nm=['いちばん左','まん中','いちばん右'];q=`長さ ${T}cm のひもを3本に切り、左から順に長さの比が ${a} : ${b} : ${c} になるようにします。3本のひもの長さをそれぞれ求めなさい。`}
   else{nm=['A','B','C'];q=`${T}個のあめを、A、B、Cの3つの箱に、個数の比が ${a} : ${b} : ${c} になるように分けて入れます。それぞれの箱に何個ずつ入れればよいですか。`}
   const f=v=>u==='円'?yen(v):String(v);
   return P(q,`${nm[0]} ${f(a*x)}${u}、${nm[1]} ${f(b*x)}${u}、${nm[2]} ${f(c*x)}${u}`,
    eqLines(`${nm[0]}、${nm[1]}、${nm[2]}をそれぞれ ${co(a)}${X} ${u}、${co(b)}${X} ${u}、${co(c)}${X} ${u}とすると`,`${co(a)}${X} + ${co(b)}${X} + ${co(c)}${X} = ${T}`,`${a+b+c}${X} = ${T}`,`${X} = ${x}`,`${nm[0]} ${a} × ${x} = ${a*x}、${nm[1]} ${b} × ${x} = ${b*x}、${nm[2]} ${c} × ${x} = ${c*x}`),{model:{a,b,c,x,T},blanks:nm})}return null});

/* ===== 比例・反比例 ===== */
const hyp=k=>(k<0?'−':'')+FR(String(Math.abs(k)),'<i>x</i>');
/* 表から比例・反比例を見分ける（基礎） */
addVariants('t1_propg','use',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const inv=R(0,1);let k,xs;
   if(inv){[k,xs]=pick([[12,[1,2,3,4,6]],[-12,[1,2,3,4,6]],[18,[1,2,3,6,9]],[-18,[1,2,3,6,9]],[24,[1,2,3,4,6,8]],[-24,[1,2,3,4,6,8]],[36,[1,2,3,4,6,9]]])}
   else{k=pick([-4,-3,-2,2,3,4,5]);xs=[-2,-1,0,1,2,3]}
   const ys=xs.map(x=>inv?k/x:k*x);const n=xs.length;const idx=shuffle(range(0,n-1).filter(i=>xs[i]!==0)).slice(0,2).sort((p,q)=>p-q);
   const keep=shuffle(range(0,n-1).filter(i=>!idx.includes(i)&&xs[i]!==0))[0];
   const tb=full=>'<table class="kt-table"><tr><th>'+X+'</th>'+xs.map(x=>'<td>'+mn(x)+'</td>').join('')+'</tr><tr><th>'+Y+'</th>'+ys.map((y,i)=>'<td>'+(full||!idx.includes(i)?mn(y):(idx[0]===i?'ア':'イ'))+'</td>').join('')+'</tr></table>';
   const xk=xs[keep],yk=ys[keep];
   return P(`次の表は、${Y} が ${X} に比例するか、反比例するかのどちらかの関係を表したものです。<br>${tb(0)}(1) ${Y} は ${X} に比例しますか、反比例しますか。<br>(2) ${Y} を ${X} の式で表しなさい。<br>(3) ア、イにあてはまる数を求めなさい。`,
    `(1) ${inv?'反比例する':'比例する'}　(2) ${Y} = ${inv?hyp(k):co(k)+X}　(3) ア ${mn(ys[idx[0]])}　イ ${mn(ys[idx[1]])}`,
    eqLines(inv?`(1) ${X} と ${Y} の積がどれも ${mn(k)} で一定なので、反比例する`:`(1) ${X} の値が2倍、3倍、…になると、${Y} の値も2倍、3倍、…になるので、比例する`,
     inv?`(2) ${Y} = ${FR('<i>a</i>','<i>x</i>')} に ${X} = ${xk}、${Y} = ${mn(yk)} を代入して　${mn(yk)} = ${FR('<i>a</i>',xk)}　<i>a</i> = ${mn(k)}`:`(2) ${Y} = <i>a</i>${X} に ${X} = ${mn(xk)}、${Y} = ${mn(yk)} を代入して　${mn(yk)} = <i>a</i> × ${pn(xk)}　<i>a</i> = ${mn(k)}`,
     `(3) ア　${X} = ${mn(xs[idx[0]])} を代入して　${Y} = ${inv?`${mn(k)} × ${FR(1,xs[idx[0]])}`:`${mn(k)} × ${pn(xs[idx[0]])}`} = ${mn(ys[idx[0]])}`,`イ　${X} = ${mn(xs[idx[1]])} を代入して　${Y} = ${inv?`${mn(k)} × ${FR(1,xs[idx[1]])}`:`${mn(k)} × ${pn(xs[idx[1]])}`} = ${mn(ys[idx[1]])}`),
    {model:{inv,k,xs,idx},blanks:['(1)','(2)','(3)']})}return null});

/* 反比例のグラフ上の2点と原点でできる三角形の面積（発展） */
addVariants('t1_propg','readgraph',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=pick([6,8,12,16,18,24]);const ds=range(1,a).filter(v=>a%v===0&&v<=8&&a/v<=12);if(ds.length<3)continue;const [p,q]=shuffle(ds).slice(0,2).sort((u,v)=>u-v);
   const yA=a/p,yB=a/q;if(q-p<2||yA-yB<2)continue;const W=q+1,H=yA+1;if(W>10||H>13)continue;
   const S2=2*q*yA-p*yA-(q-p)*(yA-yB)-q*yB;const S=S2/2;
   const u=Math.min(4.2,50/(W+1),56/(H+1));const f=plane([-1,W],[-1,H],u,{nums:false});plot(f,x=>a/x,a/(H+0.2),W+0.2,{w:0.55});
   const TA=f.T(V(p,yA)),TB=f.T(V(q,yB)),O=f.T(V(0,0));f.poly([O,TA,TB],{w:0.45});f.dot(TA,{r:0.7}).dot(TB,{r:0.7});f.text(vadd(TA,V(2.6,-2)),'A',{size:3.2});f.text(vadd(TB,V(2.2,-2.6)),'B',{size:3.2});
   return P(`右の図のように、反比例 ${Y} = ${FR('<i>a</i>','<i>x</i>')} のグラフ上に2点A、Bがあります。点Aの座標は (${p}, ${yA})、点Bの ${X} 座標は ${q} です。原点をO、座標の1目もりを1cmとします。<br>(1) <i>a</i> の値を求めなさい。<br>(2) 点Bの ${Y} 座標を求めなさい。<br>(3) △OABの面積を求めなさい。`,
    `(1) <i>a</i> = ${a}　(2) ${yB}　(3) ${nice(S)}cm²`,
    eqLines(`(1) ${yA} = ${FR('<i>a</i>',p)} より　<i>a</i> = ${a}`,`(2) ${Y} = ${FR(a,'<i>x</i>')} に ${X} = ${q} を代入して　${Y} = ${a} × ${FR(1,q)} = ${yB}`,`(3) 4点 (0, 0)、(${q}, 0)、(${q}, ${yA})、(0, ${yA}) を頂点とする長方形から、まわりの3つの直角三角形をひく`,`${q} × ${yA} − ${FR(1,2)} × ${p} × ${yA} − ${FR(1,2)} × ${q-p} × ${yA-yB} − ${FR(1,2)} × ${q} × ${yB}`,`= ${q*yA} − ${nice(p*yA/2)} − ${nice((q-p)*(yA-yB)/2)} − ${nice(q*yB/2)} = ${nice(S)}（cm²）`),
    {fig:f.svg({pad:2}),model:{a,p,q,yA,yB,S},blanks:['(1)','(2)','(3)']})}return null});

/* 2人が同時に出発したときのグラフ（標準） */
addVariants('t1_propg','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const [a,pa]=pick([[150,[2,3]],[250,[2,5]],[120,[5,6]],[200,[1,2]],[160,[5,8]]]),[b,pb]=pick([[50,[2,1]],[60,[5,3]],[75,[4,3]],[80,[5,4]],[100,[1,1]]]);if(a<=b+30)continue;
   const T=R(6,15),D=(a-b)*R(4,20);const m=D/(a-b);if(m===T||D%10)continue;const [p1,p2]=pick([['兄','弟'],['姉','妹'],['Aさん','Bさん']]);
   const f=plane([0,10],[0,10],4.4,{nums:false});const ya=x=>a*x/100,yb=x=>b*x/100;plot(f,ya,0,Math.min(10,1000/a),{w:0.55});plot(f,yb,0,Math.min(10,1000/b),{w:0.55});
   for(let x=2;x<=10;x+=2)f.text(vadd(f.T(V(x,0)),V(0,3)),String(x),{size:2.7});for(let y=2;y<=10;y+=2)f.text(vadd(f.T(V(0,y)),V(-1.4,0)),String(y*100),{size:2.6,anchor:'end'});
   f.text(vadd(f.T(V(10.7,0)),V(1.8,6.4)),'(分)',{size:2.7});f.text(vadd(f.T(V(0,10.7)),V(-5.5,-2.4)),'(m)',{size:2.7});/* 目もりの1000と重ならないよう少し上に */
   const la=Math.min(10,1000/a),lb=Math.min(10,1000/b);f.text(vadd(f.T(V(la,ya(la))),V(-4.4,0.4)),p1,{size:3});f.text(vadd(f.T(V(lb,yb(lb))),V(lb>=10?-0.5:0,lb>=10?-3:-3)),p2,{size:3,anchor:lb>=10?'end':'middle'});
   const [ax,ay]=pa,[bx,by]=pb;
   return P(`${p1}と${p2}が同時に家を出発し、同じ道を進みました。右の図は、出発してから ${X} 分後に家から ${Y} m の地点にいるとして、${X} と ${Y} の関係を、2人それぞれについてグラフに表したものです。<br>(1) ${p1}、${p2}のそれぞれについて、${Y} を ${X} の式で表しなさい。<br>(2) 出発してから ${T} 分後に、2人は何m はなれていますか。<br>(3) 2人が ${yen(D)}m はなれるのは、出発してから何分後ですか。`,
    `(1) ${p1} ${Y} = ${a}${X}　${p2} ${Y} = ${b}${X}　(2) ${yen((a-b)*T)}m　(3) ${m}分後`,
    eqLines(`(1) ${p1}のグラフは点 (${ax}, ${ay*100}) を通るので、${Y} = <i>a</i>${X} に代入して　${ay*100} = ${ax===1?'':ax}<i>a</i>　<i>a</i> = ${a}`,`${p2}のグラフは点 (${bx}, ${by*100}) を通るので　${by*100} = ${co(bx)}<i>a</i>　<i>a</i> = ${b}`,`(2) ${a} × ${T} − ${b} × ${T} = ${(a-b)*T}（m）`,`(3) ${X} 分後の2人のはなれた道のりは　${a}${X} − ${b}${X} = ${a-b}${X}（m）`,`${a-b}${X} = ${D}　${X} = ${m}`),
    {fig:f.svg({pad:2}),model:{a,b,T,D,pa,pb},blanks:['(1)','(2)','(3)']})}return null});

/* ===== 平面図形 ===== */
/* 半円を組み合わせた図形（標準） */
addVariants('t1_plane','sector',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const a=R(1,6),b=R(1,6);if(a===b)continue;const Rr=a+b;const type=R(0,1);
   const s=40/(2*Rr);const A=V(-Rr*s,0),B=V(Rr*s,0),C=V(-Rr*s+2*a*s,0);const f=new Fig();
   const big=Rr*s,ra=a*s,rb=b*s;
   const dd=`M${r1(A.x)} 0 A${r1(big)} ${r1(big)} 0 0 1 ${r1(B.x)} 0 A${r1(rb)} ${r1(rb)} 0 0 ${type?1:0} ${r1(C.x)} 0 A${r1(ra)} ${r1(ra)} 0 0 0 ${r1(A.x)} 0 Z`;
   f.path(dd,{fill:'#dcdcdc',w:0.45});f.pts.push(V(A.x,-big),B,A);if(type)f.pts.push(V(C.x+rb,rb));
   f.dot(A,{r:0.6}).dot(B,{r:0.6}).dot(C,{r:0.6});f.text(V(A.x-2.6,0.4),'A',{size:3.2});f.text(V(B.x+2.6,0.4),'B',{size:3.2});f.text(type?V(C.x-2.6,3):V(C.x,3.2),'C',{size:3.2});
   const Sx2=type?(Rr*Rr-a*a+b*b):(Rr*Rr-a*a-b*b);const S=Sx2/2;const Lp=2*Rr;
   const q=type?`右の図は、線分ABを直径とする半円から、線分ACを直径とする半円を取り除き、線分CBを直径とする半円を下側に加えた図形です。`:`右の図は、線分ABを直径とする半円から、線分AC、CBをそれぞれ直径とする2つの半円を取り除いた図形です。`;
   return P(`${q}AC = ${2*a}cm、CB = ${2*b}cm のとき、色のついた部分の周の長さと面積を求めなさい。（円周率はπ）`,`周の長さ ${piS(Lp)} cm　面積 ${piS(S)} cm²`,
    eqLines(`周の長さ：3つの半円の弧の長さの和`,`π × ${2*Rr} × ${FR(1,2)} + π × ${2*a} × ${FR(1,2)} + π × ${2*b} × ${FR(1,2)} = ${piS(Rr)} + ${piS(a)} + ${piS(b)} = ${piS(Lp)}（cm）`,
     type?`面積：大きい半円 − 半円AC ＋ 半円CB`:`面積：大きい半円 − 半円AC − 半円CB`,
     `π × ${Rr}${sup(2)} × ${FR(1,2)} − π × ${a}${sup(2)} × ${FR(1,2)} ${type?'+':'−'} π × ${b}${sup(2)} × ${FR(1,2)} = ${piS(Rr*Rr/2)} − ${piS(a*a/2)} ${type?'+':'−'} ${piS(b*b/2)} = ${piS(S)}（cm²）`),
    {fig:f.svg({pad:3}),model:{a,b,type},blanks:['周の長さ','面積']})}return null});

/* 角の二等分線と垂直二等分線の交点（発展） */
addVariants('t1_plane','construct',
 d=>{if(d!==2)return null;
  for(let t=0;t<400;t++){const B=V(R(-30,-22),R(10,16)),C=V(R(20,30),R(8,16)),A=V(R(-14,8),R(-26,-16));
   const angs=[angAt(A,B,C),angAt(B,A,C),angAt(C,A,B)];if(angs.some(x=>x<35||x>105))continue;
   const side=R(0,1);const [S1,S2]=side?[A,B]:[B,C];
   const bu=vunit(vadd(vunit(vsub(A,B)),vunit(vsub(C,B))));const m=vmid(S1,S2),pu=vperp(vunit(vsub(S2,S1)));const Pp=vint(B,vadd(B,bu),m,vadd(m,pu));if(!Pp||!inTri(Pp,A,B,C))continue;
   if(Math.min(vdist(Pp,A),vdist(Pp,B),vdist(Pp,C))<8)continue;
   const f=new Fig(),g=new Fig();for(const F of [f,g]){F.poly([A,B,C],{w:0.45});F.lab(A,'A',[B,C],3.4);F.lab(B,'B',[A,C],3.4);F.lab(C,'C',[A,B],3.4)}
   const eb=bisFig(g,B,A,C,9,vdist(B,Pp)+10);const [mm,uu]=pbFig(g,S1,S2,[Pp]);g.dot(Pp);labAway(g,Pp,'P',[[B,eb],[mm,vadd(mm,uu)]]);
   const nm=side?'A、B':'B、C';
   if(txtOv(g.svg({pad:3})))continue;
   return P(`右の図の△ABCで、∠ABCの二等分線上にあって、2点${nm}から等しい距離にある点Pを作図しなさい。`,'右の図',
    eqLines(`∠ABCの二等分線をひく`,`2点${nm}から等しい距離にある点は、線分${side?'AB':'BC'}の垂直二等分線上にあるので、線分${side?'AB':'BC'}の垂直二等分線をひく`,`2つの直線の交点がP`),
    {fig:f.svg({pad:3}),afig:g.svg({pad:3}),draw:1,model:{A,B,C,P:Pp,side}})}return null});

/* 図の文字どうしの重なり（重なると true） */
function txtOv(svg){const b=[...svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" font-size="([\d.]+)"[^>]*text-anchor="(\w+)"[^>]*>(.*?)<\/text>/g)].map(m=>{const x=+m[1],y=+m[2],fs=+m[3],t=m[5].replace(/<[^>]+>/g,''),w=fs*0.55*[...t].reduce((a,c)=>a+(c.charCodeAt(0)>255?1.8:1),0);const x0=m[4]==='start'?x:m[4]==='end'?x-w:x-w/2;return {x0,x1:x0+w,y0:y-fs*0.75,y1:y+fs*0.2}});
 for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++)if(Math.min(b[i].x1,b[j].x1)-Math.max(b[i].x0,b[j].x0)>-0.3&&Math.min(b[i].y1,b[j].y1)-Math.max(b[i].y0,b[j].y0)>-0.3)return true;return false}
/* 線分の上に乗った文字があるか（文字の枠と線分が交わると true） */
function labOnLine(svg){const T=[...svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" font-size="([\d.]+)"[^>]*>(.*?)<\/text>/g)].map(m=>({x:+m[1],y:+m[2]-+m[3]*0.36,r:+m[3]*0.42}));
 const S=[...svg.matchAll(/<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)].map(m=>m.slice(1).map(Number));
 const Pl=[...svg.matchAll(/<polygon points="([^"]+)"/g)].flatMap(m=>{const p=m[1].trim().split(/\s+/).map(s=>s.split(',').map(Number));return p.map((q,i)=>[...q,...p[(i+1)%p.length]])});
 const dseg=(px,py,[x1,y1,x2,y2])=>{const dx=x2-x1,dy=y2-y1;const l=dx*dx+dy*dy;let t=l?((px-x1)*dx+(py-y1)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-x1-t*dx,py-y1-t*dy)};
 return T.some(t=>[...S,...Pl].some(s=>dseg(t.x,t.y,s)<t.r))}

/* 線対称な2つの三角形から対称の軸を作図（標準） */
addVariants('t1_plane','construct',
 d=>{if(d!==1)return null;
  for(let t=0;t<3000;t++){const th=R(-70,70)*Math.PI/180;const n=V(Math.cos(th),Math.sin(th));const c0=V(R(-4,4),R(-4,4));
   const refl=p=>{const dd=vdot(vsub(p,c0),n);return vsub(p,vmul(n,2*dd))};
   const side=v=>vdot(vsub(v,c0),n);
   const A=V(R(-30,30),R(-26,26)),B=V(R(-30,30),R(-26,26)),C=V(R(-30,30),R(-26,26));const T=[A,B,C];
   if(T.some(p=>side(p)<6))continue;if([angAt(A,B,C),angAt(B,A,C),angAt(C,A,B)].some(x=>x<30))continue;if(Math.min(vdist(A,B),vdist(B,C),vdist(C,A))<12)continue;
   const U=T.map(refl);if(triX(T,U))continue;if(U.some(p=>Math.abs(p.x)>34||Math.abs(p.y)>30))continue;
   const f=new Fig(),g=new Fig();const nm=['A','B','C'];
   for(const F of [f,g]){F.poly(T,{w:0.45});F.poly(U,{w:0.45});T.forEach((p,i)=>F.lab(p,nm[i],T,3.4));U.forEach((p,i)=>F.lab(p,nm[i]+'′',U,3.6))}
   pbFig(g,A,U[0],[...T,...U]);
   if(txtOv(g.svg({pad:3}))||labOnLine(g.svg({pad:3})))continue;
   return P(`右の図で、△A'B'C'は、△ABCを、ある直線を対称の軸として対称移動したものです。対称の軸を作図しなさい。`,'右の図',
    eqLines(`対応する点を結ぶ線分は、対称の軸によって垂直に2等分される`,`線分AA'の垂直二等分線をひく（これが対称の軸）`),
    {fig:f.svg({pad:3}),afig:g.svg({pad:3}),draw:1,model:{n,c0}})}return null});

/* 回転移動した2つの三角形から回転の中心を作図（発展） */
addVariants('t1_plane','construct',
 d=>{if(d!==2)return null;
  for(let t=0;t<4000;t++){const O=V(R(-6,6),R(-6,6));const ang=pick([1,-1])*R(80,150);
   const A=V(R(-32,32),R(-28,28)),B=V(R(-32,32),R(-28,28)),C=V(R(-32,32),R(-28,28));const T=[A,B,C];
   if([angAt(A,B,C),angAt(B,A,C),angAt(C,A,B)].some(x=>x<30))continue;if(Math.min(vdist(A,B),vdist(B,C),vdist(C,A))<12)continue;if(T.some(p=>vdist(p,O)<10))continue;
   const U=T.map(p=>vadd(O,vrot(vsub(p,O),ang)));if(triX(T,U))continue;if(U.some(p=>Math.abs(p.x)>34||Math.abs(p.y)>30))continue;if(inTri(O,...T)||inTri(O,...U))continue;
   const f=new Fig(),g=new Fig();const nm=['A','B','C'];
   for(const F of [f,g]){F.poly(T,{w:0.45});F.poly(U,{w:0.45});T.forEach((p,i)=>F.lab(p,nm[i],T,3.4));U.forEach((p,i)=>F.lab(p,nm[i]+'′',U,3.6))}
   const [m1,u1]=pbFig(g,A,U[0],[O]),[m2,u2]=pbFig(g,B,U[1],[O]);g.dot(O);labAway(g,O,'O',[[m1,vadd(m1,u1)],[m2,vadd(m2,u2)]]);
   if(txtOv(g.svg({pad:3}))||labOnLine(g.svg({pad:3})))continue;
   return P(`右の図で、△A'B'C'は、△ABCを、ある点Oを回転の中心として回転移動したものです。回転の中心Oを作図しなさい。`,'右の図',
    eqLines(`回転の中心Oは、対応する2点から等しい距離にある（OA = OA'、OB = OB'）`,`線分AA'の垂直二等分線と、線分BB'の垂直二等分線をひく`,`2つの直線の交点がO`),
    {fig:f.svg({pad:3}),afig:g.svg({pad:3}),draw:1,model:{O,ang}})}return null});

/* ===== 空間図形 ===== */
/* 投影図から立体の名前と体積（標準） */
addVariants('t1_solid','volume',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const kind=pick(['円錐','正四角錐','円柱','三角柱']);let w,h,w2=0;
   if(kind==='円錐'){w=2*R(2,6);h=R(3,12);if((w/2)*(w/2)*h%3)continue}
   else if(kind==='正四角錐'){w=R(3,9);h=R(3,12);if(w*w*h%3)continue}
   else if(kind==='円柱'){w=2*R(1,5);h=R(3,10)}
   else{w=R(3,9);w2=R(3,8);h=R(3,10);if(w*w2%2)continue}
   const mx=Math.max(w,h,w2);const s=26/mx;const f=new Fig();const W=w*s,Hh=h*s;
   /* 立面図（上）・平面図（下） */
   if(kind==='円錐'||kind==='正四角錐')f.poly([V(0,0),V(W,0),V(W/2,-Hh)],{w:0.45});else f.poly([V(0,0),V(W,0),V(W,-Hh),V(0,-Hh)],{w:0.45});
   f.seg(V(-14,7),V(W+14,7),{w:0.25,col:'#555',nob:1});
   const gy=10;let lowY;
   if(kind==='円錐'||kind==='円柱'){f.circ(V(W/2,gy+W/2),W/2,{w:0.45});if(kind==='円錐')f.dot(V(W/2,gy+W/2),{r:0.5});lowY=gy+W}
   else if(kind==='正四角錐'){const Q=[V(0,gy),V(W,gy),V(W,gy+W),V(0,gy+W)];f.poly(Q,{w:0.45});f.seg(Q[0],Q[2],{w:0.35});f.seg(Q[1],Q[3],{w:0.35});lowY=gy+W}
   else{const D2=w2*s;f.poly([V(0,gy),V(0,gy+D2),V(W,gy+D2)],{w:0.45});lowY=gy+D2;f.text(V(-1.6,gy+D2/2),w2+'cm',{size:3,anchor:'end'})}
   f.seg(V(W+4,0),V(W+4,-Hh),{w:0.25});f.seg(V(W+3,0),V(W+5,0),{w:0.25});f.seg(V(W+3,-Hh),V(W+5,-Hh),{w:0.25});f.text(V(W+5.6,-Hh/2),h+'cm',{size:3,anchor:'start'});
   f.text(V(W/2,3.6),w+'cm',{size:3});
   f.text(V(kind==='三角柱'?-12:-3,-Hh/2),'立面図',{size:2.8,anchor:'end'});f.text(V(kind==='三角柱'?-12:-3,(gy+lowY)/2),'平面図',{size:2.8,anchor:'end'});
   let ans,ex;const r=w/2;
   if(kind==='円錐'){const v=r*r*h/3;ans=`(1) 円錐　(2) ${piS(v)} cm³`;ex=[`(1) 立面図が三角形、平面図が円なので円錐`,`(2) 底面の半径は ${w} × ${FR(1,2)} = ${r}（cm）`,`${FR(1,3)} × π × ${r}${sup(2)} × ${h} = ${piS(v)}（cm³）`]}
   else if(kind==='正四角錐'){const v=w*w*h/3;ans=`(1) 正四角錐　(2) ${v}cm³`;ex=[`(1) 立面図が三角形、平面図が正方形なので正四角錐`,`(2) ${FR(1,3)} × ${w} × ${w} × ${h} = ${v}（cm³）`]}
   else if(kind==='円柱'){const v=r*r*h;ans=`(1) 円柱　(2) ${piS(v)} cm³`;ex=[`(1) 立面図が長方形、平面図が円なので円柱`,`(2) 底面の半径は ${w} × ${FR(1,2)} = ${r}（cm）`,`π × ${r}${sup(2)} × ${h} = ${piS(v)}（cm³）`]}
   else{const v=w*w2*h/2;ans=`(1) 三角柱　(2) ${v}cm³`;ex=[`(1) 立面図が長方形、平面図が三角形なので三角柱`,`(2) 底面は直角をはさむ2辺が ${w}cm、${w2}cm の直角三角形`,`${w} × ${w2} × ${FR(1,2)} × ${h} = ${v}（cm³）`]}
   return P(`右の図は、ある立体の投影図です。${kind==='三角柱'?'平面図は直角三角形です。':''}<br>(1) この立体の名前を答えなさい。<br>(2) この立体の体積を求めなさい。${kind.includes('円')?'（円周率はπ）':''}`,ans,eqLines(...ex),
    {fig:f.svg({pad:3}),model:{kind,w,h,w2},blanks:['(1)','(2)']})}return null});

/* 何面体か・正多面体かどうか（基礎） */
addVariants('t1_solid','position',
 d=>{if(d!==0)return null;
  const pool=[['三角柱',5],['四角柱',6],['五角柱',7],['六角柱',8],['三角錐',4],['四角錐',5],['五角錐',6],['六角錐',7]];
  const it=shuffle(pool).slice(0,4);
  const reg=[['正四面体',1],['正六面体',1],['正八面体',1],['正十二面体',1],['正二十面体',1],['立方体',1],['正四角錐',0],['正三角柱',0],['正六角柱',0]];
  let ch;do{ch=shuffle(reg).slice(0,4)}while(!ch.some(x=>x[1])||ch.every(x=>x[1])||(ch.some(x=>x[0]==='立方体')&&ch.some(x=>x[0]==='正六面体')));
  const ok=ch.map((x,i)=>x[1]?KANA[i]:'').filter(Boolean);
  return P(`次の問いに答えなさい。<br>(1) 次の立体は、それぞれ何面体ですか。<br>　① ${it[0][0]}　② ${it[1][0]}　③ ${it[2][0]}　④ ${it[3][0]}<br>(2) 次のア〜エのうち、正多面体であるものをすべて選び、記号で答えなさい。<br>　${ch.map((x,i)=>KANA[i]+' '+x[0]).join('　')}`,
   `(1) ① ${KN[it[0][1]]}面体　② ${KN[it[1][1]]}面体　③ ${KN[it[2][1]]}面体　④ ${KN[it[3][1]]}面体　(2) ${ok.join('、')}`,
   eqLines(`(1) 面の数を数える（n角柱は底面2つと側面n個、n角錐は底面1つと側面n個）`,...it.map((x,i)=>`${'①②③④'[i]} ${x[0]}：面は ${x[1]} つ → ${KN[x[1]]}面体`),`(2) 正多面体は、どの面も合同な正多角形で、どの頂点にも面が同じ数だけ集まる立体（正四面体・正六面体・正八面体・正十二面体・正二十面体の5種類だけ）`,...ch.filter(x=>!x[1]).map(x=>`${x[0]}は${x[0]==='正四角錐'?'底面が正方形、側面が三角形で、面の形がちがう':'底面と側面で面の形がちがう'}ので、正多面体ではない`)),
   {model:{it,ch},blanks:['(1)','(2)']})});

/* 回転体の切り口（基礎） */
addVariants('t1_solid','rotate',
 d=>{if(d!==0)return null;
  const pool=[['円柱','長方形','円'],['円錐','二等辺三角形','円'],['球','円','円'],['半球','半円','円']];
  const it=shuffle(pool).slice(0,3);
  return P(`次の立体を、ア 回転の軸をふくむ平面で切ったとき、イ 回転の軸に垂直な平面で切ったとき、切り口はそれぞれどんな図形になりますか。<br>(1) ${it[0][0]}　(2) ${it[1][0]}　(3) ${it[2][0]}`,
   it.map((x,i)=>`(${i+1}) ア ${x[1]}　イ ${x[2]}`).join('　'),
   eqLines(`回転の軸をふくむ平面で切ると、切り口は回転させる前の図形を軸で折り返した形（軸について線対称）になる`,`回転の軸に垂直な平面で切ると、切り口はいつも円になる`,...it.map((x,i)=>`(${i+1}) ${x[0]}：ア ${x[1]}、イ ${x[2]}`)),
   {model:{it},blanks:['(1)','(2)','(3)']})});

/* ===== データの活用 ===== */
/* ドットプロットから代表値（基礎） */
function dotFig(vals,lo,hi,unit){const f=new Fig();const sx=4.6;const cnt={};vals.forEach(v=>cnt[v]=(cnt[v]||0)+1);
 f.seg(V(0,0),V((hi-lo)*sx+3,0),{w:0.4});for(let v=lo;v<=hi;v++){f.seg(V((v-lo)*sx,0),V((v-lo)*sx,1.4),{w:0.3});f.text(V((v-lo)*sx,4),String(v),{size:2.8})}
 f.text(V((hi-lo)*sx+4,4),'('+unit+')',{size:2.8,anchor:'start'});
 for(const [v,c] of Object.entries(cnt))for(let k=0;k<c;k++)f.circ(V((+v-lo)*sx,-2.2-k*3),1.25,{fill:'#000',w:0.1});return f}
const medOf=a=>{const s=a.slice().sort((p,q)=>p-q),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
addVariants('t1_data','rep',
 d=>{if(d!==0)return null;
  for(let t=0;t<500;t++){const n=pick([10,12,14,15,16,18,20]);const [lo,hi,unit,ctx]=pick([[0,10,'点','10点満点の小テストの得点'],[0,10,'冊','1か月に読んだ本の冊数'],[0,10,'回','1週間に家で料理を手伝った回数']]);
   const c=R(4,6);const vals=range(1,n).map(()=>Math.max(lo,Math.min(hi,c+R(-3,3)+R(-1,1))));
   const cnt={};vals.forEach(v=>cnt[v]=(cnt[v]||0)+1);const mx=Math.max(...Object.values(cnt));const modes=Object.keys(cnt).filter(k=>cnt[k]===mx);if(modes.length!==1||mx>6)continue;
   const S=sum(vals);if((S*10)%n)continue;const mean=S/n;const med=medOf(vals);const rg=Math.max(...vals)-Math.min(...vals);
   const f=dotFig(vals,lo,hi,unit);
   return P(`右の図は、ある班の生徒 ${n} 人の${ctx}を、ドットプロットに表したものです。平均値、中央値、最頻値、範囲をそれぞれ求めなさい。`,`平均値 ${nice(mean)}${unit}　中央値 ${nice(med)}${unit}　最頻値 ${modes[0]}${unit}　範囲 ${rg}${unit}`,
    eqLines(...(()=>{const vs=Object.keys(cnt).map(Number).sort((a,b)=>a-b);const sv=vals.slice().sort((a,b)=>a-b);const t2=n%2?(n+1)/2:n/2+1;const cl=[];let ac=0;for(const v of vs){ac+=cnt[v];cl.push(`${v}\u2060${unit}までに ${ac}\u2060人`);if(ac>=t2)break}const v1=sv[n%2?(n-1)/2:n/2-1],v2=sv[n%2?(n-1)/2:n/2];
    return [`平均値：合計は ${vs.map(v=>v+' × '+cnt[v]).join(' + ')} = ${S}（${unit}）`,`${S} × ${FR(1,n)} = ${nice(mean)}（${unit}）`,`中央値：${n}人なので、小さい方から ${n%2?(n+1)/2+'番目':n/2+'番目と'+(n/2+1)+'番目の平均'}`,`小さい方から数えると　${cl.join('、')}`,n%2?`${(n+1)/2}番目は ${v1}${unit}`:v1===v2?`${n/2}番目と${n/2+1}番目はどちらも ${v1}${unit}なので、中央値は ${nice(med)}${unit}`:`${n/2}番目は ${v1}${unit}、${n/2+1}番目は ${v2}${unit}なので (${v1} + ${v2}) ÷ 2 = ${nice(med)}（${unit}）`]})(),`最頻値：点がいちばん多く積まれている値　→ ${modes[0]}${unit}`,`範囲：${Math.max(...vals)} − ${Math.min(...vals)} = ${rg}（${unit}）`),
    {fig:f.svg({pad:2}),model:{vals},blanks:['平均値','中央値','最頻値','範囲']})}return null});

/* 極端にはなれた値をふくむデータの代表値（標準） */
addVariants('t1_data','rep',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const n=pick([7,8,9]);const [ctx,unit,base,big]=pick([['1か月に読んだ本の冊数','冊',[1,6],[24,40]],['1週間の家庭学習の時間','時間',[3,9],[30,45]],['1日にとどいたメールの数','通',[2,8],[40,60]]]);
   const vals=range(1,n-1).map(()=>R(base[0],base[1]));vals.push(R(big[0],big[1]));const S=sum(vals);if((S*10)%n)continue;const mean=S/n,med=medOf(vals);if(mean-med<3)continue;
   const show=shuffle(vals);
   return P(`次のデータは、${n} 人の生徒の${ctx}を調べたものです。<br>${show.join('、')}（${unit}）<br>(1) 平均値と中央値をそれぞれ求めなさい。<br>(2) このデータの代表値として、平均値と中央値のどちらを用いる方が適切ですか。`,
    `(1) 平均値 ${nice(mean)}${unit}　中央値 ${nice(med)}${unit}　(2) 中央値`,
    eqLines(`(1) 平均値：合計は ${S}${unit}なので　${S} × ${FR(1,n)} = ${nice(mean)}（${unit}）`,`中央値：小さい順に並べると　${vals.slice().sort((p,q)=>p-q).join('、')}`,`${medHow(vals.slice().sort((p,q)=>p-q))}${unit}`,`(2) ${Math.max(...vals)}${unit}という、ほかからはなれた値が1つあり、平均値はその値に引っぱられて大きくなっている。中央値はその影響をほとんど受けないので、中央値の方が適切`),
    {model:{vals},blanks:['(1) 平均値','(1) 中央値','(2)']})}return null});

/* 相対度数の度数折れ線でくらべる（標準） */
function relPolyFig(st,w,ra,rb,unit,na,nb){const f=new Fig();const bw=7,hu=110;const k=ra.length,n=k+2;const top=Math.ceil(Math.max(...ra,...rb)*20+0.001)/20;
 for(let y=0;y<=top+1e-9;y+=0.05){f.seg(V(0,-y*hu),V(n*bw,-y*hu),{w:0.15,col:'#999',nob:1});f.text(V(-1.5,-y*hu),y.toFixed(2),{size:2.6,anchor:'end'})}
 f.seg(V(0,0),V(n*bw+2,0),{w:0.4});f.seg(V(0,0),V(0,-top*hu-2),{w:0.4});for(let i=0;i<=n;i++)f.text(V(i*bw,3),String(st-w+w*i),{size:2.7});f.text(V(n*bw+2,6.5),'('+unit+')',{size:2.8,anchor:'end'});f.text(V(-2,-top*hu-4.5),'(相対度数)',{size:2.6});
 const pts=fq=>[0,...fq,0].map((v,i)=>V((i+0.5)*bw,-v*hu));f.poly(pts(ra),{open:1,w:0.5});pts(ra).forEach(p=>f.dot(p,{r:0.6}));f.poly(pts(rb),{open:1,w:0.5,dash:'1.6 1'});
 const lx=n*bw+5,ly=-top*hu;f.seg(V(lx,ly),V(lx+7,ly),{w:0.5});f.text(V(lx+8.5,ly),na,{size:3,anchor:'start'});f.seg(V(lx,ly+5),V(lx+7,ly+5),{w:0.5,dash:'1.6 1'});f.text(V(lx+8.5,ly+5),nb,{size:3,anchor:'start'});return f}
addVariants('t1_data','hist',
 d=>{if(d!==1)return null;
  const mk=k=>{for(;;){const a=range(1,k).map(()=>R(1,8));const s=sum(a);if(s===20)return a}};
  for(let t=0;t<300;t++){const k=5;const [st,w,unit,ctx]=pick([[5,5,'分','通学時間'],[10,5,'m','ハンドボール投げの記録'],[20,10,'分','1日の家庭学習の時間']]);
   const A=mk(k),B=mk(k);const NA=pick([20,40]),NB=pick([60,80,100,120]);const ra=A.map(v=>v/20),rb=B.map(v=>v/20);
   const ia=A.indexOf(Math.max(...A));if(A.filter(v=>v===Math.max(...A)).length>1)continue;
   const j=R(1,k-1);if(B[j]===A[j])continue;
   const c=R(2,k-1);const sa=sum(A.slice(c)),sb=sum(B.slice(c));if(sa===sb)continue;
   const cl=i=>`${st+w*i}${unit}以上${st+w*(i+1)}${unit}未満`;
   const f=relPolyFig(st,w,ra,rb,unit,'1年生','2年生');
   const cA=A[j]*NA/20,cB=B[j]*NB/20;
   return P(`右の図は、ある中学校の1年生 ${NA} 人と2年生 ${NB} 人の${ctx}を、相対度数の度数折れ線に表したものです。<br>(1) 1年生の最頻値を求めなさい。<br>(2) ${cl(j)}の階級の度数は、1年生と2年生でそれぞれ何人ですか。<br>(3) ${st+w*c}${unit}以上の生徒の割合が大きいのは、1年生と2年生のどちらですか。`,
    `(1) ${nice(st+w*ia+w/2)}${unit}　(2) 1年生 ${cA}人、2年生 ${cB}人　(3) ${sa>sb?'1年生':'2年生'}`,
    eqLines(`(1) 1年生の相対度数がもっとも大きい階級は ${cl(ia)} なので、最頻値はその階級値`,`${st+w*ia} + ${w} × ${FR(1,2)} = ${nice(st+w*ia+w/2)}（${unit}）`,`(2) 度数 ＝ 度数の合計 × 相対度数`,`1年生　${NA} × ${ra[j].toFixed(2)} = ${cA}（人）、2年生　${NB} × ${rb[j].toFixed(2)} = ${cB}（人）`,`(3) ${st+w*c}${unit}以上の階級の相対度数の和をくらべる`,`1年生　${ra.slice(c).map(v=>v.toFixed(2)).join(' + ')} = ${(sa/20).toFixed(2)}、2年生　${rb.slice(c).map(v=>v.toFixed(2)).join(' + ')} = ${(sb/20).toFixed(2)}`),
    {fig:f.svg({pad:2}),model:{A,B,NA,NB,st,w,j,c},blanks:['(1)','(2)','(3)']})}return null});

/* 投げた回数と相対度数の折れ線グラフから確率を読む（基礎） */
addVariants('t1_data','relfreq',
 d=>{if(d!==0)return null;
  const [obj,ev]=pick([['ペットボトルのキャップ','表向きになる'],['画びょう','針が上を向く'],['紙コップ','底を下にして立つ'],['ボタン','表が出る']]);
  const p=pick([0.3,0.4,0.6,0.7]);const N=10;const ys=[];for(let i=1;i<=N;i++){const amp=i>=8?0:Math.round((0.16/i)*100)/100;ys.push(Math.round((p+(i%2?1:-1)*amp*R(5,10)/10)*100)/100)}
  const f=new Fig();const sx=5,sy=45;
  for(let k=0;k<=10;k++){const y=-k*0.1*sy;f.seg(V(0,y),V(N*sx+2,y),{w:k%5?0.12:0.2,col:'#999',nob:1});f.text(V(-1.5,y),(k/10).toFixed(1),{size:2.6,anchor:'end'})}
  f.seg(V(0,0),V(N*sx+3,0),{w:0.4});f.seg(V(0,0),V(0,-sy-2),{w:0.4});
  for(let i=2;i<=N;i+=2)f.text(V(i*sx,3.2),String(i*100),{size:2.5});f.text(V(N*sx+3,7),'(回)',{size:2.7,anchor:'end'});f.text(V(-2,-sy-4.5),'(相対度数)',{size:2.6});
  const pts=ys.map((y,i)=>V((i+1)*sx,-y*sy));f.poly(pts,{open:1,w:0.5});pts.forEach(q=>f.dot(q,{r:0.6}));
  const M=pick([500,1000,2000,3000]);
  return P(`右の図は、${obj}を投げる実験をして、投げた回数と、${ev}回数の相対度数の関係を折れ線グラフに表したものです。<br>(1) ${ev}確率は、およそいくつと考えられますか。小数第1位まで答えなさい。<br>(2) この${obj}を ${yen(M)} 回投げると、${ev}回数はおよそ何回と考えられますか。`,
   `(1) ${p.toFixed(1)}　(2) およそ ${yen(Math.round(p*M))}回`,
   eqLines(`(1) 投げる回数が多くなると、相対度数は ${p.toFixed(1)} に近づいているので、確率はおよそ ${p.toFixed(1)}`,`(2) ${M} × ${p.toFixed(1)} = ${Math.round(p*M)}（回）`),
   {fig:f.svg({pad:2}),model:{p,ys,M},blanks:['(1)','(2)']})});

})();
