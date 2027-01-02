/* --- 定期アップデート168：位の数の関係から2けたの整数、正方形の内側の正三角形、対称な点でできる三角形 --- */
(function(){
/* 十の位と一の位の関係と、入れかえた数の大小（標準） */
addVariants('t2_simword','digits',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const k=R(2,3),c=pick([-2,-1,1,2,3]);const y=R(1,4),x=k*y+c;if(x<1||x>9||x===y)continue;const N=10*x+y,M=10*y+x,diff=N-M;if(diff<=0)continue;
   const rel=c>0?`一の位の数の${k}倍より${c}大きく`:`一の位の数の${k}倍より${-c}小さく`;
   return P(`2けたの正の整数があります。この整数の十の位の数は、${rel}なります。また、十の位の数と一の位の数を入れかえてできる整数は、もとの整数より${diff}小さくなります。もとの整数を求めなさい。`,
    `${N}`,
    eqLines(`十の位の数を x、一の位の数を y とすると、もとの整数は 10x + y、入れかえた整数は 10y + x と表せる`,`x = ${k}y ${c>0?'+':'−'} ${Math.abs(c)}　……①`,`(10x + y) − (10y + x) = ${diff}　より　9x − 9y = ${diff}　　x − y = ${diff/9}　……②`,`①を②に代入して　${k}y ${c>0?'+':'−'} ${Math.abs(c)} − y = ${diff/9}　　${k-1===1?'':k-1}y = ${diff/9-c}　　y = ${y}`,`①より　x = ${x}`,`もとの整数は ${N} で、入れかえると ${M} になり、${N} − ${M} = ${diff} だから問題に合う`),
    {model:{x,y,k,c},blanks:['答え']})}return null});
/* 正方形の内側の正三角形（標準） */
addVariants('t3_pyth','special',
 d=>{if(d!==1)return null;
  const k=R(2,6),a=2*k;/* 高さ k√3 */
  return P(`1辺が${a}cmの正方形ABCDの内側に、辺BCを1辺とする正三角形EBCをつくります。 (1) 点Eと辺ADとの距離を求めなさい。 (2) △EADの面積を求めなさい。`,
   `(1) ${a} − ${k}√3（cm）　(2) ${a*k} − ${k*k}√3（cm²）`,
   eqLines(`(1) 点Eから辺BCに垂線EHをひくと、△EBHは30°、60°、90°の直角三角形で、BH = ${k}cm`,`EH = ${k} × √3 = ${k}√3（cm）`,`正方形の1辺は ${a}cm だから、点Eと辺ADとの距離は　${a} − ${k}√3（cm）`,`(2) △EADの底辺をAD = ${a}cm、高さを(1)の距離とすると`,`${fr(1,2)} × ${a} × (${a} − ${k}√3) = ${a*k} − ${k*k}√3（cm²）`),
   {model:{a,k},blanks:['(1)','(2)']})});
/* 対称な点でできる三角形の面積（標準） */
addVariants('t1_propg','coord',
 d=>{if(d!==1)return null;
  const p=pick([-1,1])*R(1,6),q=pick([-1,1])*R(1,6);const S=2*Math.abs(p*q);
  return P(`点A(${mn(p)}, ${mn(q)}) と x 軸について対称な点をB、y 軸について対称な点をCとします。座標の1目もりを1cmとします。 (1) 点B、点Cの座標を答えなさい。 (2) △ABCの面積を求めなさい。`,
   `(1) B(${mn(p)}, ${mn(-q)})、C(${mn(-p)}, ${mn(q)})　(2) ${S}cm²`,
   eqLines(`(1) x 軸について対称な点は y 座標の符号が変わり、y 軸について対称な点は x 座標の符号が変わる`,`B(${mn(p)}, ${mn(-q)})、C(${mn(-p)}, ${mn(q)})`,`(2) ABは y 軸に平行で、長さは ${Math.abs(q)} × 2 = ${2*Math.abs(q)}（cm）`,`ACは x 軸に平行で、長さは ${Math.abs(p)} × 2 = ${2*Math.abs(p)}（cm）`,`∠BAC = 90° だから　${fr(1,2)} × ${2*Math.abs(q)} × ${2*Math.abs(p)} = ${S}（cm²）`),
   {model:{p,q},blanks:['(1)','(2)']})});
})();
