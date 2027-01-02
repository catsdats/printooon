/* ===== 中3 ===== */
function rootTerm(n,d,k){const g=gcd(n,d);n/=g;d/=g;const [a,b]=sq(k);n*=a;const g2=gcd(n,d);n/=g2;d/=g2;if(b===1)return frT(n,d)===String(n)?String(n):fr(n,d);return d===1?(n===1?'':n)+'√'+b:'<span class="frac"><span class="top">'+(n===1?'':n)+'√'+b+'</span><span class="bottom">'+d+'</span></span>'}
const fp=(n,d=1)=>n<0?'('+fr(n,d)+')':fr(n,d);
/* --- 二次方程式の利用 --- */
function rectFig(w,h,s,labW,labH){const f=new Fig();const A=V(0,0),B=V(w*s,0),C=V(w*s,h*s),D=V(0,h*s);f.poly([A,B,C,D]);if(labW)f.side(A,B,labW,C);if(labH)f.side(A,D,labH,B);return f}
topic('t3_quadword','中3','二次方程式の利用','利',[
 ['num','数の問題','求めた解が問題に合うか確かめる',d=>{
  if(d===0){const kd=R(0,2);if(kd===0){const n=R(4,15),N=n*(n+1);
   return P(`連続する2つの正の整数があります。この2つの数の積は${N}です。2つの整数を求めなさい。`,`${n} と ${n+1}`,eqLines(`小さい方の数を ${X} とすると、大きい方は ${X} + 1`,`${X}(${X} + 1) = ${N}`,`${X}${sup(2)} + ${X} − ${N} = 0`,`(${X} − ${n})(${X} + ${n+1}) = 0`,`${X} = ${n}、${X} = −${n+1}`,`${X} は正の整数なので ${X} = ${n}。2つの数は ${n} と ${n+1}`),{blanks:['2つの整数']})}
   const w=kd===1?'偶数':'奇数';const n=kd===1?2*R(2,8):2*R(2,8)+1,N=n*(n+2);
   return P(`連続する2つの正の${w}があります。この2つの数の積は${N}です。2つの${w}を求めなさい。`,`${n} と ${n+2}`,eqLines(`小さい方の数を ${X} とすると、大きい方は ${X} + 2`,`${X}(${X} + 2) = ${N}`,`${X}${sup(2)} + 2${X} − ${N} = 0`,`(${X} − ${n})(${X} + ${n+2}) = 0`,`${X} = ${n}、${X} = −${n+2}`,`${X} は正の${w}なので ${X} = ${n}。2つの数は ${n} と ${n+2}`),{blanks:[`2つの${w}`]})}
  if(d===1){const m=pick([2,3,4,5,6]),x=R(m+2,12),c=x*x-m*x-1;if(c<=0)return null;const n=x-1;
   return P(`連続する3つの自然数があります。最も小さい数と最も大きい数の積は、真ん中の数の${m}倍より${c}大きくなります。この3つの自然数を求めなさい。`,`${n}、${n+1}、${n+2}`,eqLines(`真ん中の数を ${X} とすると、3つの数は ${X} − 1、${X}、${X} + 1`,`(${X} − 1)(${X} + 1) = ${m}${X} + ${c}`,`${X}${sup(2)} − ${m}${X} − ${c+1} = 0`,`(${X} − ${x})(${X} + ${x-m}) = 0`,`${X} = ${x}、${X} = −${x-m}`,`${X} は自然数なので ${X} = ${x}。3つの数は ${n}、${n+1}、${n+2}`),{blanks:['3つの自然数']})}
  const odd=R(0,1)===1,x=odd?2*R(1,7)+1:2*R(2,8),sq=R(0,2)>0,kind=odd?'奇数':'偶数',N=sq?x*x+(x+2)*(x+2):x*(x+2),k=sq?(N-4)/2:N;
  return P(`連続する2つの正の${kind}があります。${sq?`それぞれの数を2乗した数の和は${N}`:`この2つの数の積は${N}`}です。この2つの${kind}を求めなさい。`,`${x} と ${x+2}`,eqLines(`小さい方の${kind}を ${X} とすると、大きい方は ${X} + 2`,...(sq?[`${X}${sup(2)} + (${X} + 2)${sup(2)} = ${N}`,`2${X}${sup(2)} + 4${X} + 4 = ${N}`]:[`${X}(${X} + 2) = ${N}`]),`${X}${sup(2)} + 2${X} − ${k} = 0`,`(${X} − ${x})(${X} + ${x+2}) = 0`,`${X} = ${x}、${X} = −${x+2}`,`${X} は正の${kind}なので ${X} = ${x}。2つの数は ${x} と ${x+2}`),{blanks:['2つの'+kind]})}],
 ['land','面積・道幅の問題','残りの部分を寄せて長方形と見る',d=>{
  if(d===0){const a=R(2,6),x=R(4,12),S=x*(x+a);const f=rectFig(x+a,x,Math.min(5,44/(x+a)),`(${X} + ${a}) cm`,`${X} cm`);
   return P(`縦の長さより横の長さが${a}cm長い長方形があります。この長方形の面積が${S}cm${sup(2)}のとき、縦の長さを求めなさい。`,`${x}cm`,eqLines(`縦を ${X} cm とすると、横は (${X} + ${a}) cm`,`${X}(${X} + ${a}) = ${S}`,`${X}${sup(2)} + ${a}${X} − ${S} = 0`,`(${X} − ${x})(${X} + ${x+a}) = 0`,`${X} ＞ 0 より　${X} = ${x}`),{fig:f.svg()})}
  if(d===1){let W,H,x,S;do{W=R(10,30);H=R(8,W-2);x=R(1,4);S=(W-x)*(H-x)}while(W+H-x<=Math.max(W,H)+1);const s=Math.min(1.6,48/W);const f=new Fig();const w=W*s,h=H*s,xx=Math.max(x*s,2.2);
   f.poly([V(0,0),V(w,0),V(w,h),V(0,h)]);const cx=w*0.42,cy=h*0.38;f.poly([V(cx,0),V(cx+xx,0),V(cx+xx,h),V(cx,h)],{fill:'#e8e8e8'});f.poly([V(0,cy),V(w,cy),V(w,cy+xx),V(0,cy+xx)],{fill:'#e8e8e8'});f.seg(V(cx,0),V(cx,h)).seg(V(cx+xx,0),V(cx+xx,h)).seg(V(0,cy),V(w,cy)).seg(V(0,cy+xx),V(w,cy+xx));
   f.side(V(0,0),V(w,0),W+'m',V(0,h));f.side(V(0,0),V(0,h),H+'m',V(w,0));
   const W2=W-x,H2=H-x,big=W+H-x;
   return P(`横${W}m、縦${H}mの長方形の土地に、右の図のように、同じ幅の道を縦と横に1本ずつつくり、残りを花だんにします。花だんの面積を${S}m${sup(2)}にするには、道の幅を何mにすればよいですか。`,`${x}m`,eqLines(`道の幅を ${X} m とする。道を端に寄せると、花だんは横 (${W} − ${X}) m、縦 (${H} − ${X}) m の長方形になる`,`(${W} − ${X})(${H} − ${X}) = ${S}`,`${W*H} − ${W+H}${X} + ${X}${sup(2)} = ${S}`,`${X}${sup(2)} − ${W+H}${X} + ${W*H-S} = 0`,`(${X} − ${x})(${X} − ${big}) = 0`,`${X} = ${x}、${X} = ${big}`,`0 < ${X} < ${H} なので ${X} = ${x}`),{fig:f.svg()})}
  let c,a,x,V0;do{c=R(2,4);a=R(3,8);x=a+2*c;V0=c*a*a}while(V0>600);
  const s=Math.min(4.2,40/x);const f=new Fig();const L=x*s,cc=c*s;f.poly([V(0,0),V(L,0),V(L,L),V(0,L)]);
  for(const [px,py] of [[0,0],[L-cc,0],[0,L-cc],[L-cc,L-cc]])f.poly([V(px,py),V(px+cc,py),V(px+cc,py+cc),V(px,py+cc)],{fill:'#e8e8e8',w:0.3});
  f.seg(V(cc,cc),V(L-cc,cc),{dash:'1.2 1',w:0.3}).seg(V(L-cc,cc),V(L-cc,L-cc),{dash:'1.2 1',w:0.3}).seg(V(L-cc,L-cc),V(cc,L-cc),{dash:'1.2 1',w:0.3}).seg(V(cc,L-cc),V(cc,cc),{dash:'1.2 1',w:0.3});
  f.side(V(0,0),V(cc,0),c+'cm',V(0,L),2.8,{size:3});f.side(V(0,0),V(0,L),`${X} cm`,V(L,0));
  return P(`正方形の厚紙の四すみから、1辺が${c}cmの正方形を切り取り、ふたのない箱をつくります。箱の容積が${V0}cm${sup(3)}になるとき、もとの厚紙の1辺の長さを求めなさい。`,`${x}cm`,eqLines(`もとの1辺を ${X} cm とすると、箱の底面は1辺 (${X} − ${2*c}) cm の正方形、高さは ${c} cm`,`${c}(${X} − ${2*c})${sup(2)} = ${V0}`,`(${X} − ${2*c})${sup(2)} = ${a*a}`,`${X} − ${2*c} = ±${a}`,`${X} = ${x}、${X} = ${mn(2*c-a)}`,`${X} > ${2*c} なので ${X} = ${x}`),{fig:f.svg()})}],
 ['move','動く点と面積','○秒後の長さを x で表す',d=>{
  const L=pick([8,10,12,14,16]);const s=Math.min(3,38/L);const f=new Fig();const A=V(0,0),B=V(0,L*s),C=V(L*s,L*s),D=V(L*s,0);f.poly([A,B,C,D]);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);
  if(d===0){let u,v,x,S,mx;for(let t=0;t<60;t++){[u,v]=pick([[1,2],[1,2],[2,1],[1,3],[3,1],[2,3],[3,2]]);mx=Math.floor(L/Math.max(u,v));if(mx<3)continue;x=R(2,mx-1);if((u*v*x*x)%2)continue;S=u*v*x*x/2;break}if(!S)return null;const Pp=V(0,(L-u*x)*s),Q=V(v*x*s,L*s);f.poly([Pp,B,Q],{fill:'#e8e8e8'});f.dot(Pp).dot(Q);f.text(vadd(Pp,V(-3,0)),'P',{size:3.3});f.text(vadd(Q,V(0,3.6)),'Q',{size:3.3});
   return P(`1辺${L}cmの正方形ABCDがあります。点PはBを出発して辺BA上をAまで毎秒${u}cmで、点QはPと同時にBを出発して辺BC上をCまで毎秒${v}cmで動きます。ただし、どちらかが止まったら、もう一方も止まるものとします。△PBQの面積が${S}cm${sup(2)}になるのは、出発してから何秒後ですか。`,`${x}秒後`,eqLines(`${X} 秒後に BP = ${u===1?'':u}${X} cm、BQ = ${v===1?'':v}${X} cm`,`${fr(1,2)} × ${u===1?'':u}${X} × ${v===1?'':v}${X} = ${S}`,`${u*v===2?'':(u*v/2)%1?fr(u*v,2):u*v/2}${X}${sup(2)} = ${S}`,...(u*v===2?[]:[`${X}${sup(2)} = ${x*x}`]),`${X} = ±${x}`,`0 < ${X} ≦ ${mx===L/Math.max(u,v)?mx:fr(L,Math.max(u,v))} なので ${X} = ${x}`),{fig:f.svg()})}
  let r1,r2;do{r1=R(1,L-1);r2=L-r1}while(r1>=r2||(r1*r2)%2);
  if(d===1){const S=r1*r2/2;const x=r1;const P1=V(0,x*s),Q=V(x*s,L*s);f.poly([P1,B,Q],{fill:'#e8e8e8'});f.dot(P1).dot(Q);f.text(vadd(P1,V(-3,0)),'P',{size:3.3});f.text(vadd(Q,V(0,3.6)),'Q',{size:3.3});
   return P(`1辺${L}cmの正方形ABCDがあります。点PはAを出発して辺AB上をBまで、点QはPと同時にBを出発して辺BC上をCまで、どちらも毎秒1cmで動きます。△PBQの面積が${S}cm${sup(2)}になるのは、出発してから何秒後ですか。すべて答えなさい。`,`${r1}秒後と${r2}秒後`,eqLines(`${X} 秒後に AP = ${X} cm だから PB = (${L} − ${X}) cm、BQ = ${X} cm`,`${fr(1,2)}(${L} − ${X})${X} = ${S}`,`${X}${sup(2)} − ${L}${X} + ${2*S} = 0`,`(${X} − ${r1})(${X} − ${r2}) = 0`,`${X} = ${r1}、${r2}（どちらも 0 ≦ ${X} ≦ ${L} に合う）`),{fig:f.svg()})}
  const S=(L*L-r1*r2)/2;if(!Number.isInteger(S))return null;const P1=V(0,r1*s),Q=V(r1*s,L*s);f.poly([D,P1,Q],{fill:'#e8e8e8'});f.dot(P1).dot(Q);f.text(vadd(P1,V(-3,0)),'P',{size:3.3});f.text(vadd(Q,V(0,3.6)),'Q',{size:3.3});
  return P(`1辺${L}cmの正方形ABCDがあります。点PはAを出発して辺AB上をBまで、点QはPと同時にBを出発して辺BC上をCまで、どちらも毎秒1cmで動きます。△DPQの面積が${S}cm${sup(2)}になるのは、出発してから何秒後ですか。すべて答えなさい。`,`${r1}秒後と${r2}秒後`,eqLines(`${X} 秒後に AP = BQ = ${X} cm、PB = QC = (${L} − ${X}) cm`,`△DPQ = 正方形 − △DAP − △PBQ − △QCD`,`= ${L*L} − ${fr(1,2)}×${L}×${X} − ${fr(1,2)}(${L} − ${X})${X} − ${fr(1,2)}×${L}(${L} − ${X})`,`= ${fr(1,2)}${X}${sup(2)} − ${L/2}${X} + ${L*L/2}`,`${fr(1,2)}${X}${sup(2)} − ${L/2}${X} + ${L*L/2} = ${S}　→　${X}${sup(2)} − ${L}${X} + ${L*L-2*S} = 0`,`(${X} − ${r1})(${X} − ${r2}) = 0`,`${X} = ${r1}、${r2}（どちらも 0 ≦ ${X} ≦ ${L} に合う）`),{fig:f.svg()})}]
]);

/* --- 関数 y = ax² --- */
const AQ=[[1,1],[1,2],[2,1],[1,4],[1,3],[3,1],[2,3],[3,4]];
function aStr(a,v='x'){const [n,dd]=a;return (n<0?'−':'')+(Math.abs(n)===1&&dd===1?'':dd===1?Math.abs(n):fr(Math.abs(n),dd))+MI(v)+sup(2)}
function yeq(a){return Y+' = '+aStr(a)}
const av=(a,x)=>a[0]*x*x/a[1];
function parabFig(a,xr,yr,u,o={}){const f=plane(xr,yr,u,{grid:o.grid!==false,nums:o.nums,step:o.step||(o.grid===false?100:5)});plot(f,x=>av(a,x),xr[0]-0.2,xr[1]+0.2,{w:0.5});return f}
topic('t3_parab','中3','関数y＝ax²（グラフ・利用）','放',[
 ['graph','式とグラフ','通る1点の座標を代入して a を求める',d=>{
  if(d===0){const a=pick([[1,1],[2,1],[1,2],[-1,1],[-1,2]]);const p=pick(a[1]===2?[2,-2]:a[0]===2?[1,2,-1,-2]:[1,2,-1,-2]);const q=av(a,p);if(!Number.isInteger(q)||Math.abs(q)>8)return null;const ylo=Math.min(0,q)-1,yhi=Math.max(0,q)+1;
   const f=parabFig(a,[-4,4],[a[0]<0?-9:-1,a[0]<0?1:9],3.3,{step:2});const Pt=f.T(V(p,q));f.dot(Pt);f.seg(Pt,f.T(V(p,0)),{dash:'1 0.8',w:0.25,nob:1}).seg(Pt,f.T(V(0,q)),{dash:'1 0.8',w:0.25,nob:1});f.lab(Pt,'A',f.T(V(0,0)),3.2);
   return P(`右の図は、関数 ${Y} = ${MI('a')}${X}${sup(2)} のグラフで、点Aの座標は (${mn(p)}, ${mn(q)}) です。${MI('a')} の値を求めなさい。`,`${MI('a')} = ${fr(a[0],a[1])}`,eqLines(`${Y} = ${MI('a')}${X}${sup(2)} に ${X} = ${mn(p)}、${Y} = ${mn(q)} を代入`,`${mn(q)} = ${MI('a')} × ${pn(p)}${sup(2)} = ${cf(p*p)}${MI('a')}`,`${MI('a')} = ${fr(a[0],a[1])}`),{fig:f.svg()})}
  if(d===1){const a=pick(AQ.concat([[-1,2],[-2,1],[-1,3]]));const p=pick([2,3,4,6,-2,-3,-4,-6]);const q=av(a,p);if(!Number.isInteger(q))return null;const r=pick([1,2,3,4,5,6,-1,-2,-3,-4,-5,-6].filter(t=>Math.abs(t)!==Math.abs(p)));const yr=a[0]*r*r;
   return P(`${Y} は ${X} の2乗に比例し、${X} = ${mn(p)} のとき ${Y} = ${mn(q)} です。${Y} を ${X} の式で表しなさい。また、${X} = ${mn(r)} のときの ${Y} の値を求めなさい。`,`${yeq(a)}、${Y} = ${fr(yr,a[1])}`,eqLines(`${Y} = ${MI('a')}${X}${sup(2)} とおき、${X} = ${mn(p)}、${Y} = ${mn(q)} を代入して`,`${mn(q)} = ${MI('a')} × ${pn(p)}${sup(2)}`,`${p*p}${MI('a')} = ${mn(q)}`,`${MI('a')} = ${mn(q)} × ${fr(1,p*p)} = ${fr(a[0],a[1])}`,`${yeq(a)}`,`${X} = ${mn(r)} のとき ${Y} = ${a[1]===1&&Math.abs(a[0])===1?(a[0]<0?'−':''):fr(a[0],a[1])+' × '}${pn(r)}${sup(2)} = ${fr(yr,a[1])}`),{blanks:['式','yの値']})}
  const a=pick(AQ);let m,n;do{m=R(-4,3);n=R(m+1,6)}while(m===0||n===0||m+n===0);const k=a[0]*(m+n);
  return P(`関数 ${Y} = ${MI('a')}${X}${sup(2)} について、${X} の値が ${mn(m)} から ${mn(n)} まで増加するときの変化の割合は ${fPr(k,a[1])} です。${MI('a')} の値を求めなさい。`,`${MI('a')} = ${fr(a[0],a[1])}`,eqLines(`${X} = ${mn(m)} のとき ${Y} = ${cf(m*m)}${MI('a')}、${X} = ${mn(n)} のとき ${Y} = ${cf(n*n)}${MI('a')}`,`変化の割合 = (${cf(n*n)}${MI('a')} − ${cf(m*m)}${MI('a')}) ÷ (${mn(n)} − ${pn(m)}) = ${cf((n*n-m*m)/(n-m))}${MI('a')}`,...(m+n===1?[]:[`${cf(m+n)}${MI('a')} = ${fr(k,a[1])}`]),`${MI('a')} = ${m+n===1?'':(k<0?'('+fr(k,a[1])+')':fr(k,a[1]))+' × '+(m+n<0?'('+fr(1,m+n)+')':fr(1,m+n))+' = '}${fr(a[0],a[1])}`),{})}],
 ['range','変域と変化の割合','グラフをかいて最大・最小を読む（0をふくむときに注意）',d=>{
  const a=pick(d===0?[[1,1],[2,1],[1,2],[-1,1],[-2,1]]:AQ.concat([[-1,1],[-1,2],[-2,1],[-1,4]]));
  if(d<2){let m,n;if(d===0){m=R(1,4);n=R(m+1,6);if(R(0,1)){[m,n]=[-n,-m]}}else{m=R(-5,-1);n=R(1,5)}
   const y1=av(a,m),y2=av(a,n);if(!Number.isInteger(y1*a[1])||!Number.isInteger(y2*a[1]))return null;let lo,hi;if(m<0&&n>0){const e=Math.abs(m)>Math.abs(n)?m:n;if(a[0]>0){lo=[0,1];hi=[a[0]*e*e,a[1]]}else{hi=[0,1];lo=[a[0]*e*e,a[1]]}}else{const v=[[a[0]*m*m,a[1]],[a[0]*n*n,a[1]]].sort((p,q)=>p[0]-q[0]);lo=v[0];hi=v[1]}
   const rate=[a[0]*(m+n),a[1]];
   return P(`関数 ${yeq(a)} について、次の問いに答えなさい。<br>(1) ${X} の変域が ${mn(m)} ≦ ${X} ≦ ${mn(n)} のとき、${Y} の変域を求めなさい。<br>(2) ${X} の値が ${mn(m)} から ${mn(n)} まで増加するときの変化の割合を求めなさい。`,`(1) ${fr(...lo)} ≦ ${Y} ≦ ${fr(...hi)}　(2) ${fr(...rate)}`,eqLines(m<0&&n>0?`(1) ${X} = 0 をふくむので、${a[0]>0?'最小値':'最大値'}は ${X} = 0 のときの 0。${a[0]>0?'最大値':'最小値'}は、絶対値の大きい ${X} = ${mn(Math.abs(m)>Math.abs(n)?m:n)} のときの ${fr(a[0]>0?hi[0]:lo[0],a[1])}`:`(1) ${X} = ${mn(m)} のとき ${Y} = ${fr(a[0]*m*m,a[1])}、${X} = ${mn(n)} のとき ${Y} = ${fr(a[0]*n*n,a[1])}`,`(2) (${fr(a[0]*n*n,a[1])} − ${fp(a[0]*m*m,a[1])}) ÷ (${mn(n)} − ${pn(m)}) = ${fr(...rate)}`),{blanks:['(1)','(2)']})}
  let m=R(-6,-1),n=R(1,6);const e=Math.abs(m)>Math.abs(n)?m:n;const sgn=pick([1,1,-1]);const A0=pick([[1,1],[1,2],[1,3],[1,4],[2,1],[3,1]]);const a2=[sgn*A0[0],A0[1]];const top=a2[0]*e*e;if(top%a2[1])return null;const Q=top/a2[1];
  return P(`関数 ${Y} = ${MI('a')}${X}${sup(2)} について、${X} の変域が ${mn(m)} ≦ ${X} ≦ ${mn(n)} のとき、${Y} の変域は ${sgn>0?`0 ≦ ${Y} ≦ ${Q}`:`${mn(Q)} ≦ ${Y} ≦ 0`} です。${MI('a')} の値を求めなさい。`,`${MI('a')} = ${fr(...a2)}`,eqLines(`${X} = 0 をふくむので ${sgn>0?'最小値':'最大値'}が 0。${sgn>0?'最大値':'最小値'} ${mn(Q)} は、絶対値の大きい ${X} = ${mn(e)} のとき`,`${mn(Q)} = ${MI('a')} × ${pn(e)}${sup(2)}`,...((e)*(e)===1?[`${MI('a')} = ${fr(...a2)}`]:[`${(e)*(e)}${MI('a')} = ${mn(Q)}`,`${MI('a')} = ${pn(Q)} × ${fr(1,(e)*(e))} = ${fr(...a2)}`])),{})}],
 ['cross','放物線と直線','交点の座標 → 直線の式 → 面積の順に求める',d=>{
  const a=pick([[1,1],[1,2],[1,4]]);const st=a[1]===1?1:2;let p,q;do{p=-st*R(1,a[1]===1?3:a[1]===2?2:3);q=st*R(1,a[1]===1?3:a[1]===2?2:3)}while(p===-q||(d===2&&p+q===0));
  const yp=av(a,p),yq=av(a,q);const m=a[0]*(p+q)/a[1],b=-a[0]*p*q/a[1];if(!Number.isInteger(m*2)||!Number.isInteger(b))return null;
  const ymax=Math.max(yp,yq),xr=[Math.min(p,-1)-1,Math.max(q,1)+1];const u=Math.min(4.2,40/(ymax+2),56/(xr[1]-xr[0]));
  const f=plane(xr,[-1,Math.ceil(ymax)+1],u,{grid:false,nums:false});plot(f,x=>av(a,x),xr[0],xr[1],{w:0.5});plot(f,x=>m*x+b,xr[0],xr[1],{w:0.4});
  const A=f.T(V(p,yp)),B=f.T(V(q,yq)),O=f.T(V(0,0));f.dot(A).dot(B);f.text(vadd(A,V(-3,-1.5)),'A',{size:3.3});f.text(vadd(B,V(3,-1.5)),'B',{size:3.3});
  const mS=Number.isInteger(m)?m:[m*2,2];const lineStr=Y+' = '+(Array.isArray(mS)?lin([mS[0],2],b):lin(mS,b));
  const head=`右の図のように、関数 ${yeq(a)} のグラフ上に2点A、Bがあり、点Aの ${X} 座標は ${mn(p)}、点Bの ${X} 座標は ${mn(q)} です。`;
  const s1=eqLines(`A(${mn(p)}, ${fr(a[0]*p*p,a[1])})、B(${mn(q)}, ${fr(a[0]*q*q,a[1])})`,`傾き = (${fr(a[0]*q*q,a[1])} − ${fr(a[0]*p*p,a[1])}) ÷ (${mn(q)} − ${pn(p)}) = ${frT(m*2,2)}`,`${Y} = ${Number.isInteger(m)?cf(m):fr(m*2,2)}${X} + ${MI('b')} に B の座標を代入して`,`${fr(a[0]*q*q,a[1])} = ${Number.isInteger(m)?mn(m):fr(m*2,2)} × ${pn(q)} + ${MI('b')}`,`${MI('b')} = ${fr(a[0]*q*q,a[1])} − ${Number.isInteger(m*q)?pn(m*q):(m*q<0?'('+fr(m*q*2,2)+')':fr(m*q*2,2))} = ${mn(b)}`);
  if(d===0)return P(head+'2点A、Bを通る直線の式を求めなさい。',lineStr,s1,{fig:f.svg()});
  f.seg(O,A,{w:0.35}).seg(O,B,{w:0.35});const S=Math.abs(b)*(q-p)/2;
  if(d===1)return P(head+'△OABの面積を求めなさい。ただし、座標の1目もりを1cmとします。',`${dec(S,S%1?1:0)}cm${sup(2)}`,eqLines(s1,`直線ABと ${Y} 軸の交点を C(0, ${mn(b)}) とすると`,`△OAB = △OAC + △OBC = ${fr(1,2)} × ${b} × ${Math.abs(p)} + ${fr(1,2)} × ${b} × ${q} = ${dec(S,S%1?1:0)}（cm${sup(2)}）`),{fig:f.svg()});
  const Mx=(p+q)/2,My=(yp+yq)/2;const k=[My*2*a[1],Mx*2*a[1]];
  return P(head+'原点Oを通り、△OABの面積を2等分する直線の式を求めなさい。',`${Y} = ${k[0]%k[1]===0?cf(k[0]/k[1]):fr(k[0],k[1])}${X}`,eqLines(s1,'原点を通り△OABの面積を2等分する直線は、辺ABの中点Mを通る',`M の座標は ((${mn(p)} + ${mn(q)}) ÷ 2, (${fr(a[0]*p*p,a[1])} + ${fr(a[0]*q*q,a[1])}) ÷ 2) = (${frT(p+q,2)}, ${frT(My*2*a[1],2*a[1])})`,(p+q)===2?`傾きは ${frT(k[0],k[1])}（中点のx座標が 1 なので、y座標がそのまま傾きになる）`:`傾きは ${frT(My*2*a[1],2*a[1])} ${(p+q)%2?'× '+(p+q<0?'('+frT(2,p+q)+')':frT(2,p+q)):'÷ '+(p+q<0?'('+frT(p+q,2)+')':frT(p+q,2))} = ${frT(k[0],k[1])}`),{fig:f.svg()})}],
 ['use','y＝ax²の利用','表の数をよみ、式にあてはめる',d=>{
  if(d===0){const c=pick([['物を落とすとき、落ち始めてから','秒間に落ちる距離',5,[2,3,4,5,6],'落ちる','落ち始めてから'],['斜面でボールを転がすとき、転がり始めてから','秒間に転がる距離',2,[2,3,4,5,6,7,8],'転がる','転がり始めてから'],['斜面でボールを転がすとき、転がり始めてから','秒間に転がる距離',3,[2,3,4,5,6],'転がる','転がり始めてから']]);const a=c[2],t=pick(c[3]),D=a*t*t;const head=`${c[0]} ${X} ${c[1]}を ${Y} m とすると、${Y} = ${a}${X}${sup(2)} という関係があります。`;
   if(R(0,1))return P(head+`${D}m ${c[4]}のは、${c[5]}何秒後ですか。`,`${t}秒後`,eqLines(`${D} = ${a}${X}${sup(2)}`,`${X}${sup(2)} = ${t*t}`,`${X} ＞ 0 より　${X} = ${t}`));
   return P(head+`${c[5]}${t}秒間に何m ${c[4]}か求めなさい。`,`${D}m`,eqLines(`${Y} = ${a}${X}${sup(2)} に ${X} = ${t} を代入して`,`${Y} = ${a} × ${t}${sup(2)} = ${D}`))}
  if(d===1){const a=pick([[2,1],[3,1],[1,2],[1,4]]);let t1,t2;do{t1=R(0,4);t2=R(t1+1,8)}while(!Number.isInteger(a[0]*(t1+t2)/a[1]*2));const v=a[0]*(t1+t2)/a[1];
   return P(`ボールが斜面を転がり始めてから ${X} 秒間に転がる距離を ${Y} m とすると、${yeq(a)} という関係があります。転がり始めて${t1}秒後から${t2}秒後までの平均の速さを求めなさい。`,`秒速${dec(v,v%1?1:0)}m`,eqLines(`${X} = ${t1} のとき ${Y} = ${a[0]===1&&a[1]===1?'':fr(a[0],a[1])+' × '}${t1}${sup(2)} = ${fr(a[0]*t1*t1,a[1])}`,`${X} = ${t2} のとき ${Y} = ${a[0]===1&&a[1]===1?'':fr(a[0],a[1])+' × '}${t2}${sup(2)} = ${fr(a[0]*t2*t2,a[1])}`,`平均の速さ = 進んだ距離 ÷ 時間 = (${fr(a[0]*t2*t2,a[1])} − ${fr(a[0]*t1*t1,a[1])}) ÷ (${t2} − ${t1}) = ${dec(v,v%1?1:0)}（m/秒）`))}
  const a=pick([[1,2],[1,1],[1,4]]);let x0,v,D0;do{x0=R(4,16);v=R(1,4);D0=a[0]*x0*x0/a[1]-v*x0}while(D0<=0||!Number.isInteger(D0)||D0>80);
  const c=a[1]*v,e=a[1]*D0;
  return P(`ボールが斜面を転がり始めてから ${X} 秒間に転がる距離を ${Y} m とすると、${yeq(a)} という関係があります。ボールが転がり始めると同時に、ボールより${D0}m先の地点を、自転車が同じ向きに秒速${v}mで通過しました。ボールが自転車に追いつくのは、転がり始めてから何秒後ですか。`,`${x0}秒後`,eqLines(`${X} 秒後に、ボールは ${aStr(a)} m、自転車はボールの出発点から (${cf(v)}${X} + ${D0}) m のところにいる`,`${aStr(a)} = ${cf(v)}${X} + ${D0}`,`${X}${sup(2)} − ${cf(c)}${X} − ${e} = 0`,`(${X} − ${x0})(${X} + ${e/x0}) = 0`,`${X} ＞ 0 より　${X} = ${x0}`))}]
]);

/* --- 相似 --- */
function triPts(b,c,angB,s){/* BC=b（底辺）, AB=c, ∠B=angB(度)。B左下 */const B=V(0,0),C=V(b*s,0);const t=angB*Math.PI/180;const A=V(c*s*Math.cos(t),-c*s*Math.sin(t));return {A,B,C}}
topic('t3_sim','中3','相似な図形','相',[
 ['cond','相似な三角形と辺の長さ','対応する頂点の順に辺の比をとる',d=>{
  if(d===0){const T=pick([[3,4,5],[4,5,6],[2,3,4],[5,6,8],[3,5,6],[4,6,7]]);const k=pick([[3,2],[2,1],[5,2],[3,1],[4,3]]);const [ab,bc,ca]=T.map(v=>v*k[1]);const [de,ef,fd]=T.map(v=>v*k[0]);
   const g=(t,s0,x0,lab)=>{const angB=Math.acos((t[0]*t[0]+t[1]*t[1]-t[2]*t[2])/(2*t[0]*t[1]))*180/Math.PI;const {A,B,C}=triPts(t[1],t[0],angB,s0);return [A,B,C].map(p=>vadd(p,V(x0,0)))};
   const s=Math.min(4,52/(bc+ef));const f=new Fig();const P1=g([ab,bc,ca],s,0),P2=g([de,ef,fd],s,bc*s+14);
   f.poly(P1).poly(P2);['A','B','C'].forEach((n,i)=>f.lab(P1[i],n,P1));['D','E','F'].forEach((n,i)=>f.lab(P2[i],n,P2));
   f.side(P1[0],P1[1],ab+'cm',P1[2],3,{size:3});f.side(P1[1],P1[2],bc+'cm',P1[0],3,{size:3});f.side(P2[0],P2[1],de+'cm',P2[2],3,{size:3});f.side(P2[1],P2[2],MI('x')+'cm',P2[0],3,{size:3});
   return P(`右の図で、△ABC ∽ △DEF です。${X} の値を求めなさい。`,`${X} = ${frT(ef*1,1)}`,eqLines(`AB : DE = BC : EF より`,`${ab} : ${de} = ${bc} : ${X}`,`${ab}${X} = ${de*bc}`,`${X} = ${frT(ef,1)}`),{fig:f.svg()})}
  if(d===1){let ac,ab;do{ac=R(4,12);ab=R(ac+1,20)}while((ac*ac)%ab!==0||ac*ac/ab>=ab-1);const ad=ac*ac/ab;const askDB=R(0,1);
   const s=Math.min(4.5,44/ab);const angA=R(50,70);const A=V(0,0),B=V(ab*s,0),t=-angA*Math.PI/180,C=V(ac*s*Math.cos(t),ac*s*Math.sin(t)),D=V(ad*s,0);const f=new Fig();f.poly([A,B,C]).seg(C,D);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.text(vadd(D,V(0,3.6)),'D',{size:3.3});
   f.ang(B,C,A,'',{r:5});f.ang(C,A,D,'',{r:5});f.side(A,C,ac+'cm',B,3,{size:3});f.text(V(ab*s/2,7.5),`AB = ${ab}cm`,{size:3});
   return P(`右の図の△ABCで、点Dは辺AB上の点で、∠ACD = ∠ABC です。AB = ${ab}cm、AC = ${ac}cm のとき、${askDB?'DB':'AD'}の長さを求めなさい。`,`${askDB?ab-ad:ad}cm`,eqLines(`△ACD と △ABC で、∠ACD = ∠ABC（仮定）、∠A は共通`,`2組の角がそれぞれ等しいので △ACD ∽ △ABC`,`AD : AC = AC : AB　→　AD : ${ac} = ${ac} : ${ab}`,`AD = ${ac*ac} ÷ ${ab} = ${ad}（cm）`,...(askDB?[`DB = AB − AD = ${ab} − ${ad} = ${ab-ad}（cm）`]:[])),{fig:f.svg()})}
  const [p,q,h]=pick([[1,4,2],[2,8,4],[4,9,6],[1,9,3],[3,12,6],[4,16,8],[9,16,12],[2,18,6]]);const s=50/(p+q);const A=V(0,0),B=V((p+q)*s,0),H=V(p*s,0),C=V(p*s,-h*s);const f=new Fig();f.poly([A,B,C]).seg(C,H);f.right(H,B,C,1.8);f.right(C,A,B,1.8);f.text(vadd(A,V(-3.2,1.1)),'A',{size:3.4});f.text(vadd(B,V(3.2,1.1)),'B',{size:3.4});f.lab(C,'C',H);f.text(vadd(H,V(2.4,3.6)),'H',{size:3.3});f.side(A,H,p+'cm',C,5.6,{size:3});f.side(H,B,q+'cm',C,5.6,{size:3});
  return P(`右の図のように、∠ACB = 90° の直角三角形ABCの頂点Cから辺ABに垂線CHをひきます。AH = ${p}cm、HB = ${q}cm のとき、CHの長さを求めなさい。`,`${h}cm`,eqLines(`△ACH と △CBH で、∠AHC = ∠CHB = 90°`,`∠CAH = 90° − ∠ACH = ∠BCH`,`2組の角がそれぞれ等しいので △ACH ∽ △CBH`,`AH : CH = CH : BH　→　CH${sup(2)} = ${p} × ${q} = ${p*q}`,`CH ＞ 0 より　CH = ${h}（cm）`),{fig:f.svg()})}],
 ['para','平行線と線分の比','DE∥BC なら AD : AB = AE : AC = DE : BC',d=>{const f=new Fig();
  if(d<2){let m,n,k;do{m=R(2,6);n=R(1,6);k=R(1,3)}while(gcd(m,n)!==1||n*k<2||m*k>12);const AD=m*k,DB=n*k;let de,bc;for(let t=0;t<30;t++){de=m*R(1,4);bc=de*(m+n)/m;if(bc>=0.7*(AD+DB)&&bc<=1.5*(AD+DB))break}if(!(bc>=0.7*(AD+DB)&&bc<=1.5*(AD+DB))){if(d===0)return null;bc=(AD+DB)*1.1}if(!Number.isInteger(bc*2)&&d===0)return null;
   const AB=AD+DB;const s=Math.min(4.2,40/Math.max(AB,bc));const angB=R(55,72);const {A,B,C}=triPts(bc,AB,angB,s);const t=AD/AB;const D=vadd(A,vmul(vsub(B,A),t)),E=vadd(A,vmul(vsub(C,A),t));if(Math.min(AD,DB)*s<9)return null;
   f.poly([A,B,C]).seg(D,E);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.lab(D,'D',E,3.2);f.lab(E,'E',D,3.2);parMark(f,D,E);parMark(f,B,C);
   const nr=(P1,P2,k)=>vadd(P1,vmul(vsub(P2,P1),k));f.side(A,nr(A,D,0.8),AD+'cm',C,4.2,{size:3});f.side(nr(D,B,0.2),B,DB+'cm',C,4.2,{size:3});
   if(d===0){f.side(nr(D,E,0.5),E,de+'cm',A,2.6,{size:3});f.side(nr(B,C,0.5),C,MI('x')+'cm',A,3,{size:3});
    return P(`右の図で、DE ∥ BC です。${X} の値を求めなさい。`,`${X} = ${frT(bc*2,2)}`,eqLines(`DE ∥ BC より △ADE ∽ △ABC`,`AD : AB = DE : BC`,`${AD} : ${AB} = ${de} : ${X}`,`${AD}${X} = ${AB*de}`,`${X} = ${frT(bc*2,2)}`),{fig:f.svg()})}
   const ae=m*R(1,3),ec=ae*n/m;if(!Number.isInteger(ec*2))return null;f.side(A,nr(A,E,0.8),ae+'cm',B,3.6,{size:3});f.side(nr(E,C,0.2),C,MI('x')+'cm',B,3.6,{size:3});
   return P(`右の図で、DE ∥ BC です。${X} の値を求めなさい。`,`${X} = ${frT(ec*2,2)}`,eqLines(`DE ∥ BC より AD : DB = AE : EC`,`${AD} : ${DB} = ${ae} : ${X}`,`${AD}${X} = ${DB*ae}`,`${X} = ${frT(ec*2,2)}`),{fig:f.svg()})}
  let a,b,c;do{a=R(2,8);b=R(2,9);c=R(2,9)}while(a===b||!Number.isInteger(b*c/a*2)||b*c/a>16);const x=b*c/a;
  const hs=Math.min(3,44/(a+b));const H1=a*hs,H2=b*hs;const y0=0,y1=H1,y2=H1+H2;const L1=y=>V(12-0.3*y,y);
  const pA=L1(y0),pB=L1(y1),pC=L1(y2);const q0=V(32,y0);const dir=vunit(V(0.32,1));const q1=vadd(q0,vmul(dir,H1/dir.y)),q2=vadd(q0,vmul(dir,(H1+H2)/dir.y));
  for(const yy of [y0,y1,y2])f.seg(V(-8,yy),V(56,yy),{w:0.4});f.text(V(59,y0),'ℓ',{size:3.4,italic:1});f.text(V(59,y1),'m',{size:3.4,italic:1});f.text(V(59,y2),'n',{size:3.4,italic:1});
  f.seg(vadd(pA,vmul(vsub(pB,pA),-0.25)),vadd(pC,vmul(vsub(pC,pB),0.25)),{w:0.35});f.seg(vadd(q0,vmul(dir,-5)),vadd(q2,vmul(dir,5)),{w:0.35});
  f.side(pA,pB,a+'cm',q0,3.2,{size:3});f.side(pB,pC,b+'cm',q0,3.2,{size:3});f.side(q0,q1,c+'cm',pA,3.2,{size:3});f.side(q1,q2,MI('x')+'cm',pA,3.2,{size:3});
  return P(`右の図で、3つの直線 ℓ、m、n は平行です。${X} の値を求めなさい。`,`${X} = ${frT(x*2,2)}`,eqLines(`平行線で区切られた線分の比は等しいので`,`${a} : ${b} = ${c} : ${X}`,`${a}${X} = ${b*c}`,`${X} = ${frT(x*2,2)}`),{fig:f.svg()})}],
 ['mid','中点連結定理','中点を結ぶ線分は、残りの辺に平行で長さは半分',d=>{const f=new Fig();
  if(d===0){const bc=R(5,18),angB=R(55,75),ang=R(40,70);const AB=R(8,14);const s=Math.min(4.2,40/Math.max(bc,AB));const {A,B,C}=triPts(bc,AB,angB,s);const D=vmid(A,B),E=vmid(A,C);f.poly([A,B,C]).seg(D,E);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.lab(D,'D',E);f.lab(E,'E',D);f.tick(A,D).tick(D,B).tick(A,E,2).tick(E,C,2);const rev=R(0,2)===0;if(rev)f.side(D,E,(bc/2)+'cm',A,2.6,{size:3});else f.side(B,C,bc+'cm',A,3,{size:3});
   const angC=Math.round(Math.acos(vdot(vunit(vsub(A,C)),vunit(vsub(B,C))))*180/Math.PI);
   if(rev)return P(`右の図の△ABCで、点D、Eはそれぞれ辺AB、ACの中点です。DE = ${bc/2}cm のとき、BCの長さを求めなさい。また、DEとBCの位置の関係を記号で表しなさい。`,`BC = ${bc}cm、DE ∥ BC`,eqLines(`中点連結定理より DE = ${fr(1,2)}BC、DE ∥ BC`,`BC = 2DE = 2 × ${bc/2} = ${bc}（cm）`),{fig:f.svg(),blanks:['BCの長さ','位置の関係']});
   return P(`右の図の△ABCで、点D、Eはそれぞれ辺AB、ACの中点です。BC = ${bc}cm のとき、DEの長さを求めなさい。また、DEとBCの位置の関係を記号で表しなさい。`,`DE = ${bc/2}cm、DE ∥ BC`,eqLines(`中点連結定理より`,`DE = ${fr(1,2)}BC = ${fr(1,2)} × ${bc} = ${bc/2}（cm）`,`DE ∥ BC`),{fig:f.svg(),blanks:['DEの長さ','位置の関係']})}
  let ad,bc;do{ad=R(3,10);bc=R(ad+2,18)}while((ad+bc)%2||(bc-ad)%2);const s=Math.min(4.2,48/bc);const h=R(10,14)*s/2.4*2;const off=R(1,(bc-ad))*s*0.5;
  const B=V(0,0),C=V(bc*s,0),A=V(off,-h),D=V(off+ad*s,-h);const E=vmid(A,B),F=vmid(D,C);f.poly([A,B,C,D]).seg(E,F);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,D]);f.lab(C,'C',[A,D]);f.lab(D,'D',[B,C]);f.lab(E,'E',F);f.lab(F,'F',E);f.tick(A,E).tick(E,B).tick(D,F,2).tick(F,C,2);parMark(f,A,D);parMark(f,B,C);
  f.side(A,D,ad+'cm',B,2.8,{size:3});f.side(B,C,bc+'cm',A,3,{size:3});
  if(d===1){f.seg(A,C,{w:0.3});const G=vint(E,F,A,C);f.lab(G,'G',B,3);
   return P(`右の図で、四角形ABCDは AD ∥ BC の台形で、点E、Fはそれぞれ辺AB、DCの中点で、対角線ACとEFの交点をGとします。AD = ${ad}cm、BC = ${bc}cm のとき、EFの長さを求めなさい。`,`${(ad+bc)/2}cm`,eqLines(`△ABC で中点連結定理より EG = ${fr(1,2)}BC = ${fr(bc,2)}（cm）`,`△CDA で中点連結定理より GF = ${fr(1,2)}AD = ${fr(ad,2)}（cm）`,`EF = ${fr(bc,2)} + ${fr(ad,2)} = ${(ad+bc)/2}（cm）`),{fig:f.svg()})}
  f.seg(A,C,{w:0.3}).seg(B,D,{w:0.3});const G=vint(E,F,B,D),H=vint(E,F,A,C);f.text(vadd(G,V(-0.6,-2.8)),'G',{size:3.1});f.text(vadd(H,V(0.6,-2.8)),'H',{size:3.1});
  return P(`右の図で、四角形ABCDは AD ∥ BC の台形で、点E、Fはそれぞれ辺AB、DCの中点です。EFと対角線BD、ACとの交点をそれぞれG、Hとします。AD = ${ad}cm、BC = ${bc}cm のとき、GHの長さを求めなさい。`,`${(bc-ad)/2}cm`,eqLines(`△ABC で中点連結定理より EH = ${fr(1,2)}BC = ${fr(bc,2)}（cm）`,`△BDA で中点連結定理より EG = ${fr(1,2)}AD = ${fr(ad,2)}（cm）`,`GH = EH − EG = ${fr(bc,2)} − ${fr(ad,2)} = ${(bc-ad)/2}（cm）`),{fig:f.svg()})}],
 ['ratio','面積比と体積比','相似比 m : n → 面積比 m² : n²、体積比 m³ : n³',d=>{
  if(d===0){const m=R(1,4),n=R(m+1,6);if(gcd(m,n)!==1)return null;const S=m*m*R(1,4);const T=S/(m*m)*n*n;
   return P(`相似な2つの図形F、Gがあり、相似比は ${m} : ${n} です。Fの面積が${S}cm${sup(2)}のとき、Gの面積を求めなさい。`,`${T}cm${sup(2)}`,eqLines(`面積比は ${m}${sup(2)} : ${n}${sup(2)} = ${m*m} : ${n*n}`,`${S} : G = ${m*m} : ${n*n}`,`G = ${S} × ${n*n}${m*m===1?'':' ÷ '+m*m} = ${T}（cm${sup(2)}）`))}
  if(d===1){let m,n;do{m=R(1,4);n=R(1,4)}while(gcd(m,n)!==1);const S=m*m*R(1,5);const big=S/(m*m)*(m+n)**2,trap=big-S;
   const f=new Fig();const AB=(m+n)*3,s=Math.min(4.2,40/AB);const {A,B,C}=triPts(AB*1.1,AB,R(58,70),s);const t=m/(m+n);const D=vadd(A,vmul(vsub(B,A),t)),E=vadd(A,vmul(vsub(C,A),t));f.poly([D,B,C,E],{fill:'#e8e8e8'});f.poly([A,B,C]).seg(D,E);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.lab(D,'D',E,3.2);f.lab(E,'E',D,3.2);parMark(f,D,E);parMark(f,B,C);
   return P(`右の図で、DE ∥ BC、AD : DB = ${m} : ${n} です。△ADE の面積が${S}cm${sup(2)}のとき、四角形DBCE（色のついた部分）の面積を求めなさい。`,`${trap}cm${sup(2)}`,eqLines(`△ADE ∽ △ABC で、相似比は AD : AB = ${m} : ${m+n}`,`面積比は ${m*m} : ${(m+n)**2}`,`△ADE : △ABC = ${m*m} : ${(m+n)**2} より　△ABC = ${S} × ${fr((m+n)**2,m*m).replace(/^(\d+)$/,'$1')} = ${big}（cm${sup(2)}）`,`四角形DBCE = ${big} − ${S} = ${trap}（cm${sup(2)}）`),{fig:f.svg()})}
  let m,n;do{m=R(1,3);n=R(1,3)}while(gcd(m,n)!==1);const V0=m**3*R(1,4)*pick([1,2,3]);const big=V0/m**3*(m+n)**3,fr2=big-V0;
  const {f,rx,ry,H}=cylFig(4,8,4.2,1);const t=m/(m+n);const yc=-H*(1-t),rc=rx*t,ryc=ry*t;f.path(`M${-rc} ${yc} A${rc} ${ryc} 0 0 0 ${rc} ${yc}`,{w:0.4});f.path(`M${-rc} ${yc} A${rc} ${ryc} 0 0 1 ${rc} ${yc}`,{w:0.3,dash:'1.2 1'});f.text(V(rx+3,-H*(1-t/2)),`${m}`,{size:3,anchor:'start'});f.text(V(rx+3,-H*(1-t)/2),`${n}`,{size:3,anchor:'start'});f.seg(V(rx+1.5,-H),V(rx+1.5,0),{w:0.2,dash:'0.8 0.8'});f.seg(V(rx+0.5,yc),V(rx+2.5,yc),{w:0.25});
  return P(`右の図のように、円錐を、高さを頂点から ${m} : ${n} に分ける点を通り底面に平行な平面で切り、2つの立体に分けました。上の小さい円錐の体積が${V0}cm${sup(3)}のとき、下の立体の体積を求めなさい。`,`${fr2}cm${sup(3)}`,eqLines(`小さい円錐ともとの円錐は相似で、相似比は ${m} : ${m+n}`,`体積比は ${m**3} : ${(m+n)**3}`,`もとの円錐 = ${V0} × ${(m+n)**3}${m**3===1?'':' ÷ '+m**3} = ${big}（cm${sup(3)}）`,`下の立体 = ${big} − ${V0} = ${fr2}（cm${sup(3)}）`),{fig:f.svg()})}]
]);

/* --- 円周角 --- */
const CR=19;const cp=deg=>V(CR*Math.cos(deg*Math.PI/180),-CR*Math.sin(deg*Math.PI/180));
function circBase(){const f=new Fig();f.circ(V(0,0),CR,{w:0.4});return f}
function cl(f,p,s){f.lab(p,s,V(0,0),3.4)}
topic('t3_circ','中3','円周角の定理','円',[
 ['angle','円周角と中心角','同じ弧の円周角は中心角の半分',d=>{const f=circBase();const O=V(0,0);
  if(d===0){const x=R(25,70);const tA=-90-x-R(0,20),tB=tA+2*x;const tC=tA+2*x+R(60,(360-2*x)-60);const A=cp(tA),B=cp(tB),C=cp(tC);f.seg(O,A).seg(O,B).seg(C,A).seg(C,B);f.dot(O,{r:0.6});f.lab(O,'O',vmid(A,B),4.6,{size:3.2});cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');
   if(R(0,1)){f.ang(O,A,B,(2*x)+'°',{r:4});f.ang(C,A,B,'x',{r:5});return P('右の図で、点Oは円の中心です。∠x の大きさを求めなさい。',x+'°',`∠x は弧ABに対する円周角なので、中心角 ∠AOB の半分。∠x = ${2*x}° ÷ 2 = ${x}°`,{fig:f.svg()})}
   f.ang(O,A,B,'x',{r:4});f.ang(C,A,B,x+'°',{r:5});return P('右の図で、点Oは円の中心です。∠x の大きさを求めなさい。',(2*x)+'°',`中心角は同じ弧に対する円周角の2倍。∠x = ${x}° × 2 = ${2*x}°`,{fig:f.svg()})}
  if(d===1){if(R(0,1)){const a=R(20,65);const A=cp(180),B=cp(0);const tC=180-2*(90-a);const C=cp(tC);f.seg(A,B).seg(A,C).seg(C,B);f.dot(O,{r:0.6});f.text(V(0,3.4),'O',{size:3.2});cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');f.ang(A,C,B,a+'°',{r:6});f.ang(B,A,C,'x',{r:5});
    return P('右の図で、線分ABは円Oの直径です。∠x の大きさを求めなさい。',(90-a)+'°',eqLines('直径に対する円周角は 90° なので ∠ACB = 90°',`∠x = 180° − 90° − ${a}° = ${90-a}°`),{fig:f.svg()})}
   const a=R(20,65);const c=180-2*a;const tA=-90-c/2-R(-15,15),tB=tA+c;if(c>150)return null;const tC=tB+R(50,Math.max(55,360-c-50));const A=cp(tA),B=cp(tB),C=cp(tC);f.seg(O,A).seg(O,B).seg(A,B).seg(C,A).seg(C,B);f.dot(O,{r:0.6});f.lab(O,'O',vmid(A,B),3.2,{size:3.2});cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');f.ang(A,O,B,a+'°',{r:5});f.ang(C,A,B,'x',{r:5.4});
   return P('右の図で、点Oは円の中心です。∠x の大きさを求めなさい。',(90-a)+'°',eqLines(`OA = OB より △OAB は二等辺三角形なので ∠OBA = ${a}°`,`∠AOB = 180° − ${a}° × 2 = ${c}°`,`∠x = ${c}° ÷ 2 = ${90-a}°`),{fig:f.svg()})}
  if(R(0,1)){const al=R(20,45),be=R(20,45);/* A,B,C,D 反時計回り。弧BC=2al, 弧AD=2be */const tA=210,tB=tA+R(70,100),tC=tB+2*al;const tD2=tA+360-2*be;if(tD2<tC+40)return null;
   const A=cp(tA),B=cp(tB),C=cp(tC),D=cp(tD2);const Pp=vint(A,C,B,D);f.poly([A,B,C,D]).seg(A,C).seg(B,D);cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');cl(f,D,'D');f.lab(Pp,'P',vmid(A,B),3.2,{size:3.2});f.ang(D,B,C,al+'°',{r:6});f.ang(B,A,D,be+'°',{r:6});f.ang(Pp,B,C,'x',{r:3.6});
   return P('右の図で、4点A、B、C、Dは円周上にあり、線分ACとBDの交点をPとします。∠x の大きさを求めなさい。',(al+be)+'°',eqLines(`弧BCに対する円周角は等しいので ∠BAC = ∠BDC = ${al}°`,`△ABP で、∠x は ∠BAP と ∠ABP の和（外角）`,`∠x = ${al}° + ${be}° = ${al+be}°`),{fig:f.svg()})}
  const A2=cp(180),B2=cp(0);const tC=2*R(105,125),tD=R(50,130);const C=cp(tC);const D=cp(tD);const angB=(tC-180)/2;
  f.seg(A2,B2).seg(A2,C).seg(B2,C).seg(A2,D).seg(D,C);f.dot(O,{r:0.6});f.text(V(0,-3),'O',{size:3.2});cl(f,A2,'A');cl(f,B2,'B');cl(f,C,'C');cl(f,D,'D');f.ang(D,A2,C,angB+'°',{r:6});f.ang(A2,B2,C,'x',{r:6.5});
  return P('右の図で、線分ABは円Oの直径で、点C、Dは円周上の点です。∠x の大きさを求めなさい。',(90-angB)+'°',eqLines(`弧ACに対する円周角なので ∠ABC = ∠ADC = ${angB}°`,`ABは直径なので ∠ACB = 90°`,`△ABC で ∠x = ∠BAC = 180° − 90° − ${angB}° = ${90-angB}°`),{fig:f.svg()})}],
 ['arc','弧と円周角','円周角の大きさは弧の長さに比例する',d=>{const f=circBase();
  if(d===0){const a=R(20,40);const tA=200,tB=tA+2*a,tC=tB+R(30,60),tD=tC+2*a;if(tD>tA+300)return null;const tE=(tD+tA+360)/2;const [A,B,C,D,E]=[tA,tB,tC,tD,tE].map(cp);f.seg(E,A).seg(E,B).seg(E,C).seg(E,D);cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');cl(f,D,'D');cl(f,E,'E');f.ang(E,A,B,a+'°',{r:7});f.ang(E,C,D,'x',{r:7});
   return P('右の図で、5点A〜Eは円周上にあり、弧AB = 弧CD です。∠x の大きさを求めなさい。',a+'°','等しい弧に対する円周角は等しいので、∠x = ∠AEB = '+a+'°',{fig:f.svg()})}
  if(d===1){let m,n,a;do{m=R(1,3);n=R(1,4);a=pick([12,14,15,16,18,20,24])}while(m===n||gcd(m,n)!==1||a*n%m||a*n/m<12||2*a*(m+n)/m>250);const b=a*n/m;const tA=230,tB=tA+2*a,tC=tB+2*b;const tD=(tC+tA+360)/2;const [A,B,C,D]=[tA,tB,tC,tD].map(cp);f.seg(D,A).seg(D,B).seg(D,C);cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');cl(f,D,'D');f.ang(D,A,B,a+'°',{r:8});f.ang(D,B,C,'x',{r:4.5});
   return P(`右の図で、4点A、B、C、Dは円周上にあり、弧AB : 弧BC = ${m} : ${n} です。∠x の大きさを求めなさい。`,b+'°',eqLines('円周角の大きさは弧の長さに比例する',`${a}° : ∠x = ${m} : ${n}`,`∠x = ${a}° × ${fr(n,m)} = ${b}°`),{fig:f.svg()})}
  const n=pick([9,10,12]);const u=180/n;let i,j,k,l;for(let t=0;t<50;t++){const ids=shuffle(range(0,n-1)).slice(0,4).sort((p,q)=>p-q);[i,j,k,l]=ids;if(((j-i)+(l-k))*u%1===0&&j-i>=1&&l-k>=1&&k-j>=1)break}
  const ang=((j-i)+(l-k))*u;if(ang%1)return null;const names='ABCDEFGHIJKL'.split('');const pts=range(0,n-1).map(t=>cp(90-t*360/n));
  for(let t=0;t<n;t++){f.dot(pts[t],{r:0.55});cl(f,pts[t],names[t])}f.seg(pts[i],pts[k]).seg(pts[j],pts[l]);const Pp=vint(pts[i],pts[k],pts[j],pts[l]);f.ang(Pp,pts[i],pts[j],'x',{r:3.4});
  return P(`右の図のように、円周を${n}等分する点A〜${names[n-1]}があります。線分${names[i]}${names[k]}と${names[j]}${names[l]}の交わってできる ∠x の大きさを求めなさい。`,ang+'°',eqLines(`${n}等分した弧1つ分に対する中心角は 360° × ${fr(1,n)} = ${dec(360/n,1).replace(/\.0$/,'')}°、円周角はその半分で ${dec(360/n,1).replace(/\.0$/,'')}° × ${fr(1,2)} = ${dec(u,u%1?1:0)}°`,`線分${names[i]}${names[k]}と${names[j]}${names[l]}の交点をPとし、線分${names[i]}${names[l]}をひく`,`∠${names[j]}${names[l]}${names[i]}は弧${names[i]}${names[j]}（弧${j-i}つ分）に対する円周角なので ${j-i===1?'':dec(u,u%1?1:0)+'° × '+(j-i)+' = '}${dec((j-i)*u,1).replace(/\.0$/,'')}°`,`∠${names[k]}${names[i]}${names[l]}は弧${names[k]}${names[l]}（弧${l-k}つ分）に対する円周角なので ${l-k===1?'':dec(u,u%1?1:0)+'° × '+(l-k)+' = '}${dec((l-k)*u,1).replace(/\.0$/,'')}°`,`△${names[i]}P${names[l]}の外角なので ∠x = ${dec((j-i)*u,1).replace(/\.0$/,'')}° + ${dec((l-k)*u,1).replace(/\.0$/,'')}° = ${ang}°`),{fig:f.svg()})}],
 ['simc','円と相似','円周角で等しい角を見つけて相似を使う',d=>{for(let _t=0;_t<300;_t++){const _r=(()=>{const f=circBase();const O=V(0,0);
  if(d<2){let a,b,c,dd,best=null;for(let t=0;t<300&&!best;t++){a=R(2,9);c=R(2,9);b=R(2,9);dd=a*c/b;if(!((d===1?Number.isInteger(dd)&&dd>b:Number.isInteger(dd*2))&&dd>=2&&dd<=12&&b!==a))continue;
    for(let p=1;p<=15;p+=0.5){const s=Math.sqrt((CR*CR-p*p)/(a*c));const c1=-(a-c)*s/(2*p),c2=-(b-dd)*s/(2*p);if(Math.abs(c1)>0.97||Math.abs(c2)>0.97)continue;const f1=Math.acos(c1),f2=-Math.acos(c2);let dl=Math.abs(f1-f2)*180/Math.PI%180;dl=Math.min(dl,180-dl);if(dl>=50&&(!best||Math.abs(dl-75)<Math.abs(best.dl-75)))best={p,s,f1,f2,dl}}}
   if(!best)return null;const {p,s}=best;/* 短い線分の長さの文字どうしが重なるので、どの線分も6mm以上でかける数を選ぶ */if(Math.min(a,b,c,dd)*s<6)return null;const Pp=V(p,0);const u1=V(Math.cos(best.f1),Math.sin(best.f1)),u2=V(Math.cos(best.f2),Math.sin(best.f2));
   const A=vadd(Pp,vmul(u1,a*s)),C=vadd(Pp,vmul(u1,-c*s)),B=vadd(Pp,vmul(u2,b*s)),D=vadd(Pp,vmul(u2,-dd*s));
   f.seg(A,C).seg(B,D);cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');cl(f,D,'D');f.lab(Pp,'P',vsub(vmul(Pp,2),vmid(A,B)),3.2,{size:3.2});
   if(d===0){f.side(Pp,A,a+'cm',B,2.8,{size:3});f.side(Pp,C,c+'cm',B,2.8,{size:3});f.side(Pp,B,b+'cm',A,2.8,{size:3});f.side(Pp,D,MI('x')+'cm',A,2.8,{size:3});
    return P('右の図のように、円周上の4点A、B、C、Dについて、線分ACとBDが点Pで交わっています。'+X+' の値を求めなさい。',`${X} = ${frT(dd*2,2)}`,eqLines('線分AB、DCをひくと、△PAB と △PDC で',`∠PAB = ∠PDC（弧BCに対する円周角）、∠APB = ∠DPC（対頂角）`,`2組の角がそれぞれ等しいので △PAB ∽ △PDC`,`PA : PD = PB : PC　→　${a} : ${X} = ${b} : ${c}`,`${b}${X} = ${a} × ${c} = ${a*c}`,`${X} = ${a*c} × ${fr(1,b)} = ${frT(dd*2,2)}`),{fig:f.svg()})}
   if(!Number.isInteger(dd)||dd<=b)return null;const Lc=b+dd;f.side(Pp,A,a+'cm',B,2.8,{size:3});f.side(Pp,C,c+'cm',B,2.8,{size:3});f.side(Pp,B,MI('x')+'cm',A,2.8,{size:3});
   return P(`右の図のように、円周上の4点A、B、C、Dについて、線分ACとBDが点Pで交わっています。PA = ${a}cm、PC = ${c}cm、BD = ${Lc}cm で、PB < PD です。PB = ${X} cm として、${X} の値を求めなさい。`,`${X} = ${b}`,eqLines('△PAB ∽ △PDC（弧BCに対する円周角と対頂角が等しい）より PA : PD = PB : PC',`PD = BD − PB = ${Lc} − ${X}（cm）`,`PA × PC = PB × PD　→　${a} × ${c} = ${X}(${Lc} − ${X})`,`${X}${sup(2)} − ${Lc}${X} + ${a*c} = 0`,`(${X} − ${b})(${X} − ${dd}) = 0`,`PB < PD なので ${X} = ${b}`),{fig:f.svg()})}
  let a,ab,c;for(let t=0;t<200;t++){a=R(2,8);ab=R(2,10);c=R(2,9);const pb=a+ab,pd=a*pb/c;if(Number.isInteger(pd*2)&&pd-c>=2&&pd-c<=14&&c!==a)break;c=0}if(!c)return null;const pb=a+ab,pd=a*pb/c,cd=pd-c;
  const p=CR+R(10,16);const s=Math.sqrt((p*p-CR*CR)/(a*pb));const Pp=V(-p,0);
  const dirFor=(x,y,sg)=>{const cs=(x+y)*s/(2*p);if(cs>0.999)return null;const ph=Math.acos(cs)*sg;return V(Math.cos(ph),Math.sin(ph))};const u1=dirFor(a,pb,1),u2=dirFor(c,pd,-1);if(!u1||!u2)return null;
  const A=vadd(Pp,vmul(u1,a*s)),B=vadd(Pp,vmul(u1,pb*s)),C=vadd(Pp,vmul(u2,c*s)),D=vadd(Pp,vmul(u2,pd*s));if(vdot(u1,u2)>0.985)return null;
  /* ABやCDが短くかかれると、長さの文字と点の名前が重なるので選び直す */if(Math.hypot(A.x-B.x,A.y-B.y)<9||Math.hypot(C.x-D.x,C.y-D.y)<9)return null;
  f.seg(Pp,B).seg(Pp,D).seg(A,D).seg(C,B);f.lab(A,'A',vsub(vmul(A,2),O),3.4);cl(f,B,'B');f.lab(C,'C',vsub(vmul(C,2),O),3.4);cl(f,D,'D');f.text(vadd(Pp,V(-3,0)),'P',{size:3.3});
  f.side(Pp,A,a+'cm',C,2.8,{size:3});f.side(A,B,ab+'cm',C,2.8,{size:3});f.side(Pp,C,c+'cm',A,2.8,{size:3});f.side(C,D,MI('x')+'cm',A,2.8,{size:3});
  return P('右の図のように、円の外の点Pから2本の直線をひき、円との交点をA、BとC、Dとします。'+X+' の値を求めなさい。',`${X} = ${frT(cd*2,2)}`,eqLines('△PAD と △PCB で',`∠PDA = ∠PBC（弧ACに対する円周角）、∠P は共通`,`2組の角がそれぞれ等しいので △PAD ∽ △PCB`,`PA : PC = PD : PB　→　${a} : ${c} = PD : ${pb}`,`${c}PD = ${a} × ${pb} = ${a*pb}`,`PD = ${a*pb} × ${fr(1,c)} = ${frT(pd*2,2)}`,`${X} = PD − PC = ${frT(pd*2,2)} − ${c} = ${frT(cd*2,2)}`),{fig:f.svg()})})();if(_r)return _r}return null}]
]);

/* --- 三平方の定理 --- */
const TRIP=[[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[7,24,25],[12,16,20],[20,21,29]];
function rtri(a,b,lab){/* 直角はC。CA=a（縦）, CB=b（横） */const s=Math.min(6,36/Math.max(a,b));/* 短い辺が短すぎると辺の長さと頂点の名前が重なるので、各辺を13mm以上でかく */const C=V(0,0),B=V(Math.max(b*s,13),0),A=V(0,-Math.max(a*s,13));const f=new Fig();f.poly([A,B,C]);f.right(C,A,B,2);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.side(C,A,lab[0],B,3.2,{size:3});f.side(C,B,lab[1],A,3.2,{size:3});f.side(A,B,lab[2],C,3.2,{size:3});return f}
topic('t3_pyth','中3','三平方の定理','三',[
 ['side','直角三角形の辺','a² + b² = c²（c は斜辺）',d=>{
  if(d===0){const [a,b,c]=pick(TRIP);const k=pick([1,1,2]);const [A,B,C]=[a*k,b*k,c*k];const ask=R(0,2);const lab=[A+'cm',B+'cm',C+'cm'];lab[ask]=MI('x')+'cm';const f=rtri(A,B,lab);
   const ex=ask===2?eqLines(`${X}${sup(2)} = ${A}${sup(2)} + ${B}${sup(2)} = ${A*A} + ${B*B} = ${A*A+B*B}`,`${X} ＞ 0 より　${X} = ${C}`):eqLines(`${X}${sup(2)} + ${ask?A:B}${sup(2)} = ${C}${sup(2)}`,`${X}${sup(2)} = ${C*C} − ${(ask?A:B)**2}`,`${X}${sup(2)} = ${C*C-(ask?A:B)**2}`,`${X} ＞ 0 より　${X} = ${ask?B:A}`);
   return P(`右の直角三角形で、${X} の値を求めなさい。`,`${X} = ${[A,B,C][ask]}`,ex,{fig:f.svg()})}
  if(d===1){let a,b;do{a=R(1,8);b=R(a,9)}while(Number.isInteger(Math.sqrt(a*a+b*b)));const ask=R(0,1);
   if(ask){const f=rtri(a,b,[a+'cm',b+'cm',MI('x')+'cm']);return P(`右の直角三角形で、${X} の値を求めなさい。`,`${X} = ${rt(a*a+b*b)}`,eqLines(`${X}${sup(2)} = ${a}${sup(2)} + ${b}${sup(2)} = ${a*a} + ${b*b} = ${a*a+b*b}`,`${X} ＞ 0 より　${X} = ${rt(a*a+b*b)}`),{fig:f.svg()})}
   const c=b+R(1,3);const k=c*c-a*a;const f=rtri(a,Math.sqrt(k),[a+'cm',MI('x')+'cm',c+'cm']);return P(`右の直角三角形で、${X} の値を求めなさい。`,`${X} = ${rt(k)}`,eqLines(`${X}${sup(2)} + ${a}${sup(2)} = ${c}${sup(2)}`,`${X}${sup(2)} = ${c*c} − ${a*a}`,`${X}${sup(2)} = ${k}`,`${X} ＞ 0 より　${X} = ${rt(k)}`),{fig:f.svg()})}
  const [p,q,h]=pick([[5,9,12],[9,5,12],[5,16,12],[16,5,12],[6,15,8],[9,16,12],[16,9,12],[15,6,8]]);/* AH=p, HC=q, BH=h → AB=√(p²+h²) */const AB=Math.sqrt(p*p+h*h),BC=Math.sqrt(q*q+h*h);if(!Number.isInteger(AB)||!Number.isInteger(BC))return null;
  const s=Math.min(2.6,48/(p+q));const A=V(0,0),C=V((p+q)*s,0),H=V(p*s,0),B=V(p*s,-h*s);const f=new Fig();f.poly([A,B,C]).seg(B,H,{dash:'1.2 1'});f.right(H,C,B,1.8);f.lab(A,'A',B);f.lab(B,'B',H);f.lab(C,'C',B);f.text(vadd(H,V(0,3.6)),'H',{size:3.3});f.side(A,B,AB+'cm',C,3,{size:3});f.side(B,C,BC+'cm',A,3,{size:3});f.text(V((p+q)*s/2,8),`AC = ${p+q}cm`,{size:3});
  return P(`右の図の△ABCで、AB = ${AB}cm、BC = ${BC}cm、AC = ${p+q}cm です。頂点Bから辺ACに垂線BHをひくとき、BHの長さと△ABCの面積を求めなさい。`,`BH = ${h}cm、面積 ${(p+q)*h/2}cm${sup(2)}`,eqLines(`AH = ${X} cm とすると HC = (${p+q} − ${X}) cm`,`△ABH で BH${sup(2)} = ${AB}${sup(2)} − ${X}${sup(2)}、△CBH で BH${sup(2)} = ${BC}${sup(2)} − (${p+q} − ${X})${sup(2)}`,`${AB*AB} − ${X}${sup(2)} = ${BC*BC} − ${(p+q)**2} + ${2*(p+q)}${X} − ${X}${sup(2)}`,`${2*(p+q)}${X} = ${AB*AB-BC*BC+(p+q)**2}　→　${X} = ${p}`,`BH${sup(2)} = ${AB*AB} − ${p*p} = ${h*h}　→　BH = ${h}（cm）`,`△ABC = ${fr(1,2)} × ${p+q} × ${h} = ${(p+q)*h/2}（cm${sup(2)}）`),{fig:f.svg(),blanks:['BH','面積']})}],
 ['special','特別な直角三角形','1 : 1 : √2 と 1 : 2 : √3',d=>{
  if(d===0){const k=R(2,9);const f=new Fig();if(R(0,1)){const s=Math.min(6,30/k);/* 小さい三角形だと文字が重なるので、辺の長さが小さくても大きめにかく */const C=V(0,0),B=V(k*s,0),A=V(0,-k*s);f.poly([A,B,C]);f.right(C,A,B,2);f.ang(B,A,C,'45°',{r:5});f.side(C,B,k+'cm',A,3,{size:3});f.side(A,B,MI('x')+'cm',C,3,{size:3});
    return P(`右の直角二等辺三角形で、${X} の値を求めなさい。`,`${X} = ${rt(2,k)}`,eqLines(`直角二等辺三角形の辺の比は 1 : 1 : √2`,`${X} = ${k} × √2 = ${rt(2,k)}`),{fig:f.svg()})}
   const s=Math.min(6,36/(2*k));const C=V(0,0),B=V(k*Math.sqrt(3)*s,0),A=V(0,-k*s);f.poly([A,B,C]);f.right(C,A,B,2);f.ang(B,A,C,'30°',{r:7});f.side(A,B,2*k+'cm',C,3,{size:3});f.side(C,A,MI('x')+'cm',B,3,{size:3});f.side(C,B,MI('y')+'cm',A,3,{size:3});
   return P(`右の図で、${X}、${Y} の値を求めなさい。`,`${X} = ${k}、${Y} = ${rt(3,k)}`,eqLines(`30°、60°、90° の直角三角形の辺の比は 1 : 2 : √3`,`${X} = ${2*k} ÷ 2 = ${k}`,`${Y} = ${k} × √3 = ${rt(3,k)}`),{fig:f.svg(),blanks:['x','y']})}
  if(d===1){const a=2*R(1,10);const f=new Fig();const s=Math.min(3,36/a);const B=V(0,0),C=V(a*s,0),A=V(a*s/2,-a*s*Math.sqrt(3)/2),H=V(a*s/2,0);f.poly([A,B,C]).seg(A,H,{dash:'1.2 1'});f.right(H,C,A,1.6);f.lab(A,'A',H);f.lab(B,'B',A);f.lab(C,'C',A);f.text(vadd(H,V(0,3.6)),'H',{size:3.3});f.side(A,B,a+'cm',C,3.4,{size:3});
   return P(`1辺が${a}cmの正三角形ABCの高さAHと、面積を求めなさい。`,`AH = ${rt(3,a/2)}cm、面積 ${rt(3,a*a/4)}cm${sup(2)}`,eqLines(`△ABH は 30°、60°、90° の直角三角形で、BH = ${a/2} cm`,`AH = ${a/2} × √3 = ${rt(3,a/2)}（cm）`,`面積 = ${fr(1,2)} × ${a} × ${rt(3,a/2)} = ${rt(3,a*a/4)}（cm${sup(2)}）`),{fig:f.svg(),blanks:['AH','面積']})}
  const ang=pick([60,45,30]);const b=2*R(ang===30?3:2,6),c=R(Math.max(3,b/2+1),10);const s=Math.min(5,40/Math.max(b,c));const B=V(0,0),C=V(c*s,0),A=V(b*s*Math.cos(ang*Math.PI/180),-b*s*Math.sin(ang*Math.PI/180));const H=V(A.x,0);const f=new Fig();f.poly([A,B,C]).seg(A,H,{dash:'1.2 1'});if(H.x>C.x||H.x<0)return null;f.right(H,C,A,1.6);f.ang(B,C,A,ang+'°',{r:5});f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.text(vadd(H,V(0,3.6)),'H',{size:3.3});f.side(A,B,b+'cm',C,3,{size:3});f.text(V(c*s/2,8.4),`BC = ${c}cm`,{size:3});
  const kk=ang===30?1:ang===45?2:3;const hS=rootTerm(b,2,kk);const areaS=rootTerm(c*b,4,kk);
  return P(`右の図の△ABCで、AB = ${b}cm、BC = ${c}cm、∠B = ${ang}° です。頂点Aから辺BCに垂線AHをひくとき、AHの長さと△ABCの面積を求めなさい。`,`AH = ${hS}cm、面積 ${areaS}cm${sup(2)}`,eqLines(ang===30?`△ABH は 30°、60°、90° の直角三角形なので AH = ${b} ÷ 2 = ${b/2}（cm）`:ang===45?`△ABH は直角二等辺三角形なので AH = ${b} ÷ √2 = ${rt(2,b/2)}（cm）`:`△ABH は 30°、60°、90° の直角三角形で BH = ${b/2} cm、AH = ${b/2} × √3 = ${rt(3,b/2)}（cm）`,`△ABC = ${fr(1,2)} × ${c} × ${hS} = ${areaS}（cm${sup(2)}）`),{fig:f.svg(),blanks:['AH','面積']})}],
 ['plane','平面図形への利用','直角三角形を見つけて三平方の定理を使う',d=>{
  if(d===0){let x1,y1,x2,y2;do{x1=R(-4,4);y1=R(-4,4);x2=R(-4,4);y2=R(-4,4)}while(x1===x2||y1===y2);const k=(x1-x2)**2+(y1-y2)**2;
   const f=plane([-6,6],[-6,6],3.4,{step:2});const A=f.T(V(x1,y1)),B=f.T(V(x2,y2));f.dot(A).dot(B).seg(A,B,{w:0.4});/* 名前は、もう一方の点と原点の両方から遠ざかる向きに置き、Oや目もりの数と重ならないようにする */const O0=f.T(V(0,0)),un=v=>{const l=Math.hypot(v.x,v.y);return l?V(v.x/l,v.y/l):V(0,0)},aw=(P,Q)=>{const d=vadd(un(vsub(P,Q)),vmul(un(vsub(P,O0)),1.2));return vsub(P,Math.hypot(d.x,d.y)<0.2?un(vsub(P,Q)):d)};f.lab(A,'A',aw(A,B),3);f.lab(B,'B',aw(B,A),3);
   return P(`2点A(${mn(x1)}, ${mn(y1)})、B(${mn(x2)}, ${mn(y2)}) の間の距離を求めなさい。`,rt(k),eqLines(`${X} 座標の差は ${Math.abs(x1-x2)}、${Y} 座標の差は ${Math.abs(y1-y2)}`,`AB${sup(2)} = ${Math.abs(x1-x2)}${sup(2)} + ${Math.abs(y1-y2)}${sup(2)} = ${k}`,`AB = ${rt(k)}`),{fig:f.svg()})}
  if(d===1){let r,dd;do{r=R(4,10);dd=R(2,r-1)}while(false);const k=r*r-dd*dd;const s=Math.min(2.6,22/r);const f=new Fig();const O=V(0,0);f.circ(O,r*s,{w:0.4});const H=V(0,dd*s),half=Math.sqrt(k)*s;const A=V(-half,dd*s),B=V(half,dd*s);f.seg(A,B).seg(O,H,{dash:'1.2 1'}).seg(O,B);f.right(H,B,O,1.6);f.dot(O,{r:0.6});f.text(V(-2.6,-1.6),'O',{size:3.2});f.lab(A,'A',O,3);f.lab(B,'B',O,3);f.text(vadd(H,V(0,3.4)),'H',{size:3.1});
   return P(`右の図のように、半径${r}cmの円Oで、中心Oからの距離が${dd}cmである弦ABの長さを求めなさい。ただし、Hは中心Oから弦ABにひいた垂線と弦ABの交点です。`,`${rt(k*4)}cm`,eqLines(`中心から弦に垂線OHをひくと、Hは弦ABの中点`,`△OHB で HB${sup(2)} = ${r}${sup(2)} − ${dd}${sup(2)} = ${k}`,`HB = ${rt(k)}　→　AB = 2 × ${rt(k)} = ${rt(k*4)}（cm）`),{fig:f.svg()})}
  let a,b,g=0;do{a=R(3,9);b=R(a+2,Math.min(14,2*a+2));g++}while(g<200&&a*a/(2*b)*Math.min(3,44/b)<7);const askED=R(0,2)===0;/* AB=a(縦), BC=b(横)。CがAに重なるよう折る。ADとの交点E */const xn=a*a+b*b,xd=2*b;
  const s=Math.min(3,44/b);const A=V(0,0),B=V(0,a*s),C=V(b*s,a*s),D=V(b*s,0);const ex=xn/xd;const E=V(ex*s,0),F=V(b*s-ex*s,a*s);const f=new Fig();f.poly([A,B,C,D]);f.seg(E,F,{dash:'1.4 1'}).seg(A,F,{w:0.3}).seg(E,C,{w:0.3});f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.text(vadd(E,V(0,-3.2)),'E',{size:3.2});f.text(vadd(F,V(0,3.6)),'F',{size:3.2});f.side(A,B,a+'cm',D,3,{size:3});f.side(B,C,b+'cm',A,3,{size:3});
  return P(`右の図のように、AB = ${a}cm、BC = ${b}cm の長方形ABCDを、頂点Cが頂点Aに重なるように折ります。折り目の線と辺ADの交点をEとするとき、${askED?'EDの長さ':'AEの長さ'}を求めなさい。`,`${askED?frT(b*b-a*a,xd):frT(xn,xd)}cm`,eqLines(`折り返したので AE = CE。AE = ${X} cm とすると ED = (${b} − ${X}) cm`,`△CDE で CE${sup(2)} = ED${sup(2)} + DC${sup(2)}`,`${X}${sup(2)} = (${b} − ${X})${sup(2)} + ${a}${sup(2)}`,`${2*b}${X} = ${xn}`,`${X} = ${frT(xn,xd)}`,...(askED?[`ED = ${b} − ${frT(xn,xd)} = ${frT(b*b-a*a,xd)}`]:[])),{fig:f.svg()})}],
 ['space','空間図形への利用','立体の中に直角三角形をとり出す',d=>{
  if(d===0){const a=R(2,8),b=R(2,8),c=R(2,8);const k=a*a+b*b+c*c;const s=Math.min(5,28/Math.max(a,b,c));const {f,B,T}=prismFig([[0,0],[a,0],[a,b],[0,b]],c,s);f.seg(B[0],T[2],{w:0.35,dash:'1.2 1'});const L=['A','B','C','D'],U=['E','F','G','H'];
   f.lab(B[0],'E',vmid(B[0],T[2]),3);f.lab(T[2],'C',vmid(B[0],T[2]),3);f.side(B[0],B[1],a+'cm',T[2],3,{size:3});f.side(B[1],B[2],b+'cm',B[0],3,{size:3});f.side(B[1],T[1],c+'cm',B[0],3,{size:3});
   return P(`右の図の直方体で、対角線ECの長さを求めなさい。`,`${rt(k)}cm`,eqLines(`底面の対角線の長さの2乗は ${a}${sup(2)} + ${b}${sup(2)} = ${a*a+b*b}`,`EC${sup(2)} = ${a*a+b*b} + ${c}${sup(2)} = ${k}`,`EC = ${rt(k)}（cm）`),{fig:f.svg()})}
  if(d===1){const [r,h,l]=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[4,3,5],[12,5,13],[8,6,10],[15,8,17],[12,9,15]]);const {f,rx,H}=cylFig(r,h,Math.min(3.4,24/r),1);f.seg(V(0,0),V(rx,0),{w:0.3});f.seg(V(0,0),V(0,-H),{w:0.3,dash:'1.2 1'});f.right(V(0,0),V(rx,0),V(0,-H),1.6);f.text(V(rx/2,-1.7),r+'cm',{size:3});f.side(V(rx,0),V(0,-H),l+'cm',V(0,0),3,{size:3});
   return P(`底面の半径が${r}cm、母線の長さが${l}cmの円錐があります。この円錐の高さと体積を求めなさい。ただし、円周率は π とします。`,`高さ ${h}cm、体積 ${r*r*h/3===Math.round(r*r*h/3)?cf(r*r*h/3):fr(r*r*h,3)}π cm${sup(3)}`,eqLines(`高さを ${MI('h')} cm とすると ${MI('h')}${sup(2)} = ${l}${sup(2)} − ${r}${sup(2)} = ${h*h}　→　${MI('h')} = ${h}`,`体積 = ${fr(1,3)} × π × ${r}${sup(2)} × ${h} = ${(r*r*h)%3===0?cf(r*r*h/3):fr(r*r*h,3)}π（cm${sup(3)}）`),{fig:f.svg(),blanks:['高さ','体積']})}
  const [a,e]=pick([[4,6],[6,5],[2,3],[6,9],[8,9],[6,7],[4,5],[12,11],[6,6]]);const h2=e*e-a*a/2;if(h2<=0)return null;const half=a*a/2;
  const s=Math.min(8,30/a);/* 底面が小さいと「D」と辺の長さが重なるので大きめにかく */const pj=(x,y,z)=>V((x+z*0.55)*s,(-y-z*0.42)*s);const base=[[0,0],[a,0],[a,a],[0,a]].map(([x,z])=>pj(x,0,z));const Hc=pj(a/2,0,a/2);const Ot=pj(a/2,Math.sqrt(h2),a/2);const f=new Fig();
  f.seg(base[0],base[1],{w:0.4}).seg(base[1],base[2],{w:0.4}).seg(base[2],base[3],{w:0.35,dash:'1.2 1'}).seg(base[3],base[0],{w:0.35,dash:'1.2 1'});[0,1,2].forEach(i=>f.seg(Ot,base[i],{w:0.4}));f.seg(Ot,base[3],{w:0.35,dash:'1.2 1'});f.seg(Ot,Hc,{w:0.3,dash:'1.2 1'}).seg(base[0],base[2],{w:0.25,dash:'1.2 1'});
  f.lab(Ot,'O',Hc,3);f.lab(base[0],'A',Hc,3);f.lab(base[1],'B',Hc,3);f.lab(base[2],'C',Hc,3);f.lab(base[3],'D',Hc,3);f.text(vadd(Hc,V(1.8,1.6)),'H',{size:3});f.side(base[0],base[1],a+'cm',Ot,3,{size:3});f.side(Ot,base[0],e+'cm',base[1],3,{size:3});
  const hS=rt(h2);const volS=rootTerm(a*a,3,h2);
  return P(`右の図は、底面が1辺${a}cmの正方形で、他の辺がすべて${e}cmの正四角錐O-ABCDです。この正四角錐の高さOHと体積を求めなさい。`,`OH = ${hS}cm、体積 ${volS}cm${sup(3)}`,eqLines(`Hは底面の対角線の交点。AC = ${rt(2,a)}cm なので AH = ${rt(half)}cm`,`△OAH で OH${sup(2)} = ${e}${sup(2)} − (${rt(half)})${sup(2)} = ${h2}　→　OH = ${hS}（cm）`,`体積 = ${fr(1,3)} × ${a}${sup(2)} × ${hS} = ${volS}（cm${sup(3)}）`),{fig:f.svg(),blanks:['OH','体積']})}]
]);

/* --- 標本調査 --- */
topic('t3_sample','中3','標本調査','標',[
 ['kind','全数調査と標本調査','全部調べられない・調べると困る → 標本調査',d=>{
  const all=[['国勢調査','全数'],['学校で行う健康診断','全数'],['入学試験','全数'],['テレビ番組の視聴率調査','標本'],['工場で作った電球の寿命調査','標本'],['新聞社が行う世論調査','標本'],['ある湖にいる魚の数の調査','標本'],['かんづめの品質検査','標本'],['クラス全員の通学時間の調査','全数'],['飛行機に乗る前の手荷物検査','全数'],['ある川の水質調査','標本'],['乾電池の寿命調査','標本'],['ある地域の米のとれ高の予想','標本'],['会社で行う社員の健康診断','全数'],['輸血に使う血液の検査','全数'],['花火の品質検査','標本']];
  const items=shuffle(all).slice(0,d===0?4:6);
  if(d<2)return P('次の調査は、全数調査と標本調査のどちらが適していますか。'+items.map((t,i)=>`<br>(${i+1}) ${t[0]}`).join(''),items.map((t,i)=>`(${i+1}) ${t[1]}調査`).join('　'),eqLines('全部を調べる必要があるもの → 全数調査','全部を調べると時間や費用がかかりすぎる、または製品がなくなるもの → 標本調査',...items.map((t,i)=>`(${i+1}) ${t[0]}：${t[1]}調査`)),{blanks:items.map((_,i)=>`(${i+1})`)});
  const N=pick([320,450,540,600,720,800]),n=pick([30,40,50,60]);const what=pick([['ある中学校の全校生徒','人の生徒を無作為に選んで、1日の睡眠時間を調べました'],['ある市の中学生','人を無作為に選んで、通学方法を調べました']]);
  return P(`${what[0]}${N}人から、${n}${what[1]}。<br>(1) 母集団は何ですか。<br>(2) 標本の大きさを答えなさい。<br>(3) 標本を選ぶとき、無作為に選ぶのはなぜですか。`,`(1) ${what[0]}${N}人　(2) ${n}　(3) 母集団の性質をかたよりなく表すようにするため`,eqLines('調査の対象全体が母集団、取り出した一部が標本',`標本の大きさは取り出した数で ${n}`,'かたよりのない標本にしないと、母集団の性質を正しく推定できない'),{blanks:['(1)','(2)','(3)'],wide:1,lines:1})}],
 ['est','母集団の推定','標本の割合 ＝ 母集団の割合 と考える',d=>{
  if(d===0){const n=pick([20,25,40,50]);const k=R(2,Math.floor(n/3));const N=pick([500,1000,2000,600,800]);const est=N*k/n;if(!Number.isInteger(est))return null;
   const [all,u,pp,found,ask]=pick([['ある中学校の全校生徒','人','が','めがねをかけていました','めがねをかけている生徒'],['ある農家が育てた苗','本','に','花がさいていました','花がさいている苗'],['ある図書館の本','冊','が','絵本でした','絵本'],['ある畑でとれたトマト','個','に','傷がついていました','傷がついているトマト']]);
   return P(`${all}${N}${u}の中から、${n}${u}を無作為に選んで調べたところ、${k}${u}${pp}${found}。このとき、${N}${u}のうち、${ask}はおよそ何${u}と考えられますか。`,`およそ${est}${u}`,eqLines(`標本での割合は ${fPr(k,n)}`,`母集団でも同じ割合と考えて ${N} × ${fr(k,n)} = ${est}`,`およそ ${est} ${u}`))}
  if(d===1){let red,n,k,W;for(let t=0;t<100;t++){red=pick([30,40,50,60,80,100]);n=pick([30,40,50,60]);k=R(3,12);W=red*(n-k)/k;if(Number.isInteger(W))break;W=0}if(!W)return null;
   return P(`袋の中に白玉だけがたくさん入っています。この袋に赤玉${red}個を入れてよくかき混ぜ、${n}個の玉を無作為に取り出したところ、赤玉が${k}個ふくまれていました。袋の中の白玉はおよそ何個と考えられますか。`,`およそ${W}個`,eqLines(`取り出した玉では、白玉 : 赤玉 = ${n-k} : ${k}`,`袋の中の白玉を ${X} 個とすると ${X} : ${red} = ${n-k} : ${k}`,`比の性質より ${k}${X} = ${red} × ${n-k} = ${red*(n-k)}`,`${X} = ${red*(n-k)}${k===1?'':' × '+fr(1,k)} = ${W}`,`およそ ${W} 個`))}
  let mk,n,k,est;for(let t=0;t<200;t++){mk=pick([40,50,60,80,100,120]);n=pick([40,50,60,70,80]);k=R(3,15);est=mk*n/k;if(!Number.isInteger(est)&&est>150)break;est=0}if(!est)return null;const ro=Math.round(est/10)*10;
  return P(`ある池にいるコイの数を調べるため、${mk}匹をつかまえて印をつけて池にもどしました。数日後に${n}匹をつかまえたところ、印のついたコイが${k}匹いました。池にいるコイはおよそ何匹と考えられますか。一の位を四捨五入して答えなさい。`,`およそ${ro}匹`,eqLines(`池のコイを ${X} 匹とすると、印のついたコイの割合は等しいと考えて`,`${X} : ${mk} = ${n} : ${k}`,`比の性質より ${k}${X} = ${mk} × ${n} = ${mk*n}`,`${X} = ${mk*n} × ${fr(1,k)} = ${(mk*n)%k===0?mk*n/k:dec(Math.floor(mk*n*10/k)/10,1)+'…'}`,`一の位を四捨五入して およそ ${ro} 匹`))}]
]);
