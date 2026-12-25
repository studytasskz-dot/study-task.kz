import random, json, math, sys
from fractions import Fraction as Fr
def L(s): return f'${s}$'
def num(x):
    """число -> строка LaTeX (дроби, целые)"""
    if isinstance(x,Fr):
        if x.denominator==1: return str(x.numerator).replace('-','-')
        s='-' if x<0 else '';return f'{s}\\frac{{{abs(x.numerator)}}}{{{x.denominator}}}'
    if isinstance(x,float) and x==int(x): return str(int(x))
    return str(x)
def pick_wrong(ans,cands,rng,fill=None):
    seen={ans};out=[]
    for c in cands:
        if c not in seen: seen.add(c);out.append(c)
    rng.shuffle(out);out=out[:4]
    k=1
    while len(out)<4 and fill:
        c=fill(k);k+=1
        if c not in seen: seen.add(c);out.append(c)
    assert len(out)==4,(ans,cands)
    return out
def near_int(a,rng_spread=(1,2,3,-1,-2,-3,10,-10)):
    return [str(a+d) for d in rng_spread]
def build(topic,templates,n=100,seed=1,per=None):
    rng=random.Random(seed*1000+topic);qs=[];seen=set();tries=0
    # равномерно по шаблонам
    idx=0
    while len(qs)<n and tries<n*60:
        tries+=1;t=templates[idx%len(templates)];idx+=1
        try: r=t(rng)
        except AssertionError: continue
        if r is None: continue
        kind,text,ans,cands,why=r
        import re
        text=re.sub(r'([+-])1([xy])(?![\w^])',r'\1\2',text)
        text=re.sub(r'(?<![\w.])1([xy])(?![\w])',r'\1',text)
        why=re.sub(r'([+-])1([xy])(?![\w^])',r'\1\2',why);why=re.sub(r'(?<![\w.])1([xy])(?![\w])',r'\1',why);why=why.replace('^{1}','').replace('\\cdot1^',' \\cdot 1^') if False else why
        text=re.sub(r'(?<!_0)\^\{1\}','',text);why=re.sub(r'(?<!_0)\^\{1\}','',why)
        if re.search(r'(?<![\d.\w])[+-]0(?![\d.,])',text) or re.search(r'[+-]0x',text) or re.search(r'x[+-]0(?!\d)',text): continue
        if text in seen: continue
        try: wrong=pick_wrong(ans,cands,rng)
        except AssertionError: continue
        seen.add(text)
        qs.append(dict(id=f'm{topic}-{len(qs)+1:03d}',kind=kind,text=text,answer=ans,wrong=wrong,why=why))
    return qs
def save(topic,title,qs):
    import os
    os.makedirs('out',exist_ok=True)
    json.dump(dict(topic=topic,title=title,questions=qs),open(f'out/topic-{topic:02d}.json','w'),ensure_ascii=False,indent=1)
    print(topic,len(qs))
def ints(a,cands): return [str(a+d) for d in cands]
def sq(n): 
    r=int(math.isqrt(n));return r*r==n
def sqrt_simpl(n):
    """√n -> (k,m) n=k^2 m"""
    k=1
    for i in range(int(math.isqrt(n)),0,-1):
        if n%(i*i)==0: k=i;break
    return k,n//(k*k)
def rad(k,m):
    if m==1: return str(k)
    return (str(k) if k!=1 else '')+f'\\sqrt{{{m}}}'
