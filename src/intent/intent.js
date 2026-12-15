/* 「どんなプリント？」：一言の説明から、プリントの種類・単元・難しさ・量を決める。
   parse は画面に触らない（node でテストできる）。apply は今ある設定の部品を動かす。 */
(function(root){
'use strict';
const DIFF_NAME={easy:'基礎',medium:'標準',hard:'発展'};
const MODE_NAME={standard:'単元別練習',review:'まとめテスト'};
const BASIC_NAME={add:'足し算',subtract:'引き算',multiply:'掛け算',divide:'割り算'};
const KANJI_NUM={'一':'1','二':'2','三':'3','１':'1','２':'2','３':'3'};

function norm(text){
 let t=String(text||'');
 try{t=t.normalize('NFKC')}catch(e){}
 t=t.replace(/[\s　]+/g,' ').trim();
 t=t.replace(/(中学?|中学校)\s*([一二三])\s*年?/g,(m,a,b)=>'中'+KANJI_NUM[b]);
 t=t.replace(/中学?\s*([123])\s*年?(生)?/g,'中$1');
 t=t.replace(/(^|[^0-9中])([123一二三])年生?/g,(m,a,b)=>a+'中'+(KANJI_NUM[b]||b));
 t=t.replace(/[²]/g,'2').replace(/[ＸｘＹｙ]/g,c=>c.normalize('NFKC'));
 return t;
}

/* 単元の言いかえ。上から順に調べる（長い言い回しを先に）。
   to: 単元の id、または学年で決める関数。word: 文章題・利用・グラフが付いたときの単元。 */
const RULES=[
 [/素因数分解|整数の性質|素数/,'integer'],
 [/比例式/,'equation',{scope:'ratio_form'}],
 [/連立/,'simultaneous',{word:'t2_simword'}],
 [/[二2]次方程式/,'quadratic',{word:'t3_quadword'}],
 [/[一1]次方程式/,'equation',{word:'t1_eqword'}],
 [/[二2]乗に比例|y ?= ?a ?x ?\^?2|ax\^?2|放物線/,'square_function',{word:'t3_parab'}],
 [/[一1]次関数/,'linear_function',{word:'t2_linf'}],
 [/反比例/,'inverse',{word:'t1_propg'}],
 [/比例/,'proportion',{word:'t1_propg'}],
 [/方程式/,g=>g==='中2'?'simultaneous':g==='中3'?'quadratic':'equation',{word:g=>g==='中2'?'t2_simword':g==='中3'?'t3_quadword':'t1_eqword'}],
 [/関数/,g=>g==='中2'?'linear_function':g==='中3'?'square_function':'proportion',{word:g=>g==='中2'?'t2_linf':g==='中3'?'t3_parab':'t1_propg'}],
 [/正負|正の数|負の数|符号/,'positive_negative'],
 [/文字と式|文字式/,'algebra'],
 [/等式の変形|式の変形/,'transform'],
 [/因数分解/,'factorization'],
 [/展開|乗法公式/,'expansion'],
 [/式の計算|多項式|単項式/,'polynomial'],
 [/平方根|ルート|√|根号/,'root'],
 [/おうぎ形|扇形|作図|平面図形|図形の移動/,'t1_plane'],
 [/空間図形|体積|表面積|立体|投影図/,'t1_solid'],
 [/箱ひげ|四分位/,'t2_box'],
 [/代表値|度数分布|ヒストグラム/,'t1_data'],
 [/データ|資料の活用/,g=>g==='中2'?'t2_box':'t1_data'],
 [/円周角/,'t3_circ'],
 [/三平方|ピタゴラス/,'t3_pyth'],
 [/相似/,'t3_sim'],
 [/標本/,'t3_sample'],
 [/確率/,'t2_prob'],
 [/合同|証明/,'t2_proof'],
 [/平行線|多角形|内角|外角|角度/,'t2_angle'],
 [/[二2]等辺三角形|平行四辺形|三角形と四角形|四角形/,'t2_quad'],
];
const WORD_RE=/文章題|利用|グラフ|応用問題/;
/* 練習範囲の言いかえ（範囲の名前に出ない言葉） */
const SCOPE_ALIAS=[[/足し算|引き算|たし算|ひき算/,'加法'],[/かけ算|掛け算|わり算|割り算/,'乗法'],[/分数|小数/,'分数'],[/ルートの計算|√の計算|根号の計算/,'根号を含む計算']];

const EASY=/苦手|にがて|基礎|基本|やさし|易し|簡単|かんたん|初歩|入門|導入|はじめて|初めて|つまず/;
const HARD=/発展|応用|難し|むずかし|難問|ハイレベル|上位|得意|できる子|トップ|チャレンジ|上級/;
const MEDIUM=/標準|ふつう|普通/;
const REVIEW=/テスト|まとめ|確認|定着|復習|おさらい/;
const TORITSU=/都立|入試|受験/;
const MOCK=/予想|模試|通し|総復習|総まとめ|本番|大問[1１]\s*[〜~～-]\s*[5５]|50分|全部/;
const BASIC=/たっぷり|四則|小学/;
const DRILL=/たっぷり|大量|ドリル|反復|ぎっしり/;
/* たっぷり計算（中学の計算）の種類。単元と練習範囲から選ぶ */
const JH={positive_negative:t=>/足し算|引き算|加法|減法/.test(t)?'jh_pn_addsub':/掛け算|割り算|かけ算|わり算|乗法|除法|累乗/.test(t)?'jh_pn_muldiv':'jh_pn_order',
 algebra:'jh_alg',equation:'jh_eq',polynomial:t=>/単項式|乗法|除法|掛け|割り/.test(t)?'jh_mono':'jh_poly',expansion:'jh_exp',factorization:'jh_fac',root:'jh_root',quadratic:'jh_quad'};
const JH_NAME={jh_pn_addsub:'正負の数（足し算・引き算）',jh_pn_muldiv:'正負の数（掛け算・割り算・累乗）',jh_pn_order:'正負の数（四則の混じった計算）',jh_alg:'文字式（一次式の計算）',jh_eq:'一次方程式',jh_poly:'多項式の加法・減法',jh_mono:'単項式の乗法・除法',jh_exp:'展開',jh_fac:'因数分解',jh_root:'平方根の計算',jh_quad:'二次方程式'};
const BASIC_OP=[[/足し算|たし算/,'add'],[/引き算|ひき算/,'subtract'],[/掛け算|かけ算/,'multiply'],[/割り算|わり算/,'divide']];

function pick(v,g){return typeof v==='function'?v(g):v}

function parse(text,units,scopes){
 const t=norm(text);units=units||[];scopes=scopes||{};
 const r={entry:null,mode:null,unit:null,skill:'all',diff:'medium',qty:'1',preset:null,basicType:null,basicLevel:null,tkMode:null,tkGrade:3,tkN:3,notes:[],summary:''};
 if(!t){r.notes.push('作りたいプリントを書いてください。');return r}
 const gm=t.match(/中([123])/);const grade=gm?'中'+gm[1]:null;
 const known=id=>units.find(u=>u.id===id);

 /* 量 */
 let q=t.match(/(\d+)\s*(枚|ページ)/),qn=t.match(/(\d+)\s*問(?!題)/),rn=t.match(/(\d+)\s*回/);
 if(q){let n=+q[1];if(n>3){r.notes.push('1回で作れるのは3枚までなので、3枚にしました。');n=3}if(n<1)n=1;r.qty=String(n)}
 else if(qn){let n=+qn[1];if(n>300){r.notes.push('1回で作れるのは300問までなので、300問にしました。');n=300}if(n<1)n=1;r.qty=String(n)}
 else if(/たくさん|多め|多く|大量|たっぷり|いっぱい/.test(t))r.qty='2';
 else if(/少なめ|少し|軽め|軽く|ちょっと/.test(t))r.qty='10';

 /* 都立入試 */
 if(TORITSU.test(t)){
  r.entry='toritsu';
  r.tkMode=MOCK.test(t)&&!/大問[1１](?!\s*[〜~～-])/.test(t)?'mock':'book';
  if(r.tkMode==='book'){
   r.tkGrade=/中2まで/.test(t)||grade==='中2'||grade==='中1'?2:3;
   if(rn){let n=+rn[1];if(n>20){r.notes.push('大問1問題集は20回分までなので、20回分にしました。');n=20}r.tkN=Math.max(1,n)}
   r.summary='都立入試対策・大問1問題集（'+(r.tkGrade===2?'中2まで':'中3まで')+'）・'+r.tkN+'回分';
  }else r.summary='都立入試対策・予想セット（大問1〜5）';
  return r;
 }

 /* 単元 */
 for(const [re,to,opt] of RULES){
  if(!re.test(t))continue;
  let id=pick(to,grade);
  if(opt&&opt.word&&WORD_RE.test(t)){const w=pick(opt.word,grade);if(known(w))id=w}
  if(!known(id))continue;
  r.unit=id;
  if(opt&&opt.scope==='ratio_form')r.scopeHint='比例式';
  break;
 }
 const u=r.unit?known(r.unit):null;
 if(u&&grade&&u.grade!==grade)r.notes.push('「'+u.label+'」は'+u.grade+'の単元です。');

 /* 難しさ */
 if(EASY.test(t))r.diff='easy';else if(HARD.test(t))r.diff='hard';else if(MEDIUM.test(t))r.diff='medium';

 if(u){
  r.entry='unit';
  if(DRILL.test(t)&&!REVIEW.test(t)&&JH[u.id]){
   r.mode='basic';r.basicType=pick(JH[u.id],t);r.basicLevel=r.diff==='easy'?'easy':'medium';
   if(!q)r.qty='1';
   if(r.diff==='hard')r.notes.push('たっぷり計算は基礎と標準だけなので、標準にしました。');
   r.diff=r.basicLevel;
   r.summary='たっぷり計算・'+JH_NAME[r.basicType]+'・'+DIFF_NAME[r.basicLevel]+'・'+r.qty+'枚';
   delete r.scopeHint;return r;
  }
  r.mode=REVIEW.test(t)?'review':'standard';
  /* 練習範囲 */
  if(r.mode==='standard'){
   const list=scopes[u.id]||[];let hay=t;
   for(const [re,w] of SCOPE_ALIAS)if(re.test(t))hay+=' '+w;
   if(r.scopeHint)hay+=' '+r.scopeHint;
   const keys=s=>s.split('・').map(x=>x.replace(/(の練習|の考えで解く|で解く|の意味|が必要な.*|の方程式)$/,'')).filter(x=>x.length>=2&&!u.label.includes(x));
   const hit=list.find(([sid,label])=>keys(label).some(k=>hay.includes(k)));
   if(hit)r.skill='scope_'+hit[0];
   r.scopeLabel=hit?hit[1]:'';
  }
  const qtyText=/^\d+$/.test(r.qty)&&+r.qty>3?r.qty+'問':r.qty+'枚';
  r.summary=u.grade+' '+u.label+'・'+MODE_NAME[r.mode]+(r.scopeLabel?'（'+r.scopeLabel+'）':'')+'・'+DIFF_NAME[r.diff]+'・'+qtyText;
  delete r.scopeHint;delete r.scopeLabel;
  return r;
 }
 delete r.scopeHint;

 /* 単元なし：計算まとめ・たっぷり計算・分数 */
 if(BASIC.test(t)||(!grade&&BASIC_OP.some(([re])=>re.test(t)))){
  r.entry='unit';r.mode='basic';
  const op=BASIC_OP.find(([re])=>re.test(t));r.basicType=op?op[1]:null;
  r.summary='たっぷり計算'+(op?'・'+BASIC_NAME[op[1]]:'');
  return r;
 }
 if(grade&&(/計算/.test(t)||REVIEW.test(t))){
  r.entry='unit';r.mode='mixed';r.preset='j'+grade.slice(1)+'_calc';
  r.summary=grade+'の計算まとめ';
  if(!/計算/.test(t))r.notes.push('単元の指定がないので、'+grade+'の計算の単元をまとめました。');
  return r;
 }
 if(/分数/.test(t)){
  r.entry='unit';r.mode='fraction';
  r.summary='分数に集中（小学校の分数）';
  return r;
 }
 r.notes.push('単元が読み取れませんでした。「正負の数」「連立方程式」のように単元の名前を入れるか、下の一覧から選んでください。');
 return r;
}

/* 読めなかった部分：知っている言葉と、意味のない言葉（の・プリント など）を消して残ったもの */
const FILLER=/プリント|セット|問題集|問題|練習|演習|対策|向け|向き|用意|生徒|子ども|子供|の子|ため|ください|下さい|作って|作りたい|作る|欲しい|ほしい|お願い|して|する|やつ|もの|中心|メイン|だけ|のみ|ぐらい|くらい|程度|ほど|前|後|明日|今日|来週|今週|授業|宿題|まで|から|について|計算|大問|回分|分|用|子|\d+\s*(枚|ページ|問|回)?|[、。,.!！?？・\/()（）「」『』〜~～\-=+]/g;
const PARTICLE=/^(の|を|で|に|と|は|が|な|も|や|へ|ね|よ|って|て|た|い)+|(の|を|で|に|と|は|が|な|も|や|へ|ね|よ|って|て|た|い)+$/g;
const KNOWN_RE=[...RULES.map(x=>x[0]),WORD_RE,...SCOPE_ALIAS.map(x=>x[0]),EASY,HARD,MEDIUM,REVIEW,TORITSU,MOCK,BASIC,DRILL,...BASIC_OP.map(x=>x[0]),
 /中[123](まで)?/,/たくさん|多め|多く|大量|たっぷり|いっぱい|少なめ|少し|軽め|軽く|ちょっと/,/足し算|引き算|掛け算|割り算|加法|減法|乗法|除法|累乗|四則/,/文章題|利用|グラフ/];
function unread(text,units,scopes){
 let t=norm(text);if(!t)return [];
 const words=[];
 for(const u of units||[]){words.push(u.label);u.label.split(/[・（）()、\s]/).forEach(x=>{if(x.length>=2)words.push(x)})}
 for(const list of Object.values(scopes||{}))for(const [,label] of list)label.split('・').forEach(x=>{x=x.replace(/(の練習|の考えで解く|で解く|の意味|が必要な.*|の方程式)$/,'');if(x.length>=2)words.push(x)});
 words.sort((a,b)=>b.length-a.length);
 for(const w of words)t=t.split(w).join(' ');
 for(const re of KNOWN_RE)t=t.replace(new RegExp(re.source,'g'),' ');
 t=t.replace(FILLER,' ');
 const out=[];
 for(let x of t.split(/\s+/)){x=x.replace(PARTICLE,'');if(x.length>=2&&!out.includes(x))out.push(x)}
 return out;
}

/* ---------- 画面に反映する ---------- */
const $=id=>document.getElementById(id);
const wait=ms=>new Promise(res=>setTimeout(res,ms));
function fire(id,v){const x=$(id);if(!x||v==null)return false;x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}));return x.value===String(v)}
function tab(kind){const b=document.querySelector('#kai-kind [data-kind="'+kind+'"]');if(b&&b.getAttribute('aria-selected')!=='true')b.click()}
function setMode(m){const card=document.querySelector('.studio-modes [data-mode="'+m+'"], [data-mode="'+m+'"]');if(card&&card.tagName==='BUTTON')card.click();if($('practice-mode')&&$('practice-mode').value!==m)fire('practice-mode',m)}
function setQty(q){if(q==='1'||q==='2'||q==='3')fire('page-quantity',q);else{fire('page-quantity','manual');fire('custom-count',q)}}

async function apply(r){
 if(!r||!r.entry)return false;
 tab(r.entry);await wait(30);
 if(r.entry==='toritsu'){
  fire('tokyo-mode',r.tkMode);await wait(30);
  if(r.tkMode==='book'){fire('kai-book-grade',String(r.tkGrade));fire('kai-book-n',String(r.tkN));document.querySelectorAll('#kai-book [data-kai-pos]').forEach(x=>{x.checked=true})}
  return true;
 }
 setMode(r.mode);await wait(30);
 if(r.mode==='standard'||r.mode==='review'){
  fire('unit',r.unit);await wait(30);
  const db=document.querySelector('[data-diff="'+r.diff+'"]');if(db)db.click();
  if(r.mode==='standard')fire('skill',r.skill||'all');
  setQty(r.qty);fire('set_count','1');
 }else if(r.mode==='mixed'){
  if(fire('mix-preset',r.preset)){const b=$('mix-apply');if(b)b.click()}
  setQty(r.qty);
 }else if(r.mode==='basic'){
  if(r.basicType)fire('basic-type',r.basicType);await wait(30);
  if(r.basicLevel)fire('basic-level',r.basicLevel);
  setQty(r.qty);
 }
 return true;
}

/* ---------- 欄と例ボタン ---------- */
const EXAMPLES=['中1 正負の数 苦手な子向け','中2 連立方程式 テスト前','中3 因数分解 たっぷり','中3 都立 予想セット','中2 都立 大問1 3回分'];
function el(tag,attrs,...kids){const e=document.createElement(tag);for(const [k,v] of Object.entries(attrs||{})){if(v==null)continue;if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v)}e.append(...kids);return e}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}}
/* 読めなかった言い方をためて、ボタン1つで Claude に送る */
const UNREAD_KEY='kai-intent-unread';
function loadUnread(){try{const a=JSON.parse(localStorage.getItem(UNREAD_KEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}}
function saveUnread(a){try{localStorage.setItem(UNREAD_KEY,JSON.stringify(a.slice(-40)))}catch(e){}}
function remember(text,words){
 text=String(text||'').trim();if(!text)return;
 const a=loadUnread().filter(x=>x.t!==text);a.push({t:text,w:words});saveUnread(a);showUnread();
}
function unreadText(a){
 return 'プリントぅーんの「どんなプリント？」欄で読めなかった言い方です。読み取りの表（src/intent/intent.js）に足してください。\n'+
  a.map(x=>'・「'+x.t+'」'+(x.w&&x.w.length?'（読めなかった言葉：'+x.w.join('、')+'）':'（単元が読めませんでした）')).join('\n');
}
function showUnread(note){
 const box=$('kai-intent-unread');if(!box)return;
 const a=loadUnread();
 box.hidden=!a.length&&!note;
 const c=$('kai-intent-unread-n');if(c)c.textContent=note||('読めなかった言い方：'+a.length+'件');
 const b=$('kai-intent-send');if(b)b.hidden=!a.length;
 const k=$('kai-intent-clear');if(k)k.hidden=!(a.length&&box.dataset.copied==='1');
}
function copyText(text){
 if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(text);
 return new Promise((res,rej)=>{const ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.append(ta);ta.select();try{document.execCommand('copy')?res():rej(new Error('copy'))}catch(e){rej(e)}finally{ta.remove()}});
}
async function sendUnread(){
 const a=loadUnread();if(!a.length)return;
 const text=unreadText(a);const box=$('kai-intent-unread');
 if(navigator.share){
  try{await navigator.share({text});saveUnread([]);box.dataset.copied='';showUnread('送りました。表に足したら、次の版から読めるようになります。');return}
  catch(e){if(e&&e.name==='AbortError')return}
 }
 try{await copyText(text);box.dataset.copied='1';showUnread('コピーしました。Claudeとのチャットに貼って送ってください。送ったら「消す」を押してください。')}
 catch(e){showUnread('コピーできませんでした。もう一度押してください。')}
}
function clearUnread(){saveUnread([]);const box=$('kai-intent-unread');if(box)box.dataset.copied='';showUnread()}

let busy=false;
function setup(){
 if($('kai-intent'))return true;
 const anchor=$('kai-kind');if(!anchor)return false;
 const input=el('input',{id:'kai-intent-text',type:'text',enterkeyhint:'go',autocomplete:'off',placeholder:'例：中2 連立 テスト前','aria-label':'作りたいプリント'});
 input.value=store('kai-intent-text');
 const msg=el('p',{id:'kai-intent-msg',class:'kai-intent-msg',role:'status','aria-live':'polite'});
 const go=el('button',{type:'button',class:'kai-intent-go',onclick:run},'この内容で作る');
 const chips=el('div',{class:'kai-intent-ex','aria-label':'書き方の例'},...EXAMPLES.map(x=>el('button',{type:'button',onclick:()=>{input.value=x;input.focus();preview()}},x)));
 const box=el('section',{id:'kai-intent',class:'kai-intent','aria-labelledby':'kai-intent-h'},
  el('label',{id:'kai-intent-h',for:'kai-intent-text',class:'kai-intent-h'},'どんなプリント？'),
  el('div',{class:'kai-intent-row'},input,go),chips,msg,
  el('div',{id:'kai-intent-unread',class:'kai-intent-unread',hidden:''},
   el('span',{id:'kai-intent-unread-n'}),
   el('button',{type:'button',id:'kai-intent-send',onclick:sendUnread},'Claudeに送る'),
   el('button',{type:'button',id:'kai-intent-clear',class:'kai-intent-clear',onclick:clearUnread,hidden:''},'消す')));
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();run()}});
 input.addEventListener('input',()=>{store('kai-intent-text',input.value);preview()});
 anchor.before(box);preview();showUnread();
 return true;
}
function ctx(){
 const units=typeof SkillUnits!=='undefined'?SkillUnits:[];
 let scopes={};try{scopes=practiceScopes}catch(e){}
 return [units,scopes];
}
function current(){return parse(($('kai-intent-text')||{}).value,...ctx())}
function preview(){
 const m=$('kai-intent-msg');if(!m)return;
 const v=($('kai-intent-text')||{}).value;
 if(!v||!v.trim()){m.textContent='一言書くと、単元・難しさ・量を決めて作ります。';m.dataset.state='';return}
 const r=current();
 m.textContent=r.entry?'こう作ります：'+r.summary+(r.notes.length?'。'+r.notes.join(''):''):r.notes.join('');
 m.dataset.state=r.entry?'ok':'warn';
}
async function run(){
 if(busy)return;const r=current();preview();
 const text=($('kai-intent-text')||{}).value||'';
 const left=unread(text,...ctx());
 if(!r.entry){if(text.trim()){remember(text,left);const m=$('kai-intent-msg');if(m)m.textContent=r.notes.join('')+'この言い方は送るリストに入れました。'}const i=$('kai-intent-text');if(i)i.focus();return}
 if(left.length)remember(text,left);
 busy=true;
 try{
  await apply(r);await wait(60);
  const g=$('generate');if(g)g.click();
  const extra=r.notes.join('')+(window.__kaiQtyNote||'');
  const m=$('kai-intent-msg');if(m){m.textContent='「'+r.summary+'」で作りました。'+(left.length?'「'+left.join('」「')+'」は読めなかったので、送るリストに入れました。':'')+extra+'下の設定で直して作り直せます。';m.dataset.state='ok'}
 }catch(e){const m=$('kai-intent-msg');if(m){m.textContent='うまく設定できませんでした。下の設定から選んでください。';m.dataset.state='warn'}}
 finally{busy=false}
}

const api={parse,apply,norm,setup,unread};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else{
 root.PrintIntent=api;
 const start=()=>{let n=0;const tick=()=>{if(setup()||++n>50)return;setTimeout(tick,100)};tick()};
 if(document.readyState==='complete')start();else window.addEventListener('load',start);
}
})(typeof window!=='undefined'?window:globalThis);
