/* --- 定期アップデート83：水を蒸発させる・食塩を加える食塩水／時速と分速が混じる速さ --- */
const pc85=a=>'<span class="frac"><span class="top">'+a+'</span><span class="bottom">100</span></span>';
addVariants('t1_eqword','ratio',
 d=>{if(d===0)return null;
  if(d===1){for(let t=0;t<300;t++){const a=R(2,9),b=R(a+1,15),w=R(2,12)*50;const x=w*(b-a)/b;if(!Number.isInteger(x)||x<=0||x>=w)continue;
   return P(`${a}%の食塩水が${w}gあります。この食塩水を熱して水を蒸発させ、${b}%の食塩水にするには、水を何g蒸発させればよいですか。`,`${x}g`,eqLines(`蒸発させる水を ${X} g とする。水を蒸発させても食塩の量は変わらない`,`${w} × ${pc85(a)} = (${w} − ${X}) × ${pc85(b)}`,`両辺に100をかけて ${a*w} = ${b}(${w} − ${X})`,`${a*w} = ${b*w} − ${b}${X}`,`${b}${X} = ${b*w-a*w}`,`${X} = ${x}`))}return null}
  for(let t=0;t<400;t++){const a=R(2,12),b=pick([10,12,15,16,20,25]),w=R(2,16)*50;if(b<=a)continue;const x=w*(b-a)/(100-b);if(!Number.isInteger(x)||x<=0||x>200)continue;
   return P(`${a}%の食塩水が${w}gあります。これに食塩を加えて${b}%の食塩水にするには、食塩を何g加えればよいですか。`,`${x}g`,eqLines(`加える食塩を ${X} g とする。食塩を加えると、食塩の量も食塩水の量も ${X} g ずつ増える`,`${w} × ${pc85(a)} + ${X} = (${w} + ${X}) × ${pc85(b)}`,`両辺に100をかけて ${a*w} + 100${X} = ${b}(${w} + ${X})`,`${a*w} + 100${X} = ${b*w} + ${b}${X}`,`${100-b}${X} = ${b*w-a*w}`,`${X} = ${x}`))}return null});
addVariants('t1_eqword','speed',
 d=>{if(d!==0)return null;const v=pick([3.6,4.2,4.8,5.4,6]),m1=Math.round(v*1000/60),m2=pick([50,60,70,80,90]),t=R(8,30);if(m1===m2)return null;const D=(m1+m2)*t;const km=String(D/1000);
  return P(`AさんとBさんが同じ地点から反対の方向に同時に歩き始めます。Aさんは時速${v}km、Bさんは分速${m2}mで歩きます。2人の間の道のりが${km}kmになるのは、歩き始めてから何分後ですか。`,`${t}分後`,eqLines(`時速${v}km は、1時間（60分）に ${v*1000}m 進む速さなので、分速 ${v*1000} ÷ 60 = ${m1}（m）`,`${km}km = ${D}m`,`${X} 分後に ${D}m 離れるとすると　${m1}${X} + ${m2}${X} = ${D}`,`${m1+m2}${X} = ${D}`,`${X} = ${t}`))});
