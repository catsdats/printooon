/* --- 定期アップデート134：中点を結んだ四角形の形、斜辺への垂線の長さ、正四角すいの辺の位置関係、データを度数分布表に整理する、マッチ棒の本数と一次関数 --- */
(function(){
/* 四角形の各辺の中点を結んだ四角形の形（発展） */
addVariants('t3_sim','mid',
 d=>{if(d!==2)return null;
  const pool=[['四角形PQRSがひし形になるのは、対角線AC、BDがどんな関係のときですか。','AC = BD'],['四角形PQRSが長方形になるのは、対角線AC、BDがどんな関係のときですか。','AC ⊥ BD'],['四角形PQRSが正方形になるのは、対角線AC、BDがどんな関係のときですか。','AC = BD かつ AC ⊥ BD'],
   ['四角形ABCDが長方形のとき、四角形PQRSはどんな四角形になりますか。','ひし形'],['四角形ABCDがひし形のとき、四角形PQRSはどんな四角形になりますか。','長方形'],['四角形ABCDが正方形のとき、四角形PQRSはどんな四角形になりますか。','正方形']];
  const it=shuffle(pool.slice()).slice(0,3);
  return P(`四角形ABCDの辺AB、BC、CD、DAの中点を、それぞれP、Q、R、Sとすると、四角形PQRSは平行四辺形になります。`+it.map((w,i)=>`<br>(${i+1}) ${w[0]}`).join(''),it.map((w,i)=>`(${i+1}) ${w[1]}`).join('　'),
   eqLines(`中点連結定理より　PQ ∥ AC、PQ = ${fr(1,2)}AC、SR ∥ AC、SR = ${fr(1,2)}AC`,`同じように　QR ∥ BD、QR = ${fr(1,2)}BD、PS ∥ BD、PS = ${fr(1,2)}BD`,`となり合う2辺 PQ と QR が等しい ⇔ AC = BD　→　ひし形`,`となり合う2辺 PQ と QR が垂直 ⇔ AC ⊥ BD　→　長方形`,`長方形とひし形の対角線は、それぞれ「長さが等しい」「垂直に交わる」、正方形の対角線はその両方`),{blanks:it.map((_,i)=>`(${i+1})`)})});
/* 直角三角形の斜辺にひいた垂線の長さ（標準） */
addVariants('t3_pyth','side',
 d=>{if(d!==1)return null;
  const [p,q,r]=pick([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15],[7,24,25],[12,16,20]]);const sw=R(0,1),a=sw?q:p,b=sw?p:q;
  return P(`∠C = 90° の直角三角形ABCで、AC = ${a}cm、BC = ${b}cm です。頂点Cから辺ABに垂線CHをひきます。<br>(1) 辺ABの長さを求めなさい。<br>(2) 線分CHの長さを求めなさい。`,`(1) ${r}cm　(2) ${fr(a*b,r)}cm`,
   eqLines(`(1) 三平方の定理より　AB${sup(2)} = ${a}${sup(2)} + ${b}${sup(2)} = ${r*r}　AB ＞ 0 より　AB = ${r}（cm）`,`(2) △ABCの面積を2通りに表す`,`${fr(1,2)} × ${a} × ${b} = ${fr(1,2)} × ${r} × CH`,`${r}CH = ${a*b}　CH = ${a*b} × ${fr(1,r)} = ${fr(a*b,r)}（cm）`),{model:{a,b,r},blanks:['(1)','(2)']})});
/* 正四角すいの辺の位置関係（標準） */
addVariants('t1_solid','position',
 d=>{if(d!==1)return null;
  const V='ABCD',bi=R(0,3),li=R(0,3);const be=V[bi]+V[(bi+1)%4],par=V[(bi+3)%4]+V[(bi+2)%4];const sk1=['O'+V[(bi+2)%4],'O'+V[(bi+3)%4]];const le='O'+V[li];const sk2=[V[(li+1)%4]+V[(li+2)%4],V[(li+2)%4]+V[(li+3)%4]];
  const ed=a=>a.slice().sort().map(x=>'辺'+x).join('、');
  return P(`底面が正方形ABCDで、頂点がOの正四角すいO-ABCDがあります。<br>(1) 辺${be}と平行な辺を答えなさい。<br>(2) 辺${be}とねじれの位置にある辺をすべて答えなさい。<br>(3) 辺${le}とねじれの位置にある辺をすべて答えなさい。`,`(1) 辺${par}　(2) ${ed(sk1)}　(3) ${ed(sk2)}`,
   eqLines(`(1) 底面の正方形で、辺${be}と向かい合う辺${par}が平行`,`(2) 辺${be}と交わらず平行でもない辺：側面の辺のうち、${V[bi]}、${V[(bi+1)%4]} を通らない ${ed(sk1)}`,`(3) 辺${le}と交わらず平行でもない辺：底面の辺のうち、${V[li]} を通らない ${ed(sk2)}`,`側面の辺どうしはすべて点Oで交わる`),{model:{bi,li},blanks:['(1)','(2)','(3)']})});
/* データを度数分布表に整理する（標準） */
addVariants('t1_data','table',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const cnt=[R(1,3),R(2,5),R(3,7),R(2,6),R(1,4),R(0,2)];const N=cnt.reduce((a,b)=>a+b,0);if(N!==20)continue;const mx=Math.max(...cnt);if(cnt.filter(x=>x===mx).length>1)continue;
   const vals=[];cnt.forEach((c,i)=>{for(let k=0;k<c;k++)vals.push(5*i+R(0,4))});const v=shuffle(vals);const ci=R(1,4),gi=R(3,4);const ge=cnt.slice(gi).reduce((a,b)=>a+b,0);const mi=cnt.indexOf(mx);
   return P(`次のデータは、ある学級の生徒20人の通学時間を調べたものです。<br>${v.join('、')}（分）<br>このデータを、0分以上5分未満から始めて、階級の幅を5分とする度数分布表に整理します。<br>(1) ${5*ci}分以上${5*ci+5}分未満の階級の度数を求めなさい。<br>(2) 度数がもっとも多い階級を答えなさい。<br>(3) 通学時間が${5*gi}分以上の生徒の相対度数を求めなさい。`,`(1) ${cnt[ci]}人　(2) ${5*mi}分以上${5*mi+5}分未満　(3) ${(ge/20).toFixed(2)}`,
    eqLines(`階級ごとに数えると　${cnt.map((c,i)=>`${5*i}〜${5*i+5}分：${c}人`).join('、')}（合計20人）`,`(1) ${5*ci}分以上${5*ci+5}分未満は ${cnt[ci]}人`,`(2) もっとも多いのは ${mx}人の ${5*mi}分以上${5*mi+5}分未満`,`(3) ${5*gi}分以上は ${cnt.slice(gi).join(' + ')} = ${ge}（人）　相対度数は ${ge} × ${fr(1,20)} = ${(ge/20).toFixed(2)}`),{model:{cnt,ci,gi},blanks:['(1)','(2)','(3)']})}return null});
/* マッチ棒の本数と一次関数（標準） */
addVariants('t2_linf','use',
 d=>{if(d!==1)return null;
  const [sh,s]=pick([['正三角形',3],['正方形',4],['正五角形',5],['正六角形',6]]);const m=s-1,k=R(15,40),Nn=m*k+1,x0=R(3,8);
  return P(`同じ長さのマッチ棒を使って、${sh}を横一列に、となり合う${sh}どうしが1辺を共有するようにつなげて並べていきます。${sh}を ${X} 個つくるのに使うマッチ棒の本数を ${Y} 本とします。<br>(1) ${x0} 個つくるのに使うマッチ棒の本数を求めなさい。<br>(2) ${Y} を ${X} の式で表しなさい。<br>(3) マッチ棒を ${Nn} 本使うと、${sh}は何個できますか。`,`(1) ${m*x0+1}本　(2) ${Y} = ${m}${X} + 1　(3) ${k}個`,
   eqLines(`1個目は ${s} 本、そのあとは1個ふえるごとに ${m} 本ずつふえる`,`(1) ${s} + ${m} × (${x0} − 1) = ${m*x0+1}（本）`,`(2) ${Y} = ${s} + ${m}(${X} − 1) = ${m}${X} + 1`,`(3) ${m}${X} + 1 = ${Nn}　${m}${X} = ${Nn-1}　${X} = ${Nn-1} × ${fr(1,m)} = ${k}`),{model:{s,k,x0},blanks:['(1)','(2)','(3)']})});
})();
