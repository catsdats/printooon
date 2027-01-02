/* ===== 型の追加 その7（定期アップデート 2026-12-16）：放物線と直線・相似条件・特別な直角三角形・ヒストグラム ===== */

/* --- 中3 放物線と直線：直線の式と交点Aから a と点B --- */
addVariants('t3_parab','cross',
 d=>{if(d!==1)return null;for(let _t=0;_t<300;_t++){const _r=(()=>{const a=pick([[1,1],[1,2],[2,1],[1,4]]);const st=a[1]===1?1:2;const p=-st*R(1,3),q=st*R(1,3);if(p===-q)return null;
  const m=a[0]*(p+q)/a[1],b=-a[0]*p*q/a[1];if(!Number.isInteger(m)||!Number.isInteger(b))return null;const yp=av(a,p),yq=av(a,q);if(!Number.isInteger(yp)||!Number.isInteger(yq))return null;
  const xr=[Math.min(p,-1)-1,Math.max(q,1)+1],ymax=Math.max(yp,yq);const u=Math.min(4.2,40/(ymax+2),56/(xr[1]-xr[0]));
  const f=plane(xr,[-1,Math.ceil(ymax)+1],u,{grid:false,nums:false});plot(f,x=>av(a,x),xr[0],xr[1],{w:0.5});plot(f,x=>m*x+b,xr[0],xr[1],{w:0.4});const A=f.T(V(p,yp)),B=f.T(V(q,yq));f.dot(A).dot(B);f.text(vadd(A,V(-3,-1.5)),'A',{size:3.3});f.text(vadd(B,V(3,-1.5)),'B',{size:3.3});
  const line=Y+' = '+lin(m,b);
  return P(`右の図のように、関数 ${Y} = ${MI('a')}${X}${sup(2)} のグラフと直線 ${line} が、2点A、Bで交わっています。点Aの ${X} 座標が ${mn(p)} のとき、次の問いに答えなさい。<br>(1) ${MI('a')} の値を求めなさい。<br>(2) 点Bの座標を求めなさい。`,`(1) ${MI('a')} = ${fr(a[0],a[1])}　(2) B(${mn(q)}, ${mn(yq)})`,(()=>{const at=x=>`${m===1?mn(x):m===-1?'−'+pn(x):mn(m)+' × '+pn(x)} ${b>=0?'+ '+b:'− '+(-b)}`;const tx=-(p+q),cc=p*q;
  const poly=`${X}${sup(2)}${tx===0?'':tx>0?' + '+(tx===1?'':tx)+X:' − '+(tx===-1?'':-tx)+X} ${cc>0?'+ '+cc:'− '+(-cc)} = 0`;
  const fac=`(${X} ${p<0?'+ '+(-p):'− '+p})(${X} ${q<0?'+ '+(-q):'− '+q}) = 0`;
  const one=a[0]===1&&a[1]===1;
  return eqLines(`(1) 点Aは直線上にあるので、${X} = ${mn(p)} を ${line} に代入して`,`${Y} = ${at(p)} = ${mn(yp)}`,`A(${mn(p)}, ${mn(yp)}) を ${Y} = ${MI('a')}${X}${sup(2)} に代入して`,`${mn(yp)} = ${MI('a')} × ${pn(p)}${sup(2)}`,`${p*p===1?'':p*p}${MI('a')} = ${mn(yp)}`,...(p*p===1?[]:[`${MI('a')} = ${mn(yp)} × ${fr(1,p*p)} = ${fr(a[0],a[1])}`]),
   `(2) 2つの式から ${Y} を消去して　${aStr(a)} = ${lin(m,b)}`,...(one?[]:[`両辺に ${fr(a[1],a[0])} をかけて　${X}${sup(2)} = ${lin(p+q,-p*q)}`]),poly,fac,`${X} = ${mn(p)}、${mn(q)}`,
   `点Bの ${X} 座標は ${mn(q)} なので、${line} に代入して`,`${Y} = ${at(q)} = ${mn(yq)}`)})(),{fig:f.svg(),blanks:['(1)','(2)']})})();if(_r)return _r}return null});

/* --- 中3 相似条件を答える --- */
addVariants('t3_sim','cond',
 d=>{if(d!==0)return null;const k=pick([[2,1],[3,2],[3,1],[5,2],[4,3]]);const kind=R(0,2);let q,c,why;
  if(kind===0){const T=pick([[4,5,6],[3,5,7],[4,6,7],[5,6,8],[2,3,4]]);const a=T.map(v=>v*k[1]),b=T.map(v=>v*k[0]);
   q=`△ABC：AB = ${a[0]}cm、BC = ${a[1]}cm、CA = ${a[2]}cm<br>△DEF：DE = ${b[0]}cm、EF = ${b[1]}cm、FD = ${b[2]}cm`;c='3組の辺の比がすべて等しい';why=`AB : DE = ${a[0]} : ${b[0]}、BC : EF = ${a[1]} : ${b[1]}、CA : FD = ${a[2]} : ${b[2]} で、どれも ${k[1]} : ${k[0]}`}
  else if(kind===1){const T=pick([[4,6],[3,5],[5,8],[6,7],[4,9]]);const g=R(40,110);const a=T.map(v=>v*k[1]),b=T.map(v=>v*k[0]);
   q=`△ABC：AB = ${a[0]}cm、BC = ${a[1]}cm、∠B = ${g}°<br>△DEF：DE = ${b[0]}cm、EF = ${b[1]}cm、∠E = ${g}°`;c='2組の辺の比とその間の角がそれぞれ等しい';why=`AB : DE = BC : EF = ${k[1]} : ${k[0]} で、その間の角 ∠B = ∠E = ${g}°`}
  else{const A=R(30,80),B=R(30,80);if(A+B>=150)return null;const Cc=180-A-B;
   q=`△ABC：∠A = ${A}°、∠B = ${B}°<br>△DEF：∠D = ${A}°、∠F = ${Cc}°`;c='2組の角がそれぞれ等しい';why=`△DEF で ∠E = 180° − ${A}° − ${Cc}° = ${B}°。∠A = ∠D、∠B = ∠E`}
  return P(`次の△ABCと△DEFは相似です。どの相似条件を使えばよいか答えなさい。<br>${q}`,c,eqLines(why,`よって「${c}」から △ABC ∽ △DEF`),{wide:1})});

/* --- 中3 特別な直角三角形：正方形の対角線 --- */
addVariants('t3_pyth','special',
 d=>{if(d!==0)return null;const a=R(2,10);const s=Math.min(3.4,28/a);const f=new Fig();const A=V(0,-a*s),B=V(0,0),C=V(a*s,0),D=V(a*s,-a*s);f.poly([A,B,C,D]).seg(A,C,{w:0.35});const O=vmid(A,C);[['A',A],['B',B],['C',C],['D',D]].forEach(([n,p])=>f.lab(p,n,O));f.right(B,A,C,2);f.side(B,C,a+'cm',A,3.4,{size:3});
  return P(`右の図の正方形ABCDの1辺は${a}cmです。対角線ACの長さを求めなさい。`,`${rt(2,a)}cm`,eqLines('△ABC は直角二等辺三角形なので、辺の比は 1 : 1 : √2',`AC = ${a} × √2 = ${rt(2,a)}（cm）`),{fig:f.svg()})});

/* --- 中1 ヒストグラムを読む（基礎） --- */
addVariants('t1_data','hist',
 d=>{if(d!==0)return null;const w=5,st=pick([140,145,150]);const k=6;let fq;do{fq=Array.from({length:k},(_,i)=>R(1,3)+(i>0&&i<k-1?R(1,5):0))}while(fq.filter(v=>v===Math.max(...fq)).length>1||sum(fq)>32);
  const T=sum(fq);const mi=fq.indexOf(Math.max(...fq));const j=R(0,k-1);
  return P(`右のヒストグラムは、あるクラスの生徒の身長を表したものです。<br>(1) 度数がもっとも多い階級を答えなさい。<br>(2) ${st+w*j}cm以上${st+w*(j+1)}cm未満の階級の度数を答えなさい。<br>(3) このクラスの生徒は全部で何人ですか。`,`(1) ${st+w*mi}cm以上${st+w*(mi+1)}cm未満　(2) ${fq[j]}人　(3) ${T}人`,eqLines(`(1) いちばん高い柱は ${st+w*mi}cm以上${st+w*(mi+1)}cm未満（${fq[mi]}人）`,`(2) その階級の柱の高さを読んで ${fq[j]}人`,`(3) ${fq.join(' + ')} = ${T}（人）`),{fig:histFig([st,w],fq,{unit:'(cm)'}),blanks:['(1)','(2)','(3)']})});
