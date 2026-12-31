/* ===== 型の追加 その6（定期アップデート 2026-12-16）：データの活用・図形の移動・平行線と角 ===== */

/* --- 中1 データの活用 --- */
/* 度数を作る：合計がTで、最も多い階級が1つ */
function mkFreq(k,T,mx){for(let t=0;t<500;t++){const fq=Array.from({length:k},()=>R(1,mx));const r=T-sum(fq);const i=Math.floor(k/2);fq[i]+=r;if(fq[i]>=1&&fq[i]<=mx+6&&fq.filter(v=>v===Math.max(...fq)).length===1)return fq}return null}
addVariants('t1_data','table',
 /* 基礎：階級の幅・最も多い階級・階級値 */
 d=>{if(d!==0)return null;const w=pick([5,10]),st=w===5?pick([10,15,20]):pick([0,10,20]);const k=5;const T=pick([20,25,30]);const fq=mkFreq(k,T,8);if(!fq)return null;const mi=fq.indexOf(Math.max(...fq));const unit=w===5?'回':'分';
  const rows=fq.map((v,i)=>[`${st+w*i} 以上 ${st+w*(i+1)} 未満`,v]);rows.push(['計',T]);const what=w===5?'反復横とびの回数':'家庭学習の時間';
  return P(`右の表は、あるクラスの${what}をまとめたものです。<br>(1) 階級の幅を答えなさい。<br>(2) 度数がもっとも多い階級を答えなさい。<br>(3) (2)の階級の階級値を答えなさい。`,`(1) ${w}${unit}　(2) ${st+w*mi}${unit}以上${st+w*(mi+1)}${unit}未満　(3) ${st+w*mi+w/2}${unit}`,eqLines(`(1) 階級の幅は、階級の区間の大きさ。${st+w} − ${st} = ${w}（${unit}）`,`(2) 度数 ${fq[mi]} 人がもっとも多い`,`(3) 階級のまん中の値 (${st+w*mi} + ${st+w*(mi+1)}) ÷ 2 = ${st+w*mi+w/2}（${unit}）`),{fig:freqTable(rows,[`${what}(${unit})`,'度数(人)']),blanks:['(1)','(2)','(3)']})},
 /* 標準・発展：度数分布表から平均値 */
 d=>{if(d<1)return null;const w=10,st=0;const k=d===1?4:5;const T=pick([10,20,25,40]);let fq;for(let t=0;t<300;t++){fq=mkFreq(k,T,T>20?12:6);if(fq&&(sum(fq.map((v,i)=>v*(st+w*i+w/2)))*10)%T===0)break;fq=null}if(!fq)return null;
  const mids=fq.map((_,i)=>st+w*i+w/2);const tot=sum(fq.map((v,i)=>v*mids[i]));const mean=tot/T;
  const rows=fq.map((v,i)=>[`${st+w*i} 以上 ${st+w*(i+1)} 未満`,mids[i],v,'']);rows.push(['計','',T,'']);
  return P(`右の表は、ある${T}人の1日のスマートフォンの使用時間をまとめたものです。表を完成させて、平均値を求めなさい。${d===2?'答えは小数第1位まで求めなさい。':''}`,`${nice(mean)}分`,eqLines(`（階級値）×（度数）を計算すると ${fq.map((v,i)=>`${mids[i]} × ${v} = ${mids[i]*v}`).join('、')}`,`その合計は ${tot}`,`平均値 ＝ ${tot} × ${fr(1,T)} = ${nice(mean)}（分）`),{fig:freqTable(rows,['時間(分)','階級値(分)','度数(人)','階級値×度数']),wide:1})});
addVariants('t1_data','relfreq',
 /* 基礎：相対度数と累積相対度数 */
 d=>{if(d!==0)return null;const k=5,w=5,st=pick([10,15,20]);const T=pick([20,25,40,50]);const fq=mkFreq(k,T,T>=40?14:7);if(!fq)return null;const i=R(1,3);const cum=sum(fq.slice(0,i+1));
  const rows=fq.map((v,j)=>[`${st+w*j} 以上 ${st+w*(j+1)} 未満`,v]);rows.push(['計',T]);
  return P(`右の表は、ある中学校の1年生${T}人のハンドボール投げの記録をまとめたものです。<br>(1) ${st+w*i}m以上${st+w*(i+1)}m未満の階級の相対度数を求めなさい。<br>(2) ${st+w*(i+1)}m未満の累積相対度数を求めなさい。`,`(1) ${rf(fq[i]/T)}　(2) ${rf(cum/T)}`,eqLines(`(1) 相対度数 ＝ その階級の度数 ÷ 度数の合計 ＝ ${fq[i]} ÷ ${T} = ${rf(fq[i]/T)}`,`(2) ${st+w*(i+1)}m未満の累積度数は ${fq.slice(0,i+1).join(' + ')} = ${cum}（人）`,`累積相対度数 ＝ ${cum} ÷ ${T} = ${rf(cum/T)}`),{fig:freqTable(rows,['記録(m)','度数(人)']),blanks:['(1)','(2)']})});

/* --- 中1 図形の移動（2回の対称移動） --- */
addVariants('t1_plane','move',
 d=>{if(d!==2)return null;const par=R(0,1);const f=new Fig();
  if(par){const g=R(2,6);const s=4.2;const l1=0,l2=g*s;f.seg(V(l1,-2),V(l1,30),{w:0.45}).seg(V(l2,-2),V(l2,30),{w:0.45});f.text(V(l1,-4.5),'ℓ',{size:3.6,italic:1});f.text(V(l2,-4.5),'m',{size:3.6,italic:1});
   const A=V(-14,6),B=V(-20,20),C=V(-8,22);f.poly([A,B,C],{w:0.45});f.lab(A,'A',[A,B,C]);f.lab(B,'B',[A,B,C]);f.lab(C,'C',[A,B,C]);f.seg(V(l1,26),V(l2,26),{w:0.25,dash:'1 0.8'});f.side(V(l1,26),V(l2,26),g+'cm',V(l1,0),3,{size:3});
   return P(`右の図で、直線ℓとmは平行で、その間の距離は${g}cmです。△ABCを直線ℓを対称の軸として対称移動し、さらに直線mを対称の軸として対称移動しました。はじめの△ABCを1回の移動で最後の三角形に重ねるには、どのように移動すればよいですか。`,`ℓに垂直な方向（ℓからmへ向かう向き）に${2*g}cmだけ平行移動する`,eqLines('点Aがℓから a cm はなれているとすると、ℓで対称移動した点はℓの反対側 a cm、mで対称移動した点はさらにその反対側にうつる',`点はℓに垂直な方向に、ℓとmの距離の2倍の ${g} × 2 = ${2*g}（cm）だけ動く`,'どの点も同じ向きに同じ長さだけ動くので、平行移動になる'),{fig:f.svg(),blanks:['答'],lines:2})}
  const a=pick([20,25,30,35,40,45,50,60]);const O=V(0,0),u=V(1,0),w2=vrot(V(1,0),-a);f.seg(vmul(u,-6),vmul(u,34),{w:0.45}).seg(vmul(w2,-6),vmul(w2,34),{w:0.45});f.text(vadd(vmul(u,34),V(2.4,1)),'ℓ',{size:3.6,italic:1});f.text(vadd(vmul(w2,34),V(2.4,0)),'m',{size:3.6,italic:1});f.dot(O,{r:0.7});f.text(V(3,3.4),'O',{size:3.2});f.ang(O,vmul(u,10),vmul(w2,10),a+'°',{r:7});
  return P(`右の図で、2直線ℓとmは点Oで${a}°の角度で交わっています。ある図形を、直線ℓを対称の軸として対称移動し、さらに直線mを対称の軸として対称移動しました。はじめの図形を1回の移動で最後の図形に重ねるには、どのように移動すればよいですか。`,`点Oを中心として、ℓからmへ向かう向きに${2*a}°だけ回転移動する`,eqLines('対称移動では、対称の軸上の点Oからの距離は変わらない','ℓで対称移動すると、ℓとの角が反対側にうつり、mで対称移動するとさらにmの反対側にうつる',`2回の移動で、Oのまわりに ℓとmの角の2倍の ${a} × 2 = ${2*a}° だけ回る`),{fig:f.svg(),blanks:['答'],lines:2})});

/* --- 中2 平行線と角（三角定規・正三角形をはさむ） --- */
addVariants('t2_angle','parallel',
 d=>{if(d!==1)return null;const r=pick([60,90]);const a=R(15,r-20);const b=r-a;const h=12,f=new Fig();const P0=V(10,0);
  const A=vadd(P0,V(-h/Math.tan(a*Math.PI/180),-h)),B=vadd(P0,V(-h/Math.tan(b*Math.PI/180),h));
  const x0=Math.min(A.x,B.x)-8,x1=P0.x+10;f.seg(V(x0,-h),V(x1,-h),{w:0.45}).seg(V(x0,h),V(x1,h),{w:0.45});f.text(V(x1+2.6,-h),'ℓ',{size:3.6,italic:1});f.text(V(x1+2.6,h),'m',{size:3.6,italic:1});
  f.seg(A,P0,{w:0.45}).seg(P0,B,{w:0.45});f.lab(A,'A',V(A.x+3,A.y+6),3.4,{size:3.2});f.lab(B,'B',V(B.x+3,B.y-6),3.4,{size:3.2});f.text(vadd(P0,V(3,0)),'P',{size:3.3});
  f.ang(A,vadd(A,V(5,0)),P0,a+'°',{r:4,td:a<30?8:4});if(r===90)f.right(P0,A,B,2);else f.ang(P0,A,B,'60°',{r:3.6});f.ang(B,vadd(B,V(5,0)),P0,'x',{r:4,td:b<30?7:3.6});
  return P(`右の図で、ℓ ∥ m、∠APB = ${r}° です。∠x の大きさを求めなさい。`,b+'°',eqLines('点Pを通り ℓ に平行な直線をひくと、錯角が等しいので ∠APB は 2つの角の和になる',`${r}° = ${a}° + ∠x`,`∠x = ${r}° − ${a}° = ${b}°`),{fig:f.svg()})});
