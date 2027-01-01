/* --- 定期アップデート122：台形と三平方の定理（直角台形の辺・等脚台形の対角線・一般の台形の高さ） --- */
(function(){
const TR={3:[4],4:[3],5:[12],6:[8],8:[6,15],9:[12,40],12:[5,9,16,35],15:[8,20,36],16:[12,30],20:[15,21],24:[7,10,18,32]};
const hyp=(h,x)=>Math.round(Math.sqrt(h*h+x*x));
function trapFig(A,B,C,D,o){const f=new Fig();const pts=[A,B,C,D];const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);const W=Math.max(...xs)-Math.min(...xs),Hh=Math.max(...ys)-Math.min(...ys);const s=Math.min(56/W,34/Hh);
 const T=p=>V(p.x*s,p.y*s);const [a,b,c,d]=pts.map(T);f.poly([a,b,c,d]);const cen=V((a.x+c.x)/2,(a.y+c.y)/2);
 /* 上の辺ADが短いと、Dの名前とADの長さが重なるので、Dの名前は右へ出す */
 const shortAD=(o.sides||[]).some(([i,j])=>i===0&&j===3)&&Math.hypot(d.x-a.x,d.y-a.y)<22;
 [['A',a],['B',b],['C',c],['D',d]].forEach(([n,p])=>f.lab(p,n,n==='D'&&shortAD?{dir:vunit(V(1,-0.35))}:n==='A'&&shortAD?{dir:vunit(V(-1,-0.35))}:cen,3.2));/* ADが短いときはAの名前も左へ出す */
 (o.sides||[]).forEach(([i,j,t])=>{const P1=[a,b,c,d][i],P2=[a,b,c,d][j];const m=V((P1.x+P2.x)/2,(P1.y+P2.y)/2);if(i===0&&j===3)f.text(vadd(m,V(0,-2.6)),t,{size:3});else if(i===1&&j===2)f.text(vadd(m,V(0,o.feet?8.2:4.4)),t,{size:3});else f.side(P1,P2,t,cen,3.2,{size:3})});
 if(o.right)f.right(b,a,c,1.8);if(o.right)f.right(a,b,d,1.8);
 if(o.diag)f.seg(a,c,{dash:'1.2 0.8'});
 if(o.feet){o.feet.forEach(([i,fx])=>{const P1=[a,b,c,d][i];const Fp=V(P1.x,b.y);f.seg(P1,Fp,{dash:'1.2 0.8'});f.right(Fp,P1,V(Fp.x+5,Fp.y),1.6);f.text(vadd(Fp,V(0,3.4)),fx,{size:3.2})})}
 return f.svg()}
addVariants('t3_pyth','plane',
 d=>{const hs=Object.keys(TR).map(Number);
  if(d===0){const h=pick(hs),x=pick(TR[h]),c=hyp(h,x);const a=R(3,12),b=a+x;
   const A=V(0,0),B=V(0,h),C=V(b,h),D=V(a,0);
   return P(`右の図のように、AD ∥ BC、∠A = ∠B = 90° の台形ABCDがあります。AD = ${a}cm、BC = ${b}cm、CD = ${c}cm のとき、辺ABの長さを求めなさい。`,`${h}cm`,
    eqLines(`点Dから辺BCに垂線DHをひくと、四角形ABHDは長方形になるので　BH = AD = ${a}cm、DH = AB`,`HC = ${b} − ${a} = ${x}（cm）`,`△DHCは ∠DHC = 90° の直角三角形なので、三平方の定理より`,`DH${sup(2)} = ${c}${sup(2)} − ${x}${sup(2)} = ${c*c} − ${x*x} = ${h*h}`,`DH > 0 より DH = ${h}cm　よって AB = ${h}cm`),{fig:trapFig(A,B,C,D,{right:1,sides:[[0,3,a+'cm'],[1,2,b+'cm'],[2,3,c+'cm']]})})}
  if(d===1){for(let t=0;t<50;t++){const h=pick(hs),x=pick(TR[h]),c=hyp(h,x);const a=R(2,14);if(a===2*x)continue;const b=a+2*x;const D2=h*h+(a+x)*(a+x);
    const A=V(x,0),B=V(0,h),C=V(b,h),D=V(x+a,0);const ans=rt(D2);
    return P(`右の図のように、AD ∥ BC、AB = DC の台形ABCDがあります。AD = ${a}cm、BC = ${b}cm、AB = ${c}cm のとき、対角線ACの長さを求めなさい。`,`${ans}cm`,
     eqLines(`点Aから辺BCに垂線AHをひく。等脚台形は左右対称なので　BH = (${b} − ${a}) ÷ 2 = ${x}（cm）`,`△ABHで、三平方の定理より　AH${sup(2)} = ${c}${sup(2)} − ${x}${sup(2)} = ${h*h}、AH = ${h}cm`,`HC = BC − BH = ${b} − ${x} = ${b-x}（cm）`,`△AHCで、三平方の定理より　AC${sup(2)} = ${h}${sup(2)} + ${b-x}${sup(2)} = ${h*h} + ${(b-x)*(b-x)} = ${D2}`,`AC > 0 より　AC = ${ans}cm`),{fig:trapFig(A,B,C,D,{diag:1,sides:[[0,3,a+'cm'],[1,2,b+'cm'],[0,1,c+'cm']]})})}return null}
  for(let t=0;t<80;t++){const h=pick(hs.filter(k=>TR[k].length>=2));const [x,y]=[pick(TR[h]),pick(TR[h])];if(x===y)continue;const p=hyp(h,x),q=hyp(h,y);const a=R(Math.max(2,Math.ceil((x+y)/3)),Math.max(4,Math.ceil((x+y)/3)+6)),b=a+x+y;if(b>70)continue;
   const A=V(x,0),B=V(0,h),C=V(b,h),D=V(x+a,0);const S=(a+b)*h/2;
   return P(`右の図のように、AD ∥ BC の台形ABCDがあります。AD = ${a}cm、BC = ${b}cm、AB = ${p}cm、CD = ${q}cm です。頂点A、Dから辺BCにひいた垂線と辺BCの交点を、それぞれH、Kとします。<br>(1) 台形ABCDの高さを求めなさい。<br>(2) 台形ABCDの面積を求めなさい。`,`(1) ${h}cm　(2) ${S}cm${sup(2)}`,
    eqLines(`頂点A、Dから辺BCに垂線AH、DKをひく。BH = x cm とすると、HK = AD = ${a}cm なので　KC = ${b} − ${a} − x = ${x+y} − x（cm）`,`△ABHで　AH${sup(2)} = ${p}${sup(2)} − x${sup(2)}、△DKCで　DK${sup(2)} = ${q}${sup(2)} − (${x+y} − x)${sup(2)}`,`AH = DK なので　${p*p} − x${sup(2)} = ${q*q} − (${(x+y)*(x+y)} − ${2*(x+y)}x + x${sup(2)})`,`${p*p} − x${sup(2)} = ${mn(q*q-(x+y)*(x+y))} + ${2*(x+y)}x − x${sup(2)}`,`${2*(x+y)}x = ${p*p-q*q+(x+y)*(x+y)}、x = ${x}`,`(1) AH${sup(2)} = ${p}${sup(2)} − ${x}${sup(2)} = ${h*h}、AH > 0 より　AH = ${h}cm`,`(2) (${a} + ${b}) × ${h} × 1/2 = ${S}（cm${sup(2)}）`),{fig:trapFig(A,B,C,D,{feet:[[0,'H'],[3,'K']],sides:[[0,3,a+'cm'],[1,2,b+'cm'],[0,1,p+'cm'],[2,3,q+'cm']]})})}return null});
})();
