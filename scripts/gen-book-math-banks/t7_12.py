from fw import *
import math
def pr(v): return f'({v})' if v<0 else str(v)
# ---------- ТЕМА 7: показательные и логарифмические
def ex_basic(rng):
    a=rng.choice([2,3,5,7]);n=rng.randint(2,6);v=a**n
    if v>1500: return None
    return ('Показательные уравнения',f'Решите уравнение {L(f"{a}^x={v}")}',L(n),[L(c) for c in (n+1,n-1,n+2,v//a,v-a,n*2)],f'{L(f"{v}={a}^{n}")}, поэтому {L(f"x={n}")}.')
def ex_lin(rng):
    a=rng.choice([2,3]);n=rng.randint(2,5);b=rng.randint(1,4);k=rng.choice([1,2,3])
    # a^(x+b)=a^(n+b)... x=n
    x=rng.randint(1,6)
    return ('Показательные уравнения',f'Решите уравнение {L(f"{a}^{{x+{b}}}={a**(x+b)}")}',L(x),[L(c) for c in (x+b,x+1,x-1,x*b,a**x,x+2)],f'{L(f"{a**(x+b)}={a}^{{{x+b}}}")}, значит {L(f"x+{b}={x+b}")} и {L(f"x={x}")}.')
def ex_diff(rng):
    a=rng.choice([2,3]);x=rng.randint(1,4)
    # 4^x=2^k -> x?
    base=rng.choice([(4,2,2),(8,2,3),(9,3,2),(27,3,3),(16,2,4),(25,5,2)]);B,a,p=base
    n=rng.randint(1,4);rhs=a**(p*n)
    return ('Показательные уравнения',f'Решите уравнение {L(f"{B}^x={rhs}")}',L(n),[L(c) for c in (n*p,n+p,n+1,n-1 if n>1 else n+2,p,rhs//B)],f'{L(f"{B}={a}^{p}")}, {L(f"{rhs}={a}^{{{p*n}}}")}. Тогда {L(f"{p}x={p*n}")}, {L(f"x={n}")}.')
def lg_val(rng):
    a=rng.choice([2,3,5,10]);n=rng.randint(1,5);v=a**n
    if v>2000: return None
    lg=f'\\log_{{{a}}}{v}' if a!=10 else f'\\lg{v}'
    return ('Значения логарифмов',f'Вычислите {L(lg)}',L(n),[L(c) for c in (n+1,n-1,n+2,v//a,2*n,v-a)],f'{L(f"{v}={a}^{n}")}, значит логарифм равен {L(n)}.')
def lg_sum(rng):
    a=rng.choice([2,3,5,6]);m=rng.randint(1,3);n=rng.randint(1,3)
    p=a**m;q=a**n
    return ('Свойства логарифмов',f'Вычислите {L(f"\\log_{{{a}}}{p}+\\log_{{{a}}}{q}")}',L(m+n),[L(c) for c in (m*n,m+n+1,m+n-1,p+q,p*q,abs(m-n))],f'{L(f"\\log_{{{a}}}{p}={m}")}, {L(f"\\log_{{{a}}}{q}={n}")}. Сумма {L(m+n)}.')
def lg_prod(rng):
    a=rng.choice([2,3,5]);m=rng.randint(1,3);n=rng.randint(1,3);k=m+n
    return ('Свойства логарифмов',f'Вычислите {L(f"\\log_{{{a}}}({a**m}\\cdot{a**n})")}',L(k),[L(c) for c in (m*n,k+1,k-1,a**k,2*k,m+n+2)],f'Логарифм произведения равен сумме логарифмов: {L(f"{m}+{n}={k}")}.')
def lg_eq(rng):
    a=rng.choice([2,3,5]);k=rng.randint(2,4);c=rng.randint(-3,6)
    x=a**k
    return ('Логарифмические уравнения',f'Решите уравнение {L(f"\\log_{{{a}}}x={k}")}',L(x),[L(v) for v in (a*k,k**a,x+a,x-1,k,a+k)],f'По определению {L(f"x={a}^{k}={x}")}.')
def lg_eq2(rng):
    a=rng.choice([2,3]);k=rng.randint(1,3);b=rng.randint(1,6);x=a**k-b
    if x<=0 and False: return None
    if x+b<=0: return None
    return ('Логарифмические уравнения',f'Решите уравнение {L(f"\\log_{{{a}}}(x+{b})={k}")}',L(x),[L(v) for v in (a**k+b,a*k-b,x+1,x-1,k-b,a**k)],f'{L(f"x+{b}={a}^{k}={a**k}")}, значит {L(f"x={x}")}.')
def lg_pow(rng):
    a=rng.choice([2,3,5]);n=rng.randint(2,5)
    return ('Свойства логарифмов',f'Вычислите {L(f"{a}^{{\\log_{{{a}}}{n}}}")}',L(n),[L(v) for v in (a,a*n,n+a,n*n,a**n,1)],f'Основное логарифмическое тождество: {L(f"a^{{\\log_a b}}=b")}.')
T7=[ex_basic,ex_lin,ex_diff,lg_val,lg_sum,lg_prod,lg_eq,lg_eq2,lg_pow]
# ---------- ТЕМА 8: системы с двумя переменными
def sy_lin(rng):
    x=rng.randint(-5,9);y=rng.randint(-5,9)
    s,d=x+y,x-y
    ask=rng.choice(['x','y','xy','x+y']) if False else rng.choice(['x','y','xy'])
    ans={'x':x,'y':y,'xy':x*y}[ask]
    t={'x':'Найдите $x$','y':'Найдите $y$','xy':'Найдите $xy$'}[ask]
    return ('Системы линейных уравнений',f'Решите систему {L(f"\\begin{{cases}}x+y={s}\\\\x-y={d}\\end{{cases}}")}. {t}',L(ans),[L(v) for v in (x,y,x*y,x+1,y-1,s,d,-ans)],f'Сложим уравнения: {L(f"2x={s+d}")}, {L(f"x={x}")}; тогда {L(f"y={s}-{pr(x)}={y}")}.')
def sy_sub(rng):
    a=rng.randint(2,5);x=rng.randint(1,6);y=rng.randint(1,6);b=rng.randint(1,4)
    c1=a*x+y;c2=x+b*y
    if a*b==1: return None
    return ('Метод подстановки',f'Найдите {L("x")} из системы {L(f"\\begin{{cases}}{a}x+y={c1}\\\\x+{b}y={c2}\\end{{cases}}")}',L(x),[L(v) for v in (y,x+1,x-1,c1-c2,x+y,2*x)],f'Решение системы: {L(f"x={x},\\ y={y}")}. Проверка: {L(f"{a}\\cdot{x}+{y}={c1}")}.')
def sy_sum(rng):
    x=rng.randint(1,8);y=rng.randint(1,8)
    return ('Системы линейных уравнений',f'Решите систему {L(f"\\begin{{cases}}2x+y={2*x+y}\\\\x+2y={x+2*y}\\end{{cases}}")}. Найдите {L("x+y")}',L(x+y),[L(v) for v in (x,y,x*y,x+y+1,x+y-1,2*(x+y))],f'Сложим: {L(f"3x+3y={3*(x+y)}")}, откуда {L(f"x+y={x+y}")}.')
def sy_quad(rng):
    x=rng.randint(1,7);y=rng.randint(1,7)
    if x==y: return None
    return ('Системы с квадратом',f'Решите систему {L(f"\\begin{{cases}}x+y={x+y}\\\\x^2-y^2={x*x-y*y}\\end{{cases}}")}. Найдите {L("x-y")}',L(x-y),[L(v) for v in (x+y,x*y,x-y+1,x-y-1,y-x,x*x-y*y)],f'{L("x^2-y^2=(x-y)(x+y)")}, поэтому {L(f"x-y={x*x-y*y}:{x+y}={x-y}")}.')
def sy_linq(rng):
    x=rng.randint(1,8);y=rng.randint(1,8)
    return ('Системы нелинейные',f'Решите систему {L(f"\\begin{{cases}}y=x+{y-x}\\\\xy={x*y}\\end{{cases}}")}, где {L("x>0")}. Найдите {L("y")}',L(y),[L(v) for v in (x,x+y,x*y,y+1,y-1,2*y)],f'Подставляем {L(f"y=x+{y-x}")} во второе уравнение. Получаем {L(f"x={x}")} и {L(f"y={y}")}.') if (y-x)!=0 and x>0 and False else None
T8=[sy_lin,sy_sub,sy_sum,sy_quad]
# ---------- ТЕМА 9: специальные системы
def sp_sym(rng):
    x=rng.randint(1,8);y=rng.randint(1,8)
    if x==y: return None
    s=x+y;p=x*y
    return ('Симметричные системы',f'Для системы {L(f"\\begin{{cases}}x+y={s}\\\\xy={p}\\end{{cases}}")} найдите {L("x^2+y^2")}',L(x*x+y*y),[L(v) for v in (s*s,s*s-p,s*s+2*p,2*p,s+p,x*x+y*y+2)],f'{L("x^2+y^2=(x+y)^2-2xy")}= {L(f"{s}^2-2\\cdot{p}={x*x+y*y}")}.')
def sp_vieta(rng):
    x=rng.randint(1,8);y=rng.randint(1,8)
    if x==y: return None
    return ('Симметричные системы',f'Решите систему {L(f"\\begin{{cases}}x+y={x+y}\\\\xy={x*y}\\end{{cases}}")}. Найдите наибольшее значение {L("x")}',L(max(x,y)),[L(v) for v in (min(x,y),x+y,x*y,max(x,y)+1,max(x,y)-1,abs(x-y))],f'{L("x")} и {L("y")} — корни уравнения {L(f"t^2-{x+y}t+{x*y}=0")}, то есть {L(x)} и {L(y)}.')
def sp_exp(rng):
    a=rng.choice([2,3]);x=rng.randint(2,6);y=rng.randint(1,x-1)
    return ('Показательные системы',f'Решите систему {L(f"\\begin{{cases}}{a}^x\\cdot{a}^y={a**(x+y)}\\\\x-y={x-y}\\end{{cases}}")}. Найдите {L("x")}',L(x),[L(v) for v in (y,x+y,x-y,x+1,x-1,a**x)],f'Из первого уравнения {L(f"x+y={x+y}")}. Вместе с {L(f"x-y={x-y}")} получаем {L(f"x={x}")}.')
def sp_log(rng):
    a=rng.choice([2,3,5]);m=rng.randint(1,3);n=rng.randint(1,3);
    return ('Логарифмические системы',f'Решите систему {L(f"\\begin{{cases}}\\log_{{{a}}}x={m}\\\\\\log_{{{a}}}y={n}\\end{{cases}}")}. Найдите {L("xy")}',L(a**(m+n)),[L(v) for v in (a**m+a**n,a**(m*n),a*(m+n),(m+n)**a,a**m*a**n+a,a**(m+n)+1)],f'{L(f"x={a}^{m}={a**m}")}, {L(f"y={a}^{n}={a**n}")}. Произведение {L(a**(m+n))}.')
def sp_sq(rng):
    x=rng.randint(1,7);y=rng.randint(1,7)
    if x==y: return None
    return ('Однородные',f'Для системы {L(f"\\begin{{cases}}x-y={x-y}\\\\xy={x*y}\\end{{cases}}")} найдите {L("(x+y)^2")}',L((x+y)**2),[L(v) for v in ((x-y)**2,x*x+y*y,(x+y)**2+x*y,(x+y)**2-1,(x+y)**2+4,x*y*4)],f'{L("(x+y)^2=(x-y)^2+4xy")}= {L(f"{(x-y)**2}+{4*x*y}={(x+y)**2}")}.')
T9=[sp_sym,sp_vieta,sp_exp,sp_log,sp_sq]
# ---------- ТЕМА 10: неравенства
def in_lin(rng):
    a=rng.randint(2,6);x0=rng.randint(-4,8);b=rng.randint(-6,6);c=a*x0+b
    s=rng.choice(['>','<'])
    if s=='>': ans=x0+1;txt='наименьшее целое решение'
    else: ans=x0-1;txt='наибольшее целое решение'
    return ('Линейные неравенства',f'Найдите {txt} неравенства {L(f"{a}x{b:+d}{s}{c}")}',L(ans),[L(v) for v in (x0,x0+1,x0-1,x0+2,x0-2,c//a)],f'{L(f"{a}x{s}{c-b}")}, {L(f"x{s}{x0}")}. {txt.capitalize()}: {L(ans)}.')
def in_quad(rng):
    r1=rng.randint(-5,3);r2=r1+rng.randint(3,8)
    cnt=r2-r1-1;b=-(r1+r2);c=r1*r2
    poly=f'x^2{b:+d}x{c:+d}'.replace('+0x','').replace('x^2+0','x^2') if b!=0 else f'x^2{c:+d}'
    if c==0: poly=f'x^2{b:+d}x'
    return ('Квадратные неравенства',f'Сколько целых решений имеет неравенство {L(poly+"<0")}?',L(cnt),[L(v) for v in (cnt+1,cnt-1,cnt+2,cnt+3,r2-r1+1,max(cnt-2,0))],f'Корни {L(r1)} и {L(r2)}; решение {L(f"{r1}<x<{r2}")}. Целых чисел: {L(cnt)}.')
def in_abs(rng):
    a=rng.randint(2,9)
    return ('Модуль',f'Сколько целых решений имеет неравенство {L(f"|x|<{a}")}?',L(2*a-1),[L(v) for v in (2*a,2*a+1,a,a-1,2*a-2)],f'{L(f"-{a}<x<{a}")}: целые числа от {L(-(a-1))} до {L(a-1)}, их {L(2*a-1)}.')
def in_frac(rng):
    p=rng.randint(-4,2);q=p+rng.randint(3,7)
    cnt=q-p  # (x-p)/(x-q)<=0 -> p<=x<q : q-p integers
    return ('Дробно-рациональные',f'Сколько целых решений имеет неравенство {L(f"\\dfrac{{x{-p:+d}}}{{x{-q:+d}}}\\le0")}?',L(cnt),[L(v) for v in (cnt+1,cnt-1,cnt+2,cnt-2,q-p-1+2)],f'Решение {L(f"{p}\\le x<{q}")} (знаменатель не равен нулю). Целых: {L(cnt)}.')
def in_exp(rng):
    a=rng.choice([2,3]);k=rng.randint(2,5)
    return ('Показательные неравенства',f'Найдите наименьшее целое решение неравенства {L(f"{a}^x>{a**k}")}',L(k+1),[L(v) for v in (k,k-1,k+2,a**k,a*k,a**k+1)],f'Основание больше 1, значит {L(f"x>{k}")}. Наименьшее целое: {L(k+1)}.')
def in_log(rng):
    a=rng.choice([2,3]);k=rng.randint(1,3)
    return ('Логарифмические неравенства',f'Найдите наибольшее целое решение неравенства {L(f"\\log_{{{a}}}x<{k}")}',L(a**k-1),[L(v) for v in (a**k,a**k-2,k,a*k,a**k+1,k-1)],f'{L(f"0<x<{a}^{k}={a**k}")}. Наибольшее целое {L(a**k-1)}.')
T10=[in_lin,in_quad,in_abs,in_frac,in_exp,in_log]
# ---------- ТЕМА 11: системы неравенств
def sn_count(rng):
    a=rng.randint(-6,3);b=a+rng.randint(3,9)
    s1=rng.choice(['>','\\ge']);s2=rng.choice(['<','\\le'])
    lo=a+1 if s1=='>' else a;hi=b-1 if s2=='<' else b
    cnt=hi-lo+1
    return ('Целые решения',f'Сколько целых чисел удовлетворяет системе {L(f"\\begin{{cases}}x{s1}{a}\\\\x{s2}{b}\\end{{cases}}")}?',L(cnt),[L(v) for v in (cnt+1,cnt-1,cnt+2,b-a,b-a+1,cnt-2 if cnt>2 else cnt+3)],f'Решение: от {L(lo)} до {L(hi)} включительно. Целых чисел: {L(cnt)}.')
def sn_sum(rng):
    a=rng.randint(-4,2);b=a+rng.randint(3,6)
    lo=a+1;hi=b
    s=sum(range(lo,hi+1))
    return ('Сумма решений',f'Найдите сумму целых решений системы {L(f"\\begin{{cases}}x>{a}\\\\x\\le{b}\\end{{cases}}")}',L(s),[L(v) for v in (s+lo,s-hi,s+1,s-1,s+hi,hi-lo)],f'Целые решения: {L(lo)}, …, {L(hi)}. Их сумма {L(s)}.')
def sn_lin(rng):
    x1=rng.randint(1,6);x2=x1+rng.randint(3,7)
    a=rng.randint(2,4);b=rng.randint(2,4)
    return ('Линейные системы',f'Найдите наименьшее целое решение системы {L(f"\\begin{{cases}}{a}x>{a*x1}\\\\{b}x<{b*x2}\\end{{cases}}")}',L(x1+1),[L(v) for v in (x1,x1+2,x2,x2-1,x1-1,a*x1)],f'{L(f"x>{x1}")} и {L(f"x<{x2}")}. Наименьшее целое {L(x1+1)}.')
def sn_quad(rng):
    r1=rng.randint(-3,1);r2=r1+rng.randint(3,6);t=rng.randint(r1,r2-1)
    b=-(r1+r2);c=r1*r2
    poly=f'x^2{b:+d}x{c:+d}' if b else f'x^2{c:+d}'
    if c==0: poly=f'x^2{b:+d}x'
    cnt=r2-t-1 if t>=r1 else 0
    cnt=len([k for k in range(r1+1,r2) if k>t])
    return ('Квадратное неравенство в системе',f'Сколько целых решений у системы {L(f"\\begin{{cases}}{poly}<0\\\\x>{t}\\end{{cases}}")}?',L(cnt),[L(v) for v in (cnt+1,cnt-1,cnt+2,r2-r1-1,r2-r1)],f'Из первого: {L(f"{r1}<x<{r2}")}. С условием {L(f"x>{t}")} целые решения: {L(cnt)}.')
T11=[sn_count,sn_sum,sn_lin,sn_quad]
# ---------- ТЕМА 12: прогрессии
def ar_n(rng):
    a1=rng.randint(-10,15);d=rng.randint(-5,7)
    if d==0: return None
    n=rng.randint(5,25)
    return ('Арифметическая прогрессия',f'В арифметической прогрессии {L(f"a_1={a1},\\ d={d}")}. Найдите {L(f"a_{{{n}}}")}',L(a1+(n-1)*d),[L(v) for v in (a1+n*d,a1+(n-2)*d,a1+(n-1)*d+d,a1*n+d,a1+n+d,(a1+(n-1)*d)+1)],f'{L(f"a_n=a_1+(n-1)d=").replace("$","")} {L(f"{a1}+{n-1}\\cdot({d})={a1+(n-1)*d}")}.')
def ar_s(rng):
    a1=rng.randint(-5,10);d=rng.randint(1,6);n=rng.randint(5,20)
    S=(2*a1+(n-1)*d)*n//2
    return ('Арифметическая прогрессия',f'Найдите сумму первых {n} членов арифметической прогрессии, если {L(f"a_1={a1},\\ d={d}")}',L(S),[L(v) for v in (S+n,S-n,S+d,(a1+a1+n*d)*n//2,S*2,S-a1)],f'{L(f"S_n=\\dfrac{{2a_1+(n-1)d}}{{2}}\\cdot n")}= {L(f"\\dfrac{{2\\cdot{a1}+{n-1}\\cdot{d}}}{{2}}\\cdot{n}={S}")}.')
def ar_d(rng):
    a1=rng.randint(-8,12);d=rng.randint(-5,7)
    if d==0: return None
    return ('Арифметическая прогрессия',f'Найдите разность арифметической прогрессии, если {L(f"a_1={a1},\\ a_4={a1+3*d}")}',L(d),[L(v) for v in (d+1,d-1,-d,3*d,a1+d,d+2)],f'{L(f"a_4=a_1+3d")}: {L(f"3d={3*d}")}, {L(f"d={d}")}.')
def ge_n(rng):
    b1=rng.randint(1,6);q=rng.choice([2,3,-2,-3,Fr(1,2)]);n=rng.randint(3,6)
    v=b1*Fr(q)**(n-1)
    if v.denominator!=1 and False: return None
    qs=num(Fr(q))
    return ('Геометрическая прогрессия',f'В геометрической прогрессии {L(f"b_1={b1},\\ q={qs}")}. Найдите {L(f"b_{{{n}}}")}',L(num(v)),[L(num(x)) for x in (b1*Fr(q)**n,b1*Fr(q)*(n-1),b1+(n-1)*Fr(q),-v,b1*Fr(q)**(n-2),v+1)],f'{L(f"b_n=b_1q^{{n-1}}")}: {L(f"{b1}\\cdot({qs})^{{{n-1}}}={num(v)}")}.')
def ge_s(rng):
    b1=rng.randint(1,5);q=rng.choice([2,3]);n=rng.randint(3,6)
    S=b1*(q**n-1)//(q-1)
    return ('Геометрическая прогрессия',f'Найдите сумму первых {n} членов геометрической прогрессии, если {L(f"b_1={b1},\\ q={q}")}',L(S),[L(v) for v in (S+b1,S-b1,b1*q**n,b1*q**(n-1),S+q,S*q)],f'{L(f"S_n=b_1\\dfrac{{q^n-1}}{{q-1}}")}= {L(f"{b1}\\cdot\\dfrac{{{q}^{n}-1}}{{{q-1}}}={S}")}.')
def ge_inf(rng):
    b1=rng.randint(2,12);q=rng.choice([Fr(1,2),Fr(1,3),Fr(1,4),Fr(2,3),Fr(1,5)])
    S=b1/(1-q)
    return ('Бесконечная прогрессия',f'Найдите сумму бесконечно убывающей геометрической прогрессии, если {L(f"b_1={b1},\\ q={num(q)}")}',L(num(S)),[L(num(x)) for x in (b1*(1+q),b1/(1+q),Fr(b1)*q,S+1,S-1,Fr(b1)*(1-q))],f'{L(f"S=\\dfrac{{b_1}}{{1-q}}")}= {L(f"\\dfrac{{{b1}}}{{1-{num(q)}}}={num(S)}")}.')
def ar_find_n(rng):
    a1=rng.randint(1,9);d=rng.randint(1,5);n=rng.randint(6,20);an=a1+(n-1)*d
    return ('Арифметическая прогрессия',f'Какой номер имеет член {L(an)} арифметической прогрессии, если {L(f"a_1={a1},\\ d={d}")}?',L(n),[L(v) for v in (n+1,n-1,n+2,an//d,an-a1,n-2)],f'{L(f"{an}={a1}+(n-1)\\cdot{d}")}, {L(f"n-1={(an-a1)//d}")}, {L(f"n={n}")}.')
T12=[ar_n,ar_s,ar_d,ge_n,ge_s,ge_inf,ar_find_n]

def _pm(v): return f'{v:+d}'
# ======== дополнительные шаблоны уровня B ========
def lg_sum2(rng):
    c=[]
    for x0 in range(2,13):
        for d in range(1,x0):
            for a in (2,3,5):
                for k in range(1,5):
                    if x0*(x0-d)==a**k: c.append((x0,d,a,k))
    x0,d,a,k=rng.choice(c)
    return ('Логарифмические уравнения',f'Решите уравнение {L(f"\\log_{{{a}}}x+\\log_{{{a}}}(x-{d})={k}")}',L(x0),[L(v) for v in (x0-d,x0+1,x0-1,a**k,-(a**k)//x0 if x0 else 1,x0+d)],f'{L(f"x(x-{d})={a}^{k}={a**k}")}, корни {L(x0)} и {L(-(x0-d))}. Второй корень не входит в область определения ({L("x>0")}).') if False else ('Логарифмические уравнения',f'Решите уравнение {L(f"\\log_{{{a}}}x+\\log_{{{a}}}(x-{d})={k}")}',L(x0),[L(v) for v in (x0-d,x0+1,x0-1,a**k,x0+d,-(x0-d))],f'{L(f"x(x-{d})={a}^{k}={a**k}")}, корни {L(x0)} и {L(d-x0)}. Область определения {L(f"x>{d}")}, подходит только {L(x0)}.')
def ex_quad(rng):
    p=rng.randint(0,3);q=rng.randint(p+1,4)
    S=2**p+2**q;P_=2**(p+q)
    return ('Показательные уравнения',f'Найдите сумму корней уравнения {L(f"4^x-{S}\\cdot2^x+{P_}=0")}',L(p+q),[L(v) for v in (S,P_,p*q,p+q+1,p+q-1,2**p+q)],f'Пусть {L("t=2^x")}: {L(f"t^2-{S}t+{P_}=0")}, {L(f"t={2**p}")} или {L(f"t={2**q}")}. Тогда {L(f"x={p}")} и {L(f"x={q}")}, сумма {L(p+q)}.')
T7+=[lg_sum2,ex_quad]
def sy_word(rng):
    x_=rng.randint(2,15);y_=rng.randint(1,x_-1);s=x_+y_;d=x_-y_
    return ('Задачи на системы',f'Сумма двух чисел равна {s}, а их разность равна {d}. Найдите большее число',str(x_),[str(v) for v in (y_,s,d,x_+1,x_-1,s*d)],f'Пусть числа {x_} и {y_}: сумма {s}, разность {d}. Большее число {x_}.') if False else ('Задачи на системы',f'Сумма двух чисел равна {s}, а их разность равна {d}. Найдите большее число',str(x_),[str(v) for v in (y_,s,d,x_+1,x_-1,s*d)],f'Большее число равно {chr(40)}{s}+{d}{chr(41)}:2 = {x_}.')
def sy_price(rng):
    p=rng.randint(2,9);t=rng.randint(2,9);a1,b1=rng.randint(1,4),rng.randint(1,4);a2,b2=rng.randint(1,4),rng.randint(1,4)
    if a1*b2==a2*b1: return None
    return ('Задачи на системы',f'За {a1} ручек и {b1} тетрадей заплатили {a1*p+b1*t} тг, а за {a2} ручек и {b2} тетрадей заплатили {a2*p+b2*t} тг. Сколько стоит одна ручка (тг)?',str(p),[str(v) for v in (t,p+1,p-1 if p>1 else p+2,p+t,t+1,p*2)],f'Составляем систему и решаем: ручка стоит {p} тг, тетрадь {t} тг.')
T8+=[sy_word,sy_price]
def in_frac2(rng):
    r=rng.randint(-3,2);p=r+rng.randint(2,4);q=p+rng.randint(2,4)
    f=lambda c:f'(x{_pm(-c)})'
    ans=q-1
    return ('Дробно-рациональные',f'Найдите наибольшее целое решение неравенства {L(f"\\dfrac{{{f(p)}{f(q)}}}{{x{_pm(-r)}}}<0")}',L(ans),[L(v) for v in (q,p,r-1,p-1,q+1,ans-1)],f'Нули: {L(r)} (знаменатель), {L(p)}, {L(q)}. Решение: {L(f"x<{r}")} или {L(f"{p}<x<{q}")}. Наибольшее целое: {L(ans)}.')
def in_quad2(rng):
    a=rng.choice([2,3]);r1=rng.randint(-4,2);r2=r1+rng.randint(2,6)
    B=-a*(r1+r2);Cc=a*r1*r2
    if not B or not Cc: return None
    cnt=r2-r1-1
    return ('Квадратные неравенства',f'Сколько целых решений имеет неравенство {L(f"{a}x^2{_pm(B)}x{_pm(Cc)}<0")}?',L(cnt),[L(v) for v in (cnt+1,cnt-1,cnt+2,r2-r1,cnt+3)],f'Корни {L(r1)} и {L(r2)}, решение {L(f"{r1}<x<{r2}")}: {L(cnt)} целых.')
T10+=[in_frac2,in_quad2]
def ar_2(rng):
    a1=rng.randint(-5,10);d=rng.randint(2,6);i=rng.randint(2,4);j=rng.randint(6,9);k=rng.randint(10,15)
    ai=a1+(i-1)*d;aj=a1+(j-1)*d
    return ('Арифметическая прогрессия',f'В арифметической прогрессии {L(f"a_{{{i}}}={ai}")}, {L(f"a_{{{j}}}={aj}")}. Найдите {L(f"a_{{{k}}}")}',L(a1+(k-1)*d),[L(v) for v in (a1+k*d,a1+(k-2)*d,ai+aj,aj+(k-j)*d+d,a1+(k-1)*d+1,a1*k)],f'{L(f"d=\\dfrac{{{aj}-({ai})}}{{{j}-{i}}}={d}")}, затем {L(f"a_{{{k}}}=a_{{{j}}}+{k-j}d={a1+(k-1)*d}")}.')
def ge_2(rng):
    b1=rng.randint(1,4);q=rng.choice([2,3]);n=rng.randint(4,6)
    b2=b1*q;bn=b1*q**(n-1)
    m=n-1
    return ('Геометрическая прогрессия',f'В геометрической прогрессии {L(f"b_2={b2}")}, {L(f"b_{{{n}}}={bn}")}, {L("q>0")}. Найдите {L("q")}',L(q),[L(v) for v in (q+1,q-1,q*2,b1,b2//q if False else q+2,q**2)],f'{L(f"b_{{{n}}}=b_2q^{{{n-2}}}")}: {L(f"q^{{{n-2}}}={q**(n-2)}")}, {L(f"q={q}")}.')
T12+=[ar_2,ge_2]
