// Банк диагностики 10 класса. Источник тем: Тематика 10 класса (ЕМН): «Алгебра и начала анализа», «Геометрия» — по общепринятому курсу; текст типовой программы 10–11 кл. не сверен
import type { DiagData } from '../../shared/diagnostic';

export const DIAG10: DiagData = {
 "version": 1,
 "grade": 10,
 "keyTopics": [
  "pow",
  "trig",
  "log",
  "der",
  "func"
 ],
 "title": "Диагностика знаний, 10 класс",
 "durationMin": 29,
 "source": "Тематика 10 класса (ЕМН): «Алгебра и начала анализа», «Геометрия» — по общепринятому курсу; текст типовой программы 10–11 кл. не сверен",
 "errorTypes": {
  "calc": {
   "name": "Вычислительная ошибка",
   "kind": "careless",
   "desc": "Метод верный, но сбой в арифметике. Лечится привычкой проверять себя."
  },
  "read": {
   "name": "Не то прочитал",
   "kind": "careless",
   "desc": "Ответил на другой вопрос или пропустил слово в условии."
  },
  "order": {
   "name": "Порядок действий",
   "kind": "careless",
   "desc": "Действия выполнены не в том порядке (скобки, умножение, степень)."
  },
  "place": {
   "name": "Разряды и запятая",
   "kind": "careless",
   "desc": "Цифры верные, но не на своих местах: ноль потерян, запятая сдвинута."
  },
  "rule": {
   "name": "Не то правило",
   "kind": "gap",
   "desc": "Применён «похожий» приём. Закрывается разбором одного правила и 10 примерами."
  },
  "concept": {
   "name": "Пробел в понятии",
   "kind": "gap",
   "desc": "Не до конца понятно, что означает термин или действие. Нужно объяснение, а не тренировка."
  },
  "space": {
   "name": "Пространственное мышление",
   "kind": "gap",
   "desc": "Трудно представить фигуру или схему в голове. Помогает бумага, ножницы, рисунок."
  }
 },
 "topics": {
  "pow": {
   "name": "Корни и степени",
   "tip": "Переводить корень в степень: ⁿ√aᵐ = a^(m/n). Свойства степеней применять по одному шагу с записью каждого преобразования."
  },
  "trig": {
   "name": "Тригонометрия",
   "tip": "Выучить таблицу значений для 30°, 45°, 60°, основное тождество и формулы двойного угла. Решения уравнений искать на единичной окружности: два угла с одинаковым значением."
  },
  "log": {
   "name": "Показательные и логарифмические выражения",
   "tip": "Связка: logₐb = c ⇔ aᶜ = b. Разность логарифмов — логарифм частного. Всегда проверять область определения: аргумент больше нуля."
  },
  "der": {
   "name": "Производная",
   "tip": "Таблица производных + правила (сумма, произведение, сложная функция). Для экстремумов: найти f′, приравнять к нулю, определить знак слева и справа."
  },
  "func": {
   "name": "Функции и их свойства",
   "tip": "Область определения: знаменатель ≠ 0, под корнем ≥ 0, под логарифмом > 0. Показательная функция всегда положительна."
  },
  "geo": {
   "name": "Стереометрия",
   "tip": "Рисовать чертёж и выделять нужный прямоугольный треугольник. Диагональ параллелепипеда: d² = a² + b² + c². Не путать апофему и высоту пирамиды."
  },
  "comb": {
   "name": "Комбинаторика и вероятность",
   "tip": "Различать, важен ли порядок: C(n,k) — порядок не важен. Вероятность = благоприятные : все равновозможные."
  }
 },
 "confidenceLevels": [
  "sure",
  "doubt",
  "guess"
 ],
 "difficultyWeights": {
  "1": 1.0,
  "2": 1.5,
  "3": 2.0
 },
 "questions": [
  {
   "id": 1,
   "topic": "pow",
   "programCodes": "алгебра 10: корни n-й степени",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "calc",
   "question": "Вычислите: ∛27 + √16",
   "figure": null,
   "choices": [
    {
     "text": "43",
     "error": "rule",
     "why": "Сложил числа под корнями: 27 + 16"
    },
    {
     "text": "7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "11",
     "error": "calc",
     "why": "Неверно извлёк корень: ∛27 = 9, √16 = 2"
    },
    {
     "text": "5",
     "error": "calc",
     "why": "Перепутал степени корней: √27 и ∛16 по-другому"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "pow",
   "programCodes": "алгебра 10: степень с рациональным показателем",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Вычислите: 8^(2/3)",
   "figure": null,
   "choices": [
    {
     "text": "16",
     "error": "rule",
     "why": "Возвёл 8 в степень 2, не извлекая корень"
    },
    {
     "text": "2",
     "error": "rule",
     "why": "Учёл только знаменатель дроби: ∛8"
    },
    {
     "text": "16/3",
     "error": "concept",
     "why": "Умножил 8 на показатель 2/3"
    },
    {
     "text": "4",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 3,
   "topic": "pow",
   "programCodes": "алгебра 10: свойства степеней",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Упростите (a > 0): (a^(1/2))⁴ · a⁻¹",
   "figure": null,
   "choices": [
    {
     "text": "a",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "a³",
     "error": "rule",
     "why": "Сложил показатели с неверным знаком"
    },
    {
     "text": "a^(1/2)",
     "error": "rule",
     "why": "Не возвёл степень в степень: (1/2) · 4"
    },
    {
     "text": "a^(−1)",
     "error": "rule",
     "why": "Взял только один множитель"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "trig",
   "programCodes": "алгебра 10: соотношения между функциями",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "logic",
   "question": "Известно, что tg α = 3/4 и угол α лежит в первой четверти. Найдите sin α.",
   "figure": null,
   "choices": [
    {
     "text": "4/5",
     "error": "read",
     "why": "Нашёл cos α вместо sin α"
    },
    {
     "text": "5/3",
     "error": "rule",
     "why": "Перевернул отношение катета и гипотенузы"
    },
    {
     "text": "3/5",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3/7",
     "error": "rule",
     "why": "Сложил катеты 3 + 4 вместо гипотенузы"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "trig",
   "programCodes": "алгебра 10: формулы двойного угла",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "calc",
   "question": "Найдите cos 2α, если sin α = 0,6.",
   "figure": null,
   "choices": [
    {
     "text": "0,72",
     "error": "rule",
     "why": "Нашёл 2 sin² α, но не вычел из единицы"
    },
    {
     "text": "0,28",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "0,64",
     "error": "rule",
     "why": "Нашёл cos² α вместо cos 2α"
    },
    {
     "text": "−0,28",
     "error": "calc",
     "why": "Перепутал знак: 2 sin² α − 1"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "trig",
   "programCodes": "алгебра 10: тригонометрические уравнения",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "concept",
   "question": "Решите уравнение на промежутке [0; π]: sin x = 1/2",
   "figure": null,
   "choices": [
    {
     "text": "π/6",
     "error": "concept",
     "why": "Нашёл только один корень"
    },
    {
     "text": "π/6 и 7π/6",
     "error": "rule",
     "why": "Взял второй корень из третьей четверти"
    },
    {
     "text": "π/3 и 2π/3",
     "error": "calc",
     "why": "Перепутал значения sin для 30° и 60°"
    },
    {
     "text": "π/6 и 5π/6",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 7,
   "topic": "trig",
   "programCodes": "алгебра 10: тригонометрические уравнения",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "concept",
   "question": "Решите уравнение на промежутке [0; 2π]: cos x = −1/2",
   "figure": null,
   "choices": [
    {
     "text": "2π/3 и 4π/3",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "π/3 и 5π/3",
     "error": "rule",
     "why": "Решил уравнение cos x = 1/2"
    },
    {
     "text": "2π/3",
     "error": "concept",
     "why": "Нашёл только один корень"
    },
    {
     "text": "π/3 и 2π/3",
     "error": "rule",
     "why": "Взял корни из первой и второй четвертей"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "log",
   "programCodes": "алгебра 10: логарифмы",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "concept",
   "question": "Вычислите: log₂ 32",
   "figure": null,
   "choices": [
    {
     "text": "16",
     "error": "rule",
     "why": "Разделил 32 на основание 2"
    },
    {
     "text": "30",
     "error": "rule",
     "why": "Вычел основание из числа"
    },
    {
     "text": "5",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "2",
     "error": "concept",
     "why": "Назвал основание логарифма"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "log",
   "programCodes": "алгебра 10: свойства логарифмов",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Вычислите: log₂ 12 − log₂ 3",
   "figure": null,
   "choices": [
    {
     "text": "4",
     "error": "rule",
     "why": "Разделил числа и забыл про логарифм"
    },
    {
     "text": "2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "log₂ 9",
     "error": "rule",
     "why": "Вычел числа под логарифмом вместо деления"
    },
    {
     "text": "1",
     "error": "calc",
     "why": "Ошибка в вычислении log₂ 4"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "log",
   "programCodes": "алгебра 10: показательные уравнения",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Решите уравнение: 2ˣ = 1/8",
   "figure": null,
   "choices": [
    {
     "text": "x = 3",
     "error": "rule",
     "why": "Не учёл отрицательный показатель"
    },
    {
     "text": "x = −1/3",
     "error": "rule",
     "why": "Перепутал показатель и основание"
    },
    {
     "text": "x = 1/8",
     "error": "read",
     "why": "Принял правую часть за ответ"
    },
    {
     "text": "x = −3",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 11,
   "topic": "log",
   "programCodes": "алгебра 10: логарифмические уравнения",
   "difficulty": 3,
   "expectedSec": 80,
   "skill": "calc",
   "question": "Решите уравнение: log₂(x − 1) = 3",
   "figure": null,
   "choices": [
    {
     "text": "x = 9",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x = 7",
     "error": "rule",
     "why": "Вычел 1 из 2³ вместо прибавления"
    },
    {
     "text": "x = 8",
     "error": "rule",
     "why": "Не прибавил 1 после возведения в степень"
    },
    {
     "text": "x = 5",
     "error": "rule",
     "why": "Умножил 2 на 3 вместо возведения в степень"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "der",
   "programCodes": "алгебра 10: производная",
   "difficulty": 1,
   "expectedSec": 55,
   "skill": "calc",
   "question": "Найдите производную функции f(x) = x³ − 2x.",
   "figure": null,
   "choices": [
    {
     "text": "3x² − 2x",
     "error": "rule",
     "why": "Не продифференцировал второе слагаемое"
    },
    {
     "text": "x² − 2",
     "error": "rule",
     "why": "Забыл множитель-показатель 3"
    },
    {
     "text": "3x² − 2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3x³ − 2",
     "error": "rule",
     "why": "Не уменьшил показатель степени"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "der",
   "programCodes": "алгебра 10: производная сложной функции",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "calc",
   "question": "Найдите значение производной функции f(x) = (2x + 1)³ в точке x = 0.",
   "figure": null,
   "choices": [
    {
     "text": "3",
     "error": "rule",
     "why": "Забыл умножить на производную внутренней функции"
    },
    {
     "text": "6",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "1",
     "error": "read",
     "why": "Нашёл значение функции, а не производной"
    },
    {
     "text": "12",
     "error": "calc",
     "why": "Умножил на 2 дважды"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "der",
   "programCodes": "алгебра 10: касательная",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Составьте уравнение касательной к графику функции f(x) = x² в точке x₀ = 2.",
   "figure": null,
   "choices": [
    {
     "text": "y = 4x",
     "error": "rule",
     "why": "Забыл вычесть x₀ в формуле касательной"
    },
    {
     "text": "y = 2x",
     "error": "rule",
     "why": "Взял неверное значение производной"
    },
    {
     "text": "y = 4x + 4",
     "error": "calc",
     "why": "Ошибка в знаке свободного члена"
    },
    {
     "text": "y = 4x − 4",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 15,
   "topic": "der",
   "programCodes": "алгебра 10: экстремумы",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Найдите точку минимума функции f(x) = x³ − 3x.",
   "figure": null,
   "choices": [
    {
     "text": "x = 1",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x = −1",
     "error": "concept",
     "why": "Назвал точку максимума"
    },
    {
     "text": "x = 0",
     "error": "rule",
     "why": "Взял точку, где функция равна нулю"
    },
    {
     "text": "x = −2",
     "error": "read",
     "why": "Назвал минимальное значение вместо точки"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "func",
   "programCodes": "алгебра 10: область определения",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "concept",
   "question": "Найдите область определения функции y = log₂(x − 3) + √(7 − x).",
   "figure": null,
   "choices": [
    {
     "text": "3 ≤ x ≤ 7",
     "error": "concept",
     "why": "Включил точку x = 3, где логарифм не определён"
    },
    {
     "text": "x > 3",
     "error": "concept",
     "why": "Учёл только логарифм"
    },
    {
     "text": "3 < x ≤ 7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x ≤ 7",
     "error": "concept",
     "why": "Учёл только корень"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "func",
   "programCodes": "алгебра 10: показательная функция",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Найдите множество значений функции y = 2ˣ.",
   "figure": null,
   "choices": [
    {
     "text": "y ≥ 0",
     "error": "concept",
     "why": "Решил, что значение 0 достигается"
    },
    {
     "text": "y > 0",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "любые числа",
     "error": "concept",
     "why": "Перепутал с линейной функцией"
    },
    {
     "text": "y > 1",
     "error": "rule",
     "why": "Решил, что значения не меньше основания"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "geo",
   "programCodes": "геометрия 10: призма",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "concept",
   "question": "Сколько рёбер у четырёхугольной призмы?",
   "figure": null,
   "choices": [
    {
     "text": "8",
     "error": "concept",
     "why": "Посчитал число вершин одного основания и ещё одного"
    },
    {
     "text": "6",
     "error": "concept",
     "why": "Назвал число граней"
    },
    {
     "text": "16",
     "error": "concept",
     "why": "Прибавил боковые рёбра дважды"
    },
    {
     "text": "12",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 19,
   "topic": "geo",
   "programCodes": "геометрия 10: диагональ параллелепипеда",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "visual",
   "question": "Измерения прямоугольного параллелепипеда равны 5, 4 и 3 см. Найдите его диагональ.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 302.8 230.4\" width=\"302.8\" height=\"230.4\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"302.8\" height=\"230.4\" rx=\"14\" fill=\"#ffffff\"/><rect x=\"50\" y=\"108.4\" width=\"120\" height=\"72\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.2\"/><polygon points=\"50,108.4 102.80000000000001,70.0 222.8,70.0 170,108.4\" fill=\"#f4f7fd\" stroke=\"#1d2433\" stroke-width=\"2.2\"/><polygon points=\"170,108.4 222.8,70.0 222.8,142.0 170,180.4\" fill=\"#d9e3f8\" stroke=\"#1d2433\" stroke-width=\"2.2\"/><text x=\"110.0\" y=\"204.4\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">5 см</text><text x=\"40.0\" y=\"149.4\" font-size=\"15\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">3 см</text><text x=\"204.4\" y=\"79.2\" font-size=\"15\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"700\">4 см</text></svg>",
   "choices": [
    {
     "text": "5√2 см",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "12 см",
     "error": "rule",
     "why": "Сложил три измерения"
    },
    {
     "text": "50 см",
     "error": "calc",
     "why": "Не извлёк корень из суммы квадратов"
    },
    {
     "text": "√41 см",
     "error": "rule",
     "why": "Учёл только два измерения"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "geo",
   "programCodes": "геометрия 10: площадь поверхности",
   "difficulty": 1,
   "expectedSec": 55,
   "skill": "concept",
   "question": "Найдите площадь полной поверхности куба с ребром 3.",
   "figure": null,
   "choices": [
    {
     "text": "27",
     "error": "concept",
     "why": "Нашёл объём вместо площади"
    },
    {
     "text": "36",
     "error": "rule",
     "why": "Учёл четыре грани вместо шести"
    },
    {
     "text": "54",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "18",
     "error": "rule",
     "why": "Учёл две грани"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "geo",
   "programCodes": "геометрия 10: правильная пирамида",
   "difficulty": 3,
   "expectedSec": 110,
   "skill": "logic",
   "question": "В правильной четырёхугольной пирамиде сторона основания 6, высота 4. Найдите площадь боковой поверхности.",
   "figure": null,
   "choices": [
    {
     "text": "48",
     "error": "rule",
     "why": "Использовал высоту вместо апофемы"
    },
    {
     "text": "60",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "120",
     "error": "rule",
     "why": "Забыл множитель 1/2 в формуле"
    },
    {
     "text": "96",
     "error": "read",
     "why": "Нашёл площадь полной поверхности"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "comb",
   "programCodes": "алгебра 10: сочетания",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Сколькими способами можно выбрать 3 человека из 6 (порядок не важен)?",
   "figure": null,
   "choices": [
    {
     "text": "120",
     "error": "rule",
     "why": "Считал размещения: порядок учтён как важный"
    },
    {
     "text": "18",
     "error": "rule",
     "why": "Умножил 6 · 3"
    },
    {
     "text": "36",
     "error": "rule",
     "why": "Возвёл 6 в квадрат"
    },
    {
     "text": "20",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 23,
   "topic": "comb",
   "programCodes": "алгебра 10: вероятность",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Монету бросают 3 раза. Какова вероятность, что герб выпадет ровно 2 раза?",
   "figure": null,
   "choices": [
    {
     "text": "3/8",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "1/4",
     "error": "rule",
     "why": "Не учёл, что места выпадения герба могут быть разными"
    },
    {
     "text": "1/8",
     "error": "rule",
     "why": "Учёл только одну последовательность исходов"
    },
    {
     "text": "1/2",
     "error": "concept",
     "why": "Решил, что события равновероятны без подсчёта"
    }
   ],
   "correctIndex": 0
  }
 ]
};
