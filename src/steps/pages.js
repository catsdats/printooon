/* ===== 解答ページ（解答と途中式）をつくる ===== */
const KStepsPages=(function(){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/[\s=]/g,'').replace(/-/g,'−');
/* 1問ぶんの途中式（HTML） */
function stepsFor(it){
 let r={ok:false};
 try{r=KSteps.solve({u:it.u,s:it.s,ins:it.ins||'',q:it.q,a:it.a,hint:it.hint})}catch(e){r={ok:false}}
 if(!r.ok)return {ok:false,html:''};
 let lines=r.lines.slice();
 const ansP=plain(it.a);
 // 最後の行が答えと同じなら、答えの行にまかせる
 const last=lines[lines.length-1];
 if(last&&(last.k==='expr'||last.k==='eq'||last.k==='eqv')&&plain(last.h)===ansP)lines.pop();
 else if(last&&(last.k==='eq'||last.k==='eqv')&&plain(last.h).replace(/^[a-z]/,'')===ansP.replace(/^[a-z]/,''))lines.pop();
 const html=lines.map(l=>l.k==='note'?'<div class="st-line st-note">'+l.h+'</div>':l.k==='expr'?'<div class="st-line"><span class="st-eq">=</span> '+l.h+'</div>':'<div class="st-line">'+l.h+(l.tag?'<span class="st-tag">…'+l.tag+'</span>':'')+'</div>').join('');
 return {ok:true,html,n:lines.length};
}
function boxHtml(it){
 if(it.heading)return '<div class="st-box st-heading">'+it.heading+'</div>';
 const st=stepsFor(it);
 /* 「… =」で終わる計算問題は、途中式の「=」と重ならないように末尾の「=」を外す */
 let q=String(it.q).replace(/\s*=\s*$/,'');if(globalThis.eqNoWrap)q=globalThis.eqNoWrap(q);
 return '<div class="st-box"><div class="st-q"><span class="st-no">'+esc(it.label)+'</span> '+q+'</div>'+(st.html?'<div class="st-steps">'+st.html+'</div>':'')+'<div class="st-ans"><span class="st-ans-mark">答</span> '+it.a+'</div></div>';
}
/* 実際の大きさで測りながら、2段組のページに詰める */
function render(items,headerHtml,sheetClass){
 if(typeof document==='undefined')return null;
 const host=document.createElement('div');
 host.style.cssText='position:fixed;left:-4000px;top:0;visibility:hidden;pointer-events:none;';
 host.id='print-container-measure';document.body.appendChild(host);
 const pages=[];
 const newPage=(i)=>{
  const sh=document.createElement('div');sh.className='sheet answer-sheet step-sheet '+(sheetClass||'');
  sh.innerHTML=headerHtml(i)+'<div class="st-cols"><div class="st-col"></div><div class="st-col"></div></div>';
  host.appendChild(sh);
  const cs=getComputedStyle(sh);const inner=sh.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  const head=sh.querySelector('.sheet-header');const hh=head?head.offsetHeight+parseFloat(getComputedStyle(head).marginBottom||0):0;
  const avail=inner-hh-6;const cols=sh.querySelector('.st-cols');cols.style.height=avail+'px';
  return {sh,cols:[...sh.querySelectorAll('.st-col')],avail};
 };
 try{
  let pg=newPage(0),ci=0;pages.push(pg);
  for(const it of items){
   const tmp=document.createElement('div');tmp.innerHTML=boxHtml(it);const box=tmp.firstChild;
   for(let guard=0;guard<6;guard++){
    const col=pg.cols[ci];col.appendChild(box);
    if(col.scrollHeight<=pg.avail+1||col.children.length===1)break;
    col.removeChild(box);
    const carry=col.lastElementChild&&col.lastElementChild.classList.contains('st-heading')&&col.children.length>1?col.lastElementChild:null;
    if(carry)col.removeChild(carry);
    if(ci===0)ci=1;else{pg=newPage(pages.length);pages.push(pg);ci=0}
    if(carry)pg.cols[ci].appendChild(carry);
   }
  }
  // 見出しだけが段の最後に残らないように
  return pages.map(p=>{p.cols[0].parentNode.style.height='';return p.sh.outerHTML});
 }finally{host.remove()}
}
return {render,stepsFor};
})();
if(typeof module!=='undefined')module.exports=KStepsPages;
