# 更新履歴（changelog.json）を index.html の「更新履歴」画面に組み込み、CHANGELOG.md も作る。何度実行しても同じ結果になる。
# 使い方: python3 src/changelog/build.py index.html
# 更新したら changelog.json の先頭に {"date":"YYYY-MM-DD HH:MM"（日本時間）,"items":["学年 単元：内容（難しさ）", ...]} を1件足してから実行する。
import sys,re,os,json
here=os.path.dirname(os.path.abspath(__file__))
path=sys.argv[1]
log=json.load(open(os.path.join(here,'changelog.json'),encoding='utf8'))
for e in log:
    assert re.fullmatch(r'\d{4}-\d\d-\d\d \d\d:\d\d',e['date']) and e['items'],e
log.sort(key=lambda e:e['date'],reverse=True)
data=json.dumps([{'date':e['date'],'items':e['items']} for e in log],ensure_ascii=False).replace('<','\\u003c')
css=open(os.path.join(here,'changelog.css'),encoding='utf8').read()
js=open(os.path.join(here,'changelog.js'),encoding='utf8').read()
block='<!-- changelog:start -->\n<style>\n'+css+'</style>\n<script>\n(function(){\nconst LOG='+data+';\n'+js+'\n})();\n</script>\n<!-- changelog:end -->\n'
s=open(path,encoding='utf8').read()
if '<!-- changelog:start -->' in s:
    s=re.sub(r'<!-- changelog:start -->.*?<!-- changelog:end -->\n',lambda m:block,s,flags=re.S)
else:
    i=s.rfind('</body>');assert i>0
    s=s[:i]+block+s[i:]
open(path,'w',encoding='utf8').write(s)
def jp(d):
    y,m,dd=d[:10].split('-');return f'{y}年{int(m)}月{int(dd)}日 {int(d[11:13])}:{d[14:]}'
md=['# プリントぅーん 更新履歴','','新しい順です。時刻は日本時間です。アプリの画面右上の「更新履歴」からも見られます。','']
for e in log:
    md.append('## '+jp(e['date']));md.append('');md+=['- '+x for x in e['items']];md.append('')
open(os.path.join(here,'..','..','CHANGELOG.md'),'w',encoding='utf8').write('\n'.join(md))
print('ok',len(log),'entries')
