/* ===== 型の追加 その9（定期アップデート 2026-12-16）：円と相似（直径と垂線・円外の点からの2本の割線）・相似条件の選択 ===== */

/* --- 中3 円と相似：直径ABと垂線CH（△ACH ∽ △CBH） --- */
addVariants('t3_circ','simc',
 d=>{if(d===0)return null;let a,b;
  if(d===1){[a,b]=pick([[1,4],[4,1],[1,9],[9,1],[2,8],[8,2],[4,9],[9,4],[3,12],[12,3],[2,18],[4,16],[16,4],[9,16],[16,9],[1,16],[3,27]])}
  else{do{a=R(1,8);b=R(2,12)}while(a===b||a/(a+b)<0.15||a/(a+b)>0.85)}
  const s=2*CR/(a+b);const hx=-CR+a*s;if(Math.abs(hx)>CR*0.75)return null;const f=circBase();
  const A=V(-CR,0),B=V(CR,0),H=V(hx,0),C=V(hx,-Math.sqrt(CR*CR-hx*hx));
  f.seg(A,B).seg(A,C).seg(C,B).seg(C,H);f.right(H,B,C,1.8);if(Math.abs(hx)>3)f.dot(V(0,0),{r:0.5});
  cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');f.text(vadd(H,V(hx<0?2.4:-2.4,3.6)),'H',{size:3.2});
  f.side(A,H,a+'cm',C,2.6,{size:3});f.side(H,B,b+'cm',C,2.6,{size:3});
  if(d===1){const c=Math.sqrt(a*b);f.side(C,H,MI('x')+'cm',hx<0?B:A,2.6,{size:3});
   return P(`右の図で、線分ABは円の直径で、点Cは円周上の点です。点Cから直径ABに垂線CHをひきます。AH = ${a}cm、HB = ${b}cm のとき、${X} の値を求めなさい。`,`${X} = ${c}`,eqLines('ABは直径なので ∠ACB = 90°','△ACH と △CBH で、∠AHC = ∠CHB = 90°','∠ACH = 90° − ∠BCH = ∠CBH','2組の角がそれぞれ等しいので △ACH ∽ △CBH',`AH : CH = CH : HB　→　${a} : ${X} = ${X} : ${b}`,`${X}${sup(2)} = ${a*b}、${X} > 0 より ${X} = ${c}`),{fig:f.svg()})}
  const n=a*(a+b);
  return P(`右の図で、線分ABは円の直径で、点Cは円周上の点です。点Cから直径ABに垂線CHをひきます。AH = ${a}cm、HB = ${b}cm のとき、線分ACの長さを求めなさい。`,rt(n)+'cm',eqLines('ABは直径なので ∠ACB = 90°','△ABC と △ACH で、∠ACB = ∠AHC = 90°、∠A は共通','2組の角がそれぞれ等しいので △ABC ∽ △ACH',`AB : AC = AC : AH　→　${a+b} : AC = AC : ${a}`,`AC${sup(2)} = ${a+b} × ${a} = ${n}、AC > 0 より AC = ${rt(n)}cm`),{fig:f.svg()})},
/* --- 中3 円と相似：円の外の点Pからひいた2本の直線（△PAD ∽ △PCB） --- */
 d=>{if(d!==2)return null;let a,b,c,x;let ok=false;for(let t=0;t<200&&!ok;t++){a=R(2,8);b=R(2,10);c=R(2,8);if(c===a)continue;x=a*(a+b)/c-c;ok=Number.isInteger(x)&&x>=2&&x<=14&&Math.abs(x-b)>0}
  if(!ok)return null;const p=a*(a+b);
  let best=null;for(let dP=CR*1.25;dP<=CR*2.6;dP+=0.5){const s=Math.sqrt((dP*dP-CR*CR)/p);const c1=(2*a+b)*s/(2*dP),c2=(2*c+x)*s/(2*dP);if(c1>0.93||c2>0.93||Math.min(a,c)*s<8||Math.min(b,x)*s<7)continue;const g=(Math.acos(c1)+Math.acos(c2))*180/Math.PI;if(g<34)continue;if(!best||Math.abs(g-46)<Math.abs(best.g-46))best={dP,s,f1:Math.acos(c1),f2:Math.acos(c2),g}}
  if(!best)return null;const {dP,s}=best;const Pp=V(dP,0);const u1=V(-Math.cos(best.f1),-Math.sin(best.f1)),u2=V(-Math.cos(best.f2),Math.sin(best.f2));
  const A=vadd(Pp,vmul(u1,a*s)),B=vadd(Pp,vmul(u1,(a+b)*s)),C=vadd(Pp,vmul(u2,c*s)),D=vadd(Pp,vmul(u2,(c+x)*s));
  const f=circBase();f.seg(Pp,B).seg(Pp,D);f.dot(Pp,{r:0.5});
  f.text(vadd(A,V(-2.2,4.2)),'A',{size:3.4});cl(f,B,'B');f.text(vadd(C,V(-2.2,-3)),'C',{size:3.4});cl(f,D,'D');f.text(vadd(Pp,V(3,0.9)),'P',{size:3.2});
  f.side(Pp,A,a+'cm',D,2.6,{size:3});const off=(U,W)=>{const h=vdist(U,W)/2;const sg=CR-Math.sqrt(CR*CR-h*h);return sg>6?2.8:sg+3.4};f.side(A,B,b+'cm',D,off(A,B),{size:3});f.side(Pp,C,c+'cm',B,2.6,{size:3});f.side(C,D,MI('x')+'cm',B,off(C,D),{size:3});
  return P(`右の図のように、円の外の点Pから2本の直線をひき、円との交点を点Pに近い方からそれぞれA、B、およびC、Dとし、CD = ${X} cm とします。PA = ${a}cm、AB = ${b}cm、PC = ${c}cm のとき、${X} の値を求めなさい。`,`${X} = ${x}`,eqLines('線分AD、CBをひくと、△PAD と △PCB で','∠P は共通','∠PDA = ∠PBC（弧ACに対する円周角）','2組の角がそれぞれ等しいので △PAD ∽ △PCB',`PA : PC = PD : PB　→　${a} : ${c} = (${c} + ${X}) : ${a+b}`,`${c}(${c} + ${X}) = ${a} × ${a+b} = ${p}`,`${c} + ${X} = ${p} × ${fr(1,c)} = ${p/c}`,`${X} = ${p/c} − ${c} = ${x}`),{fig:f.svg()})});

/* --- 中3 相似条件：相似な三角形をえらぶ（文章のみ） --- */
addVariants('t3_sim','cond',
 d=>{if(d!==1)return null;const K='アイウエ'.split('');let base,opts,cond;
  if(R(0,1)){const p=R(3,7),q=R(4,9);if(p===q)return null;const th=pick([40,50,60,70,80,100]);const m=pick([2,3]);const m2=pick([1.5,2,3].filter(z=>z!==m));
   base=`AB = ${p}cm、BC = ${q}cm、∠B = ${th}°`;
   const right=`DE = ${dec(p*m,p*m%1?1:0)}cm、EF = ${dec(q*m,q*m%1?1:0)}cm、∠E = ${th}°`;
   const w1=`DE = ${dec(p*m,p*m%1?1:0)}cm、EF = ${dec(q*m2,q*m2%1?1:0)}cm、∠E = ${th}°`;
   const w2=`DE = ${dec(p*m,p*m%1?1:0)}cm、EF = ${dec(q*m,q*m%1?1:0)}cm、∠D = ${th}°`;
   const w3=`DE = ${dec(p*m,p*m%1?1:0)}cm、EF = ${dec(q*m,q*m%1?1:0)}cm、∠E = ${th+10}°`;
   opts=[right,w1,w2,w3];cond='2組の辺の比とその間の角がそれぞれ等しい'}
  else{const al=R(4,9)*10,be=R(3,7)*10;if(al+be>=150||al===be)return null;const ga=180-al-be;if(ga===al||ga===be)return null;
   base=`∠A = ${al}°、∠B = ${be}°`;
   const right=`∠D = ${al}°、∠F = ${ga}°`;const w1=`∠D = ${ga}°、∠E = ${al+10}°`;const w2=`∠D = ${be}°、∠E = ${ga+10}°`;const w3=`∠E = ${al}°、∠F = ${be+10}°`;
   const tri=(x,y)=>[x,y,180-x-y].sort((u,v)=>u-v).join();const bs=tri(al,be);if(tri(ga,al+10)===bs||tri(be,ga+10)===bs||tri(al,be+10)===bs)return null;
   opts=[right,w1,w2,w3];cond='2組の角がそれぞれ等しい'}
  const ord=shuffle([0,1,2,3]);const ans=K[ord.indexOf(0)];
  const list=ord.map((o,i)=>`${K[i]}　△DEF：${opts[o]}`).join('<br>');
  const why=cond==='2組の角がそれぞれ等しい'?`${ans}の△DEFは ∠E = 180° − ∠D − ∠F = ${180-parseInt(opts[0].match(/\d+/g)[0])-parseInt(opts[0].match(/\d+/g)[1])}° となり、∠A = ∠D、∠B = ∠E`:`${ans}は AB : DE = BC : EF = 1 : ${opts[0].match(/DE = ([\d.]+)/)[1]/Number(base.match(/AB = (\d+)/)[1])}、∠B = ∠E`;
  return P(`△ABCは ${base} です。次のア〜エの△DEFのうち、△ABCと相似になるものを1つえらび、そのときに使う相似条件を答えなさい。<br>${list}`,`${ans}、${cond}`,eqLines(why,`よって「${cond}」から △ABC ∽ △DEF`,'ほかは、対応する辺の比や角が等しくならない'))});
