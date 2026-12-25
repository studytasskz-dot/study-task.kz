import sys;sys.path.insert(0,'.')
from verify import *
import json,collections,re
bad_opts=0;dupe_opts=0
for i in range(1,19):
    qs=json.load(open(f'out/topic-{i:02d}.json'))['questions']
    skel=collections.Counter()
    easy=0
    for q in qs:
        sk=re.sub(r'-?\d+','#',q['text']);skel[(q['kind'],sk)]+=1
        opts=[q['answer']]+q['wrong']
        vals=[]
        for o in opts:
            try:
                if re.match(r'^\$?\(',o.strip('$')): vals.append(('v',tuple(vec(o))))
                else: vals.append(('n',complex(sp.N(ans_val(o)))))
            except Exception: vals.append(('s',o))
        for a in range(5):
            for b in range(a+1,5):
                va,vb=vals[a],vals[b]
                if va[0]==vb[0]=='n' and abs(va[1]-vb[1])<1e-9:
                    if a==0: bad_opts+=1;print('WRONG==ANSWER',i,q['text'][:70],opts[a],opts[b])
                    else: dupe_opts+=1
                elif va==vb and a==0: bad_opts+=1;print('WRONG==ANSWER',i,q['text'][:70],opts)
    top=skel.most_common(4)
    print(i,'скелетов',len(skel),'топ:',[(k[1][:50],c) for k,c in top[:2]])
print('bad',bad_opts,'dupe',dupe_opts)
