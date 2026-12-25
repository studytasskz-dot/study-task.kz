from fw import *
import math
def pr(v): return f'({v})' if v<0 else str(v)
# ---------- ТЕМА 13: анализ и моделирование
def an_der(rng):
    a=rng.randint(1,5);b=rng.randint(-6,6);c=rng.randint(-5,5);x0=rng.randint(-3,4)
    f=f'{a}x^2{b:+d}x{c:+d}'
    ans=2*a*x0+b
    return ('Производная',f'Найдите значение производной функции {L(f"f(x)={f}")} в точке {L(f"x_0={x0}")}',L(ans),[L(v) for v in (a*x0*x0+b*x0+c,2*a*x0,ans+a,ans-b+c,ans+1,ans-1,2*a*x0-b)],f'{L(f"f\'(x)={2*a}x{b:+d}")}. При {L(f"x_0={x0}")} получаем {L(ans)}.')
def an_der3(rng):
    a=rng.randint(1,4);n=rng.choice([3,4]);x0=rng.randint(-2,3)
    ans=a*n*x0**(n-1)
    return ('Производная',f'Найдите {L(f"f\'({x0})")}, если {L(f"f(x)={a}x^{n}")}',L(ans),[L(v) for v in (a*x0**n,a*n*x0**n,n*x0**(n-1),ans+a,ans-n,-ans)],f'{L(f"f\'(x)={a*n}x^{n-1}")}, {L(f"f\'({x0})={ans}")}.')
def an_ext(rng):
    p=rng.randint(-6,8);q=rng.randint(-9,9)  # x^2 - 2p x + q  -> min at x=p
    # coefficient form
    b=-2*p;c=q
    mn=c-p*p
    return ('Экстремум',f'Найдите наименьшее значение функции {L(f"y=x^2{b:+d}x{c:+d}")}',L(mn),[L(v) for v in (c,p,mn+1,mn-1,p*p-c,-mn,c+p*p)],f'Вершина параболы при {L(f"x={p}")}: {L(f"y={pr(p)}^2{b:+d}\\cdot{pr(p)}{c:+d}={mn}")}.')
def an_extx(rng):
    p=rng.randint(-6,8);q=rng.randint(-9,9)
    b=-2*p
    return ('Экстремум',f'При каком {L("x")} функция {L(f"y=x^2{b:+d}x{q:+d}")} принимает наименьшее значение?',L(p),[L(v) for v in (-p,2*p,p+1,p-1,q,b)],f'{L(f"y\'=2x{b:+d}=0")}, откуда {L(f"x={p}")}.')
def an_int(rng):
    a=rng.randint(1,4);n=rng.randint(1,3)
    lo=0;hi=rng.randint(1,3)
    # int_0^hi a(n+1) x^n dx = a hi^(n+1)
    return ('Интеграл',f'Вычислите {L(f"\\int_0^{{{hi}}}{a*(n+1)}x{'^{'+str(n)+'}' if n>1 else ''}\\,dx")}',L(a*hi**(n+1)),[L(v) for v in (a*(n+1)*hi**n,a*hi**n,a*(n+1)*hi**(n+1),a*hi**(n+1)+1,a*hi**(n+1)-1,hi**(n+1))],f'Первообразная {L(f"{a}x^{n+1}")}. Подстановка {L(f"{a}\\cdot{hi}^{n+1}={a*hi**(n+1)}")}.')
def an_tan(rng):
    a=rng.randint(1,4);b=rng.randint(-5,5);x0=rng.randint(-2,3)
    return ('Касательная',f'Найдите угловой коэффициент касательной к графику {L(f"y={a}x^2{b:+d}x")} в точке с абсциссой {L(f"x_0={x0}")}',L(2*a*x0+b),[L(v) for v in (a*x0*x0+b*x0,2*a*x0,2*a*x0+b+1,2*a*x0-b,a*x0+b,2*a*x0+b-1)],f'{L("k=f\'(x_0)=2ax_0+b")}= {L(f"2\\cdot{a}\\cdot{x0}{b:+d}={2*a*x0+b}")}.')
def md_percent(rng):
    p=rng.choice([10,20,25,30,40,50]);base=rng.choice([40,80,120,200,300,400,500,600,800])
    up=rng.choice([True,False]);new=base*(100+p)//100 if up else base*(100-p)//100
    return ('Проценты',f'Цену товара {base} тг {"повысили" if up else "снизили"} на {p}%. Какой стала цена (тг)?',str(new),[str(v) for v in (base*(100+p)//100 if not up else base*(100-p)//100,base+p,base-p,new+p,new-p,base*p//100)],f'{base}·{(100+p) if up else (100-p)}/100 = {new}.')
def md_move(rng):
    v=rng.choice([40,45,50,60,72,80]);t=rng.choice([2,3,4,5])
    s=v*t
    return ('Движение',f'Автомобиль едет со скоростью {v} км/ч. Сколько километров он проедет за {t} ч?',str(s),[str(x) for x in (s+v,s-v,v+t,s+t,s*2,v*t//2)],f'S = v·t = {v}·{t} = {s} км.')
def md_work(rng):
    a=rng.choice([3,4,6,10,12]);b=rng.choice([x for x in (3,4,6,12,15) if x!=a])
    t=Fr(a*b,a+b)
    ts=num(t)
    return ('Работа',f'Первая бригада выполнит работу за {a} дней, вторая за {b} дней. За сколько дней они выполнят её вместе?',L(ts) if t.denominator!=1 else str(t.numerator),[L(num(x)) if x.denominator!=1 else str(x.numerator) for x in (Fr(a+b,2),Fr(a+b),Fr(a*b),Fr(a*b,a+b)+1,Fr(a+b,a*b),Fr(abs(a-b)))],f'За день они сделают {L(f"\\dfrac1{{{a}}}+\\dfrac1{{{b}}}=\\dfrac{{{a+b}}}{{{a*b}}}")} работы, значит вся работа за {L(ts)} дней.')
def md_mix(rng):
    m=rng.choice([200,300,400,500,600]);p=rng.choice([10,20,25,30,40,50])
    sub=m*p//100
    return ('Растворы',f'В {m} г раствора содержится {p}% соли. Сколько граммов соли в растворе?',str(sub),[str(x) for x in (m-sub,sub*2,m*p,sub+p,m//p,sub+10)],f'{m}·{p}/100 = {sub} г.')
def md_prof(rng):
    c=rng.choice([5,10,12,15,20,25]);n=rng.choice([40,50,60,80,100]);
    return None
T13=[an_der,an_der3,an_ext,an_extx,an_int,an_tan,md_percent,md_move,md_work,md_mix]
# ---------- ТЕМА 14: планиметрия
def pl_adj(rng):
    a=rng.randint(20,160)
    return ('Смежные углы',f'Один из смежных углов равен {a}°. Найдите второй (в градусах)',str(180-a),[str(v) for v in (a,90-a if a<90 else a-90,360-a,180+a,a+10,180-a+10)],f'Сумма смежных углов 180°: 180° − {a}° = {180-a}°.')
def pl_tri(rng):
    a=rng.randint(30,100);b=rng.randint(20,150-a)
    c=180-a-b
    return ('Углы треугольника',f'Два угла треугольника равны {a}° и {b}°. Найдите третий угол (в градусах)',str(c),[str(v) for v in (a+b,180-a,180-b,c+10,c-10,360-a-b)],f'180° − {a}° − {b}° = {c}°.')
def pl_iso(rng):
    t=rng.choice([20,30,40,50,80,100,110,120]);
    base=(180-t)//2
    return ('Равнобедренный треугольник',f'Угол при вершине равнобедренного треугольника равен {t}°. Найдите угол при основании (в градусах)',str(base),[str(v) for v in (180-t,t,base+10,base-10,90-t,2*base+10)],f'(180° − {t}°) : 2 = {base}°.')
def pl_par(rng):
    a=rng.randint(30,85)
    return ('Параллелограмм',f'В параллелограмме один угол равен {a}°. Найдите соседний угол (в градусах)',str(180-a),[str(v) for v in (a,360-a,90+a,180-a+10,90-a,a*2)],f'Соседние углы параллелограмма в сумме 180°: {180-a}°.')
def pl_ins(rng):
    c=rng.choice([40,50,60,80,100,120,140,160])
    return ('Окружность',f'Центральный угол окружности равен {c}°. Найдите вписанный угол, опирающийся на ту же дугу (в градусах)',str(c//2),[str(v) for v in (c,c*2,180-c,c//2+10,c//2-10,360-c)],f'Вписанный угол вдвое меньше центрального: {c//2}°.')
def pl_poly(rng):
    n=rng.choice([5,6,8,10,12])
    s=(n-2)*180
    return ('Многоугольники',f'Найдите сумму внутренних углов выпуклого {n}-угольника (в градусах)',str(s),[str(v) for v in (n*180,(n-1)*180,(n-3)*180,s+180,360,(n-2)*90)],f'(n − 2)·180° = {n-2}·180° = {s}°.')
def pl_reg(rng):
    n=rng.choice([3,4,5,6,8,9,10,12])
    a=(n-2)*180//n
    if (n-2)*180%n: return None
    return ('Правильные многоугольники',f'Найдите внутренний угол правильного {n}-угольника (в градусах)',str(a),[str(v) for v in (360//n,a+10,a-10,180-a+a//2,(n-2)*90,a+20)],f'((n − 2)·180°)/n = {a}°.')
def pl_trap(rng):
    a=rng.randint(40,85)
    return ('Трапеция',f'В трапеции угол при основании равен {a}°. Найдите угол при другом основании той же боковой стороны (в градусах)',str(180-a),[str(v) for v in (a,360-a,90+a,90-a,180-a+10,a*2)],f'Углы при боковой стороне в сумме 180°: {180-a}°.')
def pl_ext(rng):
    a=rng.randint(20,70);b=rng.randint(20,70)
    return ('Внешний угол',f'Два угла треугольника равны {a}° и {b}°. Найдите внешний угол при третьей вершине (в градусах)',str(a+b),[str(v) for v in (180-a-b,a+b+10,a+b-10,180-a,180-b,360-a-b)],f'Внешний угол равен сумме двух несмежных внутренних: {a}° + {b}° = {a+b}°.')
T14=[pl_adj,pl_tri,pl_iso,pl_par,pl_ins,pl_poly,pl_reg,pl_trap,pl_ext]
# ---------- ТЕМА 15: метрические соотношения, векторы
TRI=[(3,4,5),(5,12,13),(8,15,17),(7,24,25),(6,8,10),(9,12,15),(20,21,29),(12,16,20),(15,20,25)]
def mt_pyth(rng):
    a,b,c=rng.choice(TRI)
    if rng.random()<.5: return ('Теорема Пифагора',f'Катеты прямоугольного треугольника равны {a} и {b}. Найдите гипотенузу',str(c),[str(v) for v in (a+b,c+1,c-1,c+2,abs(a-b),a*b//2)],f'√({a}² + {b}²) = √{a*a+b*b} = {c}.')
    return ('Теорема Пифагора',f'Гипотенуза прямоугольного треугольника равна {c}, один из катетов {a}. Найдите второй катет',str(b),[str(v) for v in (c-a,b+1,b-1,c+a,b+2,a*b//2)],f'√({c}² − {a}²) = √{b*b} = {b}.')
def mt_area_tri(rng):
    a=rng.choice([4,6,8,10,12,14]);h=rng.randint(3,12)
    return ('Площадь треугольника',f'Основание треугольника {a}, высота {h}. Найдите площадь',str(a*h//2),[str(v) for v in (a*h,a+h,a*h//2+h,a*h//2-a,a*h*2,(a+h)//2)],f'S = ½·{a}·{h} = {a*h//2}.')
def mt_trap(rng):
    a=rng.randint(2,8);b=a+rng.choice([2,4,6]);h=rng.randint(3,10)
    return ('Площадь трапеции',f'Основания трапеции {a} и {b}, высота {h}. Найдите площадь',str((a+b)*h//2),[str(v) for v in ((a+b)*h,a*b*h//2 if True else 0,(a+b)*h//2+h,(b-a)*h//2,a*h+b*h//2,(a+b)//2+h)],f'S = ({a}+{b})/2·{h} = {(a+b)*h//2}.')
def mt_rhomb(rng):
    d1=rng.choice([4,6,8,10,12]);d2=rng.choice([6,8,10,14,16])
    return ('Площадь ромба',f'Диагонали ромба равны {d1} и {d2}. Найдите его площадь',str(d1*d2//2),[str(v) for v in (d1*d2,d1+d2,d1*d2//4,(d1+d2)*2,d1*d2//2+d1,d1*d2//2-d2)],f'S = ½·{d1}·{d2} = {d1*d2//2}.')
def mt_circle(rng):
    r=rng.randint(2,12)
    if rng.random()<.5: return ('Окружность и круг',f'Найдите площадь круга радиуса {r}',L(f'{r*r}\\pi'),[L(f'{v}\\pi') for v in (2*r,r*r+1,r*r*2,r*r-1,4*r,r*r+r)],f'{L(f"\\pi r^2={r*r}\\pi")}.')
    return ('Окружность и круг',f'Найдите длину окружности радиуса {r}',L(f'{2*r}\\pi'),[L(f'{v}\\pi') for v in (r,r*r,4*r,2*r+1,2*r-1,r+2)],f'{L(f"2\\pi r={2*r}\\pi")}.')
def mt_cos(rng):
    a,b,ang,c2=rng.choice([(3,5,120,49),(5,8,60,49),(2,3,60,7),(3,8,60,49),(7,8,60,57)]) if False else rng.choice([(3,5,120,7),(5,8,60,7),(7,8,120,13),(5,3,120,7),(8,15,60,13)]) 
    return None
def mt_cos2(rng):
    a,b,ang,c=rng.choice([(3,5,120,7),(5,8,60,7),(7,8,60,None),(8,5,60,7),(3,8,120,None)])
    if c is None: return None
    return ('Теорема косинусов',f'Две стороны треугольника равны {a} и {b}, угол между ними {ang}°. Найдите третью сторону',str(c),[str(v) for v in (c+1,c-1,a+b,abs(a-b),c+2,a*b)],f'c² = {a}² + {b}² {"+" if ang==120 else "−"} {a*b} = {c*c}, c = {c}.')
def mt_sin(rng):
    a=rng.choice([2,3,4,5,6,8,10]);ang=rng.choice([30,150])
    return ('Теорема синусов',f'В треугольнике сторона {a} лежит против угла {ang}°. Найдите радиус описанной окружности',str(a),[str(v) for v in (2*a,a+1,a//2 if a%2==0 else a+2,a-1 if a>1 else 3,a*2+1,a*3)],f'a / sin {ang}° = 2R, а sin {ang}° = ½. Значит 2R = 2a, R = {a}.')
def mt_sim(rng):
    k=rng.choice([2,3,4,5]);s=rng.choice([2,3,4,5,6,9])
    return ('Подобие',f'Треугольники подобны с коэффициентом {k}. Площадь меньшего {s}. Найдите площадь большего',str(s*k*k),[str(v) for v in (s*k,s*k*k+s,s*k*k-s,s*k**3,s+k,s*2*k)],f'Площади относятся как k²: {s}·{k}² = {s*k*k}.')
def mt_vec(rng):
    a,b,c=rng.choice(TRI)
    return ('Векторы на плоскости',f'Найдите длину вектора {L(f"\\vec a({a};\\ {b})")}',str(c),[str(v) for v in (a+b,c+1,c-1,abs(a-b),a*b,c+2)],f'{L(f"|\\vec a|=\\sqrt{{{a}^2+{b}^2}}=\\sqrt{{{a*a+b*b}}}={c}")}.')
def mt_dot(rng):
    x1,y1,x2,y2=[rng.randint(-5,6) for _ in range(4)]
    d=x1*x2+y1*y2
    return ('Скалярное произведение',f'Найдите скалярное произведение векторов {L(f"\\vec a({x1};\\ {y1})")} и {L(f"\\vec b({x2};\\ {y2})")}',str(d),[str(v) for v in (x1*y2+x2*y1,x1+x2+y1+y2,d+1,d-1,x1*x2-y1*y2,-d)],f'{L(f"x_1x_2+y_1y_2={x1*x2}{y1*y2:+d}={d}")}.')
def mt_perp(rng):
    x1=rng.randint(1,6);y1=rng.randint(1,6);x2=rng.randint(1,6)
    # y2 = -x1 x2 / y1 must be integer: pick y1 | x1*x2
    if (x1*x2)%y1: return None
    m=-x1*x2//y1
    return ('Перпендикулярность',f'При каком {L("m")} векторы {L(f"\\vec a({x1};\\ {y1})")} и {L(f"\\vec b({x2};\\ m)")} перпендикулярны?',str(m),[str(v) for v in (-m,m+1,m-1,x1*x2,x2-x1,m+2)],f'{L(f"{x1}\\cdot{x2}+{y1}m=0")}, {L(f"m={m}")}.')
T15=[mt_pyth,mt_area_tri,mt_trap,mt_rhomb,mt_circle,mt_cos2,mt_sin,mt_sim,mt_vec,mt_dot,mt_perp]
# ---------- ТЕМА 16: фигуры в пространстве
def sp_box(rng):
    a,b,c,d=rng.choice([(1,2,2,3),(2,3,6,7),(2,6,9,11),(4,4,7,9),(1,4,8,9),(2,10,11,15),(3,4,12,13),(6,6,7,11),(2,5,14,15),(10,11,2,15)])
    return ('Диагональ параллелепипеда',f'Рёбра прямоугольного параллелепипеда равны {a}, {b} и {c}. Найдите его диагональ',str(d),[str(v) for v in (a+b+c,d+1,d-1,int(math.sqrt(a*a+b*b)) if sq(a*a+b*b) else d+2,d+3,a*b*c)],f'd² = {a}² + {b}² + {c}² = {a*a+b*b+c*c}, d = {d}.')
def sp_cube(rng):
    a=rng.randint(2,9)
    return ('Диагональ куба',f'Найдите диагональ куба с ребром {a}',L(f'{a}\\sqrt3'),[L(f'{a}\\sqrt2'),L(f'{2*a}'),L(f'{3*a}'),L(f'{a}\\sqrt5'),L(f'{a*a}'),L(f'{a+1}\\sqrt3')],f'Диагональ куба {L(f"d=a\\sqrt3={a}\\sqrt3")}.')
def sp_euler(rng):
    V=rng.randint(5,12);E=rng.randint(V+3,2*V+2);F=2-V+E
    if F<4: return None
    return ('Формула Эйлера',f'У выпуклого многогранника {V} вершин и {E} рёбер. Сколько у него граней?',str(F),[str(v) for v in (F+1,F-1,E-V,V+E,F+2,E+V-1)],f'V − E + F = 2, значит F = 2 − {V} + {E} = {F}.')
def sp_edges(rng):
    n=rng.randint(3,9);typ=rng.choice(['призмы','пирамиды'])
    e=3*n if typ=='призмы' else 2*n
    return ('Элементы многогранников',f'Сколько рёбер у {n}-угольной {typ}?',str(e),[str(v) for v in (e+n,e-n,2*n+n+1,n*n,e+1,e-1)],f'У {typ} с {n}-угольным основанием {e} рёбер.')
def sp_cone(rng):
    r,h,l=rng.choice([(3,4,5),(5,12,13),(6,8,10),(8,15,17),(9,12,15),(12,16,20),(7,24,25)])
    which=rng.choice(['l','r','h'])
    if which=='l': return ('Конус',f'Радиус основания конуса {r}, высота {h}. Найдите образующую',str(l),[str(v) for v in (r+h,l+1,l-1,l+2,abs(h-r),r*h//2)],f'l² = r² + h² = {r*r+h*h}, l = {l}.')
    if which=='r': return ('Конус',f'Высота конуса {h}, образующая {l}. Найдите радиус основания',str(r),[str(v) for v in (l-h,r+1,r-1,l+h,r+2,h-r)],f'r² = l² − h² = {r*r}, r = {r}.')
    return ('Конус',f'Радиус основания конуса {r}, образующая {l}. Найдите высоту',str(h),[str(v) for v in (l-r,h+1,h-1,l+r,h+2,l*r//2)],f'h² = l² − r² = {h*h}, h = {h}.')
def sp_sphere(rng):
    R,d,r=rng.choice([(5,3,4),(13,5,12),(10,6,8),(17,8,15),(25,7,24),(5,4,3),(13,12,5),(10,8,6)])
    return ('Сечение шара',f'Радиус шара {R}. Плоскость проходит на расстоянии {d} от центра. Найдите радиус сечения',str(r),[str(v) for v in (R-d,r+1,r-1,R+d,r+2,d*r//2)],f'r² = R² − d² = {R*R-d*d}, r = {r}.')
def sp_cyl(rng):
    r=rng.randint(2,8);h=rng.randint(2,10)
    return ('Цилиндр',f'Радиус основания цилиндра {r}, высота {h}. Найдите площадь осевого сечения',str(2*r*h),[str(v) for v in (r*h,2*r*h+h,4*r*h,r*r*h,2*r+h,r*h*3)],f'Осевое сечение — прямоугольник {2*r}×{h}: {2*r*h}.')
def sp_pyr(rng):
    a,h,ap=rng.choice([(6,4,5),(8,3,5),(10,12,13),(16,6,10),(24,5,13),(14,24,25),(16,15,17),(12,8,10)])
    return ('Правильная пирамида',f'В правильной четырёхугольной пирамиде сторона основания {a}, высота {h}. Найдите апофему',str(ap),[str(v) for v in (h+a//2,ap+1,ap-1,a+h,ap+2,h*a//2)],f'Апофема² = {h}² + ({a//2})² = {ap*ap}, апофема {ap}.')
T16=[sp_box,sp_cube,sp_euler,sp_edges,sp_cone,sp_sphere,sp_cyl,sp_pyr]
# ---------- ТЕМА 17: объёмы и поверхности
def vo_cube(rng):
    a=rng.randint(2,9)
    if rng.random()<.5: return ('Куб',f'Ребро куба {a}. Найдите его объём',str(a**3),[str(v) for v in (a*a,6*a*a,3*a,a**3+a,a**3-a,4*a*a)],f'V = a³ = {a**3}.')
    return ('Куб',f'Ребро куба {a}. Найдите площадь его поверхности',str(6*a*a),[str(v) for v in (a**3,a*a,4*a*a,6*a,6*a*a+a,12*a)],f'S = 6a² = {6*a*a}.')
def vo_box(rng):
    a,b,c=rng.randint(2,8),rng.randint(2,8),rng.randint(2,8)
    if rng.random()<.5: return ('Параллелепипед',f'Измерения прямоугольного параллелепипеда {a}, {b}, {c}. Найдите объём',str(a*b*c),[str(v) for v in (a+b+c,2*(a*b+b*c+a*c),a*b*c+a,a*b*c-b,a*b+b*c,a*b*c*2)],f'V = abc = {a*b*c}.')
    s=2*(a*b+b*c+a*c)
    return ('Параллелепипед',f'Измерения прямоугольного параллелепипеда {a}, {b}, {c}. Найдите площадь поверхности',str(s),[str(v) for v in (a*b*c,a*b+b*c+a*c,s+a,s-b,4*(a+b+c),s*2)],f'S = 2(ab + bc + ac) = {s}.')
def vo_prism(rng):
    a,b=rng.choice([(3,4),(6,8),(5,12),(6,10),(4,6)]);h=rng.randint(3,12)
    return ('Призма',f'Основание прямой призмы — прямоугольный треугольник с катетами {a} и {b}, высота призмы {h}. Найдите объём',str(a*b*h//2),[str(v) for v in (a*b*h,a*b//2+h,a*b*h//3,(a+b)*h,a*b*h//2+a,a*b*h//4)],f'V = Sосн·h = ½·{a}·{b}·{h} = {a*b*h//2}.')
def vo_pyr(rng):
    a=rng.choice([3,6,9,12]);h=rng.choice([2,3,4,5,6])
    v=a*a*h//3
    return ('Пирамида',f'Основание пирамиды — квадрат со стороной {a}, высота {h}. Найдите объём',str(v),[str(x) for x in (a*a*h,a*a*h//2,a*a*h+a,v+a,v-h,a*h//3)],f'V = ⅓·{a*a}·{h} = {v}.')
def vo_cyl(rng):
    r=rng.randint(1,6);h=rng.randint(2,9)
    if rng.random()<.5: return ('Цилиндр',f'Радиус основания цилиндра {r}, высота {h}. Найдите объём',L(f'{r*r*h}\\pi'),[L(f'{x}\\pi') for x in (r*h,2*r*h,r*r*h+r,r*r+h,r*r*h*2,(r*r*h)//3+1)],f'{L(f"V=\\pi r^2h={r*r*h}\\pi")}.')
    return ('Цилиндр',f'Радиус основания цилиндра {r}, высота {h}. Найдите площадь боковой поверхности',L(f'{2*r*h}\\pi'),[L(f'{x}\\pi') for x in (r*h,r*r*h,4*r*h,2*r*h+r,2*r*h+2*r*r,2*r+h)],f'{L(f"S=2\\pi rh={2*r*h}\\pi")}.')
def vo_cone(rng):
    r,h,l=rng.choice([(3,4,5),(6,8,10),(5,12,13),(9,12,15)])
    return ('Конус',f'Радиус основания конуса {r}, высота {h}. Найдите объём',L(f'{r*r*h//3}\\pi') if (r*r*h)%3==0 else L(f'\\frac{{{r*r*h}}}{{3}}\\pi'),[L(f'{x}\\pi') for x in (r*r*h,r*r*h//2,r*h,l*r,r*r*h//3+r,r*r*h//3+1)],f'{L(f"V=\\tfrac13\\pi r^2h=\\tfrac13\\pi\\cdot{r*r}\\cdot{h}={r*r*h//3}\\pi")}.') if (r*r*h)%3==0 else None
def vo_ball(rng):
    R=rng.choice([1,2,3,4,5,6])
    if rng.random()<.5:
        v=Fr(4*R**3,3);ans=L(num(v)+'\\pi')
        return ('Шар',f'Радиус шара {R}. Найдите объём',ans,[L(num(x)+'\\pi') for x in (Fr(R**3,3),Fr(4*R*R),Fr(4*R**3),Fr(2*R**3,3),Fr(4*R**3,3)+1,Fr(R**3))],f'{L(f"V=\\tfrac43\\pi R^3=\\tfrac43\\pi\\cdot{R**3}")}.')
    return ('Шар',f'Радиус шара {R}. Найдите площадь поверхности',L(f'{4*R*R}\\pi'),[L(f'{x}\\pi') for x in (R*R,2*R*R,4*R**3,4*R,R**3,4*R*R+R)],f'{L(f"S=4\\pi R^2={4*R*R}\\pi")}.')
def vo_scale(rng):
    k=rng.choice([2,3,4]);
    return ('Подобие тел',f'Ребро куба увеличили в {k} раз. Во сколько раз увеличился его объём?',str(k**3),[str(v) for v in (k,k*k,6*k,k**3+k,2*k,k**3-1)],f'Объём растёт как куб: {k}³ = {k**3}.')
def vo_h(rng):
    S=rng.choice([6,9,12,15,18,24]);h=rng.randint(2,9);V=S*h
    return ('Пирамида',f'Объём пирамиды {V}, площадь основания {S*3//3*1} ' if False else f'Объём пирамиды {S*h}, площадь основания {S*3}. Найдите высоту',str(h),[str(v) for v in (h+1,h-1 if h>1 else 10,S,3*h,h+3,h*2)],f'V = ⅓·S·h: {S*h} = ⅓·{S*3}·h, откуда h = {h}.')
T17=[vo_cube,vo_box,vo_prism,vo_pyr,vo_cyl,vo_cone,vo_ball,vo_scale,vo_h]
# ---------- ТЕМА 18: векторы в пространстве
def v3_len(rng):
    a,b,c,d=rng.choice([(1,2,2,3),(2,3,6,7),(2,6,9,11),(4,4,7,9),(1,4,8,9),(2,10,11,15),(3,4,12,13),(6,6,7,11),(2,5,14,15)])
    sg=[rng.choice([1,-1]) for _ in range(3)]
    return ('Длина вектора',f'Найдите длину вектора {L(f"\\vec a({sg[0]*a};\\ {sg[1]*b};\\ {sg[2]*c})")}',str(d),[str(v) for v in (a+b+c,d+1,d-1,d+2,a*b*c%20+1,abs(a+b-c)+1)],f'{L(f"|\\vec a|=\\sqrt{{{a*a}+{b*b}+{c*c}}}=\\sqrt{{{d*d}}}={d}")}.')
def v3_dot(rng):
    a=[rng.randint(-4,5) for _ in range(3)];b=[rng.randint(-4,5) for _ in range(3)]
    d=sum(x*y for x,y in zip(a,b))
    f=lambda v:'('+';\\ '.join(map(str,v))+')'
    return ('Скалярное произведение',f'Найдите скалярное произведение векторов {L("\\vec a"+f(a))} и {L("\\vec b"+f(b))}',str(d),[str(v) for v in (d+1,d-1,-d,sum(a)+sum(b),a[0]*b[0]+a[1]*b[1],d+2)],f'{L(f"{pr(a[0])}\\cdot{pr(b[0])}+{pr(a[1])}\\cdot{pr(b[1])}+{pr(a[2])}\\cdot{pr(b[2])}={d}")}.')
def v3_dist(rng):
    d0,x,y,z=rng.choice([(3,(2,2,1),None,None),(7,(2,3,6),None,None),(5,(3,4,0),None,None),(9,(1,4,8),None,None),(6,(2,4,4),None,None),(11,(2,6,9),None,None),(13,(3,4,12),None,None)])[:4] if False else (None,None,None,None)
    d,(x,y,z)=rng.choice([(3,(2,2,1)),(7,(2,3,6)),(5,(3,4,0)),(9,(1,4,8)),(6,(2,4,4)),(11,(2,6,9)),(13,(3,4,12)),(9,(4,4,7))])
    A=[rng.randint(-3,4) for _ in range(3)];B=[A[0]+x,A[1]+y,A[2]+z]
    f=lambda v:'('+';'.join(map(str,v))+')'
    return ('Расстояние',f'Найдите расстояние между точками {L("A"+f(A))} и {L("B"+f(B))}',str(d),[str(v) for v in (x+y+z,d+1,d-1,d+2,d*d,max(x,y,z))],f'Вектор AB = ({x}; {y}; {z}), длина {d}.')
def v3_mid(rng):
    A=[rng.randrange(-8,9,2) for _ in range(3)];B=[rng.randrange(-8,9,2) for _ in range(3)]
    M=[(a+b)//2 for a,b in zip(A,B)]
    f=lambda v:'('+';\\ '.join(map(str,v))+')'
    wr=[[M[0]+1,M[1],M[2]],[M[0],M[1]-1,M[2]],[A[0]+B[0],A[1]+B[1],A[2]+B[2]],[B[0]-A[0],B[1]-A[1],B[2]-A[2]],[M[0],M[1],M[2]+1],[-M[0],M[1],M[2]]]
    return ('Середина отрезка',f'Найдите середину отрезка {L("AB")}, где {L("A"+f(A))}, {L("B"+f(B))}',L(f(M)),[L(f(w)) for w in wr],f'Полусуммы координат: {L(f(M))}.')
def v3_perp(rng):
    a=[rng.randint(1,4),rng.randint(1,4),rng.randint(1,4)];b0=rng.randint(1,4);c0=rng.randint(1,4)
    # a·b = 0: a0*b0 + a1*m + a2*c0 =0 -> m = -(a0 b0 + a2 c0)/a1
    t=a[0]*b0+a[2]*c0
    if t%a[1]: return None
    m=-t//a[1]
    return ('Перпендикулярность',f'При каком {L("m")} векторы {L(f"\\vec a({a[0]};\\ {a[1]};\\ {a[2]})")} и {L(f"\\vec b({b0};\\ m;\\ {c0})")} перпендикулярны?',str(m),[str(v) for v in (-m,m+1,m-1,t,m+2,a[1])],f'{L(f"{a[0]}\\cdot{b0}+{a[1]}m+{a[2]}\\cdot{c0}=0")}, {L(f"m={m}")}.')
def v3_col(rng):
    k=rng.choice([2,3,-2,-1]);a=[rng.randint(1,4) for _ in range(3)]
    b=[k*x for x in a]
    return ('Коллинеарность',f'При каком {L("m")} векторы {L(f"\\vec a({a[0]};\\ {a[1]};\\ {a[2]})")} и {L(f"\\vec b({b[0]};\\ m;\\ {b[2]})")} коллинеарны?',str(b[1]),[str(v) for v in (a[1],b[1]+1,b[1]-1,-b[1],a[1]+k,b[1]+2)],f'Отношения координат равны {L(k)}: {L(f"m={a[1]}\\cdot({k})={b[1]}")}.')
def v3_cos(rng):
    # a=(x,y,0), b=(x,0,... )  простые углы
    return None
def v3_sym(rng):
    P=[rng.randint(-6,7) for _ in range(3)]
    kind=rng.choice(['начала координат','плоскости $xy$','плоскости $yz$','плоскости $xz$'])
    R={'начала координат':[-P[0],-P[1],-P[2]],'плоскости $xy$':[P[0],P[1],-P[2]],'плоскости $yz$':[-P[0],P[1],P[2]],'плоскости $xz$':[P[0],-P[1],P[2]]}[kind]
    f=lambda v:'('+';\\ '.join(map(str,v))+')'
    wr=[[-P[0],P[1],-P[2]],[P[0],-P[1],-P[2]],[-P[0],-P[1],P[2]],P,[-P[0],-P[1],-P[2]],[P[0],P[1],-P[2]],[-P[0],P[1],P[2]],[P[0],-P[1],P[2]]]
    return ('Симметрия',f'Найдите точку, симметричную точке {L("P"+f(P))} относительно {kind}',L(f(R)),[L(f(w)) for w in wr],f'Меняется знак у нужных координат: {L(f(R))}.')
def v3_sum(rng):
    a=[rng.randint(-5,6) for _ in range(3)];b=[rng.randint(-5,6) for _ in range(3)];k=rng.choice([2,3])
    r=[k*x+y for x,y in zip(a,b)];f=lambda v:'('+';\\ '.join(map(str,v))+')'
    wr=[[x+y for x,y in zip(a,b)],[k*x-y for x,y in zip(a,b)],[x+k*y for x,y in zip(a,b)],[r[0]+1,r[1],r[2]],[r[0],r[1]-1,r[2]],[r[0],r[1],r[2]+1]]
    return ('Действия с векторами',f'Даны {L("\\vec a"+f(a))} и {L("\\vec b"+f(b))}. Найдите {L(f"{k}\\vec a+\\vec b")}',L(f(r)),[L(f(w)) for w in wr],f'Умножаем {L("\\vec a")} на {k} и складываем по координатам: {L(f(r))}.')
T18=[v3_len,v3_dot,v3_dist,v3_mid,v3_perp,v3_col,v3_sym,v3_sum]

# ======== дополнительные шаблоны уровня B ========
def md_meet(rng):
    v1=rng.choice([40,50,60,70,80]);v2=rng.choice([30,40,50,60,70]);t=rng.randint(2,5);D=(v1+v2)*t
    return ('Движение',f'Из двух городов навстречу друг другу одновременно выехали два автомобиля со скоростями {v1} км/ч и {v2} км/ч. Расстояние между городами {D} км. Через сколько часов они встретятся?',str(t),[str(x) for x in (t+1,t-1 if t>1 else t+2,D//v1,D//v2,(v1+v2)//10,D//(v1*2) if D%(v1*2)==0 else t+3)],f'Скорость сближения {v1}+{v2}={v1+v2} км/ч. Время {D}:{v1+v2}={t} ч.')
def md_twice(rng):
    p=rng.choice([10,20,25,30,50]);q=rng.choice([10,20,25,40]);B=rng.choice([200,400,500,800,1000])
    new=B*(100+p)*(100-q)//10000 if (B*(100+p)*(100-q))%10000==0 else None
    if new is None: return None
    return ('Проценты',f'Цену товара {B} тг сначала повысили на {p}%, а затем новую цену снизили на {q}%. Какой стала цена (тг)?',str(new),[str(x) for x in (B+B*(p-q)//100,B,new+10,new-10,B*(100+p)//100,B*(100-q)//100)],f'{B}·{(100+p)}/100·{(100-q)}/100 = {new}.')
def md_mix2(rng):
    m=rng.choice([100,200,300,400]);p=rng.choice([20,30,40,50]);q=rng.choice([10,20,25]);
    if q>=p: return None
    w=m*p/q-m
    if w!=int(w): return None
    w=int(w)
    return ('Растворы',f'Сколько граммов воды нужно добавить к {m} г {p}%-го раствора соли, чтобы получить {q}%-й раствор?',str(w),[str(x) for x in (w+m//10,w-m//10,m*p//100,m-w if m>w else w+50,w*2,m*(p-q)//100)],f'Соли {m}·{p}/100 = {m*p//100} г. Общая масса {m*p//100}:{q}·100 = {m*p//q} г, воды добавить {m*p//q}−{m} = {w} г.')
def an_max(rng):
    p=rng.randint(-5,8);q=rng.randint(-8,9)
    b=2*p;c=q
    mx=c+p*p
    return ('Экстремум',f'Найдите наибольшее значение функции {L(f"y=-x^2{b:+d}x{c:+d}")}',L(mx),[L(v) for v in (c,p,mx+1,mx-1,-mx,c-p*p)],f'Вершина при {L(f"x={p}")}: {L(f"y=-{pr(p)}^2{b:+d}\\cdot{pr(p)}{c:+d}={mx}")}.') if p else None
T13+=[md_meet,md_twice,md_mix2,an_max]
def mt_sector(rng):
    r=rng.randint(2,9);a=rng.choice([60,90,120,180,40,72,45]);
    num_=r*r*a
    if num_%360 and a not in (45,):
        pass
    from fractions import Fraction as Fr
    s=Fr(r*r*a,360)
    sstr=num(s)
    return ('Сектор',f'Найдите площадь сектора круга радиуса {r} с центральным углом {a}°',L(f'{sstr}\\pi'),[L(f'{num(x)}\\pi') for x in (Fr(r*r*a,180),Fr(r*r,2),Fr(r*a,360),Fr(r*r*a,360)+1,Fr(r*r*a,90),Fr(2*r*a,360))],f'{L(f"S=\\dfrac{{\\pi r^2\\alpha}}{{360^\\circ}}={sstr}\\pi")}.')
def mt_inr(rng):
    a,b,c=rng.choice([(3,4,5),(5,12,13),(6,8,10),(8,15,17),(9,12,15)])
    return ('Вписанная окружность',f'Катеты прямоугольного треугольника равны {a} и {b}, гипотенуза {c}. Найдите радиус вписанной окружности',str((a+b-c)//2),[str(x) for x in ((a+b-c)//2+1,c//2,(a+b+c)//2,a*b//(a+b),(a+b-c),(a+b-c)//2+2)],f'Для прямоугольного треугольника r=(a+b−c)/2=({a}+{b}−{c})/2={(a+b-c)//2}.')
def mt_circum(rng):
    a,b,c=rng.choice([(3,4,5),(5,12,13),(6,8,10),(8,15,17),(9,12,15),(7,24,25)])
    from fractions import Fraction as Fr
    ans=Fr(c,2)
    return ('Описанная окружность',f'Катеты прямоугольного треугольника {a} и {b}. Найдите радиус описанной окружности',L(num(ans)) if ans.denominator!=1 else str(ans.numerator),[L(num(Fr(x,2))) if x%2 else str(x//2) for x in (c+1,c-1,c+2,a+b,a*b//1 if (a*b)%2==0 else a*b+1,2*c)],f'Гипотенуза — диаметр описанной окружности: R={c}/2.')
def mt_sin2(rng):
    a=rng.choice([4,6,8,10,12]);b=rng.choice([5,6,7,10,14]);g=rng.choice([30,150])
    from fractions import Fraction as Fr
    s=Fr(a*b,4)
    return ('Площадь треугольника',f'Две стороны треугольника равны {a} и {b}, угол между ними {g}°. Найдите площадь',L(num(s)) if s.denominator!=1 else str(s.numerator),[L(num(x)) if x.denominator!=1 else str(x.numerator) for x in (Fr(a*b,2),Fr(a*b),Fr(a*b,4)+1,Fr(a*b,8),Fr(a*b,4)-1,Fr(a+b,2))],f'S = ½·{a}·{b}·sin {g}° = {a*b}/4.')
T15+=[mt_sector,mt_inr,mt_circum,mt_sin2]
