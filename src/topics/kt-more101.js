/* --- 定期アップデート100：点から辺への垂線と、面積を2等分する直線の作図 --- */
addVariants('t1_plane','construct',
 d=>{if(d<1)return null;for(let t=0;t<60;t++){const p=(()=>{const f=new Fig(),g=new Fig();const B=V(0,0),C=V(R(42,50),0),A=V(R(10,30),-R(24,32));
  for(const F of [f,g]){F.poly([A,B,C],{w:0.45});F.lab(A,'A',[B,C],3.4);F.lab(B,'B',[A,C],3.4);F.lab(C,'C',[A,B],3.4)}
  if(d===1){const r=vdist(A,V(A.x,0))*1.25;const dx=Math.sqrt(r*r-A.y*A.y);const D=V(A.x-dx,0),E=V(A.x+dx,0);if(D.x<3||E.x>C.x-3)return null;
   arcAround(g,A,r,D,10);arcAround(g,A,r,E,10);g.dot(D);g.dot(E);const r2=r*0.9;const zs=circX(D,r2,E,r2).sort((p,q)=>q.y-p.y);const z=zs[0];arcAround(g,D,r2,z,14);arcAround(g,E,r2,z,14);
   const H=V(A.x,0);g.seg(H,z,{w:0.25,col:'#555'});g.seg(A,H,{w:0.4});g.dot(H);g.text(vadd(H,V(3,3.8)),'H',{size:3.2});
   return P('右の図の△ABCで、頂点Aから辺BCに垂線をひき、辺BCとの交点をHとします。線分AHを作図しなさい。','右の図',eqLines('点Aを中心とする円をかき、辺BCとの交点をD、Eとする','点D、Eをそれぞれ中心として、同じ半径の円をかき、その交点と点Aを通る直線をひく','この直線と辺BCとの交点がHで、AHは辺BCに垂直になる'),{fig:f.svg({pad:2}),afig:g.svg({pad:2}),draw:1})}
  const r=C.x*0.65;const zs=circX(B,r,C,r);const top=zs.sort((p,q)=>p.y-q.y)[0],bot=zs.sort((p,q)=>q.y-p.y)[0];for(const z of [top,bot]){arcAround(g,B,r,z,12);arcAround(g,C,r,z,12)}
  const M=V(C.x/2,0);g.seg(top,bot,{w:0.25,col:'#555'});g.dot(M);g.text(vadd(M,V(2.2,3.8)),'M',{size:3.2});g.seg(A,M,{w:0.45});
  if(Math.abs(M.x-A.x)<10)return null;
  return P('右の図の△ABCで、頂点Aを通り、△ABCの面積を2等分する直線を作図しなさい。','右の図',eqLines('辺BCの中点をMとすると、△ABM と △ACM は底辺 BM = CM、高さが等しいので、面積が等しい','辺BCの垂直二等分線を作図して、辺BCとの交点（中点）をMとする','2点A、Mを通る直線をひく'),{fig:f.svg({pad:2}),afig:g.svg({pad:2}),draw:1})})();if(p)return p}return null});
