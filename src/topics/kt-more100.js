/* --- 定期アップデート99：辺からはなれた直線を軸とする長方形の回転体（中が空いた円柱） --- */
addVariants('t1_solid','rotate',
 d=>{if(d<1)return null;const g=R(1,4),w=R(1,4),h=R(2,8);if(w===h)return null;const G=g+w;
  const Vol=h*(G*G-g*g);const So=2*G*h,Si=2*g*h,Sr=2*(G*G-g*g),S=So+Si+Sr;
  const head=`右の図のように、AB = ${h}cm、BC = ${w}cm の長方形ABCDと、辺ABと平行で、辺ABから ${g}cm はなれた直線ℓがあります。この長方形を、直線ℓを軸として1回転させて立体をつくります。`;
  const k=Math.min(4,28/Math.max(h,G+1)),kx=Math.max(k,5.5/Math.min(g,w)),f=new Fig();/* 横の長さが短いと「1cm」どうしが重なるので、横だけ少し広げてかく */const pa=V(g*kx,-h*k),pb=V(g*kx,0),pc=V(G*kx,0),pd=V(G*kx,-h*k);f.seg(V(0,9),V(0,-h*k-4),{dash:'2,1.2'});f.text(V(0,-h*k-6.5),'ℓ',{size:3.6,italic:1});f.poly([pa,pb,pc,pd],{w:0.4,fill:'#e8e8e8'});f.lab(pa,'A',V(g*kx+5,-h*k+2),3.2);f.lab(pb,'B',V(g*kx+5,-2),3.2);f.lab(pc,'C',V(G*kx-5,-2),3.2);f.lab(pd,'D',V(G*kx-5,-h*k+2),3.2);f.seg(V(g*kx,1),V(g*kx,8),{w:0.2});f.seg(V(G*kx,1),V(G*kx,8),{w:0.2});f.seg(V(0,7),V(G*kx,7),{w:0.2});f.text(V(g*kx/2,10),`${g}cm`,{size:2.8});f.text(V((g+G)*kx/2,10),`${w}cm`,{size:2.8});f.text(V(G*kx+4,-h*k/2),`${h}cm`,{size:2.8,anchor:'start'});const fig=f.svg();
  const v=[`できる立体は、底面の半径 ${G}cm、高さ ${h}cm の円柱から、底面の半径 ${g}cm、高さ ${h}cm の円柱をくりぬいたもの`,`π × ${G}${sup(2)} × ${h} − π × ${g}${sup(2)} × ${h} = ${G*G*h}π − ${g*g*h}π = ${Vol}π（cm${sup(3)}）`];
  if(d===1)return P(head+'この立体の体積を求めなさい。（円周率はπ）',`${Vol}π cm${sup(3)}`,eqLines(...v),{fig});
  return P(head+'<br>(1) この立体の体積を求めなさい。<br>(2) この立体の表面積を求めなさい。（円周率はπ）',`(1) ${Vol}π cm${sup(3)}　(2) ${S}π cm${sup(2)}`,
   eqLines(`(1) `+v[0],v[1],`(2) 外側の側面は、たて ${h}cm、横 2π × ${G} = ${2*G}π（cm）の長方形なので ${h} × ${2*G}π = ${So}π（cm${sup(2)}）`,`内側の側面は ${h} × 2π × ${g} = ${Si}π（cm${sup(2)}）`,`上と下の面は、半径 ${G}cm の円から半径 ${g}cm の円を取りのぞいた形なので、2つ分で (π × ${G}${sup(2)} − π × ${g}${sup(2)}) × 2 = ${Sr}π（cm${sup(2)}）`,`合わせて ${So}π + ${Si}π + ${Sr}π = ${S}π（cm${sup(2)}）`),{fig,blanks:['(1)','(2)']})});
