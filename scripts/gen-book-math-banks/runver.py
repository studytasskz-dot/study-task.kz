import sys;sys.path.insert(0,'/home/claude/bank')
from verify import *
import json,collections
only=[int(a) for a in sys.argv[1:]] or range(1,19)
for i in only:
    tot=ok=bad=skip=err=0;kk=collections.Counter()
    for q in json.load(open(f'out/topic-{i:02d}.json'))['questions']:
        try: r=CHECKERS_dispatch(q)
        except Exception as e: r=('ERR',repr(e)[:90])
        tot+=1
        if r is None: skip+=1;kk[q['kind']]+=1
        elif r[0]=='ERR': err+=1;print('ERR',i,q['text'][:80],r[1]) if err<3 else None
        elif bool(r[0]) is True: ok+=1
        else:
            bad+=1
            if bad<4: print('BAD',i,q['text'][:100],q['answer'],str(r[1])[:50])
    print(i,'tot',tot,'ok',ok,'bad',bad,'err',err,'skip',skip,dict(kk))
