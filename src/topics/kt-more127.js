/* --- 定期アップデート126：出会いの問題・値段の比（連立）、所持金の比、平面が1つに決まる条件、相対度数から度数を求める、平行移動と対称移動、放物線と直線の交点の距離、弧の比と円周角 --- */
(function(){
const yen=n=>n.toLocaleString('en-US');
const pt=(x,y)=>`(${mn(x)}, ${mn(y)})`;
/* 出会いの問題（連立方程式）（標準） */
addVariants('t2_simword','speed',
 d=>{if(d!==1)return null;
  for(let t=0;t<800;t++){const x=R(5,9)*10,y=R(5,9)*10,tm=R(8,20),k=R(2,8);if(x===y)continue;const L=(x+y)*tm,r=L-x*k;if(r%(x+y))continue;const t2=r/(x+y);if(t2<=0||t2===tm)continue;
   return P(`AさんとBさんの家は ${yen(L)}m はなれています。2人が同時に自分の家を出て、相手の家に向かって進むと、${tm} 分後に出会います。また、AさんがBさんより ${k} 分早く家を出ると、Bさんが家を出てから ${t2} 分後に出会います。Aさん、Bさんの速さは、それぞれ分速何mですか。ただし、2人の速さはそれぞれ一定とします。`,`Aさん 分速${x}m、Bさん 分速${y}m`,
    eqLines(`Aさんの速さを分速 ${X} m、Bさんの速さを分速 ${Y} m とする`,`同時に出たとき、2人が進んだ道のりの和は ${L}m なので　${tm}${X} + ${tm}${Y} = ${L}　…①`,`Aさんが ${k} 分早く出たとき、Aさんは ${k+t2} 分、Bさんは ${t2} 分進んで出会うので　${k+t2}${X} + ${t2}${Y} = ${L}　…②`,`①の両辺に ${fr(1,tm)} をかけて　${X} + ${Y} = ${x+y}　…③`,`② − ③ × ${t2}　より　${k}${X} = ${L-t2*(x+y)}　${X} = ${L-t2*(x+y)} × ${fr(1,k)} = ${x}`,`③に代入して　${Y} = ${x+y} − ${x} = ${y}`),{model:{x,y,tm,k,t2,L}})}return null});
/* 値段の比と代金（連立方程式）（標準） */
addVariants('t2_simword','cost',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const [a,b]=pick([[2,3],[3,4],[3,5],[4,5],[5,6],[2,5],[5,7],[4,7]]),u=R(2,8)*10,x=a*u,y=b*u,p=R(2,9),q=R(2,9);if(p===q)continue;const S=p*x+q*y;if(S>5000)continue;
   return P(`りんご1個となし1個の値段の比は ${a} : ${b} です。りんご ${p} 個となし ${q} 個を買うと、代金は ${yen(S)} 円でした。りんご1個、なし1個の値段をそれぞれ求めなさい。`,`りんご ${x}円、なし ${y}円`,
    eqLines(`りんご1個を ${X} 円、なし1個を ${Y} 円とする`,`${X} : ${Y} = ${a} : ${b} より　${b}${X} = ${a}${Y}　…①`,`${p}${X} + ${q}${Y} = ${S}　…②`,`①より　${Y} = ${fr(b,a)}${X}　これを②に代入して　${p}${X} + ${q} × ${fr(b,a)}${X} = ${S}`,`${fr(p*a+q*b,a)}${X} = ${S}　${X} = ${S} × ${fr(a,p*a+q*b)} = ${x}`,`${Y} = ${fr(b,a)} × ${x} = ${y}`),{model:{a,b,p,q,S,x,y}})}return null});
/* 所持金の比が変わる（1次方程式）（標準） */
addVariants('t1_eqword','ratio',
 d=>{if(d!==1)return null;
  for(let t=0;t<2000;t++){const [a,b]=pick([[5,3],[3,2],[4,3],[5,4],[7,4],[2,1],[3,1],[7,5]]),k=R(2,12)*100,m=R(1,9)*100,n=R(1,9)*100;const A2=a*k-m,B2=b*k+n;if(A2<=0)continue;const g=gcd(A2,B2),c=A2/g,e=B2/g;if(c>9||e>9||(c===a&&e===b))continue;
   const co=e*a-c*b;if(co===0)continue;
   return P(`AさんとBさんの持っているお金の比は ${a} : ${b} でした。Aさんが ${yen(m)} 円使い、Bさんがお小づかいを ${yen(n)} 円もらったので、2人の持っているお金の比は ${c} : ${e} になりました。はじめにAさんとBさんが持っていたお金は、それぞれ何円ですか。`,`Aさん ${yen(a*k)}円、Bさん ${yen(b*k)}円`,
    eqLines(`はじめのお金を、Aさん ${a===1?'':a}${X} 円、Bさん ${b===1?'':b}${X} 円とする`,`(${a===1?'':a}${X} − ${m}) : (${b===1?'':b}${X} + ${n}) = ${c} : ${e}`,`${e}(${a===1?'':a}${X} − ${m}) = ${c}(${b===1?'':b}${X} + ${n})`,`${e*a===1?'':e*a}${X} − ${e*m} = ${c*b===1?'':c*b}${X} + ${c*n}`,`${co===1?'':co}${X} = ${e*m+c*n}　${X} = ${e*m+c*n} × ${fr(1,co)} = ${k}`,`Aさん ${a} × ${k} = ${a*k}（円）、Bさん ${b} × ${k} = ${b*k}（円）`),{model:{a,b,c,e,m,n,k}})}return null});
/* 平面が1つに決まる条件（基礎・語句） */
addVariants('t1_solid','position',
 d=>{if(d!==0)return null;
  const T=[['一直線上にない3点','3点を通る平面は1つだけ'],['交わる2直線','2直線をふくむ平面は1つだけ'],['平行な2直線','2直線をふくむ平面は1つだけ'],['1つの直線と、その直線上にない1点','直線と点をふくむ平面は1つだけ']];
  const F=[['一直線上にある3点','その直線をふくむ平面は無数にある'],['2点','2点を通る直線をふくむ平面は無数にある'],['ねじれの位置にある2直線','同じ平面上にないので、2直線をふくむ平面はない'],['1つの直線','その直線をふくむ平面は無数にある']];
  const it=shuffle([...shuffle(T).slice(0,R(2,3)),...shuffle(F).slice(0,2)]);const ok=it.map((v,i)=>T.includes(v)?KANA[i]:null).filter(Boolean);
  return P(`次のア〜${KANA[it.length-1]}のうち、それをふくむ平面がただ1つに決まるものをすべて選び、記号で答えなさい。`+it.map((v,i)=>`<br>${KANA[i]}　${v[0]}`).join(''),ok.join('、'),eqLines(...it.map((v,i)=>`${KANA[i]}　${v[0]}：${v[1]}${T.includes(v)?'（決まる）':'（決まらない）'}`)),{model:{ok,items:it.map(v=>[v[0],T.includes(v)])}})});
/* 相対度数から度数の合計・度数を求める（標準） */
addVariants('t1_data','relfreq',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const N=pick([20,25,50,100]),f1=R(2,Math.floor(N/3)),f2=R(2,Math.floor(N/3));if(f1===f2)continue;const r1=(f1/N).toFixed(2),r2=(f2/N).toFixed(2);
   const [what,u,c1,c2]=pick([['ハンドボール投げの記録','m','20m以上25m未満','25m以上30m未満'],['通学時間','分','10分以上15分未満','15分以上20分未満'],['1日の読書時間','分','20分以上30分未満','30分以上40分未満'],['50m走の記録','秒','7.5秒以上8.0秒未満','8.0秒以上8.5秒未満']]);
   return P(`ある学年の生徒の${what}を、度数分布表にまとめました。<br>(1) ${c1}の階級の度数は ${f1} 人で、相対度数は ${r1} でした。度数の合計は何人ですか。<br>(2) ${c2}の階級の相対度数は ${r2} でした。この階級の度数は何人ですか。`,`(1) ${N}人　(2) ${f2}人`,
    eqLines(`相対度数 = その階級の度数 ÷ 度数の合計`,`(1) 度数の合計 = その階級の度数 ÷ 相対度数 = ${f1} ÷ ${r1} = ${N}（人）`,`(2) その階級の度数 = 度数の合計 × 相対度数 = ${N} × ${r2} = ${f2}（人）`),{model:{N,f1,f2},blanks:['(1)','(2)']})}return null});
/* 平行移動と対称移動を続けて行う（発展） */
addVariants('t1_propg','coord',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=R(-6,6),b=R(-6,6),p=R(-6,6),q=R(-6,6);if(!a||!b||!p||!q)continue;const bx=a+p,by=b+q;if(!bx||!by||Math.abs(bx)>9||Math.abs(by)>9)continue;
   const dir=(v,h)=>v>0?`${h?'右':'上'}へ ${v}`:`${h?'左':'下'}へ ${-v}`;
   return P(`点A${pt(a,b)} を、${dir(p,1)}、${dir(q,0)} だけ移動した点をBとします。<br>(1) 点Bの座標を答えなさい。<br>(2) 点Bと原点について対称な点Cの座標を答えなさい。<br>(3) 点Cと x 軸について対称な点Dの座標を答えなさい。`,`(1) ${pt(bx,by)}　(2) ${pt(-bx,-by)}　(3) ${pt(-bx,by)}`,
    eqLines(`(1) x 座標は ${mn(a)} ${p>0?'+':'−'} ${Math.abs(p)} = ${mn(bx)}、y 座標は ${mn(b)} ${q>0?'+':'−'} ${Math.abs(q)} = ${mn(by)}　→　B${pt(bx,by)}`,`(2) 原点について対称な点は、x 座標も y 座標も符号が変わる　→　C${pt(-bx,-by)}`,`(3) x 軸について対称な点は、y 座標の符号だけが変わる　→　D${pt(-bx,by)}`),{model:{a,b,p,q},blanks:['(1)','(2)','(3)']})}return null});
/* 放物線と x 軸に平行な直線の交点の距離から a を求める（標準） */
addVariants('t3_parab','cross',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const [n,dn]=pick([[1,2],[1,1],[2,1],[1,3],[1,4],[3,1],[3,2]]),s=R(1,6);const cn=n*s*s;if(cn%dn)continue;const c=cn/dn;if(c<2||c>40)continue;
   return P(`関数 ${Y} = ${MI('a')}${X}${sup(2)}（${MI('a')} ＞ 0）のグラフと直線 ${Y} = ${c} の交点を A、B とします。座標の1目もりを1cmとすると、線分ABの長さは ${2*s}cm でした。${MI('a')} の値を求めなさい。`,`${MI('a')} = ${fr(n,dn)}`,
    eqLines(`${Y} = ${MI('a')}${X}${sup(2)} のグラフは ${Y} 軸について対称なので、A、B の ${X} 座標は ${mn(-s)} と ${s}`,`点B（${s}, ${c}）はグラフ上にあるので　${c} = ${MI('a')} × ${s}${sup(2)}`,(s*s===1?`${MI('a')} = ${c}`:`${s*s}${MI('a')} = ${c}　${MI('a')} = ${c} × ${fr(1,s*s)} = ${fr(n,dn)}`)),{model:{n,dn,s,c}})}return null});
/* 弧の長さの比から三角形の角を求める（標準） */
addVariants('t3_circ','arc',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const p=R(1,7),q=R(1,7),r=R(1,7);const S=p+q+r;if(180%S||new Set([p,q,r]).size<2)continue;const u=180/S,C=p*u,A=q*u,B=r*u;
   return P(`円周上に3点A、B、Cがあり、弧AB : 弧BC : 弧CA = ${p} : ${q} : ${r} です（弧は点Cをふくまない弧AB、点Aをふくまない弧BC、点Bをふくまない弧CA）。△ABCの3つの角 ∠A、∠B、∠C の大きさを、それぞれ求めなさい。`,`∠A = ${A}°、∠B = ${B}°、∠C = ${C}°`,
    eqLines(`1つの円で、円周角の大きさは弧の長さに比例する`,`∠A、∠B、∠C は、それぞれ弧BC、弧CA、弧AB に対する円周角で、3つの和は 180°`,`∠C : ∠A : ∠B = 弧AB : 弧BC : 弧CA = ${p} : ${q} : ${r}`,`∠A = 180° × ${fr(q,S)} = ${A}°、∠B = 180° × ${fr(r,S)} = ${B}°、∠C = 180° × ${fr(p,S)} = ${C}°`),{model:{p,q,r,A,B,C}})}return null});
})();
