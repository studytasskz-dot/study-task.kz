// Банк диагностики 7 класса. Источник тем: Типовая учебная программа «Алгебра» 7–9 кл., приказ МП РК № 399 от 16.09.2022 (изм. приказом № 467 от 21.11.2022); геометрия: темы по общепринятому курсу, текст программы не сверен
import type { DiagData } from '../../shared/diagnostic';

export const DIAG7: DiagData = {
 "version": 1,
 "grade": 7,
 "keyTopics": [
  "pow",
  "poly",
  "fsm",
  "afr",
  "func"
 ],
 "title": "Диагностика знаний, 7 класс",
 "durationMin": 26,
 "source": "Типовая учебная программа «Алгебра» 7–9 кл., приказ МП РК № 399 от 16.09.2022 (изм. приказом № 467 от 21.11.2022); геометрия: темы по общепринятому курсу, текст программы не сверен",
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
   "name": "Степени и стандартный вид числа",
   "tip": "Выписать три свойства степеней на карточку и прочитать вслух перед каждым примером. Отрицательное основание в скобках и без скобок разбирать отдельно."
  },
  "poly": {
   "name": "Одночлены и многочлены",
   "tip": "При раскрытии скобок со знаком «минус» ставить стрелку к каждому слагаемому. Умножение многочленов делать «каждый на каждый» с подсчётом числа слагаемых."
  },
  "fsm": {
   "name": "Формулы сокращённого умножения",
   "tip": "Выучить три формулы наизусть и проверять результат подстановкой x = 1 или x = 2. Для разложения: сначала общий множитель, потом формула."
  },
  "afr": {
   "name": "Алгебраические дроби",
   "tip": "Перед сокращением разложить числитель и знаменатель на множители. Всегда записывать, при каких x знаменатель равен нулю."
  },
  "func": {
   "name": "Функции и графики",
   "tip": "Читать график в таком порядке: где пересекает ось Oy (число b), как меняется y при шаге x на 1 (число k). Подставлять точку для проверки формулы."
  },
  "stat": {
   "name": "Статистика",
   "tip": "Различать абсолютную и относительную частоту. Относительная частота = абсолютная : общее число значений."
  },
  "geo": {
   "name": "Геометрия",
   "tip": "Рисовать чертёж к каждой задаче и подписывать известные углы. Помнить: смежные в сумме 180°, односторонние при параллельных прямых тоже."
  },
  "word": {
   "name": "Текстовые задачи",
   "tip": "Вводить x для того, что спрашивают в задаче, и составлять уравнение по одному предложению условия. Проверять ответ подстановкой в условие."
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
   "programCodes": "7.1.1.1",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "concept",
   "question": "Запишите число 0,00042 в стандартном виде.",
   "figure": null,
   "choices": [
    {
     "text": "4,2 · 10⁻³",
     "error": "place",
     "why": "Ошибка в порядке числа: передвинул запятую на 3 знака"
    },
    {
     "text": "4,2 · 10⁻⁴",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "42 · 10⁻⁵",
     "error": "concept",
     "why": "Множитель не лежит между 1 и 10, запись не стандартная"
    },
    {
     "text": "4,2 · 10⁴",
     "error": "rule",
     "why": "Показатель степени положительный вместо отрицательного"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 2,
   "topic": "pow",
   "programCodes": "7.1.1.4, 7.2.1.1",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Найдите значение выражения: (2³)² · 2⁻⁴",
   "figure": null,
   "choices": [
    {
     "text": "2",
     "error": "rule",
     "why": "Сложил показатели в скобке: (2³)² = 2⁵"
    },
    {
     "text": "1024",
     "error": "rule",
     "why": "Вычел показатель −4 вместо сложения: 2⁶ · 2⁻⁴ = 2¹⁰"
    },
    {
     "text": "16",
     "error": "calc",
     "why": "Ошибка при сложении показателей: 6 − 2"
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
   "programCodes": "7.1.1.2",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Вычислите: −3² + (−3)²",
   "figure": null,
   "choices": [
    {
     "text": "0",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "−18",
     "error": "concept",
     "why": "Решил, что (−3)² = −9"
    },
    {
     "text": "18",
     "error": "concept",
     "why": "Решил, что −3² = 9"
    },
    {
     "text": "−6",
     "error": "read",
     "why": "Сложил −3 и −3 вместо возведения в степень"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 4,
   "topic": "poly",
   "programCodes": "7.2.2.1",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "calc",
   "question": "Приведите одночлен к стандартному виду: 3a² · (−2a) · b",
   "figure": null,
   "choices": [
    {
     "text": "−6a²b",
     "error": "rule",
     "why": "Не сложил показатели: a² · a = a²"
    },
    {
     "text": "6a³b",
     "error": "rule",
     "why": "Потерял знак минус"
    },
    {
     "text": "−6a³b",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "−5a³b",
     "error": "calc",
     "why": "Сложил коэффициенты вместо умножения"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 5,
   "topic": "poly",
   "programCodes": "7.2.2.4",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Упростите: (2x² + 3x) − (x² − 4x + 1)",
   "figure": null,
   "choices": [
    {
     "text": "x² − x + 1",
     "error": "rule",
     "why": "Знаки в скобках не изменены на противоположные"
    },
    {
     "text": "x² + 7x − 1",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x² + 7x + 1",
     "error": "rule",
     "why": "Знак изменён не у всех слагаемых скобки"
    },
    {
     "text": "3x² + 7x − 1",
     "error": "calc",
     "why": "2x² − x² посчитано как 3x²"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 6,
   "topic": "poly",
   "programCodes": "7.2.2.6",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Выполните умножение: (x + 3)(x − 5)",
   "figure": null,
   "choices": [
    {
     "text": "x² − 15",
     "error": "rule",
     "why": "Перемножил только первые и последние слагаемые"
    },
    {
     "text": "x² + 2x − 15",
     "error": "calc",
     "why": "Ошибка в знаке при сложении 3x и −5x"
    },
    {
     "text": "x² − 2x + 15",
     "error": "calc",
     "why": "Неверный знак у произведения 3 · (−5)"
    },
    {
     "text": "x² − 2x − 15",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 7,
   "topic": "fsm",
   "programCodes": "7.2.3.1",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Раскройте скобки: (2x − 3)²",
   "figure": null,
   "choices": [
    {
     "text": "4x² − 12x + 9",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "4x² − 9",
     "error": "rule",
     "why": "Применил формулу разности квадратов"
    },
    {
     "text": "4x² + 9",
     "error": "rule",
     "why": "Пропустил удвоенное произведение"
    },
    {
     "text": "4x² − 6x + 9",
     "error": "rule",
     "why": "Забыл множитель 2 в удвоенном произведении"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 8,
   "topic": "fsm",
   "programCodes": "7.2.3.3",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "calc",
   "question": "Разложите на множители: 6x³ − 9x²",
   "figure": null,
   "choices": [
    {
     "text": "3x(2x² − 3x)",
     "error": "rule",
     "why": "Вынес общий множитель не полностью"
    },
    {
     "text": "3x²(2x + 3)",
     "error": "calc",
     "why": "Ошибка в знаке внутри скобки"
    },
    {
     "text": "3x²(2x − 3)",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "3x²(2x − 9)",
     "error": "calc",
     "why": "Не разделил второй член на 3x²"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 9,
   "topic": "fsm",
   "programCodes": "7.1.1.7",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "logic",
   "question": "Вычислите рационально: 51² − 49²",
   "figure": null,
   "choices": [
    {
     "text": "4",
     "error": "rule",
     "why": "Посчитал (51 − 49)²"
    },
    {
     "text": "200",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "2",
     "error": "rule",
     "why": "Вычел числа 51 − 49, а не квадраты"
    },
    {
     "text": "100",
     "error": "calc",
     "why": "Ошибка: взял половину суммы"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 10,
   "topic": "afr",
   "programCodes": "7.2.5.2",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Сократите дробь: (x² − 9)/(x + 3)",
   "figure": null,
   "choices": [
    {
     "text": "x² − 3",
     "error": "rule",
     "why": "Сократил 9 и 3 как слагаемые"
    },
    {
     "text": "x + 3",
     "error": "rule",
     "why": "Применил формулу неверно: (x − 3)(x − 3)"
    },
    {
     "text": "−3",
     "error": "concept",
     "why": "Сократил x² с x и 9 с 3 как множители"
    },
    {
     "text": "x − 3",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 11,
   "topic": "afr",
   "programCodes": "7.2.5.3",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "calc",
   "question": "Выполните сложение: 1/a + 1/b",
   "figure": null,
   "choices": [
    {
     "text": "(a + b)/(ab)",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "2/(a + b)",
     "error": "rule",
     "why": "Сложил числители и знаменатели отдельно"
    },
    {
     "text": "1/(ab)",
     "error": "rule",
     "why": "Перемножил дроби вместо сложения"
    },
    {
     "text": "1/(a + b)",
     "error": "rule",
     "why": "Сложил только знаменатели"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 12,
   "topic": "afr",
   "programCodes": "7.2.5.1",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "concept",
   "question": "При каком значении x выражение 5/(x − 4) не имеет смысла?",
   "figure": null,
   "choices": [
    {
     "text": "x = −4",
     "error": "rule",
     "why": "Ошибка в знаке: решил x + 4 = 0"
    },
    {
     "text": "x = 0",
     "error": "concept",
     "why": "Решил, что в знаменателе не должно быть переменной"
    },
    {
     "text": "x = 4",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "x = 5",
     "error": "read",
     "why": "Взял число из числителя"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 13,
   "topic": "func",
   "programCodes": "7.4.2.2",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "concept",
   "question": "В какой точке график функции y = 2x − 3 пересекает ось Oy?",
   "figure": null,
   "choices": [
    {
     "text": "(−3; 0)",
     "error": "read",
     "why": "Перепутал порядок координат"
    },
    {
     "text": "(0; −3)",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "(1,5; 0)",
     "error": "concept",
     "why": "Нашёл пересечение с осью Ox"
    },
    {
     "text": "(0; 2)",
     "error": "rule",
     "why": "Взял коэффициент k вместо числа b"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 14,
   "topic": "func",
   "programCodes": "7.4.2.1",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "visual",
   "question": "Прямая на рисунке задаёт линейную функцию. Найдите её формулу.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 400\" width=\"420\" height=\"400\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"420\" height=\"400\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"40\" y1=\"30\" x2=\"40\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"30\" x2=\"380\" y2=\"30\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"40.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−5</text><text x=\"200.0\" y=\"374.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−5</text><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"64\" x2=\"380\" y2=\"64\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"74.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−4</text><text x=\"200.0\" y=\"340.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−4</text><line x1=\"108\" y1=\"30\" x2=\"108\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"98\" x2=\"380\" y2=\"98\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"108.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−3</text><text x=\"200.0\" y=\"306.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−3</text><line x1=\"142\" y1=\"30\" x2=\"142\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"132\" x2=\"380\" y2=\"132\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"142.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−2</text><text x=\"200.0\" y=\"272.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−2</text><line x1=\"176\" y1=\"30\" x2=\"176\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"166\" x2=\"380\" y2=\"166\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"176.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−1</text><text x=\"200.0\" y=\"238.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−1</text><line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"200\" x2=\"380\" y2=\"200\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"244\" y1=\"30\" x2=\"244\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"234\" x2=\"380\" y2=\"234\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"244.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"200.0\" y=\"170.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"278\" y1=\"30\" x2=\"278\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"268\" x2=\"380\" y2=\"268\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"278.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"200.0\" y=\"136.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"312\" y1=\"30\" x2=\"312\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"302\" x2=\"380\" y2=\"302\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"312.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"200.0\" y=\"102.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"346\" y1=\"30\" x2=\"346\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"336\" x2=\"380\" y2=\"336\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"346.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><text x=\"200.0\" y=\"68.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"380\" y1=\"30\" x2=\"380\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"370\" x2=\"380\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"380.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><text x=\"200.0\" y=\"34.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"40\" y1=\"200\" x2=\"388\" y2=\"200\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"210\" y1=\"370\" x2=\"210\" y2=\"22\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"388.0\" y=\"218.0\" font-size=\"14\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">x</text><text x=\"222.0\" y=\"30.0\" font-size=\"14\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"700\">y</text><text x=\"202.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"108.0\" y1=\"370.0\" x2=\"278.0\" y2=\"30.0\" stroke=\"#2f6fde\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"286.0\" y=\"34.0\" font-size=\"14\" text-anchor=\"start\" fill=\"#2f6fde\" font-weight=\"700\">y = f(x)</text><circle cx=\"210\" cy=\"166\" r=\"5\" fill=\"#d6453d\"/><circle cx=\"244\" cy=\"98\" r=\"5\" fill=\"#d6453d\"/></svg>",
   "choices": [
    {
     "text": "y = x + 1",
     "error": "rule",
     "why": "Определил наклон неверно"
    },
    {
     "text": "y = 2x − 1",
     "error": "rule",
     "why": "Перепутал знак числа b"
    },
    {
     "text": "y = ½x + 1",
     "error": "concept",
     "why": "Взял наклон как «1 вправо на 2 вверх» наоборот"
    },
    {
     "text": "y = 2x + 1",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 15,
   "topic": "func",
   "programCodes": "7.4.3.1",
   "difficulty": 3,
   "expectedSec": 90,
   "skill": "visual",
   "question": "На рисунке построены графики функций y = x + 1 и y = −x + 5. Найдите решение системы уравнений.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 400\" width=\"420\" height=\"400\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"420\" height=\"400\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"40\" y1=\"30\" x2=\"40\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"30\" x2=\"380\" y2=\"30\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"40.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−5</text><text x=\"200.0\" y=\"374.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−5</text><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"64\" x2=\"380\" y2=\"64\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"74.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−4</text><text x=\"200.0\" y=\"340.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−4</text><line x1=\"108\" y1=\"30\" x2=\"108\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"98\" x2=\"380\" y2=\"98\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"108.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−3</text><text x=\"200.0\" y=\"306.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−3</text><line x1=\"142\" y1=\"30\" x2=\"142\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"132\" x2=\"380\" y2=\"132\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"142.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−2</text><text x=\"200.0\" y=\"272.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−2</text><line x1=\"176\" y1=\"30\" x2=\"176\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"166\" x2=\"380\" y2=\"166\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"176.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−1</text><text x=\"200.0\" y=\"238.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−1</text><line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"200\" x2=\"380\" y2=\"200\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"244\" y1=\"30\" x2=\"244\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"234\" x2=\"380\" y2=\"234\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"244.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"200.0\" y=\"170.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"278\" y1=\"30\" x2=\"278\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"268\" x2=\"380\" y2=\"268\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"278.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"200.0\" y=\"136.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"312\" y1=\"30\" x2=\"312\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"302\" x2=\"380\" y2=\"302\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"312.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"200.0\" y=\"102.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"346\" y1=\"30\" x2=\"346\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"336\" x2=\"380\" y2=\"336\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"346.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><text x=\"200.0\" y=\"68.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"380\" y1=\"30\" x2=\"380\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"370\" x2=\"380\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"380.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><text x=\"200.0\" y=\"34.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"40\" y1=\"200\" x2=\"388\" y2=\"200\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"210\" y1=\"370\" x2=\"210\" y2=\"22\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"388.0\" y=\"218.0\" font-size=\"14\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">x</text><text x=\"222.0\" y=\"30.0\" font-size=\"14\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"700\">y</text><text x=\"202.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"40.0\" y1=\"336.0\" x2=\"346.0\" y2=\"30.0\" stroke=\"#2f6fde\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"30.0\" x2=\"380.0\" y2=\"200.0\" stroke=\"#d6453d\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"278\" cy=\"98\" r=\"5\" fill=\"#d6453d\"/></svg>",
   "choices": [
    {
     "text": "(2; 3)",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "(3; 2)",
     "error": "read",
     "why": "Перепутал порядок координат"
    },
    {
     "text": "(0; 1)",
     "error": "concept",
     "why": "Взял точку пересечения одной прямой с осью Oy"
    },
    {
     "text": "(0; 5)",
     "error": "concept",
     "why": "Взял точку пересечения другой прямой с осью Oy"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 16,
   "topic": "func",
   "programCodes": "7.4.4.1",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "concept",
   "question": "Через какую точку проходит график функции y = −2x²?",
   "figure": null,
   "choices": [
    {
     "text": "(−1; 2)",
     "error": "rule",
     "why": "Не учёл, что (−1)² = 1"
    },
    {
     "text": "(2; −4)",
     "error": "rule",
     "why": "Забыл возвести x в квадрат"
    },
    {
     "text": "(1; −2)",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "(−2; 4)",
     "error": "rule",
     "why": "Применил формулу y = −2x"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 17,
   "topic": "stat",
   "programCodes": "7.3.3.2",
   "difficulty": 1,
   "expectedSec": 60,
   "skill": "concept",
   "question": "В выборке: 2, 3, 3, 4, 3, 5, 2, 3, 4, 3. Какова относительная частота варианты 3?",
   "figure": null,
   "choices": [
    {
     "text": "5",
     "error": "concept",
     "why": "Назвал абсолютную частоту"
    },
    {
     "text": "0,5",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "0,3",
     "error": "read",
     "why": "Разделил значение варианты на 10"
    },
    {
     "text": "0,05",
     "error": "place",
     "why": "Неверно поставил запятую при делении"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 18,
   "topic": "stat",
   "programCodes": "7.3.3.3",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "visual",
   "question": "По полигону частот найдите, сколько всего значений в выборке.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 290\" width=\"460\" height=\"290\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"460\" height=\"290\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"60\" y1=\"236.0\" x2=\"430\" y2=\"236.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"240.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"60\" y1=\"206.6\" x2=\"430\" y2=\"206.6\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"210.6\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"60\" y1=\"177.1\" x2=\"430\" y2=\"177.1\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"181.1\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"60\" y1=\"147.7\" x2=\"430\" y2=\"147.7\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"151.7\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"60\" y1=\"118.3\" x2=\"430\" y2=\"118.3\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"122.3\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"60\" y1=\"88.9\" x2=\"430\" y2=\"88.9\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"92.9\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"60\" y1=\"59.4\" x2=\"430\" y2=\"59.4\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"63.4\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">6</text><line x1=\"60\" y1=\"30.0\" x2=\"430\" y2=\"30.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"34.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">7</text><line x1=\"60\" y1=\"236\" x2=\"434\" y2=\"236\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"60\" y1=\"236\" x2=\"60\" y2=\"26\" stroke=\"#1d2433\" stroke-width=\"2\"/><polyline fill=\"none\" stroke=\"#2f6fde\" stroke-width=\"3\" points=\"96.0,177.1 168.0,118.3 240.0,59.4 312.0,88.9 384.0,147.7\"/><circle cx=\"96.0\" cy=\"177.1\" r=\"5\" fill=\"#2f6fde\"/><text x=\"96.0\" y=\"254.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><circle cx=\"168.0\" cy=\"118.3\" r=\"5\" fill=\"#2f6fde\"/><text x=\"168.0\" y=\"254.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><circle cx=\"240.0\" cy=\"59.4\" r=\"5\" fill=\"#2f6fde\"/><text x=\"240.0\" y=\"254.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><circle cx=\"312.0\" cy=\"88.9\" r=\"5\" fill=\"#2f6fde\"/><text x=\"312.0\" y=\"254.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><circle cx=\"384.0\" cy=\"147.7\" r=\"5\" fill=\"#2f6fde\"/><text x=\"384.0\" y=\"254.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><text x=\"60.0\" y=\"18.0\" font-size=\"12\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"700\">Частота (сколько раз встретилось значение)</text><text x=\"430.0\" y=\"272.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">значение</text></svg>",
   "choices": [
    {
     "text": "6",
     "error": "read",
     "why": "Назвал наибольшую частоту"
    },
    {
     "text": "5",
     "error": "concept",
     "why": "Посчитал количество различных значений"
    },
    {
     "text": "15",
     "error": "calc",
     "why": "Не учёл одно из значений при сложении"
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
   "id": 19,
   "topic": "geo",
   "programCodes": "геометрия 7: смежные углы",
   "difficulty": 2,
   "expectedSec": 70,
   "skill": "logic",
   "question": "Один из смежных углов на 40° больше другого. Найдите меньший угол.",
   "figure": null,
   "choices": [
    {
     "text": "70°",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "110°",
     "error": "read",
     "why": "Нашёл больший угол вместо меньшего"
    },
    {
     "text": "90°",
     "error": "concept",
     "why": "Решил, что смежные углы равны"
    },
    {
     "text": "140°",
     "error": "rule",
     "why": "Вычел 40° из 180°"
    }
   ],
   "correctIndex": 0
  },
  {
   "id": 20,
   "topic": "geo",
   "programCodes": "геометрия 7: параллельные прямые",
   "difficulty": 3,
   "expectedSec": 80,
   "skill": "visual",
   "question": "Прямые a и b параллельны. Найдите угол 2.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 250\" width=\"420\" height=\"250\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"420\" height=\"250\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"30\" y1=\"70\" x2=\"390\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><line x1=\"30\" y1=\"180\" x2=\"390\" y2=\"180\" stroke=\"#1d2433\" stroke-width=\"2.5\"/><text x=\"394.0\" y=\"62.0\" font-size=\"16\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">a</text><text x=\"394.0\" y=\"172.0\" font-size=\"16\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">b</text><line x1=\"162.0\" y1=\"10\" x2=\"269.3\" y2=\"240\" stroke=\"#2f6fde\" stroke-width=\"2.5\"/><path d=\"M 224 70 A 34 34 0 0 1 204.4 100.8\" fill=\"none\" stroke=\"#d6453d\" stroke-width=\"2.5\"/><text x=\"250.0\" y=\"92.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">65°</text><path d=\"M 275.29384239704984 180 A 34 34 0 0 0 226.9 149.2\" fill=\"none\" stroke=\"#d6453d\" stroke-width=\"2.5\"/><text x=\"285.3\" y=\"150.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">2</text></svg>",
   "choices": [
    {
     "text": "65°",
     "error": "concept",
     "why": "Решил, что односторонние углы равны"
    },
    {
     "text": "25°",
     "error": "rule",
     "why": "Вычел 65° из 90°"
    },
    {
     "text": "115°",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "125°",
     "error": "calc",
     "why": "Ошибка при вычитании из 180°"
    }
   ],
   "correctIndex": 2
  },
  {
   "id": 21,
   "topic": "word",
   "programCodes": "7.4.6.1",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "logic",
   "question": "Сумма трёх последовательных натуральных чисел равна 81. Найдите наибольшее из них.",
   "figure": null,
   "choices": [
    {
     "text": "27",
     "error": "read",
     "why": "Нашёл среднее число"
    },
    {
     "text": "28",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "26",
     "error": "read",
     "why": "Нашёл наименьшее число"
    },
    {
     "text": "29",
     "error": "calc",
     "why": "Ошибка при составлении цепочки чисел"
    }
   ],
   "correctIndex": 1
  },
  {
   "id": 22,
   "topic": "word",
   "programCodes": "7.4.6.1",
   "difficulty": 2,
   "expectedSec": 80,
   "skill": "logic",
   "question": "Скорость лодки по течению реки 18 км/ч, а против течения 12 км/ч. Найдите скорость течения.",
   "figure": null,
   "choices": [
    {
     "text": "15 км/ч",
     "error": "read",
     "why": "Нашёл собственную скорость лодки"
    },
    {
     "text": "6 км/ч",
     "error": "rule",
     "why": "Не разделил разность на 2"
    },
    {
     "text": "30 км/ч",
     "error": "rule",
     "why": "Сложил скорости"
    },
    {
     "text": "3 км/ч",
     "error": null,
     "why": "Верно"
    }
   ],
   "correctIndex": 3
  },
  {
   "id": 23,
   "topic": "word",
   "programCodes": "7.4.5.1",
   "difficulty": 2,
   "expectedSec": 60,
   "skill": "concept",
   "question": "Сторону квадрата увеличили в 3 раза. Во сколько раз увеличилась его площадь?",
   "figure": null,
   "choices": [
    {
     "text": "в 9 раз",
     "error": null,
     "why": "Верно"
    },
    {
     "text": "в 3 раза",
     "error": "concept",
     "why": "Решил, что площадь меняется во столько же раз, что и сторона"
    },
    {
     "text": "в 6 раз",
     "error": "rule",
     "why": "Умножил 3 на 2 вместо возведения в квадрат"
    },
    {
     "text": "в 12 раз",
     "error": "rule",
     "why": "Умножил 3 на 4"
    }
   ],
   "correctIndex": 0
  }
 ]
};
