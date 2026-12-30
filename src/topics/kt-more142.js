/* --- 定期アップデート141：鏡を使った木の高さ、壁に立てかけたはしご、面積が一定の長方形、仕事にかかる日数、確率から白玉の個数 --- */
(function(){
/* 鏡を使って木の高さを求める（標準） */
addVariants('t3_sim','cond',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const h=pick([1.2,1.4,1.5,1.6]),a=pick([1.5,2,2.4,3,4]),b=R(4,20);const H=Math.round(h*b/a*100)/100;if(Math.abs(h*b/a-H)>1e-9||Math.round(H*10)!==H*10)continue;
   const f=v=>String(v);
   return P(`平らな地面に小さな鏡を置き、鏡から ${f(a)}m はなれた位置に立つと、鏡に木の先端がうつって見えました。目の高さは地面から ${f(h)}m、鏡から木の根もとまでは ${b}m です。人と木は地面に垂直に立っていて、人・鏡・木の根もとは一直線上にあるものとします。光は、鏡に入るときと出るときで地面とつくる角が等しくなります。木の高さを求めなさい。`,`${f(H)}m`,
    eqLines(`目をE、その真下の地面の点をF、鏡をM、木の先端をT、根もとをRとする`,`∠EFM = ∠TRM = 90°、∠EMF = ∠TMR（地面とつくる角が等しい）`,`2組の角がそれぞれ等しいので　△EFM ∽ △TRM`,`EF : TR = FM : RM より　${f(h)} : ${X} = ${f(a)} : ${b}`,`${f(a)}${X} = ${f(Math.round(h*b*100)/100)}　${X} = ${f(H)}`),{model:{h,a,b}})}return null});
/* 壁に立てかけたはしご（標準） */
addVariants('t3_pyth','side',
 d=>{if(d!==1)return null;
  const [L,p,q]=pick([[5,3,4],[10,6,8],[13,5,12],[17,8,15],[25,7,24],[25,15,20],[15,9,12]]);const sw=R(0,1),d0=sw?p:q,h0=sw?q:p;const d1=h0,h1=d0;
  return P(`長さ ${L}m のはしごを、地面に垂直なかべに立てかけます。はしごの下の端は、かべから ${d0}m はなれています。地面は平らであるものとします。<br>(1) はしごの上の端は、地面から何mの高さにありますか。<br>(2) はしごの下の端を、かべからの距離が ${d1}m になるまで動かすと、はしごの上の端は何m${h1<h0?'下がり':'上がり'}ますか。`,`(1) ${h0}m　(2) ${Math.abs(h0-h1)}m`,
   eqLines(`(1) はしご、かべ、地面で直角三角形ができる。上の端の高さを ${X} m とすると`,`${X}${sup(2)} + ${d0}${sup(2)} = ${L}${sup(2)}　${X}${sup(2)} = ${h0*h0}　${X} ＞ 0 より　${X} = ${h0}`,`(2) 動かしたあとの高さを ${Y} m とすると　${Y}${sup(2)} + ${d1}${sup(2)} = ${L}${sup(2)}　${Y}${sup(2)} = ${h1*h1}　${Y} = ${h1}`,`${h0} と ${h1} の差は　${Math.abs(h0-h1)}（m）`),{model:{L,d0},blanks:['(1)','(2)']})});
/* 面積が一定の長方形（反比例の利用・標準） */
addVariants('t1_propg','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const S=pick([24,30,36,48,60,72]),a=R(2,12),k=pick([2,3]);if(S%a||a*k>S)continue;const b=S/a;if(!Number.isInteger(b))continue;
   return P(`面積が ${S}cm${sup(2)} の長方形の、縦の長さを ${X} cm、横の長さを ${Y} cm とします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) 縦の長さが ${a}cm のとき、横の長さを求めなさい。<br>(3) 縦の長さを ${k} 倍にすると、横の長さは何倍になりますか。`,`(1) ${Y} = <span class="frac"><span class="top">${fr(S,1)}</span><span class="bottom">${X}</span></span>　(2) ${b}cm　(3) ${fr(1,k)}倍`,
    eqLines(`(1) ${X}${Y} = ${S} より　${Y} = <span class="frac"><span class="top">${S}</span><span class="bottom">${X}</span></span>　（${Y} は ${X} に反比例する）`,`(2) ${Y} = ${S}/${a} = ${S} × ${fr(1,a)} = ${b}（cm）`,`(3) 反比例では、${X} の値が ${k} 倍になると ${Y} の値は ${fr(1,k)} 倍になる`),{model:{S,a,k},blanks:['(1)','(2)','(3)']})}return null});
/* 仕事にかかる日数（反比例の利用・発展） */
addVariants('t1_propg','use',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const a=R(3,12),b=R(4,20),T=a*b,c=R(2,b-1),need=T/c;if(!Number.isInteger(need)||need===a)continue;const x0=R(2,15);if(T%x0||x0===a)continue;
   return P(`ある仕事を ${a} 人ですると、ちょうど ${b} 日で終わります。1人が1日にする仕事の量はみな同じとします。${X} 人でこの仕事をすると ${Y} 日で終わるものとします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) ${x0} 人ですると、何日で終わりますか。<br>(3) ${c} 日で終わらせるには、何人ですればよいですか。`,`(1) ${Y} = <span class="frac"><span class="top">${T}</span><span class="bottom">${X}</span></span>　(2) ${T/x0}日　(3) ${need}人`,
    eqLines(`(1) 仕事全体の量は　${a} × ${b} = ${T}（1人が1日にする量をもとにする）`,`${X}${Y} = ${T} より　${Y} = <span class="frac"><span class="top">${T}</span><span class="bottom">${X}</span></span>`,`(2) ${Y} = ${T} × ${fr(1,x0)} = ${T/x0}（日）`,`(3) ${c} = <span class="frac"><span class="top">${T}</span><span class="bottom">${X}</span></span>　${X} = ${T} × ${fr(1,c)} = ${need}（人）`),{model:{a,b,x0,c},blanks:['(1)','(2)','(3)']})}return null});
/* 確率から白玉の個数を求める（標準） */
addVariants('t2_prob','balls',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const r=R(2,8),w=R(1,12),g=gcd(w,r+w);const p=w/g,q=(r+w)/g;if(q===r+w&&w>1)continue;
   return P(`袋の中に、赤玉が ${r} 個と、白玉が何個か入っています。この袋から玉を1個取り出すとき、白玉である確率は ${fr(p,q)} です。袋の中の白玉は何個ですか。ただし、どの玉が取り出されることも同様に確からしいものとします。`,`${w}個`,
    eqLines(`白玉を ${X} 個とすると、玉は全部で (${r} + ${X}) 個`,`白玉である確率は　${X}/(${r} + ${X}) = ${p}/${q}`,`${q}${X} = ${p===1?'':p}(${r} + ${X})　${q}${X} = ${p*r} + ${p===1?'':p}${X}　${q-p===1?'':q-p}${X} = ${p*r}${q-p===1?'':'　'+X+' = '+w}`),{model:{r,w}})}return null});
})();
