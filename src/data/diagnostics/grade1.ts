// Банк диагностики 1 класса. Источник тем: Темы 1 класса: Типовая учебная программа «Математика» 1–4 кл. РК; формулировки и коды целей по 1 классу составлены по общепринятому курсу, текст программы не сверен
import type { DiagData } from '../../shared/diagnostic';

export const DIAG1: DiagData = {
 "version": 1,
 "grade": 1,
 "keyTopics": [
  "num",
  "addsub",
  "expr",
  "word"
 ],
 "title": "Диагностика знаний, 1 класс",
 "durationMin": 19,
 "source": "Темы 1 класса: Типовая учебная программа «Математика» 1–4 кл. РК; формулировки и коды целей по 1 классу составлены по общепринятому курсу, текст программы не сверен",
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
   "name": "Числа до 20",
   "tip": "Считать предметы пальцем, не пропуская ни одного. Числа от 10 до 20 — это «десять и ещё…»: 13 = 10 + 3."
  },
  "addsub": {
   "name": "Сложение и вычитание до 20",
   "tip": "Считать «через десяток»: 8 + 5 = 8 + 2 + 3. Вычитание проверять сложением. Раскладывать число на удобные части."
  },
  "expr": {
   "name": "Выражения и неизвестное число",
   "tip": "Выражения читать слева направо. Неизвестное число искать обратным действием: если □ + 4 = 11, то □ = 11 − 4."
  },
  "meas": {
   "name": "Длина, время, сравнение",
   "tip": "Начало линейки — это 0. Короткая стрелка на часах показывает час, длинная — минуты. Сравнивать «больше / меньше / старше / младше» по цепочке."
  },
  "geo": {
   "name": "Геометрические фигуры",
   "tip": "Считать стороны и углы, касаясь их пальцем. Фигуры внутри фигур считать по очереди, ничего не пропуская."
  },
  "word": {
   "name": "Задачи",
   "tip": "Прочитать задачу два раза, найти вопрос и числа. «Улетели», «вышли» — вычитание, «прилетели», «вошли» — сложение. Проверять ответ по смыслу."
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
   "programCodes": "математика 1: счёт предметов",
   "difficulty": 1,
   "expectedSec": 35,
   "skill": "visual",
   "question": "Сколько кружков на рисунке?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 140\" width=\"330\" height=\"140\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"330\" height=\"140\" rx=\"14\" fill=\"#ffffff\"/><circle cx=\"55\" cy=\"40\" r=\"20\" fill=\"#2f6fde\" fill-opacity=\".8\" stroke=\"#1d2433\" stroke-width=\"2\"/><circle cx=\"115\" cy=\"40\" r=\"20\" fill=\"#2f6fde\" fill-opacity=\".8\" stroke=\"#1d2433\" stroke-width=\"2\"/><circle cx=\"175\" cy=\"40\" r=\"20\" fill=\"#2f6fde\" fill-opacity=\".8\" stroke=\"#1d2433\" stroke-width=\"2\"/><circle cx=\"235\" cy=\"40\" r=\"20\" fill=\"#2f6fde\" fill-opacity=\".8\" stroke=\"#1d2433\" stroke-width=\"2\"/><circle cx=\"55\" cy=\"96\" r=\"20\" fill=\"#2f6fde\" fill-opacity=\".8\" stroke=\"#1d2433\" stroke-width=\"2\"/><circle cx=\"115\" cy=\"96\" r=\"20\" fill=\"#2f6fde\" fill-opacity=\".8\" stroke=\"#1d2433\" stroke-width=\"2\"/><circle cx=\"175\" cy=\"96\" r=\"20\" fill=\"#2f6fde\" fill-opacity=\".8\" stroke=\"#1d2433\" stroke-width=\"2\"/></svg>",
   "choices": [
    {
     "text": "6",
     "error": "read",
     "why": "Пропустил один предмет при счёте"
    },
    {
     "text": "7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "8",
     "error": "read",
     "why": "Посчитал один предмет дважды"
    },
    {
     "text": "4",
     "error": "concept",
     "why": "Назвал число кружков в одном ряду"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "num",
   "programCodes": "математика 1: числа до 20",
   "difficulty": 1,
   "expectedSec": 30,
   "skill": "concept",
   "question": "Какое число идёт после числа 14?",
   "figure": null,
   "choices": [
    {
     "text": "13",
     "error": "read",
     "why": "Назвал число перед 14"
    },
    {
     "text": "41",
     "error": "place",
     "why": "Поменял цифры местами"
    },
    {
     "text": "24",
     "error": "concept",
     "why": "Прибавил 10 вместо 1"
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
   "id": 3,
   "topic": "num",
   "programCodes": "математика 1: разрядный состав",
   "difficulty": 2,
   "expectedSec": 45,
   "skill": "concept",
   "question": "Из чего состоит число 13?",
   "figure": null,
   "choices": [
    {
     "text": "из 1 десятка и 3 единиц",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "из 3 десятков и 1 единицы",
     "error": "place",
     "why": "Поменял десятки и единицы местами"
    },
    {
     "text": "из 13 десятков",
     "error": "concept",
     "why": "Назвал число вместо числа десятков"
    },
    {
     "text": "из 10 десятков и 3 единиц",
     "error": "concept",
     "why": "Перепутал десяток и десять десятков"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "num",
   "programCodes": "математика 1: сравнение чисел",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "concept",
   "question": "Расставьте числа от меньшего к большему: 12, 7, 19, 10.",
   "figure": null,
   "choices": [
    {
     "text": "19, 12, 10, 7",
     "error": "read",
     "why": "Расставил от большего к меньшему"
    },
    {
     "text": "7, 12, 10, 19",
     "error": "concept",
     "why": "Неверно сравнил 10 и 12"
    },
    {
     "text": "7, 10, 12, 19",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "10, 7, 12, 19",
     "error": "concept",
     "why": "Неверно поставил число 7"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "num",
   "programCodes": "математика 1: закономерности",
   "difficulty": 2,
   "expectedSec": 45,
   "skill": "logic",
   "question": "Продолжите ряд: 2, 4, 6, 8, …",
   "figure": null,
   "choices": [
    {
     "text": "9",
     "error": "rule",
     "why": "Прибавил 1 вместо 2"
    },
    {
     "text": "10",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "12",
     "error": "rule",
     "why": "Прибавил 4 вместо 2"
    },
    {
     "text": "16",
     "error": "rule",
     "why": "Удвоил последнее число"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "addsub",
   "programCodes": "математика 1: сложение до 20",
   "difficulty": 1,
   "expectedSec": 35,
   "skill": "calc",
   "question": "Вычислите: 7 + 5",
   "figure": null,
   "choices": [
    {
     "text": "11",
     "error": "calc",
     "why": "Ошибка при счёте через десяток"
    },
    {
     "text": "13",
     "error": "calc",
     "why": "Ошибка при счёте через десяток"
    },
    {
     "text": "2",
     "error": "rule",
     "why": "Вычел вместо сложения"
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
   "id": 7,
   "topic": "addsub",
   "programCodes": "математика 1: вычитание до 20",
   "difficulty": 1,
   "expectedSec": 40,
   "skill": "calc",
   "question": "Вычислите: 14 − 6",
   "figure": null,
   "choices": [
    {
     "text": "8",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "7",
     "error": "calc",
     "why": "Ошибка при вычитании через десяток"
    },
    {
     "text": "9",
     "error": "calc",
     "why": "Ошибка при вычитании через десяток"
    },
    {
     "text": "20",
     "error": "rule",
     "why": "Сложил числа вместо вычитания"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "addsub",
   "programCodes": "математика 1: сложение до 20",
   "difficulty": 2,
   "expectedSec": 40,
   "skill": "calc",
   "question": "Вычислите: 9 + 8",
   "figure": null,
   "choices": [
    {
     "text": "16",
     "error": "calc",
     "why": "Ошибка при сложении"
    },
    {
     "text": "18",
     "error": "calc",
     "why": "Ошибка при сложении"
    },
    {
     "text": "17",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "71",
     "error": "place",
     "why": "Поменял цифры результата местами"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "addsub",
   "programCodes": "математика 1: вычитание до 20",
   "difficulty": 2,
   "expectedSec": 45,
   "skill": "calc",
   "question": "Вычислите: 16 − 9",
   "figure": null,
   "choices": [
    {
     "text": "25",
     "error": "rule",
     "why": "Сложил числа вместо вычитания"
    },
    {
     "text": "7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "8",
     "error": "calc",
     "why": "Ошибка при вычитании"
    },
    {
     "text": "6",
     "error": "calc",
     "why": "Ошибка при вычитании"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "addsub",
   "programCodes": "математика 1: обратные действия",
   "difficulty": 2,
   "expectedSec": 55,
   "skill": "logic",
   "question": "Сколько нужно прибавить к 6, чтобы получилось 15?",
   "figure": null,
   "choices": [
    {
     "text": "21",
     "error": "rule",
     "why": "Сложил числа 6 и 15"
    },
    {
     "text": "8",
     "error": "calc",
     "why": "Ошибка при вычитании"
    },
    {
     "text": "10",
     "error": "calc",
     "why": "Ошибка при вычитании"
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
   "id": 11,
   "topic": "addsub",
   "programCodes": "математика 1: значение выражения",
   "difficulty": 2,
   "expectedSec": 55,
   "skill": "concept",
   "question": "Какое выражение равно 12?",
   "figure": null,
   "choices": [
    {
     "text": "7 + 5",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "8 + 3",
     "error": "calc",
     "why": "Значение выражения равно 11"
    },
    {
     "text": "9 + 4",
     "error": "calc",
     "why": "Значение выражения равно 13"
    },
    {
     "text": "15 − 2",
     "error": "calc",
     "why": "Значение выражения равно 13"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "expr",
   "programCodes": "математика 1: порядок действий",
   "difficulty": 2,
   "expectedSec": 55,
   "skill": "calc",
   "question": "Вычислите: 8 − 3 + 4",
   "figure": null,
   "choices": [
    {
     "text": "1",
     "error": "order",
     "why": "Сначала сложил 3 + 4, а потом вычел из 8"
    },
    {
     "text": "15",
     "error": "rule",
     "why": "Сложил все числа"
    },
    {
     "text": "9",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "7",
     "error": "calc",
     "why": "Ошибка при вычислении"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "expr",
   "programCodes": "математика 1: неизвестное число",
   "difficulty": 2,
   "expectedSec": 55,
   "skill": "concept",
   "question": "Найдите неизвестное число: □ + 4 = 11",
   "figure": null,
   "choices": [
    {
     "text": "15",
     "error": "rule",
     "why": "Сложил числа вместо вычитания"
    },
    {
     "text": "7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "8",
     "error": "calc",
     "why": "Ошибка при вычитании"
    },
    {
     "text": "6",
     "error": "calc",
     "why": "Ошибка при вычитании"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "meas",
   "programCodes": "математика 1: измерение длины",
   "difficulty": 2,
   "expectedSec": 55,
   "skill": "visual",
   "question": "Какова длина отрезка?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 150\" width=\"480\" height=\"150\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"480\" height=\"150\" rx=\"14\" fill=\"#ffffff\"/><rect x=\"20\" y=\"80\" width=\"452\" height=\"44\" rx=\"4\" fill=\"#fdf3d0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"30\" y1=\"80\" x2=\"30\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"30.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">0</text><line x1=\"66\" y1=\"80\" x2=\"66\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"66.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">1</text><line x1=\"102\" y1=\"80\" x2=\"102\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"102.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">2</text><line x1=\"138\" y1=\"80\" x2=\"138\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"138.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">3</text><line x1=\"174\" y1=\"80\" x2=\"174\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"174.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">4</text><line x1=\"210\" y1=\"80\" x2=\"210\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"210.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">5</text><line x1=\"246\" y1=\"80\" x2=\"246\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"246.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">6</text><line x1=\"282\" y1=\"80\" x2=\"282\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"282.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">7</text><line x1=\"318\" y1=\"80\" x2=\"318\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"318.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">8</text><line x1=\"354\" y1=\"80\" x2=\"354\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"354.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">9</text><line x1=\"390\" y1=\"80\" x2=\"390\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"390.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">10</text><line x1=\"426\" y1=\"80\" x2=\"426\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"426.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">11</text><line x1=\"462\" y1=\"80\" x2=\"462\" y2=\"102\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"462.0\" y=\"115.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">12</text><line x1=\"102\" y1=\"50\" x2=\"282\" y2=\"50\" stroke=\"#2f6fde\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"102\" y1=\"40\" x2=\"102\" y2=\"80\" stroke=\"#2f6fde\" stroke-dasharray=\"4 3\"/><line x1=\"282\" y1=\"40\" x2=\"282\" y2=\"80\" stroke=\"#2f6fde\" stroke-dasharray=\"4 3\"/><text x=\"192.0\" y=\"30.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">? см</text></svg>",
   "choices": [
    {
     "text": "7 см",
     "error": "read",
     "why": "Прочитал только конец отрезка"
    },
    {
     "text": "2 см",
     "error": "read",
     "why": "Прочитал только начало отрезка"
    },
    {
     "text": "9 см",
     "error": "rule",
     "why": "Сложил начало и конец отрезка"
    },
    {
     "text": "5 см",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 15,
   "topic": "meas",
   "programCodes": "математика 1: время",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "visual",
   "question": "Который час показывают часы?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"240\" height=\"240\" rx=\"14\" fill=\"#ffffff\"/><circle cx=\"120\" cy=\"120\" r=\"100\" fill=\"#f6f8fd\" stroke=\"#1d2433\" stroke-width=\"3\"/><line x1=\"120.0\" y1=\"32.0\" x2=\"120.0\" y2=\"20.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"129.9\" y1=\"25.5\" x2=\"130.5\" y2=\"20.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"139.8\" y1=\"27.1\" x2=\"140.8\" y2=\"22.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"149.4\" y1=\"29.6\" x2=\"150.9\" y2=\"24.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"158.6\" y1=\"33.2\" x2=\"160.7\" y2=\"28.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"43.8\" x2=\"170.0\" y2=\"33.4\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"175.8\" y1=\"43.1\" x2=\"178.8\" y2=\"39.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"183.6\" y1=\"49.4\" x2=\"186.9\" y2=\"45.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"190.6\" y1=\"56.4\" x2=\"194.3\" y2=\"53.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"196.9\" y1=\"64.2\" x2=\"200.9\" y2=\"61.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"196.2\" y1=\"76.0\" x2=\"206.6\" y2=\"70.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"206.8\" y1=\"81.4\" x2=\"211.4\" y2=\"79.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"210.4\" y1=\"90.6\" x2=\"215.1\" y2=\"89.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"212.9\" y1=\"100.2\" x2=\"217.8\" y2=\"99.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"214.5\" y1=\"110.1\" x2=\"219.5\" y2=\"109.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"208.0\" y1=\"120.0\" x2=\"220.0\" y2=\"120.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"214.5\" y1=\"129.9\" x2=\"219.5\" y2=\"130.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"212.9\" y1=\"139.8\" x2=\"217.8\" y2=\"140.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"210.4\" y1=\"149.4\" x2=\"215.1\" y2=\"150.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"206.8\" y1=\"158.6\" x2=\"211.4\" y2=\"160.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"196.2\" y1=\"164.0\" x2=\"206.6\" y2=\"170.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"196.9\" y1=\"175.8\" x2=\"200.9\" y2=\"178.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"190.6\" y1=\"183.6\" x2=\"194.3\" y2=\"186.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"183.6\" y1=\"190.6\" x2=\"186.9\" y2=\"194.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"175.8\" y1=\"196.9\" x2=\"178.8\" y2=\"200.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"164.0\" y1=\"196.2\" x2=\"170.0\" y2=\"206.6\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"158.6\" y1=\"206.8\" x2=\"160.7\" y2=\"211.4\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"149.4\" y1=\"210.4\" x2=\"150.9\" y2=\"215.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"139.8\" y1=\"212.9\" x2=\"140.8\" y2=\"217.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"129.9\" y1=\"214.5\" x2=\"130.5\" y2=\"219.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"120.0\" y1=\"208.0\" x2=\"120.0\" y2=\"220.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"110.1\" y1=\"214.5\" x2=\"109.5\" y2=\"219.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"100.2\" y1=\"212.9\" x2=\"99.2\" y2=\"217.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"90.6\" y1=\"210.4\" x2=\"89.1\" y2=\"215.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"81.4\" y1=\"206.8\" x2=\"79.3\" y2=\"211.4\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"76.0\" y1=\"196.2\" x2=\"70.0\" y2=\"206.6\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"64.2\" y1=\"196.9\" x2=\"61.2\" y2=\"200.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"56.4\" y1=\"190.6\" x2=\"53.1\" y2=\"194.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"49.4\" y1=\"183.6\" x2=\"45.7\" y2=\"186.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"43.1\" y1=\"175.8\" x2=\"39.1\" y2=\"178.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"43.8\" y1=\"164.0\" x2=\"33.4\" y2=\"170.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"33.2\" y1=\"158.6\" x2=\"28.6\" y2=\"160.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"29.6\" y1=\"149.4\" x2=\"24.9\" y2=\"150.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"27.1\" y1=\"139.8\" x2=\"22.2\" y2=\"140.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"25.5\" y1=\"129.9\" x2=\"20.5\" y2=\"130.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"32.0\" y1=\"120.0\" x2=\"20.0\" y2=\"120.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"25.5\" y1=\"110.1\" x2=\"20.5\" y2=\"109.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"27.1\" y1=\"100.2\" x2=\"22.2\" y2=\"99.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"29.6\" y1=\"90.6\" x2=\"24.9\" y2=\"89.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"33.2\" y1=\"81.4\" x2=\"28.6\" y2=\"79.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"43.8\" y1=\"76.0\" x2=\"33.4\" y2=\"70.0\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"43.1\" y1=\"64.2\" x2=\"39.1\" y2=\"61.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"49.4\" y1=\"56.4\" x2=\"45.7\" y2=\"53.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"56.4\" y1=\"49.4\" x2=\"53.1\" y2=\"45.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"64.2\" y1=\"43.1\" x2=\"61.2\" y2=\"39.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"76.0\" y1=\"43.8\" x2=\"70.0\" y2=\"33.4\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"81.4\" y1=\"33.2\" x2=\"79.3\" y2=\"28.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"90.6\" y1=\"29.6\" x2=\"89.1\" y2=\"24.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"100.2\" y1=\"27.1\" x2=\"99.2\" y2=\"22.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"110.1\" y1=\"25.5\" x2=\"109.5\" y2=\"20.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"156.0\" y=\"63.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">1</text><text x=\"182.4\" y=\"90.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">2</text><text x=\"192.0\" y=\"126.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">3</text><text x=\"182.4\" y=\"162.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">4</text><text x=\"156.0\" y=\"188.4\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">5</text><text x=\"120.0\" y=\"198.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">6</text><text x=\"84.0\" y=\"188.4\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">7</text><text x=\"57.6\" y=\"162.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">8</text><text x=\"48.0\" y=\"126.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">9</text><text x=\"57.6\" y=\"90.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">10</text><text x=\"84.0\" y=\"63.6\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">11</text><text x=\"120.0\" y=\"54.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">12</text><line x1=\"120\" y1=\"120\" x2=\"146.0\" y2=\"165.0\" stroke=\"#1d2433\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"120\" x2=\"120.0\" y2=\"42.0\" stroke=\"#2f6fde\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"120\" cy=\"120\" r=\"5\" fill=\"#1d2433\"/></svg>",
   "choices": [
    {
     "text": "5 часов",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "12 часов",
     "error": "read",
     "why": "Назвал число, на которое показывает длинная стрелка"
    },
    {
     "text": "1 час",
     "error": "read",
     "why": "Перепутал стрелки: прочитал минутную как часовую"
    },
    {
     "text": "6 часов",
     "error": "concept",
     "why": "Назвал следующий час"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "meas",
   "programCodes": "математика 1: время",
   "difficulty": 1,
   "expectedSec": 40,
   "skill": "concept",
   "question": "Сколько дней в одной неделе?",
   "figure": null,
   "choices": [
    {
     "text": "5",
     "error": "concept",
     "why": "Назвал только рабочие дни"
    },
    {
     "text": "6",
     "error": "calc",
     "why": "Пропустил один день"
    },
    {
     "text": "7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "10",
     "error": "concept",
     "why": "Перепутал с десятком"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "meas",
   "programCodes": "математика 1: сравнение",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "logic",
   "question": "Дима старше Марата, а Марат старше Лены. Кто самый младший?",
   "figure": null,
   "choices": [
    {
     "text": "Дима",
     "error": "read",
     "why": "Назвал самого старшего"
    },
    {
     "text": "Лена",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "Марат",
     "error": "concept",
     "why": "Назвал среднего по возрасту"
    },
    {
     "text": "Узнать нельзя",
     "error": "concept",
     "why": "Не смог сопоставить два сравнения"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "geo",
   "programCodes": "математика 1: геометрические фигуры",
   "difficulty": 1,
   "expectedSec": 40,
   "skill": "visual",
   "question": "Как называется эта фигура?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 150\" width=\"260\" height=\"150\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"260\" height=\"150\" rx=\"14\" fill=\"#ffffff\"/><rect x=\"40\" y=\"35\" width=\"180\" height=\"80\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"3\"/></svg>",
   "choices": [
    {
     "text": "Квадрат",
     "error": "concept",
     "why": "У квадрата все стороны равны, а здесь стороны разной длины"
    },
    {
     "text": "Треугольник",
     "error": "concept",
     "why": "Назвал фигуру с тремя углами"
    },
    {
     "text": "Круг",
     "error": "concept",
     "why": "Назвал фигуру без углов"
    },
    {
     "text": "Прямоугольник",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 19,
   "topic": "geo",
   "programCodes": "математика 1: геометрические фигуры",
   "difficulty": 3,
   "expectedSec": 70,
   "skill": "visual",
   "question": "Сколько треугольников на рисунке?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 200\" width=\"300\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"300\" height=\"200\" rx=\"14\" fill=\"#ffffff\"/><polygon points=\"30,170 270,170 150,30\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"3\"/><line x1=\"150\" y1=\"30\" x2=\"110\" y2=\"170\" stroke=\"#1d2433\" stroke-width=\"3\"/><line x1=\"150\" y1=\"30\" x2=\"190\" y2=\"170\" stroke=\"#1d2433\" stroke-width=\"3\"/></svg>",
   "choices": [
    {
     "text": "6",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3",
     "error": "space",
     "why": "Посчитал только маленькие треугольники"
    },
    {
     "text": "4",
     "error": "space",
     "why": "Не нашёл все составные треугольники"
    },
    {
     "text": "1",
     "error": "space",
     "why": "Посчитал только большой треугольник"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "word",
   "programCodes": "математика 1: простые задачи",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "logic",
   "question": "У Айи 5 яблок и 3 груши. Сколько всего фруктов у Айи?",
   "figure": null,
   "choices": [
    {
     "text": "2",
     "error": "rule",
     "why": "Вычел вместо сложения"
    },
    {
     "text": "15",
     "error": "rule",
     "why": "Умножил числа вместо сложения"
    },
    {
     "text": "8",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "7",
     "error": "calc",
     "why": "Ошибка при сложении"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "word",
   "programCodes": "математика 1: простые задачи",
   "difficulty": 2,
   "expectedSec": 50,
   "skill": "logic",
   "question": "Было 12 шаров. 5 шаров улетели. Сколько шаров осталось?",
   "figure": null,
   "choices": [
    {
     "text": "17",
     "error": "rule",
     "why": "Сложил числа вместо вычитания"
    },
    {
     "text": "7",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "8",
     "error": "calc",
     "why": "Ошибка при вычитании"
    },
    {
     "text": "6",
     "error": "calc",
     "why": "Ошибка при вычитании"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "word",
   "programCodes": "математика 1: задачи на разностное сравнение",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "logic",
   "question": "У Саши 6 конфет, а у Дины на 2 конфеты больше. Сколько конфет у Дины?",
   "figure": null,
   "choices": [
    {
     "text": "4",
     "error": "rule",
     "why": "Вычел вместо сложения"
    },
    {
     "text": "12",
     "error": "rule",
     "why": "Сложил числа 6 и 6"
    },
    {
     "text": "2",
     "error": "read",
     "why": "Назвал, на сколько больше, а не сколько всего"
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
   "id": 23,
   "topic": "word",
   "programCodes": "математика 1: составные задачи",
   "difficulty": 3,
   "expectedSec": 75,
   "skill": "logic",
   "question": "В автобусе ехало 9 пассажиров. На остановке 4 вышли, а 6 вошли. Сколько пассажиров стало в автобусе?",
   "figure": null,
   "choices": [
    {
     "text": "11",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "19",
     "error": "rule",
     "why": "Сложил все три числа"
    },
    {
     "text": "5",
     "error": "read",
     "why": "Остановился после выхода пассажиров"
    },
    {
     "text": "15",
     "error": "rule",
     "why": "Прибавил вошедших, не вычтя вышедших"
    }
   ],
   "correctIndex": 0
  }
 ]
};
