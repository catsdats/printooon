/* ===== 型の追加 その12（定期アップデート 2026-12-16）：一次関数と三角形の面積（原点と2点・等積変形） ===== */
addVariants('t2_linf','area',
 d=>{if(d===0)return null;let n,dd,c,p,r,q,s,ok=false;
  for(let t=0;t<300&&!ok;t++){dd=pick([1,1,2,2,3]);n=R(-4,4);if(!n||gcd(Math.abs(n),dd)!==1)continue;c=R(-4,4);if(!c)continue;if(d===2&&(Math.abs(2*c)>7||c<0&&2*c<-5))continue;
   p=-R(1,5);r=R(1,5);if(p%dd||r%dd)continue;q=n*p/dd+c;s=n*r/dd+c;ok=Math.abs(q)<=6&&Math.abs(s)<=6&&q>-6&&s>-6&&q!==0&&s!==0;if(ok){const sn=Math.abs(c)*(r-p)/Math.hypot(p,q)/Math.hypot(r,s);if(sn<0.65||Math.abs(c)<2)ok=false}}
  if(!ok)return null;const S2=Math.abs(c)*(r-p);/* 面積の2倍 */
  const f=plane([-6,6],[-6,8],3.8,{grid:false,nums:false});plot(f,x=>n/dd*x+c,-6,6,{w:0.5});const A=f.T(V(p,q)),B=f.T(V(r,s)),O=f.T(V(0,0));
  f.poly([O,A,B],{fill:'#e6e6e6',w:0.35});f.dot(A).dot(B);
  const nv=(()=>{let v=vperp(vunit(vsub(B,A)));if(vdot(v,vsub(O,A))>0)v=vmul(v,-1);return v})();const lb=(P0,x,y,t)=>f.text(vadd(P0,vmul(nv,3.2)),t,{size:3.3});lb(A,p,q,'A');lb(B,r,s,'B');
  const q0=`右の図のように、2点 A(${mn(p)}, ${mn(q)})、B(${mn(r)}, ${mn(s)}) を通る直線があります。座標の1目もりを1cmとします。`;
  const lineEx=[`傾き = (${mn(s)} − ${pn(q)}) ÷ (${mn(r)} − ${pn(p)}) = ${fr(n,dd)}`,`${Y} = ${lin([n,dd],0)} + ${MI('b')} に A(${mn(p)}, ${mn(q)}) を代入して ${mn(q)} = ${fr(n,dd)} × ${pn(p)} + ${MI('b')}　→　${MI('b')} = ${mn(c)}`,`よって ${linEq(n,dd,c)}`];
  const areaEx=[`直線ABとy軸の交点を C(0, ${mn(c)}) とすると、△OAB = △OAC + △OBC`,`OC = ${Math.abs(c)} を底辺とすると、高さはそれぞれ ${-p}、${r}`,`${fr(1,2)} × ${Math.abs(c)} × ${-p} + ${fr(1,2)} × ${Math.abs(c)} × ${r} = ${nice(S2/2)}（cm${sup(2)}）`];
  if(d===1)return P(q0+'<br>(1) 直線ABの式を求めなさい。<br>(2) △OABの面積を求めなさい。',`(1) ${linEq(n,dd,c)}　(2) ${nice(S2/2)} cm${sup(2)}`,eqLines('(1) '+lineEx[0],lineEx[1],'(2) '+areaEx[0],...areaEx.slice(1)),{fig:f.svg()});
  return P(q0+`直線ABとy軸との交点は (0, ${mn(c)}) です。<br>(1) △OABの面積を求めなさい。<br>(2) y軸上に点Pをとり、△PABの面積が△OABの面積と等しくなるようにします。点Pが原点Oと異なるとき、点Pの座標を求めなさい。`,`(1) ${nice(S2/2)} cm${sup(2)}　(2) P(0, ${mn(2*c)})`,eqLines('(1) '+areaEx[0],...areaEx.slice(1),`(2) 直線ABとy軸の交点を C(0, ${mn(c)}) とすると、△PAB = △PAC + △PBC で、高さは(1)と同じ`,`よって PC = OC = ${Math.abs(c)} となればよい。P は O と反対側にあるので P(0, ${mn(c)} ${c>0?'+':'−'} ${Math.abs(c)}) = (0, ${mn(2*c)})`),{fig:f.svg()})});
