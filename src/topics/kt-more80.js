/* --- 定期アップデート78：円周角の定理の逆 --- */
addVariants('t3_circ','angle',
 d=>{if(d!==1)return null;const L=['ア','イ','ウ','エ'];for(let t=0;t<200;t++){const pairs=pick([['BAC','BDC','A、D','BC'],['ABD','ACD','B、C','AD'],['CAD','CBD','A、B','CD'],['ADB','ACB','D、C','AB']]);
  const opts=[];for(let i=0;i<4;i++){const x=R(25,75);const kind=pick(['yes','diff','side']);const y=kind==='diff'?x+pick([-8,-5,-3,3,5,8]):x;if(kind==='side'&&x+y===180)continue;opts.push({x,y,same:kind!=='side',ok:kind==='yes'})}
  if(opts.length<4)continue;const nOk=opts.filter(o=>o.ok).length;if(nOk<1||nOk>2)continue;const ans=L.filter((l,i)=>opts[i].ok).join('、');
  return P(`次の問いに答えなさい。<br>(1) 2点 P、Q が直線 AB について同じ側にあって ∠APB = ∠AQB ならば、4点 A、B、P、Q は1つの円周上にある。これを（　　）の定理の逆という。（　）にあてはまることばを答えなさい。<br>(2) 4点 A、B、C、D について、次のア〜エのうち、4点 A、B、C、D が1つの円周上にあるといえるものをすべて選びなさい。<br>${opts.map((o,i)=>`${L[i]}　∠${pairs[0]} = ${o.x}°、∠${pairs[1]} = ${o.y}°、点 ${pairs[2]} は直線 ${pairs[3]} について${o.same?'同じ側':'反対側'}にある`).join('<br>')}`,`(1) 円周角　(2) ${ans}`,
   eqLines('(1) 円周角の定理の逆',`(2) 点 ${pairs[2]} が直線 ${pairs[3]} について同じ側にあり、∠${pairs[0]} = ∠${pairs[1]} のとき、1つの円周上にある`,...opts.map((o,i)=>`${L[i]}：${o.ok?'同じ側で角が等しいので、いえる':!o.same?'同じ側にないので、いえない':'∠'+pairs[0]+' ≠ ∠'+pairs[1]+' なので、いえない'}`)),{blanks:['(1)','(2)']})}return null});
