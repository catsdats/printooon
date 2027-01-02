/* --- 定期アップデート25：証明（台形と中点）・変域のある一次関数のグラフ・葉の形の面積・交わる弦と円周角・標本調査の推定（四捨五入）・歯車と反比例・データが奇数個の四分位数・代表の選び方の確率 --- */
PF.push(
 {lv:1,id:'trapmid',setup:'AD ∥ BC の台形ABCDで、辺CDの中点をMとし、直線AMと辺BCを延長した直線との交点をEとします。',goal:'AM = EM',tri:'△AMD と △EMC',cond:'1組の辺とその両端の角',
  fig(){const f=new Fig();const A=V(-12,-12),D=V(4,-12),B=V(-20,10),C=V(12,10),M=vmid(C,D);const t=(10-A.y)/(M.y-A.y);const E=vadd(A,vmul(vsub(M,A),t));
   f.poly([A,B,C,D]).seg(C,E,{dash:'1.2 1'}).seg(A,E);f.dot(M,{r:0.5});
   f.text(vadd(A,V(-1.5,-3)),'A',{size:3.3});f.text(vadd(D,V(1.5,-3)),'D',{size:3.3});f.text(vadd(B,V(-2.6,2.4)),'B',{size:3.3});f.text(vadd(C,V(0,3.6)),'C',{size:3.3});f.text(vadd(E,V(2.4,2.4)),'E',{size:3.3});f.text(vadd(M,V(3.2,-0.6)),'M',{size:3.3});
   f.tick(D,M,1).tick(M,C,1);return f.svg()},
  lines:['△AMD と △EMC において',['仮定より　DM = ',{b:'CM'},'　…①'],['AD ∥ BE より、',{b:'錯角'},' は等しいので　∠ADM = ∠',{b:'ECM'},'　…②'],[{b:'対頂角'},' は等しいので　∠AMD = ∠',{b:'EMC'},'　…③'],['①、②、③より、',{b:'1組の辺とその両端の角'},' がそれぞれ等しいので'],'△AMD ≡ △EMC',['合同な図形の ',{b:'対応する辺'},' は等しいので　AM = EM']]});
addVariants('t2_linf','draw',
 d=>{if(d!==2)return null;let n,dd,b,p,q,yp,yq;for(let t=0;t<300;t++){dd=pick([1,2]);n=pick([1,2,3,-1,-2,-3]);b=R(-3,3);if(dd===2&&n%2===0)continue;p=R(-5,1);q=R(p+3,5);if(n*p%dd||n*q%dd)continue;yp=n*p/dd+b;yq=n*q/dd+b;if(Math.abs(yp)<=6&&Math.abs(yq)<=6&&yp!==0&&yq!==0)break;n=null}if(n===null)return null;
  const f=plane([-6,6],[-6,6],4.2),g=plane([-6,6],[-6,6],4.2);g.seg(g.T(V(p,yp)),g.T(V(q,yq)),{w:0.6});g.dot(g.T(V(p,yp)),{r:0.7});g.dot(g.T(V(q,yq)),{r:0.7});
  const co=dd===1?cf(n):(n<0?'−':'')+fr(Math.abs(n),dd);const eq=`${Y} = ${co}${X}${b?(b>0?' + ':' − ')+Math.abs(b):''}`;const lo=Math.min(yp,yq),hi=Math.max(yp,yq);
  return P(`一次関数 ${eq}（${mn(p)} ≦ ${X} ≦ ${mn(q)}）のグラフを右の図にかきなさい。また、${Y} の変域を求めなさい。`,`右の図、${mn(lo)} ≦ ${Y} ≦ ${mn(hi)}`,eqLines(`${X} = ${mn(p)} のとき ${Y} = ${mn(yp)}、${X} = ${mn(q)} のとき ${Y} = ${mn(yq)}`,`2点 (${mn(p)}, ${mn(yp)})、(${mn(q)}, ${mn(yq)}) を結ぶ線分をかく（両はしの点をふくむ）`,`傾きが${n>0?'正':'負'}なので、${Y} の変域は ${mn(lo)} ≦ ${Y} ≦ ${mn(hi)}`),{fig:f.svg(),afig:g.svg(),draw:1})});
addVariants('t1_plane','sector',
 d=>{if(d!==2)return null;const a=pick([2,4,6,8,10,12,14,16,18,20]),peri=R(0,2)===0;const s=34;const f=new Fig();const A=V(0,0),B=V(0,s),C=V(s,s),D=V(s,0);
  f.path(`M${A.x} ${A.y} A${s} ${s} 0 0 1 ${C.x} ${C.y} A${s} ${s} 0 0 1 ${A.x} ${A.y}`,{fill:'#e6e6e6',w:0.45});f.poly([A,B,C,D],{w:0.45});
  f.text(V(-2.6,-2.4),'A',{size:3.3});f.text(V(-2.6,s+2.4),'B',{size:3.3});f.text(V(s+2.6,s+2.4),'C',{size:3.3});f.text(V(s+2.6,-2.4),'D',{size:3.3});f.side(B,C,a+'cm',A);
  const q=piCoef(a*a,4),h=a*a/2;
  if(peri)return P(`右の図は、1辺${a}cmの正方形ABCDの中に、点B、Dをそれぞれ中心とし、半径${a}cmの円の一部をかいたものです。色のついた部分のまわりの長さを求めなさい。（円周率はπ）`,`${piCoef(a,1)} cm`,
   eqLines(`色のついた部分のまわりは、半径${a}cm、中心角90°のおうぎ形の弧2つ分`,`弧1つ分 ＝ 2π × ${a} × ${fr(90,360)} = ${piCoef(a,2)}`,`まわりの長さ ＝ ${piCoef(a,2)} × 2 = ${piCoef(a,1)}（cm）`),{fig:f.svg()});
  return P(`右の図は、1辺${a}cmの正方形ABCDの中に、点B、Dをそれぞれ中心とし、半径${a}cmの円の一部をかいたものです。色のついた部分の面積を求めなさい。（円周率はπ）`,`(${piCoef(a*a,2)} − ${a*a}) cm${sup(2)}`,
   eqLines(`対角線ACで2つに分けて考える`,`おうぎ形BAC ＝ π × ${a}${sup(2)} × ${fr(90,360)} = ${q}`,`△ABC ＝ ${a} × ${a} × ${fr(1,2)} = ${h}`,`半分の面積 ＝ ${q} − ${h}`,`色のついた部分 ＝ (${q} − ${h}) × 2 = ${piCoef(a*a,2)} − ${a*a}（cm${sup(2)}）`),{fig:f.svg()})});
addVariants('t3_circ','angle',
 d=>{if(d!==1)return null;for(let _t=0;_t<300;_t++){const _r=(()=>{const a=R(20,48),b=R(20,48);const rest=360-2*a-2*b;if(rest<110)return null;const s1=R(55,rest-55);const s3=rest-s1;
  const tA=R(195,225);const tB=tA-s1,tC=tB-2*a,tD=tC-s3;const A=cp(tA),B=cp(tB),C=cp(tC),D=cp(tD);
  const ix=(p1,p2,p3,p4)=>{const d1=vsub(p2,p1),d2=vsub(p4,p3);const den=d1.x*d2.y-d1.y*d2.x;const t=((p3.x-p1.x)*d2.y-(p3.y-p1.y)*d2.x)/den;return vadd(p1,vmul(d1,t))};const Pp=ix(A,C,B,D);if(vlen(vsub(Pp,A))<14||vlen(vsub(Pp,C))<14)return null;
  const f=circBase();f.seg(A,C).seg(B,D).seg(A,B).seg(C,D);cl(f,A,'A');cl(f,B,'B');cl(f,C,'C');cl(f,D,'D');f.text(vsub(Pp,vmul(vunit(vadd(vunit(vsub(B,Pp)),vunit(vsub(C,Pp)))),3.6)),'P',{size:3.2});
  f.ang(A,B,C,a+'°',{r:6.4});f.ang(C,A,D,b+'°',{r:6.4});f.ang(Pp,B,C,'x',{r:3.6});
  return P(`右の図で、4点A、B、C、Dは円周上にあり、線分ACとBDの交点をPとします。∠x（∠BPC）の大きさを求めなさい。`,`${a+b}°`,eqLines(`弧ADに対する円周角は等しいので　∠ABD = ∠ACD = ${b}°`,`△ABPで、∠BPC はその外角なので`,`∠x = ∠BAP + ∠ABP = ${a}° + ${b}° = ${a+b}°`),{fig:f.svg()})})();if(_r)return _r}return null});
addVariants('t3_sample','est',
 d=>{if(d!==1)return null;for(let _t=0;_t<300;_t++){const _r=(()=>{const N=pick([600,800,900,1200,1500,2000,2400]),n=pick([30,40,50,60]);const r=R(Math.ceil(n*0.15),Math.floor(n*0.6));const askW=R(0,1);const k=askW?n-r:r;const v=N*k/n;const ans=Math.floor(v/10+0.5)*10;if(Number.isInteger(v)&&v%10===0)return null;
  return P(`袋の中に赤玉と白玉が合わせて${N.toLocaleString()}個入っています。この袋の中から玉を無作為に${n}個取り出したところ、赤玉が${r}個ふくまれていました。袋の中の${askW?'白玉':'赤玉'}はおよそ何個と考えられますか。一の位を四捨五入して答えなさい。`,`およそ${ans.toLocaleString()}個`,
   eqLines(askW?`取り出した${n}個のうち、白玉は ${n} − ${r} = ${k}（個）`:`取り出した${n}個のうち、赤玉は ${r}個`,`袋の中の${askW?'白玉':'赤玉'}を ${X} 個とすると　${N} : ${X} = ${n} : ${k}`,`比の性質より ${n}${X} = ${N} × ${k} = ${N*k}`,`${X} = ${N*k} × ${fr(1,n)} = ${Number.isInteger(v)||Math.abs(v*10-Math.round(v*10))<1e-9?v:Math.floor(v*10)/10+'…'}`,`一の位を四捨五入して　およそ ${ans}個`))})();if(_r)return _r}return null});
const fx=k=>`<span class="frac"><span class="top">${k}</span><span class="bottom"><i>x</i></span></span>`;
addVariants('t1_propg','use',
 d=>{if(d!==1)return null;let a,b,k,c;for(let t=0;t<200;t++){a=pick([12,15,18,20,24,30,36]);b=pick([4,5,6,8,10,12]);k=a*b;const cs=range(8,60).filter(v=>k%v===0&&v!==a&&k/v>=2);if(cs.length){c=pick(cs);break}a=null}if(!a)return null;const twoAsk=R(0,1);
  return P(`歯の数が${a}の歯車Aが、1分間に${b}回転しています。この歯車Aにかみ合っている歯車Bの歯の数を ${X}、1分間の回転数を ${Y} とします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) ${twoAsk?`歯車Bを1分間に${k/c}回転させるには、歯車Bの歯の数をいくつにすればよいですか。`:`歯車Bの歯の数が${c}のとき、歯車Bは1分間に何回転しますか。`}`,
   `(1) ${Y} = ${fx(k)}　(2) ${twoAsk?c:k/c+'回転'}`,
   eqLines(`かみ合う歯車では、1分間にかみ合う歯の数が等しいので　${X}${Y} = ${a} × ${b} = ${k}`,`よって ${Y} は ${X} に反比例し　${Y} = ${fx(k)}`,twoAsk?`${Y} = ${k/c} を代入して　${k/c}${X} = ${k}　より　${X} = ${c}`:`${X} = ${c} を代入して　${Y} = ${k} × ${fr(1,c)} = ${k/c}`),{blanks:['(1)','(2)']})});
addVariants('t2_box','quart',
 d=>{if(d!==1)return null;const n=pick([9,11]);let a,q;for(let t=0;t<300;t++){a=genData(n,12,38);q=quart(a);if(q.every(v=>Number.isInteger(v))&&q[3]>q[1])break;a=null}if(!a)return null;
  const s=a.slice().sort((x,y)=>x-y),h=Math.floor(n/2);const W=pick([['ハンドボール投げの記録','m'],['50m走のあとの脈拍の増え方','回'],['反復横とびの回数','回'],['小テストの得点','点']]);
  return P(`次のデータは、${n}人の生徒の${W[0]}です。第1四分位数、第2四分位数（中央値）、第3四分位数と、四分位範囲を求めなさい。<br><span class="kt-data">${a.join('、')}</span>`,`第1四分位数 ${q[1]}${W[1]}、中央値 ${q[2]}${W[1]}、第3四分位数 ${q[3]}${W[1]}、四分位範囲 ${q[3]-q[1]}${W[1]}`,
   eqLines(`小さい順：${s.join('、')}`,`データが${n}個（奇数）なので、中央値は${h+1}番目の ${q[2]}`,`中央値を除いた前半 ${s.slice(0,h).join('、')} の中央値が第1四分位数 ${q[1]}`,`後半 ${s.slice(h+1).join('、')} の中央値が第3四分位数 ${q[3]}`,`四分位範囲 ＝ ${q[3]} − ${q[1]} = ${q[3]-q[1]}`),{blanks:['第1四分位数','中央値','第3四分位数','四分位範囲']})});
addVariants('t2_prob','choose',
 d=>{if(d!==1)return null;const n=pick([4,5,6]);const ps='ABCDEF'.slice(0,n).split('');const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push(ps[i]+ps[j]);const T=pairs.length;
  const ev=pick([['Aが選ばれる',p=>p.includes('A')],['Aが選ばれない',p=>!p.includes('A')],['AとBがともに選ばれる',p=>p==='AB'],['AとBのどちらか1人だけが選ばれる',p=>p.includes('A')!==p.includes('B')]]);const k=pairs.filter(ev[1]).length;
  return P(`${ps.join('、')} の${n}人の中から、くじびきで2人の代表を選びます。<br>(1) 選び方は全部で何通りありますか。<br>(2) ${ev[0]}確率を求めなさい。`,`(1) ${T}通り　(2) ${fr(k,T)}`,
   eqLines(`(1) ${pairs.join('、')} の ${T}通り`,`(2) ${ev[0]}のは ${pairs.filter(ev[1]).join('、')} の ${k}通りなので　${fPr(k,T)}`),{blanks:['(1)','(2)']})});
