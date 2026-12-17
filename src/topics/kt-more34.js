/* --- 定期アップデート31：12個のデータの箱ひげ図・内角の比と三角形の種類・計算のまちがいから数を求める二次方程式 --- */
addVariants('t2_box','draw',
 d=>{if(d!==1)return null;const [W,u]=boxScene();for(let t=0;t<300;t++){const a=genData(12,1,20),q=quart(a);if(q.some(v=>!Number.isInteger(v))||new Set(q).size<5)continue;const ax=[0,20,2];const s=a.slice().sort((x,y)=>x-y);
  return P(`次のデータは、12人の生徒の${W}です。このデータの箱ひげ図を右の図にかきなさい。<br><span class="kt-data">${a.map(v=>v+u).join('、')}</span>`,'右の図',
   eqLines(`小さい順：${s.join('、')}`,`12個なので、中央値は6番目と7番目の平均　(${s[5]} + ${s[6]}) ÷ 2 = ${q[2]}`,`前半6個 ${s.slice(0,6).join('、')} の中央値　(${s[2]} + ${s[3]}) ÷ 2 = ${q[1]}　が第1四分位数`,`後半6個 ${s.slice(6).join('、')} の中央値　(${s[8]} + ${s[9]}) ÷ 2 = ${q[3]}　が第3四分位数`,`最小値 ${q[0]}、最大値 ${q[4]}`),{fig:boxFig([['',null]],ax,{minor:1,unit:`(${u})`}),afig:boxFig([['',q]],ax,{minor:1,unit:`(${u})`}),draw:1})}return null});
addVariants('t2_angle','triangle',
 d=>{if(d!==1)return null;for(let t=0;t<300;t++){const r=[R(1,9),R(1,9),R(1,9)].sort((x,y)=>x-y);if(new Set(r).size<3||gcd(gcd(r[0],r[1]),r[2])!==1)continue;const s=sum(r);if(180%s)continue;const k=180/s,A=r.map(v=>v*k);const kind=A[2]>90?'鈍角三角形':A[2]===90?'直角三角形':'鋭角三角形';const ord=shuffle(r.slice());
  return P(`三角形の3つの内角の大きさの比が ${ord.join(' : ')} です。<br>(1) いちばん大きい角の大きさを求めなさい。<br>(2) この三角形は、鋭角三角形、直角三角形、鈍角三角形のどれですか。`,`(1) ${A[2]}°　(2) ${kind}`,
   eqLines(`内角の和は180°なので、180° を ${ord.join(' : ')} に分ける`,`180 × ${fr(r[2],s)} = ${A[2]}（°）`,`3つの角は ${A.join('°、')}°`,`(2) いちばん大きい角が ${A[2]}° なので${A[2]>90?'、鈍角（90°より大きい角）がある':A[2]===90?'、直角がある':'、3つとも鋭角'}　→ ${kind}`),{blanks:['(1)','(2)']})}return null});
addVariants('t3_quadword','num',
 d=>{if(d!==1)return null;for(let t=0;t<300;t++){const a=R(2,7),k=pick([2,3,4]),y=R(Math.max(a+1,k+1),a+9);const D=y*y-k*y;if(D<=0)continue;const x=y-a;
  return P(`ある正の数に${a}を加えて2乗するところを、まちがえて${a}を加えて${k}倍したため、正しい答えより${D}小さくなりました。ある正の数を求めなさい。`,`${x}`,
   eqLines(`ある正の数を ${X} とすると　(${X} + ${a})${sup(2)} − ${k}(${X} + ${a}) = ${D}`,`${X} + ${a} = A とおくと　A${sup(2)} − ${k}A − ${D} = 0`,`(A − ${y})(A + ${y-k}) = 0　A = ${y}, ${mn(k-y)}`,`${X} + ${a} = ${y} のとき ${X} = ${x}、${X} + ${a} = ${mn(k-y)} のとき ${X} = ${mn(k-y-a)}`,`${X} は正の数なので　${X} = ${x}`))}return null});
