/* 図の文字の置き場所を、描いたあとで確かめて直す。
   文字（点の名前・長さ・角度など）が線・曲線・点・ほかの文字に重なっていたら、近くの空いている所へ少しだけ動かす。
   目盛りの数のように動かすと意味が変わる文字と、近くに空きがない文字は、白いふちどりをつけて線の上でも読めるようにする。 */
(function(){
const SKIP='defs,marker,clipPath,mask,pattern,symbol,[data-nolabelfix]';
function rgb(v){const m=String(v).match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);return m?{l:(+m[1]+ +m[2]+ +m[3])/3,a:m[4]==null?1:+m[4]}:null}
const on=v=>{if(!v||v==='none'||v==='transparent')return false;const c=rgb(v);return !c||c.a>0};
/* 見えない要素は数えない。ただし、印刷用の紙面は見えない所（visibility:hidden）で組み立てるので、図の外から受けついだ visibility は見ない */
function shown(el,W){const sv=el.ownerSVGElement||el.closest('svg');const outer=sv?W.getComputedStyle(sv).visibility:'visible';for(let e=el;e&&e.nodeType===1&&e.tagName.toLowerCase()!=='svg';e=e.parentNode){const c=W.getComputedStyle(e);if(c.display==='none'||+c.opacity===0)return false;if(c.visibility==='hidden'&&outer!=='hidden')return false;if(outer==='hidden'&&(e.getAttribute('visibility')==='hidden'||(e.style&&e.style.visibility==='hidden')))return false}return true}
function fixOne(svg){
 const W=svg.ownerDocument.defaultView;if(!W||svg.closest('[data-nolabelfix]'))return;const r0=svg.getBoundingClientRect();if(r0.width<3||r0.height<3)return;
 const scr=svg.getScreenCTM();if(!scr)return;const inv=scr.inverse();const toSvg=el=>{const m=el.getScreenCTM();return m?inv.multiply(m):null};
 const u=1/(Math.sqrt(Math.abs(scr.a*scr.d-scr.b*scr.c))||1);/* 画面の1pxが図の中でどれだけか */
 let vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width){const p=new DOMPoint(r0.right,r0.bottom).matrixTransform(inv);vb={x:0,y:0,width:p.x,height:p.y}}
 /* 線・曲線を細かい点にして、升目ごとに入れておく（あとで速く数えるため） */
 const G=8*u,grid=new Map(),dots=[];const put=(x,y,w,r)=>{const k=Math.floor(x/G)+','+Math.floor(y/G);let a=grid.get(k);if(!a)grid.set(k,a=[]);a.push(x,y,w,r)};
 for(const e of svg.querySelectorAll('line,polyline,polygon,path,circle,ellipse,rect')){
  if(e.closest(SKIP)||e.closest('text')||!shown(e,W))continue;const c=W.getComputedStyle(e),tag=e.tagName.toLowerCase(),m=toSvg(e);if(!m)continue;
  const k=Math.sqrt(Math.abs(m.a*m.d-m.b*m.c))||1;
  if(tag==='circle'&&on(c.fill)&&(rgb(c.fill)||{l:0}).l<200){const r=(+e.getAttribute('r')||0)*k;if(r<=4.5*u){const p=new DOMPoint(+e.getAttribute('cx')||0,+e.getAttribute('cy')||0).matrixTransform(m);dots.push([p.x,p.y,r]);continue}}
  if(!on(c.stroke)||!(parseFloat(c.strokeWidth)>0)||+c.strokeOpacity===0)continue;
  if(tag==='rect'){const b=e.getBBox();if(b.width*k*b.height*k>0.85*vb.width*vb.height)continue}
  const sc=rgb(c.stroke),faint=(sc&&sc.l>185)||+c.strokeOpacity<0.5||+c.opacity<0.5;let L=0;try{L=e.getTotalLength()}catch(_){continue}if(!(L>0))continue;
  const n=Math.min(4000,Math.ceil(L*k/(0.8*u))),hw=parseFloat(c.strokeWidth)*k/2;for(let i=0;i<=n;i++){const p=e.getPointAtLength(L*i/n).matrixTransform(m);put(p.x,p.y,faint?0.15:1,hw)}}
 const ptsIn=(b)=>{let s=0;const x0=Math.floor((b.l-3*u)/G),x1=Math.floor((b.r+3*u)/G),y0=Math.floor((b.t-3*u)/G),y1=Math.floor((b.b+3*u)/G);
  for(let gx=x0;gx<=x1;gx++)for(let gy=y0;gy<=y1;gy++){const a=grid.get(gx+','+gy);if(a)for(let i=0;i<a.length;i+=4){const r=a[i+3];if(a[i]>b.l-r&&a[i]<b.r+r&&a[i+1]>b.t-r&&a[i+1]<b.b+r)s+=a[i+2]}}return s};
 /* 文字の枠（字の形にそって少し内側） */
 const T=[];for(const t of svg.querySelectorAll('text')){if(t.closest(SKIP)||!t.textContent.trim()||!shown(t,W)||t.dataset.role==='number-grid')continue;const m=toSvg(t);if(!m||Math.abs(m.b)>1e-6||Math.abs(m.c)>1e-6)continue;
  const bb=t.getBBox();if(!(bb.width>0))continue;const k=m.a,h=bb.height*k,x=bb.x*k+m.e,y=bb.y*m.d+m.f;T.push({t,k,s:t.textContent.trim(),h,box:{l:x+h*0.06,r:x+bb.width*k-h*0.06,t:y+h*0.2,b:y+h*0.8}})}
 if(!T.length)return;
 const sh=(b,dx,dy)=>({l:b.l+dx,r:b.r+dx,t:b.t+dy,b:b.b+dy});
 function cost(x,b){let s=ptsIn({l:b.l-0.4*u,r:b.r+0.4*u,t:b.t-0.4*u,b:b.b+0.4*u});
  for(const d of dots){/* 点（黒丸）のふちが文字にふれるときも重なりとみる */const ex=Math.max(b.l-d[0],0,d[0]-b.r),ey=Math.max(b.t-d[1],0,d[1]-b.b),rr=d[2]+0.35*u;if(ex*ex+ey*ey<rr*rr)s+=6};
  for(const o of T)if(o!==x){const ox=Math.min(b.r,o.box.r)-Math.max(b.l,o.box.l),oy=Math.min(b.b,o.box.b)-Math.max(b.t,o.box.t);if(ox>0&&oy>0)s+=20}
  if(b.l-x.h*0.06<vb.x||b.r+x.h*0.06>vb.x+vb.width||b.t-x.h*0.2<vb.y||b.b+x.h*0.2>vb.y+vb.height)s+=100;return s}
 const halo=x=>{const t=x.t;t.style.paintOrder='stroke';t.style.stroke='#fff';t.style.strokeWidth=(x.h/x.k*0.2).toFixed(2)+'px';t.style.strokeLinejoin='round';t.parentNode.appendChild(t)};
 const moveBy=(x,dx,dy)=>{const t=x.t,ux=dx/x.k,uy=dy/x.k;for(const el of [t,...t.querySelectorAll('tspan')])for(const [a,d] of [['x',ux],['y',uy]]){const v=el.getAttribute(a);if(v==null||!v.trim())continue;const parts=v.trim().split(/[\s,]+/).map(Number);if(parts.some(Number.isNaN))return false;el.setAttribute(a,parts.map(n=>+(n+d).toFixed(2)).join(' '))}x.box=sh(x.box,dx,dy);return true};
 const DIRS=[];for(let i=0;i<16;i++){const a=i*Math.PI/8;DIRS.push([Math.cos(a),Math.sin(a)])}
 const bad=T.map(x=>({x,c:cost(x,x.box)})).filter(o=>o.c>=2).sort((a,b)=>b.c-a.c);
 for(const {x} of bad){const c0=cost(x,x.box);if(c0<2)continue;
  if(/^[−\-]?\d+(\.\d+)?$/.test(x.s)){halo(x);continue}            /* 目盛りの数は動かさない */
  if(!x.t.hasAttribute('x')&&!x.t.querySelector('tspan[x]')){halo(x);continue}
  let best={c:c0,dx:0,dy:0,d:0};
  const isPt=/^[A-Z][′'’0-9]?$/.test(x.s);/* 点の名前は点のまわりを広く探す。角度・長さは印や辺から離れると意味が変わるので少しだけ */
  for(const f of (isPt?[0.15,0.3,0.45,0.6,0.8,1.0,1.25]:[0.12,0.25,0.4,0.55]))for(const [ux,uy] of DIRS){const dx=ux*f*x.h,dy=uy*f*x.h,c=cost(x,sh(x.box,dx,dy))+f*(isPt?0.8:2);if(c<best.c-0.01)best={c,dx,dy,d:f}}
  if(best.d&&best.c<c0){if(!moveBy(x,best.dx,best.dy)){halo(x);continue}}
  if(cost(x,x.box)>=2)halo(x)}
}
window.figLabelFix=function(root){if(!root)return;const list=root.tagName&&root.tagName.toLowerCase()==='svg'?[root]:root.querySelectorAll('svg');for(const s of list){try{fixOne(s)}catch(e){}}};
})();
