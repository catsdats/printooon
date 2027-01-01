/* --- 定期アップデート21：証明（平行線と中点・直角二等辺三角形）・二次方程式の利用・平行四辺形と二等辺三角形・カードの確率・球と水面 --- */
PF.push(
 {lv:1,id:'midpar',setup:'2直線ℓ、mは平行で、ℓ上の点Aとm上の点Bを結ぶ線分ABの中点をMとします。Mを通る直線が、ℓ、mとそれぞれ点C、Dで交わっています。',goal:'MC = MD',tri:'△AMC と △BMD',cond:'1組の辺とその両端の角',
  fig(){const f=new Fig();const A=V(-14,-18),B=V(14,18),M=V(0,0),C=V(18,-18),D=V(-18,18);f.seg(V(-30,-18),V(32,-18),{w:0.3}).seg(V(-32,18),V(30,18),{w:0.3}).seg(A,B).seg(C,D);
   f.text(V(-14,-21.4),'A',{size:3.3});f.text(V(18,-21.4),'C',{size:3.3});f.text(V(14,22.4),'B',{size:3.3});f.text(V(-18,22.4),'D',{size:3.3});f.text(V(4,1),'M',{size:3.3});f.text(V(34,-17),'ℓ',{size:3.3});f.text(V(32,19),'m',{size:3.3});f.tick(A,M,1).tick(M,B,1);return f.svg()},
  lines:['△AMC と △BMD において',['Mは線分ABの中点だから　AM = ',{b:'BM'},'　…①'],['ℓ ∥ m より、',{b:'錯角'},' は等しいから　∠MAC = ∠MBD　…②'],[{b:'対頂角'},' は等しいから　∠AMC = ∠BMD　…③'],['①、②、③より、',{b:'1組の辺とその両端の角'},' がそれぞれ等しいので'],'△AMC ≡ △BMD',['合同な図形の ',{b:'対応する辺'},' は等しいので　MC = MD']]},
 {lv:2,id:'rtiso',setup:'∠BAC = 90°、AB = AC の直角二等辺三角形ABCの頂点Aを通る直線ℓに、頂点B、Cからそれぞれ垂線BD、CEをひきます。',goal:'BD = AE',tri:'△ABD と △CAE',cond:'直角三角形の斜辺と1つの鋭角',
  fig(){const f=new Fig();const A=V(0,0),B=V(-12,22),C=V(22,12),D=V(-12,0),E=V(22,0);f.seg(V(-26,0),V(32,0),{w:0.3}).poly([A,B,C]).seg(B,D).seg(C,E);
   f.text(V(0,-3),'A',{size:3.3});f.text(V(-15,24),'B',{size:3.3});f.text(V(25,14),'C',{size:3.3});f.text(V(-12,-3),'D',{size:3.3});f.text(V(22,-3),'E',{size:3.3});f.text(V(34,1),'ℓ',{size:3.3});
   f.right(D,A,B,1.8);f.right(E,C,A,1.8);f.right(A,B,C,1.8);f.tick(A,B,1).tick(A,C,1);return f.svg()},
  lines:['△ABD と △CAE において',['仮定より　AB = ',{b:'CA'},'　…①'],['仮定より　∠ADB = ∠CEA = ',{b:'90°'},'　…②'],'一直線の角は180°だから　∠BAD = 180° − 90° − ∠CAE = 90° − ∠CAE　…③',['△ACEで　∠ACE = 180° − 90° − ∠CAE = 90° − ∠CAE　…④'],['③、④より　∠BAD = ',{b:'∠ACE'},'　…⑤'],['①、②、⑤より、直角三角形の ',{b:'斜辺と1つの鋭角'},' がそれぞれ等しいので'],'△ABD ≡ △CAE',['合同な図形の ',{b:'対応する辺'},' は等しいので　BD = AE']]});
addVariants('t3_quadword','land',
 d=>{if(d!==0)return null;const a=R(1,4),b=a+R(1,3),x=R(4,14),S=(x+a)*(x+b);const c=a*b-S;
  return P(`正方形の花だんがあります。この花だんの縦を${a}m、横を${b}m長くして長方形の花だんにしたところ、面積は${S}m${sup(2)}になりました。もとの正方形の花だんの1辺の長さを求めなさい。`,`${x}m`,
   eqLines(`もとの正方形の1辺を ${X} m とすると、長方形は縦 (${X} + ${a}) m、横 (${X} + ${b}) m`,`(${X} + ${a})(${X} + ${b}) = ${S}`,`${X}${sup(2)} + ${a+b}${X} + ${a*b} = ${S}`,`${X}${sup(2)} + ${a+b}${X} − ${-c} = 0`,`(${X} − ${x})(${X} + ${x+a+b}) = 0`,`${X} = ${x}、${X} = −${x+a+b}`,`${X} > 0 なので ${X} = ${x}`))});
addVariants('t3_quadword','move',
 d=>{if(d!==0)return null;const L=2*R(4,8),t=R(2,L/2-1),S=t*t;
  return P(`∠B = 90°、AB = BC = ${L}cm の直角二等辺三角形ABCがあります。点PはBを出発して辺BA上をAまで毎秒1cmで、点QはPと同時にBを出発して辺BC上をCまで毎秒2cmで動きます。△PBQの面積が${S}cm${sup(2)}になるのは、出発してから何秒後ですか。`,`${t}秒後`,
   eqLines(`${X} 秒後に BP = ${X} cm、BQ = 2${X} cm（0 ≦ ${X} ≦ ${L/2}）`,`${fr(1,2)} × ${X} × 2${X} = ${S}`,`${X}${sup(2)} = ${S}、${X} = ±${t}`,`0 ≦ ${X} ≦ ${L/2} なので ${X} = ${t}`))});
addVariants('t2_quad','para',
 d=>{if(d!==2)return null;const a=R(4,10),b=R(a+2,a+9);
  return P(`平行四辺形ABCDで、AB = ${a}cm、AD = ${b}cm です。∠Aの二等分線と辺BCの交点をEとするとき、BE、ECの長さをそれぞれ求めなさい。`,`BE = ${a}cm、EC = ${b-a}cm`,
   eqLines('AD ∥ BC より、錯角は等しいので ∠DAE = ∠AEB','AEは∠Aの二等分線なので ∠BAE = ∠DAE','よって ∠BAE = ∠AEB となり、△ABEは BA = BE の二等辺三角形',`BE = AB = ${a} cm、BC = AD = ${b} cm なので EC = ${b} − ${a} = ${b-a}（cm）`),{blanks:['BE','EC']})});
addVariants('t2_quad','iso',
 d=>{if(d!==2)return null;const a=2*R(10,28),c=(180-a)/2,x=c-a;if(x<=0)return null;
  return P(`AB = AC の二等辺三角形ABCで、∠A = ${a}° です。辺AC上に、BC = BD となる点Dをとるとき、∠ABD の大きさを求めなさい。`,`${x}°`,
   eqLines(`△ABCは二等辺三角形なので ∠ABC = ∠ACB = (180° − ${a}°) × ${fr(1,2)} = ${c}°`,`△BCDも BC = BD の二等辺三角形なので ∠BDC = ∠BCD = ${c}°`,`∠DBC = 180° − ${c}° × 2 = ${180-2*c}°`,`∠ABD = ${c}° − ${180-2*c}° = ${x}°`))});
addVariants('t2_prob','cards',
 d=>{if(d!==1)return null;const n=pick([5,6]);const cs=range(1,n);const pr=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pr.push([cs[i],cs[j]]);
  const evs=[['2枚の数の積が偶数になる',p=>p[0]*p[1]%2===0],['2枚の数の和が3の倍数になる',p=>(p[0]+p[1])%3===0],['2枚の数の積が10以上になる',p=>p[0]*p[1]>=10],['2枚の数の差が2以上になる',p=>p[1]-p[0]>=2]];const [t,fn]=pick(evs);const ok=pr.filter(fn);
  return P(`${cs.join('、')} の数字を1つずつ書いた${n}枚のカードから、同時に2枚取り出すとき、${t}確率を求めなさい。`,fr(ok.length,pr.length),
   eqLines(`取り出し方は ${pr.map(p=>`{${p[0]}, ${p[1]}}`).join('、')} の ${pr.length}通り`,`あてはまるのは ${ok.map(p=>`{${p[0]}, ${p[1]}}`).join('、')} の ${ok.length}通り`,`確率は ${fPr(ok.length,pr.length)}`))});
addVariants('t1_solid','volume',
 d=>{if(d!==2)return null;for(let _t=0;_t<300;_t++){const _r=(()=>{const R0=pick([3,4,6,8,9,12]),r=R(2,Math.min(6,R0-1));const num=4*r*r*r,den=3*R0*R0;const g=gcd(num,den);if(den/g>4)return null;
  return P(`底面の半径が${R0}cmの円柱の形をした容器に、水が入っています。この中に半径${r}cmの鉄の球を入れたところ、球は完全に水の中にしずみ、水はこぼれませんでした。水面は何cm上がりましたか。`,`${fr(num,den)}cm`,
   eqLines(`球の体積は ${fr(4,3)} × π × ${r}${sup(3)} = ${fr(num,3)}π（cm${sup(3)}）`,`水面が ${MI('h')} cm 上がるとすると、上がった部分の体積は π × ${R0}${sup(2)} × ${MI('h')} = ${R0*R0}π${MI('h')}`,`${R0*R0}π${MI('h')} = ${fr(num,3)}π より ${MI('h')} = ${fr(num,3)} × ${fr(1,R0*R0)} = ${fr(num,den)}`))})();if(_r)return _r}return null});
