import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, CheckCheck, ExternalLink, FileText, MessageCircle, Mic, Paperclip, PanelLeftClose, PanelLeftOpen, Search, Send, Smile, Zap } from 'lucide-react';
import { crmApi } from './api';
import { useCrm } from './store';
import type { ChannelId, Contact, Conversation, Lead, Message } from './types';
import { Avatar, Chip, PhoneLink, StatusChip, TypeChip } from './ui';
import { CHANNEL_LABEL, TEMPLATES, displayName, fmtDate, fmtTime, formatPhone, matchesQuery, sameDay } from './util';
import { setOpenConv } from './notify';
import { EmojiPicker } from './EmojiPicker';

const CHANNELS: ChannelId[] = ['whatsapp', 'instagram', 'telegram'];

/* черновики по чатам: живут, пока открыта CRM, поэтому не теряются при смене вкладки или чата */
const drafts = new Map<string, { text: string; staged: File | null }>();

const SETUP: Record<'whatsapp' | 'instagram', { title: string; steps: string[]; vars: string[]; webhook: string }> = {
  whatsapp: {
    title: 'Подключение WhatsApp Cloud API',
    steps: ['Создайте приложение в Meta for Developers и добавьте продукт WhatsApp, подтвердите бизнес в Meta Business.', 'Привяжите номер к Cloud API (номер из обычного приложения WhatsApp придётся переносить — уточните режим сосуществования в документации Meta).', 'В настройках Webhooks укажите адрес и токен проверки ниже, подпишитесь на поле messages.', 'Задайте переменные окружения на сервере и перезапустите сервис.'],
    vars: ['WHATSAPP_TOKEN', 'WHATSAPP_PHONE_NUMBER_ID', 'WHATSAPP_VERIFY_TOKEN', 'META_APP_SECRET'], webhook: '/api/crm/webhooks/whatsapp',
  },
  instagram: {
    title: 'Подключение Instagram Direct',
    steps: ['Аккаунт Instagram должен быть бизнес-аккаунтом, привязанным к странице Facebook.', 'В приложении Meta добавьте Instagram Messaging, выдайте разрешения instagram_manage_messages и подтвердите приложение (App Review).', 'В Webhooks укажите адрес и токен проверки ниже, подпишитесь на messages.', 'Задайте переменные окружения на сервере и перезапустите сервис.'],
    vars: ['INSTAGRAM_TOKEN', 'INSTAGRAM_VERIFY_TOKEN', 'META_APP_SECRET'], webhook: '/api/crm/webhooks/instagram',
  },
};

/* «14:05» сегодня, «вчера», иначе «05.11» — как в мессенджерах. */
function shortTime(iso: string): string {
  const now = new Date();
  if (sameDay(iso, now.toISOString())) return fmtTime(iso);
  if (sameDay(iso, new Date(now.getTime() - 864e5).toISOString())) return 'вчера';
  return new Date(iso).toLocaleDateString('ru-RU', { timeZone: 'Asia/Almaty', day: '2-digit', month: '2-digit' });
}

/* Мессенджеры (WhatsApp, Telegram, Instagram) не сообщают, в сети ли человек, поэтому «в сети» —
   это «писал(а) нам в последние 5 минут»: так отображается реальная активность, а не вечный зелёный кружок. */
const ONLINE_WINDOW_MS = 5 * 60 * 1000;
const isOnline = (c: Pick<Conversation, 'lastDir' | 'lastAt'>, now: number) => c.lastDir === 'in' && now - new Date(c.lastAt).getTime() < ONLINE_WINDOW_MS;
const avatarUrl = (c: Pick<Conversation, 'id' | 'channel'>) => (c.channel === 'whatsapp' ? undefined : `/api/admin/crm/conversations/${c.id}/avatar`);

/* Ссылки в тексте сообщений становятся кликабельными. */
const URL_RE = /(https?:\/\/[^\s<]+[^\s<.,;:!?)\]])/g;
function Linkified({ text }: { text: string }) {
  return <>{text.split(URL_RE).map((part, i) => (i % 2 ? <a key={i} href={part} target="_blank" rel="noreferrer">{part}</a> : part))}</>;
}

function Bubble({ message, convId, channel, cont }: { message: Message; convId: string; channel: ChannelId; cont: boolean }) {
  const fileUrl = `/api/admin/crm/conversations/${convId}/messages/${message.id}/file`;
  const out = message.dir === 'out';
  return (
    <div className={`crm-msg ${out ? 'out' : 'in'} ${message.auto ? 'auto' : ''} ${cont ? 'cont' : ''} ${message.id.startsWith('tmp-') ? 'crm-msg-pending' : ''}`} title={message.auto ? 'Автоматическое сообщение бота' : undefined}>
      {message.attachments.map((a, i) => {
        const downloadable = (channel === 'telegram' && a.fileId) || (channel === 'whatsapp' && a.mediaId);
        const audioSrc = a.type === 'voice' || a.type === 'audio' ? (downloadable ? fileUrl : a.url) : '';
        if (audioSrc) return (
          <div key={i} className="crm-voice">
            <Mic size={16} aria-hidden />
            <audio controls preload="none" src={audioSrc} aria-label={a.label || 'Голосовое сообщение'} />
          </div>
        );
        if (downloadable && a.type === 'photo') return <a key={i} href={fileUrl} target="_blank" rel="noreferrer"><img className="att" src={fileUrl} alt={a.label || 'Фото'} loading="lazy" /></a>;
        const icon = a.type === 'voice' || a.type === 'audio' ? <Mic size={14} /> : a.type === 'document' ? <FileText size={14} /> : <Paperclip size={14} />;
        return downloadable || a.url
          ? <a key={i} className="crm-att" href={downloadable ? fileUrl : a.url} target="_blank" rel="noreferrer">{icon} {a.label || a.type}</a>
          : <span key={i} className="crm-att">{icon} {a.label || a.type}</span>;
      })}
      {message.text && <span className="txt"><Linkified text={message.text} /></span>}
      <time>
        {message.auto ? 'бот · ' : out && message.author ? `${message.author} · ` : ''}{fmtTime(message.at)}
        {out && <CheckCheck size={13} aria-hidden />}
      </time>
    </div>
  );
}

function SidePanel({ conv, contact, leads, phone }: { conv: Conversation; contact?: Contact; leads: Lead[]; phone: string }) {
  const { contacts, go, upsertConv, toast } = useCrm();
  const [search, setSearch] = useState('');
  const matches = useMemo(() => (search.trim().length >= 2 ? contacts.filter((c) => !c.archived && c.id !== conv.contactId && matchesQuery([c.name, ...c.phones], search)).slice(0, 6) : []), [contacts, search, conv.contactId]);
  const link = async (contactId: string) => {
    try { upsertConv(await crmApi<Conversation>(`/conversations/${conv.id}`, { method: 'PATCH', body: { contactId } })); setSearch(''); toast('Диалог привязан к контакту'); }
    catch (reason) { toast(reason instanceof Error ? reason.message : 'Не удалось привязать', 'bad'); }
  };
  const phones = contact?.phones.length ? contact.phones : phone ? [phone] : [];
  return (
    <div className="crm-side">
      <div className="crm-side-hero">
        <Avatar contact={contact} name={displayName(contact)} src={avatarUrl(conv)} />
        <strong>{displayName(contact)}</strong>
        <span className="crm-muted">{contact ? (contact.kind === 'parent' ? 'Родитель' : 'Ученик') : 'Новый контакт'}{conv.username ? ` · @${conv.username}` : ''}</span>
        <div className="crm-side-phones">{phones.map((p) => <PhoneLink key={p} phone={p} className="pill" />)}</div>
        {contact && <button type="button" className="crm-btn sm" onClick={() => go({ tab: 'contacts', contactId: contact.id })}><ExternalLink size={14} /> Карточка контакта</button>}
        <span className="crm-muted" style={{ fontSize: 12 }}>В диалоге с {fmtDate(conv.createdAt)}</span>
      </div>
      <div className="crm-side-block">
        <span className="crm-label">Заявки</span>
        {leads.length ? leads.map((l) => (
          <button key={l.id} type="button" className="crm-lead-row" onClick={() => go({ tab: 'leads', leadId: l.id })}>
            <strong>№{l.number}</strong><TypeChip type={l.type} /><StatusChip status={l.status} />
          </button>
        )) : <p className="crm-muted" style={{ margin: 0, fontSize: 13 }}>Заявок нет.</p>}
      </div>
      <div className="crm-side-block">
        <span className="crm-label">Это уже известный контакт?</span>
        <input className="crm-input" placeholder="Найти по имени или телефону…" value={search} onChange={(e) => setSearch(e.target.value)} />
        {matches.map((c) => <button key={c.id} type="button" className="crm-item" onClick={() => void link(c.id)}><Avatar contact={c} name={displayName(c)} /><span><strong>{displayName(c)}</strong><span className="crm-muted" style={{ display: 'block', fontSize: 12 }}>{c.phones.map(formatPhone)[0] || ''}</span></span></button>)}
        <p className="crm-muted" style={{ margin: '6px 0 0', fontSize: 12 }}>Привяжите диалог — и вся история семьи будет в одной карточке.</p>
      </div>
    </div>
  );
}

export function InboxView() {
  const { convs, convMap, contactMap, leads, channels, nav, go, upsertConv, subscribeMessages, toast } = useCrm();
  const channel: ChannelId = nav.channel || (nav.convId && convMap[nav.convId]?.channel) || 'whatsapp';
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = window.setInterval(() => setNow(Date.now()), 30_000); return () => window.clearInterval(t); }, []);
  const [query, setQuery] = useState('');
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState('');
  const [showTemplates, setShowTemplates] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [listHidden, setListHidden] = useState(() => { try { return localStorage.getItem('crm.inbox.listHidden') === '1'; } catch { return false; } });
  const toggleList = () => setListHidden((v) => { const next = !v; try { localStorage.setItem('crm.inbox.listHidden', next ? '1' : '0'); } catch { /* не критично */ } return next; });
  const threadRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxH, setBoxH] = useState<number | undefined>(undefined);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [staged, setStaged] = useState<File | null>(null);
  const stickRef = useRef(true);
  /* при смене чата: черновик уходящего чата сохраняется, поле показывает черновик нового (или пустое) */
  const draftId = useRef<string | undefined>(nav.convId);
  const textRef = useRef('');
  const stagedRef = useRef<File | null>(null);
  textRef.current = text; stagedRef.current = staged;
  const selectedId = nav.convId && convMap[nav.convId]?.channel === channel ? nav.convId : undefined;
  const selected = selectedId ? convMap[selectedId] : undefined;
  /* высота чата = всё место до низа окна, чтобы переписка и поле ввода помещались без прокрутки страницы */
  useLayoutEffect(() => {
    const fit = () => {
      const el = boxRef.current;
      if (!el || window.innerWidth <= 760) { setBoxH(undefined); return; }
      const top = el.getBoundingClientRect().top + (el.closest('.crm-app.full') ? 0 : window.scrollY);
      setBoxH(Math.max(420, Math.floor(window.innerHeight - top - 20)));
    };
    fit();
    window.addEventListener('resize', fit);
    const t = window.setTimeout(fit, 300);
    return () => { window.removeEventListener('resize', fit); window.clearTimeout(t); };
  });
  useLayoutEffect(() => {
    const prev = draftId.current;
    if (prev === selectedId) { const d = selectedId ? drafts.get(selectedId) : undefined; if (d && !textRef.current && !stagedRef.current) { setText(d.text); setStaged(d.staged); } return undefined; }
    if (prev) { if (textRef.current || stagedRef.current) drafts.set(prev, { text: textRef.current, staged: stagedRef.current }); else drafts.delete(prev); }
    const next = selectedId ? drafts.get(selectedId) : undefined;
    setText(next?.text || ''); setStaged(next?.staged || null);
    draftId.current = selectedId;
    return undefined;
  }, [selectedId]);
  /* и при уходе с вкладки «Сообщения» тоже запоминаем набранное */
  useEffect(() => () => {
    const id = draftId.current;
    if (!id) return;
    if (textRef.current || stagedRef.current) drafts.set(id, { text: textRef.current, staged: stagedRef.current }); else drafts.delete(id);
  }, []);
  /* уведомления не показываем, пока этот чат открыт на экране */
  useEffect(() => { setOpenConv(selectedId || null); return () => setOpenConv(null); }, [selectedId]);

  const unreadBy = useMemo(() => Object.fromEntries(CHANNELS.map((c) => [c, convs.filter((x) => x.channel === c).reduce((n, x) => n + (x.unread || 0), 0)])), [convs]);
  const list = useMemo(() => convs.filter((c) => c.channel === channel && !c.archived && (!unreadOnly || c.unread > 0) && matchesQuery([c.title, c.username, c.phone, c.lastText, displayName(contactMap[c.contactId])], query)), [convs, channel, query, unreadOnly, contactMap]);

  const markRead = useCallback(async (id: string) => {
    try { upsertConv(await crmApi<Conversation>(`/conversations/${id}/read`, { method: 'POST', body: {} })); } catch { /* не критично */ }
  }, [upsertConv]);

  const readAll = useCallback(async () => {
    try { const r = await crmApi<{ convs: Conversation[] }>('/conversations/read-all', { method: 'POST', body: { channel } }); r.convs.forEach(upsertConv); } catch (reason) { toast((reason as Error).message, 'bad'); }
  }, [channel, upsertConv, toast]);

  useEffect(() => {
    if (!selectedId) { setMessages([]); return undefined; }
    let alive = true;
    setLoading(true); stickRef.current = true;
    crmApi<{ messages: Message[]; hasMore: boolean }>(`/conversations/${selectedId}/messages?limit=60`)
      .then((data) => { if (alive) { setMessages(data.messages); setHasMore(data.hasMore); } })
      .catch((reason) => toast(reason.message, 'bad'))
      .finally(() => { if (alive) setLoading(false); });
    if (convMap[selectedId]?.unread) void markRead(selectedId);
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  useEffect(() => subscribeMessages((convId, message) => {
    if (convId !== selectedId) return;
    setMessages((prev) => {
      if (prev.some((m) => m.id === message.id)) return prev;
      /* настоящее исходящее пришло раньше ответа сервера — убираем его временную копию */
      const tmp = message.dir === 'out' ? prev.findIndex((m) => m.id.startsWith('tmp-') && m.text === message.text) : -1;
      return tmp >= 0 ? [...prev.slice(0, tmp), ...prev.slice(tmp + 1), message] : [...prev, message];
    });
    if (message.dir === 'in') void markRead(convId);
  }), [subscribeMessages, selectedId, markRead]);

  useEffect(() => {
    const el = threadRef.current;
    if (el && stickRef.current) el.scrollTop = el.scrollHeight;
  }, [messages]);

  /* поле ввода растёт вместе с текстом (до 160px) */
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [text, selectedId]);

  const loadOlder = async () => {
    if (!selectedId || !messages.length) return;
    const el = threadRef.current; const before = el?.scrollHeight || 0;
    try {
      const data = await crmApi<{ messages: Message[]; hasMore: boolean }>(`/conversations/${selectedId}/messages?limit=60&before=${messages[0].seq}`);
      stickRef.current = false;
      setMessages((prev) => [...data.messages, ...prev]); setHasMore(data.hasMore);
      requestAnimationFrame(() => { if (el) el.scrollTop = el.scrollHeight - before; });
    } catch (reason) { toast(reason instanceof Error ? reason.message : 'Не удалось загрузить', 'bad'); }
  };
  const pickFile = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 9 * 1024 * 1024) { toast('Файл больше 9 МБ', 'bad'); return; }
    setStaged(file); inputRef.current?.focus();
  };
  const sendFile = async (file: File, caption: string) => {
    if (!selectedId) return;
    const data: string = await new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(String(r.result).split(',')[1] || ''); r.onerror = () => reject(new Error('Не удалось прочитать файл')); r.readAsDataURL(file); });
    const tempId = `tmp-${Date.now()}`;
    const temp: Message = { id: tempId, seq: Number.MAX_SAFE_INTEGER, dir: 'out', text: caption, attachments: [{ type: 'document', label: file.name }], at: new Date().toISOString(), auto: false, author: '' };
    stickRef.current = true;
    setMessages((prev) => [...prev, temp]); setText(''); setStaged(null);
    try {
      const message = await crmApi<Message>(`/conversations/${selectedId}/attachment`, { body: { name: file.name, mime: file.type, data, caption } });
      setMessages((prev) => { const rest = prev.filter((m) => m.id !== tempId); return rest.some((m) => m.id === message.id) ? rest : [...rest, message]; });
    } catch (reason) {
      setMessages((prev) => prev.filter((m) => m.id !== tempId)); setText(caption); setStaged(file);
      toast(reason instanceof Error ? reason.message : 'Не удалось отправить файл', 'bad');
    }
  };
  const send = async () => {
    const body = text.trim();
    if (staged) { if (body.includes('___')) { toast('Заполните пропуск «_____» в тексте', 'bad'); return; } void sendFile(staged, body); return; }
    if (!body || !selectedId) return;
    if (body.includes('___')) { toast('Заполните пропуск «_____» в тексте', 'bad'); return; }
    /* сообщение появляется в чате мгновенно; когда Meta подтвердит — подменяем его настоящим */
    const tempId = `tmp-${Date.now()}`;
    const temp: Message = { id: tempId, seq: Number.MAX_SAFE_INTEGER, dir: 'out', text: body, attachments: [], at: new Date().toISOString(), auto: false, author: '' };
    stickRef.current = true;
    setMessages((prev) => [...prev, temp]); setText('');
    try {
      const message = await crmApi<Message>(`/conversations/${selectedId}/messages`, { body: { text: body } });
      setMessages((prev) => {
        const rest = prev.filter((m) => m.id !== tempId);
        return rest.some((m) => m.id === message.id) ? rest : [...rest, message];
      });
    } catch (reason) {
      setMessages((prev) => prev.filter((m) => m.id !== tempId)); setText(body);
      toast(reason instanceof Error ? reason.message : 'Не удалось отправить', 'bad');
    }
  };

  const contact = selected ? contactMap[selected.contactId] : undefined;
  const relatedLeads = selected ? leads.filter((l) => l.contactId === selected.contactId && !l.archived) : [];
  const connected = channels[channel];
  const phone = selected ? (selected.phone || contact?.phones[0] || (channel === 'whatsapp' ? selected.externalId : '')) : '';
  const totalUnread = unreadBy[channel] || 0;

  return (
    <div>
      <div className="crm-toolbar">
        <div className="crm-tabs" role="tablist" aria-label="Каналы">
          {CHANNELS.map((c) => (
            <button key={c} type="button" role="tab" className="crm-tab" aria-selected={channel === c} onClick={() => go({ channel: c, convId: undefined })}>
              <i className={`crm-dot ${c}`} />{CHANNEL_LABEL[c]}{unreadBy[c] > 0 && <span className="crm-badge">{unreadBy[c]}</span>}{!channels[c] && <span className="crm-chip" style={{ fontSize: 10 }}>не подключён</span>}
            </button>
          ))}
        </div>
      </div>

      {!connected && channel !== 'telegram' && !convs.some((c) => c.channel === channel) ? (
        <div className="crm-card crm-setup">
          <h3 style={{ marginBottom: 8 }}>{SETUP[channel as 'whatsapp' | 'instagram'].title}</h3>
          <ol style={{ paddingLeft: 20, margin: '0 0 12px' }}>{SETUP[channel as 'whatsapp' | 'instagram'].steps.map((s) => <li key={s} style={{ marginBottom: 4 }}>{s}</li>)}</ol>
          <p style={{ margin: '0 0 6px' }}>Переменные окружения: {SETUP[channel as 'whatsapp' | 'instagram'].vars.map((v) => <code key={v} style={{ marginRight: 6 }}>{v}</code>)}</p>
          <p style={{ margin: 0 }}>Адрес вебхука: <code>{window.location.origin}{SETUP[channel as 'whatsapp' | 'instagram'].webhook}</code></p>
        </div>
      ) : (
        <div ref={boxRef} className="crm-card crm-inbox" style={boxH ? { height: boxH, minHeight: 0 } : undefined} data-ch={channel} data-sel={selected ? '1' : '0'} data-list={listHidden && selected ? '0' : '1'}>
          <section className="crm-conv-col">
            <div className="crm-conv-head">
              <div className="crm-row" style={{ justifyContent: 'space-between' }}>
                <h3>Диалоги</h3>
                {totalUnread > 0 && <button type="button" className="crm-btn sm" onClick={() => void readAll()} title="Отметить все диалоги этого канала прочитанными">Прочитать все</button>}
                <div className="crm-seg" role="group" aria-label="Фильтр">
                  <button type="button" aria-pressed={!unreadOnly} onClick={() => setUnreadOnly(false)}>Все</button>
                  <button type="button" aria-pressed={unreadOnly} onClick={() => setUnreadOnly(true)}>Новые{totalUnread > 0 ? ` · ${totalUnread}` : ''}</button>
                </div>
              </div>
              <div className="crm-search" style={{ maxWidth: 'none' }}><Search size={16} /><input className="crm-input" placeholder="Имя, номер или текст…" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
            </div>
            <div className="crm-conv-list">
              {list.length ? list.map((c) => {
                const person = contactMap[c.contactId];
                const name = person?.name || c.title;
                return (
                  <button key={c.id} type="button" className="crm-conv" aria-current={selectedId === c.id} onClick={() => go({ convId: c.id, channel })}>
                    <span className="crm-av"><Avatar contact={person} name={name} src={avatarUrl(c)} />{isOnline(c, now) && <i className="dot online" title="Сейчас на связи: писал(а) менее 5 минут назад" />}</span>
                    <span className="body">
                      <span className="top"><strong>{name}</strong><time className={c.unread > 0 ? 'new' : ''}>{shortTime(c.lastAt)}</time></span>
                      <span className="bot">
                        <span className="preview">{c.lastDir === 'out' && <CheckCheck size={14} aria-label="Вы" />}{c.lastText || 'вложение'}</span>
                        {c.unread > 0 && <span className="crm-unread">{c.unread}</span>}
                      </span>
                    </span>
                  </button>
                );
              }) : (
                <div className="crm-empty">
                  <MessageCircle size={34} strokeWidth={1.6} />
                  <h3>{unreadOnly ? 'Новых сообщений нет' : 'Диалогов пока нет'}</h3>
                  <p style={{ margin: 0 }}>{channel === 'telegram' ? 'Когда кто-то напишет боту, диалог появится здесь.' : 'Сообщения появятся, когда канал начнёт получать их.'}</p>
                </div>
              )}
            </div>
          </section>

          <section className="crm-chat-col">
            {selected ? (
              <>
                <header className="crm-chat-head">
                  <button type="button" className="crm-btn icon sm crm-back" aria-label="К списку диалогов" onClick={() => go({ convId: undefined })}><ArrowLeft size={16} /></button>
                  <button type="button" className="crm-btn icon sm crm-listtoggle" title={listHidden ? 'Показать список диалогов' : 'Скрыть список диалогов'} aria-label={listHidden ? 'Показать список диалогов' : 'Скрыть список диалогов'} onClick={toggleList}>{listHidden ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}</button>
                  <span className="crm-av"><Avatar contact={contact} name={contact?.name || selected.title} src={avatarUrl(selected)} />{isOnline(selected, now) && <i className="dot online" title="Сейчас на связи: писал(а) менее 5 минут назад" />}</span>
                  <div className="who">
                    <strong>{contact?.name || selected.title}</strong>
                    <span className="sub">
                      <Chip tone={channel === 'telegram' ? 'sky' : channel === 'whatsapp' ? 'ok' : 'violet'}>{CHANNEL_LABEL[channel]}</Chip>
                      {isOnline(selected, now) && <span className="crm-online-label">на связи</span>}
                      {phone && <PhoneLink phone={phone} />}
                      {selected.username && <span className="crm-muted">@{selected.username}</span>}
                    </span>
                  </div>
                  <span className="crm-spacer" />
                  {contact && <button type="button" className="crm-btn icon sm" title="Карточка контакта" aria-label="Карточка контакта" onClick={() => go({ tab: 'contacts', contactId: contact.id })}><ExternalLink size={15} /></button>}
                </header>
                <div className="crm-thread" ref={threadRef} onScroll={(e) => { const el = e.currentTarget; stickRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80; }}>
                  {hasMore && <button type="button" className="crm-btn sm" style={{ alignSelf: 'center' }} onClick={() => void loadOlder()}>Показать более ранние</button>}
                  {loading && <p className="crm-muted" style={{ textAlign: 'center' }}>Загружаем…</p>}
                  {messages.map((m, i) => {
                    const prev = messages[i - 1];
                    const newDay = i === 0 || !sameDay(prev.at, m.at);
                    const cont = !newDay && prev.dir === m.dir && Date.parse(m.at) - Date.parse(prev.at) < 5 * 60000;
                    return (
                      <div key={m.id} style={{ display: 'contents' }}>
                        {newDay && <span className="crm-day">{fmtDate(m.at)}</span>}
                        <Bubble message={m} convId={selected.id} channel={channel} cont={cont} />
                      </div>
                    );
                  })}
                </div>
                {staged && <div className="crm-staged"><Paperclip size={14} /> {staged.name} <span className="crm-muted">· {(staged.size / 1024).toFixed(0)} КБ</span><button type="button" aria-label="Убрать файл" onClick={() => setStaged(null)}>×</button></div>}
                <div className="crm-composer">
                  <div style={{ position: 'relative' }}>
                    <button type="button" className="crm-quick" title="Быстрые ответы" aria-label="Быстрые ответы" onClick={() => { setShowTemplates((v) => !v); setShowEmoji(false); }}><Zap size={18} /></button>
                    {showTemplates && (
                      <div className="crm-card crm-templates">
                        {TEMPLATES.map((t) => <button key={t.title} type="button" className="crm-item" onClick={() => { setText(t.text); setShowTemplates(false); if (t.attach && channel === 'whatsapp') fileRef.current?.click(); else inputRef.current?.focus(); }}><span><strong>{t.title}</strong><span className="crm-muted" style={{ display: 'block', fontSize: 12 }}>{t.text.slice(0, 70)}…</span></span></button>)}
                      </div>
                    )}
                  </div>
                  {channel === 'whatsapp' && <>
                    <input ref={fileRef} type="file" hidden accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx,.pptx,application/pdf,image/jpeg,image/png" onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = ''; }} />
                    <button type="button" className="crm-quick" title="Прикрепить файл (PDF, фото, Word, Excel)" aria-label="Прикрепить файл" onClick={() => fileRef.current?.click()}><Paperclip size={18} /></button>
                  </>}
                  <div style={{ position: 'relative' }}>
                    <button type="button" className="crm-quick" title="Смайлики" aria-label="Смайлики" onClick={() => { setShowEmoji((v) => !v); setShowTemplates(false); }}><Smile size={19} /></button>
                    {showEmoji && <EmojiPicker onClose={() => setShowEmoji(false)} onPick={(emoji) => {
                      const el = inputRef.current; const at = el?.selectionStart ?? text.length; const end = el?.selectionEnd ?? at;
                      setText(text.slice(0, at) + emoji + text.slice(end));
                      requestAnimationFrame(() => { if (el) { el.focus(); el.setSelectionRange(at + emoji.length, at + emoji.length); } });
                    }} />}
                  </div>
                  <div className="field">
                    <textarea ref={inputRef} rows={1} placeholder={connected ? 'Сообщение…' : 'Канал не подключён — отправка недоступна'} value={text} disabled={!connected}
                      onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(); } }} />
                  </div>
                  <button type="button" className="crm-send" aria-label="Отправить" title="Отправить (Enter)" disabled={(!text.trim() && !staged) || !connected} onClick={() => void send()}><Send size={18} /></button>
                </div>
              </>
            ) : (
              <div className="crm-empty crm-chat-empty">
                <MessageCircle size={46} strokeWidth={1.4} />
                <h3>Выберите диалог</h3>
                <p style={{ margin: 0 }}>Слева — переписки этого канала.<br />Они хранятся бессрочно.</p>
              </div>
            )}
          </section>

          <section className="crm-side-col">{selected ? <SidePanel conv={selected} contact={contact} leads={relatedLeads} phone={phone} /> : null}</section>
        </div>
      )}
    </div>
  );
}
