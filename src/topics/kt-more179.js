/* --- 一気に追加179：一次関数・平行線と角・合同と証明・三角形と四角形・確率・箱ひげ図の「まだ無かった型」 --- */
(function(){
const FR=(t,b)=>`<span class="frac"><span class="top">${t}</span><span class="bottom">${b}</span></span>`;
const fP=(n,d)=>{const g=gcd(n,d);return g>1?`${FR(n,d)} = ${fr(n,d)}`:fr(n,d)};
const co=n=>n===1?'':n===-1?'−':mn(n);
const pt=(x,y)=>`(${mn(x)}, ${mn(y)})`;
const LQ=(a,b)=>`${Y} = ${lin(a,b)}`;
const lerp=(a,b,t)=>V(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t);
const pm=p=>({x:Math.round(p.x*1000)/1000,y:Math.round(p.y*1000)/1000});
const rad=a=>a*Math.PI/180;
const reflect=(Pt,A,B)=>{const u=vunit(vsub(B,A));const pr=vadd(A,vmul(u,vdot(vsub(Pt,A),u)));return vsub(vmul(pr,2),Pt)};
const foot=(Pt,A,B)=>{const u=vunit(vsub(B,A));return vadd(A,vmul(u,vdot(vsub(Pt,A),u)))};
const EQ='ただし、どの目が出ることも同様に確からしいものとします。';
const EQ2='ただし、どの場合が起こることも同様に確からしいものとします。';
const DICE=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)DICE.push([a,b]);
const hTable=rows=>'<table class="kt-table">'+rows.map(r=>'<tr>'+r.map((c,i)=>i?'<td>'+c+'</td>':'<th>'+c+'</th>').join('')+'</tr>').join('')+'</table>';
/* 図の文字どうしの重なり（重なると true） */
function txtOv(svg){const b=[...svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" font-size="([\d.]+)"[^>]*text-anchor="(\w+)"[^>]*>(.*?)<\/text>/g)].map(m=>{const x=+m[1],y=+m[2],fs=+m[3],t=m[5].replace(/<[^>]+>/g,''),w=fs*0.55*[...t].reduce((a,c)=>a+(c.charCodeAt(0)>255?1.8:1),0);const x0=m[4]==='start'?x:m[4]==='end'?x-w:x-w/2;return {x0,x1:x0+w,y0:y-fs*0.75,y1:y+fs*0.2}});
 for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++)if(Math.min(b[i].x1,b[j].x1)-Math.max(b[i].x0,b[j].x0)>-0.3&&Math.min(b[i].y1,b[j].y1)-Math.max(b[i].y0,b[j].y0)>-0.3)return true;return false}
/* 直線のラベルを、方眼の中で直線の端の近くに置く */
function lineLab(f,fn,s,side,o={}){const lim=f.yr[1]-0.6;let x=side>0?f.xr[1]-0.6:f.xr[0]+0.6;for(let k=0;k<200&&Math.abs(fn(x))>lim;k++)x-=side*0.05;const y=fn(x);const sl=fn(x+0.01)-fn(x);const nv=vunit(V(-sl,0.01));const off=o.off||0.9;let p=V(x+nv.x*off,y+nv.y*off);if(o.below)p=V(x-nv.x*off,y-nv.y*off);f.text(f.T(p),s,{size:3.6,italic:1});return p}

/* ===================== 中2 一次関数 ===================== */
/* グラフから a、b の符号を読みとる（基礎） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const sl=[[1,2],[1,1],[2,1],[3,2],[2,3]];const mk=()=>{const [n,dd]=pick(sl);return [pick([-1,1])*n,dd,pick([-3,-2,-1,1,2,3])]};
   const L1=mk(),L2=mk();if(Math.sign(L1[0])===Math.sign(L2[0])&&Math.sign(L1[2])===Math.sign(L2[2]))continue;
   const f=plane([-5,5],[-5,5],4,{nums:false});const F1=x=>L1[0]/L1[1]*x+L1[2],F2=x=>L2[0]/L2[1]*x+L2[2];plot(f,F1,-5,5);plot(f,F2,-5,5);
   const q1=lineLab(f,F1,'ℓ',R(0,1)?1:-1),q2=lineLab(f,F2,'m',R(0,1)?1:-1,{below:1});const dl=(q,L)=>Math.abs(L[0]/L[1]*q.x-q.y+L[2])/Math.hypot(L[0]/L[1],1);if(dl(q1,L2)<2.2||dl(q2,L1)<2.2)continue;const svg=f.svg();if(txtOv(svg))continue;
   const sg=v=>v>0?'正':'負';const why=(L,nm)=>`${nm}は${L[0]>0?'右上がり':'右下がり'}なので <i>a</i> は${sg(L[0])}の数、${Y} 軸の${L[2]>0?'正':'負'}の部分と交わるので <i>b</i> は${sg(L[2])}の数`;
   return P(`右の図の直線ℓ、mは、どちらも一次関数 ${Y} = <i>a</i>${X} + <i>b</i> のグラフです。直線ℓ、mのそれぞれについて、<i>a</i>、<i>b</i> は正の数、負の数のどちらですか。`,
    `ℓ：<i>a</i> は${sg(L1[0])}、<i>b</i> は${sg(L1[2])}　m：<i>a</i> は${sg(L2[0])}、<i>b</i> は${sg(L2[2])}`,
    eqLines(`<i>a</i>（傾き）が正なら右上がり、負なら右下がり。<i>b</i>（切片）はグラフと ${Y} 軸との交点の ${Y} 座標`,why(L1,'ℓ'),why(L2,'m')),
    {fig:svg,model:{L1,L2},blanks:['ℓ','m']})}return null});
/* x が p 増加すると y が q 増加（減少）するときの式（標準） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const p=R(2,6),q=R(1,12);const dn=R(0,1);const s=R(-4,4),b=R(-6,6);const an=dn?-q:q;const g=gcd(q,p);const yv=an*s/p+b;if(!Number.isInteger(yv)||p/g===1&&q/g>4||!s||!b)continue;
   return P(`${X} の値が ${p} 増加すると、${Y} の値は ${q} ${dn?'減少':'増加'}し、${X} = ${mn(s)} のとき ${Y} = ${mn(yv)} である一次関数の式を求めなさい。`,
    LQ([an,p],b),
    eqLines(`変化の割合は　${FR(`${Y} の増加量`,`${X} の増加量`)} = ${FR(mn(an),p)} = ${fr(an,p)}`,`${Y} = ${lin([an,p],0)} + <i>b</i> に ${X} = ${mn(s)}、${Y} = ${mn(yv)} を代入して`,`${mn(yv)} = ${fr(an,p)} × ${pn(s)} + <i>b</i>`,`<i>b</i> = ${mn(yv)} − ${(an*s)<0?'('+fr(an*s,p)+')':fr(an*s,p)} = ${mn(b)}`),
    {model:{p,q,dn,s,yv}})}return null});
/* x 軸上の点Pで△ABPの面積が S になる点（発展） */
addVariants('t2_linf','area',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const c=R(-6,6);const m=pick([-3,-2,-1,1,2,3,[1,2],[-1,2]]);const [mn_,md]=Array.isArray(m)?m:[m,1];const xa=c+md*R(1,4)*(mn_>0?1:-1)*1,xb=c+md*R(1,4)*(mn_>0?1:-1);
   const ya=mn_*(xa-c)/md,yb=mn_*(xb-c)/md;if(xa===xb||ya<=0||yb<=0||ya>9||yb>9)continue;const dy=Math.abs(ya-yb);const S=R(2,24);const h=2*S/dy;if(!Number.isInteger(h))continue;
   const [A,B]=ya>yb?[[xa,ya],[xb,yb]]:[[xb,yb],[xa,ya]];const p1=c-h,p2=c+h;
   return P(`座標平面上に、2点 A${pt(A[0],A[1])}、B${pt(B[0],B[1])} があります。${X} 軸上に点Pをとり、△ABPの面積が ${S}cm² になるようにします。点Pの ${X} 座標をすべて求めなさい。ただし、座標の1目もりを1cmとします。`,
    `${mn(p1)}、${mn(p2)}`,
    eqLines(`直線ABの傾きは　${FR(`${A[1]} − ${B[1]}`,`${mn(A[0])} − ${pn(B[0])}`)} = ${fr(mn_,md)}、直線ABの式は　${LQ([mn_,md],[-mn_*c,md])}`,`直線ABと ${X} 軸との交点をCとすると、${Y} = 0 を代入して　C${pt(c,0)}`,`△ABP = △ACP − △BCP = ${fr(1,2)} × PC × ${A[1]} − ${fr(1,2)} × PC × ${B[1]} = ${fr(1,2)} × PC × ${dy}`,`${fr(1,2)} × PC × ${dy} = ${S}　より　PC = ${h}`,`点Pの ${X} 座標は　${mn(c)} − ${h} = ${mn(p1)}、${mn(c)} + ${h} = ${mn(p2)}`),
    {model:{A,B,S},blanks:['答え']})}return null});
/* グラフを使って連立方程式を解く（基礎） */
addVariants('t2_linf','draw',
 d=>{if(d!==0)return null;
  const CO=[[1,1],[1,-1],[2,1],[2,-1],[1,2],[1,-2],[3,1],[3,-1],[1,3],[1,-3],[2,3],[3,2],[2,-3],[3,-2]];
  const tm1=(a,v)=>a===1?mn(v):a===-1?(v===0?'0':'−'+pn(v)):`${mn(a)} × ${pn(v)}`;const tmS=(a,p,b,q)=>{const t2=tm1(b,q);return tm1(a,p)+(t2.startsWith('−')?' − '+t2.slice(1):' + '+t2)};
  const eqS=(a,b,c)=>`${co(a)}${X} ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}${Y} = ${mn(c)}`;
  for(let t=0;t<400;t++){const p=R(-4,4),q=R(-4,4);const [a1,b1]=pick(CO),[a2,b2]=pick(CO);if(a1*b2===a2*b1)continue;const s1=R(0,1)?1:-1,s2=R(0,1)?1:-1;
   const A1=a1*s1,B1=b1,A2=a2*s2,B2=b2;const c1=A1*p+B1*q,c2=A2*p+B2*q;const F1=x=>(c1-A1*x)/B1,F2=x=>(c2-A2*x)/B2;
   const f=plane([-5,5],[-5,5],4.2);plot(f,F1,-5,5);plot(f,F2,-5,5);const q1=lineLab(f,F1,'ℓ',1),q2=lineLab(f,F2,'m',-1);const dl=(q,F)=>{let m=1e9;for(let x=-5;x<=5;x+=0.02){const y=F(x);if(Math.abs(y)<=5.3)m=Math.min(m,Math.hypot(q.x-x,q.y-y))}return m};if(dl(q1,F2)<2||dl(q2,F1)<2)continue;const svg=f.svg();if(txtOv(svg))continue;
   return P(`右の図の2直線ℓ、mは、それぞれ方程式 ${eqS(A1,B1,c1)}、${eqS(A2,B2,c2)} のグラフです。この図を使って、連立方程式 ${eqS(A1,B1,c1)}、${eqS(A2,B2,c2)} の解を求めなさい。`,
    `${X} = ${mn(p)}、${Y} = ${mn(q)}`,
    eqLines(`連立方程式の解は、2つのグラフの交点の座標`,`図から、ℓとmの交点は ${pt(p,q)}`,`確かめ：${tmS(A1,p,B1,q)} = ${mn(c1)}、${tmS(A2,p,B2,q)} = ${mn(c2)}`),
    {fig:svg,model:{A1,B1,c1,A2,B2,c2},blanks:[X,Y]})}return null});
/* 給水管と排水管がある水そう（グラフ・発展） */
addVariants('t2_linf','use',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const a=R(3,9),b=R(1,a-1),t1=R(3,10),t2=t1+R(3,10);const v1=a*t1,v2=v1+(a-b)*(t2-t1);const t3=t2+v2/b;if(!Number.isInteger(t3)||t3>60||v2>80)continue;
   const xq=R(t1+1,t2-1);const bb=v1-(a-b)*t1;
   const sx=62/t3,sy=40/v2;const f=new Fig();const Pt=(x,y)=>V(x*sx,-y*sy);f.arrow(Pt(0,0),V(t3*sx+7,0),{w:0.4});f.arrow(Pt(0,0),V(0,-v2*sy-7),{w:0.4});f.text(V(t3*sx+8.5,2.6),'x',{italic:1,size:3.4});f.text(V(2.4,-v2*sy-7.5),'y',{italic:1,size:3.4});f.text(V(-2,2.6),'O',{italic:1,size:3.2});f.text(V(t3*sx+8.5,7),'(分)',{size:2.8});f.text(V(-2,-v2*sy-11),'(L)',{size:2.8});
   f.poly([Pt(0,0),Pt(t1,v1),Pt(t2,v2),Pt(t3,0)],{open:1,w:0.55});
   for(const [x,y] of [[t1,v1],[t2,v2]]){f.seg(Pt(x,0),Pt(x,y),{w:0.25,dash:'1.2 1'});f.text(vadd(Pt(x,0),V(0,3)),String(x),{size:2.8});f.seg(Pt(0,y),Pt(x,y),{w:0.25,dash:'1.2 1',nob:1});f.text(vadd(Pt(0,y),V(-1.6,0)),String(y),{size:2.8,anchor:'end'})}
   f.text(vadd(Pt(t3,0),V(0,3)),String(t3),{size:2.8});const svg=f.svg({pad:2});if(txtOv(svg))continue;
   return P(`水そうに、水を入れる管Aと、水を出す管Bがついています。空の水そうに、はじめは管Aだけを開いて水を入れ、${t1}分後に管Bも開き、${t2}分後に管Aを閉じたところ、${t3}分後に水そうは空になりました。右の図は、水を入れ始めてから ${X} 分後の水の量を ${Y} L として、${X} と ${Y} の関係を表したグラフです。管A、管Bからは、それぞれ一定の割合で水が出入りします。<br>(1) 管Aからは毎分何Lの水が入りますか。<br>(2) 管Bからは毎分何Lの水が出ますか。<br>(3) ${t1} ≦ ${X} ≦ ${t2} のとき、${Y} を ${X} の式で表しなさい。<br>(4) 水を入れ始めてから ${xq}分後の水の量を求めなさい。`,
    `(1) 毎分${a}L　(2) 毎分${b}L　(3) ${LQ(a-b,bb)}　(4) ${(a-b)*xq+bb}L`,
    eqLines(`(1) 0 ≦ ${X} ≦ ${t1} は管Aだけなので　${v1} ÷ ${t1} = ${a}（L）`,`(2) ${t2} ≦ ${X} ≦ ${t3} は管Bだけなので　${v2} ÷ (${t3} − ${t2}) = ${b}（L）`,`(3) 管A、Bの両方を開いているので、1分間に ${a} − ${b} = ${a-b}（L）ずつ増える`,`${Y} = ${lin(a-b,0)} + <i>b</i> に ${X} = ${t1}、${Y} = ${v1} を代入して`,`${v1} = ${a-b} × ${t1} + <i>b</i>`,`<i>b</i> = ${v1} − ${(a-b)*t1} = ${mn(bb)}`,`${LQ(a-b,bb)}`,`(4) ${X} = ${xq} を代入して　${Y} = ${a-b===1?'':(a-b)+' × '}${xq}${bb<0?' − '+(-bb):bb?' + '+bb:''} = ${(a-b)*xq+bb}`),
    {fig:svg,model:{a,b,t1,t2,t3,v1,v2,xq},blanks:['(1)','(2)','(3)','(4)']})}return null});

/* ===================== 中2 平行線と角・多角形の角 ===================== */
/* 図から平行な直線の組を見つける（標準） */
addVariants('t2_angle','parallel',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const base=R(62,76);const th=[base,base,base+pick([-1,1])*R(3,7),base+pick([-1,1])*R(3,9)];if(th[2]===th[3]||Math.abs(th[2]-th[3])<3)continue;const ord=shuffle([0,1,2,3]);const TH=ord.map(i=>th[i]);
   const u=V(Math.cos(rad(100)),-Math.sin(rad(100)));/* 画面座標で上向きに近い */const names=['a','b','c','d'];const f=new Fig();
   const pts=TH.map((_,i)=>vmul(u,-(i-1.5)*15));/* 上から a,b,c,d */const dirs=TH.map(v=>vrot(u,v));/* 右側へ */
   let ok=true;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const X0=vint(pts[i],vadd(pts[i],dirs[i]),pts[j],vadd(pts[j],dirs[j]));if(X0&&vdist(X0,pts[i])<40)ok=false}if(!ok)continue;
   f.seg(vadd(pts[0],vmul(u,10)),vadd(pts[3],vmul(u,-10)),{w:0.45});f.text(vadd(pts[0],vmul(u,12.5)),'ℓ',{size:3.6,italic:1});
   const pos=TH.map(()=>R(0,3));const lab=[];
   TH.forEach((v,i)=>{const P0=pts[i],w=dirs[i];f.seg(vadd(P0,vmul(w,-24)),vadd(P0,vmul(w,24)),{w:0.45});f.text(vadd(P0,vmul(w,27)),names[i],{size:3.6,italic:1});
    const k=pos[i];const up=u,dn=vmul(u,-1),rt=w,lf=vmul(w,-1);const [r1,r2]=[[up,rt],[dn,rt],[up,lf],[dn,lf]][k];const val=k===0||k===3?v:180-v;lab.push(val);
    f.ang(P0,vadd(P0,vmul(r1,5)),vadd(P0,vmul(r2,5)),val+'°',{r:3.4})});
   const svg=f.svg();if(txtOv(svg))continue;
   const same=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(TH[i]===TH[j])same.push(`${names[i]} ∥ ${names[j]}`);
   const pn_=['右上','右下','左上','左下'];
   return P(`右の図のように、4本の直線 <i>a</i>、<i>b</i>、<i>c</i>、<i>d</i> に、直線ℓが交わっています。平行な直線の組を答えなさい。`,
    same.join('、').replace(/([abcd])/g,'<i>$1</i>'),
    eqLines(`それぞれの直線とℓがつくる角のうち、交点の右上の角（同位角）の大きさをそろえてくらべる`,...TH.map((v,i)=>`<i>${names[i]}</i>：${pos[i]===0?`${v}°`:pos[i]===3?`左下の角 ${v}° の対頂角なので ${v}°`:`${pn_[pos[i]]}の角 ${180-v}° より　180° − ${180-v}° = ${v}°`}`),`同位角が等しい2直線は平行なので　${same.join('、').replace(/([abcd])/g,'<i>$1</i>')}`),
    {fig:svg,model:{TH,pos,lab},blanks:['答え']})}return null});
/* △ABCの∠Aの二等分線と辺BC（基礎） */
addVariants('t2_angle','triangle',
 d=>{if(d!==0)return null;
  for(let t=0;t<100;t++){const b=R(30,85),c=R(30,85);const a=180-b-c;if(a<30||a%2)continue;
   return P(`△ABCで、∠B = ${b}°、∠C = ${c}° です。∠Aの二等分線と辺BCの交点をDとします。次の角の大きさを求めなさい。<br>(1) ∠BAD<br>(2) ∠ADC<br>(3) ∠ADB`,
    `(1) ${a/2}°　(2) ${b+a/2}°　(3) ${c+a/2}°`,
    eqLines(`(1) ∠BAC = 180° − ${b}° − ${c}° = ${a}°　なので　∠BAD = ${a}° ÷ 2 = ${a/2}°`,`(2) ∠ADC は△ABDの外角なので　∠ADC = ∠B + ∠BAD = ${b}° + ${a/2}° = ${b+a/2}°`,`(3) ∠ADB = 180° − ${b+a/2}° = ${c+a/2}°`),
    {model:{b,c},blanks:['(1)','(2)','(3)']})}return null});
/* 2つの外角の二等分線の交点（標準） */
addVariants('t2_angle','triangle',
 d=>{if(d!==1)return null;
  for(let t=0;t<100;t++){const b=R(35,85),c=R(35,85);if(b+c>=150||b%2||c%2)continue;const p2=R(56,86);const a2=180-2*p2;if(a2<10)continue;
   return P(`△ABCで、頂点Bにおける外角の二等分線と、頂点Cにおける外角の二等分線の交点をPとします。<br>(1) ∠ABC = ${b}°、∠ACB = ${c}° のとき、∠BPC の大きさを求めなさい。<br>(2) ∠BPC = ${p2}° のとき、∠BAC の大きさを求めなさい。`,
    `(1) ${(b+c)/2}°　(2) ${a2}°`,
    eqLines(`(1) ∠PBC = (180° − ${b}°) ÷ 2 = ${(180-b)/2}°、∠PCB = (180° − ${c}°) ÷ 2 = ${(180-c)/2}°`,`∠BPC = 180° − ${(180-b)/2}° − ${(180-c)/2}° = ${(b+c)/2}°`,`(2) ∠ABC = <i>b</i>°、∠ACB = <i>c</i>° とすると、(1)と同じように　∠BPC = (<i>b</i> + <i>c</i>) ÷ 2`,`<i>b</i> + <i>c</i> = ${p2} × 2 = ${2*p2}　なので　∠BAC = 180° − ${2*p2}° = ${a2}°`),
    {model:{b,c,p2},blanks:['(1)','(2)']})}return null});
/* 平行線と正五角形（発展） */
addVariants('t2_angle','polygon',
 d=>{if(d!==2)return null;
  for(let t=0;t<100;t++){const a=R(44,68);const s=20;const A=V(0,0);const dir=deg=>V(Math.cos(rad(deg)),-Math.sin(rad(deg)));/* 画面座標：数学の角度 */
   const ph=[180+a,252+a,324+a,36+a,108+a];const Pn=[A];for(let i=0;i<4;i++)Pn.push(vadd(Pn[i],vmul(dir(ph[i]),s)));const [A_,B,C,D,E]=Pn;
   const ys=Pn.map(p=>p.y);if(Math.min(...ys)!==A.y||Math.max(...ys)!==C.y)continue;
   const xs=Pn.map(p=>p.x);const x0=Math.min(...xs)-9,x1=Math.max(...xs)+9;const f=new Fig();
   f.seg(V(x0,A.y),V(x1,A.y),{w:0.45}).seg(V(x0,C.y),V(x1,C.y),{w:0.45});f.text(V(x1+2.6,A.y),'ℓ',{size:3.6,italic:1});f.text(V(x1+2.6,C.y),'m',{size:3.6,italic:1});
   f.poly(Pn,{w:0.45});const nm=['A','B','C','D','E'];Pn.forEach((p,i)=>{if(i===0)f.text(vadd(p,V(0,-3.2)),'A',{size:3.3});else if(i===2)f.text(vadd(p,V(0,3.6)),'C',{size:3.3});else f.lab(p,nm[i],Pn)});
   f.ang(A,V(A.x-6,A.y),B,a+'°',{r:4});f.ang(C,V(C.x+6,C.y),D,'x',{r:4.2});const svg=f.svg();if(txtOv(svg))continue;
   return P(`右の図で、ℓ ∥ m です。五角形ABCDEは正五角形で、頂点Aは直線ℓ上、頂点Cは直線m上にあります。∠x の大きさを求めなさい。`,
    `${a-36}°`,
    eqLines(`正五角形の1つの内角は　180° × 3 × ${fr(1,5)} = 108°`,`点Bを通り、ℓに平行な直線をひく`,`錯角は等しいので、ℓ側の角は ${a}°、m側の角は　108° − ${a}° = ${108-a}°`,`m上の点Cで、錯角より ∠BCm（左側）= ${108-a}°`,`∠x = 180° − 108° − ${108-a}° = ${a-36}°`),
    {fig:svg,model:{a,P:Pn.map(pm)}})}return null});

/* ===================== 中2 合同と証明：新しい設定 ===================== */
const PF5=[
 {lv:0,id:'equi2',setup:'正三角形ABCの辺BC上に点D、辺CA上に点Eを、BD = CE となるようにとります。',goal:'AD = BE',tri:'△ABD と △BCE',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-15*Math.sqrt(3)),B=V(-15,0),C=V(15,0);const D=lerp(B,C,0.36),E=lerp(C,A,0.36);f.poly([A,B,C]).seg(A,D).seg(B,E);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.text(vadd(D,V(0,3.6)),'D',{size:3.3});f.lab(E,'E',B,3.4);f.tick(B,D,1).tick(C,E,1);return {svg:f.svg(),P:{A,B,C,D,E}}},
  lines:['△ABD と △BCE において',['正三角形の辺だから　AB = ',{b:'BC'},'　…①'],'仮定より　BD = CE　…②',['正三角形の角だから　∠ABD = ∠BCE = ',{b:'60°'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABD ≡ △BCE',['合同な図形の ',{b:'対応する辺'},' は等しいので　AD = BE']]},
 {lv:0,id:'sqext',setup:'正方形ABCDの辺BC上に点Eをとり、辺CDをDの方へ延長した直線上に、DF = BE となる点Fをとります。',goal:'AE = AF',tri:'△ABE と △ADF',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-28),B=V(0,0),C=V(28,0),D=V(28,-28),E=V(11,0),F=V(28,-39);f.poly([A,B,C,D]).seg(D,F).seg(A,E).seg(A,F);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.text(vadd(D,V(3.2,0.6)),'D',{size:3.3});f.text(vadd(E,V(0,3.6)),'E',{size:3.3});f.text(vadd(F,V(3,0)),'F',{size:3.3});f.tick(B,E,1).tick(D,F,1);return {svg:f.svg(),P:{A,B,C,D,E,F}}},
  lines:['△ABE と △ADF において',['正方形の辺だから　AB = ',{b:'AD'},'　…①'],'仮定より　BE = DF　…②',['∠ABE = 90°、∠ADF = 180° − ∠ADC = ',{b:'90°'},' なので　∠ABE = ∠ADF　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABE ≡ △ADF',['合同な図形の対応する辺は等しいので　',{b:'AE = AF'}]]},
 {lv:1,id:'isoperp',nocond:1,setup:'AB = AC の二等辺三角形ABCで、∠Aの二等分線と辺BCの交点をDとします。',goal:'AD ⊥ BC',tri:'△ABD と △ACD',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-30),B=V(-16,0),C=V(16,0),D=V(0,0);f.poly([A,B,C]).seg(A,D);f.lab(A,'A',D);f.lab(B,'B',A);f.lab(C,'C',A);f.text(V(0,3.6),'D',{size:3.3});f.tick(A,B,1).tick(A,C,1);f.ang(A,B,D,'',{r:6});f.ang(A,D,C,'',{r:6.8});return {svg:f.svg(),P:{A,B,C,D}}},
  lines:['△ABD と △ACD において','仮定より　AB = AC　…①',['ADは∠Aの二等分線だから　∠BAD = ',{b:'∠CAD'},'　…②'],[{b:'共通'},' な辺だから　AD = AD　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABD ≡ △ACD',['合同な図形の対応する角は等しいので　∠ADB = ',{b:'∠ADC'},'　…④'],['∠ADB + ∠ADC = ',{b:'180°'},' なので、④より　∠ADB = ∠ADC = 90°'],'したがって　AD ⊥ BC']},
 {lv:1,id:'isoconv',setup:'△ABCで、∠B = ∠C です。∠Aの二等分線と辺BCの交点をDとします。',goal:'AB = AC',tri:'△ABD と △ACD',cond:'1組の辺とその両端の角',
  fig(){const f=new Fig();const A=V(0,-30),B=V(-16,0),C=V(16,0),D=V(0,0);f.poly([A,B,C]).seg(A,D);f.lab(A,'A',D);f.lab(B,'B',A);f.lab(C,'C',A);f.text(V(0,3.6),'D',{size:3.3});f.ang(B,C,A,'',{r:4.5,n:2});f.ang(C,A,B,'',{r:4.5,n:2});f.ang(A,B,D,'',{r:6});f.ang(A,D,C,'',{r:6.8});return {svg:f.svg(),P:{A,B,C,D}}},
  lines:['△ABD と △ACD において','仮定より　∠ABD = ∠ACD　…①',['ADは∠Aの二等分線だから　∠BAD = ',{b:'∠CAD'},'　…②'],['三角形の内角の和は 180° なので、①、②より　∠ADB = ',{b:'∠ADC'},'　…③'],[{b:'共通'},' な辺だから　AD = AD　…④'],['②、③、④より、',{b:'1組の辺とその両端の角'},' がそれぞれ等しいので'],'△ABD ≡ △ACD','合同な図形の対応する辺は等しいので　AB = AC']},
 {lv:1,id:'pgprop',setup:'四角形ABCDで、AB ∥ DC、AD ∥ BC です。対角線ACをひきます。',goal:'AB = CD、BC = DA',tri:'△ABC と △CDA',cond:'1組の辺とその両端の角',
  fig(){const f=new Fig();const B=V(0,0),C=V(36,0),A=V(10,-22),D=V(46,-22);f.poly([A,B,C,D]).seg(A,C,{w:0.3});f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);parMark(f,A,B);parMark(f,D,C);parMark(f,A,D,2);parMark(f,B,C,2);return {svg:f.svg(),P:{A,B,C,D}}},
  lines:['△ABC と △CDA において',['AB ∥ DC より、',{b:'錯角'},' は等しいから　∠BAC = ∠DCA　…①'],['AD ∥ BC より、錯角は等しいから　∠BCA = ',{b:'∠DAC'},'　…②'],[{b:'共通'},' な辺だから　AC = CA　…③'],['①、②、③より、',{b:'1組の辺とその両端の角'},' がそれぞれ等しいので'],'△ABC ≡ △CDA','合同な図形の対応する辺は等しいので　AB = CD、BC = DA']},
 {lv:1,id:'pgED',nocond:1,setup:'平行四辺形ABCDの辺AD上に点E、辺BC上に点Fを、AE = CF となるようにとります。',goal:'四角形EBFDは平行四辺形',
  fig(){const f=new Fig();const B=V(0,0),C=V(38,0),A=V(10,-22),D=V(48,-22);const E=vadd(A,V(13,0)),F=vadd(C,V(-13,0));f.poly([A,B,C,D]).seg(E,B).seg(F,D);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.text(vadd(E,V(0,-3.2)),'E',{size:3.3});f.text(vadd(F,V(0,3.6)),'F',{size:3.3});f.tick(A,E,1).tick(F,C,1);return {svg:f.svg(),P:{A,B,C,D,E,F}}},
  lines:[['平行四辺形の対辺は等しいから　AD = ',{b:'CB'},'　…①'],'仮定より　AE = CF　…②',['①、②より　ED = AD − AE = CB − CF = ',{b:'BF'},'　…③'],['また、AD ∥ BC だから　',{b:'ED ∥ BF'},'　…④'],['③、④より、',{b:'1組の対辺が平行でその長さが等しい'},' ので'],'四角形EBFDは平行四辺形である']},
 {lv:1,id:'bisconv',setup:'∠XOYの内部の点Pから、辺OX、OYにそれぞれ垂線PA、PBをひいたところ、PA = PB になりました。',goal:'OPは∠XOYの二等分線',tri:'△POA と △POB',cond:'直角三角形の斜辺と他の1辺',
  fig(){const f=new Fig();const O=V(0,0),th=rad(24);const ux=V(Math.cos(th),Math.sin(th)),uy=V(Math.cos(th),-Math.sin(th));const Pp=V(32,0);const A=vmul(ux,vdot(Pp,ux)),B=vmul(uy,vdot(Pp,uy));f.seg(O,vmul(ux,44)).seg(O,vmul(uy,44)).seg(O,Pp,{dash:'1.4 1'}).seg(Pp,A).seg(Pp,B);
   f.text(vadd(vmul(ux,44),V(2.4,1)),'X',{size:3.3});f.text(vadd(vmul(uy,44),V(2.4,-1)),'Y',{size:3.3});f.text(V(-3,0),'O',{size:3.3});f.text(vadd(Pp,V(3,0)),'P',{size:3.3});f.lab(A,'A',Pp,3.4);f.lab(B,'B',Pp,3.4);f.right(A,O,Pp,1.8);f.right(B,O,Pp,1.8);f.tick(Pp,A,1).tick(Pp,B,1);return {svg:f.svg(),P:{O,A,B,P:Pp}}},
  lines:['△POA と △POB において',['仮定より　∠PAO = ∠PBO = ',{b:'90°'},'　…①'],'仮定より　PA = PB　…②',[{b:'共通'},' な辺だから　OP = OP　…③'],['①、②、③より、直角三角形の ',{b:'斜辺と他の1辺'},' がそれぞれ等しいので'],'△POA ≡ △POB',['合同な図形の対応する角は等しいので　∠AOP = ',{b:'∠BOP'}],'したがって、OPは∠XOYの二等分線である']},
 {lv:1,id:'isomid',nocond:1,setup:'AB = AC の二等辺三角形ABCで、辺BCの中点をMとし、Mから辺AB、ACにそれぞれ垂線MD、MEをひきます。',goal:'MD = ME',tri:'△DBM と △ECM',cond:'直角三角形の斜辺と1つの鋭角',
  fig(){const f=new Fig();const A=V(0,-30),B=V(-17,0),C=V(17,0),M=V(0,0);const D=foot(M,A,B),E=foot(M,A,C);f.poly([A,B,C]).seg(M,D).seg(M,E);f.lab(A,'A',M);f.lab(B,'B',A);f.lab(C,'C',A);f.text(V(0,3.6),'M',{size:3.3});f.lab(D,'D',M,3.4);f.lab(E,'E',M,3.4);f.right(D,B,M,1.8);f.right(E,C,M,1.8);f.tick(B,M,1).tick(M,C,1);f.tick(A,B,2).tick(A,C,2);return {svg:f.svg(),P:{A,B,C,M,D,E}}},
  lines:['△DBM と △ECM において',['仮定より　∠BDM = ∠CEM = ',{b:'90°'},'　…①'],['Mは辺BCの中点だから　BM = ',{b:'CM'},'　…②'],['二等辺三角形の ',{b:'底角'},' は等しいから　∠DBM = ∠ECM　…③'],['①、②、③より、直角三角形の ',{b:'斜辺と1つの鋭角'},' がそれぞれ等しいので'],'△DBM ≡ △ECM','合同な図形の対応する辺は等しいので　MD = ME']},
 {lv:1,id:'foldrect',nocond:1,setup:'長方形ABCDを、対角線BDを折り目として折り返し、頂点Cが移った点をEとします。辺ADと線分BEの交点をFとします。',goal:'△FBDは二等辺三角形',
  fig(){const f=new Fig();const B=V(0,0),C=V(42,0),D=V(42,-20),A=V(0,-20);const E=reflect(C,B,D);const F=vint(B,E,A,D);f.seg(A,B).seg(A,D).seg(B,D).seg(B,C,{dash:'1.2 1',w:0.3}).seg(C,D,{dash:'1.2 1',w:0.3}).seg(B,E).seg(E,D);f.lab(A,'A',[B,D]);f.lab(B,'B',[A,D,C]);f.lab(C,'C',[A,B,D]);f.lab(D,'D',[A,B,C]);f.lab(E,'E',[B,D],3.4);f.text(vadd(F,V(0,3.6)),'F',{size:3.3});return {svg:f.svg(),P:{A,B,C,D,E,F}}},
  lines:[['折り返した角だから　∠FBD = ',{b:'∠CBD'},'　…①'],['AD ∥ BC より、',{b:'錯角'},' は等しいから　∠FDB = ∠CBD　…②'],['①、②より　∠FBD = ',{b:'∠FDB'}],[{b:'2つの角'},' が等しいので、△FBDは二等辺三角形である']]},
 {lv:2,id:'pgAECF',nocond:1,setup:'平行四辺形ABCDの対角線の交点をOとし、対角線AC上に、AE = CF となる点E、Fをとります。',goal:'四角形EBFDは平行四辺形',
  fig(){const f=new Fig();const B=V(0,0),C=V(38,0),A=V(10,-24),D=V(48,-24);const O=vmid(A,C);const E=lerp(A,C,0.22),F=lerp(C,A,0.22);f.poly([A,B,C,D]).seg(A,C,{w:0.3}).seg(B,D,{w:0.3}).poly([E,B,F,D]);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.text(vadd(O,V(0,3.8)),'O',{size:3.3});f.text(vadd(E,V(1.8,-3.2)),'E',{size:3.3});f.text(vadd(F,V(-1.8,3.8)),'F',{size:3.3});f.tick(A,E,1).tick(F,C,1);return {svg:f.svg(),P:{A,B,C,D,E,F,O}}},
  lines:[['平行四辺形の ',{b:'対角線'},' はそれぞれの中点で交わるから　OA = OC　…①'],['同じように　OB = ',{b:'OD'},'　…②'],'仮定より　AE = CF　…③',['①、③より　OE = OA − AE = OC − CF = ',{b:'OF'},'　…④'],['②、④より、',{b:'対角線がそれぞれの中点で交わる'},' ので'],'四角形EBFDは平行四辺形である']},
 {lv:2,id:'bispq',nocond:1,setup:'平行四辺形ABCDで、∠Bの二等分線と辺ADの交点をE、∠Dの二等分線と辺BCの交点をFとします。',goal:'四角形EBFDは平行四辺形',
  fig(){const f=new Fig();const s3=Math.sqrt(3);const B=V(0,0),C=V(42,0),A=V(10,-10*s3),D=V(52,-10*s3);const E=vadd(A,V(20,0)),F=vadd(C,V(-20,0));f.poly([A,B,C,D]).seg(B,E).seg(D,F);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.text(vadd(E,V(0,-3.2)),'E',{size:3.3});f.text(vadd(F,V(0,3.6)),'F',{size:3.3});f.ang(B,A,E,'',{r:5});f.ang(B,E,C,'',{r:5.8});f.ang(D,F,E,'',{r:5});f.ang(D,C,F,'',{r:5.8});return {svg:f.svg(),P:{A,B,C,D,E,F}}},
  lines:[['AD ∥ BC より、',{b:'錯角'},' は等しいから　∠AEB = ∠EBF　…①'],['平行四辺形の ',{b:'対角'},' は等しく、BE、DFはそれぞれ∠B、∠Dの二等分線だから　∠EBF = ',{b:'∠EDF'},'　…②'],['①、②より　∠AEB = ∠EDF で、',{b:'同位角'},' が等しいから　BE ∥ FD　…③'],'また、AD ∥ BC だから　ED ∥ BF　…④',['③、④より、',{b:'2組の対辺がそれぞれ平行'},' なので'],'四角形EBFDは平行四辺形である']},
 {lv:2,id:'isoext',setup:'AB = AC の二等辺三角形ABCで、辺CBをBの方へ延長した直線上に点D、辺BCをCの方へ延長した直線上に点Eを、BD = CE となるようにとります。',goal:'AD = AE',tri:'△ABD と △ACE',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-26),B=V(-13,0),C=V(13,0),D=V(-27,0),E=V(27,0);f.poly([A,B,C]).seg(D,B).seg(C,E).seg(A,D).seg(A,E);f.lab(A,'A',V(0,0));f.text(vadd(B,V(0,3.6)),'B',{size:3.3});f.text(vadd(C,V(0,3.6)),'C',{size:3.3});f.text(vadd(D,V(-2.4,2.4)),'D',{size:3.3});f.text(vadd(E,V(2.4,2.4)),'E',{size:3.3});f.tick(A,B,1).tick(A,C,1).tick(D,B,2).tick(C,E,2);return {svg:f.svg(),P:{A,B,C,D,E}}},
  lines:['△ABD と △ACE において','仮定より　AB = AC　…①','仮定より　BD = CE　…②',['∠ABD = 180° − ∠ABC、∠ACE = 180° − ∠ACB で、二等辺三角形の ',{b:'底角'},' は等しいから　∠ABD = ',{b:'∠ACE'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABD ≡ △ACE',['合同な図形の ',{b:'対応する辺'},' は等しいので　AD = AE']]},
 {lv:2,id:'sqperp',setup:'正方形ABCDの辺CD上に点Eをとり、頂点B、Dから直線AEにそれぞれ垂線BF、DGをひきます。',goal:'BF = AG',tri:'△ABF と △DAG',cond:'直角三角形の斜辺と1つの鋭角',
  fig(){const f=new Fig();const A=V(0,-32),B=V(0,0),C=V(32,0),D=V(32,-32),E=V(32,-12);const F=foot(B,A,E),G=foot(D,A,E);f.poly([A,B,C,D]).seg(A,E).seg(B,F).seg(D,G);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.text(vadd(E,V(3,0.6)),'E',{size:3.3});f.lab(F,'F',D,3.4);f.lab(G,'G',B,3.4);f.right(F,A,B,1.8);f.right(G,A,D,1.8);return {svg:f.svg(),P:{A,B,C,D,E,F,G}}},
  lines:['△ABF と △DAG において',['仮定より　∠AFB = ∠DGA = ',{b:'90°'},'　…①'],['正方形の辺だから　AB = ',{b:'DA'},'　…②'],['∠BAF = 90° − ∠DAG、△DAGで ∠ADG = 180° − 90° − ∠DAG = 90° − ∠DAG なので　∠BAF = ',{b:'∠ADG'},'　…③'],['①、②、③より、直角三角形の ',{b:'斜辺と1つの鋭角'},' がそれぞれ等しいので'],'△ABF ≡ △DAG','合同な図形の対応する辺は等しいので　BF = AG']}
];
const pick5=(d,cnd)=>{const L=PF5.filter(t=>t.lv===d&&(!cnd||!t.nocond));return L.length?pick(L):null};
const pts5=P=>{const o={};for(const k in P)o[k]=pm(P[k]);return o};
addVariants('t2_proof','fill',
 d=>{const t=pick5(d);if(!t)return null;const n=pfLines(t).count;const idx=new Set(shuffle(range(0,n-1)).slice(0,Math.min(n,d===0?3:4)));const r=pfLines(t,idx);const g=t.fig();
  return P(`右の図で、${t.setup}このとき、${t.goal} となることを次のように証明しました。<span class="kt-blank-w">ア</span>〜<span class="kt-blank-w">${KANA[r.keys.length-1]}</span>にあてはまることばや式を答えなさい。<div class="kt-proof">${r.html}</div>`,r.keys.map(([k,v])=>`${k}：${v}`).join('　'),'【証明】<br>'+pfLines(t).html,{fig:g.svg,blanks:r.keys.map(x=>x[0]),wide:1,model:{id:t.id,P:pts5(g.P)}})});
addVariants('t2_proof','write',
 d=>{const t=pick5(d);if(!t)return null;const g=t.fig();
  return P(`右の図で、${t.setup}このとき、${t.goal} であることを証明しなさい。`,'下の証明','【証明の例】<br>'+pfLines(t).html,{fig:g.svg,space:'proof',model:{id:t.id,P:pts5(g.P)}})});
addVariants('t2_proof','cond',
 d=>{const t=pick5(d,1);if(!t)return null;const g=t.fig();
  return P(`右の図で、${t.setup}このとき、${t.goal} であることを証明するには、どの三角形とどの三角形が合同であることを示せばよいですか。また、そのときに使う合同条件を答えなさい。`,`${t.tri}、${t.cond}がそれぞれ等しい`,'【証明の例】<br>'+pfLines(t).html,{fig:g.svg,blanks:['三角形','合同条件'],wide:0,model:{id:t.id,P:pts5(g.P)}})});

/* ===================== 中2 三角形と四角形 ===================== */
/* 2つの角が等しい三角形の辺（基礎） */
addVariants('t2_quad','iso',
 d=>{if(d!==0)return null;
  for(let t=0;t<100;t++){const e=R(30,75);const k=R(0,2);/* 等しい角の組 0:B=C 1:A=C 2:A=B */const o=180-2*e;if(o<20||o===e)continue;const p=R(5,15);
   const ang=k===0?{A:o,B:e,C:e}:k===1?{A:e,B:o,C:e}:{A:e,B:e,C:o};const giv=shuffle(['A','B','C']).slice(0,2).sort();
   const eqS=k===0?['AB','AC']:k===1?['AB','BC']:['AC','BC'];const sw=R(0,1);const [s1,s2]=sw?[eqS[1],eqS[0]]:eqS;
   const third=['A','B','C'].find(v=>!giv.includes(v));const ap=k===0?['B','C']:k===1?['A','C']:['A','B'];
   return P(`△ABCで、∠${giv[0]} = ${ang[giv[0]]}°、∠${giv[1]} = ${ang[giv[1]]}°、${s1} = ${p}cm です。<br>(1) ∠${third} の大きさを求めなさい。<br>(2) 辺${s2}の長さを求めなさい。`,
    `(1) ${ang[third]}°　(2) ${p}cm`,
    eqLines(`(1) ∠${third} = 180° − ${ang[giv[0]]}° − ${ang[giv[1]]}° = ${ang[third]}°`,`(2) ∠${ap[0]} = ∠${ap[1]} なので、△ABCは ${eqS[0]} = ${eqS[1]} の二等辺三角形`,`${s2} = ${s1} = ${p}cm`),
    {model:{ang,p,k},blanks:['(1)','(2)']})}return null});
/* 平行四辺形になることを示す条件を選ぶ（標準） */
addVariants('t2_quad','para',
 d=>{if(d!==1)return null;
  const C=['2組の対辺がそれぞれ平行である','2組の対辺がそれぞれ等しい','2組の対角がそれぞれ等しい','対角線がそれぞれの中点で交わる','1組の対辺が平行でその長さが等しい'];
  const S=[['平行四辺形ABCDの辺AD上に点E、辺BC上に点Fを、AE = CF となるようにとるとき、四角形EBFD',4,'ED = AD − AE = BC − CF = BF で、ED ∥ BF'],
   ['平行四辺形ABCDの対角線の交点をOとし、対角線AC上に AE = CF となる点E、Fをとるとき、四角形EBFD',3,'OE = OA − AE = OC − CF = OF、OB = OD'],
   ['平行四辺形ABCDの対角線の交点をOとし、対角線BD上に BE = DF となる点E、Fをとるとき、四角形AECF',3,'OE = OB − BE = OD − DF = OF、OA = OC'],
   ['平行四辺形ABCDの辺ABの中点をM、辺CDの中点をNとするとき、四角形MBND',4,'MB = ½AB = ½DC = DN で、MB ∥ DN'],
   ['平行四辺形ABCDの対角線の交点Oを通る2本の直線が、辺AB、CDとそれぞれ点P、R、辺BC、DAとそれぞれ点Q、Sで交わるとき、四角形PQRS',3,'OP = OR、OQ = OS（△OAP ≡ △OCR、△OBQ ≡ △ODS より）']];
  const it=shuffle(S).slice(0,3);
  return P(`次の(1)〜(3)の四角形は、平行四辺形になります。そのことを示すのに使う「平行四辺形になるための条件」を、下のア〜オから1つずつ選び、記号で答えなさい。<br>`+it.map((s,i)=>`(${i+1}) ${s[0]}`).join('<br>')+'<br>'+C.map((c,i)=>`${KANA[i]}　${c}`).join('<br>'),
   it.map((s,i)=>`(${i+1}) ${KANA[s[1]]}`).join('　'),
   eqLines(...it.map((s,i)=>`(${i+1}) ${s[2].replace('½','<span class="frac"><span class="top">1</span><span class="bottom">2</span></span>').replace('½','<span class="frac"><span class="top">1</span><span class="bottom">2</span></span>')}　→　${KANA[s[1]]}`)),
   {model:{it:it.map(s=>s[1])},blanks:['(1)','(2)','(3)']})});
/* 四角形の関係（いつも正しいか）（基礎） */
addVariants('t2_quad','special',
 d=>{if(d!==0)return null;
  const S=[['正方形は長方形である',1],['正方形はひし形である',1],['長方形は平行四辺形である',1],['ひし形は平行四辺形である',1],['正方形は平行四辺形である',1],
   ['長方形は正方形である',0,'となり合う辺の長さが等しいとは限らない'],['ひし形は正方形である',0,'4つの角が等しいとは限らない'],['平行四辺形は長方形である',0,'4つの角が等しいとは限らない'],['平行四辺形はひし形である',0,'4つの辺が等しいとは限らない'],['ひし形は長方形である',0,'4つの角が等しいとは限らない'],['長方形はひし形である',0,'4つの辺が等しいとは限らない']];
  for(let t=0;t<50;t++){const it=shuffle(S).slice(0,5);if(!it.some(x=>x[1])||it.every(x=>x[1]))continue;
   return P(`次の(1)〜(5)のことがらが、いつも正しいものには○、正しくないものには×を書きなさい。<br>`+it.map((s,i)=>`(${i+1}) ${s[0]}`).join('<br>'),
    it.map((s,i)=>`(${i+1}) ${s[1]?'○':'×'}`).join('　'),
    eqLines(`長方形：4つの角が等しい四角形　ひし形：4つの辺が等しい四角形　正方形：4つの角も4つの辺も等しい四角形`,`長方形・ひし形・正方形は、どれも平行四辺形の特別な場合で、正方形は長方形でもひし形でもある`,...it.filter(s=>!s[1]).map(s=>`「${s[0]}」は×（${s[2]}）`)),
    {model:{it:it.map(s=>[s[0],s[1]])},blanks:['(1)','(2)','(3)','(4)','(5)']})}return null});

/* ===================== 中2 確率 ===================== */
/* どちらが起こりやすいか（標準） */
addVariants('t2_prob','dice',
 d=>{if(d!==1)return null;
  const EV=[];for(let k=3;k<=11;k++)EV.push([`出る目の数の和が ${k} になる`,([a,b])=>a+b===k]);
  for(let k=1;k<=4;k++)EV.push([`出る目の数の差が ${k} になる`,([a,b])=>Math.abs(a-b)===k]);
  EV.push(['同じ目が出る',([a,b])=>a===b],['出る目の数の積が奇数になる',([a,b])=>a*b%2===1],['出る目の数の積が 12 以上になる',([a,b])=>a*b>=12],['出る目の数の和が素数になる',([a,b])=>[2,3,5,7,11].includes(a+b)],['出る目の数の積が 6 の倍数になる',([a,b])=>a*b%6===0]);
  for(let t=0;t<100;t++){const [e1,e2]=shuffle(EV).slice(0,2);const n1=DICE.filter(e1[1]).length,n2=DICE.filter(e2[1]).length;if(n1===n2&&R(0,3))continue;
   const ans=n1>n2?'ア':n1<n2?'イ':'どちらも同じ';
   return P(`大小2つのさいころを同時に投げるとき、次のア、イでは、どちらが起こりやすいですか。それぞれの確率を求めて答えなさい。${EQ}<br>ア　${e1[0]}<br>イ　${e2[0]}`,
    `ア ${fr(n1,36)}、イ ${fr(n2,36)}　起こりやすいのは ${ans}`,
    eqLines(`目の出方は全部で 6 × 6 = 36 通り`,`ア：${n1} 通りなので　${fP(n1,36)}`,`イ：${n2} 通りなので　${fP(n2,36)}`,n1===n2?`確率が等しいので、起こりやすさは同じ`:`確率が大きい方が起こりやすいので　${ans}`),
    {model:{n1,n2,e1:e1[0],e2:e2[0]},blanks:['ア','イ','答え']})}return null});
/* 確率の考え方の正誤（基礎） */
addVariants('t2_prob','choose',
 d=>{if(d!==0)return null;
  const S=[['2枚の硬貨を同時に投げるとき、表と表、表と裏、裏と裏の3通りの出方があるので、2枚とも表になる確率は 1/3 である。',0,'出方は 表表、表裏、裏表、裏裏 の4通りなので、2枚とも表になる確率は 1/4'],
   ['大小2つのさいころを投げるとき、出る目の数の和は 2 から 12 までの 11 通りなので、和が 7 になる確率は 1/11 である。',0,'和が2〜12になる場合は同様に確からしくない。36 通りのうち和が7は6通りで、確率は 1/6'],
   ['1つのさいころを6回投げると、1の目は必ず1回出る。',0,'1の目が出る確率が 1/6 でも、6回のうち1回出るとは限らない'],
   ['硬貨を3回投げて3回とも表が出たので、次に投げると裏が出やすい。',0,'前の結果に関係なく、表が出る確率も裏が出る確率も 1/2'],
   ['1つのさいころを投げるとき、1の目が出る確率と6の目が出る確率は等しい。',1,'どちらも 1/6'],
   ['3本のうち1本が当たりのくじを、AとBが順に1本ずつひく（もどさない）とき、Aが当たる確率とBが当たる確率は等しい。',1,'どちらも 1/3'],
   ['あることがらの起こる確率を p とすると、p の値の範囲は 0 ≦ p ≦ 1 である。',1,'必ず起こることがらは 1、決して起こらないことがらは 0'],
   ['1つのさいころを投げるとき、偶数の目が出る確率と、3以下の目が出る確率は等しい。',1,'どちらも 3 通りで 3/6 = 1/2']];
  for(let t=0;t<50;t++){const it=shuffle(S).slice(0,4);if(!it.some(x=>x[1])||it.every(x=>x[1]))continue;
   const fx=s=>s.replace(/(\d+)\/(\d+)/g,(m,a,b)=>FR(+a,+b));/* 「3/6 = 1/2」の 3/6 を約分しない */
   return P(`次の(1)〜(4)の考え方が、正しいものには○、正しくないものには×を書きなさい。<br>`+it.map((s,i)=>`(${i+1}) ${fx(s[0])}`).join('<br>'),
    it.map((s,i)=>`(${i+1}) ${s[1]?'○':'×'}`).join('　'),
    eqLines(...it.map((s,i)=>`(${i+1}) ${s[1]?'○':'×'}　${fx(s[2])}`)),
    {model:{it:it.map(s=>[s[0],s[1]])},blanks:['(1)','(2)','(3)','(4)']})}return null});
/* 組分けの確率（標準） */
addVariants('t2_prob','choose',
 d=>{if(d!==1)return null;
  const n=pick([4,6,6]);const names=['A','B','C','D','E','F'].slice(0,n);const sz=n===4?2:pick([2,3]);
  /* 組分け（組に名前なし）をすべて数える */
  const parts=[];const rec=(rest,cur)=>{if(!rest.length){parts.push(cur.map(g=>g.join('')));return}const f0=rest[0];const others=rest.slice(1);const cmb=(arr,k,st=0,acc=[])=>{if(acc.length===k){const g=[f0,...acc];rec(rest.filter(x=>!g.includes(x)),[...cur,g]);return}for(let i=st;i<arr.length;i++)cmb(arr,k,i+1,[...acc,arr[i]])};cmb(others,sz-1)};rec(names,[]);
  const same=parts.filter(p=>p.some(g=>g.includes('A')&&g.includes('B'))).length;const ev=R(0,1);const k=ev?parts.length-same:same;
  const desc=`${names.join('、')} の ${n} 人を、くじびきで ${sz} 人ずつの ${n/sz} つの組に分けます。`;
  return P(`${desc}AとBが${ev?'別の':'同じ'}組になる確率を求めなさい。${EQ2}`,
   fr(k,parts.length),
   eqLines(`組の分け方は、${parts.length<=10?parts.map(p=>'{'+p.join('、')+'}').join(' ')+' の ':''}${parts.length} 通り`,`Aと同じ組になる人の決まり方で考えると、AとBが同じ組になるのは ${same} 通り`,ev?`別の組になるのは　${parts.length} − ${same} = ${k}（通り）`:'',`確率は　${fP(k,parts.length)}`).replace(/<br><br>/g,'<br>'),
   {model:{n,sz,ev},blanks:['答え']})});
/* 3枚のカードを並べて3けたの整数（基礎） */
addVariants('t2_prob','cards',
 d=>{if(d!==0)return null;
  for(let t=0;t<100;t++){const ds=shuffle(range(1,9)).slice(0,3).sort((a,b)=>a-b);const perms=[];for(const a of ds)for(const b of ds)for(const c of ds)if(a!==b&&b!==c&&a!==c)perms.push(100*a+10*b+c);
   const th=100*ds[1];const EVs=[['偶数になる',v=>v%2===0],['奇数になる',v=>v%2===1],[`${th} 以上になる`,v=>v>=th],['5の倍数になる',v=>v%5===0],['4の倍数になる',v=>v%4===0]];const ev=pick(EVs);const ok=perms.filter(ev[1]);if(!ok.length||ok.length===6)continue;
   return P(`${ds.join('、')} の数字を1つずつ書いた3枚のカードがあります。この3枚のカードをよくきって1列に並べ、3けたの整数をつくります。<br>(1) できる3けたの整数は、全部で何通りありますか。<br>(2) できる整数が${ev[0]}確率を求めなさい。${EQ2}`,
    `(1) 6通り　(2) ${fr(ok.length,6)}`,
    eqLines(`(1) 百の位は3通り、十の位は残りの2通り、一の位は残りの1通りなので　3 × 2 × 1 = 6（通り）`,`　${perms.sort((a,b)=>a-b).join('、')}`,`(2) ${ev[0].replace('になる','')}のは ${ok.join('、')} の ${ok.length} 通り`,`確率は　${fP(ok.length,6)}`),
    {model:{ds,ev:ev[0]},blanks:['(1)','(2)']})}return null});

/* ===================== 中2 箱ひげ図 ===================== */
/* 値ごとの人数の表から四分位数（標準） */
addVariants('t2_box','quart',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const lo=R(2,4),hi=lo+R(5,7);const vals=range(lo,hi);const cnt=vals.map(()=>R(0,5));const n=sum(cnt);if(n<14||n>26||cnt[0]===0||cnt[cnt.length-1]===0)continue;
   const data=[];vals.forEach((v,i)=>{for(let k=0;k<cnt[i];k++)data.push(v)});const q=quart(data);
   const h=Math.floor(n/2);const idx=m=>m%2?`${(m+1)/2}番目`:`${m/2}番目と${m/2+1}番目の平均`;
   const off=n%2?h+1:h;
   return P(`右の表は、ある組の生徒 ${n} 人の、10点満点の小テストの得点をまとめたものです。第1四分位数、第2四分位数（中央値）、第3四分位数と、四分位範囲を求めなさい。`,
    `第1四分位数 ${nice(q[1])}点、第2四分位数 ${nice(q[2])}点、第3四分位数 ${nice(q[3])}点、四分位範囲 ${nice(q[3]-q[1])}点`,
    eqLines(`得点の低い方から数える`,`中央値は ${n} 人の ${idx(n)}なので　${nice(q[2])}点`,`第1四分位数は、低い方の ${h} 人の ${idx(h)}なので　${nice(q[1])}点`,`第3四分位数は、高い方の ${h} 人（低い方から ${off+1}番目〜${n}番目）の ${idx(h)}なので　${nice(q[3])}点`,`四分位範囲は　${nice(q[3])} − ${nice(q[1])} = ${nice(q[3]-q[1])}（点）`),
    {fig:hTable([['得点（点）',...vals],['人数（人）',...cnt]]),model:{vals,cnt},blanks:['Q1','Q2','Q3','範囲'],wide:1})}return null});
/* ドットプロットから箱ひげ図をかく（標準） */
addVariants('t2_box','draw',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const n=R(12,17);const data=Array.from({length:n},()=>R(3,19)).sort((a,b)=>a-b);const q=quart(data);if(q.some(v=>!Number.isInteger(v*2)))continue;const cnt={};data.forEach(v=>cnt[v]=(cnt[v]||0)+1);if(Math.max(...Object.values(cnt))>4)continue;
   const ax=[0,20,2];const u=70/20;const Xs=v=>v*u;
   const mk=withBox=>{const f=new Fig();const yd=0;f.seg(V(0,yd),V(Xs(20),yd),{w:0.4});for(let v=0;v<=20;v++)f.seg(V(Xs(v),yd),V(Xs(v),yd+(v%2?0.8:1.4)),{w:0.3});for(let v=0;v<=20;v+=2)f.text(V(Xs(v),yd+4),String(v),{size:2.8});f.text(V(Xs(20)+2,yd+4),'(点)',{size:2.8,anchor:'start'});
    for(const v in cnt)for(let k=0;k<cnt[v];k++)f.circ(V(Xs(+v),yd-1.6-k*2.4),0.9,{fill:'#000',w:0.1});
    const yb=yd+14;f.seg(V(0,yb+5),V(Xs(20),yb+5),{w:0.4});for(let v=0;v<=20;v++){f.seg(V(Xs(v),yb-4),V(Xs(v),yb+5),{w:0.12,col:'#aaa',nob:1});f.seg(V(Xs(v),yb+5),V(Xs(v),yb+5+(v%2?0.8:1.4)),{w:0.3})}for(let v=0;v<=20;v+=2)f.text(V(Xs(v),yb+9),String(v),{size:2.8});f.text(V(Xs(20)+2,yb+9),'(点)',{size:2.8,anchor:'start'});
    if(withBox){const y=yb;f.seg(V(Xs(q[0]),y),V(Xs(q[1]),y),{w:0.4}).seg(V(Xs(q[3]),y),V(Xs(q[4]),y),{w:0.4});f.poly([V(Xs(q[1]),y-3),V(Xs(q[3]),y-3),V(Xs(q[3]),y+3),V(Xs(q[1]),y+3)],{w:0.45,fill:'#fff'});f.seg(V(Xs(q[2]),y-3),V(Xs(q[2]),y+3),{w:0.45});f.seg(V(Xs(q[0]),y-1.6),V(Xs(q[0]),y+1.6),{w:0.4}).seg(V(Xs(q[4]),y-1.6),V(Xs(q[4]),y+1.6),{w:0.4})}
    f.pts.push(V(-3,-12),V(Xs(20)+9,yb+11));return f.svg()};
   const s=data;const h=Math.floor(n/2);
   return P(`右の上の図は、${n}人の生徒の小テストの得点を、1人を1つの点で表したものです。このデータの箱ひげ図を、右の下の図にかきなさい。`,
    '右の図',
    eqLines(`小さい順：${s.join('、')}`,`最小値 ${q[0]}点、最大値 ${q[4]}点`,`中央値（${n%2?`${(n+1)/2}番目`:`${n/2}番目と${n/2+1}番目の平均`}）${nice(q[2])}点`,`第1四分位数（小さい方の ${h} 人の中央値）${nice(q[1])}点、第3四分位数（大きい方の ${h} 人の中央値）${nice(q[3])}点`),
    {fig:mk(false),afig:mk(true),draw:1,model:{data,q}})}return null});
})();
