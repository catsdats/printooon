/* --- 定期アップデート110：座標平面上の三角形の面積（長方形からひく） --- */
addVariants('t1_propg','coord',
 d=>{if(d!==2)return null;for(let t=0;t<200;t++){const x1=R(-5,-1),y1=R(-4,4),x2=R(1,5),y2=R(-5,-1),x3=R(-2,4),y3=R(1,5);
   const xs=[x1,x2,x3],ys=[y1,y2,y3];const L=Math.min(...xs),Rr=Math.max(...xs),Bt=Math.min(...ys),Tp=Math.max(...ys);if(L!==x1||Rr!==x2||Tp!==y3||Bt!==y2)continue;if(x3===x1||x3===x2||y1===y2||y1===y3)continue;
   const W=Rr-L,Hh=Tp-Bt;const t1=(x3-x1)*(y3-y1)/2,t2=(x2-x3)*(y3-y2)/2,t3=(x2-x1)*(y1-y2)/2;const S=W*Hh-t1-t2-t3;if(S<=0)continue;
   const p=(x,y)=>`(${mn(x)}, ${mn(y)})`;const nv=v=>Number.isInteger(v)?String(v):String(v);
   return P(`3点 A${p(x1,y1)}、B${p(x2,y2)}、C${p(x3,y3)} を頂点とする △ABC の面積を求めなさい。座標の1目もりを1cmとします。`,`${nv(S)}cm${sup(2)}`,
    eqLines(`△ABC を、x軸・y軸に平行な辺をもつ長方形で囲む`,`長方形の縦は ${mn(y3)} − (${mn(y2)}) = ${Hh}、横は ${mn(x2)} − (${mn(x1)}) = ${W} なので、面積は ${W} × ${Hh} = ${W*Hh}`,
     `長方形から、まわりの3つの直角三角形をひく`,`AとCをふくむ直角三角形：${x3-x1} × ${y3-y1} ÷ 2 = ${nv(t1)}`,`BとCをふくむ直角三角形：${x2-x3} × ${y3-y2} ÷ 2 = ${nv(t2)}`,`AとBをふくむ直角三角形：${x2-x1} × ${y1-y2} ÷ 2 = ${nv(t3)}`,
     `△ABC = ${W*Hh} − ${nv(t1)} − ${nv(t2)} − ${nv(t3)} = ${nv(S)}（cm${sup(2)}）`))}return null});
