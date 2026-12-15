# 計算単元の途中式（steps-core.js / steps.js / pages.js / steps.css）を index.html に組み込む。何度実行しても同じ結果になる。
import sys,re,os
here=os.path.dirname(os.path.abspath(__file__))
path=sys.argv[1]
s=open(path,encoding='utf8').read()
js='\n'.join(open(os.path.join(here,f),encoding='utf8').read() for f in ['steps-core.js','steps.js','pages.js'])
css=open(os.path.join(here,'steps.css'),encoding='utf8').read()
assert '</script' not in js
block='<!-- steps:start -->\n<style>\n'+css+'</style>\n<script>\n/* 計算単元の解答と途中式 */\n'+js+'\n</script>\n<!-- steps:end -->\n'
if '<!-- steps:start -->' in s:
    s=re.sub(r'<!-- steps:start -->.*?<!-- steps:end -->\n',lambda m:block,s,flags=re.S)
else:
    i=s.find('<!-- kt-topics:start -->');assert i>0
    s=s[:i]+block+s[i:]
open(path,'w',encoding='utf8').write(s)
print('ok',len(s))
