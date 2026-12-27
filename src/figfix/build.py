# 図の文字の置き場所を直す仕組み（figfix.js）を index.html に組み込む。何度実行しても同じ結果になる。
import sys,re,os
here=os.path.dirname(os.path.abspath(__file__))
path=sys.argv[1]
s=open(path,encoding='utf8').read()
js=open(os.path.join(here,'figfix.js'),encoding='utf8').read()
assert '</script' not in js
block='<!-- figfix:start -->\n<script>\n'+js+'\n</script>\n<!-- figfix:end -->\n'
if '<!-- figfix:start -->' in s:
    s=re.sub(r'<!-- figfix:start -->.*?<!-- figfix:end -->\n',lambda m:block,s,flags=re.S)
else:
    i=s.find('<!-- steps:start -->');assert i>0
    s=s[:i]+block+s[i:]
open(path,'w',encoding='utf8').write(s)
print('ok',len(s))
