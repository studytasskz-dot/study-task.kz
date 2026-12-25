from fw import *
import math
# ---------- ТЕМА 3: тригонометрия
SIN={0:'0',30:'\\frac12',45:'\\frac{\\sqrt2}2',60:'\\frac{\\sqrt3}2',90:'1'}
COS={0:'1',30:'\\frac{\\sqrt3}2',45:'\\frac{\\sqrt2}2',60:'\\frac12',90:'0'}
TAN={0:'0',30:'\\frac{\\sqrt3}3',45:'1',60:'\\sqrt3'}
POOL=['0','1','-1','\\frac12','-\\frac12','\\frac{\\sqrt2}2','-\\frac{\\sqrt2}2','\\frac{\\sqrt3}2','-\\frac{\\sqrt3}2','\\sqrt3','-\\sqrt3','\\frac{\\sqrt3}3']
def tr_tab(rng):
    f=rng.choice(['sin','cos','tg']);a=rng.choice([30,45,60] if f!='tg' else [30,45,60])
    v={'sin':SIN,'cos':COS,'tg':TAN}[f][a];nm={'sin':'\\sin','cos':'\\cos','tg':'\\operatorname{tg}'}[f]
    return ('Табличные значения',f'Найдите значение {L(f"{nm}\\,{a}^\\circ")}',L(v),[L(x) for x in POOL],f'Табличное значение: {L(f"{nm}\\,{a}^\\circ={v}")}.')
def tr_sum(rng):
    a=rng.choice([30,45,60]);b=rng.choice([30,45,60])
    f1=rng.choice(['sin','cos']);f2=rng.choice(['sin','cos'])
    def val(f,x):
        import math
        return (math.sin if f=='sin' else math.cos)(math.radians(x))
    ans=val(f1,a)*1+val(f2,b)
    # используем только случаи с «красивым» ответом
    from fractions import Fraction
    table={('sin',30):Fr(1,2),('cos',60):Fr(1,2),('sin',90):1,('cos',0):1,('sin',0):0,('cos',90):0}
    if (f1,a) in table and (f2,b) in table:
        r=table[(f1,a)]+table[(f2,b)]
        n=lambda f:{'sin':'\\sin','cos':'\\cos'}[f]
        return ('Табличные значения',f'Вычислите {L(f"{n(f1)}\\,{a}^\\circ+{n(f2)}\\,{b}^\\circ")}',L(num(r)),[L(num(Fr(x))) for x in (0,1,2,Fr(1,2),Fr(3,2),Fr(1,4),-1)],f'{L(f"{n(f1)}\\,{a}^\\circ={num(table[(f1,a)])}")}, {L(f"{n(f2)}\\,{b}^\\circ={num(table[(f2,b)])}")}. Сумма {L(num(r))}.')
    return None
def RF(p,q):
    if q==1: return '\\pi' if p==1 else f'{p}\\pi'
    return f'\\frac{{\\pi}}{{{q}}}' if p==1 else f'\\frac{{{p}\\pi}}{{{q}}}'
def tr_rad(rng):
    d=rng.choice([30,45,60,90,120,135,150,180,210,240,270,300,330,360])
    g=math.gcd(d,180);p,q=d//g,180//g
    ans=RF(p,q)
    if rng.random()<.5:
        return ('Радианы и градусы',f'Выразите {L(f"{d}^\\circ")} в радианах',L(ans),[L(RF(a,b)) for a,b in ((1,3),(2,3),(5,6),(3,4),(1,6),(3,2),(5,4),(7,6),(1,4),(1,2),(4,3)) if (a,b)!=(p,q)],f'{L(f"{d}^\\circ={d}\\cdot\\dfrac{{\\pi}}{{180}}={ans}")}.')
    return ('Радианы и градусы',f'Выразите {L(ans)} радиан в градусах',L(f'{d}^\\circ'),[L(f'{x}^\\circ') for x in (30,45,60,90,120,135,150,180,210,240,270,300,330) if x!=d],f'{L(f"\\pi=180^\\circ")}: {L(f"{ans}={d}^\\circ")}.')
TRIP=[(3,4,5),(5,12,13),(8,15,17),(7,24,25),(20,21,29)]
def tr_id(rng):
    a,b,c=rng.choice(TRIP);f=rng.choice(['sin','cos']);
    if rng.random()<.5: a,b=b,a
    given=Fr(a,c);other=Fr(b,c)
    n1,n2={'sin':('\\sin','\\cos'),'cos':('\\cos','\\sin')}[f]
    return ('Основное тригонометрическое тождество',f'Известно, что {L(f"{n1}\\alpha={num(given)}")} и угол {L("\\alpha")} острый. Найдите {L(f"{n2}\\alpha")}',L(num(other)),[L(num(x)) for x in (-other,Fr(c-a,c),Fr(1)-given,Fr(a,b),Fr(b,a),Fr(a*a,c*c))],f'{L(f"{n2}^2\\alpha=1-{n1}^2\\alpha=1-{num(Fr(a*a,c*c))}={num(Fr(b*b,c*c))}")}. Угол острый, значит {L(f"{n2}\\alpha={num(other)}")}.')
def tr_dbl(rng):
    a,b,c=rng.choice(TRIP);s=Fr(a,c);co=Fr(b,c)
    f=rng.choice(['s','c'])
    if f=='s':
        r=2*s*co;return ('Формулы двойного угла',f'Известно, что {L(f"\\sin\\alpha={num(s)}")}, {L(f"\\cos\\alpha={num(co)}")}. Найдите {L("\\sin2\\alpha")}',L(num(r)),[L(num(x)) for x in (s*co,2*s,s+co,2*co,r+Fr(1,c*c) ,co*co-s*s,-r)],f'{L("\\sin2\\alpha=2\\sin\\alpha\\cos\\alpha")}= {L(f"2\\cdot{num(s)}\\cdot{num(co)}={num(r)}")}.')
    r=co*co-s*s
    return ('Формулы двойного угла',f'Известно, что {L(f"\\sin\\alpha={num(s)}")}, {L(f"\\cos\\alpha={num(co)}")}. Найдите {L("\\cos2\\alpha")}',L(num(r)),[L(num(x)) for x in (2*s*co,co*co+s*s,-r,2*co,s*s-co*co,co*co)],f'{L("\\cos2\\alpha=\\cos^2\\alpha-\\sin^2\\alpha")}= {L(f"{num(co*co)}-{num(s*s)}={num(r)}")}.')
def tr_red(rng):
    a=rng.choice([30,45,60]);kind=rng.choice(['sin(180-','cos(180-','sin(90-','cos(90-','sin(180+','cos(360-'])
    base={'sin':SIN,'cos':COS}
    import math
    if kind=='sin(180-': v=math.sin(math.radians(180-a));
    n={'sin(180-':('\\sin',180,'-','sin',1),'cos(180-':('\\cos',180,'-','cos',-1),'sin(90-':('\\sin',90,'-','cos',1),'cos(90-':('\\cos',90,'-','sin',1),'sin(180+':('\\sin',180,'+','sin',-1),'cos(360-':('\\cos',360,'-','cos',1)}[kind]
    f,base_ang,op,res,sign=n
    t={'sin':SIN,'cos':COS}[res][a]
    ans=t if sign==1 else ('-'+t)
    return ('Формулы приведения',f'Найдите значение {L(f"{f}({base_ang}^\\circ{op}{a}^\\circ)")}',L(ans),[L(x) for x in POOL],f'По формулам приведения {L(f"{f}({base_ang}^\\circ{op}{a}^\\circ)={ans}")}.')
def tr_tg(rng):
    a,b,c=rng.choice(TRIP)
    return ('Тангенс',f'Известно, что {L(f"\\sin\\alpha={num(Fr(a,c))}")}, {L(f"\\cos\\alpha={num(Fr(b,c))}")}. Найдите {L("\\operatorname{tg}\\alpha")}',L(num(Fr(a,b))),[L(num(x)) for x in (Fr(b,a),Fr(a,c),Fr(c,a),Fr(-a,b),Fr(a*a,b*b))],f'{L("\\operatorname{tg}\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}")}= {L(num(Fr(a,b)))}.')
T3=[tr_tab,tr_tab,tr_sum,tr_rad,tr_id,tr_dbl,tr_red,tr_tg]
# ---------- ТЕМА 4: алгебраические выражения
def al_diff(rng):
    a=rng.randint(3,12);b=rng.randint(1,a-1)
    return ('Формулы сокращённого умножения',f'Найдите значение {L(f"\\dfrac{{x^2-y^2}}{{x-y}}")} при {L(f"x={a},\\ y={b}")}',L(a+b),[L(c) for c in (a-b,a*b,a*a-b*b,a+b+1,a+b-1,2*a)],f'{L("\\dfrac{x^2-y^2}{x-y}=x+y")}= {L(f"{a}+{b}={a+b}")}.')
def al_sq(rng):
    s=rng.randint(4,12);p=rng.randint(2,s*s//4)
    ans=s*s-2*p
    return ('Формулы сокращённого умножения',f'Известно, что {L(f"a+b={s}")}, {L(f"ab={p}")}. Найдите {L("a^2+b^2")}',L(ans),[L(c) for c in (s*s,s*s-p,s*s+2*p,2*p,s*s-4*p,s-2*p)],f'{L("a^2+b^2=(a+b)^2-2ab")}= {L(f"{s}^2-2\\cdot{p}={ans}")}.')
def al_val(rng):
    a=rng.randint(2,9);b=rng.randint(2,9)
    ans=(a+b)**2-4*a*b
    return ('Подстановка значений',f'Найдите значение {L(f"(x+y)^2-4xy")} при {L(f"x={a},\\ y={b}")}',L((a-b)**2),[L(c) for c in ((a+b)**2,a*a+b*b,a*b,(a-b)**2+2,(a-b)**2-1,2*(a-b))],f'{L("(x+y)^2-4xy=(x-y)^2")}= {L(f"({a}-{b})^2={(a-b)**2}")}.')
def al_cut(rng):
    a=rng.randint(2,9);x=rng.randint(a+1,a+8)
    return ('Сокращение дробей',f'Найдите значение {L(f"\\dfrac{{x^2-{a*a}}}{{x-{a}}}")} при {L(f"x={x}")}',L(x+a),[L(c) for c in (x-a,x*x-a*a,x+a+1,x+a-1,a*x,2*x)],f'{L(f"x^2-{a*a}=(x-{a})(x+{a})")}, значит выражение равно {L(f"x+{a}={x+a}")}.')
def al_factor(rng):
    r1=rng.randint(1,8);r2=rng.randint(1,8)
    if r1==r2: return None
    s=r1+r2;p=r1*r2
    return ('Разложение на множители',f'Разложите {L(f"x^2-{s}x+{p}")} на множители. Один из множителей {L(f"(x-{r1})")}. Найдите второй',L(f'(x-{r2})'),[L(f'(x+{r2})'),L(f'(x-{p})'),L(f'(x+{r1})'),L(f'(x-{s})'),L(f'(x-{r2+1})')],f'По теореме Виета корни {L(r1)} и {L(r2)}: {L(f"x^2-{s}x+{p}=(x-{r1})(x-{r2})")}.')
def al_frac(rng):
    a=rng.randint(2,9);b=rng.randint(2,9)
    num_=a+b;den=a*b
    return ('Дроби',f'Упростите {L(f"\\dfrac1{{{a}}}+\\dfrac1{{{b}}}")}',L(num(Fr(1,a)+Fr(1,b))),[L(num(x)) for x in (Fr(2,a+b),Fr(1,a+b),Fr(1,a*b),Fr(a+b,a),Fr(a,b),Fr(1,a)-Fr(1,b))],f'Общий знаменатель {L(a*b)}: {L(f"\\dfrac{{{b}+{a}}}{{{a*b}}}={num(Fr(1,a)+Fr(1,b))}")}.')
def al_expand(rng):
    a=rng.randint(2,9);b=rng.randint(2,9)
    return ('Раскрытие скобок',f'Найдите коэффициент при {L("x")} после раскрытия скобок в {L(f"(x+{a})(x+{b})")}',L(a+b),[L(c) for c in (a*b,a+b+1,a+b-1,2*a+b,a-b if a!=b else 0,a*b+a)],f'{L(f"(x+{a})(x+{b})=x^2+{a+b}x+{a*b}")}. Коэффициент {L(a+b)}.')
T4=[al_diff,al_sq,al_val,al_cut,al_factor,al_frac,al_expand]
# ---------- ТЕМА 5: уравнения
def eq_lin(rng):
    x=rng.randint(-9,12);a=rng.choice([2,3,4,5,6,7]);b=rng.randint(-15,15)
    c=a*x+b
    s=f'{a}x{"+" if b>=0 else "-"}{abs(b)}={c}' if b else f'{a}x={c}'
    return ('Линейные уравнения',f'Решите уравнение {L(s)}',L(x),[L(v) for v in (x+1,x-1,x+2,-x,x*2,c-b,c+b)],f'Переносим слагаемое: {L(f"{a}x={c-b}")}, откуда {L(f"x={x}")}.')
def eq_quad_sum(rng):
    r1=rng.randint(-6,9);r2=rng.randint(-6,9)
    if r1==r2: return None
    b=-(r1+r2);c=r1*r2
    def poly(b,c): 
        s='x^2'
        if b: s+=f'{"+" if b>0 else "-"}{abs(b) if abs(b)!=1 else ""}x'
        if c: s+=f'{"+" if c>0 else "-"}{abs(c)}'
        return s
    which=rng.choice(['сумму','произведение','больший из'])
    ans={'сумму':r1+r2,'произведение':r1*r2,'больший из':max(r1,r2)}[which]
    return ('Квадратные уравнения',(f'Найдите {which} корней уравнения {L(poly(b,c)+"=0")}' if which!='больший из' else f'Найдите больший из корней уравнения {L(poly(b,c)+"=0")}'),L(ans),[L(v) for v in (r1+r2,r1*r2,max(r1,r2),min(r1,r2),-(r1+r2),-r1*r2,ans+1,ans-1)],f'Корни {L(r1)} и {L(r2)} (по теореме Виета: сумма {L(r1+r2)}, произведение {L(r1*r2)}).')
def eq_disc(rng):
    p=rng.randint(1,6);q=rng.randint(1,6);b=rng.randint(-8,8);c=rng.randint(-8,8)
    D=b*b-4*c;n=2 if D>0 else 1 if D==0 else 0
    return ('Дискриминант',f'Сколько действительных корней имеет уравнение {L(f"x^2{b:+d}x{c:+d}=0".replace("+-","-") )}?',L(n),[L(v) for v in (0,1,2,3)],f'{L(f"D=b^2-4ac={b}^2-4\\cdot{c}={D}")}.'+(' D>0: два корня.' if D>0 else ' D=0: один корень.' if D==0 else ' D<0: корней нет.')) if False else ('Дискриминант',f'Найдите дискриминант уравнения {L(f"x^2{b:+d}x{c:+d}=0")}',L(D),[L(v) for v in (b*b+4*c,b*b-c,b*b-2*c,-b*b-4*c,(b*b-4*c)+2,b+4*c)],f'{L(f"D=b^2-4ac={b}^2-4\\cdot1\\cdot({c})={D}")}.')
def eq_frac(rng):
    a=rng.randint(2,9);b=rng.randint(1,6)
    return ('Дробно-рациональные',f'Решите уравнение {L(f"\\dfrac{{x^2-{a*a}}}{{x-{a}}}=0")}',L(-a),[L(v) for v in (a,-a+1,0,a+1,a*a)],f'Числитель {L(f"(x-{a})(x+{a})")}. Значение {L(f"x={a}")} не подходит, так как знаменатель равен нулю. Остаётся {L(f"x=-{a}")}.')
def eq_prop(rng):
    a=rng.randint(2,7);k=rng.randint(2,6);c=a*k;d=rng.randint(2,9)
    x=k*d
    return ('Дробно-рациональные',f'Решите уравнение {L(f"\\dfrac{{x}}{{{a}}}={d}")}',L(a*d),[L(v) for v in (d+a,d-a,d//a+1 if d>=a else d+1,a*d+1,a*d-1,a*d+a)],f'Умножаем обе части на {L(a)}: {L(f"x={a}\\cdot{d}={a*d}")}.')
def eq_prod(rng):
    r1=rng.randint(-6,7);r2=rng.randint(-6,7)
    if r1==r2 or 0 in (r1,r2): return None
    f=lambda r:f'(x{-r:+d})'
    return ('Произведение равно нулю',f'Найдите наименьший корень уравнения {L(f(r1)+f(r2)+"=0")}',L(min(r1,r2)),[L(v) for v in (r1,r2,-r1,-r2,r1+r2,r1*r2)],f'Каждый множитель приравниваем к нулю: корни {L(r1)} и {L(r2)}. Наименьший {L(min(r1,r2))}.')
T5=[eq_lin,eq_quad_sum,eq_disc,eq_frac,eq_prop,eq_prod]
# ---------- ТЕМА 6: тригонометрические и иррациональные уравнения
ANG=[('\\frac\\pi6',Fr(1,6)),('\\frac\\pi4',Fr(1,4)),('\\frac\\pi3',Fr(1,3)),('\\frac\\pi2',Fr(1,2)),('\\pi',Fr(1)),('\\frac{2\\pi}3',Fr(2,3)),('\\frac{3\\pi}4',Fr(3,4)),('\\frac{5\\pi}6',Fr(5,6))]
def te_sin(rng):
    ans,v=rng.choice([('\\frac\\pi6','\\frac12'),('\\frac\\pi4','\\frac{\\sqrt2}2'),('\\frac\\pi3','\\frac{\\sqrt3}2'),('\\frac\\pi2','1'),('0','0')])
    return ('Простейшие тригонометрические',f'Решите уравнение {L(f"\\sin x={v}")} на промежутке {L("\\left[0;\\ \\frac\\pi2\\right]")}',L(ans),[L(a) for a,_ in ANG]+[L('0')],f'На промежутке {L("[0;\\ \\pi/2]")} синус возрастает, поэтому {L(f"\\sin x={v}")} даёт {L(f"x={ans}")}.')
def te_cos(rng):
    ans,v=rng.choice([('\\frac\\pi3','\\frac12'),('\\frac\\pi4','\\frac{\\sqrt2}2'),('\\frac\\pi6','\\frac{\\sqrt3}2'),('\\frac\\pi2','0'),('0','1')])
    return ('Простейшие тригонометрические',f'Решите уравнение {L(f"\\cos x={v}")} на промежутке {L("\\left[0;\\ \\frac\\pi2\\right]")}',L(ans),[L(a) for a,_ in ANG]+[L('0')],f'{L(f"\\cos x={v}")} при {L(f"x={ans}")}.')
def te_tg(rng):
    ans,v=rng.choice([('\\frac\\pi4','1'),('\\frac\\pi6','\\frac{\\sqrt3}3'),('\\frac\\pi3','\\sqrt3'),('0','0')])
    return ('Простейшие тригонометрические',f'Решите уравнение {L(f"\\operatorname{{tg}}x={v}")} на промежутке {L("\\left[0;\\ \\frac\\pi2\\right)")}',L(ans),[L(a) for a,_ in ANG]+[L('0')],f'{L(f"\\operatorname{{tg}}x={v}")} при {L(f"x={ans}")}.')
def ir_basic(rng):
    r=rng.randint(2,9);a=rng.randint(-6,12)
    x=r*r-a
    return ('Иррациональные уравнения',f'Решите уравнение {L(f"\\sqrt{{x{a:+d}}}={r}")}',L(x),[L(v) for v in (r*r+a,r+a,r-a,x+1,x-1,r*r)],f'Возводим в квадрат: {L(f"x{a:+d}={r*r}")}, {L(f"x={x}")}. Проверка: корень существует.')
def ir_ax(rng):
    k=rng.randint(2,9);m=rng.randint(1,4)
    # sqrt(m*x+c)=x -> x^2 - m x - c =0 ; choose root r>0, other root negative
    r=rng.randint(2,8);s=rng.randint(1,5)  # roots r and -s
    m_=r-s;c=r*s
    if m_==0: return None
    lhs=f'\\sqrt{{{m_}x+{c}}}' if m_!=1 else f'\\sqrt{{x+{c}}}'
    if m_<0: lhs=f'\\sqrt{{{c}{m_}x}}' if m_!=-1 else f'\\sqrt{{{c}-x}}'
    return ('Иррациональные уравнения',f'Найдите корень уравнения {L(f"{lhs}=x")}',L(r),[L(v) for v in (-s,r+1,r-1,s,r+s,r*s)],f'Возводим в квадрат: {L(f"x^2={m_}x+{c}")}, корни {L(r)} и {L(-s)}. Корень {L(-s)} не подходит, так как {L(f"\\sqrt{{\\ldots}}\\ge0")}.')
def ir_two(rng):
    a=rng.randint(1,6);b=rng.randint(7,15)
    # sqrt(x+a)=sqrt(b)  
    return ('Иррациональные уравнения',f'Решите уравнение {L(f"\\sqrt{{x+{a}}}=\\sqrt{{{b}}}")}',L(b-a),[L(v) for v in (b+a,a-b,b,a,b*a,b-a+1)],f'Подкоренные выражения равны: {L(f"x+{a}={b}")}, {L(f"x={b-a}")}.')
def te_sq(rng):
    return None
T6=[te_sin,te_cos,te_tg,ir_basic,ir_ax,ir_two]

# ======== дополнительные шаблоны уровня B (после проверки качества) ========
def _pm(v): return f'{v:+d}'
def eq_frac2(rng):
    x0=rng.randint(-5,8);b=rng.randint(-4,6);c=rng.choice([2,3,4,-2,-3]);
    if x0==b: return None
    a=c*(x0-b)-x0
    return ('Дробно-рациональные',f'Решите уравнение {L(f"\\dfrac{{x{_pm(a)}}}{{x{_pm(-b)}}}={c}")}',L(x0),[L(v) for v in (x0+1,x0-1,-x0,b,a,x0*2,c)],f'Умножаем на {L(f"x{_pm(-b)}")} (оно не равно нулю): {L(f"x{_pm(a)}={c}(x{_pm(-b)})")}. Получаем {L(f"x={x0}")}.')
def eq_quad_a(rng):
    a=rng.choice([2,3,4,5]);r1=rng.randint(-5,6);r2=rng.randint(-5,6)
    if r1==r2: return None
    B=-a*(r1+r2);Cc=a*r1*r2
    which=rng.choice(['сумму','произведение'])
    poly=f'{a}x^2{_pm(B)}x{_pm(Cc)}' if B and Cc else None
    if not poly: return None
    ans=(r1+r2) if which=='сумму' else r1*r2
    return ('Квадратные уравнения',f'Найдите {which} корней уравнения {L(poly+"=0")}',L(ans),[L(v) for v in (r1+r2,r1*r2,-(r1+r2),-(r1*r2),a*(r1+r2),a*r1*r2,ans+1,ans-1)],f'Теорема Виета: {L(f"x_1+x_2=-\\dfrac{{b}}{{a}}={r1+r2}")}, {L(f"x_1x_2=\\dfrac{{c}}{{a}}={r1*r2}")}.')
T5+= [eq_frac2,eq_quad_a]
def ir_sq(rng):
    b=rng.randint(0,5);x0=rng.randint(b+1,b+7)
    a=(x0-b)**2-x0
    x1=2*b+1-x0   # второй корень x^2-(2b+1)x+b^2-a=0
    if x1>=b: return None
    if a+x0<0 or (a<0 and False): return None
    return ('Иррациональные уравнения',f'Решите уравнение {L(f"\\sqrt{{x{_pm(a)}}}=x{_pm(-b)}")}',L(x0),[L(v) for v in (x1,x0+1,x0-1,b,x0+b,x1+1)],f'Возводим в квадрат: {L(f"x{_pm(a)}=(x{_pm(-b)})^2")}. Корни {L(x0)} и {L(x1)}; {L(x1)} не подходит, так как {L(f"x{_pm(-b)}\\ge0")} нарушено.')
def te_sum(rng):
    ans,v=rng.choice([('\\pi','\\frac12'),('\\pi','\\frac{\\sqrt2}2'),('\\pi','\\frac{\\sqrt3}2')])
    return ('Простейшие тригонометрические',f'Найдите сумму корней уравнения {L(f"\\sin x={v}")} на промежутке {L("[0;\\ \\pi]")}',L(ans),[L(a) for a in ('\\frac\\pi2','2\\pi','\\frac{3\\pi}2','\\frac\\pi3','\\frac{5\\pi}6','0')],f'На {L("[0;\\ \\pi]")} два корня: {L("x")} и {L("\\pi-x")}. Их сумма {L("\\pi")}.')
def te_coef(rng):
    k,ans,rhs=rng.choice([('2\\sin x=1','\\frac\\pi6','1'),('2\\cos x=1','\\frac\\pi3','1'),('2\\sin x=\\sqrt3','\\frac\\pi3','\\sqrt3'),('\\sqrt2\\sin x=1','\\frac\\pi4','1'),('2\\cos x=\\sqrt3','\\frac\\pi6','\\sqrt3'),('\\sqrt2\\cos x=1','\\frac\\pi4','1')])
    return ('Простейшие тригонометрические',f'Решите уравнение {L(k)} на промежутке {L("\\left[0;\\ \\frac\\pi2\\right]")}',L(ans),[L(a) for a,_ in ANG]+[L('0')],f'Делим на коэффициент и получаем табличное значение: {L(f"x={ans}")}.')
T6+= [ir_sq,te_sum,te_coef]
def tr_cmb(rng):
    kind=rng.choice(['dbl','cos2','ratio','sq'])
    if kind=='dbl':
        a=rng.choice([15,22.5 if False else 15,75]);
        if a==15: return ('Формулы двойного угла',f'Найдите значение {L("2\\sin15^\\circ\\cos15^\\circ")}',L('\\frac12'),[L(v) for v in POOL],f'{L("2\\sin\\alpha\\cos\\alpha=\\sin2\\alpha")}: {L("\\sin30^\\circ=\\frac12")}.')
        return ('Формулы двойного угла',f'Найдите значение {L("2\\sin75^\\circ\\cos75^\\circ")}',L('\\frac12'),[L(v) for v in POOL],f'{L("\\sin150^\\circ=\\frac12")}.')
    if kind=='cos2':
        a,ans=rng.choice([(15,'\\frac{\\sqrt3}2'),(75,'-\\frac{\\sqrt3}2'),(22.5 if False else 30,'\\frac12'),(45,'0')])
        return ('Формулы двойного угла',f'Найдите значение {L(f"\\cos^2{a}^\\circ-\\sin^2{a}^\\circ")}',L(ans),[L(v) for v in POOL],f'{L(f"\\cos^2\\alpha-\\sin^2\\alpha=\\cos2\\alpha=\\cos{2*a}^\\circ")}.')
    if kind=='ratio':
        a=rng.choice([20,30,40,25,10,35]);return ('Формулы приведения',f'Найдите значение {L(f"\\dfrac{{\\sin{a}^\\circ}}{{\\cos{90-a}^\\circ}}")}',L('1'),[L(v) for v in POOL],f'{L(f"\\cos{90-a}^\\circ=\\sin{a}^\\circ")}, дробь равна 1.')
    a=rng.choice([15,20,35,40,70,10]);return ('Основное тригонометрическое тождество',f'Найдите значение {L(f"\\sin^2{a}^\\circ+\\cos^2{a}^\\circ")}',L('1'),[L(v) for v in POOL],f'Основное тождество: {L("\\sin^2\\alpha+\\cos^2\\alpha=1")}.')
T3+=[tr_cmb,tr_cmb]
