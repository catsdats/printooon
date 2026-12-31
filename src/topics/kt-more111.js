/* --- 定期アップデート110：座標平面上の三角形の面積（長方形からひく） --- */
addVariants('t1_propg','coord',
 d=>{if(d!==2)return null;for(let t=0;t<200;t++){const L=R(-6,-2),Rr=R(2,6),Bt=R(-5,-2),Tp=R(2,5);const ya=R(Bt+1,Tp-1),xb=R(L+1,Rr-1),yc=R(Bt+1,Tp-1),xd=R(L+1,Rr-1);
   if(ya===yc||xb===xd||ya===0||yc===0||xb===0||xd===0)continue;
   const W=Rr-L,Hh=Tp-Bt;const t1=(xb-L)*(ya-Bt)/2,t2=(Rr-xb)*(yc-Bt)/2,t3=(Rr-xd)*(Tp-yc)/2,t4=(xd-L)*(Tp-ya)/2;const S=W*Hh-t1-t2-t3-t4;if(S<=0||!Number.isInteger(S))continue;
   const p=(x,y)=>`(${mn(x)}, ${mn(y)})`;const nv=v=>String(v);
   return P(`4点 A${p(L,ya)}、B${p(xb,Bt)}、C${p(Rr,yc)}、D${p(xd,Tp)} を頂点とする四角形ABCDの面積を求めなさい。座標の1目もりを1cmとします。`,`${S}cm${sup(2)}`,
    eqLines(`四角形ABCDを、x軸・y軸に平行な辺をもつ長方形で囲む`,`長方形の縦は ${mn(Tp)} − (${mn(Bt)}) = ${Hh}、横は ${mn(Rr)} − (${mn(L)}) = ${W} なので、面積は ${W} × ${Hh} = ${W*Hh}`,
     `長方形から、四すみの4つの直角三角形をひく`,`AとBをふくむ直角三角形：${xb-L} × ${ya-Bt} × ${fr(1,2)} = ${nv(t1)}`,`BとCをふくむ直角三角形：${Rr-xb} × ${yc-Bt} × ${fr(1,2)} = ${nv(t2)}`,`CとDをふくむ直角三角形：${Rr-xd} × ${Tp-yc} × ${fr(1,2)} = ${nv(t3)}`,`DとAをふくむ直角三角形：${xd-L} × ${Tp-ya} × ${fr(1,2)} = ${nv(t4)}`,
     `四角形ABCD = ${W*Hh} − ${nv(t1)} − ${nv(t2)} − ${nv(t3)} − ${nv(t4)} = ${S}（cm${sup(2)}）`))}return null});
