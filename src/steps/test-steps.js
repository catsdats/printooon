// 途中式エンジンの検査：全サンプル問題について、途中式の最後の値が答えと一致するか
// 使い方: node src/steps/test-steps.js SAMPLES.json [unit]
const fs=require('fs'),path=require('path');
const KS=require('./steps-core.js');global.KS=KS;
const KSteps=require('./steps.js');
const S=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const only=process.argv[3];
const stat={};let fail=0,shown=0;
for(const p of S){
 if(only&&p.u!==only)continue;
 const k=p.u+'/'+p.s;const st=stat[k]=stat[k]||{n:0,ok:0,lines:0};st.n++;
 let r;try{r=KSteps.solve(p)}catch(e){r={ok:false,err:e.message}}
 if(r&&r.ok){st.ok++;st.lines+=r.lines.length}
 else{fail++;if(shown<12&&(!only||true)){shown++;console.log('NG',k,'|',p.q.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim(),'=>',p.a.replace(/<[^>]+>/g,''),'|',r&&(r.err||r.why))}}
}
let tot=0,ok=0;
for(const k in stat){tot+=stat[k].n;ok+=stat[k].ok;if(stat[k].ok<stat[k].n)console.log(k.padEnd(30),stat[k].ok+'/'+stat[k].n,'平均行数',(stat[k].lines/Math.max(1,stat[k].ok)).toFixed(1))}
console.log('合計',ok+'/'+tot);
process.exit(ok===tot?0:1);
