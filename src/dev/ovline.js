/* 開発用：図（SVG）の文字が、線・曲線・点・ほかの文字に重なっていないかを、実際に描いた位置で調べる。
   OVL.scan(svg) → [{text, kind, what}]（kind: line=線や曲線, point=点, text=ほかの文字, out=図の外） */
(function(){
const SKIP='defs,marker,clipPath,mask,pattern,symbol';
const vis=(el,W)=>{for(let e=el;e&&e.nodeType===1&&e.tagName.toLowerCase()!=='svg';e=e.parentNode){const c=W.getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden'||+c.opacity===0)return false}return true};
const paintOn=v=>v&&v!=='none'&&!/rgba\([^)]*,\s*0\)$/.test(v)&&v!=='transparent';
const light=(v,th=235)=>{const m=String(v).match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/);if(!m)return false;return (+m[1]+ +m[2]+ +m[3])/3>th};
function glyphBox(t){const r=t.getBoundingClientRect(),h=r.height;return {l:r.left+h*0.06,r:r.right-h*0.06,t:r.top+h*0.2,b:r.bottom-h*0.2,R:r}}
function scan(svg){
 const W=svg.ownerDocument.defaultView,out=[];const sr=svg.getBoundingClientRect();if(sr.width<3)return out;
 const texts=[...svg.querySelectorAll('text')].filter(t=>t.textContent.trim()&&!t.closest(SKIP)&&vis(t,W)).map(t=>{const c=W.getComputedStyle(t);
  const halo=paintOn(c.stroke)&&light(c.stroke)&&parseFloat(c.strokeWidth)>=0.1*parseFloat(c.fontSize);return {el:t,s:t.textContent.trim(),g:glyphBox(t),halo,dbg:c.stroke+'/'+c.strokeWidth}}).filter(x=>x.g.R.width>0.5);
 if(!texts.length)return out;
 for(const x of texts){const R=x.g.R;if(R.left<sr.left-1||R.right>sr.right+1||R.top<sr.top-1||R.bottom>sr.bottom+1)out.push({text:x,kind:'out',what:'図の外'})}
 for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){const a=texts[i].g,b=texts[j].g;const ox=Math.min(a.r,b.r)-Math.max(a.l,b.l),oy=Math.min(a.b,b.b)-Math.max(a.t,b.t);if(ox>0.8&&oy>0.8)out.push({text:texts[i],kind:'text',what:texts[j].s,other:texts[j]})}
 const shapes=[...svg.querySelectorAll('line,polyline,polygon,path,circle,ellipse,rect')].filter(e=>!e.closest(SKIP)&&!e.closest('text')&&vis(e,W));
 for(const e of shapes){const c=W.getComputedStyle(e),tag=e.tagName.toLowerCase();const eb=e.getBoundingClientRect();
  if(tag==='rect'&&eb.width*eb.height>0.85*sr.width*sr.height)continue;
  const near=texts.filter(x=>!(eb.right<x.g.l-3||eb.left>x.g.r+3||eb.bottom<x.g.t-3||eb.top>x.g.b+3));if(!near.length)continue;
  const m=e.getScreenCTM();if(!m)continue;const k=Math.sqrt(Math.abs(m.a*m.d-m.b*m.c))||1;
  const sw=paintOn(c.stroke)&&+c.strokeOpacity!==0?parseFloat(c.strokeWidth)||0:0;const fill=paintOn(c.fill)&&+c.fillOpacity!==0&&!light(c.fill);
  /* 小さい点（塗った小さい円） */
  if(tag==='circle'&&fill){const rr=(+e.getAttribute('r')||0)*k;if(rr<=6){const p=new DOMPoint(+e.getAttribute('cx')||0,+e.getAttribute('cy')||0).matrixTransform(m);
    for(const x of near){const g=x.g;if(p.x>g.l-rr&&p.x<g.r+rr&&p.y>g.t-rr&&p.y<g.b+rr)out.push({text:x,kind:'point',what:'点'})}continue}}
  if(!sw&&!fill)continue;let L=0;try{L=e.getTotalLength()}catch(_){continue}if(!(L>0))continue;
  const n=Math.min(6000,Math.ceil(L*k/0.7)),half=Math.max(sw*k/2,fill?0:0)*0.8;const hits=near.map(()=>0);
  for(let i=0;i<=n;i++){const q=e.getPointAtLength(L*i/n).matrixTransform(m);near.forEach((x,j)=>{const g=x.g;if(q.x>g.l-half&&q.x<g.r+half&&q.y>g.t-half&&q.y<g.b+half)hits[j]++})}
  const faint=sw&&(light(c.stroke,185)||+c.strokeOpacity<0.5||+c.opacity<0.5);near.forEach((x,j)=>{if(hits[j]>=3)out.push({text:x,kind:faint?'faint':'line',what:tag+(sw?'':'(塗り)')})})}
 return out}
/* 見本：重なった文字に赤い枠をつけた図の写し（文字の見た目をその場で書き写すので、どのページでも同じに見える） */
function sample(svg,hits){const W=svg.ownerDocument.defaultView,cl=svg.cloneNode(true);const src=[...svg.querySelectorAll('text')],dst=[...cl.querySelectorAll('text')];
 src.forEach((t,i)=>{const c=W.getComputedStyle(t);dst[i].setAttribute('style',(dst[i].getAttribute('style')||'')+';font-size:'+c.fontSize+';font-family:'+c.fontFamily+';font-style:'+c.fontStyle+';font-weight:'+c.fontWeight+';fill:'+c.fill)});
 const inv=svg.getScreenCTM();if(!inv)return cl.outerHTML;const iv=inv.inverse();const NS='http://www.w3.org/2000/svg';
 for(const h of hits){const g=h.text.g;const a=new DOMPoint(g.l,g.t).matrixTransform(iv),b=new DOMPoint(g.r,g.b).matrixTransform(iv);const r=svg.ownerDocument.createElementNS(NS,'rect');
  r.setAttribute('x',Math.min(a.x,b.x));r.setAttribute('y',Math.min(a.y,b.y));r.setAttribute('width',Math.abs(b.x-a.x));r.setAttribute('height',Math.abs(b.y-a.y));r.setAttribute('fill','none');r.setAttribute('stroke','red');r.setAttribute('stroke-opacity','0.7');r.setAttribute('vector-effect','non-scaling-stroke');r.setAttribute('stroke-width','1');cl.append(r)}
 const sr=svg.getBoundingClientRect();cl.setAttribute('width',Math.round(sr.width));cl.setAttribute('height',Math.round(sr.height));return cl.outerHTML}
window.OVL={scan,sample};
})();
