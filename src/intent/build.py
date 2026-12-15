# 「どんなプリント？」欄（intent.js / intent.css）を index.html に組み込む。何度実行しても同じ結果になる。
import sys,re,os
here=os.path.dirname(os.path.abspath(__file__))
path=sys.argv[1]
s=open(path,encoding='utf8').read()
js=open(os.path.join(here,'intent.js'),encoding='utf8').read()
css=open(os.path.join(here,'intent.css'),encoding='utf8').read()
assert '</script' not in js and '</style' not in css
block='<!-- intent:start -->\n<style>\n'+css+'</style>\n<script>\n'+js+'</script>\n<!-- intent:end -->\n'
if '<!-- intent:start -->' in s:
    s=re.sub(r'<!-- intent:start -->.*?<!-- intent:end -->\n',lambda m:block,s,flags=re.S)
else:
    i=s.rfind('</body>');assert i>0
    s=s[:i]+block+s[i:]
open(path,'w',encoding='utf8').write(s)
print('ok',len(s))
