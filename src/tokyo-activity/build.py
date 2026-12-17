# 新作の都立大問2（original.js）を index.html に組み込む。何度実行しても同じ結果になる。
# 使い方: python3 src/tokyo-activity/build.py index.html
import sys,re,os
here=os.path.dirname(os.path.abspath(__file__))
path=sys.argv[1]
s=open(path,encoding='utf8').read()
js=open(os.path.join(here,'original.js'),encoding='utf8').read()
block='/* activity-original:start */\n'+js.rstrip('\n')+'\n/* activity-original:end */\n'
if '/* activity-original:start */' in s:
    s=re.sub(r'/\* activity-original:start \*/.*?/\* activity-original:end \*/\n',lambda m:block,s,flags=re.S)
else:
    anchor='\n/* Processing formats, not independent predictions'
    assert s.count(anchor)==1;i=s.index(anchor)+1
    s=s[:i]+block+'\n'+s[i:]
pair="['tokyo-exam-activity-more.js','registerTokyoExamActivityMore']"
new="['tokyo-exam-activity-original.js','registerTokyoExamActivityOriginal']"
if new not in s:
    assert s.count(pair+']')==1;s=s.replace(pair+']',pair+','+new+']')
fams="['activity_original_zigzag','activity_original_square_cut','activity_original_sequence','activity_original_blocks','activity_original_keypad','activity_original_fix','activity_original_book']"
line="if("+fams+".includes(p.verificationFamily)){const result=(moduleFor?require('./tokyo-exam-activity-original-verify.js'):globalThis.TokyoActivityOriginalVerifier).check(p);if(!result.ok)throw Error(p.id+' '+result.errors.join(' / '));return true;}\n"
s=re.sub(r"if\(\['activity_original_zigzag'[^\n]*\n",'',s)
anchor="if(p.sourceType?.slot==='activity'){const result="
assert s.count(anchor)==1
s=s.replace(anchor,line+anchor)
open(path,'w',encoding='utf8').write(s)
print('ok')
