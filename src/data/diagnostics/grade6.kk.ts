// Қазақ тіліндегі нұсқа: 6-сынып диагностикасы (русская версия: grade6.ts). Структура, коды ошибок и correctIndex совпадают с оригиналом.
import type { DiagData } from '../../shared/diagnostic';

export const DIAG6_KK: DiagData = {
 "version": 1,
 "grade": 6,
 "keyTopics": [
  "ratio",
  "rat",
  "line",
  "alg",
  "word"
 ],
 "title": "Білімді диагностикалау, 6-сынып",
 "durationMin": 27,
 "source": "«Математика» 5–6-сыныптарға арналған үлгілік оқу бағдарламасы, ҚР Оқу-ағарту министрлігінің 2022 жылғы 16 қыркүйектегі № 399 бұйрығына 52-қосымша",
 "errorTypes": {
  "calc": {
   "name": "Есептеу қатесі",
   "kind": "careless",
   "desc": "Әдісі дұрыс, бірақ арифметикада қате кетті. Өзін тексеру әдетімен жөнделеді."
  },
  "read": {
   "name": "Басқаны оқыған",
   "kind": "careless",
   "desc": "Басқа сұраққа жауап берген немесе шартта бір сөзді өткізіп алған."
  },
  "order": {
   "name": "Амалдар реті",
   "kind": "careless",
   "desc": "Амалдар дұрыс емес ретпен орындалған (жақша, көбейту, дәреже)."
  },
  "place": {
   "name": "Разрядтар мен үтір",
   "kind": "careless",
   "desc": "Цифрлар дұрыс, бірақ өз орнында емес: нөл түсіп қалған, үтір жылжып кеткен."
  },
  "rule": {
   "name": "Басқа ереже",
   "kind": "gap",
   "desc": "«Ұқсас» тәсіл қолданылған. Бір ережені талдап, 10 мысал шығарумен түзетіледі."
  },
  "concept": {
   "name": "Ұғымдағы олқылық",
   "kind": "gap",
   "desc": "Терминнің немесе амалдың мағынасы толық түсінікті емес. Жаттығу емес, түсіндіру керек."
  },
  "space": {
   "name": "Кеңістікті елестету",
   "kind": "gap",
   "desc": "Фигураны немесе сызбаны ойда елестету қиын. Қағаз, қайшы, сурет көмектеседі."
  }
 },
 "topics": {
  "ratio": {
   "name": "Қатынастар, пропорциялар, пайыздар",
   "tip": "Пропорцияға берілген кез келген есепті кесте түрінде жазу. Шамалар бірге өсе ме (тура), әлде біреуі өсіп, екіншісі кемиді ме (кері) – оны бөлек анықтау."
  },
  "rat": {
   "name": "Рационал сандар",
   "tip": "Таңбалармен амал жасар алдында ережені дауыстап айту: «минус минусқа көбейтсе, плюс шығады». Теріс сандарды азайту және көбейту бойынша 10 мысалдан шығару."
  },
  "line": {
   "name": "Координаталық түзу және модуль",
   "tip": "Әр есепке координаталық түзу сызу. Модульді «нөлден қашықтық» деп оқу."
  },
  "alg": {
   "name": "Өрнектер, теңдеулер, теңсіздіктер",
   "tip": "Жақшаны ашқанда әр қосылғышқа көбейтіп, таңбасын сызып қою. Теңсіздікте теріс санға көбейтсе немесе бөлсе, таңба өзгеретінін есте сақтау."
  },
  "geo": {
   "name": "Геометрия",
   "tip": "Сызбада қайсысы x, қайсысы y координатасы екенін жазып қою. Шеңбер үшін мәндерді қоймас бұрын формуланы жазып алу."
  },
  "stat": {
   "name": "Статистика және комбинаторика",
   "tip": "Медиананы табар алдында қатарды әрқашан реттеп алу. Мода, орта мән, медиана: үш анықтаманы карточкаға жазып алу."
  },
  "word": {
   "name": "Мәтінді есептер және графиктер",
   "tip": "Қысқаша жазбаны және өлшем бірліктерін жазып алу. Орташа жылдамдық үшін бүкіл жолды және бүкіл уақытты есептеу."
  }
 },
 "confidenceLevels": [
  "sure",
  "doubt",
  "guess"
 ],
 "difficultyWeights": {
  "1": 1,
  "2": 1.5,
  "3": 2
 },
 "questions": [
  {
   "id": 1,
   "topic": "ratio",
   "programCodes": "6.1.2.6",
   "difficulty": 1,
   "expectedSec": 50,
   "skill": "logic",
   "question": "60 саны 2 : 3 қатынасында бөлінді. Үлкен бөлігін табыңыз.",
   "figure": null,
   "choices": [
    {
     "text": "24",
     "error": "read",
     "why": "Үлкен бөліктің орнына кіші бөлікті тапқан"
    },
    {
     "text": "36",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "30",
     "error": "rule",
     "why": "Қатынасты ескермей, екіге бөлген"
    },
    {
     "text": "40",
     "error": "concept",
     "why": "Бүкіл санның 2/3-ін алған"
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
   "question": "Пропорцияны шешіңіз: x : 12 = 5 : 3",
   "figure": null,
   "choices": [
    {
     "text": "x = 7,2",
     "error": "rule",
     "why": "Қатынасты аударып жіберген: x = 12 · 3 : 5"
    },
    {
     "text": "x = 36",
     "error": "rule",
     "why": "12-ні 3-ке көбейткен"
    },
    {
     "text": "x = 60",
     "error": "rule",
     "why": "12-ні 5-ке көбейтіп, 3-ке бөлмеген"
    },
    {
     "text": "x = 20",
     "error": null,
     "why": "Дұрыс"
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
   "question": "4 жұмысшы жұмысты 12 күнде орындайды. Барлығы бірдей жылдамдықпен жұмыс істесе, сол жұмысты 6 жұмысшы неше күнде орындайды?",
   "figure": null,
   "choices": [
    {
     "text": "8 күн",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "18 күн",
     "error": "concept",
     "why": "Тура пропорционалдық деп шешкен: жұмысшы көп болса, күн де көп"
    },
    {
     "text": "6 күн",
     "error": "rule",
     "why": "Жұмысшылар санын азайтқан: 12 − 6"
    },
    {
     "text": "2 күн",
     "error": "calc",
     "why": "12-ні 6-ға бөлген"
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
   "question": "Картаның масштабы 1 : 50 000. Картада екі қала арасы 4 см. Жерде бұл қашықтық қанша?",
   "figure": null,
   "choices": [
    {
     "text": "20 км",
     "error": "place",
     "why": "Сантиметрді километрге аударғанда қате кеткен"
    },
    {
     "text": "200 км",
     "error": "place",
     "why": "Сантиметрді километрге аударған жоқ"
    },
    {
     "text": "2 км",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "125 м",
     "error": "concept",
     "why": "Масштабты 4-ке көбейтпей, бөлген"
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
   "question": "Бір санның 40%-ы 56-ға тең. Сол санды табыңыз.",
   "figure": null,
   "choices": [
    {
     "text": "22,4",
     "error": "concept",
     "why": "56-ның 40%-ын тапқан, ал бүтінін табу керек"
    },
    {
     "text": "140",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "96",
     "error": "read",
     "why": "56-ға 40-ты қосқан"
    },
    {
     "text": "2240",
     "error": "rule",
     "why": "56-ны 40-қа көбейтіп, 100-ге бөлмеген"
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
   "question": "Есептеңіз: −7 + 12 − (−3)",
   "figure": null,
   "choices": [
    {
     "text": "2",
     "error": "rule",
     "why": "−3-ті азайтуды 3-ті азайтумен ауыстырған"
    },
    {
     "text": "−22",
     "error": "rule",
     "why": "Азайтқандағы таңбаларды шатастырған: −7 − 12 − 3"
    },
    {
     "text": "−16",
     "error": "calc",
     "why": "Қосу мен азайтуды басқа таңбалармен орындаған"
    },
    {
     "text": "8",
     "error": null,
     "why": "Дұрыс"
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
   "question": "Есептеңіз: −3,6 : (−0,9)",
   "figure": null,
   "choices": [
    {
     "text": "4",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "−4",
     "error": "rule",
     "why": "Екі теріс санды бөлгенде минус шыққан"
    },
    {
     "text": "0,4",
     "error": "place",
     "why": "Бөлгенде үтірді жылжытып алған"
    },
    {
     "text": "−0,4",
     "error": "place",
     "why": "Таңбасы да, үтірі де қате"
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
   "question": "Қай сан ең үлкен: −0,3; −0,03; −3; −0,33?",
   "figure": null,
   "choices": [
    {
     "text": "−3",
     "error": "concept",
     "why": "Теріс сандарда цифры үлкені үлкен деп шешкен"
    },
    {
     "text": "−0,3",
     "error": "concept",
     "why": "Үтірден кейін бір цифры бар санды таңдаған"
    },
    {
     "text": "−0,03",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "−0,33",
     "error": "place",
     "why": "Жазбасы ұзын болған сайын сан үлкен деп шешкен"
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
   "question": "Қай бөлшек ақырлы ондық бөлшек түрінде жазылады?",
   "figure": null,
   "choices": [
    {
     "text": "1/3",
     "error": "concept",
     "why": "1/3-тің шексіз периодты бөлшек беретінін білмейді"
    },
    {
     "text": "7/20",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "5/12",
     "error": "rule",
     "why": "Бөлімі жұп болғандықтан деп шешкен"
    },
    {
     "text": "2/9",
     "error": "concept",
     "why": "Бөлімді жай көбейткіштерге жіктемеген"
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
   "question": "Өрнектің мәнін табыңыз: |−7| − |3 − 8|",
   "figure": null,
   "choices": [
    {
     "text": "−2",
     "error": "concept",
     "why": "Бірінші санның модулін теріс қалдырған"
    },
    {
     "text": "12",
     "error": "rule",
     "why": "|3 − 8| мәні −5 деп есептеліп, азайту қосуға айналған"
    },
    {
     "text": "10",
     "error": "calc",
     "why": "Арифметикада қате: 7 + 3"
    },
    {
     "text": "2",
     "error": null,
     "why": "Дұрыс"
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
   "question": "Координаталық түзудегі A және B нүктелерінің арақашықтығын табыңыз.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 110\" width=\"640\" height=\"110\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"640\" height=\"110\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"26\" y1=\"62\" x2=\"614\" y2=\"62\" stroke=\"#1d2433\" stroke-width=\"2\"/><path d=\"M 614 62 l -10 -6 l 0 12 z\" fill=\"#1d2433\"/><line x1=\"40.0\" y1=\"54\" x2=\"40.0\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"40.0\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−5</text><line x1=\"86.7\" y1=\"54\" x2=\"86.7\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"86.7\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−4</text><line x1=\"133.3\" y1=\"54\" x2=\"133.3\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"133.3\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−3</text><line x1=\"180.0\" y1=\"54\" x2=\"180.0\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"180.0\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−2</text><line x1=\"226.7\" y1=\"54\" x2=\"226.7\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"226.7\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−1</text><line x1=\"273.3\" y1=\"54\" x2=\"273.3\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"273.3\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"320.0\" y1=\"54\" x2=\"320.0\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"320.0\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"366.7\" y1=\"54\" x2=\"366.7\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"366.7\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"413.3\" y1=\"54\" x2=\"413.3\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"413.3\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"460.0\" y1=\"54\" x2=\"460.0\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"460.0\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"506.7\" y1=\"54\" x2=\"506.7\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"506.7\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"553.3\" y1=\"54\" x2=\"553.3\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"553.3\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">6</text><line x1=\"600.0\" y1=\"54\" x2=\"600.0\" y2=\"70\" stroke=\"#1d2433\" stroke-width=\"1.6\"/><text x=\"600.0\" y=\"90.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">7</text><circle cx=\"133.3\" cy=\"62\" r=\"6\" fill=\"#d6453d\"/><text x=\"133.3\" y=\"46.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">A</text><circle cx=\"460.0\" cy=\"62\" r=\"6\" fill=\"#d6453d\"/><text x=\"460.0\" y=\"46.0\" font-size=\"17\" text-anchor=\"middle\" fill=\"#d6453d\" font-weight=\"700\">B</text></svg>",
   "choices": [
    {
     "text": "7",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "1",
     "error": "rule",
     "why": "Модульдерді азайтқан: 4 − 3"
    },
    {
     "text": "−7",
     "error": "concept",
     "why": "Арақашықтықты теріс санмен жазған"
    },
    {
     "text": "6",
     "error": "read",
     "why": "A мен B арасындағы нүктелерді санаған, аралықтарды емес"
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
   "question": "Өрнекті ықшамдаңыз: 5x − 3(2x − 4)",
   "figure": null,
   "choices": [
    {
     "text": "−x − 12",
     "error": "rule",
     "why": "−3-ті −4-ке көбейткенде таңбаны өзгертпеген"
    },
    {
     "text": "−x − 4",
     "error": "rule",
     "why": "−3-ке тек бірінші қосылғышты көбейткен"
    },
    {
     "text": "12 − x",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "x + 12",
     "error": "calc",
     "why": "5x − 6x есебін x деп алған"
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
   "question": "Теңдеуді шешіңіз: 3(x − 2) = 2x + 5",
   "figure": null,
   "choices": [
    {
     "text": "x = 7",
     "error": "rule",
     "why": "3-ті тек x-ке көбейткен: 3x − 2 = 2x + 5"
    },
    {
     "text": "x = 11",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "x = −1",
     "error": "rule",
     "why": "Санды таңбасын ауыстырмай көшірген"
    },
    {
     "text": "x = 13",
     "error": "calc",
     "why": "Ұқсас мүшелерді біріктіргенде қате кеткен"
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
   "question": "Теңсіздікті шешіңіз: −2x > 8",
   "figure": null,
   "choices": [
    {
     "text": "x > −4",
     "error": "rule",
     "why": "Теріс санға бөлгенде теңсіздік таңбасын өзгертпеген"
    },
    {
     "text": "x < 4",
     "error": "calc",
     "why": "Санның таңбасында қате кеткен"
    },
    {
     "text": "x > 4",
     "error": "concept",
     "why": "Санның да, теңсіздіктің де таңбасын шатастырған"
    },
    {
     "text": "x < −4",
     "error": null,
     "why": "Дұрыс"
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
   "question": "Теңдеулер жүйесін шешіңіз:\nx + y = 7\nx − y = 3",
   "figure": null,
   "choices": [
    {
     "text": "x = 5, y = 2",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "x = 2, y = 5",
     "error": "read",
     "why": "x пен y-ті шатастырған"
    },
    {
     "text": "x = 4, y = 3",
     "error": "rule",
     "why": "Тек бірінші теңдеуді тексерген"
    },
    {
     "text": "x = 6, y = 1",
     "error": "rule",
     "why": "Бірінші теңдеу бойынша таңдап, екіншісін тексермеген"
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
   "question": "Суреттен C нүктесінің координаталарын табыңыз.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 400\" width=\"420\" height=\"400\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"420\" height=\"400\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"40\" y1=\"30\" x2=\"40\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"30\" x2=\"380\" y2=\"30\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"40.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−5</text><text x=\"200.0\" y=\"374.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−5</text><line x1=\"74\" y1=\"30\" x2=\"74\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"64\" x2=\"380\" y2=\"64\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"74.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−4</text><text x=\"200.0\" y=\"340.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−4</text><line x1=\"108\" y1=\"30\" x2=\"108\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"98\" x2=\"380\" y2=\"98\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"108.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−3</text><text x=\"200.0\" y=\"306.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−3</text><line x1=\"142\" y1=\"30\" x2=\"142\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"132\" x2=\"380\" y2=\"132\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"142.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−2</text><text x=\"200.0\" y=\"272.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−2</text><line x1=\"176\" y1=\"30\" x2=\"176\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"166\" x2=\"380\" y2=\"166\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"176.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">−1</text><text x=\"200.0\" y=\"238.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">−1</text><line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"200\" x2=\"380\" y2=\"200\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"244\" y1=\"30\" x2=\"244\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"234\" x2=\"380\" y2=\"234\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"244.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><text x=\"200.0\" y=\"170.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"278\" y1=\"30\" x2=\"278\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"268\" x2=\"380\" y2=\"268\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"278.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><text x=\"200.0\" y=\"136.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"312\" y1=\"30\" x2=\"312\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"302\" x2=\"380\" y2=\"302\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"312.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><text x=\"200.0\" y=\"102.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"346\" y1=\"30\" x2=\"346\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"336\" x2=\"380\" y2=\"336\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"346.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><text x=\"200.0\" y=\"68.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"380\" y1=\"30\" x2=\"380\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><line x1=\"40\" y1=\"370\" x2=\"380\" y2=\"370\" stroke=\"#d5dbe8\" stroke-width=\"1\"/><text x=\"380.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><text x=\"200.0\" y=\"34.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"40\" y1=\"200\" x2=\"388\" y2=\"200\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"210\" y1=\"370\" x2=\"210\" y2=\"22\" stroke=\"#1d2433\" stroke-width=\"2\"/><text x=\"388.0\" y=\"218.0\" font-size=\"14\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"700\">x</text><text x=\"222.0\" y=\"30.0\" font-size=\"14\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"700\">y</text><text x=\"202.0\" y=\"216.0\" font-size=\"11\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">0</text><circle cx=\"278\" cy=\"98\" r=\"5.5\" fill=\"#d6453d\"/><text x=\"288.0\" y=\"90.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#d6453d\" font-weight=\"700\">A</text><circle cx=\"108\" cy=\"132\" r=\"5.5\" fill=\"#d6453d\"/><text x=\"118.0\" y=\"124.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#d6453d\" font-weight=\"700\">B</text><circle cx=\"142\" cy=\"302\" r=\"5.5\" fill=\"#d6453d\"/><text x=\"152.0\" y=\"294.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#d6453d\" font-weight=\"700\">C</text><circle cx=\"346\" cy=\"268\" r=\"5.5\" fill=\"#d6453d\"/><text x=\"356.0\" y=\"260.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#d6453d\" font-weight=\"700\">D</text></svg>",
   "choices": [
    {
     "text": "(−3; −2)",
     "error": "read",
     "why": "Координаталар ретін шатастырған: алдымен x, содан кейін y"
    },
    {
     "text": "(2; −3)",
     "error": "rule",
     "why": "x таңбасында қате кеткен"
    },
    {
     "text": "(−2; −3)",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "(−2; 3)",
     "error": "rule",
     "why": "y таңбасында қате кеткен"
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
   "question": "A нүктесінің координаталары (3; −2). OX осіне қатысты оған симметриялы нүктенің координаталары қандай?",
   "figure": null,
   "choices": [
    {
     "text": "(−3; −2)",
     "error": "concept",
     "why": "OY осіне қатысты симметрияны алған"
    },
    {
     "text": "(3; 2)",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "(−3; 2)",
     "error": "concept",
     "why": "Координаталар басына қатысты симметрияны алған"
    },
    {
     "text": "(2; 3)",
     "error": "read",
     "why": "Координаталардың орнын ауыстырып жазған"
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
   "question": "Шеңбердің радиусы 5 см. Шеңбердің ұзындығын табыңыз (π ≈ 3,14).",
   "figure": null,
   "choices": [
    {
     "text": "78,5 см",
     "error": "concept",
     "why": "Шеңбер ұзындығының орнына дөңгелектің ауданын есептеген"
    },
    {
     "text": "15,7 см",
     "error": "rule",
     "why": "2-ге көбейтуді ұмытқан: π · r"
    },
    {
     "text": "314 см",
     "error": "place",
     "why": "Үтірді дұрыс қоймаған"
    },
    {
     "text": "31,4 см",
     "error": null,
     "why": "Дұрыс"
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
   "question": "2, 8, 5, 8, 7 қатарының медианасын табыңыз.",
   "figure": null,
   "choices": [
    {
     "text": "7",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "5",
     "error": "rule",
     "why": "Қатарды реттемей, ортадағы санды алған"
    },
    {
     "text": "8",
     "error": "concept",
     "why": "Медиананың орнына модасын тапқан"
    },
    {
     "text": "6",
     "error": "concept",
     "why": "Медиананың орнына арифметикалық ортасын тапқан"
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
   "question": "1, 2, 3 цифрларынан, егер цифрлар қайталана алса, неше түрлі екі таңбалы сан құрастыруға болады?",
   "figure": null,
   "choices": [
    {
     "text": "6",
     "error": "read",
     "why": "Цифрлары қайталанбайтын сандарды ғана есептеген"
    },
    {
     "text": "3",
     "error": "concept",
     "why": "Цифрлар санын санаған"
    },
    {
     "text": "9",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "12",
     "error": "rule",
     "why": "Нұсқаларды көбейтпей, қосқан"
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
   "question": "Турист 2 сағат бойы 6 км/сағ жылдамдықпен, содан кейін 3 сағат бойы 4 км/сағ жылдамдықпен жүрді. Оның бүкіл жолдағы орташа жылдамдығын табыңыз.",
   "figure": null,
   "choices": [
    {
     "text": "5 км/сағ",
     "error": "concept",
     "why": "Жылдамдықтардың арифметикалық ортасын тапқан"
    },
    {
     "text": "4,8 км/сағ",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "24 км",
     "error": "read",
     "why": "Жылдамдықты емес, бүкіл жолды атаған"
    },
    {
     "text": "10 км/сағ",
     "error": "rule",
     "why": "Жылдамдықтарды қосқан"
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
   "question": "Екі бумада 50 дәптер бар. Екінші бумада бірінші бумадағыдан 8 дәптер артық. Бірінші бумада неше дәптер бар?",
   "figure": null,
   "choices": [
    {
     "text": "29",
     "error": "read",
     "why": "Екінші бумадағы санды тапқан"
    },
    {
     "text": "25",
     "error": "concept",
     "why": "Айырмашылықты ескермей, тең бөлген"
    },
    {
     "text": "42",
     "error": "rule",
     "why": "50-ден 8-ді азайтып, 2-ге бөлмеген"
    },
    {
     "text": "21",
     "error": null,
     "why": "Дұрыс"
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
   "question": "Тура пропорционалдық графигі бойынша 5 кг тауардың құнын анықтаңыз.",
   "figure": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 300\" width=\"440\" height=\"300\" font-family=\"Arial, Helvetica, sans-serif\"><rect width=\"440\" height=\"300\" rx=\"14\" fill=\"#ffffff\"/><line x1=\"60.0\" y1=\"250\" x2=\"60.0\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"60.0\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"118.3\" y1=\"250\" x2=\"118.3\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"118.3\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"176.7\" y1=\"250\" x2=\"176.7\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"176.7\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"235.0\" y1=\"250\" x2=\"235.0\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"235.0\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"293.3\" y1=\"250\" x2=\"293.3\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"293.3\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"351.7\" y1=\"250\" x2=\"351.7\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"351.7\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"410.0\" y1=\"250\" x2=\"410.0\" y2=\"30\" stroke=\"#d5dbe8\"/><text x=\"410.0\" y=\"268.0\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1d2433\" font-weight=\"400\">6</text><line x1=\"60\" y1=\"250.0\" x2=\"410\" y2=\"250.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"254.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">0</text><line x1=\"60\" y1=\"228.0\" x2=\"410\" y2=\"228.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"232.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">1</text><line x1=\"60\" y1=\"206.0\" x2=\"410\" y2=\"206.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"210.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">2</text><line x1=\"60\" y1=\"184.0\" x2=\"410\" y2=\"184.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"188.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">3</text><line x1=\"60\" y1=\"162.0\" x2=\"410\" y2=\"162.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"166.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">4</text><line x1=\"60\" y1=\"140.0\" x2=\"410\" y2=\"140.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"144.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">5</text><line x1=\"60\" y1=\"118.0\" x2=\"410\" y2=\"118.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"122.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">6</text><line x1=\"60\" y1=\"96.0\" x2=\"410\" y2=\"96.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"100.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">7</text><line x1=\"60\" y1=\"74.0\" x2=\"410\" y2=\"74.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"78.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">8</text><line x1=\"60\" y1=\"52.0\" x2=\"410\" y2=\"52.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"56.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">9</text><line x1=\"60\" y1=\"30.0\" x2=\"410\" y2=\"30.0\" stroke=\"#d5dbe8\"/><text x=\"52.0\" y=\"34.0\" font-size=\"12\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">10</text><line x1=\"60\" y1=\"250\" x2=\"414\" y2=\"250\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"60\" y1=\"250\" x2=\"60\" y2=\"26\" stroke=\"#1d2433\" stroke-width=\"2\"/><line x1=\"60\" y1=\"250\" x2=\"410.0\" y2=\"52.0\" stroke=\"#2f6fde\" stroke-width=\"3\"/><text x=\"410.0\" y=\"284.0\" font-size=\"13\" text-anchor=\"end\" fill=\"#1d2433\" font-weight=\"400\">масса, кг</text><text x=\"66.0\" y=\"20.0\" font-size=\"13\" text-anchor=\"start\" fill=\"#1d2433\" font-weight=\"400\">құны, жүздеген ₸</text></svg>",
   "choices": [
    {
     "text": "750 ₸",
     "error": null,
     "why": "Дұрыс"
    },
    {
     "text": "500 ₸",
     "error": "read",
     "why": "Құнның орнына масса осіндегі санды алған"
    },
    {
     "text": "650 ₸",
     "error": "rule",
     "why": "4 кг құнына 150 ₸ емес, бір торкөз қосқан"
    },
    {
     "text": "900 ₸",
     "error": "read",
     "why": "6 кг үшін мәнді оқыған"
    }
   ],
   "correctIndex": 0
  }
 ]
};
