from fw import *
# ---------- ТЕМА 1: радикалы
def r_sum(rng):
    m=rng.choice([2,3,5,6,7]);k=rng.randint(2,6);l=rng.randint(1,5);sg=rng.choice([1,-1])
    if sg==-1 and k<=l: k,l=l+1,k
    p=k*k*m;q=l*l*m;ans=k+sg*l
    s='+' if sg==1 else '-'
    c=[rad(a,m) for a in (ans+1,ans-1,ans+2,ans+3,k*l)]+[str(ans)]+[rad(ans,m*2) if m<4 else rad(ans*2,m)]
    return ('Действия с корнями',f'Найдите значение выражения {L(f"\\sqrt{{{p}}}{s}\\sqrt{{{q}}}")}',L(rad(ans,m)),[L(x) for x in c],f'{L(f"\\sqrt{{{p}}}={rad(k,m)}")}, {L(f"\\sqrt{{{q}}}={rad(l,m)}")}. Складываем (вычитаем) подобные: {L(rad(ans,m))}.')
def r_prod(rng):
    a=rng.choice([2,3,5,6,7,10]);k=rng.randint(2,9);b=a*k*k
    ans=a*k
    return ('Действия с корнями',f'Вычислите {L(f"\\sqrt{{{a}}}\\cdot\\sqrt{{{b}}}")}',L(ans),[L(x) for x in ints(ans,(1,-1,2,-2,k,a))],f'{L(f"\\sqrt{{{a}\\cdot{b}}}=\\sqrt{{{a*b}}}={ans}")}.')
def r_div(rng):
    a=rng.choice([2,3,5,7]);k=rng.randint(2,9);b=a*k*k
    return ('Действия с корнями',f'Вычислите {L(f"\\dfrac{{\\sqrt{{{b}}}}}{{\\sqrt{{{a}}}}}")}',L(k),[L(x) for x in ints(k,(1,-1,2,-2,3))]+[L(f'\\sqrt{{{k}}}')],f'{L(f"\\sqrt{{{b}:{a}}}=\\sqrt{{{k*k}}}={k}")}.')
def r_conj(rng):
    a=rng.choice([2,3,5,6,7,10,11]);b=rng.choice([x for x in (2,3,5,6,7,10) if x!=a]);ans=a-b
    return ('Формулы сокращённого умножения',f'Найдите значение выражения {L(f"(\\sqrt{{{a}}}+\\sqrt{{{b}}})(\\sqrt{{{a}}}-\\sqrt{{{b}}})")}',L(ans),[L(x) for x in ints(ans,(1,-1,2,-2,a+b))]+[L(str(b-a))],f'Разность квадратов: {L(f"{a}-{b}={ans}")}.')
def r_sq(rng):
    a=rng.choice([2,3,5,6,7]);c=rng.randint(1,4)
    ans=f'{a+c*c}+{2*c}\\sqrt{{{a}}}'
    cands=[f'{a+c*c}-{2*c}\\sqrt{{{a}}}',f'{a+c}+{2*c}\\sqrt{{{a}}}',f'{a+c*c}+{c}\\sqrt{{{a}}}',f'{a*c*c}+{2*c}\\sqrt{{{a}}}',f'{a+c*c}']
    return ('Формулы сокращённого умножения',f'Упростите {L(f"(\\sqrt{{{a}}}+{c})^2")}',L(ans),[L(x) for x in cands],f'{L(f"(\\sqrt{{{a}}})^2+2\\cdot{c}\\sqrt{{{a}}}+{c}^2={ans}")}.')
def r_simpl(rng):
    m=rng.choice([2,3,5,6,7]);k=rng.randint(2,9);n=k*k*m
    return ('Вынесение множителя',f'Упростите {L(f"\\sqrt{{{n}}}")}',L(rad(k,m)),[L(rad(k+1,m)),L(rad(k-1,m)),L(rad(k*m,1)) if False else L(rad(m,k)),L(rad(k,m+1)),L(rad(k*2,m*2) if False else rad(k+2,m))],f'{L(f"{n}={k*k}\\cdot{m}")}, значит {L(f"\\sqrt{{{n}}}={rad(k,m)}")}.')
def r_rat(rng):
    a=rng.choice([2,3,5,7]);c=rng.choice([a*x for x in (1,2,3,4)])
    cc=c//a
    ans=f'{cc}\\sqrt{{{a}}}'
    return ('Избавление от иррациональности',f'Освободитесь от иррациональности в знаменателе: {L(f"\\dfrac{{{c}}}{{\\sqrt{{{a}}}}}")}',L(ans),[L(f'{cc+1}\\sqrt{{{a}}}'),L(f'{c}\\sqrt{{{a}}}'),L(f'\\dfrac{{{c}}}{{{a}}}'),L(f'{cc}\\sqrt{{{a+1}}}'),L(f'{max(cc-1,1)}\\sqrt{{{a}}}')],f'Умножаем числитель и знаменатель на {L(f"\\sqrt{{{a}}}")}: {L(f"\\dfrac{{{c}\\sqrt{{{a}}}}}{{{a}}}={ans}")}.')
def r_sqrt_sq(rng):
    a=rng.randint(2,12);b=rng.choice([2,3,5,7])
    ans=a*a*b
    return ('Действия с корнями',f'Вычислите {L(f"({a}\\sqrt{{{b}}})^2")}',L(ans),[L(x) for x in ints(ans,(b,-b,a*b,2*a*b,a*a))],f'{L(f"{a}^2\\cdot{b}={ans}")}.')
def r_mixed(rng):
    a=rng.randint(2,8);b=rng.randint(2,8);m=rng.choice([2,3,5])
    ans=a*m+b*m*0
    p=rng.choice([2,3]);q=rng.randint(1,3)
    k=rng.randint(2,5);ans=p*k-q*k+ (a)
    return None
T1=[r_sum,r_prod,r_div,r_conj,r_sq,r_simpl,r_rat,r_sqrt_sq]
# ---------- ТЕМА 2: степени
def p_mul(rng):
    a=rng.choice([2,3,5,10]);m=rng.randint(2,6);n=rng.randint(2,5)
    ans=a**(m+n)
    return ('Свойства степеней',f'Вычислите {L(f"{a}^{m}\\cdot{a}^{n}")}',L(ans),[L(x) for x in (a**m*n,a**(m*n),(a*a)**(m+n) if a<4 else a**(m+n)+a,a**(m+n-1),a**(m+n+1))],f'При умножении показатели складываются: {L(f"{a}^{{{m}+{n}}}={ans}")}.')
def p_div(rng):
    a=rng.choice([2,3,5]);n=rng.randint(2,4);m=n+rng.randint(1,4)
    ans=a**(m-n)
    return ('Свойства степеней',f'Вычислите {L(f"\\dfrac{{{a}^{m}}}{{{a}^{n}}}")}',L(ans),[L(x) for x in (a**(m+n),a**(m*n) if m*n<8 else a**(m+n),a**(m-n+1),a**(m-n-1) if m-n>1 else a**(m-n)+a,(m-n)*a)],f'При делении показатели вычитаются: {L(f"{a}^{{{m}-{n}}}={ans}")}.')
def p_pow(rng):
    a=rng.choice([2,3,5]);m=rng.randint(2,3);n=rng.randint(2,3)
    ans=a**(m*n)
    return ('Свойства степеней',f'Вычислите {L(f"({a}^{m})^{n}")}',L(ans),[L(x) for x in (a**(m+n),a**(m*n+1),a**(m*n-1),a**m*n,m*n*a)],f'Показатели перемножаются: {L(f"{a}^{{{m}\\cdot{n}}}={ans}")}.')
def p_neg(rng):
    a=rng.choice([2,3,4,5,10]);n=rng.randint(2,4)
    ans=Fr(1,a**n)
    return ('Отрицательный показатель',f'Вычислите {L(f"{a}^{{-{n}}}")}',L(num(ans)),[L(num(x)) for x in (Fr(-a**n),Fr(-1,a**n),Fr(a**n),Fr(1,a**(n-1)),Fr(1,a**(n+1)),Fr(-n*a))],f'{L(f"a^{{-n}}=\\dfrac1{{a^n}}")}: {L(f"{a}^{{-{n}}}=\\dfrac1{{{a**n}}}")}.')
def p_frac(rng):
    base,e,p=rng.choice([(8,3,2),(27,3,2),(64,3,2),(125,3,2),(16,4,3),(81,4,3),(32,5,2),(4,2,3),(9,2,3),(25,2,3),(100,2,1),(64,6,5)])
    r=round(base**(1/e));ans=r**p
    return ('Дробный показатель',f'Вычислите {L(f"{base}^{{\\frac{{{p}}}{{{e}}}}}")}',L(ans),[L(x) for x in (ans+1,ans-1,r,base//e if base%e==0 else ans+2,ans*2,p*e)],f'{L(f"{base}={r}^{e}")}, поэтому {L(f"{base}^{{\\frac{{{p}}}{{{e}}}}}={r}^{p}={ans}")}.')
def p_sameBase(rng):
    a=rng.choice([2,3,5]);x=rng.randint(1,3);y=rng.randint(1,3)
    # a^x * (a^2)^y  ; answer exponent
    ans=x+2*y
    return ('Приведение к одному основанию',f'Представьте {L(f"{a}^{x}\\cdot{a*a}^{{{y}}}")} в виде {L(f"{a}^k")}. Найдите {L("k")}',L(ans),[L(c) for c in (x+y,x*y,x+2*y+1,x+2*y-1,2*x*y,x*2+y)],f'{L(f"{a*a}={a}^2")}, значит {L(f"{a}^x\\cdot{a}^{{2y}}={a}^{{x+2y}}")}: {L(f"k={x}+{2*y}={ans}")}.')
def p_alg(rng):
    m=rng.randint(2,7);n=rng.randint(2,7);k=rng.randint(1,m+n-1)
    ans=m+n-k
    return ('Свойства степеней',f'Упростите {L(f"\\dfrac{{x^{m}\\cdot x^{n}}}{{x^{k}}}")} и найдите показатель степени',L(ans),[L(c) for c in (m+n+k,m*n-k,m+n,m+n-k+1,abs(m-n)-k if abs(m-n)!=k else 9)],f'Складываем показатели в числителе и вычитаем: {L(f"{m}+{n}-{k}={ans}")}.')
def p_zero(rng):
    a=rng.randint(2,9);b=rng.randint(2,9)
    ans=a+b
    return ('Нулевая степень',f'Вычислите {L(f"{a}^0+{b}^1")}',L(ans),[L(c) for c in (a+b-1,a*b,a,b,a+b+1,0)],f'{L(f"{a}^0=1")}, {L(f"{b}^1={b}")}: {L(f"1+{b}={1+b}")}. Если не так: проверьте.') if False else ('Нулевая степень',f'Вычислите {L(f"{a}^0+{b}^1")}',L(1+b),[L(c) for c in (a+b,a*b,a,b,0,1)],f'{L(f"{a}^0=1")}, {L(f"{b}^1={b}")}. Сумма {L(1+b)}.')
T2=[p_mul,p_div,p_pow,p_neg,p_frac,p_sameBase,p_alg,p_zero]

def p_geo(rng):
    a=rng.choice([2,3,5]);n=rng.randint(1,4);k=rng.randint(1,3)
    ans=a**k-1
    return ('Свойства степеней',f'Вычислите {L(f"\\dfrac{{{a}^{{{n+k}}}-{a}^{{{n}}}}}{{{a}^{{{n}}}}}")}',L(ans),[L(v) for v in (a**k,a**k+1,a**(n+k)-1,a**n*(a**k-1),a*k-1,ans+a)],f'Выносим {L(f"{a}^{{{n}}}")} за скобки: {L(f"{a}^{{{n}}}({a}^{{{k}}}-1)")}, дробь равна {L(f"{a}^{{{k}}}-1={ans}")}.')
def p_root(rng):
    r=rng.choice([(8,3),(27,3),(16,4),(81,4),(32,5)]);base,e=r;m=rng.randint(1,3)
    ans=round(base**(1/e))**m
    return ('Корни и степени',f'Вычислите {L(f"\\left(\\sqrt[{e}]{{{base}}}\\right)^{m}")}',L(ans),[L(v) for v in (ans+1,ans-1,base**m,base*m,ans*2,round(base**(1/e)))],f'{L(f"\\sqrt[{e}]{{{base}}}={round(base**(1/e))}")}, значит {L(f"{round(base**(1/e))}^{m}={ans}")}.')
T2+=[p_geo,p_root]
def r_nested(rng):
    a=rng.randint(2,7);b=rng.randint(1,5)
    # sqrt(a+b+2*sqrt(ab))=sqrt a + sqrt b  -> проверим как число
    return None
def r_sumsq(rng):
    m=rng.choice([2,3,5,6,7]);k=rng.randint(2,5);l=rng.randint(1,4)
    ans=(k+l)**2*m
    return ('Действия с корнями',f'Вычислите {L(f"({k}\\sqrt{{{m}}}+{l}\\sqrt{{{m}}})^2")}',L(ans),[L(v) for v in (k*k*m+l*l*m,(k+l)*m,(k+l)**2,ans+m,ans-m,k*l*m*2)],f'{L(f"{k}\\sqrt{{{m}}}+{l}\\sqrt{{{m}}}={k+l}\\sqrt{{{m}}}")}, квадрат {L(f"{(k+l)**2}\\cdot{m}={ans}")}.')
T1+=[r_sumsq]
