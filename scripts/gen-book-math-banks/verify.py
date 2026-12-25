import json,re,sys,math,itertools
from fractions import Fraction
import sympy as sp
from sympy.parsing.latex import parse_latex
x,y,z,t=sp.symbols('x y z t')
def norm(s):
    s=s.strip().replace('\\dfrac','\\frac').replace('\\tfrac','\\frac').replace('\\,',' ').replace('\\ ',' ').replace('\\left','').replace('\\right','')
    s=s.replace('\\operatorname{tg}','\\tan').replace('\\lg','\\log_{10}').replace('\\le','\\leq').replace('\\ge','\\geq').replace('\\leqq','\\leq')
    s=re.sub(r'(\d+(?:\.\d+)?)\^\\circ',r'(\1\\cdot\\frac{\\pi}{180})',s)
    for _ in range(4):
        s=re.sub(r'\\frac(\d)(\d|\\[a-z]+|\{)',lambda m:'\\frac{'+m.group(1)+'}'+m.group(2),s)
        s=re.sub(r'\\frac(\\[a-z]+(?:\{[^{}]*\})?)',lambda m:'\\frac{'+m.group(1)+'}',s)
        s=re.sub(r'(\\frac\{(?:[^{}]|\{[^{}]*\})*\})(\\[a-z]+|\d)',lambda m:m.group(1)+'{'+m.group(2)+'}',s)
        s=re.sub(r'\\sqrt(\d+)',r'\\sqrt{\1}',s)
    s=re.sub(r'\\(sin|cos)\^2\s*(\(.+?\)|\d+)',r'(\\\1(\2))^2',s)
    s=re.sub(r'\\(sin|cos|tan)\s*\(',r'\\\1(',s)
    s=re.sub(r'\\(sin|cos|tan)\s+(\([^)]*\)|\d+)',r'\\\1(\2)',s)
    return s
def P(s):
    return sp.sympify(str(parse_latex(norm(s))).replace('Abs','Abs'),locals={'x':x,'y':y})
def val(s):
    s=s.replace('\\sin^2','\\sin^{2}').replace('\\cos^2','\\cos^{2}')
    e=P(s);e=sp.simplify(e);return sp.nsimplify(e) if e.free_symbols==set() else e
def num_eq(a,b,tol=1e-9):
    try: return abs(complex(sp.N(a))-complex(sp.N(b)))<tol
    except Exception: return False
def math_chunks(text): return re.findall(r'\$([^$]*)\$',text)
def ans_val(a):
    a=a.strip()
    if '^\\circ' in a: return sp.nsimplify(a.replace('^\\circ','').strip('$'))
    if '$' in a: return val(a.strip('$'))
    a=a.replace('−','-')
    try: return sp.Rational(a.replace(',','.'))
    except Exception: return sp.nsimplify(a)
def plain_nums(text): return [sp.Rational(n.replace(',','.')) for n in re.findall(r'-?\d+(?:[.,]\d+)?',text.replace('−','-'))]
def cases(text):
    m=re.search(r'\\begin\{cases\}(.*?)\\end\{cases\}',text,re.S)
    return [c.strip() for c in m.group(1).split('\\\\')] if m else None
def int_ok(rel,vars_=(x,),rng=range(-300,301)):
    """список целых x, для которых выполнено условие rel (sympy relational или And)"""
    out=[]
    for k in rng:
        try:
            r=rel.subs(x,k)
            if r==True or (hasattr(r,'is_Relational') and False): out.append(k)
            elif bool(r): out.append(k)
        except Exception: pass
    return out
def rel_of(s):
    if '|' in s:
        s=re.sub(r'\|([^|]+)\|',r'Abs(\1)',s).replace('\\le','<=').replace('\\ge','>=');return sp.sympify(s,locals={'x':x})
    s=norm(s)
    s=re.sub(r'\|([^|]+)\|',r'\\left|\1\\right|',s)
    return sp.sympify(str(parse_latex(s)),locals={'x':x,'y':y})
def domain_rel(r,text_s):
    return r
CHECKERS={}
def check(q):
    """возвращает (status, expected) status: ok / bad / skip"""
    return CHECKERS_dispatch(q)
def solve_vals(eqs,wanted):
    sol=sp.solve(eqs,[x,y],dict=True)
    return sol

def ints_where(pred,rng=range(-400,401)):
    out=[]
    for k in rng:
        try:
            if pred(sp.Integer(k)): out.append(k)
        except Exception: pass
    return out
def fx(e,v):
    return e.subs(x,v)
def lhsrhs(s):
    a,b=s.split('=',1);return P(a),P(b)
def solve_eq(eqstr,dom=None):
    l,r=lhsrhs(eqstr)
    f=sp.simplify(l-r)
    sols=sp.solve(f,x)
    good=[]
    for s_ in sols:
        s_=sp.nsimplify(s_)
        if not s_.is_real: continue
        try:
            v=sp.N((l-r).subs(x,s_))
            if abs(v)<1e-9 and sp.N(l.subs(x,s_)).is_finite: good.append(s_)
        except Exception: pass
    return good
def num_of(s):
    return sp.Rational(s)
def CHECKERS_dispatch(q):
    text=q['text'];kind=q['kind'];ch=math_chunks(text)
    try: A=ans_val(q['answer'])
    except Exception: A=None
    def same(e): return num_eq(e,A),e
    # --- показатель степени
    if text.startswith('Упростите') and 'показатель' in text:
        e=sp.simplify(P(ch[0]));return same(sp.degree(e,sp.Symbol('x')) if e.free_symbols else e)
    if text.startswith('Представьте'):
        m=re.search(r'(\d+)\^\{?(\d+)\}?\\cdot\((\d+)\)\^\{?(\d+)\}?',ch[0].replace('\\','\\'))
        a,xx,b,yy=map(int,re.match(r'(\d+)\^(\d+)\\cdot(\d+)\^\{(\d+)\}',ch[0]).groups())
        base=a;e=base**xx*b**yy;k=round(sp.log(e,base));return same(k)
    if re.match(r'(Найдите значение выражения|Вычислите|Упростите|Освободитесь от иррациональности в знаменателе:|Найдите значение) ',text) and ' при ' not in text and 'радиан' not in text and len(ch)==1:
        e=val(ch[0]);return same(e)
    if text.startswith('Найдите значение') and ' при ' in text and len(ch)==2:
        e=P(ch[0]);subs={k.strip():sp.Rational(v) for k,v in re.findall(r'(\w)=(-?\d+)',ch[1])}
        e=e.subs({sy:subs[str(sy)] for sy in e.free_symbols if str(sy) in subs});return same(e)
    # --- градусы/радианы
    m=re.match(r'Выразите \$(.+?)\$ радиан в градусах',text)
    if m: return same(sp.nsimplify(P(m.group(1))*180/sp.pi))
    m=re.match(r'Выразите \$(\d+)\^\\circ\$ в радианах',text)
    if m: return same(sp.Rational(int(m.group(1)),180)*sp.pi)
    if kind=='Формулы приведения' or kind=='Табличные значения':
        return same(val(ch[0]))
    m=re.match(r'Известно, что \$a\+b=(-?\d+)\$, \$ab=(-?\d+)\$\. Найдите',text)
    if m: s_,p_=map(int,m.groups());return same(s_*s_-2*p_)
    if text.startswith('Известно, что') and ('Найдите' in text):
        vals={}
        for c in ch[:-1]:
            mm=re.match(r'\\(sin|cos)\\alpha=(.+)',c)
            if mm: vals[mm.group(1)]=val(mm.group(2))
        target=ch[-1]
        s_=vals.get('sin');c_=vals.get('cos')
        if s_ is None: s_=sp.sqrt(1-c_**2)
        if c_ is None: c_=sp.sqrt(1-s_**2)
        if 'sin2' in target: return same(2*s_*c_)
        if 'cos2' in target: return same(c_**2-s_**2)
        if 'tan' in target or 'tg' in target: return same(s_/c_)
        if target.startswith('\\cos'): return same(c_)
        if target.startswith('\\sin'): return same(s_)
    # --- алгебра
    if text.startswith('Разложите'):
        poly=sp.factor(P(ch[0]));r1=sp.Poly(P(ch[0]),x).nroots()
        given=re.search(r'\(x(-?\d+)\)',text.replace('(x-','(x-').replace('{',''));
        roots=sorted(sp.roots(sp.Poly(P(ch[0]),x)).keys());
        gv=sp.Integer(re.search(r'\(x-(\d+)\)',ch[1]).group(1)) if len(ch)>1 else None
        other=[r for r in roots if r!=gv]
        mm=re.match(r'\(x([+-]\d+)\)',q['answer'].strip('$'));
        return (mm and sp.Integer(mm.group(1))==-other[0]) , other
    if text.startswith('Найдите коэффициент при'):
        e=sp.expand(P(ch[1]));return same(sp.Poly(e,x).coeff_monomial(x))
    if text.startswith('Упростите') and kind=='Дроби':
        return same(val(ch[0]))
    # --- уравнения
    m=re.match(r'Найдите наименьший корень уравнения \$(.+?)=0\$',text)
    if m:
        return same(min(sp.solve(P(m.group(1)),x)))
    if text.startswith('Решите уравнение') or text.startswith('Найдите корень уравнения'):
        eq=ch[0]
        if '\\operatorname' in eq:
            l,r=lhsrhs(eq);return (num_eq(sp.tan(A),r) and 0<=A<sp.pi/2),A
        if '\\sin' in eq or '\\cos' in eq:
            l,r=lhsrhs(eq)
            lo,hi=sp.Integer(0),sp.pi/2
            sols=[s_ for s_ in [sp.nsimplify(v) for v in sp.solveset(sp.Eq(l,r),x,sp.Interval(0,sp.pi/2))]]
            return (len(sols)==1 and num_eq(sols[0],A)),sols
        if '^x' in eq.replace('{x}','x') or '^{x' in eq or '\\log' in eq or '^x' in eq:
            l,r=lhsrhs(eq);sol=sp.solve(sp.Eq(l,r),x)
            sol=[s_ for s_ in sol if s_.is_real and abs(sp.im(sp.N(l.subs(x,s_))))<1e-9 and sp.N(l.subs(x,s_)).is_finite]
            return (len(sol)==1 and num_eq(sol[0],A)),sol
        sols=solve_eq(eq)
        return (len(sols)==1 and num_eq(sols[0],A)),sols
    m=re.match(r'Найдите сумму корней уравнения \$4\^x-(\d+)\\cdot2\^x\+(\d+)=0\$',text)
    if m:
        S,Pp=int(m.group(1)),int(m.group(2));tt=sp.symbols('tt');roots=[r for r in sp.solve(tt**2-S*tt+Pp,tt) if r>0];return same(sum(sp.log(r,2) for r in roots))
    m=re.match(r'Найдите сумму корней уравнения \$(.+?)\$ на промежутке \$\[0;\\ \\pi\]\$',text)
    if m:
        l,r=lhsrhs(m.group(1));return same(sum(sp.solveset(sp.Eq(l,r),x,sp.Interval(0,sp.pi))))
    m=re.match(r'Найдите (сумму|произведение|больший из) корней уравнения',text)
    if m:
        l,r=lhsrhs(ch[0]);roots=sp.solve(l-r,x)
        w={'сумму':sum(roots),'произведение':sp.prod(roots),'больший из':max(roots)}[m.group(1)];return same(w)
    if text.startswith('Найдите дискриминант'):
        pl=sp.Poly(lhsrhs(ch[0])[0],x);a,b,c=[pl.coeff_monomial(x**k) for k in (2,1,0)];return same(b*b-4*a*c)
    # --- неравенства
    m=re.match(r'Найдите (наименьшее|наибольшее) целое решение (системы|неравенства)',text)
    if m:
        which=m.group(1);kind2=m.group(2)
        if kind2=='системы':
            cs=cases(ch[0]);rels=[rel_of(c) for c in cs]
            pred=lambda k:all(bool(r.subs(x,k)) for r in rels)
        else:
            r=rel_of(ch[0]);pred=lambda k:bool(r.subs(x,k)) and (('\\log' not in ch[0]) or k>0)
        sols=ints_where(pred)
        if not sols: return (False,sols)
        return same(min(sols) if which=='наименьшее' else max(sols))
    m=re.match(r'Сколько целых (решений у|решений имеет|чисел удовлетворяет) ',text)
    if m:
        if '\\begin{cases}' in ch[0]:
            cs=cases(ch[0]);rels=[rel_of(c) for c in cs];pred=lambda k:all(bool(r.subs(x,k)) for r in rels)
        else:
            r=rel_of(ch[0]);pred=lambda k:bool(r.subs(x,k))
        return same(len(ints_where(pred)))
    m=re.match(r'Найдите сумму целых решений системы',text)
    if m:
        cs=cases(ch[0]);rels=[rel_of(c) for c in cs];return same(sum(ints_where(lambda k:all(bool(r.subs(x,k)) for r in rels))))
    # --- системы
    if text.startswith('Решите систему') or text.startswith('Для системы') or text.startswith('Найдите ') and '\\begin{cases}' in text:
        sysch=[c for c in ch if 'begin{cases}' in c][0]
        cs=cases(sysch)
        eqs=[]
        for c in cs:
            l,r=lhsrhs(c);eqs.append(sp.Eq(l,r))
        # переменные: x,y (также x,y внутри логарифмов)
        sols=sp.solve(eqs,[x,y],dict=True)
        sols=[s_ for s_ in sols if all(v.is_real for v in s_.values())]
        # допустимость логарифмов
        if '\\log' in sysch: sols=[s_ for s_ in sols if all(v>0 for v in s_.values())]
        tail=text.split('$.')[-1] if '$.' in text else text
        tgt='x' if text.startswith('Найдите $x$ из системы') else ch[-1]
        # цель: последний математический фрагмент после текста «Найдите»
        goal={'x':x,'y':y,'xy':x*y,'x+y':x+y,'x-y':x-y,'x^2+y^2':x**2+y**2,'(x+y)^2':(x+y)**2}.get(tgt.strip())
        if goal is None and tgt.strip()=='x' : goal=x
        if goal is None: return None
        vals=[sp.nsimplify(goal.subs(s_)) for s_ in sols]
        if 'наибольшее' in text: return same(max(vals))
        if not vals: return (False,sols)
        if len(set(vals))>1: return (False,('неоднозначно',vals))
        return same(vals[0])
    return None

# ===================== темы 12–18 =====================
R=sp.Rational
def ints_in(s): return [R(v) for v in re.findall(r'-?\d+',s.replace('−','-'))]
def vec(s): return [R(v) for v in re.findall(r'-?\d+',s)]
def check2(q):
    text=q['text'];kind=q['kind'];ch=math_chunks(text)
    try: A=ans_val(q['answer'])
    except Exception: A=None
    def same(e): return num_eq(e,A),e
    pl=text.replace('$','')
    # ---- 12
    m=re.match(r'В арифметической прогрессии \$a_1=(-?\d+),\\ d=(-?\d+)\$\. Найдите \$a_\{(\d+)\}\$',text)
    if m: a1,d,n=map(int,m.groups());return same(a1+(n-1)*d)
    m=re.match(r'Найдите сумму первых (\d+) членов арифметической прогрессии, если \$a_1=(-?\d+),\\ d=(-?\d+)\$',text)
    if m: n,a1,d=map(int,m.groups());return same(sum(a1+k*d for k in range(n)))
    m=re.match(r'Найдите разность арифметической прогрессии, если \$a_1=(-?\d+),\\ a_4=(-?\d+)\$',text)
    if m: a1,a4=map(int,m.groups());return same(R(a4-a1,3))
    m=re.match(r'В геометрической прогрессии \$b_1=(-?\d+),\\ q=(.+?)\$\. Найдите \$b_\{(\d+)\}\$',text)
    if m: b1=int(m.group(1));q_=val(m.group(2));n=int(m.group(3));return same(b1*q_**(n-1))
    m=re.match(r'Найдите сумму первых (\d+) членов геометрической прогрессии, если \$b_1=(-?\d+),\\ q=(-?\d+)\$',text)
    if m: n,b1,q_=map(int,m.groups());return same(sum(b1*q_**k for k in range(n)))
    m=re.match(r'Найдите сумму бесконечно убывающей геометрической прогрессии, если \$b_1=(-?\d+),\\ q=(.+?)\$',text)
    if m: b1=int(m.group(1));q_=val(m.group(2));assert abs(q_)<1;return same(sum(b1*q_**k for k in range(400)).evalf() if False else b1/(1-q_))
    m=re.match(r'Какой номер имеет член \$(-?\d+)\$ арифметической прогрессии, если \$a_1=(-?\d+),\\ d=(-?\d+)\$',text)
    if m:
        an,a1,d=map(int,m.groups());seq=[a1+k*d for k in range(0,2000)];return same(seq.index(an)+1) if an in seq else (False,None)
    # ---- 13
    m=re.match(r'Найдите значение производной функции \$f\(x\)=(.+?)\$ в точке \$x_0=(-?\d+)\$',text)
    if m: return same(sp.diff(P(m.group(1)),x).subs(x,int(m.group(2))))
    m=re.match(r"Найдите \$f'\((-?\d+)\)\$, если \$f\(x\)=(.+?)\$",text)
    if m: return same(sp.diff(P(m.group(2)),x).subs(x,int(m.group(1))))
    m=re.match(r'Найдите наименьшее значение функции \$y=(.+?)\$',text)
    if m:
        f=P(m.group(1));c=sp.solve(sp.diff(f,x),x);return same(f.subs(x,c[0]))
    m=re.match(r'При каком \$x\$ функция \$y=(.+?)\$ принимает наименьшее',text)
    if m: f=P(m.group(1));return same(sp.solve(sp.diff(f,x),x)[0])
    m=re.match(r'Вычислите \$\\int_0\^\{(\d+)\}(.+?)\\,dx\$',text)
    if m: return same(sp.integrate(P(m.group(2)),(x,0,int(m.group(1)))))
    m=re.match(r'Найдите угловой коэффициент касательной к графику \$y=(.+?)\$ в точке с абсциссой \$x_0=(-?\d+)\$',text)
    if m: return same(sp.diff(P(m.group(1)),x).subs(x,int(m.group(2))))
    m=re.match(r'Цену товара (\d+) тг (повысили|снизили) на (\d+)%',text)
    if m: B,w,p=int(m.group(1)),m.group(2),int(m.group(3));return same(R(B*(100+p if w=='повысили' else 100-p),100))
    m=re.match(r'Автомобиль едет со скоростью (\d+) км/ч\. Сколько километров он проедет за (\d+) ч',text)
    if m: return same(int(m.group(1))*int(m.group(2)))
    m=re.match(r'Первая бригада выполнит работу за (\d+) дней, вторая за (\d+) дней',text)
    if m: a,b=map(int,m.groups());return same(R(1)/(R(1,a)+R(1,b)))
    m=re.match(r'В (\d+) г раствора содержится (\d+)% соли',text)
    if m: return same(R(int(m.group(1))*int(m.group(2)),100))
    # ---- 14
    m=re.match(r'Один из смежных углов равен (\d+)°',text)
    if m: return same(180-int(m.group(1)))
    m=re.match(r'Два угла треугольника равны (\d+)° и (\d+)°\. Найдите третий',text)
    if m: return same(180-int(m.group(1))-int(m.group(2)))
    m=re.match(r'Угол при вершине равнобедренного треугольника равен (\d+)°',text)
    if m: return same(R(180-int(m.group(1)),2))
    m=re.match(r'В параллелограмме один угол равен (\d+)°',text)
    if m: return same(180-int(m.group(1)))
    m=re.match(r'Центральный угол окружности равен (\d+)°',text)
    if m: return same(R(int(m.group(1)),2))
    m=re.match(r'Найдите сумму внутренних углов выпуклого (\d+)-угольника',text)
    if m: return same((int(m.group(1))-2)*180)
    m=re.match(r'Найдите внутренний угол правильного (\d+)-угольника',text)
    if m: n=int(m.group(1));return same(R((n-2)*180,n))
    m=re.match(r'В трапеции угол при основании равен (\d+)°',text)
    if m: return same(180-int(m.group(1)))
    m=re.match(r'Два угла треугольника равны (\d+)° и (\d+)°\. Найдите внешний',text)
    if m: return same(int(m.group(1))+int(m.group(2)))
    # ---- 15
    m=re.match(r'Катеты прямоугольного треугольника равны (\d+) и (\d+)\. Найдите гипотенузу',text)
    if m: a,b=map(int,m.groups());return same(sp.sqrt(a*a+b*b))
    m=re.match(r'Гипотенуза прямоугольного треугольника равна (\d+), один из катетов (\d+)',text)
    if m: c,a=map(int,m.groups());return same(sp.sqrt(c*c-a*a))
    m=re.match(r'Основание треугольника (\d+), высота (\d+)',text)
    if m: return same(R(int(m.group(1))*int(m.group(2)),2))
    m=re.match(r'Основания трапеции (\d+) и (\d+), высота (\d+)',text)
    if m: a,b,h=map(int,m.groups());return same(R((a+b)*h,2))
    m=re.match(r'Диагонали ромба равны (\d+) и (\d+)',text)
    if m: return same(R(int(m.group(1))*int(m.group(2)),2))
    m=re.match(r'Найдите площадь круга радиуса (\d+)',text)
    if m: return same(int(m.group(1))**2*sp.pi)
    m=re.match(r'Найдите длину окружности радиуса (\d+)',text)
    if m: return same(2*int(m.group(1))*sp.pi)
    m=re.match(r'Две стороны треугольника равны (\d+) и (\d+), угол между ними (\d+)°\. Найдите третью',text)
    if m: a,b,g=map(int,m.groups());return same(sp.sqrt(a*a+b*b-2*a*b*sp.cos(sp.pi*g/180)))
    m=re.match(r'В треугольнике сторона (\d+) лежит против угла (\d+)°\. Найдите радиус',text)
    if m: a,g=map(int,m.groups());return same(a/(2*sp.sin(sp.pi*g/180)))
    m=re.match(r'Треугольники подобны с коэффициентом (\d+)\. Площадь меньшего (\d+)',text)
    if m: k,s_=map(int,m.groups());return same(s_*k*k)
    m=re.match(r'Найдите длину вектора \$\\vec a\((-?\d+);\\ (-?\d+)\)\$',text)
    if m: a,b=map(int,m.groups());return same(sp.sqrt(a*a+b*b))
    m=re.match(r'Найдите скалярное произведение векторов \$\\vec a\((-?\d+);\\ (-?\d+)\)\$ и \$\\vec b\((-?\d+);\\ (-?\d+)\)\$',text)
    if m: a,b,c,d=map(int,m.groups());return same(a*c+b*d)
    m=re.match(r'При каком \$m\$ векторы \$\\vec a\((-?\d+);\\ (-?\d+)\)\$ и \$\\vec b\((-?\d+);\\ m\)\$ перпендикулярны',text)
    if m: a,b,c=map(int,m.groups());return same(R(-a*c,b))
    # ---- 16
    m=re.match(r'Рёбра прямоугольного параллелепипеда равны (\d+), (\d+) и (\d+)\. Найдите его диагональ',text)
    if m: a,b,c=map(int,m.groups());return same(sp.sqrt(a*a+b*b+c*c))
    m=re.match(r'Найдите диагональ куба с ребром (\d+)',text)
    if m: return same(int(m.group(1))*sp.sqrt(3))
    m=re.match(r'У выпуклого многогранника (\d+) вершин и (\d+) рёбер',text)
    if m: V,E=map(int,m.groups());return same(2-V+E)
    m=re.match(r'Сколько рёбер у (\d+)-угольной (призмы|пирамиды)',text)
    if m: n=int(m.group(1));return same(3*n if m.group(2)=='призмы' else 2*n)
    m=re.match(r'Радиус основания конуса (\d+), высота (\d+)\. Найдите образующую',text)
    if m: r,h=map(int,m.groups());return same(sp.sqrt(r*r+h*h))
    m=re.match(r'Высота конуса (\d+), образующая (\d+)\. Найдите радиус',text)
    if m: h,l=map(int,m.groups());return same(sp.sqrt(l*l-h*h))
    m=re.match(r'Радиус основания конуса (\d+), образующая (\d+)\. Найдите высоту',text)
    if m: r,l=map(int,m.groups());return same(sp.sqrt(l*l-r*r))
    m=re.match(r'Радиус шара (\d+)\. Плоскость проходит на расстоянии (\d+) от центра',text)
    if m: r,d=map(int,m.groups());return same(sp.sqrt(r*r-d*d))
    m=re.match(r'Радиус основания цилиндра (\d+), высота (\d+)\. Найдите площадь осевого сечения',text)
    if m: r,h=map(int,m.groups());return same(2*r*h)
    m=re.match(r'В правильной четырёхугольной пирамиде сторона основания (\d+), высота (\d+)\. Найдите апофему',text)
    if m: a,h=map(int,m.groups());return same(sp.sqrt(h*h+R(a,2)**2))
    # ---- 17
    m=re.match(r'Ребро куба (\d+)\. Найдите его объём',text)
    if m: return same(int(m.group(1))**3)
    m=re.match(r'Ребро куба (\d+)\. Найдите площадь',text)
    if m: return same(6*int(m.group(1))**2)
    m=re.match(r'Измерения прямоугольного параллелепипеда (\d+), (\d+), (\d+)\. Найдите объём',text)
    if m: a,b,c=map(int,m.groups());return same(a*b*c)
    m=re.match(r'Измерения прямоугольного параллелепипеда (\d+), (\d+), (\d+)\. Найдите площадь',text)
    if m: a,b,c=map(int,m.groups());return same(2*(a*b+b*c+a*c))
    m=re.match(r'Основание прямой призмы — прямоугольный треугольник с катетами (\d+) и (\d+), высота призмы (\d+)',text)
    if m: a,b,h=map(int,m.groups());return same(R(a*b*h,2))
    m=re.match(r'Основание пирамиды — квадрат со стороной (\d+), высота (\d+)\. Найдите объём',text)
    if m: a,h=map(int,m.groups());return same(R(a*a*h,3))
    m=re.match(r'Радиус основания цилиндра (\d+), высота (\d+)\. Найдите объём',text)
    if m: r,h=map(int,m.groups());return same(r*r*h*sp.pi)
    m=re.match(r'Радиус основания цилиндра (\d+), высота (\d+)\. Найдите площадь боковой',text)
    if m: r,h=map(int,m.groups());return same(2*r*h*sp.pi)
    m=re.match(r'Радиус основания конуса (\d+), высота (\d+)\. Найдите объём',text)
    if m: r,h=map(int,m.groups());return same(R(r*r*h,3)*sp.pi)
    m=re.match(r'Радиус шара (\d+)\. Найдите объём',text)
    if m: r=int(m.group(1));return same(R(4*r**3,3)*sp.pi)
    m=re.match(r'Радиус шара (\d+)\. Найдите площадь поверхности',text)
    if m: r=int(m.group(1));return same(4*r*r*sp.pi)
    m=re.match(r'Ребро куба увеличили в (\d+) раз',text)
    if m: return same(int(m.group(1))**3)
    m=re.match(r'Объём пирамиды (\d+), площадь основания (\d+)\. Найдите высоту',text)
    if m: V,S=map(int,m.groups());return same(R(3*V,S))
    # ---- 18
    m=re.match(r'Найдите длину вектора \$\\vec a\((.+?)\)\$',text)
    if m: v=vec(m.group(1));return same(sp.sqrt(sum(c*c for c in v)))
    m=re.match(r'Найдите скалярное произведение векторов \$\\vec a\((.+?)\)\$ и \$\\vec b\((.+?)\)\$',text)
    if m: a,b=vec(m.group(1)),vec(m.group(2));return same(sum(p*q_ for p,q_ in zip(a,b)))
    m=re.match(r'Найдите расстояние между точками \$A\((.+?)\)\$ и \$B\((.+?)\)\$',text)
    if m: a,b=vec(m.group(1)),vec(m.group(2));return same(sp.sqrt(sum((p-q_)**2 for p,q_ in zip(a,b))))
    m=re.match(r'Найдите середину отрезка \$AB\$, где \$A\((.+?)\)\$, \$B\((.+?)\)\$',text)
    if m:
        a,b=vec(m.group(1)),vec(m.group(2));mid=[(p+q_)/2 for p,q_ in zip(a,b)];return (vec(q['answer'])==mid),mid
    m=re.match(r'При каком \$m\$ векторы \$\\vec a\((.+?)\)\$ и \$\\vec b\((.+?)\)\$ (перпендикулярны|коллинеарны)',text)
    if m:
        a=vec(m.group(1));bs=m.group(2).replace('m','M');b=[R(v) if v!='M' else None for v in re.findall(r'-?\d+|M',bs)]
        if m.group(3)=='перпендикулярны':
            i=b.index(None);s_=sum(p*q_ for p,q_ in zip(a,b) if q_ is not None);return same(R(-s_,a[i]))
        i=b.index(None);k=[q_/p for p,q_ in zip(a,b) if q_ is not None];assert len(set(k))==1;return same(a[i]*k[0])
    m=re.match(r'Найдите точку, симметричную точке \$P\((.+?)\)\$ относительно (.+)',text)
    if m:
        p=vec(m.group(1));w=m.group(2)
        r_=[-c for c in p] if 'начала' in w else ([p[0],p[1],-p[2]] if '$xy$' in w else ([-p[0],p[1],p[2]] if '$yz$' in w else [p[0],-p[1],p[2]]))
        return (vec(q['answer'])==r_),r_
    m=re.match(r'Даны \$\\vec a\((.+?)\)\$ и \$\\vec b\((.+?)\)\$\. Найдите \$(\d+)\\vec a\+\\vec b\$',text)
    if m:
        a,b,k=vec(m.group(1)),vec(m.group(2)),int(m.group(3));r_=[k*p+q_ for p,q_ in zip(a,b)];return (vec(q['answer'])==r_),r_
    m=re.match(r'Сумма двух чисел равна (\d+), а их разность равна (\d+)',text)
    if m: s_,d_=map(int,m.groups());return same(R(s_+d_,2))
    m=re.match(r'За (\d+) ручек и (\d+) тетрадей заплатили (\d+) тг, а за (\d+) ручек и (\d+) тетрадей заплатили (\d+) тг',text)
    if m:
        a1,b1,c1,a2,b2,c2=map(int,m.groups());sol=sp.solve([a1*x+b1*y-c1,a2*x+b2*y-c2],[x,y]);return same(sol[x])
    m=re.match(r'В арифметической прогрессии \$a_\{(\d+)\}=(-?\d+)\$, \$a_\{(\d+)\}=(-?\d+)\$\. Найдите \$a_\{(\d+)\}\$',text)
    if m:
        i,ai,j,aj,k=map(int,m.groups());d=R(aj-ai,j-i);return same(ai+(k-i)*d)
    m=re.match(r'В геометрической прогрессии \$b_2=(\d+)\$, \$b_\{(\d+)\}=(\d+)\$, \$q>0\$',text)
    if m:
        b2,n,bn=map(int,m.groups());qq=sp.Symbol('qq',positive=True);return same(sp.solve(b2*qq**(n-2)-bn,qq)[0])
    m=re.match(r'Из двух городов навстречу друг другу одновременно выехали два автомобиля со скоростями (\d+) км/ч и (\d+) км/ч\. Расстояние между городами (\d+) км',text)
    if m: a,b,D=map(int,m.groups());return same(R(D,a+b))
    m=re.match(r'Цену товара (\d+) тг сначала повысили на (\d+)%, а затем новую цену снизили на (\d+)%',text)
    if m: B,p,qq=map(int,m.groups());return same(R(B*(100+p)*(100-qq),10000))
    m=re.match(r'Сколько граммов воды нужно добавить к (\d+) г (\d+)%-го раствора соли, чтобы получить (\d+)%-й',text)
    if m: mm,p,qq=map(int,m.groups());w=sp.Symbol('w');return same(sp.solve(R(mm*p,100)-R(qq,100)*(mm+w),w)[0])
    m=re.match(r'Найдите наибольшее значение функции \$y=(.+?)\$',text)
    if m: f=P(m.group(1));c=sp.solve(sp.diff(f,x),x);return same(f.subs(x,c[0]))
    m=re.match(r'Найдите площадь сектора круга радиуса (\d+) с центральным углом (\d+)°',text)
    if m: r,a=map(int,m.groups());return same(sp.pi*r*r*R(a,360))
    m=re.match(r'Катеты прямоугольного треугольника равны (\d+) и (\d+), гипотенуза (\d+)\. Найдите радиус вписанной',text)
    if m: a,b,c=map(int,m.groups());return same(R(2*(R(a*b,2)),a+b+c))
    m=re.match(r'Катеты прямоугольного треугольника (\d+) и (\d+)\. Найдите радиус описанной',text)
    if m: a,b=map(int,m.groups());return same(sp.sqrt(a*a+b*b)/2)
    m=re.match(r'Две стороны треугольника равны (\d+) и (\d+), угол между ними (\d+)°\. Найдите площадь',text)
    if m: a,b,g=map(int,m.groups());return same(R(a*b,2)*sp.sin(sp.pi*g/180))
    return None
_old=CHECKERS_dispatch
def CHECKERS_dispatch(q):
    r=_old(q)
    return r if r is not None else check2(q)
