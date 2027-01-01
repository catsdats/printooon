/* --- 定期アップデート177：残っていた型（図が必要な型をふくむ）を追加：三角形と四角形・確率・箱ひげ図・二次方程式の利用・y=ax²・相似・円・三平方・標本調査 --- */
(function(){
const fP=(n,d)=>{const g=gcd(n,d);return g>1?`<span class="frac"><span class="top">${n}</span><span class="bottom">${d}</span></span> = ${fr(n,d)}`:fr(n,d)};
const lerp=(a,b,t)=>V(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t);
const reflect=(Pt,A,B)=>{const u=vunit(vsub(B,A));const pr=vadd(A,vmul(u,vdot(vsub(Pt,A),u)));return vsub(vmul(pr,2),Pt)};
const angAt=(Vt,A,B)=>{const u=vsub(A,Vt),w=vsub(B,Vt);return Math.acos(Math.max(-1,Math.min(1,vdot(u,w)/vlen(u)/vlen(w))))*180/Math.PI};
const par=(Pt,A,B)=>{const u=vsub(B,A);return vdot(vsub(Pt,A),u)/vdot(u,u)};/* 線分AB上の位置（0〜1） */
const triA=(A,B,C)=>Math.abs((B.x-A.x)*(C.y-A.y)-(C.x-A.x)*(B.y-A.y))/2;
const pm=p=>({x:Math.round(p.x*1000)/1000,y:Math.round(p.y*1000)/1000});
const EQ='ただし、どの目が出ることも同様に確からしいものとします。';
const DICE=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)DICE.push([a,b]);
const pl=a=>a.map(s=>`(${s[0]}, ${s[1]})`).join('、');
/* 図の文字どうしの重なりを調べる（重なる図は作り直す） */
const tbx=svg=>[...svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" font-size="([\d.]+)"[^>]*text-anchor="(\w+)"[^>]*>(.*?)<\/text>/g)].map(m=>{const x=+m[1],y=+m[2],fs=+m[3],t=m[5].replace(/<[^>]+>/g,''),w=fs*0.55*[...t].reduce((a,c)=>a+(c.charCodeAt(0)>255?1.8:1),0);const x0=m[4]==='start'?x:m[4]==='end'?x-w:x-w/2;return {x0,x1:x0+w,y0:y-fs*0.75,y1:y+fs*0.2}});
const ovlAny=svg=>{const b=tbx(svg);for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++)if(Math.min(b[i].x1,b[j].x1)-Math.max(b[i].x0,b[j].x0)>-1.4&&Math.min(b[i].y1,b[j].y1)-Math.max(b[i].y0,b[j].y0)>-0.4)return true;return false};/* 文字の幅は目安なので、少しすき間をあける */

/* ===================== 中2 三角形と四角形 ===================== */
/* 正三角形の1辺の延長と二等辺三角形（基礎） */
addVariants('t2_quad','iso',
 d=>{if(d!==0)return null;
  const k=R(0,1);const s=24,h=s*Math.sqrt(3)/2;const A=V(0,-h),B=V(-s/2,0),C=V(s/2,0);const f=new Fig();
  if(k===0){const D=V(s/2+s,0);f.poly([A,B,C]).seg(C,D).seg(A,D);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.text(vadd(C,V(0,3.6)),'C',{size:3.3});f.lab(D,'D',[A,C]);f.tick(A,B).tick(B,C).tick(C,A).tick(C,D);
   return P(`右の図で、△ABCは正三角形で、点Dは辺BCをCの方へ延長した直線上にあり、CD = CA です。次の角の大きさを求めなさい。<br>(1) ∠ACD<br>(2) ∠ADC<br>(3) ∠BAD`,
    `(1) 120°　(2) 30°　(3) 90°`,
    eqLines(`(1) 正三角形の1つの角は 60° なので　∠ACD = 180° − 60° = 120°`,`(2) CD = CA より、△CAD は二等辺三角形なので　∠ADC = (180° − 120°) ÷ 2 = 30°`,`(3) ∠CAD = ∠ADC = 30° なので　∠BAD = 60° + 30° = 90°`),
    {fig:f.svg(),model:{k},blanks:['(1)','(2)','(3)']})}
  const D=vadd(A,vmul(vunit(vsub(A,B)),s));f.poly([A,B,C]).seg(A,D).seg(C,D);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.lab(D,'D',[B,C]);f.lab(A,'A',C,3.6);f.tick(A,B).tick(B,C).tick(C,A).tick(A,D);
  return P(`右の図で、△ABCは正三角形で、点Dは辺BAをAの方へ延長した直線上にあり、AD = AC です。次の角の大きさを求めなさい。<br>(1) ∠CAD<br>(2) ∠ADC<br>(3) ∠BCD`,
   `(1) 120°　(2) 30°　(3) 90°`,
   eqLines(`(1) 正三角形の1つの角は 60° なので　∠CAD = 180° − 60° = 120°`,`(2) AD = AC より、△ACD は二等辺三角形なので　∠ADC = (180° − 120°) ÷ 2 = 30°`,`(3) ∠ACD = ∠ADC = 30° なので　∠BCD = 60° + 30° = 90°`),
   {fig:f.svg(),model:{k},blanks:['(1)','(2)','(3)']})});
/* 二等辺三角形の折り返し：頂点Aを底辺上の点Fへ（発展） */
addVariants('t2_quad','iso',
 d=>{if(d!==2)return null;
  for(let t=0;t<80;t++){const a=2*R(20,38),b=(180-a)/2;const [A,B,C]=isoTri(a,44);
   const geo=tt=>{const F=lerp(B,C,tt);const M=vmid(A,F),dir=vperp(vsub(F,A));const D=vint(M,vadd(M,dir),A,B),E=vint(M,vadd(M,dir),A,C);return {F,D,E,x:D?angAt(D,B,F):NaN}};
   const grid=[];for(let tt=0.12;tt<=0.88;tt+=0.004)grid.push([tt,geo(tt).x]);
   const xs=grid.map(g=>g[1]).filter(isFinite);const lo=Math.ceil(Math.min(...xs)),hi=Math.floor(Math.max(...xs));if(hi-lo<4)continue;
   const x=R(lo+1,hi-1);let t0=null,t1=null;for(let i=0;i+1<grid.length;i++){if((grid[i][1]-x)*(grid[i+1][1]-x)<=0){t0=grid[i][0];t1=grid[i+1][0];break}}if(t0===null)continue;
   const s0=Math.sign(geo(t0).x-x);for(let it=0;it<60;it++){const m=(t0+t1)/2;if(Math.sign(geo(m).x-x)===s0)t0=m;else t1=m}
   const {F,D,E}=geo((t0+t1)/2);const pD=par(D,A,B),pE=par(E,A,C),pF=par(F,B,C);if(pD<0.15||pD>0.85||pE<0.15||pE>0.85||pF<0.15||pF>0.85)continue;
   const bfd=180-b-x,cfe=b+x-a,cef=2*a-x;if(bfd<15||cfe<15||cef<15)continue;
   const f=new Fig();f.seg(B,D).seg(D,A,{dash:'1.2 1',w:0.3}).seg(A,E,{dash:'1.2 1',w:0.3}).seg(E,C).seg(C,B).seg(D,E).seg(D,F).seg(F,E);
   f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.lab(D,'D',vmid(A,C),3.4);f.lab(E,'E',vmid(A,B),3.4);f.text(vadd(F,V(0,3.6)),'F',{size:3.3});
   f.ang(A,B,C,a+'°',{r:4.5});f.ang(D,B,F,x+'°',{r:4});
   return P(`右の図のように、AB = AC、∠A = ${a}° の二等辺三角形ABCを、線分DEを折り目として、頂点Aが辺BC上の点Fに重なるように折り返しました。∠BDF = ${x}° のとき、次の角の大きさを求めなさい。<br>(1) ∠DFE<br>(2) ∠BFD<br>(3) ∠CEF`,
    `(1) ${a}°　(2) ${bfd}°　(3) ${cef}°`,
    eqLines(`(1) 折り返した角なので　∠DFE = ∠A = ${a}°`,`(2) ∠B = ∠C = (180° − ${a}°) ÷ 2 = ${b}°`,`△DBF で　∠BFD = 180° − ${b}° − ${x}° = ${bfd}°`,`(3) ∠CFE = 180° − ${bfd}° − ${a}° = ${cfe}°`,`△EFC で　∠CEF = 180° − ${b}° − ${cfe}° = ${cef}°`),
    {fig:f.svg(),model:{a,x,A:pm(A),B:pm(B),C:pm(C),D:pm(D),E:pm(E),F:pm(F)},blanks:['(1)','(2)','(3)']})}return null});

/* 数値で「平行四辺形といえるか」を判定（標準） */
addVariants('t2_quad','para',
 d=>{if(d!==1)return null;
  const pq=()=>{const p=R(3,9);let q=R(3,11);if(q===p)q++;return [p,q]};
  const mk=[
   ()=>{const a=R(55,80);return ['ang1',`∠A = ${a}°、∠B = ${180-a}°、∠C = ${a}°、∠D = ${180-a}°`,1,'2組の対角がそれぞれ等しい']},
   ()=>{const a=R(55,80);return ['ang2',`∠A = ${a}°、∠B = ${180-a}°、∠C = ${180-a}°、∠D = ${a}°`,0,'対角の∠Aと∠Cが等しくない']},
   ()=>{const [p,q]=pq();return ['sid1',`AB = ${p}cm、BC = ${q}cm、CD = ${p}cm、DA = ${q}cm`,1,'2組の対辺がそれぞれ等しい']},
   ()=>{const [p,q]=pq();return ['sid2',`AB = ${p}cm、BC = ${p}cm、CD = ${q}cm、DA = ${q}cm`,0,'対辺のABとCDが等しくない']},
   ()=>{const p=R(4,12);return ['pe1',`AD ∥ BC、AD = BC = ${p}cm`,1,'1組の対辺が平行でその長さが等しい']},
   ()=>{const p=R(4,12);return ['pe2',`AD ∥ BC、AB = DC = ${p}cm`,0,'等しいのは平行でない方の1組の対辺なので、等脚台形になることがある']},
   ()=>{const [m,n]=pq();return ['dg1',`OA = ${m}cm、OB = ${n}cm、OC = ${m}cm、OD = ${n}cm`,1,'対角線がそれぞれの中点で交わる']},
   ()=>{const [m,n]=pq();let n2=R(3,11);if(n2===n)n2=n+1;return ['dg2',`OA = ${m}cm、OB = ${n}cm、OC = ${m}cm、OD = ${n2}cm`,0,'OB と OD が等しくないので、対角線BDの中点で交わっていない']},
   ()=>{let a=R(55,80);return ['ap1',`AB ∥ DC、∠A = ∠C = ${a}°`,1,`AB ∥ DC より ∠D = 180° − ${a}° = ${180-a}°、∠C + ∠D = 180° なので AD ∥ BC。2組の対辺がそれぞれ平行`]}];
  for(let t=0;t<50;t++){const items=shuffle(mk).slice(0,5).map(g=>g());if(!items.some(x=>x[2])||items.every(x=>x[2]))continue;
   const ans=items.map((x,i)=>x[2]?KANA[i]:null).filter(Boolean).join('、');
   return P(`四角形ABCDの対角線の交点をOとします。次のア〜オのうち、四角形ABCDが平行四辺形であるといえるものをすべて選びなさい。<br>`+items.map((x,i)=>`${KANA[i]}　${x[1]}`).join('<br>'),
    ans,eqLines(...items.map((x,i)=>`${KANA[i]}　${x[2]?'いえる':'いえない'}（${x[3]}）`)),
    {model:{items:items.map(x=>[x[0],x[1],x[2]])},blanks:['答え']})}return null});
/* 平行四辺形を対角線で折り返す（発展） */
addVariants('t2_quad','para',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const be=R(52,78),x=R(14,Math.floor((be-12)/2));const L=34;const s=L*Math.sin(x*Math.PI/180)/Math.sin((be-x)*Math.PI/180);if(s<16||s>30)continue;
   const B=V(0,0),C=V(L,0),A=V(s*Math.cos(be*Math.PI/180),-s*Math.sin(be*Math.PI/180)),D=vadd(A,V(L,0));const E=reflect(C,B,D);const F=vint(B,E,A,D);if(!F)continue;const pF=par(F,A,D);if(pF<0.15||pF>0.85)continue;if(par(F,B,E)>0.9)continue;
   const f=new Fig();f.seg(A,B).seg(A,D).seg(B,D).seg(B,C,{dash:'1.2 1',w:0.3}).seg(C,D,{dash:'1.2 1',w:0.3}).seg(B,E).seg(E,D);
   f.lab(A,'A',[B,D]);f.lab(B,'B',[A,D,C]);f.lab(C,'C',[A,B,D]);f.lab(D,'D',[A,B,C]);f.lab(E,'E',[B,D],3.4);f.lab(F,'F',vmid(B,D),3.6);
   return P(`右の図のように、平行四辺形ABCDを、対角線BDを折り目として折り返し、頂点Cが移った点をEとします。線分BEと辺ADの交点をFとします。∠ABC = ${be}°、∠DBC = ${x}° のとき、次の問いに答えなさい。<br>(1) ∠BFD の大きさを求めなさい。<br>(2) ∠ABF の大きさを求めなさい。<br>(3) △ABF と合同な三角形を答えなさい。`,
    `(1) ${180-2*x}°　(2) ${be-2*x}°　(3) △EDF`,
    eqLines(`折り返したので　∠FBD = ∠CBD = ${x}°`,`AD ∥ BC より錯角は等しいので　∠FDB = ∠CBD = ${x}°`,`(1) △FBD で　∠BFD = 180° − ${x}° × 2 = ${180-2*x}°`,`(2) ∠ABF = ∠ABC − ∠FBD − ∠DBC = ${be}° − ${x}° − ${x}° = ${be-2*x}°`,`(3) △ABF と △EDF で、AB = CD = ED、∠BAF = ∠BCD = ∠DEF、∠AFB = ∠EFD（対頂角）より ∠ABF = ∠EDF`,`1組の辺とその両端の角がそれぞれ等しいので　△ABF ≡ △EDF`),
    {fig:f.svg(),model:{be,x,A:pm(A),B:pm(B),C:pm(C),D:pm(D),E:pm(E),F:pm(F)},blanks:['(1)','(2)','(3)']})}return null});

/* 正方形の外側に正三角形（標準） */
addVariants('t2_quad','special',
 d=>{if(d!==1)return null;
  const s=24;const A=V(0,0),B=V(0,s),C=V(s,s),D=V(s,0),E=V(s/2,-s*Math.sqrt(3)/2);const F=vint(B,E,A,C);const k=R(0,1);
  const f=new Fig();f.poly([A,B,C,D]).seg(A,E).seg(E,D).seg(B,E).seg(C,E).seg(A,C,{w:0.3});
  f.lab(A,'A',[C,E],3.4);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.lab(D,'D',[B,E],3.4);f.lab(E,'E',[A,D]);f.text(vadd(F,V(3.4,0.4)),'F',{size:3.3});
  return P(`右の図のように、正方形ABCDの外側に、辺ADを1辺とする正三角形EADをつくり、線分BE、CEをひきます。線分BEと対角線ACの交点をFとするとき、次の角の大きさを求めなさい。<br>(1) ∠ABE<br>(2) ∠BEC<br>(3) ${k?'∠AFB':'∠BFC'}`,
   `(1) 15°　(2) 30°　(3) ${k?120:60}°`,
   eqLines(`(1) ∠BAE = 90° + 60° = 150°、AB = AD = AE より △ABE は二等辺三角形なので　∠ABE = ∠AEB = (180° − 150°) ÷ 2 = 15°`,`(2) 同じように、△DCE で　∠DEC = 15°`,`∠BEC = ∠AED − ∠AEB − ∠DEC = 60° − 15° − 15° = 30°`,`(3) △ABF で、∠BAF = 45°（正方形の対角線）なので　∠AFB = 180° − 45° − 15° = 120°`,...(k?[]:[`∠BFC = 180° − 120° = 60°`])),
   {fig:f.svg(),model:{k},blanks:['(1)','(2)','(3)']})});
/* 四角形ごとの対角線の性質（標準） */
addVariants('t2_quad','special',
 d=>{if(d!==1)return null;
  const props=['2本の対角線の長さが等しい','2本の対角線が垂直に交わる','2本の対角線がそれぞれの中点で交わる','対角線が、頂点の角を二等分する','2本の対角線で、4つの合同な三角形に分けられる'];
  const tab={'平行四辺形':[0,0,1,0,0],'長方形':[1,0,1,0,0],'ひし形':[0,1,1,1,1],'正方形':[1,1,1,1,1]};
  const qs=shuffle(Object.keys(tab)).slice(0,2);const sel=q=>tab[q].map((v,i)=>v?KANA[i]:null).filter(Boolean).join('、');
  return P(`次のア〜オのうち、(1) ${qs[0]}、(2) ${qs[1]} の対角線について、いつも成り立つものをそれぞれすべて選びなさい。<br>`+props.map((p,i)=>`${KANA[i]}　${p}`).join('<br>'),
   `(1) ${sel(qs[0])}　(2) ${sel(qs[1])}`,
   eqLines(`平行四辺形：対角線はそれぞれの中点で交わる`,`長方形：平行四辺形の性質に加えて、対角線の長さが等しい`,`ひし形：平行四辺形の性質に加えて、対角線が垂直に交わり、頂点の角を二等分する（4つの直角三角形は合同）`,`正方形：長方形とひし形の性質をすべてもつ`),
   {model:{qs},blanks:['(1)','(2)']})});

/* 折れ線の境界を1本の線分に直す（作図・標準） */
addVariants('t2_quad','area',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const W=46,H=28;const A=V(0,0),B=V(0,H),C=V(W,H),D=V(W,0);const Pp=V(R(12,34),0),Rr=V(R(10,36),H),Q=V(R(6,40),R(9,19));
   const lx=Pp.x+(Rr.x-Pp.x)*Q.y/H;if(Math.abs(Q.x-lx)<7)continue;const S=vint(Q,vadd(Q,vsub(Rr,Pp)),B,C);if(!S||S.x<5||S.x>W-5||Math.abs(S.x-Rr.x)<6)continue;
   const both=F=>{F.poly([A,B,C,D]);F.poly([Pp,Q,Rr],{open:1,w:0.45});F.lab(A,'A',[B,C,D]);F.lab(B,'B',[A,C,D]);F.lab(C,'C',[A,B,D]);F.lab(D,'D',[A,B,C]);F.text(vadd(Pp,V(0,-3.2)),'P',{size:3.3});F.text(vadd(Rr,V(0,3.6)),'R',{size:3.3});F.lab(Q,'Q',Q.x>lx?V(Q.x-5,Q.y):V(Q.x+5,Q.y),3.2)};
   const f=new Fig();both(f);const g=new Fig();both(g);g.seg(Pp,Rr,{dash:'1.2 1',w:0.3});g.seg(Q,S,{dash:'1.2 1',w:0.3});g.seg(Pp,S,{w:0.55});g.dot(S);g.text(vadd(S,V(0,3.6)),'S',{size:3.3});
   return P(`右の図のように、長方形ABCDの土地が、折れ線PQRを境界として2つに分かれています。それぞれの土地の面積を変えずに、境界を、点Pを通る1本の線分PSに直します。点Sを辺BC上にとり、線分PSを作図しなさい。`,
    '右の図',
    eqLines(`線分PRをひき、点Qを通りPRに平行な直線と辺BCとの交点をSとする。`,`PR ∥ QS より、底辺PRが共通で高さが等しいので　△PQR = △PSR`,`よって、境界を折れ線PQRから線分PSにかえても、それぞれの土地の面積は変わらない。`),
    {fig:f.svg({pad:2}),afig:g.svg({pad:2}),draw:1,model:{P:pm(Pp),Q:pm(Q),R:pm(Rr),S:pm(S),H}})}return null});
/* 辺上の点を通り三角形の面積を二等分する直線（作図・発展） */
addVariants('t2_quad','area',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const B=V(0,32),C=V(50,32),A=V(R(10,40),0);const right=R(0,1);const Pp=V(right?R(31,43):R(7,19),32);const M=vmid(B,C);
   const Q=vint(M,vadd(M,vsub(A,Pp)),A,right?B:C);if(!Q)continue;const pq=par(Q,A,right?B:C);if(pq<0.15||pq>0.85)continue;
   const both=F=>{F.poly([A,B,C]);F.lab(A,'A',[B,C]);F.lab(B,'B',[A,C]);F.lab(C,'C',[A,B]);F.dot(Pp);F.text(vadd(Pp,V(0,3.6)),'P',{size:3.3})};
   const f=new Fig();both(f);const g=new Fig();both(g);g.tick(B,M,2).tick(M,C,2);g.dot(M,{r:0.6});g.text(vadd(M,V(0,3.6)),'M',{size:3.3});g.seg(A,Pp,{dash:'1.2 1',w:0.3});g.seg(M,Q,{dash:'1.2 1',w:0.3});g.seg(Pp,Q,{w:0.55});g.dot(Q);g.lab(Q,'Q',right?C:B,3.4);
   const sd=right?'AB':'AC';
   return P(`右の図の△ABCで、辺BC上の点Pを通り、△ABCの面積を2等分する直線を作図しなさい。`,
    '右の図',
    eqLines(`辺BCの中点Mを、垂直二等分線をかいて求める。`,`線分APをひき、点Mを通りAPに平行な直線と辺${sd}との交点をQとする。直線PQが求める直線。`,`AP ∥ QM より　△QMP = △QMA`,`△Q${right?'B':'C'}P = △Q${right?'B':'C'}M + △QMP = △Q${right?'B':'C'}M + △QMA = △A${right?'B':'C'}M = ${fr(1,2)}△ABC`),
    {fig:f.svg({pad:2}),afig:g.svg({pad:2}),draw:1,model:{A:pm(A),B:pm(B),C:pm(C),P:pm(Pp),Q:pm(Q),right}})}return null});

/* ===================== 中2 確率 ===================== */
/* さいころの目を座標にして △PAB の面積（発展） */
addVariants('t2_prob','dice',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const [p,q]=pick([[6,6],[4,6],[6,4],[6,3],[3,6],[2,6],[6,2],[4,4],[5,5]]);
   const ar=(a,b)=>Math.abs(p*b+q*a-p*q)/2;const cnt=fn=>DICE.filter(([a,b])=>fn(ar(a,b)));
   const ks=[...new Set(DICE.map(([a,b])=>ar(a,b)))].filter(v=>v>0&&Number.isInteger(v)&&cnt(w=>w===v).length>=2);if(!ks.length)continue;const k=pick(ks);
   const ms=[...new Set(DICE.map(([a,b])=>ar(a,b)))].filter(v=>v>0&&Number.isInteger(v)&&v!==k).filter(m=>{const c=cnt(w=>w>=m).length;return c>=3&&c<=30});if(!ms.length)continue;const m=pick(ms);
   const s1=cnt(w=>w===k),s2=cnt(w=>w>=m);
   return P(`大小2つのさいころを同時に投げ、大きいさいころの出た目の数を a、小さいさいころの出た目の数を b として、座標が (a, b) である点Pをとります。また、2点 A(${p}, 0)、B(0, ${q}) をとります。座標の1目もりを1cmとするとき、次の確率を求めなさい。${EQ}<br>(1) △PABの面積が ${k}cm² になる確率<br>(2) △PABの面積が ${m}cm² 以上になる確率`,
    `(1) ${fr(s1.length,36)}　(2) ${fr(s2.length,36)}`,
    eqLines(`目の出方は全部で 6 × 6 = 36 通り`,`直線ABの式は　y = ${lin([-q,p],q)}`,`点Pを通り y 軸に平行な直線と直線ABの交点をQとすると　△PAB = ${fr(1,2)} × PQ × ${p}`,`(1) 面積が ${k}cm² になるのは PQ = ${fr(2*k,p)} のときで ${pl(s1)} の ${s1.length} 通り`,`確率は ${fP(s1.length,36)}`,`(2) 面積が ${m}cm² 以上になるのは PQ ≧ ${fr(2*m,p)} のときで ${pl(s2)} の ${s2.length} 通り`,`確率は ${fP(s2.length,36)}`),
    {model:{p,q,k,m},blanks:['(1)','(2)']})}return null});
/* カードの数を座標にした点が直線・反比例のグラフ上にある（発展） */
addVariants('t2_prob','cards',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const S=pick([[1,2,3,4,5],[1,2,3,4,6],[1,2,3,5,6],[2,3,4,5,6],[1,2,3,4,5,6],[1,2,4,6,8]]);const n=S.length;const PR=[];for(const a of S)for(const b of S)if(a!==b)PR.push([a,b]);
   const [mn_,md]=pick([[1,1],[2,1],[-1,1],[1,2],[3,1],[-2,1]]);const c=R(-4,9);const on=PR.filter(([a,b])=>b*md===mn_*a+c*md);if(on.length<2)continue;
   const hs=[...new Set(PR.map(([a,b])=>a*b))].filter(k=>PR.filter(([a,b])=>a*b===k).length>=4);if(!hs.length)continue;const k=pick(hs);const onh=PR.filter(([a,b])=>a*b===k);
   const T=n*(n-1);
   return P(`${S.join('、')} の数字を1つずつ書いた ${n} 枚のカードがあります。このカードをよくきって、1枚ずつ2回続けてひき、1枚目のカードの数を a、2枚目のカードの数を b として、座標が (a, b) である点Pをとります。ひいたカードはもとにもどしません。次の確率を求めなさい。ただし、どのカードをひくことも同様に確からしいものとします。<br>(1) 点Pが直線 y = ${lin([mn_,md],c)} 上にある確率<br>(2) 点Pが関数 y = ${fr(k,1)}/x のグラフ上にある確率`.replace(`y = ${k}/x`,`y = <span class="frac"><span class="top">${k}</span><span class="bottom">${MI('x')}</span></span>`),
    `(1) ${fr(on.length,T)}　(2) ${fr(onh.length,T)}`,
    eqLines(`ひき方は全部で ${n} × ${n-1} = ${T} 通り`,`(1) b = ${lin([mn_,md],c,'a')} となるのは ${pl(on)} の ${on.length} 通り`,`確率は ${fP(on.length,T)}`,`(2) a × b = ${k} となるのは ${pl(onh)} の ${onh.length} 通り`,`確率は ${fP(onh.length,T)}`),
    {model:{S,mn_,md,c,k},blanks:['(1)','(2)']})}return null});
/* 玉に点数をつけて合計点（発展） */
addVariants('t2_prob','balls',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const pts=pick([[1,2,3],[1,2,4],[1,3,5],[1,2,5]]);const ns=[R(1,3),R(1,3),R(1,2)];const N=sum(ns);if(N<5||N>6)continue;
   const cols=['赤','白','青'];const balls=[];ns.forEach((k,i)=>{for(let j=1;j<=k;j++)balls.push([k>1?cols[i]+j:cols[i],pts[i]])});
   const pairs=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)pairs.push([balls[i],balls[j]]);const T=pairs.length;const tot=pr=>pr[0][1]+pr[1][1];
   const ss=[...new Set(pairs.map(tot))].filter(s=>pairs.filter(x=>tot(x)===s).length>=2);if(!ss.length)continue;const s=pick(ss);
   const us=[...new Set(pairs.map(tot))].filter(u=>u!==s).filter(u=>{const c=pairs.filter(x=>tot(x)>=u).length;return c>=2&&c<T});if(!us.length)continue;const u=pick(us);
   const a1=pairs.filter(x=>tot(x)===s),a2=pairs.filter(x=>tot(x)>=u);const ls=a=>a.map(x=>`{${x[0][0]}, ${x[1][0]}}`).join('、');
   const desc=ns.map((k,i)=>`${cols[i]}玉${k}個`).join('、');
   return P(`袋の中に${desc}が入っていて、赤玉は1個 ${pts[0]}点、白玉は1個 ${pts[1]}点、青玉は1個 ${pts[2]}点とします。この袋から同時に2個の玉を取り出し、2個の玉の点数の合計を得点とします。次の確率を求めなさい。ただし、どの玉を取り出すことも同様に確からしいものとします。<br>(1) 得点が ${s}点になる確率<br>(2) 得点が ${u}点以上になる確率`,
    `(1) ${fr(a1.length,T)}　(2) ${fr(a2.length,T)}`,
    eqLines(`玉を ${balls.map(b=>b[0]).join('、')} と区別すると、2個の取り出し方は全部で ${T} 通り`,`(1) 得点が ${s}点になるのは ${ls(a1)} の ${a1.length} 通り`,`確率は ${fP(a1.length,T)}`,`(2) 得点が ${u}点以上になるのは ${ls(a2)} の ${a2.length} 通り`,`確率は ${fP(a2.length,T)}`),
    {model:{pts,ns,s,u},blanks:['(1)','(2)']})}return null});
/* 男子と女子が1人ずつ選ばれる確率（標準） */
addVariants('t2_prob','choose',
 d=>{if(d!==1)return null;
  for(let t=0;t<50;t++){const m=R(2,4),w=R(2,3),n=m+w;if(n>6||(m===2&&w===2))continue;const L='ABCDEF'.slice(0,n).split('');const boys=L.slice(0,m),girls=L.slice(m);
   const pr=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pr.push([L[i],L[j]]);const T=pr.length;const mix=pr.filter(([x,y])=>boys.includes(x)!==boys.includes(y));const hasA=pr.filter(x=>x.includes('A'));
   return P(`男子${m}人、女子${w}人の合わせて${n}人の中から、くじびきで2人の代表を選びます。次の確率を求めなさい。<br>(1) 男子1人と女子1人が選ばれる確率<br>(2) 男子のAさんが選ばれる確率`,
    `(1) ${fr(mix.length,T)}　(2) ${fr(hasA.length,T)}`,
    eqLines(`男子を ${boys.join('、')}、女子を ${girls.join('、')} とすると、2人の選び方は ${pr.map(x=>`{${x[0]}, ${x[1]}}`).join('、')} の ${T} 通り`,`(1) 男子1人と女子1人になるのは　${m} × ${w} = ${mix.length}（通り）　確率は ${fP(mix.length,T)}`,`(2) Aがふくまれるのは ${hasA.map(x=>`{${x[0]}, ${x[1]}}`).join('、')} の ${hasA.length} 通り`,`確率は ${fP(hasA.length,T)}`),
    {model:{m,w},blanks:['(1)','(2)']})}return null});
/* 3人・4人のじゃんけんであいこ（発展） */
addVariants('t2_prob','choose',
 d=>{if(d!==2)return null;
  const n=pick([3,3,4]);const T=3**n;const nm=n===3?'A、B、C':'A、B、C、D';
  let ai=0,aw=0;for(let c=0;c<T;c++){const h=[];let v=c;for(let i=0;i<n;i++){h.push(v%3);v=Math.floor(v/3)}const kinds=new Set(h).size;if(kinds!==2)ai++;else{/* 0 がグー、1 がチョキ、2 がパー。x は (x+1)%3 に勝つ */const ks=[...new Set(h)];const win=(ks[0]+1)%3===ks[1]?ks[0]:ks[1];if(h[0]===win)aw++}}
  const ex3=[`3人の手の出し方は全部で 3 × 3 × 3 = 27 通り`,`(1) あいこになるのは、3人とも同じ手のとき 3 通りと、3人とも異なる手のとき 3 × 2 × 1 = 6 通りで、合わせて 9 通り`,`確率は ${fP(9,27)}`,`(2) Aの手は 3 通りで、そのそれぞれについて、B、CはAと同じ手かAに負ける手を出し、2人ともAと同じ手の場合を除くので 2 × 2 − 1 = 3 通り`,`3 × 3 = 9（通り）　確率は ${fP(9,27)}`];
  const ex4=[`4人の手の出し方は全部で 3 × 3 × 3 × 3 = 81 通り`,`(1) あいこにならないのは、出ている手がちょうど2種類のとき。2種類の手の選び方は 3 通りで、そのそれぞれについて4人の出し方は 2 × 2 × 2 × 2 − 2 = 14 通りなので　3 × 14 = 42（通り）`,`あいこは 81 − 42 = 39（通り）　確率は ${fP(39,81)}`,`(2) Aの手は 3 通りで、そのそれぞれについて、B、C、DはAと同じ手かAに負ける手を出し、3人ともAと同じ手の場合を除くので 2 × 2 × 2 − 1 = 7 通り`,`3 × 7 = 21（通り）　確率は ${fP(21,81)}`];
  return P(`${nm}の${n}人が1回じゃんけんをします。それぞれがグー、チョキ、パーを出すことは同様に確からしいものとします。次の確率を求めなさい。<br>(1) あいこになる確率<br>(2) Aが勝つ確率（Aをふくむ2人以上が勝つ場合もふくみます）`,
   `(1) ${fr(ai,T)}　(2) ${fr(aw,T)}`,eqLines(...(n===3?ex3:ex4)),{model:{n},blanks:['(1)','(2)']})});

/* ===================== 中2 箱ひげ図 ===================== */
/* 小数のデータの四分位数（標準） */
addVariants('t2_box','quart',
 d=>{if(d!==1)return null;
  const [ctx,u,who,lo,hi]=pick([['50m走の記録','秒','人の生徒',72,99],['50m走の記録','秒','人の生徒',68,95],['ある町の1日の最高気温','℃','日間',112,198]]);
  const n=pick([9,10]);const data=Array.from({length:n},()=>R(lo,hi));const s=data.slice().sort((a,b)=>a-b).map(v=>v*10);/* 100倍の整数 */
  const fd=h=>h%10===0?(h/100).toFixed(1):(h/100).toFixed(2);const av=(a,b)=>(a+b)/2;
  let q1,q2,q3,e1,e2,e3;
  if(n===10){q2=av(s[4],s[5]);q1=s[2];q3=s[7];e1=`下位5個 ${s.slice(0,5).map(fd).join('、')} の中央値`;e2=`5番目と6番目の平均　(${fd(s[4])} + ${fd(s[5])}) ÷ 2`;e3=`上位5個 ${s.slice(5).map(fd).join('、')} の中央値`}
  else{q2=s[4];q1=av(s[1],s[2]);q3=av(s[6],s[7]);e1=`下位4個 ${s.slice(0,4).map(fd).join('、')} の2番目と3番目の平均`;e2=`5番目の値`;e3=`上位4個 ${s.slice(5).map(fd).join('、')} の2番目と3番目の平均`}
  return P(`次のデータは、${n}${who}の${ctx}（${u}）です。第1四分位数、第2四分位数（中央値）、第3四分位数と、四分位範囲を求めなさい。<br>${data.map(v=>(v/10).toFixed(1)).join('、')}`,
   `第1四分位数 ${fd(q1)}${u}、第2四分位数 ${fd(q2)}${u}、第3四分位数 ${fd(q3)}${u}、四分位範囲 ${fd(q3-q1)}${u}`,
   eqLines(`小さい順に並べると　${s.map(fd).join('、')}`,`第2四分位数は ${e2} = ${fd(q2)}`,`第1四分位数は ${e1} = ${fd(q1)}`,`第3四分位数は ${e3} = ${fd(q3)}`,`四分位範囲は　${fd(q3)} − ${fd(q1)} = ${fd(q3-q1)}`),
   {model:{data,n},blanks:['第1','第2','第3','四分位範囲']})});
/* ヒストグラムと箱ひげ図の対応（標準） */
addVariants('t2_box','read',
 d=>{if(d!==1)return null;
  const N=20;const five=c=>{const v=[];c.forEach((k,i)=>{for(let j=0;j<k;j++)v.push(i+1)});return [v[0],(v[4]+v[5])/2,(v[9]+v[10])/2,(v[14]+v[15])/2,v[19]]};
  const shape=w=>{const c=Array(10).fill(0);let tot=0;const ws=w.map(x=>x+rnd()*0.6);const S=sum(ws);ws.forEach((x,i)=>{c[i]=Math.floor(x/S*N)});tot=sum(c);while(tot<N){const i=Math.floor(rnd()*10);if(w[i]>0.2){c[i]++;tot++}}return c};
  for(let t=0;t<300;t++){const W=shuffle([[0.2,0.5,1,2,3,3,2,1,0.5,0.2],[0.3,1,2.5,3,2.5,1.6,1,0.6,0.3,0.1],[0.1,0.3,0.6,1,1.6,2.5,3,2.5,1,0.3],[1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5]]).slice(0,3);
   const cs=W.map(shape);if(cs.some(c=>Math.max(...c)>7||sum(c)!==N))continue;const fs=cs.map(five);
   const key=x=>x.join(',');if(new Set(fs.map(key)).size<3)continue;let ok=true;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const dd=fs[i].map((v,k)=>Math.abs(v-fs[j][k]));if(dd[1]+dd[2]+dd[3]<1.5)ok=false}if(!ok)continue;
   const ai=R(0,2);const ff=fs[ai];
   /* 図：上に箱ひげ図、下にヒストグラム3つ */
   const f=new Fig();const u=6.4;const X0=8;const bx=v=>X0+(v-0.5)*u;
   f.seg(V(bx(ff[0]),4),V(bx(ff[1]),4),{w:0.4}).seg(V(bx(ff[3]),4),V(bx(ff[4]),4),{w:0.4});f.poly([V(bx(ff[1]),1),V(bx(ff[3]),1),V(bx(ff[3]),7),V(bx(ff[1]),7)],{w:0.45,fill:'#fff'});f.seg(V(bx(ff[2]),1),V(bx(ff[2]),7),{w:0.45});f.seg(V(bx(ff[0]),2.4),V(bx(ff[0]),5.6),{w:0.4}).seg(V(bx(ff[4]),2.4),V(bx(ff[4]),5.6),{w:0.4});
   f.seg(V(bx(0.5),10),V(bx(10.5),10),{w:0.4});for(let v=1;v<=10;v++){f.seg(V(bx(v),10),V(bx(v),11.2),{w:0.35});f.text(V(bx(v),13.4),String(v),{size:2.7})}f.text(V(bx(10.5)+1.5,13.4),'(点)',{size:2.6,anchor:'start'});
   const bw=2.7,hu=2.2,gap=9,y0=44;cs.forEach((c,k)=>{const x0=k*(10*bw+gap);for(let yy=0;yy<=7;yy++)f.seg(V(x0,y0-yy*hu),V(x0+10*bw,y0-yy*hu),{w:0.12,col:'#aaa',nob:1});
    c.forEach((v,i)=>{if(v)f.poly([V(x0+i*bw,y0),V(x0+i*bw,y0-v*hu),V(x0+(i+1)*bw,y0-v*hu),V(x0+(i+1)*bw,y0)],{w:0.35,fill:'#e8e8e8'})});
    f.seg(V(x0,y0),V(x0+10*bw,y0),{w:0.4}).seg(V(x0,y0),V(x0,y0-7*hu-1),{w:0.4});for(const yy of [0,2,4,6])f.text(V(x0-1.2,y0-yy*hu),String(yy),{size:2.3,anchor:'end'});
    for(const v of [1,5,10])f.text(V(x0+(v-0.5)*bw,y0+2.8),String(v),{size:2.3});f.text(V(x0+5*bw,y0+7.4),KANA[k],{size:3.4})});
   f.text(V(-3.2,y0-7*hu-3),'(人)',{size:2.4,anchor:'start'});
   const fmt=x=>Number.isInteger(x)?String(x):x.toFixed(1);
   return P(`右の図の上の箱ひげ図は、20人の生徒が受けた10点満点の小テストの得点を表したものです。この箱ひげ図に対応するヒストグラム（得点ごとの人数）を、下のア〜ウから1つ選びなさい。`,
    KANA[ai],
    eqLines(`20人のデータなので、第1四分位数は小さい方から5番目と6番目、中央値は10番目と11番目、第3四分位数は15番目と16番目の値の平均`,...fs.map((x,k)=>`${KANA[k]}　最小値 ${fmt(x[0])}、第1四分位数 ${fmt(x[1])}、中央値 ${fmt(x[2])}、第3四分位数 ${fmt(x[3])}、最大値 ${fmt(x[4])}`),`箱ひげ図の5つの値と一致するのは ${KANA[ai]}`),
    {fig:f.svg({pad:2}),model:{cs,ai},blanks:['答え']})}return null});

/* ===================== 中3 二次方程式の利用 ===================== */
/* 横の道と斜めの道（発展） */
addVariants('t3_quadword','land',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const W=R(14,40),H=R(10,30);if(W<=H)continue;const x=R(2,Math.min(6,H-4));const S=(W-x)*(H-x);const x2=W+H-x;
   const sc=Math.min(50/W,32/H);const w=W*sc,h=H*sc,xs=x*sc;const A=V(0,0),B=V(0,h),C=V(w,h),D=V(w,0);
   const u=w*R(18,30)/100,v=u+w*R(18,30)/100;const yr=h*R(35,55)/100;
   const f=new Fig();f.poly([V(0,yr),V(w,yr),V(w,yr+xs),V(0,yr+xs)],{w:0.25,fill:'#dcdcdc'});f.poly([V(u,0),V(u+xs,0),V(v+xs,h),V(v,h)],{w:0.25,fill:'#dcdcdc'});f.poly([A,B,C,D],{w:0.45});
   f.side(B,C,W+'m',A,3.4,{size:3});f.side(A,B,H+'m',C,3.4,{size:3});f.text(V(u+xs/2,-3.6),'<i>x</i> m',{size:3});f.text(V(w+2,yr+xs/2),'<i>x</i> m',{size:3,anchor:'start'});
   return P(`右の図のように、縦 ${H}m、横 ${W}m の長方形の土地に、同じ幅の道を、横に1本と斜めに1本つくり、残りを畑にします（色のついた部分が道で、斜めの道は平行四辺形です）。道の幅は、横の道は縦の方向に、斜めの道は横の方向にはかって、どちらも x m とします。畑の面積が ${S}m² のとき、x の値を求めなさい。`,
    `${x}`,
    eqLines(`道を土地の端に寄せても畑の面積は変わらないので、畑は縦 (${H} − ${X}) m、横 (${W} − ${X}) m の長方形と同じ面積になる`,`(${H} − ${X})(${W} − ${X}) = ${S}`,`${X}${sup(2)} − ${H+W}${X} + ${H*W} = ${S}`,`${X}${sup(2)} − ${H+W}${X} + ${H*W-S} = 0`,`(${X} − ${x})(${X} − ${x2}) = 0`,`${X} = ${x}、${x2}`,`0 ＜ ${X} ＜ ${H} だから　${X} = ${x}`),
    {fig:f.svg(),model:{W,H,S},blanks:['答え']})}return null});
/* 逆向きに動く2点と三角形の面積（発展） */
addVariants('t3_quadword','move',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const L=2*R(3,7);const [p,q]=pick([[1,1],[1,2],[2,1],[1,3],[3,1],[2,2]]);const mx=Math.max(p,q);if(L%mx)continue;const T=L/mx;if(T<3)continue;const x0=R(1,T);const pq=p*q;if((pq*x0*x0)%2)continue;const S=(L*L-pq*x0*x0)/2;if(S<=0)continue;
   const co=pq===2?'':fr(pq,2);
   const sc=34/L;const A=V(0,0),B=V(0,L*sc),C=V(L*sc,L*sc),D=V(L*sc,0);const tt=Math.min(x0,T)*0.6;const Pp=V(0,p*tt*sc),Q=V((L-q*tt)*sc,L*sc);
   const f=new Fig();f.poly([Pp,Q,D],{w:0.3,fill:'#e4e4e4'});f.poly([A,B,C,D],{w:0.45});f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.dot(Pp).dot(Q);f.text(vadd(Pp,V(-3,0)),'P',{size:3.3});f.text(vadd(Q,V(0,3.6)),'Q',{size:3.3});
   return P(`右の図のような、1辺 ${L}cm の正方形ABCDがあります。点PはAを出発して辺AB上をBまで毎秒 ${p}cm で、点QはPと同時にCを出発して辺CB上をBまで毎秒 ${q}cm で動きます。どちらかの点がBに着いたら、2点とも止まります。出発してから x 秒後の△DPQの面積を y cm² とします。<br>(1) y を x の式で表しなさい。<br>(2) △DPQの面積が ${S}cm² になるのは、出発してから何秒後ですか。`,
    `(1) y = −${co}${X}${sup(2)} + ${L*L/2}　(2) ${x0}秒後`,
    eqLines(`(1) AP = ${cf(p)}${X} cm、PB = (${L} − ${cf(p)}${X}) cm、CQ = ${cf(q)}${X} cm、BQ = (${L} − ${cf(q)}${X}) cm`,`△DPQ = 正方形ABCD − △APD − △PBQ − △QCD`,`${Y} = ${L*L} − ${fr(1,2)} × ${cf(p)}${X} × ${L} − ${fr(1,2)}(${L} − ${cf(p)}${X})(${L} − ${cf(q)}${X}) − ${fr(1,2)} × ${cf(q)}${X} × ${L}`,`= ${L*L} − ${cf(L*p/2)}${X} − ${fr(1,2)}(${L*L} − ${(p+q)*L}${X} + ${cf(pq)}${X}${sup(2)}) − ${cf(L*q/2)}${X}`,`= −${co}${X}${sup(2)} + ${L*L/2}`,`(2) −${co}${X}${sup(2)} + ${L*L/2} = ${S}`,...(pq===2?[`${X}${sup(2)} = ${x0*x0}`]:[`${co}${X}${sup(2)} = ${L*L/2-S}`,`${X}${sup(2)} = ${x0*x0}`]),`${X} = ±${x0}`,`0 ＜ ${X} ≦ ${T} だから　${X} = ${x0}`),
    {fig:f.svg(),model:{L,p,q,S},blanks:['(1)','(2)']})}return null});

/* ===================== 中3 関数 y = ax² ===================== */
/* 重なる部分の面積（場合分け・発展） */
addVariants('t3_parab','use',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const a=pick([6,8,10,12]);const w=R(2,a-2);const h=a+R(0,2);const kind=R(0,1);let S,ans,ex3;
   if(kind===0){S=R(1,Math.floor((w*w-1)/2));if(2*S>=w*w)continue;ans=rt(2*S);ex3=[`${Y} = ${S} は ${fr(w*w,2)} より小さいので、0 ≦ ${X} ≦ ${w} の場合`,`${fr(1,2)}${X}${sup(2)} = ${S}　${X}${sup(2)} = ${2*S}　${X} = ±${rt(2*S)}`,`0 ≦ ${X} ≦ ${w} だから　${X} = ${rt(2*S)}`]}
   else{if(w%2)continue;const x0=R(w+1,a);S=w*x0-w*w/2;ans=String(x0);ex3=[`${Y} = ${S} は ${w*w/2} より大きいので、${w} ≦ ${X} ≦ ${a} の場合`,`${w}${X} − ${w*w/2} = ${S}　${w}${X} = ${S+w*w/2}　${X} = ${S+w*w/2} × ${fr(1,w)} = ${x0}`]}
   const sc=Math.min(3.2,64/(a+w));const Bp=V(0,0),Cp=V(w*sc,0),Ap=V(0,-h*sc),Dp=V(w*sc,-h*sc);const Rr=Bp,Q=V(-a*sc,0),Pp=V(-a*sc,-a*sc);
   const f=new Fig();f.seg(V(-a*sc-6,0),V(w*sc+8,0),{w:0.4});f.poly([Ap,Bp,Cp,Dp],{w:0.45});f.poly([Pp,Q,Rr],{w:0.45});f.right(Q,Pp,Rr,2);
   f.text(vadd(Q,V(-1,3.4)),'Q',{size:3.3});f.text(vadd(Pp,V(0,-3)),'P',{size:3.3});f.text(V(-2.4,3.4),'R',{size:3.3});f.text(V(1.4,3.4),'B',{size:3.3});f.text(vadd(Cp,V(0,3.4)),'C',{size:3.3});f.text(vadd(Ap,V(-2.4,-2)),'A',{size:3.3});f.text(vadd(Dp,V(2.4,-2)),'D',{size:3.3});f.text(V(w*sc+8,-2.2),'ℓ',{size:3.6,italic:1});
   f.side(Pp,Q,a+'cm',Rr,3.4,{size:3});f.side(Ap,Dp,w+'cm',Bp,3,{size:3});f.side(Cp,Dp,h+'cm',Bp,3.4,{size:3});f.arrow(V(-a*sc*0.7,-a*sc-4),V(-a*sc*0.7+10,-a*sc-4),{w:0.4});
   return P(`右の図のように、∠Q = 90°、PQ = QR = ${a}cm の直角二等辺三角形PQRと、AB = ${h}cm、BC = ${w}cm の長方形ABCDが直線ℓ上に並んでいて、頂点Rと頂点Bが重なっています。△PQRを直線ℓにそって矢印の向きに毎秒1cmの速さで動かし、動かし始めてから x 秒後に2つの図形が重なる部分の面積を y cm² とします。（0 ≦ x ≦ ${a}）<br>(1) 0 ≦ x ≦ ${w} のとき、y を x の式で表しなさい。<br>(2) ${w} ≦ x ≦ ${a} のとき、y を x の式で表しなさい。<br>(3) y = ${S} となる x の値を求めなさい。`,
    `(1) y = ${fr(1,2)}${X}${sup(2)}　(2) y = ${w}${X} − ${fr(w*w,2)}　(3) x = ${ans}`,
    eqLines(`(1) 重なる部分は、直角をはさむ2辺がどちらも ${X} cm の直角二等辺三角形なので　${Y} = ${fr(1,2)}${X}${sup(2)}`,`(2) 重なる部分は、辺AB上の辺の長さが ${X} cm、辺DC上の辺の長さが (${X} − ${w}) cm、高さ ${w} cm の台形なので`,`${Y} = ${fr(1,2)} × {${X} + (${X} − ${w})} × ${w} = ${w}${X} − ${fr(w*w,2)}`,`(3) ${X} = ${w} のとき ${Y} = ${fr(w*w,2)}`,...ex3),
    {fig:f.svg({pad:2}),model:{a,w,h,S},blanks:['(1)','(2)','(3)']})}return null});

/* ===================== 中3 相似な図形 ===================== */
const FOLD3=[];for(let s=6;s<=32;s++)for(let p=1;p<s;p++){const un=s*s-s*p+p*p,ud=2*s-p;if(un%ud)continue;const u=un/ud;if(u<=0||u>=s)continue;const be=s-u;const cfN=(s-p)*p,dfN=(s-p)*u;if(be<2||2*p===s||u===p)continue;const g1=be/gcd(cfN,be),g2=be/gcd(dfN,be);if(g1>8||g2>8)continue;FOLD3.push([s,p,u])}
/* 正三角形の折り返しと相似（発展） */
addVariants('t3_sim','cond',
 d=>{if(d!==2||!FOLD3.length)return null;
  const [s,p,u]=pick(FOLD3);const be=s-u,dc=s-p;
  const L=44;const A=V(0,-L*Math.sqrt(3)/2),B=V(-L/2,0),C=V(L/2,0);const D=lerp(B,C,p/s);const M=vmid(A,D),dir=vperp(vsub(D,A));const E=vint(M,vadd(M,dir),A,B),F=vint(M,vadd(M,dir),A,C);
  const f=new Fig();f.seg(B,E).seg(E,A,{dash:'1.2 1',w:0.3}).seg(A,F,{dash:'1.2 1',w:0.3}).seg(F,C).seg(C,B).seg(E,F).seg(E,D).seg(D,F);
  f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.lab(E,'E',vmid(A,C),3.4);f.lab(F,'F',vmid(A,B),3.4);f.text(vadd(D,V(0,3.6)),'D',{size:3.3});
  return P(`右の図のように、1辺が ${s}cm の正三角形ABCを、線分EFを折り目として、頂点Aが辺BC上の点Dに重なるように折り返しました。BD = ${p}cm、AE = ${u}cm のとき、次の問いに答えなさい。<br>(1) △EBD と相似な三角形を答えなさい。<br>(2) 線分CFの長さを求めなさい。<br>(3) 線分DFの長さを求めなさい。`,
   `(1) △DCF　(2) ${fr(dc*p,be)}cm　(3) ${fr(dc*u,be)}cm`,
   eqLines(`(1) △EBD と △DCF で、∠EBD = ∠DCF = 60°`,`折り返した角なので ∠EDF = ∠A = 60°、∠BDE = 180° − 60° − ∠CDF = 120° − ∠CDF`,`△EBD で ∠BED = 180° − 60° − ∠BDE = 120° − ∠BDE より　∠BED = ∠CDF`,`2組の角がそれぞれ等しいので　△EBD ∽ △DCF`,`(2) DE = AE = ${u}cm、BE = ${s} − ${u} = ${be}（cm）、DC = ${s} − ${p} = ${dc}（cm）`,`BE : DC = BD : CF　より　${be} : ${dc} = ${p} : CF`,`${be}CF = ${dc} × ${p} = ${dc*p}`,`CF = ${dc*p} × ${fr(1,be)} = ${fr(dc*p,be)}（cm）`,`(3) BE : DC = DE : DF　より　${be} : ${dc} = ${u} : DF`,`${be}DF = ${dc} × ${u} = ${dc*u}`,`DF = ${dc*u} × ${fr(1,be)} = ${fr(dc*u,be)}（cm）`),
   {fig:f.svg(),model:{s,p,u},blanks:['(1)','(2)','(3)']})});
/* 長方形の折り返しと相似（発展） */
addVariants('t3_sim','cond',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const [a0,h0,w0]=pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[7,24,25]]);const k=R(1,3);const a=a0*k,h=h0*k,w=w0*k;if(w>26||w<5)continue;const fd=w-a;
   const sc=Math.min(46/w,34/h);const A=V(0,0),B=V(0,h*sc),C=V(w*sc,h*sc),D=V(w*sc,0);const F=V(a*sc,0);const E=V(w*sc,fd*a/h*sc);
   const f=new Fig();f.seg(A,B).seg(A,D).seg(D,E).seg(B,E).seg(B,F).seg(F,E).seg(B,C,{dash:'1.2 1',w:0.3}).seg(C,E,{dash:'1.2 1',w:0.3});f.right(F,B,E,2);
   f.lab(A,'A',[B,D]);f.lab(B,'B',[A,C]);f.lab(C,'C',[B,D]);f.lab(D,'D',[A,C]);f.text(vadd(F,V(0,-3)),'F',{size:3.3});f.text(vadd(E,V(3,0.4)),'E',{size:3.3});
   return P(`右の図のように、AB = ${h}cm、AD = ${w}cm の長方形ABCDを、線分BEを折り目として、頂点Cが辺AD上の点Fに重なるように折り返しました。AF = ${a}cm のとき、次の問いに答えなさい。<br>(1) △ABF と相似な三角形を答えなさい。<br>(2) 線分DEの長さを求めなさい。<br>(3) 線分EFの長さを求めなさい。`,
    `(1) △DFE　(2) ${fr(fd*a,h)}cm　(3) ${fr(fd*w,h)}cm`,
    eqLines(`(1) △ABF と △DFE で、∠BAF = ∠FDE = 90°`,`折り返した角なので ∠BFE = ∠BCE = 90°、∠DFE = 90° − ∠AFB`,`△ABF で ∠ABF = 90° − ∠AFB より　∠ABF = ∠DFE`,`2組の角がそれぞれ等しいので　△ABF ∽ △DFE`,`(2) FD = ${w} − ${a} = ${fd}（cm）、BF = BC = ${w}cm`,`AB : DF = AF : DE　より　${h} : ${fd} = ${a} : DE`,`${h}DE = ${fd} × ${a} = ${fd*a}`,`DE = ${fd*a} × ${fr(1,h)} = ${fr(fd*a,h)}（cm）`,`(3) AB : DF = BF : FE　より　${h} : ${fd} = ${w} : FE`,`${h}FE = ${fd*w}　　FE = ${fd*w} × ${fr(1,h)} = ${fr(fd*w,h)}（cm）`),
    {fig:f.svg(),model:{a,h,w},blanks:['(1)','(2)','(3)']})}return null});

/* ===================== 中3 円周角の定理 ===================== */
/* 星形の5つの角の和（発展） */
addVariants('t3_circ','angle',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const g=Array.from({length:4},()=>R(24,46));const last=180-sum(g);if(last<24||last>46)continue;const an=[...g,last];/* α(A) β(B) γ(C) δ(D) ε(E) */
   const [al,bt,gm,dl,ep]=an;const j=R(0,4);const NM='ABCDE';
   const th=[90+R(-15,15)];th.push(th[0]-2*dl);th.push(th[1]-2*ep);th.push(th[2]-2*al);th.push(th[3]-2*bt);const Pt=th.map(cp);const [A,B,C,D,E]=Pt;
   const f=circBase();f.seg(A,C).seg(C,E).seg(E,B).seg(B,D).seg(D,A);Pt.forEach((p,i)=>cl(f,p,NM[i]));
   const tip=[[A,C,D],[B,D,E],[C,E,A],[D,A,B],[E,B,C]];tip.forEach(([v,p1,p2],i)=>f.ang(v,p1,p2,i===j?'x':an[i]+'°',{r:5.5}));
   const Pp=vint(A,C,B,D);f.text(vadd(Pp,vmul(vunit(vsub(Pp,V(0,0))),-3.2)),'P',{size:3.1});
   const apb=al+dl;const giv=an.filter((_,i)=>i!==j);const svg=f.svg();if(ovlAny(svg))continue;
   return P(`右の図で、5点A、B、C、D、Eは円周上にあります。線分ACと線分BDの交点をPとします。<br>(1) ∠x の大きさを求めなさい。<br>(2) ∠APB の大きさを求めなさい。`,
    `(1) ${an[j]}°　(2) ${apb}°`,
    eqLines(`(1) 5つの角 ∠CAD、∠DBE、∠ECA、∠ADB、∠BEC は、それぞれ弧CD、弧DE、弧EA、弧AB、弧BC に対する円周角`,`これらの弧を合わせると円周全体になり、円周全体に対する中心角は 360° なので、5つの円周角の和は 360° ÷ 2 = 180°`,`∠x = 180° − (${giv.join('° + ')}°) = ${an[j]}°`,`(2) ∠APB は △APD の外角なので　∠APB = ∠PAD + ∠PDA = ∠CAD + ∠BDA = ${al}° + ${dl}° = ${apb}°`),
    {fig:svg,model:{an,j,Pt:Pt.map(pm)},blanks:['(1)','(2)']})}return null});
/* 円に内接する四角形の角を中心角から求める（発展） */
addVariants('t3_circ','angle',
 d=>{if(d!==2)return null;
  const m=2*R(40,78);const B=cp(270-m/2),Dp=cp(270+m/2),C=cp(270+R(-Math.floor(m/4),Math.floor(m/4))),A=cp(90+R(-30,30));const O=V(0,0);const E=vadd(C,vmul(vunit(vsub(C,Dp)),11));
  const f=circBase();f.poly([A,B,C,Dp]).seg(O,B).seg(O,Dp).seg(C,E);f.dot(O,{r:0.6});f.text(V(0,-3.2),'O',{size:3.2});cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');cl(f,Dp,'D');f.lab(E,'E',C,3);f.ang(O,B,Dp,m+'°',{r:3.6});
  return P(`右の図で、4点A、B、C、Dは円Oの周上にあり、点Eは辺DCをCの方へ延長した直線上の点です。∠BOD = ${m}° のとき、次の角の大きさを求めなさい。<br>(1) ∠BAD<br>(2) ∠BCD<br>(3) ∠BCE`,
   `(1) ${m/2}°　(2) ${180-m/2}°　(3) ${m/2}°`,
   eqLines(`(1) ∠BAD は、点Aをふくまない方の弧BDに対する円周角なので　∠BAD = ${m}° ÷ 2 = ${m/2}°`,`(2) ∠BCD は、点Cをふくまない方の弧BDに対する円周角で、その弧に対する中心角は 360° − ${m}° = ${360-m}°`,`∠BCD = ${360-m}° ÷ 2 = ${180-m/2}°`,`(3) ∠BCE = 180° − ${180-m/2}° = ${m/2}°`),
   {fig:f.svg(),model:{m,A:pm(A),B:pm(B),C:pm(C),D:pm(Dp),E:pm(E)},blanks:['(1)','(2)','(3)']})});
/* 円外の点から円への接線の作図（標準） */
addVariants('t3_circ','angle',
 d=>{if(d!==1)return null;
  const r=12;const O=V(0,0);const Pp=V(R(30,36),R(-6,6));const dd=vdist(O,Pp);const M=vmid(O,Pp);const [T1,T2]=circX(O,r,M,dd/2);
  const both=F=>{F.circ(O,r,{w:0.45});F.dot(O).dot(Pp);F.text(vadd(O,V(-2.6,2.6)),'O',{size:3.2});F.text(vadd(Pp,V(2.6,0.4)),'P',{size:3.2});F.pts.push(V(-16,-28),V(42,28))};
  const f=new Fig();both(f);const g=new Fig();both(g);g.seg(O,Pp,{w:0.3,dash:'1.2 1'});const [s,e]=perpBis(g,O,Pp);g.seg(s,e,{w:0.25,col:'#555'});g.circ(M,dd/2,{w:0.25,dash:'1.2 1'});g.dot(M,{r:0.6});g.text(vadd(M,V(1.6,3.2)),'M',{size:3});
  [T1,T2].forEach((T,i)=>{const u=vunit(vsub(T,Pp));g.seg(Pp,vadd(T,vmul(u,9)),{w:0.5});g.dot(T,{r:0.6});g.lab(T,i?'B':'A',M,3.2)});
  return P(`右の図で、点Pを通る円Oの接線を2本作図しなさい。`,
   '右の図',
   eqLines(`線分OPの垂直二等分線をかいて、OPの中点Mを求める。`,`Mを中心として、半径MOの円をかき、円Oとの交点をA、Bとする。直線PA、PBが求める接線。`,`OPは円Mの直径なので、直径に対する円周角より ∠OAP = ∠OBP = 90°`,`接線は接点を通る半径に垂直だから、PA、PBは円Oの接線になる。`),
   {fig:f.svg({pad:3}),afig:g.svg({pad:3}),draw:1,model:{O:pm(O),P:pm(Pp),r}})});
/* 接線と割線：PT² = PA × PB（発展） */
addVariants('t3_circ','simc',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const mode=R(0,1);let m,n,r2,tt,ans;
   if(mode===0){m=R(2,9);n=R(4,16);tt=null;r2=n;ans=rt(m*(m+n))}
   else{tt=R(4,15);m=R(1,tt-1);if((tt*tt-m*m)%(2*m))continue;const r=(tt*tt-m*m)/(2*m);if(r<2||r>15)continue;r2=2*r;ans=String(r)}
   const ratio=(m+r2/2)/(r2/2);if(ratio>3.6||ratio<1.3)continue;
   const rr=12,O=V(0,0),Pp=V(-rr*ratio,0),A=V(-rr,0),B=V(rr,0);const cs=rr/(rr*ratio);const T=V(-rr*cs,-rr*Math.sqrt(1-cs*cs));
   const f=new Fig();f.circ(O,rr,{w:0.45});f.seg(Pp,B).seg(Pp,T).seg(T,A).seg(T,B).seg(O,T,{w:0.3});f.dot(O,{r:0.6});f.right(T,O,Pp,1.8);
   f.text(vadd(Pp,V(-2.6,0.4)),'P',{size:3.3});f.text(vadd(A,V(-1.8,3.4)),'A',{size:3.3});f.text(vadd(B,V(2.4,0.4)),'B',{size:3.3});f.text(V(0,3.4),'O',{size:3.2});f.lab(T,'T',O,3.4);
   const giv=mode===0?`PA = ${m}cm、AB = ${n}cm`:`PT = ${tt}cm、PA = ${m}cm`;
   return P(`右の図のように、円Oの直径ABを、Aの方へ延長した直線上の点Pから円Oに接線をひき、接点をTとします。${giv} のとき、次の問いに答えなさい。<br>(1) △PTA と相似な三角形を答えなさい。<br>(2) ${mode===0?'線分PTの長さ':'円Oの半径'}を求めなさい。`,
    `(1) △PBT　(2) ${ans}cm`,
    eqLines(`(1) △PTA と △PBT で、∠P は共通`,`ABは直径なので ∠ATB = 90°、接線は接点を通る半径に垂直なので ∠OTP = 90°`,`OA = OT より ∠OTA = ∠OAT なので　∠PTA = 90° − ∠OTA、∠PBT = 90° − ∠BAT = 90° − ∠OTA`,`よって ∠PTA = ∠PBT で、2組の角がそれぞれ等しいので　△PTA ∽ △PBT`,`(2) PT : PB = PA : PT より　PT${sup(2)} = PA × PB`,...(mode===0?[`PB = ${m} + ${n} = ${m+n}（cm）なので　PT${sup(2)} = ${m} × ${m+n} = ${m*(m+n)}`,`PT ＞ 0 だから　PT = ${ans}（cm）`]:[`半径を ${MI('r')} cm とすると PB = (${m} + 2${MI('r')}) cm`,`${tt}${sup(2)} = ${m}(${m} + 2${MI('r')})　　${tt*tt} = ${m*m} + ${cf(2*m)}${MI('r')}`,`${cf(2*m)}${MI('r')} = ${tt*tt-m*m}　　${MI('r')} = ${tt*tt-m*m} × ${fr(1,2*m)} = ${ans}`])),
    {fig:f.svg(),model:{mode,m,n,tt},blanks:['(1)','(2)']})}return null});

/* ===================== 中3 三平方の定理 ===================== */
/* 方眼の上の線分の長さ（標準） */
addVariants('t3_pyth','side',
 d=>{if(d!==1)return null;
  for(let t=0;t<50;t++){const segs=[0,1,2].map(i=>{const dx=R(1,3),dy=R(1,4);const up=R(0,1);const y0=up?R(0,4-dy):R(dy,4);return [5*i,y0,5*i+dx,up?y0+dy:y0-dy,dx,dy]});if(new Set(segs.map(s=>s[4]*s[4]+s[5]*s[5])).size<3)continue;
   const u=4.2;const T=(x,y)=>V(x*u,-y*u);const f=new Fig();for(let x=0;x<=13;x++)f.seg(T(x,0),T(x,4),{w:0.15,col:'#9a9a9a'});for(let y=0;y<=4;y++)f.seg(T(0,y),T(13,y),{w:0.15,col:'#9a9a9a'});
   const NM=['A','B','C','D','E','F'];segs.forEach((s,i)=>{const p=T(s[0],s[1]),q=T(s[2],s[3]);f.seg(p,q,{w:0.5});f.dot(p,{r:0.6}).dot(q,{r:0.6});const mid=vmid(p,q);f.lab(p,NM[2*i],vadd(mid,vmul(vperp(vunit(vsub(q,p))),0.01)),3);f.lab(q,NM[2*i+1],mid,3)});
   const nm=['AB','CD','EF'];
   return P(`右の図の方眼の1目もりを1cmとするとき、線分AB、CD、EFの長さをそれぞれ求めなさい。`,
    segs.map((s,i)=>`${nm[i]} = ${rt(s[4]*s[4]+s[5]*s[5])}cm`).join('、'),
    eqLines(...segs.map((s,i)=>`${nm[i]} は、直角をはさむ2辺が ${s[4]}cm、${s[5]}cm の直角三角形の斜辺なので　${nm[i]}${sup(2)} = ${s[4]}${sup(2)} + ${s[5]}${sup(2)} = ${s[4]*s[4]+s[5]*s[5]}　　${nm[i]} = ${rt(s[4]*s[4]+s[5]*s[5])}（cm）`)),
    {fig:f.svg({pad:2}),model:{segs},blanks:nm})}return null});
/* 2つの円の共通弦（発展） */
const TRIP=[];for(let p=1;p<=30;p++)for(let q=1;q<=30;q++){const c=Math.sqrt(p*p+q*q);if(Number.isInteger(c)&&c<=30)TRIP.push([p,q,c])};
addVariants('t3_pyth','plane',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const [x1,h,r1]=pick(TRIP);const cand=TRIP.filter(z=>z[1]===h&&!(z[0]===x1));if(!cand.length)continue;const [x2,,r2]=pick(cand);const dd=x1+x2;if(dd>32)continue;
   const sc=48/(dd+r1+r2);const O=V(0,0),O2=V(dd*sc,0),A=V(x1*sc,-h*sc),B=V(x1*sc,h*sc),H=V(x1*sc,0);
   const f=new Fig();f.circ(O,r1*sc,{w:0.4}).circ(O2,r2*sc,{w:0.4});f.seg(O,O2,{w:0.35}).seg(A,B,{w:0.45}).seg(O,A,{w:0.3}).seg(O2,A,{w:0.3});f.dot(O,{r:0.6}).dot(O2,{r:0.6});f.right(H,O2,A,1.8);
   f.text(vadd(O,V(-2.2,2.8)),'O',{size:3.2});f.text(vadd(O2,V(2.4,2.8)),"O'",{size:3.2});f.text(vadd(A,V(0,-3)),'A',{size:3.2});f.text(vadd(B,V(0,3.6)),'B',{size:3.2});f.text(vadd(H,V(2.2,2.8)),'H',{size:3});
   const N=r1*r1-r2*r2+dd*dd;
   return P(`右の図のように、半径 ${r1}cm の円Oと、半径 ${r2}cm の円O' が2点A、Bで交わっていて、中心間の距離 OO' は ${dd}cm です。線分ABと線分OO' の交点をHとするとき、次の問いに答えなさい。<br>(1) 線分OHの長さを求めなさい。<br>(2) 共通な弦ABの長さを求めなさい。`,
    `(1) ${x1}cm　(2) ${2*h}cm`,
    eqLines(`OA = OB、O'A = O'B なので、直線OO' は線分ABの垂直二等分線になり、AB ⊥ OO'、AH = BH`,`(1) OH = ${X} cm とすると O'H = (${dd} − ${X}) cm`,`△AOH と △AO'H で AH${sup(2)} を2通りに表すと　${r1}${sup(2)} − ${X}${sup(2)} = ${r2}${sup(2)} − (${dd} − ${X})${sup(2)}`,`${r1*r1} − ${X}${sup(2)} = ${r2*r2} − ${dd*dd} + ${2*dd}${X} − ${X}${sup(2)}`,`${2*dd}${X} = ${N}　　${X} = ${N} × ${fr(1,2*dd)} = ${x1}`,`(2) AH${sup(2)} = ${r1}${sup(2)} − ${x1}${sup(2)} = ${h*h}　　AH ＞ 0 だから AH = ${h}`,`AB = 2AH = ${2*h}（cm）`),
    {fig:f.svg(),model:{r1,r2,dd},blanks:['(1)','(2)']})}return null});
/* 円錐の体積と底面の半径から、高さと母線（発展） */
addVariants('t3_pyth','space',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const r=R(2,9),h=R(2,12);if((r*r*h)%3||r===h)continue;const Vv=r*r*h/3;const l2=r*r+h*h;
   return P(`底面の半径が ${r}cm、体積が ${Vv}πcm³ の円錐があります。（円周率はπ）<br>(1) この円錐の高さを求めなさい。<br>(2) この円錐の母線の長さを求めなさい。`,
    `(1) ${h}cm　(2) ${rt(l2)}cm`,
    eqLines(`(1) 高さを ${MI('h')} cm とすると　${fr(1,3)} × π × ${r}${sup(2)} × ${MI('h')} = ${Vv}π`,`${fr(r*r,3)}π${MI('h')} = ${Vv}π　　${MI('h')} = ${Vv} × ${fr(3,r*r)} = ${h}`,`(2) 母線、高さ、底面の半径で直角三角形ができるので`,`（母線）${sup(2)} = ${r}${sup(2)} + ${h}${sup(2)} = ${l2}　　母線 = ${rt(l2)}（cm）`),
    {model:{r,Vv},blanks:['(1)','(2)']})}return null});
/* 直方体を3つの頂点を通る平面で切った切り口の三角形（発展） */
addVariants('t3_pyth','space',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){let [a,b,hy]=pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10],[4,3,5]]);const c=R(4,10);if(c===a||c===b||b*0.39<0.3*a)continue;
   const N=a*a*b*b+c*c*hy*hy;const [s,m]=sq(N);if(m!==1&&Math.random()<.6)continue;/* 面積が根号のままになる組も出すが、きれいな数の組を多めに */const gq=gcd(s,hy);
   const eh=m===1?fr(s,hy):`<span class="frac"><span class="top">${s/gq===1?'':s/gq}√${m}</span><span class="bottom">${hy/gq}</span></span>`.replace(/<span class="bottom">1<\/span>/,'');
   const EH=m===1?fr(s,hy):(hy/gq===1?`${s/gq===1?'':s/gq}√${m}`:eh);
   const area=m===1?fr(s,2):(s%2===0?`${s/2===1?'':s/2}√${m}`:`<span class="frac"><span class="top">${s===1?'':s}√${m}</span><span class="bottom">2</span></span>`);
   const sc=Math.min(4.2,30/Math.max(a,b,c));const {f,B:Bt,T}=prismFig([[0,0],[a,0],[a,b],[0,b]],c,sc);
   const Lt=['A','B','C','D'],Lb=['E','F','G','H'];const offT=[V(-3.2,-0.4),V(3,1),V(2.8,-2),V(0,-3.2)],offB=[V(-3,1),V(0.4,3.6),V(3,1),V(1.8,3)];T.forEach((p,i)=>f.text(vadd(p,offT[i]),Lt[i],{size:3.3}));Bt.forEach((p,i)=>f.text(vadd(p,offB[i]),Lb[i],{size:3.3}));
   f.seg(T[1],T[3],{w:0.45});f.seg(T[1],Bt[0],{w:0.45});f.seg(T[3],Bt[0],{w:0.45,dash:'1.2 1'});
   f.side(Bt[0],Bt[1],a+'cm',T[2],3.2,{size:3});f.side(Bt[1],Bt[2],b+'cm',Bt[0],3.2,{size:3});f.side(Bt[0],T[0],c+'cm',Bt[1],3.4,{size:3});const svg=f.svg();if(ovlAny(svg))continue;
   return P(`右の図のような、AB = ${a}cm、AD = ${b}cm、AE = ${c}cm の直方体ABCD-EFGHを、3つの頂点B、D、Eを通る平面で切ります。頂点Aから線分BDに垂線AHをひくとき、次の問いに答えなさい。<br>(1) 線分BDの長さを求めなさい。<br>(2) 線分AHの長さを求めなさい。<br>(3) 切り口の△BDEの面積を求めなさい。`,
    `(1) ${hy}cm　(2) ${fr(a*b,hy)}cm　(3) ${area}cm²`,
    eqLines(`(1) BD${sup(2)} = ${a}${sup(2)} + ${b}${sup(2)} = ${hy*hy}　　BD = ${hy}（cm）`,`(2) △ABD の面積を2通りに表すと　${fr(1,2)} × ${a} × ${b} = ${fr(1,2)} × ${hy} × AH`,`AH = ${a*b} × ${fr(1,hy)} = ${fr(a*b,hy)}（cm）`,`(3) AE は面ABCDに垂直なので、△AEH は ∠EAH = 90° の直角三角形。BD は AH と AE に垂直なので、BD ⊥ EH`,`EH${sup(2)} = ${c}${sup(2)} + (${fr(a*b,hy)})${sup(2)} = ${fr(N,hy*hy)}　　EH = ${EH}（cm）`,`△BDE = ${fr(1,2)} × ${hy} × ${EH} = ${area}（cm²）`),
    {fig:svg,model:{a,b,c},blanks:['(1)','(2)','(3)']})}return null});

/* ===================== 中3 標本調査 ===================== */
/* 何回かの標本の平均を使って推定（発展） */
addVariants('t3_sample','est',
 d=>{if(d!==2)return null;
  for(let t=0;t<200;t++){const m=pick([20,30,40,50,60]),n=pick([20,25,30,40]),k=R(2,6);const W=m*(n-k)/k;if(!Number.isInteger(W)||W<100)continue;
   const del=[R(-2,2),R(-2,2),R(-2,2),R(-2,2)];const ks=[...del.map(x=>k+x),k*5-sum(del.map(x=>k+x))];if(ks.some(x=>x<1||x>n/2)||new Set(ks).size<3)continue;
   return P(`袋の中に白い碁石がたくさん入っています。この袋に黒い碁石 ${m}個を入れてよくかき混ぜ、無作為に ${n}個の碁石を取り出して、ふくまれる黒い碁石の数を調べてから袋にもどします。これを5回くり返したところ、ふくまれていた黒い碁石の数は右の表のようになりました。<br>(1) 1回に取り出した ${n}個の中の、黒い碁石の数の平均を求めなさい。<br>(2) (1)の平均を使って、袋の中の白い碁石はおよそ何個と推定されますか。`,
    `(1) ${k}個　(2) およそ${W}個`,
    eqLines(`(1) 5回の合計は　${ks.join(' + ')} = ${sum(ks)}（個）`,`平均は　${sum(ks)} × ${fr(1,5)} = ${k}（個）`,`(2) 取り出した ${n}個では、白い碁石 : 黒い碁石 = (${n} − ${k}) : ${k} = ${n-k} : ${k}`,`袋の中の白い碁石を ${X} 個とすると　${X} : ${m} = ${n-k} : ${k}`,`比の性質より ${k}${X} = ${m} × ${n-k} = ${m*(n-k)}`,`${X} = ${m*(n-k)} × ${fr(1,k)} = ${W}`,`およそ ${W}個`),
    {fig:freqTable([['黒い碁石（個）',...ks]],['','1回目','2回目','3回目','4回目','5回目']),model:{m,n,ks},blanks:['(1)','(2)']})}return null});
})();
