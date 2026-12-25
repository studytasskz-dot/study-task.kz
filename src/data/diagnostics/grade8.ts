// Банк диагностики 8 класса. Источник тем: Типовая учебная программа «Алгебра» 7–9 кл., приказ МП РК № 399 от 16.09.2022 (изм. № 467); коды разделов 8 класса и геометрия — по общепринятому курсу, текст программы не сверен
import type { DiagData } from '../../shared/diagnostic';

export const DIAG8: DiagData = {
 "version": 1,
 "grade": 8,
 "keyTopics": [
  "sqrt",
  "quad",
  "ineq",
  "qfunc",
  "word"
 ],
 "title": "Диагностика знаний, 8 класс",
 "durationMin": 28,
 "source": "Типовая учебная программа «Алгебра» 7–9 кл., приказ МП РК № 399 от 16.09.2022 (изм. № 467); коды разделов 8 класса и геометрия — по общепринятому курсу, текст программы не сверен",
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
  "sqrt": {
   "name": "Квадратные корни",
   "tip": "Выучить квадраты чисел до 20 и правило √(ab) = √a·√b. Для упрощения корня искать наибольший полный квадрат среди множителей."
  },
  "quad": {
   "name": "Квадратные уравнения",
   "tip": "Сначала привести уравнение к виду ax² + bx + c = 0, затем считать D = b² − 4ac, аккуратно подставляя знаки b и c. Делить на x нельзя — выносить x за скобку."
  },
  "ineq": {
   "name": "Неравенства",
   "tip": "Решать как уравнение, но помнить: при умножении и делении на отрицательное число знак неравенства меняется. Для квадратных неравенств рисовать эскиз параболы."
  },
  "qfunc": {
   "name": "Квадратичная функция",
   "tip": "Вершина параболы x₀ = −b/(2a). Ветви вверх при a > 0, вниз при a < 0. Нули функции — точки пересечения с осью Ox."
  },
  "prob": {
   "name": "Вероятность и статистика",
   "tip": "Вероятность = число благоприятных исходов : число всех исходов. Без возвращения знаменатель уменьшается. Для медианы сначала упорядочить ряд."
  },
  "geo": {
   "name": "Геометрия",
   "tip": "Теорема Пифагора только для прямоугольного треугольника. У подобных фигур площади относятся как квадрат коэффициента подобия."
  },
  "word": {
   "name": "Текстовые задачи",
   "tip": "Вводить x для искомой величины и составлять уравнение по одному факту из условия. Проверять корни на смысл (длина не бывает отрицательной)."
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
   "topic": "sqrt",
   "programCodes": "алгебра 8: квадратные корни",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "calc",
   "question": "Вычислите: √144 − √25",
   "figure": null,
   "choices": [
    {
     "text": "√119",
     "error": "rule",
     "why": "Вычел числа под корнем: √(144 − 25)"
    },
    {
     "text": "7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "17",
     "error": "read",
     "why": "Сложил корни вместо вычитания"
    },
    {
     "text": "6",
     "error": "calc",
     "why": "Неверно извлёк корень: √25 = 6"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "sqrt",
   "programCodes": "алгебра 8: преобразование корней",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Упростите: √72",
   "figure": null,
   "choices": [
    {
     "text": "36√2",
     "error": "rule",
     "why": "Вынес из-под корня 36 без извлечения корня"
    },
    {
     "text": "12√2",
     "error": "calc",
     "why": "Вынес 144 вместо 36"
    },
    {
     "text": "8√3",
     "error": "calc",
     "why": "Неверно разложил число 72 на множители"
    },
    {
     "text": "6√2",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 3,
   "topic": "sqrt",
   "programCodes": "алгебра 8: действия с корнями",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Найдите значение выражения: (√5 + 2)(√5 − 2)",
   "figure": null,
   "choices": [
    {
     "text": "1",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "9",
     "error": "rule",
     "why": "Сложил квадраты вместо вычитания: 5 + 4"
    },
    {
     "text": "5",
     "error": "rule",
     "why": "Потерял слагаемое: (√5)² = 5, а 2² не учтено"
    },
    {
     "text": "−1",
     "error": "calc",
     "why": "Перепутал порядок вычитания: 4 − 5"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "sqrt",
   "programCodes": "алгебра 8: иррациональность в знаменателе",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Избавьтесь от иррациональности в знаменателе: 6/√3",
   "figure": null,
   "choices": [
    {
     "text": "6√3",
     "error": "rule",
     "why": "Умножил на √3, но не разделил на 3"
    },
    {
     "text": "2",
     "error": "concept",
     "why": "Решил, что √3 сокращается с числителем"
    },
    {
     "text": "2√3",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3√2",
     "error": "read",
     "why": "Перепутал числа под корнем и перед ним"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "quad",
   "programCodes": "алгебра 8: квадратные уравнения",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Решите уравнение: x² − 5x + 6 = 0",
   "figure": null,
   "choices": [
    {
     "text": "x = −2 и x = −3",
     "error": "rule",
     "why": "Ошибка в знаках: сумма корней равна −b, а не b"
    },
    {
     "text": "x = 2 и x = 3",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x = 1 и x = 6",
     "error": "concept",
     "why": "Подобрал множители числа 6, не проверив сумму"
    },
    {
     "text": "x = 5 и x = 6",
     "error": "read",
     "why": "Взял коэффициенты за корни"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "quad",
   "programCodes": "алгебра 8: неполные квадратные уравнения",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Решите уравнение: x² = 7x",
   "figure": null,
   "choices": [
    {
     "text": "x = 7",
     "error": "rule",
     "why": "Разделил обе части на x и потерял корень x = 0"
    },
    {
     "text": "x = ±√7",
     "error": "concept",
     "why": "Решил как x² = 7"
    },
    {
     "text": "x = 0 и x = −7",
     "error": "calc",
     "why": "Ошибка в знаке при переносе слагаемого"
    },
    {
     "text": "x = 0 и x = 7",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 7,
   "topic": "quad",
   "programCodes": "алгебра 8: дискриминант",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Сколько корней имеет уравнение x² + 4x + 5 = 0?",
   "figure": null,
   "choices": [
    {
     "text": "Ни одного",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "Два",
     "error": "rule",
     "why": "Ошибка в вычислении D: 16 + 20 вместо 16 − 20"
    },
    {
     "text": "Один",
     "error": "concept",
     "why": "Решил, что при D ≠ 0 корень единственный"
    },
    {
     "text": "x = −2",
     "error": "concept",
     "why": "Нашёл вершину параболы и принял её за корень"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "quad",
   "programCodes": "алгебра 8: теорема Виета",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Корни уравнения x² − 7x + 10 = 0 равны x₁ и x₂. Найдите x₁² + x₂².",
   "figure": null,
   "choices": [
    {
     "text": "49",
     "error": "rule",
     "why": "Возвёл в квадрат сумму корней: (x₁ + x₂)²"
    },
    {
     "text": "39",
     "error": "rule",
     "why": "Забыл удвоить произведение: 49 − 10"
    },
    {
     "text": "29",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "17",
     "error": "calc",
     "why": "Ошибка в вычислении: 49 − 2 · 16"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "ineq",
   "programCodes": "алгебра 8: линейные неравенства",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "calc",
   "question": "Решите неравенство: 3x − 7 > 2",
   "figure": null,
   "choices": [
    {
     "text": "x < 3",
     "error": "rule",
     "why": "Перепутал знак неравенства"
    },
    {
     "text": "x > 3",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x > 5/3",
     "error": "calc",
     "why": "Перенёс −7 с ошибкой знака"
    },
    {
     "text": "x > −3",
     "error": "calc",
     "why": "Неверно перенёс слагаемое и поменял знак результата"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "ineq",
   "programCodes": "алгебра 8: свойства неравенств",
   "difficulty": 2,
   "expectedSec": 50,
   "skill": "concept",
   "question": "Решите неравенство: −2x ≥ 8",
   "figure": null,
   "choices": [
    {
     "text": "x ≥ −4",
     "error": "rule",
     "why": "Не изменил знак при делении на отрицательное число"
    },
    {
     "text": "x ≤ 4",
     "error": "calc",
     "why": "Потерял знак минус у результата"
    },
    {
     "text": "x ≥ 4",
     "error": "rule",
     "why": "Ошибка и в знаке числа, и в знаке неравенства"
    },
    {
     "text": "x ≤ −4",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 11,
   "topic": "ineq",
   "programCodes": "алгебра 8: квадратные неравенства",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "concept",
   "question": "Решите неравенство: (x − 1)(x + 3) < 0",
   "figure": null,
   "choices": [
    {
     "text": "−3 < x < 1",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x < −3 или x > 1",
     "error": "rule",
     "why": "Взял внешнюю область вместо промежутка между корнями"
    },
    {
     "text": "x < 1",
     "error": "concept",
     "why": "Учёл только один из множителей"
    },
    {
     "text": "−1 < x < 3",
     "error": "calc",
     "why": "Ошибка в знаках корней: x = 1 и x = −3"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "qfunc",
   "programCodes": "алгебра 8: график квадратичной функции",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "concept",
   "question": "Найдите координаты вершины параболы y = (x − 2)² + 3.",
   "figure": null,
   "choices": [
    {
     "text": "(−2; 3)",
     "error": "rule",
     "why": "Ошибка в знаке: x₀ = −(−2) = 2"
    },
    {
     "text": "(3; 2)",
     "error": "read",
     "why": "Перепутал порядок координат"
    },
    {
     "text": "(2; 3)",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "(2; −3)",
     "error": "rule",
     "why": "Ошибка в знаке ординаты вершины"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "qfunc",
   "programCodes": "алгебра 8: нули функции",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "visual",
   "question": "На рисунке изображён график функции y = x² − 2x − 3. Найдите нули функции.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 300\" width=\"360\" height=\"300\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"360\" height=\"300\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"20\" y1=\"20\" x2=\"20\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"100\" y1=\"20\" x2=\"100\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"140\" y1=\"20\" x2=\"140\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"180\" y1=\"20\" x2=\"180\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"220\" y1=\"20\" x2=\"220\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"260\" y1=\"20\" x2=\"260\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"300\" y1=\"20\" x2=\"300\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"340\" y1=\"20\" x2=\"340\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"290\" x2=\"340\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"260\" x2=\"340\" y2=\"260\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"230\" x2=\"340\" y2=\"230\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"200\" x2=\"340\" y2=\"200\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"170\" x2=\"340\" y2=\"170\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"140\" x2=\"340\" y2=\"140\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"110\" x2=\"340\" y2=\"110\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"80\" x2=\"340\" y2=\"80\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"50\" x2=\"340\" y2=\"50\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"20\" x2=\"340\" y2=\"20\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"140\" x2=\"346\" y2=\"140\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"140\" y1=\"290\" x2=\"140\" y2=\"14\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"20.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−3</text><text x=\"60.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−2</text><text x=\"100.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−1</text><text x=\"180.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"220.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"260.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"300.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><text x=\"340.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><text x=\"132.0\" y=\"294.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−5</text><text x=\"132.0\" y=\"264.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−4</text><text x=\"132.0\" y=\"234.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−3</text><text x=\"132.0\" y=\"204.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−2</text><text x=\"132.0\" y=\"174.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−1</text><text x=\"132.0\" y=\"114.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"132.0\" y=\"84.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"132.0\" y=\"54.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"132.0\" y=\"24.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><text x=\"352.0\" y=\"156.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">x</text><text x=\"152.0\" y=\"12.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">y</text><polyline points=\"80.0,72.5 82.0,79.9 84.0,87.2 86.0,94.3 88.0,101.3 90.0,108.1 92.0,114.8 94.0,121.3 96.0,127.7 98.0,133.9 100.0,140.0 102.0,145.9 104.0,151.7 106.0,157.3 108.0,162.8 110.0,168.1 112.0,173.3 114.0,178.3 116.0,183.2 118.0,187.9 120.0,192.5 122.0,196.9 124.0,201.2 126.0,205.3 128.0,209.3 130.0,213.1 132.0,216.8 134.0,220.3 136.0,223.7 138.0,226.9 140.0,230.0 142.0,232.9 144.0,235.7 146.0,238.3 148.0,240.8 150.0,243.1 152.0,245.3 154.0,247.3 156.0,249.2 158.0,250.9 160.0,252.5 162.0,253.9 164.0,255.2 166.0,256.3 168.0,257.3 170.0,258.1 172.0,258.8 174.0,259.3 176.0,259.7 178.0,259.9 180.0,260.0 182.0,259.9 184.0,259.7 186.0,259.3 188.0,258.8 190.0,258.1 192.0,257.3 194.0,256.3 196.0,255.2 198.0,253.9 200.0,252.5 202.0,250.9 204.0,249.2 206.0,247.3 208.0,245.3 210.0,243.1 212.0,240.8 214.0,238.3 216.0,235.7 218.0,232.9 220.0,230.0 222.0,226.9 224.0,223.7 226.0,220.3 228.0,216.8 230.0,213.1 232.0,209.3 234.0,205.3 236.0,201.2 238.0,196.9 240.0,192.5 242.0,187.9 244.0,183.2 246.0,178.3 248.0,173.3 250.0,168.1 252.0,162.8 254.0,157.3 256.0,151.7 258.0,145.9 260.0,140.0 262.0,133.9 264.0,127.7 266.0,121.3 268.0,114.8 270.0,108.1 272.0,101.3 274.0,94.3 276.0,87.2 278.0,79.9 280.0,72.5 282.0,64.9 284.0,57.2 286.0,49.3 288.0,41.3 290.0,33.1 292.0,24.8 294.0,16.3\" fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"3\"/></svg>",
   "choices": [
    {
     "text": "1 и −4",
     "error": "read",
     "why": "Назвал вершину параболы"
    },
    {
     "text": "−1 и 3",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "−3",
     "error": "read",
     "why": "Назвал точку пересечения с осью Oy"
    },
    {
     "text": "1 и 3",
     "error": "rule",
     "why": "Ошибка в знаке одного из корней"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "qfunc",
   "programCodes": "алгебра 8: квадратичная функция и неравенства",
   "difficulty": 3,
   "expectedSec": 80,
   "skill": "visual",
   "question": "Используя график функции y = x² − 2x − 3, решите неравенство x² − 2x − 3 < 0.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 300\" width=\"360\" height=\"300\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"360\" height=\"300\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"20\" y1=\"20\" x2=\"20\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"60\" y1=\"20\" x2=\"60\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"100\" y1=\"20\" x2=\"100\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"140\" y1=\"20\" x2=\"140\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"180\" y1=\"20\" x2=\"180\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"220\" y1=\"20\" x2=\"220\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"260\" y1=\"20\" x2=\"260\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"300\" y1=\"20\" x2=\"300\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"340\" y1=\"20\" x2=\"340\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"290\" x2=\"340\" y2=\"290\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"260\" x2=\"340\" y2=\"260\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"230\" x2=\"340\" y2=\"230\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"200\" x2=\"340\" y2=\"200\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"170\" x2=\"340\" y2=\"170\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"140\" x2=\"340\" y2=\"140\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"110\" x2=\"340\" y2=\"110\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"80\" x2=\"340\" y2=\"80\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"50\" x2=\"340\" y2=\"50\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"20\" x2=\"340\" y2=\"20\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"20\" y1=\"140\" x2=\"346\" y2=\"140\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"140\" y1=\"290\" x2=\"140\" y2=\"14\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"20.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−3</text><text x=\"60.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−2</text><text x=\"100.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−1</text><text x=\"180.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"220.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"260.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"300.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><text x=\"340.0\" y=\"155.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><text x=\"132.0\" y=\"294.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−5</text><text x=\"132.0\" y=\"264.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−4</text><text x=\"132.0\" y=\"234.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−3</text><text x=\"132.0\" y=\"204.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−2</text><text x=\"132.0\" y=\"174.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−1</text><text x=\"132.0\" y=\"114.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"132.0\" y=\"84.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"132.0\" y=\"54.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"132.0\" y=\"24.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><text x=\"352.0\" y=\"156.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">x</text><text x=\"152.0\" y=\"12.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">y</text><polyline points=\"80.0,72.5 82.0,79.9 84.0,87.2 86.0,94.3 88.0,101.3 90.0,108.1 92.0,114.8 94.0,121.3 96.0,127.7 98.0,133.9 100.0,140.0 102.0,145.9 104.0,151.7 106.0,157.3 108.0,162.8 110.0,168.1 112.0,173.3 114.0,178.3 116.0,183.2 118.0,187.9 120.0,192.5 122.0,196.9 124.0,201.2 126.0,205.3 128.0,209.3 130.0,213.1 132.0,216.8 134.0,220.3 136.0,223.7 138.0,226.9 140.0,230.0 142.0,232.9 144.0,235.7 146.0,238.3 148.0,240.8 150.0,243.1 152.0,245.3 154.0,247.3 156.0,249.2 158.0,250.9 160.0,252.5 162.0,253.9 164.0,255.2 166.0,256.3 168.0,257.3 170.0,258.1 172.0,258.8 174.0,259.3 176.0,259.7 178.0,259.9 180.0,260.0 182.0,259.9 184.0,259.7 186.0,259.3 188.0,258.8 190.0,258.1 192.0,257.3 194.0,256.3 196.0,255.2 198.0,253.9 200.0,252.5 202.0,250.9 204.0,249.2 206.0,247.3 208.0,245.3 210.0,243.1 212.0,240.8 214.0,238.3 216.0,235.7 218.0,232.9 220.0,230.0 222.0,226.9 224.0,223.7 226.0,220.3 228.0,216.8 230.0,213.1 232.0,209.3 234.0,205.3 236.0,201.2 238.0,196.9 240.0,192.5 242.0,187.9 244.0,183.2 246.0,178.3 248.0,173.3 250.0,168.1 252.0,162.8 254.0,157.3 256.0,151.7 258.0,145.9 260.0,140.0 262.0,133.9 264.0,127.7 266.0,121.3 268.0,114.8 270.0,108.1 272.0,101.3 274.0,94.3 276.0,87.2 278.0,79.9 280.0,72.5 282.0,64.9 284.0,57.2 286.0,49.3 288.0,41.3 290.0,33.1 292.0,24.8 294.0,16.3\" fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"3\"/></svg>",
   "choices": [
    {
     "text": "x < −1 или x > 3",
     "error": "rule",
     "why": "Взял часть графика над осью вместо части под осью"
    },
    {
     "text": "x < 3",
     "error": "concept",
     "why": "Учёл только один из нулей функции"
    },
    {
     "text": "−4 < x < 0",
     "error": "read",
     "why": "Взял значения y вместо значений x"
    },
    {
     "text": "−1 < x < 3",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 15,
   "topic": "qfunc",
   "programCodes": "алгебра 8: наименьшее значение функции",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "logic",
   "question": "Найдите наименьшее значение функции y = x² − 6x + 5.",
   "figure": null,
   "choices": [
    {
     "text": "−4",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3",
     "error": "read",
     "why": "Назвал абсциссу вершины, а не значение функции"
    },
    {
     "text": "5",
     "error": "read",
     "why": "Взял значение при x = 0"
    },
    {
     "text": "4",
     "error": "calc",
     "why": "Потерял знак минус при подстановке"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "prob",
   "programCodes": "алгебра 8: вероятность",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "concept",
   "question": "Игральный кубик бросают один раз. Какова вероятность того, что выпадет число больше 4?",
   "figure": null,
   "choices": [
    {
     "text": "1/2",
     "error": "concept",
     "why": "Решил, что вероятность равна 3/6"
    },
    {
     "text": "1/6",
     "error": "read",
     "why": "Учёл только число 5"
    },
    {
     "text": "1/3",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "2",
     "error": "concept",
     "why": "Назвал число благоприятных исходов вместо вероятности"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "prob",
   "programCodes": "алгебра 8: вероятность независимых и зависимых событий",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "В коробке 4 красных и 6 синих шаров. Не глядя вынимают два шара подряд (без возвращения). Какова вероятность, что оба шара красные?",
   "figure": null,
   "choices": [
    {
     "text": "4/25",
     "error": "rule",
     "why": "Не учёл, что шар не возвращается: (4/10)²"
    },
    {
     "text": "2/15",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "2/5",
     "error": "concept",
     "why": "Назвал вероятность только первого шара"
    },
    {
     "text": "1/5",
     "error": "calc",
     "why": "Ошибка при сокращении 12/90"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "prob",
   "programCodes": "алгебра 8: статистика",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Найдите медиану ряда: 3, 9, 4, 7, 12, 5.",
   "figure": null,
   "choices": [
    {
     "text": "5,5",
     "error": "rule",
     "why": "Не упорядочил ряд перед поиском медианы"
    },
    {
     "text": "6,7",
     "error": "concept",
     "why": "Нашёл среднее арифметическое вместо медианы"
    },
    {
     "text": "5",
     "error": "rule",
     "why": "Взял одно из двух средних чисел вместо их среднего"
    },
    {
     "text": "6",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 19,
   "topic": "geo",
   "programCodes": "геометрия 8: теорема Пифагора",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "visual",
   "question": "Катеты прямоугольного треугольника равны 6 и 8. Найдите гипотенузу.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 230\" width=\"300\" height=\"230\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"300\" height=\"230\" rx=\"14\" fill=\"#ffffff\"/><polygon points=\"40,190 232,190 40,46\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><path d=\"M 40 174 L 56 174 L 56 190\" fill=\"none\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"20.0\" y=\"123.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">6</text><text x=\"136.0\" y=\"214.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">8</text><text x=\"154.0\" y=\"110.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">?</text></svg>",
   "choices": [
    {
     "text": "10",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "14",
     "error": "rule",
     "why": "Сложил катеты"
    },
    {
     "text": "100",
     "error": "calc",
     "why": "Не извлёк корень из 6² + 8²"
    },
    {
     "text": "2√7",
     "error": "rule",
     "why": "Вычел квадраты катетов вместо сложения"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "geo",
   "programCodes": "геометрия 8: параллелограмм",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "logic",
   "question": "Два соседних угла параллелограмма относятся как 2 : 3. Найдите больший угол.",
   "figure": null,
   "choices": [
    {
     "text": "72°",
     "error": "read",
     "why": "Нашёл меньший угол вместо большего"
    },
    {
     "text": "144°",
     "error": "rule",
     "why": "Использовал сумму 360° вместо 180° для соседних углов"
    },
    {
     "text": "108°",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "120°",
     "error": "calc",
     "why": "Неверно разделил 180° на части"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "geo",
   "programCodes": "геометрия 8: подобие",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "logic",
   "question": "Стороны подобных треугольников равны 4 и 10, площадь меньшего — 12. Найдите площадь большего треугольника.",
   "figure": null,
   "choices": [
    {
     "text": "30",
     "error": "rule",
     "why": "Умножил площадь на коэффициент подобия без возведения в квадрат"
    },
    {
     "text": "75",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "1,92",
     "error": "rule",
     "why": "Перевернул коэффициент подобия"
    },
    {
     "text": "48",
     "error": "calc",
     "why": "Применил коэффициент 4 вместо 2,5²"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "word",
   "programCodes": "алгебра 8: уравнения в задачах",
   "difficulty": 2,
   "expectedSec": 90,
   "skill": "logic",
   "question": "Катер за 3 часа по течению реки проходит столько же, сколько за 4 часа против течения. Скорость течения 2 км/ч. Найдите собственную скорость катера.",
   "figure": null,
   "choices": [
    {
     "text": "10 км/ч",
     "error": "rule",
     "why": "Ошибка в знаках: течение вычел там, где его надо прибавить"
    },
    {
     "text": "12 км/ч",
     "error": "calc",
     "why": "Ошибка при решении линейного уравнения"
    },
    {
     "text": "16 км/ч",
     "error": "read",
     "why": "Нашёл скорость по течению"
    },
    {
     "text": "14 км/ч",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 23,
   "topic": "word",
   "programCodes": "алгебра 8: квадратные уравнения в задачах",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Длина прямоугольника на 2 см больше ширины, а площадь равна 48 см². Найдите длину.",
   "figure": null,
   "choices": [
    {
     "text": "8 см",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "6 см",
     "error": "read",
     "why": "Нашёл ширину вместо длины"
    },
    {
     "text": "7 см",
     "error": "calc",
     "why": "Взял среднее значение, не решив уравнение"
    },
    {
     "text": "−8 см",
     "error": "concept",
     "why": "Не отбросил отрицательный корень"
    }
   ],
   "correctIndex": 0
  }
 ]
};
