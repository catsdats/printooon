/* --- 定期アップデート79：直角三角形の合同の証明（斜辺と1つの鋭角・斜辺と他の1辺） --- */
PF.push(
 {lv:1,id:'bisperp',setup:'∠XOY の二等分線上に点 P をとり、点 P から辺 OX、OY にそれぞれ垂線 PA、PB をひきます。',goal:'PA = PB',tri:'△POA と △POB',cond:'直角三角形の斜辺と1つの鋭角',
  fig(){const f=new Fig();const O=V(-26,10),k=Math.PI/180;const ux=V(1,0),uy=V(Math.cos(50*k),-Math.sin(50*k)),ub=V(Math.cos(25*k),-Math.sin(25*k));const X=vadd(O,vmul(ux,52)),Y=vadd(O,vmul(uy,46)),Pp=vadd(O,vmul(ub,40));
   const A=V(Pp.x,O.y);const t=(Pp.x-O.x)*uy.x+(Pp.y-O.y)*uy.y;const Bp=vadd(O,vmul(uy,t));
   f.seg(O,X).seg(O,Y).seg(O,Pp,{w:0.3}).seg(Pp,A).seg(Pp,Bp);f.right(A,O,Pp,2).right(Bp,O,Pp,2);f.ang(A,O,Pp,'',{r:7}).ang(Pp,O,Bp,'',{r:7});
   f.text(vadd(O,V(-3.4,1.2)),'O',{size:3.3});f.text(vadd(X,V(2.4,1)),'X',{size:3.3});f.text(vadd(Y,V(-1.6,-2.2)),'Y',{size:3.3});f.text(vadd(Pp,V(2.8,-0.6)),'P',{size:3.3});f.text(vadd(A,V(0,3.8)),'A',{size:3.3});f.text(vadd(Bp,V(-3.2,-1)),'B',{size:3.3});return f.svg()},
  lines:['△POA と △POB において',['仮定より　∠PAO = ∠PBO = ',{b:'90°'},'　…①'],['OP は ∠XOY の二等分線だから　∠POA = ∠',{b:'POB'},'　…②'],[{b:'共通'},' な辺だから　OP = OP　…③'],['①、②、③より、直角三角形の ',{b:'斜辺と1つの鋭角'},' がそれぞれ等しいので'],'△POA ≡ △POB',['合同な図形の ',{b:'対応する辺'},' は等しいので　PA = PB']]},
 {lv:2,id:'hypoleg',setup:'△ABC の頂点 B、C から、辺 AC、AB にそれぞれ垂線 BD、CE をひいたところ、BD = CE になりました。',goal:'∠ABC = ∠ACB',tri:'△EBC と △DCB',cond:'直角三角形の斜辺と他の1辺',
  fig(){const f=new Fig();const A=V(0,-32),B=V(-19,0),C=V(19,0);const foot=(P_,Q,R_)=>{const d=vsub(R_,Q);const t=((P_.x-Q.x)*d.x+(P_.y-Q.y)*d.y)/(d.x*d.x+d.y*d.y);return vadd(Q,vmul(d,t))};const D=foot(B,A,C),E=foot(C,A,B);
   f.poly([A,B,C]).seg(B,D).seg(C,E);f.right(D,C,B,2).right(E,B,C,2);f.tick(B,D,1).tick(C,E,1);const G=V(0,-10);
   f.lab(A,'A',G);f.lab(B,'B',G);f.lab(C,'C',G);f.text(vadd(D,V(3,-0.6)),'D',{size:3.3});f.text(vadd(E,V(-3.2,-0.6)),'E',{size:3.3});return f.svg()},
  lines:['△EBC と △DCB において',['仮定より　∠BEC = ∠CDB = ',{b:'90°'},'　…①'],['仮定より　CE = ',{b:'BD'},'　…②'],[{b:'共通'},' な辺だから　BC = CB　…③'],['①、②、③より、直角三角形の ',{b:'斜辺と他の1辺'},' がそれぞれ等しいので'],'△EBC ≡ △DCB',['合同な図形の ',{b:'対応する角'},' は等しいので　∠EBC = ∠DCB'],'すなわち　∠ABC = ∠ACB']});
