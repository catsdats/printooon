/* ===== 計算以外の単元：アプリへの組み込み（単元プリント・まとめテスト・生徒ごと） ===== */
const KT_MAP=new Map(TOPICS.map(t=>[t.id,t]));
const KT_DIFF={easy:'基礎',medium:'標準',hard:'発展'};
const KT_WORD=new Set(['t1_eqword','t2_simword','t3_quadword']);
const $k=id=>document.getElementById(id);
const ktIs=id=>KT_MAP.has(id);
const ktMode=()=>($k('practice-mode')||{}).value;
const ktUnit=()=>($k('unit')||{}).value;
const ktActive=()=>ktIs(ktUnit())&&(ktMode()==='standard'||ktMode()==='review');

/* 1問つくる（作れないときは作り直す） */
function ktMake(t,s,d){for(let i=0;i<400;i++){let p=null;try{p=s.gen(d)}catch(e){p=null}if(p&&p.q)return Object.assign({},p,{unit:t.id,skill:s.id,skillLabel:s.label,d})}throw new Error(t.label+'（'+s.label+'）の問題を作れませんでした。もう一度お試しください。')}
const ktKey=p=>p.q+'|'+(p.fig||'');

/* ---------- 既存の単元一覧へ登録 ---------- */
function ktRegister(){
 if(typeof SkillUnits==='undefined')return;
 for(const t of TOPICS){
  if(!SkillUnits.some(u=>u.id===t.id))SkillUnits.push({id:t.id,label:t.label,grade:t.grade,height:40,topic:true,
   skills:t.skills.map(s=>({id:s.id,label:s.label,why:s.why,generate:diff=>{const p=ktMake(t,s,LV(diff));const S=x=>strip(x).replace(/\^2/g,'²').replace(/\^3/g,'³');return {q:S(p.q),a:S(p.a),topic:true}}}))});
  try{if(!practiceScopes[t.id])practiceScopes[t.id]=[]}catch(e){}
 }
 /* 学年ごと：計算の単元のあとに並べる */
 const order=['中1','中2','中3'];
 SkillUnits.sort((a,b)=>order.indexOf(a.grade)-order.indexOf(b.grade)||(a.topic?1:0)-(b.topic?1:0));
 const sel=$k('unit');
 if(sel){for(const g of order){const mine=TOPICS.filter(t=>t.grade===g&&!sel.querySelector('option[value="'+t.id+'"]'));if(!mine.length)continue;
   const same=[...sel.options].filter(o=>o.text.startsWith(g+'｜'));let after=same[same.length-1]||null;
   for(const t of mine){const o=document.createElement('option');o.value=t.id;o.textContent=g+'｜'+t.label;if(after)after.after(o);else sel.append(o);after=o}}}
}

/* ---------- 用紙をつくる ---------- */
const KT_PAGE_BODY=226;   /* 見出しを除いた本文の高さ（mm）。実際の画面では測って決める */
const KT_FIG=1.3;        /* 図の拡大率（B5に縮めても文字が読める大きさ） */
function ktFigHtml(svg,scale,draw){if(!svg)return '';if(!/^<svg/.test(svg))return svg;let mmU=0;
 let out=svg.replace(/width="([\d.]+)mm" height="([\d.]+)mm" style="width:[\d.]+mm;height:[\d.]+mm"/,(m,w,h)=>{let k=scale;const maxW=draw?136:82,W=+w*k;if(W>maxW)k=maxW/+w;const H=+h*k;const maxH=draw?124:66;if(H>maxH)k=Math.min(k,maxH/+h);const vb=/viewBox="[-\d.]+ [-\d.]+ ([\d.]+)/.exec(svg);if(vb)mmU=+w*k/+vb[1];return 'width="'+r1(+w*k)+'mm" height="'+r1(+h*k)+'mm" style="width:'+r1(+w*k)+'mm;height:'+r1(+h*k)+'mm"'});
 /* 図を大きくしても、図の中の文字は本文と同じくらいまでにとどめる */
 if(mmU>0){const cap=draw?4.3:4.6;out=out.replace(/font-size="([\d.]+)"/g,(m,f)=>+f*mmU>cap?'font-size="'+(Math.round(cap/mmU*100)/100)+'"':m)}
 return out}
function ktFigSize(html){const m=/width="([\d.]+)mm" height="([\d.]+)mm"/.exec(html||'');if(m)return [+m[1],+m[2]];if(/kt-table/.test(html||'')){const rows=(html.match(/<tr>/g)||[]).length;return [90,rows*8+2]}return [0,0]}
function ktWork(p){if(p.space==='proof')return 0;if(p.draw)return 6;const base=KT_WORD.has(p.unit)?30:22;return base+p.d*(KT_WORD.has(p.unit)?5:7)}
function ktSlots(p){
 if(p.space==='proof'||p.draw)return '';
 let labs=p.blanks&&p.blanks.length?p.blanks.slice():null;
 if(labs&&labs.length===1&&/^答え?$/.test(labs[0]))labs=null;
 if(!labs){const m=strip(p.q).match(/\((\d)\)/g);if(m&&m.length>1){const n=Math.max(...m.map(x=>+x[1]));labs=range(1,n).map(i=>'('+i+')')}}
 if(!labs)return '<div class="kt-ans"><span class="kt-slot"><span class="kt-lab">答</span><span class="kt-box kt-box-w"></span></span></div>';
 /* 文で答える問題（逆・反例など）は、答えごとに横いっぱいの線を引く */
 let LN=p.lines;if(!LN){/* 答えが長い文や式になる問題も、横いっぱいの線にする */const a=strip(p.a||'').replace(/\((\d)\)|[ア-ン]：|逆：/g,'').replace(/\s+/g,'');if(a.length/labs.length>16||/番目と/.test(a)||labs.some(l=>/条件|理由|説明|逆/.test(l)))LN=1}
 if(LN){const n=Math.max(1,+LN||1);return '<div class="kt-ans kt-ans-l">'+labs.map(l=>'<div class="kt-slot-l"><span class="kt-lab">'+l+'</span><span class="kt-lines">'+'<span class="kt-box kt-box-l"></span>'.repeat(n)+'</span></div>').join('')+'</div>'}
 return '<div class="kt-ans">'+labs.map(l=>'<span class="kt-slot"><span class="kt-lab">'+l+'</span><span class="kt-box"></span></span>').join('')+'</div>';
}
function ktSup(h){return String(h==null?'':h).replace(/(cm|mm|km|m)<sup>2<\/sup>/g,'$1²').replace(/(cm|mm|km|m)<sup>3<\/sup>/g,'$1³')}
function ktTight(h){return String(h).split(/(<[^>]+>)/g).map((t,i)=>i%2?t:t.replace(/([ぁ-んァ-ヶ一-龥々]) (?=[ぁ-んァ-ヶ一-龥々])/g,'$1').replace(/([ぁ-んァ-ヶ一-龥々、。]) ([0-9][0-9,.]*%?) ?(?=[ぁ-んァ-ヶ一-龥々、。%°]|g\b|kg|mL|L\b|cm|mm|km|m\b|m[²³]|ha\b)/g,'$1$2').replace(/([0-9]) (?=[円人点個本枚冊倍])/g,'$1').replace(/([0-9](?:%|°|cm[²³]?|mm|km|kg|mL|m[²³]?|g|L|点|円|人|個|本|枚|冊|分|秒|時間|日|回|倍|番目|通り)) (?=[ぁ-んァ-ヶ一-龥々、。])/g,'$1')).join('')}
function ktQItem(p,n){
 let fig=p.fig||'',wide=!!p.wide;
 /* かき込む図（作図・グラフをかく・箱ひげ図をかく）は大きく、問題文の下に広くとる */
 const scale=p.draw?1.8:KT_FIG;fig=ktFigHtml(fig,scale,!!p.draw);const [fw]=ktFigSize(fig);
 if(fw>78||/kt-table/.test(fig)&&fw>70)wide=true;
 let q=ktTight(ktSup(p.q)).replace(/。\s*\((\d)\)/g,'。<br>($1)').replace(/）\s+\((\d)\)/g,'）<br>($1)');if(/<br>\(1\)/.test(q))q=q.replace(/([^>])\s+\(([2-9])\)\s/g,'$1<br>($2) ');if(wide&&fig)q=q.replace(/右の(図|表)/g,'下の$1');
 const work=ktWork(p),proof=p.space==='proof'?'<div class="kt-proofbox"><span>証明</span></div>':'';
 const left='<div class="kt-left"><div class="kt-q">'+q+'</div>'+(wide&&fig?'<div class="kt-fig kt-fig-wide">'+fig+'</div>':'')+(work?'<div class="kt-work" style="min-height:'+work+'mm"></div>':'')+ktSlots(p)+'</div>';
 return '<div class="kt-item'+(p.space==='proof'?' kt-item-proof':'')+'" data-skill="'+p.skill+'"><div class="kt-num">'+n+'</div><div class="kt-main"><div class="kt-row">'+left+(!wide&&fig?'<div class="kt-fig">'+fig+'</div>':'')+'</div>'+proof+'</div></div>';
}
function ktAItem(p,n){
 const afig=p.afig?ktFigHtml(p.afig,1.15):'';
 /* 横に長く背の低い図（箱ひげ図・数直線など）は、説明の横に置くと説明が細い列で何度も折り返すので、説明の下に置く */
 const [fw,fh]=ktFigSize(afig),below=afig&&fw>=60&&fh<=fw*.6;
 return '<div class="kt-item kt-aitem"><div class="kt-num">'+n+'</div><div class="kt-main"><div class="kt-a">答え　'+ktSup(below?String(p.a).replace(/右の図/g,'下の図'):p.a)+'</div><div class="kt-row"><div class="kt-left kt-ex">'+ktSup(p.ex)+'</div>'+(afig&&!below?'<div class="kt-fig">'+afig+'</div>':'')+'</div>'+(below?'<div class="kt-fig kt-fig-wide">'+(fh<=fw*.35?ktFigHtml(p.afig,2,true):afig)+'</div>':'')+'</div></div>';
}
/* 測れない環境（テストなど）での高さの見積もり（mm） */
function ktEstimate(html,answer){
 const d=document.createElement('div');d.innerHTML=html;const figs=[...d.querySelectorAll('.kt-fig')];
 let fh=0,fw=0,wideH=0;figs.forEach(f=>{const [w,h]=ktFigSize(f.innerHTML);if(f.classList.contains('kt-fig-wide'))wideH+=h+3;else{fh=Math.max(fh,h);fw=Math.max(fw,w)}});
 const textEl=d.querySelector(answer?'.kt-ex':'.kt-q');const txt=textEl?textEl.innerHTML.replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,''):'';
 const width=176-(fw?fw+6:0),per=Math.max(10,Math.floor(width/(answer?4.3:4.5)));
 const lines=txt.split('\n').reduce((s,l)=>s+Math.max(1,Math.ceil(l.length/per)),0)+(/class="frac"/.test(html)?1:0);
 const lh=answer?6.9:7.4;let left=lines*lh+wideH;
 const work=d.querySelector('.kt-work');if(work)left+=parseFloat(work.style.minHeight)||0;
 if(d.querySelector('.kt-ans'))left+=10;if(answer)left+=8;
 let h=Math.max(left,fh+2)+6;if(d.querySelector('.kt-proofbox'))h+=86;return h;
}
function ktHeader(title,meta,answer){
 return '<div class="sheet-header"><div class="title">'+title+'</div><div class="drill-meta">'+meta+'</div>'+(answer?'':'<div class="drill-name">日付：____月____日　名前：________________　点数：________</div>')+'</div>';
}
function ktSheet(cls,title,meta,answer){const s=document.createElement('div');s.className='sheet kt-sheet '+cls;s.innerHTML=ktHeader(title,meta,answer)+'<div class="kt-body"></div>';return s}
let ktStage=null;
function ktStageHost(){if(!ktStage){ktStage=document.createElement('div');ktStage.className='kt-stage';ktStage.style.cssText='position:fixed;left:-30000px;top:0;width:210mm;visibility:hidden;pointer-events:none;z-index:-1';}if(!ktStage.isConnected)document.body.append(ktStage);return ktStage}
/* 用紙に積む。ok=false なら入らなかった */
function ktPacker(make,fill){
 const host=ktStageHost();const pages=[];let cur=null,used=0,count=0,measure=null;
 function open(){cur=make(pages.length);host.append(cur);pages.push(cur);used=0;count=0;
  const sh=cur.getBoundingClientRect().height,bd=cur.querySelector('.kt-body');measure=sh>50&&bd.clientHeight>50?bd:null}
 return {pages,
  add(html,answer,allowNew){
   if(!cur)open();
   const body=cur.querySelector('.kt-body');const w=document.createElement('div');w.innerHTML=html;const el=w.firstElementChild;
   const tryHere=()=>{body.append(el);if(measure){if(measure.scrollHeight<=measure.clientHeight+1)return true;el.remove();return false}
    const h=ktEstimate(html,answer);if(used+h<=KT_PAGE_BODY){used+=h;return true}el.remove();return false};
   if(tryHere()){count++;return true}
   if(count===0){body.append(el);count++;used=KT_PAGE_BODY;return true}  /* 1問で1ページを超えるときはそのまま */
   /* 前のページにあいている所があれば、そこに入れる（大きな余白を残したまま用紙を増やさない） */
   if(fill&&measure)for(const pg of pages){if(pg===cur)continue;const bd=pg.querySelector('.kt-body');if(!bd||bd.clientHeight<=50)continue;bd.append(el);if(bd.scrollHeight<=bd.clientHeight+1)return true;el.remove()}
   if(!allowNew(pages.length))return false;
   open();return this.add(html,answer,()=>false);
  },
  done(){/* 描いた図の文字が線や点に重なっていたら直す（実際の配置が測れるときだけ） */if(measure&&window.figLabelFix)pages.forEach(p=>window.figLabelFix(p));
   /* 用紙の下が大きく空いたときは、その用紙の最後の証明の枠をのばして、書く場所にする */
   if(measure)pages.forEach(pg=>{const bd=pg.querySelector('.kt-body');if(!bd)return;const boxes=bd.querySelectorAll('.kt-proofbox');if(!boxes.length)return;const box=boxes[boxes.length-1];const its=[...bd.querySelectorAll('.kt-item')];if(!its.length||!its[its.length-1].contains(box))return;
    const mm=bd.clientHeight/(parseFloat(getComputedStyle(bd).height)||bd.clientHeight)||1;const free=bd.getBoundingClientRect().bottom-its[its.length-1].getBoundingClientRect().bottom;const px1mm=box.getBoundingClientRect().height/84||3.78;const add=free-6*px1mm;if(add>12*px1mm){const h0=box.getBoundingClientRect().height;box.style.height=((h0+add)/px1mm).toFixed(1)+'mm';if(bd.scrollHeight>bd.clientHeight+1)box.style.height=(h0/px1mm).toFixed(1)+'mm'}});pages.forEach(p=>p.remove());return pages}};
}

/* 出す問題の順番（候補を作る関数を返す） */
function ktPlan(t,mode,skillId,diff){
 const skills=t.skills;
 if(mode==='review'){
  /* 画面の「テストの構成」で選んだ難易度だけで出す（例：標準なら、すべて標準の問題） */
  /* 「まとめテストの出題範囲」でチェックした内容だけを出す（未習の内容を外せるように） */
  let pick=skills;try{const on=reviewSelections.get(t.id);if(on&&on.size){const f=skills.filter(x=>on.has(x.id));if(f.length)pick=f}}catch(e){}
  const d=LV(diff);let bag=[];return ()=>{if(!bag.length)bag=shuffle(pick);return {s:bag.shift(),d}};
 }
 const d=LV(diff);
 if(skillId&&skillId!=='all'){const s=skills.find(x=>x.id===skillId)||skills[0];return ()=>({s,d})}
 let bag=[];return ()=>{if(!bag.length)bag=shuffle(skills);return {s:bag.shift(),d}};
}
function ktCollect(t,mode,skillId,diff,target){
 /* target: {pages:n} か {count:n}。問題を作って用紙に入るだけ選ぶ */
 const next=ktPlan(t,mode,skillId,diff);const seen=new Set(),list=[];
 const want=target.count||60;let miss=0;
 while(list.length<want&&miss<80){const {s,d}=next();const p=ktMake(t,s,d);const k=ktKey(p);if(seen.has(k)){miss++;continue}seen.add(k);list.push(p)}
 if(mode==='review')list.sort((a,b)=>a.d-b.d);
 return list;
}
function ktRender(){
 window.__kaiQtyNote='';
 const t=KT_MAP.get(ktUnit()),mode=ktMode()==='review'?'review':'standard';
 const diff=$k('diff_level').value,skillSel=$k('skill'),skillId=mode==='standard'&&skillSel?skillSel.value:'all';
 const sk=t.skills.find(s=>s.id===skillId);
 const qv=$k('page-quantity').value,manual=qv==='manual';
 let pagesWanted=manual?99:Math.max(1,Number(qv)||1),countWanted=0;
 if(manual){countWanted=Number($k('custom-count').value);if(!Number.isInteger(countWanted)||countWanted<1||countWanted>300)throw new Error('問題数は1〜300の整数で指定してください。');countWanted=Math.min(countWanted,60)}
 const sets=Math.max(1,Number($k('set_count').value)||1),box=$k('print-container');box.innerHTML='';
 const title=t.label;
 const what=mode==='review'?'まとめテスト・'+KT_DIFF[diff]:(sk?sk.label:'単元全体')+'・'+KT_DIFF[diff];
 for(let set=0;set<sets;set++){
  const cands=ktCollect(t,mode,skillId,diff,manual?{count:countWanted}:{pages:pagesWanted});
  /* 問題用紙 */
  const every=(mode==='review'||skillId==='all')&&!manual,covered=new Set();/* まとめテストも同じ */
  const qp=ktPacker(i=>ktSheet('question-sheet kt-q-sheet',title,t.grade+'　'+what+(sets>1?'　セット'+(set+1):'')+'<span class="kt-pg"></span>',false),every);
  const used=[];let skip=0;
  /* 単元全体では、どの小単元も1問は出す。入りきらないときは用紙を増やす（問題をはぶかない） */
  for(const p of cands){if(manual&&used.length>=countWanted)break;
   const ok=qp.add(ktQItem(p,used.length+1).replace('<div class="kt-item','<div data-ui="'+used.length+'" class="kt-item'),false,n=>n<pagesWanted||(every&&!covered.has(p.skill)&&n<pagesWanted+3));
   if(ok){used.push(p);covered.add(p.skill)}else{if(++skip>=3)break}}
  if(!used.length)throw new Error('問題を作れませんでした。');
  const qpages=qp.done();
  /* 前のページに入れた問題があるときは、上から順に番号を付け直し、解答もその順にする */
  if(every){const order=[];qpages.forEach(pg=>pg.querySelectorAll('.kt-item[data-ui]').forEach(el=>order.push(el)));
   if(order.length===used.length&&order.some((el,i)=>Number(el.dataset.ui)!==i)){const re=order.map(el=>used[Number(el.dataset.ui)]);order.forEach((el,i)=>{const nm=el.querySelector('.kt-num');if(nm)nm.textContent=String(i+1)});used.splice(0,used.length,...re)}}
  if(every&&qpages.length>pagesWanted)window.__kaiQtyNote='この単元の内容が'+pagesWanted+'枚に入らないので、'+qpages.length+'枚にしました。';
  /* 解答用紙 */
  const ap=ktPacker(i=>ktSheet('answer-sheet kt-a-sheet','解答・解説',title+'　'+what+(sets>1?'　セット'+(set+1):'')+'<span class="kt-pg"></span>',true));
  used.forEach((p,i)=>ap.add(ktAItem(p,i+1),true,()=>true));
  const apages=ap.done();
  [qpages,apages].forEach(list=>list.forEach((pg,i)=>{const s=pg.querySelector('.kt-pg');if(s&&list.length>1)s.textContent='　（'+(i+1)+' / '+list.length+'）'}));
  qpages.concat(apages).forEach(pg=>box.append(pg));
 }
 try{latestTiming={layout:{pagePlan:[]},kt:true}}catch(e){}
 return true;
}

/* ---------- 画面の表示をこの単元に合わせる ---------- */
function ktSkillOptions(){
 const unit=ktUnit(),t=KT_MAP.get(unit),s=$k('skill');if(!t||!s)return;
 if(s.dataset.unit!==unit){s.innerHTML='<option value="all">単元全体（いろいろな形をまぜる）</option><optgroup label="練習する内容をしぼる">'+t.skills.map(x=>'<option value="'+x.id+'">'+x.label+'</option>').join('')+'</optgroup>';s.value='all';s.dataset.unit=unit}
}
function ktReviewText(on,diff){
 /* まとめテストの説明は計算の単元向けなので、図形などの単元ではこの単元に合う文にする */
 const box=$k('review-settings');if(!box)return;const h=box.querySelector('p.field-hint');
 if(h){if(!h.dataset.orig)h.dataset.orig=h.textContent;h.textContent=on?'未習の内容はチェックを外してください。':h.dataset.orig}
 const plan=$k('review-plan');if(plan&&on)plan.textContent=KT_DIFF[diff]+'の問題だけで、チェックした内容を1問以上ずつ出します。入りきらないときは用紙を増やします。'
}
function ktPaint(){
 if(!ktActive()){document.body.classList.remove('kt-on');ktReviewText(false);return}
 ktReviewText(ktMode()==='review',$k('diff_level').value);
 document.body.classList.add('kt-on');
 const t=KT_MAP.get(ktUnit()),mode=ktMode(),diff=$k('diff_level').value,skill=$k('skill');
 ktSkillOptions();
 const sk=t.skills.find(s=>skill&&s.id===skill.value);
 const hint=$k('skill-hint');if(hint)hint.textContent=sk?sk.why+'。この内容だけを出します。':'この単元の問題（'+t.skills.map(s=>s.label).join('・')+'）をまぜて出します。';
 const qv=$k('page-quantity').value;
 const amount=qv==='manual'?Math.min(60,Number($k('custom-count').value)||0)+'問':qv+'ページ分';
 const r=$k('recipe');if(r&&!r.dataset.kai)r.textContent=t.grade+'｜'+t.label+'・'+(mode==='review'?'まとめテスト':(sk?sk.label:'単元全体')+'・'+KT_DIFF[diff])+' · '+amount+' × '+$k('set_count').value+'セット';
 const qh=$k('quantity-hint');if(qh)qh.textContent=qv==='manual'?'図や文章題は1問が大きいので、入りきらない分は次のページに続きます（60問まで）。':'図・文章題・書きこむ余白の大きさに合わせて、'+(qv==='1'?'1ページ':qv+'ページ')+'に入るだけ出します。解答と解説は別のページです。';
 const tt=$k('ticket-title'),td=$k('ticket-details'),bs=$k('bench-symbol');
 if(tt)tt.textContent=t.label+' · '+(mode==='review'?'まとめテスト':'単元別練習');
 if(td)td.textContent=t.grade+' / '+KT_DIFF[diff]+' / '+amount+' × '+$k('set_count').value+'セット';
 if(bs)bs.textContent=t.sym;
 const dl=$k('diff_level');if(dl&&dl.options.length>=3)['基礎：教科書の例題レベル','標準：教科書の章末・入試の小問レベル','発展：入試の大問の後半レベル'].forEach((x,i)=>dl.options[i].text=x);
}
function ktHook(){
 if(window.__ktHooked)return;window.__ktHooked=true;
 const gw=generateWorksheet;generateWorksheet=function(){return ktActive()?ktRender():gw.apply(this,arguments)};
 const gr=generateReviewWorksheet;generateReviewWorksheet=function(){return ktActive()?ktRender():gr.apply(this,arguments)};
 const to=toggleOptions;toggleOptions=function(){if(ktActive()||ktIs(ktUnit())){ktSkillOptions();try{$k('op_type').disabled=true}catch(e){}return}return to.apply(this,arguments)};
 try{const ts=showTimingSummary;showTimingSummary=function(){if(ktActive()){const x=$k('time-summary');if(x)x.textContent='';return}return ts.apply(this,arguments)}}catch(e){}
 try{const pe=practiceEmptyCells;practiceEmptyCells=function(l){if(!l||ktActive())return 0;return pe.apply(this,arguments)}}catch(e){}
 try{const qo=quantityOutline;quantityOutline=function(){if(ktActive())return [];return qo.apply(this,arguments)}}catch(e){}
 try{const rq=resolveQuantity;resolveQuantity=function(){if(ktActive())return;return rq.apply(this,arguments)}}catch(e){}
 ktWrapSync();
}
function ktWrapSync(){const prev=syncSettings;if(prev&&prev.__kt)return;const f=function(){let err=null;try{prev.apply(this,arguments)}catch(e){err=e}try{ktPaint()}catch(e){}if(err&&!ktActive())throw err};f.__kt=true;syncSettings=f}
try{ktRegister();ktHook();}catch(e){console.error(e)}
const ktLate=()=>setTimeout(()=>{try{ktWrapSync();ktPaint()}catch(e){}},200);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ktLate);else ktLate();
window.KaiTopics={TOPICS,isTopic:ktIs,render:ktRender,paint:ktPaint};
