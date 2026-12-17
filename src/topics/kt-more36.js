/* --- 定期アップデート33：錯角・同位角と式・対称な点の座標・十の位の2倍の条件の連立 --- */
addVariants('t2_angle','parallel',
 d=>{if(d!==1)return null;for(let t=0;t<300;t++){const kind=pick(['錯角','同位角']);const a=R(2,5),c=R(a+1,8),ans=R(35,140);const b=ans-a*Math.floor(ans/a)+R(0,3)*a,x=(ans-b)/a;if(!Number.isInteger(x)||x<5)continue;const e=ans-c*x;if(b===0||e===b||Math.abs(e)>90||e===0)continue;
  const s=(k,v)=>`${k}${X} ${v<0?'−':'+'} ${Math.abs(v)}`;
  return P(`平行な2直線ℓ、mに、1本の直線nが交わっています。nとℓがつくる角の1つが (${s(a,b)})°、その角の${kind}が (${s(c,e)})° のとき、${X} の値と、その角の大きさを求めなさい。`,`${X} = ${x}、${ans}°`,
   eqLines(`平行線の${kind}は等しいので　${s(a,b)} = ${s(c,e)}`,`${c-a===1?'':c-a}${X} = ${mn(b-e)}　→　${X} = ${x}`,`角の大きさは　${a} × ${x} ${b<0?'−':'+'} ${Math.abs(b)} = ${ans}°`))}return null});
addVariants('t1_propg','coord',
 d=>{if(d!==1)return null;let a,b;do{a=R(-7,7);b=R(-7,7)}while(!a||!b||Math.abs(a)===Math.abs(b));
  const c=(p,q)=>`(${mn(p)}, ${mn(q)})`;
  return P(`点A${c(a,b)} について、次の点の座標を答えなさい。<br>(1) x軸について点Aと対称な点B<br>(2) y軸について点Aと対称な点C<br>(3) 原点について点Aと対称な点D`,`(1) B${c(a,-b)}　(2) C${c(-a,b)}　(3) D${c(-a,-b)}`,
   eqLines(`x軸について対称 → y座標の符号だけが変わる：B${c(a,-b)}`,`y軸について対称 → x座標の符号だけが変わる：C${c(-a,b)}`,`原点について対称 → x座標、y座標の両方の符号が変わる：D${c(-a,-b)}`),{blanks:['(1)','(2)','(3)']})});
addVariants('t2_simword','digits',
 d=>{if(d!==1)return null;for(let t=0;t<300;t++){const x=R(2,9),y=R(1,x-1),c=2*x-y;if(c<1||c>9)continue;const D=9*(x-y);
  let sol=0;for(let p=1;p<=9;p++)for(let q=0;q<=9;q++)if(2*p-q===c&&(10*q+p)===(10*p+q)-D)sol++;if(sol!==1)continue;
  return P(`2けたの正の整数があります。十の位の数の2倍は、一の位の数より${c}大きくなります。また、十の位の数と一の位の数を入れかえてできる整数は、もとの整数より${D}小さくなります。もとの整数を求めなさい。`,`${10*x+y}`,
   eqLines(`十の位の数を ${X}、一の位の数を ${Y} とすると`,`2${X} − ${Y} = ${c}　…①`,`10${Y} + ${X} = 10${X} + ${Y} − ${D}　より　${X} − ${Y} = ${D/9}　…②`,`① − ② より　${X} = ${c-D/9}、② に代入して　${Y} = ${y}`,`もとの整数は ${10*x+y}`))}return null});
