/* --- 定期アップデート127：おうぎ形の面積の公式 S = 1/2ℓr、トンネルと列車、台形の対角線と面積比、三角形と比の語句、斜面を転がるボールの時間、底辺の比と面積、てんびん（反比例）、放物線の語句 --- */
(function(){
const yen=n=>n.toLocaleString('en-US');
/* おうぎ形の面積 S = 1/2ℓr（基礎・公式） */
addVariants('t1_plane','sector',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const r=R(3,12),deg=pick([30,45,60,72,90,120,135,144,150,180,240,270]);const l2=2*r*deg;if(l2%360)continue;const L=l2/360;const S2=L*r;
   const Lt=L===1?'π':L+'π';const St=S2%2?`${fr(S2,2)}π`:`${S2/2}π`;
   return P(`おうぎ形の弧の長さを ℓ、半径を r、面積を S とします。<br>(1) S を ℓ と r を使った式で表しなさい。<br>(2) 半径が ${r}cm、弧の長さが ${Lt} cm のおうぎ形の面積を求めなさい。（円周率はπ）`,`(1) S = ${fr(1,2)}ℓr　(2) ${St} cm${sup(2)}`,
    eqLines(`(1) おうぎ形の面積は、弧の長さと半径を使って　S = ${fr(1,2)}ℓr　と表せる`,`(2) S = ${fr(1,2)} × ${Lt} × ${r} = ${St}（cm${sup(2)}）`,`（確かめ）中心角は ${deg}° なので　π × ${r}${sup(2)} × ${fr(deg,360)} = ${St}`),{model:{r,L,deg},blanks:['(1)','(2)']})}return null});
/* トンネルと列車（1次方程式）（標準） */
addVariants('t1_eqword','speed',
 d=>{if(d!==1)return null;
  for(let t=0;t<500;t++){const a=R(5,15)*20,v=R(15,30),tt=R(20,90);const x=v*tt-a;if(x<=a+60||(x-a)%v)continue;const hide=(x-a)/v;
   return P(`長さ ${a}m の列車が、秒速 ${v}m で走っています。この列車が、あるトンネルに入り始めてから完全に出るまでに ${tt} 秒かかりました。<br>(1) トンネルの長さを求めなさい。<br>(2) 列車がトンネルの中に完全にかくれている時間は何秒ですか。`,`(1) ${yen(x)}m　(2) ${hide}秒`,
    eqLines(`(1) トンネルの長さを ${X} m とする`,`入り始めてから完全に出るまでに列車が進む道のりは、トンネルの長さ ＋ 列車の長さ なので`,`${X} + ${a} = ${v} × ${tt}`,`${X} + ${a} = ${v*tt}`,`${X} = ${v*tt} − ${a}`,`${X} = ${x}`,`(2) 完全にかくれている間に進む道のりは、トンネルの長さ − 列車の長さ = ${x} − ${a} = ${x-a}（m）`,`時間は　${x-a} × ${fr(1,v)} = ${hide}（秒）`),{model:{a,v,tt,x,hide},blanks:['(1)','(2)']})}return null});
/* 台形の対角線でできる三角形の面積（発展） */
addVariants('t2_quad','area',
 d=>{if(d!==2)return null;
  for(let t=0;t<300;t++){const [a,b]=pick([[1,2],[1,3],[2,3],[3,4],[2,5],[3,5],[1,4],[3,7]]);const k=R(1,4),S=a*a*k;const C=b*b*k,B=a*b*k,T=(a+b)*(a+b)*k;if(T>200)continue;
   return P(`AD ∥ BC の台形ABCDで、対角線AC、BDの交点をOとすると、AO : OC = ${a} : ${b} でした。△OADの面積が ${S}cm${sup(2)} のとき、次の面積を求めなさい。<br>(1) △OCD<br>(2) △OAB<br>(3) 台形ABCD`,`(1) ${B}cm${sup(2)}　(2) ${B}cm${sup(2)}　(3) ${T}cm${sup(2)}`,
    eqLines(`(1) △OAD と △OCD は、底辺をそれぞれ AO、OC とみると高さが等しいので、面積の比は AO : OC = ${a} : ${b}`,`△OCD = ${S} × ${fr(b,a)} = ${B}（cm${sup(2)}）`,`(2) AD ∥ BC より、△ABC と △DBC は底辺BCが共通で高さが等しいので面積が等しい`,`どちらからも △OBC をひくと　△OAB = △OCD = ${B}（cm${sup(2)}）`,`(3) △OAB と △OBC の面積の比も AO : OC = ${a} : ${b} なので　△OBC = ${B} × ${fr(b,a)} = ${C}（cm${sup(2)}）`,`台形ABCD = ${S} + ${B} + ${C} + ${B} = ${T}（cm${sup(2)}）`),{model:{a,b,S},blanks:['(1)','(2)','(3)']})}return null});
/* 底辺の比と三角形の面積（基礎） */
addVariants('t2_quad','area',
 d=>{if(d!==0)return null;
  for(let t=0;t<200;t++){const m=R(1,5),n=R(1,5);if(m===n||gcd(m,n)>1)continue;const k=R(2,8),S=(m+n)*k;
   return P(`面積が ${S}cm${sup(2)} の△ABCの辺BC上に、BD : DC = ${m} : ${n} となる点Dをとります。△ABDと△ADCの面積をそれぞれ求めなさい。`,`△ABD ${m*k}cm${sup(2)}、△ADC ${n*k}cm${sup(2)}`,
    eqLines(`△ABDと△ADCは、頂点Aから辺BCにひいた垂線を高さとすると、高さが等しい`,`高さが等しい三角形の面積の比は、底辺の比に等しいので　△ABD : △ADC = BD : DC = ${m} : ${n}`,`△ABD = ${S} × ${fr(m,m+n)} = ${m*k}（cm${sup(2)}）、△ADC = ${S} × ${fr(n,m+n)} = ${n*k}（cm${sup(2)}）`),{model:{m,n,S}})}return null});
/* 三角形と比の定理（基礎・語句） */
addVariants('t3_sim','para',
 d=>{if(d!==0)return null;return wordQ([
  ['△ABCの辺AB、AC上の点をそれぞれD、Eとする。DE ∥ BC ならば、AD : AB = AE : □ である。','AC'],
  ['△ABCの辺AB、AC上の点をそれぞれD、Eとする。DE ∥ BC ならば、AD : AB = DE : □ である。','BC'],
  ['△ABCの辺AB、AC上の点をそれぞれD、Eとする。DE ∥ BC ならば、AD : DB = AE : □ である。','EC'],
  ['△ABCの辺AB、AC上の点をそれぞれD、Eとする。AD : DB = AE : EC ならば、DE □ BC である。','∥'],
  ['平行な3つの直線に2つの直線が交わるとき、平行線で切り取られた線分の□は等しい。','比']],3,
  ['DE ∥ BC のとき、△ADE ∽ △ABC なので　AD : AB = AE : AC = DE : BC','DE ∥ BC のとき　AD : DB = AE : EC（DE : BC とは等しくならない）','逆に、AD : DB = AE : EC ならば DE ∥ BC','平行線と線分の比：平行な直線で切り取られた線分の比は等しい'])});
/* 斜面を転がるボール：ある時刻からの距離（標準） */
addVariants('t3_parab','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<200;t++){const a=R(1,4),s=R(1,4),tt=R(s+1,8);const D=a*(tt*tt-s*s);
   return P(`斜面でボールを転がすとき、転がり始めてから ${X} 秒間に転がる距離を ${Y} m とすると、${Y} = ${cf(a)}${X}${sup(2)} という関係があります。転がり始めて ${s} 秒後から ${D}m 転がるのは、転がり始めてから何秒後ですか。`,`${tt}秒後`,
    eqLines(`${s} 秒間に転がる距離は　${Y} = ${a===1?'':a+' × '}${s}${sup(2)} = ${a*s*s}（m）`,`転がり始めてから ${a*s*s} + ${D} = ${a*s*s+D}（m）転がるときを求める`,`${cf(a)}${X}${sup(2)} = ${a*s*s+D}`,...(a===1?[]:[`${X}${sup(2)} = ${a*s*s+D} × ${fr(1,a)} = ${tt*tt}`]),`${X} ＞ 0 より　${X} = ${tt}`),{model:{a,s,tt,D}})}return null});
/* てんびんのつりあい（反比例）（標準） */
addVariants('t1_propg','use',
 d=>{if(d!==1)return null;
  for(let t=0;t<300;t++){const w=R(2,12)*10,l=R(2,9)*2,K=w*l;const x2=pick([20,30,40,60,80,120]),x3=pick([5,8,10,12,15,16,20,24,25,30]);if(K%x2||K%x3||x2===w)continue;const y2=K/x2,w3=K/x3;if(y2>60||w3>400)continue;
   return P(`てんびんの左側に ${w}g のおもりを支点から ${l}cm のところにつるしました。右側に ${X} g のおもりを支点から ${Y} cm のところにつるすと、てんびんがつりあいます。てんびんがつりあうのは、（おもりの重さ）×（支点からの距離）が左右で等しいときです。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) 右側のおもりが ${x2}g のとき、支点から何cmのところにつるせばよいですか。<br>(3) 右側のおもりを支点から ${x3}cm のところにつるすとき、おもりは何gにすればよいですか。`,`(1) ${Y} = ${fS(K,X)}　(2) ${y2}cm　(3) ${w3}g`,
    eqLines(`(1) ${X}${Y} = ${w} × ${l} = ${K}　より　${Y} = ${fS(K,X)}（${Y} は ${X} に反比例する）`,`(2) ${Y} = ${K} × ${fr(1,x2)} = ${y2}（cm）`,`(3) ${X} × ${x3} = ${K}　${X} = ${K} × ${fr(1,x3)} = ${w3}（g）`),{model:{w,l,x2,x3},blanks:['(1)','(2)','(3)']})}return null});
/* 放物線の語句（基礎・語句） */
addVariants('t3_parab','graph',
 d=>{if(d!==0)return null;return wordQ([
  [`関数 ${Y} = ${MI('a')}${X}${sup(2)} のグラフは □ とよばれる曲線である。`,'放物線'],
  [`関数 ${Y} = ${MI('a')}${X}${sup(2)} のグラフは、□ を頂点とする。`,'原点'],
  [`関数 ${Y} = ${MI('a')}${X}${sup(2)} のグラフは、□ 軸について対称である。`,`${Y}`],
  [`${MI('a')} ＞ 0 のとき、関数 ${Y} = ${MI('a')}${X}${sup(2)} のグラフは □ に開いている。`,'上'],
  [`${MI('a')} ＜ 0 のとき、関数 ${Y} = ${MI('a')}${X}${sup(2)} のグラフは □ に開いている。`,'下'],
  [`関数 ${Y} = ${MI('a')}${X}${sup(2)} で、${MI('a')} の絶対値が大きいほど、グラフの開き方は □ なる。`,'小さく'],
  [`関数 ${Y} = ${MI('a')}${X}${sup(2)} と ${Y} = −${MI('a')}${X}${sup(2)} のグラフは、□ 軸について対称である。`,`${X}`]],3,
  ['放物線の対称の軸を、放物線の軸という。軸と放物線の交点が頂点','y = ax² のグラフは原点を頂点とし、y 軸を軸とする放物線','a ＞ 0 なら上に開き、a ＜ 0 なら下に開く。a の絶対値が大きいほど開き方は小さい','y = ax² と y = −ax² のグラフは x 軸について対称'])});
})();
