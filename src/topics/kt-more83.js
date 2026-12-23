/* --- 定期アップデート81：2人の進むようすを表すグラフ --- */
function diag83(T,D,a,b){const X0=34,X1=222,Y0=150,Y1=22;const px=x=>X0+(X1-X0)*x/T,py=y=>Y0-(Y0-Y1)*y/D;const t=(x,y,s,anc='middle',fs=10)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${fs}" text-anchor="${anc}">${s}</text>`;
 let g=`<line x1="${X0}" y1="${Y0}" x2="${X1+10}" y2="${Y0}" stroke="#000" stroke-width="1"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1-12}" stroke="#000" stroke-width="1"/>`;
 g+=`<line x1="${px(0)}" y1="${py(0)}" x2="${px(T)}" y2="${py(D)}" stroke="#000" stroke-width="1.4"/><line x1="${px(a)}" y1="${py(0)}" x2="${px(b)}" y2="${py(D)}" stroke="#000" stroke-width="1.4"/>`;
 g+=`<line x1="${X0}" y1="${py(D)}" x2="${px(T)}" y2="${py(D)}" stroke="#000" stroke-width="0.6" stroke-dasharray="3 2"/><line x1="${px(b)}" y1="${py(D)}" x2="${px(b)}" y2="${Y0}" stroke="#000" stroke-width="0.6" stroke-dasharray="3 2"/><line x1="${px(T)}" y1="${py(D)}" x2="${px(T)}" y2="${Y0}" stroke="#000" stroke-width="0.6" stroke-dasharray="3 2"/>`;
 g+=t(X0-6,Y0+12,'O')+t(px(a),Y0+12,a)+t(px(b),Y0+12,b)+t(px(T),Y0+12,T)+t(X0-4,py(D)+4,D.toLocaleString(),'end',9)+t(X1+12,Y0+4,'x（分）','start',9)+t(X0+4,Y1-14,'y（m）','start',9);
 const mt=T*0.45;g+=t(px(mt)+4,py(D*mt/T)+14,'弟','start',10);const mb=a+(b-a)*0.55;g+=t(px(mb)-6,py(D*(mb-a)/(b-a)),'兄','end',10);
 return `<svg viewBox="0 0 272 170" width="250">${g}</svg>`}/* 右はしの「x（分）」が切れないよう横を広げる */
addVariants('t2_linf','use',
 d=>{if(d!==2)return null;for(let k=0;k<400;k++){const v1=pick([50,60,70,75,80]),v2=pick([150,180,200,240,250,300]),a=R(4,14),T=pick([20,24,25,30,32,36,40,45]);const D=v1*T;if(D%v2)continue;const b=a+D/v2;if(b>=T-2||b-a<4)continue;
  const xm=v2*a/(v2-v1);if(!Number.isInteger(xm)||xm>=b)continue;const ym=v1*xm;if((b-a)*188/T<16||(T-b)*188/T<16||a*188/T<16)continue;
  return P(`弟は家を出発し、家から${D.toLocaleString()}m離れた図書館まで一定の速さで歩きました。兄は弟が出発してから${a}分後に家を出発し、同じ道を自転車で一定の速さで図書館まで進みました。右の図は、弟が出発してから ${X} 分後の家からの道のりを ${Y} m として、2人の進むようすを表したものです。<br>(1) 弟と兄のそれぞれについて、${Y} を ${X} の式で表しなさい。<br>(2) 兄が弟に追いつくのは、弟が出発してから何分後ですか。また、それは家から何mの地点ですか。`,
   `(1) 弟 ${Y} = ${v1}${X}、兄 ${Y} = ${v2}${X} − ${v2*a}　(2) ${xm}分後、家から${ym.toLocaleString()}m`,
   eqLines(`(1) 弟は${T}分で${D.toLocaleString()}m進むので、分速 ${D} ÷ ${T} = ${v1}（m）　よって ${Y} = ${v1}${X}`,`兄は${b} − ${a} = ${b-a}（分）で${D.toLocaleString()}m進むので、分速 ${D} ÷ ${b-a} = ${v2}（m）`,`兄のグラフは点 (${a}, 0) を通るので　${Y} = ${v2}(${X} − ${a})　すなわち ${Y} = ${v2}${X} − ${v2*a}`,`(2) ${v1}${X} = ${v2}${X} − ${v2*a}　より　${v2-v1}${X} = ${v2*a}、${X} = ${xm}`,`${Y} = ${v1} × ${xm} = ${ym}`),{blanks:['(1)','(2)'],fig:diag83(T,D,a,b)})}return null});
