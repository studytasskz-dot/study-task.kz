// Банк диагностики 9 класса. Источник тем: Типовая учебная программа «Алгебра» 7–9 кл., приказ МП РК № 399 от 16.09.2022 (изм. № 467); разделы 9 класса и геометрия — по общепринятому курсу, текст программы не сверен
import type { DiagData } from '../../shared/diagnostic';

export const DIAG9: DiagData = {
 "version": 1,
 "grade": 9,
 "keyTopics": [
  "sys",
  "prog",
  "func",
  "trig"
 ],
 "title": "Диагностика знаний, 9 класс",
 "durationMin": 29,
 "source": "Типовая учебная программа «Алгебра» 7–9 кл., приказ МП РК № 399 от 16.09.2022 (изм. № 467); разделы 9 класса и геометрия — по общепринятому курсу, текст программы не сверен",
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
  "sys": {
   "name": "Системы уравнений и неравенств",
   "tip": "Выбирать способ: сложение, если коэффициенты похожи; подстановка, если одну переменную легко выразить. Ответ всегда проверять подстановкой в оба уравнения."
  },
  "prog": {
   "name": "Прогрессии",
   "tip": "Выписать формулы: aₙ = a₁ + (n−1)d, Sₙ = n(a₁+aₙ)/2, bₙ = b₁qⁿ⁻¹. Проверять на первых трёх членах."
  },
  "func": {
   "name": "Функции и их свойства",
   "tip": "Для области определения искать запреты: делить на 0 и корень из отрицательного нельзя. По графику читать промежутки монотонности по оси Ox."
  },
  "trig": {
   "name": "Тригонометрия",
   "tip": "Выучить таблицу значений sin, cos, tg для 30°, 45°, 60° и основное тождество sin² + cos² = 1. Помнить: 180° = π радиан."
  },
  "comb": {
   "name": "Комбинаторика и вероятность",
   "tip": "Определять, важен ли порядок: если важен — размещения, если нет — сочетания. Для «хотя бы один» считать через противоположное событие."
  },
  "geo": {
   "name": "Геометрия: треугольники и окружность",
   "tip": "К теоремам косинусов и синусов выписывать условие на чертеже. Вписанный угол равен половине дуги, на которую он опирается."
  },
  "word": {
   "name": "Задачи на прогрессии и уравнения",
   "tip": "Определять, что в задаче: арифметическая (прибавляем d) или геометрическая (умножаем на q) прогрессия, и записывать формулу сразу с числами."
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
   "topic": "sys",
   "programCodes": "алгебра 9: системы линейных уравнений",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Решите систему: x + y = 7, x − y = 3. Ответ запишите в виде (x; y).",
   "figure": null,
   "choices": [
    {
     "text": "(2; 5)",
     "error": "read",
     "why": "Перепутал порядок x и y"
    },
    {
     "text": "(5; 2)",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "(4; 3)",
     "error": "calc",
     "why": "Ошибка при делении суммы на 2"
    },
    {
     "text": "(10; 4)",
     "error": "rule",
     "why": "Сложил уравнения, но не разделил на 2"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "sys",
   "programCodes": "алгебра 9: системы с нелинейными уравнениями",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "concept",
   "question": "Сколько решений имеет система: y = x², y = 2x − 1?",
   "figure": null,
   "choices": [
    {
     "text": "Два",
     "error": "rule",
     "why": "Решил, что парабола и прямая всегда пересекаются дважды"
    },
    {
     "text": "Ни одного",
     "error": "concept",
     "why": "Неверно определил знак дискриминанта: D = 0"
    },
    {
     "text": "Три",
     "error": "concept",
     "why": "Посчитал отдельно корни и значения y"
    },
    {
     "text": "Одно",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 3,
   "topic": "sys",
   "programCodes": "алгебра 9: симметричные системы",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "logic",
   "question": "Известно, что x + y = 5 и xy = 6. Найдите x² + y².",
   "figure": null,
   "choices": [
    {
     "text": "13",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "25",
     "error": "rule",
     "why": "Возвёл сумму в квадрат: (x + y)²"
    },
    {
     "text": "19",
     "error": "rule",
     "why": "Вычел произведение один раз: 25 − 6"
    },
    {
     "text": "37",
     "error": "rule",
     "why": "Прибавил удвоенное произведение: 25 + 12"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "sys",
   "programCodes": "алгебра 9: системы неравенств",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Решите систему неравенств: x − 3 > 0 и 2x < 14.",
   "figure": null,
   "choices": [
    {
     "text": "x > 3",
     "error": "concept",
     "why": "Учёл только первое неравенство"
    },
    {
     "text": "x < 7",
     "error": "concept",
     "why": "Учёл только второе неравенство"
    },
    {
     "text": "3 < x < 7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x < 3 или x > 7",
     "error": "rule",
     "why": "Взял объединение вместо пересечения решений"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "prog",
   "programCodes": "алгебра 9: арифметическая прогрессия",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Дана арифметическая прогрессия 3, 7, 11, … Найдите десятый член.",
   "figure": null,
   "choices": [
    {
     "text": "43",
     "error": "rule",
     "why": "Использовал формулу a₁ + n·d вместо a₁ + (n − 1)·d"
    },
    {
     "text": "39",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "36",
     "error": "rule",
     "why": "Забыл прибавить первый член: (n − 1)·d"
    },
    {
     "text": "41",
     "error": "calc",
     "why": "Ошибка при умножении 9 · 4"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "prog",
   "programCodes": "алгебра 9: сумма арифметической прогрессии",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "calc",
   "question": "Найдите сумму первых десяти членов прогрессии 3, 7, 11, … (десятый член равен 39).",
   "figure": null,
   "choices": [
    {
     "text": "420",
     "error": "rule",
     "why": "Забыл разделить на 2 в формуле суммы"
    },
    {
     "text": "390",
     "error": "rule",
     "why": "Умножил число членов на последний член"
    },
    {
     "text": "195",
     "error": "calc",
     "why": "Ошибка при сложении 3 + 39"
    },
    {
     "text": "210",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 7,
   "topic": "prog",
   "programCodes": "алгебра 9: геометрическая прогрессия",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Дана геометрическая прогрессия 2, 6, 18, … Найдите пятый член.",
   "figure": null,
   "choices": [
    {
     "text": "162",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "486",
     "error": "rule",
     "why": "Использовал показатель n вместо n − 1"
    },
    {
     "text": "30",
     "error": "rule",
     "why": "Решил, что прогрессия арифметическая"
    },
    {
     "text": "54",
     "error": "calc",
     "why": "Нашёл четвёртый член вместо пятого"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "prog",
   "programCodes": "алгебра 9: свойства геометрической прогрессии",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "В геометрической прогрессии b₂ = 12, b₅ = 96. Найдите знаменатель q.",
   "figure": null,
   "choices": [
    {
     "text": "8",
     "error": "concept",
     "why": "Нашёл q³ и не извлёк корень"
    },
    {
     "text": "3",
     "error": "rule",
     "why": "Разделил разность номеров членов на 1"
    },
    {
     "text": "2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "4",
     "error": "calc",
     "why": "Ошибка при извлечении кубического корня"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "func",
   "programCodes": "алгебра 9: область определения",
   "difficulty": 1,
   "expectedSec": 55,
   "skill": "concept",
   "question": "Найдите область определения функции y = √(x − 2).",
   "figure": null,
   "choices": [
    {
     "text": "x > 2",
     "error": "concept",
     "why": "Исключил точку, в которой корень равен 0"
    },
    {
     "text": "x ≥ 2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x ≤ 2",
     "error": "rule",
     "why": "Перепутал знак неравенства"
    },
    {
     "text": "x ≥ −2",
     "error": "rule",
     "why": "Ошибка в знаке при переносе числа"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "func",
   "programCodes": "алгебра 9: чётность функции",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "concept",
   "question": "Какая из функций является чётной?",
   "figure": null,
   "choices": [
    {
     "text": "y = x³ + x",
     "error": "concept",
     "why": "Нечётная функция: f(−x) = −f(x)"
    },
    {
     "text": "y = x² + x",
     "error": "concept",
     "why": "Не чётная и не нечётная: f(−x) ≠ f(x)"
    },
    {
     "text": "y = 2x + 1",
     "error": "concept",
     "why": "Не чётная и не нечётная: f(−x) = −2x + 1"
    },
    {
     "text": "y = x⁴ − 3x²",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 11,
   "topic": "func",
   "programCodes": "алгебра 9: промежутки монотонности",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "visual",
   "question": "На рисунке изображён график функции y = x² − 2x − 3. Укажите промежуток, на котором функция убывает.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 300\" width=\"360\" height=\"300\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"360\" height=\"300\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"20\" y1=\"20\" x2=\"20\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"100\" y1=\"20\" x2=\"100\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"140\" y1=\"20\" x2=\"140\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"180\" y1=\"20\" x2=\"180\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"220\" y1=\"20\" x2=\"220\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"260\" y1=\"20\" x2=\"260\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"300\" y1=\"20\" x2=\"300\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"340\" y1=\"20\" x2=\"340\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"290\" x2=\"340\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"260\" x2=\"340\" y2=\"260\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"230\" x2=\"340\" y2=\"230\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"200\" x2=\"340\" y2=\"200\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"170\" x2=\"340\" y2=\"170\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"140\" x2=\"340\" y2=\"140\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"110\" x2=\"340\" y2=\"110\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"80\" x2=\"340\" y2=\"80\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"50\" x2=\"340\" y2=\"50\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"20\" x2=\"340\" y2=\"20\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"140\" x2=\"346\" y2=\"140\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"140\" y1=\"290\" x2=\"140\" y2=\"14\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"20.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−3</text><text x=\"60.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−2</text><text x=\"100.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−1</text><text x=\"180.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"220.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"260.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"300.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><text x=\"340.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><text x=\"132.0\" y=\"294.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−5</text><text x=\"132.0\" y=\"264.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−4</text><text x=\"132.0\" y=\"234.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−3</text><text x=\"132.0\" y=\"204.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−2</text><text x=\"132.0\" y=\"174.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−1</text><text x=\"132.0\" y=\"114.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"132.0\" y=\"84.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"132.0\" y=\"54.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"132.0\" y=\"24.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><text x=\"352.0\" y=\"156.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">x</text><text x=\"152.0\" y=\"12.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">y</text><polyline points=\"80.0,72.5 82.0,79.9 84.0,87.2 86.0,94.3 88.0,101.3 90.0,108.1 92.0,114.8 94.0,121.3 96.0,127.7 98.0,133.9 100.0,140.0 102.0,145.9 104.0,151.7 106.0,157.3 108.0,162.8 110.0,168.1 112.0,173.3 114.0,178.3 116.0,183.2 118.0,187.9 120.0,192.5 122.0,196.9 124.0,201.2 126.0,205.3 128.0,209.3 130.0,213.1 132.0,216.8 134.0,220.3 136.0,223.7 138.0,226.9 140.0,230.0 142.0,232.9 144.0,235.7 146.0,238.3 148.0,240.8 150.0,243.1 152.0,245.3 154.0,247.3 156.0,249.2 158.0,250.9 160.0,252.5 162.0,253.9 164.0,255.2 166.0,256.3 168.0,257.3 170.0,258.1 172.0,258.8 174.0,259.3 176.0,259.7 178.0,259.9 180.0,260.0 182.0,259.9 184.0,259.7 186.0,259.3 188.0,258.8 190.0,258.1 192.0,257.3 194.0,256.3 196.0,255.2 198.0,253.9 200.0,252.5 202.0,250.9 204.0,249.2 206.0,247.3 208.0,245.3 210.0,243.1 212.0,240.8 214.0,238.3 216.0,235.7 218.0,232.9 220.0,230.0 222.0,226.9 224.0,223.7 226.0,220.3 228.0,216.8 230.0,213.1 232.0,209.3 234.0,205.3 236.0,201.2 238.0,196.9 240.0,192.5 242.0,187.9 244.0,183.2 246.0,178.3 248.0,173.3 250.0,168.1 252.0,162.8 254.0,157.3 256.0,151.7 258.0,145.9 260.0,140.0 262.0,133.9 264.0,127.7 266.0,121.3 268.0,114.8 270.0,108.1 272.0,101.3 274.0,94.3 276.0,87.2 278.0,79.9 280.0,72.5 282.0,64.9 284.0,57.2 286.0,49.3 288.0,41.3 290.0,33.1 292.0,24.8 294.0,16.3\" fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"3\"/></svg>",
   "choices": [
    {
     "text": "(−∞; 1]",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "(−∞; −4]",
     "error": "read",
     "why": "Взял значения y вместо значений x"
    },
    {
     "text": "[1; +∞)",
     "error": "rule",
     "why": "Назвал промежуток возрастания"
    },
    {
     "text": "[−1; 3]",
     "error": "concept",
     "why": "Назвал промежуток между нулями функции"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "func",
   "programCodes": "алгебра 9: наибольшее значение функции",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "logic",
   "question": "Найдите наибольшее значение функции y = −2x² + 8x − 3.",
   "figure": null,
   "choices": [
    {
     "text": "2",
     "error": "read",
     "why": "Назвал абсциссу вершины, а не значение функции"
    },
    {
     "text": "−3",
     "error": "read",
     "why": "Взял значение функции при x = 0"
    },
    {
     "text": "5",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "13",
     "error": "calc",
     "why": "Ошибка в знаке при подстановке x = 2"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "trig",
   "programCodes": "алгебра 9: значения тригонометрических функций",
   "difficulty": 1,
   "expectedSec": 55,
   "skill": "concept",
   "question": "Найдите значение выражения: sin 30° + cos 60°",
   "figure": null,
   "choices": [
    {
     "text": "1/2",
     "error": "read",
     "why": "Учёл только одно слагаемое"
    },
    {
     "text": "1",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "√3/2",
     "error": "concept",
     "why": "Перепутал значения для 30° и 60°"
    },
    {
     "text": "1/4",
     "error": "rule",
     "why": "Перемножил значения вместо сложения"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "trig",
   "programCodes": "алгебра 9: основное тригонометрическое тождество",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "calc",
   "question": "Известно, что sin α = 3/5 и угол α острый. Найдите cos α.",
   "figure": null,
   "choices": [
    {
     "text": "2/5",
     "error": "rule",
     "why": "Вычел из единицы: 1 − sin α"
    },
    {
     "text": "3/4",
     "error": "concept",
     "why": "Нашёл tg α вместо cos α"
    },
    {
     "text": "16/25",
     "error": "calc",
     "why": "Не извлёк квадратный корень из cos² α"
    },
    {
     "text": "4/5",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 15,
   "topic": "trig",
   "programCodes": "алгебра 9: радианная мера угла",
   "difficulty": 2,
   "expectedSec": 65,
   "skill": "calc",
   "question": "Переведите 120° в радианы.",
   "figure": null,
   "choices": [
    {
     "text": "2π/3",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "π/3",
     "error": "calc",
     "why": "Перевёл 60° вместо 120°"
    },
    {
     "text": "3π/2",
     "error": "rule",
     "why": "Перевернул отношение 120/180"
    },
    {
     "text": "4π/3",
     "error": "calc",
     "why": "Перевёл 240° вместо 120°"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "comb",
   "programCodes": "алгебра 9: перестановки",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Сколько трёхзначных чисел можно составить из цифр 1, 2, 3, если цифры не повторяются?",
   "figure": null,
   "choices": [
    {
     "text": "27",
     "error": "rule",
     "why": "Считал цифры с повторениями: 3 · 3 · 3"
    },
    {
     "text": "9",
     "error": "rule",
     "why": "Умножил 3 · 3 вместо 3 · 2 · 1"
    },
    {
     "text": "6",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3",
     "error": "concept",
     "why": "Посчитал только первую цифру"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "comb",
   "programCodes": "алгебра 9: сочетания",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Сколькими способами из 5 человек можно выбрать двух дежурных (порядок не важен)?",
   "figure": null,
   "choices": [
    {
     "text": "20",
     "error": "rule",
     "why": "Считал размещения: порядок учтён как важный"
    },
    {
     "text": "10",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "25",
     "error": "rule",
     "why": "Умножил 5 · 5"
    },
    {
     "text": "7",
     "error": "rule",
     "why": "Сложил 5 + 2"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "comb",
   "programCodes": "алгебра 9: вероятность",
   "difficulty": 3,
   "expectedSec": 110,
   "skill": "logic",
   "question": "В коробке 2 красных и 3 синих шара. Вынимают два шара сразу. Какова вероятность, что хотя бы один шар красный?",
   "figure": null,
   "choices": [
    {
     "text": "3/10",
     "error": "read",
     "why": "Нашёл вероятность того, что оба шара синие"
    },
    {
     "text": "4/5",
     "error": "calc",
     "why": "Ошибка при подсчёте благоприятных исходов"
    },
    {
     "text": "2/5",
     "error": "concept",
     "why": "Нашёл вероятность одного красного шара при первом вынимании"
    },
    {
     "text": "7/10",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 19,
   "topic": "geo",
   "programCodes": "геометрия 9: теорема косинусов",
   "difficulty": 2,
   "expectedSec": 90,
   "skill": "visual",
   "question": "В треугольнике две стороны равны 7 и 8, а угол между ними 60°. Найдите третью сторону.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 230\" width=\"330\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"330\" height=\"230\" rx=\"14\" fill=\"#ffffff\"/><polygon points=\"40,190 236,190 152.0,-4.0\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><text x=\"138.0\" y=\"214.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">7</text><text x=\"80.0\" y=\"93.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">8</text><text x=\"210.0\" y=\"93.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">?</text><path d=\"M 74 190 A 34 34 0 0 0 57.0 160.6\" fill=\"none\" stroke=\"#d6453d\" stroke-width=\"2.5\"/><text x=\"92.0\" y=\"178.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">60°</text></svg>",
   "choices": [
    {
     "text": "√57",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "√113",
     "error": "rule",
     "why": "Забыл вычесть удвоенное произведение со значением косинуса"
    },
    {
     "text": "13",
     "error": "rule",
     "why": "Прибавил удвоенное произведение вместо вычитания"
    },
    {
     "text": "15",
     "error": "rule",
     "why": "Сложил две стороны"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "geo",
   "programCodes": "геометрия 9: теорема синусов",
   "difficulty": 2,
   "expectedSec": 90,
   "skill": "logic",
   "question": "В треугольнике ABC сторона BC = 6, ∠A = 30°, ∠B = 45°. Найдите сторону AC.",
   "figure": null,
   "choices": [
    {
     "text": "3√2",
     "error": "rule",
     "why": "Перевернул отношение синусов"
    },
    {
     "text": "6",
     "error": "concept",
     "why": "Решил, что стороны против углов 30° и 45° равны"
    },
    {
     "text": "6√2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "6√3",
     "error": "calc",
     "why": "Ошибка в значении sin 45°"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "geo",
   "programCodes": "геометрия 9: вписанный угол",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "visual",
   "question": "Дуга AB окружности равна 100°. Найдите вписанный угол ACB, который опирается на эту дугу.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 260\" width=\"300\" height=\"260\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"300\" height=\"260\" rx=\"14\" fill=\"#ffffff\"/><circle cx=\"150\" cy=\"130\" r=\"100\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><polyline points=\"214.3,206.6 50.0,130.0 214.3,53.4\" fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"3\"/><line x1=\"214.3\" y1=\"206.6\" x2=\"214.3\" y2=\"53.4\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><text x=\"222.3\" y=\"226.6\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">A</text><text x=\"222.3\" y=\"45.4\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">B</text><text x=\"36.0\" y=\"135.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">C</text><text x=\"198.0\" y=\"135.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">100°</text><text x=\"94.0\" y=\"134.0\" font-size=\"18\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">?</text></svg>",
   "choices": [
    {
     "text": "100°",
     "error": "concept",
     "why": "Принял вписанный угол за центральный"
    },
    {
     "text": "50°",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "200°",
     "error": "rule",
     "why": "Удвоил угол вместо деления пополам"
    },
    {
     "text": "80°",
     "error": "rule",
     "why": "Вычел дугу из 180°"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "geo",
   "programCodes": "геометрия 9: многоугольники",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Найдите сумму углов выпуклого восьмиугольника.",
   "figure": null,
   "choices": [
    {
     "text": "1440°",
     "error": "rule",
     "why": "Умножил 180° на число сторон"
    },
    {
     "text": "1260°",
     "error": "calc",
     "why": "Использовал формулу (n − 1) · 180°"
    },
    {
     "text": "720°",
     "error": "calc",
     "why": "Взял формулу для шестиугольника"
    },
    {
     "text": "1080°",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 23,
   "topic": "word",
   "programCodes": "алгебра 9: задачи на арифметическую прогрессию",
   "difficulty": 3,
   "expectedSec": 110,
   "skill": "logic",
   "question": "Первый член арифметической прогрессии равен 5, а сумма первых десяти членов равна 140. Найдите разность прогрессии.",
   "figure": null,
   "choices": [
    {
     "text": "2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3",
     "error": "calc",
     "why": "Ошибка при решении уравнения 5(10 + 9d) = 140"
    },
    {
     "text": "28/9",
     "error": "rule",
     "why": "Не вычел первый член 2a₁ из 28"
    },
    {
     "text": "2,5",
     "error": "calc",
     "why": "Неверно разделил на коэффициент при d"
    }
   ],
   "correctIndex": 0
  }
 ]
};
