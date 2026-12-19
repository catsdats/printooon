/* --- 定期アップデート148：証明の穴うめ・証明を書くに新しい4つの図、投影図から立体を答える、階段の形に積んだ立方体の表面積 --- */
(function(){
const rot=(P,O,deg)=>{const t=deg*Math.PI/180,dx=P.x-O.x,dy=P.y-O.y;return V(O.x+dx*Math.cos(t)-dy*Math.sin(t),O.y+dx*Math.sin(t)+dy*Math.cos(t))};
const PF3=[
 {lv:1,setup:'∠XOY の二等分線上に点Pをとり、点Pから辺OX、OYにそれぞれ垂線PA、PBをひきます。',goal:'PA = PB',
  fig(){const f=new Fig();const O=V(-26,8),X=V(26,8),u=V(Math.cos(50*Math.PI/180),-Math.sin(50*Math.PI/180)),Y=vadd(O,vmul(u,46));const P=vadd(O,vmul(V(Math.cos(25*Math.PI/180),-Math.sin(25*Math.PI/180)),40));const A=V(P.x,O.y);const t=(P.x-O.x)*u.x+(P.y-O.y)*u.y,B=vadd(O,vmul(u,t));
   f.seg(O,X).seg(O,Y).seg(O,P,{w:0.3}).seg(P,A).seg(P,B);f.right(A,P,O,2);f.right(B,P,O,2);f.ang(O,A,P,'',{r:7});f.ang(O,P,B,'',{r:8.2});f.text(vadd(O,V(-3.4,1.6)),'O',{size:3.3});f.text(vadd(X,V(2.8,1.2)),'X',{size:3.3});f.text(vadd(Y,V(-1.6,-2.6)),'Y',{size:3.3});f.text(vadd(P,V(3,-0.6)),'P',{size:3.3});f.text(vadd(A,V(0,3.8)),'A',{size:3.3});f.text(vadd(B,V(-3.4,-0.6)),'B',{size:3.3});return f.svg()},
  lines:['△POA と △POB において',['仮定より　∠PAO = ∠PBO = ',{b:'90°'},'　…①'],['OPは∠XOYの二等分線だから　∠POA = ',{b:'∠POB'},'　…②'],[{b:'共通'},' な辺だから　OP = OP　…③'],['①、②、③より、直角三角形の ',{b:'斜辺と1つの鋭角'},' がそれぞれ等しいので'],'△POA ≡ △POB',['合同な図形の ',{b:'対応する辺'},' は等しいので　PA = PB']]},
 {lv:1,setup:'AB ∥ CD、AB = CD となる4点A、B、C、Dがあり、線分ADとBCの交点をOとします。',goal:'AO = DO',
  fig(){const f=new Fig();const A=V(-22,-14),B=V(10,-14),C=V(-10,14),D=V(22,14),O=V(0,0);f.seg(A,B).seg(C,D).seg(A,D).seg(B,C);f.lab(A,'A',O);f.lab(B,'B',O);f.lab(C,'C',O);f.lab(D,'D',O);f.text(V(3.6,0.8),'O',{size:3.3});f.tick(A,B,1).tick(C,D,1);return f.svg()},
  lines:['△ABO と △DCO において','仮定より　AB = DC　…①',['AB ∥ CD より、',{b:'錯角'},' は等しいから　∠OAB = ∠ODC　…②'],['同じように　∠OBA = ',{b:'∠OCD'},'　…③'],['①、②、③より、',{b:'1組の辺とその両端の角'},' がそれぞれ等しいので'],'△ABO ≡ △DCO',['合同な図形の対応する辺は等しいので　',{b:'AO = DO'}]]},
 {lv:2,setup:'正三角形ABCの辺BC上に点Dをとり、線分ADを1辺とする正三角形ADEを、直線ADについて点Bと反対側につくります。',goal:'BD = CE',
  fig(){const f=new Fig();const A=V(0,-26),B=V(-15,0),C=V(15,0),D=V(-4,0);const E=rot(D,A,-60);f.poly([A,B,C]).poly([A,D,E]);f.lab(A,'A',V(0,0));f.lab(B,'B',A);f.text(vadd(C,V(-1.6,3.8)),'C',{size:3.3});f.text(vadd(D,V(0,3.8)),'D',{size:3.3});f.lab(E,'E',A);f.seg(C,E);return f.svg()},
  lines:['△ABD と △ACE において',['△ABCは正三角形だから　AB = ',{b:'AC'},'　…①'],['△ADEは正三角形だから　AD = ',{b:'AE'},'　…②'],['∠BAD = 60° − ',{b:'∠DAC'},'、∠CAE = 60° − ∠DAC なので　∠BAD = ∠CAE　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABD ≡ △ACE',['合同な図形の ',{b:'対応する辺'},' は等しいので　BD = CE']]},
 {lv:2,setup:'平行四辺形ABCDで、辺ADの中点をM、辺BCの中点をNとします。',goal:'BM = DN',
  fig(){const f=new Fig();const B=V(-20,10),C=V(18,10),A=V(-10,-14),D=V(28,-14);const M=vmid(A,D),N=vmid(B,C);f.poly([A,B,C,D]).seg(B,M).seg(D,N);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.text(vadd(M,V(0,-3.2)),'M',{size:3.3});f.text(vadd(N,V(0,3.8)),'N',{size:3.3});f.tick(A,M,1).tick(M,D,1).tick(B,N,1).tick(N,C,1);return f.svg()},
  lines:['△ABM と △CDN において',['平行四辺形の ',{b:'対辺'},' は等しいから　AB = CD　…①'],['平行四辺形の ',{b:'対角'},' は等しいから　∠BAM = ∠DCN　…②'],['AD = BC で、M、N はそれぞれの中点だから　AM = ',{b:'CN'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABM ≡ △CDN','合同な図形の対応する辺は等しいので　BM = DN']}
];
const pick3=d=>pick(PF3.filter(t=>t.lv===d));
/* 証明の穴うめ（新しい図） */
addVariants('t2_proof','fill',
 d=>{if(d===0)return null;const t=pick3(d);const n=pfLines(t).count;const idx=new Set(shuffle(range(0,n-1)).slice(0,Math.min(n,4)));const r=pfLines(t,idx);
  return P(`右の図で、${t.setup}このとき、${t.goal} となることを次のように証明しました。<span class="kt-blank-w">ア</span>〜<span class="kt-blank-w">${KANA[r.keys.length-1]}</span>にあてはまることばや式を答えなさい。<div class="kt-proof">${r.html}</div>`,r.keys.map(([k,v])=>`${k}：${v}`).join('　'),'【証明】<br>'+pfLines(t).html,{fig:t.fig(),blanks:r.keys.map(x=>x[0]),wide:1})});
/* 証明を書く（新しい図） */
addVariants('t2_proof','write',
 d=>{if(d===0)return null;const t=pick3(d);
  return P(`右の図で、${t.setup}このとき、${t.goal} であることを証明しなさい。`,'下の証明','【証明の例】<br>'+pfLines(t).html,{fig:t.fig(),space:'proof'})});
/* 投影図から立体を答える（基礎） */
addVariants('t1_solid','position',
 d=>{if(d!==0)return null;
  const pool=[['長方形','円','円柱'],['三角形','円','円すい'],['三角形','対角線をひいた正方形','正四角すい'],['長方形','三角形','三角柱'],['円','円','球'],['長方形','正方形','正四角柱'],['三角形','三角形（中の点と3つの頂点を結んだもの）','三角すい']];
  const s=shuffle(pool.slice()).slice(0,3);
  return P(`立体を真正面から見た図を立面図、真上から見た図を平面図といい、この2つをあわせて投影図といいます。次の(1)〜(3)の投影図で表される立体の名前を答えなさい。<br>${s.map((x,i)=>`(${i+1}) 立面図が${x[0]}、平面図が${x[1]}`).join('<br>')}`,s.map((x,i)=>`(${i+1}) ${x[2]}`).join('　'),
   eqLines(...s.map((x,i)=>`(${i+1}) 真上から見ると${x[1]}、真正面から見ると${x[0]}に見える立体なので　${x[2]}`)),{model:{s:s.map(x=>x[2])},blanks:['(1)','(2)','(3)']})});
/* 階段の形に積んだ立方体の表面積（標準） */
addVariants('t1_solid','surface',
 d=>{if(d!==1)return null;
  const n=pick([3,4,5]),a=pick([1,2,3]);const cnt=n*(n+1)/2,S=(n*n+5*n)*a*a,V3=cnt*a*a*a;
  return P(`1辺が ${a}cm の立方体を、1段目に ${n} 個、2段目に ${n-1} 個、…、いちばん上の段に1個となるように、左はしと奥の面をそろえて階段の形に積み、すき間のない1つの立体をつくりました。<br>(1) 使った立方体は何個ですか。<br>(2) この立体の体積を求めなさい。<br>(3) この立体の表面積を求めなさい。`,`(1) ${cnt}個　(2) ${V3}cm${sup(3)}　(3) ${S}cm${sup(2)}`,
   eqLines(`(1) ${Array.from({length:n},(_,i)=>n-i).join(' + ')} = ${cnt}（個）`,`(2) 立方体1個の体積は ${a*a*a}cm${sup(3)} なので　${a*a*a} × ${cnt} = ${V3}（cm${sup(3)}）`,`(3) 立方体の面1つの面積は ${a*a}cm${sup(2)}。見える面の数を方向ごとに数える`,`前と後ろ：${cnt} 面ずつで ${2*cnt} 面　上と下：${n} 面ずつで ${2*n} 面　左と右：${n} 面ずつで ${2*n} 面`,`合わせて ${2*cnt+4*n} 面なので　${a*a} × ${2*cnt+4*n} = ${S}（cm${sup(2)}）`),{model:{n,a},blanks:['(1)','(2)','(3)']})});
})();
