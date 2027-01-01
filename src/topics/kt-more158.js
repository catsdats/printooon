/* --- 定期アップデート157：平均の速さから時刻を求める、得点ごとの人数の表の代表値、灯油の残りの量、大人と子どもの入館料 --- */
(function(){
/* 平均の速さから x の値を求める（発展） */
addVariants('t3_parab','use',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=pick([1,2,3,4,5]),w=pick([1,2,3]),p=R(1,6);const v=a*(2*p+w);
   return P(`斜面でボールを転がすと、転がり始めてから ${X} 秒間に転がる距離 ${Y} m は ${Y} = ${a===1?'':a}${X}${sup(2)} で表されます。転がり始めて p 秒後から (p + ${w}) 秒後までの ${w}秒間の平均の速さが秒速${v}mであるとき、p の値を求めなさい。`,
    `p = ${p}`,
    eqLines(`${X} が p から p + ${w} まで増加するとき、${Y} の増加量は　${a===1?'':a}(p + ${w})${sup(2)} − ${a===1?'':a}p${sup(2)} = ${2*a*w}p + ${a*w*w}`,`平均の速さ = (${2*a*w}p + ${a*w*w}) ÷ ${w} = ${2*a}p + ${a*w}`,`${2*a}p + ${a*w} = ${v}　より　${2*a}p = ${v-a*w}　　p = ${p}`),
    {model:{a,w,p,v},blanks:['p']})}return null});
/* 得点ごとの人数の表から最頻値・中央値（基礎） */
addVariants('t1_data','rep',
 d=>{if(d!==0)return null;
  for(let t=0;t<500;t++){const mxp=pick([5,10]);const pts=mxp===5?[0,1,2,3,4,5]:[4,5,6,7,8,9,10];const c=pts.map(()=>R(0,6));const N=sum(c);if(N<12||N>25)continue;const M=Math.max(...c);if(c.filter(v=>v===M).length>1)continue;
   const all=[];pts.forEach((p,i)=>{for(let k=0;k<c[i];k++)all.push(p)});const md=N%2?all[(N-1)/2]:(all[N/2-1]+all[N/2])/2;
   const mode=pts[c.indexOf(M)];const mdS=Number.isInteger(md)?String(md):dec(md,1);
   const tb=`<table class="kt-table"><tr><th>得点（点）</th>${pts.map(p=>`<th>${p}</th>`).join('')}<th>計</th></tr><tr><td>人数（人）</td>${c.map(v=>`<td>${v}</td>`).join('')}<td>${N}</td></tr></table>`;
   const posM=N%2?`小さい方から ${(N+1)/2} 番目の値なので ${md}点`:`小さい方から ${N/2} 番目と ${N/2+1} 番目の値の平均なので (${all[N/2-1]} + ${all[N/2]}) ÷ 2 = ${mdS}（点）`;
   return P(`次の表は、あるクラスの生徒${N}人が${mxp}点満点の小テストを受けたときの得点と人数をまとめたものです。<br>${tb}(1) 最頻値を求めなさい。<br>(2) 中央値を求めなさい。`,
    `(1) ${mode}点　(2) ${mdS}点`,
    eqLines(`(1) 人数がいちばん多い得点は ${mode}点（${M}人）`,...(()=>{const t2=N%2?(N+1)/2:N/2+1;const cl=[];let ac=0;for(let i=0;i<pts.length;i++){if(!c[i])continue;ac+=c[i];cl.push(`${pts[i]}\u2060点までに ${ac}\u2060人`);if(ac>=t2)break}
     const v1=all[N%2?(N-1)/2:N/2-1],v2=all[N%2?(N-1)/2:N/2];
     return [`(2) ${N}人なので、中央値は小さい方から ${N%2?(N+1)/2+' 番目の値':N/2+' 番目と '+(N/2+1)+' 番目の値の平均'}`,`人数を小さい方からたしていくと　${cl.join('、')}`,N%2?`よって、${(N+1)/2} 番目は ${v1}点`:v1===v2?`${N/2} 番目と ${N/2+1} 番目はどちらも ${v1}点なので、中央値は ${mdS}点`:`${N/2} 番目は ${v1}点、${N/2+1} 番目は ${v2}点なので (${v1} + ${v2}) ÷ 2 = ${mdS}（点）`]})()),
    {model:{pts,c,N,md,mode},blanks:['(1)','(2)']})}return null});
/* 灯油の残りの量（基礎） */
addVariants('t2_linf','use',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const V=pick([18,20,24,30]);const r=pick([0.4,0.5,0.6,0.8,1.2,1.5]);const T=V/r;if(!Number.isInteger(T))continue;const h=R(2,Math.floor(T/2));const left=Math.round((V-r*h)*10)/10;const L2=pick([2,3,4,6]);const h2=(V-L2)/r;if(!Number.isInteger(h2)||h2===h)continue;
   return P(`ストーブのタンクに灯油が ${V}L 入っています。このストーブは、1時間に ${dec(r,1)}L ずつ灯油を使います。ストーブをつけてから ${X} 時間後のタンクの灯油の量を ${Y} L とします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) ${h}時間後の灯油の量を求めなさい。<br>(3) 灯油の量が ${L2}L になるのは、ストーブをつけてから何時間後ですか。`,
    `(1) ${Y} = −${dec(r,1)}${X} + ${V}　(2) ${(Number.isInteger(left)?String(left):dec(left,1))}L　(3) ${h2}時間後`,
    eqLines(`(1) 1時間に ${dec(r,1)}L ずつ減るので　${Y} = −${dec(r,1)}${X} + ${V}`,`(2) ${X} = ${h} を代入して　${Y} = −${dec(r,1)} × ${h} + ${V} = ${(Number.isInteger(left)?String(left):dec(left,1))}`,`(3) ${Y} = ${L2} を代入して　${L2} = −${dec(r,1)}${X} + ${V}　　${dec(r,1)}${X} = ${V-L2}　　${X} = ${h2}`),
    {model:{V,r,h,left,L2,h2},blanks:['(1)','(2)','(3)']})}return null});
/* 大人と子どもの入館料（基礎） */
addVariants('t1_eqword','cost',
 d=>{if(d!==0)return null;
  for(let t=0;t<300;t++){const x=100*R(4,15);const [rel,f,txt]=pick([[0.5,y=>y/2,'大人の半額'],[null,y=>y-200,'大人より200円安い'],[null,y=>y-300,'大人より300円安い']]);const ch=f(x);if(ch<=0||!Number.isInteger(ch))continue;const a=R(1,3),b=R(2,4);const S=a*x+b*ch;
   const eqL=rel?`${a===1?'':a}${X} + ${b} × ${fr(1,2)}${X} = ${S}`:`${a===1?'':a}${X} + ${b}(${X} − ${x-ch}) = ${S}`;
   const st=rel?`${a===1?'':a}${X} + ${b===2?'':fr(b,2)}${X} = ${S}　　${fr(2*a+b,2)}${X} = ${S}`:`${a+b}${X} − ${b*(x-ch)} = ${S}　　${a+b}${X} = ${S+b*(x-ch)}`;
   return P(`ある美術館の入館料は、子どもは${txt}です。大人${a}人と子ども${b}人で入館したところ、入館料の合計は ${S.toLocaleString('ja-JP')}円でした。大人1人の入館料を求めなさい。`,
    `${x}円`,
    eqLines(`大人1人の入館料を ${X} 円とすると、子ども1人の入館料は ${rel?`${fr(1,2)}${X}`:`(${X} − ${x-ch})`} 円なので`,eqL,st,`${X} = ${x}`),
    {model:{x,ch,a,b,S},blanks:['答え']})}return null});
/* 円柱の表面積から高さを求める（発展） */
addVariants('t1_solid','surface',
 d=>{if(d!==2)return null;
  const r=R(2,6),h=R(2,10);const S=2*r*r+2*r*h;
  return P(`底面の半径が ${r}cm の円柱があり、その表面積は ${S}π cm${sup(2)} です。この円柱の高さを求めなさい。ただし、円周率は π とします。`,
   `${h}cm`,
   eqLines(`高さを ${X} cm とすると、底面積は π × ${r}${sup(2)} = ${r*r}π（cm${sup(2)}）、側面積は 2π × ${r} × ${X} = ${2*r}π${X}（cm${sup(2)}）`,`表面積 = 底面積 × 2 + 側面積 なので　${r*r}π × 2 + ${2*r}π${X} = ${S}π`,`両辺を π でわって　${2*r*r} + ${2*r}${X} = ${S}`,`${2*r}${X} = ${S} − ${2*r*r} = ${S-2*r*r}`,`${X} = ${S-2*r*r} × ${fr(1,2*r)} = ${h}`),
   {model:{r,h,S},blanks:['答え']})});
})();
