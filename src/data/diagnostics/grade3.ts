// Банк диагностики 3 класса. Источник тем: Темы 3 класса: Типовая учебная программа «Математика» 1–4 кл. РК; формулировки и коды целей по 3 классу составлены по общепринятому курсу, текст программы не сверен
import type { DiagData } from '../../shared/diagnostic';

export const DIAG3: DiagData = {
 "version": 1,
 "grade": 3,
 "keyTopics": [
  "num",
  "addsub",
  "muldiv",
  "expr",
  "word"
 ],
 "title": "Диагностика знаний, 3 класс",
 "durationMin": 24,
 "source": "Темы 3 класса: Типовая учебная программа «Математика» 1–4 кл. РК; формулировки и коды целей по 3 классу составлены по общепринятому курсу, текст программы не сверен",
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
   "name": "Числа до 1000 и разряды",
   "tip": "Записывать число в таблицу «сотни — десятки — единицы». Читать число по разрядам вслух и проверять, нет ли пропущенного нуля."
  },
  "addsub": {
   "name": "Письменное сложение и вычитание",
   "tip": "Писать числа в столбик, разряд под разрядом. Помнить про «десяток в уме» и проверять вычитание сложением."
  },
  "muldiv": {
   "name": "Умножение и деление",
   "tip": "Каждый день повторять таблицу умножения по 5–10 примеров. Деление проверять умножением; остаток всегда меньше делителя."
  },
  "expr": {
   "name": "Выражения и уравнения",
   "tip": "Подчёркивать действия в скобках и умножение/деление перед сложением/вычитанием. В уравнении называть неизвестный компонент и вспоминать правило."
  },
  "frac": {
   "name": "Доли",
   "tip": "Рисовать фигуру и делить её на равные части. Доля — это одна из равных частей: 1/4 значит «разделить на 4»."
  },
  "meas": {
   "name": "Величины и время",
   "tip": "Выписать таблицу: 1 м = 100 см, 1 ч = 60 мин. Часы читать так: короткая стрелка — часы, длинная — минуты."
  },
  "geo": {
   "name": "Геометрия",
   "tip": "Периметр — сумма всех сторон, площадь — сколько клеточек внутри. Подписывать единицы: см и см²."
  },
  "word": {
   "name": "Текстовые задачи",
   "tip": "Читать задачу дважды, рисовать схему-полоску, записывать вопрос. Ответ проверять: подходит ли он к условию."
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
   "programCodes": "математика 3: числа до 1000",
   "difficulty": 1,
   "expectedSec": 40,
   "skill": "concept",
   "question": "Запишите число: 6 сотен, 4 десятка и 5 единиц.",
   "figure": null,
   "choices": [
    {
     "text": "654",
     "error": "place",
     "why": "Десятки и единицы поменяны местами"
    },
    {
     "text": "645",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "6 045",
     "error": "place",
     "why": "Десятки записаны как сотни: лишний ноль"
    },
    {
     "text": "465",
     "error": "place",
     "why": "Сотни и десятки поменяны местами"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "num",
   "programCodes": "математика 3: разрядный состав",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "concept",
   "question": "Сколько всего десятков в числе 370?",
   "figure": null,
   "choices": [
    {
     "text": "7",
     "error": "concept",
     "why": "Назвал цифру разряда десятков, а не число десятков"
    },
    {
     "text": "370",
     "error": "concept",
     "why": "Назвал само число"
    },
    {
     "text": "3",
     "error": "concept",
     "why": "Назвал число сотен"
    },
    {
     "text": "37",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 3,
   "topic": "num",
   "programCodes": "математика 3: числа до 1000",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "logic",
   "question": "Назовите наибольшее трёхзначное число, в записи которого все цифры разные.",
   "figure": null,
   "choices": [
    {
     "text": "987",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "999",
     "error": "read",
     "why": "Не заметил условие «цифры разные»"
    },
    {
     "text": "998",
     "error": "concept",
     "why": "В записи две одинаковые цифры"
    },
    {
     "text": "789",
     "error": "rule",
     "why": "Взял самые большие цифры, но расставил по возрастанию"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "num",
   "programCodes": "математика 3: сравнение чисел",
   "difficulty": 1,
   "expectedSec": 55,
   "skill": "concept",
   "question": "Расставьте числа в порядке возрастания: 305, 350, 53, 503.",
   "figure": null,
   "choices": [
    {
     "text": "53, 305, 503, 350",
     "error": "concept",
     "why": "Неверно сравнил числа с одинаковой цифрой сотен"
    },
    {
     "text": "503, 350, 305, 53",
     "error": "read",
     "why": "Расставил в порядке убывания"
    },
    {
     "text": "53, 305, 350, 503",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "305, 350, 503, 53",
     "error": "rule",
     "why": "Решил, что 53 больше, потому что цифра 5 в начале"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "addsub",
   "programCodes": "математика 3: сложение в пределах 1000",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Вычислите: 346 + 278",
   "figure": null,
   "choices": [
    {
     "text": "614",
     "error": "calc",
     "why": "Не прибавил десяток в уме при сложении единиц"
    },
    {
     "text": "624",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "524",
     "error": "calc",
     "why": "Не прибавил сотню в уме при сложении десятков"
    },
    {
     "text": "724",
     "error": "calc",
     "why": "Прибавил лишнюю сотню"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "addsub",
   "programCodes": "математика 3: вычитание в пределах 1000",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Вычислите: 700 − 358",
   "figure": null,
   "choices": [
    {
     "text": "458",
     "error": "rule",
     "why": "В каждом разряде вычитал из большей цифры меньшую"
    },
    {
     "text": "352",
     "error": "calc",
     "why": "Не занял десяток при вычитании единиц"
    },
    {
     "text": "442",
     "error": "calc",
     "why": "Не занял сотню при вычитании десятков"
    },
    {
     "text": "342",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 7,
   "topic": "addsub",
   "programCodes": "математика 3: обратные действия",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "logic",
   "question": "Если к задуманному числу прибавить 145, получится 502. Какое число задумали?",
   "figure": null,
   "choices": [
    {
     "text": "357",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "647",
     "error": "rule",
     "why": "Прибавил 145 к 502 вместо вычитания"
    },
    {
     "text": "367",
     "error": "calc",
     "why": "Ошибка при вычитании десятков"
    },
    {
     "text": "347",
     "error": "calc",
     "why": "Ошибка при вычитании единиц"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "muldiv",
   "programCodes": "математика 3: табличное деление",
   "difficulty": 1,
   "expectedSec": 40,
   "skill": "calc",
   "question": "Вычислите: 54 : 6",
   "figure": null,
   "choices": [
    {
     "text": "8",
     "error": "calc",
     "why": "Ошибка в таблице умножения: 6 · 8 = 48"
    },
    {
     "text": "7",
     "error": "calc",
     "why": "Ошибка в таблице умножения: 6 · 7 = 42"
    },
    {
     "text": "9",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "48",
     "error": "rule",
     "why": "Вычел 6 из 54"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "muldiv",
   "programCodes": "математика 3: внетабличное умножение",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Вычислите: 23 · 4",
   "figure": null,
   "choices": [
    {
     "text": "812",
     "error": "place",
     "why": "Записал 8 десятков и 12 единиц рядом без сложения"
    },
    {
     "text": "92",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "82",
     "error": "calc",
     "why": "Не прибавил десяток от 3 · 4 = 12"
    },
    {
     "text": "27",
     "error": "rule",
     "why": "Сложил числа вместо умножения"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "muldiv",
   "programCodes": "математика 3: деление с остатком",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "concept",
   "question": "Выполните деление с остатком: 85 : 9",
   "figure": null,
   "choices": [
    {
     "text": "9 (остаток 13)",
     "error": "rule",
     "why": "Остаток получился больше делителя, значит частное мало"
    },
    {
     "text": "8 (остаток 13)",
     "error": "rule",
     "why": "Остаток больше делителя: частное можно увеличить"
    },
    {
     "text": "10 (остаток 4)",
     "error": "calc",
     "why": "Ошибка в таблице: 9 · 10 = 90 больше 85"
    },
    {
     "text": "9 (остаток 4)",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 11,
   "topic": "muldiv",
   "programCodes": "математика 3: кратное сравнение",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Во сколько раз 48 больше, чем 6?",
   "figure": null,
   "choices": [
    {
     "text": "в 8 раз",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "на 42",
     "error": "read",
     "why": "Нашёл разность, а не кратное отношение"
    },
    {
     "text": "в 288 раз",
     "error": "rule",
     "why": "Умножил числа вместо деления"
    },
    {
     "text": "в 54 раза",
     "error": "rule",
     "why": "Сложил числа"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "expr",
   "programCodes": "математика 3: порядок действий",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Найдите значение выражения: 40 − 5 · 6 + 12",
   "figure": null,
   "choices": [
    {
     "text": "222",
     "error": "order",
     "why": "Выполнял действия слева направо, не учтя порядок: умножение раньше"
    },
    {
     "text": "18",
     "error": "calc",
     "why": "Вычел 12 вместо прибавления"
    },
    {
     "text": "22",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "32",
     "error": "calc",
     "why": "Ошибка при умножении: 5 · 6 = 40"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "expr",
   "programCodes": "математика 3: уравнения",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Решите уравнение: x + 148 = 400",
   "figure": null,
   "choices": [
    {
     "text": "x = 548",
     "error": "rule",
     "why": "Сложил числа вместо вычитания слагаемого"
    },
    {
     "text": "x = 252",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x = 352",
     "error": "calc",
     "why": "Ошибка при вычитании сотен"
    },
    {
     "text": "x = 262",
     "error": "calc",
     "why": "Ошибка при вычитании десятков"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "expr",
   "programCodes": "математика 3: уравнения",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Решите уравнение: 6 · x = 54",
   "figure": null,
   "choices": [
    {
     "text": "x = 324",
     "error": "rule",
     "why": "Умножил вместо деления"
    },
    {
     "text": "x = 48",
     "error": "rule",
     "why": "Вычел 6 из 54"
    },
    {
     "text": "x = 8",
     "error": "calc",
     "why": "Ошибка в таблице умножения"
    },
    {
     "text": "x = 9",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 15,
   "topic": "frac",
   "programCodes": "математика 3: доли",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "visual",
   "question": "Какая часть круга закрашена?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"240\" height=\"240\" rx=\"14\" fill=\"#ffffff\"/><path d=\"M 120 120 L 120.0 30.0 A 90 90 0 0 1 183.6 56.4 Z\" fill=\"#2f6fde\" fill-opacity=\"0.55\" stroke=\"#1d2433\" stroke-width=\"2\"/><path d=\"M 120 120 L 183.6 56.4 A 90 90 0 0 1 210.0 120.0 Z\" fill=\"#2f6fde\" fill-opacity=\"0.55\" stroke=\"#1d2433\" stroke-width=\"2\"/><path d=\"M 120 120 L 210.0 120.0 A 90 90 0 0 1 183.6 183.6 Z\" fill=\"#2f6fde\" fill-opacity=\"0.55\" stroke=\"#1d2433\" stroke-width=\"2\"/><path d=\"M 120 120 L 183.6 183.6 A 90 90 0 0 1 120.0 210.0 Z\" fill=\"#ffffff\" fill-opacity=\"1\" stroke=\"#1d2433\" stroke-width=\"2\"/><path d=\"M 120 120 L 120.0 210.0 A 90 90 0 0 1 56.4 183.6 Z\" fill=\"#ffffff\" fill-opacity=\"1\" stroke=\"#1d2433\" stroke-width=\"2\"/><path d=\"M 120 120 L 56.4 183.6 A 90 90 0 0 1 30.0 120.0 Z\" fill=\"#ffffff\" fill-opacity=\"1\" stroke=\"#1d2433\" stroke-width=\"2\"/><path d=\"M 120 120 L 30.0 120.0 A 90 90 0 0 1 56.4 56.4 Z\" fill=\"#ffffff\" fill-opacity=\"1\" stroke=\"#1d2433\" stroke-width=\"2\"/><path d=\"M 120 120 L 56.4 56.4 A 90 90 0 0 1 120.0 30.0 Z\" fill=\"#ffffff\" fill-opacity=\"1\" stroke=\"#1d2433\" stroke-width=\"2\"/></svg>",
   "choices": [
    {
     "text": "3/8",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3/5",
     "error": "concept",
     "why": "Сравнил закрашенные части с незакрашенными, а не со всем кругом"
    },
    {
     "text": "5/8",
     "error": "read",
     "why": "Назвал незакрашенную часть"
    },
    {
     "text": "1/3",
     "error": "concept",
     "why": "Считал только закрашенные части"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "frac",
   "programCodes": "математика 3: нахождение доли числа",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Найдите 1/4 от числа 36.",
   "figure": null,
   "choices": [
    {
     "text": "144",
     "error": "rule",
     "why": "Умножил на 4 вместо деления"
    },
    {
     "text": "32",
     "error": "rule",
     "why": "Вычел 4 из 36"
    },
    {
     "text": "9",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "12",
     "error": "calc",
     "why": "Разделил на 3, а не на 4"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "meas",
   "programCodes": "математика 3: единицы длины",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "calc",
   "question": "Выразите в сантиметрах: 2 м 5 см.",
   "figure": null,
   "choices": [
    {
     "text": "25 см",
     "error": "place",
     "why": "Решил, что 1 м = 10 см"
    },
    {
     "text": "205 см",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "250 см",
     "error": "place",
     "why": "Записал 5 см как 50 см"
    },
    {
     "text": "2 005 см",
     "error": "place",
     "why": "Решил, что 1 м = 1000 см"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "meas",
   "programCodes": "математика 3: время",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "visual",
   "question": "Который час показывают часы?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"240\" height=\"240\" rx=\"14\" fill=\"#ffffff\"/><circle cx=\"120\" cy=\"120\" r=\"100\" fill=\"#f6f8fd\" stroke=\"#1d2433\" stroke-width=\"3\"/><line x1=\"120.0\" y1=\"32.0\" x2=\"120.0\" y2=\"20.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"129.9\" y1=\"25.5\" x2=\"130.5\" y2=\"20.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"139.8\" y1=\"27.1\" x2=\"140.8\" y2=\"22.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"149.4\" y1=\"29.6\" x2=\"150.9\" y2=\"24.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"158.6\" y1=\"33.2\" x2=\"160.7\" y2=\"28.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"43.8\" x2=\"170.0\" y2=\"33.4\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"175.8\" y1=\"43.1\" x2=\"178.8\" y2=\"39.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"183.6\" y1=\"49.4\" x2=\"186.9\" y2=\"45.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"190.6\" y1=\"56.4\" x2=\"194.3\" y2=\"53.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"196.9\" y1=\"64.2\" x2=\"200.9\" y2=\"61.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"196.2\" y1=\"76.0\" x2=\"206.6\" y2=\"70.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"206.8\" y1=\"81.4\" x2=\"211.4\" y2=\"79.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"210.4\" y1=\"90.6\" x2=\"215.1\" y2=\"89.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"212.9\" y1=\"100.2\" x2=\"217.8\" y2=\"99.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"214.5\" y1=\"110.1\" x2=\"219.5\" y2=\"109.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"208.0\" y1=\"120.0\" x2=\"220.0\" y2=\"120.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"214.5\" y1=\"129.9\" x2=\"219.5\" y2=\"130.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"212.9\" y1=\"139.8\" x2=\"217.8\" y2=\"140.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"210.4\" y1=\"149.4\" x2=\"215.1\" y2=\"150.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"206.8\" y1=\"158.6\" x2=\"211.4\" y2=\"160.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"196.2\" y1=\"164.0\" x2=\"206.6\" y2=\"170.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"196.9\" y1=\"175.8\" x2=\"200.9\" y2=\"178.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"190.6\" y1=\"183.6\" x2=\"194.3\" y2=\"186.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"183.6\" y1=\"190.6\" x2=\"186.9\" y2=\"194.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"175.8\" y1=\"196.9\" x2=\"178.8\" y2=\"200.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"196.2\" x2=\"170.0\" y2=\"206.6\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"158.6\" y1=\"206.8\" x2=\"160.7\" y2=\"211.4\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"149.4\" y1=\"210.4\" x2=\"150.9\" y2=\"215.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"139.8\" y1=\"212.9\" x2=\"140.8\" y2=\"217.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"129.9\" y1=\"214.5\" x2=\"130.5\" y2=\"219.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"120.0\" y1=\"208.0\" x2=\"120.0\" y2=\"220.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"110.1\" y1=\"214.5\" x2=\"109.5\" y2=\"219.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"100.2\" y1=\"212.9\" x2=\"99.2\" y2=\"217.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"90.6\" y1=\"210.4\" x2=\"89.1\" y2=\"215.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"81.4\" y1=\"206.8\" x2=\"79.3\" y2=\"211.4\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"76.0\" y1=\"196.2\" x2=\"70.0\" y2=\"206.6\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"64.2\" y1=\"196.9\" x2=\"61.2\" y2=\"200.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"56.4\" y1=\"190.6\" x2=\"53.1\" y2=\"194.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"49.4\" y1=\"183.6\" x2=\"45.7\" y2=\"186.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"43.1\" y1=\"175.8\" x2=\"39.1\" y2=\"178.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"43.8\" y1=\"164.0\" x2=\"33.4\" y2=\"170.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"33.2\" y1=\"158.6\" x2=\"28.6\" y2=\"160.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"29.6\" y1=\"149.4\" x2=\"24.9\" y2=\"150.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"27.1\" y1=\"139.8\" x2=\"22.2\" y2=\"140.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"25.5\" y1=\"129.9\" x2=\"20.5\" y2=\"130.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"32.0\" y1=\"120.0\" x2=\"20.0\" y2=\"120.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"25.5\" y1=\"110.1\" x2=\"20.5\" y2=\"109.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"27.1\" y1=\"100.2\" x2=\"22.2\" y2=\"99.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"29.6\" y1=\"90.6\" x2=\"24.9\" y2=\"89.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"33.2\" y1=\"81.4\" x2=\"28.6\" y2=\"79.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"43.8\" y1=\"76.0\" x2=\"33.4\" y2=\"70.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"43.1\" y1=\"64.2\" x2=\"39.1\" y2=\"61.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"49.4\" y1=\"56.4\" x2=\"45.7\" y2=\"53.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"56.4\" y1=\"49.4\" x2=\"53.1\" y2=\"45.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"64.2\" y1=\"43.1\" x2=\"61.2\" y2=\"39.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"76.0\" y1=\"43.8\" x2=\"70.0\" y2=\"33.4\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"81.4\" y1=\"33.2\" x2=\"79.3\" y2=\"28.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"90.6\" y1=\"29.6\" x2=\"89.1\" y2=\"24.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"100.2\" y1=\"27.1\" x2=\"99.2\" y2=\"22.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"110.1\" y1=\"25.5\" x2=\"109.5\" y2=\"20.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"156.0\" y=\"63.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">1</text><text x=\"182.4\" y=\"90.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">2</text><text x=\"192.0\" y=\"126.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">3</text><text x=\"182.4\" y=\"162.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">4</text><text x=\"156.0\" y=\"188.4\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">5</text><text x=\"120.0\" y=\"198.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">6</text><text x=\"84.0\" y=\"188.4\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">7</text><text x=\"57.6\" y=\"162.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">8</text><text x=\"48.0\" y=\"126.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">9</text><text x=\"57.6\" y=\"90.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">10</text><text x=\"84.0\" y=\"63.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">11</text><text x=\"120.0\" y=\"54.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">12</text><line x1=\"120\" y1=\"120\" x2=\"155.1\" y2=\"158.3\" stroke=\"#1d2433\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"120\" x2=\"81.0\" y2=\"187.5\" stroke=\"#2f6fde\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"120\" cy=\"120\" r=\"5\" fill=\"#1d2433\"/></svg>",
   "choices": [
    {
     "text": "7 ч 20 мин",
     "error": "read",
     "why": "Перепутал стрелки: короткая — часы, длинная — минуты"
    },
    {
     "text": "5 ч 35 мин",
     "error": "concept",
     "why": "Назвал ближайший час, а не тот, который уже прошёл"
    },
    {
     "text": "4 ч 7 мин",
     "error": "concept",
     "why": "Прочитал цифру 7 как число минут"
    },
    {
     "text": "4 ч 35 мин",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 19,
   "topic": "meas",
   "programCodes": "математика 3: время",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Сколько минут в 2 часах 15 минутах?",
   "figure": null,
   "choices": [
    {
     "text": "135 мин",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "215 мин",
     "error": "place",
     "why": "Решил, что 1 ч = 100 мин"
    },
    {
     "text": "75 мин",
     "error": "calc",
     "why": "Решил, что 1 ч = 30 мин"
    },
    {
     "text": "30 мин",
     "error": "rule",
     "why": "Умножил 2 на 15"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "geo",
   "programCodes": "математика 3: периметр",
   "difficulty": 1,
   "expectedSec": 55,
   "skill": "visual",
   "question": "Найдите периметр прямоугольника.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 284 178\" width=\"284\" height=\"178\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"284\" height=\"178\" rx=\"14\" fill=\"#ffffff\"/><rect x=\"60\" y=\"30\" width=\"154\" height=\"88\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><text x=\"137.0\" y=\"146.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">7 см</text><text x=\"48.0\" y=\"79.0\" font-size=\"16\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">4 см</text></svg>",
   "choices": [
    {
     "text": "28 см",
     "error": "concept",
     "why": "Нашёл площадь вместо периметра"
    },
    {
     "text": "11 см",
     "error": "rule",
     "why": "Сложил только две соседние стороны"
    },
    {
     "text": "22 см",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "18 см",
     "error": "calc",
     "why": "Сложил три стороны вместо четырёх"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "geo",
   "programCodes": "математика 3: площадь",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "logic",
   "question": "Площадь прямоугольника 24 см², ширина 4 см. Найдите длину.",
   "figure": null,
   "choices": [
    {
     "text": "20 см",
     "error": "rule",
     "why": "Вычел ширину из площади"
    },
    {
     "text": "6 см",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "96 см",
     "error": "rule",
     "why": "Умножил площадь на ширину"
    },
    {
     "text": "8 см",
     "error": "calc",
     "why": "Ошибка в таблице умножения"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "word",
   "programCodes": "математика 3: составные задачи",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "logic",
   "question": "В 3 коробках по 12 карандашей. 5 карандашей раздали. Сколько карандашей осталось?",
   "figure": null,
   "choices": [
    {
     "text": "41",
     "error": "rule",
     "why": "Прибавил 5 вместо вычитания"
    },
    {
     "text": "7",
     "error": "rule",
     "why": "Вычел 5 из 12, забыв про три коробки"
    },
    {
     "text": "26",
     "error": "calc",
     "why": "Ошибка при вычитании 36 − 5"
    },
    {
     "text": "31",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 23,
   "topic": "word",
   "programCodes": "математика 3: задачи на разностное и кратное сравнение",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "У Айи 24 наклейки. У Бека на 8 наклеек меньше, чем у Айи, а у Дины в 2 раза больше, чем у Бека. Сколько наклеек у Дины?",
   "figure": null,
   "choices": [
    {
     "text": "32",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "48",
     "error": "read",
     "why": "Удвоил число наклеек Айи вместо наклеек Бека"
    },
    {
     "text": "16",
     "error": "read",
     "why": "Остановился на числе наклеек Бека"
    },
    {
     "text": "40",
     "error": "rule",
     "why": "Прибавил 8 вместо вычитания, а потом удвоил разность"
    }
   ],
   "correctIndex": 0
  }
 ]
};
