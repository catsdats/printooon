/* --- 定期アップデート123：合同と証明（仮定と結論・逆と反例・合同条件の名前・新しい図の証明） --- */
(function(){
const PF2=[
 {lv:1,setup:'正方形ABCDで、辺BC上に点E、辺CD上に点Fを、BE = CF となるようにとります。',goal:'AE = BF',tri:'△ABE と △BCF',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-30),B=V(0,0),C=V(30,0),D=V(30,-30),E=V(12,0),F=V(30,-12);f.poly([A,B,C,D]).seg(A,E).seg(B,F);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.text(vadd(E,V(0,3.6)),'E',{size:3.3});f.text(vadd(F,V(3.2,0.6)),'F',{size:3.3});f.tick(B,E,1).tick(C,F,1);return f.svg()},
  lines:['△ABE と △BCF において',['正方形の辺だから　AB = ',{b:'BC'},'　…①'],['正方形の角だから　∠ABE = ∠BCF = ',{b:'90°'},'　…②'],'仮定より　BE = CF　…③',['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABE ≡ △BCF',['合同な図形の ',{b:'対応する辺'},' は等しいので　AE = BF']]},
 {lv:1,setup:'AB = AC の二等辺三角形ABCで、辺AB上に点D、辺AC上に点Eを、BD = CE となるようにとります。',goal:'CD = BE',tri:'△DBC と △ECB',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-32),B=V(-16,0),C=V(16,0);const D=vadd(B,vmul(vsub(A,B),0.42)),E=vadd(C,vmul(vsub(A,C),0.42));f.poly([A,B,C]).seg(B,E).seg(C,D);f.lab(A,'A',V(0,0));f.lab(B,'B',A);f.lab(C,'C',A);f.lab(D,'D',C,3.2);f.lab(E,'E',B,3.2);f.tick(B,D,2).tick(C,E,2);return f.svg()},
  lines:['△DBC と △ECB において','仮定より　BD = CE　…①',['二等辺三角形の ',{b:'底角'},' は等しいから　∠DBC = ∠ECB　…②'],[{b:'共通'},' な辺だから　BC = CB　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△DBC ≡ △ECB',['合同な図形の対応する辺は等しいので　',{b:'CD = BE'}]]},
 {lv:2,setup:'平行四辺形ABCDの対角線BD上に、BE = DF となるように2点E、Fをとります。',goal:'AE = CF',tri:'△ABE と △CDF',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const B=V(0,0),C=V(36,0),A=V(10,-22),D=V(46,-22);const E=vadd(B,vmul(vsub(D,B),0.3)),F=vadd(D,vmul(vsub(B,D),0.3));f.poly([A,B,C,D]).seg(B,D,{w:0.3}).seg(A,E).seg(C,F);f.lab(A,'A',C);f.lab(B,'B',D);f.lab(C,'C',A);f.lab(D,'D',B);f.text(vadd(E,V(1.5,3.4)),'E',{size:3.3});f.text(vadd(F,V(-1.5,-2.8)),'F',{size:3.3});f.tick(B,E,1).tick(D,F,1);return f.svg()},
  lines:['△ABE と △CDF において',['平行四辺形の ',{b:'対辺'},' は等しいから　AB = CD　…①'],['AB ∥ DC より、',{b:'錯角'},' は等しいから　∠ABE = ∠CDF　…②'],'仮定より　BE = DF　…③',['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABE ≡ △CDF','合同な図形の対応する辺は等しいので　AE = CF']},
 {lv:2,setup:'線分AB上に点Cをとり、AC、CBをそれぞれ1辺とする正方形ACDE、CBFGを、ABについて同じ側につくります。',goal:'AG = DB',tri:'△ACG と △DCB',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,0),C=V(26,0),B=V(42,0),D=V(26,-26),E=V(0,-26),F=V(42,-16),G=V(26,-16);f.poly([A,C,D,E]).poly([C,B,F,G]).seg(A,G).seg(D,B);f.lab(A,'A',D);f.lab(B,'B',G);f.text(V(26,3.6),'C',{size:3.3});f.lab(D,'D',C);f.lab(E,'E',C);f.lab(F,'F',C);f.text(vadd(G,V(-3.2,1.6)),'G',{size:3.3});return f.svg()},
  lines:['△ACG と △DCB において',['正方形ACDEの辺だから　AC = ',{b:'DC'},'　…①'],['正方形CBFGの辺だから　CG = ',{b:'CB'},'　…②'],['正方形の角だから　∠ACG = ∠DCB = ',{b:'90°'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ACG ≡ △DCB','合同な図形の対応する辺は等しいので　AG = DB']}
];
const pick2=d=>pick(PF2.filter(t=>t.lv===d));
addVariants('t2_proof','fill',
 d=>{if(d===0)return null;const t=pick2(d);const n=pfLines(t).count;const idx=new Set(shuffle(range(0,n-1)).slice(0,Math.min(n,4)));const r=pfLines(t,idx);
  return P(`右の図で、${t.setup}このとき、${t.goal} となることを次のように証明しました。<span class="kt-blank-w">ア</span>〜<span class="kt-blank-w">${KANA[r.keys.length-1]}</span>にあてはまることばや式を答えなさい。<div class="kt-proof">${r.html}</div>`,r.keys.map(([k,v])=>`${k}：${v}`).join('　'),'【証明】<br>'+pfLines(t).html,{fig:t.fig(),blanks:r.keys.map(x=>x[0]),wide:1})});
addVariants('t2_proof','write',
 d=>{if(d===0)return null;const t=pick2(d);
  return P(`右の図で、${t.setup}このとき、${t.goal} であることを証明しなさい。`,'下の証明','【証明の例】<br>'+pfLines(t).html,{fig:t.fig(),space:'proof'})});
/* 仮定と結論（基礎・語句） */
addVariants('t2_proof','cond',
 d=>{if(d!==0)return null;
  const S=[['△ABC ≡ △DEF ならば、AB = DE である。','△ABC ≡ △DEF','AB = DE'],
   ['ℓ ∥ m ならば、同位角は等しい。','ℓ ∥ m','同位角は等しい'],
   ['四角形ABCDが平行四辺形ならば、AB = DC である。','四角形ABCDが平行四辺形','AB = DC'],
   ['△ABCで、AB = AC ならば、∠B = ∠C である。','AB = AC','∠B = ∠C'],
   ['x が4の倍数ならば、x は偶数である。','x が4の倍数','x は偶数'],
   ['△ABCで、∠A = 90° ならば、∠B + ∠C = 90° である。','∠A = 90°','∠B + ∠C = 90°'],
   ['2つの角が対頂角ならば、その2つの角は等しい。','2つの角が対頂角','その2つの角は等しい']];
  const X=pick(S);
  return P(`次のことがらの仮定と結論をそれぞれ答えなさい。<br>「${X[0]}」`,`仮定：${X[1]}　結論：${X[2]}`,`「〜ならば」の前の部分が仮定、後ろの部分が結論。仮定は ${X[1]}、結論は ${X[2]}。`,{blanks:['仮定','結論'],wide:1})});
/* 逆と反例（標準） */
addVariants('t2_proof','cond',
 d=>{if(d!==1)return null;
  const S=[['x = 3 ならば x² = 9','x² = 9 ならば x = 3','正しくない','x = −3（x² = 9 だが x = 3 ではない）'],
   ['△ABCで、AB = AC ならば ∠B = ∠C','△ABCで、∠B = ∠C ならば AB = AC','正しい',''],
   ['四角形ABCDが長方形ならば、AC = BD','四角形ABCDで、AC = BD ならば、四角形ABCDは長方形','正しくない','対角線の長さが等しい等脚台形'],
   ['a、b がともに偶数ならば、a + b は偶数','a + b が偶数ならば、a、b はともに偶数','正しくない','a = 1、b = 3（a + b = 4 は偶数だが、a、b は奇数）'],
   ['2直線が平行ならば、錯角は等しい','錯角が等しいならば、2直線は平行','正しい',''],
   ['△ABC ≡ △DEF ならば、△ABCと△DEFの面積は等しい','△ABCと△DEFの面積が等しいならば、△ABC ≡ △DEF','正しくない','底辺6cm・高さ2cmの三角形と、底辺4cm・高さ3cmの三角形'],
   ['x > 2 ならば x > 1','x > 1 ならば x > 2','正しくない','x = 1.5']];
  const X=pick(S);
  return P(`次のことがらの逆を答えなさい。また、その逆が正しいかどうかを答え、正しくない場合は反例を1つ答えなさい。<br>「${X[0]}」`,`逆：${X[1]}。${X[2]}${X[3]?'（反例：'+X[3]+'）':''}`,eqLines(`仮定と結論を入れかえると、逆は「${X[1]}」`,X[2]==='正しい'?'これはいつでも成り立つので、正しい。':`反例：${X[3]}。反例が1つでもあれば、そのことがらは正しくないといえる。`),{blanks:['逆','正誤・反例'],wide:1,lines:1})});
/* 合同条件の名前（基礎・語句） */
addVariants('t2_proof','cond',
 d=>{if(d!==0)return null;
  const S=[['AB = DE、BC = EF、CA = FD','3組の辺'],['AB = DE、BC = EF、∠B = ∠E','2組の辺とその間の角'],['BC = EF、∠B = ∠E、∠C = ∠F','1組の辺とその両端の角'],
   ['CA = FD、∠C = ∠F、∠A = ∠D','1組の辺とその両端の角'],['∠C = ∠F = 90°、AB = DE、∠A = ∠D','直角三角形の斜辺と1つの鋭角'],['∠C = ∠F = 90°、AB = DE、BC = EF','直角三角形の斜辺と他の1辺'],['CA = FD、AB = DE、∠A = ∠D','2組の辺とその間の角']];
  const X=pick(S);
  return P(`△ABC と △DEF で、${X[0]} のとき、△ABC ≡ △DEF となります。このとき使った合同条件を答えなさい。`,X[1],`等しい辺と角の組み合わせを見ると、${X[0]} なので「${X[1]}がそれぞれ等しい」。`)});
})();
