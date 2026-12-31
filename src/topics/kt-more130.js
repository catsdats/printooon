/* --- 定期アップデート129：2直線と y 軸で囲まれた三角形、ひし形の対角線と1辺、座標の回転移動、入れかえた数との和と差、速さと時間（反比例） --- */
(function(){
const pt=(x,y)=>`(${mn(x)}, ${mn(y)})`;
const lnT=(a,b)=>`${Y} = ${cf(a)}${X}${b?(b>0?' + '+b:' − '+(-b)):''}`;
/* 2直線と y 軸で囲まれた三角形の面積（標準） */
addVariants('t2_linf','area',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const a=R(-4,4),c=R(-4,4),b=R(-8,8),e=R(-8,8);if(!a||!c||a===c||b===e)continue;const xr=(e-b)/(a-c);if(!Number.isInteger(xr)||xr===0)continue;const yr=a*xr+b;if(Math.abs(yr)>20)continue;
   const base=Math.abs(b-e),S2=base*Math.abs(xr);if(S2<8)continue;const St=S2%2?fr(S2,2):String(S2/2);
   return P(`2直線 ℓ：${lnT(a,b)}、m：${lnT(c,e)} があります。ℓ と m の交点をP、ℓ、m と ${Y} 軸との交点をそれぞれA、Bとします。座標の1目もりを1cmとします。<br>(1) 点Pの座標を求めなさい。<br>(2) △PABの面積を求めなさい。`,`(1) P${pt(xr,yr)}　(2) ${St}cm${sup(2)}`,
    eqLines(`(1) ${cf(a)}${X}${b?(b>0?' + '+b:' − '+(-b)):''} = ${cf(c)}${X}${e?(e>0?' + '+e:' − '+(-e)):''} を解くと　${cf(a-c)}${X} = ${mn(e-b)}${a-c===1?'':'　'+X+' = '+mn(xr)}`,`${Y} = ${mn(a)} × ${pn(xr)}${b?(b>0?' + '+b:' − '+(-b)):''} = ${mn(yr)}　より　P${pt(xr,yr)}`,`(2) A(0, ${mn(b)})、B(0, ${mn(e)}) なので、底辺 AB = ${base}cm`,`高さは点Pと ${Y} 軸との距離で ${Math.abs(xr)}cm`,`△PAB = ${fr(1,2)} × ${base} × ${Math.abs(xr)} = ${St}（cm${sup(2)}）`),{model:{a,b,c,e,xr,yr},blanks:['(1)','(2)']})}return null});
/* ひし形の対角線と1辺の長さ・面積（標準） */
addVariants('t3_pyth','plane',
 d=>{if(d!==1)return null;
  const [p,q,s]=pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10],[12,5,13],[9,12,15],[8,15,17],[12,16,20],[7,24,25],[15,8,17]]);
  return P(`ひし形ABCDで、対角線ACの長さは ${2*p}cm、対角線BDの長さは ${2*q}cm です。<br>(1) 辺ABの長さを求めなさい。<br>(2) ひし形ABCDの面積を求めなさい。`,`(1) ${s}cm　(2) ${2*p*q}cm${sup(2)}`,
   eqLines(`(1) ひし形の対角線は、それぞれの中点で垂直に交わる。交点をOとすると　AO = ${p}cm、BO = ${q}cm、∠AOB = 90°`,`AB${sup(2)} = ${p}${sup(2)} + ${q}${sup(2)} = ${s*s}　AB ＞ 0 より　AB = ${s}（cm）`,`(2) ひし形の面積 = 対角線 × 対角線 × ${fr(1,2)} = ${2*p} × ${2*q} × ${fr(1,2)} = ${2*p*q}（cm${sup(2)}）`),{model:{p,q,s},blanks:['(1)','(2)']})});
/* 座標で考える回転移動（標準） */
addVariants('t1_plane','move',
 d=>{if(d!==1)return null;
  for(let t=0;t<100;t++){const a=R(-6,6),b=R(-6,6);if(!a||!b||Math.abs(a)===Math.abs(b))continue;
   const P90=[-b,a],P180=[-a,-b],P270=[b,-a];
   return P(`座標平面上に点A${pt(a,b)}があります。原点Oを回転の中心として、点Aを回転移動します。<br>(1) 点Aを 180° 回転移動した点Bの座標を答えなさい。<br>(2) 点Aを、時計の針の回転と反対の向きに 90° 回転移動した点Cの座標を答えなさい。`,`(1) B${pt(...P180)}　(2) C${pt(...P90)}`,
    eqLines(`(1) 180° の回転移動（点対称移動）では、OA = OB で、A、O、B は一直線上にある。x 座標も y 座標も符号が変わるので　B${pt(...P180)}`,`(2) 点Aから x 軸に垂線をひいてできる直角三角形（横 ${Math.abs(a)}、縦 ${Math.abs(b)}）を、Oを中心に反時計回りに 90° 回すと、横と縦が入れかわる`,`よって C${pt(...P90)}（${X} 座標は −(Aの ${Y} 座標)、${Y} 座標は Aの ${X} 座標）`),{model:{a,b},blanks:['(1)','(2)']})}return null});
/* 入れかえた数との和と差（連立方程式）（標準） */
addVariants('t2_simword','digits',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const x=R(1,9),y=R(1,9);if(x===y)continue;const N=10*x+y,M=10*y+x;const S=N+M,Df=Math.abs(N-M),big=M>N;
   return P(`2けたの正の整数があります。この整数の十の位の数と一の位の数を入れかえてできる整数と、もとの整数との和は ${S}、差は ${Df} で、入れかえた整数の方が${big?'大きい':'小さい'}です。もとの整数を求めなさい。`,`${N}`,
    eqLines(`もとの整数の十の位の数を ${X}、一の位の数を ${Y} とすると、もとの整数は 10${X} + ${Y}、入れかえた整数は 10${Y} + ${X}`,`和：(10${X} + ${Y}) + (10${Y} + ${X}) = ${S}　→　11${X} + 11${Y} = ${S}　→　${X} + ${Y} = ${x+y} …①`,`差：${big?`(10${Y} + ${X}) − (10${X} + ${Y})`:`(10${X} + ${Y}) − (10${Y} + ${X})`} = ${Df}　→　${big?`9${Y} − 9${X}`:`9${X} − 9${Y}`} = ${Df}　→　${big?`${Y} − ${X}`:`${X} − ${Y}`} = ${Math.abs(x-y)} …②`,...simSteps(X,Y,[1,1,x+y],big?[-1,1,y-x]:[1,-1,x-y],x,y),`もとの整数は ${N}`),{model:{x,y,S,Df,big}})}return null});
/* 速さと時間（反比例の利用）（標準） */
addVariants('t1_propg','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const D=R(6,30)*100,v1=pick([40,50,60,75,80,100,120,150,200]),lim=pick([8,10,12,15,16,20,24,25,30]);if(D%v1||D%lim)continue;const t1=D/v1,vmin=D/lim;if(t1===lim||vmin>250)continue;
   return P(`家から図書館までの道のりは ${D.toLocaleString('en-US')}m です。分速 ${X} m で進むと ${Y} 分かかるとします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) 分速 ${v1}m で進むと、何分かかりますか。<br>(3) ${lim} 分で着くには、分速何mで進めばよいですか。`,`(1) ${Y} = ${fS(D,X)}　(2) ${t1}分　(3) 分速${vmin}m`,
    eqLines(`(1) 時間 = 道のり ÷ 速さ なので　${Y} = ${fS(D,X)}（${X}${Y} = ${D} で、${Y} は ${X} に反比例する）`,`(2) ${Y} = ${D} × ${fr(1,v1)} = ${t1}（分）`,`(3) ${lim} = ${fS(D,X)}　${X} = ${D} × ${fr(1,lim)} = ${vmin}`),{model:{D,v1,lim},blanks:['(1)','(2)','(3)']})}return null});
})();
