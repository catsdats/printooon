/* --- 定期アップデート121：平行線と折れ線（2回・3回折れ曲がる） --- */
addVariants('t2_angle','parallel',
 d=>{if(d===0)return null;const n=d===1?2:3;const h=12;
  for(let tr=0;tr<800;tr++){const al=R(6,14)*5;const ts=[];for(let i=0;i<n;i++)ts.push(R(4,13)*5);
   const vert=pick(n===2?[[8,8,8],[7,9,8],[9,7,8],[8,7,9],[7,8,9]]:[[6,6,6,6],[7,5,5,7],[6,5,6,7],[7,6,5,6]]);const rd=t=>t*Math.PI/180;const dirs=[V(Math.cos(rd(al)),Math.sin(rd(al)))];ts.forEach((t,i)=>dirs.push(i%2===0?V(-Math.cos(rd(t)),Math.sin(rd(t))):V(Math.cos(rd(t)),Math.sin(rd(t)))));
   const pts=[V(0,-h)];dirs.forEach((dv,i)=>pts.push(vadd(pts[i],vmul(dv,vert[i]/dv.y))));if(dirs.some((dv,i)=>vert[i]/dv.y<(i===0||i===n?12:8)))continue;
   const xs=pts.map(p=>p.x);const mid=(Math.min(...xs)+Math.max(...xs))/2;const P2=pts.map(p=>vadd(p,V(-mid,0)));
   const W1=Math.min(...xs)-mid-10,W2=Math.max(...xs)-mid+10;if(W2-W1>70)continue;
   let ok=true;for(let i=1;i<P2.length-1;i++){if(i%2===1&&!(P2[i].x>P2[i-1].x+3&&P2[i].x>P2[i+1].x+3))ok=false;if(i%2===0&&!(P2[i].x<P2[i-1].x-3&&P2[i].x<P2[i+1].x-3))ok=false}if(!ok)continue;
   const names=n===2?['A','P','Q','B']:['A','P','Q','R','B'];
   const vang=[];for(let i=1;i<=n;i++)vang.push((i===1?al:ts[i-2])+ts[i-1]);const last=ts[n-1];if(last<30)continue;
   if(vang.some(v=>v>=170||v<=20))continue;
   const xi=n===2?1:3;const xv=vang[xi-1];
   const f=new Fig();f.seg(V(W1,-h),V(W2,-h),{w:0.45}).seg(V(W1,h),V(W2,h),{w:0.45});f.text(V(W2+2.6,-h),'ℓ',{size:3.6,italic:1});f.text(V(W2+2.6,h),'m',{size:3.6,italic:1});
   for(let i=0;i<P2.length-1;i++)f.seg(P2[i],P2[i+1]);
   names.forEach((nm,i)=>{const off=i===0?V(-1.5,-2.6):i===P2.length-1?V(-1.5,3.2):i%2===1?V(2.8,0.8):V(-4.4,0.8);f.text(vadd(P2[i],off),nm,{size:3.4})});
   f.ang(P2[0],vadd(P2[0],V(10,0)),P2[1],al+'°',{r:5.5});
   const lastP=P2[P2.length-1],lastDir=n%2===0?V(-10,0):V(10,0);f.ang(lastP,vadd(lastP,lastDir),P2[P2.length-2],last+'°',{r:5.5});
   for(let i=1;i<=n;i++)f.ang(P2[i],P2[i-1],P2[i+1],i===xi?'x':vang[i-1]+'°',{r:4.5});
   const nm=names;const lab=i=>`∠${nm[i-1]}${nm[i]}${nm[i+1]}`;
   const q=`右の図で、ℓ ∥ m です。点${nm[0]}は直線ℓ上、点${nm[n+1]}は直線m上にあります。∠x の大きさを求めなさい。`;
   let ex;
   if(n===2)ex=eqLines(`点P、点Qを通り、直線ℓに平行な直線をそれぞれひく`,`点Qを通る平行線と QB がつくる角は、錯角で ${last}°`,`${lab(2)} = ${vang[1]}° なので、点Qを通る平行線と QP がつくる角は ${vang[1]}° − ${last}° = ${ts[0]}°`,`点Pを通る平行線と PQ がつくる角も、錯角で ${ts[0]}°`,`点Pを通る平行線と PA がつくる角は、錯角で ${al}°`,`∠x = ${al}° + ${ts[0]}° = ${xv}°`,`（折れ曲がった点で、左向きの角の和と右向きの角の和は等しい：∠x + ${last}° = ${al}° + ${vang[1]}°）`);
   else ex=eqLines(`点P、Q、Rを通り、直線ℓに平行な直線をそれぞれひく`,`点Pを通る平行線と PA がつくる角は、錯角で ${al}° なので、PQ がつくる角は ${vang[0]}° − ${al}° = ${ts[0]}°`,`点Qを通る平行線と QP がつくる角は、錯角で ${ts[0]}° なので、QR がつくる角は ${vang[1]}° − ${ts[0]}° = ${ts[1]}°`,`点Rを通る平行線と RQ がつくる角は、錯角で ${ts[1]}°`,`点Rを通る平行線と RB がつくる角は、錯角で ${last}°`,`∠x = ${ts[1]}° + ${last}° = ${xv}°`,`（右向きの角の和 ＝ 左向きの角の和：${vang[0]}° + ∠x = ${al}° + ${vang[1]}° + ${last}° と考えてもよい）`);
   return P(q,xv+'°',ex,{fig:f.svg()})}return null});
