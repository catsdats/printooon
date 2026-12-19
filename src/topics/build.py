# 計算以外の単元（kt-*.js / kt-style.css）を index.html に組み込む。何度実行しても同じ結果になる。
import sys,re,os
here=os.path.dirname(os.path.abspath(__file__))
path=sys.argv[1]
s=open(path,encoding='utf8').read()
js='\n'.join(open(os.path.join(here,f),encoding='utf8').read() for f in ['kt-core.js','kt-g1.js','kt-g2.js','kt-g2b.js','kt-g3.js','kt-more1.js','kt-more2.js','kt-more3.js','kt-more4.js','kt-more5.js','kt-more6.js','kt-more7.js','kt-more8.js','kt-more9.js','kt-more10.js','kt-more11.js','kt-more12.js','kt-more13.js','kt-more14.js','kt-more15.js','kt-more16.js','kt-more17.js','kt-more18.js','kt-more19.js','kt-more20.js','kt-more21.js','kt-more22.js','kt-more23.js','kt-more24.js','kt-more25.js','kt-more26.js','kt-more27.js','kt-more28.js','kt-more29.js','kt-more30.js','kt-more31.js','kt-more32.js','kt-more33.js','kt-more34.js','kt-more35.js','kt-more36.js','kt-more37.js','kt-more38.js','kt-more39.js','kt-more40.js','kt-more41.js','kt-more42.js','kt-more43.js','kt-more44.js','kt-more45.js','kt-more46.js','kt-more47.js','kt-more48.js','kt-more49.js','kt-more50.js','kt-more51.js','kt-more52.js','kt-more53.js','kt-more54.js','kt-more55.js','kt-more56.js','kt-more57.js','kt-more58.js','kt-more59.js','kt-more60.js','kt-more61.js','kt-more62.js','kt-more63.js','kt-more64.js','kt-more65.js','kt-more66.js','kt-more67.js','kt-more68.js','kt-more69.js','kt-more70.js','kt-more71.js','kt-more72.js','kt-more73.js','kt-more74.js','kt-more75.js','kt-more76.js','kt-more77.js','kt-more78.js','kt-more79.js','kt-more80.js','kt-more81.js','kt-more82.js','kt-more83.js','kt-more84.js','kt-more85.js','kt-more86.js','kt-more87.js','kt-more88.js','kt-more89.js','kt-more90.js','kt-more91.js','kt-more92.js','kt-more93.js','kt-more94.js','kt-more95.js','kt-more96.js','kt-more97.js','kt-more98.js','kt-more99.js','kt-more100.js','kt-more101.js','kt-more102.js','kt-more103.js','kt-more104.js','kt-more105.js','kt-more106.js','kt-more107.js','kt-more108.js','kt-more109.js','kt-more110.js','kt-more111.js','kt-more112.js','kt-more113.js','kt-more114.js','kt-more115.js','kt-more116.js','kt-more117.js','kt-more118.js','kt-more119.js','kt-more120.js','kt-more121.js','kt-more122.js','kt-more123.js','kt-more124.js','kt-more125.js','kt-more126.js','kt-more127.js','kt-more128.js','kt-more129.js','kt-more130.js','kt-more131.js','kt-more132.js','kt-more133.js','kt-more134.js','kt-more135.js','kt-more136.js','kt-more137.js','kt-more138.js','kt-more139.js','kt-more140.js','kt-more141.js','kt-more142.js','kt-more143.js','kt-more144.js','kt-more145.js','kt-more146.js','kt-more147.js','kt-more148.js','kt-more149.js','kt-more150.js','kt-more151.js','kt-more152.js','kt-more153.js','kt-app.js'])
css=open(os.path.join(here,'kt-style.css'),encoding='utf8').read()
assert '</script' not in js
block='<!-- kt-topics:start -->\n<style>\n'+css+'</style>\n<script>\n/* 計算以外の単元（図形・関数・データ・文章題） */\n(function(){\n'+js+'\n})();\n</script>\n<!-- kt-topics:end -->\n'
if '<!-- kt-topics:start -->' in s:
    s=re.sub(r'<!-- kt-topics:start -->.*?<!-- kt-topics:end -->\n',lambda m:block,s,flags=re.S)
else:
    i=s.rfind('</body>');assert i>0
    s=s[:i]+block+s[i:]
open(path,'w',encoding='utf8').write(s)
print('ok',len(s))
