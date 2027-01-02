/* --- 定期アップデート80：多角形の対角線の本数・円錐の展開図の中心角から底面の半径・てこのつり合い --- */
addVariants('t2_angle','polygon',
 d=>{if(d!==2)return null;const n=R(5,15),D=n*(n-3)/2,w=R(0,1);
  if(w===0)return P(`(1) ${KANJ(n)}角形の1つの頂点から引ける対角線は何本ですか。<br>(2) ${KANJ(n)}角形の対角線は全部で何本ありますか。`,`(1) ${n-3}本　(2) ${D}本`,
   eqLines(`(1) 1つの頂点からは、その頂点自身と、となり合う2つの頂点を除いた頂点に対角線がひけるので　${n} − 3 = ${n-3}（本）`,`(2) ${n}個の頂点から${n-3}本ずつ引くと、1本の対角線を両はしの頂点で2回数えているので　${n} × ${n-3} ÷ 2 = ${D}（本）`),{blanks:['(1)','(2)']});
  return P(`対角線が全部で${D}本ある多角形は何角形ですか。`,`${KANJ(n)}角形`,
   eqLines(`${X}角形の対角線の本数は ${X}(${X} − 3) × ${fr(1,2)} 本なので`,`${X}(${X} − 3) × ${fr(1,2)} = ${D}`,`両辺に 2 をかけて　${X}(${X} − 3) = ${2*D}`,`${X} は4以上の整数で、差が3の2つの整数の積が${2*D}になるのは ${n} × ${n-3} なので　${X} = ${n}`))});
addVariants('t1_solid','surface',
 d=>{if(d!==2)return null;for(let t=0;t<200;t++){const l=pick([6,8,9,10,12,15,16,18,20]),th=pick([60,72,90,120,135,144,150,160,180,200,216,240]);const r=l*th/360;if(!Number.isInteger(r)||r<2)continue;
  const S=r*r+r*l;
  return P(`右の図は、ある円錐の展開図で、側面になるおうぎ形の半径は${l}cm、中心角は${th}°です。<br>(1) 底面の円の半径を求めなさい。<br>(2) この円錐の表面積を求めなさい。（円周率はπ）`,`(1) ${r}cm　(2) ${S}π cm${sup(2)}`,
   eqLines(`(1) おうぎ形の弧の長さと底面の円周は等しいので、底面の半径を ${MI('r')} cm とすると`,`2π × ${l} × ${fr(th,360)} = 2π${MI('r')}`,`両辺を 2π でわって　${MI('r')} = ${l} × ${fr(th,360)} = ${r}`,`(2) 側面積は π × ${l}${sup(2)} × ${fr(th,360)} = ${r*l}π、底面積は π × ${r}${sup(2)} = ${r*r}π`,`表面積は ${r*l}π + ${r*r}π = ${S}π（cm${sup(2)}）`),{blanks:['(1)','(2)'],fig:coneNet82(l,th,r)})}return null});
function coneNet82(l,th,r){const s=110/l;const L=l*s,rr=r*s,cx=120,cy=20+L;const a0=-90-th/2,a1=-90+th/2;const pt=a=>[cx+L*Math.cos(a*Math.PI/180),cy+L*Math.sin(a*Math.PI/180)];const [x0,y0]=pt(a0),[x1,y1]=pt(a1);
  const large=th>180?1:0;const mid=pt(-90);const ccx=mid[0],ccy=mid[1]-rr;const H=(th>180?cy+L*Math.sin((th/2-90)*Math.PI/180):cy)+20,top=ccy-rr-10;
  return `<svg viewBox="0 ${top} 240 ${H-top}" width="200"><path d="M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${L},${L} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="none" stroke="#000" stroke-width="1.2"/><circle cx="${ccx.toFixed(1)}" cy="${ccy.toFixed(1)}" r="${rr.toFixed(1)}" fill="none" stroke="#000" stroke-width="1.2"/><text x="${(cx+4)}" y="${(cy-8)}" font-size="11">${th}°</text><text x="${((cx+x1)/2+6).toFixed(1)}" y="${((cy+y1)/2).toFixed(1)}" font-size="11">${l}cm</text></svg>`}
const fx82=k=>`<span class="frac"><span class="top">${k}</span><span class="bottom"><i>x</i></span></span>`;
addVariants('t1_propg','use',
 d=>{if(d!==1)return null;for(let t=0;t<300;t++){const a=pick([10,12,15,20,24,30]),b=pick([20,30,40,50,60,80]);const k=a*b;const xs=[];for(let x=5;x<=60;x++)if(k%x===0&&x!==a)xs.push(x);if(xs.length<3)continue;const x1=pick(xs);const y1=k/x1;const xq=pick(xs.filter(x=>x!==x1));const yq=k/xq;if(yq===b)continue;
  return P(`棒の中央を支点にして、左側の支点から${a}cmの位置に${b}gのおもりをつるします。右側の支点から${X}cmの位置に${Y}gのおもりをつるすと、棒は水平につり合いました。棒がつり合うとき、（おもりの重さ）×（支点からの距離）は左右で等しくなります。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) ${X} = ${x1} のときの ${Y} の値を求めなさい。<br>(3) 右側に${yq}gのおもりをつるしてつり合わせるには、支点から何cmの位置につるせばよいですか。`,`(1) ${Y} = ${fx82(k)}　(2) ${Y} = ${y1}　(3) ${xq}cm`,
   eqLines(`(1) ${X}${Y} = ${a} × ${b} = ${k}　より　${Y} = ${fx82(k)}`,`(2) ${Y} = ${k} ÷ ${x1} = ${y1}`,`(3) ${yq}${X} = ${k}　より　${X} = ${xq}`),{blanks:['(1)','(2)','(3)']})}return null});
