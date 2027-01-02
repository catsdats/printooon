/* --- 定期アップデート138：列車のすれちがいと追いこし、2つの円の共通接線、円柱の側面積から表面積、線対称と点対称な図形、2本のばねの長さ --- */
(function(){
const piS=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?`${n===1?'':n}π`:`${fr(n,d)}π`};
/* 列車のすれちがいと追いこし（発展） */
addVariants('t2_simword','speed',
 d=>{if(d!==2)return null;
  for(let t=0;t<500;t++){const v1=R(15,30),v2=R(8,v1-4),L1=R(10,30)*10,L2=R(10,30)*10,S=L1+L2;if(S%(v1+v2)||S%(v1-v2))continue;const t1=S/(v1+v2),t2=S/(v1-v2);if(t2>90)continue;
   return P(`長さ ${L1}m の列車Aと、長さ ${L2}m の列車Bが、それぞれ一定の速さで、平行な線路を走っています。AとBが反対の向きに走ってすれちがうとき、出会ってから完全にはなれるまでに ${t1} 秒かかりました。また、同じ向きに走って、AがBに追いついてから完全に追いこすまでに ${t2} 秒かかりました。列車A、Bの速さはそれぞれ秒速何mですか。`,`A 秒速 ${v1}m、B 秒速 ${v2}m`,
    eqLines(`Aの速さを秒速 ${X} m、Bの速さを秒速 ${Y} m とする`,`すれちがうとき、2つの列車が進む道のりの和は2つの列車の長さの和 ${L1} + ${L2} = ${S}（m）`,`${t1}(${X} + ${Y}) = ${S}　より　${X} + ${Y} = ${v1+v2}　…①`,`追いこすとき、AがBより多く進む道のりが ${S}m なので　${t2}(${X} − ${Y}) = ${S}　より　${X} − ${Y} = ${v1-v2}　…②`,...simSteps(X,Y,[1,1,v1+v2],[1,-1,v1-v2],v1,v2)),{model:{v1,v2,L1,L2}})}return null});
/* 2つの円の共通接線の長さ（発展） */
addVariants('t3_pyth','plane',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const [p,q,h]=pick([[5,12,13],[3,4,5],[6,8,10],[8,15,17],[7,24,25],[9,12,15],[12,16,20]]);const sw=R(0,1),df=sw?p:q,AB=sw?q:p;const r2=R(1,6),r1=r2+df;if(r1+r2>=h)continue;
   return P(`半径 ${r1}cm の円Oと、半径 ${r2}cm の円O' があり、中心間の距離 OO' は ${h}cm です。2つの円の両方に接する直線のうち、2つの円が直線の同じ側にあるものを1本ひき、円O、円O' との接点をそれぞれA、Bとします。線分ABの長さを求めなさい。`,`${AB}cm`,
    eqLines(`接線は接点を通る半径に垂直なので　OA ⊥ AB、O'B ⊥ AB`,`点O' から線分OAに垂線O'Hをひくと、四角形ABO'H は長方形になる`,`AH = O'B = ${r2}cm、OH = ${r1} − ${r2} = ${df}（cm）、HO' = AB`,`△OHO' で三平方の定理より　HO'${sup(2)} = ${h}${sup(2)} − ${df}${sup(2)} = ${AB*AB}`,`HO' ＞ 0 より　AB = HO' = ${AB}（cm）`),{model:{r1,r2,h,AB}})}return null});
/* 円柱の側面積から半径と表面積（標準） */
addVariants('t1_solid','surface',
 d=>{if(d!==1)return null;
  const r=R(2,8),h=R(3,12),side=2*r*h;
  return P(`高さが ${h}cm の円柱があり、その側面積は ${side}π cm${sup(2)} です。（円周率はπ）<br>(1) 底面の円の半径を求めなさい。<br>(2) この円柱の表面積を求めなさい。`,`(1) ${r}cm　(2) ${side+2*r*r}πcm${sup(2)}`,
   eqLines(`(1) 側面の展開図は、縦が高さ ${h}cm、横が底面の円周の長さの長方形`,`底面の半径を ${MI('r')} cm とすると　2π${MI('r')} × ${h} = ${side}π　${2*h}π${MI('r')} = ${side}π　${MI('r')} = ${side} × ${fr(1,2*h)} = ${r}`,`(2) 底面積は　π × ${r}${sup(2)} = ${r*r}π（cm${sup(2)}）`,`表面積は　${side}π + ${r*r}π × 2 = ${side+2*r*r}π（cm${sup(2)}）`),{model:{r,h},blanks:['(1)','(2)']})});
/* 線対称な図形と点対称な図形（基本） */
const SYM=[['正三角形',1,0],['正方形',1,1],['長方形',1,1],['ひし形',1,1],['平行四辺形',0,1],['正五角形',1,0],['正六角形',1,1],['二等辺三角形',1,0],['等脚台形',1,0],['円',1,1]];
addVariants('t1_plane','move',
 d=>{if(d!==0)return null;
  let it;do{it=shuffle(SYM.slice()).slice(0,5)}while(!it.some(s=>s[1]&&!s[2])||!it.some(s=>s[2]&&!s[1])&&!it.some(s=>s[1]&&s[2]));
  const K=['ア','イ','ウ','エ','オ'];const lin=it.map((s,i)=>s[1]?K[i]:null).filter(Boolean),pnt=it.map((s,i)=>s[2]?K[i]:null).filter(Boolean);
  return P(`次のア〜オの図形について答えなさい。<br>${it.map((s,i)=>`${K[i]} ${s[0]}`).join('　')}<br>(1) 線対称な図形をすべて選びなさい。<br>(2) 点対称な図形をすべて選びなさい。`,`(1) ${lin.join('、')}　(2) ${pnt.join('、')}`,
   eqLines(`1本の直線を折り目にして折ると、ぴったり重なる図形が線対称な図形`,`1つの点を中心に 180° 回転させると、もとの図形にぴったり重なる図形が点対称な図形`,...it.map((s,i)=>`${K[i]} ${s[0]}：線対称${s[1]?'である':'でない'}、点対称${s[2]?'である':'でない'}`)),{model:{it:it.map(s=>s[0])},blanks:['(1)','(2)']})});
/* 2本のばねの長さが等しくなるとき（発展） */
addVariants('t2_linf','use',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a1=R(8,20),a2=R(8,20),k1=pick([0.2,0.25,0.3,0.4,0.5]),k2=pick([0.1,0.15,0.2,0.25,0.3]);if(a1>=a2||k1<=k2)continue;const x=(a2-a1)/(k1-k2);if(!Number.isInteger(x)||x%10||x<20||x>200)continue;const L=a1+k1*x;if(!Number.isInteger(L*10))continue;
   const f=v=>String(Math.round(v*100)/100);
   return P(`ばねAは、何もつるさないときの長さが ${a1}cm で、おもりを 1g つるすごとに ${f(k1)}cm ずつのびます。ばねBは、何もつるさないときの長さが ${a2}cm で、おもりを 1g つるすごとに ${f(k2)}cm ずつのびます。${X} g のおもりをつるしたときのばねの長さを ${Y} cm とします。<br>(1) ばねA、ばねBについて、それぞれ ${Y} を ${X} の式で表しなさい。<br>(2) 同じ重さのおもりをつるしたとき、2本のばねの長さが等しくなるのは、何gのおもりをつるしたときですか。また、そのときのばねの長さを求めなさい。`,`(1) A：${Y} = ${f(k1)}${X} + ${a1}、B：${Y} = ${f(k2)}${X} + ${a2}　(2) ${x}g、${f(L)}cm`,
    eqLines(`(1) のびはおもりの重さに比例するので、A：${Y} = ${f(k1)}${X} + ${a1}、B：${Y} = ${f(k2)}${X} + ${a2}`,`(2) ${f(k1)}${X} + ${a1} = ${f(k2)}${X} + ${a2}`,`${f(k1)}${X} − ${f(k2)}${X} = ${a2} − ${a1}`,`${f(Math.round((k1-k2)*100)/100)}${X} = ${a2-a1}`,`${X} = ${a2-a1} × ${(()=>{const d=Math.round((k1-k2)*100);return fr(100,d)})()} = ${x}`,`長さは　${f(k1)} × ${x} + ${a1} = ${f(L)}（cm）`),{model:{a1,a2,k1,k2},blanks:['(1)','(2)']})}return null});
})();
