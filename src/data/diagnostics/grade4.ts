// Банк диагностики 4 класса. Источник тем: Темы 4 класса: Типовая учебная программа «Математика» 1–4 кл. РК (коды целей 4.x.x.x по спецификации СОР/СОЧ с obnova.kz); текст самой программы не сверен
import type { DiagData } from '../../shared/diagnostic';

export const DIAG4: DiagData = {
 "version": 1,
 "grade": 4,
 "keyTopics": [
  "num",
  "div",
  "frac",
  "expr",
  "motion",
  "word"
 ],
 "title": "Диагностика знаний, 4 класс",
 "durationMin": 24,
 "source": "Темы 4 класса: Типовая учебная программа «Математика» 1–4 кл. РК (коды целей 4.x.x.x по спецификации СОР/СОЧ с obnova.kz); текст самой программы не сверен",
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
   "name": "Многозначные числа и действия",
   "tip": "Записывать числа в таблицу разрядов и классов. Письменное сложение и вычитание делать «в столбик» и проверять обратным действием."
  },
  "div": {
   "name": "Деление и делимость",
   "tip": "Выучить признаки делимости на 2, 5, 10. В делении с остатком всегда проверять: остаток меньше делителя, а делимое = делитель · частное + остаток."
  },
  "frac": {
   "name": "Доли, дроби, проценты",
   "tip": "Рисовать круг или полоску и делить на равные части перед решением. Правило: «от числа» значит умножить, «по части найти число» значит разделить."
  },
  "expr": {
   "name": "Выражения, уравнения, неравенства",
   "tip": "В выражении сначала подчёркивать действия в скобках, потом умножение и деление. В уравнении называть «неизвестное слагаемое, множитель, делитель» и применять правило."
  },
  "motion": {
   "name": "Скорость, время, расстояние",
   "tip": "Записывать три формулы: v = s : t, t = s : v, s = v · t. Встречное движение: скорости складывают, вдогонку: вычитают."
  },
  "geo": {
   "name": "Геометрия и величины",
   "tip": "Подписывать единицы: см для длины, см² для площади, см³ для объёма. Сложные фигуры делить на прямоугольники."
  },
  "word": {
   "name": "Задачи и закономерности",
   "tip": "Рисовать схему-полоску к задаче и записывать вопрос задачи отдельной строкой. В закономерностях искать сначала «на сколько» и «во сколько раз»."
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
   "programCodes": "4.1.1.3",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "concept",
   "question": "Запишите число: 4 сотни тысяч, 7 тысяч и 3 десятка.",
   "figure": null,
   "choices": [
    {
     "text": "47 030",
     "error": "place",
     "why": "Пропущен ноль в разряде сотен тысяч"
    },
    {
     "text": "407 030",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "400 730",
     "error": "place",
     "why": "Цифры 7 и 3 поставлены не в свои разряды"
    },
    {
     "text": "470 300",
     "error": "place",
     "why": "Цифры сдвинуты на один разряд влево"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "num",
   "programCodes": "4.1.1.3",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "concept",
   "question": "Представьте число 50 208 в виде суммы разрядных слагаемых.",
   "figure": null,
   "choices": [
    {
     "text": "5 000 + 200 + 8",
     "error": "place",
     "why": "Разряд десятков тысяч записан как тысячи"
    },
    {
     "text": "50 000 + 20 + 8",
     "error": "place",
     "why": "Сотни приняты за десятки"
    },
    {
     "text": "500 000 + 200 + 8",
     "error": "place",
     "why": "Разряд десятков тысяч записан как сотни тысяч"
    },
    {
     "text": "50 000 + 200 + 8",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 3,
   "topic": "num",
   "programCodes": "4.1.2.8",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "calc",
   "question": "Вычислите: 500 000 − 123 456",
   "figure": null,
   "choices": [
    {
     "text": "376 544",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "423 456",
     "error": "rule",
     "why": "В каждом разряде вычел из большей цифры меньшую"
    },
    {
     "text": "377 544",
     "error": "calc",
     "why": "Не занял десяток при вычитании в одном разряде"
    },
    {
     "text": "476 544",
     "error": "calc",
     "why": "Ошибка при занятии десятка в старшем разряде"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "num",
   "programCodes": "4.1.2.7",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Вычислите: 2 406 · 4",
   "figure": null,
   "choices": [
    {
     "text": "8 064",
     "error": "rule",
     "why": "Не прибавил числа, которые запоминаются при умножении"
    },
    {
     "text": "9 264",
     "error": "calc",
     "why": "Цифры результата записаны в другом порядке"
    },
    {
     "text": "9 624",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "8 424",
     "error": "calc",
     "why": "Ошибка при умножении 4 · 6"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "div",
   "programCodes": "4.1.2.10",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "concept",
   "question": "Найдите остаток при делении 53 на 6.",
   "figure": null,
   "choices": [
    {
     "text": "8",
     "error": "read",
     "why": "Назвал неполное частное, а не остаток"
    },
    {
     "text": "5",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "6",
     "error": "concept",
     "why": "Назвал делитель"
    },
    {
     "text": "11",
     "error": "calc",
     "why": "Ошибка при вычитании 53 − 42"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "div",
   "programCodes": "4.1.2.4",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "concept",
   "question": "Какое число делится и на 2, и на 5?",
   "figure": null,
   "choices": [
    {
     "text": "135",
     "error": "rule",
     "why": "Проверил только делимость на 5"
    },
    {
     "text": "412",
     "error": "rule",
     "why": "Проверил только делимость на 2"
    },
    {
     "text": "125",
     "error": "rule",
     "why": "Решил, что число с цифрой 5 делится на 2 и 5"
    },
    {
     "text": "240",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 7,
   "topic": "frac",
   "programCodes": "4.1.2.14",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Запишите смешанное число 3 2/5 в виде неправильной дроби.",
   "figure": null,
   "choices": [
    {
     "text": "17/5",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "32/5",
     "error": "concept",
     "why": "Приписал числитель к целой части"
    },
    {
     "text": "6/5",
     "error": "rule",
     "why": "Умножил целую часть на числитель"
    },
    {
     "text": "15/5",
     "error": "calc",
     "why": "Не прибавил числитель к 3 · 5"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "frac",
   "programCodes": "4.5.1.3",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "logic",
   "question": "Найдите 3/4 от числа 24.",
   "figure": null,
   "choices": [
    {
     "text": "6",
     "error": "rule",
     "why": "Нашёл 1/4 вместо 3/4"
    },
    {
     "text": "32",
     "error": "concept",
     "why": "Разделил 24 на дробь"
    },
    {
     "text": "18",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "8",
     "error": "rule",
     "why": "Разделил 24 на числитель 3"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "frac",
   "programCodes": "4.1.1.5",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "logic",
   "question": "Найдите 25% от числа 200.",
   "figure": null,
   "choices": [
    {
     "text": "25",
     "error": "read",
     "why": "Взял число процентов как ответ"
    },
    {
     "text": "50",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "5000",
     "error": "rule",
     "why": "Умножил на 25, не разделив на 100"
    },
    {
     "text": "175",
     "error": "rule",
     "why": "Вычел 25 из 200"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "frac",
   "programCodes": "4.1.3.5",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "logic",
   "question": "Сколько минут в 3/4 часа?",
   "figure": null,
   "choices": [
    {
     "text": "15",
     "error": "rule",
     "why": "Нашёл 1/4 часа"
    },
    {
     "text": "75",
     "error": "concept",
     "why": "Взял 3/4 от 100"
    },
    {
     "text": "20",
     "error": "rule",
     "why": "Разделил 60 на 3"
    },
    {
     "text": "45",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 11,
   "topic": "expr",
   "programCodes": "4.2.2.2",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "logic",
   "question": "Решите уравнение: 39 + 490 : k = 46",
   "figure": null,
   "choices": [
    {
     "text": "k = 70",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "k = 7",
     "error": "rule",
     "why": "Нашёл значение 490 : k, а не k"
    },
    {
     "text": "k = 700",
     "error": "place",
     "why": "Ошибка при делении 490 на 7"
    },
    {
     "text": "k = 10",
     "error": "rule",
     "why": "Подбирал число наугад, не проверив"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "expr",
   "programCodes": "4.2.2.1",
   "difficulty": 2,
   "expectedSec": 50,
   "skill": "concept",
   "question": "Какое число удовлетворяет неравенству 3 400 < a < 3 500?",
   "figure": null,
   "choices": [
    {
     "text": "3 500",
     "error": "concept",
     "why": "Граничное число не подходит при строгом неравенстве"
    },
    {
     "text": "3 350",
     "error": "read",
     "why": "Взял число меньше левой границы"
    },
    {
     "text": "3 450",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3 540",
     "error": "place",
     "why": "Взял число больше правой границы"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "expr",
   "programCodes": "4.2.1.3",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Найдите значение выражения 5 · a + 12 при a = 7.",
   "figure": null,
   "choices": [
    {
     "text": "95",
     "error": "order",
     "why": "Сначала сложил 7 и 12, потом умножил"
    },
    {
     "text": "47",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "84",
     "error": "rule",
     "why": "Умножил 12 на 7"
    },
    {
     "text": "24",
     "error": "read",
     "why": "Сложил все три числа"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "motion",
   "programCodes": "4.5.1.2",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "logic",
   "question": "Поезд за 4 часа прошёл 320 км. С какой скоростью шёл поезд?",
   "figure": null,
   "choices": [
    {
     "text": "1 280 км/ч",
     "error": "rule",
     "why": "Умножил путь на время"
    },
    {
     "text": "40 км/ч",
     "error": "calc",
     "why": "Разделил 320 на 8"
    },
    {
     "text": "324 км/ч",
     "error": "read",
     "why": "Сложил путь и время"
    },
    {
     "text": "80 км/ч",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 15,
   "topic": "motion",
   "programCodes": "4.5.1.9",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "logic",
   "question": "Из двух сёл, расстояние между которыми 18 км, одновременно навстречу друг другу вышли два пешехода со скоростями 4 км/ч и 5 км/ч. Через сколько часов они встретятся?",
   "figure": null,
   "choices": [
    {
     "text": "2 ч",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3,6 ч",
     "error": "rule",
     "why": "Разделил путь на скорость только одного пешехода"
    },
    {
     "text": "4,5 ч",
     "error": "rule",
     "why": "Разделил путь на скорость только одного пешехода"
    },
    {
     "text": "18 ч",
     "error": "concept",
     "why": "Вычел скорости, как при движении вдогонку"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "geo",
   "programCodes": "4.3.1.4",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "visual",
   "question": "Найдите площадь прямоугольника.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 306 200\" width=\"306\" height=\"200\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"306\" height=\"200\" rx=\"14\" fill=\"#ffffff\"/><rect x=\"60\" y=\"30\" width=\"176\" height=\"110\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><text x=\"148.0\" y=\"168.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">8 см</text><text x=\"48.0\" y=\"90.0\" font-size=\"16\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">5 см</text></svg>",
   "choices": [
    {
     "text": "26 см²",
     "error": "concept",
     "why": "Нашёл периметр вместо площади"
    },
    {
     "text": "13 см²",
     "error": "rule",
     "why": "Сложил длину и ширину"
    },
    {
     "text": "40 см²",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "40 см",
     "error": "concept",
     "why": "Не записал квадратные единицы площади"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "geo",
   "programCodes": "4.3.1.4",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "visual",
   "question": "Найдите площадь фигуры, изображённой на рисунке.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 222\" width=\"370\" height=\"222\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"370\" height=\"222\" rx=\"14\" fill=\"#ffffff\"/><polygon fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.5\" points=\"70,30 202,30 202,96 290,96 290,162 70,162\"/><text x=\"180.0\" y=\"190.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">10 см</text><text x=\"58.0\" y=\"101.0\" font-size=\"15\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">6 см</text><text x=\"246.0\" y=\"52.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">4 см</text><text x=\"300.0\" y=\"68.0\" font-size=\"14\" text-anchor=\"start\" fill=\"#d6453d\" font-weight=\"700\">3 см</text></svg>",
   "choices": [
    {
     "text": "60 см²",
     "error": "rule",
     "why": "Не вычел вырезанный прямоугольник"
    },
    {
     "text": "48 см²",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "32 см²",
     "error": "concept",
     "why": "Нашёл периметр вместо площади"
    },
    {
     "text": "72 см²",
     "error": "rule",
     "why": "Прибавил вырезанный прямоугольник"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "geo",
   "programCodes": "4.3.1.3",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "visual",
   "question": "Найдите объём прямоугольного параллелепипеда.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 302.8 230.4\" width=\"302.8\" height=\"230.4\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"302.8\" height=\"230.4\" rx=\"14\" fill=\"#ffffff\"/><rect x=\"50\" y=\"108.4\" width=\"120\" height=\"72\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"2.2\"/><polygon points=\"50,108.4 102.80000000000001,70.0 222.8,70.0 170,108.4\" fill=\"#f4f7fd\" stroke=\"#1d2433\" stroke-width=\"2.2\"/><polygon points=\"170,108.4 222.8,70.0 222.8,142.0 170,180.4\" fill=\"#d9e3f8\" stroke=\"#1d2433\" stroke-width=\"2.2\"/><text x=\"110.0\" y=\"204.4\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">5 см</text><text x=\"40.0\" y=\"149.4\" font-size=\"15\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">3 см</text><text x=\"204.4\" y=\"79.2\" font-size=\"15\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"700\">4 см</text></svg>",
   "choices": [
    {
     "text": "12 см³",
     "error": "rule",
     "why": "Сложил три измерения"
    },
    {
     "text": "94 см³",
     "error": "concept",
     "why": "Нашёл площадь поверхности"
    },
    {
     "text": "20 см³",
     "error": "read",
     "why": "Перемножил только два измерения"
    },
    {
     "text": "60 см³",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 19,
   "topic": "geo",
   "programCodes": "4.3.2.2",
   "difficulty": 1,
   "expectedSec": 40,
   "skill": "concept",
   "question": "Диаметр круга равен 14 см. Чему равен радиус?",
   "figure": null,
   "choices": [
    {
     "text": "7 см",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "28 см",
     "error": "concept",
     "why": "Умножил диаметр на 2"
    },
    {
     "text": "14 см",
     "error": "read",
     "why": "Назвал диаметр"
    },
    {
     "text": "21 см",
     "error": "calc",
     "why": "Ошибка при делении 14 пополам"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "word",
   "programCodes": "4.3.3.1",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "visual",
   "question": "На сколько больше книг прочитала Дина, чем Ерлан?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 290\" width=\"480\" height=\"290\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"480\" height=\"290\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"64\" y1=\"236.0\" x2=\"460\" y2=\"236.0\" stroke=\"#d5dbe8\"/><text x=\"56.0\" y=\"240.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"64\" y1=\"184.5\" x2=\"460\" y2=\"184.5\" stroke=\"#d5dbe8\"/><text x=\"56.0\" y=\"188.5\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"64\" y1=\"133.0\" x2=\"460\" y2=\"133.0\" stroke=\"#d5dbe8\"/><text x=\"56.0\" y=\"137.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">8</text><line x1=\"64\" y1=\"81.5\" x2=\"460\" y2=\"81.5\" stroke=\"#d5dbe8\"/><text x=\"56.0\" y=\"85.5\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">12</text><line x1=\"64\" y1=\"30.0\" x2=\"460\" y2=\"30.0\" stroke=\"#d5dbe8\"/><text x=\"56.0\" y=\"34.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">16</text><line x1=\"64\" y1=\"236\" x2=\"64\" y2=\"30\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"64\" y1=\"236\" x2=\"460\" y2=\"236\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"108.0\" y=\"81.5\" width=\"44\" height=\"154.5\" fill=\"#2f6fde\" rx=\"3\"/><text x=\"130.0\" y=\"256.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">Айя</text><rect x=\"196.0\" y=\"133.0\" width=\"44\" height=\"103.0\" fill=\"#2f6fde\" rx=\"3\"/><text x=\"218.0\" y=\"256.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">Бек</text><rect x=\"284.0\" y=\"30.0\" width=\"44\" height=\"206.0\" fill=\"#2f6fde\" rx=\"3\"/><text x=\"306.0\" y=\"256.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">Дина</text><rect x=\"372.0\" y=\"184.5\" width=\"44\" height=\"51.5\" fill=\"#2f6fde\" rx=\"3\"/><text x=\"394.0\" y=\"256.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">Ерлан</text><text x=\"64.0\" y=\"18.0\" font-size=\"13\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"700\">Прочитано книг за лето</text></svg>",
   "choices": [
    {
     "text": "на 20",
     "error": "read",
     "why": "Сложил числа вместо вычитания"
    },
    {
     "text": "на 4",
     "error": "read",
     "why": "Назвал число книг Ерлана"
    },
    {
     "text": "на 12",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "на 8",
     "error": "read",
     "why": "Сравнил Дину с Беком"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "word",
   "programCodes": "4.5.1.4",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "logic",
   "question": "У Айдара и Алины вместе 56 наклеек. У Айдара в 3 раза больше, чем у Алины. Сколько наклеек у Алины?",
   "figure": null,
   "choices": [
    {
     "text": "42",
     "error": "read",
     "why": "Нашёл число наклеек Айдара"
    },
    {
     "text": "14",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "28",
     "error": "concept",
     "why": "Разделил поровну, не учтя «в 3 раза больше»"
    },
    {
     "text": "18",
     "error": "rule",
     "why": "Разделил 56 на 3, не добавив долю Алины"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "word",
   "programCodes": "4.5.1.8",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "В магазине было 240 кг яблок. В первый день продали 1/4 всех яблок, во второй день 50 кг. Сколько килограммов яблок осталось?",
   "figure": null,
   "choices": [
    {
     "text": "190 кг",
     "error": "rule",
     "why": "Учёл только второй день"
    },
    {
     "text": "60 кг",
     "error": "read",
     "why": "Нашёл, сколько продали в первый день"
    },
    {
     "text": "110 кг",
     "error": "calc",
     "why": "Ошибка при вычитании остатка"
    },
    {
     "text": "130 кг",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 23,
   "topic": "word",
   "programCodes": "4.4.3.1",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "logic",
   "question": "Найдите следующее число последовательности: 2 400, 4 800, 9 600, …",
   "figure": null,
   "choices": [
    {
     "text": "19 200",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "14 400",
     "error": "rule",
     "why": "Прибавил 4 800, как между двумя предыдущими числами"
    },
    {
     "text": "12 000",
     "error": "calc",
     "why": "Прибавил 2 400"
    },
    {
     "text": "19 600",
     "error": "place",
     "why": "Ошибка при умножении на 2"
    }
   ],
   "correctIndex": 0
  }
 ]
};
