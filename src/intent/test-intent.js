// node src/intent/test-intent.js  — 「どんなプリント？」の読み取りを確かめる
const assert=require('assert');
const PrintIntent=require('./intent.js');
const U=[["integer","中1","整数の性質・素因数分解",0],["positive_negative","中1","正負の数",0],["algebra","中1","文字と式",0],["equation","中1","一次方程式",0],["proportion","中1","比例",0],["inverse","中1","反比例",0],["t1_eqword","中1","方程式の文章題",1],["t1_propg","中1","比例・反比例のグラフと利用",1],["t1_plane","中1","平面図形（おうぎ形・移動・作図）",1],["t1_solid","中1","空間図形（体積・表面積・位置関係）",1],["t1_data","中1","データの活用（代表値・度数分布）",1],["polynomial","中2","式の計算",0],["transform","中2","等式の変形",0],["simultaneous","中2","連立方程式",0],["linear_function","中2","一次関数",0],["t2_simword","中2","連立方程式の文章題",1],["t2_linf","中2","一次関数（グラフ・利用）",1],["t2_angle","中2","平行線と角・多角形の角",1],["t2_proof","中2","合同と証明",1],["t2_quad","中2","三角形と四角形",1],["t2_prob","中2","確率",1],["t2_box","中2","データの活用（箱ひげ図）",1],["expansion","中3","式の展開",0],["factorization","中3","因数分解",0],["root","中3","平方根",0],["quadratic","中3","二次方程式",0],["square_function","中3","関数 y＝ax²",0],["t3_quadword","中3","二次方程式の利用",1],["t3_parab","中3","関数y＝ax²（グラフ・利用）",1],["t3_sim","中3","相似な図形",1],["t3_circ","中3","円周角の定理",1],["t3_pyth","中3","三平方の定理",1],["t3_sample","中3","標本調査",1]].map(([id,grade,label,t])=>({id,grade,label,topic:!!t}));
const S={"positive_negative":[["add_sub","加法・減法"],["mul_div","乗法・除法"],["mixed","四則の計算"]],"equation":[["int","整数係数の方程式"],["frac","分数・小数の方程式"],["ratio","比例式"]],"simultaneous":[["addsub","加減法の練習"],["subst","代入法の練習"],["arrange","整理が必要な連立方程式"]],"quadratic":[["sqrt","平方根の考えで解く"],["fact","因数分解で解く"],["formula","解の公式で解く"],["judge","整理して解法を判断"]],"root":[["mean","平方根の意味・簡単化"],["calc","根号を含む計算"]]};
const P=t=>PrintIntent.parse(t,U,S);
let n=0;const ok=(t,exp)=>{const r=P(t);for(const [k,v] of Object.entries(exp)){try{assert.deepStrictEqual(r[k],v)}catch(e){console.error('NG',t,k,'got',JSON.stringify(r[k]),'want',JSON.stringify(v),'\n  ',r.summary,r.notes);process.exitCode=1}}n++;};

ok('中1 正負の数 苦手な子向け',{entry:'unit',mode:'standard',unit:'positive_negative',diff:'easy',qty:'1'});
ok('中1の正負の数を苦手な子向けに',{entry:'unit',unit:'positive_negative',diff:'easy'});
ok('中３の都立前の総復習',{entry:'toritsu',tkMode:'mock'});
ok('中3 都立 予想セット',{entry:'toritsu',tkMode:'mock'});
ok('中2 都立 大問1 5回分',{entry:'toritsu',tkMode:'book',tkGrade:2,tkN:5});
ok('都立の大問1を計算だけ',{entry:'toritsu',tkMode:'book',tkGrade:3,tkN:3});
ok('中2 連立方程式 テスト前',{entry:'unit',mode:'review',unit:'simultaneous',diff:'medium'});
ok('中1 比例式',{unit:'equation',skill:'scope_ratio'});
ok('比例のグラフ',{unit:'t1_propg'});
ok('中2 連立方程式の文章題 応用',{unit:'t2_simword',diff:'hard'});
ok('中3 計算まとめ',{entry:'unit',mode:'mixed',preset:'j3_calc'});
ok('中2の計算のまとめ',{mode:'mixed',preset:'j2_calc'});
ok('素因数分解',{unit:'integer'});
ok('因数分解 難しめ 20問',{unit:'factorization',diff:'hard',qty:'20'});
ok('中3 方程式',{unit:'quadratic'});
ok('中2 関数 グラフ',{unit:'t2_linf'});
ok('平方根 ルートの計算 2枚',{unit:'root',skill:'scope_calc',qty:'2'});
ok('二次方程式 解の公式',{unit:'quadratic',skill:'scope_formula'});
ok('連立 代入法 たくさん',{unit:'simultaneous',skill:'scope_subst',qty:'2'});
ok('正負の数 足し算と引き算',{unit:'positive_negative',skill:'scope_add_sub'});
ok('三平方の定理 得意な子',{unit:'t3_pyth',diff:'hard'});
ok('円周角',{unit:'t3_circ'});
// フォームから取り込んだ言い方（2026-12-17）
ok('中2 連立 ちょいむず',{unit:'simultaneous',diff:'hard'});
ok('優しい一次関数の問題5問',{unit:'linear_function',diff:'easy',qty:'5'});
ok('中2 データ',{unit:'t2_box'});
ok('度数分布',{unit:'t1_data'});
ok('ｙ＝ａｘ２のグラフ',{unit:'t3_parab'});
ok('明日の宿題',{entry:null});
ok('正負の数 5枚',{qty:'3'});
ok('文字式 500問',{qty:'300'});
ok('',{entry:null});
ok('小学生の割り算をたっぷり',{entry:'unit',mode:'basic',basicType:'divide'});

// 読めなかった部分
const W=t=>PrintIntent.unread(t,U,S);
for(const t of ['中1 正負の数 苦手な子向け','中2 連立方程式 テスト前','中3 因数分解 たっぷり','中3 都立 予想セット','中2 都立 大問1 3回分','平方根 ルートの計算 2枚','二次方程式 解の公式','明日の宿題','因数分解 難しめ 20問','小学生の割り算をたっぷり']){try{assert.deepStrictEqual(W(t),[])}catch(e){console.error('NG unread',t,W(t));process.exitCode=1}n++}
for(const [t,w] of [['中2 連立 ぼちぼち',['ぼちぼち']],['中3 平方根 ガチ勢向け',['ガチ勢']],['一次関数の変域',['変域']]]){try{assert.deepStrictEqual(W(t),w)}catch(e){console.error('NG unread',t,W(t));process.exitCode=1}n++}
// 要約
const r=P('中1 正負の数 苦手な子向け');assert.ok(/正負の数/.test(r.summary)&&/基礎/.test(r.summary),r.summary);
assert.ok(P('明日の宿題').notes.some(x=>/単元/.test(x)));
assert.ok(P('正負の数 5枚').notes.some(x=>/3枚/.test(x)));
console.log(process.exitCode?'失敗あり':'全部合格',n+'件');
ok('正負の数の足し算 たっぷり',{entry:'unit',mode:'basic',basicType:'jh_pn_addsub',basicLevel:'easy'.replace('easy','medium'),qty:'1'});
ok('因数分解をたっぷり 苦手',{mode:'basic',basicType:'jh_fac',basicLevel:'easy'});
ok('中2 単項式 ドリル',{mode:'basic',basicType:'jh_mono'});
ok('三平方 たっぷり',{mode:'standard',unit:'t3_pyth',qty:'2'});
ok('中2の総復習',{mode:'mixed',preset:'j2_calc'});
for(const t of ['中1 正負の数 苦手な子向け','中２連立方程式テスト前','中3の都立前の総復習','中2 都立 大問1 5回分','因数分解 難しめ 20問','平方根 ルートの計算 2枚','中2の総復習','一年生の比例式','明日の宿題'])console.log(t,' => ',P(t).summary,P(t).notes.join(''));
