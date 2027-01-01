/* --- 定期アップデート18：合同条件・反比例のグラフ・一次関数の利用・確率・円周角と弧・標本調査 --- */
addVariants('t2_proof','cond',
 d=>{if(d!==0)return null;const pool=[['AB = DE、BC = EF、CA = FD','3組の辺がそれぞれ等しい'],['AB = DE、BC = EF、∠B = ∠E','2組の辺とその間の角がそれぞれ等しい'],['CA = FD、AB = DE、∠A = ∠D','2組の辺とその間の角がそれぞれ等しい'],['BC = EF、∠B = ∠E、∠C = ∠F','1組の辺とその両端の角がそれぞれ等しい'],['AB = DE、∠A = ∠D、∠B = ∠E','1組の辺とその両端の角がそれぞれ等しい'],['AB = DE、BC = EF、∠A = ∠D','×'],['∠A = ∠D、∠B = ∠E、∠C = ∠F','×']];
  const it=shuffle(pool).slice(0,3);if(it.every(t=>t[1]==='×')||it.filter(t=>t[1]==='×').length>1)return null;
  return P('△ABC と △DEF で、次の(1)〜(3)が成り立つとき、2つの三角形はいつも合同といえますか。いえるときは使う合同条件を、いえないときは × を書きなさい。'+it.map((t,i)=>`<br>(${i+1}) ${t[0]}`).join(''),it.map((t,i)=>`(${i+1}) ${t[1]}`).join('　'),
   eqLines('三角形の合同条件','① 3組の辺がそれぞれ等しい','② 2組の辺とその間の角がそれぞれ等しい','③ 1組の辺とその両端の角がそれぞれ等しい','2組の辺と、その間にない角が等しいときや、3つの角が等しいだけのときは、合同とはいえない'),{blanks:it.map((_,i)=>`(${i+1})`)})},
 d=>{if(d!==0)return null;const pool=[['AB = DE、∠A = ∠D','斜辺と1つの鋭角がそれぞれ等しい'],['AB = DE、∠B = ∠E','斜辺と1つの鋭角がそれぞれ等しい'],['AB = DE、BC = EF','斜辺と他の1辺がそれぞれ等しい'],['AB = DE、AC = DF','斜辺と他の1辺がそれぞれ等しい'],['AC = DF、BC = EF','2組の辺とその間の角がそれぞれ等しい'],['BC = EF、∠B = ∠E','1組の辺とその両端の角がそれぞれ等しい']];
  const it=shuffle(pool).slice(0,3);if(new Set(it.map(t=>t[1])).size<2)return null;
  return P('∠C = ∠F = 90° の直角三角形 ABC と DEF で、次の(1)〜(3)が成り立つとき、2つの三角形が合同であることを示すのに使う合同条件を答えなさい。'+it.map((t,i)=>`<br>(${i+1}) ${t[0]}`).join(''),it.map((t,i)=>`(${i+1}) ${t[1]}`).join('　'),
   eqLines('直角に向かい合う辺 AB、DE が斜辺','直角三角形の合同条件：斜辺と1つの鋭角がそれぞれ等しい／斜辺と他の1辺がそれぞれ等しい','斜辺をふくまないときは、∠C = ∠F = 90° を使って三角形の合同条件にあてはめる'),{blanks:it.map((_,i)=>`(${i+1})`)})});
function fxa(b){return `<span class="frac"><span class="top">${MI('a')}</span><span class="bottom">${b}</span></span>`}
addVariants('t1_propg','readgraph',
 d=>{if(d!==1)return null;const k=pick([4,6,8,9,10,12,-4,-6,-8,-9,-10,-12]);const ps=[];for(let x=2;x<=6;x++)if(k%x===0&&Math.abs(k/x)<=6&&Math.abs(k/x)>=1)ps.push(x);if(!ps.length)return null;const px=pick(ps),py=k/px;
  const f=plane([-6,6],[-6,6],4.2);plot(f,x=>k/x,0.2,6.6,{w:0.55});plot(f,x=>k/x,-6.6,-0.2,{w:0.55});f.dot(f.T(V(px,py)));f.dot(f.T(V(-px,-py)));
  return P('右の図の曲線は反比例のグラフです。このグラフの式を求めなさい。',`<i>y</i> = ${k<0?'−':''}<span class="frac"><span class="top">${Math.abs(k)}</span><span class="bottom"><i>x</i></span></span>`,
   eqLines(`グラフは点 (${px}, ${mn(py)}) を通る`,`${Y} = ${fxa('<i>x</i>')} に代入して ${mn(py)} = ${fxa(px)}、${MI('a')} = ${px} × ${pn(py)} = ${mn(k)}`),{fig:f.svg()})});
addVariants('t1_propg','use',
 d=>{if(d!==2)return null;let p=R(1,6)*(R(0,1)?1:-1),q=R(1,6)*(R(0,1)?1:-1);if(Math.abs(p)===Math.abs(q)&&R(0,1))return null;const b=p*q;
  return P(`比例 ${Y} = ${MI('a')}${X} のグラフと、反比例 ${Y} = ${fxa('<i>x</i>').replace(MI('a'),MI('b'))} のグラフが、点A(${mn(p)}, ${mn(q)}) で交わっています。<br>(1) ${MI('a')}、${MI('b')} の値を求めなさい。<br>(2) 2つのグラフのもう1つの交点Bの座標を求めなさい。`,`(1) ${MI('a')} = ${fr(q,p)}、${MI('b')} = ${mn(b)}　(2) B(${mn(-p)}, ${mn(-q)})`,
   eqLines(`(1) ${Y} = ${MI('a')}${X} に A を代入して ${mn(q)} = ${p===1?'':p===-1?'−':mn(p)}${MI('a')}、${MI('a')} = ${Math.abs(p)===1?'':`${pn(q)} × ${p<0?'('+fr(1,p)+')':fr(1,p)} = `}${fr(q,p)}`,`${X}${Y} = ${MI('b')} だから ${MI('b')} = ${pn(p)} × ${pn(q)} = ${mn(b)}`,`(2) 比例のグラフも反比例のグラフも原点について対称なので、もう1つの交点は A と原点について対称な点`,`B(${mn(-p)}, ${mn(-q)})`),{blanks:['(1)','(2)']})});
addVariants('t2_linf','use',
 d=>{if(d!==1)return null;const r=pick([2,3,4,5,6,8]),T=R(8,20),V0=r*T;const t=R(2,T-2),c=V0-r*t;
  return P(`${V0}Lの水が入った水そうから、毎分${r}Lずつ水をぬきます。水をぬき始めてから ${X} 分後の水そうの水の量を ${Y} Lとします。<br>(1) ${Y} を ${X} の式で表しなさい。<br>(2) ${X} の変域を求めなさい。<br>(3) 水の量が${c}Lになるのは、水をぬき始めてから何分後ですか。`,`(1) ${Y} = −${r}${X} + ${V0}　(2) 0 ≦ ${X} ≦ ${T}　(3) ${t}分後`,
   eqLines(`(1) 1分間に ${r} L ずつ減るので ${Y} = −${r}${X} + ${V0}`,`(2) 水がなくなるのは −${r}${X} + ${V0} = 0、${X} = ${T} のとき。0 ≦ ${X} ≦ ${T}`,`(3) ${c} = −${r}${X} + ${V0}、${r}${X} = ${V0-c}、${X} = ${t}`),{blanks:['(1)','(2)','(3)']})},
 d=>{if(d!==2)return null;for(let _t=0;_t<300;_t++){const _r=(()=>{const P10=pick([4,5,6,8,10,12,15]),Q10=pick([2,3,4,5,6,8]);if(Q10>=P10)return null;const t=R(5,30);if(((P10-Q10)*t)%10)return null;const a=R(15,30),b=a-(P10-Q10)*t/10;if(!Number.isInteger(b)||b<5)return null;const L10=a*10-P10*t;if(L10<=0)return null;
  const s=v=>String(v/10),cs=v=>v===10?'':s(v),L=String(L10/10);
  return P(`長さ${a}cmのろうそくAと、長さ${b}cmのろうそくBがあります。Aは1分間に${s(P10)}cm、Bは1分間に${s(Q10)}cmずつ短くなります。2本に同時に火をつけるとき、AとBの長さが等しくなるのは火をつけてから何分後ですか。また、そのときの長さを求めなさい。`,`${t}分後、${L}cm`,
   eqLines(`${X} 分後の長さを ${Y} cm とすると、A：${Y} = −${cs(P10)}${X} + ${a}、B：${Y} = −${cs(Q10)}${X} + ${b}`,`−${cs(P10)}${X} + ${a} = −${cs(Q10)}${X} + ${b}`,`${cs(P10-Q10)}${X} = ${a-b}`,`${X} = ${a-b} × ${P10-Q10===10?'1':fr(10,P10-Q10)} = ${t}`,`${Y} = −${P10===10?t:s(P10)+' × '+t} + ${a} = ${L}`),{blanks:['時間','長さ']})})();if(_r)return _r}return null});
addVariants('t2_prob','dice',
 d=>{if(d!==2)return null;const all=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)all.push([a,b]);
  let t,ok;for(let tr=0;tr<50;tr++){const p=pick([2,3,10]),k=pick([3,4,5]),m=pick([2,3]),q=pick([2,3]),L=R(6,14),r=pick([4,6]);
  const evs=[[`${MI('a')} ÷ ${MI('b')} の値が整数になる`,s=>s[0]%s[1]===0],[`${p}${MI('a')} + ${MI('b')} の値が${k}の倍数になる`,s=>(p*s[0]+s[1])%k===0],[`${MI('a')} + ${MI('b')} の値が素数になる`,s=>[2,3,5,7,11].includes(s[0]+s[1])],[`${MI('a')}${MI('b')} の値が奇数になる`,s=>s[0]*s[1]%2===1],[`${MI('a')}${MI('b')} の値が${r}の倍数になる`,s=>s[0]*s[1]%r===0],[`${MI('a')} ≧ ${m}${MI('b')} となる`,s=>s[0]>=m*s[1]],[`${q}${MI('a')} + ${MI('b')} の値が${L}以下になる`,s=>q*s[0]+s[1]<=L]];
  const e=pick(evs);t=e[0];ok=all.filter(e[1]);if(ok.length>0&&ok.length<36)break}
  return P(`大小2つのさいころを同時に投げ、大きいさいころの出た目の数を ${MI('a')}、小さいさいころの出た目の数を ${MI('b')} とします。${t}確率を求めなさい。`,fr(ok.length,36),
   eqLines('目の出方は全部で 6 × 6 = 36（通り）',`あてはまるのは (${MI('a')}, ${MI('b')}) = ${ok.map(s=>`(${s[0]}, ${s[1]})`).join('、')} の ${ok.length}通り`,`確率は ${fPr(ok.length,36)}`))});
addVariants('t2_prob','balls',
 d=>{if(d!==1)return null;const r=R(2,4),w=R(1,3),n=r+w;if(n<4)return null;const C=m=>m*(m-1)/2;const tot=C(n),rr=C(r);
  const lab=[...range(1,r).map(i=>'赤'+i),...range(1,w).map(i=>'白'+i)];const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push(`{${lab[i]}, ${lab[j]}}`);
  return P(`袋の中に赤玉${r}個、白玉${w}個が入っています。この袋から同時に2個の玉を取り出すとき、少なくとも1個は白玉である確率を求めなさい。`,fr(tot-rr,tot),
   eqLines(`赤玉を ${lab.slice(0,r).join('、')}、白玉を ${lab.slice(r).join('、')} とすると、取り出し方は ${pairs.join('、')} の ${tot}通り`,`2個とも赤玉になるのは ${rr}通りで、その確率は ${fPr(rr,tot)}`,`少なくとも1個は白玉である確率は 1 − ${fr(rr,tot)} = ${fr(tot-rr,tot)}`))});
addVariants('t3_circ','arc',
 d=>{if(d!==1)return null;const k=pick([3,4,5,6,9,10,12,15,18]);const c=180/k;const rev=R(0,1)===1;
  if(!rev)return P(`円Oの周上に2点A、Bがあり、短い方の弧ABの長さは円周の ${fr(1,k)} です。<br>(1) ∠AOB の大きさを求めなさい。<br>(2) 短い方の弧ABに対する円周角の大きさを求めなさい。`,`(1) ${2*c}°　(2) ${c}°`,
   eqLines(`(1) 弧の長さは中心角に比例するので ∠AOB = 360° × ${fr(1,k)} = ${2*c}°`,`(2) 円周角は中心角の半分なので ${2*c}° × ${fr(1,2)} = ${c}°`),{blanks:['(1)','(2)']});
  const m=pick([1,2,3].filter(v=>v<k/2&&gcd(v,k)===1));const cc=m*c;
  return P(`円Oの周上に2点A、Bがあり、短い方の弧ABに対する円周角の大きさは ${cc}° です。短い方の弧ABの長さは、円周の何分のいくつですか。`,fr(m,k),
   eqLines(`中心角 ∠AOB は円周角の2倍なので ${cc}° × 2 = ${2*cc}°`,`弧の長さは中心角に比例するので、円周の ${fr(2*cc,360)}`))});
addVariants('t3_sample','est',
 d=>{if(d!==1)return null;const it=pick([['じゃがいも','個','g',[120,150,160,180,200]],['みかん','個','g',[80,90,100,110,120]],['たまご','個','g',[55,60,62,65]]]);const N=pick([500,600,800,1000,1200,1500]),n=pick([10,15,20,25]),m=pick(it[3]);const tot=N*m;if(tot%1000)return null;
  return P(`ある農家でとれた${it[0]}${N.toLocaleString()}${it[1]}の中から、${n}${it[1]}を無作為に取り出して重さをはかったところ、1${it[1]}あたりの平均は${m}${it[2]}でした。とれた${it[0]}全体の重さは、およそ何kgと考えられますか。`,`およそ${tot/1000}kg`,
   eqLines(`標本の平均 ${m} ${it[2]} を、全体の平均と考える`,`${m} × ${N} = ${tot.toLocaleString()}（g）`,`${tot.toLocaleString()} g = ${tot/1000} kg なので、およそ ${tot/1000} kg`))});
