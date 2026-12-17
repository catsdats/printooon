/* Original 大問2 activities: the past papers' aims (read conditions, express with letters, transform to a stated form, explain), in settings no past paper uses. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory;else root.registerTokyoExamActivityOriginal=factory;})(globalThis,function registerTokyoExamActivityOriginal(api){
 'use strict';
 const para=s=>'<p>'+s+'</p>',transition='生徒のグループは、［先生が示した問題］をもとにして、次の問題を作った。';
 const ref=(year,url,extra={})=>({year,section:2,item:'問1・問2',url,diagramReviewed:true,solutionReviewed:true,...extra});
 const url26='https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_su102',url25='https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/yu20250221_su002',url23='https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/math_mondai';
 const old=(year,file)=>ref(year,'https://www.mathmath-stepup.com/tnm/'+file,{sourceKind:'archived-official-paper',publisher:'東京都教育委員会',sourceUrl:'https://www.mathmath-stepup.com/tnm/'+file});
 function frames(teacher,student){return {teacher:{title:'先生が示した問題',...teacher},transition,student:{title:'生徒のグループが作った問題',...student}};}
 function context(fs,task){const f=task===0?fs.teacher:fs.student;return '<div class="tokyo-activity-frame"><h3>'+f.title+'</h3>'+f.html+(f.figureHtml||'')+'</div>';}
 function register(def){api.registerType({slot:'activity',lane:'algebra',reviewStatus:'reviewed-original',presentationKind:'activity-two-frames',...def});}
 const signed=(coef,name,first)=>{if(coef===0)return '';const sign=coef<0?'−':(first?'':'+'),abs=Math.abs(coef);return sign+(abs===1?'':abs)+name;};
 const lin=(ca,cb)=>(signed(ca,'a',true)+signed(cb,'b',!ca))||'0';

 /* 折り返して並べた数の表 */
 const zig=(n,row,col)=>row%2===1?(row-1)*n+col:row*n+1-col;
 function zigFigure(n,rows,box){
  const cell=38,top=16,left=18,w=left*2+cell*n,h=top*2+cell*rows;let b='';
  for(let r=0;r<=rows;r++)b+='<line x1="'+left+'" y1="'+(top+r*cell)+'" x2="'+(left+n*cell)+'" y2="'+(top+r*cell)+'" stroke="#111"/>';
  for(let c=0;c<=n;c++)b+='<line x1="'+(left+c*cell)+'" y1="'+top+'" x2="'+(left+c*cell)+'" y2="'+(top+rows*cell)+'" stroke="#111"/>';
  for(let r=1;r<=rows;r++)for(let c=1;c<=n;c++)b+='<text data-role="zigzag-cell" data-row="'+r+'" data-col="'+c+'" data-fixed-label="true" x="'+(left+(c-.5)*cell)+'" y="'+(top+(r-.5)*cell+6)+'" text-anchor="middle" font-size="16">'+zig(n,r,c)+'</text>';
  if(box)b+='<rect x="'+(left+(box.col-1)*cell+3)+'" y="'+(top+(box.row-1)*cell+3)+'" width="'+(2*cell-6)+'" height="'+(2*cell-6)+'" fill="none" stroke="#111" stroke-width="2.4"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="tokyo-figure" role="img" aria-label="自然数を1段に'+n+'個ずつ折り返して並べた表" viewBox="0 0 '+w+' '+h+'">'+b+'</svg>';
 }
 register({
  id:'original-zigzag-table',label:'【新作】折り返して並べた数の表・2行2列の積の差（発展）',
  references:[old(2014,'m26m.pdf'),ref(2025,url25)],
  method:'並べ方の規則から段の向きを読み取り、上下の数を段の番号・列数・左からの位置で表す。b=a±1、d=c∓1に気づいて積の差をa+cにまとめる。',
  constraints:['1段にn個、奇数段は左から右、偶数段は右から左へ並べる','先生問題は5〜7段目とその下の段、列数は5〜7','生徒問題のnは2以上、上の段の左の数は左から1〜n−1番目','上の段が奇数段か偶数段かは毎回変える'],
  originalityChanges:['過去問の数表（行ごとに同じ向き）を、段ごとに向きが変わる表に変更','「下の数はn大きい」という覚えた関係が使えない','2025年の「向かい合う番号の差」と同じく、条件から数の関係を自分で作る'],verificationFamily:'activity_original_zigzag',
  generate(H){
   const task=H.task%2,n=H.R(5,7),k=H.R(5,7),col=H.R(1,n),parity=H.R(0,1),sn=H.R(4,6),sm=parity?2:[1,3][H.R(0,1)],sp=H.R(1,sn-1);
   const top=zig(n,k,col),below=zig(n,k+1,col),sum=top+below;
   const a=zig(sn,sm,sp),b=zig(sn,sm,sp+1),c=zig(sn,sm+1,sp),d=zig(sn,sm+1,sp+1),odd=sm%2===1,expr=odd?'bc−ad':'ad−bc',value=odd?b*c-a*d:a*d-b*c;
   const rule='自然数を1から順に、1段に'+'NN'+'個ずつ、1段目は左から右へ、2段目は右から左へ、3段目は左から右へ、…と、段が変わるごとに向きを折り返しながら並べていく。';
   const fs=frames({html:para('図1のように、自然数を1から順に1段に'+n+'個ずつ、奇数段は左から右へ、偶数段は右から左へ、折り返しながら並べる（図1は4段目まで）。'+k+'段目の左から'+col+'番目の数と、そのすぐ下の数の和を考える。'),figureHtml:zigFigure(n,4)},{html:para('nを2以上の整数とし、同じ並べ方で1段にn個ずつ並べる。となり合う2段にまたがる縦2個、横2個の4つの数を□で囲み、上の段の左からa、b、下の段の左からc、dとする。上の段がm段目で、mが'+(odd?'奇数':'偶数')+'のとき、'+expr+'=2mn+1となることを考える。')+para('図2はn='+sn+'の例で、a='+a+'、b='+b+'、c='+c+'、d='+d+'、'+expr+'='+(odd?b+'×'+c+'−'+a+'×'+d:a+'×'+d+'−'+b+'×'+c)+'='+value+'=2×'+sm+'×'+sn+'+1 となる。'),figureHtml:zigFigure(sn,sm+1,{row:sm,col:sp})});
   const kOdd=k%2===1,ex0=(kOdd?k+'段目は奇数段なので左から右へ並び、左端の数は'+((k-1)*n+1)+'である。左から'+col+'番目の数は'+top+'。'+(k+1)+'段目は偶数段なので右から左へ並び、左端の数は'+((k+1)*n)+'である。左から'+col+'番目の数は'+below+'。':k+'段目は偶数段なので右から左へ並び、左端の数は'+(k*n)+'である。左から'+col+'番目の数は'+top+'。'+(k+1)+'段目は奇数段なので左から右へ並び、左端の数は'+(k*n+1)+'である。左から'+col+'番目の数は'+below+'。')+'<br>和は'+top+'+'+below+'='+sum+'。';
   const proof=odd?'m段目は奇数段なので、数は左から右へ1ずつ大きくなる。m段目の左端の数は(m−1)n+1だから、<br>a=(m−1)n+p、b=(m−1)n+p+1<br>m+1段目は偶数段なので、数は右から左へ1ずつ大きくなり、左端の数は(m+1)nである。したがって、<br>c=(m+1)n−p+1、d=(m+1)n−p<br>b=a+1、d=c−1だから、<br>bc−ad=(a+1)c−a(c−1)=ac+c−ac+a=a+c<br>a+c={(m−1)n+p}+{(m+1)n−p+1}=2mn+1<br>したがって、bc−ad=2mn+1となる。'
    :'m段目は偶数段なので、数は右から左へ1ずつ大きくなる。m段目の左端の数はmnだから、<br>a=mn−p+1、b=mn−p<br>m+1段目は奇数段なので、数は左から右へ1ずつ大きくなり、左端の数はmn+1である。したがって、<br>c=mn+p、d=mn+p+1<br>b=a−1、d=c+1だから、<br>ad−bc=a(c+1)−(a−1)c=ac+a−ac+c=a+c<br>a+c=(mn−p+1)+(mn+p)=2mn+1<br>したがって、ad−bc=2mn+1となる。';
   return {model:{task,n,k,col,top,below,odd,sampleN:sn,sampleM:sm,sampleP:sp,sample:{a,b,c,d,value},baseContext:'折り返して並べた表で、上下に並ぶ数の関係を調べ、2行2列の4数の関係へ広げる。'},answer:task===0?{value:[sum,1]}:{proof:true,expression:expr,form:'2mn+1'},answerKind:task===0?'number':'proof',
    questionHtml:task===0?'［先生が示した問題］で、'+k+'段目の左から'+col+'番目の数と、そのすぐ下の数の和を求めよ。':'［生徒のグループが作った問題］で、aがm段目の左からp番目にあるとき、a、b、c、dをm、n、pを用いて表し、'+expr+'=2mn+1となることを証明せよ。',
    activityFrames:fs,drillContextHtml:context(fs,task),explanationHtml:task===0?ex0:proof,height:task===0?46:96};
  },answerText:p=>p.model.task===0?String(p.answer.value[0]):p.answer.expression+'=2mn+1（証明は解説を参照）'
 });

 /* 長方形から正方形を切り取る */
 function cutFigure(w,h,k,labels){
  const scale=Math.min(250/w,150/h),x0=66,y0=18,X=v=>x0+v*scale,Y=v=>y0+v*scale;let b='<rect x="'+X(0)+'" y="'+Y(0)+'" width="'+w*scale+'" height="'+h*scale+'" fill="none" stroke="#111" stroke-width="1.4"/>';
  for(let i=1;i<=k;i++)b+='<line x1="'+X(i*h)+'" y1="'+Y(0)+'" x2="'+X(i*h)+'" y2="'+Y(h)+'" stroke="#111" stroke-dasharray="5 4"/>';
  const s=w-k*h;b+='<line x1="'+X(k*h)+'" y1="'+Y(s)+'" x2="'+X(w)+'" y2="'+Y(s)+'" stroke="#111" stroke-dasharray="5 4"/>';
  b+='<text data-fixed-label="true" x="'+(X(0)-6)+'" y="'+(Y(h/2)+6)+'" text-anchor="end" font-size="16">'+labels[0]+'</text><text data-fixed-label="true" x="'+X(w/2)+'" y="'+(Y(h)+22)+'" text-anchor="middle" font-size="16">'+labels[1]+'</text>';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="tokyo-figure" role="img" aria-label="長方形から正方形を切り取る線を破線でかいた図" viewBox="0 0 '+(X(w)+30)+' '+(Y(h)+34)+'">'+b+'</svg>';
 }
 register({
  id:'original-square-cutting',label:'【新作】長方形から正方形を切り取る・周の長さの関係（標準）',
  references:[old(2019,'m31m.pdf'),ref(2023,url23)],
  method:'大小の条件から、切り取った後の長方形のどちらの辺が短いかを決め、残る長方形の縦と横を文字で表す。',
  constraints:['先生問題は縦A、横B（A<B<2A、2B≠3A）の整数','生徒問題は縦a、横b、ka<b<(k+1)a、kは2または3','切り取る正方形は、そのときの長方形の短い辺を1辺とする'],
  originalityChanges:['過去問の「並べた・重ねた図形の周」を「切り取って残る図形の周」に変更','どちらの辺が短いかを条件から判断しないと立式できない','切り取る個数kを毎回変える'],verificationFamily:'activity_original_square_cut',
  generate(H){
   const task=H.task%2,A=H.R(6,12);let B=H.R(A+1,2*A-1);if(2*B===3*A)B++;if(B>=2*A)B=A+1;
   const k=H.R(2,3),sa=H.R(4,7);let sb=H.R(k*sa+1,(k+1)*sa-1);if(2*(sb-k*sa)===sa)sb=sb===(k+1)*sa-1?sb-1:sb+1;
   const P=2*(sa+sb),Q=2*(sa+sb-k*sa),R=2*sa,Qform=k===2?'2(b−a)':'2(b−2a)',kText=k===2?'2':'3';
   const fs=frames({html:para('図1のように、縦'+A+'cm、横'+B+'cmの長方形の紙から1辺'+A+'cmの正方形を切り取り、残った長方形から、その短い方の辺を1辺とする正方形をもう1個切り取る。このとき残る長方形の周の長さを考える。'),figureHtml:cutFigure(B,A,1,[A+'cm',B+'cm'])},{html:para('a、bを正の数とし、'+k+'a&lt;b&lt;'+(k+1)+'aとする。縦a cm、横b cmの紙から1辺a cmの正方形を'+k+'個切り取り、残った長方形から、その短い方の辺を1辺とする正方形をさらに1個切り取る。はじめ、正方形を'+k+'個切り取った後、最後に残る長方形の周の長さを、それぞれP cm、Q cm、R cmとし、P−Q='+kText+'Rとなることを考える。図2はa='+sa+'、b='+sb+'の例で、P='+P+'、Q='+Q+'、R='+R+'である。'),figureHtml:cutFigure(sb,sa,k,['a cm','b cm'])});
   const r1=B-A,r2=2*A-B,ex0='1回目に1辺'+A+'cmの正方形を切り取ると、残りは縦'+A+'cm、横'+B+'−'+A+'='+r1+'(cm)の長方形になる。'+r1+'&lt;'+A+'だから、短い方の辺は'+r1+'cmである。<br>2回目に1辺'+r1+'cmの正方形を切り取ると、残りは横'+r1+'cm、縦'+A+'−'+r1+'='+r2+'(cm)の長方形になる。<br>周の長さは2×('+r1+'+'+r2+')='+2*A+'(cm)。';
   const proof='正方形を'+k+'個切り取った後に残る長方形は、縦a cm、横(b−'+k+'a) cmである。よって、<br>Q=2{a+(b−'+k+'a)}='+Qform+'<br>b&lt;'+(k+1)+'aより、b−'+k+'a&lt;aなので、短い方の辺は(b−'+k+'a) cmである。この辺を1辺とする正方形を切り取ると、残る長方形は横(b−'+k+'a) cm、縦a−(b−'+k+'a)=('+(k+1)+'a−b) cmである。よって、<br>R=2{(b−'+k+'a)+('+(k+1)+'a−b)}=2a<br>P=2(a+b)だから、<br>P−Q=2(a+b)−'+Qform+'='+(2*k)+'a='+kText+'×2a='+kText+'R<br>したがって、P−Q='+kText+'Rとなる。';
   return {model:{task,A,B,k,sampleA:sa,sampleB:sb,sample:{P,Q,R},baseContext:'長方形から正方形を切り取って残る長方形の周の長さを調べ、切り取る個数を増やして一般化する。'},answer:task===0?{value:[2*A,1]}:{proof:true,k,Qcoefficients:[2*(1-k),2],R:'2a'},answerKind:task===0?'number':'proof',
    questionHtml:task===0?'［先生が示した問題］で、2回切り取った後に残る長方形の周の長さは何cmか求めよ。':'［生徒のグループが作った問題］で、Q、Rをそれぞれa、bを用いた式で表し、P−Q='+kText+'Rとなることを証明せよ。',
    activityFrames:fs,drillContextHtml:context(fs,task),explanationHtml:task===0?ex0:proof,height:task===0?46:96};
  },answerText:p=>p.model.task===0?p.answer.value[0]+'cm':'Q='+(p.answer.k===2?'2(b−a)':'2(b−2a)')+'、R=2a、P−Q='+p.answer.k+'R'
 });

 /* 前の2つの数から次の数をつくる数の列 */
 const RULES=[
  {text:'すぐ前の2つの数の和',next:(x,y)=>x+y,count:10,claim:'1番目から10番目までの10個の数の和は、7番目の数の11倍',form:'11',target:'7番目の数の11倍'},
  {text:'すぐ前の数と、2つ前の数の2倍との和',next:(x,y)=>2*x+y,count:6,claim:'1番目から6番目までの6個の数の和は、1番目の数と2番目の数の和の21倍',form:'21',target:'1番目の数と2番目の数の和の21倍'},
  {text:'すぐ前の数の2倍から、2つ前の数を引いた数',next:(x,y)=>2*y-x,count:7,claim:'1番目から7番目までの7個の数の和は、4番目の数の7倍',form:'7',target:'4番目の数の7倍',increasing:true}
 ];
 const seqTerms=(rule,a,b,count)=>{const t=[a,b];while(t.length<count)t.push(rule===0?t.at(-2)+t.at(-1):rule===1?t.at(-1)+2*t.at(-2):2*t.at(-1)-t.at(-2));return t;};
 register({
  id:'original-two-term-sequence',label:'【新作】前の2つの数から次の数をつくる数の列・和の性質（標準）',
  references:[old(2017,'m29m.pdf'),ref(2026,url26)],
  method:'数の作り方の規則にしたがって、各番目の数を1番目a、2番目bの式で順に表し、和をまとめてくくり出す。',
  constraints:['1番目と2番目は1〜9の自然数','先生問題は「すぐ前の2つの数の和」、1番目から6番目まで','生徒問題の規則は3種類から選ぶ。引く規則では2番目を1番目より大きくする'],
  originalityChanges:['過去問の「位の数」「並んだ表」ではなく、作り方の規則だけが与えられた数の列','覚えた置き方（10a+b、n、n+1など）が使えず、規則から式を順に作る必要がある','生徒問題の規則と、和と比べる数を毎回変える'],verificationFamily:'activity_original_sequence',
  generate(H){
   const task=H.task%2,s=H.R(1,9),t=H.R(1,9),v=H.R(0,2),rule=RULES[v];let sa=H.R(1,8),sb=H.R(1,9);if(rule.increasing&&sb<=sa)sb=Math.min(9,sa+H.R(1,3));if(rule.increasing&&sb<=sa){sa=1;sb=4;}
   const teacherTerms=seqTerms(0,s,t,6),tsum=teacherTerms.reduce((x,y)=>x+y,0),ex=seqTerms(0,2,5,6),st=seqTerms(v,sa,sb,rule.count),ssum=st.reduce((x,y)=>x+y,0);
   const fs=frames({html:para('1番目と2番目に自然数を1つずつ決め、3番目からは、すぐ前の2つの数の和を書いて、数の列をつくる。例えば、1番目が2、2番目が5のとき、'+ex.join('、')+'、…となる。')+para('この数の列の、1番目から6番目までの6個の数の和と、5番目の数との関係を考える。')},{html:para('1番目と2番目に自然数を1つずつ決め'+(rule.increasing?'（ただし、2番目の数は1番目の数より大きくする）':'')+'、3番目からは、'+rule.text+'を書いて、数の列をつくる。')+para('この数の列で、'+rule.claim+'になることを考える。例えば、1番目が'+sa+'、2番目が'+sb+'のとき、数の列は'+st.join('、')+'となり、和は'+ssum+'である。')});
   const coef=(()=>{const terms=[[1,0],[0,1]];while(terms.length<rule.count){const x=terms.at(-2),y=terms.at(-1);terms.push(v===0?[x[0]+y[0],x[1]+y[1]]:v===1?[y[0]+2*x[0],y[1]+2*x[1]]:[2*y[0]-x[0],2*y[1]-x[1]]);}return terms;})();
   const sumCoef=coef.reduce((acc,c)=>[acc[0]+c[0],acc[1]+c[1]],[0,0]),f=Number(rule.form),inner=v===1?[1,1]:[sumCoef[0]/f,sumCoef[1]/f];
   const listText=coef.map((c,i)=>(i+1)+'番目 '+lin(c[0],c[1])).join('、');
   const ex0='1番目から順に'+teacherTerms.join('、')+'となる。<br>和は'+teacherTerms.join('+')+'='+tsum+'。<br>5番目の数は'+teacherTerms[4]+'で、'+tsum+'='+teacherTerms[4]+'×4 となっている。';
   const proof='1番目をa、2番目をbとすると、規則にしたがって、<br>'+listText+'<br>となる。これらの和は<br>'+lin(sumCoef[0],sumCoef[1])+'='+rule.form+'('+lin(inner[0],inner[1])+')<br>'+(v===1?'a+bは1番目の数と2番目の数の和':lin(inner[0],inner[1])+'は'+(v===0?'7':'4')+'番目の数')+'だから、'+rule.claim+'になる。';
   return {model:{task,s,t,variant:v,teacherTerms,sampleTerms:st,coefficients:coef,sumCoefficients:sumCoef,baseContext:'規則にしたがってつくる数の列の和を調べ、規則を変えて一般化する。'},answer:task===0?{value:[tsum,1]}:{proof:true,variant:v,factor:f,inner},answerKind:task===0?'number':'proof',
    questionHtml:task===0?'［先生が示した問題］で、1番目が'+s+'、2番目が'+t+'のとき、1番目から6番目までの6個の数の和を求めよ。':'［生徒のグループが作った問題］で、1番目の数をa、2番目の数をbとして、'+rule.claim+'になることを証明せよ。',
    activityFrames:fs,drillContextHtml:context(fs,task),explanationHtml:task===0?ex0:proof,height:task===0?46:96};
  },answerText:p=>p.model.task===0?String(p.answer.value[0]):'和='+p.answer.factor+'('+lin(p.answer.inner[0],p.answer.inner[1])+')（証明は解説を参照）'
 });

 /* 2けたずつに区切った4けたの数 */
 register({
  id:'original-four-digit-blocks',label:'【新作】4けたの数を2けたずつに区切る・入れかえた数との和や差（基礎）',
  references:[ref(2026,url26)],
  method:'4けたの数を、上2けたの数Aと下2けたの数Bを使って100A+Bと表す。各位の数で表す方法（別解）と比べる。',
  constraints:['A、Bはともに10以上99以下の整数','入れかえた数Mも4けたになる','生徒問題は差（99の倍数）か和（101の倍数）のどちらか'],
  originalityChanges:['各位の数ではなく、2けたのかたまりを1つの文字で表す','入れかえる単位を「位」から「2けたのかたまり」に変更','和と差のどちらを考えるかを毎回変える'],verificationFamily:'activity_original_blocks',
  generate(H){
   const task=H.task%2,A=H.R(10,99),B=H.R(10,99),diff=H.R(0,1)===0,sA=H.R(21,99),sB=H.R(10,sA-1);
   const N=100*A+B,sN=100*sA+sB,sM=100*sB+sA,sV=diff?sN-sM:sN+sM,name=diff?'N−M':'N+M',div=diff?99:101;
   const fs=frames({html:para('4けたの自然数Nを、上2けたの数Aと下2けたの数Bに分ける。ただし、AもBも10以上の数とする。例えば、N=2026のときA=20、B=26である。')+para('NからAとBの和を引いた数を考える。')},{html:para('4けたの自然数Nを、上2けたの数Aと下2けたの数Bに分け（AもBも10以上とする）、上2けたと下2けたを入れかえた4けたの数をMとする。')+para(name+'が'+div+'の倍数になることを考える。例えば、N='+sN+'のときM='+sM+'で、'+name+'='+sV+'='+div+'×'+(sV/div)+'である。')});
   const ex0='N='+N+'のときA='+A+'、B='+B+'。<br>N−(A+B)='+N+'−('+A+'+'+B+')='+N+'−'+(A+B)+'='+(N-A-B)+'。';
   const model=diff?'N=100A+B、M=100B+Aと表せる。<br>N−M=(100A+B)−(100B+A)=99A−99B=99(A−B)<br>A−Bは整数だから、99(A−B)は99の倍数である。<br>したがって、N−Mは99の倍数である。':'N=100A+B、M=100B+Aと表せる。<br>N+M=(100A+B)+(100B+A)=101A+101B=101(A+B)<br>A+Bは整数だから、101(A+B)は101の倍数である。<br>したがって、N+Mは101の倍数である。';
   const alt=diff?'Nの千の位をa、百の位をb、十の位をc、一の位をdとすると、N=1000a+100b+10c+d、M=1000c+100d+10a+b。<br>N−M=990a+99b−990c−99d=99(10a+b−10c−d)<br>10a+b−10c−dは整数だから、N−Mは99の倍数である。':'Nの千の位をa、百の位をb、十の位をc、一の位をdとすると、N=1000a+100b+10c+d、M=1000c+100d+10a+b。<br>N+M=1010a+101b+1010c+101d=101(10a+b+10c+d)<br>10a+b+10c+dは整数だから、N+Mは101の倍数である。';
   return {model:{task,A,B,N,diff,sampleA:sA,sampleB:sB,sampleN:sN,sampleM:sM,sampleValue:sV,baseContext:'4けたの数を2けたずつに分けて調べ、上下を入れかえた数との和や差へ広げる。'},answer:task===0?{value:[N-A-B,1]}:{proof:true,divisor:div,diff},answerKind:task===0?'number':'proof',
    questionHtml:task===0?'［先生が示した問題］で、N='+N+'のとき、N−(A+B)の値を求めよ。':'［生徒のグループが作った問題］で、N、MをそれぞれA、Bを用いた式で表し、'+name+'が'+div+'の倍数になることを証明せよ。',
    activityFrames:fs,drillContextHtml:context(fs,task),explanationHtml:task===0?ex0:'【模範解答】<br>'+model+'<br>【別解】各位の数で表す<br>'+alt,height:task===0?46:96};
  },answerText:p=>p.model.task===0?String(p.answer.value[0]):(p.answer.diff?'N−M=99(A−B)（99の倍数）':'N+M=101(A+B)（101の倍数）')
 });

 /* ---- 考える中身を変えた新作：結論を見つける・説明を直す・予想を直す ---- */
 const term=(c,v,first)=>{if(c===0)return '';const sign=c<0?'−':(first?'':'+'),a=Math.abs(c);return sign+(a===1&&v?'':a)+v;};
 const poly=(cs)=>{let out='',first=true;for(const [c,v] of cs){const t=term(c,v,first);if(t){out+=t;first=false;}}return out||'0';};
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};

 /* 電卓のキーでつくる4けたの数（結論を見つける） */
 const KEYS=[[7,8,9],[4,5,6],[1,2,3]],CORNER=['左上','右上','右下','左下'],CORNER_OFF=[[0,0],[0,1],[1,1],[1,0]],KEY_DELTA=[0,1,-2,-3];
 const keyOrder=(start,cw)=>[0,1,2,3].map(i=>cw?(start+i)%4:(start-i+4)%4);
 const keyNumber=(tl,order)=>{const ds=order.map(i=>tl+KEY_DELTA[i]);return ds.reduce((a,d)=>a*10+d,0);};
 const KEY_TL=[7,8,4,5];
 function keypadFigure(box){
  const cell=40,x0=10,y0=10;let b='';
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){b+='<rect x="'+(x0+c*cell+2)+'" y="'+(y0+r*cell+2)+'" width="'+(cell-4)+'" height="'+(cell-4)+'" rx="5" fill="none" stroke="#111"/><text data-role="keypad-key" data-row="'+r+'" data-col="'+c+'" data-fixed-label="true" x="'+(x0+(c+.5)*cell)+'" y="'+(y0+(r+.5)*cell+6)+'" text-anchor="middle" font-size="17">'+KEYS[r][c]+'</text>';}
  if(box)b+='<rect x="'+(x0+box.c*cell-2)+'" y="'+(y0+box.r*cell-2)+'" width="'+(2*cell+4)+'" height="'+(2*cell+4)+'" fill="none" stroke="#111" stroke-width="2.4"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" class="tokyo-figure" role="img" aria-label="電卓の1から9までのキーの並び" viewBox="0 0 '+(2*x0+3*cell)+' '+(2*y0+3*cell)+'">'+b+'</svg>';
 }
 register({
  id:'original-keypad-four-digits',label:'【新作・結論を見つける】電卓のキーでつくる4けたの数（標準）',
  references:[ref(2026,url26),old(2014,'m26m.pdf')],
  method:'キーの並びから「右は1大きい、下は3小さい」を読み取り、4つの数字を左上の数字xで表す。できる数を11(…)の形にして、いつも何の倍数かを自分で決める。',
  constraints:['電卓の配置（上の段から7 8 9／4 5 6／1 2 3）','縦2個、横2個の4つのキーを囲む','先生問題は左上から時計回り。生徒問題は読み始めのかどと回る向きを毎回変える','何の倍数になるかは問題文で示さない'],
  originalityChanges:['結論（何の倍数か）を問題文が示さず、生徒が見つける','数表ではなく、下に行くほど小さくなる電卓のキー配置','読み始めのかどと向きで式が変わる'],verificationFamily:'activity_original_keypad',
  generate(H){
   const task=H.task%2,tl=[5,7,8][H.R(0,2)];let start=H.R(0,3),cw=H.R(0,1)===1;if(start===0&&cw)start=2;
   const order=keyOrder(start,cw),ex=4521,teacherValue=keyNumber(tl,[0,1,2,3]),values=KEY_TL.map(x=>keyNumber(x,order)),g=values.reduce(gcd),sampleTl=[5,7,8,4][H.R(0,3)],sample=keyNumber(sampleTl,order);
   const pos=x=>{for(let r=0;r<3;r++)for(let c=0;c<3;c++)if(KEYS[r][c]===x)return {r,c};};
   const fs=frames({html:para('図1は、電卓の1から9までのキーの並びである。縦2個、横2個の4つのキーを□で囲み、左上のキーから時計回りに数字を読んで4けたの数をつくる。例えば、左上が4のとき、4、5、2、1と読んで4521となる。'),figureHtml:keypadFigure(pos(4))},{html:para('図1と同じように4つのキーを囲み、'+CORNER[start]+'のキーから'+(cw?'時計回り':'反時計回り')+'に数字を読んで4けたの数をつくる。例えば、左上が'+sampleTl+'のとき、'+order.map(i=>sampleTl+KEY_DELTA[i]).join('、')+'と読んで'+sample+'となる。')+para('生徒のグループは、どこを囲んでも、できる4けたの数はいつも、ある同じ2けたの自然数の倍数になることに気づいた。')});
   const offs=order.map(i=>KEY_DELTA[i]),dig=o=>o===0?'x':'(x'+(o>0?'+':'−')+Math.abs(o)+')',c0=offs.reduce((a,o)=>a*10+o,0),q=c0/11;
   const expand='1000'+dig(offs[0])+'+100'+dig(offs[1])+'+10'+dig(offs[2])+'+'+dig(offs[3]);
   const proof='左上のキーの数字をxとすると、右のキーは1大きく、下のキーは3小さいので、4つのキーの数字は<br>左上 x、右上 x+1、右下 x−2、左下 x−3<br>と表せる。'+CORNER[start]+'から'+(cw?'時計回り':'反時計回り')+'に読むと、できる4けたの数は<br>'+expand+'<br>='+poly([[1111,'x'],[c0,'']])+'<br>=11('+poly([[101,'x'],[q,'']])+')<br>'+poly([[101,'x'],[q,'']])+'は整数だから、できる4けたの数はいつも11の倍数である。<br>（左上が4のときは'+values[2]+'、5のときは'+values[3]+'で、この2つをどちらもわり切る2けたの自然数は11だけなので、求める数は11である。）';
   return {model:{task,tl,start,cw,order,values,gcd:g,sampleTl,sample,teacherValue,baseContext:'電卓のキーを囲んで読んだ4けたの数が、いつも何の倍数になるかを見つけて説明する。'},answer:task===0?{value:[teacherValue,1]}:{proof:true,divisor:11,expression:'11('+poly([[101,'x'],[q,'']])+')'},answerKind:task===0?'number':'proof',
    questionHtml:task===0?'［先生が示した問題］で、左上のキーが'+tl+'のときにできる4けたの数を求めよ。':'［生徒のグループが作った問題］で、生徒のグループが気づいた2けたの自然数を求めよ。また、左上のキーの数字をxとして、できる4けたの数がいつもその数の倍数になることを証明せよ。',
    activityFrames:fs,drillContextHtml:context(fs,task),explanationHtml:task===0?'左上が'+tl+'のとき、右上は'+(tl+1)+'、右下は'+(tl-2)+'、左下は'+(tl-3)+'である。時計回りに読むと '+teacherValue+'。':proof,height:task===0?46:96};
  },answerText:p=>p.model.task===0?String(p.answer.value[0]):'11の倍数（'+p.answer.expression+'）'
 });

 /* 2つの奇数の積と和（説明の誤りを直す） */
 const ODD_FACTS=[{sign:1,word:'加え',rule:'2つの数の積に、2つの数の和を加え、さらに1を加えた数',f:(a,b)=>a*b+a+b+1,expr:(a,b)=>a+'×'+b+'+'+a+'+'+b+'+1'},{sign:-1,word:'引き',rule:'2つの数の積から、2つの数の和を引き、さらに1を加えた数',f:(a,b)=>a*b-a-b+1,expr:(a,b)=>a+'×'+b+'−'+a+'−'+b+'+1'}];
 const ERRORS=['same','consecutive','examples'];
 register({
  id:'original-odd-explanation-fix',label:'【新作・説明を直す】2つの奇数でつくる数・誤った説明（標準）',
  references:[ref(2026,url26),ref(2025,url25)],
  method:'Sさんの説明が「すべての奇数の組」を表していないこと（同じ文字・連続する奇数・例だけ）を見ぬき、2m+1、2n+1と別の文字で置き直して説明する。',
  constraints:['先生問題の2つの奇数は3以上25以下で異なる','「和を加える」と「和を引く」の2種類','Sさんの誤りは3種類（同じ文字で表す・連続する奇数に限る・例だけで確かめる）'],
  originalityChanges:['正しい説明を書くだけでなく、示された説明の誤りを見つけて直す','誤り方を毎回変える','題材は「積と和からつくる数」で、(a+1)(b+1)の形が隠れている'],verificationFamily:'activity_original_fix',
  generate(H){
   const task=H.task%2,v=H.R(0,1),F=ODD_FACTS[v],err=ERRORS[H.R(0,2)];let a=2*H.R(1,12)+1,b=2*H.R(1,12)+1;if(a===b)b+=2;if(a>b)[a,b]=[b,a];
   const val=F.f(a,b),ex=F.f(3,5),s=F.sign;
   const fs=frames({html:para('2つの奇数について、'+F.rule+'を考える。例えば、3と5のとき、'+F.expr(3,5)+'='+ex+'となる。')},null);
   let sHtml,reason,sample=null;
   if(err==='same'){const c=s>0?[4,8,4]:[4,0,0];sample=c;const body=s>0?'(2n+1)(2n+1)+(2n+1)+(2n+1)+1':'(2n+1)(2n+1)−(2n+1)−(2n+1)+1';sHtml='2つの奇数を2n+1、2n+1（nは整数）とする。<br>'+body+'='+poly([[c[0],'n²'],[c[1],'n'],[c[2],'']])+'='+(s>0?'4(n²+2n+1)':'4n²')+'<br>'+(s>0?'n²+2n+1':'n²')+'は整数だから、4の倍数である。';reason='2つの奇数を同じ文字nで表しているので、2つの奇数が等しい場合しか説明していない。';}
   else if(err==='consecutive'){const c=s>0?[4,12,8]:[4,4,0];sample=c;const body=s>0?'(2n+1)(2n+3)+(2n+1)+(2n+3)+1':'(2n+1)(2n+3)−(2n+1)−(2n+3)+1';sHtml='2つの奇数を2n+1、2n+3（nは整数）とする。<br>'+body+'='+poly([[c[0],'n²'],[c[1],'n'],[c[2],'']])+'='+(s>0?'4(n²+3n+2)':'4(n²+n)')+'<br>'+(s>0?'n²+3n+2':'n²+n')+'は整数だから、4の倍数である。';reason='2n+1と2n+3は連続する2つの奇数なので、2つの奇数が連続する場合しか説明していない。';}
   else{const pairs=[[3,7],[5,9],[7,11]];sHtml=pairs.map(([x,y])=>x+'と'+y+'のとき、'+F.expr(x,y)+'='+F.f(x,y)+'=4×'+F.f(x,y)/4).join('<br>')+'<br>どれも4の倍数だから、2つの奇数でつくったこの数は、いつも4の倍数である。';reason='いくつかの例で確かめただけで、すべての奇数の組について成り立つことを示していない。';}
   fs.student={title:'生徒のグループが作った問題',html:para('生徒のグループは、［先生が示した問題］の数が「いつも4の倍数になる」と予想した。Sさんは、次のように説明した。')+'<div class="tokyo-student-explanation" data-role="student-explanation">'+para('【Sさんの説明】<br>'+sHtml)+'</div>'};
   const proof='【誤りの理由】<br>'+reason+'<br>【正しい説明】<br>m、nを整数として、2つの奇数を2m+1、2n+1と表す。<br>'+(s>0?'(2m+1)(2n+1)+(2m+1)+(2n+1)+1<br>=4mn+2m+2n+1+2m+1+2n+1+1<br>=4mn+4m+4n+4<br>=4(mn+m+n+1)<br>mn+m+n+1は整数だから、4(mn+m+n+1)は4の倍数である。':'(2m+1)(2n+1)−(2m+1)−(2n+1)+1<br>=4mn+2m+2n+1−2m−1−2n−1+1<br>=4mn<br>mnは整数だから、4mnは4の倍数である。')+'<br>したがって、2つの奇数でつくったこの数は、いつも4の倍数になる。';
   return {model:{task,variant:v,error:err,a,b,sign:s,studentCoefficients:sample,baseContext:'2つの奇数の積と和でつくる数について、誤った説明を見つけて正しく説明し直す。'},answer:task===0?{value:[val,1]}:{proof:true,error:err,reason},answerKind:task===0?'number':'proof',
    questionHtml:task===0?'［先生が示した問題］で、2つの奇数が'+a+'と'+b+'のときの数を求めよ。':'［生徒のグループが作った問題］で、Sさんの説明は、予想が正しいことの説明になっていない。その理由を書け。また、m、nを整数として2つの奇数を2m+1、2n+1と表し、予想が正しいことを証明せよ。',
    activityFrames:fs,drillContextHtml:context(fs,task),explanationHtml:task===0?F.expr(a,b)+'='+val+'。':proof,height:task===0?46:110};
  },answerText:p=>p.model.task===0?String(p.answer.value[0]):'理由：'+p.answer.reason
 });

 /* 本の見開きのページ番号（予想を直す） */
 register({
  id:'original-book-pages-revise',label:'【新作・予想を直す】本の見開きのページ番号（発展）',
  references:[ref(2025,url25),ref(2026,url26)],
  method:'見開きの左が偶数2kと表せることを使う。予想が成り立たない例を確かめたうえで、正しい「あまり」を見つけ、4s(k+…)+rの形にして説明する。',
  constraints:['横書きの本で、見開きの左のページは偶数、右は1大きい奇数','先生問題は見開き1つ（2ページ）の和','生徒問題は続けて開いた見開き2つまたは3つのページの和'],
  originalityChanges:['成り立たない予想を、成り立つ形に直す','わる数とあまりを生徒が決める','見開きの数sで、あまりの求め方（12k+15=12(k+1)+3など）が変わる'],verificationFamily:'activity_original_book',
  generate(H){
   const task=H.task%2,k=H.R(6,90),sum=4*k+1,s=H.R(2,3),mod=4*s,total0=s*(2*s-1),rem=total0%mod,shift=(total0-rem)/mod,ck=H.R(3,40),pages=Array.from({length:2*s},(_,i)=>2*ck+i),cs=pages.reduce((x,y)=>x+y,0);
   const fs=frames({html:para('横書きの本では、見開きの左のページの番号は偶数で、右のページの番号はそれより1大きい。例えば、左が20のとき右は21で、2ページの番号の和は41である。')+para('見開きの2ページの番号の和は、いつも4でわると1あまる数になる。')},{html:para('Sさんは「続けて開いた見開き'+s+'つ分、'+(2*s)+'ページの番号の和も、4でわると1あまる」と予想した。ところが、左のページが'+(2*ck)+'から始まるとき、'+pages.join('+')+'='+cs+'で、4でわると'+(cs%4)+'あまるので、この予想は正しくなかった。')+para('そこで生徒のグループは、'+(2*s)+'ページの番号の和を'+mod+'でわったときのあまりを調べることにした。')});
   const sumExpr=pages.map((_,i)=>i===0?'2k':'(2k+'+i+')').join('+'),lin=mod+'k+'+total0;
   const proof='最初の見開きの左のページの番号を2k（kは自然数）とすると、'+(2*s)+'ページの番号は2k、2k+1、…、2k+'+(2*s-1)+'と表せる。その和は<br>'+sumExpr+'<br>='+lin+(shift?'<br>='+mod+'(k+'+shift+')+'+rem:'')+'<br>'+(shift?'k+'+shift:'k')+'は整数だから、'+(shift?mod+'(k+'+shift+')':mod+'k')+'は'+mod+'の倍数であり、'+rem+'は'+mod+'より小さい。<br>したがって、'+(2*s)+'ページの番号の和を'+mod+'でわったあまりは、いつも'+rem+'である。';
   return {model:{task,k,sum,s,mod,rem,ck,pages,counterSum:cs,baseContext:'本の見開きのページ番号の和について、成り立たない予想を正しい形に直して説明する。'},answer:task===0?{value:[2*k,1]}:{proof:true,divisor:mod,remainder:rem},answerKind:task===0?'number':'proof',
    questionHtml:task===0?'［先生が示した問題］で、見開きの2ページの番号の和が'+sum+'のとき、左のページの番号を求めよ。':'［生徒のグループが作った問題］で、'+(2*s)+'ページの番号の和を'+mod+'でわったあまりを求めよ。また、最初の見開きの左のページの番号を2kとして、いつもそのあまりになることを証明せよ。',
    activityFrames:fs,drillContextHtml:context(fs,task),explanationHtml:task===0?'左のページを2kとすると、和は2k+(2k+1)=4k+1。<br>4k+1='+sum+' より 4k='+(sum-1)+'、2k='+(2*k)+'。':proof,height:task===0?46:96};
  },answerText:p=>p.model.task===0?String(p.answer.value[0]):'あまり '+p.answer.remainder+'（証明は解説を参照）'
 });
});

/* Independent checks: rebuild each table, cut, sequence or number by brute force; never calls the generators. */
(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.TokyoActivityOriginalVerifier=v;})(globalThis,function(){
 'use strict';
 function check(p){
  const m=p.model||{},errors=[];let checks=0;const ok=(c,msg)=>{checks++;if(!c&&!errors.includes(msg))errors.push(msg);};
  const T=p.activityFrames?.teacher?.html||'',S=p.activityFrames?.student?.html||'',val=p.answer?.value?p.answer.value[0]/p.answer.value[1]:null;
  ok(m.task===0||m.task===1,'task');ok(p.answerKind===(m.task===0?'number':'proof'),'answer kind');
  ok(!/undefined|NaN|Infinity/.test(p.questionHtml+p.explanationHtml+p.drillContextHtml+T+S),'printed value');
  ok(p.drillContextHtml.includes(m.task===0?T:S),'drill frame');
  if(p.verificationFamily==='activity_original_zigzag'){
   const table=(n,rows)=>{const g=[];let x=1;for(let r=0;r<rows;r++){const row=[];for(let c=0;c<n;c++)row.push(x++);g.push(r%2?row.reverse():row);}return g;};
   const g=table(m.n,m.k+1);if(m.task===0)ok(val===g[m.k-1][m.col-1]+g[m.k][m.col-1],'teacher sum');
   for(let n=2;n<=9;n++){const t=table(n,12);for(let r=1;r<=10;r++)for(let p0=1;p0<n;p0++){const a=t[r-1][p0-1],b=t[r-1][p0],c=t[r][p0-1],d=t[r][p0];ok((r%2?b*c-a*d:a*d-b*c)===2*r*n+1,'identity');}}
   const sg=table(m.sampleN,m.sampleM+1),s=m.sample,a=sg[m.sampleM-1][m.sampleP-1],b=sg[m.sampleM-1][m.sampleP],c=sg[m.sampleM][m.sampleP-1],d=sg[m.sampleM][m.sampleP];
   ok(s.a===a&&s.b===b&&s.c===c&&s.d===d&&s.value===2*m.sampleM*m.sampleN+1,'sample');ok(m.odd===(m.sampleM%2===1),'parity');
   ok(S.includes('a='+a+'、b='+b+'、c='+c+'、d='+d),'printed sample');ok(S.includes((m.odd?b+'×'+c+'−'+a+'×'+d:a+'×'+d+'−'+b+'×'+c)+'='+(m.odd?b*c-a*d:a*d-b*c)+'=2×'+m.sampleM+'×'+m.sampleN+'+1 '),'printed sample value');ok(S.includes('図2はn='+m.sampleN+'の例'),'printed sample n');ok(S.includes(m.odd?'mが奇数':'mが偶数'),'printed parity');
   const cells=[...(p.activityFrames.teacher.figureHtml||'').matchAll(/data-row="(\d+)" data-col="(\d+)"[^>]*>(\d+)</g)];ok(cells.length===4*m.n&&cells.every(x=>table(m.n,4)[x[1]-1][x[2]-1]===Number(x[3])),'figure numbers');
   if(m.task===1)ok(p.explanationHtml.includes(m.odd?'bc−ad=2mn+1':'ad−bc=2mn+1')&&p.questionHtml.includes(m.odd?'bc−ad=2mn+1':'ad−bc=2mn+1'),'printed conclusion');
  }else if(p.verificationFamily==='activity_original_square_cut'){
   const cut=(w,h,times)=>{for(let i=0;i<times;i++){const s=Math.min(w,h);if(w>=h)w-=s;else h-=s;}return [w,h];};
   ok(m.A<m.B&&m.B<2*m.A&&2*m.B!==3*m.A,'teacher range');if(m.task===0){const [w,h]=cut(m.B,m.A,2);ok(val===2*(w+h),'teacher perimeter');}
   for(let a=2;a<=20;a++)for(let b=m.k*a+1;b<(m.k+1)*a;b++){if(2*(b-m.k*a)===a)continue;const P=2*(a+b),q=cut(b,a,m.k),r=cut(b,a,m.k+1),Q=2*(q[0]+q[1]),R=2*(r[0]+r[1]);ok(P-Q===m.k*R&&R===2*a&&Q===2*(b-(m.k-1)*a),'identity');}
   const q=cut(m.sampleB,m.sampleA,m.k),r=cut(m.sampleB,m.sampleA,m.k+1);ok(m.sample.P===2*(m.sampleA+m.sampleB)&&m.sample.Q===2*(q[0]+q[1])&&m.sample.R===2*(r[0]+r[1]),'sample');
   ok(S.includes('P='+m.sample.P+'、Q='+m.sample.Q+'、R='+m.sample.R)&&S.includes(m.k+'a&lt;b&lt;'+(m.k+1)+'a'),'printed sample');
  }else if(p.verificationFamily==='activity_original_sequence'){
   const make=(v,a,b,n)=>{const t=[a,b];for(let i=2;i<n;i++){const x=t[i-2],y=t[i-1];t.push(v===0?x+y:v===1?y+2*x:2*y-x);}return t;};
   const tt=make(0,m.s,m.t,6),sum=tt.reduce((x,y)=>x+y,0);if(m.task===0)ok(val===sum,'teacher sum');ok(sum===4*tt[4],'teacher relation');
   for(let a=1;a<=12;a++)for(let b=1;b<=12;b++){if(m.variant===2&&b<=a)continue;const n=[10,6,7][m.variant],t=make(m.variant,a,b,n),s=t.reduce((x,y)=>x+y,0);ok(m.variant===0?s===11*t[6]:m.variant===1?s===21*(a+b):s===7*t[3],'identity');ok(t.every(x=>Number.isInteger(x)&&x>0),'natural numbers');}
   const st=make(m.variant,m.sampleTerms[0],m.sampleTerms[1],m.sampleTerms.length);ok(st.join()===m.sampleTerms.join(),'sample terms');ok(S.includes(st.join('、')+'となり、和は'+st.reduce((x,y)=>x+y,0)),'printed sample');
   if(m.task===1){const c=m.coefficients;ok(c.every((x,i)=>{const t=make(m.variant,3,7,c.length);return x[0]*3+x[1]*7===t[i];}),'term coefficients');}
  }else if(p.verificationFamily==='activity_original_blocks'){
   if(m.task===0)ok(val===m.N-m.A-m.B&&m.N===Number(String(m.A)+String(m.B)),'teacher value');
   for(let N=1010;N<=9999;N+=7){const A=Math.floor(N/100),B=N%100;if(B<10)continue;const M=B*100+A;ok((N-M)%99===0&&(N+M)%101===0&&(N-A-B)%99===0,'identity');}
   ok(m.sampleN===Number(String(m.sampleA)+String(m.sampleB))&&m.sampleM===Number(String(m.sampleB)+String(m.sampleA)),'sample numbers');
   ok(m.sampleValue===(m.diff?m.sampleN-m.sampleM:m.sampleN+m.sampleM)&&m.sampleValue>0&&m.sampleValue%(m.diff?99:101)===0,'sample value');ok(S.includes((m.diff?'N−M=':'N+M=')+m.sampleValue+'='+(m.diff?99:101)+'×'+m.sampleValue/(m.diff?99:101)),'printed sample');
  }else if(p.verificationFamily==='activity_original_keypad'){
   const K=[[7,8,9],[4,5,6],[1,2,3]],corners=[[0,0],[0,1],[1,1],[1,0]],read=(r,c,ord)=>Number(ord.map(i=>K[r+corners[i][0]][c+corners[i][1]]).join(''));
   const ord=m.order,all=[];for(let r=0;r<2;r++)for(let c=0;c<2;c++)all.push({tl:K[r][c],v:read(r,c,ord)});
   ok(all.every(x=>x.v%11===0),'multiple of 11');const twoDigit=[];for(let d=10;d<100;d++)if(all.every(x=>x.v%d===0))twoDigit.push(d);ok(twoDigit.length===1&&twoDigit[0]===11,'unique two-digit divisor');
   const g2=(a,b)=>b?g2(b,a%b):a,v4=all.find(x=>x.tl===4).v,v5=all.find(x=>x.tl===5).v,both=[];for(let d=10;d<100;d++)if(v4%d===0&&v5%d===0)both.push(d);ok(both.length===1&&both[0]===11,'4 and 5 settle it');
   if(m.task===0){const pos={7:[0,0],8:[0,1],4:[1,0],5:[1,1]}[m.tl];ok(val===read(pos[0],pos[1],[0,1,2,3]),'teacher value');}
   const sp={7:[0,0],8:[0,1],4:[1,0],5:[1,1]}[m.sampleTl];ok(m.sample===read(sp[0],sp[1],ord)&&S.includes('と読んで'+m.sample+'となる'),'printed sample');
   ok(!(ord.join()==='0,1,2,3'),'student differs from teacher');ok(T.includes('4521'),'teacher example');
   if(m.task===1){ok(p.explanationHtml.includes(v4+'、5のときは'+v5),'printed gcd values');const cw=[0,1,2,3].map(x=>[0,1,-2,-3][ord[x]]).reduce((a,o)=>a*10+o,0);ok(p.explanationHtml.includes('=11(101x'+(cw/11>0?'+'+cw/11:cw/11<0?'−'+(-cw/11):'')+')'),'printed factor');}
  }else if(p.verificationFamily==='activity_original_fix'){
   const f=m.sign>0?(a,b)=>a*b+a+b+1:(a,b)=>a*b-a-b+1;
   if(m.task===0)ok(val===f(m.a,m.b)&&m.a%2===1&&m.b%2===1&&m.a!==m.b,'teacher value');
   for(let a=1;a<=41;a+=2)for(let b=1;b<=41;b+=2)ok(f(a,b)%4===0,'claim');
   if(m.error!=='examples'){const g=m.error==='same'?n=>[2*n+1,2*n+1]:n=>[2*n+1,2*n+3],c=m.studentCoefficients;for(let n=-5;n<=5;n++){const [a,b]=g(n);ok(c[0]*n*n+c[1]*n+c[2]===f(a,b),'student expansion');}}
   else for(const [a,b] of [[3,7],[5,9],[7,11]])ok(S.includes(f(a,b)+'=4×'+f(a,b)/4),'student examples');
   const mn=(mm,nn)=>f(2*mm+1,2*nn+1);for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)ok(mn(x,y)===(m.sign>0?4*(x*y+x+y+1):4*x*y),'correct proof');
   if(m.task===1)ok(p.explanationHtml.includes('【誤りの理由】')&&p.explanationHtml.includes('【正しい説明】'),'headings');
   ok(T.includes('='+f(3,5)+'となる'),'teacher example');
  }else if(p.verificationFamily==='activity_original_book'){
   if(m.task===0)ok(val===2*m.k&&2*m.k+(2*m.k+1)===m.sum,'teacher value');
   const n=2*m.s;for(let k=1;k<=200;k++){let t=0;for(let i=0;i<n;i++)t+=2*k+i;ok(t%(4*m.s)===m.rem&&t%4!==1,'remainder');}
   ok(m.pages.reduce((a,b)=>a+b,0)===m.counterSum&&m.counterSum%4!==1&&S.includes('='+m.counterSum+'で、4でわると'+m.counterSum%4+'あまる'),'counterexample');
   ok(T.includes('左が20のとき右は21で、2ページの番号の和は41'),'teacher example');
  }else ok(false,'unknown family');
  return {ok:errors.length===0,errors,checks};
 }
 return {check};
});
