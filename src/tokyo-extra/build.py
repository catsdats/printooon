# 都立入試 大問1・3・4・5の新作（extra.js）を index.html に組み込む。何度実行しても同じ結果になる。
# 使い方: python3 src/tokyo-extra/build.py index.html
import sys,re,os,json,subprocess
here=os.path.dirname(os.path.abspath(__file__))
path=sys.argv[1]
s=open(path,encoding='utf8').read()
js=open(os.path.join(here,'extra.js'),encoding='utf8').read()
block='/* tokyo-extra:start */\n'+js.rstrip('\n')+'\n/* tokyo-extra:end */\n'
if '/* tokyo-extra:start */' in s:
    s=re.sub(r'/\* tokyo-extra:start \*/.*?/\* tokyo-extra:end \*/\n',lambda m:block,s,flags=re.S)
else:
    anchor='\n/* Processing formats, not independent predictions'
    assert s.count(anchor)==1;i=s.index(anchor)+1
    s=s[:i]+block+'\n'+s[i:]
pair="['tokyo-exam-activity-original.js','registerTokyoExamActivityOriginal']"
new="['tokyo-exam-extra.js','registerTokyoExamExtra']"
if new not in s:
    assert s.count(pair+']')==1;s=s.replace(pair+']',pair+','+new+']')
line="if(p.verificationFamily==='extra_short'||p.verificationFamily==='extra_big'){(moduleFor?require('./tokyo-exam-extra.js').verifier:globalThis.TokyoExamExtraVerifier).check(p);return true;}\n"
s=re.sub(r"if\(p\.verificationFamily==='extra_short'[^\n]*\n",'',s)
anchor="  if(['angle','construction','short'].includes(p.sourceType?.slot))return "
assert s.count(anchor)==1
s=s.replace(anchor,line+anchor)
# 予想セット・大問1問題集で選ばれるように重みを足す（weights.json）
W=json.load(open(os.path.join(here,'weights.json'),encoding='utf8'))
s=re.sub(r"'xt-[a-z0-9-]+':[0-9.]+,",'',s)
for slot,tbl in W['weights'].items():
    a=' '+slot+':{'
    i=s.index('const W={\n');j=s.index(a,i);k=j+len(a)
    s=s[:k]+''.join("'%s':%s,"%(t,w) for t,w in tbl.items())+s[k:]
c3=W.get('grade3',[])
s=re.sub(r"const C3RE=/\^\((?:xt-[a-z0-9-]+\|)*",'const C3RE=/^(',s)
if c3:s=s.replace('const C3RE=/^(','const C3RE=/^('+''.join(x+'|' for x in c3),1)
open(path,'w',encoding='utf8').write(s)
print('ok')
