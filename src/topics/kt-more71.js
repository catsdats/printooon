/* --- 定期アップデート69：円周の等分点でできる三角形の角／さいころの目の積・差 --- */
addVariants('t3_circ','arc',
 d=>{if(d!==1)return null;const n=pick([6,9,10,12,15,18]);const L='ABCDEFGHIJKLMNOPQR'.split('').slice(0,n);const u=180/n;
  for(let t=0;t<100;t++){const i=0,j=R(1,n-2),k=R(j+1,n-1);const a1=j-i,a2=k-j,a3=n-k;if(a1===a2&&a2===a3)continue;
   const P_=L[i],Q=L[j],S=L[k];const angS=a1*u,angP=a2*u,angQ=a3*u;
   return P(`円周を${n}等分する点を、順に ${L.join('、')} とします。△${P_}${Q}${S} の3つの角 ∠${P_}、∠${Q}、∠${S} の大きさを、それぞれ求めなさい。`,
    `∠${P_} = ${angP}°、∠${Q} = ${angQ}°、∠${S} = ${angS}°`,
    eqLines(`円周を${n}等分した1つ分の弧に対する中心角は 360° ÷ ${n} = ${360/n}°、円周角はその半分の ${u}°`,`∠${P_} は弧${Q}${S}（等分した弧${a2}つ分）に対する円周角なので　${a2===1?u+'°':u+'° × '+a2+' = '+angP+'°'}`,`∠${Q} は弧${S}${P_}（${a3}つ分）に対する円周角なので　${a3===1?u+'°':u+'° × '+a3+' = '+angQ+'°'}`,`∠${S} は弧${P_}${Q}（${a1}つ分）に対する円周角なので　${a1===1?u+'°':u+'° × '+a1+' = '+angS+'°'}`,`（確かめ）${angP}° + ${angQ}° + ${angS}° = 180°`),{blanks:[`∠${P_}`,`∠${Q}`,`∠${S}`]})}return null});
addVariants('t2_prob','dice',
 d=>{if(d!==1)return null;const kind=pick(['odd','even','mul3','diff','diff']);const k=R(1,4);
  let y=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const ok=kind==='odd'?(a*b)%2===1:kind==='even'?(a*b)%2===0:kind==='mul3'?(a*b)%3===0:Math.abs(a-b)===k;if(ok)y++}
  const cond=kind==='odd'?'出る目の数の積が奇数になる':kind==='even'?'出る目の数の積が偶数になる':kind==='mul3'?'出る目の数の積が3の倍数になる':`出る目の数の差が${k}になる`;
  const how=kind==='odd'?`積が奇数になるのは、2つとも奇数の目が出るときで　3 × 3 = ${y}（通り）`:kind==='even'?`積が奇数になるのは2つとも奇数の目のときで 3 × 3 = 9（通り）なので、偶数になるのは　36 − 9 = ${y}（通り）`
   :kind==='mul3'?`積が3の倍数にならないのは、2つとも3の倍数でない目（1、2、4、5）のときで 4 × 4 = 16（通り）なので、3の倍数になるのは　36 − 16 = ${y}（通り）`
   :`差が${k}になる（大, 小）の組は　`+(()=>{const s=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(Math.abs(a-b)===k)s.push(`(${a}, ${b})`);return s.join('、')})()+`　の ${y}通り`;
  return P(`大小2つのさいころを同時に投げるとき、${cond}確率を求めなさい。`,fr(y,36),eqLines('目の出方は全部で 6 × 6 = 36（通り）',how,`求める確率は　${fPr(y,36)}`))});
