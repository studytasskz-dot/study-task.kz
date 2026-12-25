import type { ChannelId, Contact, Lead, LeadType, StatusId } from './types';

export const TYPE_LABEL: Record<LeadType, string> = { trial: 'Пробный урок', intensive: 'Интенсив', level_test: 'Тест уровня', career: 'Профориентация', message: 'Сообщение', manual: 'Вручную' };
export const TYPE_TONE: Record<LeadType, string> = { trial: 'brand', intensive: 'violet', level_test: 'sky', career: 'warn', message: 'ok', manual: '' };
export const STATUS_COLOR: Record<StatusId, string> = { new: '#2563eb', contacted: '#0891b2', trial_booked: '#7c3aed', trial_done: '#d97706', paid: '#059669', lost: '#e11d48' };
export const CHANNEL_LABEL: Record<ChannelId, string> = { telegram: 'Telegram', whatsapp: 'WhatsApp', instagram: 'Instagram' };
export const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
export const LOST_REASONS = ['Дорого', 'Не отвечает', 'Передумали', 'Выбрали другой центр', 'Не подошло время', 'Другое'];
export const SOURCE_LABEL: Record<string, string> = {
  instagram: 'Instagram', facebook: 'Facebook', telegram: 'Telegram', whatsapp: 'WhatsApp', google: 'Google', tiktok: 'TikTok', youtube: 'YouTube',
  yandex: 'Яндекс', direct: 'Прямой заход', admin: 'Админ-панель', manual: 'Вручную', gpt: 'Рекомендация GPT', '': 'Не определён',
};
/** Источники, которые можно выбрать вручную в карточке заявки */
export const SOURCE_OPTIONS = ['instagram', 'whatsapp', 'telegram', 'facebook', 'tiktok', 'youtube', 'google', 'yandex', 'gpt', 'рекомендация', 'звонок', 'офлайн', 'direct', 'другое'];
export const sourceLabel = (source: string) => SOURCE_LABEL[source] ?? source;

type Template = { title: string; text: string; attach?: boolean };
export const TEMPLATES: Template[] = [
  { title: 'Приветствие', text: 'Здравствуйте! 😊 Это математический центр StudyTask 💙 Подскажите, пожалуйста, в каком классе учится ребёнок и какая цель — подтянуть оценки или подготовиться к экзамену?' },
  { title: 'Запись на пробный', text: 'Предлагаем бесплатный пробный урок 💙 Подскажите, пожалуйста, какой день и время вам удобны? 😊' },
  { title: 'Напоминание о пробном', text: 'Напоминаем 😊 завтра пробный урок в StudyTask 💙 Ссылку на занятие пришлём за час до начала.' },
  { title: 'После пробного', text: 'Спасибо, что пришли на пробный урок! 💙 Как впечатления? 😊 Могу рассказать про формат занятий и стоимость.' },
  { title: 'Спасибо', text: 'Спасибо, что выбрали StudyTask! 💙 Будем рады видеть вас на занятиях 😊' },
  { title: 'Прайс: стоимость занятий', text: `Одно занятие по математике стоит 5 000 тенге: индивидуально, с преподавателем, который работает именно с вашим ребёнком 💙 А если заниматься регулярно, получается всего лишь выгодно. Вот как это выглядит за месяц:

1 раз в неделю: 4 занятия, 20 000 тенге
2 раза в неделю: 8 занятий, 40 000 тенге
3 раза в неделю: 12 занятий, 60 000 тенге. Чаще всего выбирают именно такой ритм, и результат виден уже через пару недель 😊
5 раз в неделю: 20 занятий, всего лишь 80 000 тенге вместо 100 000. Скидка 20%, самый выгодный вариант для подготовки к экзамену 🔥

Подскажите, какой ритм вам ближе, и я подберу удобное время 😊` },
  { title: 'Прайс: коротко', text: 'Одно занятие по математике 5 000 тенге. Чаще всего выбирают 3 раза в неделю: 12 занятий в месяц, 60 000 тенге. А при 5 занятиях в неделю выходит всего лишь 80 000 тенге вместо 100 000, скидка 20% 😊 Расскажу подробнее, как проходят уроки, и подберу время 💙' },
  { title: 'Обратная связь от преподавателя', attach: true, text: 'Здравствуйте, отправляем отчет по обратной связи от преподавателя по занятиям с _____ 😊' },
  { title: 'Вернуть в диалог: затерялось', text: 'Кажется, мой вопрос затерялся где-то между работой, уроками и бесконечными «мама, а где мои носки?» 😄 Если тема математики всё ещё на повестке, просто напишите класс ребёнка, и я сразу подскажу, с чего лучше начать 💙' },
  { title: 'Вернуть в диалог: на потом', text: 'Знаем, как это бывает: математику откладывают «на потом», а потом экзамен уже за углом 😅 Мы никуда не торопим, но если появится минутка, напишите пару слов о ребёнке, и я накидаю план, как подтянуть тему без стресса 😊' },
  { title: 'Вернуть в диалог: без давления', text: 'Не будем надоедать, обещаю 🙈 Оставлю главное: у нас индивидуальные занятия, подбираем преподавателя под ребёнка и можем начать с пробного урока в удобное для вас время. Захотите вернуться к разговору, я на связи 💙' },
  { title: 'Вернуть в диалог: польза', text: 'Бывает, что вопрос по математике важный, а руки до него не доходят 😊 Могу прислать короткий разбор, на какие темы стоит обратить внимание в вашем классе. Напишите класс, и отправлю 💙' },
  { title: 'Вернуть в диалог: с юмором', text: 'Если математика в доме сейчас как тот самый носок без пары, который никак не найдётся 🧦, мы с радостью поможем его найти. Напишите, когда будет удобно, и вернёмся к разговору 😄' },
];

export const digits = (value: string) => value.replace(/\D/g, '');
export function formatPhone(value: string): string {
  const d = digits(value || '');
  return d.length === 11 ? `+${d[0]} ${d.slice(1, 4)} ${d.slice(4, 7)} ${d.slice(7, 9)} ${d.slice(9)}` : d ? `+${d}` : '';
}
/* Номер для ссылки wa.me: только цифры, 8XXXXXXXXXX → 7XXXXXXXXXX, 10 цифр → +7. */
export function waDigits(value: string): string {
  let d = digits(value || '');
  if (d.length === 11 && d.startsWith('8')) d = `7${d.slice(1)}`;
  else if (d.length === 10) d = `7${d}`;
  return d;
}
export const waUrl = (value: string): string => { const d = waDigits(value); return d.length >= 10 ? `https://wa.me/${d}` : ''; };
export const displayName = (c: Pick<Contact, 'name' | 'phones'> | undefined): string => c?.name || (c?.phones?.[0] ? `Родитель ${formatPhone(c.phones[0])}` : 'Без имени');
export const leadTitle = (lead: Lead): string => lead.studentName || lead.parentName || (lead.phone ? formatPhone(lead.phone) : `Заявка №${lead.number}`);
export const initials = (name: string): string => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('') || '?';

const TZ = 'Asia/Almaty';
export const fmtDateTime = (iso: string) => new Date(iso).toLocaleString('ru-RU', { timeZone: TZ, day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('ru-RU', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' });
export const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString('ru-RU', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
export function timeAgo(iso: string): string {
  const diff = Math.max(0, Date.now() - Date.parse(iso));
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'только что';
  if (min < 60) return `${min} мин назад`;
  const hours = Math.floor(min / 60);
  if (hours < 24) return `${hours} ч назад`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} дн назад`;
  return fmtDate(iso);
}
export const sameDay = (a: string, b: string) => new Date(a).toLocaleDateString('ru-RU', { timeZone: TZ }) === new Date(b).toLocaleDateString('ru-RU', { timeZone: TZ });
export const trialLabel = (t: { day: number; hour: number }) => `${DAYS[t.day] ?? ''} ${String(t.hour).padStart(2, '0')}:00`;

export function matchesQuery(text: string[], query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const qd = digits(q);
  return text.some((t) => t.toLowerCase().includes(q) || (qd.length >= 3 && digits(t).includes(qd.replace(/^8/, '7'))));
}
