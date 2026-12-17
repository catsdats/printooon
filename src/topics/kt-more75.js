/* --- 定期アップデート73：乱数で標本を選ぶ・長方形を対角線で折り返す --- */
addVariants('t3_sample','kind',
 d=>{if(d!==1)return null;for(let _t=0;_t<300;_t++){const N=R(15,38)*10,k=4;const ch=[],why=[],got=[];let skip=0,dup=0;
  while(got.length<k&&ch.length<12){const r=R(0,9);let v;
   if(r<3){v=R(N+1,999)}else if(r<4&&got.length){v=pick(got)}else{v=R(1,N)}
   const st=String(v).padStart(3,'0');ch.push(st);
   if(v>N){why.push(`${st} → ${N} より大きいので使わない`);skip++}else if(got.includes(v)){why.push(`${st} → すでに選んだ番号なので使わない`);dup++}else{got.push(v);why.push(`${st} → ${v}番`)}}
  if(got.length<k||skip<2||dup<1||ch.length>10)continue;
  const dig=ch.join('')+String(R(0,9));const grp=dig.match(/.{1,5}/g).join(' ');
  return P(`ある中学校の生徒${N}人に、1から${N}までの番号をつけ、乱数を使って${k}人を選びます。次の数字の列は乱数表の一部です。この列を左から3けたずつ区切って読み、番号を決めます。選ばれる${k}人の番号を、選ばれる順に答えなさい。<br>${grp}`,got.map(v=>v+'番').join('、'),
   eqLines(`左から3けたずつ区切る：${ch.join('、')}、…`,...why,`${N}より大きい数と、2回目に出た数は使わない`),{blanks:['番号']})}return null});
addVariants('t2_quad','special',
 d=>{if(d!==2)return null;const a=R(18,40);
  return P(`長方形ABCDを、対角線BDを折り目として折り返し、点Cが移った点をEとします。辺ADと線分BEの交点をFとします。∠DBC = ${a}° のとき、次の問いに答えなさい。<br>(1) ∠AFB の大きさを求めなさい。<br>(2) △FBD はどんな三角形ですか。`,`(1) ${2*a}°　(2) FB = FD の二等辺三角形`,
   eqLines(`折り返した角は等しいので、∠FBD = ∠DBC = ${a}°`,`AD ∥ BC で錯角は等しいので、∠FDB = ∠DBC = ${a}°`,`(1) ∠AFB は△FBDの外角なので、∠AFB = ${a}° + ${a}° = ${2*a}°`,`(2) ∠FBD = ∠FDB なので、△FBD は FB = FD の二等辺三角形`),{blanks:['(1)','(2)']})});
