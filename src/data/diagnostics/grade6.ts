// Банк диагностики 6 класса. Источник тем: Типовая учебная программа «Математика» 5–6 кл., приложение 52 к приказу МП РК от 16.09.2022 № 399
import type { DiagData } from '../../shared/diagnostic';

export const DIAG6: DiagData = {
 "version": 1,
 "grade": 6,
 "keyTopics": [
  "ratio",
  "rat",
  "line",
  "alg",
  "word"
 ],
 "title": "Диагностика знаний, 6 класс",
 "durationMin": 27,
 "source": "Типовая учебная программа «Математика» 5–6 кл., приложение 52 к приказу МП РК от 16.09.2022 № 399",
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
  "ratio": {
   "name": "Отношения, пропорции, проценты",
   "tip": "Любую задачу на пропорцию записывать в виде таблицы. Отдельно определять: величины растут вместе (прямая) или одна растёт, другая падает (обратная)."
  },
  "rat": {
   "name": "Рациональные числа",
   "tip": "Перед действием со знаками проговаривать правило: «минус на минус даёт плюс». Решать по 10 примеров на вычитание и умножение отрицательных чисел."
  },
  "line": {
   "name": "Координатная прямая и модуль",
   "tip": "Рисовать координатную прямую для каждой задачи. Модуль читать как «расстояние от нуля»."
  },
  "alg": {
   "name": "Выражения, уравнения, неравенства",
   "tip": "При раскрытии скобок умножать на каждое слагаемое и подчёркивать знак. В неравенствах помнить: умножили или разделили на отрицательное, знак меняется."
  },
  "geo": {
   "name": "Геометрия",
   "tip": "Подписывать на чертеже, какая координата x и какая y. Для окружности выписывать формулу до подстановки."
  },
  "stat": {
   "name": "Статистика и комбинаторика",
   "tip": "Перед медианой всегда упорядочить ряд. Мода, среднее, медиана: выписать три определения на карточку."
  },
  "word": {
   "name": "Текстовые задачи и графики",
   "tip": "Выписывать краткую запись и единицы измерения. Для средней скорости считать весь путь и всё время."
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
   "topic": "ratio",
   "programCodes": "6.1.2.6",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "logic",
   "question": "Число 60 разделили в отношении 2 : 3. Найдите большую часть.",
   "figure": null,
   "choices": [
    {
     "text": "24",
     "error": "read",
     "why": "Нашёл меньшую часть вместо большей"
    },
    {
     "text": "36",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "30",
     "error": "rule",
     "why": "Разделил пополам, не учтя отношение"
    },
    {
     "text": "40",
     "error": "concept",
     "why": "Взял 2/3 от всего числа"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "ratio",
   "programCodes": "6.1.2.5",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Решите пропорцию: x : 12 = 5 : 3",
   "figure": null,
   "choices": [
    {
     "text": "x = 7,2",
     "error": "rule",
     "why": "Перевернул отношение: x = 12 · 3 : 5"
    },
    {
     "text": "x = 36",
     "error": "rule",
     "why": "Умножил 12 на 3"
    },
    {
     "text": "x = 60",
     "error": "rule",
     "why": "Умножил 12 на 5, не разделив на 3"
    },
    {
     "text": "x = 20",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 3,
   "topic": "ratio",
   "programCodes": "6.1.1.3, 6.5.1.1",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "logic",
   "question": "4 рабочих выполняют работу за 12 дней. За сколько дней эту же работу выполнят 6 рабочих, если все работают с одинаковой скоростью?",
   "figure": null,
   "choices": [
    {
     "text": "8 дней",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "18 дней",
     "error": "concept",
     "why": "Решил как прямую пропорциональность: больше рабочих, больше дней"
    },
    {
     "text": "6 дней",
     "error": "rule",
     "why": "Вычел число рабочих: 12 − 6"
    },
    {
     "text": "2 дня",
     "error": "calc",
     "why": "Разделил 12 на 6"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "ratio",
   "programCodes": "6.1.1.5, 6.5.1.3",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "logic",
   "question": "Масштаб карты 1 : 50 000. Расстояние между двумя городами на карте равно 4 см. Какое это расстояние на местности?",
   "figure": null,
   "choices": [
    {
     "text": "20 км",
     "error": "place",
     "why": "Ошибка при переводе сантиметров в километры"
    },
    {
     "text": "200 км",
     "error": "place",
     "why": "Не перевёл сантиметры в километры"
    },
    {
     "text": "2 км",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "125 м",
     "error": "concept",
     "why": "Разделил масштаб на 4, а не умножил"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "ratio",
   "programCodes": "6.5.1.2",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "logic",
   "question": "40% некоторого числа равны 56. Найдите это число.",
   "figure": null,
   "choices": [
    {
     "text": "22,4",
     "error": "concept",
     "why": "Нашёл 40% от 56, а нужно целое"
    },
    {
     "text": "140",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "96",
     "error": "read",
     "why": "Прибавил 40 к 56"
    },
    {
     "text": "2240",
     "error": "rule",
     "why": "Умножил 56 на 40, не разделив на 100"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "rat",
   "programCodes": "6.1.2.13, 6.1.2.14",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Вычислите: −7 + 12 − (−3)",
   "figure": null,
   "choices": [
    {
     "text": "2",
     "error": "rule",
     "why": "Вычитание −3 заменил вычитанием 3"
    },
    {
     "text": "−22",
     "error": "rule",
     "why": "Знаки при вычитании перепутаны: −7 − 12 − 3"
    },
    {
     "text": "−16",
     "error": "calc",
     "why": "Сложение и вычитание выполнено не с теми знаками"
    },
    {
     "text": "8",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 7,
   "topic": "rat",
   "programCodes": "6.1.2.16",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Вычислите: −3,6 : (−0,9)",
   "figure": null,
   "choices": [
    {
     "text": "4",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "−4",
     "error": "rule",
     "why": "Деление двух отрицательных чисел дало минус"
    },
    {
     "text": "0,4",
     "error": "place",
     "why": "Запятая сдвинута при делении"
    },
    {
     "text": "−0,4",
     "error": "place",
     "why": "Ошибка и в знаке, и в запятой"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "rat",
   "programCodes": "6.1.2.12",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Какое из чисел наибольшее: −0,3; −0,03; −3; −0,33?",
   "figure": null,
   "choices": [
    {
     "text": "−3",
     "error": "concept",
     "why": "Решил, что у отрицательных чисел больше то, где цифра больше"
    },
    {
     "text": "−0,3",
     "error": "concept",
     "why": "Выбрал число с одной цифрой после запятой"
    },
    {
     "text": "−0,03",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "−0,33",
     "error": "place",
     "why": "Решил, что чем длиннее запись, тем число больше"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "rat",
   "programCodes": "6.1.2.18",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "concept",
   "question": "Какая из дробей записывается конечной десятичной дробью?",
   "figure": null,
   "choices": [
    {
     "text": "1/3",
     "error": "concept",
     "why": "Не знает, что 1/3 даёт бесконечную периодическую дробь"
    },
    {
     "text": "7/20",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "5/12",
     "error": "rule",
     "why": "Решил по чётному знаменателю"
    },
    {
     "text": "2/9",
     "error": "concept",
     "why": "Не разложил знаменатель на множители"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "line",
   "programCodes": "6.1.1.9",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Найдите значение выражения: |−7| − |3 − 8|",
   "figure": null,
   "choices": [
    {
     "text": "−2",
     "error": "concept",
     "why": "Модуль первого числа оставлен отрицательным"
    },
    {
     "text": "12",
     "error": "rule",
     "why": "|3 − 8| посчитан как −5, и вычитание превратилось в сложение"
    },
    {
     "text": "10",
     "error": "calc",
     "why": "Ошибка в арифметике: 7 + 3"
    },
    {
     "text": "2",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 11,
   "topic": "line",
   "programCodes": "6.1.2.24, 6.3.3.1",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "visual",
   "question": "Найдите расстояние между точками A и B на координатной прямой.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 110\" width=\"640\" height=\"110\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"640\" height=\"110\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"26\" y1=\"62\" x2=\"614\" y2=\"62\" stroke=\"#1d2433\" stroke-width=\"2\"/><path d=\"M 614 62 l -10 -6 l 0 12 z\" fill=\"#1d2433\"/><line x1=\"40.0\" y1=\"54\" x2=\"40.0\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"40.0\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−5</text><line x1=\"86.7\" y1=\"54\" x2=\"86.7\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"86.7\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−4</text><line x1=\"133.3\" y1=\"54\" x2=\"133.3\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"133.3\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−3</text><line x1=\"180.0\" y1=\"54\" x2=\"180.0\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"180.0\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−2</text><line x1=\"226.7\" y1=\"54\" x2=\"226.7\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"226.7\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−1</text><line x1=\"273.3\" y1=\"54\" x2=\"273.3\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"273.3\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"320.0\" y1=\"54\" x2=\"320.0\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"320.0\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"366.7\" y1=\"54\" x2=\"366.7\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"366.7\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"413.3\" y1=\"54\" x2=\"413.3\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"413.3\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"460.0\" y1=\"54\" x2=\"460.0\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"460.0\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"506.7\" y1=\"54\" x2=\"506.7\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"506.7\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"553.3\" y1=\"54\" x2=\"553.3\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"553.3\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">6</text><line x1=\"600.0\" y1=\"54\" x2=\"600.0\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"600.0\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">7</text><circle cx=\"133.3\" cy=\"62\" r=\"6\" fill=\"#d6453d\"/><text x=\"133.3\" y=\"46.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">A</text><circle cx=\"460.0\" cy=\"62\" r=\"6\" fill=\"#d6453d\"/><text x=\"460.0\" y=\"46.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">B</text></svg>",
   "choices": [
    {
     "text": "7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "1",
     "error": "rule",
     "why": "Вычел модули: 4 − 3"
    },
    {
     "text": "−7",
     "error": "concept",
     "why": "Расстояние записано отрицательным числом"
    },
    {
     "text": "6",
     "error": "read",
     "why": "Посчитал точки между A и B, а не промежутки"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "alg",
   "programCodes": "6.2.1.5, 6.2.1.7",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "calc",
   "question": "Упростите выражение: 5x − 3(2x − 4)",
   "figure": null,
   "choices": [
    {
     "text": "−x − 12",
     "error": "rule",
     "why": "Не поменял знак при умножении −3 на −4"
    },
    {
     "text": "−x − 4",
     "error": "rule",
     "why": "Умножил на −3 только первое слагаемое"
    },
    {
     "text": "12 − x",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x + 12",
     "error": "calc",
     "why": "5x − 6x посчитан как x"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "alg",
   "programCodes": "6.2.2.3",
   "difficulty": 2,
   "expectedSec": 90,
   "skill": "calc",
   "question": "Решите уравнение: 3(x − 2) = 2x + 5",
   "figure": null,
   "choices": [
    {
     "text": "x = 7",
     "error": "rule",
     "why": "Умножил 3 только на x: 3x − 2 = 2x + 5"
    },
    {
     "text": "x = 11",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x = −1",
     "error": "rule",
     "why": "Перенёс число без смены знака"
    },
    {
     "text": "x = 13",
     "error": "calc",
     "why": "Ошибка при приведении подобных"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "alg",
   "programCodes": "6.2.2.10",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Решите неравенство: −2x > 8",
   "figure": null,
   "choices": [
    {
     "text": "x > −4",
     "error": "rule",
     "why": "Не поменял знак неравенства при делении на отрицательное"
    },
    {
     "text": "x < 4",
     "error": "calc",
     "why": "Ошибка в знаке числа"
    },
    {
     "text": "x > 4",
     "error": "concept",
     "why": "Перепутал и знак числа, и знак неравенства"
    },
    {
     "text": "x < −4",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 15,
   "topic": "alg",
   "programCodes": "6.2.2.19",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Решите систему уравнений:\nx + y = 7\nx − y = 3",
   "figure": null,
   "choices": [
    {
     "text": "x = 5, y = 2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x = 2, y = 5",
     "error": "read",
     "why": "Перепутал x и y"
    },
    {
     "text": "x = 4, y = 3",
     "error": "rule",
     "why": "Проверил только первое уравнение"
    },
    {
     "text": "x = 6, y = 1",
     "error": "rule",
     "why": "Подбор по первому уравнению без проверки второго"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "geo",
   "programCodes": "6.3.1.4",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "visual",
   "question": "Найдите координаты точки C по рисунку.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 400\" width=\"420\" height=\"400\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"420\" height=\"400\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"40\" y1=\"30\" x2=\"40\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"30\" x2=\"380\" y2=\"30\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"40.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−5</text><text x=\"200.0\" y=\"374.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−5</text><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"64\" x2=\"380\" y2=\"64\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"74.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−4</text><text x=\"200.0\" y=\"340.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−4</text><line x1=\"108\" y1=\"30\" x2=\"108\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"98\" x2=\"380\" y2=\"98\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"108.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−3</text><text x=\"200.0\" y=\"306.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−3</text><line x1=\"142\" y1=\"30\" x2=\"142\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"132\" x2=\"380\" y2=\"132\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"142.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−2</text><text x=\"200.0\" y=\"272.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−2</text><line x1=\"176\" y1=\"30\" x2=\"176\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"166\" x2=\"380\" y2=\"166\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"176.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−1</text><text x=\"200.0\" y=\"238.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−1</text><line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"200\" x2=\"380\" y2=\"200\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"244\" y1=\"30\" x2=\"244\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"234\" x2=\"380\" y2=\"234\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"244.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"200.0\" y=\"170.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"278\" y1=\"30\" x2=\"278\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"268\" x2=\"380\" y2=\"268\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"278.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"200.0\" y=\"136.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"312\" y1=\"30\" x2=\"312\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"302\" x2=\"380\" y2=\"302\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"312.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"200.0\" y=\"102.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"346\" y1=\"30\" x2=\"346\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"336\" x2=\"380\" y2=\"336\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"346.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><text x=\"200.0\" y=\"68.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"380\" y1=\"30\" x2=\"380\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"370\" x2=\"380\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"380.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><text x=\"200.0\" y=\"34.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"40\" y1=\"200\" x2=\"388\" y2=\"200\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"210\" y1=\"370\" x2=\"210\" y2=\"22\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"388.0\" y=\"218.0\" font-size=\"14\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">x</text><text x=\"222.0\" y=\"30.0\" font-size=\"14\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"700\">y</text><text x=\"202.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">0</text><circle cx=\"278\" cy=\"98\" r=\"5.5\" fill=\"#d6453d\"/><text x=\"288.0\" y=\"90.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#d6453d\" font-weight=\"700\">A</text><circle cx=\"108\" cy=\"132\" r=\"5.5\" fill=\"#d6453d\"/><text x=\"118.0\" y=\"124.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#d6453d\" font-weight=\"700\">B</text><circle cx=\"142\" cy=\"302\" r=\"5.5\" fill=\"#d6453d\"/><text x=\"152.0\" y=\"294.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#d6453d\" font-weight=\"700\">C</text><circle cx=\"346\" cy=\"268\" r=\"5.5\" fill=\"#d6453d\"/><text x=\"356.0\" y=\"260.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#d6453d\" font-weight=\"700\">D</text></svg>",
   "choices": [
    {
     "text": "(−3; −2)",
     "error": "read",
     "why": "Перепутал порядок координат: сначала x, потом y"
    },
    {
     "text": "(2; −3)",
     "error": "rule",
     "why": "Ошибка в знаке x"
    },
    {
     "text": "(−2; −3)",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "(−2; 3)",
     "error": "rule",
     "why": "Ошибка в знаке y"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "geo",
   "programCodes": "6.3.2.5",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Точка A имеет координаты (3; −2). Какие координаты у точки, симметричной ей относительно оси OX?",
   "figure": null,
   "choices": [
    {
     "text": "(−3; −2)",
     "error": "concept",
     "why": "Взял симметрию относительно оси OY"
    },
    {
     "text": "(3; 2)",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "(−3; 2)",
     "error": "concept",
     "why": "Взял симметрию относительно начала координат"
    },
    {
     "text": "(2; 3)",
     "error": "read",
     "why": "Поменял координаты местами"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "geo",
   "programCodes": "6.3.3.3",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Радиус окружности равен 5 см. Найдите длину окружности (π ≈ 3,14).",
   "figure": null,
   "choices": [
    {
     "text": "78,5 см",
     "error": "concept",
     "why": "Посчитал площадь круга вместо длины окружности"
    },
    {
     "text": "15,7 см",
     "error": "rule",
     "why": "Забыл умножить на 2: π · r"
    },
    {
     "text": "314 см",
     "error": "place",
     "why": "Неверно поставил запятую"
    },
    {
     "text": "31,4 см",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 19,
   "topic": "stat",
   "programCodes": "6.4.3.1, 6.4.3.2",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Найдите медиану ряда: 2, 8, 5, 8, 7.",
   "figure": null,
   "choices": [
    {
     "text": "7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "5",
     "error": "rule",
     "why": "Взял среднее число, не упорядочив ряд"
    },
    {
     "text": "8",
     "error": "concept",
     "why": "Нашёл моду вместо медианы"
    },
    {
     "text": "6",
     "error": "concept",
     "why": "Нашёл среднее арифметическое вместо медианы"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "stat",
   "programCodes": "6.4.2.1",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "logic",
   "question": "Сколько различных двузначных чисел можно составить из цифр 1, 2, 3, если цифры могут повторяться?",
   "figure": null,
   "choices": [
    {
     "text": "6",
     "error": "read",
     "why": "Учёл только числа без повторяющихся цифр"
    },
    {
     "text": "3",
     "error": "concept",
     "why": "Посчитал количество цифр"
    },
    {
     "text": "9",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "12",
     "error": "rule",
     "why": "Сложил варианты, а не умножил"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "word",
   "programCodes": "6.5.1.5",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Турист шёл 2 часа со скоростью 6 км/ч, а затем 3 часа со скоростью 4 км/ч. Найдите его среднюю скорость на всём пути.",
   "figure": null,
   "choices": [
    {
     "text": "5 км/ч",
     "error": "concept",
     "why": "Нашёл среднее арифметическое скоростей"
    },
    {
     "text": "4,8 км/ч",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "24 км",
     "error": "read",
     "why": "Назвал весь путь, а не скорость"
    },
    {
     "text": "10 км/ч",
     "error": "rule",
     "why": "Сложил скорости"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "word",
   "programCodes": "6.5.1.6",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "logic",
   "question": "В двух пачках 50 тетрадей. Во второй пачке на 8 тетрадей больше, чем в первой. Сколько тетрадей в первой пачке?",
   "figure": null,
   "choices": [
    {
     "text": "29",
     "error": "read",
     "why": "Нашёл количество во второй пачке"
    },
    {
     "text": "25",
     "error": "concept",
     "why": "Разделил поровну, не учтя разницу"
    },
    {
     "text": "42",
     "error": "rule",
     "why": "Вычел 8 из 50 и не разделил на 2"
    },
    {
     "text": "21",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 23,
   "topic": "word",
   "programCodes": "6.5.2.10, 6.5.2.11",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "visual",
   "question": "По графику прямой пропорциональности определите стоимость 5 кг товара.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 300\" width=\"440\" height=\"300\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"440\" height=\"300\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"60.0\" y1=\"250\" x2=\"60.0\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"60.0\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"118.3\" y1=\"250\" x2=\"118.3\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"118.3\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"176.7\" y1=\"250\" x2=\"176.7\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"176.7\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"235.0\" y1=\"250\" x2=\"235.0\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"235.0\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"293.3\" y1=\"250\" x2=\"293.3\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"293.3\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"351.7\" y1=\"250\" x2=\"351.7\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"351.7\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"410.0\" y1=\"250\" x2=\"410.0\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"410.0\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">6</text><line x1=\"60\" y1=\"250.0\" x2=\"410\" y2=\"250.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"254.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"60\" y1=\"228.0\" x2=\"410\" y2=\"228.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"232.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"60\" y1=\"206.0\" x2=\"410\" y2=\"206.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"210.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"60\" y1=\"184.0\" x2=\"410\" y2=\"184.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"188.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"60\" y1=\"162.0\" x2=\"410\" y2=\"162.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"166.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"60\" y1=\"140.0\" x2=\"410\" y2=\"140.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"144.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"60\" y1=\"118.0\" x2=\"410\" y2=\"118.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"122.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">6</text><line x1=\"60\" y1=\"96.0\" x2=\"410\" y2=\"96.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"100.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">7</text><line x1=\"60\" y1=\"74.0\" x2=\"410\" y2=\"74.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"78.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">8</text><line x1=\"60\" y1=\"52.0\" x2=\"410\" y2=\"52.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"56.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">9</text><line x1=\"60\" y1=\"30.0\" x2=\"410\" y2=\"30.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"34.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">10</text><line x1=\"60\" y1=\"250\" x2=\"414\" y2=\"250\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"60\" y1=\"250\" x2=\"60\" y2=\"26\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"60\" y1=\"250\" x2=\"410.0\" y2=\"52.0\" stroke=\"#2f6fde\" stroke-width=\"3\"/><text x=\"410.0\" y=\"284.0\" font-size=\"13\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">масса, кг</text><text x=\"66.0\" y=\"20.0\" font-size=\"13\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"400\">стоимость, сотни ₸</text></svg>",
   "choices": [
    {
     "text": "750 ₸",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "500 ₸",
     "error": "read",
     "why": "Взял число по оси масс вместо стоимости"
    },
    {
     "text": "650 ₸",
     "error": "rule",
     "why": "Прибавил к стоимости 4 кг одну клетку, а не 150 ₸"
    },
    {
     "text": "900 ₸",
     "error": "read",
     "why": "Прочитал значение для 6 кг"
    }
   ],
   "correctIndex": 0
  }
 ]
};
