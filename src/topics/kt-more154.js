/* --- 定期アップデート153：証明の穴うめ・証明を書くに新しい3つの図、紙の枚数と重さ、正方形の辺を変えてできる長方形、国語辞典の見出し語の数の推定 --- */
(function(){
const rot=(P,O,deg)=>{const t=deg*Math.PI/180,dx=P.x-O.x,dy=P.y-O.y;return V(O.x+dx*Math.cos(t)-dy*Math.sin(t),O.y+dx*Math.sin(t)+dy*Math.cos(t))};
const lerp=(P,Q,t)=>V(P.x+(Q.x-P.x)*t,P.y+(Q.y-P.y)*t);
const foot=(P,A,u)=>{const t=(P.x-A.x)*u.x+(P.y-A.y)*u.y;return V(A.x+u.x*t,A.y+u.y*t)};
const PF4=[
 {lv:1,setup:'△ABCの辺BCの中点をMとし、頂点B、Cから直線AMにそれぞれ垂線BD、CEをひきます。',goal:'BD = CE',
  fig(){const f=new Fig();const A=V(-18,-20),B=V(-22,12),C=V(22,12),M=vmid(B,C);const L=Math.hypot(M.x-A.x,M.y-A.y),u=V((M.x-A.x)/L,(M.y-A.y)/L);const D=foot(B,A,u),E=foot(C,A,u);
   const far=[D,E].reduce((p,q)=>((q.x-A.x)*u.x+(q.y-A.y)*u.y)>((p.x-A.x)*u.x+(p.y-A.y)*u.y)?q:p);
   f.poly([A,B,C]).seg(A,far).seg(B,D).seg(C,E);f.right(D,B,A,2);f.right(E,C,A,2);f.tick(B,M,1).tick(M,C,1);
   f.lab(A,'A',M);f.lab(B,'B',A);f.lab(C,'C',A);f.text(vadd(M,V(-3.6,3.8)),'M',{size:3.3});f.text(vadd(D,V(-3.2,-2.4)),'D',{size:3.3});f.text(vadd(E,V(3.4,0.6)),'E',{size:3.3});return f.svg()},
  lines:['△BDM と △CEM において',['Mは辺BCの中点だから　BM = ',{b:'CM'},'　…①'],['仮定より　∠BDM = ∠CEM = ',{b:'90°'},'　…②'],[{b:'対頂角'},' は等しいから　∠BMD = ∠CME　…③'],['①、②、③より、直角三角形の ',{b:'斜辺と1つの鋭角'},' がそれぞれ等しいので'],'△BDM ≡ △CEM','合同な図形の対応する辺は等しいので　BD = CE']},
 {lv:1,setup:'正三角形ABCの辺AB、BC、CA上に、AD = BE = CF となるように点D、E、Fをとります。',goal:'DF = ED',
  fig(){const f=new Fig();const A=V(0,-24),B=V(-20,12),C=V(20,12);const D=lerp(A,B,0.34),E=lerp(B,C,0.34),F=lerp(C,A,0.34);f.poly([A,B,C]).poly([D,E,F]);
   f.lab(A,'A',V(0,0));f.lab(B,'B',A);f.lab(C,'C',A);f.text(vadd(D,V(-3.6,-0.6)),'D',{size:3.3});f.text(vadd(E,V(0,4)),'E',{size:3.3});f.text(vadd(F,V(3.6,-0.6)),'F',{size:3.3});f.tick(A,D,1).tick(B,E,1).tick(C,F,1);return f.svg()},
  lines:['△ADF と △BED において','仮定より　AD = BE　…①',['AB = CA、AD = CF なので　AF = CA − CF = AB − AD = ',{b:'BD'},'　…②'],['正三角形の内角だから　∠FAD = ∠DBE = ',{b:'60°'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ADF ≡ △BED',['合同な図形の ',{b:'対応する辺'},' は等しいので　DF = ED']]},
 {lv:1,setup:'正方形ABCDの対角線BD上に、点Pをとります。',goal:'AP = CP',
  fig(){const f=new Fig();const A=V(-18,-18),B=V(-18,18),C=V(18,18),D=V(18,-18);const P=lerp(B,D,0.62);f.poly([A,B,C,D]).seg(B,D).seg(A,P).seg(C,P);
   f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.text(vadd(P,V(3.6,1.2)),'P',{size:3.3});return f.svg()},
  lines:['△ABP と △CBP において',['正方形の辺だから　AB = ',{b:'CB'},'　…①'],[{b:'共通'},' な辺だから　BP = BP　…②'],['正方形の対角線は内角を2等分するから　∠ABP = ∠CBP = ',{b:'45°'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABP ≡ △CBP','合同な図形の対応する辺は等しいので　AP = CP']},
 {lv:2,setup:'正方形ABCDと正方形CEFGが、頂点Cを共有しています。',goal:'BE = DG',
  fig(){const f=new Fig();const C=V(0,6),B=V(-22,6),D=V(0,-16),A=V(-22,-16);const E=rot(V(C.x+14,C.y),C,-55),G=rot(E,C,90);const F=V(E.x+G.x-C.x,E.y+G.y-C.y);
   f.poly([A,B,C,D]).poly([C,E,F,G]).seg(B,E).seg(D,G);f.lab(A,'A',C);f.lab(B,'B',D);f.text(vadd(C,V(-1,4.2)),'C',{size:3.3});f.lab(D,'D',B);f.lab(E,'E',G);f.lab(F,'F',C);f.lab(G,'G',E);return f.svg()},
  lines:['△BCE と △DCG において',['正方形ABCDの辺だから　BC = ',{b:'DC'},'　…①'],['正方形CEFGの辺だから　CE = ',{b:'CG'},'　…②'],['∠BCE = 90° + ∠DCE、∠DCG = 90° + ',{b:'∠DCE'},' なので　∠BCE = ∠DCG　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△BCE ≡ △DCG',['合同な図形の ',{b:'対応する辺'},' は等しいので　BE = DG']]}
];
const pick4=d=>pick(PF4.filter(t=>t.lv===d));
/* 証明の穴うめ（新しい図） */
addVariants('t2_proof','fill',
 d=>{if(d===0)return null;const t=pick4(d);const n=pfLines(t).count;const idx=new Set(shuffle(range(0,n-1)).slice(0,Math.min(n,4)));const r=pfLines(t,idx);
  return P(`右の図で、${t.setup}このとき、${t.goal} となることを次のように証明しました。<span class="kt-blank-w">ア</span>〜<span class="kt-blank-w">${KANA[r.keys.length-1]}</span>にあてはまることばや式を答えなさい。<div class="kt-proof">${r.html}</div>`,r.keys.map(([k,v])=>`${k}：${v}`).join('　'),'【証明】<br>'+pfLines(t).html,{fig:t.fig(),blanks:r.keys.map(x=>x[0]),wide:1})});
/* 証明を書く（新しい図） */
addVariants('t2_proof','write',
 d=>{if(d===0)return null;const t=pick4(d);
  return P(`右の図で、${t.setup}このとき、${t.goal} であることを証明しなさい。`,'下の証明','【証明の例】<br>'+pfLines(t).html,{fig:t.fig(),space:'proof'})});
/* 紙の枚数と重さ（基礎） */
addVariants('t1_propg','use',
 d=>{if(d!==0)return null;const w=pick([2,3,4,5]),n1=pick([10,20,25,50]),N=pick([150,200,300,400,500]);const w1=w*n1,W=w*N;
  return P(`同じ種類の画用紙 ${n1}枚の重さをはかったら、${w1}g でした。画用紙 ${X}枚の重さを ${Y}g とすると、${Y} は ${X} に比例します。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) 画用紙の束の重さが ${W.toLocaleString('ja-JP')}g のとき、画用紙は何枚ありますか。`,
   `(1) ${Y} = ${w}${X}　(2) ${N}枚`,
   eqLines(`(1) ${Y} = ${MI('a')}${X} に ${X} = ${n1}、${Y} = ${w1} を代入して　${w1} = ${n1}${MI('a')}　　${MI('a')} = ${w}`,`(2) ${W} = ${w}${X}　　${X} = ${N}`),
   {model:{w,n1,N},blanks:['(1)','(2)']})});
/* 正方形の辺を変えてできる長方形（標準） */
addVariants('t3_quadword','land',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const x=R(6,16),a=R(1,4),b=R(2,6);if(a===b)continue;const S=(x-a)*(x+b);const c=b-a,k=-(a*b)-S;/* x^2 + c x + k = 0 */const other=-c-x;if(other>=0||x-a<=0)continue;
   return P(`ある正方形の縦の長さを ${a}cm 短くし、横の長さを ${b}cm 長くして長方形をつくったところ、長方形の面積は ${S}cm${sup(2)} になりました。もとの正方形の1辺の長さを求めなさい。`,
    `${x}cm`,
    eqLines(`もとの正方形の1辺を ${X} cm とすると、長方形の縦は (${X} − ${a})cm、横は (${X} + ${b})cm`,`(${X} − ${a})(${X} + ${b}) = ${S}`,`${X}${sup(2)} ${c>0?'+':'−'} ${Math.abs(c)===1?'':Math.abs(c)}${X} − ${a*b} = ${S}`,`${X}${sup(2)} ${c>0?'+':'−'} ${Math.abs(c)===1?'':Math.abs(c)}${X} − ${a*b+S} = 0`,`(${X} − ${x})(${X} + ${-other}) = 0　　${X} = ${x}、${mn(other)}`,`${X} > ${a} なので　${X} = ${x}`),
    {model:{x,a,b,S},blanks:['1辺']})}return null});
/* 国語辞典の見出し語の数の推定（標準） */
addVariants('t3_sample','est',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const n=pick([6,8,10]),pages=pick([1200,1500,1600,1800,2000]);const v=Array.from({length:n},()=>R(18,34));const s=v.reduce((p,q)=>p+q,0);if((s*pages)%n)continue;const m=s/n,tot=s*pages/n;if(!Number.isInteger(m*10))continue;
   return P(`全部で ${pages.toLocaleString('ja-JP')}ページの国語辞典があります。この辞典にのっている見出し語の数を調べるために、無作為に ${n}ページを選び、それぞれのページの見出し語の数を数えたところ、次のようになりました。<br>${v.join('、')}（語）<br>(1) 選んだページの見出し語の数の平均値を求めなさい。<br>(2) この辞典全体の見出し語の数は、およそ何語と考えられますか。`,
    `(1) ${m}語　(2) およそ${tot.toLocaleString('ja-JP')}語`,
    eqLines(`(1) 合計は ${v.join(' + ')} = ${s}（語）`,`平均値は ${s} × ${fr(1,n)} = ${m}（語）`,`(2) 1ページあたりの見出し語の数は、標本の平均値と同じくらいと考えられるので　${m} × ${pages} = ${tot}（語）`,`およそ ${tot.toLocaleString('ja-JP')} 語`),
    {model:{v,pages,m,tot},blanks:['(1)','(2)']})}return null});
})();
