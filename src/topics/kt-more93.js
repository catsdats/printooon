/* --- 定期アップデート92：学年ごとの割合から人数を求める連立方程式 --- */
addVariants('t2_simword','percent',
 d=>{if(d!==1)return null;const [club,g1,g2]=pick([['運動部に入っている','1年生','2年生'],['自転車で通学している','1年生','2年生'],['図書委員会の読書週間に参加した','2年生','3年生']]);
  let x,y,a,b,K,N,ok=false;for(let i=0;i<300&&!ok;i++){a=pick([20,25,30,40,45,50,60,75]);b=pick([20,25,30,40,45,50,60,75]);if(a===b)continue;x=R(80,160);y=R(80,160);if(x===y)continue;if((x*a)%100||(y*b)%100)continue;N=x+y;K=x*a/100+y*b/100;ok=true}
  if(!ok)return null;const F=v=>`<span class="frac"><span class="top">${v}</span><span class="bottom">100</span></span>`;const fa=F(a),fb=F(b);
  return P(`ある中学校の${g1}と${g2}の生徒は、合わせて${N}人です。このうち、${club}生徒は、${g1}では${g1}全体の${a}%、${g2}では${g2}全体の${b}%で、合わせて${K}人でした。${g1}と${g2}の生徒の人数を、それぞれ求めなさい。`,`${g1} ${x}人、${g2} ${y}人`,
   eqLines(`${g1}の生徒を ${X} 人、${g2}の生徒を ${Y} 人とすると`,`${X} + ${Y} = ${N}　…①`,`${fa}${X} + ${fb}${Y} = ${K}　…②`,`②の両辺に100をかけて　${a}${X} + ${b}${Y} = ${100*K}　…②'`,a>b?`①×${a} − ②' より　${a-b}${Y} = ${a*N-100*K}　${Y} = ${y}`:`②' − ①×${a} より　${b-a}${Y} = ${100*K-a*N}　${Y} = ${y}`,`①に代入して　${X} = ${N} − ${y} = ${x}`,`${g1} ${x}人、${g2} ${y}人`))});
