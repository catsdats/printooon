/* ===== 計算以外の単元（図形・関数・データなど）：問題の部品 ===== */
let rnd=Math.random;
const R=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const pick=a=>a[Math.floor(rnd()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
const sum=a=>a.reduce((s,x)=>s+x,0);
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const MI=s=>'<i>'+s+'</i>';
const X=MI('x'),Y=MI('y');
const mn=n=>n<0?'−'+Math.abs(n):String(n);            // 負の数の表示
const pn=n=>n<0?'('+mn(n)+')':String(n);               // かっこつき
/* 確率などで約分する前の分数も書く（4/6 = 2/3） */
function fPr(n,d){return gcd(n,d)>1&&d!==0?'<span class="frac"><span class="top">'+n+'</span><span class="bottom">'+d+'</span></span> = '+fr(n,d):fr(n,d)}
function fr(n,d=1){if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;if(d===1)return mn(n);return (n<0?'−':'')+'<span class="frac"><span class="top">'+Math.abs(n)+'</span><span class="bottom">'+d+'</span></span>'}
function frT(n,d=1){if(d<0){n=-n;d=-d}const g=gcd(n,d);n/=g;d/=g;return d===1?mn(n):mn(n)+'/'+d}
const dec=(v,k=2)=>{const s=(Math.round(v*10**k)/10**k).toFixed(k);return s};
/* 相対度数など：0.30 のように小数第2位まで。第3位で割り切れるとき（1 ÷ 40 = 0.025 など）は丸めずに第3位まで書く */
const rf=v=>{const r=Math.round(v*1000)/1000;if(Math.abs(r-v)>1e-9)return dec(v,2);return Math.abs(r*100-Math.round(r*100))<1e-9?r.toFixed(2):String(r)};
/* 根号 √n を a√b に */
function sq(n){let a=1,b=n;for(let k=2;k*k<=b;k++)while(b%(k*k)===0){a*=k;b/=k*k}return [a,b]}
function rt(n,c=1){if(n===0)return '0';const [a,b]=sq(n);const k=a*c;return b===1?String(k):(k===1?'':k)+'√'+b}
function rtT(n,c=1){return rt(n,c)}
/* 一次式 ax+b の表示 */
function lin(a,b,v='x',frac){ // a,b は [分子,分母] か整数
 const F=t=>{let [n,d]=Array.isArray(t)?t:[t,1];if(d<0){n=-n;d=-d}return [n,d]};const [an,ad]=F(a),[bn,bd]=F(b);let s='';
 if(an){const g=Math.abs(gcd(an,ad)),n=an/g,d=ad/g;s+=(d===1?(n===1?'':n===-1?'−':mn(n)):fr(n,d))+MI(v)}
 if(bn){const g=Math.abs(gcd(bn,bd)),n=bn/g,d=bd/g;const t=d===1?String(Math.abs(n)):fr(Math.abs(n),d);s+=s?(n<0?' − ':' + ')+t:(n<0?'−':'')+t}
 return s||'0'}
const strip=h=>String(h).replace(/<\/?i>/g,'').replace(/<span class="frac"><span class="top">([^<]*)<\/span><span class="bottom">([^<]*)<\/span><\/span>/g,'$1/$2').replace(/<sup>([^<]*)<\/sup>/g,'^$1').replace(/<br\s*\/?>/g,' ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const cf=n=>n===1?'':n===-1?'−':mn(n);   // 文字の係数
const sup=n=>'<sup>'+n+'</sup>';
/* 連立方程式 a1x + b1y = c1 …n1、a2x + b2y = c2 …n2（係数は整数）を加減法で解く途中式 */
const sEq=(a,b,c,X,Y)=>{let t='';if(a)t=cf(a)+X;if(b)t+=(t?(b<0?' − ':' + '):(b<0?'−':''))+(Math.abs(b)===1?'':Math.abs(b))+Y;return (t||'0')+' = '+mn(c)};
/* 2直線 y = ax + b、y = cx + e（整数）の交点を求める途中式 */
function meetSteps(a,b,c,e,X,Y,name){const k=a-c,r=e-b,out=[`${lin(a,b)} = ${lin(c,e)}`];
 out.push(`${cf(a)}${X}${c?` ${c<0?'+':'−'} ${Math.abs(c)===1?'':Math.abs(c)}${X}`:''} = ${mn(e)}${b?(b<0?' + ':' − ')+Math.abs(b):''}`);
 out.push(`${cf(k)}${X} = ${mn(r)}`);if(k!==1)out.push(`${X} = ${mn(r)} × ${k<0?'('+fr(1,k)+')':fr(1,k)} = ${fr(r,k)}`);
 const yn=a*r+b*k,yd=k,xs=fr(r,k),neg=r*k<0;const ex=(a===1?'':a===-1?'−':mn(a)+' × ')+(neg&&a!==1?'('+xs+')':xs)+(b?(b<0?' − ':' + ')+Math.abs(b):'');out.push(`${X} = ${xs} を ${name||'一方の式'}に代入して　${Y} = ${ex} = ${fr(yn,yd)}`);return out}
function simSteps(X,Y,e1,e2,x,y,n1='①',n2='②'){
 const [a1,b1,c1]=e1,[a2,b2,c2]=e2,out=[];const lcm=(p,q)=>Math.abs(p*q)/gcd(p,q);
 const cost=(p,q)=>{if(!p||!q)return 1e9;const L=lcm(p,q);return L/Math.abs(p)+L/Math.abs(q)};
 const elimY=cost(b1,b2)<=cost(a1,a2);
 const p1=elimY?b1:a1,p2=elimY?b2:a2;const L=lcm(p1,p2),m1=L/Math.abs(p1),m2=L/Math.abs(p2);
 const sub=(p1>0)===(p2>0);
 const E1=[a1*m1,b1*m1,c1*m1],E2=[a2*m2,b2*m2,c2*m2];
 let R=sub?[E1[0]-E2[0],E1[1]-E2[1],E1[2]-E2[2]]:[E1[0]+E2[0],E1[1]+E2[1],E1[2]+E2[2]];
 const lab=(n,m)=>n+(m>1?' × '+m:'');let first=lab(n1,m1),second=lab(n2,m2);
 if(sub&&(elimY?R[0]:R[1])<0){R=R.map(v=>-v);[first,second]=[second,first]}
 if(m1>1)out.push(`${lab(n1,m1)}　${sEq(E1[0],E1[1],E1[2],X,Y)}`);
 if(m2>1)out.push(`${lab(n2,m2)}　${sEq(E2[0],E2[1],E2[2],X,Y)}`);
 const V=elimY?X:Y,v=elimY?x:y,K=elimY?R[0]:R[1];
 if((elimY?R[1]:R[0])!==0||K*v!==R[2]||a1*x+b1*y!==c1||a2*x+b2*y!==c2){if(typeof SIM_BAD!=='undefined')SIM_BAD.push([e1,e2,x,y]);return [`これを解いて ${X} = ${mn(x)}、${Y} = ${mn(y)}`]}
 out.push(`${first} ${sub?'−':'+'} ${second} より　${cf(K)}${V} = ${mn(R[2])}`);
 if(K!==1)out.push(`${V} = ${mn(v)}`);
 // もう一方の文字：係数の小さい式に代入
 const W=elimY?Y:X,w=elimY?y:x;
 const useFirst=Math.abs(elimY?b1:a1)<=Math.abs(elimY?b2:a2);
 const [ka,kb,kc]=useFirst?e1:e2;const kv=elimY?ka:kb,kw=elimY?kb:ka;const known=kv*v;
 out.push(`${V} = ${mn(v)} を ${useFirst?n1:n2} に代入して`);
 if(known)out.push(`${cf(kw)}${W} = ${mn(kc)} ${known>0?'−':'+'} ${Math.abs(known)}`);
 if(kw!==1||known)out.push(`${cf(kw)}${W} = ${mn(kc-known)}`);
 out.push(`${W} = ${mn(w)}`);
 return out}

const ol=s=>s; // 線分の表記はそのまま
const KANA=['ア','イ','ウ','エ','オ','カ','キ','ク'];

/* ---------- 図（単位はmm。プレゼン属性で描くのでPDFでもそのまま） ---------- */
const V=(x,y)=>({x,y});
const vadd=(a,b)=>V(a.x+b.x,a.y+b.y),vsub=(a,b)=>V(a.x-b.x,a.y-b.y),vmul=(a,k)=>V(a.x*k,a.y*k);
const vlen=a=>Math.hypot(a.x,a.y),vdist=(a,b)=>vlen(vsub(a,b)),vunit=a=>vmul(a,1/(vlen(a)||1)),vperp=a=>V(-a.y,a.x),vdot=(a,b)=>a.x*b.x+a.y*b.y;
const vmid=(a,b)=>V((a.x+b.x)/2,(a.y+b.y)/2);
const vrot=(a,deg)=>{const t=deg*Math.PI/180;return V(a.x*Math.cos(t)-a.y*Math.sin(t),a.x*Math.sin(t)+a.y*Math.cos(t))};
function vint(p1,p2,p3,p4){const d1=vsub(p2,p1),d2=vsub(p4,p3);const den=d1.x*d2.y-d1.y*d2.x;if(Math.abs(den)<1e-9)return null;const t=((p3.x-p1.x)*d2.y-(p3.y-p1.y)*d2.x)/den;return vadd(p1,vmul(d1,t))}
const r1=n=>Math.round(n*100)/100;
const FONT="'Times New Roman','Hiragino Mincho ProN','Yu Mincho','MS Mincho',serif";
class Fig{
 constructor(){this.g=[];this.pts=[];this.top=[]}
 /* 数学の座標(上が+)で作った点を画面座標(mm)へ：sc=1単位の長さ */
 seg(a,b,o={}){this.g.push('<line x1="'+r1(a.x)+'" y1="'+r1(a.y)+'" x2="'+r1(b.x)+'" y2="'+r1(b.y)+'" stroke="'+(o.col||'#000')+'" stroke-width="'+(o.w||0.35)+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+' stroke-linecap="round"/>');if(!o.nob)this.pts.push(a,b);return this}
 poly(ps,o={}){this.g.push('<'+(o.open?'polyline':'polygon')+' points="'+ps.map(p=>r1(p.x)+','+r1(p.y)).join(' ')+'" fill="'+(o.fill||'none')+'" stroke="'+(o.col||'#000')+'" stroke-width="'+(o.w||0.35)+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+' stroke-linejoin="round"/>');if(!o.nob)this.pts.push(...ps);return this}
 path(d,o={}){this.g.push('<path d="'+d+'" fill="'+(o.fill||'none')+'" stroke="'+(o.col||'#000')+'" stroke-width="'+(o.w||0.35)+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+'/>');return this}
 circ(c,r,o={}){this.g.push('<circle cx="'+r1(c.x)+'" cy="'+r1(c.y)+'" r="'+r1(r)+'" fill="'+(o.fill||'none')+'" stroke="'+(o.col||'#000')+'" stroke-width="'+(o.w||0.35)+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+'/>');this.pts.push(V(c.x-r,c.y-r),V(c.x+r,c.y+r));return this}
 dot(p,o={}){this.g.push('<circle cx="'+r1(p.x)+'" cy="'+r1(p.y)+'" r="'+(o.r||0.75)+'" fill="'+(o.col||'#000')+'"/>');this.pts.push(p);return this}
 text(p,s,o={}){const fs=o.size||3.6;s=String(s).replace(/([A-Z])'(?!')/g,'$1′').replace(/<i>(.*?)<\/i>/g,'<tspan font-style="italic">$1</tspan>');this.top.push('<text x="'+r1(p.x)+'" y="'+r1(p.y+fs*0.36)+'" font-size="'+fs+'" font-family="'+FONT+'" text-anchor="'+(o.anchor||'middle')+'"'+(o.italic?' font-style="italic"':'')+(o.bold?' font-weight="bold"':'')+' fill="'+(o.col||'#000')+'">'+s+'</text>');const w=fs*[...String(s).replace(/<[^>]+>/g,'')].reduce((a,c)=>a+(c.charCodeAt(0)>255?1.02:0.56),0);/* 漢字・かなは1文字ぶんの幅で見積もり、図の枠から文字がはみ出さないようにする */const ax=o.anchor==='start'?0:o.anchor==='end'?-w:-w/2;this.pts.push(V(p.x+ax,p.y-fs*0.6),V(p.x+ax+w,p.y+fs*0.6));return this}
 /* 点pのラベルを、from(点か点の配列)から離れる向きに置く */
 lab(p,s,from,d=3.4,o={}){let dir;if(Array.isArray(from)){const c=V(sum(from.map(q=>q.x))/from.length,sum(from.map(q=>q.y))/from.length);dir=vunit(vsub(p,c))}else if(from&&from.x!==undefined)dir=vunit(vsub(p,from));else dir=from&&from.dir?from.dir:V(0,-1);if(!isFinite(dir.x)||vlen(dir)<0.5)dir=V(0,-1);return this.text(vadd(p,vmul(dir,d)),s,o)}
 /* 頂点Vで A→B の小さい方の角に弧と文字 */
 ang(Vt,A,B,s,o={}){const r=o.r||4.2;const a0=Math.atan2(A.y-Vt.y,A.x-Vt.x),a1=Math.atan2(B.y-Vt.y,B.x-Vt.x);let d=a1-a0;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
  const n=o.n||1;for(let k=0;k<n;k++){const rr=r+k*0.8;const s0=vadd(Vt,V(rr*Math.cos(a0),rr*Math.sin(a0))),e0=vadd(Vt,V(rr*Math.cos(a0+d),rr*Math.sin(a0+d)));this.g.push('<path d="M'+r1(s0.x)+' '+r1(s0.y)+' A'+r1(rr)+' '+r1(rr)+' 0 0 '+(d>0?1:0)+' '+r1(e0.x)+' '+r1(e0.y)+'" fill="none" stroke="#000" stroke-width="0.3"/>')}
  if(s){const deg=Math.abs(d)*180/Math.PI;const rr=r+(o.td||(deg<30?4.6:deg<50?3.6:3));const m=a0+d/2;this.text(vadd(Vt,V(rr*Math.cos(m),rr*Math.sin(m))),s,{size:o.size||3.3,italic:/^[a-z]$/.test(s)})}return this}
 right(Vt,A,B,s=2.2){const u=vunit(vsub(A,Vt)),w=vunit(vsub(B,Vt));const a=vadd(Vt,vmul(u,s)),b=vadd(a,vmul(w,s)),c=vadd(Vt,vmul(w,s));this.g.push('<polyline points="'+r1(a.x)+','+r1(a.y)+' '+r1(b.x)+','+r1(b.y)+' '+r1(c.x)+','+r1(c.y)+'" fill="none" stroke="#000" stroke-width="0.3"/>');return this}
 /* 等しい長さの印（n本線） */
 tick(a,b,n=1){const m=vmid(a,b),u=vunit(vsub(b,a)),p=vperp(u);for(let k=0;k<n;k++){const c=vadd(m,vmul(u,(k-(n-1)/2)*0.9));this.seg(vadd(c,vmul(p,1.4)),vsub(c,vmul(p,1.4)),{w:0.3,nob:1})}return this}
 /* 線分の長さなどを線分の外側に書く（awayから離れる側） */
 side(a,b,s,away,d=3.2,o={}){const m=vmid(a,b);let p=vperp(vunit(vsub(b,a)));if(away&&vdot(p,vsub(m,away))<0)p=vmul(p,-1);return this.text(vadd(m,vmul(p,d)),s,o)}
 arcP(c,r,a0,a1,o={}){/* 角度は画面の向き（度、時計回りが+） */const t0=a0*Math.PI/180,t1=a1*Math.PI/180;const s=vadd(c,V(r*Math.cos(t0),r*Math.sin(t0))),e=vadd(c,V(r*Math.cos(t1),r*Math.sin(t1)));const large=Math.abs(a1-a0)>180?1:0;this.g.push('<path d="M'+r1(s.x)+' '+r1(s.y)+' A'+r1(r)+' '+r1(r)+' 0 '+large+' '+(a1>a0?1:0)+' '+r1(e.x)+' '+r1(e.y)+'" fill="'+(o.fill||'none')+'" stroke="'+(o.col||'#000')+'" stroke-width="'+(o.w||0.35)+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+'/>');if(!o.nob){this.pts.push(s,e);for(let t=Math.ceil(Math.min(a0,a1)/90)*90;t<=Math.max(a0,a1);t+=90)this.pts.push(vadd(c,V(r*Math.cos(t*Math.PI/180),r*Math.sin(t*Math.PI/180))))}return this}
 arrow(a,b,o={}){this.seg(a,b,o);const u=vunit(vsub(b,a)),p=vperp(u),h=o.h||1.8;this.poly([b,vadd(vsub(b,vmul(u,h)),vmul(p,h*0.45)),vsub(vsub(b,vmul(u,h)),vmul(p,h*0.45))],{fill:o.col||'#000',w:0.1,col:o.col||'#000',nob:1});return this}
 svg(o={}){const pad=o.pad==null?1.6:o.pad;const xs=this.pts.map(p=>p.x),ys=this.pts.map(p=>p.y);const x0=Math.min(...xs)-pad,y0=Math.min(...ys)-pad,W=Math.max(...xs)-x0+pad,H=Math.max(...ys)-y0+pad;
  return '<svg xmlns="http://www.w3.org/2000/svg" class="kt-svg" viewBox="'+r1(x0)+' '+r1(y0)+' '+r1(W)+' '+r1(H)+'" width="'+r1(W)+'mm" height="'+r1(H)+'mm" style="width:'+r1(W)+'mm;height:'+r1(H)+'mm">'+this.g.join('')+this.top.join('')+'</svg>'}
}
/* 座標平面（方眼つき）。xr=[最小,最大] u=1目盛りのmm */
function plane(xr,yr,u=4.2,o={}){
 const f=new Fig();const T=p=>V(p.x*u,-p.y*u);f.T=T;f.u=u;f.xr=xr;f.yr=yr;
 if(o.grid!==false){for(let x=xr[0];x<=xr[1];x++)f.seg(T(V(x,yr[0])),T(V(x,yr[1])),{w:0.15,col:'#9a9a9a'});for(let y=yr[0];y<=yr[1];y++)f.seg(T(V(xr[0],y)),T(V(xr[1],y)),{w:0.15,col:'#9a9a9a'})}
 f.arrow(T(V(xr[0]-0.4,0)),T(V(xr[1]+0.7,0)),{w:0.4});f.arrow(T(V(0,yr[0]-0.4)),T(V(0,yr[1]+0.7)),{w:0.4});
 f.text(vadd(T(V(xr[1]+0.7,0)),V(1.8,2.6)),'x',{italic:1,size:3.4});f.text(vadd(T(V(0,yr[1]+0.7)),V(2.6,0.6)),'y',{italic:1,size:3.4});f.text(vadd(T(V(0,0)),V(-2,2.6)),'O',{italic:1,size:3.2});
 const step=o.step||5;f.ticks=[];const tick=(p,s,op)=>{f.ticks.push({p,i:f.top.length});f.text(p,s,op)};if(o.nums!==false){for(let x=xr[0];x<=xr[1];x++)if(x&&x%step===0)tick(vadd(T(V(x,0)),V(0,3)),mn(x),{size:2.8});for(let y=yr[0];y<=yr[1];y++)if(y&&y%step===0)tick(vadd(T(V(0,y)),V(-2.4,0)),mn(y),{size:2.8,anchor:'end'})}
 /* 点を打ったところの近くにある目もりの数は、点の名前と重なるので消す */
 const dot0=f.dot.bind(f);f.dot=(p,op)=>{for(const t of f.ticks)if(!t.gone&&Math.hypot(t.p.x-p.x,t.p.y-p.y)<5.5){f.top[t.i]='';t.gone=1}return dot0(p,op)};
 return f}
/* 関数 fn を [a,b] で描く（範囲外は切る） */
function plot(f,fn,a,b,o={}){const T=f.T,[y0,y1]=[f.yr[0]-0.3,f.yr[1]+0.3];let pts=[],segs=[];const n=o.n||160;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=fn(x);if(isFinite(y)&&y>=y0&&y<=y1)pts.push(T(V(x,y)));else{if(pts.length>1)segs.push(pts);pts=[]}}if(pts.length>1)segs.push(pts);for(const s of segs)f.poly(s,{open:1,w:o.w||0.5,col:o.col,dash:o.dash,nob:1});return f}

/* ---------- 単元の登録 ---------- */
const TOPICS=[];
function topic(id,grade,label,sym,skills){TOPICS.push({id,grade,label,sym,skills:skills.map(([sid,slabel,why,gen])=>({id:sid,label:slabel,why,gen}))})}
const LV=d=>({easy:0,medium:1,hard:2})[d]??(typeof d==='number'?d:1);
/* 中央値が何番目かを書く：「8個なので、4番目と5番目の平均で (15 + 19) ÷ 2 = 17」 */
function medHow(s){const n=s.length,f=v=>Number.isInteger(v)?String(v):String(+v.toFixed(2));if(n%2)return `${n}個なので、${(n+1)/2}番目の ${f(s[(n-1)/2])}`;const a=s[n/2-1],b=s[n/2];return `${n}個なので、${n/2}番目と${n/2+1}番目の平均で (${f(a)} + ${f(b)}) ÷ 2 = ${f((a+b)/2)}`}
function quartHow(s){const n=s.length,lo=s.slice(0,Math.floor(n/2)),hi=s.slice(Math.ceil(n/2));return [`中央値（第2四分位数）は、${medHow(s)}`,...(n%2?[`真ん中の ${s[(n-1)/2]} は、前半にも後半にも入れない`]:[]),`前半 ${lo.join('、')} の中央値は、${medHow(lo)}（第1四分位数）`,`後半 ${hi.join('、')} の中央値は、${medHow(hi)}（第3四分位数）`]}
