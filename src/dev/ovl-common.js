/* 開発用ページの共通部分：結果をまとめて表示する */
window.OVLR=(function(){const res={},ex=[],cnt={};let figs=0;
 function add(key,svg){figs++;const h=OVL.scan(svg);cnt[key]=cnt[key]||{f:0,o:0,k:{}};cnt[key].f++;
  const real=h.filter(x=>!(x.kind==='line'&&x.text.halo)&&x.kind!=='faint');const fa=h.filter(x=>x.kind==='faint');if(fa.length){cnt[key]=cnt[key]||{f:0,o:0,k:{}};cnt[key].faint=(cnt[key].faint||0)+1}if(!real.length)return 0;cnt[key].o++;for(const x of real){const kk=x.kind+':'+x.text.s+(x.kind==='text'?'~'+x.what:'');cnt[key].k[kk]=(cnt[key].k[kk]||0)+1}
  if(ex.filter(e=>e.key===key).length<2&&ex.length<160)ex.push({key,html:OVL.sample(svg,real),what:real.map(x=>x.text.s+'['+x.text.dbg+']('+({line:'線',point:'点',text:'文字',out:'外',faint:'薄い線'}[x.kind])+(x.kind==='text'?' '+x.what:'')+')').join(' ')});return real.length}
 function show(title){const keys=Object.keys(cnt).filter(k=>cnt[k].o).sort((a,b)=>cnt[b].o/cnt[b].f-cnt[a].o/cnt[a].f);
  const tot=Object.values(cnt).reduce((a,c)=>a+c.o,0),ftot=Object.values(cnt).reduce((a,c)=>a+(c.faint||0),0);const out=document.getElementById('out');
  out.textContent='図 '+figs+'、重なりのある図 '+tot+'、型 '+keys.length+'\n'+keys.map(k=>'OV '+k+'  '+cnt[k].o+'/'+cnt[k].f+'  '+Object.entries(cnt[k].k).sort((a,b)=>b[1]-a[1]).slice(0,4).map(e=>e[0]+'×'+e[1]).join(' ')).join('\n');
  const g=document.getElementById('gal');g.innerHTML=ex.map((e,i)=>'<div class="ex"><div>'+(i+1)+'. '+e.key+'：'+e.what+'</div>'+e.html+'</div>').join('');
  const p=document.createElement('p');p.id='sum';p.textContent='OVSUM 図 '+figs+' 重なり '+tot+' 型 '+keys.length+' 薄い線だけ '+ftot;document.body.prepend(p)}
 return {add,show,cnt}})();
