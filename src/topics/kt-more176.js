/* --- 一気に追加176：残っていた型（図が必要なものもふくむ）をまとめて追加 --- */
(function(){
const yen=n=>n.toLocaleString('ja-JP');
const FR=(t,b)=>`<span class="frac"><span class="top">${t}</span><span class="bottom">${b}</span></span>`;
const xf=n=>n===1?X:FR('<i>x</i>',n);
const co=n=>n===1?'':n===-1?'−':mn(n);
const lcm=(a,b)=>a/gcd(a,b)*b;
const pt=(x,y)=>`(${mn(x)}, ${mn(y)})`;
const LQ=(a,b)=>`${Y} = ${lin(a,b)}`;
const tm=m=>{const h=Math.floor(m/60),mm=m%60;return (h<12?'午前':'午後')+(h<=12?h:h-12)+'時'+(mm?mm+'分':'')};
/* 角の二等分線の作図（頂点O、辺の上の点A、B） */
function bisFig(g,O,A,B,r,len){const u=vunit(vsub(A,O)),w=vunit(vsub(B,O));const P1=vadd(O,vmul(u,r)),P2=vadd(O,vmul(w,r));
 const a0=Math.atan2(u.y,u.x)*180/Math.PI;let a1=Math.atan2(w.y,w.x)*180/Math.PI;while(a1-a0>180)a1-=360;while(a1-a0<-180)a1+=360;g.arcP(O,r,Math.min(a0,a1)-6,Math.max(a0,a1)+6,{w:0.3,col:'#555',nob:1});
 const r2=vdist(P1,P2)*0.75;const Z=circX(P1,r2,P2,r2).sort((p,q)=>vdist(q,O)-vdist(p,O))[0];arcAround(g,P1,r2,Z,12);arcAround(g,P2,r2,Z,12);const e=vadd(O,vmul(vunit(vsub(Z,O)),len));g.seg(O,e,{w:0.45});return e}

/* 図の文字どうしの重なり（重なると true） */
function txtOv(svg){const b=[...svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" font-size="([\d.]+)"[^>]*text-anchor="(\w+)"[^>]*>(.*?)<\/text>/g)].map(m=>{const x=+m[1],y=+m[2],fs=+m[3],t=m[5].replace(/<[^>]+>/g,''),w=fs*0.55*[...t].reduce((a,c)=>a+(c.charCodeAt(0)>255?1.8:1),0);const x0=m[4]==='start'?x:m[4]==='end'?x-w:x-w/2;return {x0,x1:x0+w,y0:y-fs*0.75,y1:y+fs*0.2}});
 for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++)if(Math.min(b[i].x1,b[j].x1)-Math.max(b[i].x0,b[j].x0)>-0.3&&Math.min(b[i].y1,b[j].y1)-Math.max(b[i].y0,b[j].y0)>-0.3)return true;return false}

/* ===== 方程式の文章題 ===== */
/* 予算が決まっていて、値段を変えると買える個数が変わる（標準） */
addVariants('t1_eqword','cost',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const A=R(8,30)*10,c=R(1,8)*10,k=R(1,4),x=R(4,15);const e=c*x-(A-c)*k;if(A-c<50||e<=0||e>=A-c||e%10)continue;
   const g=pick(['パン','ノート','ペン','おにぎり']);
   return P(`持っているお金で、1個 ${A}円の${g}を何個か買うと、お金をちょうど使い切ります。1個 ${A-c}円の${g}にすると、それより ${k}個多く買えて、${e}円余ります。<br>(1) 1個 ${A}円の${g}は何個買えますか。<br>(2) 持っているお金は何円ですか。`,
    `(1) ${x}個　(2) ${yen(A*x)}円`,
    eqLines(`(1) 1個 ${A}円の${g}を ${X} 個買えるとすると、持っているお金は ${A}${X} 円`,`1個 ${A-c}円の${g}は (${X} + ${k}) 個買えて ${e}円余るので`,`${A}${X} = ${A-c}(${X} + ${k}) + ${e}`,`${A}${X} = ${A-c}${X} + ${(A-c)*k} + ${e}`,`${c}${X} = ${(A-c)*k+e}`,`${X} = ${x}`,`(2) ${A} × ${x} = ${A*x}（円）`),
    {model:{A,c,k,x},blanks:['(1)','(2)']})}return null});

/* 2種類のものを同じ人数に配る（発展） */
addVariants('t1_eqword','share',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const x=R(5,25),a=R(2,6),c=R(2,6),b=R(1,a-1),e=R(1,c-1);if(a===c)continue;const D=(a-c)*x+b+e;if(D<=0||D>80)continue;const M=a*x+b,N=c*x-e;
   return P(`何人かの子どもに、みかんとりんごを配ります。みかんを1人に ${a}個ずつ配ると ${b}個余り、りんごを1人に ${c}個ずつ配ると ${e}個たりません。また、みかんの個数はりんごの個数より ${D}個多いそうです。子どもの人数と、みかんとりんごの個数をそれぞれ求めなさい。`,
    `子ども ${x}人、みかん ${M}個、りんご ${N}個`,
    eqLines(`子どもの人数を ${X} 人とすると、みかんは (${a}${X} + ${b}) 個、りんごは (${c}${X} − ${e}) 個`,`みかんの個数はりんごの個数より ${D}個多いので`,`${a}${X} + ${b} = (${c}${X} − ${e}) + ${D}`,`${co(a-c)}${X} = ${D-e-b}`,`${X} = ${x}`,`みかんは ${a} × ${x} + ${b} = ${M}（個）、りんごは ${c} × ${x} − ${e} = ${N}（個）`),
    {model:{x,a,b,c,e},blanks:['子ども','みかん','りんご']})}return null});

/* 途中で休けいして、着いた時刻から道のりを求める（標準） */
addVariants('t1_eqword','speed',
 d=>{if(d!==1)return null;
  for(let t=0;t<600;t++){const a=pick([50,60,70,80]),b=pick([40,50,60,75,80]);if(a===b)continue;const t1=R(5,30),t2=R(5,30),r=pick([5,10,15,20]);const x=a*t1,y=b*t2,L=x+y;const T=t1+t2+r;
   const st=pick([8,9,10,13,14])*60;if(L>4000)continue;const l=lcm(a,b);
   return P(`${tm(st)}に家を出発し、分速 ${a}m で公園まで歩き、公園で ${r}分休んでから、分速 ${b}m で図書館まで歩いたところ、${tm(st+T)}に図書館に着きました。家から図書館までの道のりは ${yen(L)}m です。家から公園までの道のりを求めなさい。`,
    `${yen(x)}m`,
    eqLines(`家から公園までの道のりを ${X} m とすると、公園から図書館までは (${L} − ${X}) m`,`家を出てから図書館に着くまでの時間は ${T}分なので`,`${xf(a)} + ${r} + ${FR(`${L} − <i>x</i>`,b)} = ${T}`,`両辺に ${l} をかけて　${co(l/a)}${X} + ${l*r} + ${co(l/b)}(${L} − ${X}) = ${l*T}`,`${co(l/a)}${X} + ${l*r} + ${l/b*L} − ${co(l/b)}${X} = ${l*T}`,`${co(l/a-l/b)}${X} = ${mn(l*T-l*r-l/b*L)}`,`${X} = ${x}`),
    {model:{a,b,r,x,L},blanks:['答え']})}return null});

/* 忘れ物に気づいて家にもどる（発展） */
addVariants('t1_eqword','speed',
 d=>{if(d!==2)return null;
  for(let t=0;t<600;t++){const a=pick([50,60,70,75,80]),b=pick([100,120,150,160,180,200]);const l=lcm(a,b);const x=l*R(1,6);const L=b*R(8,25);if(x>=L*0.7||x<200)continue;const T=x/a+x/b+L/b;if(!Number.isInteger(T))continue;
   return P(`家から駅までの道のりは ${yen(L)}m です。Aさんは家を出て分速 ${a}m で駅に向かいましたが、途中で忘れ物に気づき、すぐに分速 ${b}m で家にもどりました。家で忘れ物を取ると、すぐに分速 ${b}m で駅に向かったところ、はじめに家を出てから ${T}分後に駅に着きました。忘れ物に気づいたのは、家から何mの地点ですか。ただし、家で忘れ物を取る時間は考えないものとします。`,
    `${yen(x)}m`,
    eqLines(`忘れ物に気づいた地点を家から ${X} m とする`,`その地点まで歩いた時間は ${xf(a)} 分、家にもどる時間は ${xf(b)} 分、家から駅までの時間は ${L} ÷ ${b} = ${L/b}（分）`,`${xf(a)} + ${xf(b)} + ${L/b} = ${T}`,`両辺に ${l} をかけて　${co(l/a)}${X} + ${co(l/b)}${X} + ${l*L/b} = ${l*T}`,`${co(l/a+l/b)}${X} = ${mn(l*T-l*L/b)}`,`${X} = ${x}`),
    {model:{a,b,x,L},blanks:['答え']})}return null});

/* ===== 比例・反比例の利用 ===== */
/* 影の長さ（標準） */
addVariants('t1_propg','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const [h1,s1]=pick([[120,90],[150,100],[100,150],[80,120],[160,120],[60,90],[150,60],[120,150],[100,80],[90,60]]);const g=gcd(h1,s1),kn=s1/g,kd=h1/g;const H=R(3,15);const S10=H*kn*10/kd;if(!Number.isInteger(S10))continue;const S=S10/10;
   const w=pick(['木','電柱','旗のポール']);
   return P(`晴れた日の同じ時刻に、地面に垂直に立てた長さ ${h1}cm の棒の影の長さを測ると、${s1}cm でした。同じ時刻には、地面に垂直に立っているものの高さを ${X}、影の長さを ${Y} とすると、${Y} は ${X} に比例します。<br>(1) ${X}、${Y} の単位を cm として、${Y} を ${X} の式で表しなさい。<br>(2) 同じ時刻に、${w}の影の長さを測ると ${S}m でした。${w}の高さは何mですか。`,
    `(1) ${Y} = ${fr(kn,kd)}${X}　(2) ${H}m`,
    eqLines(`(1) ${Y} = <i>a</i>${X} に ${X} = ${h1}、${Y} = ${s1} を代入して　${s1} = ${h1}<i>a</i>　　<i>a</i> = ${fr(kn,kd)}`,`(2) 高さと影の長さの比は同じ単位なら変わらないので、m のまま考えてよい`,`${S} = ${fr(kn,kd)}${X}　より　${X} = ${S} × ${fr(kd,kn)} = ${H}`),
    {model:{h1,s1,H},blanks:['(1)','(2)']})}return null});

/* ===== 基本の作図 ===== */
/* 45°・30°の角の作図（標準） */
addVariants('t1_plane','construct',
 d=>{if(d!==1)return null;
  const th=pick([45,30]);const rot=R(-12,12);const u=vrot(V(1,0),rot);const O=V(0,0);const Xp=vmul(u,36);const f=new Fig(),g=new Fig();const r=13;const dir=a=>vrot(u,-a);
  for(const F of [f,g]){if(th===45){F.seg(vmul(u,-30),vmul(u,40),{w:0.45});F.text(vadd(vmul(u,40),V(2.6,-1)),'ℓ',{size:3.6,italic:1})}else F.seg(O,vmul(u,40),{w:0.45});F.dot(O);F.text(vadd(O,vmul(dir(-90),3.6)),'O',{size:3.3});F.dot(Xp);F.text(vadd(Xp,vmul(dir(-90),3.6)),'X',{size:3.3});F.pts.push(vmul(dir(90),30),vmul(dir(th),42))}
  let ex;
  if(th===45){const A=vmul(u,r),B=vmul(u,-r);g.arcP(O,r,rot-200,rot+20,{w:0.3,col:'#555',nob:1});const r2=r*1.5;const Z=circX(A,r2,B,r2).sort((p,q)=>vdot(q,dir(90))-vdot(p,dir(90)))[0];arcAround(g,A,r2,Z,10);arcAround(g,B,r2,Z,10);g.seg(O,vmul(dir(90),30),{w:0.45});
   const C=vmul(dir(90),r);const r3=r*0.9;const W=circX(A,r3,C,r3).sort((p,q)=>vdist(q,O)-vdist(p,O))[0];arcAround(g,A,r3,W,12);arcAround(g,C,r3,W,12);const Pp=vmul(vunit(W),40);g.seg(O,Pp,{w:0.45});g.text(vadd(Pp,vmul(vunit(Pp),3.4)),'P',{size:3.3});
   ex=eqLines('点Oを通り、ℓに垂直な直線をひく（Oを中心とする円とℓの2つの交点を、それぞれ中心として等しい半径の円をかき、その交点とOを通る直線をひく）','できた90°の角の二等分線をひく。その半直線をOPとすると　∠POX = 90° ÷ 2 = 45°')}
  else{const A=vmul(u,r);const C=vmul(dir(60),r);g.arcP(O,r,rot-75,rot+8,{w:0.3,col:'#555',nob:1});arcAround(g,A,r,C,12);g.seg(O,vmul(dir(60),30),{w:0.3,dash:'1.2 1'});
   const r3=r*0.85;const W=circX(A,r3,C,r3).sort((p,q)=>vdist(q,O)-vdist(p,O))[0];arcAround(g,A,r3,W,12);arcAround(g,C,r3,W,12);const Pp=vmul(vunit(W),40);g.seg(O,Pp,{w:0.45});g.text(vadd(Pp,vmul(vunit(Pp),3.4)),'P',{size:3.3});
   ex=eqLines('Oを中心とする円と半直線OXの交点をAとし、Aを中心として同じ半径の円をかいて、はじめの円との交点をCとする（△OACは正三角形なので　∠COX = 60°）','∠COXの二等分線をひく。その半直線をOPとすると　∠POX = 60° ÷ 2 = 30°')}
  return P(th===45?`右の図の直線ℓ上の点Oを頂点として、∠POX = 45° となる半直線OPを作図しなさい。ただし、点Pは直線ℓの上側にとるものとします。`:`右の図の半直線OXについて、∠POX = 30° となる半直線OPを作図しなさい。ただし、点Pは半直線OXの上側にとるものとします。`,
   '右の図',ex,{fig:f.svg({pad:3}),afig:g.svg({pad:3}),draw:1,model:{th}})});

/* 三角形の3辺から等しい距離にある点（発展） */
addVariants('t1_plane','construct',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const A=V(R(-10,10),R(-24,-16)),B=V(R(-28,-20),R(10,16)),C=V(R(20,28),R(8,16));
   const ang=(P0,P1,P2)=>Math.acos(vdot(vunit(vsub(P1,P0)),vunit(vsub(P2,P0))))*180/Math.PI;if([ang(A,B,C),ang(B,A,C),ang(C,A,B)].some(x=>x<35||x>100))continue;
   const f=new Fig(),g=new Fig();for(const F of [f,g]){F.poly([A,B,C],{w:0.45});F.lab(A,'A',[B,C],3.4);F.lab(B,'B',[A,C],3.4);F.lab(C,'C',[A,B],3.4)}
   const eB=bisFig(g,B,C,A,10,vdist(B,C)*0.85),eC=bisFig(g,C,A,B,10,vdist(B,C)*0.85);const I=vint(B,eB,C,eC);g.dot(I);const BC=vsub(C,B);g.text(vadd(I,vmul(vunit(vsub(A,I)),3.8)),'P',{size:3.3});
   return P('右の図の△ABCで、3つの辺AB、BC、CAから等しい距離にある点Pを作図しなさい。','右の図',
    eqLines('角の二等分線上の点は、その角をつくる2辺から等しい距離にある','∠Bの二等分線上の点は辺BA、BCから、∠Cの二等分線上の点は辺CA、CBから等しい距離にある','∠Bの二等分線と∠Cの二等分線の交点をPとすると、Pは3辺から等しい距離にある'),
    {fig:f.svg({pad:3}),afig:g.svg({pad:3}),draw:1})}return null});

/* ===== 空間図形 ===== */
/* 底面が直角三角形の三角柱と三角錐の体積（基礎） */
addVariants('t1_solid','volume',
 d=>{if(d!==0)return null;
  for(let t=0;t<100;t++){const a=R(2,9),b=R(2,9),h=R(3,12);if(a===b||(a*b*h)%6)continue;const B=a*b/2;
   return P(`底面が、直角をはさむ2辺の長さが ${a}cm と ${b}cm の直角三角形で、高さが ${h}cm の三角柱があります。<br>(1) この三角柱の体積を求めなさい。<br>(2) この三角柱と底面も高さも同じ三角錐の体積を求めなさい。`,
    `(1) ${B*h}cm³　(2) ${B*h/3}cm³`,
    eqLines(`(1) 底面積は　${a} × ${b} × ${fr(1,2)} = ${nice(B)}（cm²）`,`体積は　${nice(B)} × ${h} = ${B*h}（cm³）`,`(2) ${fr(1,3)} × ${nice(B)} × ${h} = ${B*h/3}（cm³）`),
    {model:{a,b,h},blanks:['(1)','(2)']})}return null});

/* 立方体の中の四角錐（標準） */
addVariants('t1_solid','volume',
 d=>{if(d!==1)return null;
  const a=pick([3,6,9,12]);const C=a*a*a;
  return P(`1辺が ${a}cm の立方体ABCD-EFGHがあります。面EFGHを底面とし、面ABCDの対角線の交点Oを頂点とする四角錐O-EFGHをつくります。<br>(1) 四角錐O-EFGHの体積を求めなさい。<br>(2) 四角錐O-EFGHの体積は、立方体の体積の何分の1ですか。<br>(3) 立方体から四角錐O-EFGHを取り除いた残りの立体の体積を求めなさい。`,
   `(1) ${C/3}cm³　(2) ${fr(1,3)}　(3) ${2*C/3}cm³`,
   eqLines(`(1) 底面は1辺 ${a}cm の正方形、高さは立方体の1辺と同じ ${a}cm`,`${fr(1,3)} × ${a} × ${a} × ${a} = ${C/3}（cm³）`,`(2) 立方体の体積は ${a}³ = ${C}（cm³）で、底面積も高さも等しいので、四角錐は立方体の ${fr(1,3)}`,`(3) ${C} − ${C/3} = ${2*C/3}（cm³）`),
   {model:{a},blanks:['(1)','(2)','(3)']})});

/* 容器の容積と L・mL（標準） */
addVariants('t1_solid','volume',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const a=pick([20,25,30,40,50]),b=pick([10,15,20,24,30]),c=pick([10,12,15,20,25,30]),h=R(2,c/2|0)*2;if(h>=c)continue;const Vc=a*b*c,Vw=a*b*h;
   return P(`内のりが、縦 ${b}cm、横 ${a}cm、深さ ${c}cm の直方体の形をした水そうがあります。<br>(1) この水そうの容積は何cm³ですか。また、それは何Lですか。<br>(2) この水そうに、深さ ${h}cm まで水を入れました。入れた水は何mLですか。また、それは何Lですか。`,
    `(1) ${yen(Vc)}cm³、${Vc/1000}L　(2) ${yen(Vw)}mL、${Vw/1000}L`,
    eqLines(`(1) ${b} × ${a} × ${c} = ${Vc}（cm³）`,`1L = 1000cm³ なので　${Vc} ÷ 1000 = ${Vc/1000}（L）`,`(2) ${b} × ${a} × ${h} = ${Vw}（cm³）`,`1mL = 1cm³ なので ${Vw}mL、1L = 1000mL なので　${Vw} ÷ 1000 = ${Vw/1000}（L）`),
    {model:{a,b,c,h},blanks:['(1)','(2)']})}return null});

/* 円柱の容器に円錐のおもりを沈める（発展） */
addVariants('t1_solid','volume',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const up=pick([1,1.5,2,2.5,3]),Rr=R(4,10),r=R(2,Rr-1);const k=3*up*Rr*Rr/(r*r);if(!Number.isInteger(k)||k<4||k>18)continue;const h=R(Math.ceil(k-up),k-1);const H=h+up;
   return P(`底面の半径が ${Rr}cm の円柱の形をした容器に、深さ ${h}cm まで水が入っています。この容器の底に、底面の半径が ${r}cm、高さが ${k}cm の円錐の形をしたおもりを、底面を下にして置いたところ、おもりは完全に水の中に沈みました。（円周率はπ）<br>(1) おもりの体積を求めなさい。<br>(2) 水面の高さは、容器の底から何cmになりましたか。ただし、水はこぼれないものとします。`,
    `(1) ${r*r*k/3}πcm³　(2) ${nice(H)}cm`,
    eqLines(`(1) ${fr(1,3)} × π × ${r}² × ${k} = ${r*r*k/3}π（cm³）`,`(2) 水面が上がった分の体積は、おもりの体積と等しい`,`水面が ${X} cm 上がったとすると　π × ${Rr}² × ${X} = ${r*r*k/3}π`,`${Rr*Rr}${X} = ${r*r*k/3}　　${X} = ${r*r*k/3} × ${fr(1,Rr*Rr)} = ${nice(up)}`,`${h} + ${nice(up)} = ${nice(H)}（cm）で、おもりの高さ ${k}cm 以上なので、おもりは沈んでいる`),
    {model:{Rr,r,k,h},blanks:['(1)','(2)']})}return null});

/* 直方体を切ったときの表面積の増加（標準） */
addVariants('t1_solid','surface',
 d=>{if(d!==1)return null;
  for(let t=0;t<100;t++){const a=R(3,10),b=R(3,10),c=R(4,15),n=R(1,3);if(a===b)continue;const S=2*(a*b+b*c+c*a),inc=2*n*a*b;
   return P(`縦 ${b}cm、横 ${a}cm、高さ ${c}cm の直方体を、底面に平行な平面で ${n}回切って、${n+1}個の直方体に分けました。<br>(1) もとの直方体の表面積を求めなさい。<br>(2) 分けた${n+1}個の直方体の表面積の合計は、もとの直方体の表面積より何cm² 増えますか。<br>(3) 分けた${n+1}個の直方体の表面積の合計を求めなさい。`,
    `(1) ${S}cm²　(2) ${inc}cm²　(3) ${S+inc}cm²`,
    eqLines(`(1) (${b} × ${a} + ${a} × ${c} + ${c} × ${b}) × 2 = ${S}（cm²）`,`(2) 1回切るごとに、縦 ${b}cm、横 ${a}cm の長方形の切り口が2つずつできる`,`${b} × ${a} × 2 × ${n} = ${inc}（cm²）`,`(3) ${S} + ${inc} = ${S+inc}（cm²）`),
    {model:{a,b,c,n},blanks:['(1)','(2)','(3)']})}return null});

/* 円錐の展開図のおうぎ形の弧の長さと面積（標準） */
addVariants('t1_solid','surface',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const l=R(5,18),r=R(2,l-1);if((360*r)%l)continue;const th=360*r/l;
   return P(`母線の長さが ${l}cm、底面の半径が ${r}cm の円錐があります。この円錐の展開図で、側面になるおうぎ形について、次の問いに答えなさい。（円周率はπ）<br>(1) おうぎ形の弧の長さを求めなさい。<br>(2) おうぎ形の中心角を求めなさい。<br>(3) おうぎ形の面積を求めなさい。`,
    `(1) ${2*r}πcm　(2) ${th}°　(3) ${r*l}πcm²`,
    eqLines(`(1) おうぎ形の弧の長さは、底面の円周の長さと等しいので　2π × ${r} = ${2*r}π（cm）`,`(2) 半径 ${l}cm の円の周は ${2*l}π cm なので、中心角は　360° × ${FR(`${2*r}π`,`${2*l}π`)} = ${th}°`,`(3) π × ${l}² × ${fr(th,360)} = ${r*l}π（cm²）`),
    {model:{l,r},blanks:['(1)','(2)','(3)']})}return null});

/* 立方体の展開図 */
const NETS=(()=>{const L=[];for(const [a,b] of [[0,0],[0,1],[0,2],[0,3],[1,1],[1,2]])L.push([[a,0],[0,1],[1,1],[2,1],[3,1],[b,2]]);for(const b of [1,2,3])L.push([[0,0],[1,0],[1,1],[2,1],[3,1],[b,2]]);L.push([[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]]);L.push([[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]]);return L})();
const v3=(a,b,c)=>[a,b,c],a3=(p,q)=>p.map((x,i)=>x+q[i]),neg3=p=>p.map(x=>-x),sc3=(p,k)=>p.map(x=>x*k);
function foldNet(){let cells=pick(NETS).map(c=>c.slice());const tr=R(0,7);cells=cells.map(([x,y])=>{let p=[x,y];if(tr&4)p=[-p[0],p[1]];for(let i=0;i<(tr&3);i++)p=[-p[1],p[0]];return p});
 const mx=Math.min(...cells.map(c=>c[0])),my=Math.min(...cells.map(c=>c[1]));cells=cells.map(([x,y])=>[x-mx,y-my]);
 const key=c=>c[0]+','+c[1];const st={};st[key(cells[0])]={O:v3(0,0,0),eu:v3(1,0,0),ev:v3(0,1,0),n:v3(0,0,1)};const q=[cells[0]];
 while(q.length){const c=q.shift(),s=st[key(c)];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nb=[c[0]+dx,c[1]+dy];if(!cells.some(z=>z[0]===nb[0]&&z[1]===nb[1])||st[key(nb)])continue;let t;
   if(dx===1)t={O:a3(s.O,s.eu),eu:s.n,ev:s.ev,n:neg3(s.eu)};else if(dx===-1)t={O:a3(s.O,s.n),eu:neg3(s.n),ev:s.ev,n:s.eu};else if(dy===1)t={O:a3(s.O,s.ev),eu:s.eu,ev:s.n,n:neg3(s.ev)};else t={O:a3(s.O,s.n),eu:s.eu,ev:neg3(s.n),n:s.ev};st[key(nb)]=t;q.push(nb)}}
 const P3={};for(const c of cells){const s=st[key(c)];for(const [i,j] of [[0,0],[1,0],[0,1],[1,1]]){const p=a3(a3(s.O,sc3(s.eu,i)),sc3(s.ev,j));P3[(c[0]+i)+','+(c[1]+j)]=p.join(',')}}
 const pts=Object.keys(P3).map(k=>k.split(',').map(Number)).sort((p,q)=>p[1]-q[1]||p[0]-q[0]);
 const fid=c=>{const s=st[key(c)];return s.n.join(',')+'|'+(s.n.some(x=>x<0)?1:0)};
 return {cells,pts,P3,st,key,nrm:c=>st[key(c)].n}}
function netFig(N,o={}){const s=11,f=new Fig();for(const [x,y] of N.cells)f.poly([V(x*s,y*s),V((x+1)*s,y*s),V((x+1)*s,(y+1)*s),V(x*s,(y+1)*s)],{w:0.45});
 if(o.faces)N.cells.forEach((c,i)=>f.text(V((c[0]+0.5)*s,(c[1]+0.5)*s),o.faces[i],{size:3.6}));
 if(o.labels)N.pts.forEach((p,i)=>{const inc=N.cells.filter(c=>p[0]-c[0]>=0&&p[0]-c[0]<=1&&p[1]-c[1]>=0&&p[1]-c[1]<=1);const cx=sum(inc.map(c=>c[0]+0.5))/inc.length,cy=sum(inc.map(c=>c[1]+0.5))/inc.length;let dv=vunit(V(p[0]-cx,p[1]-cy));if(inc.length===2)dv=vunit(V(Math.round(dv.x*2)/2,Math.round(dv.y*2)/2));f.text(vadd(V(p[0]*s,p[1]*s),vmul(dv,inc.length===2?2.6:2.9)),o.labels[i],{size:3.2})});
 return f.svg({pad:2.5})}
const LET='ABCDEFGHIJKLMN';
/* 展開図を組み立てたときに重なる点・辺（標準） */
addVariants('t1_solid','position',
 d=>{if(d!==1)return null;
  for(let t=0;t<50;t++){const N=foldNet();const nm={};N.pts.forEach((p,i)=>nm[p.join(',')]=LET[i]);const img=k=>N.P3[k];
   const cand=N.pts.map(p=>p.join(',')).filter(k=>N.pts.some(q=>q.join(',')!==k&&img(q.join(','))===img(k)));if(!cand.length)continue;const k0=pick(cand);const same=N.pts.map(p=>p.join(',')).filter(k=>k!==k0&&img(k)===img(k0)).map(k=>nm[k]).sort();
   /* 境界の辺 */const edges=[];for(const [x,y] of N.cells){for(const [p,q,nb] of [[[x,y],[x+1,y],[x,y-1]],[[x,y+1],[x+1,y+1],[x,y+1]],[[x,y],[x,y+1],[x-1,y]],[[x+1,y],[x+1,y+1],[x+1,y]]]){if(N.cells.some(c=>c[0]===nb[0]&&c[1]===nb[1]))continue;edges.push([p.join(','),q.join(',')])}}
   const e0=pick(edges);const mate=edges.find(e=>e!==e0&&((img(e[0])===img(e0[0])&&img(e[1])===img(e0[1]))||(img(e[0])===img(e0[1])&&img(e[1])===img(e0[0]))));if(!mate)continue;
   const m2=img(mate[0])===img(e0[0])?mate:[mate[1],mate[0]];if(nm[e0[0]]+nm[e0[1]]===nm[m2[0]]+nm[m2[1]])continue;
   return P(`右の図は立方体の展開図です。これを組み立てて立方体をつくります。<br>(1) 点${nm[k0]}と重なる点をすべて答えなさい。<br>(2) 辺${nm[e0[0]]}${nm[e0[1]]}と重なる辺を答えなさい。`,
    `(1) 点${same.join('、点')}　(2) 辺${nm[m2[0]]}${nm[m2[1]]}`,
    eqLines(`組み立てるとき、となり合う面は、折り目の辺を軸にして直角に折れる`,`(1) 1つの頂点には3つの面が集まるので、点${nm[k0]}をふくむ面のまわりを順に折っていくと、点${same.join('、点')}が点${nm[k0]}と重なる`,`(2) 点${nm[e0[0]]}は点${nm[m2[0]]}と、点${nm[e0[1]]}は点${nm[m2[1]]}と重なるので、辺${nm[e0[0]]}${nm[e0[1]]}は辺${nm[m2[0]]}${nm[m2[1]]}と重なる`),
    {fig:netFig(N,{labels:LET}),model:{cells:N.cells,k0,e0},blanks:['(1)','(2)']})}return null});
/* 展開図で平行になる面の組（発展） */
addVariants('t1_solid','position',
 d=>{if(d!==2)return null;
  const N=foldNet();const F=['ア','イ','ウ','エ','オ','カ'];const nv=N.cells.map(c=>N.nrm(c).join(','));const pairs=[];
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(N.nrm(N.cells[i]).every((x,k)=>x===-N.nrm(N.cells[j])[k]))pairs.push([i,j]);if(pairs.length!==3)return null;
  const i0=R(0,5);const pr=pairs.find(p=>p.includes(i0));const o=pr[0]===i0?pr[1]:pr[0];const perp=[0,1,2,3,4,5].filter(k=>k!==i0&&k!==o).map(k=>F[k]);
  return P(`右の図は立方体の展開図です。これを組み立てて立方体をつくります。<br>(1) 面${F[i0]}と平行になる面を答えなさい。<br>(2) 面${F[i0]}と垂直になる面をすべて答えなさい。<br>(3) 平行になる面の組を、(1)の組のほかに2組答えなさい。`,
   `(1) 面${F[o]}　(2) 面${perp.join('、面')}　(3) ${pairs.filter(p=>p!==pr).map(p=>`面${F[p[0]]}と面${F[p[1]]}`).join('、')}`,
   eqLines(`立方体で平行になる面は、展開図では、1つの面をあいだにはさんで、一直線に並ぶ2つの面などになる（となり合う面は平行にならない）`,`組み立てたとき、平行になる面の組は　${pairs.map(p=>`面${F[p[0]]}と面${F[p[1]]}`).join('、')}`,`(2) 面${F[i0]}と平行な面${F[o]}以外の4つの面は、面${F[i0]}と垂直になる`),
   {fig:netFig(N,{faces:F}),model:{cells:N.cells,i0},blanks:['(1)','(2)','(3)']})});

/* 円柱と円錐を組み合わせた回転体（発展） */
addVariants('t1_solid','rotate',
 d=>{if(d!==2)return null;
  const [r,k,l]=pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[9,12,15],[12,9,15]]);const h=R(2,10);
  const sc=Math.min(4,30/(h+k),22/r);const f=new Fig();const A=V(0,0),B=V(r*sc,0),C=V(r*sc,-h*sc),D=V(0,-(h+k)*sc);
  f.poly([A,B,C,D],{w:0.45});f.seg(C,V(0,-h*sc),{w:0.3,dash:'1.2 1'});f.seg(V(0,4),V(0,-(h+k)*sc-5),{w:0.4,dash:'3 1 0.6 1'});f.text(V(-3.2,-(h+k)*sc-4),'ℓ',{size:3.4,italic:1});
  f.text(V(r*sc/2,3.8),r+'cm',{size:3.2});f.side(B,C,h+'cm',A,4.6);f.side(C,D,l+'cm',A,4.2);f.text(V(-1.8,-(h+k/2)*sc),k+'cm',{size:3.2,anchor:'end'});
  const Vv=r*r*h+r*r*k/3,S=r*r+2*r*h+r*l;
  return P(`右の図の図形を、直線ℓを軸として1回転させてできる立体について、次の問いに答えなさい。（円周率はπ）<br>(1) 体積を求めなさい。<br>(2) 表面積を求めなさい。`,
   `(1) ${Vv}πcm³　(2) ${S}πcm²`,
   eqLines(`できる立体は、底面の半径 ${r}cm・高さ ${h}cm の円柱の上に、底面の半径 ${r}cm・高さ ${k}cm・母線 ${l}cm の円錐をのせた形`,`(1) π × ${r}² × ${h} + ${fr(1,3)} × π × ${r}² × ${k} = ${r*r*h}π + ${r*r*k/3}π = ${Vv}π（cm³）`,`(2) 底面は　π × ${r}² = ${r*r}π`,`円柱の側面は　${h} × 2π × ${r} = ${2*r*h}π`,`円錐の側面は　π × ${l}² × ${FR(`2π × ${r}`,`2π × ${l}`)} = ${r*l}π`,`合わせて　${r*r}π + ${2*r*h}π + ${r*l}π = ${S}π（cm²）`),
   {fig:f.svg(),model:{r,k,l,h},blanks:['(1)','(2)']})});

/* ===== データの活用 ===== */
/* 最頻値が条件になる x の値（標準） */
addVariants('t1_data','rep',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const vals=shuffle(range(1,10)).slice(0,7);const [m,m2,...o]=vals;const known=shuffle([m,m,m2,m2,...o]);const all=[...known,m].sort((p,q)=>p-q);const S=sum(all);const med=(all[4]+all[5])/2;
   return P(`次のデータは、10人の生徒の10点満点の小テストの得点です。このうち1人の得点は ${X} 点で、まだわかっていません。<br><span class="kt-data">${known.join('、')}、${X}</span>（点）<br>このデータの最頻値はただ1つで、${m}点でした。<br>(1) ${X} の値を求めなさい。<br>(2) 中央値を求めなさい。<br>(3) 平均値を求めなさい。`,
    `(1) ${X} = ${m}　(2) ${nice(med)}点　(3) ${nice(S/10)}点`,
    eqLines(`(1) ${X} 以外の9人では、${Math.min(m,m2)}点と${Math.max(m,m2)}点がどちらも2人ずつでいちばん多い`,`最頻値が ${m}点だけになるのは、${m}点が3人になるときなので　${X} = ${m}`,`(2) 小さい順に並べると　${all.join('、')}`,`5番目と6番目の平均で　(${all[4]} + ${all[5]}) ÷ 2 = ${nice(med)}（点）`,`(3) ${S} ÷ 10 = ${nice(S/10)}（点）`),
    {model:{known,m},blanks:['(1)','(2)','(3)']})}return null});

/* 度数分布表から中央値の階級と累積相対度数（標準） */
addVariants('t1_data','table',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const T=pick([20,25,50]);const k=6;const fq=Array.from({length:k},(_,i)=>R(0,3)+(i>0&&i<k-1?R(1,T/5|0):0));if(sum(fq)!==T)continue;
   const cum=fq.map((_,i)=>sum(fq.slice(0,i+1)));const lo=T%2?(T+1)/2:T/2,hi=T%2?(T+1)/2:T/2+1;const i1=cum.findIndex(c=>c>=lo),i2=cum.findIndex(c=>c>=hi);if(i1!==i2)continue;
   const [st,w,u,what]=pick([[10,5,'m','ハンドボール投げの記録'],[0,10,'分','通学時間'],[20,5,'回','上体起こしの回数'],[140,5,'cm','身長']]);
   const rows=fq.map((v,i)=>[`${st+w*i} 以上 ${st+w*(i+1)} 未満`,v]);rows.push(['計',T]);const cr=cum[i1]/T;
   return P(`右の表は、ある中学校の生徒${T}人の${what}を度数分布表にまとめたものです。<br>(1) 中央値がふくまれる階級を答えなさい。<br>(2) (1)の階級の累積相対度数を求めなさい。`,
    `(1) ${st+w*i1}${u}以上${st+w*(i1+1)}${u}未満　(2) ${nice(cr)}`,
    eqLines(T%2?`(1) 中央値は、小さい方から ${lo}番目の値`:`(1) 中央値は、小さい方から ${lo}番目と ${hi}番目の値の平均`,`累積度数は　${cum.join('、')}（人）なので、${T%2?`${lo}番目`:`${lo}番目と ${hi}番目`}は ${st+w*i1}${u}以上${st+w*(i1+1)}${u}未満の階級にある`,`(2) この階級までの累積度数は ${cum[i1]}人なので　${cum[i1]} ÷ ${T} = ${nice(cr)}`),
    {fig:freqTable(rows,[`${what.replace(/の記録|の回数/,'')}(${u})`,'度数(人)']),model:{fq,st,w},blanks:['(1)','(2)']})}return null});

/* 2つの度数折れ線の比較（標準） */
function polyFig(st,w,fa,fb,unit){const f=new Fig();const bw=7,hu=2.6;const k=fa.length,n=k+2;const mx=Math.max(...fa,...fb);const top=Math.ceil(mx/2)*2;
 for(let y=0;y<=top;y+=2){f.seg(V(0,-y*hu),V(n*bw,-y*hu),{w:0.15,col:'#999',nob:1});f.text(V(-1.5,-y*hu),String(y),{size:2.8,anchor:'end'})}
 f.seg(V(0,0),V(n*bw+2,0),{w:0.4});f.seg(V(0,0),V(0,-top*hu-2),{w:0.4});for(let i=0;i<=n;i++)f.text(V(i*bw,3),String(st-w+w*i),{size:2.7});f.text(V(n*bw+2,6.5),'('+unit+')',{size:2.8,anchor:'end'});f.text(V(-1,-top*hu-4.5),'(人)',{size:2.8});
 const pts=fq=>[0,...fq,0].map((v,i)=>V((i+0.5)*bw,-v*hu));f.poly(pts(fa),{open:1,w:0.5});pts(fa).forEach(p=>f.dot(p,{r:0.6}));f.poly(pts(fb),{open:1,w:0.5,dash:'1.6 1'});
 const lx=n*bw+5,ly=-top*hu;f.seg(V(lx,ly),V(lx+7,ly),{w:0.5});f.text(V(lx+8.5,ly),'A組',{size:3,anchor:'start'});f.seg(V(lx,ly+5),V(lx+7,ly+5),{w:0.5,dash:'1.6 1'});f.text(V(lx+8.5,ly+5),'B組',{size:3,anchor:'start'});
 f.pts.push(V(-6,-top*hu-6),V(n*bw+4,8));return f.svg()}
addVariants('t1_data','hist',
 d=>{if(d!==1)return null;
  for(let t=0;t<800;t++){const k=6;const mk=()=>Array.from({length:k},(_,i)=>R(0,2)+(i>0&&i<k-1?R(1,6):0));const fa=mk(),fb=mk();const TA=sum(fa),TB=sum(fb);if(TA===TB||TA<18||TB<18||TA>34||TB>34)continue;
   const ma=Math.max(...fa);if(fa.filter(v=>v===ma).length>1)continue;const mi=fa.indexOf(ma);
   const cb=fb.map((_,i)=>sum(fb.slice(0,i+1)));const lo=TB%2?(TB+1)/2:TB/2,hi=TB%2?(TB+1)/2:TB/2+1;const j1=cb.findIndex(c=>c>=lo),j2=cb.findIndex(c=>c>=hi);if(j1!==j2)continue;
   const j=R(2,k-2);const oa=sum(fa.slice(j)),ob=sum(fb.slice(j));if(Math.abs(oa/TA-ob/TB)<0.06)continue;const big=oa/TA>ob/TB?'A組':'B組';
   const [st,w,u,what]=pick([[10,5,'m','ハンドボール投げの記録'],[10,10,'分','1日の読書時間'],[20,5,'回','上体起こしの回数']]);
   return P(`右の図は、A組${TA}人とB組${TB}人の${what}を、度数折れ線に表したものです。<br>(1) A組の最頻値を求めなさい。<br>(2) B組で、中央値がふくまれる階級を答えなさい。<br>(3) ${what.replace(/の記録|の回数/,'')}が${st+w*j}${u}以上の人の割合が大きいのは、A組とB組のどちらですか。`,
    `(1) ${st+w*mi+w/2}${u}　(2) ${st+w*j1}${u}以上${st+w*(j1+1)}${u}未満　(3) ${big}`,
    eqLines(`(1) A組で度数がいちばん多い階級は ${st+w*mi}${u}以上${st+w*(mi+1)}${u}未満なので、その階級値 (${st+w*mi} + ${st+w*(mi+1)}) ÷ 2 = ${st+w*mi+w/2}（${u}）`,`(2) B組は${TB}人なので、中央値は小さい方から ${TB%2?`${lo}番目の値`:`${lo}番目と ${hi}番目の値の平均`}`,`B組の度数を小さい方からたしていくと　${cb.slice(0,j1+1).join('、')}（人）`,`${TB%2?`${lo}番目`:`${lo}番目と ${hi}番目`}がふくまれるのは ${st+w*j1}${u}以上${st+w*(j1+1)}${u}未満の階級`,`(3) 人数がちがうので、割合（相対度数）で比べる`,`A組　${oa} ÷ ${TA} = ${dec(oa/TA,3)}…　　B組　${ob} ÷ ${TB} = ${dec(ob/TB,3)}…`,`${big}の方が大きい`),
    {fig:polyFig(st,w,fa,fb,u),model:{fa,fb,j},blanks:['(1)','(2)','(3)']})}return null});

/* 2つの実験結果を合わせたときの相対度数（標準） */
addVariants('t1_data','relfreq',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const [n1,n2]=pick([[100,400],[400,100],[250,250],[500,500],[200,800],[800,200],[200,300],[300,200],[400,600],[600,400]]);const pr=R(30,70)/100;const k1=Math.round(n1*(pr+R(-6,6)/100)),k2=Math.round(n2*(pr+R(-4,4)/100));
   const N=n1+n2,K=k1+k2;if((K*1000)%N||(k1*1000)%n1||(k2*1000)%n2||k1*n2===k2*n1)continue;const M=pick([1000,2000,5000]);
   return P(`ペットボトルのキャップを投げて、表向きになる回数を調べました。Aさんは ${n1}回投げて ${k1}回、Bさんは ${n2}回投げて ${k2}回、表向きになりました。<br>(1) Aさん、Bさんの結果で、表向きになった相対度数をそれぞれ求めなさい。<br>(2) 2人の結果を合わせたときの、表向きになった相対度数を求めなさい。<br>(3) (2)の相対度数を表向きになる確率と考えると、このキャップを ${yen(M)}回投げたとき、表向きになるのはおよそ何回と考えられますか。`,
    `(1) Aさん ${k1/n1}、Bさん ${k2/n2}　(2) ${K/N}　(3) およそ${K*M/N}回`,
    eqLines(`(1) Aさん　${k1} ÷ ${n1} = ${k1/n1}　　Bさん　${k2} ÷ ${n2} = ${k2/n2}`,`(2) 合わせると ${n1} + ${n2} = ${N}（回）投げて ${k1} + ${k2} = ${K}（回）表向きなので　${K} ÷ ${N} = ${K/N}`,`（2つの相対度数の平均ではなく、回数を合わせて計算する）`,`(3) ${M} × ${K/N} = ${K*M/N}（回）`),
    {model:{n1,n2,k1,k2},blanks:['(1)','(2)','(3)']})}return null});

/* ===== 連立方程式の文章題 ===== */
/* 途中で休けいをはさむ2つの速さ（発展） */
addVariants('t2_simword','speed',
 d=>{if(d!==2)return null;
  for(let t=0;t<800;t++){const a=pick([3,4,5,6]),b=pick([2,3,4,5]);if(a===b)continue;const x=a*R(1,4)*(R(0,1)?1:0.5),y=b*R(1,4)*(R(0,1)?1:0.5);if(!Number.isInteger(x)||!Number.isInteger(y))continue;const H=x/a+y/b;if(!Number.isInteger(H))continue;const r=pick([10,15,20,30,40]);const L=x+y;const l=lcm(a,b);
   return P(`A地点からB地点を通ってC地点まで、全体で ${L}km の道のりを歩きました。A地点からB地点までは時速 ${a}km、B地点からC地点までは時速 ${b}km で歩き、B地点で ${r}分休けいしたところ、全体で ${H}時間${r}分かかりました。A地点からB地点までと、B地点からC地点までの道のりは、それぞれ何kmですか。`,
    `A地点からB地点まで ${x}km、B地点からC地点まで ${y}km`,
    eqLines(`A地点からB地点までを ${X} km、B地点からC地点までを ${Y} km とする`,`${X} + ${Y} = ${L}　…①`,`歩いた時間は、休けいの ${r}分を除いて ${H}時間なので　${xf(a)} + ${FR('<i>y</i>',b)} = ${H}　…②`,`②の両辺に ${l} をかけて　${co(l/a)}${X} + ${co(l/b)}${Y} = ${l*H}　…③`,`③ − ① × ${l/b}　より　${co(l/a-l/b)}${X} = ${mn(l*H-L*l/b)}　　${X} = ${x}`,`①に代入して　${Y} = ${y}`),
    {model:{a,b,x,y,r},blanks:['AB','BC']})}return null});

/* 食塩水に水を加える・水を蒸発させる（発展） */
addVariants('t2_simword','percent',
 d=>{if(d!==2)return null;
  for(let t=0;t<2000;t++){const x=R(2,12)*50,c=R(4,20);const y=x*c/100;if(!Number.isInteger(y))continue;const w=R(5,40)*10,e=R(2,x/20|0)*10;const p=100*y/(x+w),q=100*y/(x-e);if(!Number.isInteger(p)||!Number.isInteger(q)||q>40||p<1||q===p)continue;
   return P(`ある濃度の食塩水があります。この食塩水に水を ${w}g 加えると ${p}% の食塩水になります。また、はじめの食塩水から水を ${e}g 蒸発させると ${q}% の食塩水になります。はじめの食塩水の重さと濃度を求めなさい。`,
    `${x}g、${c}%`,
    eqLines(`はじめの食塩水を ${X} g、それにふくまれる食塩を ${Y} g とする`,`水を加えても蒸発させても、食塩の重さは変わらないので`,`${Y} = ${FR(p,100)}(${X} + ${w})　…①`,`${Y} = ${FR(q,100)}(${X} − ${e})　…②`,`①、②より　${FR(p,100)}(${X} + ${w}) = ${FR(q,100)}(${X} − ${e})`,`両辺に 100 をかけて　${co(p)}${X} + ${p*w} = ${co(q)}${X} − ${q*e}　　${co(p-q)}${X} = ${mn(-q*e-p*w)}　　${X} = ${x}`,`①に代入して　${Y} = ${y}`,`濃度は　${y} ÷ ${x} × 100 = ${c}（%）`),
    {model:{x,c,w,e},blanks:['重さ','濃度']})}return null});

/* ===== 一次関数 ===== */
const A_=MI('a');
/* 直線上の点のもう一方の座標（基礎） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const [an,ad]=pick([[2,1],[-2,1],[3,1],[-3,1],[1,2],[-1,2],[2,3],[-2,3],[3,2],[-3,4],[4,1],[-1,1]]);const b=R(-6,6);const p=ad*R(-4,4),xq=ad*R(-4,4);if(p===xq||!p||!xq)continue;const yp=an*p/ad+b,q=an*xq/ad+b;if(yp===q)continue;
   return P(`直線 ${LQ([an,ad],b)} 上に、2点P(${mn(p)}, <i>s</i>)、Q(<i>t</i>, ${mn(q)}) があります。<i>s</i>、<i>t</i> の値を求めなさい。`,
    `<i>s</i> = ${mn(yp)}、<i>t</i> = ${mn(xq)}`,
    eqLines(`点Pは直線上にあるので、${X} = ${mn(p)} を代入して　<i>s</i> = ${ad===1?mn(an):fr(an,ad)} × ${pn(p)}${b?(b<0?' − '+(-b):' + '+b):''} = ${mn(yp)}`,`点Qも直線上にあるので、${Y} = ${mn(q)} を代入して　${mn(q)} = ${lin([an,ad],b,'t')}`,`${lin([an,ad],0,'t')} = ${mn(q-b)}　　<i>t</i> = ${mn(q-b)} × ${fr(ad,an)} = ${mn(xq)}`),
    {model:{an,ad,b,p,xq},blanks:['s','t']})}return null});

/* 2直線の交点が x 軸上にあるとき・交点の x 座標がわかっているとき（標準） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=pick([-3,-2,-1,1,2,3]),r=R(-5,5),c=pick([-4,-3,-2,-1,1,2,3,4]),sx=R(-4,4);if(!r||!sx||a===c)continue;const b=-a*r;const k1=-c*r,k2=(a-c)*sx+b;if(k1===k2)continue;
   return P(`直線ℓ：${LQ(a,b)} と、直線m：${Y} = ${cf(c)}${X} + <i>k</i> があります。<br>(1) ℓとmの交点が ${X} 軸上にあるとき、<i>k</i> の値を求めなさい。<br>(2) ℓとmの交点の ${X} 座標が ${mn(sx)} のとき、<i>k</i> の値を求めなさい。`,
    `(1) <i>k</i> = ${mn(k1)}　(2) <i>k</i> = ${mn(k2)}`,
    eqLines(`(1) ℓと ${X} 軸の交点は、${Y} = 0 を代入して　0 = ${lin(a,b)}　　${X} = ${mn(r)}　より (${mn(r)}, 0)`,`mもこの点を通るので　0 = ${mn(c)} × ${pn(r)} + <i>k</i>　　<i>k</i> = ${mn(k1)}`,`(2) ℓの式に ${X} = ${mn(sx)} を代入して　${Y} = ${a===1?mn(sx):a===-1?'−'+pn(sx):mn(a)+' × '+pn(sx)} ${b>=0?'+ '+b:'− '+(-b)} = ${mn(a*sx+b)}`,`より交点は ${pt(sx,a*sx+b)}`,`mもこの点を通るので　${mn(a*sx+b)} = ${mn(c)} × ${pn(sx)} + <i>k</i>　　<i>k</i> = ${mn(k2)}`),
    {model:{a,b,c,sx},blanks:['(1)','(2)']})}return null});

/* 3直線が三角形をつくらないとき（発展） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const a=pick([-3,-2,-1,1,2,3]),c=pick([-3,-2,-1,1,2,3]),px=R(-4,4),py=R(-6,6),h=R(-6,6);if(a===c||!px||py===h)continue;const b=py-a*px,e=py-c*px;const kn=py-h,kd=px;const kv=kn/kd;if(kv===a||kv===c||!h)continue;
   const vs=[[a,1],[c,1],[kn,kd]].sort((u,v)=>u[0]/u[1]-v[0]/v[1]);
   return P(`3つの直線 ℓ：${LQ(a,b)}、m：${LQ(c,e)}、n：${Y} = ${A_}${X}${h<0?' − '+(-h):' + '+h} があります。この3つの直線で三角形ができないような ${A_} の値をすべて求めなさい。`,
    `${A_} = ${vs.map(v=>fr(v[0],v[1])).join('、')}`,
    eqLines(`三角形ができないのは、nがℓかmに平行になるときと、3つの直線が1点で交わるとき`,`nがℓに平行なとき　${A_} = ${mn(a)}`,`nがmに平行なとき　${A_} = ${mn(c)}`,`ℓとmの交点は、2つの式から ${Y} を消去して　${lin(a,b)} = ${lin(c,e)}`,`${co(a-c)}${X} = ${mn(e-b)}`,...(a-c===1?[]:[`${X} = ${Math.abs(a-c)===1?mn(px):pn(e-b)+' × '+(a-c<0?'('+fr(1,a-c)+')':fr(1,a-c))+' = '+mn(px)}`]),`${Y} = ${a===1?'':a===-1?'−':mn(a)+' × '}${a===1||a===-1?pn(px):pn(px)} ${b>=0?'+ '+b:'− '+(-b)} = ${mn(py)}　より交点は ${pt(px,py)}`,`nがこの点を通るとき　${mn(py)} = ${co(px)}${A_}${h<0?' − '+(-h):' + '+h}`,`${co(px)}${A_} = ${mn(py)} ${h<0?'+ '+(-h):'− '+h}`,`${co(px)}${A_} = ${mn(py-h)}`,...(px===1?[]:[`${A_} = ${px===-1?fr(kn,kd):pn(py-h)+' × '+(px<0?'('+fr(1,px)+')':fr(1,px))+' = '+fr(kn,kd)}`])),
    {model:{a,c,px,py,h},blanks:['答え']})}return null});

/* x 軸上の点Pで AP + PB を最小にする（標準） */
addVariants('t2_linf','area',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const p=R(-5,1),q=R(1,6),r=R(p+2,6),s2=R(1,6);if((q*(r-p))%(q+s2))continue;const x0=p+q*(r-p)/(q+s2);if(x0===p||x0===r)continue;const mN=-s2-q,mD=r-p;
   const f=plane([-6,7],[-7,7],3.6,{nums:false});f.dot(f.T(V(p,q))).dot(f.T(V(r,s2)));f.text(vadd(f.T(V(p,q)),V(-2.4,-2.4)),'A',{size:3.2});f.text(vadd(f.T(V(r,s2)),V(2.4,-2.4)),'B',{size:3.2});
   const cN=q*mD-mN*p;
   return P(`右の図のように、2点A${pt(p,q)}、B${pt(r,s2)} があります。${X} 軸上に点Pをとり、AP + PB がもっとも短くなるようにします。<br>(1) ${X} 軸について点Bと対称な点B′の座標を求めなさい。<br>(2) 直線AB′の式を求めなさい。<br>(3) 点Pの座標を求めなさい。`,
    `(1) B′${pt(r,-s2)}　(2) ${LQ([mN,mD],[cN,mD])}　(3) P${pt(x0,0)}`,
    eqLines(`(1) ${X} 軸について対称な点は、${Y} 座標の符号が変わるので　B′${pt(r,-s2)}`,`(2) 傾きは　${FR(`${mn(-s2)} − ${pn(q)}`,`${mn(r)} − ${pn(p)}`)} = ${fr(mN,mD)}`,`${Y} = ${lin([mN,mD],0)} + <i>b</i> に ${X} = ${mn(p)}、${Y} = ${mn(q)} を代入して`,`${mn(q)} = ${fr(mN,mD)} × ${pn(p)} + <i>b</i>`,`<i>b</i> = ${mn(q)} − ${mN*p<0?'('+fr(mN*p,mD)+')':fr(mN*p,mD)} = ${fr(cN,mD)}`,`(3) PB = PB′ なので AP + PB = AP + PB′。これがもっとも短くなるのは、A、P、B′が一直線上にあるとき`,`直線AB′の式に ${Y} = 0 を代入して　${X} = ${mn(x0)}`),
    {fig:f.svg(),model:{p,q,r,s2},blanks:['(1)','(2)','(3)']})}return null});

/* 頂点を通り、台形の面積を2等分する直線（発展） */
addVariants('t2_linf','area',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=R(4,8),b=R(1,a-1),h=R(2,6);const S=(a+b)*h/2;const px=(a+b)/2;
   const f=plane([-1,9],[-1,7],4,{nums:false});const T=f.T;const O=T(V(0,0)),A=T(V(a,0)),B=T(V(b,h)),C=T(V(0,h));f.poly([O,A,B,C],{w:0.5});for(const [p0,nm,dv] of [[A,'A',V(1.6,2.8)],[B,'B',V(1.6,-2.4)],[C,'C',V(-2.6,-2.4)]]){f.dot(p0);f.text(vadd(p0,dv),nm,{size:3.2})}
   return P(`右の図のように、4点O(0, 0)、A(${a}, 0)、B(${b}, ${h})、C(0, ${h}) を頂点とする台形OABCがあります。点Cを通り、台形OABCの面積を2等分する直線と、辺OAとの交点をPとします。座標の1目もりを1cmとします。<br>(1) 台形OABCの面積を求めなさい。<br>(2) 点Pの座標を求めなさい。<br>(3) 直線CPの式を求めなさい。`,
    `(1) ${nice(S)}cm²　(2) P(${fr(a+b,2)}, 0)　(3) ${LQ([-2*h,a+b],h)}`,
    eqLines(`(1) (${b} + ${a}) × ${h} × ${fr(1,2)} = ${nice(S)}（cm²）`,`(2) △COPの面積が台形の半分の ${fr((a+b)*h,4)}cm² になればよい`,`P(<i>p</i>, 0) とすると　<i>p</i> × ${h} × ${fr(1,2)} = ${fr((a+b)*h,4)}　　${lin([h,2],0,'p')} = ${fr((a+b)*h,4)}${h===2?'':`　　<i>p</i> = ${fr((a+b)*h,4)} × ${fr(2,h)} = ${fr(a+b,2)}`}`,`${fr(a+b,2)} ≦ ${a} なので、Pは辺OA上にある`,`(3) 切片は ${h}、傾きは　${FR(`0 − ${h}`,`${fr(a+b,2)} − 0`)} = ${fr(-2*h,a+b)}`),
    {fig:f.svg(),model:{a,b,h},blanks:['(1)','(2)','(3)']})}return null});

/* y 軸上の点Pで △ABP = △ABO（発展） */
addVariants('t2_linf','area',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const m=pick([-2,-1,1,2]),q=pick([-4,-3,-2,2,3,4]),p=R(-4,-1),r=R(1,4);const yA=m*p+q,yB=m*r+q;if(Math.abs(yA)>8||Math.abs(yB)>8||!yA||!yB)continue;const S=Math.abs(q)*(r-p)/2;
   const f=plane([-5,5],[-9,9],2.8,{nums:false});plot(f,x=>m*x+q,-5,5,{w:0.45});const T=f.T;f.dot(T(V(p,yA))).dot(T(V(r,yB)));/* 点の名前は直線に垂直な向きに、点から十分はなして置く */const nL=Math.hypot(m,1),nU=V(-m/nL*3.2,-1/nL*3.2);f.text(vadd(T(V(p,yA)),nU),'A',{size:3.2});f.text(vadd(T(V(r,yB)),nU),'B',{size:3.2});
   return P(`右の図のように、直線ℓ上に2点A${pt(p,yA)}、B${pt(r,yB)} があります。原点をOとし、座標の1目もりを1cmとします。<br>(1) 直線ℓの式を求めなさい。<br>(2) △AOBの面積を求めなさい。<br>(3) ${Y} 軸上に、点Oと異なる点Pをとり、△ABPの面積が△AOBの面積と等しくなるようにします。点Pの座標を求めなさい。`,
    `(1) ${LQ(m,q)}　(2) ${nice(S)}cm²　(3) P(0, ${mn(2*q)})`,
    eqLines(`(1) 傾きは　${FR(`${mn(yB)} − ${pn(yA)}`,`${mn(r)} − ${pn(p)}`)} = ${mn(m)}、切片を求めて　${LQ(m,q)}`,`(2) ℓと ${Y} 軸の交点をQ(0, ${mn(q)}) とすると、△AOB ＝ △AOQ ＋ △BOQ`,`${fr(1,2)} × ${Math.abs(q)} × ${-p} + ${fr(1,2)} × ${Math.abs(q)} × ${r} = ${nice(S)}（cm²）`,`(3) △ABPも、${Y} 軸上の辺PQで2つに分けると　${fr(1,2)} × PQ × (${-p} + ${r}) となる`,`△ABP = △AOB となるのは PQ = OQ = ${Math.abs(q)} のとき。点Oと異なる点なので、PはQから見てOと反対側にある`,`P(0, ${mn(2*q)})`),
    {fig:f.svg(),model:{m,q,p,r},blanks:['(1)','(2)','(3)']})}return null});

/* y が減少する一次関数の変域つきグラフ（標準） */
addVariants('t2_linf','draw',
 d=>{if(d!==1)return null;
  for(let t=0;t<400;t++){const [an,ad]=pick([[-1,1],[-2,1],[-3,1],[-1,2],[-3,2],[-2,3],[-1,3]]);const b=R(-4,4);const s=ad*R(-4,1),e=ad*R(-1,4);if(e-s<3||s<-6||e>6)continue;const ys=an*s/ad+b,ye=an*e/ad+b;if(Math.abs(ys)>6||Math.abs(ye)>6)continue;
   const sopen=R(0,1);
   const f=plane([-6,6],[-6,6],4.2),g=plane([-6,6],[-6,6],4.2);plot(g,x=>an*x/ad+b,s,e,{w:0.6});const pe=g.T(V(e,ye)),ps=g.T(V(s,ys));if(sopen){g.circ(ps,0.8,{w:0.35,fill:'#fff'})}else g.dot(ps,{r:0.7});g.dot(pe,{r:0.7});
   return P(`一次関数 ${LQ([an,ad],b)}（${mn(s)} ${sopen?'＜':'≦'} ${X} ≦ ${mn(e)}）について、次の問いに答えなさい。<br>(1) グラフを右の図にかきなさい。<br>(2) ${Y} の変域を求めなさい。`,
    `(1) 右の図　(2) ${mn(ye)} ≦ ${Y} ${sopen?'＜':'≦'} ${mn(ys)}`,
    eqLines(`(1) ${X} = ${mn(s)} のとき ${Y} = ${mn(ys)}、${X} = ${mn(e)} のとき ${Y} = ${mn(ye)}`,`2点 ${pt(s,ys)}、${pt(e,ye)} を結ぶ線分をかく${sopen?`（${X} = ${mn(s)} はふくまないので、その点は白い丸 ○ にする）`:''}`,`(2) 傾きが負なので、${X} が増加すると ${Y} は減少する。${X} = ${mn(e)} のとき ${Y} はもっとも小さく、${X} = ${mn(s)} に近いほど大きい`,`${mn(ye)} ≦ ${Y} ${sopen?'＜':'≦'} ${mn(ys)}`),
    {fig:f.svg(),afig:g.svg(),blanks:['(1)','(2)'],draw:1,model:{an,ad,b,s,e,sopen}})}return null});

/* ばねの長さの表（標準） */
const hTable=rows=>'<table class="kt-table">'+rows.map(r=>'<tr>'+r.map((c,i)=>i?'<td>'+c+'</td>':'<th>'+c+'</th>').join('')+'</tr>').join('')+'</table>';
addVariants('t2_linf','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const st=pick([10,20]);const [kn,kd]=pick([[1,10],[1,5],[1,4],[3,10],[2,5],[1,2]]);const L0=R(6,20);const xs=[st,2*st,3*st,5*st];const ys=xs.map(x=>L0+kn*x/kd);if(ys.some(y=>!Number.isInteger(y*10)))continue;const yq=ys[3];
   const Lt=R(Math.ceil(ys[3])+2,Math.ceil(ys[3])+12);const xt=(Lt-L0)*kd/kn;if(!Number.isInteger(xt))continue;
   return P(`ばねにおもりをつるして、おもりの重さとばねの長さの関係を調べたところ、右の表のようになりました。おもりの重さを ${X} g、ばねの長さを ${Y} cm とすると、${Y} は ${X} の一次関数になります。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) 表のアにあてはまる数を求めなさい。<br>(3) ばねの長さが ${Lt}cm になるのは、何gのおもりをつるしたときですか。`,
    `(1) ${LQ([kn,kd],L0)}　(2) ${nice(yq)}　(3) ${xt}g`,
    eqLines(`(1) 変化の割合は　${FR(`${nice(ys[1])} − ${nice(ys[0])}`,`${xs[1]} − ${xs[0]}`)} = ${fr(kn,kd)}`,`${Y} = ${fr(kn,kd)}${X} + <i>b</i> に ${X} = ${xs[0]}、${Y} = ${nice(ys[0])} を代入して`,`${nice(ys[0])} = ${fr(kn,kd)} × ${xs[0]} + <i>b</i>`,`<i>b</i> = ${nice(ys[0])} − ${nice(kn*xs[0]/kd)} = ${L0}`,`(2) ${X} = ${xs[3]} を代入して　${Y} = ${fr(kn,kd)} × ${xs[3]} + ${L0} = ${nice(yq)}`,`(3) ${Lt} = ${fr(kn,kd)}${X} + ${L0}　より　${fr(kn,kd)}${X} = ${Lt-L0}　　${X} = ${Lt-L0} × ${fr(kd,kn)} = ${xt}`),
    {fig:hTable([['おもりの重さ（g）',...xs],['ばねの長さ（cm）',...ys.slice(0,3).map(nice),'ア']]),model:{st,kn,kd,L0},blanks:['(1)','(2)','(3)']})}return null});

/* 途中で休けいをはさむ移動のグラフ（標準） */
addVariants('t2_linf','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const v1=pick([60,70,80]),v2=pick([50,60,75,80,100]),t1=R(8,20),r=R(4,12),t2=R(8,20);const y1=v1*t1,D=y1+v2*t2,T=t1+r+t2;if(D>3000||T>50)continue;const k=R(2,t2-2);const Yq=y1+v2*k,xq=t1+r+k;
   const sx=62/T,sy=40/D;const f=new Fig();const Pt=(x,y)=>V(x*sx,-y*sy);f.arrow(Pt(0,0),V(T*sx+7,0),{w:0.4});f.arrow(Pt(0,0),V(0,-D*sy-7),{w:0.4});f.text(V(T*sx+8.5,2.6),'x',{italic:1,size:3.4});f.text(V(2.4,-D*sy-7.5),'y',{italic:1,size:3.4});f.text(V(-2,2.6),'O',{italic:1,size:3.2});f.text(V(T*sx+8.5,7),'(分)',{size:2.8});f.text(V(-2,-D*sy-11),'(m)',{size:2.8});
   const G=[Pt(0,0),Pt(t1,y1),Pt(t1+r,y1),Pt(T,D)];f.poly(G,{open:1,w:0.55});
   for(const [x,y] of [[t1,y1],[t1+r,y1],[T,D]]){f.seg(Pt(x,0),Pt(x,y),{w:0.25,dash:'1.2 1'});f.text(vadd(Pt(x,0),V(0,3)),String(x),{size:2.8})}
   for(const y of [y1,D]){f.seg(Pt(0,y),Pt(y===D?T:t1,y),{w:0.25,dash:'1.2 1',nob:1});f.text(vadd(Pt(0,y),V(-1.6,0)),String(y),{size:2.8,anchor:'end'})}
   return P(`Aさんは家から図書館まで歩きました。右の図は、Aさんが家を出発してから ${X} 分後の、家からの道のりを ${Y} m として、${X} と ${Y} の関係をグラフに表したものです。Aさんは途中で1回休けいしました。<br>(1) 休けいしていた時間は何分間ですか。<br>(2) 休けいしたあと、図書館に着くまでの ${Y} を ${X} の式で表しなさい。また、${X} の変域も答えなさい。<br>(3) Aさんが家から ${Yq}m の地点を通ったのは、家を出発してから何分後ですか。`,
    `(1) ${r}分間　(2) ${LQ(v2,y1-v2*(t1+r))}（${t1+r} ≦ ${X} ≦ ${T}）　(3) ${xq}分後`,
    eqLines(`(1) グラフが ${X} 軸に平行な部分が休けいしている時間なので　${t1+r} − ${t1} = ${r}（分間）`,`(2) 2点 (${t1+r}, ${y1})、(${T}, ${D}) を通る直線なので、傾きは　${FR(`${D} − ${y1}`,`${T} − ${t1+r}`)} = ${v2}`,`${Y} = ${v2}${X} + <i>b</i> に ${X} = ${T}、${Y} = ${D} を代入して`,`${D} = ${v2} × ${T} + <i>b</i>`,`<i>b</i> = ${D} − ${v2*T} = ${mn(y1-v2*(t1+r))}`,`(3) ${Yq} は ${y1} より大きいので、休けいのあと。${Yq} = ${lin(v2,y1-v2*(t1+r))}　より　${X} = ${xq}`),
    {fig:f.svg({pad:2}),model:{v1,v2,t1,r,t2,k},blanks:['(1)','(2)','(3)']})}return null});

/* 給水する水そうと排水する水そう（発展） */
addVariants('t2_linf','use',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const a=R(0,8)*10,p=R(2,9)*5,q=R(2,9)*5,x0=R(3,20);const b=a+(p+q)*x0;const xe=b/q;if(!Number.isInteger(xe)||b>800||xe<=x0)continue;const v=a+p*x0;
   return P(`水そうAには ${a}L、水そうBには ${b}L の水が入っています。いま、水そうAには毎分 ${p}L の割合で水を入れ、同時に、水そうBからは毎分 ${q}L の割合で水を出し始めます。始めてから ${X} 分後の水の量を ${Y} L とします。<br>(1) 水そうA、Bのそれぞれについて、${Y} を ${X} の式で表しなさい。<br>(2) 2つの水そうの水の量が等しくなるのは、始めてから何分後ですか。また、そのときの水の量を求めなさい。<br>(3) 水そうBが空になるのは、始めてから何分後ですか。`,
    `(1) A：${LQ(p,a)}　B：${LQ(-q,b)}　(2) ${x0}分後、${v}L　(3) ${xe}分後`,
    eqLines(`(1) A は毎分 ${p}L 増えるので　${LQ(p,a)}`,`B は毎分 ${q}L 減るので　${LQ(-q,b)}`,`(2) ${lin(p,a)} = ${lin(-q,b)}　より　${p+q}${X} = ${b-a}　　${X} = ${x0}`,`${Y} = ${p} × ${x0}${a?' + '+a:''} = ${v}`,`(3) ${lin(-q,b)} = 0　より　${q}${X} = ${b}　　${X} = ${xe}`),
    {model:{a,b,p,q},blanks:['(1)','(2)','(3)']})}return null});

/* 直角三角形の辺上を動く点と面積（発展） */
addVariants('t2_linf','use',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=R(4,10),b=R(4,12);const S=R(2,a*b/2-1);const x1=2*S/b,x2=a+b-2*S/a;if(!Number.isInteger(x1)||!Number.isInteger(x2)||x1<=0||x1>=a||x2<=a||x2>=a+b)continue;
   const s=Math.min(3.4,40/b,30/a);const f=new Fig();const B=V(0,0),A=V(0,-a*s),C=V(b*s,0),Pp=V(0,-a*s*0.45);f.poly([A,Pp,C],{fill:'#e6e6e6',w:0.1});f.poly([A,B,C],{w:0.45});f.seg(Pp,C,{w:0.35});f.right(B,A,C);
   f.text(vadd(A,V(-2.6,-1)),'A',{size:3.3});f.text(vadd(B,V(-2.6,2)),'B',{size:3.3});f.text(vadd(C,V(2.6,2)),'C',{size:3.3});f.dot(Pp);f.text(vadd(Pp,V(-2.8,0)),'P',{size:3.3});f.text(V(b*s/2,4),b+'cm',{size:3.1});f.text(V(-5.5,-a*s*0.78),a+'cm',{size:3.1,anchor:'end'});
   return P(`右の図のように、∠B = 90°、AB = ${a}cm、BC = ${b}cm の直角三角形ABCがあります。点PはAを出発し、辺AB、BC上を毎秒1cmの速さでCまで動きます。点PがAを出発してから ${X} 秒後の△APCの面積を ${Y} cm² とします。<br>(1) 点Pが辺AB上にあるとき、${Y} を ${X} の式で表しなさい。<br>(2) 点Pが辺BC上にあるとき、${Y} を ${X} の式で表しなさい。<br>(3) △APCの面積が ${S}cm² になるのは、点PがAを出発してから何秒後と何秒後ですか。`,
    `(1) ${LQ([b,2],0)}（0 ≦ ${X} ≦ ${a}）　(2) ${LQ([-a,2],[a*(a+b),2])}（${a} ≦ ${X} ≦ ${a+b}）　(3) ${x1}秒後と${x2}秒後`,
    eqLines(`(1) AP = ${X}cm を底辺とすると、高さは BC = ${b}cm なので　${Y} = ${fr(1,2)} × ${X} × ${b}　　${LQ([b,2],0)}`,`(2) PC = ${a+b} − ${X}（cm）を底辺とすると、高さは AB = ${a}cm なので　${Y} = ${fr(1,2)} × (${a+b} − ${X}) × ${a}　　${LQ([-a,2],[a*(a+b),2])}`,`(3) 辺AB上で　${S} = ${lin([b,2],0)}　より　${X} = ${S} × ${fr(2,b)} = ${x1}`,`辺BC上で　${S} = ${lin([-a,2],[a*(a+b),2])}　より　${X} = ${x2}`),
    {fig:f.svg(),model:{a,b,S},blanks:['(1)','(2)','(3)']})}return null});

/* ===== 平行線と角・多角形の角 ===== */
const rad=a=>a*Math.PI/180;
/* 平行線と角の二等分線（標準） */
addVariants('t2_angle','parallel',
 d=>{if(d!==1)return null;
  const th=R(25,65)*2;const h=11;const A=V(0,-h);const dAB=V(Math.cos(rad(th)),Math.sin(rad(th)));const B=vadd(A,vmul(dAB,2*h/Math.sin(rad(th))));const f=new Fig();const mode=R(0,1);
  let Q,q,ans,ex;
  if(mode){const E=V(2*h/Math.tan(rad(th/2)),h);Q=E;f.seg(A,E,{w:0.45});f.ang(A,vadd(A,V(6,0)),E,'',{r:6});f.ang(A,E,B,'',{r:6});f.ang(E,A,B,'x',{r:4.4});f.ang(B,E,A,'y',{r:3.8});f.text(vadd(E,V(1.8,3.2)),'E',{size:3.3});
   q=`右の図で、ℓ ∥ m です。直線ABは2直線ℓ、mとそれぞれ点A、Bで交わり、点Aでℓと直線ABがつくる角は ${th}° です。この角の二等分線とmとの交点をEとします。∠x、∠y の大きさを求めなさい。`;
   ans=`∠x = ${th/2}°、∠y = ${180-th}°`;ex=eqLines(`AEは ${th}° の角の二等分線なので、ℓとAEがつくる角は　${th}° ÷ 2 = ${th/2}°`,`ℓ ∥ m より、錯角は等しいので　∠x = ${th/2}°`,`△ABEで　∠y = 180° − (${th/2}° + ${th/2}°) = ${180-th}°`)}
  else{const u=V(Math.cos(rad(th/2)),Math.sin(rad(th/2)));const w=vrot(V(1,0),-(180-th)/2);const Pp=vint(A,vadd(A,u),B,vadd(B,w));Q=Pp;f.seg(A,Pp,{w:0.45}).seg(B,Pp,{w:0.45});
   f.ang(A,vadd(A,V(6,0)),Pp,'',{r:6});f.ang(A,Pp,B,'',{r:6});f.ang(B,vadd(B,V(6,0)),Pp,'y',{r:5,n:2});f.ang(B,Pp,A,'',{r:5,n:2});f.ang(Pp,A,B,'x',{r:3.8});f.text(vadd(Pp,V(3.2,0)),'P',{size:3.3});
   q=`右の図で、ℓ ∥ m です。直線ABは2直線ℓ、mとそれぞれ点A、Bで交わり、点Aでℓと直線ABがつくる角は ${th}° です。APは点Aの角の二等分線、BPは点Bでmと直線ABがつくる角の二等分線で、同じ印をつけた角は等しくなっています。∠x、∠y の大きさを求めなさい。`;
   ans=`∠x = 90°、∠y = ${(180-th)/2}°`;ex=eqLines(`ℓ ∥ m より、点Aの ${th}° の角と点Bで印をつけた2つの角を合わせた角は、同じ側の内角で和が 180° なので、点Bの角は　180° − ${th}° = ${180-th}°`,`∠y はその半分で　${180-th}° ÷ 2 = ${(180-th)/2}°`,`△ABPで、∠PAB = ${th}° ÷ 2 = ${th/2}°、∠PBA = ${(180-th)/2}° なので　∠x = 180° − (${th/2}° + ${(180-th)/2}°) = 90°`)}
  const xs=[A.x,B.x,Q.x];const x0=Math.min(...xs)-10,x1=Math.max(...xs)+10;f.seg(V(x0,-h),V(x1,-h),{w:0.45}).seg(V(x0,h),V(x1,h),{w:0.45});f.text(V(x1+2.6,-h),'ℓ',{size:3.6,italic:1});f.text(V(x1+2.6,h),'m',{size:3.6,italic:1});
  f.seg(vsub(A,vmul(dAB,7)),vadd(B,vmul(dAB,7)),{w:0.45});let nL=vperp(dAB);if(nL.x>0)nL=vmul(nL,-1);f.text(vadd(A,vadd(vmul(nL,2.4),V(0,-3.6))),'A',{size:3.3});f.text(vadd(B,vadd(vmul(nL,3),V(0,2.4))),'B',{size:3.3});
  return P(q,ans,ex,{fig:f.svg(),model:{th,mode},blanks:['∠x','∠y']})});

/* 平行線と正三角形・正方形（発展） */
addVariants('t2_angle','parallel',
 d=>{if(d!==2)return null;
  const sq=R(0,1),T=sq?90:60,a=sq?R(20,70):R(15,45),c=T-a,s=24;const B=V(0,0),A=V(-s*Math.cos(rad(a)),-s*Math.sin(rad(a))),C=V(-s*Math.cos(rad(c)),s*Math.sin(rad(c)));const f=new Fig();
  let D=null;if(sq){D=vadd(A,vsub(C,B));f.poly([A,B,C,D],{w:0.45});f.seg(A,C,{w:0.45});f.right(B,A,C)}else f.poly([A,B,C],{w:0.45});
  const xs=[A.x,B.x,C.x,...(D?[D.x]:[])];const x0=Math.min(...xs)-8,x1=Math.max(...xs)+12;f.seg(V(x0,A.y),V(x1,A.y),{w:0.45}).seg(V(x0,C.y),V(x1,C.y),{w:0.45});f.text(V(x1+2.6,A.y),'ℓ',{size:3.6,italic:1});f.text(V(x1+2.6,C.y),'m',{size:3.6,italic:1});
  f.ang(A,vadd(A,V(6,0)),B,a+'°',{r:5});f.ang(C,vadd(C,V(6,0)),B,'x',{r:5});f.ang(A,vadd(A,V(-6,0)),C,'y',{r:4.2});
  f.text(vadd(A,V(0.5,-2.8)),'A',{size:3.3});f.text(vadd(B,V(3,0)),'B',{size:3.3});f.text(vadd(C,V(0.5,3.2)),'C',{size:3.3});if(D)f.text(vadd(D,V(-3,0)),'D',{size:3.3});
  const y=sq?135-a:120-a;
  return P(`右の図で、ℓ ∥ m です。${sq?'四角形ABCDは正方形で、頂点Aは直線ℓ上、頂点Cは直線m上にあります。':'△ABCは正三角形で、頂点Aは直線ℓ上、頂点Cは直線m上にあります。'}∠x、∠y の大きさを求めなさい。`,
   `∠x = ${c}°、∠y = ${y}°`,
   eqLines(`点Bを通り、ℓに平行な直線をひく。平行線の錯角は等しいので、∠ABC は ${a}° と ∠x に分けられる`,`∠ABC = ${T}° なので　∠x = ${T}° − ${a}° = ${c}°`,sq?`正方形の対角線ACは ∠BAD を2等分するので　∠BAC = 45°`:`正三角形の1つの角なので　∠BAC = 60°`,`点Aで一直線の角は 180° なので　∠y = 180° − (${a}° + ${sq?45:60}°) = ${y}°`),
   {fig:f.svg(),model:{sq,a},blanks:['∠x','∠y']})});

/* 三角定規を組み合わせた角（標準） */
addVariants('t2_angle','triangle',
 d=>{if(d!==1)return null;
  const [al,be]=pick([[45,30],[45,60],[30,45],[60,45]]);const Lg=t=>t===60?16:t===45?24:32;
  for(let t=0;t<200;t++){const L1=Lg(al),L2=Lg(be),W=R(Math.round(L1*0.7),Math.round(L1+L2*0.6));const ta=Math.tan(rad(al)),tb=Math.tan(rad(be));const xX=W*tb/(ta+tb);if(xX<4||xX>L1-3||xX<W-L2+3||xX>W-4)continue;
   const P1=V(0,0),Q1=V(L1,0),R1=V(L1,-L1*ta),P2=V(W,0),Q2=V(W-L2,0),R2=V(W-L2,-L2*tb);const Xp=V(xX,-xX*ta);const f=new Fig();
   f.seg(V(Math.min(0,W-L2)-8,0),V(Math.max(L1,W)+8,0),{w:0.45});f.text(V(Math.max(L1,W)+10.5,0),'ℓ',{size:3.6,italic:1});f.poly([P1,Q1,R1],{w:0.45});f.poly([P2,Q2,R2],{w:0.45});f.right(Q1,P1,R1);f.right(Q2,P2,R2);
   const mode=R(0,1);if(mode)f.ang(Xp,R1,P2,'x',{r:3.8});else f.ang(Xp,P1,P2,'x',{r:3.8});const ans=mode?al+be:180-al-be;
   const kind=t=>t===45?'45°、45°、90° の三角定規':'30°、60°、90° の三角定規';
   return P(`1組の三角定規を、右の図のように、どちらも1つの辺が直線ℓ上にくるように置きました。∠x の大きさを求めなさい。`,
    `${ans}°`,
    eqLines(`左の三角定規は ${kind(al)}で、直線ℓ上の左はしの角は ${al}°`,`右の三角定規は ${kind(be)}で、直線ℓ上の右はしの角は ${be}°`,mode?`2つの三角定規の辺と直線ℓでできる三角形で、∠x はその外角なので、となり合わない2つの内角の和に等しい`:`2つの三角定規の辺と直線ℓでできる三角形で、内角の和は 180° なので`,mode?`∠x = ${al}° + ${be}° = ${ans}°`:`∠x = 180° − (${al}° + ${be}°) = ${ans}°`),
    {fig:f.svg(),model:{al,be,mode},blanks:['答え']})}return null});

/* へこんだ五角形の角（標準） */
addVariants('t2_angle','polygon',
 d=>{if(d!==1)return null;
  const segX=(p,q,r,s)=>{const o=(a,b,c)=>Math.sign((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x));return o(p,q,r)*o(p,q,s)<0&&o(r,s,p)*o(r,s,q)<0};
  for(let t=0;t<3000;t++){const x=R(12,28)*5;const a0=R(40,130),a1=R(40,130),a2=R(40,130),a4=180+x-a0-a1-a2;if(a4<40||a4>130)continue;const al=[a0,a1,a2,360-x,a4];
   const hd=[0];for(let i=1;i<5;i++)hd.push(hd[i-1]+180-al[i]);const u=hd.map(h=>V(Math.cos(rad(h)),Math.sin(rad(h))));const L=[R(16,30),R(16,30),R(16,30)];
   const rx=-(L[0]*u[0].x+L[1]*u[1].x+L[2]*u[2].x),ry=-(L[0]*u[0].y+L[1]*u[1].y+L[2]*u[2].y);const det=u[3].x*u[4].y-u[3].y*u[4].x;if(Math.abs(det)<0.2)continue;const L3=(rx*u[4].y-ry*u[4].x)/det,L4=(u[3].x*ry-u[3].y*rx)/det;if(L3<10||L4<10||L3>36||L4>36)continue;L.push(L3,L4);
   const Vm=[V(0,0)];for(let i=0;i<4;i++)Vm.push(vadd(Vm[i],vmul(u[i],L[i])));const Vs=Vm.map(p=>V(p.x,-p.y));
   let bad=false;for(const [i,j] of [[0,2],[0,3],[1,3],[1,4],[2,4]])if(segX(Vs[i],Vs[(i+1)%5],Vs[j],Vs[(j+1)%5]))bad=true;if(bad)continue;
   const f=new Fig();f.poly(Vs,{w:0.45});for(const i of [0,1,2,4])f.ang(Vs[i],Vs[(i+4)%5],Vs[(i+1)%5],al[i]+'°',{r:4.4});f.ang(Vs[3],Vs[2],Vs[4],'x',{r:4});const svg=f.svg();if(txtOv(svg))continue;
   const S=al[0]+al[1]+al[2]+al[4];
   return P(`右の図で、∠x の大きさを求めなさい。`,`${x}°`,
    eqLines(`五角形の内角の和は　180° × (5 − 2) = 540°`,`へこんだ頂点の内角（180° より大きい角）は　540° − (${al[0]}° + ${al[1]}° + ${al[2]}° + ${al[4]}°) = 540° − ${S}° = ${360-x}°`,`∠x はこの角と合わせて 360° になるので　∠x = 360° − ${360-x}° = ${x}°`),
    {fig:svg,model:{al},blanks:['答え']})}return null});

/* 1つの内角・外角の大きさが整数になる正多角形の数（発展） */
addVariants('t2_angle','polygon',
 d=>{if(d!==2)return null;
  const dv=range(3,360).filter(n=>360%n===0);const k=pick([150,160,170,175]),m=pick([5,10,15,20,30,40]);const big=dv.filter(n=>180-360/n>=k),mul=dv.filter(n=>(360/n)%m===0);
  return P(`正多角形について、次の問いに答えなさい。<br>(1) 1つの内角の大きさが整数（度）になる正多角形は、全部で何種類ありますか。<br>(2) (1)のうち、1つの内角の大きさが ${k}° 以上になるものは何種類ありますか。<br>(3) 1つの外角の大きさが ${m}° の倍数になる正多角形は、全部で何種類ありますか。`,
   `(1) ${dv.length}種類　(2) ${big.length}種類　(3) ${mul.length}種類`,
   eqLines(`正 <i>n</i> 角形の1つの外角は 360° ÷ <i>n</i>、1つの内角は 180° − 360° ÷ <i>n</i>`,`(1) 内角が整数になるのは、外角 360 ÷ <i>n</i> が整数になるとき。<i>n</i> は 360 の約数のうち 3 以上のもので　${dv.join('、')}　の ${dv.length}種類`,`(2) 外角が 180° − ${k}° = ${180-k}° 以下になればよいので　360 ÷ <i>n</i> ≦ ${180-k}　より　<i>n</i> ≧ ${nice(360/(180-k))}`,`あてはまるのは　${big.join('、')}　の ${big.length}種類`,`(3) 外角 360 ÷ <i>n</i> が ${m} の倍数になるのは、<i>n</i> が ${360/m} の約数のとき（3 以上）で　${mul.join('、')}　の ${mul.length}種類`),
   {model:{k,m},blanks:['(1)','(2)','(3)']})});

/* ===== 合同と証明 ===== */
/* 合同の記号を、対応の順に書く（基礎） */
addVariants('t2_proof','cond',
 d=>{if(d!==0)return null;
  const p1=shuffle([0,1,2]),p2=shuffle([0,1,2]);const L='ABC',M='DEF',N='PQR';const im1=i=>M[p1[i]],im2=i=>N[p2[i]];
  const sd=shuffle([[0,1],[1,2],[2,0]]).map(([i,j])=>{const sw=R(0,1);return sw?`${L[j]}${L[i]} = ${im1(j)}${im1(i)}`:`${L[i]}${L[j]} = ${im1(i)}${im1(j)}`});
  const an=shuffle([0,1,2]).map(i=>`∠${L[i]} = ∠${im2(i)}`);
  return P(`次の三角形の組は合同です。合同であることを、記号 ≡ を使って、対応する頂点の順に表しなさい。<br>(1) △ABC と △DEF で、${sd.join('、')}<br>(2) △ABC と △PQR で、${an.join('、')}、AB = ${im2(0)}${im2(1)}`,
   `(1) △ABC ≡ △${im1(0)}${im1(1)}${im1(2)}　(2) △ABC ≡ △${im2(0)}${im2(1)}${im2(2)}`,
   eqLines(`等しい辺の両はしの頂点どうし、等しい角の頂点どうしが対応する`,`(1) 2つの辺に共通な頂点を考えると、Aと${im1(0)}、Bと${im1(1)}、Cと${im1(2)}が対応する`,`(2) 等しい角から、Aと${im2(0)}、Bと${im2(1)}、Cと${im2(2)}が対応する`,`△ABC の頂点の順 A、B、C に合わせて、対応する頂点を並べて書く`),
   {model:{p1,p2},blanks:['(1)','(2)']})});

/* 定義と定理を区別する（標準） */
addVariants('t2_proof','cond',
 d=>{if(d!==1)return null;
  const DEF=[['2つの辺が等しい三角形を二等辺三角形という。','ことばの意味を決めている'],['3つの辺が等しい三角形を正三角形という。','ことばの意味を決めている'],['1つの角が直角である三角形を直角三角形という。','ことばの意味を決めている'],['0° より大きく 90° より小さい角を鋭角という。','ことばの意味を決めている'],['90° より大きく 180° より小さい角を鈍角という。','ことばの意味を決めている'],['2つの図形の一方を移動して、他方にぴったり重ねられるとき、2つの図形は合同であるという。','ことばの意味を決めている']];
  const THM=[['対頂角は等しい。','証明して正しいとわかったことがら'],['三角形の3つの内角の和は 180° である。','証明して正しいとわかったことがら'],['三角形の1つの外角は、そのとなりにない2つの内角の和に等しい。','証明して正しいとわかったことがら'],['多角形の外角の和は 360° である。','証明して正しいとわかったことがら'],['二等辺三角形の2つの底角は等しい。','証明して正しいとわかったことがら'],['<i>n</i> 角形の内角の和は 180° × (<i>n</i> − 2) である。','証明して正しいとわかったことがら']];
  const nD=R(2,4);const it=shuffle([...shuffle(DEF).slice(0,nD).map(x=>[...x,1]),...shuffle(THM).slice(0,6-nD).map(x=>[...x,0])]);
  return P(`次のア〜カのうち、定義であるものをすべて選び、記号で答えなさい。<br>${it.map((x,i)=>`${KANA[i]}　${x[0]}`).join('<br>')}`,
   it.map((x,i)=>x[2]?KANA[i]:null).filter(Boolean).join('、'),
   eqLines(`定義はことばの意味をはっきりと述べたもの、定理は証明されたことがらのうち大切なもの`,...it.map((x,i)=>`${KANA[i]}　${x[2]?'定義':'定理'}（${x[1]}）`)),
   {model:{it:it.map(x=>x[2])},blanks:['答え']})});

/* 合同を2回使う証明 */
const TWO=[
 {id:'kite',setup:'四角形ABCDで、AB = AD、CB = CD です。対角線ACとBDの交点をOとします。',goal:'BO = DO',
  lines:['△ABC と △ADC において','仮定より　AB = AD　…①','仮定より　CB = CD　…②',['ACは ',{b:'共通'},' だから　AC = AC　…③'],['①、②、③より、',{b:'3組の辺'},' がそれぞれ等しいので'],'△ABC ≡ △ADC',['合同な図形の対応する角は等しいので　∠BAC = ',{b:'∠DAC'},'　…④'],'次に、△ABO と △ADO において','仮定より　AB = AD　…⑤',['④より　∠BAO = ',{b:'∠DAO'},'　…⑥'],['AOは共通だから　',{b:'AO = AO'},'　…⑦'],['⑤、⑥、⑦より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABO ≡ △ADO',['合同な図形の対応する辺は等しいので　',{b:'BO = DO'}]]},
 {id:'isoin',setup:'AB = AC である△ABCの内部に、DB = DC となる点Dをとります。直線ADと辺BCの交点をEとします。',goal:'BE = CE',
  lines:['△ABD と △ACD において','仮定より　AB = AC　…①','仮定より　DB = DC　…②',['ADは共通だから　',{b:'AD = AD'},'　…③'],['①、②、③より、',{b:'3組の辺'},' がそれぞれ等しいので'],['△ABD ≡ ',{b:'△ACD'}],['合同な図形の対応する角は等しいので　∠BAD = ∠CAD　…④'],'次に、△ABE と △ACE において','仮定より　AB = AC　…⑤',['④より　',{b:'∠BAE = ∠CAE'},'　…⑥'],['AEは ',{b:'共通'},' だから　AE = AE　…⑦'],['⑤、⑥、⑦より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABE ≡ △ACE',['合同な図形の ',{b:'対応する辺'},' は等しいので　BE = CE']]}];
/* 合同を2回使う証明の穴うめ（発展） */
addVariants('t2_proof','fill',
 d=>{if(d!==2)return null;const t=pick(TWO);const n=pfLines(t).count;const idx=new Set(shuffle(range(0,n-1)).slice(0,5));const r=pfLines(t,idx);
  return P(`${t.setup}このとき、${t.goal} となることを次のように証明しました。<span class="kt-blank-w">ア</span>〜<span class="kt-blank-w">${KANA[r.keys.length-1]}</span>にあてはまることばや式を答えなさい。<div class="kt-proof">${r.html}</div>`,r.keys.map(([k,v])=>`${k}：${v}`).join('　'),'【証明】<br>'+pfLines(t).html,{model:{id:t.id},blanks:r.keys.map(x=>x[0]),wide:1})});
/* 合同を2回使う証明を書く（発展） */
addVariants('t2_proof','write',
 d=>{if(d!==2)return null;const t=pick(TWO);
  return P(`${t.setup}このとき、${t.goal} であることを証明しなさい。`,'下の証明','【証明の例】<br>'+pfLines(t).html,{model:{id:t.id},space:'proof'})});
})();
