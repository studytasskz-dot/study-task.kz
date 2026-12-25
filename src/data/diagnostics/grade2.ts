// Банк диагностики 2 класса. Источник тем: Темы 2 класса: Типовая учебная программа «Математика» 1–4 кл. РК; формулировки и коды целей по 2 классу составлены по общепринятому курсу, текст программы не сверен
import type { DiagData } from '../../shared/diagnostic';

export const DIAG2: DiagData = {
 "version": 1,
 "grade": 2,
 "keyTopics": [
  "num",
  "addsub",
  "mul",
  "expr",
  "word"
 ],
 "title": "Диагностика знаний, 2 класс",
 "durationMin": 20,
 "source": "Темы 2 класса: Типовая учебная программа «Математика» 1–4 кл. РК; формулировки и коды целей по 2 классу составлены по общепринятому курсу, текст программы не сверен",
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
  "num": {
   "name": "Числа до 100",
   "tip": "Раскладывать число на десятки и единицы: 74 = 7 дес. + 4 ед. Считать десятками и называть число перед и после."
  },
  "addsub": {
   "name": "Сложение и вычитание до 100",
   "tip": "Писать в столбик: единицы под единицами. Если единиц больше 9 — «десяток в уме». Вычитание проверять сложением."
  },
  "mul": {
   "name": "Умножение и деление",
   "tip": "Умножение — это одинаковые слагаемые: 6 + 6 + 6 = 6 · 3. Учить таблицу на 2, 3, 4, 5 по одной строчке в день."
  },
  "expr": {
   "name": "Выражения и уравнения",
   "tip": "Сначала действия в скобках, потом умножение, потом сложение и вычитание. В уравнении спрашивать: «Что неизвестно: слагаемое, уменьшаемое?»"
  },
  "meas": {
   "name": "Величины и время",
   "tip": "Выучить: 1 дм = 10 см, 1 ч = 60 мин. Часы читать так: короткая стрелка — часы, длинная — минуты."
  },
  "geo": {
   "name": "Геометрия",
   "tip": "Периметр — сумма длин всех сторон. Начало линейки — это ноль, а не единица."
  },
  "word": {
   "name": "Задачи",
   "tip": "Читать задачу два раза, подчёркивать вопрос, рисовать схему. Для «на … больше» — сложение, «на … меньше» — вычитание."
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
   "topic": "num",
   "programCodes": "математика 2: числа до 100",
   "difficulty": 1,
   "expectedSec": 35,
   "skill": "concept",
   "question": "Запишите число: 7 десятков и 4 единицы.",
   "figure": null,
   "choices": [
    {
     "text": "47",
     "error": "place",
     "why": "Десятки и единицы поменяны местами"
    },
    {
     "text": "74",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "704",
     "error": "place",
     "why": "Записал 7 сотен или добавил лишний ноль"
    },
    {
     "text": "11",
     "error": "rule",
     "why": "Сложил числа 7 и 4"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "num",
   "programCodes": "математика 2: числа до 100",
   "difficulty": 1,
   "expectedSec": 35,
   "skill": "concept",
   "question": "Какое число стоит перед числом 60?",
   "figure": null,
   "choices": [
    {
     "text": "61",
     "error": "read",
     "why": "Назвал следующее число"
    },
    {
     "text": "50",
     "error": "concept",
     "why": "Назвал число на десяток меньше"
    },
    {
     "text": "69",
     "error": "place",
     "why": "Перепутал порядок цифр в числе"
    },
    {
     "text": "59",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 3,
   "topic": "num",
   "programCodes": "математика 2: сравнение чисел",
   "difficulty": 1,
   "expectedSec": 40,
   "skill": "concept",
   "question": "Какое из чисел самое большое: 58, 85, 49, 94?",
   "figure": null,
   "choices": [
    {
     "text": "94",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "85",
     "error": "concept",
     "why": "Сравнил только единицы"
    },
    {
     "text": "58",
     "error": "concept",
     "why": "Решил, что цифра 8 делает число большим"
    },
    {
     "text": "49",
     "error": "concept",
     "why": "Сравнил только десятки у первых двух чисел"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "num",
   "programCodes": "математика 2: разряды",
   "difficulty": 2,
   "expectedSec": 45,
   "skill": "concept",
   "question": "Сколько десятков в числе 63?",
   "figure": null,
   "choices": [
    {
     "text": "3",
     "error": "concept",
     "why": "Назвал число единиц"
    },
    {
     "text": "63",
     "error": "concept",
     "why": "Назвал всё число"
    },
    {
     "text": "6",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "9",
     "error": "rule",
     "why": "Сложил цифры числа"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "addsub",
   "programCodes": "математика 2: сложение до 100",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "calc",
   "question": "Вычислите: 38 + 27",
   "figure": null,
   "choices": [
    {
     "text": "55",
     "error": "calc",
     "why": "Не прибавил десяток в уме"
    },
    {
     "text": "65",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "515",
     "error": "place",
     "why": "Записал 3 + 2 = 5 и 8 + 7 = 15 рядом"
    },
    {
     "text": "75",
     "error": "calc",
     "why": "Прибавил лишний десяток"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "addsub",
   "programCodes": "математика 2: вычитание до 100",
   "difficulty": 2,
   "expectedSec": 55,
   "skill": "calc",
   "question": "Вычислите: 52 − 17",
   "figure": null,
   "choices": [
    {
     "text": "45",
     "error": "rule",
     "why": "Из большей цифры вычитал меньшую в каждом разряде"
    },
    {
     "text": "34",
     "error": "calc",
     "why": "Ошибка при вычитании единиц"
    },
    {
     "text": "69",
     "error": "rule",
     "why": "Сложил числа вместо вычитания"
    },
    {
     "text": "35",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 7,
   "topic": "addsub",
   "programCodes": "математика 2: вычитание до 100",
   "difficulty": 2,
   "expectedSec": 55,
   "skill": "calc",
   "question": "Вычислите: 100 − 36",
   "figure": null,
   "choices": [
    {
     "text": "64",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "74",
     "error": "calc",
     "why": "Не занял десяток при вычитании"
    },
    {
     "text": "66",
     "error": "calc",
     "why": "Ошибка при вычитании единиц"
    },
    {
     "text": "136",
     "error": "rule",
     "why": "Сложил числа вместо вычитания"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "addsub",
   "programCodes": "математика 2: обратные действия",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "logic",
   "question": "Задумали число, прибавили 24 и получили 71. Какое число задумали?",
   "figure": null,
   "choices": [
    {
     "text": "95",
     "error": "rule",
     "why": "Сложил 71 и 24 вместо вычитания"
    },
    {
     "text": "57",
     "error": "calc",
     "why": "Ошибка при вычитании десятков"
    },
    {
     "text": "47",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "37",
     "error": "calc",
     "why": "Ошибка при вычитании единиц"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "mul",
   "programCodes": "математика 2: смысл умножения",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "concept",
   "question": "Замените сумму произведением: 6 + 6 + 6 + 6",
   "figure": null,
   "choices": [
    {
     "text": "6 · 6",
     "error": "concept",
     "why": "Повторил слагаемое вместо подсчёта слагаемых"
    },
    {
     "text": "6 · 4",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "4 · 4",
     "error": "concept",
     "why": "Взял число слагаемых как повторяющееся слагаемое"
    },
    {
     "text": "6 + 4",
     "error": "concept",
     "why": "Заменил сумму суммой"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "mul",
   "programCodes": "математика 2: табличное умножение",
   "difficulty": 1,
   "expectedSec": 35,
   "skill": "calc",
   "question": "Вычислите: 3 · 7",
   "figure": null,
   "choices": [
    {
     "text": "10",
     "error": "rule",
     "why": "Сложил числа вместо умножения"
    },
    {
     "text": "24",
     "error": "calc",
     "why": "Ошибка в таблице умножения"
    },
    {
     "text": "18",
     "error": "calc",
     "why": "Ошибка в таблице умножения"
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
   "id": 11,
   "topic": "mul",
   "programCodes": "математика 2: табличное деление",
   "difficulty": 2,
   "expectedSec": 45,
   "skill": "calc",
   "question": "Вычислите: 18 : 3",
   "figure": null,
   "choices": [
    {
     "text": "6",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "15",
     "error": "rule",
     "why": "Вычел 3 из 18"
    },
    {
     "text": "54",
     "error": "rule",
     "why": "Умножил вместо деления"
    },
    {
     "text": "5",
     "error": "calc",
     "why": "Ошибка в таблице умножения"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "mul",
   "programCodes": "математика 2: кратное сравнение",
   "difficulty": 2,
   "expectedSec": 55,
   "skill": "concept",
   "question": "Во сколько раз 20 больше, чем 5?",
   "figure": null,
   "choices": [
    {
     "text": "на 15",
     "error": "read",
     "why": "Нашёл разность вместо кратного отношения"
    },
    {
     "text": "в 100 раз",
     "error": "rule",
     "why": "Умножил числа"
    },
    {
     "text": "в 4 раза",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "в 25 раз",
     "error": "rule",
     "why": "Сложил числа"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "expr",
   "programCodes": "математика 2: порядок действий",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Найдите значение выражения: 30 − 4 · 5",
   "figure": null,
   "choices": [
    {
     "text": "130",
     "error": "order",
     "why": "Вычитал раньше умножения"
    },
    {
     "text": "10",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "5",
     "error": "calc",
     "why": "Ошибка при делении или вычитании"
    },
    {
     "text": "20",
     "error": "calc",
     "why": "Вычел 10 вместо произведения"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "expr",
   "programCodes": "математика 2: скобки",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Найдите значение выражения: 12 − (5 + 3)",
   "figure": null,
   "choices": [
    {
     "text": "10",
     "error": "order",
     "why": "Игнорировал скобки: 12 − 5 + 3"
    },
    {
     "text": "14",
     "error": "rule",
     "why": "Прибавил вместо вычитания"
    },
    {
     "text": "20",
     "error": "rule",
     "why": "Сложил все три числа"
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
   "id": 15,
   "topic": "expr",
   "programCodes": "математика 2: уравнения",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Решите уравнение: x + 18 = 50",
   "figure": null,
   "choices": [
    {
     "text": "x = 32",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x = 68",
     "error": "rule",
     "why": "Сложил числа вместо вычитания слагаемого"
    },
    {
     "text": "x = 42",
     "error": "calc",
     "why": "Ошибка при вычитании десятков"
    },
    {
     "text": "x = 33",
     "error": "calc",
     "why": "Ошибка при вычитании единиц"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "meas",
   "programCodes": "математика 2: единицы длины",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "calc",
   "question": "Выразите в сантиметрах: 3 дм 5 см.",
   "figure": null,
   "choices": [
    {
     "text": "8 см",
     "error": "rule",
     "why": "Сложил числа 3 и 5"
    },
    {
     "text": "305 см",
     "error": "place",
     "why": "Решил, что 1 дм = 100 см"
    },
    {
     "text": "35 см",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "350 см",
     "error": "place",
     "why": "Решил, что 5 см — это 50 см"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "meas",
   "programCodes": "математика 2: время",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "visual",
   "question": "Который час показывают часы?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"240\" height=\"240\" rx=\"14\" fill=\"#ffffff\"/><circle cx=\"120\" cy=\"120\" r=\"100\" fill=\"#f6f8fd\" stroke=\"#1d2433\" stroke-width=\"3\"/><line x1=\"120.0\" y1=\"32.0\" x2=\"120.0\" y2=\"20.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"129.9\" y1=\"25.5\" x2=\"130.5\" y2=\"20.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"139.8\" y1=\"27.1\" x2=\"140.8\" y2=\"22.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"149.4\" y1=\"29.6\" x2=\"150.9\" y2=\"24.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"158.6\" y1=\"33.2\" x2=\"160.7\" y2=\"28.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"43.8\" x2=\"170.0\" y2=\"33.4\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"175.8\" y1=\"43.1\" x2=\"178.8\" y2=\"39.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"183.6\" y1=\"49.4\" x2=\"186.9\" y2=\"45.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"190.6\" y1=\"56.4\" x2=\"194.3\" y2=\"53.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"196.9\" y1=\"64.2\" x2=\"200.9\" y2=\"61.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"196.2\" y1=\"76.0\" x2=\"206.6\" y2=\"70.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"206.8\" y1=\"81.4\" x2=\"211.4\" y2=\"79.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"210.4\" y1=\"90.6\" x2=\"215.1\" y2=\"89.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"212.9\" y1=\"100.2\" x2=\"217.8\" y2=\"99.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"214.5\" y1=\"110.1\" x2=\"219.5\" y2=\"109.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"208.0\" y1=\"120.0\" x2=\"220.0\" y2=\"120.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"214.5\" y1=\"129.9\" x2=\"219.5\" y2=\"130.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"212.9\" y1=\"139.8\" x2=\"217.8\" y2=\"140.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"210.4\" y1=\"149.4\" x2=\"215.1\" y2=\"150.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"206.8\" y1=\"158.6\" x2=\"211.4\" y2=\"160.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"196.2\" y1=\"164.0\" x2=\"206.6\" y2=\"170.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"196.9\" y1=\"175.8\" x2=\"200.9\" y2=\"178.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"190.6\" y1=\"183.6\" x2=\"194.3\" y2=\"186.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"183.6\" y1=\"190.6\" x2=\"186.9\" y2=\"194.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"175.8\" y1=\"196.9\" x2=\"178.8\" y2=\"200.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"196.2\" x2=\"170.0\" y2=\"206.6\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"158.6\" y1=\"206.8\" x2=\"160.7\" y2=\"211.4\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"149.4\" y1=\"210.4\" x2=\"150.9\" y2=\"215.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"139.8\" y1=\"212.9\" x2=\"140.8\" y2=\"217.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"129.9\" y1=\"214.5\" x2=\"130.5\" y2=\"219.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"120.0\" y1=\"208.0\" x2=\"120.0\" y2=\"220.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"110.1\" y1=\"214.5\" x2=\"109.5\" y2=\"219.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"100.2\" y1=\"212.9\" x2=\"99.2\" y2=\"217.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"90.6\" y1=\"210.4\" x2=\"89.1\" y2=\"215.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"81.4\" y1=\"206.8\" x2=\"79.3\" y2=\"211.4\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"76.0\" y1=\"196.2\" x2=\"70.0\" y2=\"206.6\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"64.2\" y1=\"196.9\" x2=\"61.2\" y2=\"200.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"56.4\" y1=\"190.6\" x2=\"53.1\" y2=\"194.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"49.4\" y1=\"183.6\" x2=\"45.7\" y2=\"186.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"43.1\" y1=\"175.8\" x2=\"39.1\" y2=\"178.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"43.8\" y1=\"164.0\" x2=\"33.4\" y2=\"170.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"33.2\" y1=\"158.6\" x2=\"28.6\" y2=\"160.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"29.6\" y1=\"149.4\" x2=\"24.9\" y2=\"150.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"27.1\" y1=\"139.8\" x2=\"22.2\" y2=\"140.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"25.5\" y1=\"129.9\" x2=\"20.5\" y2=\"130.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"32.0\" y1=\"120.0\" x2=\"20.0\" y2=\"120.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"25.5\" y1=\"110.1\" x2=\"20.5\" y2=\"109.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"27.1\" y1=\"100.2\" x2=\"22.2\" y2=\"99.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"29.6\" y1=\"90.6\" x2=\"24.9\" y2=\"89.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"33.2\" y1=\"81.4\" x2=\"28.6\" y2=\"79.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"43.8\" y1=\"76.0\" x2=\"33.4\" y2=\"70.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"43.1\" y1=\"64.2\" x2=\"39.1\" y2=\"61.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"49.4\" y1=\"56.4\" x2=\"45.7\" y2=\"53.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"56.4\" y1=\"49.4\" x2=\"53.1\" y2=\"45.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"64.2\" y1=\"43.1\" x2=\"61.2\" y2=\"39.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"76.0\" y1=\"43.8\" x2=\"70.0\" y2=\"33.4\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"81.4\" y1=\"33.2\" x2=\"79.3\" y2=\"28.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"90.6\" y1=\"29.6\" x2=\"89.1\" y2=\"24.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"100.2\" y1=\"27.1\" x2=\"99.2\" y2=\"22.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"110.1\" y1=\"25.5\" x2=\"109.5\" y2=\"20.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"156.0\" y=\"63.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">1</text><text x=\"182.4\" y=\"90.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">2</text><text x=\"192.0\" y=\"126.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">3</text><text x=\"182.4\" y=\"162.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">4</text><text x=\"156.0\" y=\"188.4\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">5</text><text x=\"120.0\" y=\"198.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">6</text><text x=\"84.0\" y=\"188.4\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">7</text><text x=\"57.6\" y=\"162.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">8</text><text x=\"48.0\" y=\"126.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">9</text><text x=\"57.6\" y=\"90.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">10</text><text x=\"84.0\" y=\"63.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">11</text><text x=\"120.0\" y=\"54.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">12</text><line x1=\"120\" y1=\"120\" x2=\"72.0\" y2=\"139.9\" stroke=\"#1d2433\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"120\" x2=\"198.0\" y2=\"120.0\" stroke=\"#2f6fde\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"120\" cy=\"120\" r=\"5\" fill=\"#1d2433\"/></svg>",
   "choices": [
    {
     "text": "3 ч 40 мин",
     "error": "read",
     "why": "Перепутал стрелки: короткая — часы, длинная — минуты"
    },
    {
     "text": "8 ч 15 мин",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "8 ч 3 мин",
     "error": "concept",
     "why": "Прочитал цифру 3 как число минут"
    },
    {
     "text": "9 ч 15 мин",
     "error": "concept",
     "why": "Назвал следующий час"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "meas",
   "programCodes": "математика 2: время",
   "difficulty": 2,
   "expectedSec": 55,
   "skill": "calc",
   "question": "Сколько минут в 1 часе 20 минутах?",
   "figure": null,
   "choices": [
    {
     "text": "120 мин",
     "error": "place",
     "why": "Решил, что 1 час = 100 минут"
    },
    {
     "text": "21 мин",
     "error": "rule",
     "why": "Сложил числа 1 и 20"
    },
    {
     "text": "30 мин",
     "error": "rule",
     "why": "Решил, что 1 час = 10 минут"
    },
    {
     "text": "80 мин",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 19,
   "topic": "meas",
   "programCodes": "математика 2: деньги",
   "difficulty": 2,
   "expectedSec": 65,
   "skill": "logic",
   "question": "У Алии 2 монеты по 10 тенге и 3 монеты по 5 тенге. Сколько всего тенге у Алии?",
   "figure": null,
   "choices": [
    {
     "text": "35 тенге",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "5 тенге",
     "error": "rule",
     "why": "Посчитал количество монет"
    },
    {
     "text": "25 тенге",
     "error": "calc",
     "why": "Ошибка: учёл только часть монет"
    },
    {
     "text": "50 тенге",
     "error": "calc",
     "why": "Принял все пять монет за десятитенговые"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "geo",
   "programCodes": "математика 2: периметр",
   "difficulty": 1,
   "expectedSec": 55,
   "skill": "visual",
   "question": "Найдите периметр прямоугольника.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 156\" width=\"240\" height=\"156\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"240\" height=\"156\" rx=\"14\" fill=\"#ffffff\"/><rect x=\"60\" y=\"30\" width=\"110\" height=\"66\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><text x=\"115.0\" y=\"124.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">5 см</text><text x=\"48.0\" y=\"68.0\" font-size=\"16\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">3 см</text></svg>",
   "choices": [
    {
     "text": "15 см",
     "error": "concept",
     "why": "Нашёл площадь, а не периметр"
    },
    {
     "text": "8 см",
     "error": "rule",
     "why": "Сложил только две соседние стороны"
    },
    {
     "text": "16 см",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "13 см",
     "error": "calc",
     "why": "Сложил три стороны вместо четырёх"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "geo",
   "programCodes": "математика 2: измерение длины",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "visual",
   "question": "Найдите длину отрезка с помощью линейки.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 150\" width=\"480\" height=\"150\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"480\" height=\"150\" rx=\"14\" fill=\"#ffffff\"/><rect x=\"20\" y=\"80\" width=\"452\" height=\"44\" rx=\"4\" fill=\"#fdf3d0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"30\" y1=\"80\" x2=\"30\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"30.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">0</text><line x1=\"66\" y1=\"80\" x2=\"66\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"66.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">1</text><line x1=\"102\" y1=\"80\" x2=\"102\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"102.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">2</text><line x1=\"138\" y1=\"80\" x2=\"138\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"138.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">3</text><line x1=\"174\" y1=\"80\" x2=\"174\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"174.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">4</text><line x1=\"210\" y1=\"80\" x2=\"210\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"210.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">5</text><line x1=\"246\" y1=\"80\" x2=\"246\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"246.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">6</text><line x1=\"282\" y1=\"80\" x2=\"282\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"282.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">7</text><line x1=\"318\" y1=\"80\" x2=\"318\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"318.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">8</text><line x1=\"354\" y1=\"80\" x2=\"354\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"354.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">9</text><line x1=\"390\" y1=\"80\" x2=\"390\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"390.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">10</text><line x1=\"426\" y1=\"80\" x2=\"426\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"426.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">11</text><line x1=\"462\" y1=\"80\" x2=\"462\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"462.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">12</text><line x1=\"138\" y1=\"50\" x2=\"354\" y2=\"50\" stroke=\"#2f6fde\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"138\" y1=\"40\" x2=\"138\" y2=\"80\" stroke=\"#2f6fde\" stroke-dasharray=\"4 3\"/><line x1=\"354\" y1=\"40\" x2=\"354\" y2=\"80\" stroke=\"#2f6fde\" stroke-dasharray=\"4 3\"/><text x=\"246.0\" y=\"30.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">? см</text></svg>",
   "choices": [
    {
     "text": "9 см",
     "error": "read",
     "why": "Прочитал только конец отрезка"
    },
    {
     "text": "6 см",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3 см",
     "error": "read",
     "why": "Прочитал только начало отрезка"
    },
    {
     "text": "12 см",
     "error": "rule",
     "why": "Сложил начало и конец отрезка"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "word",
   "programCodes": "математика 2: составные задачи",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "logic",
   "question": "Было 45 яблок. Утром продали 18 яблок, а вечером 12. Сколько яблок осталось?",
   "figure": null,
   "choices": [
    {
     "text": "51",
     "error": "rule",
     "why": "Сложил 45 и 18 и вычел 12"
    },
    {
     "text": "27",
     "error": "read",
     "why": "Учёл только утренние продажи"
    },
    {
     "text": "25",
     "error": "calc",
     "why": "Ошибка при вычитании"
    },
    {
     "text": "15",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 23,
   "topic": "word",
   "programCodes": "математика 2: задачи на разностное сравнение",
   "difficulty": 3,
   "expectedSec": 80,
   "skill": "logic",
   "question": "В вазе 5 красных тюльпанов, а жёлтых на 3 больше, чем красных. Сколько всего тюльпанов в вазе?",
   "figure": null,
   "choices": [
    {
     "text": "13",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "8",
     "error": "read",
     "why": "Нашёл только число жёлтых тюльпанов"
    },
    {
     "text": "7",
     "error": "calc",
     "why": "Вычел 3 вместо прибавления, а потом сложил"
    },
    {
     "text": "15",
     "error": "rule",
     "why": "Прибавил 3 к сумме 5 + 5 + 5"
    }
   ],
   "correctIndex": 0
  }
 ]
};
