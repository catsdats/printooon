/* --- 定期アップデート34：変化の割合から a を求める・ひし形の対角線と角・地図の縮尺と面積 --- */
const co=k=>k===1?'':k===-1?'−':mn(k),ya=v=>v===0?'0':co(v*v)+MI('a');
const sfr=(n,d)=>{const g=gcd(Math.abs(n),d);n/=g;d/=g;return (n<0?'−':'')+(d===1?String(Math.abs(n)):fr(Math.abs(n),d))};
addVariants('t3_parab','graph',
 d=>{if(d!==1)return null;for(let t=0;t<300;t++){const [n0,dd]=pick([[1,1],[2,1],[3,1],[1,2],[1,3],[1,4],[3,2]]);const n=pick([1,-1])*n0;const p=R(-4,3),q=R(p+1,6);if(p+q===0||(n*(p+q))%dd)continue;const r=n*(p+q)/dd;
  return P(`関数 ${Y} = ${MI('a')}${X}${sup(2)} について、${X} の値が ${mn(p)} から ${mn(q)} まで増加するときの変化の割合は ${mn(r)} です。${MI('a')} の値を求めなさい。`,`${MI('a')} = ${sfr(n,dd)}`,
   eqLines(`${X} = ${mn(p)} のとき ${Y} = ${ya(p)}、${X} = ${mn(q)} のとき ${Y} = ${ya(q)}`,`変化の割合 = (${ya(q)} − ${p===0?'0':ya(p)}) ÷ (${mn(q)} − ${p<0?'('+mn(p)+')':p}) = ${co(p+q)}${MI('a')}`,...(p+q===1?[]:[`${co(p+q)}${MI('a')} = ${Number.isInteger(r)?mn(r):sfr(n*(p+q),dd)}`]),`${MI('a')} = ${p+q===1?'':(Number.isInteger(r)?pn(r):sfr(n*(p+q),dd))+' × '+(p+q<0?'('+fr(1,p+q)+')':fr(1,p+q))+' = '}${sfr(n,dd)}`))}return null});
addVariants('t2_quad','special',
 d=>{if(d!==1)return null;let b;do{b=2*R(20,70)}while(b===90);
  return P(`ひし形ABCDで、∠ABC = ${b}° です。対角線AC、BDの交点をOとするとき、次の角の大きさを求めなさい。<br>(1) ∠ABO<br>(2) ∠BAO<br>(3) ∠BCD`,`(1) ${b/2}°　(2) ${90-b/2}°　(3) ${180-b}°`,
   eqLines(`ひし形の対角線は、それぞれの頂点の角を2等分し、垂直に交わる`,`(1) ∠ABO = ${b}° ÷ 2 = ${b/2}°`,`(2) ∠AOB = 90° なので　∠BAO = 180° − 90° − ${b/2}° = ${90-b/2}°`,`(3) 平行四辺形のとなり合う角の和は180° なので　∠BCD = 180° − ${b}° = ${180-b}°`),{blanks:['(1)','(2)','(3)']})});
addVariants('t3_sim','ratio',
 d=>{if(d!==1)return null;for(let t=0;t<300;t++){const [s,L]=pick([[25000,250],[50000,500],[20000,200]]);const a=R(2,12),S=R(2,40);if((S*L*L)%10000)continue;const km=v=>String(+v.toFixed(3));const dist=a*L/1000,area=S*L*L/1e6;if(area>30)continue;
  return P(`縮尺 1 : ${s.toLocaleString('ja-JP')} の地図があります。<br>(1) 地図上で ${a}cm の道のりは、実際には何kmですか。<br>(2) 地図上で面積が ${S}cm${sup(2)} の土地は、実際には何km${sup(2)} ですか。`,`(1) ${km(dist)}km　(2) ${km(area)}km${sup(2)}`,
   eqLines(`地図と実際の土地は相似で、相似比は 1 : ${s.toLocaleString('ja-JP')}`,`(1) 地図上の1cmは実際には ${L}m なので　${a} × ${L} = ${a*L}（m）= ${km(dist)}km`,`(2) 面積の比は 1${sup(2)} : ${s.toLocaleString('ja-JP')}${sup(2)}。地図上の1cm${sup(2)}は実際には ${L} × ${L} = ${(L*L).toLocaleString('ja-JP')}（m${sup(2)}）`,`${S} × ${(L*L).toLocaleString('ja-JP')} = ${(S*L*L).toLocaleString('ja-JP')}（m${sup(2)}）= ${km(area)}km${sup(2)}`),{blanks:['(1)','(2)']})}return null});
