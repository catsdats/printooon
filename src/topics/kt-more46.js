/* --- 定期アップデート44：男女から2人を選ぶ確率・役割のちがう2人を選ぶ確率 --- */
addVariants('t2_prob','choose',
 d=>{if(d!==1)return null;const b=R(2,3),g=R(2,3);const N=b+g;const bs=range(1,b).map(i=>'男子'+'ABC'[i-1]),gs=range(1,g).map(i=>'女子'+'ABCDEF'[b+i-1]);const all=bs.concat(gs);const ps=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)ps.push([all[i],all[j]]);
  const evs=[['男子1人と女子1人',p=>p[0][0]!==p[1][0]],['女子2人',p=>p[0][0]==='女'&&p[1][0]==='女'],['少なくとも1人は男子',p=>p[0][0]==='男'||p[1][0]==='男']];const [t,fn]=pick(evs);const ok=ps.filter(fn);
  return P(`男子${b}人、女子${g}人の合わせて${N}人の中から、くじびきで2人の代表を選びます。${t}が選ばれる確率を求めなさい。`,fr(ok.length,ps.length),
   `男子を ${bs.map(x=>x.slice(-1)).join('、')}、女子を ${gs.map(x=>x.slice(-1)).join('、')} とすると、2人の選び方は ${ps.length} 通り（${ps.map(p=>`{${p[0].slice(-1)}, ${p[1].slice(-1)}}`).join('、')}）。${t}が選ばれるのは ${ok.map(p=>`{${p[0].slice(-1)}, ${p[1].slice(-1)}}`).join('、')} の ${ok.length} 通り。確率は ${fPr(ok.length,ps.length)}`)},
 d=>{if(d!==2)return null;const N=pick([4,5,6]);const ns=['A','B','C','D','E','F'].slice(0,N);const all=[];for(const x of ns)for(const y of ns)if(x!==y)all.push([x,y]);
  const evs=[['Aが委員長に選ばれる',p=>p[0]==='A'],['Aが委員長か副委員長のどちらかに選ばれる',p=>p[0]==='A'||p[1]==='A'],['AもBも選ばれない',p=>p[0]!=='A'&&p[0]!=='B'&&p[1]!=='A'&&p[1]!=='B'],['AとBの2人がそろって選ばれる',p=>p.includes('A')&&p.includes('B')],['Aは選ばれ、Bは選ばれない',p=>p.includes('A')&&!p.includes('B')]];const [t,fn]=pick(evs);const ok=all.filter(fn);
  return P(`${ns.join('、')} の${N}人の中から、くじびきで委員長と副委員長を1人ずつ選びます。${t}確率を求めなさい。`,fr(ok.length,all.length),
   eqLines(`委員長の選び方は${N}通り、そのそれぞれについて副委員長の選び方は${N-1}通りなので、選び方は全部で　${N} × ${N-1} = ${all.length}（通り）`,`（委員長, 副委員長）と表すと、${t}のは ${ok.map(p=>`(${p[0]}, ${p[1]})`).join('、')} の ${ok.length} 通り`,`確率は　${fPr(ok.length,all.length)}`))});
