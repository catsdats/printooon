/* 都立入試 大問1・3・4・5の新作（定期アップデートで足していく）。報告書が示す各大問のねらいは残し、過去問の場面・数値はなぞらない。 */
(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else{root.registerTokyoExamExtra=m.register;root.TokyoExamExtraVerifier=m.verifier;}})(globalThis,function(){
 'use strict';
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),fr=(n,d)=>{const g=gcd(n,d);return [n/g,d/g]},ft=f=>f[1]===1?String(f[0]):f[0]+'/'+f[1];
 const U='https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/';
 const ref1=(year,file)=>[{year,section:1,item:'問7の同系統応用（本型そのものの出題実績を意味しない）',url:U+file,diagramReviewed:true,solutionReviewed:true}];
 const toFr=x=>{for(let d=1;d<=400;d++){const n=Math.round(x*d);if(Math.abs(n/d-x)<1e-9){const f=fr(Math.abs(n),d);return (n<0?'−':'')+ft(f)}}return 'NG'};
 const lineStr=(k,b)=>{const kk=Math.abs(k-1)<1e-12?'':Math.abs(k+1)<1e-12?'−':toFr(k);const bb=Math.abs(b)<1e-12?'':b>0?' + '+toFr(b):' − '+toFr(-b);return 'y = '+kk+'x'+bb};
 const DICE='ただし、大小2つのさいころはともに、1から6までのどの目が出ることも同様に確からしいものとする。';
 /* ---- 確率：数え上げは検算と同じ関数で行う ---- */
 const EQOK=(m,a,b)=>m.kind==='quad'?(a*a-4*b>=0&&Number.isInteger(Math.sqrt(a*a-4*b))):m.kind==='root'?(m.r*m.r-a*m.r+b===0):m.kind==='interx'?b%(a+m.c)===0:(a*b)%(a+m.c)===0;
 const COUNT={
  'xt-prob-dice-root':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const v=m.mode==='div'?b/a:Math.sqrt(m.mode==='sum'?a+b:2*a*b);if(Number.isInteger(v)||Math.abs(v-Math.round(v))<1e-12)y++}return [y,36]},
  'xt-prob-dice-gcd':m=>{const g=(a,b)=>b?g(b,a%b):a;let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const v=g(a,b),l=a*b/v;if(m.mode==='g1'?v===1:m.mode==='gk'?v===m.k:l===m.k)y++}return [y,36]},
  'xt-prob-coin-dice':m=>{let y=0;for(const h of [1,0])for(let a=1;a<=6;a++){const v=h?a*m.mul:a+m.add;if(m.kind==='ge'?v>=m.k:m.kind==='even'?v%2===0:v%3===0)y++}return [y,12]},
  'xt-prob-three-digit':m=>{let y=0,n=0;const c=m.c;for(const a of c)for(const b of c)for(const d of c){if(a===b||b===d||a===d)continue;n++;const v=100*a+10*b+d;if(m.kind==='even'?v%2===0:m.kind==='mult3'?v%3===0:m.kind==='gt'?v>m.k:v%4===0)y++}return [y,n]},
  'xt-prob-dice-diff':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const v=Math.abs(a-b);if(m.kind==='eq'?v===m.k:m.kind==='le'?v<=m.k:m.kind==='ge'?v>=m.k:a*b>m.k+(a+b))y++}return [y,36]},
  'xt-prob-ball-replace':m=>{const B=[];for(let i=0;i<m.r;i++)B.push('R');for(let i=0;i<m.w;i++)B.push('W');for(let i=0;i<m.b;i++)B.push('B');let y=0,n=0;for(const x of B)for(const z of B){n++;if(m.kind==='same'?x===z:m.kind==='diff'?x!==z:m.kind==='atleast'?(x==='R'||z==='R'):(x==='R'&&z==='R'))y++}return [y,n]},
  'xt-prob-dice-sum-product':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const S=a+b,Q=a*b;if(m.kind==='gt'?Q>S:m.kind==='lt'?Q<S:m.kind==='mult'?Q%S===0:(S%2===0&&Q%2===0))y++}return [y,36]},
  'xt-prob-card-fraction':m=>{let y=0,n=0;for(let a=1;a<=m.n;a++)for(let b=1;b<=m.n;b++){if(a===b)continue;n++;if(m.kind==='int'?a%b===0:m.kind==='ge2'?a>=2*b:gcd(a,b)===1)y++}return [y,n]},
  'xt-prob-rps-four':m=>{let y=0,n=0;const beats=(p,q)=>(p-q+3)%3===1;for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let e=0;e<3;e++){n++;const H=[a,b,c,e];if(new Set(H).size!==2)continue;
   const win=H.map(h=>H.some(o=>beats(h,o)));const w=win.filter(Boolean).length;if(m.kind==='Aonly'?(win[0]&&w===1):m.kind==='two'?w===2:win[0])y++}return [y,n]},
  'xt-prob-dice-circle':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const q=m.kind==='int'?a*a+b*b:(a-m.cx)**2+(b-m.cy)**2;if(m.kind==='int'?Number.isInteger(Math.sqrt(q)):m.kind==='in'?q<=m.r2:q===m.r2)y++}return [y,36]},
  'xt-prob-dice-triangle-area':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const Q=a*b;if(m.kind==='int'?Q%2===0:m.kind==='ge'?Q>=2*m.k:Q===2*m.k)y++}return [y,36]},
  'xt-prob-dice-twodigit':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const N=10*a+b;if(m.kind==='mult'?N%m.k===0:Number.isInteger(Math.sqrt(N)))y++}return [y,36]},
  'xt-prob-square-two-points':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const P=a%4,Q=((-b)%4+4)%4;if(m.kind==='same'?P===Q:m.kind==='diag'?Math.abs(P-Q)===2:(P!==0&&Q!==0&&P!==Q))y++}return [y,36]},
  'xt-prob-dice-numberline':m=>{let y=0;const st=v=>v%2?-v:v;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const x=st(a)+st(b);if(m.kind==='neg'?x<0:m.kind==='pos'?x>0:Math.abs(x)<=m.k)y++}return [y,36]},
  'xt-prob-ball-add':m=>{let y=0,n=0;const B=[];for(let i=0;i<m.r;i++)B.push('R');for(let i=0;i<m.w;i++)B.push('W');for(const x of B){const B2=B.concat([x]);for(const z of B2){n++;if(m.kind==='second'?z==='R':m.kind==='same'?x===z:x!==z)y++}}return [y,n]},
  'xt-prob-present-swap':m=>{const P=[];const go=(a,used)=>{if(a.length===m.n){P.push(a);return}for(let i=0;i<m.n;i++)if(!used.includes(i))go(a.concat([i]),used.concat([i]))};go([],[]);let y=0;for(const a of P){const f=a.filter((v,i)=>v===i).length;if(m.kind==='none'?f===0:m.kind==='one'?f===1:(a[0]!==0&&a[1]!==1))y++}return [y,P.length]},
  'xt-prob-hexagon-triangle':m=>{let y=0,n=0;for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++){n++;const d=[b-a,c-b,6-c+a].sort((p,q)=>p-q).join('');if(m.kind==='eq'?d==='222':m.kind==='right'?d==='123':d==='114')y++}return [y,n]},
  'xt-prob-dice-divisor':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const ok=m.kind==='div'?b%a===0:m.kind==='ndiv'?b%a!==0:m.kind==='prod'?m.N%(a*b)===0:m.N%(a+b)===0;if(ok)y++}return [y,36]},
  'xt-prob-two-bags-balls':m=>{const bag=c=>{const b=[];for(let i=0;i<c[0];i++)b.push('r');for(let i=0;i<c[1];i++)b.push('w');return b};const A=bag(m.A),B=bag(m.B);let y=0;for(const x of A)for(const z of B){const ok=m.kind==='same'?x===z:m.kind==='diff'?x!==z:(x==='r'||z==='r');if(ok)y++}return [y,A.length*B.length]},
  'xt-prob-dice-prime-expr':m=>{const pr=v=>{if(v<2)return false;for(let i=2;i*i<=v;i++)if(v%i===0)return false;return true};const f={'2a+b':(a,b)=>2*a+b,'a+2b':(a,b)=>a+2*b,'ab+1':(a,b)=>a*b+1,'a2+b':(a,b)=>a*a+b}[m.e];let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(pr(f(a,b)))y++;return [y,36]},
  'xt-prob-dice-handicap':m=>{const sa=a=>m.kind==='add'?a+m.k:(a%2?2*a:a);let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const A=sa(a);if(m.ask==='win'?A>b:m.ask==='draw'?A===b:A<b)y++}return [y,36]},
  'xt-prob-dice-tri-sides':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const c=m.c;const tri=Math.abs(a-b)<c&&c<a+b;if(!tri)continue;if(m.kind==='any'||(m.kind==='iso'&&(a===b||a===c||b===c))||(m.kind==='equi'&&a===b&&b===c)||(m.kind==='scal'&&a!==b&&a!==c&&b!==c))y++}return [y,36]},
  'xt-prob-cards-three':m=>{let y=0,n=0;for(let a=1;a<=m.N;a++)for(let b=a+1;b<=m.N;b++)for(let c=b+1;c<=m.N;c++){n++;const S=a+b+c;if(m.kind==='even'?S%2===0:m.kind==='mul3'?S%3===0:m.kind==='max'?c===m.k:b===m.k)y++}return [y,n]},
  'xt-prob-dice-decimal':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const P=m.swap?b:a,Q=m.swap?a:b,d=Q/gcd(P,Q);const ok=m.kind==='rep'?d%3===0:m.kind==='all'?d%3!==0:(d!==1&&d%3!==0);if(ok)y++}return [y,36]},
  'xt-prob-square-two-pieces':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const r=(a+b)%4;const ok=m.kind==='same'?r===0:m.kind==='opp'?r===2:r%2===1;if(ok)y++}return [y,36]},
  'xt-prob-dice-rect':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const S=a*b,L=2*(a+b);if(m.kind==='gt'?S>L:m.kind==='eq'?S===L:S<L)y++}return [y,36]},
  'xt-prob-dice-median5':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const v=[...m.base,a,b].sort((p,q)=>p-q),S=v.reduce((p,q)=>p+q,0);if(m.kind==='med'?v[2]===m.k:S%5===0)y++}return [y,36]},
  'xt-prob-officers':m=>{let y=0;const n=m.n,N=n*(n-1);for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(i===j)continue;const bi=i<m.g,bj=j<m.g;const ok=m.kind==='mixed'?bi!==bj:m.kind==='Ain'?(i===0||j===0):m.kind==='girlboy'?(!bi&&bj):(i<=1||j<=1);if(ok)y++}return [y,N]},
  'xt-prob-grid-route':m=>{let y=0,N=0;const L=m.w+m.h;for(let b=0;b<(1<<L);b++){let r=0;for(let i=0;i<L;i++)if(b>>i&1)r++;if(r!==m.w)continue;N++;let x=0,z=0,hit=false;for(let i=0;i<L;i++){if(b>>i&1)x++;else z++;if(x===m.px&&z===m.py)hit=true}if(m.kind==='pass'?hit:!hit)y++}return [y,N]},
  'xt-prob-spinner':m=>{const c=[];m.k.forEach((n,i)=>{for(let j=0;j<n;j++)c.push(i)});let y=0;for(const a of c)for(const b of c){const ok=m.kind==='same'?a===b:m.kind==='red1'?((a===0)!==(b===0)):(a+1)+(b+1)>=m.t;if(ok)y++}return [y,c.length*c.length]},
  'xt-prob-lottery-order':m=>{let y=0;const N=m.n;for(let i=0;i<N;i++)for(let j=0;j<N;j++){if(i===j)continue;const a=i<m.w,b=j<m.w;const ok=m.kind==='B'?b:m.kind==='Aonly'?a&&!b:m.kind==='one'?a!==b:(a||b);if(ok)y++}return [y,N*(N-1)]},
  'xt-prob-dice-remove-cards':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const S=21-a-(b===a?0:b);if(m.kind==='odd'?S%2===1:m.kind==='mult3'?S%3===0:S>=m.k)y++}return [y,36]},
  'xt-prob-octagon-two':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const r=(a+b)%8;if(m.kind==='same'?r===0:m.kind==='long'?r===4:(r===1||r===7))y++}return [y,36]},
  'xt-prob-dice-flip':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const down=[1,2,3,4,5,6].filter(k=>(a%k===0)!==(b%k===0));if(m.kind==='card'?down.includes(m.k):down.length===m.k)y++}return [y,36]},
  'xt-prob-pentagon-coins':m=>{let y=0;const N=2**m.n;for(let t=0;t<N;t++){let p=0;for(let i=0;i<m.n;i++)p+=(t>>i&1)?m.a:m.b;const r=p%5;if(m.kind==='v'?r===m.k:m.kind==='home'?r===0:m.kind==='diag'?(r===2||r===3):(r===1||r===4))y++}return [y,N]},
  'xt-prob-dice-two-lines':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const v=m.ask==='x'?m.k:a*m.k;if(v%(a+b)===0)y++}return [y,36]},
  'xt-prob-tetra-cube':m=>{let y=0;for(let a=1;a<=4;a++)for(let b=1;b<=6;b++){let ok;if(m.kind==='div')ok=b%a===0;else if(m.kind==='sq'){const r=Math.round(Math.sqrt(a*b));ok=r*r===a*b}else if(m.kind==='mult')ok=(a*b)%m.k===0;else if(m.kind==='prime'){const t=a+b;ok=t>1&&[2,3,5,7,11,13].includes(t)}else ok=b<m.k*a+m.c;if(ok)y++}return [y,24]},
  'xt-prob-dice-dist':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const q=a*a+b*b;if(m.lt?q<m.r*m.r:q<=m.r*m.r)y++}return [y,36]},
  'xt-prob-coin-line':m=>{let y=0;const N=2**m.n;for(let s=0;s<N;s++){let p=0;for(let i=0;i<m.n;i++)p+=(s>>i&1)?m.up:-m.down;if(m.kind==='eq'?p===m.k:m.kind==='pos'?p>0:p<0)y++}return [y,N]},
  'xt-prob-dice-eq':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(EQOK(m,a,b))y++;return [y,36]},
  'xt-prob-cards-replace':m=>{let y=0;for(const a of m.c)for(const b of m.c){const ok=m.kind==='lt'?a<b:m.kind==='mult3'?(a+b)%3===0:(a*b)%2===1;if(ok)y++}return [y,m.c.length*m.c.length]},
  'xt-prob-dice-point':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(m.kind==='hyp'?a*b===m.k:(m.kind==='below'?2*b<a+2*m.t:2*b>a+2*m.t))y++;return [y,36]},
  'xt-prob-two-bags':m=>{let y=0;for(const a of m.A)for(const b of m.B){const n=10*a+b;if(m.kind==='prime'?n>1&&[...Array(n).keys()].slice(2).every(d=>n%d):m.kind==='square'?Number.isInteger(Math.sqrt(a*b)):a%b===0)y++}return [y,m.A.length*m.B.length]},
  'xt-prob-coins-sum':m=>{let y=0;for(let s=0;s<8;s++){let t=0;m.coins.forEach((c,i)=>{if(s>>i&1)t+=c});if(m.ge?t>=m.t:t<=m.t)y++}return [y,8]},
  'xt-prob-dice-remainder':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if((m.swap?b%a:a%b)===m.r)y++;return [y,36]},
  'xt-prob-line-up':m=>{const P=[[]];for(let k=0;k<m.n;k++){const nx=[];for(const a of P)for(let v=0;v<m.n;v++)if(!a.includes(v))nx.push([...a,v]);P.splice(0,P.length,...nx)}let y=0;for(const a of P){const iA=a.indexOf(0),iB=a.indexOf(1),iC=a.indexOf(2);const ok=m.kind==='adj'?Math.abs(iA-iB)===1:m.kind==='gap1'?Math.abs(iA-iB)===2:m.kind==='ends'?(Math.min(iA,iB)===0&&Math.max(iA,iB)===m.n-1):m.kind==='notend'?(iA!==0&&iA!==m.n-1):(iA<iB&&iB<iC);if(ok)y++}return [y,P.length]},
  'xt-prob-dice-max':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const v=m.f==='max'?Math.max(a,b):Math.min(a,b);if(m.cmp==='eq'?v===m.k:v>=m.k)y++}return [y,36]},
  'xt-prob-bag-two':m=>{const b=[];m.cnt.forEach((k,ci)=>{for(let i=0;i<k;i++)b.push(ci)});let y=0,n=0;for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){n++;const ok=m.kind==='same'?b[i]===b[j]:m.kind==='diff'?b[i]!==b[j]:(b[i]===0||b[j]===0);if(ok)y++}return [y,n]},
  'xt-prob-hexagon-walk':m=>{let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const pos=(m.mode==='sum'?a+b:a*b)%6;if(pos===m.target)y++}return [y,36]}
 };
 /* ---- 確率以外：答えを元データから計算しなおす ---- */
 /* ---- 大問1（問7の関数の小問・問8の角度・問9の作図）：図と検算は同じ座標から作る ---- */
 const XQ={sg:n=>n<0?'−'+(-n):String(n),pa:n=>n<0?'('+toFr(n)+')':toFr(n),
  /* 代入した式：y = a × (x)² = …、y = k × (x) + c = … */
  sq:(av,x,y)=>'y = '+(av===1?'':toFr(av)+' × ')+(x<0?'('+toFr(x)+')':toFr(x))+'² = '+toFr(y),
  ln:(kv,c,x,y)=>'y = '+(kv===1?'':toFr(kv)+' × ')+(x<0?'('+toFr(x)+')':toFr(x))+(c>0?' + '+c:c<0?' − '+(-c):'')+' = '+toFr(y),
  co:v=>v===1?'':v===-1?'−':toFr(v),ca:k=>k===0?'0':k===1?'a':k===-1?'−a':XQ.sg(k)+'a',
  pt:(r,d)=>[r*Math.cos(d*Math.PI/180),r*Math.sin(d*Math.PI/180)],
  ang:(V,A,B)=>{const u=[A[0]-V[0],A[1]-V[1]],w=[B[0]-V[0],B[1]-V[1]];return Math.acos(Math.max(-1,Math.min(1,(u[0]*w[0]+u[1]*w[1])/Math.hypot(...u)/Math.hypot(...w))))*180/Math.PI},
  meet:(A,B,C,D)=>{const v=[B[0]-A[0],B[1]-A[1]],w=[D[0]-C[0],D[1]-C[1]],den=v[0]*w[1]-v[1]*w[0],t=((C[0]-A[0])*w[1]-(C[1]-A[1])*w[0])/den;return [A[0]+v[0]*t,A[1]+v[1]*t]},
  refl:(P,A,B)=>{const d=[B[0]-A[0],B[1]-A[1]],L=d[0]*d[0]+d[1]*d[1],t=((P[0]-A[0])*d[0]+(P[1]-A[1])*d[1])/L,F=[A[0]+d[0]*t,A[1]+d[1]*t];return [2*F[0]-P[0],2*F[1]-P[1]]},
  side:(P,A,B)=>Math.sign((B[0]-A[0])*(P[1]-A[1])-(B[1]-A[1])*(P[0]-A[0])),
  dl:(P,A,B)=>Math.abs((B[0]-A[0])*(P[1]-A[1])-(B[1]-A[1])*(P[0]-A[0]))/Math.hypot(B[0]-A[0],B[1]-A[1]),
  dd:(P,Q)=>Math.hypot(P[0]-Q[0],P[1]-Q[1]),
  dg:x=>Math.abs(x-Math.round(x))<1e-6?Math.round(x)+'°':'NG',
  ok:'点P（作図は解答例を参照）',
  fx:(n,d)=>'<span class="tokyo-frac"><span>'+n+'</span><span>'+d+'</span></span>',
  item7:'問7（関数の小問）の同系統応用（本型そのものの出題実績を意味しない）',item8:'問8（角度）の同系統応用（本型そのものの出題実績を意味しない）',item9:'問9（作図）の同系統応用（本型そのものの出題実績を意味しない）',
  cons:'を、定規とコンパスを用いて作図せよ。点Pを示す文字Pも書き、作図に用いた線は消さずに残せ。'};
 /* 図：数学の座標（上が正）で受け取り、360×250 の枠に収める。点の名前は center から外向きに置く */
 function xqFig(H,P,segs,o){o=o||{};const circ=o.circles||[],arcs=o.arcs||[],labs=o.labels||[],gp=s=>typeof s==='string'?P[s]:s;
  const all=Object.values(P).concat(segs.flatMap(s=>[gp(s[0]),gp(s[1])]),circ.flatMap(([C,r])=>[[C[0]-r,C[1]-r],[C[0]+r,C[1]+r]]),labs.map(l=>l[1]));
  const xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),lx=Math.min(...xs),hx=Math.max(...xs),ly=Math.min(...ys),hy=Math.max(...ys),sc=Math.min(280/(hx-lx||1),180/(hy-ly||1)),cx=(lx+hx)/2,cy=(ly+hy)/2;
  const at=p=>[+(180+(p[0]-cx)*sc).toFixed(1),+(125-(p[1]-cy)*sc).toFixed(1)];let b='';
  for(const [p,q,dash] of segs)b+=H.line(at(gp(p)),at(gp(q)),dash);
  for(const [C,r,dash] of circ){const A=at(C);b+='<circle cx="'+A[0]+'" cy="'+A[1]+'" r="'+(r*sc).toFixed(1)+'"'+(dash?' stroke-dasharray="5 4"':'')+'/>'}
  for(const [C,r,t0,t1] of arcs){let d='';for(let i=0;i<=8;i++){const t=(t0+(t1-t0)*i/8)*Math.PI/180,A=at([C[0]+r*Math.cos(t),C[1]+r*Math.sin(t)]);d+=(i?' L ':'M ')+A[0]+' '+A[1]}b+='<path d="'+d+'" stroke-dasharray="3 2"/>'}
  const ctr=o.center||[cx,cy],off=o.off||{};
  for(const [n,p] of Object.entries(P)){if((o.hide||[]).includes(n))continue;const A=at(p);let u=off[n];if(!u){const dx=p[0]-ctr[0],dy=p[1]-ctr[1],L=Math.hypot(dx,dy);u=L<1e-9?[.7,-.7]:[dx/L,dy/L]}
   b+='<circle cx="'+A[0]+'" cy="'+A[1]+'" r="1.5" fill="#111"/>'+H.text(+(A[0]+u[0]*14-4*[...n].length).toFixed(1),+(A[1]-u[1]*14+5).toFixed(1),n)}
  for(const [n,p] of labs){const A=at(p);b+=H.text(A[0]+4,A[1]-6,n)}
  return H.svg(b,o.alt||'本文と同じ条件から描いた図。').replace('0 0 360 210','0 0 360 250')}
/* 点の名前を、図形 poly の重心から外向きに置く */
 const xqOut=(P,poly,who)=>{const g=[0,1].map(i=>poly.reduce((s,n)=>s+P[n][i],0)/poly.length),o={};for(const n of who){const d=[P[n][0]-g[0],P[n][1]-g[1]],L=Math.hypot(...d)||1;o[n]=[d[0]/L,d[1]/L]}return o};
 /* 点nの名前を、nから他の点へ向かう線のどれからもいちばんはなれた向きに置く */
 const xqGap=(P,n,nb)=>{const ds=nb.map(k=>Math.atan2(P[k][1]-P[n][1],P[k][0]-P[n][0]));let best=0,bv=-1;for(let i=0;i<16;i++){const a=i*Math.PI/8,v=Math.min(...ds.map(d=>{const x=Math.abs(((a-d)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI);return x}));if(v>bv){bv=v;best=a}}return [Math.cos(best),Math.sin(best)]};
 /* コンパスの跡（中心C、半径r、点Tの付近に短い弧） */
 const xqTr=(C,T,w)=>{const r=XQ.dd(C,T),t=Math.atan2(T[1]-C[1],T[0]-C[0])*180/Math.PI;return [C,r,t-(w||12),t+(w||12)]};
 /* 外角（左回りに曲がる角）の向きの列から、閉じた折れ線の頂点を決める（最後の2辺の長さで閉じる）。閉じられなければ null */
 const xqWalk=(H,dirs,lo,hi)=>{const u=dirs.map(d=>[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)]),n=dirs.length,L=[];let S=[0,0];
  for(let i=0;i<n-2;i++){const l=H.R(lo*10,hi*10)/10;L.push(l);S=[S[0]+l*u[i][0],S[1]+l*u[i][1]]}
  const a=u[n-2],b=u[n-1],det=a[0]*b[1]-a[1]*b[0];if(Math.abs(det)<1e-6)return null;
  const la=(-S[0]*b[1]+S[1]*b[0])/det,lb=(-a[0]*S[1]+a[1]*S[0])/det;if(!(la>=lo&&la<=hi*1.6&&lb>=lo&&lb<=hi*1.6))return null;L.push(la,lb);
  const pts=[[0,0]];for(let i=0;i<n-1;i++)pts.push([pts[i][0]+L[i]*u[i][0],pts[i][1]+L[i]*u[i][1]]);return pts};
 /* 和が tot になる n 個の整数（それぞれ lo 以上 hi 以下） */
 const xqSplit=(H,n,tot,lo,hi)=>{for(let t=0;t<300;t++){const v=[];let s=0;for(let i=0;i<n-1;i++){const x=H.R(lo,hi);v.push(x);s+=x}const l=tot-s;if(l>=lo&&l<=hi){v.push(l);return v}}return null};
 /* 点Pが線分AB上（両はしをのぞく）にあるか */
 const xqOnSeg=(P,A,B)=>XQ.dl(P,A,B)<1e-9&&(P[0]-A[0])*(B[0]-A[0])+(P[1]-A[1])*(B[1]-A[1])>1e-9&&(P[0]-B[0])*(A[0]-B[0])+(P[1]-B[1])*(A[1]-B[1])>1e-9;
 const SOLVE={
  'xt-q7-quad-rate':m=>{const a=m.a[0]/m.a[1];return toFr((a*m.q*m.q-a*m.p*m.p)/(m.q-m.p))},
  'xt-q7-quad-rate-a':m=>m.p+m.q===0?'NG':toFr(m.r*(m.q-m.p)/(m.q*m.q-m.p*m.p)),
  'xt-q7-quad-range-a':m=>{let mx=0;for(let x=m.u;x<=m.v;x++)mx=Math.max(mx,x*x);return m.u<0&&m.v>0?toFr(m.M/mx):'NG'},
  'xt-q7-quad-range-side':m=>{if(m.p*m.q<=0)return 'NG';const a=m.a[0]/m.a[1];let lo=Infinity,hi=-Infinity;for(let i=0;i<=2000;i++){const x=m.p+(m.q-m.p)*i/2000,y=Math.round(a*x*x*1e6)/1e6;lo=Math.min(lo,y);hi=Math.max(hi,y)}return toFr(lo)+' ≦ y ≦ '+toFr(hi)},
  'xt-q7-quad-range-end':m=>{const a=m.a[0]/m.a[1],b=Math.sqrt(m.M/a);if(!(b>-m.u)||Math.abs(b-Math.round(b))>1e-9)return 'NG';return String(Math.round(b))},
  'xt-q7-inverse-rate':m=>m.p*m.q<=0?'NG':toFr((m.k/m.q-m.k/m.p)/(m.q-m.p)),
  'xt-q7-linear-range':m=>{const k=m.k[0]/m.k[1],y=[k*m.u+m.c,k*m.v+m.c].sort((p,q)=>p-q);return toFr(y[0])+' ≦ y ≦ '+toFr(y[1])},
  'xt-q7-quad-value':m=>{const a=m.q/(m.p*m.p);return m.task?'y = '+XQ.co(a)+'x²':toFr(a*m.s*m.s)},
  'xt-q7-quad-same-range':m=>{const y=[m.k*m.u+m.c,m.k*m.v+m.c].sort((p,q)=>p-q);if(y[0]!==0)return 'NG';return toFr(y[1]/Math.max(m.u*m.u,m.v*m.v))},
  'xt-ang-two-tangents':m=>{const P=m.pts;if(Math.abs(XQ.ang(P.A,P.O,P.P)-90)>1e-6||Math.abs(XQ.ang(P.B,P.O,P.P)-90)>1e-6)return 'NG';return XQ.dg(m.task?XQ.ang(P.P,P.A,P.B):XQ.ang(P.C,P.A,P.B))},
  'xt-ang-equal-chords':m=>{const P=m.pts;if(Math.abs(XQ.dd(P.A,P.B)-XQ.dd(P.A,P.D))>1e-9)return 'NG';return XQ.dg(m.task?XQ.ang(P.C,P.A,P.D):XQ.ang(P.B,P.A,P.D))},
  'xt-ang-parallel-chords':m=>{const P=m.pts;if(Math.abs((P.B[1]-P.A[1])*(P.C[0]-P.D[0])-(P.C[1]-P.D[1])*(P.B[0]-P.A[0]))>1e-9)return 'NG';const E=XQ.meet(P.A,P.C,P.B,P.D);return XQ.dg(m.task?XQ.ang(P.C,P.A,P.D):XQ.ang(E,P.A,P.B))},
  'xt-ang-radius-isosceles':m=>{const P=m.pts;return XQ.dg(m.task?XQ.ang(P.A,P.O,P.C):XQ.ang(P.O,P.A,P.C))},
  'xt-ang-rect-fold':m=>{const P=m.pts,C2=XQ.refl(P.C,P.E,P.F);return XQ.dg(m.task?XQ.ang(P.F,P.B,C2):XQ.ang(P.E,P.A,P.F))},
  'xt-ang-rhombus-equilateral':m=>{const P=m.pts,E=[P.B[0]+(P.C[0]-P.B[0])/2-(P.C[1]-P.B[1])*Math.sqrt(3)/2,P.B[1]+(P.C[1]-P.B[1])/2+(P.C[0]-P.B[0])*Math.sqrt(3)/2];return XQ.dg(m.task?XQ.ang(E,P.C,P.D):XQ.ang(P.A,P.B,E))},
  'xt-ang-isosceles-chain':m=>{const P=m.pts,eq=[[P.O,P.A],[P.A,P.B],[P.B,P.C],[P.C,P.D]].map(([u,v])=>XQ.dd(u,v));if(Math.max(...eq)-Math.min(...eq)>1e-9)return 'NG';return XQ.dg(m.task?XQ.ang(P.O,P.A,P.B):XQ.ang(P.C,P.B,P.D))},
  'xt-ang-exterior-bisectors':m=>{const P=m.pts,u=(V,X)=>{const d=[X[0]-V[0],X[1]-V[1]],L=Math.hypot(...d);return [d[0]/L,d[1]/L]},b1=u(P.B,P.P),b2=u(P.B,P.C),c1=u(P.C,P.Q),c2=u(P.C,P.B);
   const D=XQ.meet(P.B,[P.B[0]+b1[0]+b2[0],P.B[1]+b1[1]+b2[1]],P.C,[P.C[0]+c1[0]+c2[0],P.C[1]+c1[1]+c2[1]]);return XQ.dg(XQ.ang(D,P.B,P.C))},
  'xt-ang-parallelogram-bisector':m=>{const P=m.pts,u=(V,X)=>{const d=[X[0]-V[0],X[1]-V[1]],L=Math.hypot(...d);return [d[0]/L,d[1]/L]},a1=u(P.B,P.A),a2=u(P.B,P.C),E=XQ.meet(P.A,P.D,P.B,[P.B[0]+a1[0]+a2[0],P.B[1]+a1[1]+a2[1]]);
   if(!(E[0]>Math.min(P.A[0],P.D[0])&&E[0]<Math.max(P.A[0],P.D[0])))return 'NG';return XQ.dg(m.task?XQ.ang(E,P.A,P.B):XQ.ang(E,P.B,P.D))},
  'xt-cons-tangent-two-lines':m=>{const P=m.pts,p=m.ans;const r1=XQ.dl(p,P.O,P.A),r2=XQ.dl(p,P.O,P.B),perp=(p[0]-P.A[0])*(P.A[0]-P.O[0])+(p[1]-P.A[1])*(P.A[1]-P.O[1]);
   return Math.abs(r1-r2)<1e-9&&Math.abs(perp)<1e-9&&XQ.side(p,P.O,P.A)===XQ.side(P.B,P.O,P.A)&&XQ.side(p,P.O,P.B)===XQ.side(P.A,P.O,P.B)?XQ.ok:'NG'},
  'xt-cons-circle-equidistant':m=>{const P=m.pts,p=m.ans;return Math.abs(XQ.dd(p,P.A)-XQ.dd(p,P.B))<1e-9&&Math.abs(XQ.dd(p,P.O)-m.r)<1e-9&&XQ.side(p,P.A,P.B)===-XQ.side(P.O,P.A,P.B)&&XQ.side(P.O,P.A,P.B)!==0?XQ.ok:'NG'},
  'xt-cons-right-isosceles':m=>{const P=m.pts,p=m.ans;return Math.abs(XQ.dd(p,P.A)-XQ.dd(p,P.B))<1e-9&&Math.abs(XQ.ang(p,P.A,P.B)-90)<1e-9&&XQ.side(p,P.A,P.B)===-XQ.side(P.C,P.A,P.B)?XQ.ok:'NG'},
  'xt-q7-inverse-range':m=>{const g=[];for(let i=0;i<=60;i++)g.push(m.p+(m.q-m.p)*i/60);
   if(!m.task){const y=g.map(x=>m.k/x);return toFr(Math.min(...y))+' ≦ y ≦ '+toFr(Math.max(...y))}
   const hit=[];for(let a=-400;a<=400;a++){if(!a)continue;const y=g.map(x=>a/x),lo=Math.min(...y),hi=Math.max(...y);if(Math.abs((m.sd==='lo'?lo:hi)-m.M)<1e-9)hit.push('a = '+XQ.sg(a)+'、b = '+toFr(m.sd==='lo'?hi:lo))}return hit.length===1?hit[0]:'NG'},
  'xt-q7-prop-inverse':m=>{if(m.task===0)return toFr(m.k/(m.t*m.t));if(m.task===1)return toFr(m.a*m.t*m.t);
   const x=-Math.sign(m.t)*Math.sqrt(m.k/m.a),y=m.a*x;if(Math.abs(x-Math.round(x))>1e-9||Math.abs(y-Math.round(y))>1e-9)return 'NG';return '('+XQ.sg(Math.round(x))+', '+XQ.sg(Math.round(y))+')'},
  'xt-ang-star':m=>{const P=m.pts;if(m.task){const F=XQ.meet(P.A,P.D,P.B,P.E);return XQ.dg(XQ.ang(F,P.A,P.B))}const nb={A:['C','D'],B:['D','E'],C:['E','A'],D:['A','B'],E:['B','C']}[m.u];return XQ.dg(XQ.ang(P[m.u],P[nb[0]],P[nb[1]]))},
  'xt-ang-polygon':m=>{const P=m.pts,N=m.nm,n=N.length,i=N.indexOf(m.u),pv=P[N[(i+n-1)%n]],nx=P[N[(i+1)%n]];return XQ.dg(m.task?XQ.ang(P[m.u],P.P,nx):XQ.ang(P[m.u],pv,nx))},
  'xt-ang-boomerang':m=>{const P=m.pts;if(XQ.side(P.D,P.A,P.B)!==XQ.side(P.C,P.A,P.B)||XQ.side(P.D,P.A,P.C)!==XQ.side(P.B,P.A,P.C)||XQ.side(P.D,P.B,P.C)!==XQ.side(P.A,P.B,P.C))return 'NG';return XQ.dg(m.task?XQ.ang(P.C,P.A,P.D):XQ.ang(P.D,P.B,P.C))},
  'xt-ang-parallel-triangle':m=>{const P=m.pts;if(Math.abs(XQ.dd(P.C,P.A)-XQ.dd(P.C,P.B))>1e-9||Math.abs(XQ.ang(P.A,P.D,P.C)-m.p)>1e-6||Math.abs(P.A[1]-P.D[1])>1e-9||Math.abs(P.B[1]-P.E[1])>1e-9)return 'NG';return XQ.dg(m.task?XQ.ang(P.B,P.A,P.E):XQ.ang(P.B,P.C,P.E))},
  'xt-cons-parallel':m=>{const P=m.pts,p=m.ans,cr=(p[0]-P.D[0])*(P.C[1]-P.A[1])-(p[1]-P.D[1])*(P.C[0]-P.A[0]);return Math.abs(cr)<1e-9&&XQ.dl(p,P.B,P.C)<1e-9&&(p[0]-P.C[0])*(P.C[0]-P.B[0])+(p[1]-P.C[1])*(P.C[1]-P.B[1])>1e-9?XQ.ok:'NG'},
  'xt-cons-reflect':m=>{const A=m.pts[m.v],p=m.ans,[L0,L1]=m.l;return XQ.dd(A,p)>1e-6&&Math.abs(XQ.dd(p,L0)-XQ.dd(A,L0))<1e-9&&Math.abs(XQ.dd(p,L1)-XQ.dd(A,L1))<1e-9?XQ.ok:'NG'},
  'xt-cons-point-sym':m=>{const P=m.pts,V=P[m.v],p=m.ans;return Math.abs(XQ.dd(p,P.O)-XQ.dd(V,P.O))<1e-9&&xqOnSeg(P.O,V,p)?XQ.ok:'NG'},
  'xt-cons-equilateral':m=>{const P=m.pts,p=m.ans,s=XQ.dd(P.A,P.B);return Math.abs(XQ.dd(p,P.A)-s)<1e-9&&Math.abs(XQ.dd(p,P.B)-s)<1e-9&&XQ.side(p,P.A,P.B)===-XQ.side(P.C,P.A,P.B)?XQ.ok:'NG'},
  'xt-cons-angle75':m=>{const P=m.pts,p=m.ans;return Math.abs(XQ.ang(P.A,P.B,p)-m.T)<1e-9&&xqOnSeg(p,P.B,P.C)?XQ.ok:'NG'},
  'xt-sp-cube-inner-tetra':m=>{const a=m.a,P={A:[0,0,a],C:[a,a,a],F:[a,0,0],H:[0,a,0]},sub=(u,v)=>u.map((x,i)=>x-v[i]),cr=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
   if(m.task===0){const c=cr(sub(P.C,P.A),sub(P.F,P.A)),ar=Math.hypot(...c)/2,k=ar/Math.sqrt(3);if(Math.abs(k-Math.round(k))>1e-9)return 'NG';return Math.round(k)+'√3 cm²'}
   const u=sub(P.C,P.A),v=sub(P.F,P.A),w=sub(P.H,P.A),c=cr(u,v),vol=Math.abs(c[0]*w[0]+c[1]*w[1]+c[2]*w[2])/6;return toFr(vol)+' cm³'},
  'xt-fn-parabola-bisect':m=>{const a=m.a[0]/m.a[1],P=[-m.p,a*m.p*m.p],Q=[m.q,a*m.q*m.q];const thr=(U,V)=>{if(Math.abs(U[0]-V[0])<1e-12)return 'NG';const k=(V[1]-U[1])/(V[0]-U[0]);return lineStr(k,U[1]-k*U[0])};
   if(m.task===0)return thr(P,Q);if(m.task===1)return thr(Q,[P[0]/2,P[1]/2]);return thr([0,0],[(P[0]+Q[0])/2,(P[1]+Q[1])/2])},
  'xt-fn-two-lines-bisect':m=>{const a=m.a,b=m.b,c=m.c;const bis=(f,lo,hi)=>{for(let i=0;i<200;i++){const mid=(lo+hi)/2;if(f(lo)*f(mid)<=0)hi=mid;else lo=mid}return (lo+hi)/2};
   const xA=bis(x=>a*x+b-(c-x),-50,50),yA=c-xA,xB=bis(x=>a*x+b,-50,50),xC=c;
   if(m.task===0)return '('+toFr(xA)+', '+toFr(yA)+')';
   if(m.task===1)return toFr((xC-xB)*yA/2)+' cm²';
   const xM=(xB+xC)/2;if(Math.abs(xM-xA)<1e-9)return 'NG';const k=yA/(xA-xM);return lineStr(k,yA-k*xA)},
  'xt-fn-two-lines':m=>{const toF=x=>{for(let d=1;d<=400;d++){const n=Math.round(x*d);if(Math.abs(n/d-x)<1e-9)return ft(fr(n,d))}return 'NG'};const a=m.a[0]/m.a[1],c=m.c;
   if(m.task===0){let lo=0,hi=c;for(let i=0;i<200;i++){const mid=(lo+hi)/2;if(a*mid-(c-mid)<0)lo=mid;else hi=mid}const x=(lo+hi)/2;return '('+toF(x)+', '+toF(c-x)+')'}
   if(m.task===1){const y=c-m.s;return 'y = '+(Math.abs(y/m.s-1)<1e-12?'':toF(y/m.s))+'x'}
   const ys=t=>[c-t,a*t];let lo=0,hi=c/(a+1);for(let i=0;i<200;i++){const mid=(lo+hi)/2;const [q,r]=ys(mid);if((q-r)-m.K*r>0)lo=mid;else hi=mid}return 'x = '+toF((lo+hi)/2)},
  'xt-fn-parabola-line':m=>{const a=m.a[0]/m.a[1],f=x=>a*x*x;
   if(m.task===0){let lo=Infinity,hi=-Infinity;const N=24000;for(let i=0;i<=N;i++){const y=f(m.l+(m.r-m.l)*i/N);lo=Math.min(lo,y);hi=Math.max(hi,y)}const sn=v=>toFr(Math.round(v*400)/400);return sn(lo)+' ≦ y ≦ '+sn(hi)}
   const A=[-m.p,f(-m.p)],B=[m.q,f(m.q)];const k=(B[1]-A[1])/(B[0]-A[0]),b=A[1]-k*A[0];if(m.task===1)return lineStr(k,b);
   const area=(P,Q,R)=>Math.abs((Q[0]-P[0])*(R[1]-P[1])-(R[0]-P[0])*(Q[1]-P[1]))/2;const tgt=m.K*area(A,[0,0],B);let lo=b,hi=b+1;while(area(A,[0,hi],B)<tgt)hi*=2;for(let i=0;i<200;i++){const mid=(lo+hi)/2;if(area(A,[0,mid],B)<tgt)lo=mid;else hi=mid}return toFr((lo+hi)/2)},
  'xt-sp-box-edge-point':m=>{const {a,b,c}=m;const V3=(o,p,q,r)=>{const u=[p[0]-o[0],p[1]-o[1],p[2]-o[2]],v=[q[0]-o[0],q[1]-o[1],q[2]-o[2]],w=[r[0]-o[0],r[1]-o[1],r[2]-o[2]];return Math.abs(u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0]))/6};
   const A=[0,0,c],B=[a,0,c],C=[a,b,c],D=[0,b,c],E=[0,0,0],F=[a,0,0],G=[a,b,0],Hh=[0,b,0];
   if(m.task===0){const P=[a,b,c-m.t];const L2=Math.round((P[0]-A[0])**2+(P[1]-A[1])**2+(P[2]-A[2])**2);for(let k=Math.floor(Math.sqrt(L2));k>=1;k--)if(L2%(k*k)===0){const r=L2/(k*k);return (r===1?String(k):(k===1?'':k)+'√'+r)+' cm'}return 'NG'}
   const g=t=>{const P=[a,b,c-t];return V3(P,E,F,G)+V3(P,E,G,Hh)-m.K*V3(P,B,C,D)};let lo=1e-9,hi=c-1e-9;for(let i=0;i<200;i++){const mid=(lo+hi)/2;if(g(mid)>0)lo=mid;else hi=mid}return toFr((lo+hi)/2)+' cm'},
  'xt-fn-parabola-rect':m=>{const a=m.a[0]/m.a[1];const bis=(f,lo,hi)=>{for(let i=0;i<200;i++){const mid=(lo+hi)/2;if(f(lo)*f(mid)<=0)hi=mid;else lo=mid}return (lo+hi)/2};
   if(m.task===0)return lineStr(a*m.s*m.s/m.s,0);
   if(m.task===1){const t=bis(t=>a*t*t-2*t,1e-6,1000);return '('+toFr(t)+', '+toFr(a*t*t)+')'}
   const t=bis(t=>2*(2*t+a*t*t)-m.L,0,1000);return toFr(t)},
  'xt-fn-parabola-vseg':m=>{const a=m.a[0]/m.a[1],p=m.p,q=m.q,k=a*(q-p),b=a*p*q;if(m.task===0)return 'A(−'+p+', '+toFr(a*p*p)+')、B('+q+', '+toFr(a*q*q)+')';
   const g=x=>k*x+b-a*x*x;if(m.task===1)return toFr(g(m.t))+' cm';
   const D=k*k-4*a*(m.L-b);if(D<0)return 'NG';const rs=[(k+Math.sqrt(D))/(2*a),(k-Math.sqrt(D))/(2*a)].filter(x=>x>1e-9&&x<q-1e-9);if(rs.length!==1)return 'NG';return toFr(rs[0])},
  'xt-sp-eqprism-edge-point':m=>{const {a,h,t}=m;if(m.task===0){const q=t*t+3*a*a/4,r=Math.round(Math.sqrt(q));if(r*r!==q||a%2)return 'NG';return (a/2*r)+' cm²'}const g=(x,y)=>y?g(y,x%y):x;const G=g(t,3*h);return (t/G)+' : '+(3*h/G)},
  'xt-fn-parabola-two':m=>{const a=m.a[0]/m.a[1],b=m.b[0]/m.b[1],s=m.s;const k=Math.sqrt(a/b);if(Math.abs(k-Math.round(k))>1e-9||a<=b)return 'NG';
   if(m.task===0)return toFr((a-b)*s*s)+' cm';if(m.task===1)return 'R('+toFr(k*s)+', '+toFr(a*s*s)+')';return toFr((k-1)/(a-b))},
  'xt-sp-cube-corner-cut':m=>{const {a,p,q,r}=m;if(m.task===0){if(p!==q||q!==r||p%2||p>a)return 'NG';return (p*p/2)+'√3 cm²'}if(p*q*r%6||p>a||q>a||r>a)return 'NG';return (a*a*a-p*q*r/6)+' cm³'},
  'xt-fn-parallel-rhombus':m=>{const k=m.k[0]/m.k[1],h=m.b1-m.b2;if(m.task===0)return lineStr(k,m.ys-k*m.s);if(h<=0)return 'NG';if(m.task===1){const t=m.S/h;return 'P('+toFr(t)+', '+toFr(k*t+m.b1)+')'}const t=h/Math.sqrt(1+k*k);return toFr(t)},
  'xt-sp-pyramid-parallel-cut':m=>{const {a,e,mm,nn}=m;const h2=e*e-a*a/2,h=Math.sqrt(h2);if(!Number.isInteger(h)||h<=0)return 'NG';const k=mm/(mm+nn);if(m.task===0){const s=a*k;if(!Number.isInteger(s*s))return 'NG';return (s*s)+' cm²'}return toFr(a*a*h/3*(1-k*k*k))+' cm³'},
  'xt-sp-cylinder-points':m=>{const {r,h,th}=m;if(m.task===0){const c2={60:1,90:2,120:3,180:4}[th]*r*r;return xtSurd(h*h+c2)+' cm'}if(th===180)return 'NG';if(th===90)return toFr(r*r*h/6)+' cm³';const v=r*r*h/12;const f=toFr(v).split('/');const nm=f[0]==='1'?'':f[0];return nm+'√3'+(f[1]?'/'+f[1]:'')+' cm³'},
  'xt-fn-parabola-hk-mid':m=>{const d=m.d;if(m.task===0){const y0=m.s*m.s/d;return lineStr(-y0/m.s,y0)}
   const t=(d+Math.sqrt(d*d+8*m.c*d))/2;if(t<=0||Math.abs(t-Math.round(t))>1e-9)return 'NG';return toFr(t)},
  'xt-fn-lattice-tri':m=>{const {a,b}=m;if(m.task===0)return lineStr(-b/a,b);let c=0;for(let x=0;x<=a;x++)for(let y=0;y<=b;y++){const lhs=b*x+a*y,in_=lhs<a*b&&x>0&&y>0,on=lhs<=a*b;if(m.task===1?in_:on)c++}return c+'個'},
  'xt-fn-parabola-equal-area':m=>{const a=m.a[0]/m.a[1],{p,q,n}=m,c=a*p*q;if(m.task===0)return toFr(c*(p+q)/2)+' cm²';
   if(m.task===2)return q>p?String(q-p):'NG';const D=(q-p)*(q-p)+4*(1+n)*p*q,r=((q-p)+Math.sqrt(D))/2;return Math.abs(r-Math.round(r))<1e-9&&r>q?String(Math.round(r)):'NG'},
  'xt-fn-quad-bisect':m=>{const {xa,ya,b,c}=m;if(m.task===0)return 'A('+xa+', '+ya+')';const S1=b*xa/2,S2=c*ya/2,S=S1+S2;if(m.task===1)return toFr(S)+' cm²';
   let xd,yd;if(S1>=S/2){xd=S/b;yd=b+(ya-b)/xa*xd}else{yd=S/c;xd=c-(c-xa)*yd/ya}if(Math.abs(S1-S/2)<1e-9)return 'NG';return lineStr(yd/xd,0)},
  'xt-sp-cone-path':m=>{const {r,k,task}=m,l=m.l;if(task===0){if(l<=r)return 'NG';const n=Math.pow(r,4)*(l*l-r*r)/9;return Number.isInteger(n)?xtSurd(n)+'π cm³':'NG'}if(task===1)return (360/k)+'°';
   const q=k===2?9*l*l/4:k===3?7*l*l/4:5*l*l/4;return Number.isInteger(q)?xtSurd(q)+' cm':'NG'},
  'xt-fn-parabola-isosceles':m=>{const a=m.a[0]/m.a[1],t=m.t,y=a*t*t;if(m.task===0)return 'B(0, '+toFr(2*y)+')';if(m.task===1)return lineStr(-a*t,2*y);return 'C(−'+(2*t)+', '+toFr(4*y)+')'},
  'xt-sp-pyramid-side-path':m=>{const {a,l,task}=m;if(a%2||a*a>=2*l*l||a>=2*l)return 'NG';const sp=n=>{let k=1,r=n;for(let d=2;d*d<=r;d++)while(r%(d*d)===0){r/=d*d;k*=d}return [k,r]};
   if(task===0){const [c,r]=sp(l*l-a*a/2);const co=a*a*c/3;if(!Number.isInteger(co))return 'NG';return (co===1&&r>1?'':co)+(r>1?'√'+r:'')+' cm³'}
   const [c,r]=sp(l*l-a*a/4);const co=2*a*c/l;if(!Number.isInteger(co)&&r>1)return 'NG';return (Number.isInteger(co)?(co===1&&r>1?'':String(co)):toFr(co))+(r>1?'√'+r:'')+' cm'},
  'xt-fn-parabola-ratio':m=>{const a=m.a[0]/m.a[1],p=m.p,q=m.q;if(m.task===0)return lineStr(a*(q-p),a*p*q);if(m.task===1){let x=p,y=q;while(y){[x,y]=[y,x%y]}return (p/x)+' : '+(q/x)}return 'C(0, '+toFr(a*p*q)+')'},
  'xt-sp-cube-face-path':m=>{const {a,t,task}=m;if(task===0){if(t<=0||t>=a)return 'NG';return toFr(a*a*(a-t)/6)+' cm³'}return a+'√5 cm'},
  'xt-fn-parabola-min-path':m=>{const a=m.a[0]/m.a[1],p=m.p,q=m.q,yA=a*p*p,yB=a*q*q;const x=p*q*(p-q)/(p*p+q*q);if(m.task===0)return 'P('+toFr(x)+', 0)';if(m.task===1)return xtSurd((p+q)*(p+q)+(yA+yB)*(yA+yB))+' cm';const sl=(yA+yB)/(p+q);return lineStr(sl,yB-sl*q)},
  'xt-fn-parabola-sym-tri':m=>{const a=m.a[0]/m.a[1],t=m.t;if(m.task===0)return toFr(t*(a*t*t-m.r))+' cm²';return 'P('+t+', '+toFr(a*t*t)+')'},
  'xt-sp-box-diag-point':m=>{const {a,b,c,t,task}=m;if(t<=0||t>=b)return 'NG';if(task===0)return xtSurd(a*a+t*t+c*c)+' cm';return toFr(a*b*c/3)+' cm³'},
  'xt-fn-parabola-iso-xaxis':m=>{const a=m.a[0]/m.a[1],t=m.s,y=a*t*t;const pp=(t*t+y*y)/(2*t);if(m.task===0)return xtSurd(t*t+y*y)+' cm';if(m.task===1)return 'P('+toFr(pp)+', 0)';return toFr(pp*y/2)+' cm²'},
  'xt-fn-line-rect':m=>{const k=m.k[0]/m.k[1],c=m.c,y=x=>c-k*x,xA=c/k;const bis=(f,lo,hi)=>{for(let i=0;i<200;i++){const mid=(lo+hi)/2;if(f(lo)*f(mid)<=0)hi=mid;else lo=mid}return (lo+hi)/2};
   if(m.task===0){const x=bis(x=>y(x)-x,0,xA);return '('+toFr(x)+', '+toFr(y(x))+')'}
   if(m.task===1){const x=bis(x=>xA*y(x)/2-m.S,0,xA);return '('+toFr(x)+', '+toFr(y(x))+')'}
   const tri=(P,Q,R)=>Math.abs((Q[0]-P[0])*(R[1]-P[1])-(R[0]-P[0])*(Q[1]-P[1]))/2;const x=bis(x=>tri([0,0],[xA,0],[x,y(x)])*m.K-tri([0,0],[0,c],[x,y(x)]),1e-12,xA-1e-12);return lineStr(y(x)/x,0)},
  'xt-sp-prism-edge-point':m=>{const {a,b,h,t}=m;const V3=(o,p,q,r)=>{const u=[p[0]-o[0],p[1]-o[1],p[2]-o[2]],v=[q[0]-o[0],q[1]-o[1],q[2]-o[2]],w=[r[0]-o[0],r[1]-o[1],r[2]-o[2]];return Math.abs(u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0]))/6};
   const B=[0,0,h],C=[0,b,h],E=[0,0,0],F=[0,b,0],P=[a,0,h-t];
   if(m.task===0){const L2=Math.round((P[0]-E[0])**2+(P[1]-E[1])**2+(P[2]-E[2])**2);for(let k=Math.floor(Math.sqrt(L2));k>=1;k--)if(L2%(k*k)===0){const r=L2/(k*k);return (r===1?String(k):(k===1?'':k)+'√'+r)+' cm'}return 'NG'}
   return toFr(V3(P,B,C,F)+V3(P,B,F,E))+' cm³'},
  'xt-sp-pyramid-edge-point':m=>{const {a,h,m:mm,n}=m;const r=mm/(mm+n);const O=[a/2,a/2,h],A=[0,0,0],B=[a,0,0],C=[a,a,0],D=[0,a,0];const P=[O[0]+(C[0]-O[0])*r,O[1]+(C[1]-O[1])*r,O[2]+(C[2]-O[2])*r];
   if(m.task===0){const L2r=(P[0]-A[0])**2+(P[1]-A[1])**2+(P[2]-A[2])**2,L2=Math.round(L2r);if(Math.abs(L2-L2r)>1e-9)return 'NG';for(let k=Math.floor(Math.sqrt(L2));k>=1;k--)if(L2%(k*k)===0){const q=L2/(k*k);return (q===1?String(k):(k===1?'':k)+'√'+q)+' cm'}return 'NG'}
   const u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[D[0]-A[0],D[1]-A[1],D[2]-A[2]],w=[P[0]-A[0],P[1]-A[1],P[2]-A[2]];const V=Math.abs(u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0]))/6;return toFr(V)+' cm³'},
  'xt-data-class-mean':m=>{let A=0,S=0;m.c.forEach((v,i)=>{if(i!==m.k){A+=(m.s0+i*m.w+m.w/2)*v;S+=v}});const vk=m.s0+m.k*m.w+m.w/2;const x=(m.M*S-A)/(vk-m.M);return Number.isInteger(Math.round(x*1e9)/1e9)?Math.round(x):NaN},
  'xt-data-mean-median':m=>{const n=m.v.length+1;const a=m.M*n-m.v.reduce((p,q)=>p+q,0);const s=m.v.concat([a]).sort((p,q)=>p-q);return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2},
  'xt-data-iqr-add':m=>{const s=m.v.concat([m.a]).sort((p,q)=>p-q);return (s[8]+s[9])/2-(s[2]+s[3])/2},
  'xt-data-relfreq-total':m=>m.mode==='total'?Math.round(m.k1/m.r1):Math.round(m.r2*m.k1/m.r1),
  'xt-data-fix-record':m=>{const w=m.v.slice().sort((a,b)=>a-b);return m.mode==='median'?w[4]:w.reduce((a,b)=>a+b,0)/9},
  'xt-data-merge-median':m=>{const w=[...m.A,...m.B].sort((a,b)=>a-b),n=w.length;return n%2?w[(n-1)/2]:(w[n/2-1]+w[n/2])/2},
  'xt-data-range-median':m=>{const K=m.K.slice().sort((a,b)=>a-b),mx=K[K.length-1],mi=K[0];const md=v=>{v=v.slice().sort((a,b)=>a-b);const n=v.length;return n%2?v[(n-1)/2]:(v[n/2-1]+v[n/2])/2};const c=[mx-m.R,mi+m.R].filter(x=>md([...K,x])===m.M);return c.length===1?c[0]:null},
  'xt-data-quartile-pos':m=>{const N=m.N,h=Math.floor(N/2);if(h%2===0)return null;const q1=(h+1)/2,q3=N-h+q1;const pos=m.q===1?q1:q3;return m.from==='small'?pos:N+1-pos},
  'xt-data-mean-eq-median':m=>{const sol=[];for(let x=m.lo;x<=m.hi;x++){const v=[...m.v,x].sort((a,b)=>a-b);const S=v.reduce((a,b)=>a+b,0);if(S===7*v[3])sol.push(x)}return sol.length===1?sol[0]:NaN},
  'xt-data-rep-order':m=>{const a=[...m.v].sort((p,q)=>p-q),n=a.length;const mean=a.reduce((p,q)=>p+q,0)/n,med=(a[n/2-1]+a[n/2])/2;const cnt={};a.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mx=Math.max(...Object.values(cnt));const modes=Object.keys(cnt).filter(k=>cnt[k]===mx).map(Number);if(modes.length!==1)return 'NG';const r=[['平均値',mean],['中央値',med],['最頻値',modes[0]]];if(new Set(r.map(x=>x[1])).size<3)return 'NG';return r.sort((p,q)=>q[1]-p[1]).map(x=>x[0]).join('、')},
  'xt-data-shift-summary':m=>{const f=x=>String(Math.round(x*10)/10);if(m.kind==='all')return '平均値 '+f(m.M+m.k)+'、中央値 '+f(m.Md+m.k)+'、範囲 '+f(m.Rg);return '平均値 '+f(m.M+m.k/m.N)+'、中央値 '+f(m.Md)+'、範囲 '+f(m.Rg+m.k)},
  'xt-data-two-unknown-range':m=>{const n=m.v.length+2;const S=m.M*n-m.v.reduce((p,q)=>p+q,0);const b=(S-m.k)/2,a=b+m.k;const all=m.v.concat([a,b]);return Math.max(...all)-Math.min(...all)},
  'xt-data-regroup-mode':m=>{const g=[];for(let i=0;i<m.c.length;i+=2)g.push(m.c[i]+m.c[i+1]);const mx=Math.max(...g);if(g.filter(v=>v===mx).length>1)return NaN;return m.lo+10*g.indexOf(mx)+5},
  'xt-data-sample-estimate':m=>{const v=m.kind==='mix'?m.N*(m.n-m.k)/m.k:m.T*m.k/m.n;return Number.isInteger(v)?v:NaN},
  'xt-data-box-atleast':m=>{const N=m.N,h=Math.floor(N/2),s0=N-h+1;const L=Math.floor(h/2)+1;const P=h%2?s0+(h-1)/2:s0+h/2;const Qp=h%2?s0+(h-1)/2:s0+h/2-1;return m.kind==='ge'?N-P+1:Qp-L+1},
  'xt-data-relfreq-estimate':m=>Math.round(m.c[m.c.length-1]*m.N/m.n[m.n.length-1]),
  'xt-data-box-statements':m=>{const T=XT_BOXST;const tr=m.st.map(([k,x])=>T[k].f(m.g[x],m.g[1-x]));if(tr.filter(Boolean).length!==1)return 'NG';return 'アイウエ'[tr.indexOf(true)]},
  'xt-data-base-diff':m=>{const sm=m.d.reduce((a,b)=>a+b,0);if(m.mode==='mean')return m.base+sm/m.d.length;return m.base+m.d.length*(m.mean-m.base)-(sm-m.d[m.hide])},
  'xt-data-cumrel':m=>{const N=m.c.reduce((a,b)=>a+b,0);let t=0;for(let i=0;i<=m.k;i++)t+=m.c[i];return Math.round(t/N*1000)/1000},
  'xt-data-iqr-unknown':m=>{const s=m.v.slice().sort((p,q)=>p-q).concat([1e9]),n=s.length;const md=a=>{const k=a.length;return k%2?a[(k-1)/2]:(a[k/2-1]+a[k/2])/2};const h=Math.floor(n/2);const lo=s.slice(0,h),hi=s.slice(n-h);if(m.mode==='med')return md(s);return md(hi)-md(lo)},
  'xt-data-hidden-freq':m=>{const cm=k=>m.lo+m.w*k+m.w/2;let K=0,KS=0;m.c.forEach((v,k)=>{if(k!==m.i&&k!==m.j){K+=v;KS+=v*cm(k)}});const r1=m.N-K,r2=m.N*m.M-KS;const b=(r2-cm(m.i)*r1)/(cm(m.j)-cm(m.i)),a=r1-b;if(!(Number.isInteger(a)&&Number.isInteger(b)&&a>0&&b>0))return 'NG';return 'ア '+a+'、イ '+b},
  'xt-data-combined-mean':m=>m.mode==='whole'?(m.n1*m.a1+m.n2*m.a2)/(m.n1+m.n2):((m.n1+m.n2)*m.M-m.n1*m.a1)/m.n2,
  'xt-data-correction':m=>{const a=m.v.slice(),b=m.v.slice();b[m.i]=m.to;const st=x=>{const s=x.slice().sort((p,q)=>p-q),n=s.length;return {mean:s.reduce((p,q)=>p+q,0)/n,med:n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,rng:s[n-1]-s[0]}};const A=st(a),B=st(b);const keep=[['平均値','mean'],['中央値','med'],['範囲','rng']].filter(([,k])=>A[k]===B[k]).map(([w])=>w);return keep.length?keep.join('、'):'NG'},
  'xt-data-median-class':m=>{const N=m.c.reduce((a,b)=>a+b,0);const pos=[N/2,N/2+1];const cls=v=>{let acc=0;for(let i=0;i<m.c.length;i++){acc+=m.c[i];if(acc>=v)return i}};const i=cls(pos[0]),j=cls(pos[1]);if(i!==j)return 'NG';const lab=i*m.w+m.u+'以上'+(i+1)*m.w+m.u+'未満';const mx=Math.max(...m.c);if(m.c.filter(v=>v===mx).length>1)return 'NG';const mode=m.c.indexOf(mx)*m.w+m.w/2;return '(1) '+lab+'の階級 (2) '+mode+m.u},
  'xt-data-relfreq-compare':m=>{const r=c=>c.slice(m.th).reduce((a,b)=>a+b,0)/c.reduce((a,b)=>a+b,0);return r(m.c1)>r(m.c2)?1:2},
  'xt-data-remove-outlier':m=>{const v=m.v,N=v.length,S=v.reduce((a,b)=>a+b,0),X=v[N-1],w=v.slice(0,N-1);const med=a=>{const n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2};
   const dm=S/N-(S-X)/(N-1),dd=med(v)-med(w);if(!Number.isInteger(S/N)||!Number.isInteger((S-X)/(N-1))||dd<=0)return 'NG';return '平均値 '+num(dm)+m.unit+'、中央値 '+num(dd)+m.unit},
  'xt-data-mean-bounds':m=>{const N=m.c.reduce((a,b)=>a+b,0);const L=m.c.reduce((a,v,i)=>a+(m.s0+i*m.w)*v,0);const lo=L/N,hi=(L+m.w*N)/N;if(Math.round(lo*10)!==lo*10)return 'NG';const f=x=>String(Math.round(x*10)/10);return f(lo)+m.u+'以上'+f(hi)+m.u+'未満'},
  'xt-data-mode-median':m=>{const ok=a=>{const v=[...m.K,a].sort((x,y)=>x-y);const med=v[5];const c={};v.forEach(x=>c[x]=(c[x]||0)+1);const mx=Math.max(...Object.values(c));const modes=Object.keys(c).filter(k=>c[k]===mx).map(Number);return modes.length===1&&modes[0]===med};const sol=[];for(let a=m.lo;a<=m.hi;a++)if(ok(a))sol.push(a);return sol.length===1?sol[0]:null},
  'xt-data-add-one':m=>m.mode==='median'?2*m.target-m.v[3]:8*m.target-m.v.reduce((x,y)=>x+y,0)
 };
 const pick2=(H,a)=>a[H.R(0,a.length-1)];
 const num=v=>Number.isInteger(v)?String(v):String(Math.round(v*10)/10);
 const DEFS=[
  {id:'xt-prob-dice-root',label:'さいころの目でつくる分数・平方根が整数になる確率',method:'表で36通りを整理し、整数になる条件（わりきれる・中が平方数）を満たす組を数える。',year:2024,file:'math_mondai',gen(H){
   const mode=['div','sum','prod2'][H.R(0,2)];const m={mode};const [y,n]=COUNT['xt-prob-dice-root'](m),v=fr(y,n);
   const expr=mode==='div'?'分数 b/a':mode==='sum'?'√(a + b)':'√(2ab)';
   const hits=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){if(mode==='div'?b%a===0:Number.isInteger(Math.sqrt(mode==='sum'?a+b:2*a*b)))hits.push('('+a+', '+b+')')}
   const why=mode==='div'?'bがaでわりきれる組を数える。':mode==='sum'?'a + b は2から12までの整数なので、a + b が4か9になる組を数える。':'2ab が平方数になる組を数える。2ab は偶数なので、2ab = 4、16、36、64、… すなわち ab = 2、8、18、32、… になる組を考える。';
   return {model:m,questionHtml:'1から6までの目が出る大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとするとき、'+expr+' の値が整数になる確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:why+'(a, b) で表すと、'+hits.join('、')+'の'+y+'通り。目の出方は全部で36通りなので、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-gcd',label:'2つの目の最大公約数・最小公倍数',method:'6×6の表に、2つの目の最大公約数（最小公倍数）を書きこんで数える。',year:2024,file:'math_mondai',gen(H){
   const mode=['g1','gk','lk'][H.R(0,2)];const k=mode==='gk'?[2,3][H.R(0,1)]:mode==='lk'?[6,12][H.R(0,1)]:0;const m={mode,k};const [y,n]=COUNT['xt-prob-dice-gcd'](m),v=fr(y,n);
   const gg=(a,b)=>b?gg(b,a%b):a;const hits=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const g0=gg(a,b),l=a*b/g0;if(mode==='g1'?g0===1:mode==='gk'?g0===k:l===k)hits.push('('+a+', '+b+')')}
   const cond=mode==='g1'?'aとbの最大公約数が1になる':mode==='gk'?'aとbの最大公約数が'+k+'になる':'aとbの最小公倍数が'+k+'になる';
   const why=mode==='g1'?'最大公約数が1になるのは、aとbが1以外の公約数をもたない組。':mode==='gk'?'aとbがどちらも'+k+'の倍数で、'+k+'より大きい公約数をもたない組を数える。':'aとbがどちらも'+k+'の約数で、最小公倍数がちょうど'+k+'になる組を表で数える。';
   return {model:m,questionHtml:'1から6までの目が出る大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとするとき、'+cond+'確率を求めよ。ただし、aとbが同じ数のときは、その数を最大公約数、最小公倍数とする。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:why+'（a, b）で表すと、'+hits.join('、')+'の'+y+'通り。目の出方は全部で36通りなので、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-coin-dice',label:'硬貨とさいころで決まる得点',method:'硬貨の表・裏と、さいころの目の組を12通りの表にして、それぞれの得点を書きこんで数える。',year:2024,file:'math_mondai',gen(H){
   const mul=[2,3][H.R(0,1)],add=[1,2,3][H.R(0,2)],kind=['ge','even','mult3'][H.R(0,2)];const k=kind==='ge'?H.R(5,9):0;const m={mul,add,kind,k};const [y,n]=COUNT['xt-prob-coin-dice'](m),v=fr(y,n);if(y===0||y===12)return null;
   const cond=kind==='ge'?'得点が'+k+'点以上になる':kind==='even'?'得点が偶数になる':'得点が3の倍数になる';
   const ok=x=>kind==='ge'?x>=k:kind==='even'?x%2===0:x%3===0;const row=(h,f)=>[1,2,3,4,5,6].map(a=>f(a)).map(x=>ok(x)?'<b>'+x+'</b>':String(x)).join('、');
   const hy=[1,2,3,4,5,6].filter(a=>ok(a*mul)).length,ty=y-hy;
   return {model:m,questionHtml:'1枚の硬貨と、1から6までの目が出る1つのさいころを同時に1回投げる。硬貨の表が出たときは、さいころの出た目の数の'+mul+'倍を得点とし、裏が出たときは、さいころの出た目の数に'+add+'を加えた数を得点とする。'+cond+'確率を求めよ。ただし、硬貨の表と裏のどちらが出ることも同様に確からしく、さいころのどの目が出ることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'硬貨の表・裏の2通りと、さいころの目の6通りで、出方は全部で 2 × 6 = 12通り。表のときの得点は、目が1〜6の順に '+row(1,a=>a*mul)+'で、条件に合うのは'+hy+'通り。裏のときの得点は '+row(0,a=>a+add)+'で、条件に合うのは'+ty+'通り。合わせて'+y+'通りなので、確率は '+y+'/12'+(v[1]===12?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-three-digit',label:'カードを順に並べてつくる3けたの数',method:'百の位・十の位・一の位に入るカードを順に決めていき、条件に合う並べ方を、一の位など条件に関わる位から数える。',year:2024,file:'math_mondai',gen(H){
   const C=[[1,2,3,4],[1,2,3,4,5],[2,3,4,5],[1,3,4,6],[2,4,5,7]][H.R(0,4)];const kind=['even','mult3','gt','mult4'][H.R(0,3)];const k=kind==='gt'?[C[1]*100+50,C[2]*100,C[2]*100+30][H.R(0,2)]:0;const m={c:C,kind,k};const [y,n]=COUNT['xt-prob-three-digit'](m);if(y===0||y===n)return null;const v=fr(y,n);
   const cond=kind==='even'?'できた3けたの数が偶数になる':kind==='mult3'?'できた3けたの数が3の倍数になる':kind==='gt'?'できた3けたの数が'+k+'より大きくなる':'できた3けたの数が4の倍数になる';
   const L=C.length,R2=(L-1)*(L-2);let why;
   if(kind==='even'){const e=C.filter(x=>x%2===0);why='偶数になるのは、一の位が偶数のとき。一の位は'+e.join('、')+'の'+e.length+'通りで、そのそれぞれについて、百の位と十の位の並べ方が '+(L-1)+' × '+(L-2)+' = '+R2+'（通り）あるので、'+e.length+' × '+R2+' = '+y+'（通り）。'}
   else if(kind==='mult3'){const cb=[];for(let i=0;i<L;i++)for(let j=i+1;j<L;j++)for(let t=j+1;t<L;t++)if((C[i]+C[j]+C[t])%3===0)cb.push('{'+C[i]+', '+C[j]+', '+C[t]+'}');why='3の倍数になるのは、3つの数の和が3の倍数になるとき。そのような3枚の組は'+cb.join('、')+'の'+cb.length+'組で、それぞれ並べ方が 3 × 2 × 1 = 6（通り）あるので、'+cb.length+' × 6 = '+y+'（通り）。'}
   else if(kind==='mult4'){const en=[];for(const b of C)for(const d of C)if(b!==d&&(10*b+d)%4===0)en.push(10*b+d);why='4の倍数になるのは、下2けたの数が4の倍数になるとき。下2けたは'+en.join('、')+'の'+en.length+'通りで、そのそれぞれについて百の位は残りの'+(L-2)+'通りなので、'+en.length+' × '+(L-2)+' = '+y+'（通り）。'}
   else{const h0=Math.floor(k/100);const big=C.filter(x=>x>h0);const eq=[];if(C.includes(h0))for(const b of C)for(const d of C){if(b===h0||d===h0||b===d)continue;const x=100*h0+10*b+d;if(x>k)eq.push(x)}
    why=(big.length?'百の位が'+big.join('、')+'のときは、どれも'+k+'より大きく、それぞれ '+(L-1)+' × '+(L-2)+' = '+R2+'（通り）。':'')+(C.includes(h0)?'百の位が'+h0+'のときは、'+(eq.length?eq.join('、')+'の'+eq.length+'通り。':'条件に合う数はない。'):'')+'合わせて '+(big.length?big.length+' × '+R2+(eq.length?' + '+eq.length:''):eq.length)+' = '+y+'（通り）。'}
   return {model:m,questionHtml:C.join('、')+'の数字を1つずつ書いた'+L+'枚のカードがある。この'+L+'枚のカードをよくきって、1枚ずつ続けて3枚ひき、ひいた順に左から並べて3けたの数をつくる。'+cond+'確率を求めよ。ただし、どのカードをひくことも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'3けたの数は全部で '+L+' × '+(L-1)+' × '+(L-2)+' = '+n+'（通り）。'+why+'よって、確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-diff',label:'2人のさいころの目の差で決める勝ち負け',method:'6×6の表に、2つの目の差（大きい方から小さい方をひいた数）を書きこみ、条件に合うマスを数える。',year:2024,file:'math_mondai',gen(H){
   const kind=['eq','le','ge'][H.R(0,2)];const k=kind==='eq'?H.R(1,4):kind==='le'?H.R(1,2):H.R(2,4);const m={kind,k};const [y,n]=COUNT['xt-prob-dice-diff'](m),v=fr(y,n);
   const rows=[];for(let dd=0;dd<=5;dd++){const c=dd===0?6:2*(6-dd);if(kind==='eq'?dd===k:kind==='le'?dd<=k:dd>=k)rows.push('差が'+dd+'になるのは'+c+'通り')}
   const scene=['AさんとBさんがそれぞれ1から6までの目が出るさいころを1回ずつ投げ、出た目の数の差（大きい方の数から小さい方の数をひいた数。同じ目のときは0）を得点とするゲームをする。','大小2つのさいころを同時に1回投げ、出た目の数の差（大きい方の数から小さい方の数をひいた数。同じ目のときは0）だけ、数直線上の原点にある点Pを正の向きに動かす。'][H.R(0,1)];
   const tail=scene.startsWith('A')?(kind==='eq'?'得点が'+k+'点になる':kind==='le'?'得点が'+k+'点以下になる':'得点が'+k+'点以上になる'):(kind==='eq'?'点Pの座標が'+k+'になる':kind==='le'?'点Pの座標が'+k+'以下になる':'点Pの座標が'+k+'以上になる');
   return {model:m,questionHtml:scene+tail+'確率を求めよ。ただし、さいころはどの目が出ることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で 6 × 6 = 36（通り）。2つの目の差を表にすると、'+rows.join('、')+'で、合わせて'+y+'通り。よって、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-ball-replace',label:'玉を取り出してもどし、もう一度取り出す',method:'玉に番号をつけて区別し、1回目と2回目の取り出し方を表にして数える。',year:2023,file:'math_mondai',gen(H){
   const r=H.R(1,3),w=H.R(1,3),b=H.R(0,1);if(r+w+b<3||r+w+b>5)return null;const kind=['same','diff','atleast','both'][H.R(0,3)];const m={r,w,b,kind};const [y,n]=COUNT['xt-prob-ball-replace'](m),v=fr(y,n);if(y===0||y===n)return null;
   const N=r+w+b;const cnt='赤玉'+r+'個、白玉'+w+'個'+(b?'、青玉'+b+'個':'');
   const cond=kind==='same'?'2回とも同じ色の玉が出る':kind==='diff'?'1回目と2回目で異なる色の玉が出る':kind==='atleast'?'少なくとも1回は赤玉が出る':'2回とも赤玉が出る';
   const sq=x=>x*x;const ex=kind==='same'?'同じ色になるのは、赤玉どうしが '+r+' × '+r+' = '+sq(r)+'（通り）、白玉どうしが '+w+' × '+w+' = '+sq(w)+'（通り）'+(b?'、青玉どうしが 1 × 1 = 1（通り）':'')+'で、合わせて'+y+'通り。'
    :kind==='diff'?'同じ色になるのは '+sq(r)+' + '+sq(w)+(b?' + 1':'')+' = '+(n-y)+'（通り）なので、異なる色になるのは '+n+' − '+(n-y)+' = '+y+'（通り）。'
    :kind==='atleast'?'2回とも赤玉以外が出るのは '+(N-r)+' × '+(N-r)+' = '+sq(N-r)+'（通り）なので、少なくとも1回は赤玉が出るのは '+n+' − '+sq(N-r)+' = '+y+'（通り）。'
    :'2回とも赤玉が出るのは '+r+' × '+r+' = '+y+'（通り）。';
   return {model:m,questionHtml:'袋の中に、'+cnt+'が入っている。この袋の中から玉を1個取り出して色を調べ、それを袋にもどしてよくかき混ぜてから、また玉を1個取り出して色を調べる。'+cond+'確率を求めよ。ただし、どの玉が取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'玉を区別すると、取り出した玉をもどすので、取り出し方は全部で '+N+' × '+N+' = '+n+'（通り）。'+ex+'よって、確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-sum-product',label:'2つの目の和と積をくらべる',method:'大きいさいころの目 a ごとに、条件に合う小さいさいころの目 b を書き出して数える。',year:2022,file:'math_mondai',gen(H){
   const kind=['gt','lt','mult','even'][H.R(0,3)];const m={kind};const [y,n]=COUNT['xt-prob-dice-sum-product'](m),v=fr(y,n);
   const cond=kind==='gt'?'ab の値が a + b の値より大きくなる':kind==='lt'?'ab の値が a + b の値より小さくなる':kind==='mult'?'ab の値が a + b の値の倍数になる':'a + b の値と ab の値がどちらも偶数になる';
   const ok=(a,b)=>{const S=a+b,Q=a*b;return kind==='gt'?Q>S:kind==='lt'?Q<S:kind==='mult'?Q%S===0:(S%2===0&&Q%2===0)};
   const rows=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(ok(a,b))bs.push(b);rows.push('a = '+a+' のとき '+(bs.length?'b = '+bs.join('、')+' の'+bs.length+'通り':'0通り'))}
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数を a、小さいさいころの出た目の数を b とする。'+cond+'確率を求めよ。ただし、大小2つのさいころはともに、1から6までのどの目が出ることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で 6 × 6 = 36（通り）。'+'<br>'+rows.join('<br>')+'<br>合わせて'+y+'通り。よって、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-card-fraction',label:'2枚のカードで分数をつくる',method:'1枚目を分子、2枚目を分母とする組を、分子の数ごとに書き出して数える。',year:2021,file:'math_mondai',gen(H){
   const N=H.R(4,6),kind=['int','ge2','irr'][H.R(0,2)];const m={n:N,kind};const [y,n]=COUNT['xt-prob-card-fraction'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cards=Array.from({length:N},(_,i)=>i+1).join('、');
   const cond=kind==='int'?'できた分数が整数になる':kind==='ge2'?'できた分数の値が2以上になる':'できた分数がそれ以上約分できない分数になる';
   const rows=[];for(let a=1;a<=N;a++){const bs=[];for(let b=1;b<=N;b++){if(a===b)continue;if(kind==='int'?a%b===0:kind==='ge2'?a>=2*b:gcd(a,b)===1)bs.push(b)}rows.push('分子が'+a+'のとき'+(bs.length?'分母が'+bs.join('、')+'の'+bs.length+'通り':'0通り'))}
   return {model:m,questionHtml:'袋の中に、'+cards+'の数字を1つずつ書いた'+N+'枚のカードが入っている。この袋の中から1枚ずつ続けて2枚のカードを取り出し、1枚目のカードに書かれた数を分子、2枚目のカードに書かれた数を分母とする分数をつくる。'+cond+'確率を求めよ。ただし、どのカードが取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'取り出し方は全部で '+N+' × '+(N-1)+' = '+n+'（通り）。'+'<br>'+rows.join('<br>')+'<br>合わせて'+y+'通り。よって、確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-rps-four',label:'4人で1回じゃんけんをする',method:'勝つ人の組み合わせを先に決め、その組み合わせごとに、勝つ人の出すもの（3通り）をかけて数える。',year:2020,file:'math_mondai',gen(H){
   const kind=['Aonly','two','Ain'][H.R(0,2)];const m={kind};const [y,n]=COUNT['xt-prob-rps-four'](m),v=fr(y,n);
   const cond=kind==='Aonly'?'Aさんだけが勝つ':kind==='two'?'ちょうど2人が勝つ':'Aさんが勝つ人の中に入る';
   const ex=kind==='Aonly'?'Aさんだけが勝つのは、Aさんが出したものに、残りの3人がそろって負けるときで、Aさんが何を出すかで3通り。'
    :kind==='two'?'勝つ2人の選び方は、A、B、C、Dから2人を選ぶ6通り。勝つ2人は同じものを出し、残りの2人はそれに負けるものを出すので、勝つ2人が何を出すかで3通りずつ。6 × 3 = 18（通り）。'
    :'Aさんがふくまれる勝つ人の組み合わせは、Aさんだけ（1通り）、Aさんと残り1人（3通り）、Aさんと残り2人（3通り）の7通り。それぞれ勝つ人が何を出すかで3通りずつなので、7 × 3 = 21（通り）。';
   return {model:m,questionHtml:'Aさん、Bさん、Cさん、Dさんの4人が、グー、チョキ、パーのどれかを出して1回だけじゃんけんをする。'+cond+'確率を求めよ。ただし、4人とも、グー、チョキ、パーのどれを出すことも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'4人の出し方は全部で 3 × 3 × 3 × 3 = 81（通り）。'+ex+'よって、確率は '+y+'/81 = '+ft(v)+'。'}}},
  {id:'xt-prob-dice-circle',label:'さいころの目で決まる点と円',method:'三平方の定理で、点Pと円の中心との距離の2乗を a、b の式で表し、a ごとに条件に合う b を数える。',year:2023,file:'math_mondai',gen(H){
   const c=H.R(0,4);const [cx,cy]=[[3,3],[4,2],[2,4],[3,4],[4,3]][H.R(0,4)];const m=c===0?{kind:'int',cx:0,cy:0,r2:0}:{kind:c<3?'in':'on',cx,cy,r2:c<3?[4,5][H.R(0,1)]:[5,8][H.R(0,1)]};const [y,n]=COUNT['xt-prob-dice-circle'](m),v=fr(y,n);if(y===0)return null;
   const rr=m.r2===4?'2':'√'+m.r2;
   const cond=m.kind==='int'?'線分OPの長さが整数（cm）になる':m.kind==='in'?'点Pが、点C（'+cx+', '+cy+'）を中心とする半径'+rr+'cmの円の内部または周上にある':'点Pが、点C（'+cx+', '+cy+'）を中心とする半径'+rr+'cmの円の周上にある';
   const ok=(a,b)=>{const q=m.kind==='int'?a*a+b*b:(a-cx)**2+(b-cy)**2;return m.kind==='int'?Number.isInteger(Math.sqrt(q)):m.kind==='in'?q<=m.r2:q===m.r2};
   const rows=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(ok(a,b))bs.push(b);rows.push('a = '+a+' のとき '+(bs.length?'b = '+bs.join('、')+' の'+bs.length+'通り':'0通り'))}
   const key=m.kind==='int'?'OP² = a² + b² が整数の2乗になればよい。':'CP² = (a − '+cx+')² + (b − '+cy+')² なので、これが '+m.r2+(m.kind==='in'?' 以下':'')+' になればよい。';
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数を a、小さいさいころの出た目の数を b とする。原点をOとする座標平面上に、点P（a, b）をとる。'+cond+'確率を求めよ。ただし、座標軸の1目もりを1cmとし、大小2つのさいころはともに、1から6までのどの目が出ることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で 6 × 6 = 36（通り）。三平方の定理より '+key+'<br>'+rows.join('<br>')+'<br>合わせて'+y+'通り。よって、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-triangle-area',label:'さいころの目で決まる三角形の面積',method:'△OAB の面積は ab ÷ 2 なので、ab についての条件に直して、a ごとに b を数える。',year:2021,file:'math_mondai',gen(H){
   const c=H.R(0,2);const m=c===0?{kind:'int'}:c===1?{kind:'ge',k:[4,6,8][H.R(0,2)]}:{kind:'eq',k:[3,6][H.R(0,1)]};const [y,n]=COUNT['xt-prob-dice-triangle-area'](m),v=fr(y,n);
   const cond=m.kind==='int'?'△OABの面積が整数になる':m.kind==='ge'?'△OABの面積が'+m.k+'cm²以上になる':'△OABの面積がちょうど'+m.k+'cm²になる';
   const key=m.kind==='int'?'△OABの面積は ab ÷ 2 なので、ab が偶数になればよい。':'△OABの面積は ab ÷ 2 なので、ab '+(m.kind==='ge'?'≧ ':'= ')+(2*m.k)+' となればよい。';
   const ok=(a,b)=>{const Q=a*b;return m.kind==='int'?Q%2===0:m.kind==='ge'?Q>=2*m.k:Q===2*m.k};
   const rows=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(ok(a,b))bs.push(b);rows.push('a = '+a+' のとき '+(bs.length?'b = '+bs.join('、')+' の'+bs.length+'通り':'0通り'))}
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数を a、小さいさいころの出た目の数を b とする。原点をOとする座標平面上に、点A（a, 0）、点B（0, b）をとり、△OABをつくる。'+cond+'確率を求めよ。ただし、座標軸の1目もりを1cmとし、大小2つのさいころはともに、1から6までのどの目が出ることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で 6 × 6 = 36（通り）。'+key+'<br>'+rows.join('<br>')+'<br>合わせて'+y+'通り。よって、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-twodigit',label:'さいころの目でつくる2けたの整数',method:'十の位 a ごとに、10a + b が条件に合う b を書き出して数える。',year:2022,file:'math_mondai',gen(H){
   const m=H.R(0,3)===0?{kind:'sq'}:{kind:'mult',k:[4,6,7][H.R(0,2)]};const [y,n]=COUNT['xt-prob-dice-twodigit'](m),v=fr(y,n);if(y===0)return null;
   const ok=N=>m.kind==='mult'?N%m.k===0:Number.isInteger(Math.sqrt(N));
   const list=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(ok(10*a+b))list.push(10*a+b);
   const cond=m.kind==='mult'?m.k+'の倍数':'ある自然数の2乗';
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数を十の位の数、小さいさいころの出た目の数を一の位の数として、2けたの整数をつくる。この整数が'+cond+'になる確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で 6 × 6 = 36（通り）。つくる整数は 11 から 66 までで、一の位は1から6。このうち'+cond+'になるのは '+list.join('、')+' の'+y+'通り。よって、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-square-two-points',label:'正方形の頂点を動く2点',method:'a、bそれぞれで点P、Qがどの頂点に止まるかを先に表にしてから、組み合わせを数える。',year:2020,file:'math_mondai',gen(H){
   const kind=['same','diag','tri'][H.R(0,2)];const m={kind};const [y,n]=COUNT['xt-prob-square-two-points'](m),v=fr(y,n);
   const V='ABCD';const pos=k=>V[k];const Ps=[1,2,3,4,5,6].map(a=>pos(a%4)),Qs=[1,2,3,4,5,6].map(b=>pos(((-b)%4+4)%4));
   const cond=kind==='same'?'点Pと点Qが同じ頂点にある':kind==='diag'?'線分PQが正方形ABCDの対角線になる':'3点A、P、Qを結んでできる図形が三角形になる';
   return {model:m,questionHtml:'正方形ABCDがあり、点Pと点Qは頂点Aの位置にある。大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。点Pは頂点Aから頂点B、C、D、A、…の順にa個先の頂点まで、点Qは頂点Aから頂点D、C、B、A、…の順にb個先の頂点まで、それぞれ頂点を1つずつ移動する。'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で 6 × 6 = 36（通り）。a = 1、2、3、4、5、6 のとき点Pは順に '+Ps.join('、')+'、b = 1、2、3、4、5、6 のとき点Qは順に '+Qs.join('、')+' に止まる。'+(kind==='same'?'PとQが同じ頂点':kind==='diag'?'PとQが向かい合う頂点（AとC、またはBとD）':'P、QがどちらもAでなく、たがいにちがう頂点')+'になる組を数えると'+y+'通り。よって、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-numberline',label:'さいころの目の偶奇で数直線上を動く点',method:'それぞれの目で動く向きと長さを ＋、− をつけた数にしてから、その和について表で数える。',year:2022,file:'math_mondai',gen(H){
   const c=H.R(0,2);const m=c===0?{kind:'neg'}:c===1?{kind:'pos'}:{kind:'abs',k:[1,2,3][H.R(0,2)]};const [y,n]=COUNT['xt-prob-dice-numberline'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=m.kind==='neg'?'点Pが表す数が負の数になる':m.kind==='pos'?'点Pが表す数が正の数になる':'点Pが表す数の絶対値が'+m.k+'以下になる';
   const st=v=>v%2?-v:v;const sv=[1,2,3,4,5,6].map(t=>(st(t)>0?'+':'−')+t);
   return {model:m,questionHtml:'数直線上の原点に点Pがある。大小2つのさいころを同時に1回投げ、それぞれのさいころについて、出た目の数が偶数のときは正の方向に、奇数のときは負の方向に、出た目の数だけ点Pを移動させる。大きいさいころの分と小さいさいころの分を続けて移動させたあと、'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で 6 × 6 = 36（通り）。1、2、3、4、5、6 の目で点Pが動く量は、それぞれ '+sv.join('、')+'。2つの和を6×6の表にまとめ、'+(m.kind==='neg'?'和が負の数':m.kind==='pos'?'和が正の数':'和の絶対値が'+m.k+'以下')+'になるますを数えると'+y+'通り。よって、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-ball-add',label:'取り出した玉と同じ色の玉を加えてもどす',method:'1回目に取り出した玉の色で場合を分け、2回目の袋の中の玉の数を書き出してから数える。',year:2024,file:'math_mondai',gen(H){
   const r=H.R(1,3),w=H.R(1,3);if(r+w<3)return null;const kind=['second','same','diff'][H.R(0,2)];const m={r,w,kind};const [y,n]=COUNT['xt-prob-ball-add'](m),v=fr(y,n);if(y===0||y===n)return null;const N=r+w;
   const cond=kind==='second'?'2回目に赤玉が出る':kind==='same'?'1回目と2回目で同じ色の玉が出る':'1回目と2回目で異なる色の玉が出る';
   const a1=kind==='second'?r*(r+1):kind==='same'?r*(r+1):r*w,a2=kind==='second'?w*r:kind==='same'?w*(w+1):w*r;
   const e1=kind==='second'||kind==='same'?r+' × '+(r+1)+' = '+a1:r+' × '+w+' = '+a1,e2=kind==='second'?w+' × '+r+' = '+a2:kind==='same'?w+' × '+(w+1)+' = '+a2:w+' × '+r+' = '+a2;
   const t1=kind==='second'||kind==='same'?'1回目に赤玉が出るのは'+r+'通りで、そのとき袋の中は赤玉'+(r+1)+'個、白玉'+w+'個になるので、'+(kind==='second'?'2回目に赤玉が出るのは ':'2回目も赤玉が出るのは ')+e1+'（通り）。':'1回目に赤玉が出るのは'+r+'通りで、そのとき袋の中は赤玉'+(r+1)+'個、白玉'+w+'個になるので、2回目に白玉が出るのは '+e1+'（通り）。';
   const t2='1回目に白玉が出るのは'+w+'通りで、そのとき袋の中は赤玉'+r+'個、白玉'+(w+1)+'個になるので、'+(kind==='same'?'2回目も白玉が出るのは ':'2回目に赤玉が出るのは ')+e2+'（通り）。';
   return {model:m,questionHtml:'袋の中に、赤玉'+r+'個と白玉'+w+'個が入っている。この袋の中から玉を1個取り出して色を調べ、取り出した玉と、それと同じ色の玉1個を袋に入れてよくかき混ぜてから、また玉を1個取り出す。'+cond+'確率を求めよ。ただし、どの玉が取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'玉を区別すると、1回目の取り出し方は '+N+' 通りで、2回目は袋の中の玉が '+(N+1)+' 個になるので、取り出し方は全部で '+N+' × '+(N+1)+' = '+n+'（通り）。'+t1+t2+'合わせて '+a1+' + '+a2+' = '+y+'（通り）。よって、確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-present-swap',label:'持ち寄ったプレゼントの交換',method:'Aが受け取るプレゼントから順に樹形図をかき、条件に合う受け取り方を数える。',year:2023,file:'math_mondai',gen(H){
   const n=H.R(3,4),kind=['none','one','A'][H.R(0,2)];const m={n,kind};const [y,t]=COUNT['xt-prob-present-swap'](m),v=fr(y,t);
   const ppl=['A','B','C','D'].slice(0,n),gifts=['a','b','c','d'].slice(0,n);
   const cond=kind==='none'?'どの人も自分が持ってきたプレゼントを受け取らない':kind==='one'?'自分が持ってきたプレゼントを受け取る人がちょうど1人になる':'AとBがどちらも自分の持ってきたプレゼントを受け取らない';
   const tt=n===3?'3 × 2 × 1 = 6':'4 × 3 × 2 × 1 = 24';
   const ex=kind==='A'?(n===3?'Aがbを受け取るとき、Bはaかcを受け取ればよいので2通り。Aがcを受け取るとき、Bは自分のb以外のaを受け取るしかないので1通り。合わせて 2 + 1 = '+y+'（通り）。':'Aがbを受け取るとき、Bはa、c、dのどれを受け取ってもよく、そのあとC、Dの受け取り方は2通りずつあるので 3 × 2 = 6（通り）。Aがcを受け取るとき、Bはaかdを受け取ればよく、そのあとC、Dの受け取り方は2通りずつあるので 2 × 2 = 4（通り）。Aがdを受け取るときも同じように4通り。合わせて 6 + 4 + 4 = '+y+'（通り）。')
    :kind==='none'?(n===3?'Aがbを受け取るとき、Bがaを受け取るとCが自分のcを受け取ることになるので、Bはc、Cはaを受け取る1通り。Aがcを受け取るときも同じように1通り。合わせて 1 + 1 = '+y+'（通り）。':'Aがbを受け取る場合を樹形図で数えると、A、B、C、Dの受け取り方は（b、a、d、c）、（b、c、d、a）、（b、d、a、c）の3通り。Aがc、dを受け取る場合も同じように3通りずつあるので、3 × 3 = '+y+'（通り）。')
    :(n===3?'自分のプレゼントを受け取る1人を決めると、残りの2人はおたがいに相手のプレゼントを受け取るしかないので、1人の選び方の数と同じで '+y+'（通り）。':'自分のプレゼントを受け取る1人の選び方は4通り。そのどれについても、残りの3人がだれも自分のプレゼントを受け取らない受け取り方は2通りなので、4 × 2 = '+y+'（通り）。');
   return {model:m,questionHtml:ppl.join('、')+'の'+n+'人が、それぞれプレゼントを1個ずつ持ってきた。'+ppl.map((x,i)=>x+'が持ってきたプレゼントを'+gifts[i]).join('、')+'とする。'+n+'個のプレゼントを箱に入れ、'+n+'人が1個ずつ取り出して受け取る。'+cond+'確率を求めよ。ただし、どの受け取り方も同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:n+'人のプレゼントの受け取り方は、Aが受け取るプレゼントから順に考えると全部で '+tt+'（通り）。'+ex+'よって、確率は '+y+'/'+t+(v[1]===t?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-hexagon-triangle',label:'正六角形の頂点から3点を選んでできる三角形',method:'3点の選び方を、ふくむ頂点で分けてもれなく書き出し、できる三角形の形ごとに数える。',year:2024,file:'math_mondai',gen(H){
   const kind=['eq','right','iso'][H.R(0,2)];const m={kind};const [y,n]=COUNT['xt-prob-hexagon-triangle'](m),v=fr(y,n);
   const cond=kind==='eq'?'正三角形になる':kind==='right'?'直角三角形になる':'正三角形ではない二等辺三角形になる';
   const ex=kind==='eq'?'正三角形になるのは、1つおきに頂点を選んだ △ACE と △BDF の 2（通り）。'
    :kind==='right'?'正六角形の6つの頂点は1つの円周上にあり、AD、BE、CF はその円の直径になる。直径を1辺にふくむ三角形は直角三角形になるので、直径の選び方3通りのそれぞれについて、残りの頂点の選び方が4通りあり、3 × 4 = 12（通り）。'
    :'となり合う3つの頂点を選んだ △ABC、△BCD、△CDE、△DEF、△EFA、△FAB の 6（通り）。';
   return {model:m,questionHtml:'正六角形ABCDEFの6つの頂点から、異なる3つの頂点を同時に選び、それらを結んで三角形をつくる。できる三角形が'+cond+'確率を求めよ。ただし、どの3つの頂点が選ばれることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'3つの頂点の選び方は、Aをふくむものが10通り、Aをふくまず Bをふくむものが6通り、A、Bをふくまず Cをふくむものが3通り、D、E、Fの1通りで、全部で 10 + 6 + 3 + 1 = 20（通り）。'+ex+'よって、確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-divisor',label:'さいころの目でつくる約数・倍数の関係',method:'bの値ごとに、条件に合うaを書き出して数える（6×6の表に○をつけてもよい）。',year:2024,file:'math_mondai',gen(H){
   const kind=['div','ndiv','prod','sum'][H.R(0,3)];const m={kind};if(kind==='prod')m.N=[12,24,30,60][H.R(0,3)];if(kind==='sum')m.N=[12,18,20,24,30][H.R(0,4)];
   const [y,n]=COUNT['xt-prob-dice-divisor'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='div'?'a が b の約数になる':kind==='ndiv'?'a が b の約数にならない':kind==='prod'?'a × b が '+m.N+' の約数になる':'a + b が '+m.N+' の約数になる';
   const list=[];for(let b=1;b<=6;b++){const as=[];for(let a=1;a<=6;a++){const ok=kind==='div'?b%a===0:kind==='ndiv'?b%a!==0:kind==='prod'?m.N%(a*b)===0:m.N%(a+b)===0;if(ok)as.push(a)}list.push('b = '+b+' のとき（'+(as.length?'a = '+as.join('、'):'なし')+'）')}
   const pre=kind==='ndiv'?'a が b の約数になるのは、'+(()=>{const t=[];for(let b=1;b<=6;b++){const as=[];for(let a=1;a<=6;a++)if(b%a===0)as.push(a);t.push('b = '+b+' のとき（a = '+as.join('、')+'）')}return '<br>'+t.join('<br>')})()+'<br>以上の '+(36-y)+'通りなので、約数にならないのは 36 − '+(36-y)+' = '+y+'（通り）。'
    :'条件に合う a は、'+'<br>'+list.join('<br>')+'<br>以上の '+y+'通り。';
   return {model:m,questionHtml:'1から6までの目が出る大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとするとき、'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で36通り。'+pre+'よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-two-bags-balls',label:'2つの袋から玉を1個ずつ取り出す',method:'それぞれの袋の玉に番号をつけて区別し、袋Aの玉と袋Bの玉の組をすべて書き出して数える。',year:2024,file:'math_mondai',gen(H){
   const A=[H.R(1,3),H.R(1,3)],B=[H.R(1,3),H.R(1,3)];if(A[0]+A[1]<3||B[0]+B[1]<3)return null;const kind=['same','diff','red'][H.R(0,2)];const m={A,B,kind};
   const [y,n]=COUNT['xt-prob-two-bags-balls'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='same'?'取り出した2個の玉が同じ色である':kind==='diff'?'取り出した2個の玉の色が異なる':'取り出した2個の玉のうち、少なくとも1個が赤玉である';
   const nA=A[0]+A[1],nB=B[0]+B[1];const rr=A[0]*B[0],ww=A[1]*B[1],rw=A[0]*B[1],wr=A[1]*B[0];
   const ex=kind==='same'?'2個とも赤玉になるのは '+A[0]+' × '+B[0]+' = '+rr+'（通り）、2個とも白玉になるのは '+A[1]+' × '+B[1]+' = '+ww+'（通り）で、合わせて '+y+'通り。'
    :kind==='diff'?'袋Aから赤玉、袋Bから白玉になるのは '+A[0]+' × '+B[1]+' = '+rw+'（通り）、袋Aから白玉、袋Bから赤玉になるのは '+A[1]+' × '+B[0]+' = '+wr+'（通り）で、合わせて '+y+'通り。'
    :'2個とも白玉になるのは '+A[1]+' × '+B[1]+' = '+ww+'（通り）なので、少なくとも1個が赤玉になるのは '+n+' − '+ww+' = '+y+'（通り）。';
   return {model:m,questionHtml:'袋Aには赤玉が'+A[0]+'個、白玉が'+A[1]+'個、袋Bには赤玉が'+B[0]+'個、白玉が'+B[1]+'個入っている。袋A、袋Bからそれぞれ1個ずつ玉を取り出すとき、'+cond+'確率を求めよ。ただし、それぞれの袋で、どの玉が取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'玉の取り出し方は全部で '+nA+' × '+nB+' = '+n+'（通り）。'+ex+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-prime-expr',label:'さいころの目でつくる式の値が素数になる',method:'a の値ごとに式の値を書き出し、素数になる b を数える。',year:2024,file:'math_mondai',gen(H){
   const e=['2a+b','a+2b','ab+1','a2+b'][H.R(0,3)];const m={e};const [y,n]=COUNT['xt-prob-dice-prime-expr'](m),v=fr(y,n);if(y===0||y===n)return null;
   const pr=x=>{if(x<2)return false;for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true};const f={'2a+b':(a,b)=>2*a+b,'a+2b':(a,b)=>a+2*b,'ab+1':(a,b)=>a*b+1,'a2+b':(a,b)=>a*a+b}[e];
   const show={'2a+b':'2a + b','a+2b':'a + 2b','ab+1':'ab + 1','a2+b':'a<sup>2</sup> + b'}[e];
   const rows=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(pr(f(a,b)))bs.push(b);rows.push('a = '+a+' のとき（'+(bs.length?'b = '+bs.join('、'):'なし')+'）')}
   return {model:m,questionHtml:'1から6までの目が出る大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとするとき、'+show+' の値が素数になる確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で36通り。'+show+' の値が素数になるのは、'+'<br>'+rows.join('<br>')+'<br>以上の '+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-handicap',label:'得点のきまりがちがう2人のさいころゲーム',method:'Aの目ごとにAの得点を出し、それより小さい（等しい・大きい）Bの目を数える。',year:2024,file:'math_mondai',gen(H){
   const kind=['add','odd2'][H.R(0,1)];const m={kind,k:H.R(1,3),ask:['win','draw','lose'][H.R(0,2)]};const [y,n]=COUNT['xt-prob-dice-handicap'](m),v=fr(y,n);if(y===0||y===n)return null;
   const sa=a=>kind==='add'?a+m.k:(a%2?2*a:a);const rule=kind==='add'?'Aは出た目の数に '+m.k+' を加えた数を得点とし、Bは出た目の数をそのまま得点とする':'Aは出た目の数が奇数のときはその数を2倍した数を、偶数のときはその数をそのまま得点とし、Bは出た目の数をそのまま得点とする';
   const askT={win:'Aが勝つ',draw:'引き分けになる',lose:'Bが勝つ'}[m.ask];const ok=(A,b)=>m.ask==='win'?A>b:m.ask==='draw'?A===b:A<b;
   const rows=[];for(let a=1;a<=6;a++){const A=sa(a),bs=[];for(let b=1;b<=6;b++)if(ok(A,b))bs.push(b);rows.push('Aの目が '+a+'（得点 '+A+'）のとき'+bs.length+'通り')}
   return {model:m,questionHtml:'A、Bの2人が、1から6までの目が出るさいころを1回ずつ投げて、得点の大きい方を勝ちとするゲームをする。得点が等しいときは引き分けとする。ただし、'+rule+'。'+askT+'確率を求めよ。ただし、さいころはどの目が出ることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'2人の目の出方は全部で36通り。'+askT+'のは、'+'<br>'+rows.join('<br>')+'<br>合わせて '+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-tri-sides',label:'さいころの目を辺の長さとする三角形ができる確率',method:'三角形ができるのは「2辺の差 ＜ 残りの1辺 ＜ 2辺の和」のとき。大きいさいころの目ごとに、条件を満たす小さいさいころの目を数える。',year:2024,file:'math_mondai',gen(H){
   const c=H.R(3,5),kind=['any','iso','scal'][H.R(0,2)];const m={c,kind};const [y,n]=COUNT['xt-prob-dice-tri-sides'](m),v=fr(y,n);if(y===0||y===n)return null;
   const askT={any:'三角形ができる',iso:'二等辺三角形ができる',scal:'3辺の長さがすべてちがう三角形ができる'}[kind];
   const ok=(a,b)=>{const tri=Math.abs(a-b)<c&&c<a+b;if(!tri)return false;return kind==='any'||(kind==='iso'&&(a===b||a===c||b===c))||(kind==='scal'&&a!==b&&a!==c&&b!==c)};
   const rows=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(ok(a,b))bs.push(b);rows.push('a = '+a+' のとき'+(bs.length?' b = '+bs.join('、')+' の'+bs.length+'通り':' 0通り'))}
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数を a、小さいさいころの出た目の数を b とする。3つの線分の長さが a cm、b cm、'+c+' cm であるとき、この3つの線分を3辺とする'+askT+'確率を求めよ。ただし、3つの線分で三角形ができるのは、いちばん長い線分の長さが、ほかの2つの線分の長さの和より小さいときである。また、大小2つのさいころはともに、1から6までのどの目が出ることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で36通り。いちばん長い線分がほかの2つの和より小さいのは、a ＜ b + '+c+'、b ＜ a + '+c+'、'+c+' ＜ a + b がすべて成り立つとき'+(kind==='iso'?'で、そのうち2辺以上の長さが等しいもの':kind==='scal'?'で、そのうち a、b、'+c+' がすべてちがうもの':'')+'。'+'<br>'+rows.join('<br>')+'<br>合わせて '+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-cards-three',label:'カードを同時に3枚取り出すときの確率',method:'取り出す3枚の組を、小さい数から順に書き出して数えもれ・重なりを防ぐ。',year:2023,file:'math_mondai',gen(H){
   const N=H.R(5,6),kind=['even','mul3','max','mid'][H.R(0,3)];const k=kind==='max'?H.R(3,N):kind==='mid'?H.R(2,N-1):0;const m={N,kind,k};const [y,n]=COUNT['xt-prob-cards-three'](m),v=fr(y,n);if(y===0||y===n)return null;
   const nums=[];for(let i=1;i<=N;i++)nums.push(i);const ok=(a,b,c)=>{const S=a+b+c;return kind==='even'?S%2===0:kind==='mul3'?S%3===0:kind==='max'?c===k:b===k};
   const all=[],hit=[];for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++)for(let c=b+1;c<=N;c++){const t='（'+a+'、'+b+'、'+c+'）';all.push(t);if(ok(a,b,c))hit.push(t)}
   const askT={even:'取り出した3枚のカードに書かれた数の和が偶数になる',mul3:'取り出した3枚のカードに書かれた数の和が3の倍数になる',max:'取り出した3枚のカードに書かれた数のうち、いちばん大きい数が '+k+' になる',mid:'取り出した3枚のカードに書かれた数のうち、2番目に大きい数が '+k+' になる'}[kind];
   return {model:m,questionHtml:nums.join('、')+' の数字を1つずつ書いた '+N+' 枚のカードが袋に入っている。この袋から同時に3枚のカードを取り出すとき、'+askT+'確率を求めよ。ただし、どのカードが取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'3枚の取り出し方は、'+all.join('、')+' の '+n+'通り。このうち条件にあてはまるのは '+hit.join('、')+' の '+y+'通り。よって確率は '+y+'/'+n+(v[0]===y&&v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-decimal',label:'さいころの目でつくる分数を小数で表す',method:'分数を約分したときの分母に2と5以外の素因数があるかどうかで、わり切れるかが決まる。分母の値ごとに数える。',year:2023,file:'math_mondai',gen(H){
   const swap=H.R(0,1),kind=['fin','rep','all'][H.R(0,2)];const m={swap,kind};const [y,n]=COUNT['xt-prob-dice-decimal'](m),v=fr(y,n);if(y===0||y===n)return null;
   const [P,Q]=swap?['b','a']:['a','b'];
   const per=[];for(let q=1;q<=6;q++){let c=0;for(let p=1;p<=6;p++){const d=q/gcd(p,q);if(kind==='rep'?d%3===0:kind==='all'?d%3!==0:(d!==1&&d%3!==0))c++}if(c)per.push(Q+' = '+q+' のとき'+c+'通り')}
   const cond=kind==='rep'?'わり切れずに、限りなく続く小数になる':kind==='all'?'わり切れる（整数になる場合もふくめる）':'わり切れて、整数でない小数になる';
   return {model:m,questionHtml:'大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとするとき、'+P+'/'+Q+' の値を小数で表すと'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:P+'/'+Q+' を約分したときの分母が1なら整数、2・4・5のように2と5以外の素因数をもたないならわり切れる小数、3・6のように素因数3をもつなら限りなく続く小数になる。目の出方は36通りで、'+cond+'のは '+'<br>'+per.join('<br>')+'<br>合わせて'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},

  {id:'xt-prob-square-two-pieces',label:'正方形の頂点を逆向きに進む2つのコマ',method:'2つのコマの位置の「ずれ」は a + b を4でわった余りで決まる。余りごとに組を数える。',year:2022,file:'02_mondai',gen(H){
   const kind=['same','opp','side'][H.R(0,2)];const m={kind};const [y,n]=COUNT['xt-prob-square-two-pieces'](m),v=fr(y,n);
   const ask=kind==='same'?'コマPとコマQが同じ頂点に止まる':kind==='opp'?'コマPとコマQを結んだ線分が正方形の対角線になる':'コマPとコマQを結んだ線分が正方形の辺になる';
   const why=kind==='same'?'a + b が4でわり切れるとき':kind==='opp'?'a + b を4でわった余りが2のとき':'a + b が奇数のとき';
   return {model:m,questionHtml:'正方形ABCDの頂点Aに、2つのコマP、Qを置く。大小1つずつのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。コマPは頂点Aから A→B→C→D→A→… の向きに a だけ、コマQは頂点Aから A→D→C→B→A→… の向きに b だけ、頂点を1つずつ移動させる。'+ask+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'2つのコマは逆向きに進むので、PからA→B→C→Dの向きに見たQまでのずれは、a + b を4でわった余りで決まる。'+ask.replace('コマPとコマQ','2つのコマ')+'のは '+why+'。36通りのうち、そうなる組は'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},

  {id:'xt-prob-dice-rect',label:'さいころの目を縦と横とする長方形の面積と周の長さ',method:'面積と周の長さを式で表し、aの値ごとに条件に合うbを数える。',year:2024,file:'math_mondai',gen(H){
   const kind=['gt','eq','lt'][H.R(0,2)];const m={kind};const [y,n]=COUNT['xt-prob-dice-rect'](m),v=fr(y,n);
   const ok=(a,b)=>{const S=a*b,L=2*(a+b);return kind==='gt'?S>L:kind==='eq'?S===L:S<L};
   const cond=kind==='gt'?'面積を表す数が、周の長さを表す数より大きくなる':kind==='eq'?'面積を表す数と、周の長さを表す数が等しくなる':'面積を表す数が、周の長さを表す数より小さくなる';
   const per=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(ok(a,b))bs.push(b);if(bs.length)per.push('a = '+a+' のとき b = '+bs.join('、')+' の'+bs.length+'通り')}
   const sign=kind==='gt'?'>':kind==='eq'?'=':'<';
   return {model:m,questionHtml:'大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとし、縦の長さがa cm、横の長さがb cmの長方形をつくる。この長方形の'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'長方形の面積は ab cm²、周の長さは 2(a + b) cm。目の出方は36通りで、ab '+sign+' 2(a + b) となるのは '+'<br>'+per.join('<br>')+'<br>合わせて'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},

  {id:'xt-prob-dice-median5',label:'さいころの目を加えた5つの値の中央値・平均値',method:'5つの値を小さい順に並べた3番目が中央値。aの値ごとに、条件に合うbを数える。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const pool=[1,2,3,4,5,6];const base=[];while(base.length<3){const c=pick2(H,pool.filter(x=>!base.includes(x)));base.push(c)}base.sort((p,q)=>p-q);
   const kind=H.R(0,2)===0?'mean':'med';const k=kind==='med'?pick2(H,[base[0],base[1],base[2],base[1]+1,base[1]-1].filter(x=>x>=1&&x<=6)):0;const m={base,kind,k};const [y,n]=COUNT['xt-prob-dice-median5'](m);if(y===0||y===n)continue;const v=fr(y,n);
   const ok=(a,b)=>{const w=[...base,a,b].sort((p,q)=>p-q),S=w.reduce((p,q)=>p+q,0);return kind==='med'?w[2]===k:S%5===0};
   const per=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(ok(a,b))bs.push(b);if(bs.length)per.push('a = '+a+' のとき b = '+bs.join('、')+' の'+bs.length+'通り')}
   const cond=kind==='med'?'5人の得点の中央値が'+k+'点になる':'5人の得点の平均値が整数になる';
   const why=kind==='med'?'5人の得点を小さい順に並べたときの3番目の値が中央値である。':'平均値が整数になるのは、5人の得点の合計 '+(base[0]+base[1]+base[2])+' + a + b が5の倍数になるときである。';
   return {model:m,questionHtml:'5人でゲームをして、それぞれ1点から6点までのいずれかの得点をつける。3人の得点は '+base.join('点、')+'点であった。残りの2人の得点は、大小1つずつのさいころを同時に1回投げ、大きいさいころの出た目の数をa点、小さいさいころの出た目の数をb点とする。このとき、'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:why+'目の出方は36通りで、条件に合うのは '+'<br>'+per.join('<br>')+'<br>合わせて'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}return null}},

  {id:'xt-prob-lottery-order',label:'続けて引くくじの当たり方',method:'くじを1本ずつ区別して、Aの引き方とBの引き方の組をすべて数える。',year:2025,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const n=H.R(4,6),w=H.R(1,n-2);const kind=pick2(H,['B','Aonly','one','atleast']);const m={n,w,kind};const [y,N]=COUNT['xt-prob-lottery-order'](m);if(y===0||y===N)continue;const v=fr(y,N);
   const L=[];for(let i=1;i<=w;i++)L.push('当'+i);for(let i=1;i<=n-w;i++)L.push('は'+i);
   const cond=kind==='B'?'Bが当たりくじを引く':kind==='Aonly'?'Aだけが当たりくじを引く':kind==='one'?'2人のうち1人だけが当たりくじを引く':'少なくとも1人が当たりくじを引く';
   let how;if(kind==='atleast'){const z=(n-w)*(n-w-1);how='2人ともはずれくじを引くのは '+(n-w)+' × '+(n-w-1)+' = '+z+'（通り）なので、少なくとも1人が当たりくじを引くのは '+N+' − '+z+' = '+y+'（通り）。';}
   else if(kind==='B'){how='Bが当たりくじを引くのは、Aが当たりくじを引くとき '+w+' × '+(w-1)+' = '+(w*(w-1))+'（通り）、Aがはずれくじを引くとき '+(n-w)+' × '+w+' = '+((n-w)*w)+'（通り）で、合わせて'+y+'通り。';}
   else if(kind==='Aonly'){how='Aが当たりくじを引き、Bがはずれくじを引くのは '+w+' × '+(n-w)+' = '+y+'（通り）。';}
   else{how='Aだけが当たるのは '+w+' × '+(n-w)+' = '+(w*(n-w))+'（通り）、Bだけが当たるのは '+(n-w)+' × '+w+' = '+(w*(n-w))+'（通り）で、合わせて'+y+'通り。';}
   return {model:m,questionHtml:'袋の中に、当たりくじが'+w+'本、はずれくじが'+(n-w)+'本、合わせて'+n+'本のくじが入っている。Aさんが先に1本引き、引いたくじを袋にもどさずに、続けてBさんが1本引く。このとき、'+cond+'確率を求めよ。ただし、どのくじが引かれることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'当たりくじを '+L.slice(0,w).join('、')+'、はずれくじを '+L.slice(w).join('、')+' と区別する。Aの引き方は'+n+'通り、そのそれぞれについてBの引き方は'+(n-1)+'通りなので、引き方は全部で '+n+' × '+(n-1)+' = '+N+'（通り）。'+how+'よって確率は '+y+'/'+N+(v[0]===y&&v[1]===N?'':' = '+ft(v))+'。'}}return null}},

  {id:'xt-prob-officers',label:'くじで委員長と副委員長を選ぶ',method:'委員長と副委員長は役割がちがうので、(委員長, 副委員長)の組を順番を区別して数える。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const n=H.R(4,6),g=H.R(2,n-2),f=n-g;const kind=pick2(H,['mixed','Ain','girlboy','AorB']);const m={n,g,kind};const [y,N]=COUNT['xt-prob-officers'](m);if(y===0||y===N)continue;const v=fr(y,N);
   const nm='ABCDEFG'.slice(0,n).split('');const boys=nm.slice(0,g),girls=nm.slice(g);
   const cond=kind==='mixed'?'委員長と副委員長が男子1人と女子1人になる':kind==='Ain'?'Aが委員長か副委員長のどちらかに選ばれる':kind==='girlboy'?'委員長が女子、副委員長が男子になる':'AとBのうち少なくとも1人が選ばれる';
   let how;if(kind==='mixed')how='委員長が男子で副委員長が女子になるのは '+g+' × '+f+' = '+(g*f)+'（通り）、委員長が女子で副委員長が男子になるのは '+f+' × '+g+' = '+(f*g)+'（通り）で、合わせて'+y+'通り。';
   else if(kind==='Ain')how='Aが委員長になるのは、副委員長の選び方が'+(n-1)+'通り。Aが副委員長になるのも同じく'+(n-1)+'通り。合わせて'+y+'通り。';
   else if(kind==='girlboy')how='委員長の女子の選び方が'+f+'通り、副委員長の男子の選び方が'+g+'通りなので、'+f+' × '+g+' = '+y+'（通り）。';
   else{const z=(n-2)*(n-3);how='AもBも選ばれないのは、A、B以外の'+(n-2)+'人から選ぶときで '+(n-2)+' × '+(n-3)+' = '+z+'（通り）。よって、少なくとも1人が選ばれるのは '+N+' − '+z+' = '+y+'（通り）。';}
   return {model:m,questionHtml:'男子の'+boys.join('、')+'の'+g+'人と、女子の'+girls.join('、')+'の'+f+'人、合わせて'+n+'人の中から、くじで委員長を1人選び、残りの'+(n-1)+'人の中から、くじで副委員長を1人選ぶ。このとき、'+cond+'確率を求めよ。ただし、どの人が選ばれることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'委員長の選び方は'+n+'通り、そのそれぞれについて副委員長の選び方は'+(n-1)+'通りなので、選び方は全部で '+n+' × '+(n-1)+' = '+N+'（通り）。'+how+'よって確率は '+y+'/'+N+(v[0]===y&&v[1]===N?'':' = '+ft(v))+'。'}}return null}},

  {id:'xt-prob-grid-route',label:'最短の道順をくじで1つ選ぶ',method:'交差点ごとに、そこまでの道順の数を書きこんで数える。点を通る道順は、(その点までの道順) × (その点からの道順)。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const w=H.R(3,4),h=H.R(2,3),px=H.R(1,w-1),py=H.R(1,h-1);const kind=pick2(H,['pass','notpass']);const m={w,h,px,py,kind};const [y,N]=COUNT['xt-prob-grid-route'](m);if(y===0||y===N)continue;const v=fr(y,N);
   const C=(a,b)=>{let r=1;for(let i=1;i<=b;i++)r=r*(a-b+i)/i;return Math.round(r)};const a1=C(px+py,px),a2=C(w-px+h-py,w-px),pass=a1*a2;
   const how='点Aから点Pまでの道順は、東へ'+px+'区画、北へ'+py+'区画進む道順で'+a1+'通り。点Pから点Bまでの道順は、東へ'+(w-px)+'区画、北へ'+(h-py)+'区画進む道順で'+a2+'通り。よって点Pを通る道順は '+a1+' × '+a2+' = '+pass+'（通り）。'+(kind==='notpass'?'点Pを通らない道順は '+N+' − '+pass+' = '+y+'（通り）。':'');
   return {model:m,questionHtml:'東西と南北に、それぞれ等しい間かくでまっすぐな道があり、碁盤の目のようになっている町がある。交差点Aから、東へ'+w+'区画、北へ'+h+'区画進んだ交差点をBとし、Aから東へ'+px+'区画、北へ'+py+'区画進んだ交差点をPとする。AからBまで、東か北にだけ進む最短の道順の中から、くじで1つの道順を選ぶ。このとき、選んだ道順が交差点Pを'+(kind==='pass'?'通る':'通らない')+'確率を求めよ。ただし、どの道順が選ばれることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'各交差点に、Aからそこまでの最短の道順の数を書きこんでいくと、AからBまでの最短の道順は全部で'+N+'通り。'+how+'よって確率は '+y+'/'+N+(v[0]===y&&v[1]===N?'':' = '+ft(v))+'。'}}return null}},

  {id:'xt-prob-spinner',label:'色分けした円板の針を2回回す',method:'中心角が等しくなるように円板を細かく分け、どの部分に止まることも同様に確からしいとして、2回の止まり方を表に整理する。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const S=[[1,2,3,60],[1,1,4,60],[2,1,3,60],[1,3,4,45],[1,1,2,90],[3,1,4,45]][H.R(0,5)];const k=[S[0],S[1],S[2]],u=S[3];const kind=pick2(H,['same','red1','score']);const tt=kind==='score'?H.R(4,5):0;const m={k,kind,t:tt};const [y,N]=COUNT['xt-prob-spinner'](m);if(y===0||y===N)continue;const v=fr(y,N);
   const n=k[0]+k[1]+k[2],col=['赤','青','白'];
   const desc='円板が、中心角が '+k[0]*u+'° の赤の部分、'+k[1]*u+'° の青の部分、'+k[2]*u+'° の白の部分に分けられている。円板の中心にとめた針を回すと、針はいずれかの部分を指して止まる。';
   const cond=kind==='same'?'2回とも同じ色の部分を指す':kind==='red1'?'赤の部分をちょうど1回指す':'赤を1点、青を2点、白を3点として、2回の得点の合計が'+tt+'点以上になる';
   let how;if(kind==='same')how='2回とも赤は '+k[0]+' × '+k[0]+' = '+k[0]*k[0]+'、2回とも青は '+k[1]+' × '+k[1]+' = '+k[1]*k[1]+'、2回とも白は '+k[2]+' × '+k[2]+' = '+k[2]*k[2]+'（通り）で、合わせて'+y+'通り。';
   else if(kind==='red1')how='1回目だけ赤は '+k[0]+' × '+(n-k[0])+' = '+k[0]*(n-k[0])+'（通り）、2回目だけ赤も'+k[0]*(n-k[0])+'通りで、合わせて'+y+'通り。';
   else{const z=N-y;how='合計が'+tt+'点より小さくなる止まり方を数えると'+z+'通りなので、'+tt+'点以上になるのは '+N+' − '+z+' = '+y+'（通り）。';}
   return {model:m,questionHtml:desc+'この針を2回回す。このとき、'+cond+'確率を求めよ。ただし、針が円板のどの位置を指して止まることも同様に確からしく、針が部分の境目を指して止まることはないものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'円板を、中心角が '+u+'° の'+n+'つの部分に等しく分けると、赤は'+k[0]+'つ分、青は'+k[1]+'つ分、白は'+k[2]+'つ分で、どの部分に止まることも同様に確からしい。2回の止まり方は全部で '+n+' × '+n+' = '+N+'（通り）。'+how+'よって確率は '+y+'/'+N+(v[0]===y&&v[1]===N?'':' = '+ft(v))+'。'}}return null}},

  {id:'xt-prob-dice-remove-cards',label:'さいころの目のカードを取り除いた残りの和',method:'残ったカードの数の和は、21から取り除いたカードの数の和をひいたもの。同じ目のときは1枚だけ取り除くことに注意して数える。',year:2025,file:'math_mondai',gen(H){
   for(let t=0;t<50;t++){const kind=pick2(H,['odd','mult3','ge']);const k=kind==='ge'?H.R(12,15):0;const m={kind,k};const [y,n]=COUNT['xt-prob-dice-remove-cards'](m);if(y===0||y===n)continue;const v=fr(y,n);
   const ok=(a,b)=>{const S=21-a-(b===a?0:b);return kind==='odd'?S%2===1:kind==='mult3'?S%3===0:S>=k};
   const per=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(ok(a,b))bs.push(b);if(bs.length)per.push('a = '+a+' のとき b = '+bs.join('、')+' の'+bs.length+'通り')}
   const cond=kind==='odd'?'残ったカードに書かれた数の和が奇数になる':kind==='mult3'?'残ったカードに書かれた数の和が3の倍数になる':'残ったカードに書かれた数の和が'+k+'以上になる';
   const why=kind==='odd'?'残ったカードの数の和は、21 から取り除いたカードの数の和をひいたものなので、取り除いたカードの数の和が偶数のとき奇数になる。':kind==='mult3'?'残ったカードの数の和は、21 から取り除いたカードの数の和をひいたもので、21は3の倍数なので、取り除いたカードの数の和が3の倍数のとき3の倍数になる。':'残ったカードの数の和は、21 から取り除いたカードの数の和をひいたものなので、取り除いたカードの数の和が '+(21-k)+' 以下のとき'+k+'以上になる。';
   return {model:m,questionHtml:'1、2、3、4、5、6の数字を1つずつ書いた6枚のカードがある。大小1つずつのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。数字がaのカードと、数字がbのカードを取り除く。ただし、a = b のときは、数字がaのカードを1枚だけ取り除く。このとき、'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:why+'a = b のときは取り除くのは1枚だけである。目の出方は36通りで、条件に合うのは '+per.join('、')+'。合わせて'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}return null}},

  {id:'xt-prob-octagon-two',label:'正八角形の頂点を反対向きに進む2つのコマ',method:'2つのコマの間の頂点の数は a + b で決まる。a + b を8でわった余りで場合を分けて数える。',year:2025,file:'math_mondai',gen(H){
   const kind=pick2(H,['same','long','side']);const m={kind};const [y,n]=COUNT['xt-prob-octagon-two'](m),v=fr(y,n);
   const ok=(a,b)=>{const r=(a+b)%8;return kind==='same'?r===0:kind==='long'?r===4:(r===1||r===7)};
   const per=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(ok(a,b))bs.push(b);if(bs.length)per.push('(a, b) = '+bs.map(b=>'('+a+', '+b+')').join('、'))}
   const cond=kind==='same'?'コマPとコマQが同じ頂点に止まる':kind==='long'?'線分PQが、正八角形の対角線のうちで最も長いものになる':'線分PQが、正八角形の辺になる';
   const why=kind==='same'?'PとQが同じ頂点に止まるのは、2つのコマが合わせて8つ進んだとき、つまり a + b = 8 のとき。':kind==='long'?'最も長い対角線は、両はしの頂点の間に頂点が3つずつある対角線（AとEを結ぶ線分など）である。PとQの間が4つ分になるのは、a + b = 4 または a + b = 12 のとき。':'線分PQが辺になるのは、PとQがとなり合う頂点に止まるとき。そうなるのは、a + b を8でわった余りが1または7のとき、つまり a + b = 7、9 のとき（a + b = 1 にはならない）。';
   return {model:m,questionHtml:'正八角形ABCDEFGHの頂点Aに、2つのコマP、Qを置く。大小1つずつのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。コマPは頂点Aから A→B→C→…の向きにaだけ頂点を1つずつ移動させ、コマQは頂点Aから A→H→G→…の向きにbだけ頂点を1つずつ移動させる。このとき、'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:why+'目の出方は36通りで、条件に合うのは '+'<br>'+per.join('<br>')+'<br>以上の '+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},

  {id:'xt-prob-dice-flip',label:'さいころの目の約数のカードを裏返す',method:'2回とも裏返されたカードは表にもどる。ちょうど1回だけ裏返されたカードが裏向きになる。',year:2024,file:'math_mondai',gen(H){
   const kind=pick2(H,['card','card','count']);const k=kind==='card'?H.R(2,6):H.R(1,3);const m={kind,k};const [y,n]=COUNT['xt-prob-dice-flip'](m),v=fr(y,n);
   const down=(a,b)=>[1,2,3,4,5,6].filter(j=>(a%j===0)!==(b%j===0));
   const q='1、2、3、4、5、6 の数字を1つずつ書いた6枚のカードが、すべて表向きに並べてある。大小1つずつのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。まず、aの約数が書かれたカードをすべて裏返し、次に、bの約数が書かれたカードをすべて裏返す。ただし、裏向きのカードを裏返すと表向きになるものとする。このとき、'+(kind==='card'?'最後に '+k+' のカードが裏向きになっている確率':'最後に裏向きになっているカードがちょうど'+k+'枚である確率')+'を求めよ。'+DICE;
   let why;
   if(kind==='card'){const ms=[1,2,3,4,5,6].filter(x=>x%k===0),c=ms.length;
    why='a、b の両方の約数になっているカードは2回裏返されて表向きにもどるので、裏向きになるのは a、b のどちらか一方だけの約数になっているカードである。'+k+' のカードが裏向きになるのは、a、b のうち一方だけが '+k+' の倍数のとき。1から6までの '+k+' の倍数は '+ms.join('、')+' の'+c+'個なので、aだけが '+k+' の倍数になるのは '+c+' × '+(6-c)+' = '+(c*(6-c))+'（通り）、bだけのときも '+(c*(6-c))+'通りで、合わせて'+y+'通り。';}
   else{const per=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(down(a,b).length===k)bs.push(b);if(bs.length)per.push('a = '+a+' のとき b = '+bs.join('、'))}
    why='a、b の両方の約数になっているカードは2回裏返されて表向きにもどるので、裏向きになるのは a、b のどちらか一方だけの約数になっているカードである。'+'たとえば a = 4、b = 6 のとき、4の約数は1、2、4、6の約数は1、2、3、6なので、裏向きは 3、4、6 の3枚になる。このように調べると、裏向きがちょうど'+k+'枚になるのは、'+'<br>'+per.join('<br>')+'<br>以上の '+y+'通り。';}
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:why+'目の出方は全部で36通りなので、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-pentagon-coins',label:'硬貨の表裏で正五角形の頂点を進むコマ',method:'表の回数ごとに進む数の合計を求め、5でわった余りで止まる頂点を決める。',year:2023,file:'math_mondai',gen(H){
   const n=H.R(3,4),a=H.R(1,3);let b=H.R(1,3);if(a===b)return null;const kind=pick2(H,['v','v','home','diag','side']);const V5='ABCDE';const m={n,a,b,kind};if(kind==='v')m.k=H.R(1,4);
   const [y,N]=COUNT['xt-prob-pentagon-coins'](m),v=fr(y,N);if(y===0||y===N)return null;
   const rows=[];for(let h=n;h>=0;h--){const tot=h*a+(n-h)*b;let c=1;for(let i=0;i<h;i++)c=c*(n-i)/(i+1);rows.push('表'+h+'回・裏'+(n-h)+'回（'+c+'通り）：'+tot+'進んで頂点'+V5[tot%5])}
   const cond=kind==='v'?'コマが頂点'+V5[m.k]+'にある':kind==='home'?'コマが頂点Aにある':kind==='diag'?'コマがある頂点と頂点Aを結ぶ線分が、正五角形の対角線になる':'コマがある頂点と頂点Aを結ぶ線分が、正五角形の辺になる';
   const note=kind==='diag'?'頂点Aと結んで対角線になるのは頂点C、Dなので、':kind==='side'?'頂点Aと結んで辺になるのは頂点B、Eなので、':'';
   return {model:m,questionHtml:'正五角形ABCDEの頂点Aにコマを置く。1枚の硬貨を投げて、表が出たらコマを A→B→C→D→E→A→… の向きに頂点を '+a+' つ、裏が出たら同じ向きに頂点を '+b+' つ進める。硬貨を続けて'+n+'回投げたあと、'+cond+'確率を求めよ。ただし、硬貨の表と裏の出方は同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'硬貨の表と裏の出方は全部で 2<sup>'+n+'</sup> = '+N+'（通り）。5つ進むと頂点Aにもどるので、進んだ数を5でわった余りで止まる頂点が決まる。'+rows.join('、')+'。'+note+'条件に合うのは'+y+'通り。よって確率は '+y+'/'+N+(v[1]===N?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-two-lines',label:'さいころの目を傾きとする2直線の交点',method:'2つの式を連立させて交点の座標を a、b の式で表し、整数になる組を数える。',year:2024,file:'math_mondai',gen(H){
   const k=pick2(H,[6,8,10,12]),ask=pick2(H,['x','x','y']);const m={k,ask};const [y,n]=COUNT['xt-prob-dice-two-lines'](m),v=fr(y,n);if(y===0||y===n)return null;
   const ok=(a,b)=>(ask==='x'?k:a*k)%(a+b)===0;const per=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(ok(a,b))bs.push(b);if(bs.length)per.push('a = '+a+' のとき b = '+bs.join('、'))}
   const ds=[];for(let s=2;s<=12;s++)if(k%s===0)ds.push(s);
   const why='ax = −bx + '+k+' より (a + b)x = '+k+'、x = '+k+'/(a + b)、y = '+k+'a/(a + b)。'+(ask==='x'?'x座標が整数になるのは、a + b が '+k+' の約数のとき。a + b は2以上12以下なので、a + b = '+ds.join('、')+' のときで、':'y座標が整数になるのは、'+k+'a が a + b でわりきれるとき。1つずつ調べると、')+'<br>'+per.join('<br>')+'<br>以上の'+y+'通り。';
   return {model:m,questionHtml:'大小1つずつのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。座標平面上に、直線 y = ax と直線 y = −bx + '+k+' をひくとき、2直線の交点の'+(ask==='x'?'x座標':'y座標')+'が整数になる確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:why+'目の出方は全部で36通りなので、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-tetra-cube',label:'正四面体のさいころと立方体のさいころを同時に投げる',method:'正四面体のさいころは4通り、立方体のさいころは6通りなので、出方は全部で 4 × 6 = 24（通り）。aの値ごとに、条件に合うbを数える。',year:2025,file:'math_mondai',gen(H){
   const kind=pick2(H,['div','sq','mult','mult','prime','line','line','line']);const m={kind};if(kind==='line'){m.k=H.R(1,2);m.c=H.R(-1,2);if(m.k===2&&m.c===2)m.c=-2}if(kind==='mult')m.k=pick2(H,[3,4,6]);
   const [y,n]=COUNT['xt-prob-tetra-cube'](m),v=fr(y,n);
   const fx='y = '+(m.k===1?'':m.k)+'x'+(m.c>0?' + '+m.c:m.c<0?' − '+(-m.c):'');const cond=kind==='div'?'b ÷ a の値が整数になる':kind==='sq'?'√(ab) の値が整数になる':kind==='mult'?'積 ab が '+m.k+' の倍数になる':kind==='prime'?'和 a + b が素数になる':'座標平面上の点 (a, b) が、関数 '+fx+' のグラフより下側にある';
   const q='1、2、3、4 の数字を1つずつ書いた正四面体のさいころAと、1から6までの目がある立方体のさいころBを同時に1回投げる。さいころAは底面に書かれた数をa、さいころBは出た目の数をbとする。このとき、'+cond+'確率を求めよ。'+(kind==='line'?'なお、点 (a, b) が '+fx+' のグラフ上にある場合は、下側にあるとは考えない。':'')+'ただし、さいころA、Bはともに、どの数が出ることも同様に確からしいものとする。';
   const per=[];for(let a=1;a<=4;a++){const bs=[];for(let b=1;b<=6;b++){let ok;if(kind==='div')ok=b%a===0;else if(kind==='sq'){const r=Math.round(Math.sqrt(a*b));ok=r*r===a*b}else if(kind==='mult')ok=(a*b)%m.k===0;else if(kind==='prime')ok=[2,3,5,7,11,13].includes(a+b);else ok=b<m.k*a+m.c;if(ok)bs.push(b)}per.push('a = '+a+' のとき'+(bs.length?' b = '+bs.join('、')+' の'+bs.length+'通り':'はなし'))}
   const rhs=(m.k===1?'':m.k)+'a'+(m.c>0?' + '+m.c:m.c<0?' − '+(-m.c):'');const lead=kind==='div'?'b ÷ a が整数になるのは、b が a の倍数のとき。':kind==='sq'?'√(ab) が整数になるのは、ab が整数の2乗（1、4、9、16、…）になるとき。':kind==='mult'?'a の値ごとに、ab が '+m.k+' の倍数になる b を調べる。':kind==='prime'?'a + b のとりうる値は 2 から 10 までで、このうち素数は 2、3、5、7。':'点 (a, b) が '+fx+' のグラフより下側にあるのは、b < '+rhs+' のとき。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:'さいころAの出方は4通り、さいころBの出方は6通りなので、出方は全部で 4 × 6 = 24（通り）。'+lead+'<br>'+per.join('<br>')+'<br>合わせて'+y+'通り。確率は '+y+'/24'+(v[1]===24?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-dist',label:'さいころの目で決まる点と原点との距離',method:'(a, b)の組ごとに a² + b² を計算し、距離の条件を a² + b² の大きさの条件に直して数える。',year:2023,file:'math_mondai',gen(H){
   const r=[4,5,5,6][H.R(0,3)],lt=H.R(0,1)===1;const m={r,lt};const [y,n]=COUNT['xt-prob-dice-dist'](m),v=fr(y,n);
   const rows=[];for(let a=1;a<=6;a++){let c=0;for(let b=1;b<=6;b++){const q=a*a+b*b;if(lt?q<r*r:q<=r*r)c++}if(c)rows.push('a = '+a+' のとき'+c+'通り')}
   return {model:m,questionHtml:'1から6までの目が出る大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとし、座標が(a, b)である点をP、原点をOとする。線分OPの長さが '+r+' cm'+(lt?'より短くなる':'以下になる')+'確率を求めよ。座標軸の1目もりは1cmとする。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'三平方の定理より OP<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> なので、a<sup>2</sup> + b<sup>2</sup> '+(lt?'＜':'≦')+' '+r*r+' となる組を数える。'+'<br>'+rows.join('<br>')+'<br>合わせて'+y+'通り。目の出方は全部で36通りなので、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-data-cumrel',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'度数分布表と累積相対度数',method:'最初の階級からその階級までの度数を合計し、全体の度数でわって累積相対度数を求める。',year:2023,file:'math_mondai',gen(H){
   const C=[['生徒のハンドボール投げの記録','m',10,5,'記録'],['生徒の家から学校までの通学時間','分',0,5,'通学時間'],['生徒の握力の記録','kg',15,5,'記録'],['生徒が1日に読書をした時間','分',0,15,'読書時間']][H.R(0,3)];
   const [ctx,u,lo,w,lab]=C;const N=[20,25,40,50][H.R(0,3)];const pk=H.R(1,3);const wt=[0,1,2,3,4].map(i=>Math.max(1,4-2*Math.abs(i-pk))+H.R(0,2));const W=wt.reduce((a,b)=>a+b,0);const c=wt.map(v=>Math.max(1,Math.round(N*v/W)));c[pk]+=N-c.reduce((a,b)=>a+b,0);if(c[pk]<1)return null;
   const k=H.R(1,3);const m={c,k};const x=SOLVE['xt-data-cumrel'](m);if(!(x>0&&x<1))return null;
   const cls=i=>(lo+w*i)+'以上'+(lo+w*(i+1))+'未満';
   const tbl='<table><tr><th>'+lab+'（'+u+'）</th><th>度数（人）</th></tr>'+c.map((v,i)=>'<tr><td>'+cls(i)+'</td><td>'+v+'</td></tr>').join('')+'<tr><td>計</td><td>'+N+'</td></tr></table>';
   const xs=String(x);let t=0;const parts=[];for(let i=0;i<=k;i++){t+=c[i];parts.push(c[i])}
   return {model:m,questionHtml:'右の度数分布表は、ある中学校の'+N+'人の'+ctx+'をまとめたものである。'+cls(k)+'の階級の累積相対度数を求めよ。'+tbl,
    answer:{value:x,text:xs},explanationHtml:'累積相対度数は、最初の階級からその階級までの度数の合計を、度数の合計でわった値。'+cls(k)+'の階級までの度数の合計は '+parts.join(' + ')+' = '+t+'（人）なので、'+t+' ÷ '+N+' = '+xs}}},
  {id:'xt-data-iqr-unknown',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'わからない値をふくむデータの四分位範囲',method:'わからない値が最も大きいことから、並べたときの位置だけを決めて、四分位数を求める。',year:2023,file:'math_mondai',gen(H){
   const C=[['生徒が先月、図書室で借りた本の冊数','冊',0,14,'冊数（冊）'],['生徒が20点満点の計算テストでとった得点','点',3,19,'得点（点）'],['生徒が1週間に家で勉強した時間','時間',2,16,'時間（時間）'],['生徒の家から最寄りの駅まで歩いてかかる時間','分',3,25,'時間（分）']][H.R(0,3)];
   const [ctx,u,lo,hi,rl]=C;const n=H.R(9,11),mode=H.R(0,2)?'iqr':'med';const v=[];for(let i=0;i<n-1;i++)v.push(H.R(lo,hi));if(new Set(v).size<n-3)return null;
   const m={v,mode};const x=SOLVE['xt-data-iqr-unknown'](m);
   const s=v.slice().sort((p,q)=>p-q).concat(['a']),h=Math.floor(n/2);
   const mdn=a=>{const k=a.length;return k%2?a[(k-1)/2]:(a[k/2-1]+a[k/2])/2};const S=v.slice().sort((p,q)=>p-q).concat([1e9]);const Q1=mdn(S.slice(0,h)),Q3=mdn(S.slice(n-h));
   if(mode==='iqr'&&(x<=0||Q3>=1e8||Q3-Q1!==x))return null;if(mode==='med'&&x>=1e8)return null;
   const names='ABCDEFGHIJK'.split('').slice(0,n);const ai=H.R(0,n-1);const shown=v.slice();shown.splice(ai,0,'a');
   const tbl='<table><tr><th>生徒</th>'+names.map(t=>'<td>'+t+'</td>').join('')+'</tr><tr><th>'+rl+'</th>'+shown.map(t=>'<td>'+t+'</td>').join('')+'</tr></table>';
   const ask=mode==='iqr'?'四分位範囲':'中央値';
   const sorted='小さい順に並べると、a はほかのどの値よりも大きいので最後になり、'+s.join('、')+' となる。';
   const mtxt=k=>n%2?'小さい方から'+(k+1)+'番目の値':'';
   let ex;
   if(mode==='iqr')ex=sorted+(n%2?'中央値の'+s[h]+u+'をのぞいて、':'')+'前半の'+h+'個の中央値が第1四分位数で '+num(Q1)+u+'、後半の'+h+'個の中央値が第3四分位数で '+num(Q3)+u+'。a の値は第3四分位数に関係しない。四分位範囲は '+num(Q3)+' − '+num(Q1)+' = '+num(x);
   else ex=sorted+(n%2?n+'個のデータの中央値は、小さい方から'+(h+1)+'番目の値で、a の値に関係しない。よって 中央値 = '+num(x):n+'個のデータの中央値は、小さい方から'+h+'番目と'+(h+1)+'番目の値の平均で、a の値に関係しない。よって ('+s[h-1]+' + '+s[h]+') ÷ 2 = '+num(x));
   return {model:m,questionHtml:'次の表は、'+n+'人の'+ctx+'を調べたものである。生徒'+names[ai]+'の値 a はわかっていないが、ほかの'+(n-1)+'人のどの値よりも大きいことがわかっている。このデータの'+ask+'を求めよ。'+tbl,
    answer:{value:x,text:num(x)+u},explanationHtml:ex}}},
  {id:'xt-prob-coin-line',label:'硬貨の表裏で数直線上を動く点',method:'表と裏の出方をすべて書き出し、表の回数ごとに最後の位置を計算して数える。',year:2023,file:'math_mondai',gen(H){
   const n=H.R(3,4),up=H.R(1,3),down=H.R(1,3);if(up===down)return null;const kind=['eq','pos','neg'][H.R(0,2)];const m={n,up,down,kind};
   if(kind==='eq'){const h=H.R(1,n-1);m.k=h*up-(n-h)*down;}
   const [y,N]=COUNT['xt-prob-coin-line'](m),v=fr(y,N);if(y===0||y===N)return null;
   const rows=[];for(let h=0;h<=n;h++){const pos=h*up-(n-h)*down;let c=1;for(let i=0;i<h;i++)c=c*(n-i)/(i+1);rows.push('表'+h+'回（'+c+'通り）：'+(pos<0?'−'+(-pos):pos))}
   const cond=kind==='eq'?'点Pの位置を表す数が '+(m.k<0?'−'+(-m.k):m.k)+' になる':kind==='pos'?'点Pが原点より右（正の数の位置）にある':'点Pが原点より左（負の数の位置）にある';
   return {model:m,questionHtml:'数直線上の原点に点Pがある。1枚の硬貨を投げて、表が出たら点Pを正の方向に '+up+'、裏が出たら負の方向に '+down+' だけ動かす。硬貨を続けて'+n+'回投げたあと、'+cond+'確率を求めよ。ただし、硬貨の表と裏の出方は同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'表と裏の出方は全部で 2を'+n+'回かけて '+N+'通り。表の回数ごとの最後の位置は、'+'<br>'+rows.join('<br>')+'<br>'+cond+'のは'+y+'通りなので、確率は '+y+'/'+N+(v[1]===N?'':' = '+ft(v))+'。'}}},
  {id:'xt-data-hidden-freq',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'度数分布表のかくれた度数を平均値から求める',method:'かくれた度数を文字でおき、人数の合計と（階級値 × 度数）の合計で連立方程式をつくる。',year:2022,file:'02_mondai',gen(H){
   const [what,u,w,lo]=pick2(H,[['通学時間','分',10,0],['1日の家庭学習の時間','分',20,0],['ハンドボール投げの記録','m',5,10],['1週間の読書時間','分',30,0]]);
   for(let t=0;t<300;t++){const c=[H.R(1,4),H.R(3,8),H.R(4,10),H.R(2,7),H.R(1,4)];const N=c.reduce((a,b)=>a+b,0);const cm=k=>lo+w*k+w/2;const S=c.reduce((a,v,k)=>a+v*cm(k),0);if((S*10)%N)continue;const M=S/N;
    let i=H.R(0,3),j=H.R(i+1,4);const m={c:c.map((v,k)=>k===i||k===j?null:v),i,j,w,lo,N,M};const x=SOLVE['xt-data-hidden-freq'](m);if(x!=='ア '+c[i]+'、イ '+c[j])continue;
    const rows=c.map((v,k)=>'<tr><td>'+(lo+w*k)+'以上 '+(lo+w*(k+1))+'未満</td><td>'+cm(k)+'</td><td>'+(k===i?'ア':k===j?'イ':v)+'</td></tr>').join('');
    const K=N-c[i]-c[j],KS=S-c[i]*cm(i)-c[j]*cm(j);
    return {model:m,questionHtml:'次の表は、ある中学校の'+N+'人の生徒の'+what+'を調べ、度数分布表にまとめたものである。ただし、一部の度数はア、イで表している。この表の階級値を用いて求めた'+what+'の平均値は '+num(M)+u+' であった。ア、イにあてはまる数を求めよ。<table><tr><th>階級（'+u+'）</th><th>階級値（'+u+'）</th><th>度数（人）</th></tr>'+rows+'<tr><td>計</td><td></td><td>'+N+'</td></tr></table>',
     answer:{value:x,text:x},explanationHtml:'ア = a、イ = b とする。人数の合計から a + b = '+N+' − '+K+' = '+(N-K)+'。（階級値 × 度数）の合計は '+num(M)+' × '+N+' = '+num(S)+' なので、'+cm(i)+'a + '+cm(j)+'b = '+num(S)+' − '+num(KS)+' = '+num(S-KS)+'。これを解いて a = '+c[i]+'、b = '+c[j]+'。答え '+x}}
   return null}},
  {id:'xt-prob-dice-eq',label:'さいころの目を係数にした方程式',method:'36通りの (a, b) のそれぞれについて、解が条件に合うかを調べて数える。',year:2025,file:'math_mondai',gen(H){
   const kind=['quad','root','interx','intery'][H.R(0,3)];const m={kind};if(kind==='root')m.r=H.R(1,3);if(kind==='interx'||kind==='intery')m.c=H.R(1,3);
   const [y,n]=COUNT['xt-prob-dice-eq'](m),v=fr(y,n);if(y===0)return null;
   const list=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(EQOK(m,a,b))list.push('('+a+', '+b+')');
   const ln='y = '+(m.c===1?'−':'−'+m.c)+'x + b';
   const q=kind==='quad'?'x についての2次方程式 x² − ax + b = 0 の解がすべて整数になる確率を求めよ。'
    :kind==='root'?'x についての2次方程式 x² − ax + b = 0 の解の1つが '+m.r+' になる確率を求めよ。'
    :'2直線 y = ax と '+ln+' の交点の '+(kind==='interx'?'x':'y')+' 座標が整数になる確率を求めよ。';
   const why=kind==='quad'?'解の公式より x = (a ± √(a² − 4b))/2。a² − 4b が 0 以上の平方数になれば、a と √(a² − 4b) の偶奇がそろうので解は整数になる。'
    :kind==='root'?'x = '+m.r+' を代入すると '+(m.r*m.r)+' − '+(m.r===1?'':m.r)+'a + b = 0、つまり b = '+(m.r===1?'':m.r)+'a − '+(m.r*m.r)+' となる (a, b) を数える。'
    :'ax = '+(m.c===1?'−':'−'+m.c)+'x + b より x = b/(a + '+m.c+')'+(kind==='interx'?'。b が a + '+m.c+' でわり切れればよい。':'、y = ab/(a + '+m.c+')。ab が a + '+m.c+' でわり切れればよい。');
   const tail=y+'/36'+(v[1]===36?'':' = '+ft(v));
   return {model:m,questionHtml:'大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数を a、小さいさいころの出た目の数を b とするとき、'+q+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:why+'条件に合う (a, b) は '+list.join('、')+' の'+y+'通り。目の出方は全部で36通りなので、確率は '+tail+'。'}}},
  {id:'xt-data-class-mean',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'度数分布表の平均値からわからない度数を求める',method:'（階級値）×（度数）の合計 ÷ 度数の合計 が平均値になることから、わからない度数を x とおいて方程式をつくる。',year:2022,file:'02_mondai',gen(H){
   const [what,u,w,s0]=pick2(H,[['通学時間','分',10,0],['1日の家庭学習の時間','分',20,0],['ハンドボール投げの記録','m',5,10],['1か月に読んだ本の冊数','冊',2,0]]);
   for(let t=0;t<400;t++){const c=[H.R(1,5),H.R(2,9),H.R(3,11),H.R(2,9),H.R(1,5)];const k=H.R(0,4);let A=0,N=0;c.forEach((v,i)=>{A+=(s0+i*w+w/2)*v;N+=v});const M=A/N;if(Math.abs(M*10-Math.round(M*10))>1e-9)continue;const vk=s0+k*w+w/2;if(Math.abs(vk-M)<1e-9)continue;
    const m={c:c.map((v,i)=>i===k?null:v),k,w,s0,M:Math.round(M*10)/10};const x=SOLVE['xt-data-class-mean'](m);if(x!==c[k])continue;
    const rows=c.map((v,i)=>'<tr><td>'+(s0+i*w)+'以上 '+(s0+(i+1)*w)+'未満</td><td>'+(i===k?'<i>x</i>':v)+'</td></tr>').join('');
    let A2=0,S2=0;const terms=[];c.forEach((v,i)=>{if(i!==k){const cv=s0+i*w+w/2;A2+=cv*v;S2+=v;terms.push(num(cv)+' × '+v)}});
    const ex='表の各階級の階級値は、'+c.map((v,i)=>num(s0+i*w+w/2)).join('、')+'。（階級値）×（度数）の合計は '+terms.join(' + ')+' + '+(vk===1?'':num(vk))+'x = '+num(A2)+' + '+(vk===1?'':num(vk))+'x、度数の合計は '+S2+' + x。平均値が '+num(m.M)+u+' なので (' +num(A2)+' + '+(vk===1?'':num(vk))+'x) ÷ ('+S2+' + x) = '+num(m.M)+'。両辺に ('+S2+' + x) をかけて '+num(A2)+' + '+(vk===1?'':num(vk))+'x = '+num(m.M)+'('+S2+' + x)、'+(vk>m.M?(Math.round((vk-m.M)*10)/10===1?'':num(Math.round((vk-m.M)*10)/10))+'x = '+num(Math.round((m.M*S2-A2)*10)/10):(Math.round((m.M-vk)*10)/10===1?'':num(Math.round((m.M-vk)*10)/10))+'x = '+num(Math.round((A2-m.M*S2)*10)/10))+'。これを解くと x = '+x;
    return {model:m,questionHtml:'次の表は、ある中学校の生徒の'+what+'を調べ、度数分布表にまとめたものである。この度数分布表から平均値を求めると '+num(m.M)+u+' であった。表の <i>x</i> にあてはまる数を求めよ。<table><tr><th>階級（'+u+'）</th><th>度数（人）</th></tr>'+rows+'</table>',
     answer:{value:x,text:String(x)},explanationHtml:ex};}
   return null}},
  {id:'xt-data-mean-median',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'平均値からわからない値を求めて中央値を答える',method:'（平均値）×（個数）で合計を求め、わかっている値の合計をひいてわからない値を出し、小さい順に並べて中央値を求める。',year:2023,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['10点満点の小テストの得点','点',2,10],['1週間に図書室で本を借りた回数','回',0,7],['ある日の家庭学習の時間','分',20,90],['1分間の上体起こしの回数','回',15,35]]);const step=u==='分'?5:1;
   for(let t=0;t<400;t++){const n=[8,9,10][H.R(0,2)];const v=[];for(let i=0;i<n-1;i++)v.push(lo+step*H.R(0,(hi-lo)/step));const a=lo+step*H.R(0,(hi-lo)/step);const T=v.reduce((p,q)=>p+q,0)+a;if(T%n)continue;const M=T/n;
    const m={v,M};const x=SOLVE['xt-data-mean-median'](m);const s=v.concat([a]).sort((p,q)=>p-q);if(new Set(s).size<n-3)continue;if(s.indexOf(a)===0||s.lastIndexOf(a)===n-1)continue;
    const nm=['A','B','C','D','E','F','G','H','I','J'];const ki=H.R(0,n-1);const vals=v.slice(0,ki).concat(['<i>a</i>']).concat(v.slice(ki));
    const tb='<table><tr><th>生徒</th>'+nm.slice(0,n).map(z=>'<th>'+z+'</th>').join('')+'</tr><tr><td>'+what.replace(/^.*?の/,'')+'（'+u+'）</td>'+vals.map(z=>'<td>'+z+'</td>').join('')+'</tr></table>';
    const xs=num(x);const med=n%2?'小さい方から'+((n+1)/2)+'番目の値なので、中央値 = '+xs:'小さい方から'+(n/2)+'番目と'+(n/2+1)+'番目の値の平均で、('+s[n/2-1]+' + '+s[n/2]+') ÷ 2 = '+xs;
    return {model:m,questionHtml:'次の表は、ある中学校の生徒'+n+'人の'+what+'を調べたものである。この'+n+'人の平均値は'+M+u+'であった。このとき、'+n+'人のデータの中央値を求めよ。ただし、表の <i>a</i> は、生徒'+nm[ki]+'の値を表している。'+tb,
     answer:{value:x,text:xs},explanationHtml:n+'人の合計は '+M+' × '+n+' = '+T+'（'+u+'）。<i>a</i> 以外の'+(n-1)+'人の合計は '+(T-a)+'なので、<i>a</i> = '+T+' − '+(T-a)+' = '+a+'。データを小さい順に並べると '+s.join('、')+'。中央値は'+med}}
   return null}},
  {id:'xt-data-iqr-add',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'データが1つ加わったあとの四分位範囲',method:'加わった値を入れて小さい順に並べ直し、前半6個・後半6個のそれぞれの中央値から四分位範囲を求める。',year:2024,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['10点満点の小テストの得点','点',1,10],['1か月に読んだ本の冊数','冊',0,9],['1週間の運動をした日数','日',0,7],['20点満点の漢字テストの得点','点',6,20]]);
   for(let t=0;t<400;t++){const v=[];for(let i=0;i<11;i++)v.push(lo+H.R(0,hi-lo));const a=lo+H.R(0,hi-lo);const s0=v.slice().sort((p,q)=>p-q);const iq0=s0[8]-s0[2];
    const m={v,a};const x=SOLVE['xt-data-iqr-add'](m);if(x===iq0||x<=0||new Set(v).size<5)continue;const s=v.concat([a]).sort((p,q)=>p-q);const q1=(s[2]+s[3])/2,q3=(s[8]+s[9])/2;
    return {model:m,questionHtml:'ある学級で'+what+'を調べたところ、11人の結果は次のようになった。<br>'+v.join('、')+'（'+u+'）<br>その後、欠席していた1人の結果が'+a+u+'とわかり、このデータに加えた。12人のデータの四分位範囲を求めよ。',
     answer:{value:x,text:num(x)+u},explanationHtml:'1人加わると、11人のときの四分位範囲（'+s0[8]+' − '+s0[2]+' = '+iq0+u+'）から変わるので、12人で並べ直す。12人のデータを小さい順に並べると '+s.join('、')+'。前半6個の中央値が第1四分位数で ('+s[2]+' + '+s[3]+') ÷ 2 = '+num(q1)+'（'+u+'）、後半6個の中央値が第3四分位数で ('+s[8]+' + '+s[9]+') ÷ 2 = '+num(q3)+'（'+u+'）。よって、四分位範囲は '+num(q3)+' − '+num(q1)+' = '+num(x)}}
   return null}},
  {id:'xt-data-relfreq-total',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'相対度数から度数の合計や別の階級の度数を求める',method:'度数の合計 ＝ 度数 ÷ 相対度数 で合計を出し、別の階級の度数は 相対度数 × 度数の合計 で求める。',year:2023,file:'math_mondai',gen(H){
   const [what,u,cls]=pick2(H,[['通学にかかる時間','分',[['10分以上15分未満','15分以上20分未満'],['5分以上10分未満','20分以上25分未満']]],['ハンドボール投げの記録','m',[['15m以上20m未満','20m以上25m未満'],['25m以上30m未満','10m以上15m未満']]],['1日の家庭学習の時間','分',[['30分以上60分未満','60分以上90分未満'],['90分以上120分未満','0分以上30分未満']]]]);
   const pr=cls[H.R(0,1)];const N=[40,50,80,120,160,200,250][H.R(0,6)];const ok=k=>k>0&&(k*100)%N===0&&k<N*0.45;const ks=[];for(let k=1;k<N;k++)if(ok(k))ks.push(k);if(ks.length<2)return null;
   const k1=ks[H.R(0,ks.length-1)];let k2;do{k2=ks[H.R(0,ks.length-1)]}while(k2===k1);const r1=k1/N,r2=k2/N;const mode=H.R(0,1)?'total':'other';const m={mode,k1,r1,r2};const x=SOLVE['xt-data-relfreq-total'](m);
   const base='ある中学校の生徒について'+what+'を調べ、度数分布表に整理した。'+pr[0]+'の階級の度数は'+k1+'人で、その相対度数は '+r1+' であった。';
   const q=mode==='total'?base+'調べた生徒は全部で何人か。':base+'また、'+pr[1]+'の階級の相対度数は '+r2+' であった。'+pr[1]+'の階級の度数は何人か。';
   const ex=mode==='total'?'相対度数 ＝ その階級の度数 ÷ 度数の合計 なので、度数の合計は '+k1+' ÷ '+r1+' = '+x
    :'度数の合計は '+k1+' ÷ '+r1+' = '+N+'（人）。'+pr[1]+'の階級の度数は '+r2+' × '+N+' = '+x;
   return {model:m,questionHtml:q,answer:{value:x,text:x+'人'},explanationHtml:ex}}},
  {id:'xt-data-fix-record',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'記録のまちがいを直したあとの代表値',method:'まちがっていた値を正しい値に置きかえてから、並べ直して中央値を、合計を直して平均値を求める。',year:2023,file:'math_mondai',gen(H){
   const C=[['9人の生徒が1週間に家で勉強した時間','時間',3,20],['9人の生徒のハンドボール投げの記録','m',10,32],['9人の生徒が1か月に読んだ本の冊数','冊',1,15],['9日間にある公園を訪れた人数','人',20,60]][H.R(0,3)];
   const [ctx,u,lo,hi]=C;const v=[];for(let i=0;i<9;i++)v.push(H.R(lo,hi));if(new Set(v).size<7)return null;const i0=H.R(0,8);const wrong=v[i0];const mode=H.R(0,1)?'median':'mean';const S00=v.reduce((a,b)=>a+b,0);const md=w=>w.slice().sort((a,b)=>a-b)[4];
   const cand=[];for(let t=lo;t<=hi;t++){if(t===wrong)continue;const f=v.slice();f[i0]=t;if(mode==='mean'?(S00-wrong+t)%9===0:md(f)!==md(v))cand.push(t)}if(!cand.length)return null;const right=cand[H.R(0,cand.length-1)];const fixed=v.slice();fixed[i0]=right;const m={mode,v:fixed};const x=SOLVE['xt-data-fix-record'](m);if(!Number.isInteger(x))return null;
   const sw=v.slice().sort((a,b)=>a-b),sf=fixed.slice().sort((a,b)=>a-b);if(mode==='median'&&sw[4]===sf[4])return null;
   const who=/日間/.test(ctx)?(i0+1)+'日目':(i0+1)+'番目の生徒';
   const q='次のデータは、'+ctx+'を、調べた順に並べたものである。<br>'+v.map(t=>t+u).join('、')+'<br>あとで確認したところ、'+who+'の記録は '+wrong+u+' ではなく、正しくは '+right+u+' であった。正しい記録の'+(mode==='median'?'中央値':'平均値')+'は何'+u+'か。';
   const S=fixed.reduce((a,b)=>a+b,0),S0=v.reduce((a,b)=>a+b,0);
   const ex=mode==='median'?'正しい記録を小さい順に並べると、'+sf.join('、')+'。データは9個なので、中央値は小さい方から5番目の値で、中央値 = '+x
    :'まちがった記録の合計は '+S0+u+'。正しい記録の合計は '+S0+' '+(right>wrong?'+ '+(right-wrong):'− '+(wrong-right))+' = '+S+'（'+u+'）。平均値は '+S+' ÷ 9 = '+x;
   return {model:m,questionHtml:q,answer:{value:x,text:x+u},explanationHtml:ex}}},
  {id:'xt-data-merge-median',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'2つの組を合わせたデータの中央値',method:'2つの組のデータを合わせて小さい順に並べ直し、全体の個数から中央値が何番目かを決める。',year:2024,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['1分間の上体起こしの回数','回',12,35],['1週間の家庭学習の時間','時間',4,22],['1か月に家で読んだ本の冊数','冊',0,9],['1か月に図書室で借りた本の冊数','冊',0,14]]);
   const nA=H.R(6,8),nB=H.R(6,8);const A=[],B=[];for(let i=0;i<nA;i++)A.push(H.R(lo,hi));for(let i=0;i<nB;i++)B.push(H.R(lo,hi));A.sort((a,b)=>a-b);B.sort((a,b)=>a-b);
   const m={A,B};const x=SOLVE['xt-data-merge-median'](m);const md=v=>{const n=v.length;return n%2?v[(n-1)/2]:(v[n/2-1]+v[n/2])/2};if(Math.abs(x-(md(A)+md(B))/2)<1e-9)return null;
   const w=[...A,...B].sort((a,b)=>a-b),N=w.length;const pos=N%2?'小さい方から '+((N+1)/2)+' 番目の値で、中央値 = '+x:'小さい方から '+(N/2)+' 番目と '+(N/2+1)+' 番目の値の平均で、中央値 = ('+w[N/2-1]+' + '+w[N/2]+') ÷ 2 = '+x;
   const q='次のデータは、ある中学校の1組の生徒'+nA+'人と2組の生徒'+nB+'人の'+what+'を、組ごとに小さい順に並べたものである。<br>1組：'+A.join('、')+'（'+u+'）<br>2組：'+B.join('、')+'（'+u+'）<br>1組と2組の'+(nA+nB)+'人のデータを合わせたときの中央値は何'+u+'か。';
   return {model:m,questionHtml:q,answer:{value:x,text:num(x)+u},explanationHtml:'2つの組を合わせて小さい順に並べると '+w.join('、')+'。データは'+N+'個なので、中央値は'+pos}}},
  {id:'xt-data-range-median',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'範囲と中央値から1つの値を求める',method:'わかっている値だけの範囲より大きいので、xは最小か最大のどちらかになる。2つの場合の中央値を調べて決める。',year:2024,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['数学のテストの得点','点',38,96],['ハンドボール投げの記録','m',11,32],['通学にかかる時間','分',6,42],['1週間に読書をした時間','分',40,220],['1分間になわとびでとんだ回数','回',62,148]]);
   const K=[];while(K.length<7){const v=H.R(lo,hi);if(!K.includes(v))K.push(v)}const S=K.slice().sort((a,b)=>a-b);const mi=S[0],mx=S[6];
   const R=mx-mi+H.R(3,Math.max(4,Math.round((hi-lo)/5)));const top=H.R(0,1);const x=top?mi+R:mx-R;if(x<1)return null;
   const md=v=>{v=v.slice().sort((a,b)=>a-b);return (v[3]+v[4])/2};const M=md([...K,x]),M1=md([...K,mx-R]),M2=md([...K,mi+R]);if(M1===M2)return null;
   const m={K,R,M};if(SOLVE['xt-data-range-median'](m)!==x)return null;
   const pos=H.R(0,7);const shown=K.map(String);shown.splice(pos,0,'<i>x</i>');
   const q='次のデータは、ある中学校の生徒8人の'+what+'を調べたものである。<br>'+shown.join('、')+'（'+u+'）<br>このデータの範囲は '+R+u+'、中央値は '+num(M)+u+' であった。<i>x</i> の値を求めよ。';
   const lo1=[...S.slice(0,0),mx-R,...S],hi1=[...S,mi+R];
   const ex='<i>x</i> 以外の7人の範囲は '+mx+' − '+mi+' = '+(mx-mi)+'（'+u+'）で、'+R+u+'より小さいから、<i>x</i> は最小か最大の値である。<br>'
    +'最小のとき <i>x</i> = '+mx+' − '+R+' = '+(mx-R)+' で、小さい順に '+lo1.join('、')+'。中央値は ('+lo1[3]+' + '+lo1[4]+') ÷ 2 = '+num(M1)+'<br>'
    +'最大のとき <i>x</i> = '+mi+' + '+R+' = '+(mi+R)+' で、小さい順に '+hi1.join('、')+'。中央値は ('+hi1[3]+' + '+hi1[4]+') ÷ 2 = '+num(M2)+'<br>'
    +'中央値が '+num(M)+u+' になるのは'+(top?'最大':'最小')+'のときだから、<i>x</i> = '+x;
   return {model:m,questionHtml:q,answer:{value:x,text:num(x)+u},explanationHtml:ex}}},
  {id:'xt-data-quartile-pos',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'四分位数がデータの何番目の値かを求める',method:'まず中央値で前半と後半に分け、それぞれの半分の中央値の位置を数える。大きい方から数えるときは 全体の個数 + 1 − 小さい方からの順番。',year:2024,file:'math_mondai',gen(H){
   const [who,what]=pick2(H,[['ある中学校の3年生','ハンドボール投げの記録'],['ある市の図書館','1日の利用者数'],['ある学年の生徒','1か月の読書時間'],['ある陸上部の部員','50m走の記録'],['ある店','1日の来店者数']]);
   let N;do{N=H.R(14,47)}while(Math.floor(N/2)%2===0);const q=[1,3][H.R(0,1)],from=['small','large'][H.R(0,1)];const m={N,q,from};const x=SOLVE['xt-data-quartile-pos'](m);if(!x)return null;
   const h=Math.floor(N/2),q1=(h+1)/2,q3=N-h+q1;const unit=who.includes('図書館')||who.includes('店')?'日分':'人分';
   const half=N%2?'中央値は小さい方から '+((N+1)/2)+' 番目の値なので、前半は 1〜'+h+' 番目、後半は '+(h+2)+'〜'+N+' 番目の '+h+' 個ずつ。':'中央値は '+h+' 番目と '+(h+1)+' 番目の値の平均なので、前半は 1〜'+h+' 番目、後半は '+(h+1)+'〜'+N+' 番目の '+h+' 個ずつ。';
   const st=N%2?h+1:h;const qt=q===1?'第1四分位数は前半 '+h+' 個の中央値なので、小さい方から ('+h+' + 1) ÷ 2 = '+q1:'第3四分位数は後半 '+h+' 個の中央値なので、小さい方から '+st+' + ('+h+' + 1) ÷ 2 = '+q3;
   const ask=(q===1?'第1四分位数':'第3四分位数')+'は、'+(from==='small'?'小さい方':'大きい方')+'から数えて何番目の値か。';
   const ex=half+qt+(from==='small'?'':' 番目。大きい方から数えると '+N+' + 1 − '+(q===1?q1:q3)+' = '+x);
   return {model:m,questionHtml:who+'の'+what+'を'+N+unit+'集め、小さい順に並べた。このデータの'+ask,answer:{value:x,text:x+'番目'},explanationHtml:ex}}},
  {id:'xt-data-mean-eq-median',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'平均値と中央値が等しくなるわからない値',method:'x が小さい方・まん中・大きい方のどこに入るかで中央値が変わるので、場合に分けて「平均値 = 中央値」の方程式をつくり、その場合の条件に合うかを確かめる。',year:2023,file:'math_mondai',gen(H){
   const [who,what,u,lo,hi]=pick2(H,[['ある班の7人','10点満点の小テストの得点','点',0,10],['7人の生徒','1か月に図書室で借りた本の冊数','冊',0,12],['ある部の7人','1分間の上体起こしの回数','回',10,40],['7人の生徒','ハンドボール投げの記録','m',10,35],['ある班の7人','的当てゲームの得点','点',0,20]]);
   for(let t=0;t<600;t++){const v=[];for(let i=0;i<6;i++)v.push(H.R(lo,hi));const m={v,lo,hi};const x=SOLVE['xt-data-mean-eq-median'](m);if(!Number.isInteger(x))continue;
    const a=[...v].sort((p,q)=>p-q),S=a.reduce((p,q)=>p+q,0);if(new Set(a).size<5)continue;
    const cs=[];const ok=new Set();
    const c1=7*a[2]-S;const f1=c1>=lo&&c1<=a[2];if(f1)ok.add(c1);cs.push('（ア）x ≦ '+a[2]+' のとき、中央値は '+a[2]+' なので ('+S+' + x) ÷ 7 = '+a[2]+'、x = '+String(c1).replace('-','−')+'。'+(f1?'これは条件に合う。':(c1<lo?lo+' より小さいので合わない。':'x ≦ '+a[2]+' に合わない。')));
    const f2=S%6===0&&S/6>=a[2]&&S/6<=a[3];if(f2)ok.add(S/6);cs.push('（イ）'+a[2]+' ≦ x ≦ '+a[3]+' のとき、中央値は x なので ('+S+' + x) ÷ 7 = x、6x = '+S+'、x = '+(S%6===0?S/6:(S/gcd(S,6))+'/'+(6/gcd(S,6)))+'。'+(f2?'これは条件に合う。':(S%6!==0?'整数にならないので合わない。':a[2]+' ≦ x ≦ '+a[3]+' に合わない。')));
    const c3=7*a[3]-S;const f3=c3>=a[3]&&c3<=hi;if(f3)ok.add(c3);cs.push('（ウ）x ≧ '+a[3]+' のとき、中央値は '+a[3]+' なので ('+S+' + x) ÷ 7 = '+a[3]+'、x = '+String(c3).replace('-','−')+'。'+(f3?'これは条件に合う。':(c3>hi?hi+' より大きいので合わない。':'x ≧ '+a[3]+' に合わない。')));
    if(ok.size!==1||!ok.has(x))continue;
    const sh=[...v];for(let i=sh.length-1;i>0;i--){const j=H.R(0,i);[sh[i],sh[j]]=[sh[j],sh[i]]}
    const ex='7個のデータの中央値は小さい方から4番目の値。x 以外を小さい順に並べると '+a.join('、')+' で、その和は '+S+'。x がどこに入るかで中央値が変わるので場合に分ける。'+cs.join('')+'よって x = '+x;
    return {model:m,questionHtml:who+'の'+what+'を調べたところ、次のようになった。<br>'+sh.join('、')+'、<i>x</i>'+(u?'（'+u+'）':'')+'<br>このデータの平均値と中央値が等しいとき、<i>x</i> の値を求めよ。ただし、<i>x</i> は '+lo+' 以上 '+hi+' 以下の整数とする。',answer:{value:x,text:String(x)},explanationHtml:ex}}
   return null}},
  {id:'xt-data-rep-order',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'平均値・中央値・最頻値の大小をくらべる',method:'平均値は合計 ÷ 個数、中央値は小さい順に並べたまん中（偶数個なら2つの平均）、最頻値はいちばん多く出てくる値。3つを求めてからくらべる。',year:2023,file:'math_mondai',gen(H){
   const [who,what,u,lo,hi]=pick2(H,[['ある班の10人','1週間に図書室で借りた本の冊数','冊',0,9],['10人の生徒','10点満点の小テストの得点','点',0,10],['ある部の10人','1日の練習でシュートを決めた本数','本',0,12],['10人の生徒','1か月に映画館に行った回数','回',0,6]]);
   for(let t=0;t<600;t++){const v=[];const md=H.R(lo,hi);v.push(md,md,md);while(v.length<10){const x=H.R(lo,hi);if(v.filter(y=>y===x).length<2&&x!==md)v.push(x)}
    const m={v};const x=SOLVE['xt-data-rep-order'](m);if(x==='NG')continue;const a=[...v].sort((p,q)=>p-q);const S=a.reduce((p,q)=>p+q,0),mean=S/10,med=(a[4]+a[5])/2;if(Math.abs(mean-med)<0.5||Math.abs(mean-md)<0.5||Math.abs(med-md)<0.5)continue;if(!Number.isInteger(mean*10))continue;
    const sh=[...v];for(let i=sh.length-1;i>0;i--){const j=H.R(0,i);[sh[i],sh[j]]=[sh[j],sh[i]]}
    const ex='小さい順に並べると '+a.join('、')+'。平均値は '+S+' ÷ 10 = '+num(mean)+u+'。中央値は5番目と6番目の平均で ('+a[4]+' + '+a[5]+') ÷ 2 = '+num(med)+u+'。最頻値は3回出てくる '+md+u+'。大きい順に '+x+'。答え '+x;
    return {model:m,questionHtml:who+'の'+what+'を調べたところ、次のようになった。<br>'+sh.join('、')+'（'+u+'）<br>このデータの平均値、中央値、最頻値を、値の大きい順に並べよ。',answer:{value:x,text:x},explanationHtml:ex}}
   return null}},
  {id:'xt-data-shift-summary',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'記録の直しかたから代表値の変化を考える',method:'もとのデータがなくても、全員に同じ数を加えると平均値と中央値は同じだけ増え、範囲は変わらない。最大値だけ増えると、合計と範囲だけが変わる。',year:2024,file:'math_mondai',gen(H){
   const [what,u,why]=pick2(H,[['ハンドボール投げの記録','m','測定のしかたのまちがいで'],['数学のテストの得点','点','採点のまちがいで'],['反復横とびの回数','回','数え方のまちがいで'],['1分間の縄とびの回数','回','数え方のまちがいで']]);
   const kind=['all','max'][H.R(0,1)];const N=[10,20][H.R(0,1)];
   for(let t=0;t<200;t++){const Md=H.R(15,40)+(H.R(0,1)?0.5:0),M=Math.round((Md+H.R(-30,30)/10)*10)/10,Rg=H.R(12,30),k=kind==='all'?H.R(1,5):(N===10?H.R(1,9):2*H.R(1,6));
    if(M===Md)continue;const m={kind,N,M,Md,Rg,k};const x=SOLVE['xt-data-shift-summary'](m);
    const pre=kind==='all'?'記録を見直したところ、'+why+'、'+N+'人全員の記録が実際より'+k+u+'ずつ少なく記録されていたことがわかった。':'記録を見直したところ、いちばん大きい記録だけが、実際より'+k+u+'少なく記録されていたことがわかった。正しい記録に直しても、いちばん大きい記録であることは変わらない。';
    const ex=kind==='all'?'全員の記録が'+k+u+'ずつ増えるので、合計は'+(k*N)+u+'増え、平均値は '+M+' + '+k+' = '+num(M+k)+u+'。並び順は変わらないので中央値も'+k+u+'増えて '+num(Md+k)+u+'。最大値と最小値がどちらも'+k+u+'増えるので範囲は'+Rg+u+'のまま。答え '+x:'合計が'+k+u+'増えるので、平均値は '+k+' ÷ '+N+' = '+num(k/N)+u+'増えて '+num(M+k/N)+u+'。真ん中の2人の記録は変わらないので中央値は'+Md+u+'のまま。最大値だけが'+k+u+'増えるので範囲は '+Rg+' + '+k+' = '+(Rg+k)+u+'。答え '+x;
    return {model:m,questionHtml:N+'人の生徒の'+what+'を調べたところ、平均値は'+M+u+'、中央値は'+Md+u+'、範囲は'+Rg+u+'であった。'+pre+'<br>正しい記録に直したときの平均値、中央値、範囲をそれぞれ求めよ。',answer:{value:x,text:x},explanationHtml:ex}}
   return null}},
  {id:'xt-data-two-unknown-range',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'2つのわからない値を平均値と差から求めて範囲を答える',method:'（平均値）×（人数）で合計を出し、わからない2つの値の和を求める。和と差から2つの値を決め、最大値 − 最小値 で範囲を求める。',year:2025,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['10点満点の小テストの得点','点',1,10],['1か月に読んだ本の冊数','冊',0,9],['1週間の運動時間','時間',1,12],['ハンドボール投げの記録','m',12,30]]);
   for(let t=0;t<500;t++){const n=pick2(H,[8,9,10]);const v=[];for(let i=0;i<n-2;i++)v.push(H.R(lo,hi));const b=H.R(lo,hi),k=H.R(1,Math.min(6,hi-lo));const a=b+k;if(a>hi)continue;const T=v.reduce((p,q)=>p+q,0)+a+b;if(T%n)continue;const M=T/n;
    const all=v.concat([a,b]);const mx=Math.max(...all),mn=Math.min(...all);if(!(a===mx&&!v.includes(mx))&&!(b===mn&&!v.includes(mn)))continue;
    const m={v,M,k};const x=SOLVE['xt-data-two-unknown-range'](m);if(x!==mx-mn)continue;
    const nm=['A','B','C','D','E','F','G','H','I','J'];let ia=H.R(0,n-1),ib=H.R(0,n-2);if(ib>=ia)ib++;const vals=[];let vi=0;for(let i=0;i<n;i++)vals.push(i===ia?'<i>a</i>':i===ib?'<i>b</i>':String(v[vi++]));
    const tb='<table><tr><th>生徒</th>'+nm.slice(0,n).map(z=>'<th>'+z+'</th>').join('')+'</tr><tr><td>'+what.replace(/^.*?の/,'')+'（'+u+'）</td>'+vals.map(z=>'<td>'+z+'</td>').join('')+'</tr></table>';
    const S=T-v.reduce((p,q)=>p+q,0);
    return {model:m,questionHtml:'次の表は、ある中学校の生徒'+n+'人の'+what+'を調べたものである。この'+n+'人の平均値は'+M+u+'で、生徒'+nm[ia]+'の値 <i>a</i> は、生徒'+nm[ib]+'の値 <i>b</i> より'+k+u+'大きかった。このとき、'+n+'人のデータの範囲を求めよ。'+tb,
     answer:{value:x,text:String(x)},explanationHtml:n+'人の合計は '+M+' × '+n+' = '+T+'（'+u+'）。<i>a</i>、<i>b</i> 以外の'+(n-2)+'人の合計は '+(T-S)+'なので、<i>a</i> + <i>b</i> = '+T+' − '+(T-S)+' = '+S+'。<i>a</i> − <i>b</i> = '+k+' と合わせて、<i>a</i> = '+a+'、<i>b</i> = '+b+'。最大値は'+mx+u+'、最小値は'+mn+u+'なので、範囲（単位は'+u+'）は '+mx+' − '+mn+' = '+x}}
   return null}},
  {id:'xt-data-regroup-mode',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'階級の幅を変えたときの最頻値',method:'となり合う2つの階級の度数をたして、幅10の階級の度数分布表をつくり直す。度数がいちばん多い階級の階級値が最頻値。',year:2025,file:'math_mondai',gen(H){
   const [what,u,lo]=pick2(H,[['1日の通学時間','分',0],['ハンドボール投げの記録','m',10],['1日の家庭学習の時間','分',30]]);
   for(let t=0;t<500;t++){const c=[];for(let i=0;i<8;i++)c.push(H.R(0,9));const N=c.reduce((p,q)=>p+q,0);if(N<25||N>40)continue;const mx5=Math.max(...c);if(c.filter(v=>v===mx5).length>1)continue;
    const m={c,lo};const x=SOLVE['xt-data-regroup-mode'](m);if(!Number.isFinite(x))continue;const i5=c.indexOf(mx5);const old=lo+5*i5+2.5;if(Math.floor(i5/2)===(x-lo-5)/10)continue;
    const g=[];for(let i=0;i<8;i+=2)g.push(c[i]+c[i+1]);
    const tb='<table><tr><th>階級（'+u+'）</th><th>度数（人）</th></tr>'+c.map((v,i)=>'<tr><td>'+(lo+5*i)+'以上 '+(lo+5*i+5)+'未満</td><td>'+v+'</td></tr>').join('')+'<tr><td>計</td><td>'+N+'</td></tr></table>';
    return {model:m,questionHtml:'次の度数分布表は、ある中学校の生徒'+N+'人の'+what+'を、階級の幅を5'+u+'としてまとめたものである。この表の階級の幅を10'+u+'に変えて、'+lo+u+'以上'+(lo+10)+u+'未満、'+(lo+10)+u+'以上'+(lo+20)+u+'未満、…の階級に整理し直したとき、最頻値は何'+u+'か。'+tb,
     answer:{value:x,text:String(x)},explanationHtml:'となり合う2つの階級の度数をたすと、'+g.map((v,i)=>(lo+10*i)+u+'以上'+(lo+10*i+10)+u+'未満は '+c[2*i]+' + '+c[2*i+1]+' = '+v+'（人）').join('、')+'。度数がいちばん多いのは '+(x-5)+u+'以上'+(x+5)+u+'未満の階級で、幅5'+u+'のときの最頻値 '+old+u+' とはちがう階級になる。最頻値はこの階級の階級値なので、('+(x-5)+' + '+(x+5)+') ÷ 2 = '+x}}
   return null}},
  {id:'xt-data-sample-estimate',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'標本調査で全体の数を推定する',method:'標本での割合が、全体（母集団）での割合とほぼ等しいと考えて比例式をつくる。',year:2025,file:'math_mondai',gen(H){
   const kind=H.R(0,1)?'mix':'ratio';
   for(let t=0;t<500;t++){
    if(kind==='mix'){const [obj,add,u]=pick2(H,[['白いビーズ','青いビーズ','個'],['白い碁石','黒い碁石','個'],['白いボタン','赤いボタン','個']]);const N=H.R(3,12)*10,n=H.R(4,10)*10,k=H.R(3,Math.floor(n/4));const m={kind,N,n,k};const x=SOLVE['xt-data-sample-estimate'](m);if(!Number.isFinite(x)||x%10||x<200||x>3000)continue;
     return {model:m,questionHtml:'箱の中に'+obj+'がたくさん入っている。この箱の中に、'+obj+'と大きさが同じ'+add+'を'+N+u+'入れてよくかき混ぜ、そこから無作為に'+n+u+'取り出したところ、'+add+'が'+k+u+'ふくまれていた。はじめに箱の中に入っていた'+obj+'は、およそ何'+u+'と考えられるか。',
      answer:{value:x,text:'およそ'+x+u},explanationHtml:'取り出した'+n+u+'のうち'+obj+'は '+n+' − '+k+' = '+(n-k)+'（'+u+'）。箱の中でも、'+add+'と'+obj+'の個数の比は、取り出したものの中の比 '+k+' : '+(n-k)+' とほぼ等しいと考えられる。はじめの'+obj+'を x '+u+'とすると '+N+' : x = '+k+' : '+(n-k)+'、'+k+'x = '+N+' × '+(n-k)+'、x = '+N*(n-k)+' ÷ '+k+' = '+x}}
    else{const [who,what,tl,th]=pick2(H,[['ある市の中学生','1日に30分以上読書をしている',40,160],['ある中学校の生徒','自転車で通学している',6,18],['ある町の家庭','ペットを飼っている',20,80]]);const T=H.R(tl,th)*50,n=pick2(H,[40,50,60,80,100,120]),k=H.R(5,n-5);const m={kind,T,n,k};const x=SOLVE['xt-data-sample-estimate'](m);if(!Number.isFinite(x)||x%10)continue;const unit=who.includes('家庭')?'世帯':'人';
     return {model:m,questionHtml:who+T+unit+'の中から'+n+unit+'を無作為に選んで調べたところ、'+what+'のは'+k+unit+'だった。'+who+T+unit+'のうち、'+what+'のは、およそ何'+unit+'と考えられるか。',
      answer:{value:x,text:'およそ'+x+unit},explanationHtml:'選んだ'+n+unit+'の中で'+what+'割合は '+k+'/'+n+'。全体でもこの割合とほぼ等しいと考えられるので、'+T+' × '+k+'/'+n+' = '+x}}}
   return null}},
  {id:'xt-data-box-atleast',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'箱ひげ図の値から少なくとも何人いるかを考える',method:'データを小さい順に並べたとき、四分位数が何番目の値（または何番目と何番目の値の平均）かを調べ、その値以上・以下と言いきれる人数を数える。',year:2024,file:'math_mondai',gen(H){
   const [what,u,lo0]=pick2(H,[['数学の小テストの得点','点',2],['ハンドボール投げの記録','m',8],['1週間の読書時間','時間',1],['上体起こしの回数','回',10]]);
   const N=H.R(20,39),kind=pick2(H,['ge','between']);const m={N,kind};const x=SOLVE['xt-data-box-atleast'](m);
   const mn=lo0+H.R(0,2),a=mn+H.R(2,4),md=a+H.R(2,4),b=md+H.R(2,4),mx=b+H.R(2,5);
   const h=Math.floor(N/2),s0=N-h+1;
   const half=N%2?'中央値は小さい方から '+((N+1)/2)+' 番目の値なので、前半は 1〜'+h+' 番目、後半は '+s0+'〜'+N+' 番目の '+h+' 人ずつ。':'中央値は '+h+' 番目と '+(h+1)+' 番目の値の平均なので、前半は 1〜'+h+' 番目、後半は '+s0+'〜'+N+' 番目の '+h+' 人ずつ。';
   const q1t=h%2?'第1四分位数は小さい方から '+((h+1)/2)+' 番目の値':'第1四分位数は '+(h/2)+' 番目と '+(h/2+1)+' 番目の値の平均なので、'+(h/2+1)+' 番目の値は '+a+u+'以上';
   const q3t=h%2?'第3四分位数は小さい方から '+(s0+(h-1)/2)+' 番目の値':'第3四分位数は '+(s0+h/2-1)+' 番目と '+(s0+h/2)+' 番目の値の平均なので、'+(s0+h/2-1)+' 番目の値は '+b+u+'以下、'+(s0+h/2)+' 番目の値は '+b+u+'以上';
   const L=Math.floor(h/2)+1,P=h%2?s0+(h-1)/2:s0+h/2,Qp=h%2?s0+(h-1)/2:s0+h/2-1;
   const ex=half+(kind==='ge'?q3t+'。同じ値の人がいるとこれより多くなることもあるが、小さい方から '+P+' 番目から '+N+' 番目までの人は必ず '+b+u+'以上なので、少なくとも '+N+' − '+P+' + 1 = '+x:q1t+'、'+q3t+'。同じ値の人がいるとこれより多くなることもあるが、小さい方から '+L+' 番目から '+Qp+' 番目までの人は必ず '+a+u+'以上 '+b+u+'以下なので、少なくとも '+Qp+' − '+L+' + 1 = '+x);
   const ask=kind==='ge'?what+'が '+b+u+'以上の生徒は、少なくとも何人いるか。':what+'が '+a+u+'以上 '+b+u+'以下の生徒は、少なくとも何人いるか。';
   return {model:m,questionHtml:'ある学年の生徒'+N+'人の'+what+'を調べ、箱ひげ図に表すと、最小値 '+mn+u+'、第1四分位数 '+a+u+'、中央値 '+md+u+'、第3四分位数 '+b+u+'、最大値 '+mx+u+' であった。'+ask,answer:{value:x,text:x+'人'},explanationHtml:ex}}},
  {id:'xt-data-relfreq-estimate',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'投げた回数を増やしたときの相対度数から起こる回数を予想する',method:'投げた回数が多いほど相対度数は一定の値に近づくので、いちばん多く投げたときの相対度数を、起こりやすさの目安として使う。',year:2023,file:'math_mondai',gen(H){
   const [obj,ev]=pick2(H,[['ペットボトルのキャップ','上向きになる'],['画びょう','針が上を向く'],['紙コップ','横向きになる'],['ボタン','表向きになる']]);
   const p=H.R(25,75)/100;const n=[50,100,200,500,1000];const c=n.map((k,i)=>i===n.length-1?Math.round(p*k):Math.max(1,Math.round(k*(p+(H.R(-8,8)/100)/(i+1)))));
   const N=pick2(H,[2000,3000,4000,5000]);const m={n,c,N};const x=SOLVE['xt-data-relfreq-estimate'](m);const rf=c[4]/1000;
   const tbl='<table><tr><th>投げた回数（回）</th>'+n.map(k=>'<td>'+k+'</td>').join('')+'</tr><tr><th>'+ev.replace(/なる$/,'なった').replace(/向く$/,'向いた')+'回数（回）</th>'+c.map(k=>'<td>'+k+'</td>').join('')+'</tr></table>';
   return {model:m,questionHtml:obj+'を投げる実験をくり返し、'+ev+'回数を調べたところ、下の表のようになった。この結果から、この'+obj+'を '+N+' 回投げるとき、'+ev+'のはおよそ何回と考えられるか。'+tbl,
    answer:{value:x,text:'およそ'+x+'回'},explanationHtml:'投げる回数が多くなると、'+ev+'回数の相対度数は一定の値に近づいていく。いちばん多く投げた1000回のときの相対度数は '+c[4]+' ÷ 1000 = '+rf+' なので、'+N+' 回投げるときは '+N+' × '+rf+' = '+x}}},
  {id:'xt-data-box-statements',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'2つの組の四分位数の表から正しい記述を選ぶ',method:'範囲は最大値 − 最小値、四分位範囲は第3四分位数 − 第1四分位数。それぞれの記述に出てくる値を表から読み、1つずつ大小をくらべて確かめる。',year:2024,file:'math_mondai',gen(H){
   const [ctx,u]=pick2(H,[['1組と2組の生徒が1分間にとんだ長なわの回数','回'],['1組と2組の生徒の数学の小テストの得点','点'],['1組と2組の生徒の上体起こしの回数','回'],['1組と2組の生徒が1週間に読書をした時間','時間']]);
   const mk=()=>{for(;;){const v=[H.R(2,10),0,0,0,0];v[1]=v[0]+H.R(2,7);v[2]=v[1]+H.R(2,7);v[3]=v[2]+H.R(2,7);v[4]=v[3]+H.R(2,8);return v}};
   for(let tries=0;tries<300;tries++){const g=[mk(),mk()];const all=[];for(let k=0;k<XT_BOXST.length;k++)for(const x of [0,1])all.push([k,x]);
    const pk=[];const used=new Set();const sh=all.slice();for(let i=sh.length-1;i>0;i--){const j=H.R(0,i);[sh[i],sh[j]]=[sh[j],sh[i]]}
    for(const e of sh){if(used.has(e[0]))continue;used.add(e[0]);pk.push(e);if(pk.length===4)break}
    const m={g,st:pk};const x=SOLVE['xt-data-box-statements'](m);if(x==='NG')continue;
    const eq=pk.some(([k,xx])=>{const a=g[xx],b=g[1-xx];const v=[[a[4]-a[0],b[4]-b[0]],[a[3]-a[1],b[3]-b[1]],[a[2],b[3]],[a[1],b[2]],[2*(a[3]-a[1]),a[4]-a[0]],[a[0],b[1]]][k];return v[0]===v[1]});if(eq)continue;
    const nm=['1組','2組'];const rows=[['最小値',0],['第1四分位数',1],['中央値',2],['第3四分位数',3],['最大値',4]];
    const tbl='<table><tr><th></th><th>1組（'+u+'）</th><th>2組（'+u+'）</th></tr>'+rows.map(([r,i])=>'<tr><th>'+r+'</th><td>'+g[0][i]+'</td><td>'+g[1][i]+'</td></tr>').join('')+'</table>';
    const L='アイウエ';const sts=pk.map(([k,xx],i)=>L[i]+'　'+XT_BOXST[k].t(nm[xx],nm[1-xx])).join('<br>');
    const ex=pk.map(([k,xx],i)=>{const a=g[xx],b=g[1-xx];return L[i]+'：'+XT_BOXST[k].w(a,b,nm[xx],nm[1-xx])+' なので、'+(XT_BOXST[k].f(a,b)?'正しい':'正しくない')}).join('。<br>')+'。<br>答え '+x;
    return {model:m,questionHtml:'下の表は、'+ctx+'について、最小値、四分位数、最大値をまとめたものである。この表からわかることとして正しいものを、次のア〜エのうちから1つ選び、記号で答えよ。'+tbl+sts,answer:{value:x,text:x},explanationHtml:ex}}
   return null}},
  {id:'xt-data-base-diff',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'基準の値との差で表したデータと平均値',method:'基準の値との差の平均を求め、基準の値にたす。わからない値は、差の合計がいくつになればよいかを考えて求める。',year:2023,file:'math_mondai',gen(H){
   const C=[['8人の生徒の身長','cm',150,165,'基準の身長との差（cm）'],['ある店の8日間の来店者数','人',90,140,'基準の人数との差（人）'],['8人の生徒が1分間にとんだ縄とびの回数','回',80,120,'基準の回数との差（回）'],['8人の生徒の数学の小テストの得点','点',60,75,'基準の得点との差（点）']][H.R(0,3)];
   const [ctx,u,lo,hi,rl]=C;const base=H.R(lo,hi);const mode=H.R(0,1)?'mean':'hide';
   const d=[];for(let i=0;i<8;i++)d.push(H.R(-9,9));if(mode==='mean'){const r0=((d.reduce((a,b)=>a+b,0)%8)+8)%8;d[7]-=r0;if(d[7]<-9)d[7]+=8}if(new Set(d).size<6||d.every(v=>v>=0)||d.every(v=>v<=0))return null;
   const sm=d.reduce((a,b)=>a+b,0);const hide=H.R(0,7);
   if(mode==='mean'&&(sm%8!==0||sm===0))return null;
   const mdiff=H.R(-4,4);const mean=base+mdiff;
   const m={mode,d,base,hide,mean};const x=SOLVE['xt-data-base-diff'](m);
   if(mode==='hide'){const dx=x-base;if(dx<-12||dx>12||dx===d[hide])return null;d[hide]=dx}
   const names='ABCDEFGH'.split('');const sg=v=>v>0?'+'+v:v<0?'−'+(-v):'0';
   const shown=d.map((v,i)=>mode==='hide'&&i===hide?'　':sg(v));
   const tbl='<table><tr><th>'+(ctx.includes('来店')?'日':'生徒')+'</th>'+names.map(t=>'<td>'+t+'</td>').join('')+'</tr><tr><th>'+rl+'</th>'+shown.map(t=>'<td>'+t+'</td>').join('')+'</tr></table>';
   const who=ctx.includes('来店')?names[hide]+'の日':'生徒'+names[hide];
   const q='次の表は、'+ctx+'を調べ、'+base+u+'を基準にして、基準の値との差を表したものである。基準の値より大きいときは正の数、小さいときは負の数で表している。'+tbl+(mode==='mean'?'8'+(ctx.includes('来店')?'日間':'人')+'の'+ctx.replace(/^8人の生徒の|^8人の生徒が|^ある店の8日間の/,'')+'の平均値は何'+u+'か。':who+'の差は、表に書かれていない。8'+(ctx.includes('来店')?'日間':'人')+'の'+ctx.replace(/^8人の生徒の|^8人の生徒が|^ある店の8日間の/,'')+'の平均値が '+mean+u+' であるとき、'+who+'の値は何'+u+'か。');
   const sumOther=d.reduce((a,b,i)=>i===hide?a:a+b,0);
   const ex=mode==='mean'?'基準の値との差の合計は '+d.map((v,i)=>i===0?(v<0?'−'+(-v):String(v)):(v<0?' − '+(-v):' + '+v)).join('')+' = '+sg(sm).replace('+','')+'。差の平均は '+sg(sm).replace('+','')+' ÷ 8 = '+sg(sm/8).replace('+','')+' なので、平均値は '+base+(sm>0?' + '+sm/8:' − '+(-sm/8))+' = '+x
     :'平均値 '+mean+u+' は、基準の値'+(mdiff>0?'より '+mdiff+u+'大きい':mdiff<0?'より '+(-mdiff)+u+'小さい':'と等しい')+'ので、差の平均は '+sg(mdiff).replace('+','')+'、差の合計は '+sg(mdiff).replace('+','')+' × 8 = '+sg(8*mdiff).replace('+','')+' になる。'+who+'以外の7つの差の合計は '+sg(sumOther).replace('+','')+' なので、'+who+'の差は '+sg(8*mdiff).replace('+','')+(sumOther<0?' − ('+sg(sumOther)+')':' − '+sumOther)+' = '+sg(d[hide]).replace('+','')+'。よって '+base+(d[hide]>=0?' + '+d[hide]:' − '+(-d[hide]))+' = '+x;
   return {model:m,questionHtml:q,answer:{value:x,text:x+u},explanationHtml:ex}}},
  {id:'xt-data-combined-mean',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'2つの組を合わせた平均値',method:'平均値 × 人数 で合計を出し、合計どうしを使って全体（または一方）の平均値を求める。',year:2022,file:'02_mondai',gen(H){
   const [what,u]=pick2(H,[['1週間に図書室で借りた本の冊数','冊'],['50m走の記録','秒'],['1日の家庭学習の時間','分'],['小テストの得点','点']]);
   const mode=H.R(0,1)?'whole':'part';const tenth=u==='秒'||u==='冊';const sc=tenth?10:1,lo=u==='秒'?75:u==='冊'?10:u==='分'?30:50,hi=u==='秒'?95:u==='冊'?60:u==='分'?120:90;
   let n1,n2,a1,a2,x,m=null;
   for(let t=0;t<400&&!m;t++){n1=H.R(15,35);n2=H.R(15,35);if(n1===n2)continue;const A1=H.R(lo,hi),Xi=H.R(lo+3,hi-3);const r=(n1+n2)*Xi-n1*A1;if(r%n2)continue;const A2=r/n2;if(A2<lo||A2>hi||A2===A1||A2===Xi)continue;if(u==='冊'&&((n1*A1)%10||(n2*A2)%10))continue;
    a1=A1/sc;a2=A2/sc;const M=Xi/sc;const mm=mode==='whole'?{mode,n1,a1,n2,a2}:{mode,n1,a1,n2,M};const v=SOLVE['xt-data-combined-mean'](mm);if(String(v)!==String(mode==='whole'?M:a2))continue;m=mm;x=v;}
   if(!m)return null;
   const N=n1+n2,S1=Math.round(n1*a1*sc)/sc;
   const q=mode==='whole'?'ある中学校で、1組'+n1+'人と2組'+n2+'人の'+what+'を調べた。1組の平均値は '+num(a1)+u+'、2組の平均値は '+num(a2)+u+' であった。1組と2組を合わせた'+N+'人の平均値を求めよ。'
    :'ある中学校で、1組'+n1+'人と2組'+n2+'人の'+what+'を調べた。1組の平均値は '+num(a1)+u+' で、1組と2組を合わせた'+N+'人の平均値は '+num(m.M)+u+' であった。2組の平均値を求めよ。';
   const S2=Math.round(n2*(mode==='whole'?a2:x)*sc)/sc,T=Math.round((S1+S2)*sc)/sc;
   const ex=mode==='whole'?'1組の合計は '+n1+' × '+num(a1)+' = '+num(S1)+'、2組の合計は '+n2+' × '+num(a2)+' = '+num(S2)+'。合わせた合計は '+num(T)+' なので、平均値は '+num(T)+' ÷ '+N+' = '+x
    :'合わせた'+N+'人の合計は '+N+' × '+num(m.M)+' = '+num(T)+'、1組の合計は '+n1+' × '+num(a1)+' = '+num(S1)+'。2組の合計は '+num(T)+' − '+num(S1)+' = '+num(S2)+' なので、2組の平均値は '+num(S2)+' ÷ '+n2+' = '+x;
   return {model:m,questionHtml:q,answer:{value:x,text:num(x)+u},explanationHtml:ex}}},
  {id:'xt-prob-cards-replace',label:'カードを1枚ひいてもどし、もう1枚ひく',method:'1回目と2回目のカードの組を表にして、全部の組と条件に合う組を数える。',year:2024,file:'math_mondai',gen(H){
   const c=[[1,2,3,4],[1,2,3,4,5],[2,3,4,5,6],[1,3,4,6,7]][H.R(0,3)];const kind=['lt','mult3','odd'][H.R(0,2)];const m={c,kind};const [y,n]=COUNT['xt-prob-cards-replace'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond={lt:'1回目にひいたカードの数より2回目にひいたカードの数の方が大きくなる',mult3:'1回目と2回目にひいたカードの数の和が3の倍数になる',odd:'1回目と2回目にひいたカードの数の積が奇数になる'}[kind];
   return {model:m,questionHtml:''+c.join('、')+' の数が1つずつ書かれた'+c.length+'枚のカードが袋に入っている。この袋からカードを1枚取り出して数を確かめ、袋にもどしてから、もう一度カードを1枚取り出す。このとき、'+cond+'確率を求めよ。ただし、どのカードが取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'カードをもどすので、2回の取り出し方は全部で '+c.length+' × '+c.length+' = '+n+'通り。そのうち'+cond+'のは、'+'<br>'+c.map(a=>{const bs=c.filter(b=>kind==='lt'?b>a:kind==='mult3'?(a+b)%3===0:(a*b)%2===1);return '1回目が '+a+' のとき、2回目は '+(bs.length?bs.join('、'):'ない')}).join('<br>')+'<br>合わせて'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-data-correction',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'データを1つ訂正したときの代表値',method:'訂正の前後で、平均値（合計）、中央値（真ん中の位置）、範囲（最大値と最小値）を順に調べる。',year:2024,file:'math_mondai',gen(H){
   const [what,u]=pick2(H,[['1週間に図書室を利用した回数','回'],['1分間の脈拍数から60をひいた値',''],['ある1日に受け取ったメールの件数','件'],['小テストの得点','点']].filter(x=>x[1]));
   const n=[7,9][H.R(0,1)];const v=[];for(let i=0;i<n;i++)v.push(H.R(2,20));v.sort((a,b)=>a-b);if(new Set(v).size<n-1)return null;const i=H.R(0,n-1);let to;do{to=H.R(1,22)}while(to===v[i]);
   const m={v,i,to};const ans=SOLVE['xt-data-correction'](m);if(ans==='NG')return null;const w=v.map((x,k)=>k===i?'<u>'+x+'</u>':String(x));
   const st=x=>{const s=x.slice().sort((p,q)=>p-q),N=s.length;return [s.reduce((p,q)=>p+q,0),s[(N-1)/2],s[N-1]-s[0]]};const b=v.slice();b[i]=to;const [S1,M1,R1]=st(v),[S2,M2,R2]=st(b);
   return {model:m,questionHtml:'次のデータは、'+n+'人の生徒の'+what+'を調べ、値の小さい順に並べたものである。<br>'+w.join('、')+'（'+u+'）<br>このうち、下線をひいた値は誤りで、正しくは '+to+u+' であることがわかった。正しい値に直したとき、平均値、中央値、範囲のうち、値が変わらないものをすべて答えよ。',
    answer:{value:ans,text:ans},explanationHtml:'合計は '+S1+' から '+S2+' になるので平均値は'+(S1===S2?'変わらない':'変わる')+'。並べ直すと中央値は '+M1+' から '+M2+'、範囲は '+R1+' から '+R2+' になる。答え '+ans}}},
  {id:'xt-prob-bag-two',label:'袋から2個を同時に取り出す',method:'玉に番号をつけて区別し、2個の組をすべて書き出して数える。',year:2024,file:'math_mondai',gen(H){
   const cnt=[[2,2,1],[3,1,1],[2,1,2],[3,2,0],[2,3,0],[1,2,2]][H.R(0,5)];const kind=['same','diff','red'][H.R(0,2)];const m={cnt,kind};const [y,n]=COUNT['xt-prob-bag-two'](m),v=fr(y,n);if(y===0||y===n)return null;
   const C=['赤玉','白玉','青玉'];const what=cnt.map((k,i)=>k?C[i]+k+'個':'').filter(Boolean).join('、');const cond={same:'2個が同じ色である',diff:'2個の色がちがう',red:'少なくとも1個は赤玉である'}[kind];
   return {model:m,questionHtml:'袋の中に、'+what+'が入っている。この袋から同時に2個の玉を取り出すとき、'+cond+'確率を求めよ。ただし、どの玉が取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'玉を区別すると、2個の取り出し方は全部で'+n+'通り。そのうち'+cond+'のは、'+(()=>{const b=[];cnt.forEach((k,ci)=>{for(let i=0;i<k;i++)b.push([ci,C[ci][0]+(k>1?(i+1):'')])});const L=[];for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){const ok=kind==='same'?b[i][0]===b[j][0]:kind==='diff'?b[i][0]!==b[j][0]:(b[i][0]===0||b[j][0]===0);if(ok)L.push('{'+b[i][1]+', '+b[j][1]+'}')}return L.join('、')})()+' の'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-data-median-class',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'度数分布表の中央値の階級と最頻値',method:'累積度数で中央値の位置をさがし、度数がいちばん多い階級の階級値を最頻値とする。',year:2022,file:'02_mondai',gen(H){
   const [what,u,w]=pick2(H,[['通学時間','分',10],['1週間の読書時間','分',30],['ハンドボール投げの記録','m',5]]);const N=[20,24,30,32][H.R(0,3)];
   let c=null;for(let t=0;t<300&&!c;t++){const x=[0,0,0,0,0];for(let i=0;i<N;i++){const r=H.R(0,99);x[r<10?0:r<32?1:r<62?2:r<86?3:4]++}if(x.every(v=>v>0)&&SOLVE['xt-data-median-class']({c:x,w,u})!=='NG')c=x}if(!c)return null;
   const m={c,w,u};const ans=SOLVE['xt-data-median-class'](m);const acc=[];c.reduce((a,b,i)=>(acc[i]=a+b),0);
   const rows=c.map((v,i)=>'<tr><td>'+(i*w)+'以上 '+((i+1)*w)+'未満</td><td>'+v+'</td></tr>').join('');
   return {model:m,questionHtml:'次の表は、ある中学校の'+N+'人の生徒の'+what+'を調べ、度数分布表にまとめたものである。<table><tr><th>階級（'+u+'）</th><th>度数（人）</th></tr>'+rows+'<tr><td>計</td><td>'+N+'</td></tr></table>(1) 中央値がふくまれる階級を答えよ。<br>(2) 最頻値を求めよ。',
    answer:{value:ans,text:ans},explanationHtml:'(1) '+N+'人なので、中央値は小さい方から'+(N/2)+'番目と'+(N/2+1)+'番目の値の平均。累積度数は '+acc.join('、')+' なので、どちらも同じ階級に入る。(2) 度数がいちばん多い階級の階級値が最頻値。答え '+ans}}},
  {id:'xt-prob-dice-max',label:'2つの目の大きい方・小さい方',method:'6×6の表に、大きい方（小さい方）の目を書きこんで数える。',year:2023,file:'math_mondai',gen(H){
   const f=H.R(0,1)?'max':'min',cmp=H.R(0,1)?'eq':'ge',k=H.R(2,5);const m={f,cmp,k};const [y,n]=COUNT['xt-prob-dice-max'](m),v=fr(y,n);if(y===0||y===n)return null;
   const W=f==='max'?'大きい方':'小さい方';
   return {model:m,questionHtml:'大小1つずつのさいころを同時に1回投げる。出た2つの目の数のうち'+W+'の数（2つの目の数が同じときはその数）が '+k+(cmp==='eq'?' になる':' 以上になる')+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:('目の出方は全部で36通り。'+(f==='max'?(cmp==='eq'?'大きい方が '+k+' になるのは、どちらも '+k+' 以下の '+k+' × '+k+' = '+k*k+'（通り）から、どちらも '+(k-1)+' 以下の '+(k-1)+' × '+(k-1)+' = '+(k-1)*(k-1)+'（通り）をひいて、'+k*k+' − '+(k-1)*(k-1)+' = '+(k*k-(k-1)*(k-1))+'（通り）。':'大きい方が '+k+' 以上になるのは、全体から、どちらも '+(k-1)+' 以下の '+(k-1)+' × '+(k-1)+' = '+(k-1)*(k-1)+'（通り）をひいて、36 − '+(k-1)*(k-1)+' = '+(36-(k-1)*(k-1))+'（通り）。'):(cmp==='eq'?'小さい方が '+k+' になるのは、どちらも '+k+' 以上の '+(7-k)+' × '+(7-k)+' = '+(7-k)*(7-k)+'（通り）から、どちらも '+(k+1)+' 以上の '+(6-k)+' × '+(6-k)+' = '+(6-k)*(6-k)+'（通り）をひいて、'+(7-k)*(7-k)+' − '+(6-k)*(6-k)+' = '+((7-k)*(7-k)-(6-k)*(6-k))+'（通り）。':'小さい方が '+k+' 以上になるのは、どちらも '+k+' 以上のときで、'+(7-k)+' × '+(7-k)+' = '+(7-k)*(7-k)+'（通り）。'))+'よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。').replace('どちらも 1 以下の 1 × 1 = 1（通り）','どちらも 1 の1通り').replace('どちらも 6 以上の 1 × 1 = 1（通り）','どちらも 6 の1通り')}}},
  {id:'xt-data-relfreq-compare',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'人数のちがう2つの組を相対度数でくらべる',method:'度数ではなく、全体に対する割合（相対度数）でくらべる。',year:2022,file:'02_mondai',gen(H){for(let tt=0;tt<500;tt++){
   const C=pick2(H,[['通学時間','分',10],['1日の家庭学習の時間','分',20],['ハンドボール投げの記録','m',5]]);const [what,u,w]=C;const N1=[20,25,40][H.R(0,2)];let N2;do{N2=[20,25,40,50][H.R(0,3)]}while(N2===N1);
   const mk=N=>{for(let t=0;t<200;t++){const c=[0,0,0,0,0];for(let i=0;i<N;i++){const r=H.R(0,99);c[r<12?0:r<35?1:r<65?2:r<88?3:4]++}if(c.every(v=>v>0))return c}return null};const c1=mk(N1),c2=mk(N2);if(!c1||!c2)continue;const th=H.R(2,3);
   const s1=c1.slice(th).reduce((a,b)=>a+b,0),s2=c2.slice(th).reduce((a,b)=>a+b,0);const r1=s1/N1,r2=s2/N2;if(Math.abs(r1-r2)<0.04)continue;if((s1>s2)===(r1>r2))continue;
   const m={c1,c2,th};const ans=SOLVE['xt-data-relfreq-compare'](m);const f2=v=>v.toFixed(2);const lo=th*w;
   const rows=[0,1,2,3,4].map(i=>'<tr><td>'+(i*w)+'以上 '+((i+1)*w)+'未満</td><td>'+c1[i]+'</td><td>'+c2[i]+'</td></tr>').join('');
   return {model:m,questionHtml:'次の表は、ある中学校の1組と2組の生徒の'+what+'を調べ、度数分布表にまとめたものである。<table><tr><th>階級（'+u+'）</th><th>1組（人）</th><th>2組（人）</th></tr>'+rows+'<tr><td>計</td><td>'+N1+'</td><td>'+N2+'</td></tr></table>'+what+'が'+lo+u+'以上の生徒の割合が大きいのは、1組と2組のどちらか答えよ。',
    answer:{value:ans,text:ans+'組'},explanationHtml:'人数がちがうので、度数ではなく相対度数でくらべる。'+lo+u+'以上の生徒は、1組が'+s1+'人で '+s1+'÷'+N1+'='+f2(r1)+'、2組が'+s2+'人で '+s2+'÷'+N2+'='+f2(r2)+'。人数だけを見ると'+(s1>s2?'1組':'2組')+'の方が多いが、割合が大きいのは'+ans+'組。答え '+ans+'組'}}return null}},
  {id:'xt-prob-line-up',label:'くじで決める横一列の並び方',method:'並び方をすべて数え、条件に合うものを数える（となり合う2人はひとまとまりと考えてもよい）。',year:2024,file:'math_mondai',gen(H){
   const n=H.R(4,5),kind=['adj','gap1','ends','notend','order'][H.R(0,4)];if(n===5&&kind==='order')return null;const m={n,kind};const [y,N]=COUNT['xt-prob-line-up'](m),v=fr(y,N);if(y===0||y===N)return null;
   const names='ABCDE'.slice(0,n).split('').join('、');const cond={adj:'AとBがとなり合う',gap1:'AとBの間にちょうど1人がいる',ends:'AとBが両はしにいる',notend:'Aがどちらのはしにもいない',order:'左から見て、A、B、Cがこの順に並ぶ（間にほかの人がいてもよい）'}[kind];
   return {model:m,questionHtml:names+'の'+n+'人が、くじで順番を決めて横一列に並ぶ。'+cond+'確率を求めよ。ただし、どの並び方になることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:n+'人の並び方は全部で '+Array.from({length:n},(_,i)=>n-i).join(' × ')+' = '+N+'（通り）。'+(()=>{const F=k=>k<=1?1:k*F(k-1),FS=k=>k<=1?'1':Array.from({length:k},(_,i)=>k-i).join(' × ');let t='',z=0;if(kind==='adj'){t='AとBをひとまとまりと考えると、'+(n-1)+'個の並び方は '+FS(n-1)+' = '+F(n-1)+'（通り）。その中でAとBの順が2通りあるので、'+F(n-1)+' × 2 = ';z=F(n-1)*2}else if(kind==='gap1'){t='AとBの位置の組は左から（1番目、3番目）…のように'+(n-2)+'通りで、AとBの入れかわりが2通り、残りの'+(n-2)+'人の並び方が '+FS(n-2)+' = '+F(n-2)+'（通り）なので、'+(n-2)+' × 2 × '+F(n-2)+' = ';z=(n-2)*2*F(n-2)}else if(kind==='ends'){t='AとBの両はしへの入り方が2通り、残りの'+(n-2)+'人の並び方が '+FS(n-2)+' = '+F(n-2)+'（通り）なので、2 × '+F(n-2)+' = ';z=2*F(n-2)}else if(kind==='notend'){t='Aの位置ははし以外の'+(n-2)+'通りで、残りの'+(n-1)+'人の並び方が '+FS(n-1)+' = '+F(n-1)+'（通り）なので、'+(n-2)+' × '+F(n-1)+' = ';z=(n-2)*F(n-1)}else{t='A、B、Cが入る3つの位置の選び方は'+(N/6)+'通りで、その位置にはA、B、Cの順に入るしかないので、残りの人の並び方とあわせて ';z=N/6}return z===y?'そのうち'+cond+'並び方は、'+t+y+'（通り）。':'そのうち'+cond+'並び方は'+y+'通り。'})()+'よって確率は '+y+'/'+N+' = '+ft(v)+'。'}}},
  {id:'xt-data-remove-outlier',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'大きくはなれた値を除いたときの平均値と中央値の変化',method:'平均値は合計 ÷ 個数で、1つの値が大きくはなれていると大きく変わる。中央値は真ん中の順位の値なので、個数が1つ減ったときは真ん中の位置がずれる分だけ変わる。',year:2023,file:'02_mondai',gen(H){
   const C=[['生徒が1か月に図書室で借りた本の冊数','冊',1,9,3],['生徒が先週1週間に家で学習した時間','時間',3,12,3],['生徒が1分間にできた計算問題の数','問',8,20,2],['生徒の家から最寄りの駅まで歩いてかかる時間','分',3,15,3]][H.R(0,3)];
   const [ctx,u,lo,hi,k]=C;const N=H.R(0,1)?9:10;
   for(let t=0;t<300;t++){const v=[];for(let i=0;i<N-1;i++)v.push(H.R(lo,hi));v.sort((a,b)=>a-b);const X=H.R(hi*k,hi*k+hi);v.push(X);
    const m={v,unit:u};const ans=SOLVE['xt-data-remove-outlier'](m);if(ans==='NG')continue;if(new Set(v).size<N-3)continue;
    const S=v.reduce((a,b)=>a+b,0),w=v.slice(0,N-1),S2=S-X;const n1=N%2?'小さい方から'+((N+1)/2)+'番目の値で '+v[(N-1)/2]+u:'小さい方から'+(N/2)+'番目と'+(N/2+1)+'番目の値の平均で ('+v[N/2-1]+' + '+v[N/2]+') ÷ 2 = '+num((v[N/2-1]+v[N/2])/2)+u;
    const M=N-1;const n2=M%2?'小さい方から'+((M+1)/2)+'番目の値で '+w[(M-1)/2]+u:'小さい方から'+(M/2)+'番目と'+(M/2+1)+'番目の値の平均で ('+w[M/2-1]+' + '+w[M/2]+') ÷ 2 = '+num((w[M/2-1]+w[M/2])/2)+u;
    const med=a=>{const n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2};
    return {model:m,questionHtml:'次のデータは、ある中学校の'+N+'人の'+ctx+'を調べ、値の小さい順に並べたものである。<br>'+v.map(x=>x+u).join('、')+'<br>このデータから、ほかの値から大きくはなれている '+X+u+' を除いた'+(N-1)+'人のデータを考える。除く前とくらべて、平均値と中央値はそれぞれ何'+u+'小さくなるか。',
     answer:{value:ans,text:ans},explanationHtml:'除く前：合計は '+S+u+'、平均値は '+S+' ÷ '+N+' = '+num(S/N)+u+'。中央値は'+n1+'。除いた後：合計は '+S+' − '+X+' = '+S2+u+'、平均値は '+S2+' ÷ '+(N-1)+' = '+num(S2/(N-1))+u+'。中央値は'+n2+'。平均値は '+num(S/N)+' − '+num(S2/(N-1))+' = '+num(S/N-S2/(N-1))+u+'、中央値は '+num(med(v))+' − '+num(med(w))+' = '+num(med(v)-med(w))+u+' 小さくなる。平均値は1つの大きくはなれた値の影響を大きく受けるが、中央値はあまり変わらない。答え '+ans}}
   return null}},
  {id:'xt-data-mean-bounds',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'度数分布表から、もとのデータの平均値がとりうる範囲',method:'どの人の記録も、その階級の最小の値以上、最大の値未満にある。全員が階級の最小の値だったときの平均値と、最大の値だったときの平均値を求め、その間に本当の平均値があると考える。',year:2024,file:'02_mondai',gen(H){
   const [what,u,w,s0]=pick2(H,[['通学時間','分',10,0],['通学時間','分',5,5],['ハンドボール投げの記録','m',4,8],['1週間の読書時間','分',30,0],['50m走の記録','秒',1,6]]);
   for(let t=0;t<300;t++){const N=[20,25,30,40][H.R(0,3)];const x=[0,0,0,0,0];for(let i=0;i<N;i++){const r=H.R(0,99);x[r<12?0:r<36?1:r<66?2:r<88?3:4]++}if(!x.every(v=>v>0))continue;
    const m={c:x,w,u,s0};const ans=SOLVE['xt-data-mean-bounds'](m);if(ans==='NG')continue;
    const L=x.reduce((a,v,i)=>a+(s0+i*w)*v,0),U=x.reduce((a,v,i)=>a+(s0+(i+1)*w)*v,0);const f=v=>String(Math.round(v*10)/10);
    const rows=x.map((v,i)=>'<tr><td>'+(s0+i*w)+'以上 '+(s0+(i+1)*w)+'未満</td><td>'+v+'</td></tr>').join('');
    return {model:m,questionHtml:'次の表は、ある中学校の'+N+'人の生徒の'+what+'を調べ、度数分布表にまとめたものである。<table><tr><th>階級（'+u+'）</th><th>度数（人）</th></tr>'+rows+'<tr><td>計</td><td>'+N+'</td></tr></table>この表だけでは、もとの'+N+'人の記録の平均値はわからない。この'+N+'人の記録の平均値として考えられる値は、何'+u+'以上何'+u+'未満か。',
     answer:{value:ans,text:ans},explanationHtml:'どの人の記録も、その人が入っている階級の最小の値以上、最大の値未満である。全員の記録が、それぞれの階級の最小の値だったとすると、合計は '+x.map((v,i)=>(s0+i*w)+' × '+v).join(' + ')+' = '+L+u+'で、平均値は '+L+' ÷ '+N+' = '+f(L/N)+u+'。本当の合計はこれ以上なので、平均値は '+f(L/N)+u+'以上。また、どの人の記録もそれぞれの階級の最大の値より小さいので、合計は '+x.map((v,i)=>(s0+(i+1)*w)+' × '+v).join(' + ')+' = '+U+u+'より小さく、平均値は '+U+' ÷ '+N+' = '+f(U/N)+u+'未満。（階級値を使って求めた平均値 '+f((L+U)/2/N)+u+' は、この範囲のちょうど真ん中になる）答え '+ans}}
   return null}},
  {id:'xt-data-mode-median',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'1人分の値がわからないデータで、最頻値と中央値が等しくなる値',method:'11人の中央値は小さい方から6番目。aがどこに入るかで中央値が変わるので場合に分け、それぞれで最頻値がただ1つで中央値と等しくなるかを調べる。',year:2025,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['10点満点の小テストの得点','点',0,10],['1か月に図書室で借りた本の冊数','冊',0,8],['1週間に部活動に参加した日数','日',0,7],['1日に家で勉強した時間','時間',0,5]]);
   for(let tries=0;tries<300;tries++){const K=[];for(let i=0;i<10;i++)K.push(H.R(Math.max(lo,1),hi));const m={K,lo,hi};const x=SOLVE['xt-data-mode-median'](m);if(x==null)continue;
    const S=K.slice().sort((a,b)=>a-b);const s5=S[4],s6=S[5];if(s5===s6&&H.R(0,2))continue;
    const cnt={};K.forEach(v=>cnt[v]=(cnt[v]||0)+1);const vals=Object.keys(cnt).map(Number).sort((a,b)=>a-b);
    const shown=K.map(String);const q='次のデータは、ある中学校の生徒11人の'+what+'を調べたものである。ただし、1人分の値は <i>a</i>'+u+'で、<i>a</i> は'+lo+'以上'+hi+'以下の整数である。<br>'+shown.join('、')+'、<i>a</i>（'+u+'）<br>このデータの最頻値がただ1つに決まり、その値が中央値と等しいとき、<i>a</i> の値を求めよ。';
    const info=a=>{const v=[...K,a].sort((p,q)=>p-q);const c={};v.forEach(t=>c[t]=(c[t]||0)+1);const mx=Math.max(...Object.values(c));const modes=Object.keys(c).filter(k=>c[k]===mx).map(Number);return {med:v[5],modes,mx}};
    const cases=s5===s6?[[lo,hi,'<i>a</i> がどの値でも','5番目と6番目がどちらも '+s5+u+' なので、中央値は '+s5+u]]:[[lo,s5,'<i>a</i> ≦ '+s5,'中央値は '+s5+u],[s5,s6,s5+' ≦ <i>a</i> ≦ '+s6,'中央値は <i>a</i>'+u],[s6,hi,'<i>a</i> ≧ '+s6,'中央値は '+s6+u]];
    const caseTxt=cases.map(([l,h,cond,md])=>{const hit=[];for(let a=l;a<=h;a++){const I=info(a);if(I.modes.length===1&&I.modes[0]===I.med)hit.push(a)}return cond+(s5===s6?'、':' のとき、')+md+'。'+(hit.length?'最頻値がこれと等しくなるのは <i>a</i> = '+hit.join('、')+' のとき。':'最頻値がこれと等しくなる <i>a</i> はない。')}).join('<br>');
    const I=info(x);
    const ex='<i>a</i> 以外の10人を小さい順に並べると '+S.join('、')+'（'+u+'）。11人の中央値は小さい方から6番目の値'+(s5===s6?'。':'なので、<i>a</i> がどこに入るかで場合に分ける。')+'<br>また、<i>a</i> 以外の10人の人数は '+vals.map(v=>v+u+'が'+cnt[v]+'人').join('、')+'。<i>a</i> と同じ値の人数が1人ふえる。<br>'+caseTxt+'<br><i>a</i> = '+x+' のとき、'+x+u+'の人数は'+((cnt[x]||0)+1)+'人で、最頻値は '+I.modes[0]+u+'、中央値も '+I.med+u+'。答え <i>a</i> = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:num(x)},explanationHtml:ex}}
   return null}},
  {id:'xt-data-add-one',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'1つ加えたデータと代表値',method:'加えた値を x とし、並べ替えたときの位置や合計から x の式をつくる。',year:2022,file:'02_mondai',gen(H){
   const C=[['7人の生徒が先週、家で読書をした時間','分',20,95],['ある売店で7日間に売れ残ったおにぎりの個数','個',3,30],['7人の生徒が1か月に図書室で借りた本の冊数','冊',1,16],['7人の生徒が1分間にとんだ縄とびの回数','回',60,150],['7人の生徒の家から学校まで歩いてかかる時間','分',4,28]][H.R(0,4)];
   const [ctx,u,lo,hi]=C;const v=[];for(let i=0;i<7;i++)v.push(H.R(lo,hi));v.sort((a,b)=>a-b);if(new Set(v).size<6)return null;
   const mode=H.R(0,1)?'median':'mean';let x,target;
   if(mode==='median'){if(v[4]-v[3]<2)return null;x=H.R(v[3]+1,v[4]-1);target=(v[3]+x)/2;}
   else{const S=v.reduce((a,b)=>a+b,0);const c=[];for(let t=lo;t<=hi;t++)if((S+t)%4===0&&!v.includes(t))c.push(t);if(!c.length)return null;x=c[H.R(0,c.length-1)];target=(S+x)/8;}
   const m={mode,v,target,unit:u};if(SOLVE['xt-data-add-one'](m)!==x)return null;
   const who=/人の生徒/.test(ctx)?'もう1人の生徒':'もう1日';
   return {model:m,questionHtml:'次のデータは、'+ctx+'を調べ、値の小さい順に並べたものである。<br>'+v.map(t=>t+u).join('、')+'<br>このデータに、'+who+'の値 x '+u+'を加えたところ、8個のデータの'+(mode==='median'?'中央値':'平均値')+'が '+num(target)+u+' になった。x の値を求めよ。',
    answer:{value:x,text:'x = '+x},explanationHtml:mode==='median'?'8個のデータの中央値は、小さい順に並べたときの4番目と5番目の値の平均。x が '+v[3]+u+'以下なら中央値は '+v[3]+u+'以下、x が '+v[4]+u+'以上なら中央値は '+num((v[3]+v[4])/2)+u+' になるので、どちらも '+num(target)+u+' にならない。よって x は '+v[3]+' と '+v[4]+' の間にあり、4番目が '+v[3]+'、5番目が x だから ('+v[3]+' + x) ÷ 2 = '+num(target)+'　x = '+x:'8個の合計は '+num(target)+' × 8 = '+(target*8)+'。もとの7個の合計は '+v.reduce((a,b)=>a+b,0)+' なので、x = '+(target*8)+' − '+v.reduce((a,b)=>a+b,0)+' = '+x}}},
  {id:'xt-prob-dice-remainder',label:'さいころの目のわり算の余り',method:'6×6の表に余りを書きこみ、条件に合うますを数える。',year:2023,file:'math_mondai',gen(H){
   const swap=H.R(0,1),r=H.R(0,2);const m={swap,r};const [y,n]=COUNT['xt-prob-dice-remainder'](m),v=fr(y,n);if(y===0||y===n)return null;
   const [P,Q]=swap?['b','a']:['a','b'];
   return {model:m,questionHtml:'大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとするとき、'+P+' を '+Q+' でわったときの余りが '+r+' になる確率を求めよ。'+(r===0?'ただし、わりきれるときの余りは0とする。':'')+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は全部で36通り。'+Q+' の値ごとに '+P+' を '+Q+' でわった余りを調べると、余りが '+r+' になるのは、'+'<br>'+[1,2,3,4,5,6].map(q=>{const ps=[1,2,3,4,5,6].filter(x=>x%q===r);return Q+' = '+q+' のとき '+(ps.length?P+' = '+ps.join('、'):'なし')}).join('<br>')+'<br>合わせて'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},

  {id:'xt-prob-dice-point',label:'さいころの目で決まる点とグラフ',method:'(a, b)を座標平面の点と見て、条件を満たす点を6×6の表で数える。',year:2023,file:'math_mondai',gen(H){
   const kind=['hyp','below','above'][H.R(0,2)];let m;
   if(kind==='hyp')m={kind,k:[4,6,12][H.R(0,2)]};else m={kind,t:H.R(0,2)};
   const [y,n]=COUNT['xt-prob-dice-point'](m),v=fr(y,n);
   const cond=kind==='hyp'?'点Pが関数 y = '+m.k+'/x のグラフ上にある':'点Pが直線 y = 1/2 x'+(m.t?' + '+m.t:'')+' より'+(kind==='below'?'下':'上')+'の部分にある（直線上の点はふくまない）';
   return {model:m,questionHtml:'1から6までの目が出る大小1つずつのさいころを同時に1回投げる。大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとし、座標が(a, b)である点をPとする。'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'(a, b)の組は36通り。'+(kind==='hyp'?'ab = '+m.k+' となる組は '+(()=>{const L=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(a*b===m.k)L.push('('+a+', '+b+')');return L.join('、')})()+' の'+y+'通り。':'b '+(kind==='below'?'＜':'＞')+' 1/2 a'+(m.t?' + '+m.t:'')+' を満たす組を a の値ごとに数えると、'+'<br>'+[1,2,3,4,5,6].map(a=>{const bs=[1,2,3,4,5,6].filter(b=>kind==='below'?b<a/2+m.t:b>a/2+m.t);return 'a = '+a+' のとき '+(bs.length?'b = '+bs.join('、'):'なし')}).join('<br>')+'<br>合わせて'+y+'通り。')+'よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-two-bags',label:'2つの袋のカードでつくる数',method:'袋A・袋Bの組を表にして、すべての組から条件に合うものを数える。',year:2022,file:'02_mondai',gen(H){
   const sets=[[[1,2,3],[1,3,5,7]],[[1,2,3,4],[1,3,7]],[[2,3,4],[1,3,7,9]],[[1,2,4],[2,3,5,9]],[[3,5,7],[1,3,7]]];const kind=['prime','square','div'][H.R(0,2)];const [A,B]=sets[H.R(0,sets.length-1)];const m={kind,A,B};
   const [y,n]=COUNT['xt-prob-two-bags'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='prime'?'袋Aから取り出したカードの数を十の位の数、袋Bから取り出したカードの数を一の位の数として2けたの整数をつくるとき、その整数が素数になる':kind==='square'?'取り出した2枚のカードに書かれた数の積が、ある自然数の2乗になる':'袋Aから取り出したカードの数が、袋Bから取り出したカードの数でわり切れる';
   return {model:m,questionHtml:'袋Aには '+A.join('、')+' の数が1つずつ書かれた'+A.length+'枚のカードが、袋Bには '+B.join('、')+' の数が1つずつ書かれた'+B.length+'枚のカードが入っている。袋A、袋Bからそれぞれ1枚ずつカードを取り出す。'+cond+'確率を求めよ。ただし、それぞれの袋から、どのカードが取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'取り出し方は '+A.length+' × '+B.length+' = '+n+'通り。条件に合う組を（袋Aの数, 袋Bの数）で表すと、'+(()=>{const L=[];for(const a of A)for(const b of B){const q=10*a+b;if(kind==='prime'?q>1&&[...Array(q).keys()].slice(2).every(d=>q%d):kind==='square'?Number.isInteger(Math.sqrt(a*b)):a%b===0)L.push('('+a+', '+b+')'+(kind==='prime'?'→'+q:kind==='square'?'→'+a*b:''))}return L.join('、')})()+' の'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-coins-sum',label:'3枚の硬貨の表の金額',method:'3枚の表裏の出方8通りを樹形図でかき、表の硬貨の金額の合計を調べる。',year:2023,file:'math_mondai',gen(H){
   const coins=[[10,50,100],[1,5,10],[5,10,50],[10,100,500]][H.R(0,3)];const tot=coins.reduce((s,c)=>s+c,0);const ge=H.R(0,1);const cand=[];for(let s=1;s<7;s++){let t=0;coins.forEach((c,i)=>{if(s>>i&1)t+=c});cand.push(t)}const t=cand[H.R(0,cand.length-1)];const m={coins,ge,t};
   const [y,n]=COUNT['xt-prob-coins-sum'](m),v=fr(y,n);if(y===0||y===n)return null;
   return {model:m,questionHtml:coins.map(c=>c+'円').join('、')+'の硬貨が1枚ずつある。この3枚を同時に1回投げるとき、表が出た硬貨の金額の合計が'+t+'円'+(ge?'以上':'以下')+'になる確率を求めよ。ただし、どの硬貨も表と裏のどちらが出ることも同様に確からしいものとし、表が1枚も出ないときの合計は0円とする。',
    answer:{value:v,text:ft(v)},explanationHtml:'表裏の出方は 2 × 2 × 2 = 8（通り）。樹形図をかいて表の硬貨の金額の合計を調べると、小さい順に '+(()=>{const L=[];for(let s=0;s<8;s++){let u=0;coins.forEach((c,i)=>{if(s>>i&1)u+=c});L.push(u)}return L.sort((a,b)=>a-b).join('、')})()+'（円）で、'+t+'円'+(ge?'以上':'以下')+'になるのは'+y+'通り。よって確率は '+y+'/8'+(v[1]===8?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-hexagon-walk',label:'正六角形の頂点を進むコマ',method:'進む数を6でわった余りで、止まる頂点を決めて数える。',year:2022,file:'02_mondai',gen(H){
   const mode=H.R(0,1)?'sum':'prod',target=H.R(0,5);const m={mode,target};const [y,n]=COUNT['xt-prob-hexagon-walk'](m),v=fr(y,n);if(y===0)return null;const V='ABCDEF';
   return {model:m,questionHtml:'正六角形ABCDEFの頂点Aにコマを置く。大小1つずつのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。コマを頂点Aから、A→B→C→D→E→F→A→…の向きに、'+(mode==='sum'?'a + b':'a × b')+' の値と同じ数だけ頂点を1つずつ移動させるとき、コマが頂点'+V[target]+'に止まる確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'6つ進むと頂点Aにもどるので、'+(mode==='sum'?'a + b':'ab')+'を6でわった余りが'+target+'のとき頂点'+V[target]+'に止まる。'+'a の値ごとに調べると、<br>'+[1,2,3,4,5,6].map(a=>{const bs=[1,2,3,4,5,6].filter(b=>(mode==='sum'?a+b:a*b)%6===target);return 'a = '+a+' のとき '+(bs.length?'b = '+bs.join('、')+' の'+bs.length+'通り':'0通り')}).join('<br>')+'<br>合わせて'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-cards-sum-rest',label:'取り出した2枚の和と残りの和',method:'5枚から2枚を取り出す10通りを書き出し、取り出した2枚の和と残り3枚の和をくらべる。',year:2024,file:'math_mondai',gen(H){
   const sets=[[1,2,3,4,5],[1,2,4,6,7],[1,3,4,5,9],[2,3,5,6,8],[1,2,3,6,9],[1,4,5,7,8]];const c=sets[H.R(0,sets.length-1)];const kind=['gt','ge'][H.R(0,1)];const m={c,kind};
   const [y,n]=COUNT['xt-prob-cards-sum-rest'](m),v=fr(y,n);if(y===0||y===n)return null;const T=c.reduce((a,b)=>a+b,0);
   return {model:m,questionHtml:c.join('、')+' の数が1つずつ書かれた5枚のカードが入っている袋から、同時に2枚のカードを取り出す。取り出した2枚のカードに書かれた数の和が、袋に残った3枚のカードに書かれた数の和'+(kind==='gt'?'より大きくなる':'以上になる')+'確率を求めよ。ただし、どのカードが取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'取り出し方は10通り。5枚の数の和は'+T+'なので、取り出した2枚の和が'+T+'の半分の'+(T/2)+(kind==='gt'?'より大きい':'以上の')+'ときを書き出すと、'+(()=>{const L=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const u=c[i]+c[j];if(kind==='gt'?u>T/2:u>=T/2)L.push('{'+c[i]+', '+c[j]+'}')}return L.join('、')})()+' の'+y+'通り。よって確率は '+y+'/10'+(v[1]===10?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-balls-row',label:'玉を1列に並べたときの色の並び',method:'玉に番号をつけて区別し、並べ方をすべて数える（色だけの並びで数えるときは、どの並びも同様に確からしいことを確かめる）。',year:2025,file:'math_mondai',gen(H){
   const [r,w]=[[2,2],[2,3],[3,2],[3,3],[1,3],[3,1]][H.R(0,5)];const kind=['noadj','ends','second'][H.R(0,2)];const m={r,w,kind};
   const [y,n]=COUNT['xt-prob-balls-row'](m),v=fr(y,n);if(y===0||y===n)return null;const N=r+w;
   const cond=kind==='noadj'?'同じ色の玉がとなり合わない':kind==='ends'?'左はしと右はしの玉が同じ色になる':'左から2番目の玉が赤玉になる';
   const pat=[];(function rec(a,rr,ww){if(a.length===N){pat.push(a);return}if(rr)rec(a+'赤',rr-1,ww);if(ww)rec(a+'白',rr,ww-1)})('',r,w);
   const ok=pat.filter(p=>kind==='noadj'?[...p].every((x,i)=>i===0||x!==p[i-1]):kind==='ends'?p[0]===p[N-1]:p[1]==='赤');
   return {model:m,questionHtml:'袋の中に赤玉が'+r+'個、白玉が'+w+'個入っている。この袋から玉を1個ずつ取り出し、取り出した順に左から1列に並べていく。袋の中の玉をすべて並べたとき、'+cond+'確率を求めよ。ただし、どの玉が取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'色だけを見た並び方は全部で'+pat.length+'通りあり、どの並び方も同じ確からしさで起こる。そのうち'+cond+'のは '+ok.join('、')+' の'+ok.length+'通り。よって確率は '+ok.length+'/'+pat.length+(fr(ok.length,pat.length)[1]===pat.length?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-cards-swap',label:'2人が1枚ずつカードを交換する',method:'Aが出すカード3通りとBが出すカード3通りの9通りについて、交換後の和を調べる。',year:2024,file:'math_mondai',gen(H){
   const sets=[[[1,4,6],[2,3,5]],[[2,5,8],[3,4,7]],[[1,6,7],[2,4,9]],[[3,5,6],[1,7,8]],[[1,2,9],[3,4,6]],[[2,6,7],[1,5,9]],[[1,5,8],[2,6,7]],[[2,3,9],[4,5,6]],[[1,3,8],[2,5,6]],[[4,5,9],[2,7,8]]];const [A,B]=sets[H.R(0,sets.length-1)];const kind=['gt','eq'][H.R(0,1)];const m={A,B,kind};
   const [y,n]=COUNT['xt-prob-cards-swap'](m),v=fr(y,n);if(y===0||y===n)return null;const sa=A.reduce((a,b)=>a+b,0),sb=B.reduce((a,b)=>a+b,0);
   return {model:m,questionHtml:'Aさんは '+A.join('、')+' の数が1つずつ書かれた3枚のカードを、Bさんは '+B.join('、')+' の数が1つずつ書かれた3枚のカードを持っている。2人はそれぞれ自分のカードの中から1枚を選んで相手にわたし、カードを1枚ずつ交換する。交換したあと、Aさんの持っている3枚のカードに書かれた数の和が、Bさんの持っている3枚のカードに書かれた数の和'+(kind==='gt'?'より大きくなる':'と等しくなる')+'確率を求めよ。ただし、2人とも、どのカードを選ぶことも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'交換の仕方は 3 × 3 = 9通り。はじめの和はAさん'+sa+'、Bさん'+sb+'。Aさんが a のカードを、Bさんが b のカードをわたすと、Aさんの和は '+sa+' − a + b、Bさんの和は '+sb+' + a − b になる。'+(kind==='gt'?'Aさんの和の方が大きくなる':'2人の和が等しくなる')+'組を（Aさんがわたす数, Bさんがわたす数）で表すと、'+(()=>{const L=[];for(const a of A)for(const b of B){const x=sa-a+b,z=sb+a-b;if(kind==='gt'?x>z:x===z)L.push('('+a+', '+b+')')}return L.join('、')})()+' の'+y+'通り。よって確率は '+y+'/9'+(v[1]===9?'':' = '+ft(v))+'。'}}},
  {id:'xt-data-iqr-max',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'範囲と四分位範囲の関係から最大の値を求める',method:'わからない値が最大であることから並び順を決め、x をふくまない四分位数を先に求める。',year:2024,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['1か月に図書室で借りた本の冊数','冊',0,14],['小テスト（30点満点）の得点','点',4,26],['1週間に家で勉強した時間','時間',2,15],['ハンドボール投げの記録','m',10,28]]);
   for(let t=0;t<200;t++){const v=[];for(let i=0;i<8;i++)v.push(H.R(lo,hi));const s=v.slice().sort((a,b)=>a-b);const q1=(s[1]+s[2])/2,q3=(s[6]+s[7])/2,iqr=q3-q1;if(iqr<=0)continue;const k=H.R(2,3);const x=s[0]+k*iqr;if(!Number.isInteger(x)||x<s[7]+1||x>hi*2)continue;
    const m={vals:v,k};if(SOLVE['xt-data-iqr-max'](m)!==x)continue;const pos=H.R(0,8);const shown=v.map(String);shown.splice(pos,0,'<i>x</i>');
    const q='次のデータは、ある中学校の生徒9人の'+what+'を調べたものである。<br>'+shown.join('、')+'（'+u+'）<br><i>x</i> はこのデータの中で最も大きい値で、このデータの範囲は四分位範囲の'+k+'倍であった。<i>x</i> の値を求めよ。';
    const ex='<i>x</i> が最も大きいので、小さい順に並べると '+s.join('、')+'、<i>x</i> となる。<br>第1四分位数は小さい方の4つ（'+s.slice(0,4).join('、')+'）の中央値で ('+s[1]+' + '+s[2]+') ÷ 2 = '+num(q1)+'、第3四分位数は大きい方の4つ（'+s.slice(5,8).join('、')+'、<i>x</i>）の中央値で ('+s[6]+' + '+s[7]+') ÷ 2 = '+num(q3)+'。<br>四分位範囲は '+num(q3)+' − '+num(q1)+' = '+num(iqr)+'、範囲は '+(s[0]===0?'<i>x</i> − 0 = <i>x</i> なので、<i>x</i> = '+num(iqr)+' × '+k+' = '+x:'<i>x</i> − '+s[0]+' なので、<i>x</i> − '+s[0]+' = '+num(iqr)+' × '+k+'<br><i>x</i> = '+s[0]+' + '+num(k*iqr)+' = '+x);
    return {model:m,questionHtml:q,answer:{value:x,text:num(x)+u},explanationHtml:ex}}return null}},
  {id:'xt-data-max-min-mean',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'平均値と範囲から最小の値を求める',method:'平均値 × 人数で合計を出し、最大の値を除いた合計との差から最大の値を求め、範囲から最小の値を求める。',year:2023,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['数学の小テスト（20点満点）の得点','点',2,20],['1分間に上体起こしをした回数','回',10,35],['1週間に読んだ本のページ数','ページ',20,120],['ソフトボール投げの記録','m',12,40]]);
   for(let t=0;t<400;t++){const n=H.R(5,6);const v=[];for(let i=0;i<n;i++)v.push(H.R(lo,hi));v.sort((a,b)=>a-b);if(v[n-1]===v[n-2]||v[0]===v[1])continue;const sum=v.reduce((a,b)=>a+b,0);if(sum%n)continue;const mean=sum/n,rest=sum-v[n-1];if(rest%(n-1))continue;const m2=rest/(n-1),R=v[n-1]-v[0];if(R<3)continue;
    const m={n,mean,R,m2};const ans=SOLVE['xt-data-max-min-mean'](m);if(ans!==v[0])continue;const mx=n*mean-(n-1)*m2;
    const q=n+'人の生徒の'+what+'を調べた。'+n+'人の平均値は '+num(mean)+u+'、範囲は '+R+u+'であった。また、記録が最も大きい1人を除いた'+(n-1)+'人の平均値は '+num(m2)+u+'であった。記録が最も小さい生徒の記録を求めよ。ただし、記録が最も大きい生徒と最も小さい生徒は、それぞれ1人ずつとする。';
    const ex=n+'人の合計は '+num(mean)+' × '+n+' = '+sum+'、最も大きい1人を除いた'+(n-1)+'人の合計は '+num(m2)+' × '+(n-1)+' = '+rest+'。<br>最も大きい記録は '+sum+' − '+rest+' = '+mx+'。範囲が '+R+' なので、最も小さい記録は '+mx+' − '+R+' = '+ans;
    return {model:m,questionHtml:q,answer:{value:ans,text:num(ans)+u},explanationHtml:ex}}return null}},
  {id:'xt-prob-dice-clock',label:'時計の文字盤の2点と中心でできる角',method:'2つの目で決まる文字盤の位置の差から角の大きさを求め、36通りを表で数える。',year:2025,file:'math_mondai',gen(H){
   const kind=['eq90','ge90','le60'][H.R(0,2)],bm=['p6','x2'][H.R(0,1)];const m={kind,bm};const [y,n]=COUNT['xt-prob-dice-clock'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='eq90'?'∠AOB = 90°':kind==='ge90'?'∠AOB が 90° 以上':'∠AOB が 60° 以下';const Bt=bm==='p6'?'(b + 6) 時':'2b 時';
   return {model:m,questionHtml:'時計の文字盤の中心をOとする。大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。文字盤の a 時の目もりの位置を点A、'+Bt+'の目もりの位置を点Bとするとき、'+cond+'になる確率を求めよ。なお、∠AOB は 180° 以下の角とし、点Aと点Bが重なるときは条件に合わないものとする。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'となり合う時の目もりの間の角は 360° ÷ 12 = 30°。Aは a 時、Bは '+Bt+'の位置にあり、2点の間の目もりの数を k（6以下）とすると ∠AOB = 30° × k。'+(kind==='eq90'?'k = 3':kind==='ge90'?'k が 3 以上':'k が 1 以上 2 以下')+'になる組を、36通りの表で数えると'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-quadrant',label:'さいころの目から決まる点がどの部分にあるか',method:'点の座標を (a − p, b − q) と表し、x 座標・y 座標の符号で場合を分けて36通りを数える。',year:2025,file:'math_mondai',gen(H){
   const p=H.R(2,4),q=H.R(2,4),kind=['q1','q2or4','axis'][H.R(0,2)];const m={p,q,kind};const [y,n]=COUNT['xt-prob-dice-quadrant'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='q1'?'点Pの x 座標も y 座標も正の数になる':kind==='q2or4'?'点Pの x 座標と y 座標の符号が異なる（一方が正の数で、もう一方が負の数）':'点Pが x 軸上または y 軸上にある';
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。座標が (a − '+p+', b − '+q+') である点をPとするとき、'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'x 座標 a − '+p+' は、a が '+p+' より大きいと正、'+p+' のとき0、小さいと負。y 座標 b − '+q+' も同じように b と '+q+' の大小で決まる。'+(kind==='q1'?'a ＞ '+p+'（'+(6-p)+'通り）かつ b ＞ '+q+'（'+(6-q)+'通り）なので '+(6-p)+' × '+(6-q)+' = '+y+'通り。':kind==='q2or4'?'(a ＞ '+p+' かつ b ＜ '+q+') が '+(6-p)+' × '+(q-1)+' = '+((6-p)*(q-1))+'通り、(a ＜ '+p+' かつ b ＞ '+q+') が '+(p-1)+' × '+(6-q)+' = '+((p-1)*(6-q))+'通りで、合わせて'+y+'通り。':'a = '+p+' のときが6通り、b = '+q+' のときが6通りで、両方が重なる1通りを除いて '+y+'通り。')+'よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-arith',label:'3つの数が等しい間かくで並ぶ確率',method:'3つの数を小さい順に並べ、真ん中の数が両はしの数の平均になる組を数える。',year:2024,file:'math_mondai',gen(H){
   const c=H.R(1,6),kind=['arith','mid'][H.R(0,1)];const m={c,kind};const [y,n]=COUNT['xt-prob-dice-arith'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='arith'?'3つの数 a、b、'+c+' を小さい順に並べると、となり合う2つの数の差がどちらも同じ（0もふくむ）になる':c+' が3つの数 a、b、'+c+' の平均値に等しくなる';
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。'+cond+'確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:(kind==='arith'?'3つの数が等しい間かくで並ぶのは、どれか1つが残りの2つの数の平均になるときである。':c+' が平均値になるのは、a + b + '+c+' = '+c+' × 3、つまり a + b = '+(2*c)+' のときである。')+'a の値ごとに条件に合う b を調べると、<br>'+[1,2,3,4,5,6].map(a=>{const bs=[1,2,3,4,5,6].filter(b=>{if(kind==='mid')return a+b===2*c;const t=[a,b,c].sort((p,q)=>p-q);return t[1]-t[0]===t[2]-t[1]});return 'a = '+a+' のとき '+(bs.length?'b = '+bs.join('、')+' の'+bs.length+'通り':'0通り')}).join('<br>')+'<br>合わせて'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-board',label:'番号のついたマスとさいころの目',method:'マスの位置を行と列で表し、2つのマスの位置の関係ごとに36通りを数える。',year:2025,file:'math_mondai',gen(H){
   const kind=['adj','col','diag'][H.R(0,2)],w=[3,2][H.R(0,1)];const m={kind,w};const [y,n]=COUNT['xt-prob-dice-board'](m),v=fr(y,n);if(y===0)return null;
   const cond=kind==='adj'?'2つのマスが辺を共有してとなり合う':kind==='col'?'2つのマスが同じ列（縦にならぶ位置）にある':'2つのマスが頂点だけを共有する（ななめにとなり合う）';
   const rows=w===3?'上の段に左から 1、2、3、下の段に左から 4、5、6':'上の段に左から 1、2、中の段に左から 3、4、下の段に左から 5、6';
   const P=k=>[Math.floor((k-1)/w),(k-1)%w],pairs=[];for(let a=1;a<=6;a++)for(let b=a+1;b<=6;b++){const [r1,c1]=P(a),[r2,c2]=P(b),dr=Math.abs(r1-r2),dc=Math.abs(c1-c2);if(kind==='adj'?dr+dc===1:kind==='col'?dc===0:dr===1&&dc===1)pairs.push('{'+a+'、'+b+'}')}
   return {model:m,questionHtml:'次のような、1から6までの番号を1つずつ書いた6つのマスがあり、'+rows+' が並んでいる。大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数と同じ番号のマスと、小さいさいころの出た目の数と同じ番号のマスを選ぶ。'+cond+'確率を求めよ。なお、2つのさいころの目が同じときは、条件に合わないものとする。'+DICE+'<div style="display:grid;width:'+(7*w)+'mm;grid-template-columns:repeat('+w+',7mm);border-left:1px solid #000;border-top:1px solid #000;margin-top:2mm">'+[1,2,3,4,5,6].map(k=>'<span style="border-right:1px solid #000;border-bottom:1px solid #000;height:7mm;line-height:7mm;text-align:center">'+k+'</span>').join('')+'</div>',
    answer:{value:v,text:ft(v)},explanationHtml:'目の出方は36通り。条件に合うマスの組は '+pairs.join('、')+' の'+pairs.length+'組で、大小の入れかえを考えて '+pairs.length+' × 2 = '+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-data-sample-total',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'標本の平均値から全体の量を推定する',method:'無作為に取り出した標本の平均値を、全体の1個あたりの量と考えて、全体の個数にかける。',year:2024,file:'math_mondai',gen(H){
   const [what,unit,big,lo,hi,u2,k]=pick2(H,[['ある畑でとれたたまねぎ','g','kg',150,260,'kg',1000],['ある工場で作ったクッキー','g','kg',8,16,'kg',1000],['ある果樹園でとれたりんご','g','kg',240,340,'kg',1000],['ある養鶏場で集めたたまご','g','kg',52,68,'kg',1000]]);
   for(let t=0;t<300;t++){const n=pick2(H,[5,8,10]),N=pick2(H,[1500,2000,3000,4000,5000,6000,8000]);const v=[];for(let i=0;i<n;i++)v.push(H.R(lo,hi));const sum=v.reduce((a,b)=>a+b,0);if(sum%n)continue;const mean=sum/n;const tot=mean*N/k;if(!Number.isInteger(tot))continue;
    const m={v,N,k};if(SOLVE['xt-data-sample-total'](m)!==tot)continue;
    const q=what+'が全部で'+N.toLocaleString('en-US')+'個ある。この中から'+n+'個を無作為に取り出して、1個ずつ重さを量ったところ、次のようになった。<br>'+v.join('、')+'（'+unit+'）<br>'+N.toLocaleString('en-US')+'個全部の重さは、およそ何'+u2+'と考えられるか。';
    const ex='取り出した'+n+'個の重さの合計は '+sum+unit+'で、平均値は '+sum+' ÷ '+n+' = '+num(mean)+'（'+unit+'）。全体でも1個あたりおよそ'+num(mean)+unit+'と考えられるので、'+num(mean)+' × '+N+' = '+(mean*N)+'（'+unit+'）。'+u2+'で表すと '+(mean*N)+' ÷ '+k+' = '+tot;
    return {model:m,questionHtml:q,answer:{value:tot,text:'およそ'+num(tot)+u2},explanationHtml:ex}}return null}},
  {id:'xt-data-ge-percent',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'度数分布表から、ある値以上の人数の割合を求める',method:'その値以上の階級の度数をたし、度数の合計でわって百分率にする。',year:2023,file:'math_mondai',gen(H){
   const [what,u,st,w]=pick2(H,[['ハンドボール投げの記録','m',10,5],['1日の家庭学習の時間','分',0,20],['通学時間','分',0,10],['50m走の記録','秒',7,0.5]]);
   for(let t=0;t<400;t++){const N=pick2(H,[20,25,40,50]),c=[];let rest=N;for(let i=0;i<4;i++){const x=H.R(1,Math.max(1,Math.floor(rest/2)));c.push(x);rest-=x}if(rest<1)continue;c.push(rest);const k=H.R(2,4);const ge=c.slice(k).reduce((a,b)=>a+b,0);const pct=ge*100/N;if(!Number.isInteger(pct)||pct===0)continue;
    const m={c,k};if(SOLVE['xt-data-ge-percent'](m)!==pct)continue;const f=v=>Number.isInteger(v)?String(v):v.toFixed(1);
    const rows=c.map((x,i)=>f(st+w*i)+'以上 '+f(st+w*(i+1))+'未満：'+x+'人').join('<br>');
    const q='次は、ある学年の生徒'+N+'人の'+what+'（'+u+'）を度数分布表にまとめたものである。<br>'+rows+'<br>記録が'+f(st+w*k)+u+'以上の生徒は、全体の何%か。';
    const ex=f(st+w*k)+u+'以上の階級の度数は '+(c.length-k>1?c.slice(k).join(' + ')+' = ':'')+ge+'（人）。全体は'+N+'人なので、'+ge+' ÷ '+N+' × 100 = '+pct;
    return {model:m,questionHtml:q,answer:{value:pct,text:pct+'%'},explanationHtml:ex}}return null}},
  {id:'xt-prob-sticks-triangle',label:'棒を3本選んで三角形をつくる',method:'5本から3本を選ぶ10通りを書き出し、いちばん長い辺が残りの2辺の和より短いかどうかで調べる。',year:2025,file:'math_mondai',gen(H){
   const sets=[[2,3,4,5,7],[1,2,3,4,5],[2,3,5,6,8],[3,4,5,7,9],[1,3,4,6,7],[2,4,5,6,9],[3,4,6,8,10]];const c=sets[H.R(0,sets.length-1)];const kind=['tri','right'][H.R(0,1)];const m={c,kind};
   const [y,n]=COUNT['xt-prob-sticks-triangle'](m),v=fr(y,n);if(y===0||y===n)return null;
   const ok=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++){const [a,b,d]=[c[i],c[j],c[k]];if(kind==='tri'?a+b>d:a*a+b*b===d*d)ok.push('{'+a+'、'+b+'、'+d+'}')}
   return {model:m,questionHtml:'長さが '+c.join('cm、')+'cm の5本の棒が箱に入っている。この箱から同時に3本の棒を取り出すとき、取り出した3本の棒で'+(kind==='tri'?'三角形をつくることができる':'直角三角形をつくることができる')+'確率を求めよ。ただし、どの棒が取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'3本の取り出し方は10通り。'+(kind==='tri'?'三角形ができるのは、いちばん長い棒が残りの2本の長さの和より短いときで、':'直角三角形ができるのは、いちばん長い棒の長さの2乗が残りの2本の長さの2乗の和に等しいときで、')+ok.join('、')+' の'+y+'通り。よって確率は '+y+'/10'+(v[1]===10?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-bracket',label:'くじで決めるトーナメントの組み合わせ',method:'自分の位置を1つ決め、残りの人がどの位置に入るかを数える（同じ1回戦の相手の位置は1つだけ）。',year:2025,file:'math_mondai',gen(H){
   const n=[4,6,8][H.R(0,2)],kind=['meet','notmeet'][H.R(0,1)];if(n===6&&kind==='notmeet')return null;const m={n,kind};const [y,N]=COUNT['xt-prob-bracket'](m),v=fr(y,N);
   const names='ABCDEFGH'.slice(0,n).split('').join('、');const pairs=n/2;
   return {model:m,questionHtml:names+' の'+n+'人が、1回戦は2人ずつの'+pairs+'試合を行うトーナメントで試合をする。1回戦の組み合わせは、'+n+'人がくじで'+n+'つの位置（1番から'+n+'番）に入って決め、1番と2番、3番と4番、…が1回戦で対戦する。AさんとBさんが1回戦で'+(kind==='meet'?'対戦する':'対戦しない')+'確率を求めよ。ただし、どの入り方も同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'Aさんがどの位置に入っても、残りの'+(n-1)+'つの位置のうち、Aさんと1回戦で対戦する位置は1つだけである。Bさんはこの'+(n-1)+'つの位置のどれにも同じように入るので、対戦する確率は 1/'+(n-1)+(kind==='meet'?'':'、対戦しない確率は 1 − 1/'+(n-1)+' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-line-pass',label:'さいころの目を係数とする直線が点を通る',method:'直線の式に点の座標を代入して a と b の関係式をつくり、36通りから当てはまる組を数える。',year:2024,file:'math_mondai',gen(H){
   const px=H.R(1,3),py=H.R(px+2,4*px+6),form=['ab','ba'][H.R(0,1)];const m={px,py,form};const [y,n]=COUNT['xt-prob-dice-line-pass'](m),v=fr(y,n);if(y===0||y===n)return null;
   const eq=form==='ab'?'y = ax + b':'y = bx − a';const rel=form==='ab'?py+' = '+(px===1?'':px)+'a + b':py+' = '+(px===1?'':px)+'b − a';
   const hits=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){if(form==='ab'?px*a+b===py:px*b-a===py)hits.push('('+a+', '+b+')')}
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。直線 '+eq+' が点 ('+px+', '+py+') を通る確率を求めよ。'+DICE,
    answer:{value:v,text:ft(v)},explanationHtml:'点 ('+px+', '+py+') を通るので、'+eq+' に x = '+px+'、y = '+py+' を代入して '+rel+'。これを満たす (a, b) は '+hits.join('、')+' の'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-coins-draw',label:'袋の中の硬貨を2枚取り出したときの金額',method:'硬貨を1枚ずつ区別して、2枚の取り出し方をすべて書き出し、合計金額を調べる。',year:2025,file:'math_mondai',gen(H){
   const sets=[[100,100,50,10],[100,50,50,10],[500,100,100,50],[100,50,10,10],[50,50,10,5],[100,100,10,10,50]];const c=sets[H.R(0,sets.length-1)];const sums=[];for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++)sums.push(c[i]+c[j]);
   const cand=[...new Set(sums)].sort((a,b)=>a-b);const k=cand[H.R(1,cand.length-1)];const kind=['ge','eq'][H.R(0,1)];const m={c,k,kind};const [y,n]=COUNT['xt-prob-coins-draw'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cnt={};c.forEach(x=>cnt[x]=(cnt[x]||0)+1);const desc=Object.keys(cnt).sort((a,b)=>b-a).map(x=>x+'円硬貨が'+cnt[x]+'枚').join('、');
   return {model:m,questionHtml:'袋の中に、'+desc+'の、合わせて'+c.length+'枚の硬貨が入っている。この袋から同時に2枚の硬貨を取り出すとき、取り出した2枚の金額の合計が '+k+'円'+(kind==='ge'?'以上':'')+'になる確率を求めよ。ただし、どの硬貨が取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'同じ金額の硬貨も区別して考えると、2枚の取り出し方は'+n+'通り。それぞれの合計金額は '+sums.join('、')+'（円）で、'+k+'円'+(kind==='ge'?'以上':'')+'になるのは'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-color-die',label:'面に色をぬったさいころを2回投げる',method:'6つの面を区別して36通りで考え、色ごとの面の数をかけ合わせて数える。',year:2024,file:'math_mondai',gen(H){
   const a=H.R(1,4),b=H.R(1,5-a),c=6-a-b,kind=['same','red','diff'][H.R(0,2)];const m={a,b,c,kind};const [y,n]=COUNT['xt-prob-color-die'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='same'?'1回目と2回目に出た面の色が同じになる':kind==='red'?'少なくとも1回は赤い面が出る':'1回目と2回目に出た面の色がちがう';
   const same=a*a+b*b+c*c;
   const ex=kind==='same'?'6つの面を区別すると、出方は全部で 6 × 6 = 36（通り）。2回とも赤は '+a+' × '+a+' = '+a*a+'（通り）、2回とも青は '+b+' × '+b+' = '+b*b+'（通り）、2回とも白は '+c+' × '+c+' = '+c*c+'（通り）で、合わせて'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'
    :kind==='red'?'6つの面を区別すると、出方は全部で 6 × 6 = 36（通り）。2回とも赤以外の面が出るのは '+(6-a)+' × '+(6-a)+' = '+(6-a)*(6-a)+'（通り）なので、少なくとも1回は赤い面が出るのは 36 − '+(6-a)*(6-a)+' = '+y+'（通り）。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。'
    :'6つの面を区別すると、出方は全部で 6 × 6 = 36（通り）。色が同じになるのは '+a*a+' + '+b*b+' + '+c*c+' = '+same+'（通り）なので、色がちがうのは 36 − '+same+' = '+y+'（通り）。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'立方体のさいころの6つの面のうち、'+a+'つの面を赤、'+b+'つの面を青、残りの'+c+'つの面を白にぬった。このさいころを2回投げるとき、'+cond+'確率を求めよ。ただし、どの面が出ることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-signed-cards',label:'負の数をふくむカードを2枚取り出す',method:'2枚の組をすべて書き出し、符号に注意して積や和を調べる。',year:2025,file:'math_mondai',gen(H){
   const sets=[[-3,-2,-1,1,2],[-2,-1,0,1,2],[-3,-1,0,2,4],[-4,-2,-1,1,3,5],[-2,-1,0,1,3],[-3,-2,1,2,3]];const c=sets[H.R(0,sets.length-1)];const kind=['neg','pos','sumpos','sum0'][H.R(0,3)];const m={c,kind};const [y,n]=COUNT['xt-prob-signed-cards'](m),v=fr(y,n);if(y===0||y===n)return null;
   const sg=x=>x<0?'−'+(-x):String(x);const ps=[];for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++)ps.push([c[i],c[j]]);
   const ok=ps.filter(p=>kind==='neg'?p[0]*p[1]<0:kind==='pos'?p[0]*p[1]>0:kind==='sumpos'?p[0]+p[1]>0:p[0]+p[1]===0);
   const cond=kind==='neg'?'2枚のカードに書かれた数の積が負の数になる':kind==='pos'?'2枚のカードに書かれた数の積が正の数になる':kind==='sumpos'?'2枚のカードに書かれた数の和が正の数になる':'2枚のカードに書かれた数の和が 0 になる';
   const pr=p=>sg(p[0])+' と '+sg(p[1]);
   return {model:m,questionHtml:c.map(sg).join('、')+' の数を1つずつ書いた'+c.length+'枚のカードがある。このカードをよくきって、同時に2枚取り出すとき、'+cond+'確率を求めよ。ただし、どのカードが取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'2枚の取り出し方は全部で'+n+'通り。このうち条件にあてはまるのは '+ok.map(pr).join('、')+' の'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-data-group-size',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'2つの組を合わせた平均値から、一方の組の人数を求める',method:'合計どうしの関係（平均値 × 人数）で方程式をつくる。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<500;t++){const n1=H.R(10,30),a=H.R(55,85),b=H.R(50,85),cc=H.R(50,85);if(!(Math.min(a,b)<cc&&cc<Math.max(a,b)))continue;const num0=n1*(a-cc),den=cc-b;if(num0%den)continue;const x=num0/den;if(x<5||x>40||x===n1)continue;
    const m={n1,a,b,c:cc};if(SOLVE['xt-data-group-size'](m)!==x)continue;
    const q='ある中学校のA組とB組で同じテストを行った。A組'+n1+'人の得点の平均値は'+a+'点、B組の得点の平均値は'+b+'点で、A組とB組を合わせた全員の得点の平均値は'+cc+'点だった。B組の人数は何人か。';
    const ex='B組の人数を x 人とする。得点の合計について、'+a+' × '+n1+' + '+b+'x = '+cc+'('+n1+' + x)。'+(a*n1)+' + '+b+'x = '+(cc*n1)+' + '+cc+'x より、'+(Math.abs(b-cc)===1?'x = '+x+'。':(b-cc>0?(b-cc)+'x = '+(cc*n1-a*n1):(cc-b)+'x = '+(a*n1-cc*n1))+'。よって x = '+x);
    return {model:m,questionHtml:q,answer:{value:x,text:x+'人'},explanationHtml:ex}}return null}},
  {id:'xt-prob-circle-chord',label:'円周を等分する点から2点を選んでできる線分',method:'2点の選び方をすべて数え、2点の間にある弧が円周の何等分分かで線分の種類を調べる。',year:2025,file:'math_mondai',gen(H){
   const n=[6,8,10,12][H.R(0,3)];const ks=['dia','ang'];if(n===6||n===12)ks.push('side');const kind=ks[H.R(0,ks.length-1)];const m={n,kind};const [y,N]=COUNT['xt-prob-circle-chord'](m),v=fr(y,N);if(y===0||y===N)return null;
   const cond=kind==='dia'?'2点を結ぶ線分が円の中心Oを通る':kind==='side'?'2点を結ぶ線分の長さが円の半径と等しくなる':'2点をそれぞれ中心Oと結んでできる角（180°以下の方）が 90° 以上になる';
   const st=360/n;let ex='円周上の'+n+'個の点から2点を選ぶ選び方は全部で'+N+'通り。となり合う2点と中心Oを結んでできる角は 360° ÷ '+n+' = '+st+'° である。';
   if(kind==='dia')ex+='線分が中心Oを通るのは、2点の間の角が180°になる、向かい合う2点を選ぶときで、'+y+'通り。';
   else if(kind==='side')ex+='線分の長さが半径と等しいのは、2点と中心Oでできる三角形が正三角形になる、つまり2点の間の角が60°になるときで、'+y+'通り。';
   else {const gs=[];for(let g=1;g<=n/2;g++)if(st*g>=90)gs.push(g);ex+='角が90°以上になるのは、2点の間が '+gs.map(g=>st*g+'°').join('、')+' のときで、'+gs.map(g=>g===n/2?n/2:n).join(' + ')+' = '+y+'（通り）。'}
   ex+='よって確率は '+y+'/'+N+(v[1]===N?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'円Oの円周を'+n+'等分する'+n+'個の点がある。この'+n+'個の点から同時に2点を選ぶとき、'+cond+'確率を求めよ。ただし、どの2点が選ばれることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-coin-bag',label:'硬貨の表裏で袋を決めて玉を取り出す',method:'2つの袋の玉の数が同じなので、硬貨の表裏と玉の取り出し方を組にして、すべて同様に確からしいとして数える。',year:2024,file:'math_mondai',gen(H){
   const k=H.R(3,4),r1=H.R(0,k),r2=H.R(0,k);if(r1===r2)return null;const kind=['red','white'][H.R(0,1)];const m={k,r1,r2,kind};const [y,n]=COUNT['xt-prob-coin-bag'](m),v=fr(y,n);if(y===0||y===n)return null;
   const bag=r=>(r?'赤玉'+r+'個':'')+(r&&k-r?'と':'')+(k-r?'白玉'+(k-r)+'個':'');
   const col=kind==='red'?'赤玉':'白玉';const a=kind==='red'?r1:k-r1,b=kind==='red'?r2:k-r2;
   return {model:m,questionHtml:'袋Aには'+bag(r1)+'、袋Bには'+bag(r2)+'が入っている。硬貨を1枚投げ、表が出たら袋Aから、裏が出たら袋Bから玉を1個取り出す。取り出した玉が'+col+'である確率を求めよ。ただし、硬貨の表と裏の出方、どの玉が取り出されることも、それぞれ同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'袋A、袋Bの玉はどちらも'+k+'個なので、玉を1個ずつ区別すると、硬貨の表裏と玉の取り出し方の組は 2 × '+k+' = '+n+'（通り）で、どれも同様に確からしい。'+col+'が出るのは、'+(a?'表で袋Aの'+col+'が出る'+a+'通り':'表のときは0通り（袋Aに'+col+'はない）')+'と、'+(b?'裏で袋Bの'+col+'が出る'+b+'通り':'裏のときは0通り（袋Bに'+col+'はない）')+'の、合わせて'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-gloves',label:'左右の手ぶくろを2つ取り出す',method:'手ぶくろを1つずつ区別して2つの選び方を書き出し、左右や組がそろうかを調べる。',year:2025,file:'math_mondai',gen(H){
   const p=H.R(2,3),kind=['pair','lr','same'][H.R(0,2)];const m={p,kind};const [y,n]=COUNT['xt-prob-gloves'](m),v=fr(y,n);
   const names=['赤','青','白'].slice(0,p);const all=[];names.forEach(c=>{all.push(c+'の左');all.push(c+'の右')});
   const cond=kind==='pair'?'取り出した2つが同じ色の左右1組になる':kind==='lr'?'左手用と右手用が1つずつになる':'2つとも左手用、または2つとも右手用になる';
   const ex='手ぶくろを '+all.join('、')+' と区別すると、2つの取り出し方は全部で'+n+'通り。'+(kind==='pair'?'同じ色の左右1組になるのは、'+names.map(c=>c+'の左と'+c+'の右').join('、')+' の'+y+'通り。':kind==='lr'?'左手用'+p+'つから1つ、右手用'+p+'つから1つ選ぶので、'+p+' × '+p+' = '+y+'（通り）。':'左手用どうし、右手用どうしの組は、それぞれ'+(y/2)+'通りずつで、合わせて'+y+'通り。')+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:names.join('、')+'の'+p+'色の手ぶくろが、それぞれ左手用と右手用1つずつ、合わせて'+(2*p)+'つ箱に入っている。この箱から同時に2つの手ぶくろを取り出すとき、'+cond+'確率を求めよ。ただし、どの手ぶくろが取り出されることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-ball-color-num',label:'色と数字のついた玉を2個取り出す',method:'玉を1個ずつ区別して2個の組をすべて書き出し、色と数字の両方を調べる。',year:2025,file:'math_mondai',gen(H){
   const sets=[[['赤',1],['赤',2],['白',1],['白',2],['白',3]],[['赤',1],['赤',2],['赤',3],['白',1],['白',2]],[['赤',1],['赤',2],['白',1],['白',2]],[['赤',1],['赤',2],['白',1],['白',2],['青',1]],[['赤',1],['白',1],['白',2],['青',1],['青',2]]];
   const b=sets[H.R(0,sets.length-1)],kind=['both','color','num'][H.R(0,2)];const m={b,kind};const [y,n]=COUNT['xt-prob-ball-color-num'](m),v=fr(y,n);if(y===0||y===n)return null;
   const nm=x=>x[0]+x[1];const ps=[];for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++)ps.push([b[i],b[j]]);
   const ok=ps.filter(p=>m.kind==='both'?(p[0][0]!==p[1][0]&&p[0][1]!==p[1][1]):m.kind==='color'?p[0][0]===p[1][0]:p[0][1]===p[1][1]);
   const cond=kind==='both'?'色も数字もちがう':kind==='color'?'同じ色である':'書かれた数字が同じである';
   const cnt={};b.forEach(x=>{(cnt[x[0]]=cnt[x[0]]||[]).push(x[1])});const desc=Object.keys(cnt).map(c=>c+'玉が'+cnt[c].length+'個（'+cnt[c].join('、')+'の数字が1つずつ書いてある）').join('、');
   return {model:m,questionHtml:'袋の中に、'+desc+'の、合わせて'+b.length+'個の玉が入っている。この袋から同時に2個の玉を取り出すとき、取り出した2個の玉が'+cond+'確率を求めよ。ただし、どの玉が取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'玉を '+b.map(nm).join('、')+' と表すと、2個の取り出し方は全部で'+n+'通り。このうち'+cond+'のは '+ok.map(p=>nm(p[0])+'と'+nm(p[1])).join('、')+' の'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-dice-reroll',label:'偶数の目が出たらもう1回投げるさいころゲーム',method:'さいころを2回投げたと考えて36通りの表をつくり、1回目の目によって得点を決めて数える。',year:2024,file:'math_mondai',gen(H){
   const rule=['even','small'][H.R(0,1)],k=H.R(7,9);const m={rule,k};const [y,n]=COUNT['xt-prob-dice-reroll'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond1=rule==='even'?'1回目に偶数の目が出たとき':'1回目に3以下の目が出たとき';
   const once=[1,2,3,4,5,6].filter(a=>rule==='even'?a%2===1:a>3);
   const rr=[1,2,3,4,5,6].filter(a=>!once.includes(a)).map(a=>{const bs=[1,2,3,4,5,6].filter(b=>a+b>=k);return '1回目が '+a+' のとき '+(bs.length?'2回目が '+bs.join('、')+' の'+bs.length+'通り':'0通り')});if([1,2,3,4,5,6].filter(a=>!once.includes(a)).reduce((t,a)=>t+[1,2,3,4,5,6].filter(b=>a+b>=k).length,0)!==y)throw new Error('reroll count');
   const ex='さいころを必ず2回投げたと考え、2回目は「もう1回投げる」ときだけ使うとすると、目の出方は 6 × 6 = 36（通り）で、どれも同様に確からしい。1回目が '+once.join('、')+' のときは得点は1回目の目だけなので、'+k+'点以上にはならない（2回目の6通りはすべてあてはまらない）。1回目が '+[1,2,3,4,5,6].filter(a=>!once.includes(a)).join('、')+' のときは、2つの目の和が'+k+'以上になる2回目の目を数えると、<br>'+rr.join('<br>')+'<br>合わせて'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'次のきまりで、1つのさいころを使ってゲームをする。<br>・さいころを1回投げる。'+cond1+'は、もう1回だけさいころを投げる。<br>・投げたさいころの出た目の数の合計を得点とする。<br>このゲームで、得点が'+k+'点以上になる確率を求めよ。ただし、さいころは1から6までのどの目が出ることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-score-table',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'得点ごとの人数の表から中央値や平均値を求める',method:'人数を小さい方から数えて中央の順位の得点を調べる。平均値は（得点 × 人数）の合計を人数でわる。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<500;t++){const c=[0,1,2,3,4,5].map(()=>H.R(0,7));const N=c.reduce((a,b)=>a+b,0);if(N<15||N>30||c.filter(x=>x>0).length<5)continue;const kind=['median','mean'][H.R(0,1)];const S=c.reduce((a,x,i)=>a+x*i,0);if(kind==='mean'&&(S*10)%N)continue;
    const m={c,kind};const x=SOLVE['xt-data-score-table'](m);const f=v=>Number.isInteger(v)?String(v):String(v);
    const rows=c.map((x,i)=>i+'点：'+x+'人').join('<br>');
    const q='あるクラスの生徒'+N+'人が、5点満点の小テストを受けた。次は、得点ごとの人数をまとめたものである。<br>'+rows+'<br>得点の'+(kind==='median'?'中央値':'平均値')+'を求めよ。';
    let ex;if(kind==='mean'){ex='得点の合計は '+c.map((x,i)=>i+' × '+x).join(' + ')+' = '+S+'（点）。平均値は '+S+' ÷ '+N+' = '+f(x)}
    else{const lo=Math.floor((N+1)/2),hi=Math.ceil((N+1)/2);const at=r=>{let acc=0;for(let i=0;i<6;i++){acc+=c[i];if(acc>=r)return i}};const cum=[];let acc=0;c.forEach((v,i)=>{acc+=v;cum.push(i+'点まで'+acc+'人')});
     ex='得点の低い方から人数を数えると、'+cum.join('、')+'。'+(lo===hi?N+'人の中央値は低い方から'+lo+'番目の得点なので、中央値は '+at(lo)+'点。よって中央値 = '+f(x):N+'人の中央値は低い方から'+lo+'番目と'+hi+'番目の得点の平均で、'+lo+'番目は'+at(lo)+'点、'+hi+'番目は'+at(hi)+'点なので、('+at(lo)+' + '+at(hi)+') ÷ 2 = '+f(x))}
    return {model:m,questionHtml:q,answer:{value:x,text:f(x)+'点'},explanationHtml:ex}}return null}},
  {id:'xt-prob-round-table',label:'円形のテーブルの席をくじで決める',method:'Aさんの席を1つ決めると、Bさんは残りの席のどれにも同じように座るので、条件にあう席の数を数える。',year:2025,file:'math_mondai',gen(H){
   const n=[4,5,6,8][H.R(0,3)],ks=['adj','notadj'];if(n%2===0)ks.push('opp');const kind=ks[H.R(0,ks.length-1)];const m={n,kind};const [y,N]=COUNT['xt-prob-round-table'](m),v=fr(y,N);if(y===0||y===N)return null;
   const names='ABCDEFGH'.slice(0,n).split('').join('、');
   const cond=kind==='adj'?'AさんとBさんがとなり合って座る':kind==='notadj'?'AさんとBさんがとなり合わずに座る':'AさんとBさんが向かい合って座る';
   const ex='Aさんがどの席に座っても、Bさんは残りの'+(n-1)+'席のどれかに同じように座る。'+(kind==='opp'?'Aさんと向かい合う席は1席なので、確率は 1/'+(n-1):kind==='adj'?'Aさんのとなりの席は両どなりの2席なので、確率は 2/'+(n-1):'Aさんのとなりでない席は '+(n-1)+' − 2 = '+(n-3)+'（席）なので、確率は '+(n-3)+'/'+(n-1))+(v[1]===n-1?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:names+'の'+n+'人が、円形のテーブルのまわりに等しい間かくで並んだ'+n+'つの席に、くじで1人ずつ座る。'+cond+'確率を求めよ。ただし、どの座り方も同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-coins-match',label:'2人が硬貨を投げて表の枚数をくらべる',method:'2人の硬貨の表裏の出方をすべて組み合わせ、表の枚数を比べて数える。',year:2024,file:'math_mondai',gen(H){
   const [a,b]=[[2,2],[3,2],[2,1],[3,3]][H.R(0,3)],kind=['win','draw'][H.R(0,1)];const m={a,b,kind};const [y,n]=COUNT['xt-prob-coins-match'](m),v=fr(y,n);if(y===0||y===n)return null;
   const C=k=>[[1],[1,1],[1,2,1],[1,3,3,1]][k];const ca=C(a),cb=C(b);
   const row=(k,c)=>c.map((x,i)=>'表'+i+'枚：'+x+'通り').join('、');
   let ex='Aさんの'+a+'枚の表裏の出方は'+(2**a)+'通り（'+row(a,ca)+'）、Bさんの'+b+'枚の出方は'+(2**b)+'通り（'+row(b,cb)+'）で、組み合わせは全部で '+(2**a)+' × '+(2**b)+' = '+n+'（通り）。';
   const parts=[];for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){if(kind==='win'?i>j:i===j)parts.push(ca[i]+' × '+cb[j])}
   ex+=(kind==='win'?'Aさんの表の枚数がBさんより多い':'表の枚数が同じになる')+'のは、'+parts.join(' + ')+' = '+y+'（通り）。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'Aさんは硬貨を'+a+'枚、Bさんは硬貨を'+b+'枚、それぞれ同時に投げる。'+(kind==='win'?'Aさんの硬貨の表が出た枚数が、Bさんの硬貨の表が出た枚数より多くなる':'2人の硬貨の表が出た枚数が等しくなる')+'確率を求めよ。ただし、どの硬貨も表と裏の出方は同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-three-groups',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'3つの組を合わせた平均値',method:'それぞれの組の合計（平均値 × 人数）を求めて加え、全体の人数でわる。',year:2023,file:'math_mondai',gen(H){
   for(let t=0;t<500;t++){const ns=[H.R(25,35),H.R(25,35),H.R(25,35)],ms=[H.R(50,80),H.R(50,80),H.R(50,80)];const N=ns[0]+ns[1]+ns[2],S=ns[0]*ms[0]+ns[1]*ms[1]+ns[2]*ms[2];if((S*10)%N)continue;const m={ns,ms};const x=SOLVE['xt-data-three-groups'](m);
    const q='ある中学校の3年生は1組から3組まであり、数学のテストの得点の平均値は、1組（'+ns[0]+'人）が'+ms[0]+'点、2組（'+ns[1]+'人）が'+ms[1]+'点、3組（'+ns[2]+'人）が'+ms[2]+'点だった。3年生全員の得点の平均値を求めよ。';
    const ex='それぞれの組の得点の合計は、'+ms.map((v,i)=>v+' × '+ns[i]+' = '+v*ns[i]).join('、')+'（点）。3年生全員の合計は '+ms.map((v,i)=>v*ns[i]).join(' + ')+' = '+S+'（点）、人数は '+ns.join(' + ')+' = '+N+'（人）なので、平均値は '+S+' ÷ '+N+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'点'},explanationHtml:ex}}return null}},
  {id:'xt-prob-relay-order',label:'くじで選んだ3人のリレーの走る順番',method:'第1走者、第2走者、第3走者の順に選び方を数え、かけ合わせて全体の数を出す。',year:2024,file:'math_mondai',gen(H){
   const n=[4,5][H.R(0,1)],kind=['first','both','anchor-not'][H.R(0,2)];const m={n,kind};const [y,N]=COUNT['xt-prob-relay-order'](m),v=fr(y,N);if(y===0||y===N)return null;
   const names='ABCDE'.slice(0,n).split('').join('、');
   const cond=kind==='first'?'Aさんが第1走者になる':kind==='both'?'AさんとBさんがどちらも選ばれる':'Aさんが選ばれ、しかも第3走者（アンカー）にならない';
   const ex='第1走者、第2走者、第3走者の決まり方は全部で '+n+' × '+(n-1)+' × '+(n-2)+' = '+N+'（通り）。'+(kind==='first'?'Aさんが第1走者のとき、第2走者、第3走者の決まり方は '+(n-1)+' × '+(n-2)+' = '+y+'（通り）。':kind==='both'?'AさんとBさんが入る2つの走順の決まり方は 3 × 2 = 6（通り）、残りの1つの走順に入る人は'+(n-2)+'通りなので、6 × '+(n-2)+' = '+y+'（通り）。':'Aさんが第1走者か第2走者になるのは2通りで、そのそれぞれで残りの2つの走順の決まり方が '+(n-1)+' × '+(n-2)+' = '+((n-1)*(n-2))+'（通り）なので、2 × '+((n-1)*(n-2))+' = '+y+'（通り）。')+'よって確率は '+y+'/'+N+(v[1]===N?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:names+'の'+n+'人の中から、くじで3人を選び、選んだ順に第1走者、第2走者、第3走者としてリレーを走る。'+cond+'確率を求めよ。ただし、どの選び方も同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-special-die',label:'目の数字がふつうとちがうさいころ',method:'ふつうのさいころと特別なさいころの6面をそれぞれ区別して36通りの表をつくり、和や積を調べる。',year:2025,file:'math_mondai',gen(H){
   const faces=[[1,1,2,2,3,3],[0,0,1,1,2,2],[1,2,2,3,3,3],[2,2,4,4,6,6],[0,1,1,2,2,2]][H.R(0,4)];const kind=['sum','even','gt'][H.R(0,2)];const k=kind==='sum'?H.R(4,8):0;const m={faces,kind,k};const [y,n]=COUNT['xt-prob-special-die'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='sum'?'出た目の数の和が'+k+'になる':kind==='even'?'出た目の数の積が偶数になる':'ふつうのさいころの目の数が、特別なさいころの目の数より大きくなる';
   const ex='特別なさいころの6面を区別すると、2つのさいころの目の出方は 6 × 6 = 36（通り）。特別なさいころの目 '+faces.join('、')+' のそれぞれについて、条件にあうふつうのさいころの目の数を数えると、'+faces.map(f=>{let c=0;for(let a=1;a<=6;a++){if(kind==='sum'?a+f===k:kind==='even'?(a*f)%2===0:a>f)c++}return c}).join(' + ')+' = '+y+'（通り）。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'1から6までの目があるふつうのさいころと、6つの面に '+faces.join('、')+' の数が1つずつ書かれた特別なさいころがある。この2つのさいころを同時に1回投げるとき、'+cond+'確率を求めよ。ただし、どちらのさいころも、どの面が出ることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-median-remove',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'1つの値を除いたときの中央値',method:'残ったデータを小さい順に並べ直し、個数が偶数か奇数かで中央値の位置を決める。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<500;t++){const n=H.R(8,12),v=[];for(let i=0;i<n;i++)v.push(H.R(10,40));const s=v.slice().sort((a,b)=>a-b);if(new Set(s).size<n-2)continue;const ri=H.R(0,n-1),rv=v[ri];const m={v,rv};const x=SOLVE['xt-data-median-remove'](m);const before=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;if(x===before)continue;
    const r=v.slice();r.splice(r.indexOf(rv),1);const rs=r.sort((a,b)=>a-b),k=rs.length;
    const q='次のデータは、ある学級の生徒'+n+'人のハンドボール投げの記録である。<br>'+v.join('、')+'（m）<br>このうち、'+rv+'mと記録した1人は、投げるときに線をふみこえていたことがわかったので、その記録を除いた'+(n-1)+'人のデータで中央値を求め直す。求め直した中央値を求めよ。';
    const ex='除いたあとの'+k+'人の記録を小さい順に並べると、'+rs.join('、')+'。'+(k%2?k+'人の中央値は小さい方から'+((k+1)/2)+'番目の値なので、中央値 = '+x:k+'人の中央値は小さい方から'+(k/2)+'番目と'+(k/2+1)+'番目の値の平均なので、('+rs[k/2-1]+' + '+rs[k/2]+') ÷ 2 = '+x);
    return {model:m,questionHtml:q,answer:{value:x,text:x+'m'},explanationHtml:ex}}return null}},
  {id:'xt-prob-coin-streak',label:'硬貨を続けて投げたときの表の続き方',method:'表と裏の出方を樹形図ですべて書き出し、表が続けて出るところがあるかを1つずつ調べる。',year:2024,file:'math_mondai',gen(H){
   const n=H.R(3,4),kind=['run2','norun','alt'][H.R(0,2)];const m={n,kind};const [y,N]=COUNT['xt-prob-coin-streak'](m),v=fr(y,N);if(y===0||y===N)return null;
   const all=[];for(let b=0;b<2**n;b++){let s='';for(let i=n-1;i>=0;i--)s+=(b>>i&1)?'表':'裏';all.push(s)}
   const ok=all.filter(s=>kind==='run2'?s.includes('表表'):kind==='norun'?!s.includes('表表'):!s.includes('表表')&&!s.includes('裏裏'));
   const cond=kind==='run2'?'表が2回以上続けて出るところがある':kind==='norun'?'表が2回続けて出ることがない':'表と裏が交互に出る';
   return {model:m,questionHtml:'1枚の硬貨を'+n+'回続けて投げるとき、'+cond+'確率を求めよ。ただし、硬貨の表と裏の出方は同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'表と裏の出方は全部で '+Array(n).fill(2).join(' × ')+' = '+N+'（通り）。このうち'+cond+'のは、'+ok.join('、')+' の'+y+'通り。よって確率は '+y+'/'+N+(v[1]===N?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-points-triangle',label:'図形の頂点と中心から3点を選んでできる三角形',method:'3点の選び方をすべて数え、一直線上に並ぶ3点や、条件にあう三角形の数を調べる。',year:2025,file:'math_mondai',gen(H){
   const shape=['sq','hex'][H.R(0,1)],kind=shape==='sq'?['tri','right','area'][H.R(0,2)]:['tri','eq'][H.R(0,1)];const m={shape,kind};const [y,N]=COUNT['xt-prob-points-triangle'](m),v=fr(y,N);if(y===0||y===N)return null;
   const desc=shape==='sq'?'1辺が2cmの正方形ABCDの4つの頂点と、対角線の交点O の合わせて5つの点':'正六角形ABCDEFの6つの頂点と、対角線AD、BE、CF の交点O の合わせて7つの点';
   const cond=kind==='tri'?'3点を結んで三角形ができる':kind==='right'?'3点を結んでできる図形が直角三角形になる':kind==='area'?'3点を結んで面積が 1cm² の三角形ができる':'3点を結んでできる図形が正三角形になる';
   let ex='5つの点から3点を選ぶ選び方は全部で'+N+'通り。';
   if(shape==='hex')ex='7つの点から3点を選ぶ選び方は全部で'+N+'通り。';
   if(kind==='tri')ex+=(shape==='sq'?'このうち A、O、C と B、O、D の2通りは一直線上に並ぶので三角形にならない。':'このうち A、O、D と B、O、E と C、O、F の3通りは一直線上に並ぶので三角形にならない。')+'三角形ができるのは '+N+' − '+(N-y)+' = '+y+'（通り）。';
   else if(kind==='right')ex+='4つの頂点から3つを選ぶ4通りは、どれも直角二等辺三角形になる。点O と、となり合う2つの頂点を選ぶ4通りも、∠O = 90° の直角二等辺三角形になる。合わせて'+y+'通り。';
   else if(kind==='area')ex+='面積が 1cm² になるのは、点O と、となり合う2つの頂点を選ぶ △OAB、△OBC、△OCD、△ODA の4通り（4つの頂点から3つを選んだ三角形の面積は 2cm²）。';
   else ex+='正三角形になるのは、1つおきの頂点を選ぶ △ACE、△BDF の2通りと、点O と、となり合う2つの頂点を選ぶ6通りで、合わせて'+y+'通り。';
   ex+='よって確率は '+y+'/'+N+(v[1]===N?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:desc+'がある。この中から同時に3点を選ぶとき、'+cond+'確率を求めよ。ただし、どの3点が選ばれることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-group-percent',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'2つの集団の割合から全体の割合を求める',method:'それぞれの集団の人数を割合から求めて加え、全体の人数でわって百分率にする。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<500;t++){const n1=H.R(4,20)*5,n2=H.R(4,20)*5,a=H.R(1,19)*5,b=H.R(1,19)*5;if(a===b)continue;const c1=n1*a/100,c2=n2*b/100;if(!Number.isInteger(c1)||!Number.isInteger(c2))continue;const pct=(c1+c2)*100/(n1+n2);if(!Number.isInteger(pct*10))continue;
    const m={n1,n2,a,b};const x=SOLVE['xt-data-group-percent'](m);
    const q='ある中学校で、運動部に入っているかを調べた。2年生'+n1+'人では'+a+'%、3年生'+n2+'人では'+b+'%の生徒が運動部に入っていた。2年生と3年生を合わせると、運動部に入っている生徒は全体の何%か。';
    const ex='運動部に入っている生徒は、2年生では '+n1+' × '+a+'/100 = '+c1+'（人）、3年生では '+n2+' × '+b+'/100 = '+c2+'（人）。合わせて '+(c1+c2)+'人で、全体は '+(n1+n2)+'人なので、'+(c1+c2)+' ÷ '+(n1+n2)+' × 100 = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'%'},explanationHtml:ex}}return null}},
  {id:'xt-prob-domino',label:'2つの数が書かれた札を1枚取り出す',method:'札をすべて書き出して全部で何枚あるかを数え、条件にあう札を数える。',year:2025,file:'math_mondai',gen(H){
   const mx=H.R(3,4),kind=['same','sum','diff'][H.R(0,2)];const k=kind==='sum'?H.R(2,mx+1):kind==='diff'?H.R(1,2):0;const m={mx,kind,k};const [y,n]=COUNT['xt-prob-domino'](m),v=fr(y,n);if(y===0||y===n)return null;
   const all=[];for(let a=0;a<=mx;a++)for(let b=a;b<=mx;b++)all.push([a,b]);const ok=all.filter(p=>kind==='same'?p[0]===p[1]:kind==='sum'?p[0]+p[1]===k:p[1]-p[0]===k);
   const cond=kind==='same'?'取り出した札の2つの数が同じである':kind==='sum'?'取り出した札の2つの数の和が'+k+'になる':'取り出した札の2つの数の差が'+k+'になる';
   const nm=p=>'['+p[0]+'、'+p[1]+']';
   return {model:m,questionHtml:'0から'+mx+'までの整数から、同じ数を2回選んでもよいものとして2つの数を選び、その2つの数を1枚の札に書く。数の組み合わせがちがう札をすべて1枚ずつつくり、袋に入れた（たとえば、[0、1] と [1、0] は同じ札とする）。この袋から札を1枚取り出すとき、'+cond+'確率を求めよ。ただし、どの札が取り出されることも同様に確からしいものとする。',
    answer:{value:v,text:ft(v)},explanationHtml:'札は '+all.map(nm).join('、')+' の'+n+'枚。このうち'+cond.replace('取り出した札の','')+'のは '+ok.map(nm).join('、')+' の'+y+'枚。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。'}}},
  {id:'xt-prob-guess-answers',label:'選択問題にあてずっぽうで答える',method:'それぞれの問題の答え方を組み合わせて全体の数を出し、正解の数ごとに数える。',year:2024,file:'math_mondai',gen(H){
   const c=H.R(3,4),q=H.R(2,3),kind=['atleast1','exact1','all'][H.R(0,2)];const m={c,q,kind};const [y,n]=COUNT['xt-prob-guess-answers'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='atleast1'?'少なくとも1問は正解する':kind==='exact1'?'ちょうど1問だけ正解する':q+'問とも正解する';
   const wrong=(c-1)**q;
   const ex='1問ごとに答え方が'+c+'通りあるので、'+q+'問の答え方は全部で '+Array(q).fill(c).join(' × ')+' = '+n+'（通り）。'+(kind==='atleast1'?'1問も正解しないのは、どの問題も正解以外の'+(c-1)+'通りから選ぶときで '+Array(q).fill(c-1).join(' × ')+' = '+wrong+'（通り）。少なくとも1問正解するのは '+n+' − '+wrong+' = '+y+'（通り）。':kind==='exact1'?'正解する1問の選び方が'+q+'通りで、残りの'+(q-1)+'問はそれぞれ正解以外の'+(c-1)+'通りなので、'+q+' × '+Array(q-1).fill(c-1).join(' × ')+' = '+y+'（通り）。':q+'問とも正解する答え方は1通り。')+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'ア〜'+'アイウエ'[c-1]+'の'+c+'つの選択肢から正しいものを1つ選ぶ問題が'+q+'問ある。どの問題も正解は1つずつである。それぞれの問題で選択肢を1つずつでたらめに選んで答えるとき、'+cond+'確率を求めよ。ただし、どの選択肢を選ぶことも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-color-grid',label:'硬貨の表裏で4つのますに色をぬる',method:'4つのますの色のぬり方を表と裏の出方としてすべて数え、条件にあうぬり方を数える。',year:2025,file:'math_mondai',gen(H){
   const kind=['proper','allsame','two','top'][H.R(0,3)];const m={kind};const [y,n]=COUNT['xt-prob-color-grid'](m),v=fr(y,n);
   const cond=kind==='proper'?'辺で接しているますどうしが、すべてちがう色になる':kind==='allsame'?'4つのますがすべて同じ色になる':kind==='two'?'赤と青のますが2つずつになる':'上の段の2つのますが同じ色になる';
   const ex='4つのますのそれぞれについて赤か青の2通りがあるので、ぬり方は全部で 2 × 2 × 2 × 2 = 16（通り）。'+(kind==='proper'?'辺で接しているますがすべてちがう色になるのは、左上と右下が同じ色、右上と左下がもう一方の色になるときで、2通り。':kind==='allsame'?'すべて赤、すべて青の2通り。':kind==='two'?'赤にする2つのますの選び方は、左上と右上、左上と左下、左上と右下、右上と左下、右上と右下、左下と右下の6通り。':'上の段の2つのますが同じ色になるのは、上の段が「赤赤」「青青」の2通りで、そのそれぞれについて下の段のぬり方が4通りあるので、2 × 4 = 8（通り）。')+'よって確率は '+y+'/16'+(v[1]===16?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'正方形を縦と横にそれぞれ2等分して、4つの小さな正方形のます（左上、右上、左下、右下）に分けた。それぞれのますについて硬貨を1枚ずつ投げ、表が出たら赤、裏が出たら青でぬる。'+cond+'確率を求めよ。ただし、硬貨の表と裏の出方は同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-lunch-menu',label:'メニューから1つずつくじで選ぶ組み合わせ',method:'主食・おかず・飲み物の選び方をかけ合わせて全体の数を出し、条件にあう組み合わせを数える。',year:2024,file:'math_mondai',gen(H){
   const S=[['ごはん','パン','めん'].slice(0,H.R(2,3)),['からあげ','ハンバーグ','魚のフライ'].slice(0,H.R(2,3)),['牛乳','お茶'].slice(0,2)];const kind=['both','either','not'][H.R(0,2)];const m={a:S[0].length,b:S[1].length,c:S[2].length,kind};const [y,n]=COUNT['xt-prob-lunch-menu'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='both'?S[0][0]+'と'+S[1][0]+'の両方が選ばれる':kind==='either'?S[0][0]+'か'+S[1][0]+'の少なくとも一方が選ばれる':S[1][0]+'が選ばれない';
   const ex='選び方は全部で '+m.a+' × '+m.b+' × '+m.c+' = '+n+'（通り）。'+(kind==='both'?S[0][0]+'と'+S[1][0]+'が決まると、飲み物の選び方が'+m.c+'通りなので、'+y+'通り。':kind==='either'?S[0][0]+'も'+S[1][0]+'も選ばれないのは '+(m.a-1)+' × '+(m.b-1)+' × '+m.c+' = '+(n-y)+'（通り）なので、少なくとも一方が選ばれるのは '+n+' − '+(n-y)+' = '+y+'（通り）。':S[1][0]+'以外のおかずの選び方が'+(m.b-1)+'通りなので、'+m.a+' × '+(m.b-1)+' × '+m.c+' = '+y+'（通り）。')+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'ある日の昼食で、主食は '+S[0].join('、')+' の'+m.a+'種類、おかずは '+S[1].join('、')+' の'+m.b+'種類、飲み物は '+S[2].join('、')+' の'+m.c+'種類から、それぞれ1つずつくじで選ぶ。'+cond+'確率を求めよ。ただし、どの選び方も同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-bag-transfer',label:'玉を別の袋に移してから取り出す',method:'1回目と2回目の取り出し方を組にして、どの組も同様に確からしくなるように玉を区別して数える。',year:2025,file:'math_mondai',gen(H){
   const ra=H.R(1,3),wa=H.R(1,3),rb=H.R(0,2),wb=H.R(1,2);if(ra+wa>4||rb+wb>3)return null;const m={ra,wa,rb,wb};const [y,n]=COUNT['xt-prob-bag-transfer'](m),v=fr(y,n);if(y===0||y===n)return null;
   const A=ra+wa,B=rb+wb+1;const bag=(r,w)=>(r?'赤玉'+r+'個':'')+(r&&w?'と':'')+(w?'白玉'+w+'個':'');
   const ex='袋Aの玉を区別すると、1回目の取り出し方は'+A+'通り。袋Bには玉が'+B+'個になるので、2回目の取り出し方はそれぞれ'+B+'通りで、全部で '+A+' × '+B+' = '+n+'（通り）。袋Aから赤玉を移したとき（'+ra+'通り）、袋Bの赤玉は'+(rb+1)+'個なので '+ra+' × '+(rb+1)+' = '+ra*(rb+1)+'（通り）。白玉を移したとき（'+wa+'通り）、袋Bの赤玉は'+rb+'個なので '+wa+' × '+rb+' = '+wa*rb+'（通り）。合わせて'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'袋Aには'+bag(ra,wa)+'、袋Bには'+bag(rb,wb)+'が入っている。袋Aから玉を1個取り出して袋Bに入れ、よくかき混ぜてから、袋Bから玉を1個取り出す。袋Bから取り出した玉が赤玉である確率を求めよ。ただし、どの玉が取り出されることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-scale-mean',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'得点を換算したときの平均値と範囲',method:'全員の値を何倍かして一定の数を加えると、平均値も同じように変わり、範囲は何倍かだけ変わる。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const mean=H.R(20,40)+[0,0.5][H.R(0,1)],rg=H.R(10,30),k=[2,3,4,5][H.R(0,3)],c=[0,5,10,20][H.R(0,3)],kind=['mean','range'][H.R(0,1)];const full=Math.round(50*k+c);const m={mean,rg,k,c,kind};const x=SOLVE['xt-data-scale-mean'](m);if(!Number.isInteger(x*10))continue;
    const q='あるクラスで50点満点の小テストを行ったところ、得点の平均値は'+mean+'点、範囲は'+rg+'点だった。このテストの結果を成績に使うため、全員の得点をそれぞれ'+k+'倍'+(c?'して'+c+'点を加える':'する')+'ことにした。直したあとの得点の'+(kind==='mean'?'平均値':'範囲')+'を求めよ。';
    const ex=kind==='mean'?'全員の得点を'+k+'倍すると合計も'+k+'倍になるので、平均値も'+k+'倍になる。'+(c?'さらに全員に'+c+'点を加えると、平均値も'+c+'点増える。':'')+'よって '+mean+' × '+k+(c?' + '+c:'')+' = '+x:'最大値と最小値もそれぞれ'+k+'倍'+(c?'して'+c+'点を加えたものになる':'になる')+'ので、その差は'+k+'倍になる'+(c?'（加えた'+c+'点は差には関係しない）':'')+'。よって '+rg+' × '+k+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'点'},explanationHtml:ex}}return null}},
  {id:'xt-prob-dice-parabola',label:'さいころの目で決まる点と放物線の位置',method:'a の値ごとにグラフ上の点の y 座標を求め、それと b の大小を比べて、条件に合う b の個数を数える。',year:2025,file:'math_mondai',gen(H){
   const [cn,cd]=[[1,2],[1,3],[1,4]][H.R(0,2)],kind=['on','above','below'][H.R(0,2)];const m={cn,cd,kind};const [y,n]=COUNT['xt-prob-dice-parabola'](m),v=fr(y,n);if(y===0||y===n)return null;
   const aT=cn+'/'+cd+' ';const cond=kind==='on'?'上にある':kind==='above'?'より上側にある':'より下側にある';
   const yv=a=>{const f=fr(cn*a*a,cd);return ft(f)};const cnt=a=>{let k=0;for(let b=1;b<=6;b++){const L=b*cd,R=cn*a*a;if(kind==='on'?L===R:kind==='above'?L>R:L<R)k++}return k};
   const parts=[];for(let a=1;a<=6;a++){const k=cnt(a);if(k)parts.push('a = '+a+' のとき、y 座標は '+yv(a)+' で、b は'+k+'通り')}
   const ex='x 座標が a のときのグラフ上の点の y 座標は '+aT+'a²。点Pがグラフ'+cond+'のは、b がこの値'+(kind==='on'?'と等しい':kind==='above'?'より大きい':'より小さい')+'とき。'+'<br>'+parts.join('<br>')+'<br>ほかの a では1つもない。合わせて'+y+'通りなので、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとし、座標が (a, b) である点をPとする。点Pが関数 y = '+aT+'x² のグラフ'+cond+'確率を求めよ。'+DICE,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-three-places',label:'3人がそれぞれ行き先を選ぶときの確率',method:'3人の選び方を（Aの行き先, Bの行き先, Cの行き先）の組で表すと、全部で（場所の数）³ 通りあり、どれも同様に確からしい。',year:2024,file:'math_mondai',gen(H){
   const k=H.R(3,4),kind=['alldiff','allsame','ab','two'][H.R(0,3)];const m={k,kind};const [y,n]=COUNT['xt-prob-three-places'](m),v=fr(y,n);if(y===0||y===n)return null;
   const pl=['図書館','公園','駅前の広場','美術館'].slice(0,k);
   const cond=kind==='alldiff'?'3人がそれぞれ異なる場所に行く':kind==='allsame'?'3人が同じ場所に行く':kind==='ab'?'AさんとBさんが同じ場所に行く':'3人のうち、ちょうど2人だけが同じ場所に行く';
   const ex='3人の行き先の選び方は、それぞれ'+k+'通りずつなので '+k+' × '+k+' × '+k+' = '+n+'（通り）。'+(kind==='alldiff'?'Aさんの行き先は'+k+'通り、Bさんはそれ以外の'+(k-1)+'通り、Cさんはさらにそれ以外の'+(k-2)+'通りなので、'+k+' × '+(k-1)+' × '+(k-2)+' = '+y+'（通り）。':kind==='allsame'?'3人とも同じ場所になるのは、その場所の選び方だけなので'+y+'通り。':kind==='ab'?'AさんとBさんが同じ場所になるのは、その場所が'+k+'通りで、Cさんの行き先が'+k+'通りなので、'+k+' × '+k+' = '+y+'（通り）。':'同じ場所に行く2人の組は3通り、その2人の行き先は'+k+'通り、残りの1人はそれ以外の'+(k-1)+'通りなので、3 × '+k+' × '+(k-1)+' = '+y+'（通り）。')+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'Aさん、Bさん、Cさんの3人が、'+pl.join('、')+'の'+k+'か所のうちどこか1か所を選んで行く。'+cond+'確率を求めよ。ただし、3人のそれぞれが、どの場所を選ぶことも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-median-keep',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'1人加えても中央値が変わらないときの記録',method:'人数が偶数から奇数になると、中央値は「まん中の2つの平均」から「まん中の1つの値」に変わることを使う。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<500;t++){const n=[8,10][H.R(0,1)],v=[];for(let i=0;i<n;i++)v.push(H.R(12,48));const s=v.slice().sort((a,b)=>a-b);if(new Set(s).size<n)continue;const lo=s[n/2-1],hi=s[n/2];if(hi-lo<2||(lo+hi)%2)continue;const m={v};const x=SOLVE['xt-data-median-keep'](m);
    const q='次のデータは、あるクラスで50点満点の小テストを受けた生徒'+n+'人の得点である。<br>'+v.join('、')+'（点）<br>このテストの日に欠席した1人が後日同じテストを受け、その得点を加えた'+(n+1)+'人のデータで中央値を求めたところ、'+n+'人のときの中央値と同じになった。後日受けた生徒の得点を求めよ。';
    const ex=n+'人の得点を小さい順に並べると、'+s.join('、')+'。中央値は'+(n/2)+'番目と'+(n/2+1)+'番目の平均で、('+lo+' + '+hi+') ÷ 2 = '+x+'（点）。'+(n+1)+'人になると、中央値は小さい方から'+(n/2+1)+'番目の値になる。加えた得点が'+lo+'点以下なら中央値は'+lo+'点、'+hi+'点以上なら'+hi+'点になり、どちらも'+x+'点ではない。'+lo+'点より大きく'+hi+'点より小さいときは、加えた得点そのものが中央値になる。よって、後日受けた生徒の得点は ('+lo+' + '+hi+') ÷ 2 = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'点'},explanationHtml:ex}}return null}},
  {id:'xt-prob-dice-unit-fractions',label:'さいころの目を分母とする2つの分数の和',method:'a の値ごとに、1/a + 1/b が条件に合う b を調べて数える。a が大きいほど 1/a は小さくなることを使う。',year:2025,file:'math_mondai',gen(H){
   const kind=['eqhalf','gt1','lehalf','int'][H.R(0,3)];const m={kind};const [y,n]=COUNT['xt-prob-dice-unit-fractions'](m),v=fr(y,n);
   const cond=kind==='eqhalf'?'1/2 になる':kind==='gt1'?'1 より大きくなる':kind==='int'?'整数になる':'1/2 以下になる';
   const ok=(a,b)=>kind==='eqhalf'?2*(a+b)===a*b:kind==='gt1'?a+b>a*b:kind==='int'?(a+b)%(a*b)===0:2*(a+b)<=a*b;
   const parts=[];for(let a=1;a<=6;a++){const bs=[];for(let b=1;b<=6;b++)if(ok(a,b))bs.push(b);if(bs.length)parts.push('a = '+a+' のとき b = '+bs.join('、')+'（'+bs.length+'通り）')}
   const ex='1/a + 1/b = (a + b)/ab なので、a、b の組ごとに比べる。'+(kind==='eqhalf'?'1/a + 1/b = 1/2 は、2(a + b) = ab と同じこと。':kind==='gt1'?'1/a + 1/b ＞ 1 は、a + b ＞ ab と同じこと。':kind==='int'?'1/a + 1/b が整数になるのは、a + b が ab で割り切れるとき。':'1/a + 1/b ≦ 1/2 は、2(a + b) ≦ ab と同じこと。')+'条件に合うのは、'+'<br>'+parts.join('<br>')+'<br>合わせて'+y+'通りなので、確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。1/a + 1/b の値が'+cond+'確率を求めよ。'+DICE,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-dice-three-order',label:'さいころを3回投げたときの目の並び方',method:'目の出方は 6 × 6 × 6 = 216 通り。条件に合う目の組み合わせを選んでから、その並べ方が何通りあるかを考える。',year:2024,file:'math_mondai',gen(H){
   const kind=['inc','diff','two','nondec'][H.R(0,3)];const m={kind};const [y,n]=COUNT['xt-prob-dice-three-order'](m),v=fr(y,n);
   const cond=kind==='inc'?'a ＜ b ＜ c となる':kind==='diff'?'a、b、c がすべて異なる数になる':kind==='two'?'a、b、c のうち、ちょうど2つだけが同じ数になる':'a ≦ b ≦ c となる';
   const ex='目の出方は全部で 6 × 6 × 6 = 216（通り）。'+(kind==='inc'?'1から6までの数から異なる3つの数を選ぶ選び方は 6 × 5 × 4 ÷ (3 × 2 × 1) = 20（通り）で、選んだ3つの数を小さい順に a、b、c とする並べ方は1通りずつなので、20通り。':kind==='diff'?'a は6通り、b は a 以外の5通り、c は a、b 以外の4通りなので、6 × 5 × 4 = 120（通り）。':kind==='two'?'同じ数になる2回の選び方は (a, b)、(a, c)、(b, c) の3通り、その数は6通り、残りの1回はそれ以外の5通りなので、3 × 6 × 5 = 90（通り）。':'3つとも異なる数のときは、選んだ3つの数を小さい順に並べる1通りずつで20通り。ちょうど2つが同じ数のときは、同じ数の選び方が6通り、もう1つの数が5通りで、並べ方は1通りずつなので30通り。3つとも同じ数のときは6通り。合わせて 20 + 30 + 6 = 56（通り）。')+'よって確率は '+y+'/216 = '+ft(v)+'。';
   return {model:m,questionHtml:'1つのさいころを3回続けて投げ、1回目、2回目、3回目に出た目の数を、それぞれ a、b、c とする。'+cond+'確率を求めよ。ただし、さいころは1から6までのどの目が出ることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-add-keep-range',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'範囲を変えずに平均値を上げる1人の得点',method:'範囲が変わらないのは、加える値が最小値以上・最大値以下のとき。平均値の条件は、合計の条件に直して考える。',year:2025,file:'math_mondai',gen(H){
   for(let t=0;t<800;t++){const n=H.R(7,9),v=[];for(let i=0;i<n;i++)v.push(H.R(15,48));const S=v.reduce((a,b)=>a+b,0),mn=Math.min(...v),mx=Math.max(...v);const k=H.R(25,40);const m={v,k};const x=SOLVE['xt-data-add-keep-range'](m);if(x==null)continue;const L=k*(n+1)-S;if(L<=mn||x<3||x>12)continue;
    const q='次のデータは、あるクラスで50点満点の小テストを受けた生徒'+n+'人の得点である。<br>'+v.join('、')+'（点）<br>このテストの日に欠席した1人が後日同じテストを受け、その得点を加えた'+(n+1)+'人のデータを調べたところ、範囲は'+n+'人のときと変わらず、平均値は'+k+'点以上になった。後日受けた生徒の得点は整数であるとき、考えられる得点は全部で何通りあるか求めよ。';
    const ex=n+'人の得点の最小値は'+mn+'点、最大値は'+mx+'点で、合計は'+S+'点。範囲が変わらないのは、加えた得点が'+mn+'点以上'+mx+'点以下のとき。平均値が'+k+'点以上になるのは、'+(n+1)+'人の合計が '+k+' × '+(n+1)+' = '+(k*(n+1))+'（点）以上のときなので、加えた得点は '+(k*(n+1))+' − '+S+' = '+L+'（点）以上。よって、考えられる得点は'+L+'点以上'+mx+'点以下で、'+mx+' − '+L+' + 1 = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'通り'},explanationHtml:ex}}return null}},
  {id:'xt-prob-cards-split',label:'6枚のカードを2人で3枚ずつ分ける',method:'Aさんが取る3枚の組を書き出すと20通りあり、どれも同様に確からしい。Bさんの3枚は残りで決まる。',year:2025,file:'math_mondai',gen(H){
   const kind=['both12','noconsec','sumge','even'][H.R(0,3)];const m={kind};const [y,n]=COUNT['xt-prob-cards-split'](m),v=fr(y,n);
   const cond=kind==='both12'?'Aさんのカードに、1と2の両方がふくまれる':kind==='noconsec'?'Aさんの3枚のカードの中に、続いた2つの数（1と2、2と3のような組）がない':kind==='sumge'?'Aさんの3枚のカードの数の和が、Bさんの3枚のカードの数の和より3以上大きい':'Aさんの3枚のカードの数の和が偶数になる';
   const ok=t=>{const s=t[0]+t[1]+t[2];return kind==='both12'?t.includes(1)&&t.includes(2):kind==='noconsec'?(t[1]-t[0]>1&&t[2]-t[1]>1):kind==='sumge'?s-(21-s)>=3:s%2===0};
   const hits=[];for(let a=1;a<=6;a++)for(let b=a+1;b<=6;b++)for(let c=b+1;c<=6;c++)if(ok([a,b,c]))hits.push('{'+a+', '+b+', '+c+'}');
   const ex='Aさんが取る3枚の組は、{1, 2, 3}、{1, 2, 4}、…、{4, 5, 6} の20通り。'+(kind==='sumge'?'6枚の数の和は21なので、Aさんの和を s とするとBさんの和は 21 − s。s − (21 − s) ≧ 3 より s ≧ 12。':'')+'条件に合う組は、'+hits.join('、')+' の'+y+'通り。よって確率は '+y+'/20'+(v[1]===20?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'1、2、3、4、5、6 の数字を1つずつ書いた6枚のカードがある。この6枚をよくきって、Aさんが3枚を同時に取り、残りの3枚をBさんが取る。'+cond+'確率を求めよ。ただし、どのカードが取り出されることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-cube-walk',label:'立方体の頂点を辺にそって移動する点',method:'1回の移動で、いる頂点に集まる3本の辺から1本を選ぶので、2回で 3 × 3 通り、3回で 3 × 3 × 3 通りの移動のしかたがあり、どれも同様に確からしい。',year:2024,file:'math_mondai',gen(H){
   const kind=['back2','opp3','near3','face2'][H.R(0,3)];const m={kind};const [y,n]=COUNT['xt-prob-cube-walk'](m),v=fr(y,n);const k=kind==='back2'||kind==='face2'?2:3;
   const cond=kind==='back2'?'2回移動したあと、点Pが頂点Aにある':kind==='opp3'?'3回移動したあと、点Pが頂点Gにある':kind==='near3'?'3回移動したあと、点Pが頂点Bにある':'2回移動したあと、点Pが頂点Cにある';
   const ex=(k===2?'移動のしかたは全部で 3 × 3 = 9（通り）。':'移動のしかたは全部で 3 × 3 × 3 = 27（通り）。')+(kind==='back2'?'1回目にB、D、Eのどこに移っても、2回目にAへもどる辺は1本ずつなので、3 × 1 = 3（通り）。':kind==='face2'?'Cにとなり合う頂点はB、D、Gで、そのうちAととなり合うのはBとDの2つ。A→B→C、A→D→C の2通り。':kind==='opp3'?'Gへ行くには、3回とも、Aからはなれる向きに進む必要がある。1回目は3通り、2回目はもどらない2通り、3回目はGへ向かう1通りなので、3 × 2 × 1 = 6（通り）。':'Bへ3回で行く道すじを数える。A→B→A→B、A→B→C→B、A→B→F→B、A→D→A→B、A→D→C→B、A→E→A→B、A→E→F→B の7通り。')+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'立方体ABCD-EFGHがあり、辺AE、BF、CG、DHは底面ABCDに垂直である。点Pははじめ頂点Aにあり、1回の移動ごとに、そのときいる頂点に集まる3本の辺のうち1本をくじで選び、その辺にそってとなりの頂点へ移る。'+cond+'確率を求めよ。ただし、どの辺が選ばれることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-dice-product-digit',label:'2つの目の積の一の位の数',method:'6×6の表に積を書きこみ、一の位の数だけを見て数える。',year:2024,file:'math_mondai',gen(H){
   const dg=[0,5,6,4][H.R(0,3)];const m={dg};const [y,n]=COUNT['xt-prob-dice-product-digit'](m),v=fr(y,n);
   const hits=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if((a*b)%10===dg)hits.push('('+a+', '+b+')');
   const ex='a × b の一の位が'+dg+'になるのは、積が'+(dg===0?'10、20、30':dg===5?'5、15、25':dg===6?'6、16、36':'4、24')+'のいずれかになるとき。(a, b) の組は '+hits.join('、')+' の'+y+'通り。よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'大小2つのさいころを同時に1回投げ、大きいさいころの出た目の数をa、小さいさいころの出た目の数をbとする。積 a × b の一の位の数が'+dg+'になる確率を求めよ。'+DICE,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-grid-segment',label:'9個の格子点から2点を選んでできる線分の長さ',method:'2点の選び方は36通り。線分の長さを、横と縦の目もりの差から三平方の定理で求め、長さごとに本数を数える。',year:2025,file:'math_mondai',gen(H){
   const kind=['one','sqrt5','diag','ge2'][H.R(0,3)];const m={kind};const [y,n]=COUNT['xt-prob-grid-segment'](m),v=fr(y,n);
   const cond=kind==='one'?'選んだ2点を結ぶ線分の長さが1cmになる':kind==='sqrt5'?'選んだ2点を結ぶ線分の長さが√5cmになる':kind==='diag'?'選んだ2点を結ぶ線分の長さが、√2cm か 2√2cm のどちらかになる':'選んだ2点を結ぶ線分の長さが2cm以上になる';
   const ex='9個の点から2点を選ぶ選び方は、9 × 8 ÷ 2 = 36（通り）。線分の長さで分けると、1cm が12本、√2cm が8本、2cm が6本、√5cm が8本、2√2cm が2本（合わせて36本）。'+(kind==='one'?'長さ1cmは12本。':kind==='sqrt5'?'長さ√5cmは、横に2目もり・縦に1目もり（またはその逆）ずれた2点で8本。':kind==='diag'?'長さ√2cmの8本と2√2cmの2本で、8 + 2 = 10（本）。':'2cm以上は、2cm、√5cm、2√2cm の 6 + 8 + 2 = 16（本）。')+'よって確率は '+y+'/36'+(v[1]===36?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'縦、横ともに1cm間隔で、縦3列、横3列に並んだ9個の点がある。この9個の点から、くじで2点を選ぶ。'+cond+'確率を求めよ。ただし、どの2点が選ばれることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-roads',label:'行きと帰りの道をくじで選ぶ',method:'行きの道順と帰りの道順をそれぞれ（AB間の道, BC間の道）の組で表し、行きと帰りの組み合わせをすべて数える。',year:2024,file:'math_mondai',gen(H){
   const p=H.R(2,4),q=H.R(2,3),kind=['same','none','some'][H.R(0,2)];const m={p,q,kind};const [y,n]=COUNT['xt-prob-roads'](m),v=fr(y,n);const r=p*q;
   const cond=kind==='same'?'行きと帰りでまったく同じ道順になる':kind==='none'?'行きに通った道を、帰りに1本も通らない':'行きに通った道のうち、少なくとも1本を帰りにも通る';
   const ex='道順は、A町とB町の間の道の選び方'+p+'通りと、B町とC町の間の道の選び方'+q+'通りで、'+p+' × '+q+' = '+r+'（通り）。行きと帰りの道順の組み合わせは '+r+' × '+r+' = '+n+'（通り）。'+(kind==='same'?'帰りが行きとまったく同じになるのは、行きの道順1つにつき1通りなので'+r+'通り。':(kind==='none'?'':'行きに通った道を帰りに1本も通らない場合を先に数える。')+'帰りに、BC間は行きと別の'+(q-1)+'通り、AB間は行きと別の'+(p-1)+'通りを選ぶので、行きの道順1つにつき '+(q-1)+' × '+(p-1)+' = '+((p-1)*(q-1))+'（通り）。全部で '+r+' × '+((p-1)*(q-1))+' = '+(r*(p-1)*(q-1))+'（通り）。'+(kind==='some'?'少なくとも1本同じ道を通るのはその残りなので、'+n+' − '+(r*(p-1)*(q-1))+' = '+y+'（通り）。':''))+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'A町とB町の間には'+p+'本、B町とC町の間には'+q+'本の道があり、ほかに道はない。A町からB町を通ってC町まで行き、C町からB町を通ってA町までもどる。行きも帰りも、それぞれの区間で通る道をくじで1本ずつ選ぶとき、'+cond+'確率を求めよ。ただし、どの道が選ばれることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-trimmed-mean',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'最高点と最低点を除いた平均で決める得点',method:'最高点と最低点を1つずつ除いた残りの値の合計を、残りの個数でわる。わからない値があるときは、合計の関係から求める。',year:2025,file:'math_mondai',gen(H){
   for(let t=0;t<600;t++){const n=[5,6,7][H.R(0,2)],kind=['calc','unknown'][H.R(0,1)],v=[];for(let i=0;i<n;i++)v.push(H.R(12,19)/2);const s=v.slice().sort((a,b)=>a-b);if(s[0]===s[1]||s[n-1]===s[n-2])continue;const mid=s.slice(1,n-1),k=n-2,sum=mid.reduce((a,b)=>a+b,0),avg=sum/k;if(Math.round(avg*100)!==avg*100)continue;
    const f=x=>x.toFixed(1);let ui=-1;if(kind==='unknown'){const c=[];v.forEach((x,i)=>{if(x>s[0]&&x<s[n-1])c.push(i)});if(!c.length)continue;ui=c[H.R(0,c.length-1)]}
    const m={v,kind,ui};const x=SOLVE['xt-data-trimmed-mean'](m);const fa=a=>String(Math.round(a*100)/100);
    const rule='最高点と最低点をそれぞれ1つずつ除いた'+k+'人の得点の平均値を、演技の得点とする';
    if(kind==='calc'){const q=n+'人の審査員が、ある演技をそれぞれ10点満点で採点したところ、次のようになった。<br>'+v.map(f).join('、')+'（点）<br>'+rule+'。この演技の得点を求めよ。';
     const ex='最高点の'+f(s[n-1])+'点と最低点の'+f(s[0])+'点を除くと、残りは '+mid.map(f).join('、')+'。合計は'+fa(sum)+'点なので、平均値は '+fa(sum)+' ÷ '+k+' = '+x;
     return {model:m,questionHtml:q,answer:{value:x,text:x+'点'},explanationHtml:ex}}
    const shown=v.map((a,i)=>i===ui?'x':f(a));const q=n+'人の審査員が、ある演技をそれぞれ10点満点で採点した。'+rule+'。次の得点のうち1つは x 点と表してあり、x 点は最高点でも最低点でもなかった。<br>'+shown.join('、')+'（点）<br>この演技の得点が'+fa(avg)+'点であったとき、x の値を求めよ。';
    const others=mid.slice();others.splice(others.indexOf(v[ui]),1);const os=others.reduce((a,b)=>a+b,0);
    const ex='x は最高点でも最低点でもないので、最高点は'+f(s[n-1])+'点、最低点は'+f(s[0])+'点。残りの'+k+'人の合計は '+fa(avg)+' × '+k+' = '+fa(sum)+'（点）で、x 以外の'+(k-1)+'人の合計は'+fa(os)+'点。よって x = '+fa(sum)+' − '+fa(os)+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'点'},explanationHtml:ex}}return null}},
  {id:'xt-prob-coin-odd-one',label:'3人が硬貨を投げて1人だけちがう面の人を決める',method:'3人の硬貨の表裏の出方は 2 × 2 × 2 = 8 通りで、どれも同様に確からしい。1人だけちがう面になる出方を数える。',year:2024,file:'math_mondai',gen(H){
   const kind=['decide','awin','none','twoh'][H.R(0,3)];const m={kind};const [y,n]=COUNT['xt-prob-coin-odd-one'](m),v=fr(y,n);
   const cond=kind==='decide'?'1回で1人が決まる':kind==='awin'?'1回でAさんに決まる':kind==='none'?'1回では決まらない':'表がちょうど2枚出て、1回で1人が決まる';
   const ex='3人の表裏の出方は 2 × 2 × 2 = 8（通り）。（表, 表, 裏）のように1人だけちがう面になるのは、ちがう面の人がA、B、Cの3通りで、そのそれぞれについて、その人だけ表か、その人だけ裏かの2通りがあるので 3 × 2 = 6（通り）。'+(kind==='decide'?'よって6通り。':kind==='awin'?'このうちAさんだけがちがう面になるのは、（Aが表、ほかが裏）と（Aが裏、ほかが表）の2通り。':kind==='none'?'決まらないのは、3人とも同じ面になる（表, 表, 表）（裏, 裏, 裏）の2通り。':'表がちょうど2枚のときは、裏の1人に決まるので、裏の人の選び方で3通り。')+'よって確率は '+y+'/8'+(v[1]===8?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'Aさん、Bさん、Cさんの3人が、それぞれ1枚ずつ硬貨を同時に投げる。3人のうち1人だけがほかの2人とちがう面を出したとき、その人を係に決める。それ以外のときは決まらない。'+cond+'確率を求めよ。ただし、どの硬貨も表と裏が出ることは同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-ball-opposite',label:'取り出した玉とちがう色の玉を加えてもどす',method:'1回目に取り出した玉の色で、2回目に袋に入っている玉の数が変わる。玉をすべて区別して、1回目と2回目の取り出し方の組を数える。',year:2025,file:'math_mondai',gen(H){
   const r=H.R(1,4),w=H.R(1,4);if(r+w>6)return null;const kind=['red','same'][H.R(0,1)];const m={r,w,kind};const [y,n]=COUNT['xt-prob-ball-opposite'](m),v=fr(y,n);if(y===0||y===n)return null;
   const A=r+w,B=A+1;const cond=kind==='red'?'2回目に取り出した玉が赤玉である':'1回目と2回目に取り出した玉が同じ色である';
   const ex='玉をすべて区別すると、1回目の取り出し方は'+A+'通り。2回目は袋の玉が'+B+'個になるので、取り出し方は全部で '+A+' × '+B+' = '+n+'（通り）。'+(kind==='red'?'1回目に赤玉（'+r+'通り）のとき、白玉を1個加えるので袋の赤玉は'+r+'個で、'+r+' × '+r+' = '+(r*r)+'（通り）。1回目に白玉（'+w+'通り）のとき、赤玉を1個加えるので袋の赤玉は'+(r+1)+'個で、'+w+' × '+(r+1)+' = '+(w*(r+1))+'（通り）。合わせて'+y+'通り。':'1回目に赤玉（'+r+'通り）のとき、袋の赤玉は'+r+'個のままなので、2回目も赤玉は '+r+' × '+r+' = '+(r*r)+'（通り）。1回目に白玉（'+w+'通り）のとき、袋の白玉は'+w+'個のままなので、2回目も白玉は '+w+' × '+w+' = '+(w*w)+'（通り）。合わせて'+y+'通り。')+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'袋の中に赤玉が'+r+'個、白玉が'+w+'個入っている。この袋から玉を1個取り出し、取り出した玉を袋にもどすとともに、取り出した玉とはちがう色の玉を1個袋に加える。よくかき混ぜてから、もう一度袋から玉を1個取り出す。'+cond+'確率を求めよ。ただし、どの玉が取り出されることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-whisker',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'範囲と四分位範囲から箱ひげ図のひげの長さを求める',method:'最大値 = 最小値 + 範囲、第3四分位数 = 第1四分位数 + 四分位範囲 を使って、箱ひげ図の5つの値をそろえる。',year:2025,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const mn=H.R(5,20),l=H.R(2,8),b1=H.R(2,8),b2=H.R(2,8),r=H.R(2,10);const q1=mn+l,md=q1+b1,q3=md+b2,mx=q3+r;const R=mx-mn,I=q3-q1;const kind=['right','q3'][H.R(0,1)];const m={mn,q1,R,I,md,kind};const x=SOLVE['xt-data-whisker'](m);
    const q='ある学級の生徒のハンドボール投げの記録を箱ひげ図に表すと、最小値は'+mn+'m、第1四分位数は'+q1+'m、中央値は'+md+'mで、範囲は'+R+'m、四分位範囲は'+I+'mであった。'+(kind==='right'?'この箱ひげ図で、第3四分位数から最大値までのひげの長さは何mか求めよ。':'このとき、記録の第3四分位数と最大値の差は何mか求めよ。');
    const ex='最大値は 最小値 + 範囲 = '+mn+' + '+R+' = '+mx+'（m）。第3四分位数は 第1四分位数 + 四分位範囲 = '+q1+' + '+I+' = '+q3+'（m）。よって、求める長さは '+mx+' − '+q3+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'m'},explanationHtml:ex}}return null}},
  {id:'xt-prob-two-sided-cards',label:'表と裏に数を書いたカードを投げる',method:'3枚のカードそれぞれについて、上になる面が2通りずつあるので、出方は 2 × 2 × 2 = 8 通り。8通りを書き出して、上の面の数の和を調べる。',year:2025,file:'math_mondai',gen(H){
   const C=[[[1,4],[2,5],[3,6]],[[1,6],[2,5],[3,4]],[[1,2],[3,4],[5,6]],[[0,1],[2,3],[4,5]]][H.R(0,3)],kind=['even','ge','prime'][H.R(0,2)];const tot=C.reduce((a,c)=>a+c[0]+c[1],0)/2;const k=Math.round(tot)+H.R(0,1);const m={C,kind,k};const [y,n]=COUNT['xt-prob-two-sided-cards'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond=kind==='even'?'上の面に書かれた3つの数の和が偶数になる':kind==='ge'?'上の面に書かれた3つの数の和が'+k+'以上になる':'上の面に書かれた3つの数の和が素数になる';
   const list=[];for(const a of C[0])for(const b of C[1])for(const c of C[2])list.push('('+a+', '+b+', '+c+')の和 '+(a+b+c));
   const ok=t=>{const s=t;if(kind==='even')return s%2===0;if(kind==='ge')return s>=k;if(s<2)return false;for(let d=2;d*d<=s;d++)if(s%d===0)return false;return true};
   const hits=[];for(const a of C[0])for(const b of C[1])for(const c of C[2])if(ok(a+b+c))hits.push(a+b+c);
   const ex='上の面の出方は 2 × 2 × 2 = 8（通り）で、上の面の数（A, B, C）とその和は、'+list.join('、')+'。このうち条件に合うのは'+y+'通り（和が '+hits.join('、')+'）。よって確率は '+y+'/8'+(v[1]===8?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'3枚のカードA、B、Cがあり、Aの表には'+C[0][0]+'、裏には'+C[0][1]+'、Bの表には'+C[1][0]+'、裏には'+C[1][1]+'、Cの表には'+C[2][0]+'、裏には'+C[2][1]+'が書かれている。この3枚のカードを同時に投げるとき、'+cond+'確率を求めよ。ただし、どのカードも表と裏が出ることは同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-cards-sum-of-two',label:'3枚のうち1枚の数が残り2枚の数の和になる',method:'取り出す3枚の組をすべて書き出し、いちばん大きい数が、ほかの2つの数の和になっている組を数える。',year:2024,file:'math_mondai',gen(H){
   const nmax=H.R(5,7),kind=['sum','nosum'][H.R(0,1)];const m={nmax,kind};const [y,n]=COUNT['xt-prob-cards-sum-of-two'](m),v=fr(y,n);
   const hits=[];for(let a=1;a<=nmax;a++)for(let b=a+1;b<=nmax;b++){const c=a+b;if(c<=nmax)hits.push('{'+a+', '+b+', '+c+'}')}
   const nums=[];for(let i=1;i<=nmax;i++)nums.push(i);
   const ex=nmax+'枚から3枚を取り出す組は、全部で'+n+'通り。1枚の数がほかの2枚の数の和になるとき、その数は3枚の中でいちばん大きい。そうなる組は '+hits.join('、')+' の'+hits.length+'通り。'+(kind==='sum'?'':'したがって、そうならない組は '+n+' − '+hits.length+' = '+y+'（通り）。')+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:nums.join('、')+' の数字を1つずつ書いた'+nmax+'枚のカードがある。このカードをよくきって、同時に3枚取り出すとき、取り出した3枚のうち1枚の数が、ほかの2枚の数の和'+(kind==='sum'?'になる':'にならない')+'確率を求めよ。ただし、どのカードが取り出されることも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-weekdays',label:'2人がそれぞれ曜日を1日選ぶ',method:'2人の選び方を（Aさんの曜日, Bさんの曜日）の組で表すと、全部で 5 × 5 = 25 通りあり、どれも同様に確からしい。',year:2024,file:'math_mondai',gen(H){
   const kind=['same','adj','gap'][H.R(0,2)];const m={kind};const [y,n]=COUNT['xt-prob-weekdays'](m),v=fr(y,n);const D=['月','火','水','木','金'];
   const cond=kind==='same'?'2人が同じ曜日を選ぶ':kind==='adj'?'2人が選んだ曜日がとなり合う（月と火のように1日ちがい）':'2人が選んだ曜日の間が2日以上あく（月と木のように3日以上ちがう）';
   const ex='2人の選び方は 5 × 5 = 25（通り）。'+(kind==='same'?'同じ曜日になるのは、月月、火火、水水、木木、金金 の5通り。':kind==='adj'?'となり合うのは、（月, 火）（火, 水）（水, 木）（木, 金）の4組で、AさんとBさんを入れかえた場合もあるので 4 × 2 = 8（通り）。':'3日以上ちがうのは、（月, 木）（月, 金）（火, 金）の3組で、入れかえた場合もあるので 3 × 2 = 6（通り）。')+'よって確率は '+y+'/25'+(v[1]===25?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'AさんとBさんが、月曜日から金曜日までの5日間のうち、図書館に行く日をそれぞれ1日ずつくじで選ぶ。'+cond+'確率を求めよ。ただし、それぞれがどの曜日を選ぶことも同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-stairs-coin',label:'硬貨の表裏で階段を上る',method:'硬貨を投げる回数ごとに、表と裏の出方を樹形図で書き出し、上った段数の合計を調べる。',year:2025,file:'math_mondai',gen(H){
   const n=H.R(3,4),u=[[2,1],[3,1],[2,0]][H.R(0,2)],k0=H.R(0,1);const tot=[];for(let b=0;b<2**n;b++){let s=0;for(let i=0;i<n;i++)s+=(b>>i&1)?u[0]:u[1];tot.push(s)}const vals=[...new Set(tot)].sort((a,b)=>a-b);const k=vals[1+H.R(0,Math.max(0,vals.length-3))];const kind=['eq','ge'][k0];const m={n,u,k,kind};const [y,N]=COUNT['xt-prob-stairs-coin'](m),v=fr(y,N);if(y===0||y===N)return null;
   const rule='表が出たら'+u[0]+'段上り、裏が出たら'+(u[1]?u[1]+'段上る':'その場にとどまる');
   const cond=kind==='eq'?'ちょうど'+k+'段目にいる':k+'段目以上にいる';
   const byH=[];for(let h=0;h<=n;h++){const st=h*u[0]+(n-h)*u[1];let c=1;for(let i=0;i<h;i++)c=c*(n-i)/(i+1);byH.push([h,st,c])}
   const ok=st=>kind==='eq'?st===k:st>=k;const used=byH.filter(x=>ok(x[1]));
   const ex='表と裏の出方は全部で 2 の'+n+'乗 = '+N+'（通り）。表が出た回数で上った段数が決まり、'+byH.map(x=>'表'+x[0]+'回なら'+x[1]+'段（'+x[2]+'通り）').join('、')+'。'+cond.replace('いる','いるの')+'は、'+used.map(x=>'表'+x[0]+'回の'+x[2]+'通り').join('と')+'で、合わせて'+y+'通り。よって確率は '+y+'/'+N+(v[1]===N?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:'階段の0段目にいるAさんが、硬貨を1回投げるごとに、'+rule+'。硬貨を'+n+'回投げたあとに、Aさんが'+cond+'確率を求めよ。ただし、硬貨の表と裏が出ることは同様に確からしいものとする。',answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-count-from-correction',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'1人の記録を直したときの平均値の変化から人数を求める',method:'1人の記録が何点ふえたかで、合計がふえた点数がわかる。平均値の変化 × 人数 = 合計の変化 を使う。',year:2025,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const n=[20,24,25,30,32,35,40][H.R(0,6)],dm=[0.2,0.25,0.3,0.4,0.5][H.R(0,4)],D=Math.round(n*dm*100)/100;if(!Number.isInteger(D)||D<4||D>30)continue;const a=H.R(10,60-D);const b=a+D;const m={a,b,dm};const x=SOLVE['xt-data-count-from-correction'](m);if(x!==n)continue;
    const q='あるクラスで小テストを行い、全員の得点の平均値を求めた。その後、1人の得点を'+a+'点と記録していたのはまちがいで、正しくは'+b+'点であることがわかった。正しい得点で計算し直すと、平均値は'+dm+'点高くなった。このクラスの人数を求めよ。';
    const ex='1人の得点が '+b+' − '+a+' = '+D+'（点）ふえたので、合計点は'+D+'点ふえた。平均値は 合計点 ÷ 人数 なので、平均値の変化 × 人数 = 合計の変化。人数を n 人とすると '+dm+' × n = '+D+'。よって n = '+D+' ÷ '+dm+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'人'},explanationHtml:ex}}return null}},
  {id:'xt-data-quartile-class',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'度数分布表で第1四分位数・第3四分位数がふくまれる階級',method:'データを中央値で前半と後半に分け、それぞれの中央値の位置を累積度数でさがす。',year:2025,file:'math_mondai',gen(H){
   const [what,u,w]=[['通学時間','分',10],['1週間の読書時間','分',30],['ハンドボール投げの記録','m',5]][H.R(0,2)];const N=[20,24,28,32,36][H.R(0,4)],which=['q1','q3'][H.R(0,1)];
   let c=null;for(let t=0;t<400&&!c;t++){const x=[0,0,0,0,0];for(let i=0;i<N;i++){const r=H.R(0,99);x[r<12?0:r<35?1:r<62?2:r<85?3:4]++}if(x.every(v=>v>0)&&SOLVE['xt-data-quartile-class']({c:x,w,u,which})!=='NG')c=x}if(!c)return null;
   const m={c,w,u,which};const ans=SOLVE['xt-data-quartile-class'](m);const acc=[];c.reduce((a,b,i)=>(acc[i]=a+b),0);const h=N/2,p1=which==='q1'?h/2:h+h/2;
   const rows=c.map((v,i)=>'<tr><td>'+(i*w)+'以上 '+((i+1)*w)+'未満</td><td>'+v+'</td></tr>').join('');const nm=which==='q1'?'第1四分位数':'第3四分位数';
   return {model:m,questionHtml:'次の表は、ある中学校の'+N+'人の生徒の'+what+'を調べ、度数分布表にまとめたものである。<table><tr><th>階級（'+u+'）</th><th>度数（人）</th></tr>'+rows+'<tr><td>計</td><td>'+N+'</td></tr></table>'+nm+'がふくまれる階級を答えよ。',
    answer:{value:ans,text:ans},explanationHtml:N+'人を小さい順に並べると、中央値で前半'+h+'人と後半'+h+'人に分かれる。'+nm+'は'+(which==='q1'?'前半':'後半')+h+'人の中央値なので、小さい方から'+p1+'番目と'+(p1+1)+'番目の値の平均。累積度数は '+acc.join('、')+' なので、どちらも同じ階級に入る。答え '+ans}}},
  {id:'xt-prob-card-and-die',label:'カードとさいころで決まる2つの数',method:'カードの数とさいころの目の組を表に書き、条件に合う組をカードの数ごとに数える。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<200;t++){const N=[5,6,8,9][H.R(0,3)],kind=['sum','div','mul'][H.R(0,2)];let k=0;if(kind==='sum')k=H.R(4,N+4);if(kind==='mul')k=[3,4,6][H.R(0,2)];const m={N,kind,k};const [y,n]=COUNT['xt-prob-card-and-die'](m),v=fr(y,n);if(y<2||y===n)continue;
    const cond=kind==='sum'?'a + b = '+k+' となる':kind==='div'?'a が b の倍数となる':'a × b が'+k+'の倍数となる';
    const L=[];for(let a=1;a<=N;a++){const bs=[];for(let b=1;b<=6;b++)if(OKCD(m,a,b))bs.push(b);if(bs.length)L.push('a = '+a+' のとき b = '+bs.join('、')+' の'+bs.length+'通り')}
    const q='1から'+N+'までの数が1つずつ書かれた'+N+'枚のカードが入った袋がある。この袋から1枚のカードを取り出し、そのカードに書かれた数を a とする。また、1つのさいころを1回投げ、出た目の数を b とする。このとき、'+cond+'確率を求めよ。ただし、どのカードが取り出されることも、さいころのどの目が出ることも同様に確からしいものとする。';
    const ex='カードの取り出し方は'+N+'通り、さいころの目の出方は6通りなので、a と b の組は全部で '+N+' × 6 = '+n+'（通り）。このうち、'+cond.replace('となる','となるのは')+'、'+'<br>'+L.join('<br>')+'<br>合わせて'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-prob-grid-two-cells',label:'ます目から2つのますを選んで色をぬる',method:'選び方の全部を数えてから、横にとなり合う組、縦にとなり合う組、ななめに頂点だけで接する組のように分けて数える。',year:2023,file:'math_mondai',gen(H){
   const sz=[[3,3],[2,3],[2,4],[3,4]][H.R(0,3)],r=sz[0],c=sz[1],kind=['side','line','touch','apart'][H.R(0,3)];const m={r,c,kind};const [y,n]=COUNT['xt-prob-grid-two-cells'](m),v=fr(y,n);if(y===0||y===n)return null;
   const cond={side:'選んだ2つのますが、1つの辺で接する',line:'選んだ2つのますが、同じ行または同じ列にある',touch:'選んだ2つのますが、辺または頂点で接する',apart:'選んだ2つのますが、辺でも頂点でも接しない'}[kind];
   const sh=r*(c-1),sv=(r-1)*c,dg=2*(r-1)*(c-1),rw=r*c*(c-1)/2,cl=c*r*(r-1)/2;
   const body={side:'横にとなり合う組が '+r+' × '+(c-1)+' = '+sh+'（組）、縦にとなり合う組が '+(r-1)+' × '+c+' = '+sv+'（組）で、合わせて'+y+'組',
    line:'同じ行にある組は1つの行に'+(c*(c-1)/2)+'組ずつで '+rw+' 組、同じ列にある組は1つの列に'+(r*(r-1)/2)+'組ずつで '+cl+' 組なので、合わせて'+y+'組',
    touch:'辺で接する組が、横に '+sh+' 組、縦に '+sv+' 組。頂点だけで接する組が、縦横2つずつのますの1つのまとまりに2組ずつで '+dg+' 組。合わせて'+y+'組',
    apart:'辺で接する組が '+(sh+sv)+' 組、頂点だけで接する組が '+dg+' 組なので、接しない組は '+n+' − '+(sh+sv+dg)+' = '+y+'（組）'}[kind];
   const q='縦に'+r+'行、横に'+c+'列の、合わせて'+(r*c)+'個の同じ大きさの正方形のますが並んでいる。この中から、くじを使って同時に2つのますを選び、色をぬる。このとき、'+cond+'確率を求めよ。ただし、どの2つのますが選ばれることも同様に確からしいものとする。';
   const ex=(r*c)+'個のますから2つを選ぶ選び方は、全部で '+(r*c)+' × '+(r*c-1)+' ÷ 2 = '+n+'（通り）。このうち、'+body+'。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-cards-remainder',label:'2枚のカードの大きい数を小さい数でわった余り',method:'取り出す2枚の組を、小さい方の数ごとに書き出し、それぞれ大きい数を小さい数でわった余りを調べる。',year:2022,file:'math_mondai',gen(H){
   for(let t=0;t<200;t++){const lo=H.R(1,3),cnt=[5,6][H.R(0,1)],hi=lo+cnt-1,r=H.R(0,2);const m={lo,hi,r};const [y,n]=COUNT['xt-prob-cards-remainder'](m),v=fr(y,n);if(y<2||y===n)continue;
    const P=[];for(let a=lo;a<=hi;a++)for(let b=a+1;b<=hi;b++)if(b%a===r)P.push('{'+a+'、'+b+'}');
    const cond=r===0?'大きい方の数を小さい方の数でわったとき、わり切れる':'大きい方の数を小さい方の数でわったときの余りが'+r+'になる';
    const q=lo+'、'+Array.from({length:cnt-1},(_,i)=>lo+1+i).join('、')+' の数が1つずつ書かれた'+cnt+'枚のカードが入った袋がある。この袋から同時に2枚のカードを取り出すとき、取り出した2枚のカードに書かれた数のうち、'+cond+'確率を求めよ。ただし、どのカードが取り出されることも同様に確からしいものとする。';
    const ex=cnt+'枚から2枚を取り出す取り出し方は、全部で '+cnt+' × '+(cnt-1)+' ÷ 2 = '+n+'（通り）。このうち、'+cond.replace(/(わり切れる|になる)$/,'$1のは')+'、'+P.join('、')+'の'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-prob-solid-vertices',label:'立体の2つの頂点を選んで結ぶ線分',method:'2つの頂点の選び方を全部数えてから、結んだ線分が辺になる組、面の対角線になる組などに分けて数える。',year:2024,file:'math_mondai',gen(H){
   const sol=['cube','pyramid','prism'][H.R(0,2)];const kinds=sol==='cube'?['edge','face','space']:['edge','notedge'];const kind=kinds[H.R(0,kinds.length-1)];const m={sol,kind};const [y,n]=COUNT['xt-prob-solid-vertices'](m),v=fr(y,n);if(y===0||y===n)return null;
   const S=SOLIDV[sol];const V=S.v.length,E=S.e.length;
   const cond={edge:'結んだ線分が、この立体の辺になる',notedge:'結んだ線分が、この立体の辺にならない',face:'結んだ線分が、立方体の面の対角線になる',space:'結んだ線分が、立方体のどの面の上にもない'}[kind];
   const body={edge:'このうち辺になるのは、辺の数と同じ'+E+'通り',notedge:'このうち辺になるのは'+E+'通りなので、辺にならないのは '+n+' − '+E+' = '+y+'（通り）',
    face:'このうち、面の対角線は1つの面に2本ずつあり、面は6つあるので 2 × 6 = '+y+'（通り）',space:'このうち、辺が12通り、面の対角線が 2 × 6 = 12（通り）なので、どの面の上にもない線分は '+n+' − 12 − 12 = '+y+'（通り）'}[kind];
   const q=S.desc+'この立体の'+V+'個の頂点から、くじで2つの頂点を選び、その2つの頂点を結ぶ。このとき、'+cond+'確率を求めよ。ただし、どの2つの頂点が選ばれることも同様に確からしいものとする。';
   const ex='2つの頂点の選び方は、全部で '+V+' × '+(V-1)+' ÷ 2 = '+n+'（通り）。'+body+'。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-number-multiples',label:'番号のカードを1枚ひいたときの倍数',method:'aの倍数、bの倍数の個数をそれぞれ数え、両方の倍数（最小公倍数の倍数）を2回数えないように考える。',year:2023,file:'math_mondai',gen(H){
   const [a,b]=[[2,3],[3,4],[3,5],[2,5],[4,6],[4,5]][H.R(0,5)],N=[20,24,30,36,40][H.R(0,4)],kind=['or','neither','only'][H.R(0,2)];const m={N,a,b,kind};const [y,n]=COUNT['xt-prob-number-multiples'](m),v=fr(y,n);if(y===0||y===n)return null;
   const L=a*b/((x,z)=>{while(z){[x,z]=[z,x%z]}return x})(a,b);const na=Math.floor(N/a),nb=Math.floor(N/b),nl=Math.floor(N/L),or=na+nb-nl;
   const cond={or:a+'の倍数または'+b+'の倍数である',neither:a+'の倍数でも'+b+'の倍数でもない',only:a+'の倍数であるが、'+b+'の倍数ではない'}[kind];
   const body={or:a+'の倍数または'+b+'の倍数であるのは '+na+' + '+nb+' − '+nl+' = '+y+'（枚）',neither:a+'の倍数または'+b+'の倍数であるのは '+na+' + '+nb+' − '+nl+' = '+or+'（枚）なので、どちらの倍数でもないのは '+N+' − '+or+' = '+y+'（枚）',only:a+'の倍数のうち、'+b+'の倍数でもあるものを除いて '+na+' − '+nl+' = '+y+'（枚）'}[kind];
   const q='1から'+N+'までの整数が1つずつ書かれた'+N+'枚のカードがある。このカードをよくきって1枚をひくとき、ひいたカードに書かれた数が'+cond+'確率を求めよ。ただし、どのカードをひくことも同様に確からしいものとする。';
   const ex='1から'+N+'までの整数のうち、'+a+'の倍数は'+na+'個、'+b+'の倍数は'+nb+'個、'+a+'と'+b+'の両方の倍数（'+L+'の倍数）は'+nl+'個。'+body+'。よって確率は '+y+'/'+N+(v[1]===N?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-merge-mode',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'2つの組の度数分布表を合わせたときの最頻値',method:'階級ごとに2つの組の度数を合計して全体の度数分布表をつくり、度数がもっとも多い階級の階級値を答える。',year:2024,file:'math_mondai',gen(H){
   const [what,u,w,lo]=pick2(H,[['通学時間','分',10,0],['1日の家庭学習の時間','分',20,0],['ハンドボール投げの記録','m',5,10],['1週間の読書時間','分',30,0]]);
   const top=a=>{const M=Math.max(...a);return a.filter(x=>x===M).length===1?a.indexOf(M):-1};
   for(let t=0;t<800;t++){const A=Array.from({length:5},()=>H.R(0,9)),B=Array.from({length:5},()=>H.R(0,9));const nA=A.reduce((s,x)=>s+x,0),nB=B.reduce((s,x)=>s+x,0);if(nA<18||nA>32||nB<18||nB>32)continue;
    const C=A.map((x,k)=>x+B[k]);const ia=top(A),ib=top(B),ic=top(C);if(ia<0||ib<0||ic<0||ic===ia||ic===ib)continue;
    const m={A,B,w,lo};const x=SOLVE['xt-data-merge-mode'](m);if(x!==lo+w*ic+w/2)continue;
    const rows=A.map((v,k)=>'<tr><td>'+(lo+w*k)+'以上 '+(lo+w*(k+1))+'未満</td><td>'+v+'</td><td>'+B[k]+'</td></tr>').join('');
    const q='次の表は、ある中学校の1組'+nA+'人と2組'+nB+'人の'+what+'を調べ、度数分布表にまとめたものである。1組と2組を合わせた'+(nA+nB)+'人の記録の最頻値を求めよ。<table><tr><th>階級（'+u+'）</th><th>1組（人）</th><th>2組（人）</th></tr>'+rows+'<tr><td>計</td><td>'+nA+'</td><td>'+nB+'</td></tr></table>';
    const ex='階級ごとに1組と2組の度数をたすと、小さい階級から順に '+C.join('人、')+'人になる。度数がもっとも多いのは '+(lo+w*ic)+u+'以上'+(lo+w*ic+w)+u+'未満の階級（'+C[ic]+'人）で、1組だけ、2組だけの最頻値の階級とはちがう。最頻値はこの階級の階級値なので ('+(lo+w*ic)+' + '+(lo+w*ic+w)+') ÷ 2 = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:num(x)+u},explanationHtml:ex}}return null}},
  {id:'xt-prob-bag-three',label:'袋から3個の玉を同時に取り出す',method:'玉に番号をつけて区別し、3個の組を書き出して全部の数を求めてから、条件に合う組を色ごとに数える。',year:2023,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const r=H.R(2,4),w=H.R(2,3);if(r+w>6)continue;const kind=['two-red','at-least-white','same'][H.R(0,2)];const m={r,w,kind};const [y,n]=COUNT['xt-prob-bag-three'](m),v=fr(y,n);if(y===0||y===n)continue;if(kind==='same'&&w<3)continue;
    const C2=x=>x*(x-1)/2,C3=x=>x*(x-1)*(x-2)/6,N=r+w;
    const cond={'two-red':'赤玉がちょうど2個である','at-least-white':'白玉が少なくとも1個ふくまれる','same':'3個とも同じ色である'}[kind];
    const body={'two-red':'赤玉2個の選び方が'+C2(r)+'通り、白玉1個の選び方が'+w+'通りなので '+C2(r)+' × '+w+' = '+y+'（通り）',
     'at-least-white':'白玉が1個もふくまれない（3個とも赤玉の）取り出し方は'+C3(r)+'通りなので、白玉が少なくとも1個ふくまれるのは '+n+' − '+C3(r)+' = '+y+'（通り）',
     'same':'3個とも赤玉が'+C3(r)+'通り、3個とも白玉が'+C3(w)+'通りで、合わせて'+y+'通り'}[kind];
    const q='袋の中に、赤玉が'+r+'個、白玉が'+w+'個、合わせて'+N+'個の玉が入っている。この袋から同時に3個の玉を取り出すとき、取り出した3個のうち'+cond+'確率を求めよ。ただし、どの玉が取り出されることも同様に確からしいものとする。';
    const ex='赤玉を R1〜R'+r+'、白玉を W1〜W'+w+' と区別すると、'+N+'個から3個を取り出す取り出し方は全部で'+n+'通り。このうち、'+body+'。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-prob-octagon-triangle',label:'正八角形の頂点から3点を選んでできる三角形',method:'3点の選び方を全部数えてから、直径になる2点をふくむかどうか、頂点から等しい距離にある2点かどうかで分けて数える。',year:2024,file:'math_mondai',gen(H){
   const kind=['right','iso','rightiso'][H.R(0,2)];const m={kind};const [y,n]=COUNT['xt-prob-octagon-triangle'](m),v=fr(y,n);
   const cond={right:'直角三角形になる',iso:'二等辺三角形になる',rightiso:'直角二等辺三角形になる'}[kind];
   const body={right:'正八角形の8つの頂点は1つの円周上にあり、直径の両端になる2点をふくむとき、半円の弧に対する円周角が90°になるので直角三角形になる。直径は4本あり、残りの1点の選び方は6通りなので 4 × 6 = '+y+'（通り）',
    iso:'二等辺三角形の頂角になる頂点を1つ決めると、その頂点から左右に同じ数だけ進んだ2点の組が3通りある。頂角になる頂点は8通りなので 8 × 3 = '+y+'（通り）。正三角形はできないので、重なりはない',
    rightiso:'直径の両端の2点と、その直径からもっともはなれた頂点を選ぶと直角二等辺三角形になる。直径は4本あり、それぞれに2通りずつあるので 4 × 2 = '+y+'（通り）'}[kind];
   const q='正八角形ABCDEFGHの8つの頂点から、くじで3つの頂点を選び、その3点を頂点とする三角形をつくる。このとき、'+cond+'確率を求めよ。ただし、どの3つの頂点が選ばれることも同様に確からしいものとする。';
   const ex='8つの頂点から3つを選ぶ選び方は、全部で '+n+' 通り。このうち、'+body+'。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-above-mean',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'平均値より大きい記録の人数',method:'すべての値の合計を人数でわって平均値を求め、平均値より大きい値を数える。',year:2023,file:'math_mondai',gen(H){
   const [what,u]=pick2(H,[['1か月に読んだ本の冊数','冊'],['小テストの得点','点'],['1週間に運動した日数','日'],['ハンドボール投げの記録','m']]);
   for(let t=0;t<500;t++){const N=[8,9,10][H.R(0,2)];const lo=u==='日'?0:u==='冊'?0:u==='点'?2:10,hi=u==='日'?7:u==='冊'?12:u==='点'?10:30;const v=Array.from({length:N},()=>H.R(lo,hi));const S=v.reduce((a,b)=>a+b,0);if(S%N)continue;const M=S/N;
    const m={v};const x=SOLVE['xt-data-above-mean'](m);if(x<2||x>N-2)continue;if(v.includes(M)===false&&H.R(0,1))continue;
    const q='次のデータは、ある'+N+'人の'+what+'を調べたものである。'+v.join('、')+'（'+u+'）　記録が平均値より大きい人は何人か求めよ。';
    const big=v.filter(z=>z>M);
    const ex='合計は '+v.join(' + ')+' = '+S+' なので、平均値は '+S+' ÷ '+N+' = '+M+'（'+u+'）。'+M+u+'より大きい値は '+big.join('、')+' で、平均値以下の人が'+(N-x)+'人いるので、平均値より大きい人は '+N+' − '+(N-x)+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'人'},explanationHtml:ex}}return null}},
  {id:'xt-prob-pairs',label:'くじで2人ずつの組をつくる',method:'Aさんと組になる人を先に決めると考える。Aさん以外の人がAさんの相手になることは同様に確からしい。',year:2024,file:'math_mondai',gen(H){
   const N=[4,6][H.R(0,1)];const kinds=N===4?['AB','notAB']:['AB','notAB','ABCD'];const kind=kinds[H.R(0,kinds.length-1)];const m={N,kind};const [y,n]=COUNT['xt-prob-pairs'](m),v=fr(y,n);
   const ppl='ABCDEF'.slice(0,N).split('');
   const cond={AB:'AさんとBさんが同じ組になる',notAB:'AさんとBさんが別の組になる',ABCD:'AさんとBさんが同じ組になり、さらにCさんとDさんも同じ組になる'}[kind];
   const body=N===4?{AB:'組の分け方は、Aさんの相手がBさん、Cさん、Dさんのどれかで決まるので全部で3通り。AさんとBさんが同じ組になるのは1通り',notAB:'組の分け方は、Aさんの相手がBさん、Cさん、Dさんのどれかで決まるので全部で3通り。AさんとBさんが別の組になるのは、Aさんの相手がCさんかDさんの2通り'}[kind]
    :{AB:'Aさんの相手の決め方が5通り、残り4人の組の分け方がそれぞれ3通りなので、組の分け方は全部で 5 × 3 = 15（通り）。AさんとBさんが同じ組になるのは、残り4人の分け方の3通り',notAB:'組の分け方は全部で 5 × 3 = 15（通り）。AさんとBさんが同じ組になるのは3通りなので、別の組になるのは 15 − 3 = 12（通り）',ABCD:'組の分け方は全部で 5 × 3 = 15（通り）。AさんとBさん、CさんとDさんがそれぞれ同じ組になると、残りのEさんとFさんも同じ組に決まるので1通り'}[kind];
   const q=ppl.map(x=>x+'さん').join('、')+'の'+N+'人が、くじを使って2人ずつの組を'+(N/2)+'つつくる。このとき、'+cond+'確率を求めよ。ただし、どの組の分け方になることも同様に確からしいものとする。';
   const ex=body+'。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-draw-until-red',label:'赤玉が出るまで1個ずつ取り出す',method:'玉を1個ずつ取り出していく順番を、玉を区別して全部書き出し、何回目にはじめて赤玉が出るかを調べる。',year:2023,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const r=H.R(1,2),w=H.R(2,3),k=H.R(1,3);if(k>w+1)continue;const kind=['first','by'][H.R(0,1)];const m={r,w,k,kind};const [y,n]=COUNT['xt-prob-draw-until-red'](m),v=fr(y,n);if(y===0||y===n)continue;if(kind==='by'&&k===1)continue;
    const cond=kind==='first'?k+'回目にはじめて赤玉が出る':k+'回目までに赤玉が出る';
    const N=r+w;const fac=x=>x<=1?1:x*fac(x-1);
    const q='袋の中に、赤玉が'+r+'個、白玉が'+w+'個入っている。この袋から玉を1個ずつ取り出し、取り出した玉は袋にもどさないものとする。赤玉が出たら取り出すのをやめる。このとき、'+cond+'確率を求めよ。ただし、どの玉が取り出されることも同様に確からしいものとする。';
    const seq=(a,c)=>Array.from({length:c},(_,t)=>a-t),mul=a=>a.reduce((x,z)=>x*z,1),show=a=>a.length>1?a.join(' × ')+' = '+mul(a):String(mul(a));
    const rem=N-k,restTxt=rem>=2?'、残りの'+rem+'個の並べ方が '+show(seq(rem,rem))+'（通り）':rem===1?'、残りの1個の並べ方が1通り':'',restA=rem>=2?[mul(seq(rem,rem))]:[];
    const wTxt=c=>c===1?'白玉の選び方が'+w+'通り':'白玉の出し方が '+show(seq(w,c))+'（通り）';
    let body;
    if(kind==='first'){const wa=k>1?[mul(seq(w,k-1))]:[];const prodA=[...wa,r,...restA];if(mul(prodA)!==y)throw new Error('draw-until-red count');
     body=(k===1?'1回目が赤玉になる順番は、1回目の赤玉の選び方が'+r+'通り':(k===2?'1回目が白玉で':'1回目から'+(k-1)+'回目までがすべて白玉で')+'、'+k+'回目が赤玉になる順番は、'+wTxt(k-1)+'、'+k+'回目の赤玉の選び方が'+r+'通り')+restTxt+'なので、'+(prodA.length>1?prodA.join(' × ')+' = ':'')+y+'（通り）。'}
    else{const z=mul([mul(seq(w,k)),...restA]);if(n-z!==y)throw new Error('draw-until-red count');const za=[mul(seq(w,k)),...restA];
     body=k+'回目までに赤玉が出ないのは、1回目から'+k+'回目までがすべて白玉の場合で、'+wTxt(k)+restTxt+'なので、'+(za.length>1?za.join(' × ')+' = ':'')+z+'（通り）。それ以外の順番は '+n+' − '+z+' = '+y+'（通り）。'}
    const ex='玉を区別して、'+N+'個の玉をすべて1個ずつ取り出すと考えると、取り出す順番は全部で '+show(seq(N,N))+'（通り）。'+body+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-data-rank-class',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'高い方から何番目の人がふくまれる階級',method:'度数分布表の度数を、値の大きい階級から順にたしていき、何番目の人がどの階級に入るかを調べる。',year:2024,file:'math_mondai',gen(H){
   const [what,u,w,lo]=pick2(H,[['数学のテストの得点','点',10,50],['ハンドボール投げの記録','m',5,10],['反復横とびの回数','回',5,30],['上体起こしの回数','回',5,10]]);
   for(let t=0;t<300;t++){const f=Array.from({length:5},()=>H.R(1,9));const N=f.reduce((a,b)=>a+b,0);if(N<20||N>36)continue;const k=H.R(2,N-1);const m={f,w,lo,k,u};const x=SOLVE['xt-data-rank-class'](m);
    const top=f.map((_,i)=>i).reverse();let acc=0,ci=-1;const steps=[];for(const i of top){acc+=f[i];steps.push(acc);if(ci<0&&acc>=k)ci=i}
    const rows=f.map((v,i)=>'<tr><td>'+(lo+w*i)+'以上 '+(lo+w*(i+1))+'未満</td><td>'+v+'</td></tr>').join('');
    const q='次の表は、ある学年の'+N+'人の'+what+'を度数分布表にまとめたものである。'+what+'の値が大きい方から'+k+'番目の人は、どの階級に入っているか答えよ。<table><tr><th>階級（'+u+'）</th><th>度数（人）</th></tr>'+rows+'<tr><td>計</td><td>'+N+'</td></tr></table>';
    const ex='値の大きい階級から順に度数をたしていくと、'+top.map((i,j)=>(lo+w*i)+u+'以上の人は'+steps[j]+'人').join('、')+'になる。高い方から'+k+'番目の人は、はじめて'+k+'人以上になる階級に入っている。答え '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x},explanationHtml:ex}}return null}},
  {id:'xt-prob-coin-operations',label:'硬貨の表裏で数の計算をくり返す',method:'硬貨を投げた結果の並び方を樹形図で書き出し、それぞれ最後の数を計算して条件に合うものを数える。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<200;t++){const s0=H.R(1,3),mul=H.R(2,3),add=H.R(1,4),times=H.R(2,3);const vals=[];for(let b=0;b<2**times;b++){let v=s0;for(let i=0;i<times;i++)v=(b>>(times-1-i)&1)?v*mul:v+add;vals.push(v)}const sv=[...new Set(vals)].sort((a,b)=>a-b);if(sv.length<3)continue;const k=sv[H.R(1,sv.length-1)];const m={s0,mul,add,times,k};const [y,n]=COUNT['xt-prob-coin-operations'](m),v=fr(y,n);if(y===0||y===n)continue;
    const list=[];for(let b=0;b<2**times;b++){let x=s0,seq='';for(let i=0;i<times;i++){const h=(b>>(times-1-i)&1);seq+=h?'表':'裏';x=h?x*mul:x+add}list.push(seq+'→'+x)}
    const q='はじめに、黒板に '+s0+' と書いてある。硬貨を1回投げるごとに、表が出たら黒板の数を'+mul+'倍した数に、裏が出たら黒板の数に'+add+'をたした数に書きかえる。硬貨を'+times+'回投げたあと、黒板の数が'+k+'以上になる確率を求めよ。ただし、硬貨の表と裏が出ることは同様に確からしいものとする。';
    const ex='表と裏の出方は全部で '+n+' 通りで、最後の数は '+list.join('、')+'。'+k+'以上になるのは'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-prob-cards-sum-third',label:'3枚のカードのうち2枚の和が残りの1枚に等しい',method:'同時に取り出す3枚の組をすべて書き出し、小さい2枚の和が大きい1枚と等しい組を数える。',year:2023,file:'math_mondai',gen(H){
   const N=[5,6,7][H.R(0,2)],kind=['eq','not'][H.R(0,1)];const m={N,kind};const [y,n]=COUNT['xt-prob-cards-sum-third'](m),v=fr(y,n);
   const T=[];for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++)if(a+b<=N)T.push('{'+a+'、'+b+'、'+(a+b)+'}');
   const cond=kind==='eq'?'取り出した3枚のうち、2枚のカードの数の和が、残りの1枚のカードの数と等しくなる':'取り出した3枚のうち、どの2枚のカードの数の和も、残りの1枚のカードの数と等しくならない';
   const q='1から'+N+'までの数が1つずつ書かれた'+N+'枚のカードがある。この中から同時に3枚のカードを取り出すとき、'+cond+'確率を求めよ。ただし、どのカードが取り出されることも同様に確からしいものとする。';
   const ex=N+'枚から3枚を取り出す取り出し方は全部で'+n+'通り。小さい2枚の和が大きい1枚と等しくなる組は、'+T.join('、')+'の'+T.length+'通り'+(kind==='eq'?'':'なので、等しくならないのは '+n+' − '+T.length+' = '+y+'（通り）')+'。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-between-quartiles',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'第1四分位数以上第3四分位数以下の値の個数',method:'データを小さい順に並べて第1四分位数と第3四分位数を求め、その間（両はしをふくむ）にある値を数える。',year:2024,file:'math_mondai',gen(H){
   const [what,u]=pick2(H,[['1か月に読んだ本の冊数','冊'],['小テストの得点','点'],['1週間の家庭学習の時間','時間'],['反復横とびの回数','回']]);
   for(let t=0;t<500;t++){const N=[8,9,10,11,12][H.R(0,4)];const lo=u==='回'?35:u==='点'?2:1,hi=u==='回'?60:u==='点'?20:u==='時間'?15:12;const v=Array.from({length:N},()=>H.R(lo,hi));const m={v};const x=SOLVE['xt-data-between-quartiles'](m);if(x===N||x<3)continue;
    const s=v.slice().sort((a,b)=>a-b);const md=a=>{const k=a.length;return k%2?a[(k-1)/2]:(a[k/2-1]+a[k/2])/2};const h=Math.floor(N/2);const q1=md(s.slice(0,h)),q3=md(s.slice(N-h));if(!Number.isInteger(q1*2)||!Number.isInteger(q3*2))continue;
    const q='次のデータは、ある'+N+'人の'+what+'を調べたものである。'+v.join('、')+'（'+u+'）　記録が第1四分位数以上、第3四分位数以下である人は何人か求めよ。';
    const ex='小さい順に並べると '+s.join('、')+'。前半'+h+'個の中央値が第1四分位数で '+num(q1)+u+'、後半'+h+'個の中央値が第3四分位数で '+num(q3)+u+'。'+num(q1)+u+'以上'+num(q3)+u+'以下の値は '+s.filter(z=>z>=q1&&z<=q3).join('、')+' で、それ以外の人が'+(N-x)+'人いるので、人数は '+N+' − '+(N-x)+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'人'},explanationHtml:ex}}return null}},
  {id:'xt-prob-calendar-day',label:'カレンダーからくじで1日を選ぶ',method:'1日の曜日から、それぞれの日付の曜日を順に決め、条件に合う日付を数える。',year:2024,file:'math_mondai',gen(H){
   const W=['日','月','火','水','木','金','土'];for(let t=0;t<100;t++){const N=[30,31][H.R(0,1)],s=H.R(0,6),kind=['wd','weekend','mult-wd'][H.R(0,2)],wd=H.R(0,6),k=[2,3][H.R(0,1)];const m={N,s,kind,wd,k};const [y,n]=COUNT['xt-prob-calendar-day'](m),v=fr(y,n);if(y===0)continue;
    const days=[];for(let d=1;d<=N;d++){const w=(s+d-1)%7;if(OKCAL(m,d,w))days.push(d)}
    const cond=kind==='wd'?W[wd]+'曜日である':kind==='weekend'?'土曜日または日曜日である':'日付が'+k+'の倍数で、しかも'+W[wd]+'曜日である';
    const q='ある月は'+N+'日まであり、この月の1日は'+W[s]+'曜日である。この月の1日から'+N+'日までの中から、くじで1日を選ぶとき、選んだ日が'+cond+'確率を求めよ。ただし、どの日が選ばれることも同様に確からしいものとする。';
    const ex='1日が'+W[s]+'曜日なので、同じ曜日は7日ごとにくり返す。条件に合う日は '+days.join('日、')+'日 の'+y+'日。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-prob-own-cards-duel',label:'2人がそれぞれのカードから1枚ずつ出し合う',method:'Aさんの出すカードとBさんの出すカードの組を表に書き、Aさんの数が大きくなる組を数える。',year:2023,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const a0=H.R(1,3),b0=H.R(1,4),na=H.R(3,4),nb=H.R(3,4);const A=Array.from({length:na},(_,i)=>a0+i),B=Array.from({length:nb},(_,i)=>b0+i);if(A.join()===B.join())continue;const kind=['A','B','tie'][H.R(0,2)];const m={A,B,kind};const [y,n]=COUNT['xt-prob-own-cards-duel'](m),v=fr(y,n);if(y===0||y===n)continue;
    const cond={A:'Aさんの出したカードの数の方が大きくなる',B:'Bさんの出したカードの数の方が大きくなる',tie:'2人の出したカードの数が等しくなる'}[kind];
    const lines=A.map(a=>{const bs=B.filter(b=>kind==='A'?a>b:kind==='B'?b>a:a===b);return 'Aさんが'+a+'のとき'+(bs.length?'Bさんが '+bs.join('、')+' の'+bs.length+'通り':'0通り')});
    const q='Aさんは '+A.join('、')+' の数が1つずつ書かれた'+na+'枚のカードを、Bさんは '+B.join('、')+' の数が1つずつ書かれた'+nb+'枚のカードを持っている。2人がそれぞれ自分のカードをよくきって1枚ずつ出すとき、'+cond+'確率を求めよ。ただし、それぞれどのカードを出すことも同様に確からしいものとする。';
    const ex='カードの出し方は全部で '+na+' × '+nb+' = '+n+'（通り）。このうち'+cond.replace('なる','なるのは')+'、'+lines.join('、')+'で、合わせて'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-data-paired-change',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'1回目と2回目の記録の変化の平均値',method:'1人ずつ（2回目 − 1回目）を求めてから、その平均値を求める。2回目の平均値 − 1回目の平均値 と等しくなる。',year:2024,file:'math_mondai',gen(H){
   const [what,u]=pick2(H,[['小テストの得点','点'],['上体起こしの回数','回'],['反復横とびの回数','回']]);
   for(let t=0;t<500;t++){const N=[5,6][H.R(0,1)];const a=Array.from({length:N},()=>H.R(10,30)),b=a.map(x=>x+H.R(-3,8));const dsum=b.reduce((s,x,i)=>s+x-a[i],0);if(dsum%N)continue;const m={a,b};const x=SOLVE['xt-data-paired-change'](m);if(x<=0)continue;
    const names='ABCDEF'.slice(0,N).split('');
    const rows=names.map((nm,i)=>'<tr><td>'+nm+'</td><td>'+a[i]+'</td><td>'+b[i]+'</td></tr>').join('');
    const q='次の表は、'+N+'人の生徒A〜'+names[N-1]+'の'+what+'を、1回目と2回目について調べたものである。（2回目の記録）−（1回目の記録）を1人ずつ求めたとき、その平均値を求めよ。<table><tr><th>生徒</th><th>1回目（'+u+'）</th><th>2回目（'+u+'）</th></tr>'+rows+'</table>';
    const ex='1人ずつ差を求めると '+names.map((nm,i)=>nm+'は'+(b[i]-a[i]>=0?'':'−')+Math.abs(b[i]-a[i])).join('、')+'。合計は '+dsum+' なので、平均値は '+dsum+' ÷ '+N+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+u},explanationHtml:ex}}return null}},
  {id:'xt-prob-train-cars',label:'2人がくじで乗る車両を決める',method:'2人の車両の決め方を表に書き、同じ車両・となり合う車両・はなれた車両になる組を数える。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const N=H.R(4,6),kind=['same','adj','apart','near'][H.R(0,3)];const m={N,kind};const [y,n]=COUNT['xt-prob-train-cars'](m),v=fr(y,n);if(y===0||y===n)continue;
    const cond={same:'2人が同じ車両に乗る',adj:'2人がとなり合う車両に乗る',apart:'2人の乗る車両の間に、1両以上の車両がある',near:'2人が同じ車両か、となり合う車両に乗る'}[kind];
    const pairs=[];for(let a=1;a<=N;a++)for(let b=1;b<=N;b++){const d=Math.abs(a-b);if(OKTR(m,d))pairs.push('('+a+', '+b+')')}
    const q='1号車から'+N+'号車までの'+N+'両の車両がつながった電車がある。AさんとBさんがそれぞれくじをひいて、乗る車両を1両ずつ決める。'+cond+'確率を求めよ。ただし、それぞれどの車両に決まることも同様に確からしいものとする。';
    const ex='Aさんの車両を<i>a</i>号車、Bさんの車両を<i>b</i>号車として (<i>a</i>, <i>b</i>) で表すと、決め方は全部で '+N+' × '+N+' = '+n+'（通り）。'+cond.replace(/る$/,'るのは')+' '+(pairs.length<=12?pairs.join('、')+' の':'')+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-prob-sign-cards',label:'記号のカードと数のカードで式をつくる',method:'記号ごとに分けて、2枚の数のカードの取り出し方を数え、式の値が条件に合う組を数える。',year:2023,file:'math_mondai',gen(H){
   for(let t=0;t<200;t++){const S=pick2(H,[[-3,-1,2,4],[-2,1,3,5],[-4,-2,1,3],[-3,2,4,5],[-1,2,3,6],[-5,-1,2,3]]);const kind=['neg','pos'][H.R(0,1)];const m={S,kind};const [y,n]=COUNT['xt-prob-sign-cards'](m),v=fr(y,n);if(y===0||y===n)continue;
    const sh=x=>x<0?'(−'+(-x)+')':String(x),shn=x=>x<0?'−'+(-x):String(x);
    const OPS=[['＋',(a,b)=>a+b],['−',(a,b)=>a-b],['×',(a,b)=>a*b]];
    const parts=OPS.map(([o,f])=>{const ok=[];for(const a of S)for(const b of S){if(a===b)continue;const r=f(a,b);if(m.kind==='neg'?r<0:r>0)ok.push(sh(a)+' '+o+' '+sh(b))}return '記号が'+o+'のとき '+ok.length+'通り'+(ok.length&&ok.length<=6?'（'+ok.join('、')+'）':'')});
    const cond=kind==='neg'?'負の数':'正の数';
    const q='袋Aには ＋、−、× の記号が1つずつ書かれた3枚のカードが、袋Bには '+S.map(shn).join('、')+' の数が1つずつ書かれた4枚のカードが入っている。袋Aから1枚、袋Bから1枚ずつ2枚のカードを続けて取り出し、袋Bから1枚目に取り出したカードの数を <i>a</i>、2枚目に取り出したカードの数を <i>b</i>、袋Aから取り出した記号を ○ として、式 <i>a</i> ○ <i>b</i> をつくる。この式の値が'+cond+'になる確率を求めよ。ただし、取り出したカードはもとにもどさないものとし、どのカードが取り出されることも同様に確からしいものとする。';
    const ex='記号の取り出し方は3通り、<i>a</i>、<i>b</i> の取り出し方は 4 × 3 = 12（通り）なので、全部で 3 × 12 = '+n+'（通り）。式の値が'+cond+'になるのは、'+'<br>'+parts.join('<br>')+'<br>合わせて'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-data-mode-mean-unknown',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'最頻値と平均値から2つのわからない値を求める',method:'（平均値）×（人数）でわからない2つの値の和を求める。最頻値がただ1つに決まるためには、その値が2人以上いなければならないことから、一方の値を決める。',year:2024,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['10点満点の小テストの得点','点',1,10],['1か月に読んだ本の冊数','冊',0,9],['1週間に運動した日数','日',0,7],['懸垂の回数','回',1,12]]);
   for(let t=0;t<800;t++){const known=[];while(known.length<5){const x=H.R(lo,hi);if(!known.includes(x))known.push(x)}const mo=known[H.R(0,4)];const r=H.R(lo,hi);if(r===mo||known.includes(r))continue;const T=known.reduce((p,q)=>p+q,0)+mo+r;if(T%7)continue;const M=T/7;
    const m={known,mo,M,lo,hi};const x=SOLVE['xt-data-mode-mean-unknown'](m);if(x==='NG')continue;const sx=Math.min(mo,r),sy=Math.max(mo,r);if(x!=='x = '+sx+'、y = '+sy)continue;
    const nm=['A','B','C','D','E','F','G'];let ix=H.R(0,6),iy=H.R(0,5);if(iy>=ix)iy++;const vals=[];let k=0;for(let i=0;i<7;i++)vals.push(i===ix?'<i>x</i>':i===iy?'<i>y</i>':String(known[k++]));
    const tb='<table><tr><th>生徒</th>'+nm.map(z=>'<th>'+z+'</th>').join('')+'</tr><tr><td>'+what.replace(/^.*?の/,'')+'（'+u+'）</td>'+vals.map(z=>'<td>'+z+'</td>').join('')+'</tr></table>';
    const K=known.reduce((p,q)=>p+q,0),S=T-K;
    const q='次の表は、7人の生徒A〜Gの'+what+'を調べたものである。この7人の'+what.replace(/^.*?の/,'')+'の最頻値はただ1つで'+mo+u+'、平均値は'+M+u+'であった。<i>x</i> ＜ <i>y</i> のとき、<i>x</i>、<i>y</i> の値をそれぞれ求めよ。ただし、<i>x</i>、<i>y</i> は'+lo+'以上'+hi+'以下の整数とする。'+tb;
    const ex='7人の合計は '+M+' × 7 = '+T+'。<i>x</i>、<i>y</i> 以外の5人の合計は '+K+' なので、<i>x</i> + <i>y</i> = '+T+' − '+K+' = '+S+'。5人の値はすべてちがうので、最頻値が'+mo+'だけに決まるには、<i>x</i>、<i>y</i> のどちらかが'+mo+'でなければならない。もう一方は '+S+' − '+mo+' = '+r+'。<i>x</i> ＜ <i>y</i> より、答え '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x},explanationHtml:ex}}return null}},
  {id:'xt-prob-zero-card-number',label:'0のカードをふくむカードで整数をつくる',method:'1枚目・2枚目の取り出し方をすべて書き出し、1枚目が0のときは1けたの整数になることに注意して、条件に合う整数を数える。',year:2023,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const C=[[0,1,2,3],[0,1,2,3,4],[0,2,3,5],[0,1,3,4,5],[0,1,2,5]][H.R(0,4)];const kind=['mult3','prime','even'][H.R(0,2)];const m={C,kind};const [y,n]=COUNT['xt-prob-zero-card-number'](m),v=fr(y,n);if(y===0||y===n)continue;
    const cond={mult3:'3の倍数',prime:'素数',even:'偶数'}[kind];const hits=[];for(const a of C)for(const b of C){if(a===b)continue;const x=ZCN(a,b);if(OKZ(m,x))hits.push(x)}
    const q=C.join('、')+' の数が1つずつ書かれた'+C.length+'枚のカードが袋に入っている。この袋から1枚ずつ続けて2枚のカードを取り出し、1枚目のカードの数を十の位、2枚目のカードの数を一の位として整数をつくる。ただし、1枚目のカードが0のときは、2枚目のカードの数をそのままつくる整数とする。つくった整数が'+cond+'になる確率を求めよ。ただし、取り出したカードはもとにもどさないものとし、どのカードが取り出されることも同様に確からしいものとする。';
    const ex='取り出し方は全部で '+C.length+' × '+(C.length-1)+' = '+n+'（通り）。つくった整数が'+cond+'になるのは、'+hits.join('、')+' の'+y+'通り（1枚目が0のときは1けたの整数）。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-prob-rps-two-rounds',label:'2人で2回じゃんけんをする',method:'1回のじゃんけんで、Aさんが勝つ・負ける・あいこになる出し方がそれぞれ3通りずつあることを使い、2回分の組を数える。',year:2022,file:'math_mondai',gen(H){
   const kind=['win2','win1+','draw1','winlose'][H.R(0,3)];const m={kind};const [y,n]=COUNT['xt-prob-rps-two-rounds'](m),v=fr(y,n);
   const cond={win2:'Aさんが2回とも勝つ','win1+':'Aさんが少なくとも1回は勝つ',draw1:'2回のうち、あいこがちょうど1回になる',winlose:'2回のうち、Aさんが1回勝ち、1回負ける'}[kind];
   const how={win2:'1回目・2回目ともAさんが勝つ出し方が3通りずつなので 3 × 3 = '+y,'win1+':'Aさんが1回も勝たない出し方は、1回ごとに（負け・あいこ）の6通りずつなので 6 × 6 = 36（通り）。よって少なくとも1回勝つのは '+n+' − 36 = '+y,draw1:'あいこになる回が1回目か2回目かの2通りで、そのそれぞれについて、あいこの出し方が3通り、あいこにならない出し方が6通りなので 2 × 3 × 6 = '+y,winlose:'1回目に勝ち2回目に負ける、1回目に負け2回目に勝つの2通りで、それぞれ 3 × 3 = 9（通り）なので 2 × 9 = '+y}[kind];
   const q='AさんとBさんの2人で、じゃんけんを2回続けてする。'+cond+'確率を求めよ。ただし、2人とも、グー・チョキ・パーのどれを出すことも同様に確からしいものとする。';
   const ex='1回のじゃんけんの2人の出し方は 3 × 3 = 9（通り）で、そのうちAさんが勝つ・負ける・あいこになるのがそれぞれ3通り。2回の出し方は全部で 9 × 9 = '+n+'（通り）。'+cond.replace(/(る|つ)$/,'$1のは')+'、'+how+'（通り）。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-median-unknown-count',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'1人分の値がわからないとき、中央値が決まった値になる場合の数',method:'わかっている8人の値を小さい順に並べ、わからない値が4番目・5番目の値とくらべてどこに入るかで場合を分け、中央値（小さい方から5番目）を調べる。',year:2025,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['10点満点の小テストの得点','点',0,10],['1か月に読んだ本の冊数','冊',0,10],['1週間に運動した日数','日',0,7],['懸垂の回数','回',0,15]]);
   for(let t=0;t<800;t++){const k=[];for(let i=0;i<8;i++)k.push(H.R(lo,hi));const s=k.slice().sort((a,b)=>a-b);const k4=s[3],k5=s[4];if(k5-k4<1)continue;const kind=H.R(0,2);const md=kind===0?k4:kind===1?k5:(k5-k4>=2?k4+H.R(1,k5-k4-1):k4);
    const m={k,md,lo,hi};const x=SOLVE['xt-data-median-unknown-count'](m);if(!(x>=2&&x<=hi-lo))continue;{const o2=[];for(let a=lo;a<=hi;a++){const t3=k.concat([a]).sort((p,q)=>p-q);if(t3[4]===md)o2.push(a)}if(o2[o2.length-1]-o2[0]+1!==x)continue;}
    const nm=['A','B','C','D','E','F','G','H','I'];const ia=H.R(0,8);const vals=[];let j=0;for(let i=0;i<9;i++)vals.push(i===ia?'<i>a</i>':String(k[j++]));
    const tb='<table><tr><th>生徒</th>'+nm.map(z=>'<th>'+z+'</th>').join('')+'</tr><tr><td>'+what.replace(/^.*?の/,'')+'（'+u+'）</td>'+vals.map(z=>'<td>'+z+'</td>').join('')+'</tr></table>';
    const ok=[];for(let a=lo;a<=hi;a++){const t2=k.concat([a]).sort((p,q)=>p-q);if(t2[4]===md)ok.push(a)}
    const q='次の表は、9人の生徒A〜Iの'+what+'を調べたものである。生徒'+nm[ia]+'の値 <i>a</i> はわからないが、9人の中央値は'+md+u+'であった。<i>a</i> は'+lo+'以上'+hi+'以下の整数であるとき、<i>a</i> のとりうる値は何通りあるか。'+tb;
    const ex='わかっている8人の値を小さい順に並べると '+s.join('、')+'。中央値は9人の小さい方から5番目の値で、<i>a</i> ≦ '+k4+' のときは '+k4+'、'+k4+' ≦ <i>a</i> ≦ '+k5+' のときは <i>a</i>、<i>a</i> ≧ '+k5+' のときは '+k5+' になる。中央値が'+md+u+'になるのは <i>a</i> = '+ok.join('、')+' のとき。その個数は '+ok[ok.length-1]+' − '+ok[0]+' + 1 = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'通り'},explanationHtml:ex}}return null}},
  {id:'xt-prob-dice-grid-move',label:'さいころの目で座標平面上を動く点',method:'1回ごとに、右へ動く・上へ動く・動かないのどれになるかを目の数で分け、2回の目の組から点の位置を求めて数える。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const R1=[[1,2],[1],[1,2,3]][H.R(0,2)];const U=[[3,4],[2,3],[4,5]][H.R(0,2)];if(R1.some(v=>U.includes(v)))continue;const tx=H.R(0,2),ty=H.R(0,2-tx);const m={R1,U,tx,ty};const [y,n]=COUNT['xt-prob-dice-grid-move'](m),v=fr(y,n);if(y===0)continue;
    const S=[1,2,3,4,5,6].filter(x=>!R1.includes(x)&&!U.includes(x));
    const hits=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const [x,yy]=GMV(m,a,b);if(x===tx&&yy===ty)hits.push('('+a+', '+b+')')}
    const q='座標平面上の原点Oに点Pがある。1つのさいころを投げて、'+R1.join('、')+'の目が出たら点Pを x 軸の正の向きに1だけ、'+U.join('、')+'の目が出たら y 軸の正の向きに1だけ動かし、'+S.join('、')+'の目が出たら動かさない。さいころを2回投げたあと、点Pが点('+tx+', '+ty+')にある確率を求めよ。ただし、さいころの目の出方は同様に確からしいものとする。';
    const ex='1回目の目を <i>a</i>、2回目の目を <i>b</i> として (<i>a</i>, <i>b</i>) で表すと、目の出方は全部で 6 × 6 = 36（通り）。点Pが('+tx+', '+ty+')にあるのは、'+(hits.length<=12?hits.join('、')+' の':'')+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-prob-bag-exchange',label:'2つの袋から玉を1個ずつ取り出して入れかえる',method:'袋A・袋Bの玉にそれぞれ番号をつけて区別し、取り出す玉の組をすべて書き出して、入れかえたあとの玉の色の数を調べる。',year:2023,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const r1=H.R(1,3),w1=H.R(1,3),r2=H.R(1,3),w2=H.R(1,3);if(r1+w1>4||r2+w2>4)continue;const kind=['Aall','equal','Amore'][H.R(0,2)];const m={r1,w1,r2,w2,kind};const [y,n]=COUNT['xt-prob-bag-exchange'](m),v=fr(y,n);if(y===0||y===n)continue;
    const cond={Aall:'入れかえたあと、袋Aの玉がすべて同じ色になる',equal:'入れかえたあと、袋Aと袋Bの赤玉の個数が等しくなる',Amore:'入れかえたあと、袋Aの赤玉の個数が袋Bの赤玉の個数より多くなる'}[kind];
    const cases=[['赤','赤',r1*r2,r1,r2],['赤','白',r1*w2,r1-1,r2+1],['白','赤',w1*r2,r1+1,r2-1],['白','白',w1*w2,r1,r2]];
    const lines=cases.filter(c=>c[2]>0).map(c=>'Aから'+c[0]+'玉・Bから'+c[1]+'玉を取り出すとき '+c[2]+'通りで、入れかえたあとの赤玉は袋Aが'+c[3]+'個、袋Bが'+c[4]+'個');
    const q='袋Aには赤玉'+r1+'個と白玉'+w1+'個、袋Bには赤玉'+r2+'個と白玉'+w2+'個が入っている。袋A、袋Bからそれぞれ玉を1個ずつ取り出し、袋Aから取り出した玉を袋Bに、袋Bから取り出した玉を袋Aに入れる。'+cond+'確率を求めよ。ただし、どの玉が取り出されることも同様に確からしいものとする。';
    const ex='取り出し方は全部で '+(r1+w1)+' × '+(r2+w2)+' = '+n+'（通り）。'+lines.join('。')+'。このうち'+cond.replace('入れかえたあと、','')+'のは合わせて'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-data-relfreq-mean',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'相対度数の表から平均値を求める',method:'（階級値）×（相対度数）を階級ごとに求めてたす。度数の合計がわからなくても、相対度数を使えば平均値を求められる。',year:2024,file:'math_mondai',gen(H){
   const [what,u,st,w]=pick2(H,[['1日の家庭学習の時間','分',0,20],['通学時間','分',0,10],['ハンドボール投げの記録','m',10,5],['1か月に読んだ本の冊数','冊',0,4]]);
   for(let t=0;t<800;t++){const rf=[];let rest=100;for(let i=0;i<4;i++){const v=5*H.R(1,8);rf.push(v);rest-=v}if(rest<5||rest>40)continue;rf.push(rest);
    const cv=rf.map((_,i)=>st+w*i+w/2);const tot=rf.reduce((s,v,i)=>s+v*cv[i],0);if(tot%10)continue;const m={rf,st,w};const x=SOLVE['xt-data-relfreq-mean'](m);
    const rows=rf.map((v,i)=>'<tr><td>'+(st+w*i)+'以上 '+(st+w*(i+1))+'未満</td><td>'+(v/100).toFixed(2)+'</td></tr>').join('');
    const q='次の表は、ある中学校の生徒の'+what+'を調べ、相対度数をまとめたものである。この表から、'+what.replace(/^.*?の/,'')+'の平均値を求めよ。ただし、平均値は、各階級の階級値と相対度数を使って求めるものとする。<table><tr><th>階級（'+u+'）</th><th>相対度数</th></tr>'+rows+'<tr><td>合計</td><td>1.00</td></tr></table>';
    const ex='（階級値）×（相対度数）の和を求める。'+rf.map((v,i)=>cv[i]+' × '+(v/100).toFixed(2)).join(' + ')+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+u},explanationHtml:ex}}return null}},
  {id:'xt-prob-two-vs-one',label:'2枚ひく人と1枚ひく人のカードの勝負',method:'Aさんの2枚の組を書き出し、そのそれぞれについて、残りのカードからBさんがひく1枚を調べて、Aさんが勝つ場合を数える。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const n=H.R(4,6),kind=['Amax','Asum'][H.R(0,1)];const m={n,kind};const [y,nn]=COUNT['xt-prob-two-vs-one'](m),v=fr(y,nn);if(y===0||y===nn)continue;
    const rule=kind==='Amax'?'Aさんの2枚のうち大きい方の数が、Bさんのカードの数より大きければ':'Aさんの2枚の数の和が、Bさんのカードの数の2倍より大きければ';
    const pairs=[];for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++){let c=0;for(let x=1;x<=n;x++){if(x===a||x===b)continue;if(TVW(m,a,b,x))c++}pairs.push('{'+a+', '+b+'}のとき'+c+'通り')}
    const q='1から'+n+'までの数が1つずつ書かれた'+n+'枚のカードがある。この中から、Aさんが同時に2枚をひき、続けてBさんが残りのカードから1枚をひく。'+rule+'Aさんの勝ちとする。Aさんが勝つ確率を求めよ。ただし、どのカードをひくことも同様に確からしいものとする。';
    const ex='Aさんの2枚のひき方は'+(n*(n-1)/2)+'通りで、そのそれぞれについてBさんのひき方が'+(n-2)+'通りあるので、全部で '+(n*(n-1)/2)+' × '+(n-2)+' = '+nn+'（通り）。Aさんが勝つのは、'+pairs.join('、')+'で、合わせて'+y+'通り。よって確率は '+y+'/'+nn+(v[1]===nn?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-data-iqr-compare',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'2つの組のデータの四分位範囲をくらべる',method:'それぞれの組のデータを小さい順に並べ、前半・後半に分けて第1四分位数と第3四分位数を求め、四分位範囲の差を計算する。',year:2025,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['1か月に読んだ本の冊数','冊',0,12],['10点満点の小テストの得点','点',0,10],['1週間の家庭学習の時間','時間',2,15],['懸垂の回数','回',0,15]]);
   for(let t=0;t<800;t++){const A=Array.from({length:8},()=>H.R(lo,hi)),B=Array.from({length:8},()=>H.R(lo,hi));const m={A,B};const x=SOLVE['xt-data-iqr-compare'](m);if(!(x>0)||!Number.isInteger(x*2))continue;
    const qa=IQR8(A),qb=IQR8(B);if(qa[2]===qb[2])continue;
    const big=qa[2]>qb[2]?'A組':'B組';
    const q='次のデータは、A組とB組の生徒それぞれ8人の'+what+'を調べたものである。<br>A組：'+A.join('、')+'（'+u+'）<br>B組：'+B.join('、')+'（'+u+'）<br>四分位範囲が大きいのはどちらの組か。また、2つの組の四分位範囲の差を求めよ。';
    const sa=A.slice().sort((p,q)=>p-q),sb=B.slice().sort((p,q)=>p-q);
    const ex='小さい順に並べると、A組は '+sa.join('、')+'、B組は '+sb.join('、')+'。A組の第1四分位数は '+dec2(qa[0])+'、第3四分位数は '+dec2(qa[1])+' なので四分位範囲は '+dec2(qa[2])+'。B組の第1四分位数は '+dec2(qb[0])+'、第3四分位数は '+dec2(qb[1])+' なので四分位範囲は '+dec2(qb[2])+'。四分位範囲が大きいのは'+big+'で、差は '+dec2(Math.max(qa[2],qb[2]))+' − '+dec2(Math.min(qa[2],qb[2]))+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:big+'、'+x+u},explanationHtml:ex}}return null}},
  {id:'xt-data-top-k-score',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'得点ごとの人数の表から、上位何人に入るのに必要な得点',method:'得点の高い方から人数をたしていき、たした人数がはじめて決められた人数以上になる得点を見つける。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<800;t++){const pts=[3,4,5,6,7,8,9,10];const c=pts.map(()=>H.R(0,7));const N=c.reduce((p,q)=>p+q,0);if(N<25||N>40)continue;const k=H.R(5,Math.floor(N/2));const m={pts,c,k};const x=SOLVE['xt-data-top-k-score'](m);if(!Number.isFinite(x))continue;
    let acc=0;const steps=[];for(let i=pts.length-1;i>=0;i--){acc+=c[i];steps.push(pts[i]+'点以上は'+acc+'人');if(pts[i]===x)break}if(steps.length<3)continue;
    const tb='<table><tr><th>得点（点）</th>'+pts.map(p=>'<th>'+p+'</th>').join('')+'</tr><tr><td>人数（人）</td>'+c.map(v=>'<td>'+v+'</td>').join('')+'</tr></table>';
    const q='次の表は、ある学年の生徒'+N+'人が受けた10点満点の小テストの得点と人数をまとめたものである。得点の高い方から数えて'+k+'番目の生徒の得点は何点か。'+tb;
    const ex='得点の高い方から人数をたしていくと、'+steps.join('、')+'。はじめて'+k+'人以上になるのは'+x+'点なので、高い方から'+k+'番目の生徒の得点 = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+'点'},explanationHtml:ex}}return null}},
  {id:'xt-prob-row-of-cards',label:'4枚のカードを横一列に並べるときの並び方',method:'並べ方を樹形図で書き出し、条件に合う並べ方を数える。左から順に決めていくと数えやすい。',year:2024,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const C=[[1,2,3,4],[2,3,4,5],[1,2,4,5],[1,3,4,6]][H.R(0,3)];const kind=['alt','notadj','ends'][H.R(0,2)];const k=kind==='ends'?H.R(5,9):0;const m={C,kind,k};const [y,n]=COUNT['xt-prob-row-of-cards'](m),v=fr(y,n);if(y===0||y===n)continue;
    const cond=kind==='alt'?'となり合う2枚のカードの数の和が、すべて奇数になる':kind==='notadj'?C[0]+'と'+C[1]+'のカードがとなり合わない':'両端のカードの数の和が'+k+'になる';
    const hits=PERM4(C).filter(r=>ROWOK(m,r)).map(r=>r.join(''));
    const q=C.join('、')+' の数が1つずつ書かれた4枚のカードがある。この4枚をよくきって、横一列に並べる。'+cond+'確率を求めよ。ただし、どの並べ方も同様に確からしいものとする。';
    const ex='並べ方は全部で 4 × 3 × 2 × 1 = 24（通り）。左から順にカードの数を書いて表すと、'+cond+'のは、'+(hits.length<=12?hits.join('、')+' の':'')+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-prob-lottery-prize-total',label:'賞金のちがうくじを2本ひいたときの合計金額',method:'くじに番号をつけて区別し、2本の組をすべて書き出して、賞金の合計が条件に合う組を数える。',year:2023,file:'math_mondai',gen(H){
   for(let t=0;t<100;t++){const a=H.R(1,1),b=H.R(1,2),z=H.R(2,3);const [p1,p2]=[[500,100],[300,100],[1000,200]][H.R(0,2)];const K=[p1,p2,p1+p2,2*p2][H.R(0,3)];const m={a,b,z,p1,p2,K};const [y,n]=COUNT['xt-prob-lottery-prize-total'](m),v=fr(y,n);if(y===0||y===n)continue;
    const N=a+b+z;
    const q='1等が'+a+'本、2等が'+b+'本、はずれが'+z+'本の、合わせて'+N+'本のくじがある。1等の賞金は'+p1+'円、2等の賞金は'+p2+'円で、はずれは0円である。このくじを同時に2本ひくとき、2本の賞金の合計が'+K+'円以上になる確率を求めよ。ただし、どのくじをひくことも同様に確からしいものとする。';
    const ex='くじの組は全部で '+N+' × '+(N-1)+' ÷ 2 = '+n+'（通り）。賞金の合計が'+K+'円以上になるのは、'+LPDESC(m)+'で、合わせて'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
    return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}return null}},
  {id:'xt-prob-hexagon-quad',label:'正六角形の頂点から4点を選んでできる四角形',method:'選ばない2点を決めると選ぶ4点が決まることを使って組をすべて書き出し、できる四角形の形を1つずつ調べる。',year:2024,file:'math_mondai',gen(H){
   const kind=['rect','trap'][H.R(0,1)];const m={kind};const [y,n]=COUNT['xt-prob-hexagon-quad'](m),v=fr(y,n);
   const L='ABCDEF';const hits=HQS().filter(q=>HQK(q)===kind).map(q=>q.map(i=>L[i]).join(''));
   const cond=kind==='rect'?'長方形':'台形（平行な辺が1組だけの四角形）';
   const q='正六角形ABCDEFの6つの頂点から、くじで4つの頂点を選び、それらを頂点とする四角形をつくる。できる四角形が'+cond+'になる確率を求めよ。ただし、どの4つの頂点が選ばれることも同様に確からしいものとする。';
   const ex='選ばない2つの頂点を決めれば選ぶ4つの頂点が決まるので、選び方は全部で 6 × 5 ÷ 2 = '+n+'（通り）。'+(kind==='rect'?'長方形になるのは、正六角形の対角線のうち中心を通る2本を対角線とする四角形で、':'台形になるのは、')+'四角形'+hits.join('、')+' の'+y+'通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-coins-symmetric',label:'1列に並べた硬貨の表と裏の並びが左右対称になる',method:'左半分の硬貨の表裏を決めると、左右対称になるときの右半分は1通りに決まることを使って数える。',year:2023,file:'math_mondai',gen(H){
   const k=H.R(4,5),kind=['sym','alt'][H.R(0,1)];const m={k,kind};const [y,n]=COUNT['xt-prob-coins-symmetric'](m),v=fr(y,n);
   const cond=kind==='sym'?'表と裏の並びが左右対称になる（左から読んでも右から読んでも同じ並びになる）':'表と裏が交互に並ぶ';
   const how=kind==='sym'?'左から'+Math.ceil(k/2)+'枚の表裏を決めると、残りの硬貨の表裏は1通りに決まるので、2<sup>'+Math.ceil(k/2)+'</sup> = '+y+'（通り）':'左はしが表のときと裏のときの2通り';
   const q=k+'枚の硬貨を横1列に並べて、同時に投げる。'+cond+'確率を求めよ。ただし、それぞれの硬貨の表と裏の出方は同様に確からしいものとする。';
   const ex='表裏の出方は全部で 2<sup>'+k+'</sup> = '+n+'（通り）。'+cond.replace(/（.*）/,'')+'のは、'+how+'。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-data-rest-mean',slot:'short',lane:'statistics',item:'問7・問8（資料の活用）の同系統応用（本型そのものの出題実績を意味しない）',label:'一部の人の平均値から残りの人の平均値を求める',method:'（平均値）×（人数）で全体の合計と一部の合計を求め、その差を残りの人数でわる。',year:2025,file:'math_mondai',gen(H){
   const [what,u,lo,hi]=pick2(H,[['数学のテストの得点','点',45,85],['1か月に読んだ本の冊数','冊',2,12],['ハンドボール投げの記録','m',15,32],['1週間の家庭学習の時間','時間',5,20]]);
   for(let t=0;t<800;t++){const N=H.R(20,40),k=H.R(5,N-5);const a=H.R(lo,hi),b=H.R(lo,hi);if(a===b)continue;const T=a*k+b*(N-k);if(T%N)continue;const M=T/N;const m={N,k,M,a};const x=SOLVE['xt-data-rest-mean'](m);if(x!==b)continue;
    const q='ある学年の生徒'+N+'人の'+what+'の平均値は'+M+u+'であった。このうち'+k+'人の平均値は'+a+u+'であった。残りの'+(N-k)+'人の平均値を求めよ。';
    const ex=N+'人の合計は '+M+' × '+N+' = '+T+'、'+k+'人の合計は '+a+' × '+k+' = '+a*k+'。残りの'+(N-k)+'人の合計は '+T+' − '+a*k+' = '+(T-a*k)+' なので、平均値は '+(T-a*k)+' ÷ '+(N-k)+' = '+x;
    return {model:m,questionHtml:q,answer:{value:x,text:x+u},explanationHtml:ex}}return null}},
  {id:'xt-prob-cards-prime-twodigit',label:'カードを2枚並べてつくる2けたの整数が素数になる',method:'十の位と一の位の順に樹形図をかき、できる2けたの整数をすべて書き出して素数を数える。',year:2024,file:'math_mondai',gen(H){
   let d;do{const all=[1,2,3,4,5,6,7,8,9];d=[];while(d.length<5){const x=all.splice(H.R(0,all.length-1),1)[0];d.push(x)}d.sort((a,b)=>a-b)}while(COUNT['xt-prob-cards-prime-twodigit']({d})[0]<2);
   const m={d};const [y,n]=COUNT['xt-prob-cards-prime-twodigit'](m),v=fr(y,n),pr=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true},list=[];for(const a of d)for(const b of d)if(a!==b&&pr(10*a+b))list.push(10*a+b);
   const q=d.join('、')+'の数字を1つずつ書いた5枚のカードがある。この5枚のカードをよくきって1枚ずつ続けて2枚取り出し、1枚目のカードの数字を十の位、2枚目のカードの数字を一の位として2けたの整数をつくる。この2けたの整数が素数になる確率を求めよ。ただし、どのカードが取り出されることも同様に確からしいものとする。';
   const ex='2けたの整数は全部で 5 × 4 = 20（通り）。このうち素数は '+list.join('、')+' の '+y+' 通り。よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-prob-dice-three-median',label:'さいころを3回投げたときの3つの目の中央値',method:'中央値が決まった数になるのは、3つの目のうち少なくとも1つがその数で、残りがその数の両側に分かれるとき、と分けて数える。',year:2025,file:'math_mondai',gen(H){
   const k=H.R(2,5),kind=['eq','ge'][H.R(0,1)],m={k,kind};const [y,n]=COUNT['xt-prob-dice-three-median'](m),v=fr(y,n);
   const cond=kind==='eq'?'3つの目の中央値が '+k+' になる':'3つの目の中央値が '+k+' 以上になる';
   const q='1つのさいころを3回続けて投げ、出た3つの目の数を小さい順に並べる。'+cond+'確率を求めよ。ただし、さいころはどの目が出ることも同様に確からしいものとする。';
   const ex='目の出方は全部で 6 × 6 × 6 = 216（通り）。'+(kind==='eq'?'中央値が '+k+' になるのは、（ア）'+k+' の目が1回だけで、残りの2回が '+k+' より小さい目と大きい目に分かれるとき 6 × '+(k-1)+' × '+(6-k)+' = '+6*(k-1)*(6-k)+'（通り）、（イ）'+k+' の目が2回のとき 3 × 5 = 15（通り）、（ウ）3回とも '+k+' のとき 1通り。合わせて '+y+' 通り。':'中央値が '+k+' 以上になるのは、3つの目のうち '+k+' 以上の目（'+(7-k)+'種類）が2回以上出るときである。ちょうど2回のとき 3 × '+(7-k)+'² × '+(k-1)+' = '+3*(7-k)*(7-k)*(k-1)+'（通り）、3回とも出るとき '+(7-k)+'³ = '+(7-k)**3+'（通り）で、合わせて '+y+' 通り。')+'よって確率は '+y+'/'+n+(v[1]===n?'':' = '+ft(v))+'。';
   return {model:m,questionHtml:q,answer:{value:v,text:ft(v)},explanationHtml:ex}}},
  {id:'xt-q7-quad-rate',slot:'short',lane:'function-short',item:XQ.item7,label:'関数y＝ax²の変化の割合',method:'両はしのxの値からyの値を求め、yの増加量にxの増加量の逆数をかけて変化の割合を求める。',year:2015,file:'math_mondai',gen(H){
   const A=[[1,1],[2,1],[3,1],[-1,1],[-2,1],[-3,1],[1,2],[-1,2],[1,3],[-1,3],[1,4],[-1,4],[3,2],[-3,2]];
   for(let t=0;t<300;t++){const a=A[H.R(0,A.length-1)],p=H.R(-6,5),q=H.R(p+1,6);if(p+q===0||(p*p)%a[1]||(q*q)%a[1])continue;
    const m={a,p,q},yp=a[0]*p*p/a[1],yq=a[0]*q*q/a[1],dy=yq-yp,dx=q-p,ans=toFr(a[0]*(p+q)/a[1]);
    const q0='関数 y = '+XQ.co(a[0]/a[1])+'x² について、x の値が '+XQ.sg(p)+' から '+XQ.sg(q)+' まで増加するときの変化の割合を求めよ。';
    const ex='x = '+XQ.sg(p)+' のとき '+XQ.sq(a[0]/a[1],p,yp)+'、x = '+XQ.sg(q)+' のとき '+XQ.sq(a[0]/a[1],q,yq)+'。yの増加量は '+toFr(yq)+' − '+XQ.pa(yp)+' = '+toFr(dy)+'、xの増加量は '+XQ.sg(q)+' − '+XQ.pa(p)+' = '+dx+'。変化の割合は、yの増加量にxの増加量の逆数をかけて、'+toFr(dy)+' × 1/'+dx+' = '+ans+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-quad-rate-a',slot:'short',lane:'function-short',item:XQ.item7,label:'変化の割合から関数y＝ax²のaを求める',method:'yの増加量をaを使って表し、それにxの増加量の逆数をかけたものが変化の割合に等しいとして方程式をつくる。',year:2015,file:'math_mondai',gen(H){
   const A=[[1,1],[2,1],[3,1],[-1,1],[-2,1],[-3,1],[1,2],[-1,2],[1,3],[-1,3],[1,4],[-1,4],[2,3],[-2,3],[3,4],[-3,4]];
   for(let t=0;t<300;t++){const a=A[H.R(0,A.length-1)],p=H.R(-6,5),q=H.R(p+1,6),s=p+q;if(s===0||(a[0]*s)%a[1])continue;
    const r=a[0]*s/a[1],m={p,q,r},dq=q*q-p*p,dx=q-p,ans=toFr(a[0]/a[1]);
    const q0='関数 y = ax² について、x の値が '+XQ.sg(p)+' から '+XQ.sg(q)+' まで増加するときの変化の割合は '+XQ.sg(r)+' である。a の値を求めよ。';
    const ex='x = '+XQ.sg(p)+' のとき y = '+XQ.ca(p*p)+'、x = '+XQ.sg(q)+' のとき y = '+XQ.ca(q*q)+'。yの増加量は '+XQ.ca(q*q)+' − '+XQ.ca(p*p)+' = '+XQ.ca(dq)+'、xの増加量は '+XQ.sg(q)+' − '+XQ.pa(p)+' = '+dx+' なので、変化の割合は '+XQ.ca(dq)+' × 1/'+dx+' = '+XQ.ca(s)+'。これが '+XQ.sg(r)+' に等しいので、'+XQ.ca(s)+' = '+XQ.sg(r)+(s===1?'':'、a = '+XQ.sg(r)+' × '+XQ.pa(1/s)+' = '+ans)+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-quad-range-a',slot:'short',lane:'function-short',item:XQ.item7,label:'yの変域から関数y＝ax²のaを求める',method:'yの値の符号からaの符号を決め、xの変域の両はしのうち0から遠い方でyが最大（最小）になることを使う。',year:2025,file:'math_mondai',gen(H){
   const A=[[1,1],[2,1],[3,1],[-1,1],[-2,1],[-3,1],[1,2],[-1,2],[1,3],[-1,3],[1,4],[-1,4],[2,3],[-2,3],[3,4],[3,2],[-3,2]];
   for(let t=0;t<300;t++){const a=A[H.R(0,A.length-1)],u=-H.R(1,6),v=H.R(1,6);if(-u===v)continue;const mx=Math.max(u*u,v*v);if((a[0]*mx)%a[1])continue;
    const M=a[0]*mx/a[1],far=u*u>v*v?u:v,near=far===u?v:u,m={u,v,M},ans=toFr(a[0]/a[1]);
    const rg=M>0?'0 ≦ y ≦ '+M:XQ.sg(M)+' ≦ y ≦ 0';
    const q0='関数 y = ax² について、x の変域が '+XQ.sg(u)+' ≦ x ≦ '+v+' のとき、y の変域は '+rg+' である。a の値を求めよ。';
    const ex=(M>0?'y の値が 0 以上なので a > 0 である。':'y の値が 0 以下なので a < 0 である。')+'x の変域に 0 がふくまれるので、x = 0 のとき y = 0 となる。また、x の値が 0 から遠いほど y の値の絶対値は大きくなる。x = '+XQ.sg(far)+' は x = '+XQ.sg(near)+' より 0 から遠いので、x = '+XQ.sg(far)+' のとき y = '+XQ.sg(M)+' となる。'+XQ.ca(mx)+' = '+XQ.sg(M)+' より、a = '+XQ.sg(M)+' × 1/'+mx+' = '+ans+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-quad-range-side',slot:'short',lane:'function-short',item:XQ.item7,label:'関数y＝ax²の変域（xの変域に0をふくまないとき）',method:'xの変域に0がふくまれないので、yの最大値・最小値はxの変域の両はしでとる。',year:2021,file:'math_mondai',gen(H){
   const A=[[1,1],[2,1],[3,1],[-1,1],[-2,1],[-3,1],[1,2],[-1,2],[1,3],[-1,3],[1,4],[-1,4]];
   for(let t=0;t<300;t++){const a=A[H.R(0,A.length-1)],neg=H.R(0,1);let p=H.R(1,5),q=H.R(p+1,6);if(neg)[p,q]=[-q,-p];if((p*p)%a[1]||(q*q)%a[1])continue;
    const m={a,p,q},yp=a[0]*p*p/a[1],yq=a[0]*q*q/a[1],lo=Math.min(yp,yq),hi=Math.max(yp,yq),ans=toFr(lo)+' ≦ y ≦ '+toFr(hi);
    const q0='関数 y = '+XQ.co(a[0]/a[1])+'x² について、x の変域が '+XQ.sg(p)+' ≦ x ≦ '+XQ.sg(q)+' のときの y の変域を求めよ。';
    const ex='x の変域に 0 がふくまれないので、y の最大値と最小値は、x の変域の両はしでとる。x = '+XQ.sg(p)+' のとき '+XQ.sq(a[0]/a[1],p,yp)+'、x = '+XQ.sg(q)+' のとき '+XQ.sq(a[0]/a[1],q,yq)+'。よって y の変域は '+ans+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-quad-range-end',slot:'short',lane:'function-short',item:XQ.item7,label:'yの変域からxの変域のはしの値を求める（関数y＝ax²）',method:'わかっているはしのyの値と、yの最大値（最小値）をくらべ、もう一方のはしで最大（最小）になることから方程式をつくる。',year:2025,file:'math_mondai',gen(H){
   const A=[[1,1],[2,1],[3,1],[-1,1],[-2,1],[-3,1],[1,2],[-1,2]];
   for(let t=0;t<300;t++){const a=A[H.R(0,A.length-1)],u=-H.R(1,4),b=H.R(1-u,6);if((u*u)%a[1]||(b*b)%a[1])continue;
    const av=a[0]/a[1],M=av*b*b,yu=av*u*u,m={a,u,M},ans=String(b);
    const rg=M>0?'0 ≦ y ≦ '+M:XQ.sg(M)+' ≦ y ≦ 0';
    const q0='関数 y = '+XQ.co(av)+'x² について、x の変域が '+XQ.sg(u)+' ≦ x ≦ b のとき、y の変域は '+rg+' である。b の値を求めよ。';
    const ex='y の変域に 0 がふくまれるので、x の変域にも 0 がふくまれ、b > 0 である。x = '+XQ.sg(u)+' のとき y = '+toFr(yu)+' で、これは y の'+(M>0?'最大値 '+M+' より小さい':'最小値 '+XQ.sg(M)+' より大きい')+'。よって x = b のとき y = '+XQ.sg(M)+' となるので、'+XQ.co(av)+'b² = '+XQ.sg(M)+(av===1?'':'、b² = '+XQ.sg(M)+' × '+XQ.pa(1/av)+' = '+b*b)+'。b > 0 より b = '+b+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-inverse-rate',slot:'short',lane:'function-short',item:XQ.item7,label:'反比例の変化の割合',method:'両はしのxの値からyの値を求め、yの増加量にxの増加量の逆数をかけて変化の割合を求める。反比例の変化の割合は一定ではない。',year:2012,file:'math_mondai',gen(H){
   const K=[6,8,12,18,20,24,30,36];
   for(let t=0;t<300;t++){const k=K[H.R(0,K.length-1)]*(H.R(0,1)?1:-1),dv=[];for(let d=1;d<=Math.abs(k);d++)if(k%d===0)dv.push(d);if(dv.length<3)continue;
    let p=dv[H.R(0,dv.length-1)],q=dv[H.R(0,dv.length-1)];if(p===q)continue;if(p>q)[p,q]=[q,p];if(H.R(0,1))[p,q]=[-q,-p];
    const m={k,p,q},yp=k/p,yq=k/q,dy=yq-yp,dx=q-p,ans=toFr(-k/(p*q));
    const q0='関数 y = '+(k<0?'−':'')+XQ.fx(Math.abs(k),'x')+' について、x の値が '+XQ.sg(p)+' から '+XQ.sg(q)+' まで増加するときの変化の割合を求めよ。';
    const ex='x = '+XQ.sg(p)+' のとき y = '+XQ.sg(k)+' × '+XQ.pa(1/p)+' = '+XQ.sg(yp)+'、x = '+XQ.sg(q)+' のとき y = '+XQ.sg(k)+' × '+XQ.pa(1/q)+' = '+XQ.sg(yq)+'。yの増加量は '+XQ.sg(yq)+' − '+XQ.pa(yp)+' = '+XQ.sg(dy)+'、xの増加量は '+XQ.sg(q)+' − '+XQ.pa(p)+' = '+dx+'。変化の割合は '+XQ.sg(dy)+' × 1/'+dx+' = '+ans+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-linear-range',slot:'short',lane:'function-short',item:XQ.item7,label:'一次関数の変域',method:'一次関数のグラフは直線なので、yの最大値・最小値はxの変域の両はしでとる。傾きが負のときは、xが大きい方でyが小さくなる。',year:2017,file:'math_mondai',gen(H){
   const K=[[1,1],[2,1],[3,1],[4,1],[-1,1],[-2,1],[-3,1],[-4,1],[1,2],[-1,2],[3,2],[-3,2],[1,3],[-1,3]];
   for(let t=0;t<300;t++){const k=K[H.R(0,K.length-1)],c=H.R(-6,6),u=H.R(-6,4),v=H.R(u+2,7);if(u%k[1]||v%k[1])continue;
    const kv=k[0]/k[1],yu=kv*u+c,yv=kv*v+c,m={k,c,u,v},ans=toFr(Math.min(yu,yv))+' ≦ y ≦ '+toFr(Math.max(yu,yv));
    const q0='一次関数 '+lineStr(kv,c)+' について、x の変域が '+XQ.sg(u)+' ≦ x ≦ '+XQ.sg(v)+' のときの y の変域を求めよ。';
    const ex=(kv>0?'傾きが正なので、x が増加すると y も増加する。':'傾きが負なので、x が増加すると y は減少する。')+'x = '+XQ.sg(u)+' のとき '+XQ.ln(kv,c,u,yu)+'、x = '+XQ.sg(v)+' のとき '+XQ.ln(kv,c,v,yv)+'。よって y の変域は '+ans+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-quad-value',slot:'short',lane:'function-short',item:XQ.item7,label:'yはxの2乗に比例する・式と値',method:'y = ax² とおいて、1組のx、yの値を代入してaを求める。',year:2021,file:'math_mondai',gen(H){
   const A=[[1,1],[2,1],[3,1],[-1,1],[-2,1],[-3,1],[1,2],[-1,2],[1,3],[-1,3],[2,3],[-2,3],[1,4],[-1,4]];
   for(let t=0;t<300;t++){const a=A[H.R(0,A.length-1)],task=H.R(0,1),p=H.R(1,4)*(H.R(0,1)?1:-1),s=H.R(1,6)*(H.R(0,1)?1:-1);if((a[0]*p*p)%a[1]||Math.abs(s)===Math.abs(p))continue;
    const av=a[0]/a[1],q=av*p*p,m={p,q,s,task},ans=task?'y = '+XQ.co(av)+'x²':toFr(av*s*s);
    const q0='y は x の2乗に比例し、x = '+XQ.sg(p)+' のとき y = '+XQ.sg(q)+' である。'+(task?'y を x の式で表せ。':'x = '+XQ.sg(s)+' のときの y の値を求めよ。');
    const ex='y = ax² とおく。x = '+XQ.sg(p)+'、y = '+XQ.sg(q)+' を代入すると、'+XQ.sg(q)+' = a × '+XQ.pa(p)+'²、'+(p*p===1?'a = '+toFr(av):XQ.sg(q)+' = '+XQ.ca(p*p)+'、a = '+XQ.sg(q)+' × 1/'+(p*p)+' = '+toFr(av))+'。よって y = '+XQ.co(av)+'x²'+(task?'':'。x = '+XQ.sg(s)+' を代入すると、y = '+toFr(av)+' × '+XQ.pa(s)+'² = '+ans)+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-quad-same-range',slot:'short',lane:'function-short',item:XQ.item7,label:'関数y＝ax²と一次関数のyの変域が一致するときのa',method:'一次関数のyの変域を両はしから求め、y = ax² のyの変域がそれと同じになるように、0から遠い方のはしで方程式をつくる。',year:2025,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const k=H.R(1,4)*(H.R(0,1)?1:-1),u=-H.R(1,5),v=H.R(1,5);if(-u===v)continue;const c=k>0?-k*u:-k*v;
    const y1=k*u+c,y2=k*v+c,hi=Math.max(y1,y2),mx=Math.max(u*u,v*v),far=u*u>v*v?u:v,m={k,c,u,v},ans=toFr(hi/mx);
    const q0='2つの関数 y = ax² と '+lineStr(k,c)+' について、x の変域がどちらも '+XQ.sg(u)+' ≦ x ≦ '+v+' のとき、y の変域が一致した。a の値を求めよ。';
    const ex=lineStr(k,c)+' は、x = '+XQ.sg(u)+' のとき y = '+XQ.sg(y1)+'、x = '+v+' のとき y = '+XQ.sg(y2)+' なので、y の変域は 0 ≦ y ≦ '+hi+'。y = ax² の y の変域もこれと同じなので a > 0 で、x = 0 のとき y = 0、x の変域の両はしのうち 0 から遠い x = '+XQ.sg(far)+' のとき y = '+hi+' となる。'+XQ.ca(mx)+' = '+hi+' より、a = '+hi+' × 1/'+mx+' = '+ans+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-ang-two-tangents',slot:'angle',lane:'angle',item:XQ.item8,label:'円の外の点からひいた2本の接線と円周角',method:'接線は接点を通る半径に垂直なので、四角形OAPBの2つの角が90°。中心角∠AOBから円周角を求める。',year:2020,file:'math_mondai',gen(H){
   const task=H.R(0,1),x=2*H.R(20,55),y=90-x/2,r=5,ph=90-x/2,d=r/Math.sin(x/2*Math.PI/180),pk=()=>H.R(Math.ceil(ph)+35,325-Math.ceil(ph));let psi=pk();for(let i=0;i<50&&(Math.abs(psi-180-ph)<14||Math.abs(psi-180+ph)<14);i++)psi=pk();
   const P={O:[0,0],A:XQ.pt(r,ph),B:XQ.pt(r,-ph),P:[d,0],C:XQ.pt(r,psi)},m={task,x,pts:P},ans=(task?x:y)+'°';
   const q0='右の図で、点A、B、Cは円Oの周上の点で、直線PA、PBはそれぞれ点A、Bで円Oに接している。点Cは、2点A、Bを両はしとする弧のうち長い方の上にある。'+(task?'∠ACB = '+y+'°':'∠APB = '+x+'°')+' のとき、'+(task?'∠APB':'∠ACB')+' の大きさを求めよ。';
   const ex=task?'∠AOB は弧ABに対する中心角なので、円周角 ∠ACB の2倍で、'+y+'° × 2 = '+(2*y)+'°。OA、OBを結ぶと、接線は接点を通る半径に垂直なので ∠OAP = ∠OBP = 90°。四角形OAPBの内角の和は360°なので、∠APB = 360° − 90° − 90° − '+(2*y)+'° = '+x+'°。答え '+ans
    :'OA、OBを結ぶ。接線は接点を通る半径に垂直なので ∠OAP = ∠OBP = 90°。四角形OAPBの内角の和は360°なので、∠AOB = 360° − 90° − 90° − '+x+'° = '+(180-x)+'°。∠ACB は弧ABに対する円周角なので、中心角 ∠AOB の半分で、'+(180-x)+'° × 1/2 = '+y+'°。答え '+ans;
   return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[['P','A'],['P','B'],['C','A'],['C','B']],{circles:[[[0,0],r]],center:[0,0],off:{O:[-.7,-.7]}}),explanationHtml:ex}}},
  {id:'xt-ang-equal-chords',slot:'angle',lane:'angle',item:XQ.item8,label:'等しい弦と円周角（AB＝ADの四角形）',method:'等しい弦に対する弧は等しく、等しい弧に対する円周角は等しい。同じ弧に対する円周角を順につなぐ。',year:2022,file:'math_mondai',gen(H){
   const task=H.R(0,1),s=2*H.R(30,70),rest=360-2*s,t1=H.R(30,rest-30),r=5,b0=H.R(0,359);
   const P={A:XQ.pt(r,b0),B:XQ.pt(r,b0+s),C:XQ.pt(r,b0+s+t1),D:XQ.pt(r,b0+360-s)},m={task,s,pts:P},ans=(s/2)+'°';
   const q0='右の図で、4点A、B、C、Dは円周上の点で、AB = AD である。'+(task?'∠BAD = '+(180-s)+'° のとき、∠ACD':'∠BCD = '+s+'° のとき、∠ABD')+' の大きさを求めよ。';
   const ex=task?'△ABD は AB = AD の二等辺三角形なので、∠ABD = (180° − '+(180-s)+'°) × 1/2 = '+(s/2)+'°。∠ACD と ∠ABD は弧ADに対する円周角なので等しい。答え '+ans
    :'AB = AD より弧ABと弧ADの長さは等しいので、それぞれに対する円周角も等しく、∠ACB = ∠ACD である。∠ACB + ∠ACD = ∠BCD = '+s+'° なので、∠ACD = '+s+'° × 1/2 = '+(s/2)+'°。∠ABD と ∠ACD は弧ADに対する円周角なので等しい。答え '+ans;
   return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[['A','B'],['B','C'],['C','D'],['D','A'],['A','C'],['B','D']],{circles:[[[0,0],r]],center:[0,0]}),explanationHtml:ex}}},
  {id:'xt-ang-parallel-chords',slot:'angle',lane:'angle',item:XQ.item8,label:'平行な2つの弦と円周角・対角線の交点',method:'平行線の錯角と、同じ弧に対する円周角を組み合わせて、二等辺三角形を見つける。',year:2023,file:'math_mondai',gen(H){
   for(let t=0;t<200;t++){const task=H.R(0,1),a=H.R(22,68),p=H.R(10,Math.min(80,2*a-10)),q=2*a-p;if(q<10||q>80||p===q)continue;const r=5;
    const P={A:XQ.pt(r,180-p),B:XQ.pt(r,p),C:XQ.pt(r,360-q),D:XQ.pt(r,180+q)};P.E=XQ.meet(P.A,P.C,P.B,P.D);const m={task,a,pts:P},ans=(task?a:180-2*a)+'°';
    const q0='右の図で、4点A、B、C、Dは円周上の点で、AB ∥ DC である。線分ACと線分BDの交点をEとする。'+(task?'∠AEB = '+(180-2*a)+'° のとき、∠ACD':'∠ACD = '+a+'° のとき、∠AEB')+' の大きさを求めよ。';
    const ex=task?'AB ∥ DC より、平行線の錯角は等しいので ∠BAC = ∠ACD。∠ABD と ∠ACD は弧ADに対する円周角なので ∠ABD = ∠ACD。よって △ABE は ∠EAB = ∠EBA の二等辺三角形で、∠ACD = ∠EAB = (180° − '+(180-2*a)+'°) × 1/2 = '+a+'°。答え '+ans
     :'AB ∥ DC より、平行線の錯角は等しいので ∠BAC = ∠ACD = '+a+'°。∠ABD と ∠ACD は弧ADに対する円周角なので ∠ABD = '+a+'°。△ABEの内角の和より、∠AEB = 180° − '+a+'° − '+a+'° = '+(180-2*a)+'°。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[['A','B'],['B','C'],['C','D'],['D','A'],['A','C'],['B','D']],{circles:[[[0,0],r]],center:[0,0],off:{E:[0,-1]}}),explanationHtml:ex}}return null}},
  {id:'xt-ang-radius-isosceles',slot:'angle',lane:'angle',item:XQ.item8,label:'半径でできる2つの二等辺三角形と中心角',method:'OA = OB = OC から二等辺三角形の底角を順に移し、円周角∠ABCを求めてから中心角を考える。',year:2020,file:'math_mondai',gen(H){
   for(let t=0;t<200;t++){const task=H.R(0,1),a=H.R(15,40),c=H.R(15,40);if(a+c>75||a===c)continue;const r=5,tb=90+H.R(-20,20);
    const P={O:[0,0],A:XQ.pt(r,tb+180-2*a),B:XQ.pt(r,tb),C:XQ.pt(r,tb-180+2*c)},m={task,a,c,pts:P},ans=(task?90-a-c:2*(a+c))+'°';
    const q0='右の図で、3点A、B、Cは円Oの周上の点である。∠OAB = '+a+'°、∠OCB = '+c+'° のとき、'+(task?'∠OAC':'∠AOC')+' の大きさを求めよ。ただし、∠AOC は弧ACのうち点Bをふくまない方に対する中心角とする。';
    const ex='OA = OB より △OAB は二等辺三角形なので、∠OBA = ∠OAB = '+a+'°。同じように OB = OC より ∠OBC = ∠OCB = '+c+'°。よって ∠ABC = '+a+'° + '+c+'° = '+(a+c)+'°。∠AOC は弧ACに対する中心角なので、円周角 ∠ABC の2倍で、'+(a+c)+'° × 2 = '+(2*(a+c))+'°。'+(task?'△OAC は OA = OC の二等辺三角形なので、∠OAC = (180° − '+(2*(a+c))+'°) × 1/2 = '+(90-a-c)+'°。':'')+'答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[['O','A'],['O','B'],['O','C'],['A','B'],['B','C']].concat(task?[['A','C']]:[]),{circles:[[[0,0],r]],center:[0,0],off:{O:xqGap(P,'O',['A','B','C'])}}),explanationHtml:ex}}return null}},
  {id:'xt-ang-rect-fold',slot:'angle',lane:'angle',item:XQ.item8,label:'長方形の紙を折り返したときの角',method:'折り返した角は等しいこと、一直線の角が180°であること、平行線の錯角が等しいことを使う。',year:2018,file:'math_mondai',gen(H){
   for(let t=0;t<200;t++){const task=H.R(0,1),th=H.R(50,78),x=180-2*th,h=H.R(5,7),w=H.R(10,12),cot=1/Math.tan(th*Math.PI/180),fmax=Math.floor(w-1.5-h*cot);if(fmax<2)continue;const f=H.R(2,fmax);
    const P={A:[0,h],B:[0,0],C:[w,0],D:[w,h],E:[f+h*cot,h],F:[f,0]};P['C′']=XQ.refl(P.C,P.E,P.F);P['D′']=XQ.refl(P.D,P.E,P.F);if(['C′','D′'].some(n=>['A','B','C','D','E','F'].some(k=>XQ.dd(P[n],P[k])<1.2)||Math.abs(P[n][0])<.8||Math.abs(P[n][1]-h)<.8))continue;const m={task,th,pts:P},ans=(task?x:th)+'°';
    const q0='右の図のように、長方形ABCDの紙を、辺AD上の点Eと辺BC上の点Fを結ぶ線分EFを折り目として折り返し、頂点Cが移った点をC′、頂点Dが移った点をD′とする。'+(task?'∠AEF = '+th+'° のとき、∠BFC′':'∠BFC′ = '+x+'° のとき、∠AEF')+' の大きさを求めよ。';
    const ex=task?'AD ∥ BC より、平行線の錯角は等しいので ∠EFC = ∠AEF = '+th+'°。折り返した角は等しいので ∠EFC′ = ∠EFC = '+th+'°。B、F、C は一直線上にあるので、∠BFC′ = 180° − '+th+'° − '+th+'° = '+x+'°。答え '+ans
     :'折り返した角は等しいので ∠EFC′ = ∠EFC。B、F、C は一直線上にあるので ∠EFC′ + ∠EFC = 180° − '+x+'° = '+(2*th)+'°、∠EFC = '+(2*th)+'° × 1/2 = '+th+'°。AD ∥ BC より、平行線の錯角は等しいので ∠AEF = ∠EFC = '+th+'°。答え '+ans;
    const ctr=[w/2,h/2];return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[['A','B'],['B','F'],['A','E'],['E','F'],['F','C′'],['C′','D′'],['D′','E'],['F','C',true],['C','D',true],['D','E',true]],{center:ctr,off:Object.assign({E:[.6,-.9],F:[0,-1]},xqOut(P,['F','C′','D′','E'],['C′','D′']))}),explanationHtml:ex}}return null}},
  {id:'xt-ang-rhombus-equilateral',slot:'angle',lane:'angle',item:XQ.item8,label:'ひし形と正三角形でできる二等辺三角形の角',method:'ひし形の辺と正三角形の辺がすべて等しいことから二等辺三角形を見つけ、底角を求める。',year:2018,file:'math_mondai',gen(H){
   for(let t=0;t<200;t++){const task=H.R(0,1),b=2*H.R(35,55);if(b===90)continue;const s=6;
    const P={A:XQ.pt(s,b),B:[0,0],C:[s,0]};P.D=[P.A[0]+s,P.A[1]];P.E=[s/2,s*Math.sqrt(3)/2];const m={task,b,pts:P},ans=(task?30+b/2:120-b/2)+'°';
    const q0='右の図で、四角形ABCDはひし形で、点Eはひし形の内部の点であり、△EBCは正三角形である。∠ABC = '+b+'° のとき、'+(task?'∠CED':'∠BAE')+' の大きさを求めよ。';
    const ex=task?'AB ∥ DC より、ひし形のとなり合う角の和は180°なので、∠BCD = 180° − '+b+'° = '+(180-b)+'°。∠ECD = '+(180-b)+'° − 60° = '+(120-b)+'°。四角形ABCDはひし形で、△EBCは正三角形なので CE = CB = CD。△CDE は二等辺三角形なので、∠CED = (180° − '+(120-b)+'°) × 1/2 = '+(30+b/2)+'°。答え '+ans
     :'四角形ABCDはひし形なので BA = BC。△EBCは正三角形なので BE = BC、∠EBC = 60°。よって BA = BE で、△BAE は二等辺三角形である。∠ABE = '+b+'° − 60° = '+(b-60)+'° なので、∠BAE = (180° − '+(b-60)+'°) × 1/2 = '+(120-b/2)+'°。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[['A','B'],['B','C'],['C','D'],['D','A'],['E','B'],['E','C'],task?['E','D']:['E','A']],{center:[(P.A[0]+P.C[0])/2,P.A[1]/2],off:{E:[0,-1]}}),explanationHtml:ex}}return null}},
  {id:'xt-ang-isosceles-chain',slot:'angle',lane:'angle',item:XQ.item8,label:'等しい線分を折れ線のように並べた二等辺三角形の連続',method:'二等辺三角形の底角と、三角形の外角はそのとなりにない2つの内角の和に等しいことを、くり返し使う。',year:2018,file:'math_mondai',gen(H){
   const task=H.R(0,1),a=H.R(12,24),u=[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
   const A=[1,0],B=[2*u[0]*u[0],2*u[0]*u[1]],C=[B[0]+Math.sqrt(1-B[1]*B[1]),0],cu=C[0]*u[0],D=[(cu+Math.sqrt(1-C[0]*C[0]+cu*cu))*u[0],(cu+Math.sqrt(1-C[0]*C[0]+cu*cu))*u[1]];
   const P={O:[0,0],A,B,C,D},m={task,a,pts:P},ans=(task?a:180-6*a)+'°',X=[C[0]+.9,0],Y=[D[0]+.9*u[0],D[1]+.9*u[1]];
   const q0='右の図のように、∠XOYの辺OX上に点A、Cを、辺OY上に点B、Dを、OA = AB = BC = CD となるようにとる。'+(task?'∠BCD = '+(180-6*a)+'° のとき、∠XOY':'∠XOY = '+a+'° のとき、∠BCD')+' の大きさを求めよ。';
   const ch='△OAB は OA = AB の二等辺三角形なので ∠ABO = ∠AOB。∠BAC は △OABの外角なので ∠AOB の2倍。△ABC は AB = BC の二等辺三角形なので ∠BCA = ∠BAC で、∠AOB の2倍。∠CBD は △OBCの外角なので ∠BOC + ∠BCO で、∠AOB の3倍。△BCD は BC = CD の二等辺三角形なので ∠CDB = ∠CBD で、∠AOB の3倍。';
   const ex=task?ch+'∠XOY = x° とすると、△BCDの内角の和より '+(180-6*a)+' + 3x + 3x = 180、6x = '+(6*a)+'、x = '+(6*a)+' × 1/6 = '+a+'。答え '+ans
    :ch+'∠CBD = ∠CDB = '+a+'° × 3 = '+(3*a)+'°。△BCDの内角の和より、∠BCD = 180° − '+(3*a)+'° − '+(3*a)+'° = '+(180-6*a)+'°。答え '+ans;
   return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[['O',X],['O',Y],['A','B'],['B','C'],['C','D']],{labels:[['X',X],['Y',Y]],off:{O:[-.7,-.7],A:[0,-1],C:[0,-1],B:[-.3,1],D:[-.3,1]}}),explanationHtml:ex}}},
  {id:'xt-ang-exterior-bisectors',slot:'angle',lane:'angle',item:XQ.item8,label:'三角形の2つの外角の二等分線の交点',method:'外角は180°から内角をひいて求め、その半分を使って、二等分線と辺BCでできる三角形の内角の和を考える。',year:2018,file:'math_mondai',gen(H){
   for(let t=0;t<200;t++){const task=H.R(0,1);let b,c,a;if(task){a=2*H.R(20,50);b=H.R(35,80);c=180-a-b}else{b=2*H.R(20,40);c=2*H.R(20,40);a=180-b-c}if(c<35||c>85||a<30)continue;
    const w=6,tb=Math.tan(b*Math.PI/180),tc=Math.tan(c*Math.PI/180),ax=w*tc/(tb+tc),A=[ax,ax*tb],B=[0,0],C=[w,0],Pp=[-.6*A[0],-.6*A[1]],Q=[w+.6*(w-A[0]),-.6*A[1]];
    const u=(V,X)=>{const d=[X[0]-V[0],X[1]-V[1]],L=Math.hypot(...d);return [d[0]/L,d[1]/L]},b1=u(B,Pp),b2=u(B,C),c1=u(C,Q),c2=u(C,B),D=XQ.meet(B,[b1[0]+b2[0],b1[1]+b2[1]],C,[C[0]+c1[0]+c2[0],C[1]+c1[1]+c2[1]]);
    const P={A,B,C,P:Pp,Q,D},m={task,a,b,c,pts:P},v=task?90-a/2:(b+c)/2,ans=v+'°';
    const q0='右の図で、△ABCの辺ABをBの方に延ばした直線上に点P、辺ACをCの方に延ばした直線上に点Qをとる。∠PBCの二等分線と∠QCBの二等分線の交点をDとする。'+(task?'∠BAC = '+a+'°':'∠ABC = '+b+'°、∠ACB = '+c+'°')+' のとき、∠BDC の大きさを求めよ。';
    const ex=task?'△ABCの内角の和より ∠ABC + ∠ACB = 180° − '+a+'° = '+(180-a)+'°。∠PBC = 180° − ∠ABC、∠QCB = 180° − ∠ACB なので、∠PBC + ∠QCB = 360° − '+(180-a)+'° = '+(180+a)+'°。∠DBC + ∠DCB はその半分で、'+(180+a)+'° × 1/2 = '+(90+a/2)+'°。△DBCの内角の和より、∠BDC = 180° − '+(90+a/2)+'° = '+v+'°。答え '+ans
     :'∠PBC = 180° − '+b+'° = '+(180-b)+'°、∠QCB = 180° − '+c+'° = '+(180-c)+'°。BD、CD はそれぞれの角の二等分線なので、∠DBC = '+(180-b)+'° × 1/2 = '+(90-b/2)+'°、∠DCB = '+(180-c)+'° × 1/2 = '+(90-c/2)+'°。△DBCの内角の和より、∠BDC = 180° − '+(90-b/2)+'° − '+(90-c/2)+'° = '+v+'°。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[['A','B'],['B','C'],['C','A'],['B','P'],['C','Q'],['B','D'],['C','D']],{off:{A:[0,1],B:[-1,.5],C:[1,.5],P:[-1,0],Q:[1,0],D:[0,-1]}}),explanationHtml:ex}}return null}},
  {id:'xt-ang-parallelogram-bisector',slot:'angle',lane:'angle',item:XQ.item8,label:'平行四辺形と角の二等分線でできる角',method:'平行四辺形の向かい合う角は等しく、となり合う角の和は180°。AD ∥ BC の錯角で、二等分線がつくる角を移す。',year:2018,file:'math_mondai',gen(H){
   for(let t=0;t<200;t++){const task=H.R(0,1),g=2*H.R(25,65);if(g===90)continue;const beta=task?g:180-g,s=4,L=H.R(6,8);
    const P={A:XQ.pt(s,beta),B:[0,0],C:[L,0]};P.D=[P.A[0]+L,P.A[1]];P.E=[P.A[0]+s,P.A[1]];const m={task,g,pts:P},ans=(task?g/2:90+g/2)+'°';
    const q0='右の図で、四角形ABCDは平行四辺形で、∠ABCの二等分線と辺ADの交点をEとする。'+(task?'∠ADC = '+g+'° のとき、∠AEB':'∠BAD = '+g+'° のとき、∠BED')+' の大きさを求めよ。';
    const ex=task?'平行四辺形の向かい合う角は等しいので ∠ABC = ∠ADC = '+g+'°。BEは∠ABCの二等分線なので ∠EBC = '+g+'° × 1/2 = '+(g/2)+'°。AD ∥ BC より、平行線の錯角は等しいので ∠AEB = ∠EBC = '+(g/2)+'°。答え '+ans
     :'AD ∥ BC より、平行四辺形のとなり合う角の和は180°なので ∠ABC = 180° − '+g+'° = '+(180-g)+'°。BEは∠ABCの二等分線なので ∠EBC = '+(180-g)+'° × 1/2 = '+(90-g/2)+'°。AD ∥ BC より、平行線の錯角は等しいので ∠AEB = ∠EBC = '+(90-g/2)+'°。A、E、D は一直線上にあるので、∠BED = 180° − '+(90-g/2)+'° = '+(90+g/2)+'°。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[['A','B'],['B','C'],['C','D'],['D','A'],['B','E']],{off:{A:[0,1],D:[0,1],E:[0,1],B:[-.7,-.7],C:[.7,-.7]}}),explanationHtml:ex}}return null}},
  {id:'xt-cons-tangent-two-lines',slot:'construction',lane:'construction',item:XQ.item9,label:'2直線に接し、一方の直線上の点で接する円の中心',method:'円の中心は2直線から等しい距離にあるので角の二等分線上にあり、接点を通る半径は接線に垂直なので点Aを通る垂線上にある。',year:2021,file:'math_mondai',gen(H){
   const ph=H.R(40,80),a=H.R(5,8),P={O:[0,0],A:[a,0],B:XQ.pt(6,ph)},ans=[a,a*Math.tan(ph/2*Math.PI/180)],rr=ans[1],m={ph,a,pts:P,ans};
   const L1=[[-2,0],[a+3,0]],L2=[XQ.pt(-2,ph),XQ.pt(Math.max(9,a+3),ph)],segs=[[L1[0],L1[1]],[L2[0],L2[1]]],labs=[['ℓ',L1[1]],['m',L2[1]]];
   const r1=2.2,E1=[r1,0],F1=XQ.pt(r1,ph),bi=XQ.pt(r1*1.4,ph/2),G=[a+1.6,0],G2=[a-1.6,0],K=[a,2];
   const af=xqFig(H,Object.assign({},P,{P:ans}),segs.concat([[[0,0],XQ.pt(Math.hypot(...ans)*1.25,ph/2),true],[[a,-1],[a,rr*1.25],true]]),{labels:labs,circles:[[ans,rr,true]],arcs:[[[0,0],r1,-8,ph+8],xqTr(E1,bi),xqTr(F1,bi),xqTr([a,0],G,10),xqTr([a,0],G2,10),xqTr(G,K),xqTr(G2,K)],off:{O:[.3,-1],A:[.5,-1],P:XQ.pt(1,(ph/2+90)/2)}});
   const q0='右の図で、2直線ℓ、mは点Oで交わり、点Aは直線ℓ上の点、点Bは直線m上の点である。∠AOBの内部にあって、直線ℓ、mの両方に接し、点Aで直線ℓに接する円の中心P'+XQ.cons;
   const ex='① 点Oを中心とする円をかき、ℓ、mとの交点をそれぞれ中心として同じ半径の円をかく。その交点と点Oを通る直線をひく（∠AOBの二等分線）。② 点Aを中心とする円をかいて直線ℓとの交点を2つつくり、その2点をそれぞれ中心として同じ半径の円をかく。その交点と点Aを通る直線をひく（点Aを通るℓの垂線）。③ ①と②の直線の交点をPとする。円の中心は、接する2直線から等しい距離にあるので∠AOBの二等分線上にあり、接点Aを通る半径は接線ℓに垂直なので、点Aを通るℓの垂線上にある。答え '+XQ.ok;
   return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,segs,{labels:labs,off:{O:[.3,-1],A:[.5,-1]}}),answerFigureHtml:af,explanationHtml:ex,height:65}}},
  {id:'xt-cons-circle-equidistant',slot:'construction',lane:'construction',item:XQ.item9,label:'円周上で2点から等しい距離にある点',method:'2点A、Bから等しい距離にある点は線分ABの垂直二等分線上にあるので、その直線と円との交点を考える。',year:2020,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const r=5,ra=()=>{const t0=H.R(0,359),d=H.R(10,35)/10;return XQ.pt(d,t0)},A=ra(),B=ra();if(XQ.dd(A,B)<2.5||XQ.dl([0,0],A,B)<.8)continue;
    const M=[(A[0]+B[0])/2,(A[1]+B[1])/2],L=XQ.dd(A,B),n=[-(B[1]-A[1])/L,(B[0]-A[0])/L],bq=M[0]*n[0]+M[1]*n[1],cq=M[0]*M[0]+M[1]*M[1]-r*r,dsc=bq*bq-cq;if(dsc<=0)continue;
    const cand=[-bq+Math.sqrt(dsc),-bq-Math.sqrt(dsc)].map(s=>[M[0]+s*n[0],M[1]+s*n[1]]).filter(p=>XQ.side(p,A,B)===-XQ.side([0,0],A,B));if(cand.length!==1)continue;const ans=cand[0];
    const P={O:[0,0],A,B},m={r,pts:P,ans},rc=.72*L,h=Math.sqrt(rc*rc-L*L/4),I1=[M[0]+h*n[0],M[1]+h*n[1]],I2=[M[0]-h*n[0],M[1]-h*n[1]],dm=XQ.dd(ans,M),tw=[(ans[0]-M[0])/dm,(ans[1]-M[1])/dm],e1=Math.max(dm,h)+.6,ext=[M[0]+tw[0]*e1,M[1]+tw[1]*e1],ext2=[M[0]-tw[0]*(h+.6),M[1]-tw[1]*(h+.6)];
    const af=xqFig(H,Object.assign({},P,{P:ans}),[['A','B'],[ext,ext2,true]],{circles:[[[0,0],r]],center:[0,0],arcs:[xqTr(A,I1),xqTr(A,I2),xqTr(B,I1),xqTr(B,I2)],off:{O:[-.7,-.7]}});
    const q0='右の図で、点A、Bは円Oの内部の点である。円Oの周上にあり、2点A、Bから等しい距離にある点のうち、直線ABについて点Oと反対側にある点P'+XQ.cons;
    const ex='① 2点A、Bをそれぞれ中心として同じ半径の円をかき、その2つの交点を通る直線（線分ABの垂直二等分線）をひく。② ①の直線と円Oとの交点のうち、直線ABについて点Oと反対側にある点をPとする。2点A、Bから等しい距離にある点は、線分ABの垂直二等分線上にある。答え '+XQ.ok;
    return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,[['A','B']],{circles:[[[0,0],r]],center:[0,0],off:{O:[-.7,-.7]}}),answerFigureHtml:af,explanationHtml:ex,height:65}}return null}},
  {id:'xt-cons-right-isosceles',slot:'construction',lane:'construction',item:XQ.item9,label:'線分を斜辺とする直角二等辺三角形の頂点',method:'PA = PB から点Pは線分ABの垂直二等分線上にあり、∠APB = 90° から線分ABを直径とする円の周上にある。',year:2019,file:'math_mondai',gen(H){
   const w=H.R(6,9),P={A:[0,0],B:[w,0],C:[H.R(1,w-1),H.R(3,6)]},M=[w/2,0],ans=[w/2,-w/2],m={w,pts:P,ans},rc=.7*w,h=Math.sqrt(rc*rc-w*w/4),I1=[w/2,h],I2=[w/2,-h];
   const af=xqFig(H,Object.assign({},P,{M,P:ans}),[['A','B'],['B','C'],['C','A'],[[w/2,h+.6],[w/2,-w/2-.8],true],['A','P',true],['B','P',true]],{circles:[[M,w/2,true]],arcs:[xqTr(P.A,I1),xqTr(P.A,I2),xqTr(P.B,I1),xqTr(P.B,I2)],off:{M:[.5,1],P:[.6,-.8]}});
   const q0='右の図で、△ABCがある。辺ABを斜辺とする直角二等辺三角形ABPの頂点Pのうち、直線ABについて点Cと反対側にある点P'+XQ.cons;
   const ex='① 2点A、Bをそれぞれ中心として同じ半径の円をかき、その2つの交点を通る直線（線分ABの垂直二等分線）をひく。線分ABとの交点をMとする。② 点Mを中心として半径MAの円をかき、①の直線との交点のうち、直線ABについて点Cと反対側にある点をPとする。PはABの垂直二等分線上にあるので PA = PB。MA = MB = MP なので、点Pは線分ABを直径とする円の周上にあり、∠APB = 90°。答え '+XQ.ok;
   return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,[['A','B'],['B','C'],['C','A']]),answerFigureHtml:af,explanationHtml:ex,height:65}}},
  {id:'xt-q7-inverse-range',slot:'short',lane:'function-short',item:XQ.item7,label:'反比例の変域',method:'xの変域に0がふくまれないとき、反比例のグラフはその範囲で増加か減少のどちらかなので、yの最大値・最小値はxの変域の両はしでとる。',year:2017,file:'math_mondai',gen(H){
   const K=[6,8,12,16,18,20,24,30,36,48];
   for(let t=0;t<300;t++){const task=H.R(0,1),k=K[H.R(0,K.length-1)]*(H.R(0,1)?1:-1),ak=Math.abs(k),dv=[];for(let d=1;d<=ak;d++)if(ak%d===0)dv.push(d);
    let p=dv[H.R(0,dv.length-1)],q=dv[H.R(0,dv.length-1)];if(p===q||Math.max(p,q)>12)continue;if(p>q)[p,q]=[q,p];if(H.R(0,1))[p,q]=[-q,-p];
    const yp=k/p,yq=k/q,lo=Math.min(yp,yq),hi=Math.max(yp,yq),rg=XQ.sg(lo)+' ≦ y ≦ '+XQ.sg(hi),fn='y = '+(k<0?'−':'')+XQ.fx(ak,'x'),xr=XQ.sg(p)+' ≦ x ≦ '+XQ.sg(q);
    if(!task){const m={task,k,p,q},ans=rg;
     const q0='関数 '+fn+' について、x の変域が '+xr+' のときの y の変域を求めよ。';
     const ex='x の変域に 0 がふくまれず、比例定数が'+(k>0?'正なので、この範囲では x の値が増加すると y の値は減少する。':'負なので、この範囲では x の値が増加すると y の値も増加する。')+'x = '+XQ.sg(p)+' のとき y = '+XQ.sg(k)+' × '+XQ.pa(1/p)+' = '+XQ.sg(yp)+'、x = '+XQ.sg(q)+' のとき y = '+XQ.sg(k)+' × '+XQ.pa(1/q)+' = '+XQ.sg(yq)+'。よって y の変域は '+ans+'。答え '+ans;
     return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}
    const sd=H.R(0,1)?'lo':'hi',M=sd==='lo'?lo:hi,b=sd==='lo'?hi:lo,dec=k>0,xM=(sd==='hi')===dec?p:q,xo=xM===p?q:p,m={task,k,p,q,sd,M},ans='a = '+XQ.sg(k)+'、b = '+XQ.sg(b);
    const q0='関数 y = '+XQ.fx('a','x')+' について、x の変域が '+xr+' のとき、y の変域は '+(sd==='lo'?XQ.sg(M)+' ≦ y ≦ b':'b ≦ y ≦ '+XQ.sg(M))+' である。a、b の値を求めよ。';
    const ex='y の値が'+(M>0?'正':'負')+'で、x の値が'+(p>0?'正':'負')+'なので、a '+(dec?'>':'<')+' 0 である。'+(dec?'a > 0 なので、この範囲では x の値が増加すると y の値は減少する。':'a < 0 なので、この範囲では x の値が増加すると y の値も増加する。')+'よって y が'+(sd==='hi'?'最大値':'最小値')+' '+XQ.sg(M)+' をとるのは x = '+XQ.sg(xM)+' のときである。y = '+XQ.fx('a','x')+' より a = xy なので、a = '+XQ.sg(xM)+' × '+XQ.pa(M)+' = '+XQ.sg(k)+'。x = '+XQ.sg(xo)+' のとき y = '+XQ.sg(k)+' × '+XQ.pa(1/xo)+' = '+XQ.sg(b)+' なので、b = '+XQ.sg(b)+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-prop-inverse',slot:'short',lane:'function-short',item:XQ.item7,label:'比例と反比例のグラフの交点',method:'交点は両方のグラフ上にあるので、その座標はどちらの式も成り立たせる。わかっている式から交点の座標を求め、もう一方の式に代入する。',year:2012,file:'math_mondai',gen(H){
   const K=[6,8,12,18,20,24,30,36],AL=[[1,2],[1,3],[2,3],[1,1],[2,1],[3,1],[3,2],[3,4],[4,3]];
   for(let t=0;t<300;t++){const task=H.R(0,2);
    if(task===1){const af=AL[H.R(0,AL.length-1)],a=af[0]/af[1]*(H.R(0,1)?1:-1),tt=H.R(1,6)*(H.R(0,1)?1:-1),y=a*tt;if(Math.abs(y-Math.round(y))>1e-9||Math.abs(tt)<2)continue;const k=tt*y,m={task,a,t:tt},ans=toFr(k);
     const q0='比例 '+lineStr(a,0)+' のグラフと反比例 y = '+XQ.fx('a','x')+' のグラフが点Aで交わっている。点Aの x 座標が '+XQ.sg(tt)+' のとき、a の値を求めよ。';
     const ex='点Aは '+lineStr(a,0)+' のグラフ上にあるので、x = '+XQ.sg(tt)+' を代入して y = '+toFr(a)+' × '+XQ.pa(tt)+' = '+XQ.sg(y)+'。点A('+XQ.sg(tt)+', '+XQ.sg(y)+') は y = '+XQ.fx('a','x')+' のグラフ上にもあり、a = xy なので、a = '+XQ.sg(tt)+' × '+XQ.pa(y)+' = '+ans+'。答え '+ans;
     return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}
    const k=K[H.R(0,K.length-1)]*(H.R(0,1)?1:-1),ak=Math.abs(k),dv=[];for(let d=2;d<=ak;d++)if(ak%d===0&&d<=12)dv.push(d);const tt=dv[H.R(0,dv.length-1)]*(H.R(0,1)?1:-1),y=k/tt,a=y/tt,fn='y = '+(k<0?'−':'')+XQ.fx(ak,'x');
    const st='点Aは '+fn+' のグラフ上にあるので、x = '+XQ.sg(tt)+' を代入して y = '+XQ.sg(k)+' × '+XQ.pa(1/tt)+' = '+XQ.sg(y)+'。';
    if(task===0){const m={task,k,t:tt},ans=toFr(a);
     const q0='比例 y = ax のグラフと反比例 '+fn+' のグラフが点Aで交わっている。点Aの x 座標が '+XQ.sg(tt)+' のとき、a の値を求めよ。';
     const ex=st+'点A('+XQ.sg(tt)+', '+XQ.sg(y)+') は y = ax のグラフ上にもあるので、'+XQ.sg(y)+' = '+XQ.ca(tt)+'、a = '+XQ.sg(y)+' × '+XQ.pa(1/tt)+' = '+ans+'。答え '+ans;
     return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}
    const m={task,k,a,t:tt},ans='('+XQ.sg(-tt)+', '+XQ.sg(-y)+')';
    const q0='比例 y = ax のグラフと反比例 '+fn+' のグラフが2点A、Bで交わっている。点Aの x 座標が '+XQ.sg(tt)+' のとき、点Bの座標を求めよ。';
    const ex=st+'よって A('+XQ.sg(tt)+', '+XQ.sg(y)+')。比例のグラフも反比例のグラフも、原点を対称の中心とする点対称な図形なので、2つの交点A、Bは原点について対称な位置にある。よって点Bの座標は '+ans+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-ang-star',slot:'angle',lane:'angle',item:XQ.item8,label:'星形五角形の先の角',method:'三角形の外角はそのとなりにない2つの内角の和に等しいことを2回使い、星形の先の角を1つの三角形に集める。',year:2018,file:'math_mondai',gen(H){
   const nm={A:'∠CAD',B:'∠DBE',C:'∠ACE',D:'∠ADB',E:'∠BEC'},ord=['A','C','E','B','D'],hull=['A','B','C','D','E'];
   for(let t=0;t<400;t++){const task=H.R(0,1),tp=xqSplit(H,5,180,24,48);if(!tp)continue;const tip={A:tp[0],B:tp[1],C:tp[2],D:tp[3],E:tp[4]};let d=H.R(0,359);const dirs=[d];
    for(let i=1;i<5;i++){d+=180-tip[ord[i]];dirs.push(d)}
    const w=xqWalk(H,dirs,5,9);if(!w)continue;const P={};ord.forEach((n,i)=>{P[n]=w[i]});
    const cr=hull.map((n,i)=>{const a=P[n],b=P[hull[(i+1)%5]],c=P[hull[(i+2)%5]];return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])});if(!(cr.every(x=>x>0)||cr.every(x=>x<0)))continue;
    const F=XQ.meet(P.A,P.D,P.B,P.E),G=XQ.meet(P.A,P.C,P.B,P.E),I=[F,G,XQ.meet(P.C,P.E,P.B,P.D),XQ.meet(P.C,P.E,P.D,P.A),XQ.meet(P.A,P.C,P.B,P.D)];
    if(!xqOnSeg(G,P.B,F)||!xqOnSeg(F,G,P.E)||!xqOnSeg(F,P.A,P.D)||!xqOnSeg(G,P.A,P.C))continue;
    let near=Infinity;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)near=Math.min(near,XQ.dd(I[i],I[j]));if(near<1.1)continue;
    const xs=hull.map(n=>P[n][0]),ys=hull.map(n=>P[n][1]),ar=(Math.max(...xs)-Math.min(...xs))/(Math.max(...ys)-Math.min(...ys));if(ar<.75||ar>1.7)continue;
    const segs=[['A','C'],['C','E'],['E','B'],['B','D'],['D','A']],off=xqOut(P,hull,hull);
    if(!task){const u=hull[H.R(0,4)],gv=hull.filter(n=>n!==u),m={task,u,pts:P},ans=tip[u]+'°';
     const q0='右の図のように、5つの点A、B、C、D、Eを線分AC、CE、EB、BD、DAで結んで星形の図形をつくった。'+gv.map(n=>nm[n]+' = '+tip[n]+'°').join('、')+' のとき、'+nm[u]+' の大きさを求めよ。';
     const ex='線分ADとBEの交点をF、線分ACとBEの交点をGとする。∠AFG は △BDF の外角なので、∠AFG = ∠DBE + ∠ADB。∠AGF は △CEG の外角なので、∠AGF = ∠ACE + ∠BEC。△AFGの内角の和より ∠CAD + ∠AFG + ∠AGF = 180° なので、∠CAD + ∠DBE + ∠ACE + ∠ADB + ∠BEC = 180° となる（星形の5つの先の角の和は180°）。よって '+nm[u]+' = 180° − '+gv.map(n=>tip[n]+'°').join(' − ')+' = '+ans+'。答え '+ans;
     return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,segs,{off}),explanationHtml:ex}}
    const P2=Object.assign({},P,{F}),s=tip.C+tip.E,v=180-tip.A-s,m={task,pts:P},ans=v+'°';
    const q0='右の図のように、5つの点A、B、C、D、Eを線分AC、CE、EB、BD、DAで結んで星形の図形をつくり、線分ADとBEの交点をFとした。∠CAD = '+tip.A+'°、∠ACE = '+tip.C+'°、∠BEC = '+tip.E+'° のとき、∠AFB の大きさを求めよ。';
    const ex='線分ACとBEの交点をGとする。∠AGF は △CEG の外角なので、∠AGF = ∠ACE + ∠BEC = '+tip.C+'° + '+tip.E+'° = '+s+'°。△AFGの内角の和より、∠AFG = 180° − '+tip.A+'° − '+s+'° = '+v+'°。点Gは線分FB上にあるので、∠AFB = ∠AFG = '+v+'°。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P2,segs,{off:Object.assign(off,{F:xqGap(P2,'F',['A','D','B','E'])})}),explanationHtml:ex}}return null}},
  {id:'xt-ang-polygon',slot:'angle',lane:'angle',item:XQ.item8,label:'多角形の内角の和・外角の和',method:'n角形の内角の和は 180° × (n − 2)、外角の和は360°。1つの頂点で、内角と外角の和は180°。',year:2018,file:'math_mondai',gen(H){
   for(let t=0;t<400;t++){const task=H.R(0,1),n=H.R(5,6),ex=xqSplit(H,n,360,n===5?40:34,n===5?100:88);if(!ex)continue;const N='ABCDEF'.slice(0,n).split('');
    const dirs=[];let d=H.R(0,359);for(let i=0;i<n;i++){dirs.push(d);d+=ex[(i+1)%n]}
    const w=xqWalk(H,dirs,4,7);if(!w)continue;const P={};N.forEach((k,i)=>{P[k]=w[i]});
    let near=Infinity;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)near=Math.min(near,XQ.dd(w[i],w[j]));if(near<2.5)continue;
    const xs=w.map(p=>p[0]),ys=w.map(p=>p[1]),ar=(Math.max(...xs)-Math.min(...xs))/(Math.max(...ys)-Math.min(...ys));if(ar<.7||ar>1.9)continue;
    const iu=H.R(0,n-1);let iv=task?iu:H.R(0,n-1);if(iv===iu&&!task)continue;
    const at=i=>N[(i+n)%n],inn=i=>'∠'+at(i-1)+at(i)+at(i+1),ext='∠P'+at(iv)+at(iv+1),dv=[dirs[(iv+n-1)%n]*Math.PI/180];
    P.P=[P[at(iv)][0]+3*Math.cos(dv[0]),P[at(iv)][1]+3*Math.sin(dv[0])];
    const S=180*(n-2),ng=n===5?'五':'六',u=at(iu),m={task,u,nm:N,pts:P};
    const gv=[];for(let i=0;i<n;i++){if(i===iu)continue;if(!task&&i===iv)gv.push([ext,ex[i]]);else gv.push([inn(i),180-ex[i]])}
    const q0='右の図の'+ng+'角形'+N.join('')+'で、辺'+at(iv-1)+at(iv)+'を'+at(iv)+'の方に延ばした直線上に点Pをとる。'+gv.map(g=>g[0]+' = '+g[1]+'°').join('、')+' のとき、'+(task?ext:inn(iu))+' の大きさを求めよ。';
    let exp,ans;
    if(!task){ans=(180-ex[iu])+'°';const iv0=180-ex[iv],rest=gv.map(g=>g[0]===ext?iv0:g[1]);
     exp=ng+'角形の内角の和は 180° × ('+n+' − 2) = '+S+'°。'+ext+' は頂点'+at(iv)+'の外角なので、'+inn(iv)+' = 180° − '+ex[iv]+'° = '+iv0+'°。よって '+inn(iu)+' = '+S+'° − '+rest.map(x=>x+'°').join(' − ')+' = '+ans+'。答え '+ans}
    else{ans=ex[iu]+'°';const ee=gv.map(g=>180-g[1]);
     exp='多角形の外角の和は360°である。1つの頂点で内角と外角の和は180°なので、頂点'+N.filter((k,i)=>i!==iu).join('、')+'の外角はそれぞれ '+ee.map(x=>x+'°').join('、')+'。'+ext+' は頂点'+u+'の外角なので、'+ext+' = 360° − '+ee.map(x=>x+'°').join(' − ')+' = '+ans+'。答え '+ans}
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,N.map((k,i)=>[k,at(i+1)]).concat([[at(iv),'P']]),{off:Object.assign(xqOut(P,N,N),{P:xqGap(P,'P',[at(iv),at(iv+1)])})}),explanationHtml:exp}}return null}},
  {id:'xt-ang-boomerang',slot:'angle',lane:'angle',item:XQ.item8,label:'へこんだ四角形（ブーメラン形）の角',method:'BDを延ばして辺ACとの交点をとり、三角形の外角はそのとなりにない2つの内角の和に等しいことを2回使う。',year:2018,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const task=H.R(0,1),be=H.R(50,80),ga=H.R(50,80),a=180-be-ga;if(a<25)continue;const b=H.R(12,be-18),c=H.R(12,ga-18),w=8,dir=x=>[Math.cos(x*Math.PI/180),Math.sin(x*Math.PI/180)],B=[0,0],C=[w,0];
    const A=XQ.meet(B,dir(be),C,[C[0]+dir(180-ga)[0],dir(180-ga)[1]]),D=XQ.meet(B,dir(be-b),C,[C[0]+dir(180-ga+c)[0],dir(180-ga+c)[1]]);if(D[1]<1.2||XQ.dd(A,D)<2.5||XQ.dd(B,D)<2.5||XQ.dd(C,D)<2.5)continue;
    const P={A,B,C,D},s=a+b+c,m={task,pts:P},ans=(task?c:s)+'°',ab=a+b;
    const q0='右の図のように、4つの点A、B、C、Dを線分AB、BD、DC、CAで結んだ。点Dは、3点A、B、Cを頂点とする三角形の内部にある。'+(task?'∠BAC = '+a+'°、∠ABD = '+b+'°、∠BDC = '+s+'° のとき、∠ACD':'∠BAC = '+a+'°、∠ABD = '+b+'°、∠ACD = '+c+'° のとき、∠BDC')+' の大きさを求めよ。ただし、∠BDC は180°より小さい方の角とする。';
    const ex='線分BDをDの方に延ばし、辺ACとの交点をEとする。∠BEC は △ABE の外角なので、∠BEC = ∠BAE + ∠ABE = '+a+'° + '+b+'° = '+ab+'°。∠BDC は △DEC の外角なので、∠BDC = ∠DEC + ∠DCE = '+ab+'° + ∠ACD。'+(task?'よって ∠ACD = '+s+'° − '+ab+'° = '+c+'°。':'よって ∠BDC = '+ab+'° + '+c+'° = '+s+'°。')+'答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[['A','B'],['B','D'],['D','C'],['C','A']],{off:{A:[0,1],B:[-.7,-.7],C:[.7,-.7],D:[0,-1]}}),explanationHtml:ex}}return null}},
  {id:'xt-ang-parallel-triangle',slot:'angle',lane:'angle',item:XQ.item8,label:'2本の平行線の間に頂点がある三角形の角',method:'頂点Cを通り平行線に平行な直線をひき、錯角で∠ACBを2つに分ける。三角形の性質で∠ACBや底角を求める。',year:2018,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const task=H.R(0,1),kind=H.R(0,2),k=kind===2?H.R(50,70):0,c=kind===0?60:kind===1?90:180-2*k,p=H.R(15,c-15),q=c-p;if(Math.abs(p-q)<4)continue;
    const s=6,A=XQ.pt(s,180-p),B=XQ.pt(s,180+q),xl=Math.min(A[0],B[0])-2.5,xr=3.5,P={A,B,C:[0,0],D:[2.5,A[1]],E:[2.5,B[1]]},base=(180-c)/2,m={task,p,pts:P},ans=(task?base+q:q)+'°';
    const L1=[[xl,A[1]],[xr,A[1]]],L2=[[xl,B[1]],[xr,B[1]]];
    const desc=kind===0?'正三角形':kind===1?'∠ACB = 90° の直角二等辺三角形':'CA = CB の二等辺三角形で、∠CAB = '+k+'°';
    const q0='右の図で、2直線ℓ、mは平行である。点A、Dは直線ℓ上に、点B、Eは直線m上にあり、△ABCは'+desc+'である。∠DAC = '+p+'° のとき、'+(task?'∠ABE':'∠CBE')+' の大きさを求めよ。';
    const c0=kind===0?'△ABCは正三角形なので ∠ACB = 60°。':kind===1?'∠ACB = 90° である。':'△ABCは CA = CB の二等辺三角形なので ∠CBA = ∠CAB = '+k+'°、∠ACB = 180° − '+k+'° × 2 = '+c+'°。';
    const ex=c0+'点Cを通り直線ℓに平行な直線をひき、その直線上で点Cより右側に点Fをとる。平行線の錯角は等しいので ∠ACF = ∠DAC = '+p+'°。ℓ ∥ m より CF ∥ m なので、同じように ∠BCF = ∠CBE。よって ∠CBE = ∠ACB − ∠ACF = '+c+'° − '+p+'° = '+q+'°。'
     +(task?(kind===0?'正三角形なので ∠ABC = 60°。':kind===1?'直角二等辺三角形なので ∠ABC = 45°。':'∠ABC = '+k+'°。')+'∠ABE = ∠ABC + ∠CBE = '+base+'° + '+q+'° = '+(base+q)+'°。':'')+'答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P,[L1,L2,['A','B'],['B','C'],['C','A']],{labels:[['ℓ',L1[1]],['m',L2[1]]],off:{A:[-.3,1],D:[0,1],B:[-.3,-1],E:[0,-1],C:[1,0]}}),explanationHtml:ex}}return null}},
  {id:'xt-cons-parallel',slot:'construction',lane:'construction',item:XQ.item9,label:'点を通り直線に平行な直線（辺の延長との交点）',method:'2組の向かい合う辺がそれぞれ等しい四角形は平行四辺形であることを使い、点Dを通り対角線ACに平行な直線をひく。',year:2022,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const P={A:[H.R(-4,4)/2,H.R(8,14)/2],B:[0,0],C:[H.R(10,14)/2,0],D:[H.R(12,18)/2,H.R(8,12)/2]},nm=['A','B','C','D'];
    const cr=nm.map((n,i)=>{const a=P[n],b=P[nm[(i+1)%4]],c=P[nm[(i+2)%4]];return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])});if(!cr.every(x=>x>.5))continue;
    const E=[P.D[0]+P.C[0]-P.A[0],P.D[1]+P.C[1]-P.A[1]],ans=XQ.meet(P.D,E,P.B,P.C);if(!(ans[0]>P.C[0]+1.2&&ans[0]<P.C[0]+8)||XQ.dd(E,ans)<1.5)continue;
    const m={pts:P,ans},fq=XQ.dd(P.D,E)>XQ.dd(P.D,ans)?E:ans,dx=[fq[0]-P.D[0],fq[1]-P.D[1]],ext=[fq[0]+dx[0]*.12,fq[1]+dx[1]*.12],segs=[['A','B'],['B','C'],['C','D'],['D','A'],['A','C']];
    const af=xqFig(H,Object.assign({},P,{E,P:ans}),segs.concat([['C',[ans[0]+.8,0],true],['D',ext,true]]),{arcs:[xqTr(P.D,E),xqTr(P.C,E)],off:Object.assign(xqOut(P,nm,nm),{E:[1,.3],P:[.3,-1]})});
    const q0='右の図で、四角形ABCDに対角線ACをひいた。点Dを通り対角線ACに平行な直線と、辺BCをCの方に延ばした直線との交点P'+XQ.cons;
    const ex='① 点Cを中心として半径ADの円を、点Dを中心として半径ACの円をかき、その交点のうち直線CDについて点Aと反対側にある点をEとする。② 直線DEと、辺BCをCの方に延ばした直線をひき、その交点をPとする。四角形ACEDは CE = AD、DE = AC で、2組の向かい合う辺がそれぞれ等しいので平行四辺形であり、DE ∥ AC となる。答え '+XQ.ok;
    return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,segs,{off:xqOut(P,nm,nm)}),answerFigureHtml:af,explanationHtml:ex,height:65}}return null}},
  {id:'xt-cons-reflect',slot:'construction',lane:'construction',item:XQ.item9,label:'直線を対称の軸とする対称移動（線対称な点）',method:'対称の軸は、対応する2点を結ぶ線分の垂直二等分線である。軸上の2点から点Aまでの距離を写しとる。',year:2018,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const ph=H.R(-50,50),u=XQ.pt(1,ph),nv=[-u[1],u[0]],at=(s,d)=>[s*u[0]+d*nv[0],s*u[1]+d*nv[1]];
    const sp={A:[H.R(-20,20)/10,-H.R(15,30)/10],B:[H.R(-40,-15)/10,-H.R(30,50)/10],C:[H.R(15,40)/10,-H.R(30,50)/10]},P={};for(const k in sp)P[k]=at(...sp[k]);
    const ar=Math.abs((P.B[0]-P.A[0])*(P.C[1]-P.A[1])-(P.B[1]-P.A[1])*(P.C[0]-P.A[0]))/2;if(ar<4)continue;
    const v=['A','B','C'][H.R(0,2)],[sv,dv]=sp[v],ans=at(sv,-dv),L0=at(-6,0),L1=at(6,0),r=Math.abs(dv)*1.6,h=Math.sqrt(r*r-dv*dv),X=at(sv-h,0),Y=at(sv+h,0),m={pts:P,v,ans,l:[L0,L1]};
    const tri=[['A','B'],['B','C'],['C','A']],ctr=at(0,-2),ln=[L0,L1];
    const af=xqFig(H,Object.assign({},P,{P:ans}),tri.concat([ln,[at(sv,dv*1.15),at(sv,-dv*1.3),true]]),{labels:[['ℓ',L1]],center:ctr,arcs:[xqTr(P[v],X),xqTr(P[v],Y),xqTr(X,ans),xqTr(Y,ans)],off:{P:u}});
    const q0='右の図で、△ABCを、直線ℓを対称の軸として対称移動させる。このとき、頂点'+v+'が移る点P'+XQ.cons;
    const ex='① 点'+v+'を中心とする円をかき、直線ℓとの2つの交点をとる。② その2つの交点をそれぞれ中心として、点'+v+'を通る円をかく。その2つの円の交点のうち、点'+v+'でない方をPとする。直線ℓ上の2点はそれぞれ点'+v+'と点Pから等しい距離にあるので、直線ℓは線分'+v+'Pの垂直二等分線になり、点Pは直線ℓについて点'+v+'と対称な点である。答え '+XQ.ok;
    return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,tri.concat([ln]),{labels:[['ℓ',L1]],center:ctr}),answerFigureHtml:af,explanationHtml:ex,height:65}}return null}},
  {id:'xt-cons-point-sym',slot:'construction',lane:'construction',item:XQ.item9,label:'点を中心とする点対称移動（180°の回転移動）',method:'点対称移動では、対応する2点を結ぶ線分の中点が対称の中心になる。直線VOをひき、OV = OP となる点をとる。',year:2026,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const P={A:[H.R(-60,-30)/10,H.R(10,40)/10],B:[H.R(-80,-50)/10,H.R(-30,0)/10],C:[H.R(-40,-15)/10,H.R(-35,-10)/10],O:[H.R(-5,10)/10,H.R(-10,10)/10]};
    const ar=Math.abs((P.B[0]-P.A[0])*(P.C[1]-P.A[1])-(P.B[1]-P.A[1])*(P.C[0]-P.A[0]))/2;if(ar<4||['A','B','C'].some(k=>XQ.dd(P[k],P.O)<2.5)||XQ.dl(P.O,P.A,P.C)<.8||XQ.dl(P.O,P.B,P.C)<.8)continue;
    const v=['A','B','C'][H.R(0,2)],V=P[v];if(['A','B','C'].some(k=>k!==v&&XQ.dl(P[k],V,P.O)<.9))continue;const ans=[2*P.O[0]-V[0],2*P.O[1]-V[1]],m={pts:P,v,ans},tri=[['A','B'],['B','C'],['C','A']],e=[ans[0]+(ans[0]-V[0])*.08,ans[1]+(ans[1]-V[1])*.08],dr=[(ans[0]-V[0])/XQ.dd(ans,V),(ans[1]-V[1])/XQ.dd(ans,V)],af=xqFig(H,Object.assign({},P,{P:ans}),tri.concat([[V,e,true]]),{arcs:[xqTr(P.O,ans,9)],off:Object.assign(xqOut(P,['A','B','C'],['A','B','C']),{O:xqGap(Object.assign({},P,{P:ans}),'O',[v,'P']),P:[(dr[0]-dr[1])/Math.SQRT2,(dr[1]+dr[0])/Math.SQRT2]})});
    const q0='右の図で、点Oを回転の中心として、△ABCを点対称移動（180°の回転移動）させる。このとき、頂点'+v+'が移る点P'+XQ.cons;
    const ex='① 2点'+v+'、Oを通る直線をひく。② 点Oを中心として半径O'+v+'の円をかき、①の直線との交点のうち、点'+v+'でない方をPとする。点対称移動では、対応する2点を結ぶ線分の中点が対称の中心になるので、点Pは直線'+v+'O上にあって O'+v+' = OP となる点である。答え '+XQ.ok;
    return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,tri,{off:Object.assign(xqOut(P,['A','B','C'],['A','B','C']),{O:[.7,-.7]})}),answerFigureHtml:af,explanationHtml:ex,height:65}}return null}},
  {id:'xt-cons-equilateral',slot:'construction',lane:'construction',item:XQ.item9,label:'1辺が与えられた正三角形の頂点',method:'正三角形の3辺は等しいので、点A、Bをそれぞれ中心として半径ABの円をかき、その交点をとる。',year:2016,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const w=H.R(10,14)/2,P={A:[0,0],B:[w,0],C:[H.R(0,Math.round(w*2))/2,H.R(6,12)/2]};if(XQ.ang(P.A,P.B,P.C)<35||XQ.ang(P.B,P.A,P.C)<35)continue;
    const ans=[w/2,-w*Math.sqrt(3)/2],m={pts:P,ans},tri=[['A','B'],['B','C'],['C','A']];
    const af=xqFig(H,Object.assign({},P,{P:ans}),tri.concat([['A','P',true],['B','P',true]]),{arcs:[xqTr(P.A,ans,15),xqTr(P.B,ans,15)],off:{A:[-.7,.5],B:[.7,.5],C:[0,1],P:[0,-1]}});
    const q0='右の図で、△ABCの辺ABを1辺とする正三角形ABPを、直線ABについて点Cと反対側にかく。このときの頂点P'+XQ.cons;
    const ex='① 点Aを中心として半径ABの円をかく。② 点Bを中心として半径ABの円をかく。③ 2つの円の交点のうち、直線ABについて点Cと反対側にある点をPとする。AP = AB、BP = AB なので、AB = BP = PA となり、△ABPは正三角形である。答え '+XQ.ok;
    return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,tri,{off:{A:[-.7,-.5],B:[.7,-.5],C:[0,1]}}),answerFigureHtml:af,explanationHtml:ex,height:65}}return null}},
  {id:'xt-cons-angle75',slot:'construction',lane:'construction',item:XQ.item9,label:'75°・15°の角の作図',method:'正三角形で60°、垂線で90°をつくり、角の二等分線を組み合わせて 75° = (60° + 90°) × 1/2、15° = 60° × 1/2 × 1/2 をつくる。',year:2016,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const task=H.R(0,1),T=task?15:75,al=task?H.R(42,80):H.R(95,130),w=H.R(14,18)/2,cl=task?H.R(10,14)/2:H.R(14,18)/2,P={A:[0,0],B:[w,0],C:XQ.pt(cl,al)};
    const ans=XQ.meet(P.A,XQ.pt(1,T),P.B,P.C);if(!xqOnSeg(ans,P.B,P.C)||XQ.dd(ans,P.B)<1.2||XQ.dd(ans,P.C)<1.2)continue;
    const r=task?2.4:Math.max(1.4,Math.min(2.4,XQ.dd(P.A,ans)*.5)),U=[r,0],V=XQ.pt(r,60),m={task,T,pts:P,ans},tri=[['A','B'],['B','C'],['C','A']],ray=XQ.pt(Math.max(XQ.dd(P.A,ans),2*r*Math.cos(15*Math.PI/180))*1.12,T);let af,ex;
    if(!task){const U2=[-r,0],K=[0,r*1.3],N=[0,r],W=[V[0]+N[0],V[1]+N[1]];
     af=xqFig(H,Object.assign({},P,{P:ans}),tri.concat([['A',[-r-.8,0],true],['A',[0,r*1.3+.7],true],['A',ray,true]]),{arcs:[[P.A,r,-12,192],xqTr(U,K),xqTr(U2,K),xqTr(U,V),xqTr(V,W),xqTr(N,W)],off:{A:[.5,-1],B:[.7,-.7],C:[-.3,1],P:[1,.2]}});
     ex='① 辺BAをAの方に延ばす。点Aを中心とする円をかき、直線ABとの2つの交点をそれぞれ中心として同じ半径の円をかき、その交点と点Aを通る直線（点Aを通る直線ABの垂線）をひく。これで90°の角ができる。② ①で点Aを中心にかいた円と辺ABの交点を中心として、同じ半径の円をかき、点Aを中心とする円との交点を点Aと結ぶと、正三角形ができるので60°の角ができる。③ 60°の線と90°の線の間の角の二等分線をひくと、辺ABとの角は (60° + 90°) × 1/2 = 75° になる。この直線と辺BCの交点をPとする。答え '+XQ.ok}
    else{const Z=[U[0]+V[0],U[1]+V[1]],Z1=XQ.pt(r,30),W=[U[0]+Z1[0],U[1]+Z1[1]];
     af=xqFig(H,Object.assign({},P,{P:ans}),tri.concat([['A',XQ.pt(XQ.dd(P.A,Z)+.6,30),true],['A',ray,true]]),{arcs:[[P.A,r,-10,75],xqTr(U,V),xqTr(U,Z),xqTr(V,Z),xqTr(U,W),xqTr(Z1,W)],off:{A:[-.7,-.7],B:[.7,-.7],C:[-.3,1],P:[.6,.8]}});
     ex='① 点Aを中心とする円をかき、辺ABとの交点を中心として同じ半径の円をかき、点Aを中心とする円との交点を点Aと結ぶと、正三角形ができるので60°の角ができる。② その60°の角の二等分線をひくと、60° × 1/2 = 30° の角ができる。③ さらにその30°の角の二等分線をひくと、30° × 1/2 = 15° の角ができる。この直線と辺BCの交点をPとする。答え '+XQ.ok}
    const q0='右の図で、△ABCの辺BC上にあり、∠BAP = '+T+'° となる点P'+XQ.cons;
    return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,tri,{off:{A:[-.7,-.7],B:[.7,-.7],C:[-.3,1]}}),answerFigureHtml:af,explanationHtml:ex,height:65}}return null}},
  {id:'xt-q7-inverse-lattice',slot:'short',lane:'function-short',item:XQ.item7,label:'反比例のグラフ上の、x座標・y座標がともに整数である点の個数',method:'x座標が整数のとき、y座標も整数になるのは、比例定数が x でわり切れるとき。x は比例定数の約数か、約数に − をつけた数なので、約数を書き出して数える。',year:2017,file:'math_mondai',gen(H){
   const K=[12,16,18,20,24,28,30,32,36,40,42,45,48,50];
   for(let t=0;t<300;t++){const task=H.R(0,1),ak=K[H.R(0,K.length-1)],k=ak*(H.R(0,1)?1:-1),dv=[];for(let d=1;d<=ak;d++)if(ak%d===0)dv.push(d);
    const fn='y = '+(k<0?'−':'')+XQ.fx(ak,'x'),lst=ak+' の正の約数は '+dv.join('、')+' の '+dv.length+'個';
    if(task===0){const m={task,k},ans=(2*dv.length)+'個';
     const q0='関数 '+fn+' のグラフ上の点のうち、x座標とy座標がともに整数である点は全部で何個あるか。';
     const ex='x座標が整数のとき、y座標も整数になるのは、'+ak+' が x でわり切れるとき、つまり x が '+ak+' の約数か、約数に − をつけた数のときである。'+lst+'。x が負の数のときも同じ数だけあるので、'+dv.length+' × 2 = '+(2*dv.length)+'（個）。答え '+ans;
     return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}
    const ps=dv.filter(d=>d>=2&&d<=ak/2);const p=ps[H.R(0,ps.length-1)]*(H.R(0,1)?1:-1),q=k/p,m={task,k,p},ans=dv.length+'個';
    const q0='関数 y = '+XQ.fx('a','x')+' のグラフが点('+XQ.sg(p)+', '+XQ.sg(q)+')を通るとき、このグラフ上の点のうち、x座標が正の整数で、y座標も整数である点は何個あるか。';
    const ex='y = '+XQ.fx('a','x')+' より a = xy なので、a = '+XQ.sg(p)+' × '+XQ.pa(q)+' = '+XQ.sg(k)+'。関数は '+fn+' である。x座標が正の整数のとき、y座標も整数になるのは、x が '+ak+' の正の約数のときである。'+lst+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-quad-speed',slot:'short',lane:'function-short',item:XQ.item7,label:'関数y＝ax²と平均の速さ（斜面を転がるボール）',method:'平均の速さは（進んだ距離）×（かかった時間の逆数）。x秒後までに転がった距離を式から求め、その差を時間の差でわる代わりに、時間の差の逆数をかける。これは変化の割合と同じ計算である。',year:2015,file:'math_mondai',gen(H){
   const A=[[1,2],[1,1],[2,1],[3,1],[3,2],[5,2],[1,4],[3,4]];
   for(let t=0;t<300;t++){const task=H.R(0,1),a=A[H.R(0,A.length-1)],av=a[0]/a[1],p=H.R(1,5),q=H.R(p+1,8),v=av*(p+q);if(!Number.isInteger(v))continue;
    const yp=av*p*p,yq=av*q*q,dy=yq-yp,dx=q-p,ans='毎秒'+v+'m';let q0,ex0='',m;
    if(task===0){m={task,a,p,q};q0='ある斜面で、ボールが転がり始めてから x 秒間に転がる距離を y m とすると、y = '+XQ.co(av)+'x² の関係があった。ボールが転がり始めて '+p+' 秒後から '+q+' 秒後までの間の平均の速さは毎秒何mか。'}
    else{const tt=H.R(2,4),Y=av*tt*tt;if(!Number.isInteger(Y)||tt===p||tt===q)continue;m={task,t:tt,Y,p,q};
     q0='ある斜面で、ボールが転がり始めてから x 秒間に転がる距離を y m とすると、y は x の2乗に比例し、転がり始めてから '+tt+' 秒間に '+Y+' m 転がった。ボールが転がり始めて '+p+' 秒後から '+q+' 秒後までの間の平均の速さは毎秒何mか。';
     ex0='y = ax² とおく。x = '+tt+' のとき y = '+Y+' なので、'+Y+' = a × '+tt+'²、a = '+Y+' × 1/'+(tt*tt)+' = '+toFr(av)+'。式は y = '+XQ.co(av)+'x² である。'}
    const ex=ex0+'x = '+p+' のとき y = '+toFr(yp)+'、x = '+q+' のとき y = '+toFr(yq)+' なので、'+p+' 秒後から '+q+' 秒後までに転がった距離は '+toFr(yq)+' − '+toFr(yp)+' = '+toFr(dy)+'（m）、かかった時間は '+q+' − '+p+' = '+dx+'（秒）。平均の速さは（転がった距離）×（かかった時間の逆数）なので、'+toFr(dy)+' × 1/'+dx+' = '+v+'。答え '+ans;
    return {model:m,questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-linear-eq',slot:'short',lane:'function-short',item:XQ.item7,label:'一次関数の式（2点を通る・変化の割合と1点・平行な直線）',method:'傾き（変化の割合）を先に決め、式 y = ax + b に通る点の座標を代入して b を求める。2点を通るときの傾きは（yの増加量）×（xの増加量の逆数）、平行な2直線は傾きが等しい。',year:2012,file:'math_mondai',gen(H){
   const KS=[[1,1],[2,1],[3,1],[1,2],[3,2],[2,3],[1,3],[3,4]];
   for(let t=0;t<300;t++){const task=H.R(0,2),kf=KS[H.R(0,KS.length-1)],k=kf[0]/kf[1]*(H.R(0,1)?1:-1),b=H.R(-9,9),s=H.R(-6,6);if(b===0||s===0)continue;
    const y1=k*s+b;if(!Number.isInteger(y1))continue;const ans=lineStr(k,b);let q0,ex;
    const sub='式を y = '+z3C(k,'x')+' + b とおいて、x = '+XQ.sg(s)+'、y = '+XQ.sg(y1)+' を代入すると、'+XQ.sg(y1)+' = '+toFr(k)+' × '+XQ.pa(s)+' + b、b = '+XQ.sg(y1)+' − '+XQ.pa(k*s)+' = '+XQ.sg(b)+'。答え '+ans;
    if(task===0){const s2=s+kf[1]*H.R(1,3)*(H.R(0,1)?1:-1);const y2=k*s2+b;if(!Number.isInteger(y2)||Math.abs(s2)>9||s2===0)continue;const [P,Q]=s<s2?[[s,y1],[s2,y2]]:[[s2,y2],[s,y1]];
     q0='2点 ('+XQ.sg(P[0])+', '+XQ.sg(P[1])+')、('+XQ.sg(Q[0])+', '+XQ.sg(Q[1])+') を通る直線の式を求めよ。';
     ex='x の増加量は '+XQ.sg(Q[0])+' − '+XQ.pa(P[0])+' = '+(Q[0]-P[0])+'、y の増加量は '+XQ.sg(Q[1])+' − '+XQ.pa(P[1])+' = '+XQ.sg(Q[1]-P[1])+' なので、傾きは '+XQ.sg(Q[1]-P[1])+' × 1/'+(Q[0]-P[0])+' = '+toFr(k)+'。'+sub;
     return {model:{task,k,b,P,Q},questionHtml:q0,answer:{text:ans},explanationHtml:ex}}
    if(task===1){q0='変化の割合が '+toFr(k)+' で、x = '+XQ.sg(s)+' のとき y = '+XQ.sg(y1)+' である一次関数の式を求めよ。';ex='一次関数 y = ax + b の変化の割合は a に等しいので、a = '+toFr(k)+'。'+sub;
     return {model:{task,k,s,y1},questionHtml:q0,answer:{text:ans},explanationHtml:ex}}
    let c=H.R(-9,9);if(c===b||c===0)continue;q0='直線 '+lineStr(k,c)+' に平行で、点('+XQ.sg(s)+', '+XQ.sg(y1)+') を通る直線の式を求めよ。';ex='平行な2直線は傾きが等しいので、求める直線の傾きは '+toFr(k)+'。'+sub;
    return {model:{task,k,c,s,y1},questionHtml:q0,answer:{text:ans},explanationHtml:ex}}return null}},
  {id:'xt-q7-quad-choice',slot:'short',lane:'function-short',item:XQ.item7,label:'関数y＝ax²について正しい記述を選ぶ',method:'記述を1つずつ式で確かめる。点を通るかは代入、増減と最大・最小は a の符号、変域は x = 0 をふくむかどうか、変化の割合は（yの増加量）×（xの増加量の逆数）で調べる。',year:2017,file:'math_mondai',gen(H){
   const A=[[1,1],[2,1],[3,1],[1,2],[1,3],[2,3],[3,2],[1,4]];
   for(let tr=0;tr<300;tr++){const af=A[H.R(0,A.length-1)],sg=H.R(0,1)?1:-1,a=sg*af[0]/af[1],m={a:[sg*af[0],af[1]],st:[]};
    const kinds=['pt','inc','rng','rate','min','sym'],tk=kinds[H.R(0,4)],rest=kinds.filter(x=>x!==tk);for(let i=rest.length-1;i>0;i--){const j=H.R(0,i);[rest[i],rest[j]]=[rest[j],rest[i]]}
    const pick=[tk].concat(rest.slice(0,3));for(let i=3;i>0;i--){const j=H.R(0,i);[pick[i],pick[j]]=[pick[j],pick[i]]}let ok=true;
    for(const kd of pick){const T=kd===tk;let s;
     if(kd==='pt'){const p=H.R(1,4)*(H.R(0,1)?1:-1),y=a*p*p;s={kd,p,y:T?y:(H.R(0,1)?-y:2*y)}}
     else if(kd==='inc')s={kd,up:T?a>0:a<0};
     else if(kd==='min')s={kd,lo:T?a>0:a<0};
     else if(kd==='sym')s={kd};
     else if(kd==='rng'){const u=-H.R(1,4),v=H.R(1,4);if(u+v===0){ok=false;break}const w=Math.max(u*u,v*v)*a,e=[a*u*u,a*v*v].sort((x,z)=>x-z);s={kd,u,v,lo:T?Math.min(0,w):e[0],hi:T?Math.max(0,w):e[1]}}
     else{const p=H.R(-4,3),q=H.R(p+1,5);if(p+q===0||p===0||q===0){ok=false;break}s={kd,p,q,r:T?a*(p+q):a*(q*q-p*p)};if(!T&&Math.abs(s.r-a*(p+q))<1e-9){ok=false;break}}
     m.st.push(s)}
    if(!ok)continue;const x=SOLVE['xt-q7-quad-choice'](m);if(x==='NG')continue;
    if(m.st.some(s=>[s.y,s.lo,s.hi,s.r].some(v=>v!=null&&!/^−?\d+(\/\d)?$/.test(toFr(v)))))continue;
    const L='アイウエ',fn='y = '+XQ.co(a)+'x²';
    const txt=s=>s.kd==='pt'?'グラフは点('+XQ.sg(s.p)+', '+toFr(s.y)+')を通る。':s.kd==='inc'?'x ＞ 0 の範囲では、x の値が増加すると、y の値は'+(s.up?'増加':'減少')+'する。':s.kd==='min'?'y は x = 0 のとき'+(s.lo?'最小':'最大')+'値 0 をとる。':s.kd==='sym'?'グラフは x 軸について対称である。'
     :s.kd==='rng'?'x の変域が '+XQ.sg(s.u)+' ≦ x ≦ '+s.v+' のとき、y の変域は '+toFr(s.lo)+' ≦ y ≦ '+toFr(s.hi)+' である。':'x の値が '+XQ.sg(s.p)+' から '+XQ.sg(s.q)+' まで増加するときの変化の割合は '+toFr(s.r)+' である。';
    const why=s=>{const pos=a>0;if(s.kd==='pt'){const y=a*s.p*s.p;return 'x = '+XQ.sg(s.p)+' のとき y = '+toFr(a)+' × '+XQ.pa(s.p)+'² = '+toFr(y)+' なので、'+(Math.abs(y-s.y)<1e-9?'正しい':'正しくない')}
     if(s.kd==='inc')return 'a '+(pos?'＞':'＜')+' 0 なので、x ＞ 0 の範囲では x の値が増加すると y の値は'+(pos?'増加':'減少')+'する。'+(s.up===pos?'正しい':'正しくない');
     if(s.kd==='min')return 'a '+(pos?'＞':'＜')+' 0 なので、グラフは'+(pos?'上':'下')+'に開き、y は x = 0 のとき'+(pos?'最小':'最大')+'値 0 をとる。'+(s.lo===pos?'正しい':'正しくない');
     if(s.kd==='sym')return 'y = ax² のグラフは y 軸について対称で、x 軸について対称ではない。正しくない';
     if(s.kd==='rng'){const w=a*Math.max(s.u*s.u,s.v*s.v),lo=Math.min(0,w),hi=Math.max(0,w);return 'x の変域に 0 がふくまれるので、y は x = 0 のとき'+(pos?'最小':'最大')+'値 0 をとり、0 から遠い x = '+XQ.sg(s.u*s.u>s.v*s.v?s.u:s.v)+' のとき'+(pos?'最大':'最小')+'値 '+toFr(w)+' をとる。y の変域は '+toFr(lo)+' ≦ y ≦ '+toFr(hi)+' なので、'+(Math.abs(lo-s.lo)<1e-9&&Math.abs(hi-s.hi)<1e-9?'正しい':'正しくない')}
     const yp=a*s.p*s.p,yq=a*s.q*s.q,r=a*(s.p+s.q);return 'x = '+XQ.sg(s.p)+' のとき y = '+toFr(yp)+'、x = '+XQ.sg(s.q)+' のとき y = '+toFr(yq)+' なので、変化の割合は {'+toFr(yq)+' − '+XQ.pa(yp)+'} × 1/{'+XQ.sg(s.q)+' − '+XQ.pa(s.p)+'} = '+toFr(yq-yp)+' × 1/'+(s.q-s.p)+' = '+toFr(r)+'。'+(Math.abs(r-s.r)<1e-9?'正しい':'正しくない')};
    const q0='関数 '+fn+' について述べた次のア〜エのうち、正しいものを1つ選び、記号で答えよ。<br>'+m.st.map((s,i)=>L[i]+'　'+txt(s)).join('<br>');
    const ex=m.st.map((s,i)=>L[i]+'：'+why(s)).join('。<br>')+'。<br>答え '+x;
    return {model:m,questionHtml:q0,answer:{value:x,text:x},explanationHtml:ex}}return null}},
  {id:'xt-ang-set-squares',slot:'angle',lane:'angle',item:XQ.item8,label:'1組の三角定規を直角の頂点で重ねたときの角',method:'2つの辺の交点を1つ補い、三角形の内角の和と対頂角を使って、三角定規の角（30°・45°・60°）と重ねた角度から求める角を順に出す。',year:2018,file:'math_mondai',gen(H){
   for(let t=0;t<400;t++){const task=H.R(0,1),al=H.R(0,1)?60:30,th=H.R(al===60?6:22,al===60?60:70),a=H.R(50,70)/10,s=a*H.R(70,130)/100,tn=Math.tan(al*Math.PI/180);
    const P={A:[a,0],B:[0,a*tn],C:[0,0],D:XQ.pt(s,th),E:XQ.pt(s,th+90)};
    const G=XQ.meet(P.A,P.B,P.C,P.D),F=XQ.meet(P.A,P.B,P.D,P.E);if(!xqOnSeg(G,P.A,P.B)||!xqOnSeg(G,P.C,P.D)||!xqOnSeg(F,P.A,P.B)||!xqOnSeg(F,P.D,P.E))continue;
    if(!(XQ.dd(P.A,G)<XQ.dd(P.A,F)-.6)||XQ.dd(F,P.D)<.8||XQ.dd(F,P.E)<.8||XQ.dd(G,P.D)<.6||XQ.dd(F,P.B)<.8||XQ.dd(P.A,G)<.5||XQ.dd(P.D,P.A)<.8||XQ.dd(P.E,P.B)<.8)continue;
    const x=al+th-45;if(x<12||x>150)continue;const ask=task?'∠BFD':'∠AFD',ans=(task?180-x:x)+'°',P2=Object.assign({},P,{F}),m={task,al,th,pts:P2};
    const q0='右の図のように、1組の三角定規を、直角の頂点が点Cで重なるように置いた。△ABCは ∠ACB = 90°、∠CAB = '+al+'° の直角三角形、△DCEは ∠DCE = 90°、CD = CE の直角二等辺三角形で、辺ABと辺DEの交点をFとする。∠ACD = '+th+'° のとき、'+ask+' の大きさを求めよ。';
    const ex='辺ABと辺CDの交点をGとする。△ACGで、∠AGC = 180° − '+al+'° − '+th+'° = '+(180-al-th)+'°。対頂角は等しいので ∠FGD = '+(180-al-th)+'°。△DCEは直角二等辺三角形なので ∠CDE = 45°。△GFDで、∠GFD = 180° − '+(180-al-th)+'° − 45° = '+x+'°。点Gは線分AF上にあるので ∠AFD = '+x+'°。'+(task?'A、F、Bは一直線上にあるので、∠BFD = 180° − '+x+'° = '+(180-x)+'°。':'')+'答え '+ans;
    const segs=[['A','B'],['B','C'],['C','A'],['D','C'],['C','E'],['D','E']];
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P2,segs,{off:Object.assign(xqOut(P2,['A','B','C','D','E'],['A','B','C','D','E']),{C:[-.7,-.7],F:xqFree(P2,'F',segs)})}),explanationHtml:ex}}return null}},
  {id:'xt-ang-right-midpoint',slot:'angle',lane:'angle',item:XQ.item8,label:'直角三角形の斜辺の中点と角（斜辺を共有する2つの直角三角形）',method:'直角三角形の斜辺の中点は3つの頂点から等しい距離にある。中点と頂点を結んでできる二等辺三角形の底角と、三角形の外角を使う。',year:2020,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const task=H.R(0,1),r=5,p=H.R(18,62),q=task?H.R(15,60):0;if(task&&(p+q>78||p+q<35||Math.abs(p-q)<4))continue;if(!task&&Math.abs(p-45)<4)continue;
    const P={A:[-r,0],C:[r,0],M:[0,0],B:XQ.pt(r,2*p)};if(task)P.D=XQ.pt(r,-2*q);
    const P2={A:P.A,B:[P.B[0],P.B[1]],C:P.C,M:P.M};if(task)P2.D=P.D;
    const m={task,p,q,pts:P2},ans=(task?90-p-q:2*p)+'°';
    const pr='直角三角形の斜辺の中点は、3つの頂点から等しい距離にある（点Bを点Mについて対称に移した点をとると、対角線がそれぞれの中点で交わり、1つの角が90°の四角形なので長方形になり、2本の対角線の長さは等しい）。';
    const q0=task?'右の図で、△ABCは ∠ABC = 90° の直角三角形、△ADCは ∠ADC = 90° の直角三角形で、点B、Dは直線ACについて反対側にある。辺ACの中点をMとし、点Mと点B、点Mと点D、点Bと点Dをそれぞれ結ぶ。∠BAC = '+p+'°、∠CAD = '+q+'° のとき、∠MBD の大きさを求めよ。'
     :'右の図で、△ABCは ∠ABC = 90° の直角三角形で、点Mは辺ACの中点である。点Bと点Mを結ぶ。∠BAC = '+p+'° のとき、∠BMC の大きさを求めよ。';
    const ex=pr+'よって MA = MB'+(task?' = MC = MD':'')+'。△MABは二等辺三角形なので ∠MBA = ∠MAB = '+p+'°。∠BMCは△MABの外角なので ∠BMC = '+p+'° + '+p+'° = '+(2*p)+'°。'
     +(task?'同じように、△MADは二等辺三角形なので ∠MDA = '+q+'°、∠CMD = '+q+'° + '+q+'° = '+(2*q)+'°。∠BMD = '+(2*p)+'° + '+(2*q)+'° = '+(2*p+2*q)+'°。MB = MD より△MBDは二等辺三角形なので、∠MBD = (180° − '+(2*p+2*q)+'°) × 1/2 = '+(90-p-q)+'°。':'')+'答え '+ans;
    const segs=[['A','B'],['B','C'],['C','A'],['B','M']].concat(task?[['A','D'],['D','C'],['D','M'],['B','D']]:[]);
    const nm=task?['A','B','C','D']:['A','B','C'];
    return {model:m,questionHtml:q0,answer:{text:ans},figureHtml:xqFig(H,P2,segs,{off:Object.assign(xqOut(P2,nm,nm),{M:task?xqGap(P2,'M',['A','B','C','D']):[0,-1]})}),explanationHtml:ex}}return null}},
  {id:'xt-cons-right-angle-point',slot:'construction',lane:'construction',item:XQ.item9,label:'辺上にあって ∠APB = 90° となる点（直径に対する円周角）',method:'半円の弧に対する円周角は90°なので、線分ABを直径とする円をかき、辺との交点をとる。円の中心は線分ABの中点で、垂直二等分線で求める。',year:2019,file:'math_mondai',gen(H){
   for(let t=0;t<400;t++){const w=H.R(10,14)/2,P={A:[0,0],B:[w,0],C:[w+H.R(-6,8)/4,H.R(10,17)/4],D:[H.R(-6,6)/4,H.R(10,17)/4]};const nm=['A','B','C','D'];
    const cr=nm.map((n,i)=>{const a=P[n],b=P[nm[(i+1)%4]],c=P[nm[(i+2)%4]];return (b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])});if(!cr.every(x=>x>.5))continue;
    const M=[w/2,0],r=w/2,d=[P.C[0]-P.D[0],P.C[1]-P.D[1]],f=[P.D[0]-M[0],P.D[1]-M[1]],qa=d[0]*d[0]+d[1]*d[1],qb=2*(f[0]*d[0]+f[1]*d[1]),qc=f[0]*f[0]+f[1]*f[1]-r*r,D2=qb*qb-4*qa*qc;if(D2<=0)continue;
    const ts=[(-qb-Math.sqrt(D2))/(2*qa),(-qb+Math.sqrt(D2))/(2*qa)],inn=ts.filter(u=>u>.08&&u<.92),out=ts.filter(u=>u<-.12||u>1.12);if(inn.length!==1||out.length!==1)continue;
    const ans=[P.D[0]+d[0]*inn[0],P.D[1]+d[1]*inn[0]];if(XQ.ang(ans,P.A,P.B)<20||XQ.ang(ans,P.B,P.A)<20)continue;
    const m={pts:P,ans},segs=[['A','B'],['B','C'],['C','D'],['D','A']],K=[w/2,w*.62],K2=[w/2,-w*.42];
    const af=xqFig(H,Object.assign({},P,{M,P:ans}),segs.concat([[[w/2,w*.72],[w/2,-w*.5],true],['A','P',true],['B','P',true]]),{arcs:[xqTr(P.A,K),xqTr(P.B,K),xqTr(P.A,K2),xqTr(P.B,K2),xqTr(M,ans,28)],off:Object.assign(xqOut(P,nm,nm),{M:[.6,-.8],P:xqGap({P:ans,A:P.A,B:P.B,C:P.C,D:P.D,K,M},'P',['A','B','C','D','K','M'])})});
    const q0='右の図で、四角形ABCDの辺CD上にあって、∠APB = 90° となる点P'+XQ.cons;
    const ex='① 線分ABの垂直二等分線をひき、線分ABとの交点をMとする（Mは線分ABの中点）。② 点Mを中心として半径MAの円をかき、辺CDとの交点をPとする。線分ABはこの円の直径で、点Pは円周上にあるので、半円の弧に対する円周角として ∠APB = 90° となる。答え '+XQ.ok;
    return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,segs,{off:xqOut(P,nm,nm)}),answerFigureHtml:af,explanationHtml:ex,height:65}}return null}},
  {id:'xt-cons-tangent-through-point',slot:'construction',lane:'construction',item:XQ.item9,label:'直線に点Aで接し、点Bを通る円の中心',method:'円の接線は接点を通る半径に垂直なので、中心は点Aを通る直線ℓの垂線上にある。また中心は点A、Bから等しい距離にあるので、線分ABの垂直二等分線上にもある。2本の直線の交点が中心。',year:2019,file:'math_mondai',gen(H){
   for(let t=0;t<300;t++){const ph=H.R(-25,25),u=XQ.pt(1,ph),nv=[-u[1],u[0]],at=(x,y)=>[x*u[0]+y*nv[0],x*u[1]+y*nv[1]];const bx=H.R(-30,30)/10,by=H.R(20,45)/10;if(Math.abs(bx)<.8)continue;
    const A=[0,0],B=at(bx,by),k=(bx*bx+by*by)/(2*by),ans=at(0,k);if(k>5.5||k<1.6)continue;const L0=at(-5.5,0),L1=at(5.5,0),P={A,B},m={pts:P,ans,l:[L0,L1]};
    const e=1.5,X1=at(-e,0),X2=at(e,0),Mb=[(A[0]+B[0])/2,(A[1]+B[1])/2],dv=[B[0]-A[0],B[1]-A[1]],pv=[-dv[1],dv[0]],pl=Math.hypot(...pv),pu=[pv[0]/pl,pv[1]/pl];
    const R=XQ.dd(A,B)*.75,hb=Math.sqrt(R*R-XQ.dd(A,B)**2/4),Y1=[Mb[0]+pu[0]*hb,Mb[1]+pu[1]*hb],Y2=[Mb[0]-pu[0]*hb,Mb[1]-pu[1]*hb],bl=Math.max(hb,XQ.dd(Mb,ans))+.8,bis1=[Mb[0]-pu[0]*bl,Mb[1]-pu[1]*bl],bis2=[Mb[0]+pu[0]*bl,Mb[1]+pu[1]*bl];
    const af=xqFig(H,Object.assign({},P,{P:ans}),[[L0,L1],[at(0,-1.7),at(0,k+1.2),true],[bis1,bis2,true]],{labels:[['ℓ',L1]],center:at(0,1),circles:[[ans,k,true]],arcs:[[A,e,ph-195,ph-165],[A,e,ph-15,ph+15],xqTr(X1,at(0,-1.4)),xqTr(X2,at(0,-1.4)),xqTr(A,Y1),xqTr(B,Y1),xqTr(A,Y2),xqTr(B,Y2)],off:{A:xqGap({A,L0,L1,Q:ans,R:at(0,-1),S:B},'A',['L0','L1','Q','R']),B:[.5,.8],P:xqGap({P:ans,A,X:at(0,k+1),Y:Mb,Z:[2*ans[0]-Mb[0],2*ans[1]-Mb[1]]},'P',['A','X','Y','Z'])}});
    const q0='右の図で、点Aは直線ℓ上の点、点Bは直線ℓ上にない点である。直線ℓに点Aで接し、点Bを通る円の中心P'+XQ.cons;
    const ex='① 点Aを通る直線ℓの垂線をひく（点Aを中心とする円と直線ℓとの2つの交点をそれぞれ中心として同じ半径の円をかき、その交点と点Aを通る直線をひく）。② 線分ABの垂直二等分線をひく。③ ①と②の直線の交点をPとする。円の接線は接点を通る半径に垂直なので、中心は①の直線上にある。また PA = PB なので、中心は線分ABの垂直二等分線上にもある。答え '+XQ.ok;
    return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,[[L0,L1]],{labels:[['ℓ',L1]],center:at(0,1),off:{A:[.6,-.8],B:[.5,.8]}}),answerFigureHtml:af,explanationHtml:ex,height:65}}return null}},
  {id:'xt-cons-inscribed-angle-point',slot:'construction',lane:'construction',item:XQ.item9,label:'直線上にあって ∠APB = ∠ACB となる点（3点を通る円と円周角）',method:'3点A、B、Cを通る円をかくと、弧ABに対する円周角はどれも等しい。円の中心は2つの辺の垂直二等分線の交点。円と直線ℓの交点をとる。',year:2019,file:'math_mondai',gen(H){
   for(let t=0;t<400;t++){const w=H.R(10,14)/2,P={A:[0,0],B:[w,0],C:[H.R(10,Math.round(w*10)-10)/10,H.R(30,50)/10]};if(XQ.ang(P.A,P.B,P.C)<40||XQ.ang(P.B,P.A,P.C)<40||XQ.ang(P.C,P.A,P.B)<35)continue;
    const ux=P.A,O=(()=>{const a=P.A,b=P.B,c=P.C,d=2*(a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1])),q=X=>X[0]*X[0]+X[1]*X[1];return [(q(a)*(b[1]-c[1])+q(b)*(c[1]-a[1])+q(c)*(a[1]-b[1]))/d,(q(a)*(c[0]-b[0])+q(b)*(a[0]-c[0])+q(c)*(b[0]-a[0]))/d]})(),r=XQ.dd(O,P.A);
    const cA=XQ.ang(P.A,P.C,P.B),phi=H.R(0,1)?cA+H.R(10,40):cA-H.R(12,30);if(phi<14||phi>120)continue;const dir=XQ.pt(1,phi),tt=2*((O[0]-ux[0])*dir[0]+(O[1]-ux[1])*dir[1]),ans=[ux[0]+dir[0]*tt,ux[1]+dir[1]*tt];
    if(XQ.dd(ans,P.C)<1.4||XQ.side(ans,P.A,P.B)!==XQ.side(P.C,P.A,P.B)||XQ.dl(ans,P.B,P.C)<.5||XQ.dl(ans,P.A,P.C)<.5||XQ.dd(ans,P.B)<1.2)continue;const L1=[dir[0]*(tt+1.8),dir[1]*(tt+1.8)],L0=[-dir[0]*1.2,-dir[1]*1.2];
    const m={pts:P,ans,dir,l:[L0,L1]},tri=[['A','B'],['B','C'],['C','A']],bis=(U,V)=>{const Mm=[(U[0]+V[0])/2,(U[1]+V[1])/2],d=XQ.dd(U,V),nn=[-(V[1]-U[1])/d,(V[0]-U[0])/d],hh=d*.55,Y1=[Mm[0]+nn[0]*hh,Mm[1]+nn[1]*hh],Y2=[Mm[0]-nn[0]*hh,Mm[1]-nn[1]*hh],s=(O[0]-Mm[0])*nn[0]+(O[1]-Mm[1])*nn[1],e1=Math.max(hh,s)+.5,e2=Math.max(hh,-s)+.5;return {seg:[[Mm[0]+nn[0]*e1,Mm[1]+nn[1]*e1],[Mm[0]-nn[0]*e2,Mm[1]-nn[1]*e2],true],arcs:[xqTr(U,Y1),xqTr(V,Y1),xqTr(U,Y2),xqTr(V,Y2)]}},b1=bis(P.A,P.B),b2=bis(P.B,P.C);
    const af=xqFig(H,Object.assign({},P,{O,P:ans}),tri.concat([[L0,L1],b1.seg,b2.seg,['B','P',true]]),{labels:[['ℓ',L1]],circles:[[O,r,true]],arcs:b1.arcs.concat(b2.arcs),off:Object.assign(xqOut(P,['A','B','C'],['A','B','C']),{A:xqGap({A:P.A,B:P.B,C:P.C,Q:ans,L:L0},'A',['B','C','Q','L']),O:xqGap({O,U:b1.seg[0],V:b1.seg[1],W:b2.seg[0],X:b2.seg[1],A:P.A},'O',['U','V','W','X','A']),P:xqGap({P:ans,A:P.A,B:P.B,L:L1,Q:O},'P',['A','B','L','Q'])})});
    const q0='右の図で、△ABCの頂点Aを通る直線ℓがある。直線ℓ上の点のうち、直線ABについて点Cと同じ側にあって、∠APB = ∠ACB となる点P'+XQ.cons;
    const ex='① 辺ABの垂直二等分線と辺BCの垂直二等分線をひき、その交点をOとする。② 点Oを中心として半径OAの円をかく。この円は3点A、B、Cを通る。③ ②の円と直線ℓとの交点のうち、点Aでない方をPとする。点Pと点Cは、円周上で直線ABについて同じ側にあるので、弧ABに対する円周角として ∠APB = ∠ACB となる。答え '+XQ.ok;
    return {model:m,questionHtml:q0,answer:{text:XQ.ok},answerKind:'construction',figureHtml:xqFig(H,P,tri.concat([[L0,L1]]),{labels:[['ℓ',L1]],off:Object.assign(xqOut(P,['A','B','C'],['A','B','C']),{A:xqFree(P,'A',tri.concat([[L0,L1]]))})}),answerFigureHtml:af,explanationHtml:ex,height:65}}return null}}
 ];
COUNT['xt-prob-cards-prime-twodigit']=m=>{const pr=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};let y=0,n=0;for(const a of m.d)for(const b of m.d){if(a===b)continue;n++;if(pr(10*a+b))y++}return [y,n]};
COUNT['xt-prob-dice-three-median']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++){n++;const md=[a,b,c].sort((x,z)=>x-z)[1];if(m.kind==='eq'?md===m.k:md>=m.k)y++}return [y,n]};
 const HQS=()=>{const out=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)for(let d=c+1;d<6;d++)out.push([a,b,c,d]);return out};
 const HQK=q=>{const sides=[[q[0],q[1]],[q[1],q[2]],[q[2],q[3]],[q[3],q[0]]];const dir=e=>(e[0]+e[1])%6;const p1=dir(sides[0])===dir(sides[2]),p2=dir(sides[1])===dir(sides[3]);return p1&&p2?'rect':(p1||p2)?'trap':'other'};
 COUNT['xt-prob-hexagon-quad']=m=>{const Q=HQS();return [Q.filter(q=>HQK(q)===m.kind).length,Q.length]};
 COUNT['xt-prob-coins-symmetric']=m=>{let y=0,n=0;for(let b=0;b<2**m.k;b++){n++;const r=[];for(let i=0;i<m.k;i++)r.push(b>>i&1);const ok=m.kind==='sym'?r.every((x,i)=>x===r[m.k-1-i]):r.every((x,i)=>i===0||x!==r[i-1]);if(ok)y++}return [y,n]};
 SOLVE['xt-data-rest-mean']=m=>(m.M*m.N-m.a*m.k)/(m.N-m.k);
 const PERM4=C=>{const out=[];const rec=(r,rest)=>{if(!rest.length){out.push(r);return}rest.forEach((x,i)=>rec(r.concat([x]),rest.filter((_,j)=>j!==i)))};rec([],C);return out};
 const ROWOK=(m,r)=>m.kind==='alt'?r.every((x,i)=>i===0||(x+r[i-1])%2===1):m.kind==='notadj'?r.every((x,i)=>i===0||!((x===m.C[0]&&r[i-1]===m.C[1])||(x===m.C[1]&&r[i-1]===m.C[0]))):r[0]+r[3]===m.k;
 COUNT['xt-prob-row-of-cards']=m=>{const P=PERM4(m.C);return [P.filter(r=>ROWOK(m,r)).length,P.length]};
 const LPT=m=>{const L=[];for(let i=0;i<m.a;i++)L.push(m.p1);for(let i=0;i<m.b;i++)L.push(m.p2);for(let i=0;i<m.z;i++)L.push(0);return L};
 COUNT['xt-prob-lottery-prize-total']=m=>{const L=LPT(m);let y=0,n=0;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){n++;if(L[i]+L[j]>=m.K)y++}return [y,n]};
 const LPDESC=m=>{const nm=x=>x===m.p1?'1等':x===m.p2?'2等':'はずれ';const L=LPT(m);const c={};for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){if(L[i]+L[j]<m.K)continue;const key=nm(L[i])+'と'+nm(L[j]);c[key]=(c[key]||0)+1}return Object.keys(c).map(k=>k+'の'+c[k]+'通り').join('、')};
 const TVW=(m,a,b,x)=>m.kind==='Amax'?Math.max(a,b)>x:a+b>2*x;
 COUNT['xt-prob-two-vs-one']=m=>{let y=0,n=0;for(let a=1;a<=m.n;a++)for(let b=a+1;b<=m.n;b++)for(let x=1;x<=m.n;x++){if(x===a||x===b)continue;n++;if(TVW(m,a,b,x))y++}return [y,n]};
 const MED=a=>{const s=a.slice().sort((p,q)=>p-q),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
 const IQR8=a=>{const s=a.slice().sort((p,q)=>p-q);const q1=MED(s.slice(0,4)),q3=MED(s.slice(4));return [q1,q3,q3-q1]};
 const dec2=x=>Number.isInteger(x)?String(x):String(x);
 SOLVE['xt-data-iqr-compare']=m=>Math.abs(IQR8(m.A)[2]-IQR8(m.B)[2]);
 SOLVE['xt-data-top-k-score']=m=>{let acc=0;for(let i=m.pts.length-1;i>=0;i--){acc+=m.c[i];if(acc>=m.k)return m.c[i]>0?m.pts[i]:NaN}return NaN};
 const GMV=(m,a,b)=>{let x=0,y=0;for(const d of [a,b]){if(m.R1.includes(d))x++;else if(m.U.includes(d))y++}return [x,y]};
 COUNT['xt-prob-dice-grid-move']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){n++;const [p,q]=GMV(m,a,b);if(p===m.tx&&q===m.ty)y++}return [y,n]};
 COUNT['xt-prob-bag-exchange']=m=>{let y=0,n=0;const A=[];for(let i=0;i<m.r1;i++)A.push(1);for(let i=0;i<m.w1;i++)A.push(0);const B=[];for(let i=0;i<m.r2;i++)B.push(1);for(let i=0;i<m.w2;i++)B.push(0);for(const a of A)for(const b of B){n++;const ra=m.r1-a+b,rb=m.r2-b+a;const na=m.r1+m.w1;const ok=m.kind==='Aall'?(ra===0||ra===na):m.kind==='equal'?ra===rb:ra>rb;if(ok)y++}return [y,n]};
 SOLVE['xt-data-relfreq-mean']=m=>Math.round(m.rf.reduce((s,v,i)=>s+v*(m.st+m.w*i+m.w/2),0))/100;
 const ZCN=(a,b)=>a===0?b:10*a+b;const ISP=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true};
 const OKZ=(m,x)=>m.kind==='mult3'?x%3===0:m.kind==='prime'?ISP(x):x%2===0;
 COUNT['xt-prob-zero-card-number']=m=>{let y=0,n=0;for(const a of m.C)for(const b of m.C){if(a===b)continue;n++;if(OKZ(m,ZCN(a,b)))y++}return [y,n]};
 COUNT['xt-prob-rps-two-rounds']=m=>{let y=0,n=0;const r=(a,b)=>a===b?0:(a-b+3)%3===2?1:-1;for(let a1=0;a1<3;a1++)for(let b1=0;b1<3;b1++)for(let a2=0;a2<3;a2++)for(let b2=0;b2<3;b2++){n++;const x=r(a1,b1),z=r(a2,b2);const ok=m.kind==='win2'?x===1&&z===1:m.kind==='win1+'?x===1||z===1:m.kind==='draw1'?(x===0)!==(z===0):(x===1&&z===-1)||(x===-1&&z===1);if(ok)y++}return [y,n]};
 SOLVE['xt-data-median-unknown-count']=m=>{let c=0;for(let a=m.lo;a<=m.hi;a++){const t=m.k.concat([a]).sort((p,q)=>p-q);if(t[4]===m.md)c++}return c};
 const OKTR=(m,d)=>m.kind==='same'?d===0:m.kind==='adj'?d===1:m.kind==='apart'?d>=2:d<=1;
 COUNT['xt-prob-train-cars']=m=>{let y=0,n=0;for(let a=1;a<=m.N;a++)for(let b=1;b<=m.N;b++){n++;if(OKTR(m,Math.abs(a-b)))y++}return [y,n]};
 COUNT['xt-prob-sign-cards']=m=>{let y=0,n=0;const F=[(a,b)=>a+b,(a,b)=>a-b,(a,b)=>a*b];for(const f of F)for(const a of m.S)for(const b of m.S){if(a===b)continue;n++;const r=f(a,b);if(m.kind==='neg'?r<0:r>0)y++}return [y,n]};
 SOLVE['xt-data-mode-mean-unknown']=m=>{const S=m.M*7-m.known.reduce((p,q)=>p+q,0);const sol=[];for(let x=m.lo;x<=m.hi;x++)for(let y=x+1;y<=m.hi;y++){if(x+y!==S)continue;const all=m.known.concat([x,y]);const c={};for(const v of all)c[v]=(c[v]||0)+1;const mx=Math.max(...Object.values(c));const modes=Object.keys(c).filter(k=>c[k]===mx);if(modes.length===1&&+modes[0]===m.mo)sol.push([x,y])}return sol.length===1?'x = '+sol[0][0]+'、y = '+sol[0][1]:'NG'};
 const OKCAL=(m,d,w)=>m.kind==='wd'?w===m.wd:m.kind==='weekend'?(w===0||w===6):(d%m.k===0&&w===m.wd);
 COUNT['xt-prob-calendar-day']=m=>{let y=0,n=0;for(let d=1;d<=m.N;d++){n++;if(OKCAL(m,d,(m.s+d-1)%7))y++}return [y,n]};
 COUNT['xt-prob-own-cards-duel']=m=>{let y=0,n=0;for(const a of m.A)for(const b of m.B){n++;if(m.kind==='A'?a>b:m.kind==='B'?b>a:a===b)y++}return [y,n]};
 SOLVE['xt-data-paired-change']=m=>m.b.reduce((s,x,i)=>s+x-m.a[i],0)/m.a.length;
 COUNT['xt-prob-coin-operations']=m=>{let y=0,n=0;for(let b=0;b<2**m.times;b++){n++;let v=m.s0;for(let i=0;i<m.times;i++)v=(b>>(m.times-1-i)&1)?v*m.mul:v+m.add;if(v>=m.k)y++}return [y,n]};
 COUNT['xt-prob-cards-sum-third']=m=>{let y=0,n=0;for(let a=1;a<=m.N;a++)for(let b=a+1;b<=m.N;b++)for(let c=b+1;c<=m.N;c++){n++;const e=a+b===c;if(m.kind==='eq'?e:!e)y++}return [y,n]};
 SOLVE['xt-data-between-quartiles']=m=>{const s=m.v.slice().sort((a,b)=>a-b),N=s.length,h=Math.floor(N/2);const md=a=>{const k=a.length;return k%2?a[(k-1)/2]:(a[k/2-1]+a[k/2])/2};const q1=md(s.slice(0,h)),q3=md(s.slice(N-h));return s.filter(z=>z>=q1&&z<=q3).length};
 COUNT['xt-prob-pairs']=m=>{const ppl=Array.from({length:m.N},(_,i)=>i);const out=[];const rec=(rest,acc)=>{if(!rest.length){out.push(acc);return}const a=rest[0];for(let j=1;j<rest.length;j++){const b=rest[j];rec(rest.filter((_,k)=>k!==0&&k!==j),acc.concat([[a,b]]))}};rec(ppl,[]);
  const tog=(P,a,b)=>P.some(([x,z])=>(x===a&&z===b)||(x===b&&z===a));let y=0;for(const P of out){const ok=m.kind==='AB'?tog(P,0,1):m.kind==='notAB'?!tog(P,0,1):tog(P,0,1)&&tog(P,2,3);if(ok)y++}return [y,out.length]};
 COUNT['xt-prob-draw-until-red']=m=>{const B=[...Array(m.r).fill('R'),...Array(m.w).fill('W')];const idx=B.map((_,i)=>i);let y=0,n=0;const perm=(a,acc)=>{if(!a.length){n++;const first=acc.findIndex(i=>B[i]==='R')+1;if(m.kind==='first'?first===m.k:first<=m.k)y++;return}for(let i=0;i<a.length;i++)perm(a.filter((_,j)=>j!==i),acc.concat([a[i]]))};perm(idx,[]);return [y,n]};
 SOLVE['xt-data-rank-class']=m=>{let acc=0;for(let i=m.f.length-1;i>=0;i--){acc+=m.f[i];if(acc>=m.k)return (m.lo+m.w*i)+m.u+'以上'+(m.lo+m.w*(i+1))+m.u+'未満'}return 'NG'};
 COUNT['xt-prob-bag-three']=m=>{const B=[...Array(m.r).fill('R'),...Array(m.w).fill('W')];let y=0,n=0;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)for(let k=j+1;k<B.length;k++){n++;const s=[B[i],B[j],B[k]];const R=s.filter(z=>z==='R').length;if(m.kind==='two-red'?R===2:m.kind==='at-least-white'?R<3:(R===3||R===0))y++}return [y,n]};
 COUNT['xt-prob-octagon-triangle']=m=>{let y=0,n=0;const P=k=>[Math.cos(k*Math.PI/4),Math.sin(k*Math.PI/4)];const d2=(a,b)=>{const p=P(a),q=P(b);return Math.round(((p[0]-q[0])**2+(p[1]-q[1])**2)*1e6)};
  for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)for(let c=b+1;c<8;c++){n++;const s=[d2(a,b),d2(b,c),d2(a,c)].sort((x,z)=>x-z);const right=Math.abs(s[0]+s[1]-s[2])<10,iso=s[0]===s[1]||s[1]===s[2];if(m.kind==='right'?right:m.kind==='iso'?iso:right&&iso)y++}return [y,n]};
 SOLVE['xt-data-above-mean']=m=>{const S=m.v.reduce((a,b)=>a+b,0),M=S/m.v.length;return m.v.filter(z=>z>M).length};
 const SOLIDV={cube:{desc:'立方体ABCD－EFGHがある。',v:'ABCDEFGH'.split(''),e:['AB','BC','CD','DA','EF','FG','GH','HE','AE','BF','CG','DH'],P:{A:[0,0,1],B:[1,0,1],C:[1,1,1],D:[0,1,1],E:[0,0,0],F:[1,0,0],G:[1,1,0],H:[0,1,0]}},
  pyramid:{desc:'底面が正方形ABCDで、頂点がOの正四角すいO－ABCDがある。',v:'OABCD'.split(''),e:['OA','OB','OC','OD','AB','BC','CD','DA']},
  prism:{desc:'底面が三角形ABCと三角形DEFの三角柱ABC－DEFがある。',v:'ABCDEF'.split(''),e:['AB','BC','CA','DE','EF','FD','AD','BE','CF']}};
 COUNT['xt-prob-solid-vertices']=m=>{const S=SOLIDV[m.sol];const isE=(p,q)=>S.e.includes(p+q)||S.e.includes(q+p);let y=0,n=0;for(let i=0;i<S.v.length;i++)for(let j=i+1;j<S.v.length;j++){n++;const p=S.v[i],q=S.v[j];let ok;
  if(m.kind==='edge')ok=isE(p,q);else if(m.kind==='notedge')ok=!isE(p,q);else{const a=S.P[p],b=S.P[q];const d=a.reduce((s,x,k)=>s+(x-b[k])**2,0);ok=m.kind==='face'?d===2:d===3}if(ok)y++}return [y,n]};
 COUNT['xt-prob-number-multiples']=m=>{let y=0,n=0;for(let k=1;k<=m.N;k++){n++;const A=k%m.a===0,B=k%m.b===0;if(m.kind==='or'?A||B:m.kind==='neither'?!A&&!B:A&&!B)y++}return [y,n]};
 SOLVE['xt-data-merge-mode']=m=>{const C=m.A.map((x,k)=>x+m.B[k]);const M=Math.max(...C);if(C.filter(x=>x===M).length!==1)return NaN;const i=C.indexOf(M);return m.lo+m.w*i+m.w/2};
 const OKCD=(m,a,b)=>m.kind==='sum'?a+b===m.k:m.kind==='div'?a%b===0:(a*b)%m.k===0;
 COUNT['xt-prob-card-and-die']=m=>{let y=0,n=0;for(let a=1;a<=m.N;a++)for(let b=1;b<=6;b++){n++;if(OKCD(m,a,b))y++}return [y,n]};
 COUNT['xt-prob-grid-two-cells']=m=>{const C=[];for(let i=0;i<m.r;i++)for(let j=0;j<m.c;j++)C.push([i,j]);let y=0,n=0;for(let p=0;p<C.length;p++)for(let q=p+1;q<C.length;q++){n++;const di=Math.abs(C[p][0]-C[q][0]),dj=Math.abs(C[p][1]-C[q][1]);const side=di+dj===1,touch=di<=1&&dj<=1,line=di===0||dj===0;if(m.kind==='side'?side:m.kind==='line'?line:m.kind==='touch'?touch:!touch)y++}return [y,n]};
 COUNT['xt-prob-cards-remainder']=m=>{let y=0,n=0;for(let a=m.lo;a<=m.hi;a++)for(let b=a+1;b<=m.hi;b++){n++;if(b%a===m.r)y++}return [y,n]};
 COUNT['xt-prob-stairs-coin']=m=>{let y=0,N=0;for(let b=0;b<2**m.n;b++){N++;let s=0;for(let i=0;i<m.n;i++)s+=(b>>i&1)?m.u[0]:m.u[1];if(m.kind==='eq'?s===m.k:s>=m.k)y++}return [y,N]};
 SOLVE['xt-data-count-from-correction']=m=>Math.round((m.b-m.a)/m.dm);
 SOLVE['xt-data-quartile-class']=m=>{const N=m.c.reduce((a,b)=>a+b,0);if(N%4)return 'NG';const h=N/2,p=m.which==='q1'?h/2:h+h/2;const cls=k=>{let a=0;for(let i=0;i<m.c.length;i++){a+=m.c[i];if(k<=a)return i}return -1};const i1=cls(p),i2=cls(p+1);if(i1!==i2)return 'NG';return (i1*m.w)+m.u+'以上'+((i1+1)*m.w)+m.u+'未満'};
 COUNT['xt-prob-two-sided-cards']=m=>{let y=0,n=0;const isP=s=>{if(s<2)return false;for(let d=2;d*d<=s;d++)if(s%d===0)return false;return true};for(const a of m.C[0])for(const b of m.C[1])for(const c of m.C[2]){n++;const s=a+b+c;if(m.kind==='even'?s%2===0:m.kind==='ge'?s>=m.k:isP(s))y++}return [y,n]};
 COUNT['xt-prob-cards-sum-of-two']=m=>{let y=0,n=0;for(let a=1;a<=m.nmax;a++)for(let b=a+1;b<=m.nmax;b++)for(let c=b+1;c<=m.nmax;c++){n++;const hit=a+b===c;if(m.kind==='sum'?hit:!hit)y++}return [y,n]};
 COUNT['xt-prob-weekdays']=m=>{let y=0,n=0;for(let a=0;a<5;a++)for(let b=0;b<5;b++){n++;const d=Math.abs(a-b);if(m.kind==='same'?d===0:m.kind==='adj'?d===1:d>=3)y++}return [y,n]};
 COUNT['xt-prob-coin-odd-one']=m=>{let y=0,n=0;for(let b=0;b<8;b++){n++;const c=[b&1,b>>1&1,b>>2&1],h=c[0]+c[1]+c[2];const dec=h===1||h===2;const a=dec&&c[0]!==c[1]&&c[0]!==c[2];if(m.kind==='decide'?dec:m.kind==='awin'?a:m.kind==='none'?!dec:h===2)y++}return [y,n]};
 COUNT['xt-prob-ball-opposite']=m=>{const A=[];for(let i=0;i<m.r;i++)A.push('r');for(let i=0;i<m.w;i++)A.push('w');let y=0,n=0;for(const x of A){const B=A.slice();B.push(x==='r'?'w':'r');for(const z of B){n++;if(m.kind==='red'?z==='r':z===x)y++}}return [y,n]};
 SOLVE['xt-data-whisker']=m=>(m.mn+m.R)-(m.q1+m.I);
 COUNT['xt-prob-grid-segment']=m=>{const P=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)P.push([i,j]);let y=0,n=0;for(let a=0;a<9;a++)for(let b=a+1;b<9;b++){n++;const dx=Math.abs(P[a][0]-P[b][0]),dy=Math.abs(P[a][1]-P[b][1]),d2=dx*dx+dy*dy;if(m.kind==='one'?d2===1:m.kind==='sqrt5'?d2===5:m.kind==='diag'?(dx===dy):d2>=4)y++}return [y,n]};
 COUNT['xt-prob-roads']=m=>{let y=0,n=0;for(let a=0;a<m.p;a++)for(let b=0;b<m.q;b++)for(let c=0;c<m.p;c++)for(let d=0;d<m.q;d++){n++;const same=a===c&&b===d,none=a!==c&&b!==d;if(m.kind==='same'?same:m.kind==='none'?none:!none)y++}return [y,n]};
 SOLVE['xt-data-trimmed-mean']=m=>{const s=m.v.slice().sort((a,b)=>a-b),k=s.length-2,mid=s.slice(1,-1),sum=mid.reduce((a,b)=>a+b,0);if(m.kind==='calc')return Math.round(sum/k*100)/100;return m.v[m.ui]};
 COUNT['xt-prob-cards-split']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=a+1;b<=6;b++)for(let c=b+1;c<=6;c++){n++;const s=a+b+c;if(m.kind==='both12'?(a===1&&b===2):m.kind==='noconsec'?(b-a>1&&c-b>1):m.kind==='sumge'?2*s-21>=3:s%2===0)y++}return [y,n]};
 COUNT['xt-prob-cube-walk']=m=>{const V={A:[0,0,0],B:[1,0,0],C:[1,1,0],D:[0,1,0],E:[0,0,1],F:[1,0,1],G:[1,1,1],H:[0,1,1]};const nb=v=>Object.keys(V).filter(w=>V[w].reduce((s,x,i)=>s+Math.abs(x-V[v][i]),0)===1);const k=m.kind==='back2'||m.kind==='face2'?2:3,goal=m.kind==='back2'?'A':m.kind==='opp3'?'G':m.kind==='near3'?'B':'C';let y=0,n=0;const go=(v,d)=>{if(d===k){n++;if(v===goal)y++;return}for(const w of nb(v))go(w,d+1)};go('A',0);return [y,n]};
 COUNT['xt-prob-dice-product-digit']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){n++;if((a*b)%10===m.dg)y++}return [y,n]};
 COUNT['xt-prob-dice-unit-fractions']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){n++;const L=a+b,R=a*b;if(m.kind==='eqhalf'?2*L===R:m.kind==='gt1'?L>R:m.kind==='int'?L%R===0:2*L<=R)y++}return [y,n]};
 COUNT['xt-prob-dice-three-order']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++){n++;const d=new Set([a,b,c]).size;if(m.kind==='inc'?a<b&&b<c:m.kind==='diff'?d===3:m.kind==='two'?d===2:a<=b&&b<=c)y++}return [y,n]};
 SOLVE['xt-data-add-keep-range']=m=>{const S=m.v.reduce((a,b)=>a+b,0),n=m.v.length,mn=Math.min(...m.v),mx=Math.max(...m.v);let c=0;for(let x=0;x<=50;x++)if(x>=mn&&x<=mx&&(S+x)>=m.k*(n+1))c++;return c||null};
 COUNT['xt-prob-dice-parabola']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){n++;const L=b*m.cd,R=m.cn*a*a;if(m.kind==='on'?L===R:m.kind==='above'?L>R:L<R)y++}return [y,n]};
 COUNT['xt-prob-three-places']=m=>{const k=m.k;let y=0,n=0;for(let a=0;a<k;a++)for(let b=0;b<k;b++)for(let c=0;c<k;c++){n++;const d=new Set([a,b,c]).size;if(m.kind==='alldiff'?d===3:m.kind==='allsame'?d===1:m.kind==='ab'?a===b:d===2)y++}return [y,n]};
 SOLVE['xt-data-median-keep']=m=>{const s=m.v.slice().sort((a,b)=>a-b),n=s.length;return (s[n/2-1]+s[n/2])/2};
 COUNT['xt-prob-lunch-menu']=m=>{let y=0,n=0;for(let i=0;i<m.a;i++)for(let j=0;j<m.b;j++)for(let k=0;k<m.c;k++){n++;if(m.kind==='both'?(i===0&&j===0):m.kind==='either'?(i===0||j===0):j!==0)y++}return [y,n]};
 COUNT['xt-prob-bag-transfer']=m=>{const A=[];for(let i=0;i<m.ra;i++)A.push('r');for(let i=0;i<m.wa;i++)A.push('w');let y=0,n=0;for(const x of A){const B=[];for(let i=0;i<m.rb;i++)B.push('r');for(let i=0;i<m.wb;i++)B.push('w');B.push(x);for(const z of B){n++;if(z==='r')y++}}return [y,n]};
 SOLVE['xt-data-scale-mean']=m=>m.kind==='mean'?Math.round((m.mean*m.k+m.c)*10)/10:m.rg*m.k;
 COUNT['xt-prob-domino']=m=>{let y=0,n=0;for(let a=0;a<=m.mx;a++)for(let b=a;b<=m.mx;b++){n++;if(m.kind==='same'?a===b:m.kind==='sum'?a+b===m.k:b-a===m.k)y++}return [y,n]};
 COUNT['xt-prob-guess-answers']=m=>{let y=0,n=0;const tot=m.c**m.q;for(let x=0;x<tot;x++){n++;let r=0,t=x;for(let i=0;i<m.q;i++){if(t%m.c===0)r++;t=Math.floor(t/m.c)}if(m.kind==='atleast1'?r>=1:m.kind==='exact1'?r===1:r===m.q)y++}return [y,n]};
 COUNT['xt-prob-color-grid']=m=>{let y=0,n=0;for(let x=0;x<16;x++){n++;const c=[0,1,2,3].map(i=>x>>i&1);/* 0 左上,1 右上,2 左下,3 右下 */const adj=[[0,1],[0,2],[1,3],[2,3]];const red=c.filter(v=>v).length;if(m.kind==='proper'?adj.every(([a,b])=>c[a]!==c[b]):m.kind==='allsame'?(red===0||red===4):m.kind==='two'?red===2:c[0]===c[1])y++}return [y,n]};
 COUNT['xt-prob-coin-streak']=m=>{let y=0,N=0;for(let b=0;b<2**m.n;b++){N++;let s='';for(let i=m.n-1;i>=0;i--)s+=(b>>i&1)?'H':'T';if(m.kind==='run2'?s.includes('HH'):m.kind==='norun'?!s.includes('HH'):!s.includes('HH')&&!s.includes('TT'))y++}return [y,N]};
 COUNT['xt-prob-points-triangle']=m=>{const P=m.shape==='sq'?[[0,0],[2,0],[2,2],[0,2],[1,1]]:[...[0,1,2,3,4,5].map(i=>[Math.cos(i*Math.PI/3),Math.sin(i*Math.PI/3)]),[0,0]];const d2=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2,eq=(a,b)=>Math.abs(a-b)<1e-9;let y=0,N=0;
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){N++;const a=P[i],b=P[j],c=P[k];const ar=Math.abs((b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]))/2;if(m.kind==='tri'){if(ar>1e-9)y++;continue}if(ar<1e-9)continue;const s=[d2(a,b),d2(b,c),d2(c,a)].sort((x,z)=>x-z);
   if(m.kind==='right'?eq(s[0]+s[1],s[2]):m.kind==='area'?eq(ar,1):eq(s[0],s[2]))y++}return [y,N]};
 SOLVE['xt-data-group-percent']=m=>Math.round((m.n1*m.a+m.n2*m.b)/(m.n1+m.n2)*10)/10;
 COUNT['xt-prob-relay-order']=m=>{const n=m.n;let y=0,N=0;for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){if(a===b||b===c||a===c)continue;N++;const s=[a,b,c];if(m.kind==='first'?a===0:m.kind==='both'?(s.includes(0)&&s.includes(1)):(s.includes(0)&&c!==0))y++}return [y,N]};
 COUNT['xt-prob-special-die']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(const f of m.faces){n++;if(m.kind==='sum'?a+f===m.k:m.kind==='even'?(a*f)%2===0:a>f)y++}return [y,n]};
 SOLVE['xt-data-median-remove']=m=>{const r=m.v.slice();r.splice(r.indexOf(m.rv),1);r.sort((a,b)=>a-b);const k=r.length;return k%2?r[(k-1)/2]:(r[k/2-1]+r[k/2])/2};
 COUNT['xt-prob-round-table']=m=>{const n=m.n;let y=0,N=0;for(let a=0;a<n;a++)for(let b=0;b<n;b++){if(a===b)continue;N++;const g=Math.min((a-b+n)%n,(b-a+n)%n);if(m.kind==='adj'?g===1:m.kind==='notadj'?g!==1:2*g===n)y++}return [y,N]};
 COUNT['xt-prob-coins-match']=m=>{let y=0,n=0;const bits=x=>x.toString(2).split('').filter(c=>c==='1').length;for(let p=0;p<2**m.a;p++)for(let q=0;q<2**m.b;q++){n++;const i=bits(p),j=bits(q);if(m.kind==='win'?i>j:i===j)y++}return [y,n]};
 SOLVE['xt-data-three-groups']=m=>{const N=m.ns.reduce((a,b)=>a+b,0);return Math.round(m.ns.reduce((a,x,i)=>a+x*m.ms[i],0)*10/N)/10};
 COUNT['xt-prob-ball-color-num']=m=>{const b=m.b;let y=0,n=0;for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){n++;const p=b[i],q=b[j];if(m.kind==='both'?(p[0]!==q[0]&&p[1]!==q[1]):m.kind==='color'?p[0]===q[0]:p[1]===q[1])y++}return [y,n]};
 COUNT['xt-prob-dice-reroll']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){n++;const again=m.rule==='even'?a%2===0:a<=3;const s=again?a+b:a;if(s>=m.k)y++}return [y,n]};
 SOLVE['xt-data-score-table']=m=>{const c=m.c,N=c.reduce((a,b)=>a+b,0);if(m.kind==='mean')return c.reduce((a,x,i)=>a+x*i,0)/N;const v=[];c.forEach((x,i)=>{for(let k=0;k<x;k++)v.push(i)});return N%2?v[(N-1)/2]:(v[N/2-1]+v[N/2])/2};
 COUNT['xt-prob-circle-chord']=m=>{const n=m.n;let y=0,N=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){N++;const g=Math.min(j-i,n-j+i),ang=360*g/n;if(m.kind==='dia'?ang===180:m.kind==='side'?ang===60:ang>=90)y++}return [y,N]};
 COUNT['xt-prob-coin-bag']=m=>{let y=0,n=0;for(const s of ['A','B']){const r=s==='A'?m.r1:m.r2;for(let b=0;b<m.k;b++){n++;const red=b<r;if(m.kind==='red'?red:!red)y++}}return [y,n]};
 COUNT['xt-prob-gloves']=m=>{const it=[];for(let c=0;c<m.p;c++){it.push([c,'L']);it.push([c,'R'])}let y=0,n=0;for(let i=0;i<it.length;i++)for(let j=i+1;j<it.length;j++){n++;const a=it[i],b=it[j];if(m.kind==='pair'?(a[0]===b[0]&&a[1]!==b[1]):m.kind==='lr'?a[1]!==b[1]:a[1]===b[1])y++}return [y,n]};
 COUNT['xt-prob-color-die']=m=>{const f=[];for(let i=0;i<m.a;i++)f.push('r');for(let i=0;i<m.b;i++)f.push('b');for(let i=0;i<m.c;i++)f.push('w');let y=0,n=0;for(const p of f)for(const q of f){n++;if(m.kind==='same'?p===q:m.kind==='red'?(p==='r'||q==='r'):p!==q)y++}return [y,n]};
 COUNT['xt-prob-signed-cards']=m=>{const c=m.c;let y=0,n=0;for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++){n++;const p=c[i]*c[j],s=c[i]+c[j];if(m.kind==='neg'?p<0:m.kind==='pos'?p>0:m.kind==='sumpos'?s>0:s===0)y++}return [y,n]};
 SOLVE['xt-data-group-size']=m=>{for(let x=1;x<=200;x++)if(m.a*m.n1+m.b*x===m.c*(m.n1+x))return x;return null};
 COUNT['xt-prob-bracket']=m=>{const n=m.n;let y=0,N=0;for(let a=0;a<n;a++)for(let b=0;b<n;b++){if(a===b)continue;N++;const meet=Math.floor(a/2)===Math.floor(b/2);if(m.kind==='meet'?meet:!meet)y++}return [y,N]};
 COUNT['xt-prob-dice-line-pass']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){n++;if(m.form==='ab'?m.px*a+b===m.py:m.px*b-a===m.py)y++}return [y,n]};
 COUNT['xt-prob-coins-draw']=m=>{let y=0,n=0;const c=m.c;for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++){n++;const s=c[i]+c[j];if(m.kind==='ge'?s>=m.k:s===m.k)y++}return [y,n]};
 SOLVE['xt-data-sample-total']=m=>{const mean=m.v.reduce((a,b)=>a+b,0)/m.v.length;return mean*m.N/m.k};
 SOLVE['xt-data-ge-percent']=m=>{const N=m.c.reduce((a,b)=>a+b,0);return m.c.slice(m.k).reduce((a,b)=>a+b,0)*100/N};
 COUNT['xt-prob-sticks-triangle']=m=>{let y=0,n=0;const c=m.c.slice().sort((a,b)=>a-b);for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++){n++;if(m.kind==='tri'?c[i]+c[j]>c[k]:c[i]*c[i]+c[j]*c[j]===c[k]*c[k])y++}return [y,n]};
 COUNT['xt-prob-dice-quadrant']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){n++;const x=a-m.p,z=b-m.q;if(m.kind==='q1'?x>0&&z>0:m.kind==='q2or4'?x*z<0:x===0||z===0)y++}return [y,n]};
 COUNT['xt-prob-dice-arith']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){n++;const t=[a,b,m.c].sort((x,z)=>x-z);if(m.kind==='arith'?t[1]-t[0]===t[2]-t[1]:a+b+m.c===3*m.c)y++}return [y,n]};
 COUNT['xt-prob-dice-board']=m=>{let y=0,n=0;const w=m.w||3;const P=k=>[Math.floor((k-1)/w),(k-1)%w];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){n++;if(a===b)continue;const [r1,c1]=P(a),[r2,c2]=P(b),dr=Math.abs(r1-r2),dc=Math.abs(c1-c2);if(m.kind==='adj'?dr+dc===1:m.kind==='col'?dc===0:dr===1&&dc===1)y++}return [y,n]};
 SOLVE['xt-data-iqr-max']=m=>{const s=m.vals.slice().sort((a,b)=>a-b);const q1=(s[1]+s[2])/2,q3=(s[6]+s[7])/2;let x=s[0]+m.k*(q3-q1);const all=[...s,x].sort((a,b)=>a-b);if(all[8]!==x)return NaN;const Q1=(all[1]+all[2])/2,Q3=(all[6]+all[7])/2;return Math.abs((all[8]-all[0])-m.k*(Q3-Q1))<1e-9?x:NaN};
 SOLVE['xt-data-max-min-mean']=m=>{const mx=m.n*m.mean-(m.n-1)*m.m2;return mx-m.R};
 COUNT['xt-prob-dice-clock']=m=>{let y=0,n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){n++;const B=m.bm==='x2'?2*b:b+6;let d=Math.abs(B-a)%12;d=Math.min(d,12-d);if(d===0)continue;const ang=30*d;if(m.kind==='eq90'?ang===90:m.kind==='ge90'?ang>=90:ang<=60)y++}return [y,n]};
 COUNT['xt-prob-cards-sum-rest']=m=>{const c=m.c,T=c.reduce((a,b)=>a+b,0);let y=0,n=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){n++;const s=c[i]+c[j];if(m.kind==='gt'?s>T-s:s>=T-s)y++}return [y,n]};
 COUNT['xt-prob-balls-row']=m=>{const B=[];for(let i=0;i<m.r;i++)B.push('R'+i);for(let i=0;i<m.w;i++)B.push('W'+i);let y=0,n=0;const N=B.length;(function rec(a,used){if(a.length===N){n++;const c=a.map(x=>x[0]);if(m.kind==='noadj'?c.every((x,i)=>i===0||x!==c[i-1]):m.kind==='ends'?c[0]===c[N-1]:c[1]==='R')y++;return}for(let i=0;i<N;i++)if(!used[i]){used[i]=1;rec(a.concat(B[i]),used);used[i]=0}})([],[]);return [y,n]};
 COUNT['xt-prob-cards-swap']=m=>{let y=0,n=0;const sa=m.A.reduce((a,b)=>a+b,0),sb=m.B.reduce((a,b)=>a+b,0);for(const a of m.A)for(const b of m.B){n++;const x=sa-a+b,z=sb+a-b;if(m.kind==='gt'?x>z:x===z)y++}return [y,n]};

 /* 大問3（関数）の新作。1問ずつ問1〜問3のどれかを作る */
 const XT_BOXST=[
  {t:(X,Y)=>X+'の範囲は、'+Y+'の範囲より大きい。',f:(a,b)=>a[4]-a[0]>b[4]-b[0],w:(a,b,X,Y)=>X+'の範囲は '+(a[4]-a[0])+'、'+Y+'の範囲は '+(b[4]-b[0])},
  {t:(X,Y)=>X+'の四分位範囲は、'+Y+'の四分位範囲より大きい。',f:(a,b)=>a[3]-a[1]>b[3]-b[1],w:(a,b,X,Y)=>X+'の四分位範囲は '+(a[3]-a[1])+'、'+Y+'の四分位範囲は '+(b[3]-b[1])},
  {t:(X,Y)=>X+'の中央値は、'+Y+'の第3四分位数より大きい。',f:(a,b)=>a[2]>b[3],w:(a,b,X,Y)=>X+'の中央値は '+a[2]+'、'+Y+'の第3四分位数は '+b[3]},
  {t:(X,Y)=>X+'の第1四分位数は、'+Y+'の中央値より大きい。',f:(a,b)=>a[1]>b[2],w:(a,b,X,Y)=>X+'の第1四分位数は '+a[1]+'、'+Y+'の中央値は '+b[2]},
  {t:(X,Y)=>X+'では、四分位範囲が範囲の半分より大きい。',f:(a,b)=>2*(a[3]-a[1])>a[4]-a[0],w:(a,b,X,Y)=>X+'の四分位範囲は '+(a[3]-a[1])+'、範囲の半分は '+((a[4]-a[0])/2)},
  {t:(X,Y)=>X+'の最小値は、'+Y+'の第1四分位数より大きい。',f:(a,b)=>a[0]>b[1],w:(a,b,X,Y)=>X+'の最小値は '+a[0]+'、'+Y+'の第1四分位数は '+b[1]}];
 const xtSurd=n=>{let k=1,m=n;for(let d=2;d*d<=m;d++)while(m%(d*d)===0){m/=d*d;k*=d}return m===1?String(k):(k===1?'':k)+'√'+m};
 /* 大問3（関数）追加分の共通部品：z3で始まる名前にそろえる */
 const z3P=v=>v<0?'('+toFr(v)+')':toFr(v);
 const z3C=(v,x)=>(Math.abs(v-1)<1e-12?'':Math.abs(v+1)<1e-12?'−':toFr(v)+(Number.isInteger(Math.round(v*1e9)/1e9)?'':' '))+x;
 const z3L=(c1,c0,x)=>{const a=Math.abs(c1)<1e-12?'':z3C(c1,x);const b=Math.abs(c0)<1e-12?'':(a?(c0>0?' + '+toFr(c0):' − '+toFr(-c0)):toFr(c0));return a+b||'0'};
 const z3A=(an,ad)=>ad===1?(an===1?'':an===-1?'−':toFr(an)):(an<0?'−':'')+Math.abs(an)+'/'+ad+' ';
 const z3Pt=(x,y)=>'('+toFr(x)+', '+toFr(y)+')';
 const z3Bis=(f,lo,hi)=>{let flo=f(lo);for(let i=0;i<200;i++){const mid=(lo+hi)/2,fm=f(mid);if(flo*fm<=0)hi=mid;else{lo=mid;flo=fm}}return (lo+hi)/2};
 const z3Area=(...P)=>{let s=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];s+=a[0]*b[1]-b[0]*a[1]}return Math.abs(s)/2};
 const z3Simp=(f,a,b)=>{const n=200,h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
 const z3Nice=w=>!/NG/.test(w)&&!/\/([5-9]|\d\d)/.test(w);
 /* 座標の図：graph2 と同じ描き方で、点の名前どうし・点と名前が重ならない位置を選ぶ。dashed は破線の線分 */
 function z3Graph(H,points,lines,edges,curves,opt){opt=opt||{};const vals=Object.values(points).concat(opt.extra||[]);vals.push([0,0]);const xs=vals.map(p=>p[0]),ys=vals.map(p=>p[1]);const dx=Math.max(...xs)-Math.min(...xs)||1,dy=Math.max(...ys)-Math.min(...ys)||1;
  const lx=Math.min(...xs)-.3*dx,hx=Math.max(...xs)+.3*dx,ly=Math.min(...ys)-.3*dy,hy=Math.max(...ys)+.3*dy;const sx=250/(hx-lx),sy=220/(hy-ly),at=p=>[175+(p[0]-(lx+hx)/2)*sx,150-(p[1]-(ly+hy)/2)*sy];let body='';const boxes=[];
  const fits=b=>b[0]>=2&&b[2]<=356&&b[1]>=2&&b[3]<=298&&!boxes.some(c=>b[0]<c[2]&&c[0]<b[2]&&b[1]<c[3]&&c[1]<b[3]);
  const put=(x,y,t,cands)=>{const w=8.5*t.length+1;for(const o of cands){const b=[x+o[0],y+o[1]-11,x+o[0]+w,y+o[1]+2];if(fits(b)){boxes.push(b);body+=H.text(x+o[0],y+o[1],t);return}}const o=cands[0];boxes.push([x+o[0],y+o[1]-11,x+o[0]+w,y+o[1]+2]);body+=H.text(x+o[0],y+o[1],t)};
  const P0=Object.values(points).map(at);P0.push(at([0,0]));P0.forEach(V=>boxes.push([V[0]-2.5,V[1]-2.5,V[0]+2.5,V[1]+2.5]));
  body+=H.line(at([lx,0]),at([hx,0]))+H.line(at([0,ly]),at([0,hy]));const X=at([hx,0]),Y=at([0,hy]);put(X[0],X[1],'x',[[4,5],[-4,16]]);put(Y[0],Y[1],'y',[[6,8],[-14,8]]);
  const O=at([0,0]);put(O[0],O[1],'O',(opt.offO?[opt.offO]:[]).concat([[-14,15],[4,15],[-14,-4]]));
  const lab=[];lines.forEach(([m,b,label])=>{const ps=[[lx,m*lx+b],[hx,m*hx+b],[(ly-b)/m,ly],[(hy-b)/m,hy]].filter(p=>p.every(Number.isFinite)&&p[0]>=lx-1e-7&&p[0]<=hx+1e-7&&p[1]>=ly-1e-7&&p[1]<=hy+1e-7).sort((a,b)=>a[0]-b[0]);if(ps.length>=2){body+=H.line(at(ps[0]),at(ps[ps.length-1]));if(label)lab.push([at(ps[ps.length-1]),label,m<0?[[5,-2],[-14,-6],[5,12]]:[[5,-6],[-14,-6],[5,10],[-16,10]]])}});
  (curves||[]).forEach(([a,label])=>{let prev=null,last=null;for(let i=0;i<=120;i++){const x=lx+(hx-lx)*i/120,y=a*x*x;if(y>hy+1e-9||y<ly-1e-9){prev=null;continue}const V=[x,y];if(prev)body+=H.line(at(prev),at(V));prev=V;last=V}if(last&&label)lab.push([at(last),label,[[6,4],[-14,4],[6,14],[-14,-6]]])});
  for(const [a,b] of edges)body+=H.line(at(points[a]),at(points[b]));
  for(const [a,b] of (opt.dashed||[]))body+=H.line(at(points[a]),at(points[b]),true);
  const C8=[[6,-6],[6,14],[-14,-6],[-14,14],[-4,-10],[-4,19],[8,4],[-16,4]];
  for(const [name,P] of Object.entries(points)){const V=at(P);body+='<circle cx="'+V[0]+'" cy="'+V[1]+'" r="1.5" fill="#111"/>';if(name==='O')continue;const pref=(opt.off&&opt.off[name])?[opt.off[name]].concat(C8):C8;put(V[0],V[1],name,pref)}
  lab.forEach(([V,t,c])=>put(V[0],V[1],t,c.concat(C8)));
  return H.svg(body,opt.caption||'本文と同じ条件から描いた図。直線は点の先まで続く。').replace('0 0 360 210','0 0 360 300');}
 /* 独立検算：本文の数値から数値計算（二分法・数値積分・数え上げ）で答えを出しなおす */
 SOLVE['xt-fn-parabola-parallelogram']=m=>{const a=m.a[0]/m.a[1],f=x=>a*x*x,A=[-m.p,f(-m.p)];
  if(m.task<2){const B=[m.q,f(m.q)];if(m.task===0){const k=B[1]/B[0];return lineStr(k,A[1]-k*A[0])}return z3Pt(A[0]+B[0],A[1]+B[1])}
  const g=t=>A[0]*t+A[1]*f(t);const t=z3Bis(g,1e-6,200);return z3Pt(A[0]+t,A[1]+f(t))};
 SOLVE['xt-fn-rotation-cone']=m=>{const {a,b}=m,y=x=>b*(1-x/a);
  if(m.task===0){const v=z3Simp(x=>y(x)**2,0,a);return toFr(v)+'π cm³'}
  if(m.task===1){const xr=t=>a*(1-t/b);const v=z3Simp(t=>a*a-xr(t)**2,0,b);return toFr(v)+'π cm³'}
  const k=(m.r[0]/m.r[1])**2,V0=z3Simp(x=>y(x)**2,0,a);
  const vol=h=>{const xp=a*(1-h/b);return z3Simp(x=>(h/xp*x)**2,0,xp)+z3Simp(x=>Math.min(y(x),h)**2,xp,a)};
  const h=z3Bis(h=>vol(h)-k*V0,1e-9,b-1e-9);return z3Pt(a*(1-h/b),h)};
 SOLVE['xt-fn-parabola-rate']=m=>{const yA=m.yA,a=yA/(m.p*m.p),f=x=>a*x*x;
  if(m.task===0)return toFr(a);
  if(m.task===1){if(m.kind==='rate')return toFr((f(m.u)-f(m.s))/(m.u-m.s));let lo=Infinity,hi=-Infinity;for(let i=0;i<=24000;i++){const v=f(m.s+(m.u-m.s)*i/24000);lo=Math.min(lo,v);hi=Math.max(hi,v)}const sn=v=>toFr(Math.round(v*400)/400);return sn(lo)+' ≦ y ≦ '+sn(hi)}
  const sl=t=>(f(t)-yA)/(t+m.p)-m.m;const t=z3Bis(sl,1e-7,300);return z3Pt(t,f(t))};
 SOLVE['xt-fn-segment-slope-range']=m=>{const [x1,y1]=m.A,[x2,y2]=m.B,c=m.c;const sl=(x,y)=>(y-c)/x;
  if(m.task===0)return toFr(sl(x1,y1));
  if(m.task===1){let lo=Infinity,hi=-Infinity;for(let i=0;i<=6000;i++){const s=i/6000,v=sl(x1+(x2-x1)*s,y1+(y2-y1)*s);lo=Math.min(lo,v);hi=Math.max(hi,v)}const sn=v=>toFr(Math.round(v*720)/720);return sn(lo)+' ≦ a ≦ '+sn(hi)}
  const d2=(P,Q)=>Math.hypot(P[0]-Q[0],P[1]-Q[1]);const s=z3Bis(s=>{const P=[x1+(x2-x1)*s,y1+(y2-y1)*s];return d2(m.A,P)*m.nn-d2(P,m.B)*m.mm},0,1);return toFr(sl(x1+(x2-x1)*s,y1+(y2-y1)*s))};
 SOLVE['xt-fn-square-two-lines']=m=>{const k1=m.k1[0]/m.k1[1],k2=m.k2[0]/m.k2[1],L1=x=>k1*(x+m.u),L2=x=>k2*(m.v-x);
  const xA=z3Bis(x=>L1(x)-L2(x),-m.u,m.v);if(m.task===0)return z3Pt(xA,L1(xA));
  const rect=s=>{const h=L1(s),xr=z3Bis(x=>L2(x)-h,-m.u-1,m.v);return [xr-s,h]};
  if(m.task===1){const [w,h]=rect(m.s);return toFr(w*h)+' cm²'}
  const s=z3Bis(s=>{const [w,h]=rect(s);return w-h},-m.u+1e-9,xA-1e-9);return toFr(s)};
 SOLVE['xt-fn-parabola-lattice']=m=>{const a=m.a[0]/m.a[1],f=x=>a*x*x,{p,q}=m,k=(f(q)-f(-p))/(q+p),b=f(q)-k*q,g=x=>k*x+b,E=1e-9;let c=0;
  if(m.task===0){for(let x=-p;x<=q;x++){const y=f(x);if(Math.abs(y-Math.round(y))<E)c++}return c+'個'}
  const top=Math.ceil(Math.max(f(-p),f(q)))+1;for(let x=-p;x<=q;x++)for(let y=0;y<=top;y++){if(m.task===1?(y>=f(x)-E&&y<=g(x)+E):(y>f(x)+E&&y<g(x)-E))c++}return c+'個'};
 SOLVE['xt-fn-line-translate']=m=>{const k=m.k[0]/m.k[1],c=m.c,ix=e=>e/k;
  if(m.task===0)return lineStr(-k,m.ys+k*m.s);
  const quad=e=>z3Area([ix(c),0],[0,c],[0,e],[ix(e),0]);if(m.task===1)return toFr(quad(m.e))+' cm²';
  const S0=z3Area([0,0],[ix(c),0],[0,c]);const e=z3Bis(e=>quad(e)-m.K*S0,c,50*c);return lineStr(-k,e)};
 SOLVE['xt-fn-line-equal-area']=m=>{const k=m.k[0]/m.k[1],h=m.h[0]/m.h[1],d=m.d,L=x=>-h*x+d;const xB=z3Bis(L,0,100),xA=z3Bis(x=>k*x-L(x),0,xB),A=[xA,k*xA],B=[xB,0],O=[0,0],S=z3Area(O,A,B);
  if(m.task===0)return lineStr(k,-k*xB);
  if(m.task===1){const y=z3Bis(y=>z3Area(O,A,[0,y])-S,1e-9,1000);return z3Pt(0,y)}
  const x=z3Bis(x=>z3Area(O,A,[x,L(x)])-S,xA-500,xA-1e-9);return z3Pt(x,L(x))};
 SOLVE['xt-fn-moving-time']=m=>{const k1=m.k1[0]/m.k1[1],k2=m.k2[0]/m.k2[1],L1=x=>k1*(x+m.u),L2=x=>k2*(m.v-x);const xA=z3Bis(x=>L1(x)-L2(x),-m.u,m.v),H=L1(xA),A=[xA,H];
  const QR=t=>[z3Bis(x=>L1(x)-t,-m.u-1,xA),z3Bis(x=>L2(x)-t,xA,m.v+1)];
  if(m.task===0){const [q,r]=QR(m.s);return toFr(r-q)+' cm'}
  if(m.task===1){const t=z3Bis(t=>{const [q,r]=QR(t);return r-q-m.L},0,H);return toFr(t)+'秒後'}
  const K=m.K[0]/m.K[1];const t=z3Bis(t=>{const [q,r]=QR(t);return z3Area(A,[q,t],[r,t])-K*z3Area([q,t],[-m.u,0],[m.v,0],[r,t])},1e-9,H-1e-9);return toFr(t)+'秒後'};
 /* 大問3・大問5 追加分（2回目）の共通部品：g6で始まる名前にそろえる */
 const g6Co=v=>v===1?'':String(v);
 /* 多項式の表示：[[係数,'x²'],[係数,'x'],[係数,'']] の順。0の項は書かない */
 const g6Poly=T=>{let s='';for(const [c,v] of T){if(Math.abs(c)<1e-12)continue;const body=v?z3C(Math.abs(c),v).trim():toFr(Math.abs(c));if(!s)s=(c<0?'−':'')+body;else s+=(c<0?' − ':' + ')+body}return s||'0'};
 const g6Fac=(v,r)=>'('+v+(r<0?' + '+toFr(-r):' − '+toFr(r))+')';
 /* 円柱と、底面に垂直な平面の切り口（長方形ABCD）の見取図 */
 function g6CylFig(H,r,h){const sx=Math.min(120/r,190/(h+.7*r)),rx=r*sx,ry=rx*.32,Ox=180,Oy=40+h*sx+ry+20,Ty=Oy-h*sx;
  const pt=(deg,y)=>[Ox+rx*Math.cos(deg*Math.PI/180),y+ry*Math.sin(deg*Math.PI/180)];const A=pt(135,Oy),B=pt(45,Oy),D=pt(135,Ty),C=pt(45,Ty),O=[Ox,Oy];
  let body='<ellipse cx="'+Ox+'" cy="'+Ty+'" rx="'+rx+'" ry="'+ry+'"/>'+'<path d="M'+(Ox-rx)+' '+Oy+' A'+rx+' '+ry+' 0 0 0 '+(Ox+rx)+' '+Oy+'"/>'+'<path d="M'+(Ox-rx)+' '+Oy+' A'+rx+' '+ry+' 0 0 1 '+(Ox+rx)+' '+Oy+'" stroke-dasharray="5 4"/>';
  body+=H.line([Ox-rx,Oy],[Ox-rx,Ty])+H.line([Ox+rx,Oy],[Ox+rx,Ty]);
  body+=H.line(A,D)+H.line(B,C)+H.line(D,C)+H.line(A,B,true)+H.line(O,A,true)+H.line(O,B,true);
  const lab=(p,t,dx,dy)=>body+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.5" fill="#111"/>'+H.text(p[0]+dx,p[1]+dy,t);
  lab(O,'O',-4,-5);lab(A,'A',-14,15);lab(B,'B',5,15);lab(D,'D',2,-5);lab(C,'C',-11,-5);
  return H.svg(body,'本文と同じ寸法の比で描いた円柱と、底面に垂直な平面の切り口の見取図。').replace('0 0 360 210','0 0 360 '+Math.ceil(Oy+ry+30));}
 /* 独立検算：大問3は本文の数値から数値計算（二分法・数え上げ）、大問5は図形の式で答えを出しなおす */
 Object.assign(SOLVE,{
  'xt-fn-parabola-equidistant':m=>{const a=m.a[0]/m.a[1],f=x=>a*x*x,A=[-m.p,f(-m.p)],B=[m.q,f(m.q)];
   if(m.task===0){const k=(B[1]-A[1])/(B[0]-A[0]);return lineStr(k,A[1]-k*A[0])}
   const d2=(P,Q)=>(P[0]-Q[0])**2+(P[1]-Q[1])**2;const t=z3Bis(t=>d2([0,t],A)-d2([0,t],B),-1000,1000);
   return m.task===1?z3Pt(0,t):toFr(z3Area([0,t],A,B))+' cm²'},
  'xt-fn-parabola-hseg-line':m=>{const a=m.a[0]/m.a[1],f=x=>a*x*x,A=[-m.p,f(-m.p)],B=[m.q,f(m.q)],k=(B[1]-A[1])/(B[0]-A[0]),c=A[1]-k*A[0];
   if(m.task===0)return lineStr(k,c);const xq=t=>(f(t)-c)/k;if(m.task===1)return z3Pt(xq(m.s),f(m.s));
   const sol=[];const g=t=>t-xq(t)-m.L;for(let i=0;i<2000;i++){const u=m.q*i/2000,v=m.q*(i+1)/2000;if(i>0&&g(u)===0)sol.push(u);else if(g(u)*g(v)<0)sol.push(z3Bis(g,u,v))}
   return sol.length===1?toFr(sol[0]):'NG'},
  'xt-fn-line-min-path':m=>{const k=m.k[0]/m.k[1],L=x=>-k*x+m.b,xB=m.b/k,A=[m.s,L(m.s)],B=[xB,0];
   if(m.task===0){const v=[L(m.u1),L(m.u2)];return toFr(Math.min(...v))+' ≦ y ≦ '+toFr(Math.max(...v))}
   const dg=t=>(t-A[1])/Math.hypot(A[0],t-A[1])+t/Math.hypot(B[0],t);const t=z3Bis(dg,-1000,1000);
   return m.task===1?z3Pt(0,t):toFr(z3Area(A,B,[0,t]))+' cm²'},
  'xt-fn-parabola-updown':m=>{const a=m.a[0]/m.a[1],b=m.b[0]/m.b[1],f=x=>a*x*x,g=x=>-b*x*x,A=[-m.p,f(-m.p)],B=[m.q,g(m.q)];
   if(m.task===0){let lo=Infinity,hi=-Infinity;for(let i=0;i<=24000;i++){const v=g(m.s+(m.u-m.s)*i/24000);lo=Math.min(lo,v);hi=Math.max(hi,v)}const sn=v=>toFr(Math.round(v*400)/400);return sn(lo)+' ≦ y ≦ '+sn(hi)}
   const k=(B[1]-A[1])/(B[0]-A[0]),c=A[1]-k*A[0];if(m.task===1)return lineStr(k,c);
   const e=x=>g(x)-(k*x+c),R=[];for(let i=0;i<40000;i++){const u=-200+i*.01,v=u+.01;if(e(u)*e(v)<0)R.push(z3Bis(e,u,v))}const o=R.filter(x=>Math.abs(x-m.q)>1e-6);
   return o.length===1?z3Pt(o[0],g(o[0])):'NG'},
  'xt-fn-parabola-quad-to-tri':m=>{const a=m.a[0]/m.a[1],f=x=>a*x*x,A=[-m.p,f(-m.p)],B=[m.q,f(m.q)],Hh=[m.q,0],O=[0,0];
   if(m.task===0){let lo=Infinity,hi=-Infinity;for(let i=0;i<=24000;i++){const v=f(-m.p+(m.q+m.p)*i/24000);lo=Math.min(lo,v);hi=Math.max(hi,v)}const sn=v=>toFr(Math.round(v*400)/400);return sn(lo)+' ≦ y ≦ '+sn(hi)}
   const S=z3Area(A,O,Hh,B);if(m.task===1)return toFr(S)+' cm²';const x=z3Bis(x=>z3Area([x,0],Hh,B)-S,-1000,0);return z3Pt(x,0)},
  'xt-sp-cube-hexagon-cut':m=>{const {a}=m;if(a%2)return 'NG';const S=xsR(27*a**4,16);return m.task===0?S+' cm²':'('+(3*a*a)+' + '+S+') cm²'},
  'xt-sp-prism-mid-trapezoid':m=>{const {a,h}=m;if(a%4||h<=0)return 'NG';const N=16*h*h+3*a*a;return m.task===0?xsR(9*a*a*N,256)+' cm²':xsR(147*a**4*h*h,2304)+' cm³'},
  'xt-sp-pyramid-surface':m=>{const {a,l}=m,s2=l*l-a*a/4;if(a%2||l*l-a*a/2<=0)return 'NG';if(m.task===0){const r=Math.sqrt(s2);return Number.isInteger(r)?(a*a+2*a*r)+' cm²':'('+(a*a)+' + '+xsR(4*a*a*s2)+') cm²'}return xsR(l*l+4*a*a,4)+' cm'},
  'xt-sp-box-pyramid':m=>{const {a,c,l}=m,h=Math.sqrt(l*l-a*a/2);if(a%2||!Number.isInteger(h)||h<=0)return 'NG';return m.task===0?toFr(a*a*c+a*a*h/3)+' cm³':xsR(a*a+2*(c+h)**2,2)+' cm'},
  'xt-sp-cylinder-chord-cut':m=>{const {r,h,kind}=m;if(r%2)return 'NG';if(m.task===0)return kind===0?xsR(2*r*r*h*h)+' cm²':xsR(2*r*r+h*h)+' cm';const k=r*r*h/4;return '('+xsPi(k)+' − '+(2*k)+') cm³'}});
 /* 大問1（3回目）：問7の関数・問8の角度・問9の作図の検算 */
 /* 点nの名前を、xqFig と同じ縮尺で、線分と点の印からいちばんはなれる向きに置く */
 const xqFree=(P,n,segs)=>{const gp=s=>typeof s==='string'?P[s]:s,all=Object.values(P).concat(segs.flatMap(s=>[gp(s[0]),gp(s[1])])),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),lx=Math.min(...xs),hx=Math.max(...xs),ly=Math.min(...ys),hy=Math.max(...ys),sc=Math.min(280/(hx-lx||1),180/(hy-ly||1)),cx=(lx+hx)/2,cy=(ly+hy)/2,at=p=>[180+(p[0]-cx)*sc,125-(p[1]-cy)*sc];
  const V=at(P[n]),w=8.5*[...n].length,S=segs.map(s=>[at(gp(s[0])),at(gp(s[1]))]),D=Object.keys(P).filter(k=>k!==n).map(k=>at(P[k]));let best=[1,0],bv=-1;
  for(let i=0;i<16;i++){const u=[Math.cos(i*Math.PI/8),Math.sin(i*Math.PI/8)],tx=V[0]+u[0]*14-4*[...n].length,ty=V[1]-u[1]*14+5,b=[tx,ty-10,tx+w,ty+1],bd=q=>Math.hypot(Math.max(b[0]-q[0],0,q[0]-b[2]),Math.max(b[1]-q[1],0,q[1]-b[3]));let v=Math.min(...D.map(bd));
   for(const [a,c] of S)for(let k=0;k<=30;k++)v=Math.min(v,bd([a[0]+(c[0]-a[0])*k/30,a[1]+(c[1]-a[1])*k/30]));if(v>bv+1e-9){bv=v;best=u}}return best};
 Object.assign(SOLVE,{
  'xt-q7-inverse-lattice':m=>{let c=0;const L=Math.abs(m.k);if(m.task&&m.k%m.p)return 'NG';for(let x=-L;x<=L;x++){if(!x||(m.task&&x<0))continue;if(m.k%x===0)c++}return c+'個'},
  'xt-q7-quad-speed':m=>{const a=m.task?m.Y/(m.t*m.t):m.a[0]/m.a[1],f=x=>a*x*x,v=(f(m.q)-f(m.p))/(m.q-m.p);return Number.isInteger(Math.round(v*1e9)/1e9)?'毎秒'+Math.round(v)+'m':'NG'},
  'xt-q7-linear-eq':m=>{let k,P;if(m.task===0){k=(m.Q[1]-m.P[1])/(m.Q[0]-m.P[0]);P=m.P}else{k=m.k;P=[m.s,m.y1]}return lineStr(k,P[1]-k*P[0])},
  'xt-q7-quad-choice':m=>{const a=m.a[0]/m.a[1],e=1e-9;const tr=m.st.map(s=>{if(s.kd==='pt')return Math.abs(a*s.p*s.p-s.y)<e;if(s.kd==='inc')return (a>0)===s.up;if(s.kd==='min')return (a>0)===s.lo;if(s.kd==='sym')return false;
    if(s.kd==='rng'){let lo=Infinity,hi=-Infinity;for(let i=0;i<=4000;i++){const x=s.u+(s.v-s.u)*i/4000,y=a*x*x;lo=Math.min(lo,y);hi=Math.max(hi,y)}return Math.abs(lo-s.lo)<1e-6&&Math.abs(hi-s.hi)<1e-6}
    return Math.abs((a*s.q*s.q-a*s.p*s.p)/(s.q-s.p)-s.r)<e});return tr.filter(Boolean).length===1?'アイウエ'[tr.indexOf(true)]:'NG'},
  'xt-ang-set-squares':m=>{const P=m.pts;if(Math.abs(XQ.ang(P.C,P.A,P.B)-90)>1e-9||Math.abs(XQ.ang(P.A,P.C,P.B)-m.al)>1e-9||Math.abs(XQ.ang(P.C,P.D,P.E)-90)>1e-9||Math.abs(XQ.dd(P.C,P.D)-XQ.dd(P.C,P.E))>1e-9||Math.abs(XQ.ang(P.C,P.A,P.D)-m.th)>1e-9)return 'NG';
   const F=XQ.meet(P.A,P.B,P.D,P.E);if(XQ.dd(F,P.F)>1e-9||!xqOnSeg(F,P.A,P.B)||!xqOnSeg(F,P.D,P.E))return 'NG';return XQ.dg(XQ.ang(F,m.task?P.B:P.A,P.D))},
  'xt-ang-right-midpoint':m=>{const P=m.pts;if(Math.abs(XQ.ang(P.B,P.A,P.C)-90)>1e-9||XQ.dd(P.M,[(P.A[0]+P.C[0])/2,(P.A[1]+P.C[1])/2])>1e-9||Math.abs(XQ.ang(P.A,P.B,P.C)-m.p)>1e-9)return 'NG';
   if(!m.task)return XQ.dg(XQ.ang(P.M,P.B,P.C));if(Math.abs(XQ.ang(P.D,P.A,P.C)-90)>1e-9||Math.abs(XQ.ang(P.A,P.C,P.D)-m.q)>1e-9||XQ.side(P.B,P.A,P.C)===XQ.side(P.D,P.A,P.C))return 'NG';return XQ.dg(XQ.ang(P.B,P.M,P.D))},
  'xt-cons-right-angle-point':m=>{const P=m.pts,p=m.ans;return Math.abs(XQ.ang(p,P.A,P.B)-90)<1e-7&&xqOnSeg(p,P.C,P.D)?XQ.ok:'NG'},
  'xt-cons-tangent-through-point':m=>{const P=m.pts,p=m.ans,[L0,L1]=m.l;const perp=(p[0]-P.A[0])*(L1[0]-L0[0])+(p[1]-P.A[1])*(L1[1]-L0[1]);return XQ.dl(P.A,L0,L1)<1e-9&&Math.abs(perp)<1e-9&&Math.abs(XQ.dd(p,P.A)-XQ.dd(p,P.B))<1e-9&&XQ.dd(p,P.A)>1e-6?XQ.ok:'NG'},
  'xt-cons-inscribed-angle-point':m=>{const P=m.pts,p=m.ans,[L0,L1]=m.l;return XQ.dl(p,L0,L1)<1e-9&&XQ.dl(P.A,L0,L1)<1e-9&&XQ.dd(p,P.A)>1e-6&&Math.abs(XQ.ang(p,P.A,P.B)-XQ.ang(P.C,P.A,P.B))<1e-7&&XQ.side(p,P.A,P.B)===XQ.side(P.C,P.A,P.B)?XQ.ok:'NG'}});
 /* 大問3（3回目）：長方形の辺上を動く点。点の位置を道のりから決め、三角形の面積は座標から求めなおす */
 Object.assign(SOLVE,{
  'xt-fn-rect-moving-area':m=>{const {a,b}=m,P=t=>t<=a?[t,0]:[a,t-a],S=t=>z3Area([0,0],P(t),[a,b]);if(m.task===0)return toFr(S(m.s))+' cm²';
   if(m.task===1){const u=a+b/4,v=a+3*b/4,c1=(S(v)-S(u))/(v-u),c0=S(u)-c1*u;return 'S = '+z3L(c1,c0,'t')}
   const r=[];const N=4000;for(let i=0;i<N;i++){const lo=(a+b)*i/N,hi=(a+b)*(i+1)/N;if((S(lo)-m.K)*(S(hi)-m.K)<=0&&Math.abs(S(hi)-m.K)>1e-12){const x=z3Bis(t=>S(t)-m.K,lo,hi);if(!r.some(y=>Math.abs(y-x)<1e-6))r.push(x)}}
   return r.length===2?r.map(x=>toFr(x)+'秒後').join('、'):'NG'}});
 const BIG=[
  {id:'xt-sp-cube-hexagon-cut',label:'立方体・正六角形の切り口と表面積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'切り口の6つの辺は、合同な直角二等辺三角形の斜辺なので長さが等しい。向かい合う頂点を結ぶ3本の対角線は立方体の中心で交わり、長さが辺の2倍なので、六角形は6つの合同な正三角形に分けられる。切ってできる立体の表面は、立方体の面を切り分けた部分と切り口でできている。',year:2023,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   const a=[2,4,6,8,10,12][H.R(0,5)],m={task,a};const want=SOLVE['xt-sp-cube-hexagon-cut'](m);if(want.includes('NG'))return null;
   const base='右の図に示した立体ABCD－EFGHは、1辺の長さが '+a+' cm の立方体である。辺AE、EF、FG、GC、CD、DAの中点をそれぞれP、Q、R、S、T、Uとすると、6点P、Q、R、S、T、Uは1つの平面上にある。この平面で立方体を切る。';
   const prompt=['切り口の六角形PQRSTUの面積は何cm²か。','立方体を切ってできる2つの立体のうち、頂点Bをふくむ方の立体の表面積は何cm²か。'][task];
   const h=a/2,S6=xsR(27*a**4,16),sd=g6Co(h)+'√2';
   const hex='△PEQは PE = EQ = '+h+' cm の直角二等辺三角形なので、PQ = '+sd+' cm。同じように、六角形PQRSTUの6つの辺はどれも '+sd+' cm である。また、PS、QT、RUは、それぞれ長方形AEGC、EFCD、AFGDの向かい合う辺の中点を結ぶ線分なので、長さはどれも面の対角線と等しく '+a+'√2 cm で、3本とも立方体の中心Oを通り、Oで2等分される。よって OP = OQ = OR = OS = OT = OU = '+sd+' cm となり、六角形PQRSTUは、1辺が '+sd+' cm の6つの正三角形に分けられる。1辺が '+sd+' cm の正三角形の高さは '+sd+' × √3/2 = '+xsR(6*h*h,4)+' cm なので、面積は 1/2 × '+sd+' × '+xsR(6*h*h,4)+' = '+xsR(3*h**4,4)+' (cm²)。六角形PQRSTUの面積は '+xsR(3*h**4,4)+' × 6 = '+S6+' (cm²)';
   const ex=task===0?hex+'。答え '+want
    :hex+'。頂点Bをふくむ方の立体の表面のうち、立方体の面の部分を調べる。面ABCD、ABFE、BCGFの部分は、1辺 '+a+' cm の正方形から、直角をはさむ2辺が '+h+' cm の直角二等辺三角形（△TDU、△PEQ、△RGS）を除いた形で、面積はそれぞれ '+a+'² − 1/2 × '+h+' × '+h+' = '+toFr(7*a*a/8)+' (cm²)。面CDHG、AEHD、EFGHの部分は、△SCT、△UAP、△QFRで、面積はそれぞれ 1/2 × '+h+' × '+h+' = '+toFr(h*h/2)+' (cm²)。立方体の面の部分の合計は '+toFr(7*a*a/8)+' × 3 + '+toFr(h*h/2)+' × 3 = '+(3*a*a)+' (cm²)。これに切り口の六角形を加えて、表面積は '+(3*a*a)+' + '+S6+' (cm²)。答え '+want;
   const md=(u,v)=>V[u].map((x,i)=>(x+V[v][i])/2),V=xsBox(a,a,a);Object.assign(V,{P:md('A','E'),Q:md('E','F'),R:md('F','G'),S:md('G','C'),T:md('C','D'),U:md('D','A')});
   return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsBoxF],[['P','Q'],['Q','R'],['R','S'],['S','T'],['T','U'],['U','P']],{dots:['P','Q','R','S','T','U'],cap:'本文と同じ寸法の比で描いた立方体の見取図。'}),explanationHtml:ex};}},
  {id:'xt-sp-prism-mid-trapezoid',label:'正三角柱・台形の切り口と体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'中点連結定理で切り口の上の辺の長さを求め、平行な2つの面を1つの平面で切ると切り口の線が平行になることから台形とわかる。台形の高さは三平方の定理を2回使って求める。体積は、3本の直線を延長して交わる点を頂点とする三角すいから、相似な小さい三角すいを取り除いて求める。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<200;tries++){const a=[4,8,12][H.R(0,2)],h=H.R(1,12),N=16*h*h+3*a*a;if(3*h<a||xsSq(N)>23)continue;const m={task,a,h};const want=SOLVE['xt-sp-prism-mid-trapezoid'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体ABC－DEFは、底面が1辺 '+a+' cm の正三角形で、高さが '+h+' cm の正三角柱である。辺AB、ACの中点をそれぞれM、Nとし、4点M、E、F、Nを通る平面で正三角柱を切る。';
    const prompt=['切り口の四角形MEFNの面積は何cm²か。','正三角柱を切ってできる2つの立体のうち、頂点Dをふくむ方の立体の体積は何cm³か。'][task];
    const v=want.replace(/ cm.$/,''),ME2=h*h+a*a/4;let ex;
    if(task===0)ex='点M、Nは辺AB、ACの中点なので、中点連結定理より MN ∥ BC、MN = '+(a/2)+' cm。BC ∥ EF より MN ∥ EF なので、四角形MEFNは台形である。点Mから面DEFに垂線MIをひくと、点Iは辺DEの中点で、MI = '+h+' cm、IE = '+(a/2)+' cm。ME² = MI² + IE² = '+h+'² + '+(a/2)+'² = '+ME2+'。同じように NF² = '+ME2+' なので、台形MEFNは ME = NF の台形である。点Mから辺EFに垂線MKをひくと、EK = ('+a+' − '+(a/2)+') × 1/2 = '+(a/4)+' (cm)。MK² = ME² − EK² = '+ME2+' − '+(a/4)+'² = '+toFr(N/16)+'、MK ＞ 0 より MK = '+xsR(N,16)+' cm。面積は 1/2 × ('+(a/2)+' + '+a+') × '+xsR(N,16)+' = '+v+' (cm²)。答え '+want;
    else ex='直線EM、FN、DAを延長すると1点で交わる。この点をOとする。面ABC ∥ 面DEF なので AM ∥ DE で、AM : DE = 1 : 2。△OAM ∽ △ODE より OA : OD = 1 : 2 なので、OA = AD = '+h+' cm、OD = '+(2*h)+' cm。1辺 '+a+' cm の正三角形の高さは '+xsR(3*a*a,4)+' cm なので、△DEF = 1/2 × '+a+' × '+xsR(3*a*a,4)+' = '+xsR(3*a**4,16)+' (cm²)。△AMNは1辺 '+(a/2)+' cm の正三角形で、△DEFと相似で相似比が 1 : 2 なので、面積は △DEFの 1/4 の '+xsR(3*a**4,256)+' cm²。頂点Dをふくむ方の立体は、三角すいO－DEFから三角すいO－AMNを取り除いた立体なので、体積は 1/3 × '+xsR(3*a**4,16)+' × '+(2*h)+' − 1/3 × '+xsR(3*a**4,256)+' × '+h+' = '+xsR(3*a**4*h*h,36)+' − '+xsR(3*a**4*h*h,2304)+' = '+v+' (cm³)。答え '+want;
    const sq=a*Math.sqrt(3)/2,V={A:[a/2,-sq,h],B:[0,0,h],C:[a,0,h],D:[a/2,-sq,0],E:[0,0,0],F:[a,0,0]};V.M=V.A.map((x,i)=>(x+V.B[i])/2);V.N=V.A.map((x,i)=>(x+V.C[i])/2);
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[[['A','B','C'],['D','E','F'],['A','B','E','D'],['B','C','F','E'],['C','A','D','F']]],[['M','N'],['M','E'],['N','F']],{dots:['M','N'],cap:'本文と同じ寸法の比で描いた正三角柱の見取図。'}),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-pyramid-surface',label:'正四角すい・表面積と線分の長さ',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'側面の二等辺三角形は、頂点と底辺の中点を結んで高さを三平方の定理で求める。空間の線分の長さは、端の点から底面に垂線をひき、中点連結定理で垂線の長さを、底面の対角線上の長さとあわせて三平方の定理で求める。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<300;tries++){const a=[2,4,6,8,10,12][H.R(0,5)],l=H.R(2,15),s2=l*l-a*a/4,h2=l*l-a*a/2;if(h2<a*a/8||xsSq(s2)>7)continue;const m={task,a,l};const want=SOLVE['xt-sp-pyramid-surface'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体O－ABCDは、底面ABCDが1辺 '+a+' cm の正方形で、OA = OB = OC = OD = '+l+' cm の正四角すいである。辺OAの中点をMとし、点Mと頂点Cを結ぶ。';
    const prompt=['正四角すいO－ABCDの表面積は何cm²か。','線分MCの長さは何cmか。'][task];
    let ex;
    if(task===0){const ON=xsR(s2),one=xsR(a*a*s2,4),all=xsR(4*a*a*s2);ex='側面の△OABは OA = OB の二等辺三角形なので、辺ABの中点をNとすると ON ⊥ AB、AN = '+(a/2)+' cm。ON² = OA² − AN² = '+l+'² − '+(a/2)+'² = '+s2+'、ON ＞ 0 より ON = '+ON+' cm。側面1つの面積は 1/2 × '+a+' × '+ON+' = '+one+' (cm²) で、4つの側面は合同なので、側面積は '+one+' × 4 = '+all+' (cm²)。底面積は '+a+'² = '+(a*a)+' (cm²) なので、表面積は '+(a*a)+' + '+all+(/√/.test(all)?'':' = '+(a*a+2*a*Math.sqrt(s2)))+' (cm²)。答え '+want}
    else ex='底面の対角線ACとBDの交点をHとすると、OHは底面に垂直で、AC = '+a+'√2 cm、AH = '+xsR(2*a*a,4)+' cm。OH² = OA² − AH² = '+l+'² − '+toFr(a*a/2)+' = '+h2+'。点Mから底面に垂線MKをひくと、点Mは辺OAの中点なので、点Kは線分AHの中点で、中点連結定理より MK = 1/2 OH、MK² = '+h2+' × 1/4 = '+toFr(h2/4)+'。また AK = 1/2 AH なので、KC = AC − AK = '+a+'√2 − '+xsR(2*a*a,16)+' = '+xsR(18*a*a,16)+' (cm)、KC² = '+toFr(9*a*a/8)+'。△MKCは ∠MKC = 90° の直角三角形なので、MC² = MK² + KC² = '+toFr(h2/4)+' + '+toFr(9*a*a/8)+' = '+toFr(l*l/4+a*a)+'、MC ＞ 0 より MC = '+want.replace(/ cm$/,'')+' cm。答え '+want;
    const hh=Math.sqrt(h2),V={A:[0,0,0],B:[a,0,0],C:[a,a,0],D:[0,a,0],O:[a/2,a/2,hh]};V.M=V.O.map((x,i)=>(x+V.A[i])/2);
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsPyrF],[['M','C']],{dots:['M'],cap:'本文と同じ寸法の比で描いた正四角すいの見取図。'}),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-box-pyramid',label:'直方体と正四角すいを重ねた立体',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'正四角すいの高さは、頂点・底面の対角線の交点・底面の頂点でできる直角三角形で三平方の定理を使う。正四角すいの頂点から下の面にひいた垂線は、下の面の対角線の交点を通るので、線分の長さはその垂線と下の面の対角線の半分を2辺とする直角三角形で求める。',year:2023,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<300;tries++){const a=[2,4,6,8,10,12][H.R(0,5)],l=H.R(2,20),c=H.R(1,12),h2=l*l-a*a/2,hh=Math.round(Math.sqrt(Math.max(h2,0)));if(h2<=0||hh*hh!==h2)continue;const m={task,a,c,l};const want=SOLVE['xt-sp-box-pyramid'](m);if(want.includes('NG')||!z3Nice(want))continue;
    const base='右の図に示した立体は、底面が1辺 '+a+' cm の正方形で、高さが '+c+' cm の直方体ABCD－EFGHの面ABCDに、正四角すいO－ABCDの底面を重ねてできた立体で、OA = OB = OC = OD = '+l+' cm である。';
    const prompt=['この立体の体積は何cm³か。','頂点Oと頂点Gを結んだ線分OGの長さは何cmか。'][task];
    const sI='正方形ABCDの対角線の交点をIとすると、OIは面ABCDに垂直で、AI = '+xsR(2*a*a,4)+' cm。OI² = OA² − AI² = '+l+'² − '+toFr(a*a/2)+' = '+h2+'、OI ＞ 0 より OI = '+hh+' cm。';
    const ex=task===0?sI+'正四角すいO－ABCDの体積は 1/3 × '+a+'² × '+hh+' = '+toFr(a*a*hh/3)+' (cm³)、直方体の体積は '+a+' × '+a+' × '+c+' = '+(a*a*c)+' (cm³)。この立体の体積は '+toFr(a*a*hh/3)+' + '+(a*a*c)+' = '+toFr(a*a*hh/3+a*a*c)+' (cm³)。答え '+want
     :sI+'正方形EFGHの対角線の交点をJとすると、IJは面EFGHに垂直で IJ = '+c+' cm なので、3点O、I、Jは1つの直線上にあり、OJ = '+hh+' + '+c+' = '+(hh+c)+' (cm)。JG = '+xsR(2*a*a,4)+' cm。△OJGは ∠OJG = 90° の直角三角形なので、OG² = OJ² + JG² = '+(hh+c)+'² + '+toFr(a*a/2)+' = '+toFr((hh+c)**2+a*a/2)+'、OG ＞ 0 より OG = '+want.replace(/ cm$/,'')+' cm。答え '+want;
    const V=Object.assign(xsBox(a,a,c),{O:[a/2,a/2,c+hh]});
    const F=[['E','F','G','H'],['A','B','F','E'],['B','C','G','F'],['C','D','H','G'],['D','A','E','H'],['O','A','B'],['O','B','C'],['O','C','D'],['O','D','A']];
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[F],task===1?[['O','G']]:[],{cap:'本文と同じ寸法の比で描いた立体の見取図。'}),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-cylinder-chord-cut',label:'円柱・長方形の切り口と体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'中心角が90°の2つの半径と弦でできる三角形は直角二等辺三角形なので、弦の長さは半径の√2倍。底面に垂直な平面で切ると切り口は長方形になる。小さい方の立体は、おうぎ形から三角形を除いた図形を底面とする柱体なので、（底面積）×（高さ）で体積を求める。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   const r=[2,4,6,8][H.R(0,3)],h=H.R(2,Math.min(12,Math.floor(2.5*r))),kind=H.R(0,1),m={task,r,h,kind};const want=SOLVE['xt-sp-cylinder-chord-cut'](m);if(want.includes('NG'))return null;
   const base='右の図に示した立体は、底面の半径が '+r+' cm、高さが '+h+' cm の円柱で、点Oは下の底面の円の中心である。下の底面の円周上に ∠AOB = 90° となる2点A、Bをとる。点A、Bを通り底面に垂直な直線と上の底面の円周との交点をそれぞれD、Cとし、4点A、B、C、Dを通る平面で円柱を切る。円周率はπとする。';
   const prompt=[kind===0?'切り口の四角形ABCDの面積は何cm²か。':'線分ACの長さは何cmか。','円柱を切ってできる2つの立体のうち、体積が小さい方の立体の体積は何cm³か。'][task];
   const AB=r+'√2',v=want.replace(/ cm.$/,'');let ex;
   if(task===0)ex='△OABは OA = OB = '+r+' cm、∠AOB = 90° の直角二等辺三角形なので、AB = '+AB+' cm。AD、BCは底面に垂直なので、四角形ABCDは AB = '+AB+' cm、BC = '+h+' cm の長方形である。'+(kind===0?'面積は '+AB+' × '+h+' = '+v+' (cm²)。':'△ABCは ∠ABC = 90° の直角三角形なので、AC² = AB² + BC² = '+(2*r*r)+' + '+h+'² = '+(2*r*r+h*h)+'、AC ＞ 0 より AC = '+v+' cm。')+'答え '+want;
   else{const k=r*r*h/4;ex='体積が小さい方の立体は、弧ABと弦ABで囲まれた図形を底面とし、高さが '+h+' cm の柱体である。底面積は、おうぎ形OABの面積から△OABの面積をひいて、π × '+r+'² × 90/360 − 1/2 × '+r+' × '+r+' = '+xsPi(r*r/4)+' − '+(r*r/2)+' (cm²)。体積は ('+xsPi(r*r/4)+' − '+(r*r/2)+') × '+h+' = '+xsPi(k)+' − '+(2*k)+' (cm³)。答え '+want}
   return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:g6CylFig(H,r,h),explanationHtml:ex};}},
  {id:'xt-sp-cube-trapezoid-cut',label:'立方体・台形の切り口と体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'平行な2つの面を1つの平面で切ると、切り口の線は平行になる。台形の高さは、等しい辺の端から垂線をひいて三平方の定理で求める。頂点Aをふくむ立体は、3本の直線を延長して交わる点を頂点とする三角すいから、相似な小さい三角すいを取り除いた立体とみる。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<200;tries++){const a=[4,6,8,10,12][H.R(0,4)],p=2*H.R(Math.ceil(a/6),a/2-1),q=a-p;const m={task,a,p};if(task===0){const s2=2*a*a+q*q,r2=Math.round(Math.sqrt(s2));if(r2*r2!==s2)continue;}/* 切り口の面積が 18√51 のような数にならない組だけ */const want=SOLVE['xt-sp-cube-trapezoid-cut'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体ABCD－EFGHは、1辺の長さが '+a+' cm の立方体である。辺AB上に AP = '+p+' cm となる点Pをとり、3点P、F、Hを通る平面で立方体を切る。この平面と辺ADとの交点をQとする。';
    const prompt=['切り口の四角形PFHQの面積は何cm²か。','立方体を切ってできる2つの立体のうち、頂点Aをふくむ方の立体の体積は何cm³か。'][task];
    const co=v=>v===1?'':String(v),PK2=a*a+q*q/2,OA=a*p/q,OE=OA+a,v=want.replace(/ cm.$/,'');
    const par='立方体の上の面と下の面は平行なので、切り口の線PQとFHは平行になる。FH ∥ BD より PQ ∥ BD なので、AQ = AP = '+p+' cm である。';
    const ex=task===0?par+'PQ = '+p+'√2 cm、FH = '+a+'√2 cm。△PBFと△QDHは合同な直角三角形なので PF = QH で、四角形PFHQは PQ ∥ FH の台形である。PF² = PB² + BF² = '+q+'² + '+a+'² = '+(q*q+a*a)+'。点Pから辺FHに垂線PKをひくと、FK = ('+a+'√2 − '+p+'√2) × 1/2 = '+co(q/2)+'√2 (cm)。PK² = PF² − FK² = '+(q*q+a*a)+' − '+(q*q/2)+' = '+PK2+'、PK ＞ 0 より PK = '+xsR(PK2)+' cm。面積は 1/2 × ('+p+'√2 + '+a+'√2) × '+xsR(PK2)+' = '+co((a+p)/2)+'√2 × '+xsR(PK2)+' = '+v+' (cm²)。答え '+want
     :par+'直線PF、QH、AEを延長すると1点で交わる。この点をOとすると、AP ∥ EF より △OAP ∽ △OEF で、OA : OE = AP : EF = '+p+' : '+a+'。OA = x cm とすると、x : (x + '+a+') = '+p+' : '+a+'、'+a+'x = '+p+'x + '+(a*p)+' より x = '+toFr(OA)+'。OE = '+toFr(OA)+' + '+a+' = '+toFr(OE)+' (cm)。頂点Aをふくむ立体は、三角すいO－EFHから三角すいO－APQを取り除いた立体なので、体積は 1/3 × (1/2 × '+a+' × '+a+') × '+toFr(OE)+' − 1/3 × (1/2 × '+p+' × '+p+') × '+toFr(OA)+' = '+toFr(a*a*OE/6)+' − '+toFr(p*p*OA/6)+' = '+v+' (cm³)。答え '+want;
    const V=Object.assign(xsBox(a,a,a),{P:[p,0,a],Q:[0,p,a]});
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsBoxF],[['P','Q'],['P','F'],['Q','H'],['F','H']],{dots:['P','Q'],cap:'本文と同じ寸法の比で描いた立方体の見取図。'}),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-tetra-regular-mid',label:'正四面体・中点を通る切り口と体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'正三角形の頂点と向かい合う辺の中点を結ぶ線分は、その辺に垂直になる。辺CDが2本の線分AM、BMに垂直なことから、辺CDは平面ABMに垂直とわかり、三角すいの高さになる。',year:2023,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   const a=[2,4,6,8,10,12][H.R(0,5)],m={task,a};const want=SOLVE['xt-sp-tetra-regular-mid'](m);if(want.includes('NG'))return null;
   const base='右の図に示した立体ABCDは、1辺の長さが '+a+' cm の正四面体である。辺CDの中点をMとし、頂点Aと点M、頂点Bと点Mをそれぞれ結ぶ。';
   const prompt=['△ABMの面積は何cm²か。','3点A、B、Mを通る平面で正四面体を切ってできる2つの立体のうち、頂点Cをふくむ方の立体の体積は何cm³か。'][task];
   const AM=xsR(3*a*a,4),MN=xsR(a*a,2),S=xsR(a**4,8),v=want.replace(/ cm.$/,'');
   const am='△ACDは正三角形で、点Mは辺CDの中点なので AM ⊥ CD、CM = '+toFr(a/2)+' cm。AM² = AC² − CM² = '+a+'² − '+toFr(a/2)+'² = '+toFr(3*a*a/4)+'、AM = '+AM+' cm。同じように BM ⊥ CD、BM = '+AM+' cm なので、△ABMは AM = BM の二等辺三角形である。辺ABの中点をNとすると MN ⊥ AB で、MN² = AM² − AN² = '+toFr(3*a*a/4)+' − '+toFr(a*a/4)+' = '+toFr(a*a/2)+'、MN = '+MN+' cm。△ABM = 1/2 × '+a+' × '+MN+' = '+S+' (cm²)';
   const ex=task===0?am+'。答え '+want:am+'。CM ⊥ AM、CM ⊥ BM なので、辺CDは平面ABMに垂直である。頂点Cをふくむ方の立体は三角すいC－ABMで、△ABMを底面とすると高さは CM = '+toFr(a/2)+' cm。体積は 1/3 × '+S+' × '+toFr(a/2)+' = '+v+' (cm³)。答え '+want;
   const R=a/Math.sqrt(3),pt=d=>[R*Math.cos(d*Math.PI/180),R*Math.sin(d*Math.PI/180),0],C=pt(245),D=pt(5),V={A:[0,0,R*Math.sqrt(2)],B:pt(125),C,D,M:C.map((x,i)=>(x+D[i])/2)};
   return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[[['A','C','D'],['A','D','B'],['A','B','C'],['B','C','D']]],[['A','M'],['B','M']],{dots:['M'],h:210,cap:'本文と同じ寸法の比で描いた正四面体の見取図。'}),explanationHtml:ex};}},
  {id:'xt-sp-pyramid-diag-mid-cut',label:'正四角すい・対角線を通る切り口と体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'底面の対角線の交点をHとすると、対角線ACは平面OBDに垂直なので、切り口の三角形の高さは線分MHになる。MHは中点連結定理と三平方の定理で求める。切り取られる三角すいの高さは、正四角すいの高さの半分になる。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<300;tries++){const a=[2,4,6,8][H.R(0,3)],l=H.R(2,12),h2=l*l-a*a/2;if(h2<a*a/4||xsSq(h2)>7)continue;const m={task,a,l};const want=SOLVE['xt-sp-pyramid-diag-mid-cut'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体O－ABCDは、底面ABCDが1辺 '+a+' cm の正方形で、OA = OB = OC = OD = '+l+' cm の正四角すいである。辺OBの中点をMとし、頂点Aと点M、頂点Cと点M、頂点Aと頂点Cをそれぞれ結ぶ。';
    const prompt=['△AMCの面積は何cm²か。','3点A、M、Cを通る平面で正四角すいを切ってできる2つの立体のうち、頂点Oをふくむ方の立体の体積は何cm³か。'][task];
    const HB=xsR(a*a,2),v=want.replace(/ cm.$/,''),Vs=xsR(a**4*h2,9),Ws=xsR(a**4*h2,144);
    const oh='底面の対角線ACとBDの交点をHとすると、OHは底面に垂直で、HB = '+HB+' cm。△OHBで OH² = OB² − HB² = '+l+'² − '+toFr(a*a/2)+' = '+h2;
    const ex=task===0?oh+'。辺HBの中点をNとすると、中点連結定理より MN ∥ OH、MN = 1/2 OH なので、MN ⊥ HB で MN² = '+h2+' × 1/4 = '+toFr(h2/4)+'。HN = 1/2 HB より HN² = '+toFr(a*a/2)+' × 1/4 = '+toFr(a*a/8)+'。MH² = MN² + HN² = '+toFr(h2/4)+' + '+toFr(a*a/8)+' = '+toFr(l*l/4)+'、MH = '+toFr(l/2)+' cm。ACは BD とも OH とも垂直なので、平面OBDに垂直で、AC ⊥ MH となる。AC = '+a+'√2 cm なので、△AMC = 1/2 × '+a+'√2 × '+toFr(l/2)+' = '+v+' (cm²)。答え '+want
     :oh+'、OH = '+xsR(h2)+' cm。正四角すいの体積は 1/3 × '+a+'² × '+xsR(h2)+' = '+Vs+' (cm³)。平面AMCで切り取られる頂点Bをふくむ方の立体は三角すいM－ABCで、点Mは辺OBの中点なので、点Mから底面までの距離は OH の半分の '+xsR(h2,4)+' cm。三角すいM－ABCの体積は 1/3 × (1/2 × '+a+' × '+a+') × '+xsR(h2,4)+' = '+Ws+' (cm³)。頂点Oをふくむ方の立体の体積は '+Vs+' − '+Ws+' = '+v+' (cm³)。答え '+want;
    const h=Math.sqrt(h2),V={A:[0,0,0],B:[a,0,0],C:[a,a,0],D:[0,a,0],O:[a/2,a/2,h],M:[3*a/4,a/4,h/2]};
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsPyrF],[['A','M'],['C','M'],['A','C']],{dots:['M'],cap:'本文と同じ寸法の比で描いた正四角すいの見取図。'}),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-box-plane-distance',label:'直方体・三角形の面積と平面までの距離',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'二等辺三角形は底辺の中点と結んで高さを求める。頂点から平面にひいた垂線の長さは、同じ三角すいの体積を、底面と高さの組を変えて2通りに表して求める。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<300;tries++){const a=H.R(2,8),c=H.R(2,9),N=a*a+2*c*c;if(xsSq(N)>30||(a%2&&c%2&&H.R(0,1)))continue;if(c<a/2||c>2*a)continue;const m={task,a,c};const want=SOLVE['xt-sp-box-plane-distance'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体ABCD－EFGHは、'+(a===c?'1辺の長さが '+a+' cm の立方体である。':'AB = AD = '+a+' cm、AE = '+c+' cm の直方体である。')+'頂点Bと頂点D、頂点Dと頂点E、頂点Eと頂点Bをそれぞれ結ぶ。';
    const prompt=['△BDEの面積は何cm²か。','頂点Aから△BDEにひいた垂線と△BDEとの交点をIとする。線分AIの長さは何cmか。'][task];
    const S=xsR(a*a*N,4),EM=xsR(N,2),v=want.replace(/ cm.?$/,''),Sp=/[√/]/.test(S)?'('+S+')':S;
    const tri='EB² = AB² + AE² = '+a+'² + '+c+'² = '+(a*a+c*c)+'、ED² = AD² + AE² = '+(a*a+c*c)+' なので EB = ED で、△BDEは二等辺三角形である。BD = '+a+'√2 cm。辺BDの中点をMとすると EM ⊥ BD、BM = '+xsR(a*a,2)+' cm。EM² = EB² − BM² = '+(a*a+c*c)+' − '+toFr(a*a/2)+' = '+toFr(N/2)+'、EM = '+EM+' cm。△BDE = 1/2 × '+a+'√2 × '+EM+' = '+S+' (cm²)';
    const ex=task===0?tri+'。答え '+want:'三角すいA－BDEの体積を2通りに表す。△ABDを底面とすると、高さは AE = '+c+' cm なので、体積は 1/3 × (1/2 × '+a+' × '+a+') × '+c+' = '+toFr(a*a*c/6)+' (cm³)。次に、△BDEを底面とすると高さはAIである。'+tri+'。1/3 × '+S+' × AI = '+toFr(a*a*c/6)+' より、AI = '+toFr(a*a*c/2)+' × 1/'+Sp+(xsSq(N)>1?' = '+(()=>{const q=xsSq(N),f=fr(a*c,Math.round(Math.sqrt(N/q)));return f[0]+'/'+(f[1]>1?'('+f[1]+'√'+q+')':'√'+q)})()+'、分母を有理化して AI = ':' = ')+v+' (cm)。答え '+want;
    const V=xsBox(a,a,c);const segs=[['B','D'],['D','E'],['E','B']];const o={cap:'本文と同じ寸法の比で描いた直方体の見取図。'};
    if(task===1){/* 平面BDE： c x + c y − a z = 0 への垂線の足 */const dd=(a*c-0)/(2*c*c+a*a);V.I=[c*dd,c*dd,c-a*dd];segs.push(['A','I']);o.dots=['I']}
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsBoxF],segs,o),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-box-wrap-path',label:'直方体・側面を1周するひもと四角すい',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'側面の4つの長方形を1つの辺で切り開いて並べると、1つの長方形になる。ひもの長さが最も短くなるのは、展開図で2点を結ぶ線分になるときである。ひもが辺と交わる点の位置は、展開図の相似な直角三角形から求める。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<300;tries++){const a=H.R(2,6),b=H.R(2,6),c=H.R(3,10),W=2*(a+b);if(xsSq(W*W+c*c)>40||c>W)continue;const m={task,a,b,c};const want=SOLVE['xt-sp-box-wrap-path'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体ABCD－EFGHは、AB = '+a+' cm、AD = '+b+' cm、AE = '+c+' cm の直方体である。頂点Aから、辺BF、辺CG、辺DH上をこの順に通り頂点Eまで、側面にそってひもをかける。ひもが辺BF、CG、DHと交わる点をそれぞれP、Q、Rとし、ひもの長さが最も短くなる場合を考える。';
    const prompt=['ひもの長さは何cmか。','点Pと頂点E、F、G、Hをそれぞれ結んでできる四角すいP－EFGHの体積は何cm³か。'][task];
    const BP=c*a/W,PF=c-BP,v=want.replace(/ cm.?$/,'');
    const net='側面の4つの長方形を、辺AEで切り開いて1つの平面に並べると、たて '+c+' cm、横 2 × ('+a+' + '+b+') = '+W+' cm の長方形になる。この展開図で、頂点A、Eが移る点のうち、右の端の点をそれぞれA′、E′とする。ひもの長さが最も短くなるのは、展開図でひもが線分AE′になるときである。';
    const ex=task===0?net+'AE′² = '+W+'² + '+c+'² = '+(W*W+c*c)+'、AE′ ＞ 0 より AE′ = '+v+' (cm)。答え '+want
     :net+'BP ∥ A′E′ より △ABP ∽ △AA′E′ で、BP : A′E′ = AB : AA′ = '+a+' : '+W+'。よって BP = '+c+' × '+toFr(a/W)+' = '+toFr(BP)+' (cm)、PF = '+c+' − '+toFr(BP)+' = '+toFr(PF)+' (cm)。辺BFは面EFGHに垂直なので、四角すいP－EFGHの高さは PF。体積は 1/3 × '+a+' × '+b+' × '+toFr(PF)+' = '+v+' (cm³)。答え '+want;
    const V=Object.assign(xsBox(a,b,c),{P:[a,0,c-BP],Q:[a,b,c/2],R:[0,b,c-c*(2*a+b)/W]});const segs=[['A','P'],['P','Q'],['Q','R'],['R','E']];
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsBoxF],segs,{dots:['P','Q','R'],cap:'本文と同じ寸法の比で描いた直方体の見取図。'}),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-cone-frustum',label:'円すい台・側面積と体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'底面に平行な平面で切り取られる上の部分は、はじめの円すいと相似になる。相似比が m : n のとき、側面積の比は m² : n²、体積の比は m³ : n³ になる。円すいの側面積は、展開図のおうぎ形の面積として求める。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   const TR=[[3,5],[4,5],[6,10],[8,10],[5,13],[12,13],[9,15],[12,15],[8,17]],MN=[[1,1],[1,2],[2,1],[1,3],[3,1],[2,3],[3,2],[1,4],[3,4]];
   for(let tries=0;tries<300;tries++){const [r,l]=TR[H.R(0,TR.length-1)],[mm,nn]=MN[H.R(0,MN.length-1)];const m0={r,l,mm,nn};if([0,1].some(t=>SOLVE['xt-sp-cone-frustum'](Object.assign({task:t},m0)).includes('NG')))continue;
    const m={task,r,l,mm,nn};const want=SOLVE['xt-sp-cone-frustum'](m);const h=Math.round(Math.sqrt(l*l-r*r)),t=mm+nn,k=mm/t,v=want.replace(/ cm.$/,'');
    const base='右の図に示した立体は、頂点をO、底面の円の中心をHとし、底面の半径が '+r+' cm、母線の長さが '+l+' cm の円すいである。点Aは底面の円周上の点である。母線OA上に OP : PA = '+mm+' : '+nn+' となる点Pをとり、点Pを通り底面に平行な平面でこの円すいを切る。';
    const prompt=['切ってできる2つの立体のうち、底面をふくむ方の立体の側面積は何cm²か。ただし、円周率はπとする。','切ってできる2つの立体のうち、底面をふくむ方の立体の体積は何cm³か。ただし、円周率はπとする。'][task];
    const sim='切り取られる上の部分の円すいは、はじめの円すいと相似で、相似比は OP : OA = '+mm+' : '+t;
    const ex=task===0?'円すいの側面の展開図は、半径が母線の長さ、弧の長さが底面の円周に等しいおうぎ形である。はじめの円すいの側面のおうぎ形は、半径 '+l+' cm、弧の長さ 2π × '+r+' = '+(2*r)+'π (cm) で、弧の長さは半径 '+l+' cm の円の円周 '+(2*l)+'π cm の '+toFr(r/l)+' だから、面積は π × '+l+'² × '+toFr(r/l)+' = '+xsPi(r*l)+' (cm²)。'+sim+' なので、側面積の比は '+(mm*mm)+' : '+(t*t)+'。底面をふくむ方の立体の側面積は、はじめの円すいの側面積の '+toFr(1-k*k)+' なので、'+xsPi(r*l)+' × '+toFr(1-k*k)+' = '+v+' (cm²)。答え '+want
     :'△OAHは ∠OHA = 90° の直角三角形なので、OH² = OA² − AH² = '+l+'² − '+r+'² = '+(h*h)+'、OH = '+h+' cm。はじめの円すいの体積は 1/3 × π × '+r+'² × '+h+' = '+xsPi(r*r*h/3)+' (cm³)。'+sim+' なので、体積の比は '+(mm**3)+' : '+(t**3)+'。底面をふくむ方の立体の体積は、はじめの円すいの体積の '+toFr(1-k**3)+' なので、'+xsPi(r*r*h/3)+' × '+toFr(1-k**3)+' = '+v+' (cm³)。答え '+want;
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsConeFig(H,r,l,k),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-box-moving-point',label:'直方体・辺上を動く点と三角すい',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'点がどの辺の上にあるかで場合を分け、出発してからの時間を使って長さを表す。三角すいの底面を動かない面にとると、高さだけが点の位置で変わる。',year:2023,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<400;tries++){const a=H.R(3,8),b=H.R(2,8),c=H.R(3,8),s=H.R(1,a-1),u=H.R(2,c-1);if(a*b*u%6||xsSq((a-s)**2+b*b+c*c)>40)continue;const m={task,a,b,c,s,u};const want=SOLVE['xt-sp-box-moving-point'](m);if(want.includes('NG'))continue;
    const Vv=a*b*u/6;
    const base='右の図に示した立体ABCD－EFGHは、AB = '+a+' cm、AD = '+b+' cm、AE = '+c+' cm の直方体である。点Pは頂点Aを出発し、辺AB、辺BF上を頂点A、B、Fの順に毎秒1cmの速さで動き、頂点Fに到着して止まる。';
    const prompt=['点Pが頂点Aを出発してから '+s+' 秒後のとき、点Pと頂点Gを結んだ線分PGの長さは何cmか。','点Pと頂点E、点Pと頂点Gをそれぞれ結んでできる三角すいP－EFGの体積が '+Vv+' cm³ になるのは、点Pが頂点Aを出発してから何秒後か。'][task];
    const X=(a-s)**2+b*b+c*c,ab2=toFr(a*b/2);
    const ex=task===0?'出発してから '+s+' 秒後、点Pは辺AB上にあり、AP = '+s+' cm、PB = '+a+' − '+s+' = '+(a-s)+' (cm)。辺ABは面BFGCに垂直なので ∠PBG = 90°。BG² = BF² + FG² = '+c+'² + '+b+'² = '+(b*b+c*c)+'。PG² = PB² + BG² = '+(a-s)+'² + '+(b*b+c*c)+' = '+X+'、PG ＞ 0 より PG = '+want.replace(' cm','')+' (cm)。答え '+want
     :'△EFGは EF = '+a+' cm、FG = '+b+' cm、∠EFG = 90° の直角三角形なので、面積は 1/2 × '+a+' × '+b+' = '+ab2+' (cm²)。三角すいP－EFGの高さは、点Pから面EFGHまでの距離である。点Pが辺AB上にあるとき、高さは AE = '+c+' cm で、体積は 1/3 × '+ab2+' × '+c+' = '+toFr(a*b*c/6)+' (cm³) となり、'+Vv+' cm³ にはならない。点Pが辺BF上にあるとき、出発してから t 秒後には AB + BP = t より BP = t − '+a+' (cm)、PF = '+c+' − (t − '+a+') = '+(a+c)+' − t (cm) で、これが高さになる。1/3 × '+ab2+' × ('+(a+c)+' − t) = '+Vv+' より '+(a+c)+' − t = '+u+'、t = '+(a+c-u)+'。これは '+a+' ≦ t ≦ '+(a+c)+' を満たす。答え '+want;
    const V=Object.assign(xsBox(a,b,c),{P:task===0?[s,0,c]:[a,0,u]});const segs=task===0?[['P','G']]:[['P','E'],['P','G'],['E','G']];
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsBoxF],segs,{dots:['P'],cap:'本文と同じ寸法の比で描いた直方体の見取図。'}),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-cube-rhombus-cut',label:'立方体・ひし形の切り口と四角すい',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'切り口の4辺は合同な直角三角形の斜辺なのでひし形になり、面積は（対角線）×（対角線）× 1/2 で求める。切り口は立方体の中心を通るので、2つの立体は合同で体積は半分ずつ。求める四角すいは、その半分の立体から2つの三角すいを取り除いて求める。',year:2022,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   const a=[2,4,6,8,10,12][H.R(0,5)],m={task,a};const want=SOLVE['xt-sp-cube-rhombus-cut'](m);if(want.includes('NG'))return null;
   const base='右の図に示した立体ABCD－EFGHは、1辺の長さが '+a+' cm の立方体である。辺BCの中点をM、辺EHの中点をNとし、4点A、M、G、Nを通る平面で立方体を切る。';
   const prompt=['切り口の四角形AMGNの面積は何cm²か。','頂点Fと頂点A、頂点Fと点M、頂点Fと頂点G、頂点Fと点Nをそれぞれ結んでできる四角すいF－AMGNの体積は何cm³か。'][task];
   const v=want.replace(/ cm.$/,''),h=toFr(a/2);
   const ex=task===0?'△ABM、△GCM、△GHN、△AENは、どれも直角をはさむ2辺が '+a+' cm と '+h+' cm の直角三角形で合同なので、AM = MG = GN = NA = '+xsR(5*a*a,4)+' cm となり、四角形AMGNはひし形である。対角線AGは、△ACGで AG² = AC² + CG² = '+(2*a*a)+' + '+(a*a)+' = '+(3*a*a)+' より AG = '+a+'√3 cm。辺ADの中点をS、辺FGの中点をTとすると、四角形SMTNは1辺 '+a+' cm の正方形で、MNはその対角線なので MN = '+a+'√2 cm。ひし形の面積は 1/2 × '+a+'√3 × '+a+'√2 = '+v+' (cm²)。答え '+want
    :'線分AGの中点をOとすると、点Oは立方体の対角線が交わる点で、線分MNの中点でもある。立方体を平面AMGNで切ってできる2つの立体は、点Oを中心に180°回転させるとぴったり重なるので合同である。よって、頂点Fをふくむ方の立体の体積は '+a+'³ × 1/2 = '+toFr(a**3/2)+' (cm³)。この立体は、四角すいF－AMGN、三角すいF－ABM、三角すいF－AENの3つに分けられる。△ABM = 1/2 × '+a+' × '+h+' = '+toFr(a*a/4)+' (cm²) で、辺BFは面ABCDに垂直なので、三角すいF－ABMの高さは BF = '+a+' cm、体積は 1/3 × '+toFr(a*a/4)+' × '+a+' = '+toFr(a**3/12)+' (cm³)。辺EFは面AEHDに垂直なので、三角すいF－AENの体積も同じように '+toFr(a**3/12)+' cm³。四角すいF－AMGNの体積は '+toFr(a**3/2)+' − '+toFr(a**3/12)+' × 2 = '+v+' (cm³)。答え '+want;
   const V=Object.assign(xsBox(a,a,a),{M:[a,a/2,a],N:[0,a/2,0]});const segs=[['A','M'],['M','G'],['G','N'],['N','A']];if(task===1)segs.push(['F','A'],['F','M'],['F','N']);
   return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsBoxF],segs,{dots:['M','N'],cap:'本文と同じ寸法の比で描いた立方体の見取図。'}),explanationHtml:ex};}},
  {id:'xt-sp-cube-octahedron',label:'立方体の中の正八面体・面積と体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'正八面体の辺は、となり合う2つの面の中心を結ぶ線分で、直角二等辺三角形の斜辺として求める。体積は、真ん中の正方形で2つの合同な正四角すいに分けて求める。',year:2022,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   const a=[2,4,6,8,10,12][H.R(0,5)],m={task,a};const want=SOLVE['xt-sp-cube-octahedron'](m);if(want.includes('NG'))return null;
   const base='右の図に示した立体ABCD－EFGHは、1辺の長さが '+a+' cm の立方体である。面ABCD、面EFGH、面ABFE、面BCGF、面CDHG、面DAEHの対角線の交点をそれぞれI、J、K、L、M、Nとし、この6点を頂点とする正八面体をつくる。';
   const prompt=['正八面体の面のうち、△IKLの面積は何cm²か。','正八面体の体積は何cm³か。'][task];
   const v=want.replace(/ cm.$/,''),h=toFr(a/2),KL=xsR(a*a,2);
   const ex=task===0?'辺BFの中点をRとすると、KR = LR = '+h+' cm、∠KRL = 90° なので、KL² = KR² + LR² = '+toFr(a*a/4)+' + '+toFr(a*a/4)+' = '+toFr(a*a/2)+'、KL = '+KL+' cm。正八面体の面はどれも合同な正三角形なので、△IKLは1辺 '+KL+' cm の正三角形である。点Iから辺KLに垂線ISをひくと、点Sは辺KLの中点で、IS² = IK² − KS² = '+toFr(a*a/2)+' − '+toFr(a*a/8)+' = '+toFr(3*a*a/8)+'、IS = '+xsR(3*a*a,8)+' cm。△IKL = 1/2 × '+KL+' × '+xsR(3*a*a,8)+' = '+v+' (cm²)。答え '+want
    :'正八面体は、4点K、L、M、Nを通る平面で、合同な2つの正四角すいI－KLMNとJ－KLMNに分けられる。四角形KLMNは、対角線 KM = LN = '+a+' cm が垂直に交わる正方形なので、面積は 1/2 × '+a+' × '+a+' = '+toFr(a*a/2)+' (cm²)。正四角すいI－KLMNの高さは、立方体の高さの半分で '+h+' cm。正八面体の体積は 1/3 × '+toFr(a*a/2)+' × '+h+' × 2 = '+v+' (cm³)。答え '+want;
   const c=a/2,V=Object.assign(xsBox(a,a,a),{I:[c,c,a],J:[c,c,0],K:[c,0,c],L:[a,c,c],M:[c,a,c],N:[0,c,c]});
   const OF=[['I','K','L'],['I','L','M'],['I','M','N'],['I','N','K'],['J','K','L'],['J','L','M'],['J','M','N'],['J','N','K']];
   return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsBoxF,OF],[],{dots:['I','J','K','L','M','N'],cap:'本文と同じ寸法の比で描いた立方体と正八面体の見取図。'}),explanationHtml:ex};}},
  {id:'xt-sp-box-vertical-section',label:'直方体・長方形の切り口と体積の比',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'平行な2つの面を1つの平面で切ると切り口の線は平行になり、底面に垂直な辺をふくむので切り口は長方形になる。切り取られる立体は三角柱なので、（底面積）×（高さ）で体積を求めて比をつくる。',year:2020,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<300;tries++){const a=H.R(2,8),b=H.R(3,9),c=H.R(2,8),t=H.R(Math.max(2,Math.ceil(b/4)),b-1);if(xsSq(a*a+t*t)>30)continue;const m={task,a,b,c,t};const want=SOLVE['xt-sp-box-vertical-section'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体ABCD－EFGHは、AB = '+a+' cm、AD = '+b+' cm、AE = '+c+' cm の直方体である。辺BC上に BP = '+t+' cm となる点Pをとり、3点A、P、Eを通る平面で直方体を切る。この平面と辺FGとの交点をQとする。';
    const prompt=['切り口の四角形APQEの面積は何cm²か。','直方体を切ってできる2つの立体のうち、頂点Bをふくむ方の立体の体積と、もう一方の立体の体積の比を、最も簡単な整数の比で表せ。'][task];
    const v1=a*t*c/2,v2=a*b*c-v1;
    const ex=task===0?'上の面と下の面は平行なので AP ∥ EQ。辺AEは面ABCDに垂直なので AE ⊥ AP で、切り口APQEは長方形である。△ABPは ∠ABP = 90° の直角三角形なので、AP² = AB² + BP² = '+a+'² + '+t+'² = '+(a*a+t*t)+'、AP = '+xsR(a*a+t*t)+' cm。面積は '+xsR(a*a+t*t)+' × '+c+' = '+want.replace(' cm²','')+' (cm²)。答え '+want
     :'頂点Bをふくむ方の立体は、△ABPを底面とし、高さが AE = '+c+' cm の三角柱ABP－EFQである。体積は 1/2 × '+a+' × '+t+' × '+c+' = '+toFr(v1)+' (cm³)。直方体の体積は '+a+' × '+b+' × '+c+' = '+(a*b*c)+' (cm³) なので、もう一方の立体の体積は '+(a*b*c)+' − '+toFr(v1)+' = '+toFr(v2)+' (cm³)。体積の比は '+toFr(v1)+' : '+toFr(v2)+' = '+want+'。答え '+want;
    const V=Object.assign(xsBox(a,b,c),{P:[a,t,c],Q:[a,t,0]});
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:task===0?'number':'expression',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsBoxF],[['A','P'],['P','Q'],['Q','E']],{dots:['P','Q'],cap:'本文と同じ寸法の比で描いた直方体の見取図。'}),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-cone-net-surface',label:'円すい・展開図のおうぎ形の中心角と、円すいの表面積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'側面のおうぎ形の弧の長さは底面の円周に等しい。弧の長さが、母線を半径とする円の円周の何倍かを求め、中心角と面積に同じ割合をかける。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<300;tries++){const r=H.R(2,8),l=H.R(r+1,16);if(360*r%l||l>3*r+3)continue;const m={task,r,l};const want=SOLVE['xt-sp-cone-net-surface'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体は、頂点をO、底面の円の中心をHとし、底面の半径が '+r+' cm、母線の長さが '+l+' cm の円すいである。点Aは底面の円周上の点である。';
    const prompt=['この円すいの展開図で、側面のおうぎ形の中心角は何度か。','この円すいの表面積は何cm²か。ただし、円周率はπとする。'][task];
    const f=toFr(r/l),arc='側面のおうぎ形は、半径が母線の長さの '+l+' cm、弧の長さが底面の円周の 2π × '+r+' = '+(2*r)+'π (cm) である。半径 '+l+' cm の円の円周は 2π × '+l+' = '+(2*l)+'π (cm) なので、おうぎ形の弧の長さは円周の '+(2*r)+'π/'+(2*l)+'π = '+f+'。';
    const ex=task===0?arc+'中心角は 360° × '+f+' = '+want+'。答え '+want
     :arc+'側面積は、半径 '+l+' cm の円の面積 π × '+l+'² = '+xsPi(l*l)+' (cm²) の '+f+' で、'+xsPi(l*l)+' × '+f+' = '+xsPi(r*l)+' (cm²)。底面積は π × '+r+'² = '+xsPi(r*r)+' (cm²)。表面積は '+xsPi(r*l)+' + '+xsPi(r*r)+' = '+want.replace(' cm²','')+' (cm²)。答え '+want;
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsConeFig(H,r,l,null),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-box-surface-shortest',label:'直方体・表面を通る最短のひも',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'表面を通る長さの最小は、ひもが通る2つの面を1つの平面に並べた展開図で、2点を結ぶ線分として求める。どの辺を通るかで展開図が変わるので、考えられる展開図をすべて調べて長さの2乗をくらべる。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<400;tries++){const a=H.R(2,9),b=H.R(2,9),c=H.R(2,9);if(a===b||b===c||a===c||c>Math.max(a,b))continue;const X=[(a+b)**2+c*c,(a+c)**2+b*b,(b+c)**2+a*a];if(Math.max(...X)>250)continue;const m={task,a,b,c};const want=SOLVE['xt-sp-box-surface-shortest'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体ABCD－EFGHは、AB = '+a+' cm、AD = '+b+' cm、AE = '+c+' cm の直方体である。';
    const prompt=['辺BF上に点Pをとり、頂点Aと点P、点Pと頂点Gをそれぞれ結ぶ。AP + PG の長さが最も短くなるとき、AP + PG の長さは何cmか。','頂点Aから頂点Gまで、直方体の表面にそってひもをかける。ひもの長さが最も短くなるとき、ひもの長さは何cmか。'][task];
    const v=want.replace(' cm',''),mn=Math.min(...X);
    const ex=task===0?'APは面ABFE上に、PGは面BFGC上にある。辺BFで2つの面を切り開いて1つの平面に並べると、たて '+c+' cm、横 '+a+' + '+b+' = '+(a+b)+' cm の長方形になる。AP + PG が最も短くなるのは、この長方形で点A、P、Gが一直線上に並ぶときで、その長さは長方形の対角線の長さに等しい。('+(a+b)+')² + '+c+'² = '+X[0]+' より、AP + PG = '+v+' (cm)。答え '+want
     :'ひもが通る2つの面を、間の辺で切り開いて1つの平面に並べ、点Aと点Gを結ぶ線分の長さを考える。辺BFを通るとき（面ABFEと面BFGC）は、たて '+c+' cm、横 '+a+' + '+b+' = '+(a+b)+' cm の長方形の対角線で、長さの2乗は '+(a+b)+'² + '+c+'² = '+X[0]+'。辺BCを通るとき（面ABCDと面BFGC）は、たて '+b+' cm、横 '+a+' + '+c+' = '+(a+c)+' cm の長方形の対角線で、長さの2乗は '+(a+c)+'² + '+b+'² = '+X[1]+'。辺DCを通るとき（面ABCDと面DCGH）は、たて '+a+' cm、横 '+b+' + '+c+' = '+(b+c)+' cm の長方形の対角線で、長さの2乗は '+(b+c)+'² + '+a+'² = '+X[2]+'。ほかの辺を通るときは、この3つのどれかと同じ長さになる。いちばん小さいのは '+mn+' なので、ひもの長さの最小は '+v+' cm。答え '+want;
    const V=xsBox(a,b,c);let segs=[];if(task===0){V.P=[a,0,c-c*a/(a+b)];segs=[['A','P'],['P','G']]}
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:xsFig(H,V,[xsBoxF],segs,{dots:task===0?['P']:[],cap:'本文と同じ寸法の比で描いた直方体の見取図。'}),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-cube-inner-tetra',label:'立方体の中の正四面体・面積と体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'正四面体の辺はどれも立方体の面の対角線で長さが等しい。体積は、立方体から頂点に集まる4つの合同な三角すいを取り除いて求める。',year:2022,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   const a=[2,4,6,8,10,12][H.R(0,5)],m={task,a};const want=SOLVE['xt-sp-cube-inner-tetra'](m);if(want.includes('NG'))return null;
   const base='右の図に示した立体ABCD－EFGHは、1辺の長さが '+a+' cm の立方体である。頂点A、C、F、Hをそれぞれ結び、立体ACFHをつくる。';
   const prompt=task===0?'立体ACFHの面のうち、△ACFの面積は何cm²か。':'立体ACFHの体積は何cm³か。';
   const ex=task===0?'AC、CF、FAは、どれも1辺 '+a+' cm の正方形の対角線なので、長さは '+a+'√2 cm で等しく、△ACFは正三角形。点Aから辺CFに垂線AMをひくと、CM = '+(a/2===1?'':a/2)+'√2 cm、AM² = ('+a+'√2)² − ('+(a/2===1?'':a/2)+'√2)² = '+(2*a*a)+' − '+(a*a/2)+' = '+(3*a*a/2)+'、AM = '+(a/2===1?'':a/2)+'√6 cm。面積は 1/2 × '+a+'√2 × '+(a/2===1?'':a/2)+'√6 = '+(a*a/4===1?'':a*a/4)+'√12 = '+(a*a/2)+'√3 (cm²)。答え '+want
    :'立体ACFHは、立方体から三角すいB－ACF、D－ACH、E－AFH、G－CFHの4つを取り除いた立体。どれも直角をはさむ2辺が '+a+' cm の直角二等辺三角形を底面、高さ '+a+' cm の三角すいで、体積は 1/3 × (1/2 × '+a+' × '+a+') × '+a+' = '+toFr(a*a*a/6)+' (cm³)。よって '+(a*a*a)+' − '+toFr(a*a*a/6)+' × 4 = '+toFr(a*a*a/3)+' (cm³)。答え '+want;
   return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:cubeTetraFig(H,a),explanationHtml:ex};}},
  {id:'xt-fn-parabola-bisect',label:'y＝ax²・△AOBを2等分する直線',slot:'function',lane:'quadratic',item:'大問3 問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'三角形の頂点を通って面積を2等分する直線は、向かい合う辺の中点を通る。中点の座標は2点の座標の平均で求め、2点を通る直線の式を求める。',year:2023,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,4],[2,1],[1,3],[3,4]][H.R(0,5)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(1,8),q=H.R(1,8);if(p===q)continue;
    if([p,q].some(x=>an*x*x%ad!==0||a*x*x>50))continue;
    const m={task,a:[an,ad],p,q};const want=SOLVE['xt-fn-parabola-bisect'](m);if(want.includes('NG'))continue;
    if([0,1,2].some(t=>{const w=SOLVE['xt-fn-parabola-bisect'](Object.assign({},m,{task:t}));return w.includes('NG')||/\/([5-9]|\d\d)/.test(w)}))continue;
    const aT=ad===1?(an===1?'':String(an)):an+'/'+ad+' ';const yA=a*p*p,yB=a*q*q;
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。2点A、Bはともに曲線f上にあり、点Aのx座標は −'+p+'、点Bのx座標は '+q+' である。点Oと点A、点Oと点B、点Aと点Bをそれぞれ結ぶ。';
    const prompt=['2点A、Bを通る直線の式を求めよ。','点Bを通り、△AOBの面積を2等分する直線の式を求めよ。','点Oを通り、△AOBの面積を2等分する直線の式を求めよ。'][task];
    const sA='A(−'+p+', '+toFr(yA)+')、B('+q+', '+toFr(yB)+')。';let ex,pts={O:[0,0],A:[-p,yA],B:[q,yB]},edges=[['O','A'],['O','B'],['A','B']];
    if(task===0){const k=a*(q-p);ex=sA+'直線ABの傾きは ('+toFr(yB)+' − '+toFr(yA)+') ÷ {'+q+' − (−'+p+')} = '+toFr(k)+'。点Bを通るので、切片は '+toFr(yB)+' − '+(k<0?'(':'')+toFr(k)+(k<0?')':'')+' × '+q+' = '+toFr(yB-k*q)+'。答え '+want}
    else if(task===1){const mx=-p/2,my=yA/2,k=(yB-my)/(q-mx);pts.M=[mx,my];edges.push(['B','M']);
     ex=sA+'点Bを通って△AOBの面積を2等分する直線は、辺OAの中点Mを通る。M の座標は (−'+p+' ÷ 2, '+toFr(yA)+' ÷ 2) = ('+toFr(mx)+', '+toFr(my)+')。直線BMの傾きは ('+toFr(yB)+' − '+toFr(my)+') ÷ {'+q+' − ('+toFr(mx)+')} = '+toFr(k)+'。点Bを通るので、切片は '+toFr(yB)+' − '+(k<0?'(':'')+toFr(k)+(k<0?')':'')+' × '+q+' = '+toFr(yB-k*q)+'。答え '+want}
    else{const mx=(q-p)/2,my=(yA+yB)/2,k=my/mx;pts.M=[mx,my];edges.push(['O','M']);
     ex=sA+'点Oを通って△AOBの面積を2等分する直線は、辺ABの中点Mを通る。M の座標は ((−'+p+' + '+q+') ÷ 2, ('+toFr(yA)+' + '+toFr(yB)+') ÷ 2) = ('+toFr(mx)+', '+toFr(my)+')。原点を通るので、式は y = ax の形で、傾きは '+toFr(my)+' ÷ '+(mx<0?'(':'')+toFr(mx)+(mx<0?')':'')+' = '+toFr(k)+'。答え '+want}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:'expression',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[],edges,[[a,'f']]),explanationHtml:ex};}return null}},
  {id:'xt-fn-two-lines-bisect',label:'一次関数・三角形を2等分する直線',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'交点は2式を連立して求め、三角形の面積はx軸上の底辺と高さから求める。頂点を通って面積を2等分する直線は、向かい合う辺の中点を通ることを使う。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);const a=H.R(1,3),u=H.R(1,4),t=H.R(1,4);const b=a*u,c=b+(a+1)*t,yA=c-t;if(c>20)return null;
   if(2*t===c-u)return null;
   const m={task,a,b,c};const want=SOLVE['xt-fn-two-lines-bisect'](m);if(want.includes('NG'))return null;
   const aT=a===1?'':String(a);
   const base='右の図で、点Oは原点、直線ℓは一次関数 y = '+aT+'x + '+b+' のグラフ、直線mは一次関数 y = −x + '+c+' のグラフを表している。直線ℓと直線mの交点をA、直線ℓ、直線mとx軸との交点をそれぞれB、Cとする。座標軸の1目もりを1cmとする。';
   const ext='点Aを通り、△ABCの面積を2等分する直線をnとする。';
   const prompt=['点Aの座標を求めよ。','△ABCの面積は何cm²か。','直線nの式を求めよ。'][task];
   const area2=(c+u)*yA;/* 2倍の面積 */
   const mN=c-u,mD=2;/* 中点Mのx座標 = (c−u)/2 */
   const ex=task===0?'y = '+aT+'x + '+b+' と y = −x + '+c+' を連立すると、'+aT+'x + '+b+' = −x + '+c+' より '+(a+1)+'x = '+(c-b)+'、x = '+t+'。y = −'+t+' + '+c+' = '+yA+'。答え '+want
    :task===1?'点Bは y = 0 のとき '+aT+'x + '+b+' = 0 より x = −'+u+'、点Cは −x + '+c+' = 0 より x = '+c+'。底辺BC = '+c+' − (−'+u+') = '+(c+u)+'（cm）。点Aの y 座標は、2式を連立して '+yA+' だから、高さは '+yA+' cm。面積は '+ft(fr(1,2))+' × '+(c+u)+' × '+yA+' = '+toFr(area2/2)+'（cm²）。答え '+want
    :'頂点Aを通って△ABCの面積を2等分する直線は、辺BCの中点Mを通る。B(−'+u+', 0)、C('+c+', 0) より、M の x 座標は (−'+u+' + '+c+') ÷ 2 = '+toFr(mN/mD)+'。A('+t+', '+yA+') は2式を連立して求められる。直線AMの傾きは '+yA+' ÷ ('+t+' − '+(mN/mD<0?'(':'')+toFr(mN/mD)+(mN/mD<0?')':'')+') = '+toFr(yA/(t-mN/mD))+'。点Aを通るので、切片は '+yA+' − '+(yA/(t-mN/mD)<0?'(':'')+toFr(yA/(t-mN/mD))+(yA/(t-mN/mD)<0?')':'')+' × '+t+' = '+toFr(yA-yA/(t-mN/mD)*t)+'。答え '+want;
   const pts={O:[0,0],A:[t,yA],B:[-u,0],C:[c,0]};const lines=[[a,b,'ℓ'],[-1,c,'m']];let edges=[];
   if(task===2){pts.M=[mN/mD,0];edges=[['A','M']];}
   return {model:Object.assign(m,{baseContext:base,extensionContext:task===2?ext:'',points2d:pts}),answer:{text:want},answerKind:task===2?'expression':task===0?'coordinate':'number',questionHtml:base+(task===2?ext:'')+'<br>'+prompt,figureHtml:graph2(H,pts,lines,edges),explanationHtml:ex};}},
  {id:'xt-fn-parabola-parallelogram',label:'y＝ax²・原点をふくむ平行四辺形',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'平行四辺形の向かい合う辺は平行で長さが等しいので、点Oから点Bへの移動と点Aから点Cへの移動は同じになる。∠AOB＝90°のときは、2点からx軸にひいた垂線でできる2つの直角三角形が相似になることを使う。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,4],[1,3],[2,1],[1,8]][H.R(0,5)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(1,8),q=H.R(1,8);if(p===q)continue;
    const t=ad*ad/(an*an*p);if(Math.abs(t-p)<1e-9||t>10||[p,q,t].some(x=>a*x*x>50))continue;
    const m={task,a:[an,ad],p,q};if([0,1,2].some(tt=>!z3Nice(SOLVE['xt-fn-parabola-parallelogram'](Object.assign({},m,{task:tt})))))continue;if(!z3Nice(toFr(a*p*p))||!z3Nice(toFr(a*q*q)))continue;
    const want=SOLVE['xt-fn-parabola-parallelogram'](m);const aT=z3A(an,ad),yA=a*p*p;
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。点Aは曲線f上にあり、x座標は −'+p+' である。点Bは曲線f上にあり、x座標は正の数である。四角形OBCAが平行四辺形となるように点Cをとり、点Oと点A、点Oと点B、点Aと点C、点Bと点Cをそれぞれ結ぶ。';
    const prompt=['点Bのx座標が '+q+' のとき、点Aを通り直線OBに平行な直線の式を求めよ。','点Bのx座標が '+q+' のとき、点Cの座標を求めよ。','四角形OBCAが長方形になるとき、点Cの座標を求めよ。'][task];
    const bx=task===2?t:q,yB=a*bx*bx;let ex;
    if(task===0){const k=yB/q;ex='y = '+aT+'x² に x = −'+p+'、x = '+q+' をそれぞれ代入すると、A(−'+p+', '+toFr(yA)+')、B('+q+', '+toFr(yB)+')。直線OBは原点を通るので、傾きは '+toFr(yB)+' × 1/'+q+' = '+toFr(k)+'。四角形OBCAは平行四辺形なので AC ∥ OB で、求める直線の傾きも '+toFr(k)+'。式を y = '+z3C(k,'x')+' + b とおいて、点Aの座標を代入すると '+toFr(yA)+' = '+toFr(k)+' × (−'+p+') + b、b = '+toFr(yA+k*p)+'。答え '+want}
    else if(task===1)ex='A(−'+p+', '+toFr(yA)+')、B('+q+', '+toFr(yB)+')。平行四辺形では向かい合う辺が平行で長さが等しいので、点Oから点Bへの移動（右へ '+q+'、上へ '+toFr(yB)+'）と、点Aから点Cへの移動は同じになる。点Cのx座標は −'+p+' + '+q+' = '+toFr(q-p)+'、y座標は '+toFr(yA)+' + '+toFr(yB)+' = '+toFr(yA+yB)+'。答え '+want;
    else ex='点Bのx座標を t（t ＞ 0）とすると、B(t, '+z3C(a,'t²')+')。A(−'+p+', '+toFr(yA)+')。点A、Bからx軸にそれぞれ垂線AH、BKをひく。四角形OBCAが長方形のとき ∠AOB = 90° なので、∠AOH + ∠BOK = 90°。また △AHOで ∠AOH + ∠OAH = 90° だから ∠OAH = ∠BOK。∠AHO = ∠OKB = 90° と合わせて、2組の角がそれぞれ等しいので △AHO ∽ △OKB。よって AH : HO = OK : KB、'+toFr(yA)+' : '+p+' = t : '+z3C(a,'t²')+'。外側の項の積と内側の項の積は等しいので '+toFr(yA)+' × '+z3C(a,'t²')+' = '+p+' × t、'+z3C(yA*a,'t²')+' = '+z3C(p,'t')+'。t ＞ 0 なので両辺に 1/t をかけて '+z3C(yA*a,'t')+' = '+p+'、t = '+p+' × '+toFr(1/(yA*a))+' = '+toFr(t)+'。B('+toFr(t)+', '+toFr(yB)+') なので、点Cのx座標は −'+p+' + '+toFr(t)+' = '+toFr(t-p)+'、y座標は '+toFr(yA)+' + '+toFr(yB)+' = '+toFr(yA+yB)+'。答え '+want;
    const pts={O:[0,0],A:[-p,yA],B:[bx,yB],C:[bx-p,yA+yB]};const edges=[['O','A'],['O','B'],['A','C'],['B','C']];
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'expression':'coordinate',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[],edges,[[a,'f']],{off:{A:[-14,-6],C:[-4,-10]}}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-rotation-cone',label:'一次関数・三角形を回転させた立体',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'直角三角形を直角をはさむ辺を軸に1回転させると円すいになる。円柱から円すいを取り除いたり、2つの円すいを合わせたりして体積を求める。体積の比から高さ（点のy座標）の比を求める。',year:2025,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const a=H.R(2,12),b=H.R(2,12);if(a===b||(a%3&&b%3)||a*b*b/3>300||a*a*b*2/3>400)continue;const R=[[1,2],[1,3],[2,3]][H.R(0,2)];if((b*R[0])%R[1]||(a*(R[1]-R[0]))%R[1])continue;
    const m={task,a,b,r:R};if([0,1,2].some(tt=>!z3Nice(SOLVE['xt-fn-rotation-cone'](Object.assign({},m,{task:tt})))))continue;const want=SOLVE['xt-fn-rotation-cone'](m);
    const k=-b/a,kT=toFr(R[0]*R[0]/(R[1]*R[1])),h=b*R[0]/R[1],xp=a-a*h/b;
    const base='右の図で、点Oは原点、直線ℓは一次関数 '+lineStr(k,b)+' のグラフを表している。直線ℓとx軸との交点をA、y軸との交点をBとする。座標軸の1目もりを1cmとし、円周率はπとする。';
    const prompt=['△OABを、x軸を軸として1回転させてできる立体の体積は何cm³か。','点Aを通りy軸に平行な直線と、点Bを通りx軸に平行な直線との交点をCとする。△ABCを、y軸を軸として1回転させてできる立体の体積は何cm³か。','線分AB上にあり、点A、点Bのいずれにも一致しない点をPとする。△OPAを、x軸を軸として1回転させてできる立体の体積が、△OABを、x軸を軸として1回転させてできる立体の体積の '+kT+' 倍になるとき、点Pの座標を求めよ。'][task];
    const sA='直線ℓの式で y = 0 とすると、0 = '+z3L(k,b,'x')+' より x = '+a+' なので A('+a+', 0)。また B(0, '+b+')。';const V0=a*b*b/3;let ex;
    if(task===0)ex=sA+'△OABを、x軸を軸として1回転させると、底面の半径が OB = '+b+' cm、高さが OA = '+a+' cm の円すいになる。体積は 1/3 × π × '+b+'² × '+a+' = '+toFr(V0)+'π (cm³)。答え '+want;
    else if(task===1)ex=sA+'C('+a+', '+b+')。長方形OACBを、y軸を軸として1回転させると、底面の半径が OA = '+a+' cm、高さが OB = '+b+' cm の円柱になる。△ABCを回転させてできる立体は、この円柱から、△OABを回転させてできる円すい（底面の半径 '+a+' cm、高さ '+b+' cm）を取り除いた立体である。体積は π × '+a+'² × '+b+' − 1/3 × π × '+a+'² × '+b+' = '+(a*a*b)+'π − '+toFr(a*a*b/3)+'π = '+toFr(2*a*a*b/3)+'π (cm³)。答え '+want;
    else ex=sA+'点Pからx軸に垂線PHをひき、PH = h cm とする。△OPAを、x軸を軸として1回転させると、底面の半径がPHで高さがOHの円すいと、底面の半径がPHで高さがHAの円すいを合わせた立体になる。体積は 1/3 × π × h² × OH + 1/3 × π × h² × HA = 1/3 × π × h² × OA = 1/3 × π × h² × '+a+'。△OABを回転させてできる円すいの体積は 1/3 × π × '+b+'² × '+a+' = '+toFr(V0)+'π。よって 1/3 × π × h² × '+a+' = '+toFr(V0)+'π × '+kT+'、h² = '+toFr(h*h)+'、h ＞ 0 より h = '+toFr(h)+'。点Pは直線ℓ上にあるので、'+toFr(h)+' = '+z3L(k,b,'x')+'、'+z3C(k,'x')+' = '+toFr(h-b)+'、x = '+toFr(h-b)+' × '+z3P(1/k)+' = '+toFr(xp)+'。答え '+want;
    const pts={O:[0,0],A:[a,0],B:[0,b]};let edges=[];const dashed=[];
    if(task===1){pts.C=[a,b];dashed.push(['A','C'],['B','C'])}if(task===2){pts.P=[xp,h];pts.H=[xp,0];edges=[['O','P']];dashed.push(['P','H'])}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===2?'coordinate':'number',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[[k,b,'ℓ']],edges,[],{dashed,off:{A:[2,16],H:[2,16]}}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-rate',label:'y＝ax²・比例定数・変化の割合・傾き',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'通る点の座標を y＝ax² に代入して a を求める。変化の割合は（yの増加量）/（xの増加量）。曲線上の2点を通る直線の傾きも同じように求め、x座標を t とおいて方程式をつくる。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,2],[1,4],[1,3],[2,1],[1,1],[3,1],[2,3],[3,4],[-1,2],[-1,4],[-1,1],[-2,1],[-1,3],[-3,4]][H.R(0,13)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(2,6);const yA=a*p*p;if(!Number.isInteger(yA)||Math.abs(yA)>40)continue;
    const kind=H.R(0,1)?'rate':'range';let s=H.R(-6,5),u=H.R(s+1,6);if(kind==='rate'&&s+u===0)continue;if(kind==='range'&&(s>=0||u<=0||-s===u))continue;
    const t=H.R(1,8);if(t===p||Math.abs(a*t*t)>40||!Number.isInteger(2*a*t*t))continue;const mv=a*(t-p);
    const m={task,yA,p,kind,s,u,m:mv};if([0,1,2].some(tt=>!z3Nice(SOLVE['xt-fn-parabola-rate'](Object.assign({},m,{task:tt})))))continue;if(!z3Nice(toFr(mv))||!z3Nice(toFr(a*s*s))||!z3Nice(toFr(a*u*u)))continue;
    const want=SOLVE['xt-fn-parabola-rate'](m);const aT=z3A(an,ad);
    const base='右の図で、点Oは原点、曲線fは関数 y = ax²（aは0でない定数）のグラフを表している。点Aは曲線f上にあり、座標は (−'+p+', '+toFr(yA)+') である。';
    const prompt=['aの値を求めよ。',kind==='rate'?'関数 y = ax² について、xの値が '+toFr(s)+' から '+toFr(u)+' まで増加するときの変化の割合を求めよ。':'関数 y = ax² について、xの変域が '+toFr(s)+' ≦ x ≦ '+toFr(u)+' のとき、yの変域を求めよ。','曲線f上にあり、x座標が正の数である点をBとする。2点A、Bを通る直線の傾きが '+toFr(mv)+' のとき、点Bの座標を求めよ。'][task];
    const sa='y = ax² に x = −'+p+'、y = '+toFr(yA)+' を代入すると、'+toFr(yA)+' = a × (−'+p+')²、'+toFr(yA)+' = '+(p*p)+'a、a = '+toFr(yA)+' × 1/'+(p*p)+' = '+toFr(a)+'。';let ex;
    if(task===0)ex=sa+'答え '+want;
    else if(task===1){const fs=a*s*s,fu=a*u*u;if(kind==='rate')ex=sa+'y = '+aT+'x² で、x = '+toFr(s)+' のとき y = '+toFr(fs)+'、x = '+toFr(u)+' のとき y = '+toFr(fu)+'。xの増加量は '+toFr(u)+' − '+z3P(s)+' = '+(u-s)+'、yの増加量は '+toFr(fu)+' − '+z3P(fs)+' = '+toFr(fu-fs)+'。変化の割合は '+toFr(fu-fs)+'/'+(u-s)+' = '+toFr((fu-fs)/(u-s))+'。答え '+want;
     else{const far=Math.abs(s)>Math.abs(u)?s:u,fm=a*far*far;ex=sa+'y = '+aT+'x² で、xの変域に0がふくまれるので、x = 0 のとき y は'+(a>0?'最小値':'最大値')+' 0 をとる。x = '+toFr(s)+' のとき y = '+toFr(fs)+'、x = '+toFr(u)+' のとき y = '+toFr(fu)+' で、絶対値が大きい x = '+toFr(far)+' のとき y は'+(a>0?'最大値':'最小値')+' '+toFr(fm)+' をとる。答え '+want}}
    else ex=sa+'点Bのx座標を t（t ＞ 0）とすると、B(t, '+z3C(a,'t²')+')。直線ABの傾きは、xの増加量が t − (−'+p+') = t + '+p+'、yの増加量が '+z3C(a,'t²')+' − '+z3P(yA)+' = '+z3C(a,'(t + '+p+')(t − '+p+')')+' なので、'+z3C(a,'(t + '+p+')(t − '+p+')')+' × 1/(t + '+p+') = '+z3C(a,'(t − '+p+')')+'。これが '+toFr(mv)+' に等しいので '+z3C(a,'(t − '+p+')')+' = '+toFr(mv)+'、t − '+p+' = '+toFr(mv)+' × '+z3P(1/a)+' = '+toFr(t-p)+'、t = '+t+'。y座標は '+z3P(a)+' × '+t+'² = '+toFr(a*t*t)+'。答え '+want;
    const pts={O:[0,0],A:[-p,yA]};const edges=[];if(task===2){pts.B=[t,a*t*t];edges.push(['A','B'])}
    const ext=task===1?[[s,a*s*s],[u,a*u*u]]:[[Math.max(p,3),a*p*p]];
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===2?'coordinate':task===1&&kind==='range'?'expression':'number',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[],edges,[[a,'f']],{extra:ext}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-segment-slope-range',label:'一次関数・線分と交わる直線の傾き',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'直線はいつもy軸上の定点を通るので、傾きを変えると定点を中心に回る。線分の両端を通るときの傾きを求め、その間の値が交わる範囲になる。線分を m : n に分ける点の座標は、端の座標の差を m : n に分けて求める。',year:2023,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const x1=H.R(1,7),x2=H.R(x1+1,8),y1=H.R(1,9),y2=H.R(1,9),c=[-4,-3,-2,-1,1,2][H.R(0,5)];if(y1===y2||y1<=c||y2<=c)continue;if(Math.abs(c)<.15*(Math.max(y1,y2,0)-Math.min(c,0)))continue;
    const s1=(y1-c)/x1,s2=(y2-c)/x2;if(Math.abs(s1-s2)<1e-9)continue;const MN=[[1,1],[1,2],[2,1],[1,3],[3,1],[2,3],[3,2]][H.R(0,6)],mm=MN[0],nn=MN[1],T=mm+nn;if(((x2-x1)*mm)%T||((y2-y1)*mm)%T)continue;
    const m={task,A:[x1,y1],B:[x2,y2],c,mm,nn};if([0,1,2].some(tt=>!z3Nice(SOLVE['xt-fn-segment-slope-range'](Object.assign({},m,{task:tt})))))continue;const want=SOLVE['xt-fn-segment-slope-range'](m);
    const xP=x1+(x2-x1)*mm/T,yP=y1+(y2-y1)*mm/T,sP=(yP-c)/xP;if(Math.abs(sP-s1)<1e-9||Math.abs(sP-s2)<1e-9)continue;
    const cT=c<0?' − '+(-c):' + '+c;
    const base='右の図で、点Oは原点、点Aの座標は ('+x1+', '+y1+')、点Bの座標は ('+x2+', '+y2+') であり、点Aと点Bを結ぶ。直線ℓは一次関数 y = ax'+cT+' のグラフを表し、直線ℓとy軸との交点をCとする。';
    const prompt=['直線ℓが点Aを通るとき、aの値を求めよ。','直線ℓが線分ABと交わるとき、aのとる値の範囲を、不等号を使って表せ。','直線ℓと線分ABとの交点をPとする。AP : PB = '+mm+' : '+nn+' となるとき、aの値を求めよ。'][task];
    const thr=(x,y)=>'y = ax'+cT+' に x = '+toFr(x)+'、y = '+toFr(y)+' を代入すると、'+toFr(y)+' = '+z3C(x,'a')+cT+'、'+(x===1?'a = '+toFr(y-c):z3C(x,'a')+' = '+toFr(y-c)+'、a = '+toFr(y-c)+' × '+(x<0?'(':'')+toFr(1/x)+(x<0?')':'')+' = '+toFr((y-c)/x));let ex;
    if(task===0)ex=thr(x1,y1)+'。答え '+want;
    else if(task===1){const lo=Math.min(s1,s2),hi=Math.max(s1,s2);ex='直線ℓは、aの値にかかわらず点C(0, '+toFr(c)+')を通り、aの値を変えると点Cを中心に回る。点Aを通るとき、'+thr(x1,y1)+'。点Bを通るとき、'+thr(x2,y2)+'。直線ℓが線分ABと交わるのは、点Aを通るときから点Bを通るときまでの間なので、'+toFr(lo)+' ≦ a ≦ '+toFr(hi)+'。答え '+want}
    else ex='AP : PB = '+mm+' : '+nn+' なので、点Pは線分ABを '+mm+' : '+nn+' に分ける点。点Pのx座標は '+x1+' + ('+x2+' − '+x1+') × '+mm+'/'+T+' = '+toFr(xP)+'、y座標は '+y1+' + '+z3P(y2-y1)+' × '+mm+'/'+T+' = '+toFr(yP)+'。直線ℓが点Pを通るので、'+thr(xP,yP)+'。答え '+want;
    const pts={O:[0,0],A:[x1,y1],B:[x2,y2],C:[0,c]};const edges=[['A','B']];const dashed=[];let lines=[];
    if(task===0)lines=[[s1,c,'ℓ']];else if(task===1){dashed.push(['C','A'],['C','B']);lines=[[(s1+s2)/2,c,'ℓ']]}else{pts.P=[xP,yP];lines=[[sP,c,'ℓ']]}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===1?'expression':'number',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,lines,edges,[],{dashed,off:{C:[-16,4]},offO:c<0?[5,15]:null}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-square-two-lines',label:'一次関数・2直線の間の長方形と正方形',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'点Pのx座標を t とおき、縦の長さ（点Sのy座標）と横の長さ（点Rと点Sのx座標の差）を t の式で表す。正方形の条件「縦＝横」から t の方程式をつくる。',year:2025,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);const KS=[[1,1],[2,1],[3,1],[1,2]];
   for(let tries=0;tries<400;tries++){const K1=KS[H.R(0,3)],K2=KS[H.R(0,3)],k1=K1[0]/K1[1],k2=K2[0]/K2[1];const u=H.R(1,8),v=H.R(2,14);const b1=k1*u,d=k2*v;if(!Number.isInteger(b1)||!Number.isInteger(d)||b1===d)continue;
    const xA=(d-b1)/(k1+k2),yA=k1*(xA+u);if(yA<2||yA>20)continue;const s=H.R(-u+1,Math.ceil(xA)-1);if(s<=-u||s>=xA)continue;
    const m={task,k1:K1,k2:K2,u,v,s};if([0,1,2].some(tt=>!z3Nice(SOLVE['xt-fn-square-two-lines'](Object.assign({},m,{task:tt})))))continue;const want=SOLVE['xt-fn-square-two-lines'](m);
    const c1=-k1/k2-1,c0=(d-b1)/k2,tq=(c0-b1)/(k1-c1);if(Math.abs(tq-s)<1e-9)continue;
    if([s,tq].some(sp=>{const xr=(d-k1*sp-b1)/k2,X=[-u,sp,0,xr,v].sort((x,y)=>x-y);return X.some((x,i)=>i&&X[i]-X[i-1]<.12*(u+v))}))continue;
    const lT=lineStr(k1,b1),mT=lineStr(-k2,d);
    const base='右の図で、点Oは原点、直線ℓは一次関数 '+lT+' のグラフ、直線mは一次関数 '+mT+' のグラフを表している。直線ℓと直線mの交点をA、直線ℓ、直線mとx軸との交点をそれぞれB、Cとする。点Pは線分BC上にあり、x座標は点Bのx座標より大きく、点Aのx座標より小さい。点Pを通りy軸に平行な直線と直線ℓとの交点をS、点Sを通りx軸に平行な直線と直線mとの交点をR、点Rを通りy軸に平行な直線とx軸との交点をQとする。座標軸の1目もりを1cmとする。';
    const prompt=['点Aの座標を求めよ。','点Pのx座標が '+toFr(s)+' のとき、四角形PQRSの面積は何cm²か。','四角形PQRSが正方形になるとき、点Pのx座標を求めよ。'][task];let ex;
    if(task===0)ex=z3L(k1,b1,'x')+' = '+z3L(-k2,d,'x')+' を解くと、'+z3C(k1+k2,'x')+' = '+toFr(d-b1)+'、x = '+toFr(d-b1)+' × '+toFr(1/(k1+k2))+' = '+toFr(xA)+'。y = '+toFr(k1)+' × '+z3P(xA)+' + '+toFr(b1)+' = '+toFr(yA)+'。答え '+want;
    else if(task===1){const h=k1*s+b1,xr=(d-h)/k2;ex='点Sは直線ℓ上にあり、x座標は '+toFr(s)+' なので、y座標は '+toFr(k1)+' × '+z3P(s)+' + '+toFr(b1)+' = '+toFr(h)+'。PS = '+toFr(h)+' cm。点Rは直線m上にあり、y座標は '+toFr(h)+' なので、'+toFr(h)+' = '+z3L(-k2,d,'x')+'、'+z3C(k2,'x')+' = '+toFr(d-h)+'、x = '+toFr(d-h)+' × '+toFr(1/k2)+' = '+toFr(xr)+'。SR = '+toFr(xr)+' − '+z3P(s)+' = '+toFr(xr-s)+' (cm)。面積は '+toFr(xr-s)+' × '+toFr(h)+' = '+toFr((xr-s)*h)+' (cm²)。答え '+want}
    else ex='点Pのx座標を t とすると、S(t, '+z3L(k1,b1,'t')+')、PS = '+z3L(k1,b1,'t')+'。点Rは直線m上にあり、y座標は '+z3L(k1,b1,'t')+' なので、'+z3L(-k2,d,'x')+' = '+z3L(k1,b1,'t')+'、'+z3C(k2,'x')+' = '+z3L(-k1,d-b1,'t')+'、x = ('+z3L(-k1,d-b1,'t')+') × '+toFr(1/k2)+' = '+z3L(-k1/k2,c0,'t')+'。SR = ('+z3L(-k1/k2,c0,'t')+') − t = '+z3L(c1,c0,'t')+'。正方形になるのは PS = SR のときなので、'+z3L(k1,b1,'t')+' = '+z3L(c1,c0,'t')+'、'+z3C(k1-c1,'t')+' = '+toFr(c0-b1)+'、t = '+toFr(c0-b1)+' × '+toFr(1/(k1-c1))+' = '+toFr(tq)+'。これは点Bのx座標 −'+u+' より大きく、点Aのx座標 '+toFr(xA)+' より小さい。答え '+want;
    const sp=task===2?tq:s,h=k1*sp+b1,xr=(d-h)/k2;const pts={O:[0,0],A:[xA,yA],B:[-u,0],C:[v,0],P:[sp,0],Q:[xr,0],R:[xr,h],S:[sp,h]};const edges=[['P','S'],['S','R'],['R','Q']];
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'coordinate':'number',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[[k1,b1,'ℓ'],[-k2,d,'m']],edges,[],{off:{A:[-4,-10],B:[-6,16],C:[-2,16],P:[-4,16],Q:[-4,16],S:[-14,-6],R:[6,-6]}}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-lattice',label:'y＝ax²・囲まれた部分の格子点',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'x座標を1つ決めるごとに、曲線の式と直線の式から y の範囲を求め、その中の整数の個数を数えて合計する。周上の点をふくむかどうかで、不等号に等号が入るかが変わる。',year:2022,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,2],[1,3],[1,4],[1,4],[2,1]][H.R(0,6)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(1,8),q=H.R(1,8);if(p===q||p+q>10)continue;
    const k=a*(q-p),b=a*p*q;if(!Number.isInteger(k)||!Number.isInteger(b)||k===0)continue;
    const m={task,a:[an,ad],p,q};const W=[0,1,2].map(tt=>SOLVE['xt-fn-parabola-lattice'](Object.assign({},m,{task:tt})));if(W.some(w=>!z3Nice(w))||parseInt(W[1])>70||parseInt(W[0])<3||parseInt(W[2])<3)continue;
    const want=W[task];const aT=z3A(an,ad),lT=lineStr(k,b),f=x=>a*x*x,g=x=>k*x+b;
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフ、直線ℓは一次関数 '+lT+' のグラフを表している。曲線fと直線ℓの交点のうち、x座標が負の数である点をA、正の数である点をBとする。';
    const prompt=['曲線f上にあり、x座標が点Aのx座標以上、点Bのx座標以下である点のうち、x座標、y座標がともに整数である点は何個あるか。','曲線fと直線ℓで囲まれた図形の周上または内部にあり、x座標、y座標がともに整数である点は何個あるか。','曲線fと直線ℓで囲まれた図形の内部にあり、x座標、y座標がともに整数である点は何個あるか。ただし、周上の点はふくまないものとする。'][task];
    const qx='x²'+(q-p>0?' − '+z3C(q-p,'x'):' + '+z3C(p-q,'x'))+' − '+(p*q)+' = 0';
    const s1=aT+'x² = '+z3L(k,b,'x')+(a===1?' を移項して':' の両辺に '+toFr(1/a)+' をかけて移項すると')+' '+qx+'、(x + '+p+')(x − '+q+') = 0 より、点Aのx座標は −'+p+'、点Bのx座標は '+q+'。';let ex;
    if(task===0){const xs=[];for(let x=-p;x<=q;x++)if(Number.isInteger(Math.round(f(x)*1e9)/1e9))xs.push(x);ex=s1+'−'+p+' ≦ x ≦ '+q+' の整数 x について y = '+aT+'x² を計算すると、y が整数になるのは x = '+xs.map(x=>toFr(x)).join('、')+' のとき（y = '+xs.map(x=>toFr(f(x))).join('、')+'）。答え '+want}
    else{const parts=[],cnts=[];for(let x=task===1?-p:-p+1;x<=(task===1?q:q-1);x++){const lo=f(x),hi=g(x);const c=task===1?hi-Math.ceil(lo-1e-9)+1:hi-Math.floor(lo+1e-9)-1;cnts.push(c);parts.push('x = '+toFr(x)+' のとき '+toFr(lo)+(task===1?' ≦ y ≦ ':' ＜ y ＜ ')+toFr(hi)+' で '+c+'個')}
     ex=s1+(task===1?'−'+p+' ≦ x ≦ '+q:'−'+p+' ＜ x ＜ '+q)+' の整数 x について、y は曲線fの値'+(task===1?'以上':'より大きく')+'、直線ℓの値'+(task===1?'以下':'より小さい')+'。'+'<br>'+parts.join('<br>')+'<br>合計 '+cnts.join(' + ')+' = '+cnts.reduce((s,v)=>s+v,0)+'（個）。答え '+want}
    const pts={O:[0,0],A:[-p,f(-p)],B:[q,f(q)]};
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[[k,b,'ℓ']],[],[[a,'f']],{off:{A:[-14,-6]}}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-line-translate',label:'一次関数・平行な2直線と四角形',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'平行な直線は傾きが等しい。2直線と座標軸でできる四角形は、大きい直角三角形から小さい直角三角形を取り除いて面積を求める。2つの直角三角形は相似なので、面積の比から相似比を求める。',year:2023,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);const KS=[[1,1],[2,1],[3,1],[1,2],[3,2],[2,3]];
   for(let tries=0;tries<400;tries++){const KK=KS[H.R(0,5)],k=KK[0]/KK[1];const c=H.R(2,8);const K=[3,8][H.R(0,1)];const e=H.R(c+1,3*c),e0=H.R(c+1,c+8),s=H.R(1,6),ys=e0-k*s;if(!Number.isInteger(ys)||ys===0||e===2*c||e===3*c)continue;
    const m={task,k:KK,c,s,ys,e,K};const W=[0,1,2].map(tt=>SOLVE['xt-fn-line-translate'](Object.assign({},m,{task:tt})));if(W.some(w=>!z3Nice(w))||!z3Nice(toFr(c/k))||!z3Nice(toFr(e/k)))continue;
    const want=W[task],r=Math.round(Math.sqrt(K+1)),e2=r*c,lT=lineStr(-k,c);
    const base='右の図で、点Oは原点、直線ℓは一次関数 '+lT+' のグラフを表している。直線ℓとx軸、y軸との交点をそれぞれA、Bとする。直線mは直線ℓに平行な直線で、y軸との交点のy座標は '+c+' より大きい。直線mとx軸、y軸との交点をそれぞれC、Dとする。座標軸の1目もりを1cmとする。';
    const prompt=['直線mが点 ('+s+', '+toFr(ys)+') を通るとき、直線mの式を求めよ。','点Dのy座標が '+e+' のとき、四角形ABDCの面積は何cm²か。','四角形ABDCの面積が、△OABの面積の '+K+' 倍になるとき、直線mの式を求めよ。'][task];let ex;
    if(task===0)ex='直線mは直線ℓに平行なので、傾きは '+toFr(-k)+'。式を y = '+z3C(-k,'x')+' + b とおき、x = '+s+'、y = '+toFr(ys)+' を代入すると、'+toFr(ys)+' = '+toFr(-k)+' × '+s+' + b、b = '+toFr(e0)+'。答え '+want;
    else if(task===1)ex='直線ℓの式で y = 0 とすると x = '+toFr(c/k)+' なので A('+toFr(c/k)+', 0)、B(0, '+c+')。直線mの傾きも '+toFr(-k)+' で、D(0, '+e+') を通るので式は '+lineStr(-k,e)+'、y = 0 とすると x = '+toFr(e/k)+' なので C('+toFr(e/k)+', 0)。四角形ABDC = △OCD − △OAB = 1/2 × '+toFr(e/k)+' × '+e+' − 1/2 × '+toFr(c/k)+' × '+c+' = '+toFr(e*e/k/2)+' − '+toFr(c*c/k/2)+' = '+toFr((e*e-c*c)/k/2)+' (cm²)。答え '+want;
    else ex='ℓ ∥ m なので、△OABと△OCDで ∠AOB = ∠COD = 90°、∠OAB = ∠OCD（同位角）となり、△OAB ∽ △OCD。四角形ABDC = △OCD − △OAB なので、△OCDの面積は△OABの面積の '+K+' + 1 = '+(K+1)+' 倍。相似な図形の面積の比は相似比の2乗に等しく、'+(K+1)+' = '+r+'² なので、相似比は 1 : '+r+'。B(0, '+c+') より OD = '+r+' × '+c+' = '+e2+'、D(0, '+e2+')。直線mは傾き '+toFr(-k)+'、切片 '+e2+'。答え '+want;
    const ee=task===0?e0:task===1?e:e2;const pts={O:[0,0],A:[c/k,0],B:[0,c],C:[ee/k,0],D:[0,ee]};
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===1?'number':'expression',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[[-k,c,'ℓ'],[-k,ee,'m']],[],[],{off:{A:[-4,16],C:[-4,16],B:[-16,4],D:[-16,4]}}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-line-equal-area',label:'一次関数・面積が等しい三角形をつくる点',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'底辺を決めて高さで面積を表す。y軸上の点なら、y軸上の辺を底辺とみると高さは点Aのx座標。同じ直線上の辺を底辺とみると高さが共通なので、面積が等しいのは底辺が等しいとき。',year:2021,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);const KS=[[1,1],[2,1],[3,1],[1,2],[1,3],[3,2]],HS=[[1,1],[2,1],[1,2],[3,1]];
   for(let tries=0;tries<400;tries++){const KK=KS[H.R(0,5)],HH=HS[H.R(0,3)],k=KK[0]/KK[1],h=HH[0]/HH[1];const d=H.R(2,12);const xB=d/h,xA=d/(k+h),yA=k*xA;if(k===h||xB>14||yA>14||yA<1.5)continue;
    const m={task,k:KK,h:HH,d};const W=[0,1,2].map(tt=>SOLVE['xt-fn-line-equal-area'](Object.assign({},m,{task:tt})));if(W.some(w=>!z3Nice(w))||!z3Nice(toFr(xA))||!z3Nice(toFr(yA))||!z3Nice(toFr(xB)))continue;
    const want=W[task],lT=lineStr(k,0),mT=lineStr(-h,d),S=xB*yA/2,yP=2*S/xA,Q=[2*xA-xB,2*yA];
    const base='右の図で、点Oは原点、直線ℓは一次関数 '+lT+' のグラフ、直線mは一次関数 '+mT+' のグラフを表している。直線ℓと直線mの交点をA、直線mとx軸との交点をBとし、点Oと点Bを結ぶ。';
    const prompt=['点Bを通り、直線ℓに平行な直線の式を求めよ。','y軸上にあり、y座標が正の数である点をPとし、点Aと点Pを結ぶ。△OAPの面積が△OABの面積と等しくなるとき、点Pの座標を求めよ。','直線m上にあり、x座標が点Aのx座標より小さい点をQとし、点Oと点Qを結ぶ。△OAQの面積が△OABの面積と等しくなるとき、点Qの座標を求めよ。'][task];
    const sB='直線mの式で y = 0 とすると、0 = '+z3L(-h,d,'x')+' より x = '+toFr(xB)+' なので B('+toFr(xB)+', 0)。';
    const sA=z3L(k,0,'x')+' = '+z3L(-h,d,'x')+' を解くと、'+z3C(k+h,'x')+' = '+d+'、x = '+d+' × '+toFr(1/(k+h))+' = '+toFr(xA)+'、y = '+toFr(yA)+' なので A('+toFr(xA)+', '+toFr(yA)+')。';let ex;
    if(task===0)ex=sB+'直線ℓに平行なので傾きは '+toFr(k)+'。式を y = '+z3C(k,'x')+' + b とおき、点Bの座標を代入すると、0 = '+toFr(k)+' × '+toFr(xB)+' + b、b = '+toFr(-k*xB)+'。答え '+want;
    else if(task===1)ex=sB+sA+'△OAB = 1/2 × OB × (点Aのy座標) = 1/2 × '+toFr(xB)+' × '+toFr(yA)+' = '+toFr(S)+'。△OAPは、OPを底辺とみると、高さは点Aのx座標 '+toFr(xA)+' になる。1/2 × OP × '+toFr(xA)+' = '+toFr(S)+' より、OP = '+toFr(S)+' × 2 × '+toFr(1/xA)+' = '+toFr(yP)+'。答え '+want;
    else ex=sB+sA+'△OAQと△OABは、底辺をそれぞれAQ、ABとみると、どちらも直線m上にあるので高さ（点Oと直線mとの距離）が等しい。よって面積が等しくなるのは AQ = AB のときで、点Qは点Aについて点Bと反対側にあるから、点Aは線分QBの中点になる。点Qのx座標を q とすると、(q + '+toFr(xB)+') × 1/2 = '+toFr(xA)+' より q = '+toFr(2*xA)+' − '+toFr(xB)+' = '+toFr(Q[0])+'。y座標は '+toFr(yA)+' × 2 − 0 = '+toFr(Q[1])+'。答え '+want;
    const pts={O:[0,0],A:[xA,yA],B:[xB,0]};const edges=[];if(task===1){pts.P=[0,yP];edges.push(['A','P'])}if(task===2){pts.Q=Q;edges.push(['O','Q'])}
    const lines=[[k,0,'ℓ'],[-h,d,'m']];if(task===0)lines.push([k,-k*xB,'']);
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'expression':'coordinate',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,lines,edges,[],{off:{B:[2,16],P:[-16,-4],A:[6,-6]}}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-moving-time',label:'一次関数・y軸上を動く点と面積の比',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'t秒後の点Pのy座標は t。x軸に平行な直線と2直線の交点のx座標を t の式で表し、線分の長さはx座標の差で求める。QR ∥ BC なので△AQR ∽ △ABCとなり、面積の比から相似比、相似比から高さの比を求める。',year:2025,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);const KS=[[1,1],[2,1],[1,2],[3,1]];
   for(let tries=0;tries<400;tries++){const K1=KS[H.R(0,3)],K2=KS[H.R(0,3)],k1=K1[0]/K1[1],k2=K2[0]/K2[1];const u=H.R(1,6),v=H.R(1,10);const b1=k1*u,d=k2*v;if(!Number.isInteger(b1)||!Number.isInteger(d))continue;
    const xA=(d-b1)/(k1+k2),Hh=k1*(xA+u);if(!Number.isInteger(Hh)||Hh<3||Hh>12)continue;const s=H.R(1,Hh-1),t1=H.R(1,Hh-1);if(s===t1||s===b1||t1===b1)continue;const L=(u+v)*(Hh-t1)/Hh;
    const RR=[[1,2],[1,3],[2,3],[3,4]][H.R(0,3)],KK=[RR[0]*RR[0],RR[1]*RR[1]-RR[0]*RR[0]];const g=gcd(KK[0],KK[1]);KK[0]/=g;KK[1]/=g;const t2=Hh*(1-RR[0]/RR[1]);const sp=u+v;if(u<.1*sp||v<.1*sp||[s,t1,t2].some(t=>(t-b1)/k1>-.1*sp||(d-t)/k2<.1*sp))continue;
    const m={task,k1:K1,k2:K2,u,v,s,L,K:KK};const W=[0,1,2].map(tt=>SOLVE['xt-fn-moving-time'](Object.assign({},m,{task:tt})));if(W.some(w=>!z3Nice(w))||!z3Nice(toFr(L))||!z3Nice(toFr(xA)))continue;
    const want=W[task],lT=lineStr(k1,b1),mT=lineStr(-k2,d),Kt=ft(KK);
    const base='右の図で、点Oは原点、直線ℓは一次関数 '+lT+' のグラフ、直線mは一次関数 '+mT+' のグラフを表している。直線ℓと直線mの交点をA、直線ℓ、直線mとx軸との交点をそれぞれB、Cとする。点Pは原点Oを出発し、y軸上を正の向きに毎秒1cmの速さで、y座標が点Aのy座標と等しくなるまで動く。点Pを通りx軸に平行な直線と直線ℓ、直線mとの交点をそれぞれQ、Rとする。座標軸の1目もりを1cmとする。';
    const prompt=['点Pが原点Oを出発してから '+s+' 秒後の線分QRの長さは何cmか。','線分QRの長さが '+toFr(L)+' cm になるのは、点Pが原点Oを出発してから何秒後か。','点Qと点B、点Rと点Cをそれぞれ結ぶ。△AQRの面積が台形QBCRの面積の '+Kt+' 倍になるのは、点Pが原点Oを出発してから何秒後か。'][task];
    const xq=t=>z3L(1/k1,-b1/k1,t),xr=t=>z3L(-1/k2,d/k2,t);let ex;
    if(task===0){const q=(s-b1)/k1,r=(d-s)/k2;ex=s+' 秒後の点Pは (0, '+s+')。点Qは直線ℓ上で y座標が '+s+' なので、'+s+' = '+z3L(k1,b1,'x')+'、'+z3C(k1,'x')+' = '+toFr(s-b1)+'、x = '+toFr(s-b1)+' × '+toFr(1/k1)+' = '+toFr(q)+'。点Rは直線m上で y座標が '+s+' なので、'+s+' = '+z3L(-k2,d,'x')+'、'+z3C(k2,'x')+' = '+toFr(d-s)+'、x = '+toFr(d-s)+' × '+toFr(1/k2)+' = '+toFr(r)+'。QR = '+toFr(r)+' − '+z3P(q)+' = '+toFr(r-q)+' (cm)。答え '+want}
    else if(task===1){const c1=-1/k1-1/k2,c0=d/k2+b1/k1;ex='t 秒後の点Pは (0, t)。点Qは直線ℓ上で y座標が t なので、t = '+z3L(k1,b1,'x')+' より x = '+xq('t')+'。点Rは直線m上で y座標が t なので、t = '+z3L(-k2,d,'x')+' より x = '+xr('t')+'。QR = ('+xr('t')+') − ('+xq('t')+') = '+z3L(c1,c0,'t')+'。これが '+toFr(L)+' に等しいので、'+z3L(c1,c0,'t')+' = '+toFr(L)+'、'+z3C(c1,'t')+' = '+toFr(L-c0)+'、t = '+toFr(L-c0)+' × '+z3P(1/c1)+' = '+toFr(t1)+'。答え '+want}
    else ex='2式を連立すると、'+z3L(k1,b1,'x')+' = '+z3L(-k2,d,'x')+' より x = '+toFr(xA)+'、y = '+Hh+' なので A('+toFr(xA)+', '+Hh+')。QR ∥ BC なので △AQR ∽ △ABC。△AQR : 台形QBCR = '+KK[0]+' : '+KK[1]+' より、△AQR : △ABC = '+KK[0]+' : '+(KK[0]+KK[1])+' = '+RR[0]+'² : '+RR[1]+'² なので、相似比は '+RR[0]+' : '+RR[1]+'。点Pが t 秒後に (0, t) にあるとすると、点Aと直線QRの距離は '+Hh+' − t、点Aと直線BC（x軸）の距離は '+Hh+' なので、('+Hh+' − t) : '+Hh+' = '+RR[0]+' : '+RR[1]+'、'+Hh+' − t = '+Hh+' × '+RR[0]+'/'+RR[1]+' = '+toFr(Hh*RR[0]/RR[1])+'、t = '+toFr(t2)+'。答え '+want;
    const tt=task===0?s:task===1?t1:t2,q=(tt-b1)/k1,r=(d-tt)/k2;const pts={O:[0,0],A:[xA,Hh],B:[-u,0],C:[v,0],P:[0,tt],Q:[q,tt],R:[r,tt]};const edges=[['Q','R']];if(task===2)edges.push(['B','C']);
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[[k1,b1,'ℓ'],[-k2,d,'m']],edges,[],{off:{B:[-6,16],C:[-2,16],Q:[-16,-4],R:[6,-4],P:[4,-5],A:[-4,-10]}}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-equidistant',label:'y＝ax²・2点から等しい距離のy軸上の点',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'2点間の距離は、x座標の差とy座標の差を2辺とする直角三角形で三平方の定理を使って表す。PA = PB のときは PA² = PB² として、点Pのy座標を t とおいた方程式をつくる。t² の項は両辺で消えるので一次方程式になる。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,4],[2,1],[1,3]][H.R(0,4)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(1,6),q=H.R(1,6);if(p===q)continue;
    const yA=a*p*p,yB=a*q*q;if(!Number.isInteger(yA)||!Number.isInteger(yB)||yA>36||yB>36)continue;
    const m={task,a:[an,ad],p,q};if([0,1,2].some(tt=>!z3Nice(SOLVE['xt-fn-parabola-equidistant'](Object.assign({},m,{task:tt})))))continue;
    const k=a*(q-p),c=a*p*q,LA=yA*yA+p*p,LB=yB*yB+q*q;let K=2*(yB-yA),D=LB-LA;if(K<0){K=-K;D=-D}const t=D/K;if(Math.abs(t-c)<1e-9||Math.abs(t)>60||!z3Nice(toFr(t)))continue;
    const want=SOLVE['xt-fn-parabola-equidistant'](m),aT=z3A(an,ad);
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。2点A、Bはともに曲線f上にあり、点Aのx座標は −'+p+'、点Bのx座標は '+q+' である。';
    const prompt=['2点A、Bを通る直線の式を求めよ。','y軸上にあり、PA = PB となる点をPとする。点Pの座標を求めよ。','y軸上にあり、PA = PB となる点をPとし、点Pと点A、点Pと点B、点Aと点Bをそれぞれ結ぶ。座標軸の1目もりを1cmとするとき、△PABの面積は何cm²か。'][task];
    const sA='y = '+aT+'x² に x = −'+p+'、x = '+q+' をそれぞれ代入すると、A(−'+p+', '+yA+')、B('+q+', '+yB+')。';
    const sL='直線ABの傾きは ('+yB+' − '+yA+')/{'+q+' − (−'+p+')} = '+toFr(yB-yA)+'/'+(p+q)+' = '+toFr(k)+'。式を y = '+z3C(k,'x')+' + b とおいて点Bの座標を代入すると、'+yB+' = '+toFr(k)+' × '+q+' + b、b = '+toFr(c)+'。';
    const sP='点Pの座標を (0, t) とする。PA² = {0 − (−'+p+')}² + (t − '+yA+')² = '+p+'² + (t − '+yA+')²、PB² = (0 − '+q+')² + (t − '+yB+')² = '+q+'² + (t − '+yB+')²。PA = PB より PA² = PB² なので、'+p+'² + (t − '+yA+')² = '+q+'² + (t − '+yB+')²。展開すると t² − '+(2*yA)+'t + '+LA+' = t² − '+(2*yB)+'t + '+LB+'。t² の項を消して整理すると '+K+'t = '+toFr(D)+'、t = '+toFr(D)+' × 1/'+K+' = '+toFr(t)+'。';
    let ex;
    if(task===0)ex=sA+sL+'答え '+want;
    else if(task===1)ex=sA+sP+'答え '+want;
    else{const hi=Math.max(t,c),lo=Math.min(t,c);ex=sA+sP+'P(0, '+toFr(t)+')。'+sL+'直線ABとy軸との交点をCとすると C(0, '+toFr(c)+') で、PC = '+toFr(hi)+' − '+z3P(lo)+' = '+toFr(hi-lo)+' (cm)。△PAB = △PAC + △PBC = 1/2 × '+toFr(hi-lo)+' × '+p+' + 1/2 × '+toFr(hi-lo)+' × '+q+' = '+toFr((hi-lo)*(p+q)/2)+' (cm²)。答え '+want}
    const pts={O:[0,0],A:[-p,yA],B:[q,yB]};const edges=[];if(task>0){pts.P=[0,t];edges.push(['P','A'],['P','B'])}if(task===2){edges.push(['A','B']);pts.C=[0,c]}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'expression':task===1?'coordinate':'number',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[],edges,[[a,'f']]),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-hseg-line',label:'y＝ax²・x軸に平行な直線と2点を通る直線',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'x軸に平行な直線上の点はy座標が等しい。点Pのx座標を t とおくと、点Qのy座標も at² になるので、直線の式に代入して点Qのx座標を t の式で表す。線分PQの長さはx座標の差で表し、二次方程式をつくって、範囲に合う解を選ぶ。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,4],[2,1],[1,3]][H.R(0,4)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(1,5),q=H.R(p+1,8),s=H.R(1,q-1),t0=H.R(Math.max(1,q-p+1),q);
    if(t0>=q||t0===p||s===p)continue;const yA=a*p*p,yB=a*q*q;if(!Number.isInteger(yA)||!Number.isInteger(yB)||yB>40)continue;
    const L=(q-t0)*(t0+p)/(q-p);const m={task,a:[an,ad],p,q,s,L};if(!z3Nice(toFr(L))||!z3Nice(toFr(a*s*s)))continue;
    if([0,1,2].some(tt=>!z3Nice(SOLVE['xt-fn-parabola-hseg-line'](Object.assign({},m,{task:tt})))))continue;
    const want=SOLVE['xt-fn-parabola-hseg-line'](m),aT=z3A(an,ad),k=a*(q-p),c=a*p*q,B1=q-p,t1=B1-t0,C0=L*B1-p*q;
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。2点A、Bはともに曲線f上にあり、点Aのx座標は −'+p+'、点Bのx座標は '+q+' である。直線ℓは2点A、Bを通る直線である。点Pは曲線f上にあり、x座標は0より大きく '+q+' より小さい。点Pを通りx軸に平行な直線と直線ℓとの交点をQとする。';
    const prompt=['直線ℓの式を求めよ。','点Pのx座標が '+s+' のとき、点Qの座標を求めよ。','座標軸の1目もりを1cmとする。線分PQの長さが '+toFr(L)+' cm のとき、点Pのx座標を求めよ。'][task];
    const sL='A(−'+p+', '+yA+')、B('+q+', '+yB+') なので、直線ℓの傾きは ('+yB+' − '+yA+')/{'+q+' − (−'+p+')} = '+toFr(k)+'。式を y = '+z3C(k,'x')+' + b とおいて点Bの座標を代入すると、'+yB+' = '+toFr(k)+' × '+q+' + b、b = '+toFr(c)+'。';
    const lT=lineStr(k,c);let ex;
    if(task===0)ex=sL+'答え '+want;
    else if(task===1){const Y=a*s*s,xq=(Y-c)/k;ex='直線ℓの式は '+lT+'。x = '+s+' のとき、点Pのy座標は '+(aT?aT+'× ':'')+s+'² = '+toFr(Y)+'。点Qは点Pと y座標が等しいので、直線ℓの式に y = '+toFr(Y)+' を代入すると、'+toFr(Y)+' = '+z3L(k,c,'x')+'、'+z3C(k,'x').trim()+' = '+toFr(Y-c)+(Math.abs(k-1)<1e-12?'':'、x = '+toFr(Y-c)+' × '+toFr(1/k)+' = '+toFr(xq))+'。答え '+want}
    else{const fq=B1===1?'t² − '+(p*q):'(t² − '+(p*q)+')/'+B1;
     ex='直線ℓの式は '+lT+'。点Pのx座標を t とすると P(t, '+z3C(a,'t²')+')。点Qのy座標も '+z3C(a,'t²')+' なので、'+z3C(a,'t²')+' = '+z3L(k,c,'x')+'、'+z3C(k,'x').trim()+' = '+z3C(a,'t²')+' − '+toFr(c)+(Math.abs(k-1)<1e-12?'':'、x = ('+z3C(a,'t²')+' − '+toFr(c)+') × '+toFr(1/k)+' = '+fq)+'。点Pは直線ℓより下にあるので、点Qは点Pの左にあり、PQ = t − '+(B1===1?'(t² − '+(p*q)+')':fq)+'。PQ = '+toFr(L)+' より、'+(B1===1?'':'両辺に '+B1+' をかけて ')+z3C(B1,'t').trim()+' − (t² − '+(p*q)+') = '+toFr(L*B1)+'、t² − '+z3C(B1,'t').trim()+' − '+toFr(-C0)+' = 0、'+g6Fac('t',t0)+g6Fac('t',t1)+' = 0、t = '+t0+'、'+toFr(t1)+'。0 ＜ t ＜ '+q+' より t = '+t0+'。答え '+want}
    const T=task===1?s:task===2?t0:null;const pts={O:[0,0],A:[-p,yA],B:[q,yB]};const edges=[];if(T!=null){pts.P=[T,a*T*T];pts.Q=[(a*T*T-c)/k,a*T*T];edges.push(['P','Q'])}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'expression':task===1?'coordinate':'number',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[[k,c,'ℓ']],edges,[[a,'f']]),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-line-min-path',label:'一次関数・AP＋PBが最短になる点',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'y軸について点Bと対称な点Cをとると PB = PC なので、AP + PB = AP + PC。これが最も短くなるのは、点Pが線分AC上にあるとき。直線ACの式を求め、y軸との交点を考える。三角形の面積は、x軸上に底辺がある2つの三角形の差で求める。',year:2025,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const K=[[1,2],[1,1],[2,1],[3,2],[1,3],[2,3],[3,4],[3,1],[4,3]][H.R(0,8)];const kn=K[0],kd=K[1],k=kn/kd,b=H.R(2,12),xB=b/k;if(!Number.isInteger(xB)||xB>16||xB<2)continue;
    const s=H.R(1,xB-1),yA=b-k*s;if(!Number.isInteger(yA)||yA<=0)continue;const u1=H.R(-4,xB),u2=H.R(u1+1,xB+3);
    const m={task,k:[kn,kd],b,s,u1,u2};if(!z3Nice(toFr(b-k*u1))||!z3Nice(toFr(b-k*u2)))continue;if([0,1,2].some(tt=>!z3Nice(SOLVE['xt-fn-line-min-path'](Object.assign({},m,{task:tt})))))continue;
    const yP=yA*xB/(s+xB),kc=yA/(s+xB);if(!z3Nice(toFr(yP))||!z3Nice(toFr(kc)))continue;
    const want=SOLVE['xt-fn-line-min-path'](m),lT=lineStr(-k,b);
    const base='右の図で、点Oは原点、直線ℓは一次関数 '+lT+' のグラフを表している。直線ℓとx軸との交点をBとする。点Aは直線ℓ上にあり、x座標は '+s+' である。点Pはy軸上の点で、点Aと点P、点Pと点Bをそれぞれ結ぶ。';
    const prompt=['一次関数 '+lT+' について、xの変域が '+toFr(u1)+' ≦ x ≦ '+toFr(u2)+' のとき、yの変域を求めよ。','AP + PB の長さが最も短くなるとき、点Pの座標を求めよ。','座標軸の1目もりを1cmとする。AP + PB の長さが最も短くなるとき、△ABPの面積は何cm²か。'][task];
    const yv=x=>toFr(-k)+' × '+(x<0?'('+toFr(x)+')':toFr(x))+' + '+b,sP='直線ℓの式で y = 0 とすると 0 = '+z3C(-k,'x')+' + '+b+'、x = '+xB+' なので B('+xB+', 0)。x = '+s+' のとき y = '+yv(s)+' = '+toFr(yA)+' なので A('+s+', '+toFr(yA)+')。y軸について点Bと対称な点をCとすると C(−'+xB+', 0) で、PB = PC。AP + PB = AP + PC なので、これが最も短くなるのは、点Pが線分AC上にあるときである。直線ACの傾きは ('+toFr(yA)+' − 0)/{'+s+' − (−'+xB+')} = '+toFr(kc)+'。式を y = '+z3C(kc,'x')+' + e とおいて点Cの座標を代入すると、0 = '+toFr(kc)+' × (−'+xB+') + e、e = '+toFr(yP)+'。点Pは直線ACとy軸との交点なので、P(0, '+toFr(yP)+')。';
    let ex;
    if(task===0){const y1=b-k*u1,y2=b-k*u2;ex='傾きが負の数なので、xの値が増加するとyの値は減少する。x = '+toFr(u1)+' のとき y = '+yv(u1)+' = '+toFr(y1)+'、x = '+toFr(u2)+' のとき y = '+yv(u2)+' = '+toFr(y2)+'。よって '+toFr(y2)+' ≦ y ≦ '+toFr(y1)+'。答え '+want}
    else if(task===1)ex=sP+'答え '+want;
    else ex=sP+'△ABC = 1/2 × '+(2*xB)+' × '+toFr(yA)+' = '+toFr(xB*yA)+'、△PBC = 1/2 × '+(2*xB)+' × '+toFr(yP)+' = '+toFr(xB*yP)+'。点Pは線分AC上にあるので、△ABP = △ABC − △PBC = '+toFr(xB*yA)+' − '+toFr(xB*yP)+' = '+toFr(xB*(yA-yP))+' (cm²)。答え '+want;
    const pts={O:[0,0],A:[s,yA],B:[xB,0]};const edges=[],dashed=[];if(task>0){pts.P=[0,yP];pts.C=[-xB,0];edges.push(['A','P'],['P','B']);dashed.push(['P','C'])}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'expression':task===1?'coordinate':'number',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[[-k,b,'ℓ']],edges,[],{dashed,off:{B:[2,16],C:[-6,16]}}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-updown',label:'y＝ax²・上に開く放物線と下に開く放物線',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'y＝ax²（a＜0）のグラフは下に開くので、xの変域に0をふくむとき y の最大値は 0。直線と曲線の交点のx座標は、2つの式を連立した二次方程式の解で、1つの解がわかっていれば因数分解で残りの解が求められる。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,4],[2,1]][H.R(0,3)],B=[[1,1],[1,2],[1,4],[2,1],[1,3]][H.R(0,4)];const an=A[0],ad=A[1],bn=B[0],bd=B[1],a=an/ad,b=bn/bd;
    const p=H.R(1,6),q=H.R(1,6),s=H.R(-6,-1),u=H.R(1,6);if(-s===u)continue;const yA=a*p*p,yB=-b*q*q;if(!Number.isInteger(yA)||!Number.isInteger(yB)||yA>36||yB<-36)continue;
    const k=(yB-yA)/(p+q),c=yA+k*p;if(Math.abs(c)<1e-9)continue;const xC=c/(b*q);if(Math.abs(xC-q)<1e-9||Math.abs(xC)>12||Math.abs(b*xC*xC)>60)continue;
    const m={task,a:[an,ad],b:[bn,bd],p,q,s,u};if(!z3Nice(toFr(b*s*s))||!z3Nice(toFr(b*u*u))||!z3Nice(toFr(k/b))||!z3Nice(toFr(c/b)))continue;if([0,1,2].some(tt=>!z3Nice(SOLVE['xt-fn-parabola-updown'](Object.assign({},m,{task:tt})))))continue;
    const want=SOLVE['xt-fn-parabola-updown'](m),aT=z3A(an,ad),bT=z3A(-bn,bd);
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフ、曲線gは関数 y = '+bT+'x² のグラフを表している。点Aは曲線f上にあり、x座標は −'+p+' である。点Bは曲線g上にあり、x座標は '+q+' である。';
    const prompt=['関数 y = '+bT+'x² について、xの変域が '+toFr(s)+' ≦ x ≦ '+u+' のとき、yの変域を求めよ。','2点A、Bを通る直線の式を求めよ。','直線ABと曲線gとの交点のうち、点Bと異なる点をCとする。点Cの座標を求めよ。'][task];
    const sL='y = '+aT+'x² に x = −'+p+' を代入して A(−'+p+', '+yA+')、y = '+bT+'x² に x = '+q+' を代入して B('+q+', '+toFr(yB)+')。直線ABの傾きは ('+toFr(yB)+' − '+yA+')/{'+q+' − (−'+p+')} = '+toFr(yB-yA)+'/'+(p+q)+' = '+toFr(k)+'。式を y = '+z3C(k,'x')+' + e とおいて点Aの座標を代入すると、'+yA+' = '+toFr(k)+' × (−'+p+') + e、e = '+toFr(c)+'。';
    let ex;
    if(task===0){const far=-s>u?s:u,fs=-b*s*s,fu=-b*u*u;ex='y = '+bT+'x² のグラフは下に開いている。xの変域に0がふくまれるので、x = 0 のとき y は最大値 0 をとる。x = '+toFr(s)+' のとき y = '+toFr(fs)+'、x = '+u+' のとき y = '+toFr(fu)+' で、絶対値が大きい x = '+toFr(far)+' のとき y は最小値 '+toFr(-b*far*far)+' をとる。答え '+want}
    else if(task===1)ex=sL+'答え '+want;
    else ex=sL+'直線ABの式は '+lineStr(k,c)+'。曲線gとの交点のx座標は、'+bT+'x² = '+z3L(k,c,'x')+' の解である。移項して両辺に '+z3P(-1/b)+' をかけると、'+g6Poly([[1,'x²'],[k/b,'x'],[c/b,'']])+' = 0。x = '+q+' は点Bのx座標なので、左辺は x − '+q+' を因数にもち、'+g6Fac('x',q)+g6Fac('x',xC)+' = 0。点Cのx座標は '+toFr(xC)+'、y座標は '+z3P(-b)+' × '+z3P(xC)+'² = '+toFr(-b*xC*xC)+'。答え '+want;
    const pts={O:[0,0],A:[-p,yA],B:[q,yB]};const edges=[];if(task===1)edges.push(['A','B']);if(task===2){pts.C=[xC,-b*xC*xC];const o=['A','B','C'].sort((u,v)=>pts[u][0]-pts[v][0]);edges.push([o[0],o[2]])}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'expression':task===1?'expression':'coordinate',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[],edges,[[a,'f'],[-b,'g']],{extra:task===0?[[s,-b*s*s],[u,-b*u*u]]:[]}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-quad-to-tri',label:'y＝ax²・四角形と面積の等しい三角形',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'四角形は対角線で2つの三角形に分けて面積を求める。四角形と面積が等しい三角形は、1つの頂点を対角線に平行な直線上で動かしてつくる（等積変形）。平行な直線は傾きが等しいことを使って式を求め、x軸との交点を考える。',year:2022,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,4],[2,1],[1,3]][H.R(0,4)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(1,6),q=H.R(1,6);if(p===q)continue;
    const yA=a*p*p,yB=a*q*q;if(!Number.isInteger(yA)||!Number.isInteger(yB)||yA>36||yB>40)continue;
    const m={task,a:[an,ad],p,q};if([0,1,2].some(tt=>!z3Nice(SOLVE['xt-fn-parabola-quad-to-tri'](Object.assign({},m,{task:tt})))))continue;
    const k=a*(q-p),c=a*p*q,S1=c*(p+q)/2,S2=q*yB/2,mo=a*q,d=yA+mo*p,xP=-d/mo;if(!z3Nice(toFr(xP))||!z3Nice(toFr(S1))||!z3Nice(toFr(S2)))continue;
    const want=SOLVE['xt-fn-parabola-quad-to-tri'](m),aT=z3A(an,ad);
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。2点A、Bはともに曲線f上にあり、点Aのx座標は −'+p+'、点Bのx座標は '+q+' である。点Bからx軸にひいた垂線とx軸との交点をHとし、点Aと点O、点Oと点H、点Hと点B、点Bと点Aをそれぞれ結ぶ。';
    const prompt=['関数 y = '+aT+'x² について、xの変域が −'+p+' ≦ x ≦ '+q+' のとき、yの変域を求めよ。','座標軸の1目もりを1cmとする。四角形AOHBの面積は何cm²か。','x軸上にあり、x座標が負の数である点をPとし、点Pと点Bを結ぶ。△PHBの面積が四角形AOHBの面積と等しくなるとき、点Pの座標を求めよ。'][task];
    const sA='A(−'+p+', '+yA+')、B('+q+', '+yB+')、H('+q+', 0)。';let ex;
    if(task===0){const far=Math.max(p,q);ex='xの変域に0がふくまれるので、x = 0 のとき y は最小値 0 をとる。x = −'+p+' のとき y = '+yA+'、x = '+q+' のとき y = '+yB+' で、絶対値が大きい x = '+(p>q?'−'+p:q)+' のとき y は最大値 '+toFr(a*far*far)+' をとる。答え '+want}
    else if(task===1)ex=sA+'直線ABの傾きは ('+yB+' − '+yA+')/{'+q+' − (−'+p+')} = '+toFr(k)+' で、式は '+lineStr(k,c)+'。直線ABとy軸との交点をCとすると C(0, '+toFr(c)+')。四角形AOHBを対角線OBで2つの三角形に分ける。△AOB = △AOC + △BOC = 1/2 × '+toFr(c)+' × '+p+' + 1/2 × '+toFr(c)+' × '+q+' = '+toFr(S1)+'、△OHB = 1/2 × '+q+' × '+yB+' = '+toFr(S2)+'。四角形AOHBの面積は '+toFr(S1)+' + '+toFr(S2)+' = '+toFr(S1+S2)+' (cm²)。答え '+want;
    else ex=sA+'四角形AOHBは、対角線OBで△AOBと△OHBに分けられる。点Aを通り直線OBに平行な直線とx軸との交点をPとすると、AP ∥ OB なので、△AOBと△POBは底辺OBが共通で高さが等しく、面積が等しい。よって △PHB = △POB + △OHB = △AOB + △OHB = 四角形AOHB となる。直線OBの傾きは '+yB+' × 1/'+q+' = '+toFr(mo)+'。点Aを通り直線OBに平行な直線の式を y = '+z3C(mo,'x')+' + d とおいて点Aの座標を代入すると、'+yA+' = '+toFr(mo)+' × (−'+p+') + d、d = '+toFr(d)+'。y = 0 とすると、0 = '+z3L(mo,d,'x')+(Math.abs(mo-1)<1e-12?'、x = '+toFr(xP):'、'+z3C(mo,'x').trim()+' = −'+toFr(d)+'、x = −'+toFr(d)+' × '+toFr(1/mo)+' = '+toFr(xP))+'。答え '+want;
    const pts={O:[0,0],A:[-p,yA],B:[q,yB],H:[q,0]};const edges=[['A','O'],['O','H'],['H','B'],['B','A']],dashed=[];if(task===2){pts.P=[xP,0];edges.push(['P','B']);dashed.push(['A','P'],['O','B'])}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'expression':task===1?'number':'coordinate',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[],edges,[[a,'f']],{dashed,off:{H:[2,16],P:[-6,16]}}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-rect-moving-area',label:'一次関数・長方形の辺上を動く点と面積',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'点Pがどの辺の上にあるかで場合を分け、それぞれ点Pの座標を t で表す。△POBの面積は、点Pが辺OA上のときはOPを底辺、辺AB上のときはPBを底辺と見ると、どちらも t の一次式になる。面積が決まった値になる t は、それぞれの場合の式から求め、その場合の t の範囲に入るかを確かめる。',year:2025,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const a=H.R(4,10),b=H.R(4,10);if(a===b)continue;const half=a*b/2,K=H.R(2,Math.ceil(half)-1),s=H.R(0,1)?H.R(1,a-1):H.R(a+1,a+b-1);if(K>=half)continue;
    const t1=2*K/b,t2=a+b-2*K/a;if(!(t1>0&&t1<a&&t2>a&&t2<a+b))continue;
    const m={task,a,b,s,K};const W=[0,1,2].map(tt=>SOLVE['xt-fn-rect-moving-area'](Object.assign({},m,{task:tt})));if(W.some(w=>!z3Nice(w)))continue;
    const want=W[task];
    const base='右の図で、点Oは原点、点Aの座標は ('+a+', 0)、点Bの座標は ('+a+', '+b+')、点Cの座標は (0, '+b+') であり、四角形OABCは長方形である。点Pは点Oを出発し、長方形の辺上を点A、点Bの順に毎秒1cmの速さで動き、点Bに着いたら止まる。点Pが点Oを出発してから t 秒後の△POBの面積を S cm² とする。座標軸の1目もりを1cmとする。';
    const prompt=['点Pが点Oを出発してから '+s+' 秒後の△POBの面積は何cm²か。','点Pが辺AB上にあるとき、S を t の式で表せ。ただし、点Pが点A、点Bにあるときはのぞく。','S = '+K+' となるのは、点Pが点Oを出発してから何秒後か。すべて求めよ。'][task];
    const onOA='点Pが辺OA上にあるとき（0 ＜ t ≦ '+a+'）、P(t, 0) で、OPを底辺とすると高さは点Bのy座標 '+b+' なので、S = 1/2 × t × '+b+' = '+z3C(b/2,'t')+'。';
    const onAB='点Pが辺AB上にあるとき（'+a+' ≦ t ＜ '+(a+b)+'）、AP = t − '+a+' なので P('+a+', t − '+a+')、PB = '+b+' − (t − '+a+') = '+(a+b)+' − t。PBを底辺とすると高さは点Aのx座標 '+a+' なので、S = 1/2 × ('+(a+b)+' − t) × '+a+' = '+z3L(-a/2,a*(a+b)/2,'t')+'。';
    let ex;
    if(task===0){if(s<a)ex=s+' 秒後、点Pは辺OA上にあり、OP = '+s+' cm なので P('+s+', 0)。OPを底辺とすると、高さは点Bのy座標 '+b+' cm なので、S = 1/2 × '+s+' × '+b+' = '+toFr(s*b/2)+'。答え '+want;
     else ex=s+' 秒後、点Pは OA = '+a+' cm を進んだあと辺AB上を '+(s-a)+' cm 進んでいるので P('+a+', '+(s-a)+')。PB = '+b+' − '+(s-a)+' = '+(a+b-s)+' (cm) で、PBを底辺とすると高さは点Aのx座標 '+a+' cm なので、S = 1/2 × '+(a+b-s)+' × '+a+' = '+toFr(a*(a+b-s)/2)+'。答え '+want}
    else if(task===1)ex=onAB+'答え '+want;
    else ex=onOA+z3C(b/2,'t')+' = '+K+' より t = '+K+' × '+toFr(2/b)+' = '+toFr(t1)+'。これは 0 ＜ t ≦ '+a+' に入る。'+onAB+z3L(-a/2,a*(a+b)/2,'t')+' = '+K+' より '+z3C(a/2,'t')+' = '+toFr(a*(a+b)/2-K)+'、t = '+toFr(a*(a+b)/2-K)+' × '+toFr(2/a)+' = '+toFr(t2)+'。これは '+a+' ≦ t ＜ '+(a+b)+' に入る。答え '+want;
    const tt=task===0?s:task===1?(s>a?s:a+Math.ceil(b/2)):(H.R(0,1)?t1:t2),Pp=tt<=a?[tt,0]:[a,tt-a];const pts={O:[0,0],A:[a,0],B:[a,b],C:[0,b],P:Pp};
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===1?'expression':'number',questionHtml:base+'<br>'+prompt,figureHtml:z3Graph(H,pts,[],[['O','A'],['A','B'],['B','C'],['C','O'],['P','O'],['P','B'],['O','B']],[],{off:{A:[4,16],B:[6,-6],C:[-16,-6],P:Pp[1]===0?[-4,16]:[6,4]},caption:'本文と同じ条件から描いた図。'}),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-two-lines',label:'一次関数・2直線の交点とy軸に平行な線分の比',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'交点は2式を連立して求め、y軸に平行な線分の長さはy座標の差で表して、比の条件から方程式をつくる。',year:2025,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);const A=[[1,1],[2,1],[3,1],[1,2],[3,2],[1,3],[2,3],[4,1]][H.R(0,7)];const an=A[0],ad=A[1];const unit=an+ad;const cs=[];for(let v=4;v<=16;v++)if(v*ad%unit===0)cs.push(v);if(!cs.length)return null;const c=cs[H.R(0,cs.length-1)];const xA=c*ad/unit;
   const aT=ad===1?String(an):an+'/'+ad,aX=ad===1?(an===1?'':String(an)):an+'/'+ad+' ';const yA=c-xA;
   let s=null;for(let tries=0;tries<20&&s===null;tries++){const v=H.R(1,c-1);if(v!==xA&&Number.isInteger(c-v))s=v}if(s===null)return null;
   const K=H.R(1,3);const tN=c*ad,tD=ad+an+K*an;const T=fr(tN,tD),Tv=tN/tD;
   const m={task,a:[an,ad],c,s,K};const want=SOLVE['xt-fn-two-lines'](m);
   const base='右の図で、点Oは原点、直線ℓは一次関数 y = −x + '+c+' のグラフ、直線mは一次関数 y = ax （aは正の数）のグラフを表している。直線ℓと直線mの交点をA、直線ℓとx軸との交点をBとする。';
   const ext='a = '+aT+' とする。線分OB上に点Pをとり、点Pを通りy軸に平行な直線と直線ℓ、直線mとの交点をそれぞれQ、Rとする。ただし、点Pのx座標は点Aのx座標より小さく、0より大きいものとする。';
   const prompt=['a = '+aT+' のとき、点Aの座標を求めよ。','点Aのx座標が '+s+' のとき、直線mの式を求めよ。','QR : RP = '+K+' : 1 となるとき、点Pのx座標を求めよ。'][task];
   const ex=task===0?'y = '+aX+'x と y = −x + '+c+' を連立すると、'+aX+'x = −x + '+c+'。移項して '+((n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?(n===1?'':String(n)):n+'/'+d+' '})(an+ad,ad)+'x = '+c+'、x = '+c+' × '+((n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d})(ad,an+ad)+' = '+xA+'。y = '+aX+'x に代入して y = '+yA+'。答え '+want
    :task===1?'点Aは直線ℓ上にあるので、x = '+s+' のとき y = −'+s+' + '+c+' = '+(c-s)+'。直線mは原点と A('+s+', '+(c-s)+') を通るので、傾きは '+(c-s)+' ÷ '+s+' = '+ft(fr(c-s,s))+'。答え '+want
    :'点Pのx座標を t とすると、Q(t, −t + '+c+')、R(t, '+aX+'t)、P(t, 0)。QR = (−t + '+c+') − '+aX+'t、RP = '+aX+'t。QR = '+(K===1?'':K)+'RP より (−t + '+c+') − '+aX+'t = '+(K===1?'':K+' × ')+aX+'t。移項して '+c+' = '+((n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?(n===1?'':String(n)):n+'/'+d+' '})(tD,ad)+'t、t = '+c+' × '+((n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d})(ad,tD)+' = '+ft(T)+'。0 ＜ t ＜ '+xA+' を満たす。答え '+want;
   const pts={O:[0,0],A:[xA,yA],B:[c,0]};const lines=[[-1,c,'ℓ'],[an/ad,0,'m']];let edges=[];
   if(task===2){const P=[Tv,0],Q=[Tv,c-Tv],R=[Tv,an/ad*Tv];Object.assign(pts,{P,Q,R});edges=[['P','Q']];}
   return {model:Object.assign(m,{baseContext:base,extensionContext:ext,points2d:pts}),answer:{text:want},answerKind:task===1?'expression':'number',questionHtml:base+(task===2?ext:'')+'<br>'+prompt,figureHtml:graph2(H,pts,lines,edges),explanationHtml:ex};}},
  {id:'xt-fn-parabola-rect',label:'関数y＝ax²・y軸について対称な2点でつくる長方形',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'点Pのx座標を t として、長方形の横と縦の長さを t の式で表し、条件から方程式をつくる。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);const A=[[1,4],[1,2],[1,3],[2,3],[1,1],[3,4]][H.R(0,5)];const an=A[0],ad=A[1],a=an/ad;
   const aT=ad===1?(an===1?'':String(an)):an+'/'+ad+' ';
   const okx=[];for(let v=1;v<=8;v++)if(an*v*v%ad===0&&a*v*v<=48)okx.push(v);if(!okx.length)return null;
   const s=okx[H.R(0,okx.length-1)];const L=2*(2*s+a*s*s);
   const m={task,a:[an,ad],s,L};const want=SOLVE['xt-fn-parabola-rect'](m);if(want.includes('NG'))return null;
   const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。点Pは曲線f上にあり、x座標は正の数である。点Pとy軸について対称な点をQとし、点P、Qからx軸にひいた垂線とx軸との交点をそれぞれS、Rとする。';
   const prompt=['点Pのx座標が '+s+' のとき、2点O、Pを通る直線の式を求めよ。','四角形PQRSが正方形になるとき、点Pの座標を求めよ。','座標軸の1目もりを1cmとする。長方形PQRSの周の長さが '+L+' cm のとき、点Pのx座標を求めよ。'][task];
   const t1=2/a,ys=a*s*s;const aM=aT===''?'':aT+'× ';const mulT=ad>1?'両辺に'+ad+'をかけて '+(an===1?'':an)+'t² + '+(2*ad)+'t − '+(ad*L/2)+' = 0。':'';
   const ex=task===0?'x = '+s+' のとき y = '+aM+s+'² = '+toFr(ys)+'。直線OPは原点を通るので y = kx とおくと、'+toFr(ys)+' = k × '+s+' より k = '+toFr(ys/s)+'。答え '+want
    :task===1?'点Pのx座標を t とすると P(t, '+aT+'t²)、Q(−t, '+aT+'t²) なので、PQ = 2t、PS = '+aT+'t²。正方形になるのは PQ = PS のときなので '+aT+'t² = 2t。t > 0 なので両辺を t でわると '+(aT===''?'':aT+'t = 2、')+'t = '+toFr(t1)+'。このとき y = '+aM+(Number.isInteger(t1)?t1:'('+toFr(t1)+')')+'² = '+toFr(a*t1*t1)+'。答え '+want
    :'点Pのx座標を t とすると、PQ = 2t cm、PS = '+aT+'t² cm。周の長さは 2(2t + '+aT+'t²) = '+L+' なので、'+aT+'t² + 2t − '+(L/2)+' = 0。'+mulT+'これを解くと t = '+s+'、'+toFr(-(L/2)/(a*s))+'。t > 0 なので t = '+s+'。答え '+want;
   const T=task===1?t1:s,Y=a*T*T;const pts={O:[0,0],P:[T,Y],Q:[-T,Y],R:[-T,0],S:[T,0]};const edges=task===0?[['O','P']]:[['P','Q'],['Q','R'],['R','S'],['S','P']];if(task===0){delete pts.Q;delete pts.R;delete pts.S}
   return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'expression':'number',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[],edges,[[a,'f']]),explanationHtml:ex};}},
  {id:'xt-fn-parabola-vseg',label:'y＝ax²・y軸に平行な線分の長さ',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'2つのグラフの交点は、式を連立して解く。y軸に平行な線分の長さは、上にある点のy座標から下にある点のy座標をひいて、x座標の式で表す。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<300;tries++){const A=[[1,1],[1,2],[1,4],[2,1],[1,3]][H.R(0,4)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(1,6),q=H.R(1,6);if(p===q||a*q*q>40||a*p*p>40)continue;
    const k=a*(q-p),b=a*p*q;if(!Number.isInteger(2*k)||!Number.isInteger(2*b)||b===0)continue;
    let t=0,L=0;if(task===1){t=H.R(-p+1,q-1);if(t===0)continue;}if(task===2){const c=[];for(let v=1;v<q;v++)if(v>=q-p)c.push(v);if(!c.length)continue;t=c[H.R(0,c.length-1)];L=a*(q-t)*(t+p);if(!Number.isInteger(2*L))continue}
    const m={task,a:[an,ad],p,q,t,L};const want=SOLVE['xt-fn-parabola-vseg'](m);if(want.includes('NG'))continue;
    const aT=ad===1?(an===1?'':String(an)):an+'/'+ad+' ';const sg=v=>v<0?'−'+(-v):String(v);const lT=lineStr(k,b);
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフ、直線ℓは一次関数 '+lT+' のグラフを表している。曲線fと直線ℓの2つの交点のうち、x座標が負の数である点をA、正の数である点をBとする。';
    const ext='曲線f上にあり、x座標が点Aのx座標より大きく点Bのx座標より小さい点をPとし、点Pを通りy軸に平行な直線と直線ℓとの交点をQとする。座標軸の1目もりを1cmとする。';
    const prompt=['2点A、Bの座標をそれぞれ求めよ。',ext+'点Pのx座標が '+sg(t)+' のとき、線分PQの長さは何cmか。',ext+'点Pのx座標が正の数で、線分PQの長さが '+toFr(L)+' cm のとき、点Pのx座標を求めよ。'][task];
    const poly=(v,sum,prod)=>v+'² '+(sum===0?'':(sum>0?'− ':'+ ')+(Math.abs(sum)===1?'':Math.abs(sum))+v+' ')+(prod===0?'':(prod>0?'+ ':'− ')+Math.abs(prod)+' ')+'= 0';
    const fac=(v,r1,r2)=>(r2===0?[r2,r1]:[r1,r2]).map(r=>r===0?v:'('+v+(r>0?' − '+r:' + '+(-r))+')').join('');
    const dv=an===1&&ad===1?'':'両辺を '+toFr(a)+' でわって整理すると ';
    const ex=task===0?'2つの式から y を消去すると '+aT+'x² = '+lT.slice(4)+'。'+dv+poly('x',q-p,-p*q)+'、'+fac('x',-p,q)+' = 0 より x = −'+p+'、'+q+'。それぞれ y = '+aT+'x² に代入して y座標を求める。答え '+want
     :task===1?'x = '+sg(t)+' を y = '+aT+'x² に代入すると、点Pのy座標は '+toFr(a*t*t)+'。'+lT+' に代入すると、点Qのy座標は '+toFr(k*t+b)+'。点Qは点Pの上にあるので PQ = '+toFr(k*t+b)+' − '+toFr(a*t*t)+' = '+toFr(k*t+b-a*t*t)+'（cm）。答え '+want
     :'点Pのx座標を t とすると、点Pのy座標は '+aT+'t²、点Qのy座標は '+lT.slice(4).replace(/x/g,'t')+'。点Qは点Pの上にあるので PQ = ('+lT.slice(4).replace(/x/g,'t')+') − '+aT+'t² = '+toFr(L)+'。'+(dv?'移項して、t² の係数が1になるように整理すると ':'移項して整理すると ')+poly('t',q-p,t*(q-p-t))+'、'+fac('t',t,q-p-t)+' = 0 より t = '+t+(q-p-t===t?'':'、'+sg(q-p-t))+'。t ＞ 0 なので t = '+t+'。答え '+want;
    const pts={O:[0,0],A:[-p,a*p*p],B:[q,a*q*q]};let edges=[];if(task>0){pts.P=[t,a*t*t];pts.Q=[t,k*t+b];edges=[['P','Q']]}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[[k,b,'ℓ']],edges,[[a,'f']]),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-eqprism-edge-point',label:'正三角柱・辺上の点と2つの頂点を結ぶ三角形と三角すい',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'合同な直角三角形から二等辺三角形であることを見つけ、底辺の中点と結んで高さを三平方の定理で求める。錐と柱の体積の比は、底面が共通なら高さの比で決まる。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<300;tries++){const a=[2,4,6,8,10,12][H.R(0,5)];const h=H.R(4,12);const t=H.R(1,h-1);const m={task,a,h,t};const want=SOLVE['xt-sp-eqprism-edge-point'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体ABC－DEFは、△ABCと△DEFが1辺 '+a+' cm の正三角形で、AD = BE = CF = '+h+' cm の正三角柱である。辺BE上にあり、頂点B、頂点Eのいずれにも一致しない点をPとし、BP = '+t+' cm とする。点Pと頂点A、点Pと頂点Cをそれぞれ結ぶ。';
    const prompt=['△APCの面積は何cm²か。','立体P－ABCの体積と、正三角柱ABC－DEFの体積の比を、最も簡単な整数の比で表せ。'][task];
    const q=t*t+3*a*a/4,r=Math.round(Math.sqrt(q));
    const ex=task===0?'辺BEは面ABCに垂直なので∠ABP = ∠CBP = 90°。AB = CB、BPは共通だから △ABP ≡ △CBP となり、AP = CP。AP² = '+a+'² + '+t+'² = '+(a*a+t*t)+'。辺ACの中点をMとすると、△APCは二等辺三角形なので PM ⊥ AC、AM = '+(a/2)+' cm。△APMで PM² = '+(a*a+t*t)+' − '+(a/2)+'² = '+q+'、PM ＞ 0 より PM = '+r+' (cm)。△APC = 1/2 × '+a+' × '+r+' = '+(a/2*r)+' (cm²)。答え '+want
     :'立体P－ABCは、△ABCを底面とし、高さがPB = '+t+' cm の三角すい。正三角柱は、同じ△ABCを底面とし、高さが '+h+' cm。△ABCの面積を S とすると、体積の比は 1/3 × S × '+t+' : S × '+h+' = '+t+' : '+(3*h)+' = '+want+'。答え '+want;
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:task===0?'number':'expression',questionHtml:base+'<br>'+prompt,figureHtml:eqPrismFig(H,a,h,t,task),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-two',label:'関数y＝ax²・2つの放物線とx軸・y軸に平行な線分',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'y軸に平行な線分の長さはy座標の差、x軸に平行な線分の長さはx座標の差で表す。y座標が等しい点のx座標は、y = ax² の式にy座標を代入して求める。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   const PAIRS=[[[1,1],[1,4],2],[[2,1],[1,2],2],[[1,2],[1,8],2],[[4,1],[1,1],2],[[1,1],[1,9],3],[[3,1],[1,3],3],[[9,4],[1,4],3]];
   for(let tries=0;tries<100;tries++){const [A,B,k]=PAIRS[H.R(0,PAIRS.length-1)];const a=A[0]/A[1],b=B[0]/B[1];const s=H.R(1,4);if(a*s*s>36)continue;if(task<2&&!Number.isInteger(2*a*s*s))continue;
    const m={task,a:A,b:B,s};const want=SOLVE['xt-fn-parabola-two'](m);if(want.includes('NG'))continue;
    const cT=(n,d)=>d===1?(n===1?'':String(n)):n+'/'+d+' ';const aT=cT(A[0],A[1]),bT=cT(B[0],B[1]);
    const cf=x=>x===1?'':Number.isInteger(x)?String(x):toFr(x)+' ';const mul=(c,v)=>c===''?v:c.trim()+' × '+v;
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフ、曲線gは関数 y = '+bT+'x² のグラフを表している。曲線f上にあり、x座標が正の数である点をPとする。点Pを通りy軸に平行な直線と曲線gとの交点をQ、点Pを通りx軸に平行な直線と曲線gとの交点のうち、x座標が正の数である点をRとする。座標軸の1目もりを1cmとする。';
    const prompt=['点Pのx座標が '+s+' のとき、線分PQの長さは何cmか。','点Pのx座標が '+s+' のとき、点Rの座標を求めよ。','PQ = PR となるとき、点Pのx座標を求めよ。'][task];
    const Y1=a*s*s,Y2=b*s*s,t2=(k-1)/(a-b);
    const ex=task===0?'x = '+s+' のとき、点Pのy座標は '+mul(aT,s+'²')+' = '+toFr(Y1)+'、点Qのy座標は '+mul(bT,s+'²')+' = '+toFr(Y2)+'。点Pは点Qの上にあるので PQ = '+toFr(Y1)+' − '+toFr(Y2)+' = '+toFr(Y1-Y2)+'（cm）。答え '+want
     :task===1?'点Pのy座標は '+mul(aT,s+'²')+' = '+toFr(Y1)+'。点Rは曲線g上にあり、y座標が '+toFr(Y1)+' なので、'+bT+'x² = '+toFr(Y1)+' より x² = '+toFr(Y1/b)+'。x ＞ 0 なので x = '+toFr(k*s)+'。答え '+want
     :'点Pのx座標を t とすると、P(t, '+aT+'t²)、Q(t, '+bT+'t²) なので、PQ = '+aT+'t² − '+bT+'t² = '+cf(a-b)+'t²（cm）。点Rのx座標は、'+bT+'x² = '+aT+'t² より x² = '+cf(a/b)+'t²、x ＞ 0、t ＞ 0 なので x = '+k+'t。よって PR = '+k+'t − t = '+cf(k-1)+'t（cm）。PQ = PR より '+cf(a-b)+'t² = '+cf(k-1)+'t。t ＞ 0 なので両辺を t でわると '+cf(a-b)+'t = '+(k-1)+'、t = '+toFr(t2)+'。答え '+want;
    const T=task===2?t2:s,Y=a*T*T;const pts={O:[0,0],P:[T,Y],Q:[T,b*T*T],R:[k*T,Y]};let edges=[['P','Q'],['P','R']];
    if(task===0){delete pts.R;edges=[['P','Q']]}if(task===1){delete pts.Q;edges=[['P','R']]}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===1?'coordinate':'number',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[],edges,[[a,'f'],[b,'g']]),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-cube-corner-cut',label:'立方体・1つの頂点に集まる3辺上の点を通る平面で切る',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'切り取られる立体は、頂点Aに集まる3辺が互いに垂直な三角すいになる。切り口の三角形は辺の長さを三平方の定理で求め、体積は直角をつくる2辺を底面、残りの1辺を高さとみる。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<300;tries++){const a=[4,6,8,10,12][H.R(0,4)];let p,q,r;
    if(task===0){p=q=r=2*H.R(1,a/2-1)}else{p=H.R(1,a-1);q=H.R(1,a-1);r=H.R(1,a-1);if(p===q&&q===r)continue;if(p*q*r%6)continue}
    const m={task,a,p,q,r};const want=SOLVE['xt-sp-cube-corner-cut'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体ABCD－EFGHは、1辺の長さが '+a+' cm の立方体である。辺AB上の点をP、辺AD上の点をQ、辺AE上の点をRとし、3点P、Q、Rを通る平面で立方体を切る。';
    const prompt=task===0?'AP = AQ = AR = '+p+' cm のとき、切り口の△PQRの面積は何cm²か。':'AP = '+p+' cm、AQ = '+q+' cm、AR = '+r+' cm のとき、立方体を切ってできる2つの立体のうち、頂点Gをふくむ方の立体の体積は何cm³か。';
    const h=p/2;const co=v=>v===1?'':String(v);
    const ex=task===0?'△APQ、△AQR、△ARPは、どれも直角をはさむ2辺が '+p+' cm の直角二等辺三角形なので合同で、PQ = QR = RP。PQ² = '+p+'² + '+p+'² = '+(2*p*p)+' より PQ = '+p+'√2 (cm)。△PQRは正三角形なので、点Pから辺QRに垂線PMをひくと、点Mは辺QRの中点で QM = '+co(h)+'√2 cm。△PQMで PM² = PQ² − QM² = '+(2*p*p)+' − '+(2*h*h)+' = '+(2*p*p-2*h*h)+' より PM = '+co(h)+'√6 (cm)。面積は 1/2 × '+p+'√2 × '+co(h)+'√6 = '+co(p*h/2)+'√12 = '+co(p*h)+'√3 (cm²)。答え '+want
     :'切り取られる立体は三角すいA－PQRで、辺AB、AD、AEは互いに垂直なので、△APQを底面とすると高さはARになる。体積は 1/3 × (1/2 × '+p+' × '+q+') × '+r+' = '+toFr(p*q*r/6)+' (cm³)。立方体の体積は '+a+'³ = '+(a*a*a)+' (cm³) なので、頂点Gをふくむ方の立体の体積は '+(a*a*a)+' − '+toFr(p*q*r/6)+' = '+toFr(a*a*a-p*q*r/6)+' (cm³)。答え '+want;
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:cubeCutFig(H,a,p,q,r),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parallel-rhombus',label:'一次関数・平行な2直線と平行四辺形',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'平行な直線は傾きが等しい。y軸に平行な2辺をもつ平行四辺形は、y軸上の辺を底辺、点のx座標を高さとみる。ひし形の条件は、となり合う辺の長さが等しいことを三平方の定理で表す。',year:2025,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<300;tries++){const K=[[3,4],[-3,4],[4,3],[-4,3]][H.R(0,3)];const k=K[0]/K[1],den=K[1],c5=Math.abs(K[0])===3?4:3;
    const b1=H.R(2,9);let b2=0,s=0,ys=0,S=0,t=0;
    if(task===0){s=den*H.R(1,2)*(H.R(0,1)?1:-1);ys=H.R(-6,8);if(ys===k*s+b1)continue;if(ys-k*s===b1)continue}
    else{const h=task===2?5*H.R(1,2):H.R(2,8);b2=b1-h;if(b2===0)continue;
     if(task===1){t=den*H.R(1,2);S=h*t;if(Math.abs(k*t+b1)>14)continue}else{t=c5*h/5;}}
    const m={task,k:K,b1,b2,s,ys,S};const want=SOLVE['xt-fn-parallel-rhombus'](m);if(want.includes('NG'))continue;
    const sg=v=>v<0?'−'+(-v):String(v);const l1=lineStr(k,b1),l2=lineStr(k,b2);
    const base='右の図で、点Oは原点、直線ℓは一次関数 '+l1+' のグラフを表している。直線ℓとy軸との交点をAとする。';
    const ext='直線mは一次関数 '+l2+' のグラフで、直線mとy軸との交点をBとする。直線ℓ上にあり、x座標が正の数である点をPとし、点Pを通りy軸に平行な直線と直線mとの交点をQとする。座標軸の1目もりを1cmとする。';
    const prompt=[ '直線ℓに平行で、点C('+sg(s)+', '+sg(ys)+')を通る直線の式を求めよ。',ext+'四角形ABQPの面積が '+S+' cm² のとき、点Pの座標を求めよ。',ext+'四角形ABQPがひし形になるとき、点Pのx座標を求めよ。'][task];
    const h=b1-b2,kT=toFr(k),sp=x=>Number.isInteger(x)?String(x):toFr(x)+' ',kA=sp(Math.abs(k)),q2=sp(1+k*k),q=sp(Math.sqrt(1+k*k)),b2T=b2<0?'('+sg(b2)+')':String(b2);
    const ex=task===0?'直線ℓに平行な直線は傾きが '+kT+' なので、y = '+kT+'x + b とおく。点C('+sg(s)+', '+sg(ys)+')を通るので、'+sg(ys)+' = '+kT+' × '+(s<0?'('+sg(s)+')':s)+' + b、b = '+toFr(ys-k*s)+'。答え '+want
     :task===1?'AP ∥ BQ、AB ∥ PQ なので、四角形ABQPは平行四辺形。AB = '+b1+' − '+b2T+' = '+h+'（cm）を底辺とすると、高さは点Pのx座標になる。点Pのx座標を t とすると '+h+'t = '+S+'、t = '+toFr(S/h)+'。このとき y = '+kT+' × '+toFr(S/h)+' + '+b1+' = '+toFr(k*S/h+b1)+'。答え '+want
     :'四角形ABQPは平行四辺形なので、AP = AB のときひし形になる。AB = '+b1+' − '+b2T+' = '+h+'（cm）。点Pのx座標を t とすると、点Pは点Aから右へ t、'+(k>0?'上':'下')+'へ '+kA+'t 進んだ点なので、AP² = t² + ('+kA+'t)² = '+q2+'t²、t ＞ 0 より AP = '+q+'t。'+q+'t = '+h+' より t = '+toFr(h/Math.sqrt(1+k*k))+'。答え '+want;
    let pts,lines,edges=[];if(task===0){pts={O:[0,0],A:[0,b1],C:[s,ys]};lines=[[k,b1,'ℓ'],[k,ys-k*s,'']]}
    else{const T=task===1?S/h:t;pts={O:[0,0],A:[0,b1],B:[0,b2],P:[T,k*T+b1],Q:[T,k*T+b2]};lines=[[k,b1,'ℓ'],[k,b2,'m']];edges=[['A','B'],['P','Q']]}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===2?'number':task===0?'expression':'coordinate',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,lines,edges),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-pyramid-parallel-cut',label:'正四角すい・平行な切り口と体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'底面に平行な平面で切ると、切り取られる上の部分ははじめの正四角すいと相似になる。相似比が k のとき、切り口の正方形の1辺は k 倍、体積は k³ 倍になる。高さは、頂点から底面の対角線の交点までの長さを三平方の定理で求める。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   const T=[[8,9,7],[12,11,7],[16,18,14]];
   for(let tries=0;tries<200;tries++){const [a,e]=T[H.R(0,T.length-1)];const R2=a%3?[[1,1],[1,3],[3,1]]:[[1,1],[1,2],[2,1],[1,3],[3,1]];const [mm,nn]=R2[H.R(0,R2.length-1)];
    const m={task,a,e,mm,nn};const want=SOLVE['xt-sp-pyramid-parallel-cut'](m);if(want.includes('NG'))continue;
    const h=Math.sqrt(e*e-a*a/2),k=mm/(mm+nn),s=a*k;const kk=ft(fr(mm,mm+nn));
    const base='右の図に示した立体O－ABCDは、底面ABCDが1辺 '+a+' cm の正方形で、OA = OB = OC = OD = '+e+' cm の正四角すいである。辺OA上に点Pを OP : PA = '+mm+' : '+nn+' となるようにとり、点Pを通り底面ABCDに平行な平面で正四角すいを切る。この平面と辺OB、OC、ODとの交点をそれぞれQ、R、Sとする。';
    const prompt=task===0?'切り口の四角形PQRSの面積は何cm²か。':'正四角すいを切ってできる2つの立体のうち、頂点Aをふくむ方の立体の体積は何cm³か。';
    const ex=task===0?'平面PQRSは底面に平行なので、正四角すいO－PQRSは正四角すいO－ABCDと相似で、相似比は OP : OA = '+mm+' : '+(mm+nn)+'。四角形PQRSは1辺が '+a+' × '+kk+' = '+s+' (cm) の正方形なので、面積は '+s+' × '+s+' = '+(s*s)+' (cm²)。答え '+want
     :'底面の対角線の交点をHとすると、OHが正四角すいの高さになる。AC = '+a+'√2 cm より AH = '+(a/2)+'√2 cm、△OAHで OH² = OA² − AH² = '+(e*e)+' − '+(a*a/2)+' = '+(h*h)+' より OH = '+h+' (cm)。正四角すいO－ABCDの体積は 1/3 × '+a+' × '+a+' × '+h+' = '+toFr(a*a*h/3)+' (cm³)。正四角すいO－PQRSは正四角すいO－ABCDと相似で、相似比は '+mm+' : '+(mm+nn)+' なので、体積の比は '+(mm**3)+' : '+((mm+nn)**3)+'。頂点Aをふくむ方の立体の体積は '+toFr(a*a*h/3)+' × '+((mm+nn)**3-mm**3)+'/'+((mm+nn)**3)+' = '+toFr(a*a*h/3*(1-k**3))+' (cm³)。答え '+want;
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:pyrCutFig(H,a,h,k),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-cylinder-points',label:'円柱・底面の円周上の点と三角すい',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'底面に垂直な線分をふくむ直角三角形をみつけ、三平方の定理を使う。底面の円の2つの半径と弦でできる三角形は、中心角が60°なら正三角形、90°なら直角二等辺三角形、120°なら頂角120°の二等辺三角形として長さや面積を求める。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<200;tries++){const r=[2,4,6][H.R(0,2)],h=H.R(3,10);const th=task===0?[60,90,120,180][H.R(0,3)]:[60,90,120][H.R(0,2)];
    const m={task,r,h,th};const want=SOLVE['xt-sp-cylinder-points'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体は、底面の半径が '+r+' cm、高さが '+h+' cm の円柱である。点Oは下の底面の中心、点Q、Rは下の底面の円周上の点、点Pは上の底面の円周上の点で、線分PRは底面に垂直である。'+(th===180?'線分QRは下の底面の直径である。':'∠QOR = '+th+'° とする。');
    const prompt=task===0?'点Pと点Qを結んだとき、線分PQの長さは何cmか。':'4点O、P、Q、Rを頂点とする三角すいの体積は何cm³か。';
    const c2={60:1,90:2,120:3,180:4}[th]*r*r;const cT=xtSurd(c2);
    const why={60:'OQ = OR、∠QOR = 60° なので△OQRは正三角形で、QR = '+r+' cm',90:'△OQRは OQ = OR = '+r+' cm の直角二等辺三角形なので、QR = '+cT+' cm',120:'点Oから線分QRに垂線OMをひくと、∠QOM = 60°、QM = '+xtSurd(r*r*3/4)+' cm なので、QR = 2QM = '+cT+' cm',180:'線分QRは底面の円の直径なので、QR = '+(2*r)+' cm'}[th];
    const area={90:'△OQR = 1/2 × '+r+' × '+r+' = '+toFr(r*r/2)+' (cm²)',60:'△OQRは1辺 '+r+' cm の正三角形で、高さは '+xtSurd(r*r*3/4)+' cm なので、△OQR = 1/2 × '+r+' × '+xtSurd(r*r*3/4)+' = '+xtSurd(r*r*r*r*3/16)+' (cm²)',120:'点Qから直線ROに垂線QHをひくと、∠QOH = 60° なので QH = '+xtSurd(r*r*3/4)+' cm。△OQR = 1/2 × OR × QH = 1/2 × '+r+' × '+xtSurd(r*r*3/4)+' = '+xtSurd(r*r*r*r*3/16)+' (cm²)'}[th];
    const ex=task===0?why+'。線分PRは底面に垂直なので、△PRQは ∠PRQ = 90° の直角三角形である。PQ² = PR² + QR² = '+(h*h)+' + '+c2+' = '+(h*h+c2)+' より PQ = '+want.replace(' cm','')+' (cm)。答え '+want
     :'三角すいの底面を△OQRとすると、PRは底面に垂直なので高さは PR = '+h+' cm。'+area+'。体積は 1/3 × △OQR × '+h+' = '+want.replace(' cm³','')+' (cm³)。答え '+want;
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:cylFig(H,r,h,th,task),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-hk-mid',label:'y＝ax²・垂線と対角線の中点',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'曲線上の点のx座標を t とおくと、y座標は at² と表せる。長方形の辺の長さや対角線の中点の座標を t の式で表し、条件から t の方程式をつくって解く。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<300;tries++){const d=[1,2,3,4][H.R(0,3)];const aT=d===1?'':'1/'+d+' ';const s0=H.R(1,10);
    let L=0,c=0;if(task===0&&(s0*s0/d>16||s0*s0%d||s0===d))continue;
    if(task===1){if(s0<=d||s0*s0/d>25)continue;c=s0*(s0-d)/(2*d);if(!Number.isInteger(2*c))continue}
    const m={task,d,s:s0,L,c};const want=SOLVE['xt-fn-parabola-hk-mid'](m);if(want.includes('NG'))continue;
    const y0=s0*s0/d;
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。曲線f上にあり、x座標が正の数である点をPとする。点Pからx軸にひいた垂線とx軸との交点をH、点Pからy軸にひいた垂線とy軸との交点をKとする。座標軸の1目もりを1cmとする。';
    const prompt=['点Pのx座標が '+s0+' のとき、2点H、Kを通る直線の式を求めよ。','線分HKの中点をMとする。点Mが一次関数 '+lineStr(1,c)+' のグラフ上にあるとき、点Pのx座標を求めよ。'][task];
    const ex=task===0?'x = '+s0+' を y = '+aT+'x² に代入すると、点Pのy座標は '+toFr(y0)+'。よって H('+s0+', 0)、K(0, '+toFr(y0)+')。直線HKの傾きは (0 − '+toFr(y0)+') ÷ ('+s0+' − 0) = '+toFr(-y0/s0)+'、切片は点Kのy座標の '+toFr(y0)+' なので、'+want+'。答え '+want
     :'点Pのx座標を t とすると、P(t, '+aT+'t²)、H(t, 0)、K(0, '+aT+'t²)。点Mは線分HKの中点なので、M(t/2, '+(d===1?'t²/2':'1/'+(2*d)+' t²')+')'+'。これを '+lineStr(1,c)+' に代入すると、t²/'+(2*d)+' = t/2 + '+toFr(c)+'。両辺に '+(2*d)+' をかけて整理すると t² − '+(d===1?'':d)+'t − '+toFr(2*d*c)+' = 0、(t − '+s0+')(t + '+(s0-d)+') = 0 より t = '+s0+'、−'+(s0-d)+'。t ＞ 0 なので t = '+s0+'。答え '+want;
    const pts={O:[0,0],P:[s0,y0],H:[s0,0],K:[0,y0]};const edges=[['P','H'],['P','K']];let lines=[];if(task===1){pts.M=[s0/2,y0/2];edges.push(['H','K']);lines=[[1,c,'ℓ']]}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'expression':'number',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,lines,edges,[[1/d,'f']]),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-lattice-tri',label:'一次関数・三角形の中の格子点',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'x座標を1つ決めるごとに、直線の式から y の上限を求め、その範囲にある整数の y を数えて合計する。辺の上の点をふくむかどうかに注意する。',year:2023,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<300;tries++){const a=H.R(3,8),b=H.R(2,7);if(a===b)continue;const g=(x,y)=>y?g(y,x%y):x;if(task>0&&g(a,b)===1&&H.R(0,2)>0)continue;
    const m={task,a,b};const want=SOLVE['xt-fn-lattice-tri'](m);if(want.includes('NG')||(task===1&&parseInt(want)<4))continue;
    const k=-b/a;const lT=lineStr(k,b);
    const base='右の図で、点Oは原点、点Aの座標は ('+a+', 0)、点Bの座標は (0, '+b+') であり、直線ℓは2点A、Bを通る直線を表している。';
    const prompt=['直線ℓの式を求めよ。','△OABの内部にあり、x座標、y座標がともに整数である点は全部で何個あるか。ただし、△OABの辺上の点はふくまないものとする。','△OABの辺上または内部にあり、x座標、y座標がともに整数である点は全部で何個あるか。'][task];
    const yv=x=>b-b*x/a;const ys=x=>toFr(yv(x));
    let ex;
    if(task===0)ex='直線ℓは点Bを通るので、切片は '+b+'。傾きは (0 − '+b+') ÷ ('+a+' − 0) = '+toFr(k)+'。よって '+lT+'。答え '+want;
    else{const parts=[];let tot=0;const xs=[];for(let x=task===1?1:0;x<=(task===1?a-1:a);x++)xs.push(x);
     for(const x of xs){const v=yv(x);const c=task===1?Math.ceil(v-1e-9)-1:Math.floor(v+1e-9)+1;tot+=c;parts.push('x = '+x+' のとき、y座標は '+(task===1?'0 ＜ y ＜ '+ys(x):'0 ≦ y ≦ '+ys(x))+' の整数で '+c+'個')}
     ex=(task===1?'辺上の点をふくまないので、x座標は 1 から '+(a-1)+' まで。':'x座標は 0 から '+a+' まで。')+'直線ℓの式は '+lT+' なので、x座標が決まると、点のy座標の上限は '+lT.slice(4)+' の値になる。'+'<br>'+parts.join('<br>')+'<br>合計すると '+parts.map(t=>t.match(/(\d+)個$/)[1]).join(' + ')+' = '+tot+'（個）。答え '+want}
    const pts={O:[0,0],A:[a,0],B:[0,b]};
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===0?'expression':'number',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[[k,b,'ℓ']],[],[]),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-equal-area',label:'y＝ax²・△AOBと面積が等しい三角形',slot:'function',lane:'quadratic',item:'大問3 問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'底辺ABが共通な三角形は、高さが等しければ面積も等しい。y軸上に面積の条件を満たす点をとり、その点を通り直線ABに平行な直線と曲線の交点を求める（等積変形）。',year:2022,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,4],[1,3]][H.R(0,3)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(1,6),q=H.R(1,8);if(p===q)continue;const n=H.R(1,3);
    const m={task,a:[an,ad],p,q,n};const want=SOLVE['xt-fn-parabola-equal-area'](m);if(want.includes('NG'))continue;
    const r=task===1?Number(want):task===2?q-p:0;const xs=[p,q].concat(r?[r]:[]);if(xs.some(x=>an*x*x%ad!==0||a*x*x>60))continue;
    const c=a*p*q,k=a*(q-p),S=c*(p+q)/2;const aT=ad===1?(an===1?'':String(an)):an+'/'+ad+' ';
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。2点A、Bはともに曲線f上にあり、点Aのx座標は −'+p+'、点Bのx座標は '+q+' である。点Oと点A、点Oと点B、点Aと点Bをそれぞれ結ぶ。';
    const prompt=['座標軸の1目もりを1cmとする。△AOBの面積は何cm²か。','曲線f上にあり、x座標が点Bのx座標より大きい点をPとし、点Aと点P、点Bと点Pをそれぞれ結ぶ。△APBの面積が'+(n===1?'△AOBの面積と等しくなる':'△AOBの面積の'+n+'倍になる')+'とき、点Pのx座標を求めよ。','曲線f上にあり、x座標が0より大きく点Bのx座標より小さい点をPとし、点Aと点P、点Bと点Pをそれぞれ結ぶ。△APBの面積が△AOBの面積と等しくなるとき、点Pのx座標を求めよ。'][task];
    const lT=lineStr(k,c);const sg=v=>v<0?'− '+(-v):'+ '+v;const cx=v=>(Math.abs(v)===1?'':Math.abs(v))+'x';
    const step1='A(−'+p+', '+toFr(a*p*p)+')、B('+q+', '+toFr(a*q*q)+') なので、直線ABの傾きは ('+toFr(a*q*q)+' − '+toFr(a*p*p)+') ÷ {'+q+' − (−'+p+')} = '+toFr(k)+'、式は '+lT+'。直線ABとy軸の交点をCとすると C(0, '+toFr(c)+')。';
    const stepS='△AOB = △AOC + △BOC = 1/2 × '+toFr(c)+' × '+p+' + 1/2 × '+toFr(c)+' × '+q+' = '+toFr(S);
    let ex;
    if(task===0)ex=step1+stepS+' (cm²)。答え '+want;
    else if(task===1){const s2=(1+n)*p*q;const R=(1+n)*c;
     ex=step1+stepS+'。y軸上に点R(0, '+toFr(R)+') をとると、CR = '+toFr(R)+' − '+toFr(c)+' = '+toFr(n*c)+' なので、△ARB = 1/2 × '+toFr(n*c)+' × ('+p+' + '+q+') = '+toFr(n*S)+(n===1?' で、△AOBと等しい':' で、△AOBの'+n+'倍')+'。点Rを通り直線ABに平行な直線上に点Pがあれば、△APBは△ARBと底辺ABが共通で高さが等しいので、面積も等しい。この直線の式は '+lineStr(k,R)+'。曲線fとの交点を求めると、'+aT+'x² = '+lineStr(k,R).slice(4)+'、'+(a===1?'移項して':'両辺を '+toFr(a)+' でわって移項すると')+' x² '+(q-p===0?'':(q>p?'− ':'+ ')+cx(q-p)+' ')+'− '+s2+' = 0、(x − '+r+')(x + '+(s2/r)+') = 0。x ＞ '+q+' より x = '+r+'。答え '+want}
    else ex=step1+'点Pは直線ABについて点Oと同じ側にある。△APBと△AOBは底辺ABが共通なので、面積が等しくなるのは高さが等しいとき、つまり OP ∥ AB のときである。直線OPの式は y = '+(k===1?'':toFr(k))+'x。曲線fとの交点を求めると、'+aT+'x² = '+(k===1?'':toFr(k))+'x、'+(a===1?'':'両辺を '+toFr(a)+' でわって移項すると ')+'x² − '+cx(q-p)+' = 0、x(x − '+(q-p)+') = 0。x ＞ 0 より x = '+(q-p)+'。答え '+want;
    const pts={O:[0,0],A:[-p,a*p*p],B:[q,a*q*q]};const edges=[['A','B'],['O','A'],['O','B']];
    if(task>0){pts.P=[r,a*r*r];edges.push(['A','P'],['P','B'])}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[],edges,[[a,'f']]),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-quad-bisect',label:'一次関数・四角形を2等分する直線',slot:'function',lane:'linear',item:'大問3 問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'2直線の交点は式を連立して求める。四角形は対角線で2つの三角形に分けて面積を求める。原点を通る直線がどの辺と交わるかは、分けた三角形の面積と全体の半分をくらべて決める。',year:2021,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<600;tries++){const xa=H.R(1,6),ya=H.R(2,9),b=H.R(1,ya-1),c=xa+H.R(1,6);
    if((ya-b)%xa!==0||ya%(c-xa)!==0)continue;const k1=(ya-b)/xa,k2=-ya/(c-xa);if(k1===0)continue;
    const m={task,xa,ya,b,c};const want=SOLVE['xt-fn-quad-bisect'](m);if(want.includes('NG'))continue;
    const S1=b*xa/2,S2=c*ya/2,S=S1+S2;let xd,yd,onBA=S1>S/2;if(onBA){xd=S/b;yd=b+k1*xd}else{yd=S/c;xd=c-(c-xa)*yd/ya}
    if(task===2&&(Math.round(xd*6)!==xd*6||Math.round(yd*6)!==yd*6))continue;
    const lT=lineStr(k1,b),mT=lineStr(k2,-k2*c);
    const base='右の図で、点Oは原点、直線ℓは一次関数 '+lT+' のグラフ、直線mは一次関数 '+mT+' のグラフを表している。直線ℓと直線mの交点をA、直線ℓとy軸の交点をB、直線mとx軸の交点をCとする。';
    const prompt=['点Aの座標を求めよ。','座標軸の1目もりを1cmとする。四角形OBACの面積は何cm²か。','点Oを通り、四角形OBACの面積を2等分する直線の式を求めよ。'][task];
    const KK=k1-k2,RR=KK*xa;const stepA=lT.slice(4)+' = '+mT.slice(4)+'。移項して '+(KK===1?'':KK)+'x = '+RR+(KK===1?'':'、x = '+RR+' × 1/'+KK+' = '+xa)+'。ℓの式に代入して y = '+ya+'。';
    const stepS='四角形OBACを線分OAで△OBAと△OACに分ける。B(0, '+b+')、C('+c+', 0) なので、△OBA = 1/2 × '+b+' × '+xa+' = '+toFr(S1)+'、△OAC = 1/2 × '+c+' × '+ya+' = '+toFr(S2)+'。四角形OBAC = '+toFr(S1)+' + '+toFr(S2)+' = '+toFr(S);
    let ex;
    if(task===0)ex='点Aは2直線の交点なので、'+stepA+'答え '+want;
    else if(task===1)ex=stepA.replace(/^/,'点Aの座標は、')+stepS+' (cm²)。答え '+want;
    else if(onBA)ex='点Aの座標は、'+stepA+stepS+'。全体の半分は '+toFr(S/2)+' で、△OBA ＞ '+toFr(S/2)+' なので、点Oを通り面積を2等分する直線は辺BAと交わる。その交点をDとし、点Dのx座標を d とすると、△OBD = 1/2 × '+b+' × d = '+toFr(S/2)+' より d = '+toFr(xd)+'。点Dは直線ℓ上にあるので、y座標は '+toFr(k1)+' × '+toFr(xd)+' + '+b+' = '+toFr(yd)+'。直線ODの傾きは '+toFr(yd)+' ÷ '+toFr(xd)+(Number.isInteger(xd)?'':' = '+toFr(yd)+' × '+toFr(1/xd))+' = '+toFr(yd/xd)+'。答え '+want;
    else ex='点Aの座標は、'+stepA+stepS+'。全体の半分は '+toFr(S/2)+' で、△OBA ＜ '+toFr(S/2)+' なので、点Oを通り面積を2等分する直線は辺ACと交わる。その交点をDとし、点Dのy座標を e とすると、△OCD = 1/2 × '+c+' × e = '+toFr(S/2)+' より e = '+toFr(yd)+'。点Dは直線m上にあるので、'+toFr(yd)+' = '+mT.slice(4)+' を解いて x = '+toFr(xd)+'。直線ODの傾きは '+toFr(yd)+' ÷ '+toFr(xd)+(Number.isInteger(xd)?'':' = '+toFr(yd)+' × '+toFr(1/xd))+' = '+toFr(yd/xd)+'。答え '+want;
    const pts={O:[0,0],A:[xa,ya],B:[0,b],C:[c,0]};const edges=task===0?[]:[['O','A']];if(task===2){pts.D=[xd,yd];edges.push(['O','D'])}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===1?'number':'expression',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[[k1,b,'ℓ'],[k2,-k2*c,'m']],edges,[]),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-cone-path',label:'円すい・体積と側面を通るひも',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'円すいの高さは、母線・半径・高さでできる直角三角形で三平方の定理を使う。側面の上の最短の長さは、展開図のおうぎ形にかいた線分として考え、中心角は 360° × (底面の半径) ÷ (母線の長さ) で求める。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;task=task===1?2:0;
   for(let tries=0;tries<100;tries++){const k=H.R(2,4);const r=[2,4,6][H.R(0,2)];const l=k*r;
    const m={task,r,k,l};const want=SOLVE['xt-sp-cone-path'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体は、頂点を点O、母線OAの長さが '+l+' cm、底面の半径が '+r+' cm の円すいである。点Aは底面の円周上の点、点Mは母線OAの中点である。';
    const prompt=['この円すいの体積は何cm³か。ただし、円周率はπとする。','','点Aから、円すいの側面にそって1周して点Mまで、ひもをゆるまないようにかける。ひもの長さがもっとも短くなるとき、そのひもの長さは何cmか。'][task];
    const ang=360/k;const h2=l*l-r*r;const hT=xtSurd(h2);
    const angEx='側面のおうぎ形の弧の長さは、底面の円周と等しく 2π × '+r+' = '+(2*r)+'π (cm)。半径 '+l+' cm の円の円周は '+(2*l)+'π cm なので、中心角は 360° × '+(2*r)+'π/'+(2*l)+'π = '+ang+'°';
    let ex;
    if(task===0)ex='底面の円の中心をHとすると、△OAHは ∠OHA = 90° の直角三角形なので、OH² = OA² − AH² = '+l+'² − '+r+'² = '+h2+'、OH ＞ 0 より OH = '+hT+' cm。体積は 1/3 × π × '+r+'² × '+hT+' = '+want.replace(' cm³','')+' (cm³)。答え '+want;
    else{const L=want.replace(' cm','');const tail=k===2?'中心角が180°なので、展開図で点A′、O、Mは一直線上にあり、求める長さは A′O + OM = '+l+' + '+(l/2)+' = '+L+' (cm)'
      :k===4?'中心角が90°なので、展開図で△A′OMは ∠A′OM = 90° の直角三角形である。A′M² = '+l+'² + '+(l/2)+'² = '+(l*l+l*l/4)+' より A′M = '+L+' (cm)'
      :'中心角が120°なので、点Mから直線A′Oにひいた垂線をMKとすると、∠MOK = 60° で、OK = '+toFr(l/4)+' cm、MK = '+xtSurd(3*l*l/16)+' cm。A′K = '+l+' + '+toFr(l/4)+' = '+toFr(5*l/4)+' (cm) なので、A′M² = ('+toFr(5*l/4)+')² + ('+xtSurd(3*l*l/16)+')² = '+toFr(7*l*l/4)+' より A′M = '+L+' (cm)';
     ex=angEx+'。展開図で、点Aが移る点をA′とすると、もっとも短いひもは線分A′Mになる。'+tail+'。答え '+want}
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:coneFig(H,r,l),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-isosceles',label:'y＝ax²・底辺がy軸上の二等辺三角形',slot:'function',lane:'quadratic',item:'大問3 問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'二等辺三角形の頂点から底辺にひいた垂線は、底辺を2等分する。曲線上の点からy軸に垂線をひき、y座標を2倍して底辺のもう一方の端を求める。直線と曲線の交点は、式を連立して因数分解で求める。',year:2023,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,3],[1,4],[2,1],[3,1],[2,3],[3,2],[1,6],[3,4]][H.R(0,9)];const an=A[0],ad=A[1],a=an/ad;const t=H.R(1,8);const y=a*t*t;
    if(an*t*t%ad!==0||4*y>64||y<1)continue;
    const m={task,a:[an,ad],t};const want=SOLVE['xt-fn-parabola-isosceles'](m);
    const aT=ad===1?(an===1?'':String(an)):an+'/'+ad+' ';
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。点Aは曲線f上にあり、x座標は '+t+' である。点Bはy軸上の点で、y座標は正の数である。点Oと点A、点Aと点B、点Oと点Bをそれぞれ結ぶ。△OABは OA = AB の二等辺三角形である。';
    const prompt=['点Bの座標を求めよ。','2点A、Bを通る直線の式を求めよ。','直線ABと曲線fとの交点のうち、点Aと異なる点をCとする。点Cの座標を求めよ。'][task];
    const stepB='A('+t+', '+toFr(y)+')。点Aからy軸にひいた垂線とy軸との交点をHとすると、H(0, '+toFr(y)+')。△OABは OA = AB の二等辺三角形なので、頂点Aから底辺OBにひいた垂線AHは底辺OBを2等分し、OH = HB。よって点Bのy座標は '+toFr(y)+' × 2 = '+toFr(2*y)+'。';
    const lT=lineStr(-a*t,2*y);
    const stepL='直線ABは傾きが ('+toFr(y)+' − '+toFr(2*y)+') ÷ ('+t+' − 0) = −'+toFr(a*t)+'、切片が '+toFr(2*y)+' なので、式は '+lT+'。';
    const mul=a===1?'移項して':an===1?'両辺に '+ad+' をかけて移項すると':ad===1?'両辺を '+an+' でわって移項すると':'両辺に '+ad+'/'+an+' をかけて移項すると';
    let ex;
    if(task===0)ex=stepB+'答え '+want;
    else if(task===1)ex=stepB+stepL+'答え '+want;
    else ex=stepB+stepL+'曲線fとの交点を求めると、'+aT+'x² = '+lT.slice(4)+'、'+mul+' x² + '+(t===1?'':t)+'x − '+(2*t*t)+' = 0、(x − '+t+')(x + '+(2*t)+') = 0、x = '+t+'、−'+(2*t)+'。点Aと異なるので x = −'+(2*t)+'。このとき y = '+(aT?aT.trim()+' × ':'')+'(−'+(2*t)+')² = '+toFr(4*y)+'。答え '+want;
    const pts={O:[0,0],A:[t,y],B:[0,2*y]};const edges=[['O','A'],['A','B'],['O','B']];
    if(task===2){pts.C=[-2*t,4*y];edges.push(['B','C'])}
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:'expression',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[],edges,[[a,'f']]),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-pyramid-side-path',label:'正四角すい・側面を通る最短の線',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'正四角すいの高さは、頂点・底面の対角線の交点・底面の頂点でできる直角三角形で求める。側面を通る長さの最小は、2つの側面を切り開いて1つの平面に並べ、2点を結ぶ線分として考える。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<200;tries++){const a=2*H.R(1,8),l=H.R(3,18);const m={task,a,l};const want=SOLVE['xt-sp-pyramid-side-path'](m);if(want.includes('NG'))continue;
    const h2=l*l-a*a/2,h1=l*l-a*a/4;if(task===0&&+(xtSurd(h2).split('√')[1]||1)>7)continue;if(task===1&&+(xtSurd(h1).split('√')[1]||1)>7)continue;
    const base='右の図に示した立体O－ABCDは、底面ABCDが1辺 '+a+' cm の正方形で、OA = OB = OC = OD = '+l+' cm の正四角すいである。';
    const prompt=['この正四角すいの体積は何cm³か。','辺OB上に点Pをとり、頂点Aと点P、点Pと頂点Cをそれぞれ結ぶ。AP + PC の長さが最も短くなるとき、AP + PC の長さは何cmか。'][task];
    let ex;const v=want.replace(/ cm³?$/,'');
    if(task===0)ex='底面の対角線ACとBDの交点をHとすると、OHはこの正四角すいの高さである。AC = '+a+'√2 cm なので AH = '+(a/2)+'√2 cm。△OAHは ∠OHA = 90° の直角三角形なので、OH² = OA² − AH² = '+l+'² − ('+(a/2)+'√2)² = '+(l*l)+' − '+(a*a/2)+' = '+h2+'、OH ＞ 0 より OH = '+xtSurd(h2)+' cm。体積は 1/3 × '+a+'² × '+xtSurd(h2)+' = '+v+' (cm³)。答え '+want;
    else{const OM=xtSurd(h1);const sq=xtSurd(h1),c1=sq.includes('√')?(sq.split('√')[0]===''?1:+sq.split('√')[0]):+sq,r1=sq.includes('√')?'√'+sq.split('√')[1]:'';const ca=a*c1/l;const apT=(ca===1&&r1?'':toFr(ca))+r1;
     ex='側面の△OABと△OBCを、辺OBで切り開いて1つの平面に並べて考える。AP + PC が最も短くなるのは、この平面で点A、P、Cが一直線上にあるときである。△OABと△OBCは合同な二等辺三角形なので、このとき AC ⊥ OB で AP = PC、APは△OABで頂点Aから辺OBにひいた垂線になる。辺ABの中点をMとすると OM ⊥ AB で、OM² = OA² − AM² = '+l+'² − '+(a/2)+'² = '+h1+'、OM = '+OM+' cm。△OABの面積を2通りに表すと、1/2 × '+a+' × '+OM+' = 1/2 × '+l+' × AP なので、'+l+' × AP = '+a+' × '+OM+'、AP = '+apT+' cm。よって AP + PC = 2 × AP = '+v+' (cm)。答え '+want}
    const rr=(2*l*l-a*a)/(2*l*l);
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:pyrSideFig(H,a,Math.sqrt(h2),rr,task),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-ratio',label:'y＝ax²・y軸との交点が分ける比',slot:'function',lane:'quadratic',item:'大問3 問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'2点を通る直線の式は、傾きを（yの増加量）÷（xの増加量）で求め、1点の座標を代入して切片を求める。y軸で分けられた線分の比は、両端からy軸にひいた垂線の長さ（x座標の絶対値）の比に等しい。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,3],[1,4],[2,1],[3,1],[2,3],[3,2],[1,6]][H.R(0,8)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(1,8),q=H.R(1,8);if(p===q)continue;
    const yA=a*p*p,yB=a*q*q;if(!Number.isInteger(yA)||!Number.isInteger(yB)||Math.max(yA,yB)>48||a*p*q===0)continue;
    let g=p,hh=q;while(hh){[g,hh]=[hh,g%hh]}const r=p/g,s2=q/g;if(task===1&&g===1&&Math.max(p,q)>6)continue;
    const m={task,a:[an,ad],p,q};const want=SOLVE['xt-fn-parabola-ratio'](m);
    const aT=ad===1?(an===1?'':String(an)):an+'/'+ad+' ';
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。2点A、Bはともに曲線f上にあり、点Aのx座標は負の数、点Bのx座標は正の数である。2点A、Bを通る直線をℓとし、直線ℓとy軸との交点をCとする。';
    const prompt=['点Aのx座標が −'+p+'、点Bのx座標が '+q+' のとき、直線ℓの式を求めよ。','点Aのx座標が −'+p+'、点Bのx座標が '+q+' のとき、AC : CB を最も簡単な整数の比で表せ。','点Bのx座標が '+q+' で、AC : CB = '+r+' : '+s2+' のとき、点Cの座標を求めよ。'][task];
    const sl=a*(q-p),b=a*p*q;
    const stepL='A(−'+p+', '+toFr(yA)+')、B('+q+', '+toFr(yB)+')。直線ℓの傾きは ('+toFr(yB)+' − '+toFr(yA)+') ÷ {'+q+' − (−'+p+')} = '+(sl<0?'−'+toFr(-sl):toFr(sl))+'。y = '+(sl===1?'':sl===-1?'−':sl<0?'−'+toFr(-sl):toFr(sl))+'x + b に点Bの座標を代入して、'+toFr(yB)+' = '+(sl<0?'−'+toFr(-sl):toFr(sl))+' × '+q+' + b、b = '+toFr(b)+'。';
    const stepR='点A、Bからy軸にそれぞれ垂線AH、BKをひくと、AH ∥ BK なので △ACH ∽ △BCK となり、AC : CB = AH : BK。AHは点Aのx座標の絶対値、BKは点Bのx座標なので、';
    let ex;
    if(task===0)ex=stepL+'答え '+want;
    else if(task===1)ex=stepR+'AC : CB = '+p+' : '+q+(g>1?' = '+r+' : '+s2:'')+'。答え '+want;
    else ex=stepR+'AH : '+q+' = '+r+' : '+s2+'、AH = '+q+' × '+r+'/'+s2+' = '+p+'。よって点Aのx座標は −'+p+'。'+stepL+'点Cは直線ℓの切片なので、答え '+want;
    const pts={O:[0,0],A:[-p,yA],B:[q,yB],C:[0,b]};const edges=[['A','B']];
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:'expression',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[],edges,[[a,'f']]),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-cube-face-path',label:'立方体・三角すいと2面を通る最短の線',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'辺AEは面EFGHに垂直なので、PEが三角すいの高さになる。2つの面を通る長さの最小は、辺AEをはさむ2つの面を切り開いて1つの平面に並べ、2点を結ぶ線分として考える。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<100;tries++){const a=H.R(3,9),t=H.R(1,a-1);const m={task,a,t};const want=SOLVE['xt-sp-cube-face-path'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体ABCD－EFGHは、1辺の長さが '+a+' cm の立方体である。辺AE上にあり、頂点A、頂点Eのいずれにも一致しない点をPとする。';
    const prompt=['AP = '+t+' cm のとき、点Pと頂点F、点Pと頂点G、頂点Eと頂点Gをそれぞれ結んでできる三角すいP－EFGの体積は何cm³か。','頂点Bと点P、点Pと頂点Hをそれぞれ結んだ場合を考える。BP + PH の長さが最も短くなるとき、BP + PH の長さは何cmか。'][task];
    const ex=task===0?'三角すいP－EFGの底面を△EFGとすると、面積は 1/2 × '+a+' × '+a+' = '+toFr(a*a/2)+' cm²。辺AEは面EFGHに垂直なので、高さは PE = '+a+' − '+t+' = '+(a-t)+' cm。体積は 1/3 × '+toFr(a*a/2)+' × '+(a-t)+' = '+want.replace(' cm³','')+' (cm³)。答え '+want
     :'BP は面ABFE上、PH は面AEHD上にある。辺AEで2つの面を切り開いて1つの平面に並べると、2つの正方形が辺AEで並んだ長方形になる。BP + PH が最も短くなるのは、点Bと点Hを結ぶ線分が辺AEと交わる点にPがあるときで、その長さは、たて '+a+' cm、横 '+a+' × 2 = '+(2*a)+' cm の長方形の対角線の長さに等しい。三平方の定理より '+a+'² + '+(2*a)+'² = '+(5*a*a)+'、√'+(5*a*a)+' = '+want.replace(' cm','')+' (cm)。（このとき点Pは辺AEの中点になる）答え '+want;
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:cubePathFig(H,a,t,task),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-min-path',label:'y＝ax²・AP＋PBが最短になるx軸上の点',slot:'function',lane:'quadratic',item:'大問3 問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'x軸について点Aと対称な点A′をとると AP = A′P なので、AP + PB = A′P + PB。これが最も短くなるのは、点Pが線分A′B上にあるとき。直線A′Bの式を求め、x軸との交点を考える。',year:2023,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[2,1],[1,3],[1,4]][H.R(0,4)];const an=A[0],ad=A[1],a=an/ad;const p=H.R(1,6),q=H.R(1,6);if(p===q)continue;
    const yA=a*p*p,yB=a*q*q;if(!Number.isInteger(yA)||!Number.isInteger(yB)||Math.max(yA,yB)>36)continue;
    const x=p*q*(p-q)/(p*p+q*q);const xs=toFr(x);if(xs==='NG'||xs.length>12)continue;let dn=1;while(Math.abs(Math.round(x*dn)-x*dn)>1e-9)dn++;if(dn>6)continue;
    const m={task,a:[an,ad],p,q};const want=SOLVE['xt-fn-parabola-min-path'](m);if(task===2&&(want.length>22||/\d{2,}\//.test(want)))continue;
    const aT=ad===1?(an===1?'':String(an)):an+'/'+ad+' ';
    const unit=task===0?'':'原点から点(1, 0)までの距離、および原点から点(0, 1)までの距離をそれぞれ1cmとする。';
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。点Aは曲線f上にあり、x座標は −'+p+'、点Bは曲線f上にあり、x座標は '+q+' である。点Pはx軸上を動く点とする。'+unit;
    const prompt=['AP + PB の長さが最も短くなるとき、点Pの座標を求めよ。','AP + PB の長さが最も短くなるとき、AP + PB の長さは何cmか。','AP + PB の長さが最も短くなるとき、2点B、Pを通る直線の式を求めよ。'][task];
    const sg=v=>toFr(v);const sl=(yB+yA)/(q+p),b=yB-sl*q;
    const step0='A(−'+p+', '+sg(yA)+')、B('+q+', '+sg(yB)+')。x軸について点Aと対称な点をA′とすると A′(−'+p+', −'+sg(yA)+') で、AP = A′P なので AP + PB = A′P + PB。これが最も短くなるのは、点Pが線分A′B上にあるとき。';
    const stepL='直線A′Bの傾きは {'+sg(yB)+' − (−'+sg(yA)+')} ÷ {'+q+' − (−'+p+')} = '+sg(sl)+'。y = '+sg(sl)+'x + b に点Bの座標を代入して、'+sg(yB)+' = '+sg(sl)+' × '+q+' + b、b = '+sg(b)+'。y = 0 とおくと、'+sg(sl)+'x '+(b<0?'− '+sg(-b):'+ '+sg(b))+' = 0、x = '+xs+'。';
    let ex;
    if(task===0)ex=step0+stepL+'答え '+want;
    else if(task===1)ex=step0+'このとき AP + PB = A′B。A′からBまでの、xの増加量は '+(p+q)+'、yの増加量は '+sg(yA+yB)+' なので、三平方の定理より A′B² = '+(p+q)+'² + '+sg(yA+yB)+'² = '+((p+q)*(p+q)+(yA+yB)*(yA+yB))+'。A′B ＞ 0 なので、答え '+want;
    else ex=step0+'点Pは直線A′B上にあるので、2点B、Pを通る直線は直線A′Bと同じ。直線A′Bの傾きは {'+sg(yB)+' − (−'+sg(yA)+')} ÷ {'+q+' − (−'+p+')} = '+sg(sl)+'。y = '+sg(sl)+'x + b に点Bの座標を代入して、'+sg(yB)+' = '+sg(sl)+' × '+q+' + b、b = '+sg(b)+'。答え '+want;
    const px=q*0.55;const pts={O:[0,0],A:[-p,yA],B:[q,yB],P:[px,0]};const edges=[['A','P'],['P','B']];
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:'expression',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[],edges,[[a,'f']]),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-sym-tri',label:'y＝ax²・y軸について対称な2点と三角形',slot:'function',lane:'quadratic',item:'大問3 問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'曲線はy軸について対称なので、点Qの座標は点Pのx座標の符号を変えたものになり、PQはx軸に平行。PQを底辺とみると、高さは点Pと点Rのy座標の差になる。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,3],[1,4]][H.R(0,3)];const an=A[0],ad=A[1],a=an/ad;const t=H.R(1,6),y=a*t*t;if(!Number.isInteger(y)||y>36||y<1)continue;
    let r,k=0;
    if(task===0){r=H.R(-6,6);if(r===0||r>=y)continue}
    else if(task===1){r=y-t;if(r<1)continue;if((ad*r)%t!==0)continue}
    else{k=H.R(2,4);r=-y*(k-1);if(r<-24)continue}
    const m={task,a:[an,ad],t,r};const want=SOLVE['xt-fn-parabola-sym-tri'](m);if(want.includes('NG'))continue;
    const aT=ad===1?'':an+'/'+ad+' ';const rs=toFr(r);
    const unit=task===0?'原点から点(1, 0)までの距離、および原点から点(0, 1)までの距離をそれぞれ1cmとする。':'';
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。点Pは曲線f上にあり、x座標は正の数である。点Qは曲線f上にあり、点Pとy軸について対称な点である。点Rはy軸上の点である。点Pと点Q、点Qと点R、点Rと点Pをそれぞれ結ぶ。'+unit;const rw='点Rの座標が (0, '+rs+') ';
    const prompt=[rw+'、点Pのx座標が '+t+' のとき、△PQR の面積は何cm²か。',rw+'で、△PQR が ∠PRQ = 90° の直角二等辺三角形となるとき、点Pの座標を求めよ。',rw+'で、△PQR の面積が △OPQ の面積の '+k+' 倍となるとき、点Pの座標を求めよ。'][task];
    let ex;
    if(task===0)ex='点Pのy座標は '+aT.trim()+(aT?' × ':'')+t+'² = '+y+' なので P('+t+', '+y+')。曲線fはy軸について対称なので Q(−'+t+', '+y+') で、PQはx軸に平行、PQ = '+t+' − (−'+t+') = '+(2*t)+' cm。PQを底辺とみると、高さは点Pと点Rのy座標の差で '+y+' − '+(r<0?'('+rs+')':rs)+' = '+(y-r)+' cm。△PQR = 1/2 × '+(2*t)+' × '+(y-r)+' = '+toFr(t*(y-r))+' (cm²)。答え '+want;
    else if(task===1){const c=ad*r/t;ex='点Pのx座標を t (t > 0) とすると P(t, '+(aT?aT:'')+'t²)、Q(−t, '+(aT?aT:'')+'t²)。PQとy軸との交点をMとすると、点Mは線分PQの中点で、RM ⊥ PQ。△PQR が ∠PRQ = 90° の直角二等辺三角形のとき、△RMP も直角二等辺三角形になるので RM = PM。PM = t、RM = '+(aT?aT:'')+'t² − '+r+' なので、'+(aT?aT:'')+'t² − '+r+' = t。'+(ad===1?'':'両辺に '+ad+' をかけて整理すると、')+'t² − '+(ad===1?'':ad)+'t − '+(ad*r)+' = 0、(t − '+t+')(t + '+c+') = 0、t = '+t+'、−'+c+'。t > 0 より t = '+t+'。y座標は '+(aT?aT+'× ':'')+t+'² = '+y+'。答え '+want}
    else ex='△PQR と △OPQ は、底辺PQが共通なので、面積の比は高さの比に等しい。点Pのy座標を p とすると、△OPQ の高さは p、△PQR の高さは p − ('+rs+') = p + '+(-r)+'。面積が '+k+' 倍なので p + '+(-r)+' = '+k+'p、'+(k-1===1?'':(k-1)+'p = '+(-r)+'、')+'p = '+y+'。'+(aT?aT:'')+'x² = '+y+' より x² = '+(t*t)+'、x > 0 なので x = '+t+'。答え '+want;
    const pts={O:[0,0],P:[t,y],Q:[-t,y],R:[0,r]};const edges=[['P','Q'],['Q','R'],['R','P']];
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:'expression',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[],edges,[[a,'f']]),explanationHtml:ex};}
   return null}},
  {id:'xt-sp-box-diag-point',label:'直方体・辺上の点と体積が変わらない四角すい',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'空間の線分の長さは、その線分をふくむ直角三角形を見つけて三平方の定理を2回使う。四角すいの高さは、頂点から底面までの距離で、辺FGは面AEHDに平行なので、点Pが辺FG上のどこにあっても高さは同じになる。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<200;tries++){const a=H.R(2,9),b=H.R(3,10),c=H.R(2,9),t=H.R(1,b-1);if(a===b&&b===c)continue;if(Math.max(a,b,c)>3*Math.min(a,c))continue;const m={task,a,b,c,t};const want=SOLVE['xt-sp-box-diag-point'](m);if(want.includes('NG'))continue;
    if(task===0&&!/^\d+ cm$|^\d+√\d+ cm$/.test(want))continue;if(task===0&&/√/.test(want)&&H.R(0,2)>0)continue;
    const base='右の図に示した立体ABCD－EFGHは、AB = '+a+' cm、AD = '+b+' cm、AE = '+c+' cm の直方体である。辺FG上にあり、頂点F、頂点Gのいずれにも一致しない点をPとする。';
    const prompt=['FP = '+t+' cm のとき、頂点Aと点Pを結んだ線分APの長さは何cmか。','FP = '+t+' cm のとき、点Pと頂点A、点Pと頂点D、点Pと頂点E、点Pと頂点Hをそれぞれ結んでできる四角すいP－AEHDの体積は何cm³か。'][task];
    const ex=task===0?'△EFPで、辺EFは面BFGCに垂直なので ∠EFP = 90°。三平方の定理より EP² = '+a+'² + '+t+'² = '+(a*a+t*t)+'。次に、辺AEは面EFGHに垂直なので ∠AEP = 90°。三平方の定理より AP² = AE² + EP² = '+c+'² + '+(a*a+t*t)+' = '+(a*a+t*t+c*c)+'。AP ＞ 0 より　AP = '+want.replace(' cm','')+' (cm)。答え '+want
     :'四角すいP－AEHDの底面を長方形AEHDとすると、面積は '+b+' × '+c+' = '+(b*c)+' cm²。辺FGは面AEHDに平行で、辺FG上の点から面AEHDまでの距離は辺ABの長さに等しいので、高さは '+a+' cm（FP の長さに関係なく同じ）。体積は 1/3 × '+(b*c)+' × '+a+' = '+want.replace(' cm³','')+' (cm³)。（直方体の体積 '+(a*b*c)+' cm³ の 1/3 になっている）答え '+want;
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:boxDiagFig(H,a,b,c,t,task),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-iso-xaxis',label:'y＝ax²・PO＝PAの二等辺三角形',slot:'function',lane:'quadratic',item:'大問3 問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'2点間の距離は、x座標の差とy座標の差を2辺とする直角三角形で三平方の定理を使う。PO = PA のときは PO² = PA² として、点Pのx座標を文字でおいて方程式をつくる。',year:2025,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);
   for(let tries=0;tries<400;tries++){const A=[[1,1],[1,2],[1,4],[1,3],[2,1],[1,6],[2,3],[3,4]][H.R(0,7)];const an=A[0],ad=A[1],a=an/ad;const t=H.R(1,8),y=a*t*t;if(!Number.isInteger(y)||y>40||y<2)continue;
    const pp=(t*t+y*y)/(2*t);let dn=1;while(Math.abs(Math.round(pp*dn)-pp*dn)>1e-9)dn++;if(dn>4||pp>48)continue;if(task===0&&H.R(0,2)===0&&!Number.isInteger(Math.sqrt(t*t+y*y)))continue;
    const m={task,a:[an,ad],s:t};const want=SOLVE['xt-fn-parabola-iso-xaxis'](m);if(want.includes('NG'))continue;if(task===2&&/\//.test(want))continue;
    const aT=ad===1?(an===1?'':String(an)):an+'/'+ad+' ';
    const unit=task===1?'':'原点から点(1, 0)までの距離、および原点から点(0, 1)までの距離をそれぞれ1cmとする。';
    const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。点Aは曲線f上にあり、x座標は '+t+' である。点Pはx軸上にあり、x座標は正の数である。点Oと点A、点Aと点P、点Pと点Oをそれぞれ結ぶ。'+unit;
    const prompt=['線分OAの長さは何cmか。','△OAP が PO = PA の二等辺三角形となるとき、点Pの座標を求めよ。','△OAP が PO = PA の二等辺三角形となるとき、△OAP の面積は何cm²か。'][task];
    const ys=String(y),ps=toFr(pp);const yA='点Aのy座標は '+(aT?aT.trim()+' × ':'')+t+'² = '+ys+' なので A('+t+', '+ys+')。';
    const findP='点Pの座標を (p, 0) とすると PO = p。点Aから x軸に垂線AHをひくと H('+t+', 0) で、△AHP は ∠AHP = 90° の直角三角形なので PA² = (p − '+t+')² + '+ys+'²。PO = PA より PO² = PA² なので、p² = (p − '+t+')² + '+ys+'²、p² = p² − '+(2*t)+'p + '+(t*t)+' + '+(y*y)+'、'+(2*t)+'p = '+(t*t+y*y)+'、p = '+ps+'。';
    let ex;
    if(task===0)ex=yA+'点Aから x軸に垂線AHをひくと、OH = '+t+' cm、AH = '+ys+' cm の直角三角形AOHができる。三平方の定理より OA² = '+t+'² + '+ys+'² = '+(t*t+y*y)+'。OA ＞ 0 なので、答え '+want;
    else if(task===1)ex=yA+findP+'答え '+want;
    else ex=yA+findP+'△OAP の底辺を PO = '+ps+' cm とすると、高さは点Aのy座標の '+ys+' cm なので、面積は 1/2 × '+ps+' × '+ys+' = '+want.replace(' cm²','')+' (cm²)。答え '+want;
    const pts={O:[0,0],A:[t,y],P:[task===0?Math.max(pp,t+1):pp,0]};const edges=[['O','A'],['A','P']];
    return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:'expression',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[],edges,[[a,'f']]),explanationHtml:ex};}
   return null}},
  {id:'xt-fn-parabola-line',label:'関数y＝ax²・放物線上の2点を通る直線とy軸上の点',slot:'function',lane:'quadratic',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'変域は原点をふくむかで最小値が決まる。直線の式は2点の座標から、y軸上の点との三角形はy軸で2つに分けて面積を表す。',year:2024,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);const A=[[1,4],[1,2],[1,3],[3,4],[1,1],[2,3]][H.R(0,5)];const an=A[0],ad=A[1];const a=an/ad;
   const okx=[];for(let v=1;v<=8;v++)if(an*v*v%ad===0&&a*v*v<=48)okx.push(v);if(okx.length<2)return null;
   const p=okx[H.R(0,okx.length-1)],q=okx[H.R(0,okx.length-1)];if(p===q)return null;const K=H.R(2,4);
   const yA=a*p*p,yB=a*q*q,k=a*(q-p),b=a*p*q;
   let l=-p,r=q;if(task===0){const w=H.R(0,2);if(w===1){l=Math.min(p,q);r=Math.max(p,q)}else if(w===2){l=-Math.max(p,q);r=-Math.min(p,q)}}
   const m={task,a:[an,ad],p,q,l,r,K};const want=SOLVE['xt-fn-parabola-line'](m);if(want.includes('NG'))return null;
   const sg=v=>v<0?'−'+(-v):String(v);const aT=ad===1?(an===1?'':String(an)):an+'/'+ad+' ';
   const base='右の図で、点Oは原点、曲線fは関数 y = '+aT+'x² のグラフを表している。2点A、Bはともに曲線f上にあり、点Aのx座標は −'+p+'、点Bのx座標は '+q+' である。';
   const prompt=['点Pが曲線f上を動くとき、点Pのx座標を x、y座標を y とする。xの変域が '+sg(l)+' ≦ x ≦ '+sg(r)+' のとき、yの変域を求めよ。','2点A、Bを通る直線の式を求めよ。','y軸上にあり、y座標が直線ABの切片より大きい点をPとする。△APBの面積が△AOBの面積の'+K+'倍になるとき、点Pのy座標を求めよ。'][task];
   const yr=v=>toFr(a*v*v);
   const ex=task===0?(l<0&&r>0?'xの変域が0をふくむので、x = 0 のとき最小値 y = 0。最大値は、絶対値が大きいほうの x = '+sg(-l>r?l:r)+' のとき y = '+yr(Math.max(-l,r))+'。答え '+want:'xの変域が0をふくまないので、両はしの値を代入する。x = '+sg(l)+' のとき y = '+yr(l)+'、x = '+sg(r)+' のとき y = '+yr(r)+'。答え '+want)
    :task===1?'A(−'+p+', '+toFr(yA)+')、B('+q+', '+toFr(yB)+')。傾きは ('+toFr(yB)+' − '+toFr(yA)+') ÷ {'+q+' − (−'+p+')} = '+toFr(k)+'。y = '+toFr(k)+'x + b が点Bを通るので '+toFr(yB)+' = '+toFr(k)+' × '+q+' + b より b = '+toFr(b)+'。答え '+want
    :'直線ABとy軸の交点をCとすると C(0, '+toFr(b)+')。△AOB = △AOC + △BOC = 1/2 × '+toFr(b)+' × ('+p+' + '+q+') = '+toFr(b*(p+q)/2)+'。点Pのy座標を t とすると、同じように △APB = 1/2 × (t − '+toFr(b)+') × '+(p+q)+'。これが '+K+' × '+toFr(b*(p+q)/2)+' に等しいので t − '+toFr(b)+' = '+toFr(K*b)+'、t = '+toFr((K+1)*b)+'。答え '+want;
   const pts={O:[0,0],A:[-p,yA],B:[q,yB]};let edges=[['A','B']];if(task===2){pts.P=[0,(K+1)*b];edges=[['A','B'],['A','P'],['P','B'],['A','O'],['O','B']]}else if(task===0)edges=[];
   return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===1?'expression':'number',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[],edges,[[a,'f']]),explanationHtml:ex};}}
,
  {id:'xt-sp-box-edge-point',label:'直方体・辺上の点と2つの錐の体積の比',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'空間の線分は直角三角形を2回使って三平方の定理で求める。錐の体積は、底面が同じ平面にあれば高さだけが変わることに注目し、高さを文字で表して方程式をつくる。',year:2025,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;const a=H.R(3,8),b=H.R(3,8),c=H.R(4,12);if(a===b)return null;
   let t=H.R(1,c-1),K=H.R(1,4);const m={task,a,b,c,t,K};if(task===1){t=2*c/(K+2);m.t=t}
   const want=SOLVE['xt-sp-box-edge-point'](m);if(want.includes('NG'))return null;
   const base='右の図に示した立体ABCD－EFGHは、AB = '+a+' cm、AD = '+b+' cm、AE = '+c+' cm の直方体である。辺CG上にあり、頂点C、頂点Gのいずれにも一致しない点をPとする。';
   const prompt=['CP = '+t+' cm のとき、線分APの長さは何cmか。','頂点Eと点P、頂点Fと点P、頂点Hと点P、頂点Bと頂点D、頂点Bと点P、頂点Dと点Pをそれぞれ結んだ場合を考える。四角すいP－EFGHの体積が、三角すいP－BCDの体積の'+K+'倍になるとき、CPの長さは何cmか。'][task];
   const L2=a*a+b*b+t*t;
   const ex=task===0?'△ABCで AC² = '+a+'² + '+b+'² = '+(a*a+b*b)+'。辺CGは面ABCDに垂直なので∠ACP = 90°で、△ACPで AP² = AC² + CP² = '+(a*a+b*b)+' + '+t+'² = '+L2+'。AP ＞ 0 より AP = '+want.replace(' cm','')+' (cm)。答え '+want
    :'CP = x cm とすると、三角すいP－BCDは底面△BCD（面積 1/2 × '+a+' × '+b+' = '+toFr(a*b/2)+' cm²）、高さ x cm なので、体積は 1/3 × '+toFr(a*b/2)+' × x = '+toFr(a*b/6)+'x。四角すいP－EFGHは底面EFGH（面積 '+(a*b)+' cm²）、高さ PG = ('+c+' − x) cm なので、体積は 1/3 × '+(a*b)+' × ('+c+' − x) = '+toFr(a*b/3)+'('+c+' − x)。'+toFr(a*b/3)+'('+c+' − x) = '+K+' × '+toFr(a*b/6)+'x より 2('+c+' − x) = '+K+'x、x = '+toFr(t)+'。0 ＜ x ＜ '+c+' を満たす。答え '+want;
   return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:boxFig(H,a,b,c,t,task),explanationHtml:ex};}}
,
  {id:'xt-fn-line-rect',label:'一次関数・直線上の点と長方形・三角形の面積',slot:'function',lane:'linear',item:'大問3 問1・問2・問3の同系統（本型そのものの出題実績を意味しない）',method:'直線上の点の座標を文字で表し、長さや面積の条件から方程式をつくる。面積の比は、高さが共通な三角形の底辺の比に直す。',year:2025,file:'math_mondai',gen(H){
   const task=H.task!=null?H.task:H.R(0,2);const kk=[[1,2],[2,1],[1,1],[3,2],[1,3],[2,3],[3,1]][H.R(0,6)];const kn=kk[0],kd=kk[1],k=kn/kd;const cs=[];for(let v=4;v<=12;v++)if(v*kd%kn===0)cs.push(v);if(!cs.length)return null;const c=cs[H.R(0,cs.length-1)];const xA=c*kd/kn;
   const kT=kd===1?(kn===1?'':String(kn)):kn+'/'+kd+' ';
   let S=0,yP=0;if(task===1){const ys=[];for(let v=1;v<c;v++)if(xA*v%2===0)ys.push(v);if(!ys.length)return null;yP=ys[H.R(0,ys.length-1)];S=xA*yP/2}
   const K=H.R(2,4);const m={task,k:kk,c,S,K};const want=SOLVE['xt-fn-line-rect'](m);if(want.includes('NG'))return null;
   const base='右の図で、点Oは原点、直線ℓは一次関数 y = −'+kT+'x + '+c+' のグラフを表している。直線ℓとx軸との交点をA、y軸との交点をBとする。点Pは線分AB上にあり、点A、点Bのいずれにも一致しない。';
   const ext0='点Pからx軸、y軸にそれぞれ垂線をひき、x軸、y軸との交点をそれぞれQ、Rとする。';
   const prompt=[ext0+'四角形OQPRが正方形になるとき、点Pの座標を求めよ。','点Oと点Pを結んだ場合を考える。△OAPの面積が '+toFr(S)+' cm² のとき、点Pの座標を求めよ。ただし、座標軸の1目もりは1cmとする。','点Oと点Pを結んだ場合を考える。△OBPの面積が△OAPの面積の'+K+'倍になるとき、直線OPの式を求めよ。'][task];
   const X=(()=>{const f=want.match(/^\((.+), (.+)\)$/);return f})();
   const ex=task===0?'点Pのx座標を t とすると P(t, −'+kT+'t + '+c+')。OQ = t、PQ = −'+kT+'t + '+c+' で、正方形なので t = −'+kT+'t + '+c+'。移項して '+((n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?(n===1?'':String(n)):n+'/'+d+' '})(kd+kn,kd)+'t = '+c+'、t = '+c+' × '+((n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d})(kd,kd+kn)+' = '+X[1]+'。答え '+want
    :task===1?'A('+toFr(xA)+', 0) なので OA = '+toFr(xA)+'。△OAPの高さは点Pのy座標だから、1/2 × '+toFr(xA)+' × (Pのy座標) = '+toFr(S)+' より Pのy座標は '+yP+'。'+yP+' = −'+kT+'x + '+c+'。移項して '+kT+'x = '+(c-yP)+'、x = '+(c-yP)+(kn===1&&kd===1?'':' × '+((n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d})(kd,kn))+' = '+X[1]+'。答え '+want
    :'△OAPと△OBPは、底辺をそれぞれAP、BPとみると高さが等しいので、面積の比は AP : PB = 1 : '+K+'。よって点Pは、点Aから点Bに向かって AB を 1 : '+K+' に分ける点で、x座標は '+toFr(xA)+' × '+K+'/'+(K+1)+' = '+toFr(xA*K/(K+1))+'、y座標は '+c+' × 1/'+(K+1)+' = '+toFr(c/(K+1))+'。直線OPの傾きは '+toFr(c/(K+1))+' ÷ '+toFr(xA*K/(K+1))+(Number.isInteger(xA*K/(K+1))&&Number.isInteger(c/(K+1))?'':' = '+toFr(c/(K+1))+' × '+toFr((K+1)/(xA*K)))+' = '+toFr(c/(xA*K))+'。答え '+want;
   const pts={O:[0,0],A:[xA,0],B:[0,c]};let edges=[];
   if(task===0){const t=c/(k+1);Object.assign(pts,{P:[t,t],Q:[t,0],R:[0,t]});edges=[['P','Q'],['P','R']]}
   else if(task===1){const t=(c-yP)/k;pts.P=[t,yP];edges=[['O','P']]}
   else{pts.P=[xA*K/(K+1),c/(K+1)];edges=[['O','P']]}
   return {model:Object.assign(m,{baseContext:base,points2d:pts}),answer:{text:want},answerKind:task===2?'expression':'number',questionHtml:base+'<br>'+prompt,figureHtml:graph2(H,pts,[[-k,c,'ℓ']],edges),explanationHtml:ex};}}
,
  {id:'xt-sp-prism-edge-point',label:'三角柱・辺上の点を頂点とする四角すいの体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'空間の線分は、その線分をふくむ直角三角形を見つけて三平方の定理を使う。錐の体積は、底面に垂直な辺を見つけて高さにする。点が動いても底面からの距離が変わらないことに気づくと計算が短くなる。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;const a=H.R(3,9),b=H.R(3,9),h=H.R(4,12);if(a===b)return null;const t=H.R(1,h-1);
   const m={task,a,b,h,t};const want=SOLVE['xt-sp-prism-edge-point'](m);if(want.includes('NG'))return null;
   const base='右の図に示した立体ABC－DEFは、∠ABC = 90°、AB = '+a+' cm、BC = '+b+' cm、AD = '+h+' cm の三角柱である。辺AD上にあり、頂点A、頂点Dのいずれにも一致しない点をPとし、AP = '+t+' cm とする。';
   const prompt=['頂点Eと点Pを結んだとき、線分EPの長さは何cmか。','点Pと頂点B、点Pと頂点C、点Pと頂点E、点Pと頂点Fをそれぞれ結んだ場合を考える。立体P－BCFEの体積は何cm³か。'][task];
   const PD=h-t;
   const ex=task===0?'辺ADは面DEFに垂直なので∠PDE = 90°。PD = '+h+' − '+t+' = '+PD+' (cm)、DE = AB = '+a+' cm だから、△PDEで EP² = '+PD+'² + '+a+'² = '+(PD*PD+a*a)+'。EP ＞ 0 より EP = '+want.replace(' cm','')+' (cm)。答え '+want
    :'立体P－BCFEは、長方形BCFEを底面とする四角すい。AB ⊥ BC、AB ⊥ BE より、辺ABは面BCFEに垂直。辺ADは面BCFEに平行なので、点Pと面BCFEとの距離はABの長さ '+a+' cm で、点Pが辺AD上のどこにあっても変わらない。よって体積は 1/3 × ('+b+' × '+h+') × '+a+' = '+want.replace(' cm³','')+' (cm³)。答え '+want;
   return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:prismFig(H,a,b,h,t,task),explanationHtml:ex};}}
,
  {id:'xt-sp-pyramid-edge-point',label:'正四角すい・辺上の点までの長さと三角すいの体積',slot:'space',lane:'space',item:'大問5 問1・問2の同系統（本型そのものの出題実績を意味しない）',method:'辺上の点から底面に垂線を引き、高さと、底面上の長さを比で求める。空間の線分は直角三角形をつくって三平方の定理を使う。',year:2024,file:'math_mondai',gen(H){
   let task=H.task!=null?H.task:H.R(0,1);if(task>1)task=1;
   for(let tries=0;tries<200;tries++){const a=H.pick?H.pick([4,6,8,10,12]):[4,6,8,10,12][H.R(0,4)];const h=H.R(4,12);const mn=[[1,1],[1,2],[2,1],[1,3],[3,1],[2,3],[3,2]][H.R(0,6)];const mm=mn[0],n=mn[1],sm=mm+n;
    const m={task,a,h,m:mm,n};const want=SOLVE['xt-sp-pyramid-edge-point'](m);if(want.includes('NG'))continue;
    const base='右の図に示した立体O－ABCDは、底面ABCDが1辺 '+a+' cm の正方形で、OA = OB = OC = OD の正四角すいである。頂点Oから底面ABCDに垂線を引き、底面との交点をHとすると、OH = '+h+' cm である。辺OC上にあり、頂点O、頂点Cのいずれにも一致しない点をPとし、OP : PC = '+mm+' : '+n+' とする。';
    const prompt=['頂点Aと点Pを結んだとき、線分APの長さは何cmか。','点Pと頂点A、点Pと頂点B、点Pと頂点Dをそれぞれ結んだ場合を考える。立体P－ABDの体積は何cm³か。'][task];
    const PI=toFr(h*n/sm);
    const ex=task===0?'点Pから底面ABCDに垂線を引き、底面との交点をIとすると、Iは線分HC上にあり、PI ∥ OH。PC : OC = '+n+' : '+sm+' より PI = '+h+' × '+n+'/'+sm+' = '+PI+' (cm)。AC = '+a+'√2 cm、HC = AC/2 で、HI : HC = '+mm+' : '+sm+' より AI = AC × '+toFr((sm+mm)/(2*sm))+'。AI² = 2 × '+a+'² × ('+toFr((sm+mm)/(2*sm))+')² = '+toFr(a*a*(sm+mm)**2/(2*sm*sm))+'。∠AIP = 90° なので AP² = AI² + PI² = '+toFr(a*a*(sm+mm)**2/(2*sm*sm))+' + '+toFr((h*n/sm)**2)+' = '+toFr(a*a*(sm+mm)**2/(2*sm*sm)+(h*n/sm)**2)+'。AP ＞ 0 より AP = '+want.replace(' cm','')+' (cm)。答え '+want
     :'△ABDの面積は 1/2 × '+a+' × '+a+' = '+toFr(a*a/2)+' (cm²)。点Pから底面ABCDに垂線PIを引くと PI ∥ OH で、PC : OC = '+n+' : '+sm+' より PI = '+h+' × '+n+'/'+sm+' = '+PI+' (cm)。よって体積は 1/3 × '+toFr(a*a/2)+' × '+PI+' = '+want.replace(' cm³','')+' (cm³)。答え '+want;
    return {model:Object.assign(m,{baseContext:base}),answer:{text:want},answerKind:'number',questionHtml:base+'<br>'+prompt,figureHtml:pyramidFig(H,a,h,mm/sm,task),explanationHtml:ex};}
   return null;}} ];
 function pyrCutFig(H,a,h,r){const k=.5,sx=Math.min(250/(a+k*.8*a),230/(h+k*.6*a)),at=([x,y,z])=>[60+(x+k*.8*y)*sx,270-(z+k*.6*y)*sx];
  const O=[a/2,a/2,h],L=(X)=>[O[0]+(X[0]-O[0])*r,O[1]+(X[1]-O[1])*r,O[2]+(X[2]-O[2])*r];const A=[0,0,0],B=[a,0,0],C=[a,a,0],D=[0,a,0];const V={A,B,C,D,O,P:L(A),Q:L(B),R:L(C),S:L(D)};let body='';
  const seg=(p,q,dash)=>body+=H.line(at(V[p]),at(V[q]),dash);
  [['A','B'],['B','C'],['O','A'],['O','B'],['O','C'],['P','Q'],['Q','R']].forEach(e=>seg(e[0],e[1]));[['C','D'],['D','A'],['O','D'],['R','S'],['S','P']].forEach(e=>seg(e[0],e[1],true));
  const off={A:[-14,12],B:[4,14],C:[8,8],D:[-16,-2],O:[-4,-8],P:[-14,2],Q:[6,4],R:[8,0],S:[-14,-2]};
  for(const [n,P] of Object.entries(V)){const q=at(P),o=off[n];body+=(/[PQRS]/.test(n)?'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.5" fill="#111"/>':'')+H.text(q[0]+o[0],q[1]+o[1],n)}
  return H.svg(body,'本文と同じ寸法の比で描いた正四角すいと、底面に平行な切り口の見取図。').replace('0 0 360 210','0 0 360 300');}
 function cylFig(H,r,h,th,task){const sx=Math.min(120/r,190/(h+.7*r)),rx=r*sx,ry=rx*.32,Ox=180,Oy=40+h*sx+ry+20,Ty=Oy-h*sx;
  const pt=(deg,y)=>[Ox+rx*Math.cos(deg*Math.PI/180),y+ry*Math.sin(deg*Math.PI/180)];const fR=60,fQ=60+th;const Rp=pt(fR,Oy),Qp=pt(fQ,Oy),Pp=pt(fR,Ty),O=[Ox,Oy];
  let body='<ellipse cx="'+Ox+'" cy="'+Ty+'" rx="'+rx+'" ry="'+ry+'"/>'+'<path d="M'+(Ox-rx)+' '+Oy+' A'+rx+' '+ry+' 0 0 0 '+(Ox+rx)+' '+Oy+'"/>'+'<path d="M'+(Ox-rx)+' '+Oy+' A'+rx+' '+ry+' 0 0 1 '+(Ox+rx)+' '+Oy+'" stroke-dasharray="5 4"/>';
  body+=H.line([Ox-rx,Oy],[Ox-rx,Ty])+H.line([Ox+rx,Oy],[Ox+rx,Ty]);
  const back=Math.sin(fQ*Math.PI/180)<-1e-9;
  body+=H.line(Pp,Rp)+H.line(Pp,Qp,true)+H.line(O,Qp,true)+H.line(O,Rp,true);if(task===1){body+=H.line(Qp,Rp,true)+H.line(Pp,O,true)}
  const lab=(p,t,dx,dy)=>body+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.5" fill="#111"/>'+H.text(p[0]+dx,p[1]+dy,t);
  lab(O,'O',-4,16);lab(Rp,'R',4,14);lab(Pp,'P',6,-6);lab(Qp,'Q',back?-14:(Qp[0]<Ox?-16:6),back?-6:14);
  return H.svg(body,'本文と同じ寸法の比で描いた円柱と、2つの底面の円周上の点の見取図。').replace('0 0 360 210','0 0 360 '+Math.ceil(Oy+ry+30));}
 function coneFig(H,r,l){const h=Math.sqrt(l*l-r*r),sx=Math.min(110/r,190/h),rx=r*sx,ry=rx*.3,Ox=180,By=30+h*sx,Oy=By-h*sx;
  const pt=deg=>[Ox+rx*Math.cos(deg*Math.PI/180),By+ry*Math.sin(deg*Math.PI/180)];const A=pt(115),O=[Ox,Oy],M=[(A[0]+Ox)/2,(A[1]+Oy)/2];
  let body='<path d="M'+(Ox-rx)+' '+By+' A'+rx+' '+ry+' 0 0 0 '+(Ox+rx)+' '+By+'"/>'+'<path d="M'+(Ox-rx)+' '+By+' A'+rx+' '+ry+' 0 0 1 '+(Ox+rx)+' '+By+'" stroke-dasharray="5 4"/>';
  body+=H.line(O,[Ox-rx,By])+H.line(O,[Ox+rx,By])+H.line(O,A);
  const lab=(p,t,dx,dy)=>body+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.5" fill="#111"/>'+H.text(p[0]+dx,p[1]+dy,t);
  lab(O,'O',-4,-8);lab(A,'A',-6,16);lab(M,'M',-16,4);
  return H.svg(body,'本文と同じ寸法の比で描いた円すいの見取図。').replace('0 0 360 210','0 0 360 '+Math.ceil(By+ry+30));}
 function pyrSideFig(H,a,h,r,task){const k=.5,sx=Math.min(250/(a+k*.8*a),230/(h+k*.6*a)),at=([x,y,z])=>[60+(x+k*.8*y)*sx,270-(z+k*.6*y)*sx];
  const O=[a/2,a/2,h],B=[a,0,0];const V={A:[0,0,0],B,C:[a,a,0],D:[0,a,0],O,P:[O[0]+(B[0]-O[0])*r,O[1]+(B[1]-O[1])*r,O[2]+(B[2]-O[2])*r]};let body='';
  const seg=(p,q,dash)=>body+=H.line(at(V[p]),at(V[q]),dash);
  [['A','B'],['B','C'],['O','A'],['O','B'],['O','C']].forEach(e=>seg(e[0],e[1]));[['C','D'],['D','A'],['O','D']].forEach(e=>seg(e[0],e[1],true));
  if(task===1){seg('A','P');seg('P','C')}
  const off={A:[-14,12],B:[4,14],C:[8,8],D:[-16,-2],O:[-4,-8],P:[-14,-4]};
  for(const [n,P] of Object.entries(V)){if(n==='P'&&task!==1)continue;const q=at(P),o=off[n];body+=(n==='P'?'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.5" fill="#111"/>':'')+H.text(q[0]+o[0],q[1]+o[1],n)}
  return H.svg(body,'本文と同じ寸法の比で描いた正四角すいの見取図。').replace('0 0 360 210','0 0 360 300');}
 function cubePathFig(H,a,t,task){const k=.5,sx=Math.min(250/(a+k*a*.8),230/(a+k*a*.6)),at=([x,y,z])=>[55+(x+k*.8*y)*sx,270-(z+k*.6*y)*sx];
  const pz=task===0?a-t:a/2;const V={A:[0,0,a],B:[a,0,a],C:[a,a,a],D:[0,a,a],E:[0,0,0],F:[a,0,0],G:[a,a,0],H:[0,a,0],P:[0,0,pz]};let body='';
  const seg=(p,q,dash)=>body+=H.line(at(V[p]),at(V[q]),dash);
  [['A','B'],['B','C'],['C','D'],['D','A'],['A','E'],['B','F'],['C','G'],['E','F'],['F','G']].forEach(e=>seg(e[0],e[1]));[['E','H'],['H','G'],['D','H']].forEach(e=>seg(e[0],e[1],true));
  if(task===0){seg('P','F');seg('P','G');seg('E','G',true)}else{seg('B','P');seg('P','H',true)}
  const off={A:[-14,-4],B:[-2,-8],C:[6,-6],D:[-6,-8],E:[-14,14],F:[0,16],G:[8,14],H:[-16,4],P:[-16,4]};
  for(const [n,P] of Object.entries(V)){const q=at(P),o=off[n];body+=(n==='P'?'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.5" fill="#111"/>':'')+H.text(q[0]+o[0],q[1]+o[1],n)}
  return H.svg(body,'本文と同じ寸法の比で描いた立方体の見取図。').replace('0 0 360 210','0 0 360 300');}
 function boxDiagFig(H,a,b,c,t,task){const k=.5,sx=Math.min(250/(a+k*b*.8),220/(c+k*b*.6)),at=([x,y,z])=>[55+(x+k*.8*y)*sx,270-(z+k*.6*y)*sx];
  const V={A:[0,0,c],B:[a,0,c],C:[a,b,c],D:[0,b,c],E:[0,0,0],F:[a,0,0],G:[a,b,0],H:[0,b,0],P:[a,t,0]};let body='';
  const seg=(p,q,dash)=>body+=H.line(at(V[p]),at(V[q]),dash);
  [['A','B'],['B','C'],['C','D'],['D','A'],['A','E'],['B','F'],['C','G'],['E','F'],['F','G']].forEach(e=>seg(e[0],e[1]));[['E','H'],['H','G'],['D','H']].forEach(e=>seg(e[0],e[1],true));
  if(task===0)seg('A','P');else{seg('P','A');seg('P','D');seg('P','E',true);seg('P','H',true)}
  const off={A:[-14,-4],B:[-2,-8],C:[6,-6],D:[-6,-8],E:[-14,14],F:[-4,16],G:[8,14],H:[-16,4],P:[8,8]};
  for(const [n,Q] of Object.entries(V)){const q=at(Q),o=off[n];body+=(n==='P'?'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.5" fill="#111"/>':'')+H.text(q[0]+o[0],q[1]+o[1],n)}
  return H.svg(body,'本文と同じ寸法の比で描いた直方体の見取図。').replace('0 0 360 210','0 0 360 300');}
 function pyramidFig(H,a,h,r,task){const k=.5,sx=Math.min(250/(a+k*.8*a),230/(h+k*.6*a)),at=([x,y,z])=>[60+(x+k*.8*y)*sx,270-(z+k*.6*y)*sx];
  const O=[a/2,a/2,h],C=[a,a,0];const V={A:[0,0,0],B:[a,0,0],C,D:[0,a,0],O,H:[a/2,a/2,0],P:[O[0]+(C[0]-O[0])*r,O[1]+(C[1]-O[1])*r,O[2]+(C[2]-O[2])*r]};let body='';
  const seg=(p,q,dash)=>body+=H.line(at(V[p]),at(V[q]),dash);
  [['A','B'],['B','C'],['O','A'],['O','B'],['O','C']].forEach(e=>seg(e[0],e[1]));[['C','D'],['D','A'],['O','D'],['O','H']].forEach(e=>seg(e[0],e[1],true));
  if(task===0)seg('A','P');else{seg('P','A');seg('P','B');seg('P','D',true);seg('B','D',true)}
  const off={A:[-14,12],B:[4,14],C:[8,8],D:[-16,-2],O:[-4,-8],H:[4,14],P:[8,0]};
  for(const [n,P] of Object.entries(V)){const q=at(P),o=off[n];body+=(n==='P'||n==='H'?'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.5" fill="#111"/>':'')+H.text(q[0]+o[0],q[1]+o[1],n)}
  return H.svg(body,'本文と同じ寸法の比で描いた正四角すいの見取図。').replace('0 0 360 210','0 0 360 300');}
 function boxFig(H,a,b,c,t,task){const k=.5,sx=Math.min(250/(a+k*b*.8),230/(c+k*b*.6)),at=([x,y,z])=>[55+(x+k*.8*y)*sx,270-(z+k*.6*y)*sx];
  const V={A:[0,0,c],B:[a,0,c],C:[a,b,c],D:[0,b,c],E:[0,0,0],F:[a,0,0],G:[a,b,0],H:[0,b,0],P:[a,b,c-t]};let body='';
  const seg=(p,q,dash)=>body+=H.line(at(V[p]),at(V[q]),dash);
  [['A','B'],['B','C'],['C','D'],['D','A'],['A','E'],['B','F'],['C','G'],['E','F'],['F','G']].forEach(e=>seg(e[0],e[1]));[['E','H'],['H','G'],['D','H']].forEach(e=>seg(e[0],e[1],true));
  if(task===0)seg('A','P');else{seg('B','D');seg('B','P');seg('D','P');seg('E','P');seg('F','P');seg('H','P',true)}
  const off={A:[-14,-4],B:[-2,-8],C:[6,-6],D:[-6,-8],E:[-14,14],F:[0,16],G:[8,14],H:[-16,4],P:[8,4]};
  for(const [n,P] of Object.entries(V)){const q=at(P),o=off[n];body+=(n==='P'?'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.5" fill="#111"/>':'')+H.text(q[0]+o[0],q[1]+o[1],n)}
  return H.svg(body,'本文と同じ寸法の比で描いた直方体の見取図。').replace('0 0 360 210','0 0 360 300');}
 function prismFig(H,a,b,h,t,task){const k=.5,sx=Math.min(250/(a+k*b*.8),230/(h+k*b*.6)),at=([x,y,z])=>[60+(x+k*.8*y)*sx,270-(z+k*.6*y)*sx];
  const V={A:[a,0,h],B:[0,0,h],C:[0,b,h],D:[a,0,0],E:[0,0,0],F:[0,b,0],P:[a,0,h-t]};let body='';
  const seg=(p,q,dash)=>body+=H.line(at(V[p]),at(V[q]),dash);
  [['A','B'],['B','C'],['C','A'],['A','D'],['B','E'],['C','F'],['D','E'],['D','F']].forEach(e=>seg(e[0],e[1]));seg('E','F',true);
  if(task===0)seg('E','P');else{seg('P','B');seg('P','E');seg('P','C',true);seg('P','F',true)}
  const off={A:[6,-6],B:[-14,-4],C:[-4,-8],D:[6,14],E:[-14,14],F:[4,14],P:[8,4]};
  for(const [n,P] of Object.entries(V)){const q=at(P),o=off[n];body+=(n==='P'?'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.5" fill="#111"/>':'')+H.text(q[0]+o[0],q[1]+o[1],n)}
  return H.svg(body,'本文と同じ寸法の比で描いた三角柱の見取図。').replace('0 0 360 210','0 0 360 300');}
function eqPrismFig(H,a,h,t,task){const k=.5,sq=a*Math.sqrt(3)/2,sx=Math.min(250/(a+k*sq*.4),230/(h+k*sq*.6)),at=([x,y,z])=>[60+(x+k*.4*(y+sq))*sx,270-(z+k*.6*(y+sq))*sx];
  const V={A:[0,0,h],B:[a/2,-sq,h],C:[a,0,h],D:[0,0,0],E:[a/2,-sq,0],F:[a,0,0],P:[a/2,-sq,h-t]};let body='';
  const seg=(p,q,dash)=>body+=H.line(at(V[p]),at(V[q]),dash);
  [['A','B'],['B','C'],['C','A'],['A','D'],['B','E'],['C','F'],['D','E'],['E','F']].forEach(e=>seg(e[0],e[1]));seg('D','F',true);
  seg('P','A');seg('P','C');
  const off={A:[-14,-4],B:[-14,2],C:[6,-6],D:[-14,14],E:[-4,16],F:[6,14],P:[8,6]};
  for(const [n,P] of Object.entries(V)){const q=at(P),o=off[n];body+=(n==='P'?'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1.5" fill="#111"/>':'')+H.text(q[0]+o[0],q[1]+o[1],n)}
  return H.svg(body,'本文と同じ寸法の比で描いた三角柱の見取図。').replace('0 0 360 210','0 0 360 300');}
 /* 大問5（空間図形）の追加分：根号の表示・見取図の共通部品・検算 */
 const xsR=(N,D)=>{D=D||1;const g=gcd(N,D);N/=g;D/=g;let m=N*D,k=1;for(let d=2;d*d<=m;d++)while(m%(d*d)===0){m/=d*d;k*=d}const f=fr(k,D);return (f[0]===1&&m>1?'':String(f[0]))+(m>1?'√'+m:'')+(f[1]>1?'/'+f[1]:'')};
 const xsSq=n=>{let m=n;for(let d=2;d*d<=m;d++)while(m%(d*d)===0)m/=d*d;return m};
 const xsPi=c=>(c===1?'':toFr(c))+'π';
 const xsBox=(a,b,c)=>({A:[0,0,c],B:[a,0,c],C:[a,b,c],D:[0,b,c],E:[0,0,0],F:[a,0,0],G:[a,b,0],H:[0,b,0]});
 const xsBoxF=[['A','B','C','D'],['E','F','G','H'],['A','B','F','E'],['B','C','G','F'],['C','D','H','G'],['D','A','E','H']];
 const xsPyrF=[['A','B','C','D'],['O','A','B'],['O','B','C'],['O','C','D'],['O','D','A']];
 /* 見えない面だけにのる辺・線分を破線にする（立体の内部を通る線分は、ほかの図と同じく実線） */
 function xsFig(H,V,solids,segs,o){o=o||{};const pr=p=>[p[0]+.4*p[1],p[2]+.3*p[1]],vw=[-.4,1,-.3],hh=o.h||225;
  const nm=Object.keys(V),Q={};nm.forEach(n=>Q[n]=pr(V[n]));const xs=nm.map(n=>Q[n][0]),ys=nm.map(n=>Q[n][1]);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=Math.min(260/(x1-x0||1),hh/(y1-y0||1)),ox=180-(x0+x1)/2*s,oy=150+(y0+y1)/2*s;
  const at=n=>[ox+Q[n][0]*s,oy-Q[n][1]*s];
  const sub=(u,v)=>u.map((x,i)=>x-v[i]),cr=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],dt=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
  const L=1+Math.max(...nm.map(n=>Math.max(...V[n].map(Math.abs)))),F=[];
  solids.forEach((fs,si)=>{const all=[...new Set(fs.flat())],c=[0,1,2].map(i=>all.reduce((t,n)=>t+V[n][i],0)/all.length);
   fs.forEach(f=>{let n=cr(sub(V[f[1]],V[f[0]]),sub(V[f[2]],V[f[0]]));const ln=Math.sqrt(dt(n,n));n=n.map(x=>x/ln);if(dt(n,sub(c,V[f[0]]))>0)n=n.map(x=>-x);F.push({f,n,si,vis:dt(n,vw)<-1e-9})})});
  const on=(g,p)=>Math.abs(dt(g.n,sub(V[p],V[g.f[0]])))<1e-7*L;
  let body='';const done=new Set(),SG=[];const ln=(u,v,d)=>{SG.push([at(u),at(v)]);body+=H.line(at(u),at(v),d)};
  F.forEach(g=>g.f.forEach((u,i)=>{const v=g.f[(i+1)%g.f.length],key=g.si+':'+[u,v].sort().join('-');if(done.has(key))return;done.add(key);const vis=F.some(e=>e.si===g.si&&e.vis&&e.f.includes(u)&&e.f.includes(v));ln(u,v,!vis)}));
  (segs||[]).forEach(([u,v,fl])=>{let d=fl;if(d==null){const c=F.filter(g=>g.si===0&&on(g,u)&&on(g,v));d=c.length>0&&!c.some(g=>g.vis)}ln(u,v,!!d)});
  /* 文字は、線・点・ほかの文字からいちばん離れる向きに置く */
  const sv=[...new Set(solids[0].flat())],C=[0,1].map(i=>sv.reduce((t,n)=>t+at(n)[i],0)/sv.length),PT=nm.map(at),LB=[];
  const dseg=(c,[p,q])=>{const dx=q[0]-p[0],dy=q[1]-p[1],L2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((c[0]-p[0])*dx+(c[1]-p[1])*dy)/L2));return Math.hypot(c[0]-p[0]-t*dx,c[1]-p[1]-t*dy)};
  nm.forEach(n=>{if((o.hide||[]).includes(n))return;const p=at(n);let c;
   if(o.off&&o.off[n])c=[p[0]+o.off[n][0]+4.5,p[1]+o.off[n][1]-4.5];
   else{let best=-1e9;const aw=Math.atan2(p[1]-C[1],p[0]-C[0]);for(const r of [11,14,17])for(let k=0;k<24;k++){const th=k*Math.PI/12,q=[p[0]+r*Math.cos(th),p[1]+r*Math.sin(th)];if(q[0]<8||q[0]>352||q[1]<10||q[1]>292)continue;
     const s1=Math.min(...SG.map(g=>dseg(q,g))),s2=Math.min(99,...PT.filter(z=>z!==p).map(z=>Math.hypot(z[0]-q[0],z[1]-q[1]))),s3=Math.min(99,...LB.map(z=>Math.hypot(z[0]-q[0],z[1]-q[1])));
     const sc=Math.min(s1,8)*2+Math.min(s2,10)+Math.min(s3,14)*1.5+1.5*Math.cos(th-aw)-(r-11)*.35;if(sc>best){best=sc;c=q}}}
   LB.push(c);body+=((o.dots||[]).includes(n)?'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.5" fill="#111"/>':'')+H.text(c[0]-4.5,c[1]+4.5,n)});
  return H.svg(body,o.cap||'本文と同じ寸法の比で描いた見取図。').replace('0 0 360 210','0 0 360 300');}
 /* 円すい（k を与えると、母線を k : (1−k) に分ける点を通り底面に平行な切り口もかく） */
 function xsConeFig(H,r,l,k){const h=Math.sqrt(l*l-r*r),s=Math.min(110/r,190/h),rx=r*s,ry=rx*.3,Ox=180,By=35+h*s,Oy=By-h*s,d=(By-Oy)/ry,w=Math.sqrt(1-1/(d*d));
  /* 頂点から底面の円にひいた接線を輪郭にし、手前の弧を実線、奥の弧を破線にする */
  const el=(cy,a,b)=>{const L=[Ox-a*w,cy-b/d],R=[Ox+a*w,cy-b/d];return '<path d="M'+L[0]+' '+L[1]+' A'+a+' '+b+' 0 1 0 '+R[0]+' '+R[1]+'"/>'+'<path d="M'+L[0]+' '+L[1]+' A'+a+' '+b+' 0 0 1 '+R[0]+' '+R[1]+'" stroke-dasharray="5 4"/>'};
  const A=[Ox+rx*Math.cos(115*Math.PI/180),By+ry*Math.sin(115*Math.PI/180)],O=[Ox,Oy],Hc=[Ox,By];
  let body=el(By,rx,ry)+H.line(O,[Ox-rx*w,By-ry/d])+H.line(O,[Ox+rx*w,By-ry/d])+H.line(O,A)+H.line(O,Hc,true)+H.line(Hc,A,true);
  const lab=(p,t,dx,dy)=>body+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.5" fill="#111"/>'+H.text(p[0]+dx,p[1]+dy,t);
  if(k!=null){const cy=Oy+k*(By-Oy);body+=el(cy,rx*k,ry*k);lab([Ox+k*(A[0]-Ox),Oy+k*(A[1]-Oy)],'P',-15,12)}
  lab(O,'O',-4,-8);lab(A,'A',-6,16);lab(Hc,'H',6,14);
  return H.svg(body,k!=null?'本文と同じ寸法の比で描いた円すいと、底面に平行な切り口の見取図。':'本文と同じ寸法の比で描いた円すいの見取図。').replace('0 0 360 210','0 0 360 '+Math.ceil(By+ry+30));}
 Object.assign(SOLVE,{
  'xt-sp-cube-trapezoid-cut':m=>{const {a,p}=m,q=a-p;if(a%2||p%2||p<=0||p>=a)return 'NG';if(m.task===0)return xsR((a+p)*(a+p)*(2*a*a+q*q),4)+' cm²';return toFr(a*(a*a+a*p+p*p)/6)+' cm³'},
  'xt-sp-tetra-regular-mid':m=>{const {a}=m;if(a%2)return 'NG';return m.task===0?xsR(a**4,8)+' cm²':xsR(a**6,288)+' cm³'},
  'xt-sp-pyramid-diag-mid-cut':m=>{const {a,l}=m,h2=l*l-a*a/2;if(a%2||h2<=0)return 'NG';return m.task===0?xsR(a*a*l*l,8)+' cm²':xsR(a**4*h2,16)+' cm³'},
  'xt-sp-box-plane-distance':m=>{const {a,c}=m,N=a*a+2*c*c;return m.task===0?xsR(a*a*N,4)+' cm²':xsR(a*a*c*c,N)+' cm'},
  'xt-sp-box-wrap-path':m=>{const {a,b,c}=m,W=2*(a+b);return m.task===0?xsR(W*W+c*c)+' cm':toFr(a*b*(c-c*a/W)/3)+' cm³'},
  'xt-sp-cone-frustum':m=>{const {r,l,mm,nn}=m,h=Math.sqrt(l*l-r*r),t=mm+nn;if(!Number.isInteger(h))return 'NG';if(m.task===0){const v=r*l*(t*t-mm*mm)/(t*t);return Number.isInteger(v)?xsPi(v)+' cm²':'NG'}const v=r*r*h*(t**3-mm**3)/(3*t**3);return Number.isInteger(v)&&r*r*h%3===0?xsPi(v)+' cm³':'NG'},
  'xt-sp-box-moving-point':m=>{const {a,b,c,s,u}=m;if(s<=0||s>=a||u<=0||u>=c||a*b*u%6)return 'NG';return m.task===0?xsR((a-s)**2+b*b+c*c)+' cm':(a+c-u)+'秒後'},
  'xt-sp-cube-rhombus-cut':m=>{const {a}=m;if(a%2)return 'NG';return m.task===0?xsR(6*a**4,4)+' cm²':toFr(a**3/3)+' cm³'},
  'xt-sp-cube-octahedron':m=>{const {a}=m;if(a%2)return 'NG';return m.task===0?xsR(3*a**4,64)+' cm²':toFr(a**3/6)+' cm³'},
  'xt-sp-box-vertical-section':m=>{const {a,b,c,t}=m;if(t<=0||t>=b)return 'NG';if(m.task===0)return xsR(c*c*(a*a+t*t))+' cm²';const g=gcd(t,2*b-t);return (t/g)+' : '+((2*b-t)/g)},
  'xt-sp-box-surface-shortest':m=>{const {a,b,c}=m;if(a===b||b===c||a===c)return 'NG';const X=[(a+b)**2+c*c,(a+c)**2+b*b,(b+c)**2+a*a];if(m.task===0)return xsR(X[0])+' cm';if(Math.min(...X)===X[0])return 'NG';return xsR(Math.min(...X))+' cm'},
  'xt-sp-cone-net-surface':m=>{const {r,l}=m;if(l<=r||360*r%l)return 'NG';return m.task===0?(360*r/l)+'°':xsPi(r*r+r*l)+' cm²'}});
 function cubeTetraFig(H,a){const k=.5,sx=Math.min(250/(a+k*a*.8),230/(a+k*a*.6)),at=([x,y,z])=>[55+(x+k*.8*y)*sx,270-(z+k*.6*y)*sx];
  const V={A:[0,0,a],B:[a,0,a],C:[a,a,a],D:[0,a,a],E:[0,0,0],F:[a,0,0],G:[a,a,0],H:[0,a,0]};let body='';
  const seg=(u,v,dash)=>body+=H.line(at(V[u]),at(V[v]),dash);
  [['A','B'],['B','C'],['C','D'],['D','A'],['A','E'],['B','F'],['C','G'],['E','F'],['F','G']].forEach(e=>seg(e[0],e[1]));[['E','H'],['H','G'],['D','H']].forEach(e=>seg(e[0],e[1],true));
  seg('A','C');seg('A','F');seg('C','F');seg('A','H',true);seg('C','H',true);seg('F','H',true);
  const off={A:[-14,-4],B:[-2,-8],C:[6,-6],D:[-6,-8],E:[-14,14],F:[0,16],G:[8,14],H:[-16,4]};
  for(const [n,P] of Object.entries(V)){const pt=at(P),o=off[n];body+=H.text(pt[0]+o[0],pt[1]+o[1],n)}
  return H.svg(body,'本文と同じ寸法の比で描いた立方体の見取図。').replace('0 0 360 210','0 0 360 300');}
 function cubeCutFig(H,a,p,q,r){const k=.5,sx=Math.min(250/(a+k*a*.8),230/(a+k*a*.6)),at=([x,y,z])=>[55+(x+k*.8*y)*sx,270-(z+k*.6*y)*sx];
  const V={A:[0,0,a],B:[a,0,a],C:[a,a,a],D:[0,a,a],E:[0,0,0],F:[a,0,0],G:[a,a,0],H:[0,a,0],P:[p,0,a],Q:[0,q,a],R:[0,0,a-r]};let body='';
  const seg=(u,v,dash)=>body+=H.line(at(V[u]),at(V[v]),dash);
  [['A','B'],['B','C'],['C','D'],['D','A'],['A','E'],['B','F'],['C','G'],['E','F'],['F','G']].forEach(e=>seg(e[0],e[1]));[['E','H'],['H','G'],['D','H']].forEach(e=>seg(e[0],e[1],true));
  seg('P','Q');seg('Q','R');seg('R','P');
  const off={A:[-14,-4],B:[-2,-8],C:[6,-6],D:[-6,-8],E:[-14,14],F:[0,16],G:[8,14],H:[-16,4],P:[4,14],Q:[-4,-8],R:[-14,6]};
  for(const [n,P] of Object.entries(V)){if(['P','Q','R'].includes(n)&&['B','D','E'].some(m=>V[m].every((c,i)=>Math.abs(c-P[i])<1e-9)))continue;const pt=at(P),o=off[n];body+=(['P','Q','R'].includes(n)?'<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="1.5" fill="#111"/>':'')+H.text(pt[0]+o[0],pt[1]+o[1],n)}
  return H.svg(body,'本文と同じ寸法の比で描いた立方体の見取図。').replace('0 0 360 210','0 0 360 300');}
 function graph2(H,points,lines,edges,curves){const vals=Object.values(points);vals.push([0,0]);const xs=vals.map(p=>p[0]),ys=vals.map(p=>p[1]);const dx=Math.max(...xs)-Math.min(...xs)||1,dy=Math.max(...ys)-Math.min(...ys)||1;
  const lx=Math.min(...xs)-.3*dx,hx=Math.max(...xs)+.3*dx,ly=Math.min(...ys)-.3*dy,hy=Math.max(...ys)+.3*dy;const sx=260/(hx-lx),sy=220/(hy-ly),at=p=>[180+(p[0]-(lx+hx)/2)*sx,150-(p[1]-(ly+hy)/2)*sy];let body='';
  body+=H.line(at([lx,0]),at([hx,0]))+H.line(at([0,ly]),at([0,hy]));const X=at([hx,0]),Y=at([0,hy]);body+=H.text(X[0]+8,X[1]+7,'x')+H.text(Y[0]+8,Y[1],'y');
  lines.forEach(([m,b,label])=>{const ps=[[lx,m*lx+b],[hx,m*hx+b],[(ly-b)/m,ly],[(hy-b)/m,hy]].filter(p=>p.every(Number.isFinite)&&p[0]>=lx-1e-7&&p[0]<=hx+1e-7&&p[1]>=ly-1e-7&&p[1]<=hy+1e-7).sort((a,b)=>a[0]-b[0]);if(ps.length>=2){body+=H.line(at(ps[0]),at(ps[ps.length-1]));const E=at(ps[ps.length-1]);body+=H.text(E[0]+6,E[1]+(m<0?-4:-8),label);}});
  (curves||[]).forEach(([a,label])=>{let prev=null,last=null;for(let i=0;i<=80;i++){const x=lx+(hx-lx)*i/80,y=a*x*x;if(y>hy+1e-9||y<ly-1e-9){prev=null;continue}const V=[x,y];if(prev)body+=H.line(at(prev),at(V));prev=V;last=V}if(last){const E=at(last);body+=H.text(E[0]+6,E[1]+4,label)}});
  for(const [a,b] of edges)body+=H.line(at(points[a]),at(points[b]));
  const off={O:[-16,16],A:[6,-8],B:[2,16],P:[2,16],Q:[8,-4],R:[8,10]};
  for(const [name,P] of Object.entries(points)){const V=at(P),o=off[name]||[6,-6];body+='<circle cx="'+V[0]+'" cy="'+V[1]+'" r="1.5" fill="#111"/>'+H.text(V[0]+o[0],V[1]+o[1],name);}
  return H.svg(body,'本文と同じ条件から描いた図。直線は点の先まで続く。').replace('0 0 360 210','0 0 360 300');}
 /* 大問の問1〜問3（問2）で図と数値がそろうように、どの問でも同じ乱数の列から作り、ほかの問でも同じ数値になる組だけを使う */
 const BIG_SIG=m=>m&&typeof m.baseContext==='string'?m.baseContext.replace(/原点から点\(1, 0\)までの距離[^。]*。/,''):JSON.stringify(Object.entries(m||{}).filter(([k,v])=>!['task','extraId'].includes(k)&&!(BIG_TASKKEYS[k])&&(typeof v!=='object'||(Array.isArray(v)&&v.every(x=>typeof x==='number')))).sort((a,b)=>a[0]<b[0]?-1:1));
 const BIG_TASKKEYS={};
 function bigSame(d,H){if(H.task==null)return null;const parts=d.slot==='space'?2:3,t=H.task%parts,sd=H.R(1,2147483646);
  const mk=(tt,k)=>{let st=(sd+k*7919)%2147483647||1;const rr=()=>{st=st*48271%2147483647;return (st-1)/2147483646};const R=(a,b)=>a+Math.floor(rr()*(b-a+1));const H2=Object.assign({},H,{R,s:()=>rr()<.5?-1:1,task:tt});let p=null;for(let i=0;i<40&&!p;i++)p=d.gen(H2);return p};
  for(let k=0;k<80;k++){const mine=mk(t,k);if(!mine)continue;const sig=BIG_SIG(mine.model);let ok=true;for(let tt=0;tt<parts&&ok;tt++){if(tt===t)continue;const o=mk(tt,k);if(!o||BIG_SIG(o.model)!==sig)ok=false}if(ok)return mine}
  return null}
 function register(api){
  for(const d of BIG)api.registerType({id:d.id,label:d.label,slot:d.slot,lane:d.lane,reviewStatus:'reviewed-original',references:[{...ref1(d.year,d.file)[0],section:3,item:d.item}],method:d.method,
   constraints:['図と本文は同じ数値モデルから作る','答えを別の方法（数値で解く）で独立に検算'],originalityChanges:['過去問の関数の大問の解き方を参考にした独自の構成','題材が出題されることを主張しない'],
   verificationFamily:'extra_big',presentationKind:'graph-two-figures',generate:H=>{let p=bigSame(d,H);if(!p)for(let i=0;i<40&&!p;i++)p=d.gen(H);if(!p)throw Error(d.id+' generation failed');p.model.extraId=d.id;if(p.explanationHtml)p.explanationHtml=String(p.explanationHtml).replace(/ × 1\/1(?![\d/])/g,' × 1');return p},answerText:p=>p.answer.text});
  for(const d of DEFS)api.registerType({id:d.id,label:d.label,slot:d.slot||'short',lane:d.lane||'probability',reviewStatus:'reviewed-original',references:d.item?[{...ref1(d.year,d.file)[0],item:d.item}]:ref1(d.year,d.file),method:d.method,
   constraints:['有限個の全事象を数え上げて独立検算','中学範囲で解け、条件を本文に明示'],originalityChanges:['過去問の確率の領域から、場面と問う条件を変えた新作','題材が出題されることを主張しない'],
   verificationFamily:'extra_short',presentationKind:'short',generate:H=>{let p=null;for(let i=0;i<20&&!p;i++)p=d.gen(H);if(!p)p=d.gen(H);p.model.extraId=d.id;if(p.explanationHtml)p.explanationHtml=String(p.explanationHtml).replace(/ × 1\/1(?![\d/])/g,' × 1');return p},answerText:p=>p.answer.text||ft(p.answer.value)});
 }
 const verifier={check(p){
  const id=p.typeId||p.family||(p.model&&p.model.extraId),m=p.model||{};
  if(SOLVE[id]){const x=SOLVE[id](m);if(typeof x==='string'){if(x==='NG'||!p.answer||p.answer.text!==x||!(p.explanationHtml||'').endsWith('答え '+x)||/undefined|NaN|Infinity/.test((p.questionHtml||'')+(p.explanationHtml||'')))throw Error(id+' answer mismatch '+x);return true;}const tail=id==='xt-data-relfreq-compare'?'答え '+x+'組':'= '+x;if(!Number.isFinite(x)||!p.answer||p.answer.value!==x||!(p.explanationHtml||'').endsWith(tail)||/undefined|NaN|Infinity/.test((p.questionHtml||'')+(p.explanationHtml||'')))throw Error(id+' answer mismatch '+x);return true;}
  const f=COUNT[id];if(!f)throw Error('extra verifier missing '+id);
  const [y,n]=f(m);if(!(y>0&&y<=n))throw Error(id+' bad count');const v=fr(y,n);
  if(!p.answer||p.answer.value[0]!==v[0]||p.answer.value[1]!==v[1])throw Error(id+' answer mismatch '+ft(v));
  if(/undefined|NaN|Infinity/.test((p.questionHtml||'')+(p.explanationHtml||'')))throw Error(id+' invalid printed value');
  if(!(p.explanationHtml||'').includes(ft(v)))throw Error(id+' explanation lacks answer');
  return true;}};
 return {register,verifier,ids:DEFS.map(d=>d.id).concat(BIG.map(d=>d.id))};
});
