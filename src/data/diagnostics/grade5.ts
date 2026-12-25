// Банк диагностики 5 класса (/test/5). Темы: Типовая учебная программа «Математика» 5–6 кл., приложение 52 к приказу МП РК от 16.09.2022 № 399.
// У каждого неверного варианта указан тип ошибки (error). Картинки — SVG-строки поля figure.
import type { DiagData } from '../../shared/diagnostic';

export const DIAG5: DiagData = {
 "version": 1,
 "grade": 5,
 "keyTopics": ["div", "frac", "dec", "alg", "word"],
 "title": "Диагностика знаний, 5 класс",
 "durationMin": 27,
 "source": "Типовая учебная программа «Математика» 5–6 кл., Приложение 52 к приказу МП РК от 16.09.2022 № 399",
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
  "nums": {
   "name": "Числа и порядок действий",
   "tip": "Записать разряды на разрядной сетке и 10 примеров со скобками и степенью: сначала подчеркнуть, что делаем первым."
  },
  "div": {
   "name": "Делимость",
   "tip": "Выучить признаки на 2, 3, 5, 9, 10 в виде таблицы. Затем разложить 10 чисел на простые множители и найти НОД/НОК."
  },
  "frac": {
   "name": "Обыкновенные дроби",
   "tip": "Рисовать дробь полоской перед действием. Отдельно: общий знаменатель, и «деление = умножение на перевёрнутую»."
  },
  "dec": {
   "name": "Десятичные дроби",
   "tip": "Всегда выравнивать запятые «запятая под запятой». Перед ответом оценивать порядок числа: должно получиться примерно столько?"
  },
  "alg": {
   "name": "Проценты, уравнения, закономерности",
   "tip": "Про проценты: сначала найти 1%, потом нужное число. В уравнениях проговаривать, какое действие снимаем первым."
  },
  "geo": {
   "name": "Геометрия",
   "tip": "Для углов: измерять с нуля шкалы. Развёртки: вырезать из бумаги и сворачивать самому."
  },
  "data": {
   "name": "Данные, множества, схемы",
   "tip": "Перед ответом на график подписать на нём значения. Для кругов Эйлера: сначала записать, сколько в каждой области."
  },
  "word": {
   "name": "Текстовые задачи",
   "tip": "Рисовать полоску-схему: всё число одной полосой, затем отмечать части. Перед решением подчеркнуть, от чего берётся дробь."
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
   "topic": "nums",
   "programCodes": "5.1.1.4",
   "difficulty": 1,
   "expectedSec": 40,
   "skill": "concept",
   "question": "Запишите число: 5 тысяч, 3 сотни и 4 единицы.",
   "figure": null,
   "choices": [
    {
     "text": "534",
     "error": "place",
     "why": "Пропущен ноль в разряде десятков"
    },
    {
     "text": "5 304",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "5 034",
     "error": "place",
     "why": "Цифра 3 поставлена в разряд десятков"
    },
    {
     "text": "5 340",
     "error": "place",
     "why": "Единицы и десятки перепутаны"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "nums",
   "programCodes": "5.1.2.2, 5.1.2.4",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Найдите значение выражения: 56 − 4 · (7 + 3) + 2³",
   "figure": null,
   "choices": [
    {
     "text": "528",
     "error": "order",
     "why": "Действия слева направо, умножение не раньше сложения"
    },
    {
     "text": "39",
     "error": "order",
     "why": "Скобки проигнорированы"
    },
    {
     "text": "22",
     "error": "concept",
     "why": "2³ посчитано как 2 · 3"
    },
    {
     "text": "24",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 3,
   "topic": "div",
   "programCodes": "5.1.2.6",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "concept",
   "question": "Какое из чисел делится на 9?",
   "figure": null,
   "choices": [
    {
     "text": "3 618",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "4 521",
     "error": "rule",
     "why": "Сумма цифр 12: делится на 3, но не на 9"
    },
    {
     "text": "5 907",
     "error": "rule",
     "why": "Сумма цифр 21: делится на 3, но не на 9"
    },
    {
     "text": "1 479",
     "error": "concept",
     "why": "Смотрит на последнюю цифру 9 вместо суммы цифр"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "div",
   "programCodes": "5.1.1.6",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Сколько простых чисел среди чисел 1, 2, 9, 11, 15, 17, 21, 23?",
   "figure": null,
   "choices": [
    {
     "text": "5",
     "error": "concept",
     "why": "Единица посчитана простым числом"
    },
    {
     "text": "3",
     "error": "concept",
     "why": "Число 2 не посчитано простым: «оно чётное»"
    },
    {
     "text": "4",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "7",
     "error": "concept",
     "why": "Посчитаны все нечётные числа, а не простые"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "div",
   "programCodes": "5.1.2.12",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Найдите наименьшее общее кратное чисел 12 и 18.",
   "figure": null,
   "choices": [
    {
     "text": "6",
     "error": "rule",
     "why": "Найден НОД вместо НОК"
    },
    {
     "text": "36",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "216",
     "error": "rule",
     "why": "Просто перемножил числа"
    },
    {
     "text": "72",
     "error": "concept",
     "why": "Общее кратное найдено, но не наименьшее"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "frac",
   "programCodes": "5.1.2.14",
   "difficulty": 1,
   "expectedSec": 45,
   "skill": "calc",
   "question": "Сократите дробь 18/24 до несократимой.",
   "figure": null,
   "choices": [
    {
     "text": "9/12",
     "error": "rule",
     "why": "Сократил на 2 и остановился"
    },
    {
     "text": "6/8",
     "error": "rule",
     "why": "Сократил на 3 и остановился"
    },
    {
     "text": "4/3",
     "error": "concept",
     "why": "Перевернул дробь"
    },
    {
     "text": "3/4",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 7,
   "topic": "frac",
   "programCodes": "5.1.2.18",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Вычислите: 2/3 + 1/4",
   "figure": null,
   "choices": [
    {
     "text": "11/12",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3/7",
     "error": "rule",
     "why": "Сложил числители и знаменатели отдельно"
    },
    {
     "text": "3/12",
     "error": "rule",
     "why": "Привёл к знаменателю 12, но числители не домножил"
    },
    {
     "text": "5/12",
     "error": "read",
     "why": "Выполнил вычитание вместо сложения"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "frac",
   "programCodes": "5.1.2.23",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Вычислите: 3/4 : 3/8",
   "figure": null,
   "choices": [
    {
     "text": "9/32",
     "error": "rule",
     "why": "Умножил вместо деления"
    },
    {
     "text": "1/2",
     "error": "rule",
     "why": "Перевернул делимое, а не делитель"
    },
    {
     "text": "2",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "8/3",
     "error": "rule",
     "why": "Перевернул делитель и забыл умножить на первую дробь"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "frac",
   "programCodes": "5.1.2.24",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "logic",
   "question": "3/8 некоторого числа равны 18. Найдите это число.",
   "figure": null,
   "choices": [
    {
     "text": "6,75",
     "error": "concept",
     "why": "Нашёл 3/8 от 18, а нужно целое по его части"
    },
    {
     "text": "48",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "54",
     "error": "rule",
     "why": "Умножил 18 на 3"
    },
    {
     "text": "144",
     "error": "rule",
     "why": "Умножил 18 на 8"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "dec",
   "programCodes": "5.1.2.26",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Расположите числа в порядке возрастания (от меньшего к большему):",
   "figure": null,
   "choices": [
    {
     "text": "0,5; 0,45; 0,54; 0,405",
     "error": "place",
     "why": "Чем длиннее запись после запятой, тем число «больше»"
    },
    {
     "text": "0,54; 0,5; 0,45; 0,405",
     "error": "read",
     "why": "Расположил по убыванию"
    },
    {
     "text": "0,45; 0,405; 0,5; 0,54",
     "error": "calc",
     "why": "Перепутал соседние числа 0,405 и 0,45"
    },
    {
     "text": "0,405; 0,45; 0,5; 0,54",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 11,
   "topic": "dec",
   "programCodes": "5.1.2.28",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Вычислите: 0,6 · 0,07",
   "figure": null,
   "choices": [
    {
     "text": "0,042",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "0,42",
     "error": "place",
     "why": "Запятая поставлена после двух знаков вместо трёх"
    },
    {
     "text": "0,0042",
     "error": "place",
     "why": "Лишний ноль после запятой"
    },
    {
     "text": "0,67",
     "error": "read",
     "why": "Выполнил сложение вместо умножения"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "dec",
   "programCodes": "5.1.2.32",
   "difficulty": 2,
   "expectedSec": 50,
   "skill": "calc",
   "question": "Округлите число 7,3496 до сотых.",
   "figure": null,
   "choices": [
    {
     "text": "7,34",
     "error": "rule",
     "why": "Отбросил «хвост» без округления"
    },
    {
     "text": "7,3",
     "error": "read",
     "why": "Округлил до десятых"
    },
    {
     "text": "7,35",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "7,36",
     "error": "calc",
     "why": "Округлил вверх лишний раз"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "alg",
   "programCodes": "5.1.2.34, 5.5.1.6",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "logic",
   "question": "Куртка стоила 2000 ₸. На неё сделали скидку 25%. Сколько она стоит теперь?",
   "figure": null,
   "choices": [
    {
     "text": "500 ₸",
     "error": "read",
     "why": "Нашёл размер скидки, а не новую цену"
    },
    {
     "text": "1500 ₸",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "1975 ₸",
     "error": "rule",
     "why": "Вычел 25 ₸, а не 25%"
    },
    {
     "text": "2500 ₸",
     "error": "read",
     "why": "Прибавил скидку к цене"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "alg",
   "programCodes": "5.2.2.1",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "logic",
   "question": "Решите уравнение: (x + 7) · 4 = 60",
   "figure": null,
   "choices": [
    {
     "text": "x = 15",
     "error": "rule",
     "why": "Остановился на x + 7 = 15"
    },
    {
     "text": "x = 22",
     "error": "rule",
     "why": "Перепутал порядок: 60 : 4 + 7"
    },
    {
     "text": "x = 53",
     "error": "rule",
     "why": "Не учёл множитель 4: 60 − 7"
    },
    {
     "text": "x = 8",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 15,
   "topic": "alg",
   "programCodes": "5.2.3.1, 5.2.3.2",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Найдите следующее число в последовательности: 2, 5, 11, 23, 47, …",
   "figure": null,
   "choices": [
    {
     "text": "95",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "94",
     "error": "rule",
     "why": "Заметил «умножить на 2» и не заметил «+1»"
    },
    {
     "text": "71",
     "error": "rule",
     "why": "Повторил прошлую разность 24"
    },
    {
     "text": "59",
     "error": "calc",
     "why": "Прибавил 12, а не 48"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "geo",
   "programCodes": "5.3.3.1",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "visual",
   "question": "Определите градусную меру угла AOB по рисунку.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 470 260\" width=\"470\" height=\"260\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"470\" height=\"260\" rx=\"14\" fill=\"#ffffff\"/><path d=\"M 420 215 A 185 185 0 0 0 50 215 Z\" fill=\"#f6f8fd\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"420.0\" y1=\"215.0\" x2=\"406.0\" y2=\"215.0\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"392.0\" y=\"219.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"419.3\" y1=\"198.9\" x2=\"411.3\" y2=\"199.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"417.2\" y1=\"182.9\" x2=\"403.4\" y2=\"185.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"389.6\" y=\"191.7\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">10</text><line x1=\"413.7\" y1=\"167.1\" x2=\"406.0\" y2=\"169.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"408.8\" y1=\"151.7\" x2=\"395.7\" y2=\"156.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"382.5\" y=\"165.3\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">20</text><line x1=\"402.7\" y1=\"136.8\" x2=\"395.4\" y2=\"140.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"395.2\" y1=\"122.5\" x2=\"383.1\" y2=\"129.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"371.0\" y=\"140.5\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">30</text><line x1=\"386.5\" y1=\"108.9\" x2=\"380.0\" y2=\"113.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"376.7\" y1=\"96.1\" x2=\"366.0\" y2=\"105.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"355.3\" y=\"118.1\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">40</text><line x1=\"365.8\" y1=\"84.2\" x2=\"360.2\" y2=\"89.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"353.9\" y1=\"73.3\" x2=\"344.9\" y2=\"84.0\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"335.9\" y=\"98.7\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">50</text><line x1=\"341.1\" y1=\"63.5\" x2=\"336.5\" y2=\"70.0\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"327.5\" y1=\"54.8\" x2=\"320.5\" y2=\"66.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"313.5\" y=\"83.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">60</text><line x1=\"313.2\" y1=\"47.3\" x2=\"309.8\" y2=\"54.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"298.3\" y1=\"41.2\" x2=\"293.5\" y2=\"54.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"288.7\" y=\"71.5\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">70</text><line x1=\"282.9\" y1=\"36.3\" x2=\"280.8\" y2=\"44.0\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"267.1\" y1=\"32.8\" x2=\"264.7\" y2=\"46.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"262.3\" y=\"64.4\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">80</text><line x1=\"251.1\" y1=\"30.7\" x2=\"250.4\" y2=\"38.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"235.0\" y1=\"30.0\" x2=\"235.0\" y2=\"44.0\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"235.0\" y=\"62.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">90</text><line x1=\"218.9\" y1=\"30.7\" x2=\"219.6\" y2=\"38.7\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"202.9\" y1=\"32.8\" x2=\"205.3\" y2=\"46.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"207.7\" y=\"64.4\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">100</text><line x1=\"187.1\" y1=\"36.3\" x2=\"189.2\" y2=\"44.0\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"171.7\" y1=\"41.2\" x2=\"176.5\" y2=\"54.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"181.3\" y=\"71.5\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">110</text><line x1=\"156.8\" y1=\"47.3\" x2=\"160.2\" y2=\"54.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"142.5\" y1=\"54.8\" x2=\"149.5\" y2=\"66.9\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"156.5\" y=\"83.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">120</text><line x1=\"128.9\" y1=\"63.5\" x2=\"133.5\" y2=\"70.0\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"116.1\" y1=\"73.3\" x2=\"125.1\" y2=\"84.0\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"134.1\" y=\"98.7\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">130</text><line x1=\"104.2\" y1=\"84.2\" x2=\"109.8\" y2=\"89.8\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"93.3\" y1=\"96.1\" x2=\"104.0\" y2=\"105.1\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"114.7\" y=\"118.1\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">140</text><line x1=\"83.5\" y1=\"108.9\" x2=\"90.0\" y2=\"113.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"74.8\" y1=\"122.5\" x2=\"86.9\" y2=\"129.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"99.0\" y=\"140.5\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">150</text><line x1=\"67.3\" y1=\"136.8\" x2=\"74.6\" y2=\"140.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"61.2\" y1=\"151.7\" x2=\"74.3\" y2=\"156.5\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"87.5\" y=\"165.3\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">160</text><line x1=\"56.3\" y1=\"167.1\" x2=\"64.0\" y2=\"169.2\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"52.8\" y1=\"182.9\" x2=\"66.6\" y2=\"185.3\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"80.4\" y=\"191.7\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">170</text><line x1=\"50.7\" y1=\"198.9\" x2=\"58.7\" y2=\"199.6\" stroke=\"#1d2433\" stroke-width=\"1\"/><line x1=\"50.0\" y1=\"215.0\" x2=\"64.0\" y2=\"215.0\" stroke=\"#1d2433\" stroke-width=\"1\"/><text x=\"78.0\" y=\"219.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">180</text><path d=\"M 235 215 L 287.0 185.0 A 60 60 0 0 0 214.5 158.6 Z\" fill=\"#2f6fde\" fill-opacity=\".16\" stroke=\"none\"/><line x1=\"235\" y1=\"215\" x2=\"398.7\" y2=\"120.5\" stroke=\"#2f6fde\" stroke-width=\"2.5\"/><text x=\"410.8\" y=\"118.5\" font-size=\"16\" text-anchor=\"middle\" fill=\"#2f6fde\" font-weight=\"700\">A</text><line x1=\"235\" y1=\"215\" x2=\"170.4\" y2=\"37.4\" stroke=\"#2f6fde\" stroke-width=\"2.5\"/><text x=\"165.6\" y=\"29.2\" font-size=\"16\" text-anchor=\"middle\" fill=\"#2f6fde\" font-weight=\"700\">B</text><circle cx=\"235\" cy=\"215\" r=\"4\" fill=\"#1d2433\"/><text x=\"235.0\" y=\"237.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">O</text></svg>",
   "choices": [
    {
     "text": "110°",
     "error": "concept",
     "why": "Прочитал только значение у луча OB"
    },
    {
     "text": "140°",
     "error": "rule",
     "why": "Сложил значения 30° и 110°"
    },
    {
     "text": "80°",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "70°",
     "error": "rule",
     "why": "Вычел 110° из 180°"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "geo",
   "programCodes": "5.3.3.3",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "logic",
   "question": "Угол AOB равен 90°, луч OC делит его на два угла. ∠AOC = 35°. Найдите ∠COB.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 210\" width=\"360\" height=\"210\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"360\" height=\"210\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"50\" y1=\"170\" x2=\"290.0\" y2=\"170.0\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"170\" x2=\"50.0\" y2=\"30.0\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"170\" x2=\"222.0\" y2=\"49.5\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><path d=\"M 66 170 L 66 154 L 50 154\" fill=\"none\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><path d=\"M 120 170 A 70 70 0 0 0 107.3 129.8\" fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"2.5\"/><text x=\"141.6\" y=\"146.1\" font-size=\"15\" text-anchor=\"middle\" fill=\"#2f6fde\" font-weight=\"700\">35°</text><text x=\"76.6\" y=\"110.3\" font-size=\"20\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">?</text><text x=\"36.0\" y=\"188.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">O</text><text x=\"304.0\" y=\"175.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">A</text><text x=\"50.0\" y=\"22.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">B</text><text x=\"236.0\" y=\"45.5\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">C</text></svg>",
   "choices": [
    {
     "text": "125°",
     "error": "read",
     "why": "Сложил 90° и 35°"
    },
    {
     "text": "55°",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "45°",
     "error": "concept",
     "why": "Решил «на глаз», что луч делит угол пополам"
    },
    {
     "text": "145°",
     "error": "rule",
     "why": "Вычел 35° из 180°"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "geo",
   "programCodes": "5.3.1.8, 5.5.2.9",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "visual",
   "question": "Какая из фигур является развёрткой куба?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 300\" width=\"540\" height=\"300\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"540\" height=\"300\" rx=\"14\" fill=\"#ffffff\"/><text x=\"18.0\" y=\"39.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"#2f6fde\" font-weight=\"700\">А</text><rect x=\"42\" y=\"25\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"68\" y=\"25\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"94\" y=\"25\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"42\" y=\"51\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"68\" y=\"51\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"94\" y=\"51\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"288.0\" y=\"39.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"#2f6fde\" font-weight=\"700\">Б</text><rect x=\"312\" y=\"51\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"338\" y=\"51\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"364\" y=\"51\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"390\" y=\"51\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"416\" y=\"51\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"312\" y=\"25\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"18.0\" y=\"184.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"#2f6fde\" font-weight=\"700\">В</text><rect x=\"68\" y=\"170\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"42\" y=\"196\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"68\" y=\"196\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"94\" y=\"196\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"120\" y=\"196\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"68\" y=\"222\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"288.0\" y=\"184.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"#2f6fde\" font-weight=\"700\">Г</text><rect x=\"312\" y=\"196\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"338\" y=\"196\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"364\" y=\"196\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"390\" y=\"196\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"312\" y=\"170\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"338\" y=\"170\" width=\"26\" height=\"26\" fill=\"#e8eefb\" stroke=\"#1d2433\" stroke-width=\"1.5\"/></svg>",
   "choices": [
    {
     "text": "А",
     "error": "space",
     "why": "Прямоугольник 2×3: грани накладываются"
    },
    {
     "text": "Б",
     "error": "space",
     "why": "Ряд из 5 квадратов не складывается в куб"
    },
    {
     "text": "В",
     "error": null,
     "why": "Верно: ряд из 4 + по одному квадрату сверху и снизу"
    },
    {
     "text": "Г",
     "error": "space",
     "why": "Два квадрата с одной стороны ряда накладываются"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 19,
   "topic": "data",
   "programCodes": "5.5.1.7, 5.4.1.2",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "В классе 30 учеников: 18 занимаются шахматами, 15 футболом, а 5 не занимаются ни тем, ни другим. Сколько учеников занимаются и шахматами, и футболом?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 260\" width=\"440\" height=\"260\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"440\" height=\"260\" rx=\"14\" fill=\"#ffffff\"/><rect x=\"12\" y=\"12\" width=\"416\" height=\"236\" rx=\"10\" fill=\"none\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><text x=\"24.0\" y=\"34.0\" font-size=\"14\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"700\">Класс: 30 учеников</text><circle cx=\"170\" cy=\"135\" r=\"78\" fill=\"#2f6fde\" fill-opacity=\".18\" stroke=\"#2f6fde\" stroke-width=\"2\"/><circle cx=\"270\" cy=\"135\" r=\"78\" fill=\"#d6453d\" fill-opacity=\".14\" stroke=\"#d6453d\" stroke-width=\"2\"/><text x=\"130.0\" y=\"128.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">Шахматы</text><text x=\"130.0\" y=\"148.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">18</text><text x=\"312.0\" y=\"128.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">Футбол</text><text x=\"312.0\" y=\"148.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">15</text><text x=\"220.0\" y=\"142.0\" font-size=\"26\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">?</text><text x=\"416.0\" y=\"238.0\" font-size=\"13\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">Ни там, ни там: 5</text></svg>",
   "choices": [
    {
     "text": "8",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3",
     "error": "rule",
     "why": "Не вычел 5 учеников «ни там, ни там»"
    },
    {
     "text": "5",
     "error": "read",
     "why": "Взял число из условия"
    },
    {
     "text": "12",
     "error": "concept",
     "why": "Вычел шахматистов из всего класса"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "data",
   "programCodes": "5.4.3.3",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "visual",
   "question": "Во сколько раз в четверг решили больше задач, чем в понедельник?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 290\" width=\"480\" height=\"290\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"480\" height=\"290\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"64\" y1=\"236.0\" x2=\"460\" y2=\"236.0\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"56.0\" y=\"240.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"64\" y1=\"210.2\" x2=\"460\" y2=\"210.2\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"56.0\" y=\"214.2\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"64\" y1=\"184.5\" x2=\"460\" y2=\"184.5\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"56.0\" y=\"188.5\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">8</text><line x1=\"64\" y1=\"158.8\" x2=\"460\" y2=\"158.8\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"56.0\" y=\"162.8\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">12</text><line x1=\"64\" y1=\"133.0\" x2=\"460\" y2=\"133.0\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"56.0\" y=\"137.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">16</text><line x1=\"64\" y1=\"107.2\" x2=\"460\" y2=\"107.2\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"56.0\" y=\"111.2\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">20</text><line x1=\"64\" y1=\"81.5\" x2=\"460\" y2=\"81.5\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"56.0\" y=\"85.5\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">24</text><line x1=\"64\" y1=\"55.8\" x2=\"460\" y2=\"55.8\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"56.0\" y=\"59.8\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">28</text><line x1=\"64\" y1=\"30.0\" x2=\"460\" y2=\"30.0\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"56.0\" y=\"34.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">32</text><line x1=\"64\" y1=\"236\" x2=\"64\" y2=\"30\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"64\" y1=\"236\" x2=\"460\" y2=\"236\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><rect x=\"91.7\" y=\"184.5\" width=\"46\" height=\"51.5\" fill=\"#2f6fde\" rx=\"3\"/><text x=\"114.7\" y=\"256.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">Пн</text><rect x=\"165.3\" y=\"107.2\" width=\"46\" height=\"128.8\" fill=\"#2f6fde\" rx=\"3\"/><text x=\"188.3\" y=\"256.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">Вт</text><rect x=\"239.0\" y=\"133.0\" width=\"46\" height=\"103.0\" fill=\"#2f6fde\" rx=\"3\"/><text x=\"262.0\" y=\"256.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">Ср</text><rect x=\"312.7\" y=\"30.0\" width=\"46\" height=\"206.0\" fill=\"#2f6fde\" rx=\"3\"/><text x=\"335.7\" y=\"256.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">Чт</text><rect x=\"386.3\" y=\"81.5\" width=\"46\" height=\"154.5\" fill=\"#2f6fde\" rx=\"3\"/><text x=\"409.3\" y=\"256.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">Пт</text><text x=\"64.0\" y=\"18.0\" font-size=\"13\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"700\">Решено задач за день</text></svg>",
   "choices": [
    {
     "text": "24",
     "error": "read",
     "why": "Нашёл разность («на сколько»), а нужно отношение («во сколько раз»)"
    },
    {
     "text": "40",
     "error": "read",
     "why": "Сложил два значения"
    },
    {
     "text": "4",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "2",
     "error": "read",
     "why": "Сравнил со средой, а не с понедельником"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "data",
   "programCodes": "5.5.2.3, 5.1.1.9",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "visual",
   "question": "Какое число соответствует точке A на координатном луче?",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 660 130\" width=\"660\" height=\"130\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"660\" height=\"130\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"30\" y1=\"78\" x2=\"640\" y2=\"78\" stroke=\"#1d2433\" stroke-width=\"2\"/><path d=\"M 640 78 l -10 -6 l 0 12 z\" fill=\"#1d2433\"/><line x1=\"40.0\" y1=\"66\" x2=\"40.0\" y2=\"90\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"40.0\" y=\"110.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">0</text><line x1=\"87.5\" y1=\"71\" x2=\"87.5\" y2=\"85\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"135.0\" y1=\"71\" x2=\"135.0\" y2=\"85\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"182.5\" y1=\"71\" x2=\"182.5\" y2=\"85\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"230.0\" y1=\"66\" x2=\"230.0\" y2=\"90\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"230.0\" y=\"110.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">1</text><line x1=\"277.5\" y1=\"71\" x2=\"277.5\" y2=\"85\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"325.0\" y1=\"71\" x2=\"325.0\" y2=\"85\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"372.5\" y1=\"71\" x2=\"372.5\" y2=\"85\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"420.0\" y1=\"66\" x2=\"420.0\" y2=\"90\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"420.0\" y=\"110.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">2</text><line x1=\"467.5\" y1=\"71\" x2=\"467.5\" y2=\"85\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"515.0\" y1=\"71\" x2=\"515.0\" y2=\"85\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"562.5\" y1=\"71\" x2=\"562.5\" y2=\"85\" stroke=\"#1d2433\" stroke-width=\"1.5\"/><line x1=\"610.0\" y1=\"66\" x2=\"610.0\" y2=\"90\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"610.0\" y=\"110.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"700\">3</text><circle cx=\"562.5\" cy=\"78\" r=\"6\" fill=\"#d6453d\"/><text x=\"562.5\" y=\"60.0\" font-size=\"18\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">A</text></svg>",
   "choices": [
    {
     "text": "2 3/5",
     "error": "concept",
     "why": "Посчитал штрихи, а не промежутки"
    },
    {
     "text": "2 3/4",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3 1/4",
     "error": "read",
     "why": "Отсчитал от 3 вперёд, а не назад"
    },
    {
     "text": "2 1/4",
     "error": "read",
     "why": "Отсчитал только одно деление от 2"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "word",
   "programCodes": "5.5.1.3",
   "difficulty": 3,
   "expectedSec": 100,
   "skill": "logic",
   "question": "Один кран наполняет бассейн за 3 часа, другой за 6 часов. За сколько часов они наполнят бассейн, работая вместе?",
   "figure": null,
   "choices": [
    {
     "text": "4,5 ч",
     "error": "concept",
     "why": "Взял среднее арифметическое времён"
    },
    {
     "text": "9 ч",
     "error": "concept",
     "why": "Сложил времена"
    },
    {
     "text": "3 ч",
     "error": "read",
     "why": "Взял время быстрого крана"
    },
    {
     "text": "2 ч",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 23,
   "topic": "word",
   "programCodes": "5.5.1.4, 5.5.1.5",
   "difficulty": 3,
   "expectedSec": 120,
   "skill": "logic",
   "question": "Айя потратила 1/3 своих денег на книгу, затем 1/2 остатка на тетради. После этого у неё осталось 600 ₸. Сколько денег у неё было сначала?",
   "figure": null,
   "choices": [
    {
     "text": "1800 ₸",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3600 ₸",
     "error": "read",
     "why": "Взял 1/2 от всей суммы, а не от остатка"
    },
    {
     "text": "1200 ₸",
     "error": "rule",
     "why": "Учёл только вторую покупку"
    },
    {
     "text": "900 ₸",
     "error": "calc",
     "why": "Ошибка при обратном счёте"
    }
   ],
   "correctIndex": 0
  }
 ]
};
