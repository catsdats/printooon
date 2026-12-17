/* --- 定期アップデート57：三角柱・正四角錐の辺の位置関係 --- */
addVariants('t1_solid','position',
 d=>{if(d!==1)return null;const pr=R(0,1);let Pt,E,name;
  if(pr){Pt={A:[0,0,0],B:[4,0,0],C:[1,3,0],D:[0,0,5],E:[4,0,5],F:[1,3,5]};E=['AB','BC','AC','DE','EF','DF','AD','BE','CF'];name='三角柱ABC-DEF';}
  else{Pt={A:[0,0,0],B:[4,0,0],C:[4,4,0],D:[0,4,0],O:[2,2,5]};E=['AB','BC','CD','DA','OA','OB','OC','OD'];name='正四角錐O-ABCD';}
  const sub=(p,q)=>p.map((v,i)=>v-q[i]),cr=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2],z=u=>u.every(x=>x===0);
  const dir=e=>sub(Pt[e[1]],Pt[e[0]]);const t=pick(E);const par=[],skew=[];
  for(const e of E){if(e===t)continue;const c=cr(dir(t),dir(e));if(z(c)){par.push(e);continue}if(dot(sub(Pt[e[0]],Pt[t[0]]),c)!==0)skew.push(e)}
  const ls=a=>a.length?a.map(e=>'辺'+e).join('、'):'ない';
  return P(`${name}について、次の問いに答えなさい。<br>(1) 辺${t}と平行な辺をすべて答えなさい。<br>(2) 辺${t}とねじれの位置にある辺をすべて答えなさい。`,`(1) ${ls(par)}　(2) ${ls(skew)}`,
   eqLines(`(1) 同じ平面上にあって交わらない辺が平行な辺なので　${ls(par)}`,`(2) 平行でなく、交わりもしない辺がねじれの位置にある辺`,`辺${t}と交わる辺（辺${t}の両はしの頂点を通る辺）と平行な辺を除くと　${ls(skew)}`),{blanks:['(1)','(2)']})});
