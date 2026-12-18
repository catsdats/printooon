/* --- 定期アップデート128：2直線の交点から式を決める、内角と外角の差、立方体をしずめた水面、円柱の側面積と表面積、中心角と二等辺三角形、平行四辺形の周、カレンダーの数、さいころの目の和・積の性質 --- */
(function(){
const pt=(x,y)=>`(${mn(x)}, ${mn(y)})`;
const kan=n=>{const D='〇一二三四五六七八九';const t=Math.floor(n/10),o=n%10;return (t?(t>1?D[t]:'')+'十':'')+(o?D[o]:'')};
const cfp=p=>p===1?'':p===-1?'−':mn(p);
/* 2直線の交点から a、b を求める（標準） */
addVariants('t2_linf','readgraph',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const p=R(-4,4),a=R(-4,4),c=R(-4,4),k=R(-6,6);if(!p||!a||!c||a===c||!k)continue;const q=a*p+k,b=q-c*p;if(!b||Math.abs(q)>15||Math.abs(b)>15)continue;
   return P(`2つの直線 ${Y} = ${MI('a')}${X} ${k>0?'+ '+k:'− '+(-k)} と ${Y} = ${cf(c)}${X} + ${MI('b')} は、点 ${pt(p,q)} で交わっています。${MI('a')}、${MI('b')} の値を求めなさい。`,`${MI('a')} = ${mn(a)}、${MI('b')} = ${mn(b)}`,
    eqLines(`点 ${pt(p,q)} は2つの直線の両方の上にある`,`${Y} = ${MI('a')}${X} ${k>0?'+ '+k:'− '+(-k)} に代入して　${mn(q)} = ${cfp(p)}${MI('a')} ${k>0?'+ '+k:'− '+(-k)}　${cfp(p)}${MI('a')} = ${mn(q-k)}　${MI('a')} = ${mn(q-k)} × ${p<0?'('+fr(1,p)+')':fr(1,p)} = ${mn(a)}`,`${Y} = ${cf(c)}${X} + ${MI('b')} に代入して　${mn(q)} = ${mn(c)} × ${pn(p)} + ${MI('b')}　${MI('b')} = ${mn(q)} − ${pn(c*p)} = ${mn(b)}`),{model:{p,q,a,b,c,k}})}return null});
/* 内角と外角の差から正多角形を求める（標準） */
addVariants('t2_angle','polygon',
 d=>{if(d!==1)return null;
  const n=pick([5,6,8,9,10,12,15,18,20,24,30,36]),ex=360/n,inn=180-ex,df=inn-ex;
  if(df<=0)return null;
  return P(`正多角形で、1つの内角の大きさは、1つの外角の大きさより ${df}° 大きいです。この正多角形は正何角形ですか。`,`正${kan(n)}角形`,
   eqLines(`1つの外角を ${X}° とすると、1つの内角は (${X} + ${df})°`,`内角と外角の和は 180° なので　${X} + (${X} + ${df}) = 180　2${X} = ${180-df}　${X} = ${ex}`,`外角の和は 360° なので　360 × ${fr(1,ex)} = ${n}`,`よって 正${n}角形`),{model:{n,df}})});
/* 立方体をしずめたときの水面の上がり方（標準） */
addVariants('t1_solid','volume',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const a=R(8,20),b=R(8,20),c=R(3,7),h=R(c+2,15);const V=c*c*c,S=a*b;const up=V/S;if(V%S&&(V*10)%S)continue;if(h+up>20)continue;
   const ut=Number.isInteger(up)?String(up):up.toFixed(1);
   return P(`内側の縦が ${a}cm、横が ${b}cm の直方体の形をした容器に、深さ ${h}cm まで水が入っています。この中に1辺 ${c}cm の立方体の鉄のかたまりをしずめたところ、かたまりは完全に水の中にしずみ、水はこぼれませんでした。水面は何cm上がりましたか。`,`${ut}cm`,
    eqLines(`上がった分の水の体積は、しずめた立方体の体積に等しい`,`立方体の体積は　${c} × ${c} × ${c} = ${V}（cm${sup(3)}）`,`上がった高さを ${X} cm とすると　${a} × ${b} × ${X} = ${V}`,`${S}${X} = ${V}　${X} = ${V} × ${fr(1,S)} = ${ut}`),{model:{a,b,c,h}})}return null});
/* 円柱の側面積と表面積（基礎） */
addVariants('t1_solid','surface',
 d=>{if(d!==0)return null;
  const r=R(2,9),h=R(3,12);
  return P(`底面の半径が ${r}cm、高さが ${h}cm の円柱があります。（円周率はπ）<br>(1) 側面積を求めなさい。<br>(2) 表面積を求めなさい。`,`(1) ${2*r*h}π cm${sup(2)}　(2) ${2*r*h+2*r*r}π cm${sup(2)}`,
   eqLines(`(1) 展開図で、側面は縦 ${h}cm、横が底面の円周 2π × ${r} = ${2*r}π（cm）の長方形になる`,`側面積は　${h} × ${2*r}π = ${2*r*h}π（cm${sup(2)}）`,`(2) 底面積は　π × ${r}${sup(2)} = ${r*r}π（cm${sup(2)}）で、底面は2つある`,`表面積は　${2*r*h}π + ${r*r}π × 2 = ${2*r*h+2*r*r}π（cm${sup(2)}）`),{model:{r,h},blanks:['(1)','(2)']})});
/* 中心角・円周角と二等辺三角形（標準） */
addVariants('t3_circ','angle',
 d=>{if(d!==1)return null;
  const x=R(10,40),aob=180-2*x,acb=aob/2;
  return P(`円Oの周上に3点A、B、Cがあり、点Cは、直線ABについて点Oと同じ側にあります。∠OAB = ${x}° のとき、∠ACB の大きさを求めなさい。`,`${acb}°`,
   eqLines(`OA = OB（半径）なので、△OAB は二等辺三角形で　∠OBA = ∠OAB = ${x}°`,`∠AOB = 180° − ${x}° × 2 = ${aob}°`,`∠ACB は弧AB に対する円周角なので、中心角 ∠AOB の半分　∠ACB = ${aob}° × ${fr(1,2)} = ${acb}°`),{model:{x}})});
/* 平行四辺形の辺の比と周の長さ（基礎） */
addVariants('t2_quad','para',
 d=>{if(d!==0)return null;
  for(let t=0;t<100;t++){const m=R(1,5),n=R(2,7);if(m>=n||gcd(m,n)>1)continue;const k=R(2,6),L=2*(m+n)*k;
   return P(`平行四辺形ABCDで、AB : BC = ${m} : ${n}、周の長さは ${L}cm です。辺AB、BC、CD、DAの長さをそれぞれ求めなさい。`,`AB ${m*k}cm、BC ${n*k}cm、CD ${m*k}cm、DA ${n*k}cm`,
    eqLines(`平行四辺形の2組の対辺はそれぞれ等しいので　AB = CD、BC = DA`,`AB + BC は周の長さの半分で　${L} × ${fr(1,2)} = ${L/2}（cm）`,`AB = ${L/2} × ${fr(m,m+n)} = ${m*k}（cm）、BC = ${L/2} × ${fr(n,m+n)} = ${n*k}（cm）`),{model:{m,n,L}})}return null});
/* カレンダーの数（2次方程式）（標準） */
addVariants('t3_quadword','num',
 d=>{if(d!==1)return null;
  const [kind,off,how]=pick([['縦',7,'すぐ下の数'],['横',1,'すぐ右の数']]);
  for(let t=0;t<100;t++){const x=R(1,31-off);const N=x*(x+off);
   return P(`あるカレンダーで、${kind}にとなり合う2つの日付を選びます。小さい方の日付と、その${how}の積は ${N} です。小さい方の日付を求めなさい。（1週間は7日で、日付は1日から31日までとします）`,`${x}日`,
    eqLines(`小さい方の日付を ${X} とすると、${how}は ${X} + ${off}`,`${X}(${X} + ${off}) = ${N}`,`${X}${sup(2)} + ${off===1?'':off}${X} − ${N} = 0`,`(${X} − ${x})(${X} + ${x+off}) = 0　${X} = ${x}、${mn(-(x+off))}`,`${X} は正の数なので　${X} = ${x}`),{model:{x,off,N}})}return null});
/* さいころの目の和・積の性質（標準） */
addVariants('t2_prob','dice',
 d=>{if(d!==1)return null;
  const isP=n=>n>1&&[...Array(n-2)].every((_,i)=>n%(i+2));
  const E=pick([['出た目の数の和が素数になる',(a,b)=>isP(a+b)],['出た目の数の積が奇数になる',(a,b)=>(a*b)%2===1],['出た目の数の積が平方数（1、4、9、…のように整数の2乗）になる',(a,b)=>Number.isInteger(Math.sqrt(a*b))],['出た目の数の和が4の倍数になる',(a,b)=>(a+b)%4===0],['出た目の数の積が12の約数になる',(a,b)=>12%(a*b)===0]]);
  const [txt,f]=E;const ok=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(f(a,b))ok.push(`(${a}, ${b})`);const y=ok.length;
  return P(`大小2つのさいころを同時に投げるとき、${txt}確率を求めなさい。`,fr(y,36),
   eqLines(`目の出方は全部で　6 × 6 = 36（通り）`,`（大, 小）で表すと、あてはまるのは　${ok.join('、')}　の ${y} 通り`,`求める確率は　${y}/36${gcd(y,36)>1?' = '+fr(y,36):''}`),{model:{txt,y}})});
})();
