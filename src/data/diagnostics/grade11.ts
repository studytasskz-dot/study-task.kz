// Банк диагностики 11 класса. Источник тем: Тематика 11 класса (ЕМН): «Алгебра и начала анализа», «Геометрия» — по общепринятому курсу; текст типовой программы 10–11 кл. не сверен
import type { DiagData } from '../../shared/diagnostic';

export const DIAG11: DiagData = {
 "version": 1,
 "grade": 11,
 "keyTopics": [
  "der",
  "int",
  "log",
  "trig"
 ],
 "title": "Диагностика знаний, 11 класс",
 "durationMin": 32,
 "source": "Тематика 11 класса (ЕМН): «Алгебра и начала анализа», «Геометрия» — по общепринятому курсу; текст типовой программы 10–11 кл. не сверен",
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
  "der": {
   "name": "Производная и её применение",
   "tip": "Таблица производных, правила произведения и сложной функции. Для наибольшего значения на отрезке сравнить значения в критических точках и на концах отрезка."
  },
  "int": {
   "name": "Первообразная и интеграл",
   "tip": "Интеграл — обратное действие к производной: проверять ответ дифференцированием. Формула Ньютона–Лейбница: F(b) − F(a). Не забывать «+C» у неопределённого интеграла."
  },
  "log": {
   "name": "Показательные и логарифмические уравнения и неравенства",
   "tip": "Замена t = aˣ сводит показательное уравнение к квадратному, но надо вернуться к x. Если основание меньше 1, знак неравенства меняется. Проверять область определения."
  },
  "trig": {
   "name": "Тригонометрия",
   "tip": "Выучить формулы двойного угла и вспомогательного аргумента. Для tg x = a решение x = arctg a + πk (период π, а не 2π)."
  },
  "geo": {
   "name": "Стереометрия: тела вращения и шар",
   "tip": "Выписать формулы объёмов: цилиндр πr²h, конус ⅓πr²h, шар 4/3πR³. Образующую конуса искать по теореме Пифагора из радиуса и высоты."
  },
  "comb": {
   "name": "Комбинаторика и вероятность",
   "tip": "Биномиальные коэффициенты — это числа сочетаний C(n,k). «Хотя бы один» считать через противоположное событие."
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
   "topic": "der",
   "programCodes": "алгебра 11: производная",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Найдите значение производной функции f(x) = ln x + x² в точке x = 1.",
   "figure": null,
   "choices": [
    {
     "text": "1",
     "error": "read",
     "why": "Нашёл значение функции, а не производной"
    },
    {
     "text": "3",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "2",
     "error": "rule",
     "why": "Продифференцировал только x²"
    },
    {
     "text": "0",
     "error": "calc",
     "why": "Использовал производную ln x равную 0"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "der",
   "programCodes": "алгебра 11: производная произведения",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "calc",
   "question": "Найдите значение производной функции f(x) = x · sin x в точке x = π.",
   "figure": null,
   "choices": [
    {
     "text": "0",
     "error": "read",
     "why": "Нашёл значение функции в точке"
    },
    {
     "text": "π",
     "error": "calc",
     "why": "Потерял знак у cos π"
    },
    {
     "text": "−1",
     "error": "rule",
     "why": "Продифференцировал только второй множитель"
    },
    {
     "text": "−π",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 3,
   "topic": "der",
   "programCodes": "алгебра 11: монотонность функции",
   "difficulty": 2,
   "expectedSec": 90,
   "skill": "concept",
   "question": "Укажите промежутки возрастания функции f(x) = x³ − 3x².",
   "figure": null,
   "choices": [
    {
     "text": "(−∞; 0) и (2; +∞)",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "(0; 2)",
     "error": "rule",
     "why": "Назвал промежуток убывания"
    },
    {
     "text": "(−∞; 2)",
     "error": "concept",
     "why": "Учёл только один из корней производной"
    },
    {
     "text": "(2; +∞)",
     "error": "concept",
     "why": "Пропустил промежуток слева от нуля"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "der",
   "programCodes": "алгебра 11: наибольшее значение функции на отрезке",
   "difficulty": 3,
   "expectedSec": 110,
   "skill": "logic",
   "question": "Найдите наибольшее значение функции f(x) = x³ − 3x на отрезке [0; 2].",
   "figure": null,
   "choices": [
    {
     "text": "−2",
     "error": "concept",
     "why": "Назвал значение в критической точке и не проверил концы отрезка"
    },
    {
     "text": "0",
     "error": "read",
     "why": "Назвал значение на левом конце отрезка"
    },
    {
     "text": "2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "4",
     "error": "calc",
     "why": "Ошибка при вычислении f(2)"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "int",
   "programCodes": "алгебра 11: первообразная",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "concept",
   "question": "Найдите все первообразные функции f(x) = 2x.",
   "figure": null,
   "choices": [
    {
     "text": "2 + C",
     "error": "rule",
     "why": "Продифференцировал вместо интегрирования"
    },
    {
     "text": "x² + C",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x²/2 + C",
     "error": "rule",
     "why": "Применил формулу для xⁿ без множителя 2"
    },
    {
     "text": "2x² + C",
     "error": "rule",
     "why": "Умножил показатель вместо деления"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "int",
   "programCodes": "алгебра 11: определённый интеграл и площадь",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "visual",
   "question": "Найдите площадь закрашенной фигуры, ограниченной графиком y = x², осью Ox и прямой x = 3.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 250\" width=\"330\" height=\"250\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"330\" height=\"250\" rx=\"14\" fill=\"#ffffff\"/><polygon points=\"50.0,210.0 53.5,209.9 57.0,209.8 60.5,209.5 64.0,209.1 67.5,208.6 71.0,208.0 74.5,207.3 78.0,206.5 81.5,205.5 85.0,204.5 88.5,203.3 92.0,202.1 95.5,200.7 99.0,199.2 102.5,197.6 106.0,195.9 109.5,194.1 113.0,192.2 116.5,190.1 120.0,188.0 123.5,185.7 127.0,183.4 130.5,180.9 134.0,178.3 137.5,175.6 141.0,172.8 144.5,169.9 148.0,166.9 151.5,163.7 155.0,160.5 158.5,157.1 162.0,153.7 165.5,150.1 169.0,146.4 172.5,142.6 176.0,138.7 179.5,134.7 183.0,130.6 186.5,126.3 190.0,122.0 193.5,117.5 197.0,113.0 200.5,108.3 204.0,103.5 207.5,98.6 211.0,93.6 214.5,88.5 218.0,83.3 221.5,77.9 225.0,72.5 228.5,66.9 232.0,61.3 235.5,55.5 239.0,49.6 242.5,43.6 246.0,37.5 249.5,31.3 253.0,25.0 256.5,18.5 260.0,12.0 260,210 50,210\" fill=\"#2f6fde\" fill-opacity=\".25\"/><line x1=\"40\" y1=\"210\" x2=\"300\" y2=\"210\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"50\" y1=\"220\" x2=\"50\" y2=\"20\" stroke=\"#1d2433\" stroke-width=\"2\"/><polyline points=\"50.0,210.0 53.5,209.9 57.0,209.8 60.5,209.5 64.0,209.1 67.5,208.6 71.0,208.0 74.5,207.3 78.0,206.5 81.5,205.5 85.0,204.5 88.5,203.3 92.0,202.1 95.5,200.7 99.0,199.2 102.5,197.6 106.0,195.9 109.5,194.1 113.0,192.2 116.5,190.1 120.0,188.0 123.5,185.7 127.0,183.4 130.5,180.9 134.0,178.3 137.5,175.6 141.0,172.8 144.5,169.9 148.0,166.9 151.5,163.7 155.0,160.5 158.5,157.1 162.0,153.7 165.5,150.1 169.0,146.4 172.5,142.6 176.0,138.7 179.5,134.7 183.0,130.6 186.5,126.3 190.0,122.0 193.5,117.5 197.0,113.0 200.5,108.3 204.0,103.5 207.5,98.6 211.0,93.6 214.5,88.5 218.0,83.3 221.5,77.9 225.0,72.5 228.5,66.9 232.0,61.3 235.5,55.5 239.0,49.6 242.5,43.6 246.0,37.5 249.5,31.3 253.0,25.0 256.5,18.5 260.0,12.0\" fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"3\"/><text x=\"50.0\" y=\"230.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">0</text><text x=\"120.0\" y=\"230.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"190.0\" y=\"230.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"260.0\" y=\"230.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"296.0\" y=\"228.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">x</text><text x=\"62.0\" y=\"24.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">y</text><text x=\"127.0\" y=\"89.0\" font-size=\"15\" text-anchor=\"start\" fill=\"#2f6fde\" font-weight=\"700\">y = x²</text></svg>",
   "choices": [
    {
     "text": "27",
     "error": "rule",
     "why": "Не разделил на 3 при интегрировании x²"
    },
    {
     "text": "3",
     "error": "calc",
     "why": "Взял значение функции y(3)/3"
    },
    {
     "text": "6",
     "error": "rule",
     "why": "Подставил производную 2x вместо первообразной"
    },
    {
     "text": "9",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 7,
   "topic": "int",
   "programCodes": "алгебра 11: формула Ньютона–Лейбница",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "calc",
   "question": "Вычислите: ∫₀^π sin x dx",
   "figure": null,
   "choices": [
    {
     "text": "2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "−2",
     "error": "rule",
     "why": "Взял первообразную cos x вместо −cos x"
    },
    {
     "text": "0",
     "error": "rule",
     "why": "Подставил в первообразную только значения на границах с ошибкой"
    },
    {
     "text": "1",
     "error": "calc",
     "why": "Ошибка при вычислении cos π"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "int",
   "programCodes": "алгебра 11: площадь между графиками",
   "difficulty": 3,
   "expectedSec": 120,
   "skill": "logic",
   "question": "Найдите площадь фигуры, ограниченной графиками y = x и y = x² (на промежутке между точками их пересечения).",
   "figure": null,
   "choices": [
    {
     "text": "1/2",
     "error": "rule",
     "why": "Нашёл площадь только под прямой"
    },
    {
     "text": "1/3",
     "error": "rule",
     "why": "Нашёл площадь только под параболой"
    },
    {
     "text": "1/6",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "5/6",
     "error": "rule",
     "why": "Сложил площади вместо вычитания"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "log",
   "programCodes": "алгебра 11: логарифмические неравенства",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "concept",
   "question": "Решите неравенство: log₃ x ≥ 2",
   "figure": null,
   "choices": [
    {
     "text": "x ≥ 6",
     "error": "rule",
     "why": "Умножил 3 на 2 вместо возведения в степень"
    },
    {
     "text": "x ≥ 9",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "0 < x ≤ 9",
     "error": "rule",
     "why": "Изменил знак неравенства при основании 3 > 1"
    },
    {
     "text": "x ≥ 2",
     "error": "read",
     "why": "Принял правую часть за ответ"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "log",
   "programCodes": "алгебра 11: показательные уравнения",
   "difficulty": 2,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Решите уравнение: 4ˣ − 5 · 2ˣ + 4 = 0",
   "figure": null,
   "choices": [
    {
     "text": "x = 1 и x = 4",
     "error": "rule",
     "why": "Нашёл t = 2ˣ и не вернулся к x"
    },
    {
     "text": "x = 0",
     "error": "concept",
     "why": "Потерял второй корень"
    },
    {
     "text": "x = 2",
     "error": "concept",
     "why": "Потерял первый корень"
    },
    {
     "text": "x = 0 и x = 2",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 11,
   "topic": "log",
   "programCodes": "алгебра 11: логарифмы",
   "difficulty": 2,
   "expectedSec": 65,
   "skill": "calc",
   "question": "Вычислите: ln e³ + lg 100",
   "figure": null,
   "choices": [
    {
     "text": "5",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "6",
     "error": "rule",
     "why": "Умножил значения 3 и 2 вместо сложения"
    },
    {
     "text": "1",
     "error": "rule",
     "why": "Вычел значения 3 и 2 вместо сложения"
    },
    {
     "text": "300",
     "error": "rule",
     "why": "Принял логарифм за произведение"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "log",
   "programCodes": "алгебра 11: показательные неравенства",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "concept",
   "question": "Решите неравенство: (1/2)ˣ > 4",
   "figure": null,
   "choices": [
    {
     "text": "x > −2",
     "error": "rule",
     "why": "Не изменил знак неравенства при основании меньше 1"
    },
    {
     "text": "x > 2",
     "error": "rule",
     "why": "Ошибка в знаке показателя и в знаке неравенства"
    },
    {
     "text": "x < −2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x < 2",
     "error": "rule",
     "why": "Ошибка в знаке показателя"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "trig",
   "programCodes": "алгебра 11: тригонометрические уравнения",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Решите уравнение: tg x = 1",
   "figure": null,
   "choices": [
    {
     "text": "x = π/4 + 2πk",
     "error": "rule",
     "why": "Взял период 2π вместо π"
    },
    {
     "text": "x = π/4 + πk",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x = ±π/4 + 2πk",
     "error": "rule",
     "why": "Применил формулу для косинуса"
    },
    {
     "text": "x = π/2 + πk",
     "error": "concept",
     "why": "Перепутал значения tg для углов 45° и 90°"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "trig",
   "programCodes": "алгебра 11: формулы двойного угла",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "calc",
   "question": "Найдите sin 2x, если sin x = 0,8 и cos x = 0,6.",
   "figure": null,
   "choices": [
    {
     "text": "1,6",
     "error": "rule",
     "why": "Удвоил только синус"
    },
    {
     "text": "0,48",
     "error": "rule",
     "why": "Забыл множитель 2 в формуле"
    },
    {
     "text": "−0,28",
     "error": "read",
     "why": "Нашёл cos 2x вместо sin 2x"
    },
    {
     "text": "0,96",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 15,
   "topic": "trig",
   "programCodes": "алгебра 11: вспомогательный аргумент",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Найдите наибольшее значение выражения 3 sin x − 4 cos x.",
   "figure": null,
   "choices": [
    {
     "text": "5",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "7",
     "error": "rule",
     "why": "Сложил коэффициенты 3 + 4"
    },
    {
     "text": "1",
     "error": "rule",
     "why": "Вычел коэффициенты"
    },
    {
     "text": "12",
     "error": "rule",
     "why": "Перемножил коэффициенты"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "geo",
   "programCodes": "геометрия 11: конус",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "visual",
   "question": "У конуса радиус основания 3 и высота 4. Найдите образующую.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 270\" width=\"300\" height=\"270\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"300\" height=\"270\" rx=\"14\" fill=\"#ffffff\"/><path d=\"M 60 210 L 150 40 L 240 210 Z\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><path d=\"M 60 210 A 90 22 0 0 0 240 210\" fill=\"#f6f8fd\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><path d=\"M 60 210 A 90 22 0 0 1 240 210\" fill=\"none\" stroke=\"#1d2433\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"210\" stroke=\"#1d2433\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"210\" x2=\"240\" y2=\"210\" stroke=\"#1d2433\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"138.0\" y=\"125.0\" font-size=\"16\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">4</text><text x=\"195.0\" y=\"226.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">3</text><text x=\"217.0\" y=\"119.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">?</text></svg>",
   "choices": [
    {
     "text": "7",
     "error": "rule",
     "why": "Сложил радиус и высоту"
    },
    {
     "text": "√7",
     "error": "rule",
     "why": "Вычел квадрат радиуса из квадрата высоты"
    },
    {
     "text": "5",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "25",
     "error": "calc",
     "why": "Не извлёк корень из суммы квадратов"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "geo",
   "programCodes": "геометрия 11: объём конуса",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "visual",
   "question": "Найдите объём конуса с радиусом основания 3 и высотой 4.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 270\" width=\"300\" height=\"270\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"300\" height=\"270\" rx=\"14\" fill=\"#ffffff\"/><path d=\"M 60 210 L 150 40 L 240 210 Z\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><path d=\"M 60 210 A 90 22 0 0 0 240 210\" fill=\"#f6f8fd\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><path d=\"M 60 210 A 90 22 0 0 1 240 210\" fill=\"none\" stroke=\"#1d2433\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"210\" stroke=\"#1d2433\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"210\" x2=\"240\" y2=\"210\" stroke=\"#1d2433\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"138.0\" y=\"125.0\" font-size=\"16\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">4</text><text x=\"195.0\" y=\"226.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">3</text></svg>",
   "choices": [
    {
     "text": "36π",
     "error": "rule",
     "why": "Забыл множитель 1/3 в формуле объёма конуса"
    },
    {
     "text": "12π",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "12",
     "error": "concept",
     "why": "Потерял число π"
    },
    {
     "text": "15π",
     "error": "rule",
     "why": "Использовал образующую 5 вместо высоты"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "geo",
   "programCodes": "геометрия 11: шар",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Найдите объём шара радиусом 3.",
   "figure": null,
   "choices": [
    {
     "text": "12π",
     "error": "rule",
     "why": "Возвёл радиус в квадрат вместо куба"
    },
    {
     "text": "108π",
     "error": "rule",
     "why": "Забыл делить на 3 в формуле 4/3 πR³"
    },
    {
     "text": "27π",
     "error": "rule",
     "why": "Взял формулу куба радиуса без множителя 4/3"
    },
    {
     "text": "36π",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 19,
   "topic": "geo",
   "programCodes": "геометрия 11: цилиндр",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Найдите объём цилиндра с радиусом основания 3 и высотой 2.",
   "figure": null,
   "choices": [
    {
     "text": "18π",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "12π",
     "error": "concept",
     "why": "Нашёл площадь боковой поверхности"
    },
    {
     "text": "6π",
     "error": "rule",
     "why": "Не возвёл радиус в квадрат"
    },
    {
     "text": "36π",
     "error": "calc",
     "why": "Удвоил результат при вычислении"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "geo",
   "programCodes": "геометрия 11: комбинации тел",
   "difficulty": 3,
   "expectedSec": 110,
   "skill": "logic",
   "question": "Около куба с ребром 2 описана сфера. Найдите её радиус.",
   "figure": null,
   "choices": [
    {
     "text": "1",
     "error": "concept",
     "why": "Нашёл радиус вписанного шара"
    },
    {
     "text": "√2",
     "error": "rule",
     "why": "Взял половину диагонали грани"
    },
    {
     "text": "√3",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "2√3",
     "error": "calc",
     "why": "Взял диагональ куба вместо её половины"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "comb",
   "programCodes": "алгебра 11: бином Ньютона",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Найдите коэффициент при x² в разложении (1 + x)⁵.",
   "figure": null,
   "choices": [
    {
     "text": "5",
     "error": "rule",
     "why": "Взял биномиальный коэффициент C(5,1)"
    },
    {
     "text": "10",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "20",
     "error": "rule",
     "why": "Посчитал размещения вместо сочетаний"
    },
    {
     "text": "25",
     "error": "rule",
     "why": "Возвёл 5 в квадрат"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "comb",
   "programCodes": "алгебра 11: вероятность",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "logic",
   "question": "Стрелок попадает в цель с вероятностью 0,8. Он делает два независимых выстрела. Какова вероятность попасть хотя бы один раз?",
   "figure": null,
   "choices": [
    {
     "text": "0,64",
     "error": "read",
     "why": "Нашёл вероятность двух попаданий"
    },
    {
     "text": "1,6",
     "error": "rule",
     "why": "Сложил вероятности и получил число больше 1"
    },
    {
     "text": "0,8",
     "error": "concept",
     "why": "Решил, что второй выстрел не меняет вероятность"
    },
    {
     "text": "0,96",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 23,
   "topic": "comb",
   "programCodes": "алгебра 11: классическая вероятность",
   "difficulty": 3,
   "expectedSec": 110,
   "skill": "logic",
   "question": "Среди 10 деталей 3 бракованные. Наугад берут 2 детали. Какова вероятность, что обе исправные?",
   "figure": null,
   "choices": [
    {
     "text": "7/15",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "49/100",
     "error": "rule",
     "why": "Считал с возвращением: (7/10)²"
    },
    {
     "text": "7/10",
     "error": "concept",
     "why": "Нашёл вероятность одной исправной детали"
    },
    {
     "text": "8/15",
     "error": "read",
     "why": "Нашёл вероятность хотя бы одной бракованной детали"
    }
   ],
   "correctIndex": 0
  }
 ]
};
