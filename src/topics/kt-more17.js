/* --- 定期アップデート13：動く点と面積（長方形） --- */
const mvFig=(a,b,x,qx)=>{const s=Math.min(3,40/Math.max(a,b));const f=new Fig();const A=V(0,0),B=V(0,a*s),C=V(b*s,a*s),D=V(b*s,0);f.poly([A,B,C,D]);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);
 const Pp=V(0,x*s),Q=V(qx*s,a*s);f.poly([Pp,B,Q],{fill:'#e8e8e8'});f.dot(Pp).dot(Q);f.text(vadd(Pp,V(-3,0)),'P',{size:3.3});f.text(vadd(Q,V(0,3.6)),'Q',{size:3.3});
 return f};
addVariants('t3_quadword','move',
 d=>{if(d!==1)return null;let a,r1,r2,b;for(let t=0;t<50;t++){a=R(7,14);r1=R(1,Math.floor((a-1)/2));r2=a-r1;b=2*r2+2*R(0,2);if(r1<r2&&b!==a&&b<=24)break;b=0}if(!b)return null;const S=r1*r2;
  const f=mvFig(a,b,r1,2*r1);
  return P(`右の図のような、AB = ${a}cm、BC = ${b}cm の長方形ABCDがあります。点PはAを出発して辺AB上をBまで毎秒1cmで、点QはPと同時にBを出発して辺BC上をCまで毎秒2cmで動きます。△PBQの面積が${S}cm${sup(2)}になるのは、出発してから何秒後ですか。すべて答えなさい。`,`${r1}秒後と${r2}秒後`,eqLines(`${X} 秒後に PB = (${a} − ${X}) cm、BQ = 2${X} cm（0 ≦ ${X} ≦ ${Math.min(a,b/2)}）`,`${fr(1,2)} × (${a} − ${X}) × 2${X} = ${S}`,`${X}${sup(2)} − ${a}${X} + ${S} = 0、(${X} − ${r1})(${X} − ${r2}) = 0`,`${X} = ${r1}、${r2}。どちらも 0 ≦ ${X} ≦ ${Math.min(a,b/2)} にあてはまる`),{fig:f.svg()})},
 d=>{if(d!==2)return null;let a,b,r,S=0;for(let t=0;t<80;t++){a=R(6,12);b=R(a+2,16);r=R(1,a-1);const pr=a*b-r*r;if(pr%2===0){S=pr/2;break}}if(!S)return null;
  const s0=Math.min(3,40/Math.max(a,b));const f=new Fig();const A=V(0,0),B=V(0,a*s0),C=V(b*s0,a*s0),D=V(b*s0,0);f.poly([A,B,C,D]);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);
  const Pp=V(0,r*s0),Q=V((b-r)*s0,a*s0);f.poly([Pp,Q,D],{fill:'#e8e8e8'});f.dot(Pp).dot(Q);f.text(vadd(Pp,V(-3,0)),'P',{size:3.3});f.text(vadd(Q,V(0,3.6)),'Q',{size:3.3});
  return P(`右の図のような、AB = ${a}cm、BC = ${b}cm の長方形ABCDがあります。点PはAを出発して辺AB上をBまで、点QはPと同時にCを出発して辺CB上をBまで、どちらも毎秒1cmで動きます。△DPQの面積が${S}cm${sup(2)}になるのは、出発してから何秒後ですか。`,`${r}秒後`,
   eqLines(`${X} 秒後に AP = CQ = ${X} cm、PB = (${a} − ${X}) cm、BQ = (${b} − ${X}) cm（0 ≦ ${X} ≦ ${a}）`,`△DPQ は、長方形から △DAP、△PBQ、△QCD をひいたもの`,`${a*b} − ${fr(1,2)} × ${b} × ${X} − ${fr(1,2)}(${a} − ${X})(${b} − ${X}) − ${fr(1,2)} × ${a} × ${X} = ${S}`,`かっこをはずして　${a*b} − ${fr(b,2)}${X} − ${fr(a*b,2)} + ${fr(a+b,2)}${X} − ${fr(1,2)}${X}${sup(2)} − ${fr(a,2)}${X} = ${S}`,`${X} の項は消えるので　${fr(a*b,2)} − ${fr(1,2)}${X}${sup(2)} = ${S}`,`${fr(1,2)}${X}${sup(2)} = ${fr(a*b,2)} − ${S}`,`${X}${sup(2)} = ${a*b-2*S}`,`${X} = ±${r}。0 ≦ ${X} ≦ ${a} より ${X} = ${r}`),{fig:f.svg()})});
