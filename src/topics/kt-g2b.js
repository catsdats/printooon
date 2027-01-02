/* --- 合同と証明 --- */
function parMark(f,a,b,n=1){const m=vmid(a,b),u=vunit(vsub(b,a)),p=vperp(u);for(let k=0;k<n;k++){const c=vadd(m,vmul(u,(k-(n-1)/2)*1.3+0.8));f.poly([vadd(vsub(c,vmul(u,1.4)),vmul(p,1.1)),c,vsub(vsub(c,vmul(u,1.4)),vmul(p,1.1))],{open:1,w:0.35,nob:1})}}
const PF=[
 {lv:0,id:'vert',setup:'線分ABと線分CDが点Oで交わっていて、AO = BO、CO = DO です。',goal:'AC = BD',tri:'△AOC と △BOD',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(-22,6),B=V(22,-6),C=V(-12,-12),D=V(12,12),O=V(0,0);f.seg(A,B).seg(C,D).seg(A,C).seg(B,D);f.lab(A,'A',O);f.lab(B,'B',O);f.lab(C,'C',O);f.lab(D,'D',O);f.text(V(3.2,-1.4),'O',{size:3.3});f.tick(A,O,1).tick(O,B,1).tick(C,O,2).tick(O,D,2);return f.svg()},
  lines:['△AOC と △BOD において','仮定より　AO = BO　…①','仮定より　CO = DO　…②',[{b:'対頂角'},' は等しいから　∠AOC = ',{b:'∠BOD'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△AOC ≡ △BOD',['合同な図形の ',{b:'対応する辺'},' は等しいので　AC = BD']]},
 {lv:0,id:'iso',setup:'AB = AC の二等辺三角形ABCで、∠Aの二等分線と辺BCの交点をDとします。',goal:'BD = CD',tri:'△ABD と △ACD',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const A=V(0,-30),B=V(-15,0),C=V(15,0),D=V(0,0);f.poly([A,B,C]).seg(A,D);f.lab(A,'A',D);f.lab(B,'B',A);f.lab(C,'C',A);f.text(V(0,3.6),'D',{size:3.3});f.tick(A,B,1).tick(A,C,1);f.ang(A,B,D,'',{r:6});f.ang(A,D,C,'',{r:6});return f.svg()},
  lines:['△ABD と △ACD において','仮定より　AB = AC　…①',['ADは∠Aの二等分線だから　∠BAD = ',{b:'∠CAD'},'　…②'],[{b:'共通'},' な辺だから　AD = AD　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ABD ≡ △ACD',['合同な図形の対応する辺は等しいので　',{b:'BD = CD'}]]},
 {lv:0,id:'kite',setup:'四角形ABCDで、AB = AD、CB = CD です。',goal:'∠ABC = ∠ADC',tri:'△ABC と △ADC',cond:'3組の辺',
  fig(){const f=new Fig();const A=V(-22,0),C=V(22,0),B=V(-4,-15),D=V(-4,15);f.poly([A,B,C,D]).seg(A,C);f.lab(A,'A',C);f.lab(C,'C',A);f.lab(B,'B',D);f.lab(D,'D',B);f.tick(A,B,1).tick(A,D,1).tick(C,B,2).tick(C,D,2);return f.svg()},
  lines:['△ABC と △ADC において','仮定より　AB = AD　…①','仮定より　CB = CD　…②',['共通な辺だから　',{b:'AC = AC'},'　…③'],['①、②、③より、',{b:'3組の辺'},' がそれぞれ等しいので'],'△ABC ≡ △ADC',['合同な図形の ',{b:'対応する角'},' は等しいので　∠ABC = ∠ADC']]},
 {lv:1,id:'alt',setup:'線分ADと線分BCが点Oで交わっていて、AB ∥ CD、AO = DO です。',goal:'AB = DC',tri:'△ABO と △DCO',cond:'1組の辺とその両端の角',
  fig(){const f=new Fig();const A=V(-22,6),B=V(-8,-10),C=V(8,10),D=V(22,-6),O=V(0,0);f.seg(A,B).seg(C,D).seg(A,D).seg(B,C);f.lab(A,'A',O);f.lab(B,'B',O);f.lab(C,'C',O);f.lab(D,'D',O);f.text(V(0,-3.4),'O',{size:3.3});f.tick(A,O,1).tick(O,D,1);parMark(f,A,B);parMark(f,C,D);return f.svg()},
  lines:['△ABO と △DCO において','仮定より　AO = DO　…①',['対頂角は等しいから　∠AOB = ',{b:'∠DOC'},'　…②'],['AB ∥ CD より、',{b:'錯角'},' は等しいから　∠BAO = ∠CDO　…③'],['①、②、③より、',{b:'1組の辺とその両端の角'},' がそれぞれ等しいので'],'△ABO ≡ △DCO','合同な図形の対応する辺は等しいので　AB = DC']},
 {lv:1,id:'right',setup:'∠XOYの二等分線上の点Pから、辺OX、OYにそれぞれ垂線PA、PBをひきます。',goal:'PA = PB',tri:'△POA と △POB',cond:'直角三角形の斜辺と1つの鋭角',
  fig(){const f=new Fig();const O=V(0,0),th=25*Math.PI/180;const ux=V(Math.cos(th),Math.sin(th)),uy=V(Math.cos(th),-Math.sin(th));const Pp=V(32,0);const A=vmul(ux,vdot(Pp,ux)),B=vmul(uy,vdot(Pp,uy));f.seg(O,vmul(ux,44)).seg(O,vmul(uy,44)).seg(O,Pp,{dash:'1.4 1'}).seg(Pp,A).seg(Pp,B);
   f.text(vadd(vmul(ux,44),V(2.4,1)),'X',{size:3.3});f.text(vadd(vmul(uy,44),V(2.4,-1)),'Y',{size:3.3});f.text(V(-3,0),'O',{size:3.3});f.text(vadd(Pp,V(3,0)),'P',{size:3.3});f.lab(A,'A',Pp,3.4);f.lab(B,'B',Pp,3.4);f.right(A,O,Pp,1.8);f.right(B,O,Pp,1.8);f.ang(O,A,Pp,'',{r:9});f.ang(O,Pp,B,'',{r:10});return f.svg()},
  lines:['△POA と △POB において',['仮定より　∠PAO = ∠PBO = ',{b:'90°'},'　…①'],['OPは∠XOYの二等分線だから　∠POA = ',{b:'∠POB'},'　…②'],'共通な辺だから　OP = OP　…③',['①、②、③より、直角三角形の ',{b:'斜辺と1つの鋭角'},' がそれぞれ等しいので'],'△POA ≡ △POB','合同な図形の対応する辺は等しいので　PA = PB']},
 {lv:2,id:'equi',setup:'線分BE上に点Cをとり、BC、CEをそれぞれ1辺とする正三角形ABC、DCEを、BEについて同じ側につくります。',goal:'AE = BD',tri:'△ACE と △BCD',cond:'2組の辺とその間の角',
  fig(){const f=new Fig();const s3=Math.sqrt(3)/2;const B=V(0,0),C=V(26,0),E=V(42,0);const A=V(13,-26*s3),D=V(34,-16*s3);f.poly([A,B,C]).poly([D,C,E]).seg(A,E).seg(B,D);f.lab(A,'A',V(A.x,0));f.lab(B,'B',V(30,-5));f.text(V(26,3.6),'C',{size:3.3});f.lab(D,'D',V(D.x,0));f.lab(E,'E',V(20,-5));return f.svg()},
  lines:['△ACE と △BCD において',['△ABCは正三角形だから　AC = ',{b:'BC'},'　…①'],['△DCEは正三角形だから　CE = ',{b:'CD'},'　…②'],['∠ACE = ∠ACD + 60°、∠BCD = 60° + ∠ACD だから　∠ACE = ',{b:'∠BCD'},'　…③'],['①、②、③より、',{b:'2組の辺とその間の角'},' がそれぞれ等しいので'],'△ACE ≡ △BCD','合同な図形の対応する辺は等しいので　AE = BD']},
 {lv:2,id:'para',setup:'平行四辺形ABCDの対角線の交点をOとし、Oを通る直線が辺AD、BCと交わる点をそれぞれP、Qとします。',goal:'OP = OQ',tri:'△OAP と △OCQ',cond:'1組の辺とその両端の角',
  fig(){const f=new Fig();const A=V(8,-18),B=V(0,0),C=V(36,0),D=V(44,-18);const O=vmid(A,C);const Pp=V(18,-18),Q=V(26,0);f.poly([A,B,C,D]).seg(A,C,{w:0.3}).seg(B,D,{w:0.3}).seg(Pp,Q);f.lab(A,'A',O);f.lab(B,'B',O);f.lab(C,'C',O);f.lab(D,'D',O);f.text(vadd(Pp,V(0,-3.4)),'P',{size:3.3});f.text(vadd(Q,V(0,3.6)),'Q',{size:3.3});f.text(vadd(O,V(-3.2,0.2)),'O',{size:3.3});return f.svg()},
  lines:['△OAP と △OCQ において',['平行四辺形の ',{b:'対角線'},' はそれぞれの中点で交わるから　OA = OC　…①'],['AD ∥ BC より、',{b:'錯角'},' は等しいから　∠OAP = ∠OCQ　…②'],['対頂角は等しいから　∠AOP = ',{b:'∠COQ'},'　…③'],['①、②、③より、',{b:'1組の辺とその両端の角'},' がそれぞれ等しいので'],'△OAP ≡ △OCQ','合同な図形の対応する辺は等しいので　OP = OQ']}
];
function pfPick(d){return pick(PF.filter(t=>t.lv===d))}
function pfLines(t,mode){/* mode: full | blanks(set of indexes) */let k=0;const keys=[];const out=t.lines.map(l=>{const parts=Array.isArray(l)?l:[l];return parts.map(p=>{if(typeof p==='string')return p;const i=k++;if(mode&&mode.has(i)){const lab=KANA[keys.length];keys.push([lab,p.b]);return `<span class="kt-blank">${lab}</span>`}return '\u0001'+p.b+'\u0002'}).join('').replace(/(^|[\u3040-\u30ff\u4e00-\u9fff々、。）]) \u0001(?=[\u3040-\u30ff\u4e00-\u9fff々0-9])/g,'$1').replace(/([\u3040-\u30ff\u4e00-\u9fff々])\u0002 (?=[\u3040-\u30ff\u4e00-\u9fff々])/g,'$1').replace(/[\u0001\u0002]/g,'')});return {html:out.join('<br>'),keys,count:k}}
topic('t2_proof','中2','合同と証明','証',[
 ['cond','合同条件を見つける','等しい辺・角を3つ見つけて合同条件を選ぶ',d=>{const t=pfPick(d);const full=pfLines(t);
  return P(`右の図で、${t.setup}このとき、${t.goal} であることを証明するには、どの三角形とどの三角形が合同であることを示せばよいですか。また、そのときに使う合同条件を答えなさい。`,`${t.tri}、${t.cond}がそれぞれ等しい`,'【証明の例】<br>'+full.html,{fig:t.fig(),blanks:['三角形','合同条件'],wide:0})}],
 ['fill','証明の穴うめ','仮定・根拠・合同条件を順にそろえる',d=>{const t=pfPick(d);const n=pfLines(t).count;const pickN=Math.min(n,d===0?3:4);const idx=new Set(shuffle(range(0,n-1)).slice(0,pickN));const r=pfLines(t,idx);
  return P(`右の図で、${t.setup}このとき、${t.goal} となることを次のように証明しました。<span class="kt-blank-w">ア</span>〜<span class="kt-blank-w">${KANA[r.keys.length-1]}</span>にあてはまることばや式を答えなさい。<div class="kt-proof">${r.html}</div>`,r.keys.map(([k,v])=>`${k}：${v}`).join('　'),'【証明】<br>'+pfLines(t).html,{fig:t.fig(),blanks:r.keys.map(x=>x[0]),wide:1})}],
 ['write','証明を書く','「〜において」から書き始め、根拠を必ず書く',d=>{const t=pfPick(d);
  return P(`右の図で、${t.setup}このとき、${t.goal} であることを証明しなさい。`,'下の証明','【証明の例】<br>'+pfLines(t).html,{fig:t.fig(),space:'proof'})}]
]);

/* --- 三角形と四角形 --- */
function isoTri(apex,base=30){const h=base/2/Math.tan(apex/2*Math.PI/180);const sc=h>34?34/h:1;return [V(0,-h*sc),V(-base/2*sc,0),V(base/2*sc,0)]}
topic('t2_quad','中2','三角形と四角形','四',[
 ['iso','二等辺三角形の角','底角は等しい',d=>{const f=new Fig();
  if(d===0){const a=2*R(15,60);const [A,B,C]=isoTri(a);f.poly([A,B,C]);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.tick(A,B).tick(A,C);const k=R(0,1);
   if(k){f.ang(A,B,C,a+'°',{r:5});f.ang(B,C,A,'x',{r:4});return P('右の図で、AB = AC のとき、∠x の大きさを求めなさい。',(180-a)/2+'°',`二等辺三角形の底角は等しいので ∠x = (180° − ${a}°) ÷ 2 = ${(180-a)/2}°`,{fig:f.svg()})}
   f.ang(A,B,C,'x',{r:5});f.ang(B,C,A,(180-a)/2+'°',{r:4});return P('右の図で、AB = AC のとき、∠x の大きさを求めなさい。',a+'°',`底角は等しいので ∠C = ${(180-a)/2}°。∠x = 180° − ${(180-a)/2}° × 2 = ${a}°`,{fig:f.svg()})}
  if(d===1){const e=R(100,140);const a=2*e-180;const [A,B,C]=isoTri(a);const D=vadd(C,V(14,0));f.poly([A,B,C]).seg(C,D);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.text(vadd(C,V(0,3.6)),'C',{size:3.3});f.lab(D,'D',C);f.tick(A,B).tick(A,C);f.ang(C,A,D,e+'°',{r:4.2});f.ang(A,B,C,'x',{r:5});
   return P('右の図で、AB = AC、点Dは辺BCをCの方に延長した直線上の点です。∠x の大きさを求めなさい。',a+'°',eqLines(`∠ACB = 180° − ${e}° = ${180-e}°`,`AB = AC より ∠ABC = ∠ACB = ${180-e}°`,`∠x = 180° − ${180-e}° × 2 = ${a}°`),{fig:f.svg()})}
  const a=2*R(10,27);const b=(180-a)/2;const [A,B,C]=isoTri(a,26);/* D on AC with BD=BC */const u=vunit(vsub(A,C));const t=2*vdot(vsub(B,C),u);const D=vadd(C,vmul(u,t));
  f.poly([A,B,C]).seg(B,D);f.lab(A,'A',[B,C]);f.lab(B,'B',[A,C]);f.lab(C,'C',[A,B]);f.lab(D,'D',B,3.2);f.tick(A,B).tick(A,C);f.tick(B,D,2).tick(B,C,2);f.ang(A,B,C,a+'°',{r:5});f.ang(B,D,A,'x',{r:6});
  return P('右の図で、AB = AC、BD = BC です。∠x の大きさを求めなさい。',(b-a)+'°',eqLines(`∠ABC = ∠ACB = (180° − ${a}°) ÷ 2 = ${b}°`,`BD = BC より ∠BDC = ∠BCD = ${b}° なので ∠DBC = 180° − ${b}° × 2 = ${180-2*b}°`,`∠x = ${b}° − ${180-2*b}° = ${b-a}°`),{fig:f.svg()})}],
 ['para','平行四辺形の性質','対辺・対角は等しい、となりの角の和は180°',d=>{const f=new Fig();
  if(d===0){const a=R(50,80);const Bv=V(0,0),Cv=V(34,0);const sk=V(18*Math.cos(a*Math.PI/180),-18*Math.sin(a*Math.PI/180));const A=vadd(Bv,sk),D=vadd(Cv,sk);f.poly([A,Bv,Cv,D]);[['A',A],['B',Bv],['C',Cv],['D',D]].forEach(([n,p])=>f.lab(p,n,[A,Bv,Cv,D]));f.ang(Bv,Cv,A,a+'°',{r:5});f.ang(D,A,Cv,'x',{r:4.5});f.ang(A,D,Bv,'y',{r:4.5});
   return P('右の平行四辺形ABCDで、∠x、∠y の大きさを求めなさい。',`∠x = ${a}°、∠y = ${180-a}°`,`対角は等しいので ∠x = ∠B = ${a}°。となりあう角の和は 180° なので ∠y = ${180-a}°`,{fig:f.svg(),blanks:['∠x','∠y']})}
  if(d===1){let p,q;do{p=R(4,9);q=R(p+2,14)}while(false);const a=R(55,75);const s=2.7;const Bv=V(0,0),Cv=V(q*s,0);const sk=V(p*s*Math.cos(a*Math.PI/180),-p*s*Math.sin(a*Math.PI/180));const A=vadd(Bv,sk),D=vadd(Cv,sk);const E=vadd(A,V(p*s,0));
   f.poly([A,Bv,Cv,D]).seg(Bv,E);[['A',A],['B',Bv],['C',Cv],['D',D]].forEach(([n,pp])=>f.lab(pp,n,[A,Bv,Cv,D]));f.text(vadd(E,V(0,-3.4)),'E',{size:3.3});f.ang(Bv,Cv,E,'',{r:6});f.ang(Bv,E,A,'',{r:6.8});f.side(A,Bv,p+'cm',Cv);f.side(Bv,Cv,q+'cm',A);
   return P(`右の平行四辺形ABCDで、AB = ${p}cm、BC = ${q}cm です。∠Bの二等分線と辺ADの交点をEとするとき、EDの長さを求めなさい。`,`${q-p}cm`,eqLines(`AD ∥ BC より錯角が等しいので ∠AEB = ∠EBC`,`∠ABE = ∠EBC だから ∠ABE = ∠AEB で、△ABE は二等辺三角形`,`AE = AB = ${p}cm、ED = ${q} − ${p} = ${q-p}（cm）`),{fig:f.svg()})}
  const dd=2*R(28,40);const Bv=V(0,0),Cv=V(38,0);const sk=V(20*Math.cos(dd*Math.PI/180),-20*Math.sin(dd*Math.PI/180));const A=vadd(Bv,sk),D=vadd(Cv,sk);const half=(180-dd)/2;const E=vint(A,vadd(A,V(Math.cos(half*Math.PI/180),Math.sin(half*Math.PI/180))),Bv,Cv);
  if(!E||E.x>Cv.x-2)return null;f.poly([A,Bv,Cv,D]).seg(A,E);[['A',A],['B',Bv],['C',Cv],['D',D]].forEach(([n,pp])=>f.lab(pp,n,[A,Bv,Cv,D]));f.text(vadd(E,V(0,3.6)),'E',{size:3.3});f.ang(D,A,Cv,dd+'°',{r:4.5});f.ang(E,Bv,A,'x',{r:4});
  return P(`右の平行四辺形ABCDで、∠Aの二等分線と辺BCの交点をEとします。∠D = ${dd}° のとき、∠x の大きさを求めなさい。`,half+'°',eqLines(`∠BAD = 180° − ${dd}° = ${180-dd}°（となりあう角の和）`,`∠DAE = ${180-dd}° ÷ 2 = ${half}°`,`AD ∥ BC より錯角は等しいので ∠x = ∠DAE = ${half}°`),{fig:f.svg()})}],
 ['special','特別な平行四辺形','対角線の性質で見分ける',d=>{
  if(d<2){const items=shuffle([['AB = BC','ひし形'],['∠A = 90°','長方形'],['AC = BD','長方形'],['AC ⊥ BD','ひし形'],['AC = BD、AC ⊥ BD','正方形'],['AB = BC、∠A = 90°','正方形']]).slice(0,d===0?3:5);
   return P(`平行四辺形ABCDに次の条件を加えると、どんな四角形になりますか。<br>`+items.map((it,i)=>`(${i+1}) ${it[0]}`).join('　'),items.map((it,i)=>`(${i+1}) ${it[1]}`).join('　'),'となりあう辺が等しい・対角線が垂直 → ひし形。1つの角が直角・対角線の長さが等しい → 長方形。両方 → 正方形。',{blanks:items.map((_,i)=>`(${i+1})`)})}
  const all=[['AB ∥ DC、AD ∥ BC',1],['AB = DC、AD = BC',1],['AB ∥ DC、AB = DC',1],['∠A = ∠C、∠B = ∠D',1],['対角線ACとBDがそれぞれの中点で交わる',1],['AB ∥ DC、AD = BC',0,'等脚台形'],['∠A = ∠B、∠C = ∠D',0,'等脚台形'],['AB = AD、CB = CD',0,'たこ形'],['AC = BD',0,'等脚台形']];const items=shuffle(all).slice(0,6);if(!items.some(x=>x[1])||items.every(x=>x[1]))return null;
  return P(`四角形ABCDが平行四辺形になるものを、次のア〜カからすべて選びなさい。<br>`+items.map((it,i)=>`${KANA[i]}　${it[0]}`).join('<br>'),items.map((it,i)=>it[1]?KANA[i]:null).filter(Boolean).join('、'),'平行四辺形になる条件：2組の対辺がそれぞれ平行／2組の対辺がそれぞれ等しい／2組の対角がそれぞれ等しい／対角線がそれぞれの中点で交わる／1組の対辺が平行でその長さが等しい。'+items.filter(x=>!x[1]).map(x=>`「${x[0]}」は平行四辺形とは限らない（たとえば、${x[2]}）。`).join(''))}],
 ['area','平行線と面積','底辺が共通で平行なら面積は等しい',d=>{const f=new Fig();const A=V(8,-20),D=V(26,-20),Bv=V(0,0),Cv=V(40,0);const O=vint(A,Cv,Bv,D);
  const base=()=>{f.poly([A,Bv,Cv,D]).seg(A,Cv,{w:0.3}).seg(Bv,D,{w:0.3});[['A',A],['B',Bv],['C',Cv],['D',D]].forEach(([n,p])=>f.lab(p,n,[A,Bv,Cv,D]));f.text(vadd(O,V(0,3.8)),'O',{size:3.2});parMark(f,A,D);parMark(f,Bv,Cv)};
  if(d===0){base();const k=R(0,5);const q=[['△ABC','△DBC','底辺BCが共通で、AD ∥ BC より高さが等しい'],['△ABD','△ACD','底辺ADが共通で、AD ∥ BC より高さが等しい'],['△ABO','△DCO','△ABC = △DBC から、共通な△OBCをひくと等しい'],['△DBC','△ABC','底辺BCが共通で、AD ∥ BC より高さが等しい'],['△ACD','△ABD','底辺ADが共通で、AD ∥ BC より高さが等しい'],['△DCO','△ABO','△DBC = △ABC から、共通な△OBCをひくと等しい']][k];
   return P(`右の図のように、AD ∥ BC の台形ABCDの対角線の交点をOとします。${q[0]}と面積が等しい三角形を答えなさい。`,q[1],q[2],{fig:f.svg()})}
  if(d===1){base();const s1=R(2,8)*2,s2=R(3,10)*2;return P(`右の図のように、AD ∥ BC の台形ABCDの対角線の交点をOとします。△AOD = ${s1}cm${sup(2)}、△ABO = ${s2}cm${sup(2)} のとき、△DCOと△ACDの面積をそれぞれ求めなさい。`,`△DCO ${s2}cm${sup(2)}、△ACD ${s1+s2}cm${sup(2)}`,eqLines(`△ABD = △ACD（底辺ADが共通で高さが等しい）`,`△DCO = △ACD − △AOD = △ABD − △AOD = △ABO = ${s2}`,`△ACD = ${s1} + ${s2} = ${s1+s2}`),{fig:f.svg(),blanks:['△DCO','△ACD']})}
  const g=new Fig();const A2=V(R(4,9),-R(20,26)),B2=V(0,0),C2=V(R(24,28),0),D2=V(C2.x+R(4,8),-R(10,16));const k2=R(0,1);
  const E=k2?vint(A2,vadd(A2,vsub(D2,B2)),B2,C2):vint(D2,vadd(D2,vsub(C2,A2)),B2,C2);
  for(const F of [f,g]){F.poly([A2,B2,C2,D2]);if(k2)F.seg(B2,vadd(B2,V(E.x-B2.x-6,0)),{w:0.35});else F.seg(C2,vadd(C2,V(E.x-C2.x+6,0)),{w:0.35});[['A',A2],['B',B2],['C',C2],['D',D2]].forEach(([n,p])=>F.lab(p,n,[A2,B2,C2,D2]))}
  if(k2){g.seg(B2,D2,{dash:'1.2 1',w:0.3});g.seg(A2,E,{dash:'1.2 1',w:0.3});g.seg(D2,E,{w:0.45})}else{g.seg(A2,C2,{dash:'1.2 1',w:0.3});g.seg(D2,E,{dash:'1.2 1',w:0.3});g.seg(A2,E,{w:0.45})}
  g.dot(E);g.text(vadd(E,V(0,3.6)),'E',{size:3.3});
  if(k2)return P('右の四角形ABCDと面積が等しい△DECを、辺CBをBの方へ延長した直線上に点Eをとってかきなさい。','右の図',eqLines('対角線BDをひき、点Aを通りBDに平行な直線をひいて、CBの延長との交点をEとする。','BD ∥ AE より △ABD = △EBD なので、四角形ABCD = △DBC + △ABD = △DBC + △EBD = △DEC'),{fig:f.svg({pad:2}),afig:g.svg({pad:2}),draw:1});
  return P('右の四角形ABCDと面積が等しい△ABEを、辺BCをCの方へ延長した直線上に点Eをとってかきなさい。','右の図',eqLines('対角線ACをひき、点Dを通りACに平行な直線をひいて、BCの延長との交点をEとする。','AC ∥ DE より △ACD = △ACE なので、四角形ABCD = △ABC + △ACD = △ABC + △ACE = △ABE'),{fig:f.svg({pad:2}),afig:g.svg({pad:2}),draw:1})}]
]);

/* --- 確率 --- */
function frP(a,b){return fr(a,b)}
topic('t2_prob','中2','確率','確',[
 ['dice','2つのさいころ','36通りの表をかいて数える',d=>{
  const ev=d===0?[['出る目の数の和が',k=>[k,s=>s[0]+s[1]===k],[5,6,7,8,9]],['出る目の数の和が',k=>[k,s=>s[0]+s[1]===k],[4,10,11]]]
   :d===1?[['出る目の数の和が',k=>[k,s=>(s[0]+s[1])%k===0],[3,4,5]],['出る目の数の積が奇数',()=>['',s=>(s[0]*s[1])%2===1],[0]],['出る目の数の差が',k=>[k,s=>Math.abs(s[0]-s[1])===k],[1,2,3]],['少なくとも1つは',k=>[k,s=>s[0]===k||s[1]===k],[1,6]]]
   :[['大きいさいころの目をa、小さいさいころの目をbとするとき、<span class="kt-nb">a/b</span> が整数になる',()=>['',s=>s[0]%s[1]===0],[0]],['大きいさいころの目をa、小さいさいころの目をbとするとき、2a + b が',k=>[k,s=>(2*s[0]+s[1])%k===0],[3,4,5]],['大きいさいころの目をa、小さいさいころの目をbとするとき、点(a, b)が直線 y = x − ',k=>[k,s=>s[1]===s[0]-k],[1,2]],['大きいさいころの目をa、小さいさいころの目をbとするとき、√(ab) が整数になる',()=>['',s=>Number.isInteger(Math.sqrt(s[0]*s[1]))],[0]]];
  const [txt,fn,ks]=pick(ev);const k=pick(ks);const [kk,cond]=fn(k);
  const all=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)all.push([a,b]);const ok=all.filter(cond);
  let phrase=txt;if(txt.endsWith('和が')&&d===0)phrase+=k+'になる';else if(txt.endsWith('和が'))phrase+=k+'の倍数になる';else if(txt.endsWith('差が'))phrase+=k+'になる';else if(txt.endsWith('少なくとも1つは'))phrase+=k+'の目が出る';else if(txt.endsWith('2a + b が'))phrase+=k+'の倍数になる';else if(txt.endsWith('x − '))phrase+=k+' 上にある';else phrase+=txt.endsWith('奇数')?'になる':'';
  const lst=ok.length<=12?'（'+ok.map(s=>`(${s[0]}, ${s[1]})`).join('、')+'）':'（大きいさいころの目ごとに、'+range(1,6).map(a=>a+' のとき '+ok.filter(s=>s[0]===a).length+'通り').join('、')+'）';
  const qs=d===2?`大小2つのさいころを同時に投げ、${phrase.replace('とするとき、','とします。')}確率を求めなさい。`:`大小2つのさいころを同時に投げるとき、${phrase}確率を求めなさい。`;
  return P(qs,fr(ok.length,36),`目の出方は全部で 6 × 6 = 36 通り。あてはまるのは ${ok.length} 通り${lst}。確率は ${fPr(ok.length,36)}`)}],
 ['cards','カードの並べ方・取り出し方','樹形図で全部の場合を書き出す',d=>{
  const n=d===0?4:5;const cards=d===2?range(0,n-1):(R(0,2)?range(1,n):shuffle(range(1,9)).slice(0,n).sort((a,b)=>a-b));const L=d===2?3:2;const seqs=[];const rec=(cur,rest)=>{if(cur.length===L){if(cur[0]!==0)seqs.push(cur.slice());return}rest.forEach((c,i)=>rec([...cur,c],rest.filter((_,j)=>j!==i)))};rec([],cards);
  const nums=seqs.map(s=>+s.join(''));const ev=pick(d===0?[['偶数',v=>v%2===0],['奇数',v=>v%2===1],['3の倍数',v=>v%3===0],[`${nums.slice().sort((a,b)=>a-b)[Math.floor(nums.length/2)]}以上`,v=>v>=nums.slice().sort((a,b)=>a-b)[Math.floor(nums.length/2)]]]:[['3の倍数',v=>v%3===0],['4の倍数',v=>v%4===0],['5の倍数',v=>v%5===0],['奇数',v=>v%2===1],['偶数',v=>v%2===0],['6の倍数',v=>v%6===0],[`${R(2,3)}00以上`,null],[`${R(2,3)}00より小さい数`,null]].map(e=>e[1]?e:[e[0],v=>/以上/.test(e[0])?v>=+e[0].slice(0,3):v<+e[0].slice(0,3)]));
  const ok=nums.filter(ev[1]);if(!ok.length)return null;if(nums.length!==(d===2?(n-1)*(n-1)*(n-2):n*(n-1)))return null;
  return P(`${cards.join('、')} の数字を1つずつ書いた${n}枚のカードがあります。このカードをよくきって、1枚ずつ${L}回続けてひき、ひいた順に左から並べて${L===2?'2':'3'}けたの整数をつくります。この整数が${ev[0]}になる確率を求めなさい。`,fr(ok.length,nums.length),`${d===2?`百の位は 0 以外の ${n-1} 通り、十の位は残りの ${n-1} 通り、一の位は残りの ${n-2} 通りなので、できる整数は全部で ${n-1} × ${n-1} × ${n-2} = ${nums.length} 通り`:`十の位は ${n} 通り、一の位は残りの ${n-1} 通りなので、できる整数は全部で ${n} × ${n-1} = ${nums.length} 通り`}。${ev[0]}は ${ok.length<=10?ok.join('、')+' の '+ok.length+' 通り':ok.length+' 通り（'+[...new Set(ok.map(v=>String(v)[0]))].map(h=>(L===3?'百':'十')+'の位が '+h+' のとき '+ok.filter(v=>String(v)[0]===h).length+'通り').join('、')+'）'}。確率は ${fPr(ok.length,nums.length)}`)}],
 ['balls','玉の取り出し','同じ色の玉にも番号をつけて区別する',d=>{
  const r=R(2,3),w=R(1,3),b=d===2?R(1,2):0;const balls=[...range(1,r).map(i=>'赤'+i),...range(1,w).map(i=>'白'+i),...range(1,b).map(i=>'青'+i)];const N=balls.length;
  const pairs=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)pairs.push([balls[i],balls[j]]);
  const c=s=>s[0];const evs=[['2個とも赤玉である',p=>c(p[0])==='赤'&&c(p[1])==='赤'],['赤玉と白玉が1個ずつである',p=>new Set(p.map(c)).size===2&&p.some(x=>c(x)==='赤')&&p.some(x=>c(x)==='白')],['少なくとも1個は白玉である',p=>p.some(x=>c(x)==='白')],['2個が同じ色である',p=>c(p[0])===c(p[1])]];
  const [t,fn]=pick(d===0?evs.slice(0,2):evs);const ok=pairs.filter(fn);
  const desc=`赤玉${r}個、白玉${w}個${b?'、青玉'+b+'個':''}`;
  return P(`袋の中に${desc}が入っています。この袋から同時に2個の玉を取り出すとき、${t}確率を求めなさい。`,fr(ok.length,pairs.length),`玉を ${balls.join('、')} と区別すると、取り出し方は全部で ${pairs.length} 通り。${t.replace('である','')}のは ${ok.length<=10?ok.map(p=>'{'+p.join(', ')+'}').join('、')+' の ':''}${ok.length} 通り${ok.length>10?'（あてはまらないのは '+pairs.filter(p=>!fn(p)).map(p=>'{'+p.join(', ')+'}').join('、')+' の '+(pairs.length-ok.length)+' 通りなので、'+pairs.length+' − '+(pairs.length-ok.length)+' = '+ok.length+'）':''}。確率は ${fPr(ok.length,pairs.length)}`+(t.startsWith('少なくとも')?`（「1個も白玉でない」確率を 1 からひいてもよい）`:''))}],
 ['choose','くじ・硬貨・選び方','すべての場合が同様に確からしいか確かめる',d=>{
  if(d===0){const n=R(3,4);const all=[];for(let m=0;m<2**n;m++)all.push(m);const k=R(1,n-1);const ok=all.filter(m=>m.toString(2).split('').filter(c=>c==='1').length===k);const ev=pick([[`ちょうど${k}枚が表`,ok.length],['少なくとも1枚は裏',all.length-1]]);
   return P(`${n}枚の硬貨を同時に投げるとき、${ev[0]}になる確率を求めなさい。`,fr(ev[1],all.length),`表裏の出方は全部で 2${sup(n)} = ${all.length} 通り。${ev[0]}になるのは ${ev[0].startsWith('ちょうど')?ok.map(m=>m.toString(2).padStart(n,'0').split('').map(c=>c==='1'?'表':'裏').join('')).join('、')+' の '+ev[1]+' 通り':'、すべて表の1通り以外なので '+all.length+' − 1 = '+ev[1]+' 通り'}。確率は ${fPr(ev[1],all.length)}`)}
  if(d===1){const n=R(4,6);const names=['A','B','C','D','E','F'].slice(0,n);const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push(names[i]+names[j]);
   const evs=[['Aが選ばれる',p=>p.includes('A')],['AとBの2人が選ばれる',p=>p.includes('A')&&p.includes('B')],['Aが選ばれない',p=>!p.includes('A')],['AとBの少なくとも一方が選ばれる',p=>p.includes('A')||p.includes('B')],['Aは選ばれて、Bは選ばれない',p=>p.includes('A')&&!p.includes('B')]];const ev=pick(evs);const ok=pairs.filter(ev[1]);
   return P(`${names.join('、')} の${n}人の中から、くじびきで2人の代表を選びます。${ev[0]}確率を求めなさい。`,fr(ok.length,pairs.length),`選び方は ${pairs.join('、')} の ${pairs.length} 通り。${ev[0]}のは ${ok.join('、')} の ${ok.length} 通り。確率は ${fPr(ok.length,pairs.length)}`)}
  const n=pick([4,5,6]),h=pick([1,2]);const total=n*(n-1);const evs=[['Aさんだけが当たる',h*(n-h)],['Bさんが当たる',h*(n-1)],['少なくとも1人が当たる',total-(n-h)*(n-h-1)],['2人ともはずれる',(n-h)*(n-h-1)]];if(h===2)evs.push(['2人とも当たる',h*(h-1)]);const ex={'Aさんだけが当たる':`Aさんが当たり${h}通り × Bさんがはずれ${n-h}通り`,'Bさんが当たる':`Bさんが当たり${h}通り × Aさんは残りの${n-1}通り`,'少なくとも1人が当たる':`2人ともはずれる ${n-h} × ${n-h-1} = ${(n-h)*(n-h-1)} 通りをひいて ${total} − ${(n-h)*(n-h-1)}`,'2人ともはずれる':`${n-h} × ${n-h-1}`,'2人とも当たる':`${h} × ${h-1}`};const ev=pick(evs);
  const C='①②③④⑤⑥';const lab=`当たりを${C.slice(0,h)}、はずれを${C.slice(h,n)}として`;
  return P(`${n}本のうち${h}本が当たりのくじがあります。このくじを、Aさん、Bさんの順に1本ずつひきます（ひいたくじはもどさない）。${ev[0]}確率を求めなさい。`,fr(ev[1],total),`${lab}、2人のひき方は ${n} × ${n-1} = ${total} 通り。${ev[0]}のは ${ex[ev[0]].replace(/ 通り × /,' 通り × ')}${/[×−]/.test(ex[ev[0]])?' = ':''}${ev[1]} 通り。確率は ${fPr(ev[1],total)}`)}]
]);

/* --- 箱ひげ図 --- */
function quart(a){const s=a.slice().sort((x,y)=>x-y),n=s.length;const lo=s.slice(0,Math.floor(n/2)),hi=s.slice(Math.ceil(n/2));return [s[0],median(lo),median(s),median(hi),s[n-1]]}
function boxFig(rows,ax,o={}){/* rows: [[label,[min,q1,m,q3,max]]]; ax: [lo,hi,step] */const f=new Fig();const u=o.u||(70/(ax[1]-ax[0]));const X=v=>(v-ax[0])*u;const rh=9;
 rows.forEach(([lab,q],i)=>{const y=i*rh+4;if(!q)return;f.seg(V(X(q[0]),y),V(X(q[1]),y),{w:0.4}).seg(V(X(q[3]),y),V(X(q[4]),y),{w:0.4});f.poly([V(X(q[1]),y-3),V(X(q[3]),y-3),V(X(q[3]),y+3),V(X(q[1]),y+3)],{w:0.45,fill:'#fff'});f.seg(V(X(q[2]),y-3),V(X(q[2]),y+3),{w:0.45});f.seg(V(X(q[0]),y-1.6),V(X(q[0]),y+1.6),{w:0.4}).seg(V(X(q[4]),y-1.6),V(X(q[4]),y+1.6),{w:0.4})});
 rows.forEach(([lab],i)=>f.text(V(-2,i*rh+4),lab,{size:3.1,anchor:'end'}));const yb=rows.length*rh+1;f.seg(V(0,yb),V(X(ax[1]),yb),{w:0.4});for(let v=ax[0];v<=ax[1];v+=ax[2]){f.seg(V(X(v),yb),V(X(v),yb+1.2),{w:0.35});f.text(V(X(v),yb+3.6),String(v),{size:2.8})}
 if(o.minor)for(let v=ax[0];v<=ax[1];v+=o.minor){f.seg(V(X(v),-1),V(X(v),yb),{w:0.12,col:'#aaa',nob:1})}
 if(o.unit)f.text(V(X(ax[1])+2,yb+3.6),o.unit,{size:2.8,anchor:'start'});f.pts.push(V(-14,-1),V(X(ax[1])+8,yb+5));return f.svg()}
function genData(n,lo,hi){return Array.from({length:n},()=>R(lo,hi))}
topic('t2_box','中2','データの活用（箱ひげ図）','箱',[
 ['quart','四分位数を求める','データを小さい順に並べて半分に分ける',d=>{
  const n=d===0?pick([8,10]):d===1?pick([9,11]):pick([12,13,15]);let a,q;do{a=genData(n,1,30);q=quart(a)}while(q.some(v=>!Number.isInteger(v*2)));
  const s=a.slice().sort((x,y)=>x-y);const half=Math.floor(n/2);
  return P(`次のデータは、${n}人の生徒が1か月に図書室で借りた本の冊数です。第1四分位数、第2四分位数（中央値）、第3四分位数と、四分位範囲を求めなさい。<br><span class="kt-data">${a.join('、')}</span>`,`第1四分位数 ${nice(q[1])}、第2四分位数 ${nice(q[2])}、第3四分位数 ${nice(q[3])}、四分位範囲 ${nice(q[3]-q[1])}`,eqLines(`小さい順：${s.join('、')}`,...quartHow(s),`四分位範囲 ${nice(q[3])} − ${nice(q[1])} = ${nice(q[3]-q[1])}`),{blanks:['Q1','Q2','Q3','範囲'],wide:1})}],
 ['read','箱ひげ図を読む','箱は真ん中の約半分のデータ',d=>{
  const mk=()=>{let q;do{const a=genData(R(20,35),R(2,8),R(14,20)).map(v=>v*1);q=quart(a)}while(q.some(v=>!Number.isInteger(v)));return q};const A=mk(),B=mk(),C=mk();
  const ax=[0,20,2];const [W,u]=boxScene();
  if(d===0)return P(`右の箱ひげ図は、A組の生徒の${W}を表したものです。最小値、第1四分位数、中央値、第3四分位数、最大値を読みとりなさい。（目もりは1${u}ごと）`,`最小値 ${A[0]}、第1四分位数 ${A[1]}、中央値 ${A[2]}、第3四分位数 ${A[3]}、最大値 ${A[4]}（${u}）`,'左のひげの端から順に、最小値・第1四分位数・中央値・第3四分位数・最大値。',{fig:boxFig([['A組',A]],ax,{minor:1,unit:`(${u})`}),blanks:['最小','Q1','中央','Q3','最大'],wide:1});
  const rows=[['A組',A],['B組',B],['C組',C]];const stm=[];
  const rg=q=>q[4]-q[0],iq=q=>q[3]-q[1];const nm=['A組','B組','C組'];const Q=[A,B,C];
  let i1,j1,i2,j2;for(let tt=0;tt<40;tt++){i1=R(0,2);do{j1=R(0,2)}while(j1===i1);i2=R(0,2);do{j2=R(0,2)}while(j2===i2);if(!(rg(Q[i1])>rg(Q[j1]))||!(iq(Q[i2])>iq(Q[j2])))break}
  stm.push([`${nm[i1]}は${nm[j1]}より範囲が大きい`,rg(Q[i1])>rg(Q[j1])]);
  stm.push([`${nm[i2]}は${nm[j2]}より四分位範囲が大きい`,iq(Q[i2])>iq(Q[j2])]);
  const i3=R(0,2);const th=Q[i3][2];stm.push([`${nm[i3]}では、${th}${u}以上の生徒が半分以上いる`,true]);
  const i4=R(0,2);const v4=Q[i4][3];stm.push([`${nm[i4]}では、${v4}${u}より多い生徒は全体の約25%以下である`,true]);
  if(d===2){const i5=R(0,2);stm.push([`${nm[i5]}の平均値は${Q[i5][2]}${u}である`,null])}
  const st=shuffle(stm);
  return P(`右の箱ひげ図は、3つの組の${W}を表したものです。`+'次の文が正しければ○、正しくなければ×、この図からはわからなければ△を書きなさい。<br>'+st.map((s,i)=>`(${i+1}) ${s[0]}`).join('<br>'),st.map((s,i)=>`(${i+1}) ${s[1]===null?'△':s[1]?'○':'×'}`).join('　'),eqLines('範囲＝最大値−最小値、四分位範囲＝箱の長さ。',...rows.map(([n,q])=>`${n}：最小 ${q[0]}、Q1 ${q[1]}、中央値 ${q[2]}、Q3 ${q[3]}、最大 ${q[4]}`),'平均値は箱ひげ図からはわからない。'),{fig:boxFig(rows,ax,{minor:1,unit:`(${u})`}),blanks:st.map((_,i)=>`(${i+1})`)})}],
 ['draw','箱ひげ図をかく','5つの値を求めてから図にする',d=>{
  const n=d===0?10:d===1?11:14;let a,q;do{a=genData(n,2,20);q=quart(a)}while(q.some(v=>!Number.isInteger(v)));const ax=[0,20,2];
  const blank=boxFig([['',null]],ax,{minor:1,unit:'(点)'}),ans=boxFig([['',q]],ax,{minor:1,unit:'(点)'});
  return P(`次のデータは、${n}人の小テストの得点です。このデータの箱ひげ図を右の図にかきなさい。<br><span class="kt-data">${a.join('、')}</span>`,'右の図',eqLines(`小さい順：${a.slice().sort((x,y)=>x-y).join('、')}`,...quartHow(a.slice().sort((x,y)=>x-y)),`最小値 ${q[0]}、第1四分位数 ${q[1]}、中央値 ${q[2]}、第3四分位数 ${q[3]}、最大値 ${q[4]}`),{fig:blank,afig:ans,draw:1})}]
]);
