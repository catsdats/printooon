/* 更新履歴：ヘッダーの小さなリンクから開く。LOG は新しい順。 */
const jp=d=>{const [y,m,dd]=d.slice(0,10).split('-');return `${y}年${+m}月${+dd}日 ${+d.slice(11,13)}:${d.slice(14)}`};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function setup(){
 const header=document.querySelector('.app-header');if(!header||!LOG.length||document.querySelector('.cl-link'))return;
 const btn=el('button','cl-link no-print','更新履歴');btn.type='button';btn.setAttribute('aria-haspopup','dialog');
 const dlg=el('dialog','cl-dialog no-print');dlg.setAttribute('aria-labelledby','cl-title');
 const head=el('div','cl-head');const h=el('h2',null,'更新履歴');h.id='cl-title';const close=el('button','cl-close','閉じる');close.type='button';head.append(h,close);
 const now=el('p','cl-now','いまの版：'+jp(LOG[0].date)+' の更新');
 const list=el('div','cl-list');
 for(const e of LOG){const box=el('section','cl-entry');box.append(el('p','cl-date',jp(e.date)));const ul=el('ul');for(const it of e.items)ul.append(el('li',null,it));box.append(ul);list.append(box)}
 dlg.append(head,now,list);document.body.append(dlg);
 const open=()=>{if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');list.scrollTop=0};
 const shut=()=>{if(dlg.close)dlg.close();else dlg.removeAttribute('open')};
 btn.addEventListener('click',open);close.addEventListener('click',shut);
 dlg.addEventListener('click',ev=>{if(ev.target===dlg)shut()});
 header.append(btn);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
