/* --- 定期アップデート20：箱ひげ図の比較・弦の交わる角・回転体・円錐の表面積・外角・放物線と直線・一次関数と面積 --- */
function piV(n){return n%3?fr(n,3)+'π':cf(n/3)+'π'}
addVariants('t2_box','read',
 d=>{if(d!==1)return null;const mk=()=>{const mi=R(1,6),q1=mi+R(2,6),md=q1+R(1,5),q3=md+R(1,5),mx=q3+R(2,7);return [mi,q1,md,q3,mx]};const A=mk(),B=mk();
  const stt=[['中央値',v=>v[2]],['範囲',v=>v[4]-v[0]],['四分位範囲',v=>v[3]-v[1]],['最大値',v=>v[4]],['第1四分位数',v=>v[1]]];
  const ch=shuffle(stt).slice(0,3);if(ch.some(s=>s[1](A)===s[1](B)))return null;let items;for(let tt=0;tt<30;tt++){items=ch.map(s=>{const g=R(0,1)?'1組':'2組';const tr=g==='1組'?s[1](A)>s[1](B):s[1](B)>s[1](A);return [`${s[0]}は${g}の方が大きい。`,tr?'○':'×',`${s[0]}：1組 ${s[1](A)}点、2組 ${s[1](B)}点`]});if(items.some(t=>t[1]==='○')&&items.some(t=>t[1]==='×'))break}
  const rows=[['1組',...A],['2組',...B]];
  return P('右の表は、1組と2組の小テストの得点を、箱ひげ図に表すための5つの値にまとめたものです。次の(1)〜(3)が正しければ○、正しくなければ×を書きなさい。'+items.map((t,i)=>`<br>(${i+1}) ${t[0]}`).join(''),items.map((t,i)=>`(${i+1}) ${t[1]}`).join('　'),
   eqLines('範囲 = 最大値 − 最小値、四分位範囲 = 第3四分位数 − 第1四分位数',...items.map((t,i)=>`(${i+1}) ${t[2]}`)),{fig:freqTable(rows,['','最小値','第1四分位数','中央値','第3四分位数','最大値']),blanks:items.map((_,i)=>`(${i+1})`)})});
addVariants('t3_circ','arc',
 d=>{if(d!==2)return null;const n=pick([8,9,10,12]);const L='ABCDEFGHIJKL'.slice(0,n);const ix=shuffle(range(0,n-1)).slice(0,4).sort((a,b)=>a-b);const [i,j,k,l]=ix;const s=(j-i)+(l-k);if((180*s)%n)return null;const ang=180*s/n;if(ang>=180||ang<=0)return null;
  const a1=180*(j-i)/n,a2=180*(l-k)/n;if(!Number.isInteger(a1)||!Number.isInteger(a2))return null;
  return P(`円周を${n}等分する点を、順に ${[...L].join('、')} とします。線分${L[i]}${L[k]}と線分${L[j]}${L[l]}の交点をPとするとき、∠${L[i]}P${L[j]} の大きさを求めなさい。`,`${ang}°`,
   eqLines(`${n}等分した弧1つ分に対する中心角は 360° × ${fr(1,n)} = ${360/n}°、円周角はその半分で ${360/n}° × ${fr(1,2)} = ${fr(180,n)}°`,`∠${L[l]}${L[j]}${L[k]} は弧${L[k]}${L[l]}（弧${l-k}つ分）に対する円周角なので ${l-k===1?'':fr(180,n)+'° × '+(l-k)+' = '}${a2}°`,`∠${L[i]}${L[k]}${L[j]} は弧${L[i]}${L[j]}（弧${j-i}つ分）に対する円周角なので ${j-i===1?'':fr(180,n)+'° × '+(j-i)+' = '}${a1}°`,`∠${L[i]}P${L[j]} は △P${L[j]}${L[k]} の外角なので ${a2}° + ${a1}° = ${ang}°`))});
addVariants('t1_solid','rotate',
 d=>{if(d!==0)return null;for(let _t=0;_t<300;_t++){const _r=(()=>{const a=R(3,9),b=R(2,8);if((b*b*a)%3)return null;
  return P(`∠C = 90°、AC = ${a}cm、BC = ${b}cm の直角三角形ABCを、辺ACを軸として1回転させてできる立体の体積を求めなさい。（円周率はπ）`,`${piV(b*b*a)}cm${sup(3)}`,
   eqLines(`できる立体は、底面の半径が ${b} cm、高さが ${a} cm の円錐`,`${fr(1,3)} × π × ${b}${sup(2)} × ${a} = ${piV(b*b*a)}（cm${sup(3)}）`))})();if(_r)return _r}return null},
 d=>{if(d!==2)return null;const a=R(2,9),b=R(2,9);if(a===b)return null;const g=gcd(a,b);
  return P(`∠C = 90°、AC = ${a}cm、BC = ${b}cm の直角三角形ABCがあります。この三角形を、辺ACを軸として1回転させてできる立体の体積をV、辺BCを軸として1回転させてできる立体の体積をWとします。<br>(1) V、Wをそれぞれ求めなさい。（円周率はπ）<br>(2) V : W を最も簡単な整数の比で表しなさい。`,`(1) V = ${piV(b*b*a)}cm${sup(3)}、W = ${piV(a*a*b)}cm${sup(3)}　(2) ${b/g} : ${a/g}`,
   eqLines(`(1) V は底面の半径 ${b} cm、高さ ${a} cm の円錐：${fr(1,3)} × π × ${b}${sup(2)} × ${a} = ${piV(b*b*a)}（cm${sup(3)}）`,`W は底面の半径 ${a} cm、高さ ${b} cm の円錐：${fr(1,3)} × π × ${a}${sup(2)} × ${b} = ${piV(a*a*b)}（cm${sup(3)}）`,`(2) V : W = ${b*b*a} : ${a*a*b} = ${b} : ${a}${g>1?` = ${b/g} : ${a/g}`:''}`),{blanks:['(1)','(2)']})});
addVariants('t1_solid','surface',
 d=>{if(d!==1)return null;const l=pick([5,6,8,9,10,12,15,18,20]);const r=R(2,l-1);const c=360*r/l;if(!Number.isInteger(c))return null;
  return P(`底面の半径が${r}cm、母線の長さが${l}cmの円錐があります。<br>(1) 展開図で、側面になるおうぎ形の中心角を求めなさい。<br>(2) この円錐の表面積を求めなさい。（円周率はπ）`,`(1) ${c}°　(2) ${r*r+r*l}π cm${sup(2)}`,
   eqLines(`(1) おうぎ形の弧の長さは底面の円周と等しいので、中心角は 360° × <span class="frac"><span class="top">底面の半径</span><span class="bottom">母線の長さ</span></span>`,`360° × ${fr(r,l)} = ${c}°`,`(2) 側面積は π × ${l}${sup(2)} × ${fr(c,360)} = ${r*l}π、底面積は π × ${r}${sup(2)} = ${r*r}π`,`表面積は ${r*l}π + ${r*r}π = ${r*r+r*l}π（cm${sup(2)}）`),{blanks:['(1)','(2)']})});
addVariants('t2_angle','triangle',
 d=>{if(d!==0)return null;const a=R(25,85),b=R(25,85);if(a+b>=170)return null;const rev=R(0,1)===1;
  if(!rev)return P(`△ABCで、∠A = ${a}°、∠B = ${b}° です。頂点Cにおける外角の大きさを求めなさい。`,`${a+b}°`,eqLines('三角形の1つの外角は、それととなり合わない2つの内角の和に等しい',`${a}° + ${b}° = ${a+b}°`));
  return P(`△ABCで、∠A = ${a}° で、頂点Cにおける外角の大きさが ${a+b}° です。∠B の大きさを求めなさい。`,`${b}°`,eqLines('三角形の1つの外角は、それととなり合わない2つの内角の和に等しい',`∠B = ${a+b}° − ${a}° = ${b}°`))});
addVariants('t3_parab','cross',
 d=>{if(d!==2)return null;for(let _t=0;_t<300;_t++){const _r=(()=>{const A0=pick([[1,1],[1,2],[1,4],[2,1],[1,3]]);const [an,ad]=A0;const p=-R(1,6),q=R(1,6);if(p+q===0)return null;const y=x=>an*x*x/ad;if(!Number.isInteger(y(p))||!Number.isInteger(y(q))||(an*p*q)%ad)return null;
  const yA=y(p),yB=y(q);const m=an*(p+q)/ad,b=-an*p*q/ad;if(!Number.isInteger(m))return null;const S=b*(q-p)/2;if(!Number.isInteger(S*2))return null;const Mx2=p+q,My2=yA+yB;
  return P(`関数 ${yeq(A0)} のグラフ上に2点A、Bがあり、点Aの ${X} 座標は ${mn(p)}、点Bの ${X} 座標は ${q} です。原点をOとし、座標の1目もりを1cmとします。<br>(1) 直線ABの式を求めなさい。<br>(2) △OABの面積を求めなさい。<br>(3) 原点Oを通り、△OABの面積を2等分する直線の式を求めなさい。`,`(1) ${Y} = ${lin([m,1],b)}　(2) ${nice(S)}cm${sup(2)}　(3) ${Y} = ${lin([My2,Mx2],0)}`,
   eqLines(`(1) A(${mn(p)}, ${yA})、B(${q}, ${yB})。傾きは (${yB} − ${yA}) ÷ (${q} − ${pn(p)}) = ${mn(m)}`,`${Y} = ${lin([m,1],0)} + ${MI('b')} に B を代入して`,`${yB} = ${mn(m)} × ${q} + ${MI('b')}`,`${MI('b')} = ${yB} − ${pn(m*q)} = ${b}`,`${Y} = ${lin([m,1],b)}`,`(2) 直線ABとy軸の交点は (0, ${b})。△OAB = ${fr(1,2)} × ${b} × ${-p} + ${fr(1,2)} × ${b} × ${q} = ${nice(S)}（cm${sup(2)}）`,`(3) 原点と、線分ABの中点を通る直線が面積を2等分する`,`ABの中点は (${fr(Mx2,2)}, ${fr(My2,2)}) なので、傾きは ${fr(My2,2)} ÷ ${Mx2<0?'(':''}${fr(Mx2,2)}${Mx2<0?')':''}${Math.abs(Mx2)===2?'':` = ${fr(My2,2)} × ${Mx2<0?'(':''}${fr(2,Mx2)}${Mx2<0?')':''}`} = ${fr(My2,Mx2)}`,`${Y} = ${lin([My2,Mx2],0)}`),{blanks:['(1)','(2)','(3)']})})();if(_r)return _r}return null});
addVariants('t3_parab','use',
 d=>{if(d!==2)return null;const a=pick([1,2,3]),k=R(4,8),v=a*k;const t1=R(1,k-2),t2=R(t1+1,k);
  return P(`斜面でボールを転がすと、転がり始めてから ${X} 秒間に転がる距離 ${Y} m は ${Y} = ${a===1?'':a}${X}${sup(2)} で表されます。ボールが転がり始めると同時に、ボールの横を自転車が秒速${v}mで同じ向きに通過し、そのまま同じ速さで進みました。<br>(1) ボールが自転車に追いつくのは、転がり始めてから何秒後ですか。<br>(2) 転がり始めて${t1}秒後から${t2}秒後までの、ボールの平均の速さを求めなさい。`,`(1) ${k}秒後　(2) 秒速${a*(t1+t2)}m`,
   eqLines(`(1) 自転車は ${Y} = ${v}${X}。${a===1?'':a}${X}${sup(2)} = ${v}${X} より ${cf(a)}${X}(${X} − ${k}) = 0`,`${X} ＞ 0 より　${X} = ${k}`,`(2) ${t1}秒後は ${a*t1*t1} m、${t2}秒後は ${a*t2*t2} m`,`平均の速さは (${a*t2*t2} − ${a*t1*t1}) ÷ (${t2} − ${t1}) = ${t2-t1===1?'':a*(t2*t2-t1*t1)+' ÷ '+(t2-t1)+' = '}${a*(t1+t2)}（m/秒）`),{blanks:['(1)','(2)']})});
addVariants('t2_linf','area',
 d=>{if(d!==0)return null;const m=pick([1,2,3,-1,-2,-3,4,-4]);const xi=pick([-6,-4,-3,-2,2,3,4,6]);const b=-m*xi;if(!b||Math.abs(b)>12)return null;const S=Math.abs(b*xi)/2;
  return P(`直線 ${Y} = ${lin([m,1],b)} について、次の問いに答えなさい。座標の1目もりを1cmとします。<br>(1) この直線と ${X} 軸との交点の座標を求めなさい。<br>(2) この直線と ${Y} 軸との交点の座標を求めなさい。<br>(3) この直線と ${X} 軸、${Y} 軸で囲まれた三角形の面積を求めなさい。`,`(1) (${mn(xi)}, 0)　(2) (0, ${mn(b)})　(3) ${nice(S)}cm${sup(2)}`,
   eqLines(`(1) ${Y} = 0 を代入して 0 = ${lin([m,1],b)}`,`${m===1?'':m===-1?'−':mn(m)}${X} = ${mn(-b)}`,...(m===1?[]:[`${X} = ${Math.abs(m)===1?mn(xi):mn(-b)+' × '+(m<0?'('+fr(1,m)+')':fr(1,m))+' = '+mn(xi)}`]),`(2) ${X} = 0 を代入して ${Y} = ${mn(m)} × 0 ${b>0?'+ '+b:'− '+(-b)} = ${mn(b)}`,`(3) 底辺 ${Math.abs(xi)} cm、高さ ${Math.abs(b)} cm の三角形なので ${fr(1,2)} × ${Math.abs(xi)} × ${Math.abs(b)} = ${nice(S)}（cm${sup(2)}）`),{blanks:['(1)','(2)','(3)']})});
