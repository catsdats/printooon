/* ===== 型の追加 その10（定期アップデート 2026-12-16）：平行線と三角形の角・標本調査の推定（不良品・碁石） ===== */

/* --- 中2 平行線の間にある三角形と角 --- */
addVariants('t2_angle','parallel',
 d=>{if(d!==2)return null;const kind=pick(['eq','risc','gen']);const g=kind==='eq'?60:kind==='risc'?90:pick([50,70,80,100,110]);
  const lo=Math.max(15,g-75),hi=Math.min(75,g-15);if(lo>hi)return null;const a=R(Math.ceil(lo/5),Math.floor(hi/5))*5;const x=g-a;
  const h=12,rd=t=>t*Math.PI/180;const da=V(Math.cos(rd(a)),Math.sin(rd(a))),db=V(Math.cos(rd(180+a-g)),Math.sin(rd(180+a-g)));
  let L1,L2;if(kind==='gen'){const cy=R(-3,3);L1=(cy+h)/da.y;L2=(h-cy)/db.y}else{L1=L2=2*h/(da.y+db.y)}
  let A=V(0,-h);let C=vadd(A,vmul(da,L1));let B=vadd(C,vmul(db,L2));if(Math.abs(B.y-h)>1e-6)return null;
  const xs=[A.x,B.x,C.x];const mid=(Math.min(...xs)+Math.max(...xs))/2;const sh=V(-mid,0);A=vadd(A,sh);B=vadd(B,sh);C=vadd(C,sh);
  const W1=Math.min(...xs)-mid-10,W2=Math.max(...xs)-mid+10;if(W2-W1>62)return null;
  const f=new Fig();f.seg(V(W1,-h),V(W2,-h),{w:0.45}).seg(V(W1,h),V(W2,h),{w:0.45});f.text(V(W2+2.6,-h),'ℓ',{size:3.6,italic:1});f.text(V(W2+2.6,h),'m',{size:3.6,italic:1});
  f.seg(A,C).seg(C,B);if(kind!=='gen')f.seg(A,B);
  f.text(vadd(A,V(-1.5,-2.6)),'A',{size:3.4});f.text(vadd(B,V(-1.5,3)),'B',{size:3.4});f.text(vadd(C,V(2.8,0.6)),'C',{size:3.4});
  f.ang(A,vadd(A,V(10,0)),C,a+'°',a<30?{r:5.5,td:6.5}:{r:5.5});f.ang(B,vadd(B,V(10,0)),C,'x',x<30?{r:5.5,td:6.5}:{r:5.5});
  if(kind==='gen')f.ang(C,A,B,g+'°',{r:4.5});if(kind==='risc')f.right(C,A,B,1.8);
  const what=kind==='eq'?'△ABCは正三角形で、点Aは直線ℓ上、点Bは直線m上にあります。':kind==='risc'?'△ABCは ∠ACB = 90° の直角二等辺三角形で、点Aは直線ℓ上、点Bは直線m上にあります。':'点Aは直線ℓ上、点Bは直線m上にあります。';
  return P(`右の図で、ℓ ∥ m です。${what}∠x の大きさを求めなさい。`,x+'°',eqLines(kind==='eq'?'正三角形の1つの角は 60° なので ∠ACB = 60°':kind==='risc'?'∠ACB = 90°':`∠ACB = ${g}°`,'点Cを通り、直線ℓに平行な直線をひく',`錯角は等しいので、∠ACB は ${a}° と ∠x の和になる`,`∠x = ${g}° − ${a}° = ${x}°`),{fig:f.svg()})});

/* --- 中3 標本調査：不良品の数と碁石の数の推定 --- */
addVariants('t3_sample','est',
 d=>{if(d!==0)return null;let N,n,k;do{N=pick([2000,3000,4000,5000,6000,8000,10000]);n=pick([100,200,250,400,500]);k=R(1,12)}while(N*k%n||k*20>n);const E=N*k/n;
  return P(`ある工場で作った製品${N.toLocaleString('ja-JP')}個の中から、${n}個を無作為に取り出して調べたところ、そのうち${k}個が不良品でした。この工場で作った${N.toLocaleString('ja-JP')}個の製品のうち、不良品はおよそ何個あると考えられますか。`,`およそ${E}個`,eqLines(`標本で不良品の割合は <span class="frac"><span class="top">${k}</span><span class="bottom">${n}</span></span>${gcd(k,n)>1?' = '+fr(k,n):''}`,`母集団でも同じ割合と考えて ${N} × ${fr(k,n)} = ${E}（個）`,`およそ ${E} 個`))},
 d=>{if(d!==2)return null;let a,b,c;do{a=pick([30,40,50,60,80,100]);b=R(30,60);c=R(3,9)}while(c*5>b);const num=a*(b-c);const tens=Math.floor((num+5*c)/(10*c))*10;const exact=num%c===0;
  return P(`袋の中に白い碁石がたくさん入っています。同じ大きさの黒い碁石${a}個を袋に入れてよくかき混ぜたあと、無作為に${b}個を取り出したところ、黒い碁石が${c}個ふくまれていました。袋の中の白い碁石は、およそ何個と考えられますか。${exact?'':'一の位を四捨五入して答えなさい。'}`,`およそ${exact?num/c:tens}個`,eqLines(`取り出した${b}個のうち、白い碁石は ${b} − ${c} = ${b-c}（個）`,`白い碁石の数を${X}個とすると、白：黒 = ${X} : ${a} は ${b-c} : ${c} と等しいと考えられる`,`${X} : ${a} = ${b-c} : ${c}`,`比の性質より ${c}${X} = ${a} × ${b-c} = ${num}`,`${X} = ${num} × ${fr(1,c)} = ${exact?num/c:dec(Math.floor(num*10/c)/10,1)+(num*10%c?'…':'')}`,exact?`およそ${num/c}個`:`一の位を四捨五入して、およそ${tens}個`))});
