/* --- 定期アップデート51：おうぎ形の弧と面積から半径・中心角、直方体を切った三角錐 --- */
addVariants('t1_plane','sector',
 d=>{if(d!==2)return null;for(let t=0;t<100;t++){const r=R(3,15),deg=pick([30,40,45,60,72,80,90,108,120,135,144,150,160,180,200,210,216,225,240,270]);const l2=2*r*deg;if(l2%360)continue;const L=l2/360;if((L*r)%2)continue;const S=L*r/2;if(L<2)continue;
  return P(`弧の長さが ${L}π cm、面積が ${S}π cm${sup(2)} のおうぎ形があります。このおうぎ形の半径と中心角を求めなさい。（円周率はπ）`,`半径 ${r}cm、中心角 ${deg}°`,
   eqLines(`おうぎ形の面積は S = ${fr(1,2)}ℓr（ℓ は弧の長さ、r は半径）で求められるので　${S}π = ${fr(1,2)} × ${L}π × r`,`${L===2?'':fr(L,2)}πr = ${S}π`,...(L===2?[`r = ${r}`]:[`r = ${S} × ${fr(2,L)} = ${r}`]),`中心角を a° とすると　2π × ${r} × <span class="frac"><span class="top">a</span><span class="bottom">360</span></span> = ${L}π`,`両辺を π でわって　${fr(r,180)}<i>a</i> = ${L}`,`<i>a</i> = ${L} × ${fr(180,r)} = ${deg}`))}return null});

addVariants('t1_solid','volume',
 d=>{if(d!==2)return null;for(let t=0;t<200;t++){const a=R(3,9),b=R(3,9),c=R(5,10),p=R(2,c-2);if((a*b*p)%6)continue;const v=a*b*p/6,W=a*b*c,rest=W-v;const g=gcd(v,rest);
  const f=new Fig();const ox=8,oy=-6;const A=V(0,-c*2.2),B=V(a*3,-c*2.2),D=V(ox,-c*2.2+oy),C=V(a*3+ox,-c*2.2+oy),E=V(0,0),F=V(a*3,0),H=V(ox,oy),G=V(a*3+ox,oy);
  f.poly([A,B,F,E]);f.seg(B,C);f.seg(C,G);f.seg(F,G);f.seg(A,D,{dash:'1.2 1',w:0.3});f.seg(D,C,{dash:'1.2 1',w:0.3});f.seg(D,H,{dash:'1.2 1',w:0.3});f.seg(E,H,{dash:'1.2 1',w:0.3});f.seg(H,G,{dash:'1.2 1',w:0.3});
  const Pp=vadd(A,vmul(vsub(E,A),p/c));f.seg(Pp,B,{w:0.45});f.seg(B,D,{dash:'1.2 1',w:0.45});f.seg(D,Pp,{dash:'1.2 1',w:0.45});f.dot(Pp);
  const all=[A,B,C,D,E,F,G,H];[['A',A],['B',B],['C',C],['D',D],['E',E],['F',F],['G',G],['H',H]].forEach(([n,q])=>f.lab(q,n,all));f.text(vadd(Pp,V(-3.4,0.8)),'P',{size:3.3});
  return P(`右の図の直方体ABCD-EFGHで、AB = ${a}cm、AD = ${b}cm、AE = ${c}cm です。辺AE上に AP = ${p}cm となる点Pをとり、3点B、D、Pを通る平面でこの直方体を切ります。<br>(1) 頂点Aをふくむ方の立体（三角錐P-ABD）の体積を求めなさい。<br>(2) (1)の立体ともう一方の立体の体積の比を、もっとも簡単な整数の比で表しなさい。`,
   `(1) ${v}cm${sup(3)}　(2) ${v/g} : ${rest/g}`,
   eqLines(`(1) 底面を△ABD、高さをAPとみると　${fr(1,3)} × ${fr(1,2)} × ${a} × ${b} × ${p} = ${v}（cm${sup(3)}）`,`(2) 直方体の体積は ${a} × ${b} × ${c} = ${W}（cm${sup(3)}）なので、もう一方は ${W} − ${v} = ${rest}（cm${sup(3)}）`,`${v} : ${rest} = ${v/g} : ${rest/g}`),{fig:f.svg({pad:2})})}return null});
