import { useEffect, useMemo, useRef, useState, type DragEvent, type TouchEvent as RTouchEvent } from 'react';
import { CalendarClock, Check, CheckSquare, Copy, Download, LayoutGrid, List, MessageCircle, Plus, Search, Trash2 } from 'lucide-react';
import { crmApi, crmDownload } from './api';
import { useCrm } from './store';
import type { Lead, StatusId } from './types';
import { Chip, Empty, Field, Modal, PhoneLink, SourceChip, StatusChip, TypeChip } from './ui';
import { LeadDrawer } from './LeadDrawer';
import { LOST_REASONS, STATUS_COLOR, TYPE_LABEL, fmtDateTime, leadTitle, matchesQuery, sourceLabel, timeAgo, trialLabel } from './util';

const PERIODS = [['all', 'Всё время'], ['7', '7 дней'], ['30', '30 дней']] as const;

export function LostDialog({ onConfirm, onClose }: { onConfirm: (reason: string) => void; onClose: () => void }) {
  const [reason, setReason] = useState(LOST_REASONS[0]);
  const [custom, setCustom] = useState('');
  return (
    <Modal title="Почему заявка потеряна?" onClose={onClose} width={420}>
      <div className="crm-steps" style={{ marginBottom: 12 }}>
        {LOST_REASONS.map((item) => <button key={item} type="button" className="crm-step" aria-current={reason === item} onClick={() => setReason(item)}>{item}</button>)}
      </div>
      {reason === 'Другое' && <Field label="Причина"><input className="crm-input" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Коротко опишите" autoFocus /></Field>}
      <div className="crm-row" style={{ justifyContent: 'flex-end', marginTop: 16 }}>
        <button type="button" className="crm-btn" onClick={onClose}>Отмена</button>
        <button type="button" className="crm-btn primary" onClick={() => onConfirm(reason === 'Другое' ? custom.trim() || 'Другое' : reason)}>Перенести в «Потерян»</button>
      </div>
    </Modal>
  );
}

function NewLeadDialog({ onClose }: { onClose: () => void }) {
  const { upsertLead, go, toast } = useCrm();
  const [form, setForm] = useState({ parentName: '', studentName: '', phone: '', grade: '', source: 'звонок', note: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));
  const submit = async () => {
    setBusy(true); setError('');
    try {
      const lead = await crmApi<Lead>('/leads', { body: { ...form, grade: form.grade ? Number(form.grade) : undefined } });
      upsertLead(lead); toast(`Заявка №${lead.number} создана`); onClose(); go({ leadId: lead.id });
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Не удалось создать заявку.'); } finally { setBusy(false); }
  };
  return (
    <Modal title="Новая заявка" onClose={onClose}>
      {error && <p className="crm-error" role="alert">{error}</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        <Field label="Телефон родителя"><input className="crm-input" inputMode="tel" placeholder="+7 700 123 45 67" value={form.phone} onChange={(e) => set('phone', e.target.value)} autoFocus /></Field>
        <div className="crm-grid2">
          <Field label="Имя родителя"><input className="crm-input" value={form.parentName} onChange={(e) => set('parentName', e.target.value)} /></Field>
          <Field label="Имя ученика"><input className="crm-input" value={form.studentName} onChange={(e) => set('studentName', e.target.value)} /></Field>
        </div>
        <div className="crm-grid2">
          <Field label="Класс"><select className="crm-select" value={form.grade} onChange={(e) => set('grade', e.target.value)}><option value="">—</option>{Array.from({ length: 11 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1} класс</option>)}</select></Field>
          <Field label="Откуда обращение">
            <select className="crm-select" value={form.source} onChange={(e) => set('source', e.target.value)}>
              {['звонок', 'whatsapp', 'instagram', 'telegram', 'gpt', 'рекомендация', 'офлайн', 'другое'].map((s) => <option key={s} value={s}>{sourceLabel(s)}</option>)}
            </select>
          </Field>
        </div>
        <Field label="Заметка"><textarea className="crm-textarea" value={form.note} onChange={(e) => set('note', e.target.value)} /></Field>
      </div>
      <div className="crm-row" style={{ justifyContent: 'flex-end', marginTop: 16 }}>
        <button type="button" className="crm-btn" onClick={onClose}>Отмена</button>
        <button type="button" className="crm-btn primary" disabled={busy} onClick={() => void submit()}>{busy ? 'Создаём…' : 'Создать'}</button>
      </div>
    </Modal>
  );
}

const canEditNames = () => { try { return window.matchMedia('(hover: hover) and (pointer: fine)').matches; } catch { return false; } };
const isTouchUi = () => { try { return window.matchMedia('(pointer: coarse)').matches; } catch { return false; } };

/* название колонки: на ноутбуке клик по тексту превращает его в поле; Enter / уход из поля — сохранить, Esc — отмена */
function ColumnTitle({ id, label }: { id: string; label: string }) {
  const { setStatuses, toast } = useCrm();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(label);
  const editable = canEditNames();
  if (!editing || !editable) {
    return <span className={editable ? 'crm-col-title editable' : 'crm-col-title'} title={editable ? 'Нажмите, чтобы переименовать' : undefined} onClick={() => { if (editable) { setValue(label); setEditing(true); } }}>{label}</span>;
  }
  const save = async () => {
    setEditing(false);
    const next = value.trim();
    if (next === label) return;
    try { const out = await crmApi<{ statuses: { id: StatusId; label: string }[] }>(`/statuses/${id}`, { method: 'PATCH', body: { label: next } }); setStatuses(out.statuses); }
    catch (reason) { toast(reason instanceof Error ? reason.message : 'Не удалось сохранить название', 'bad'); }
  };
  return <input className="crm-col-input" value={value} maxLength={40} autoFocus onFocus={(e) => e.currentTarget.select()} onChange={(e) => setValue(e.target.value)} onBlur={() => void save()}
    onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); else if (e.key === 'Escape') { setValue(label); setEditing(false); } }} aria-label="Название колонки" />;
}

function LeadCard({ lead, unread, dragging, selecting, picked, onDragStart, onDragEnd, onOpen, onTouchStart }: { lead: Lead; unread: boolean; dragging: boolean; selecting: boolean; picked: boolean; onDragStart: (e: DragEvent) => void; onDragEnd: () => void; onOpen: () => void; onTouchStart: (e: RTouchEvent) => void }) {
  return (
    <button type="button" data-lead={lead.id} onTouchStart={onTouchStart} onContextMenu={(e) => { if (isTouchUi()) e.preventDefault(); }} className={`crm-lead ${dragging ? 'dragging' : ''} ${selecting ? 'selectable' : ''} ${picked ? 'picked' : ''}`} draggable={!selecting && !isTouchUi()} onDragStart={onDragStart} onDragEnd={onDragEnd} onClick={onOpen} aria-pressed={selecting ? picked : undefined}>
      {selecting && <span className={`crm-pick ${picked ? 'on' : ''}`} aria-hidden>{picked && <Check size={14} strokeWidth={3.5} />}</span>}
      <div className="name">#{lead.number} · {leadTitle(lead)}{unread && <span className="crm-new-dot" title="Есть непрочитанное сообщение" />}</div>
      {lead.parentName && lead.studentName && <div className="crm-muted" style={{ fontSize: 12 }}>Родитель: {lead.parentName}</div>}
      <div className="meta">
        <TypeChip type={lead.type} />
        {lead.grade && <Chip>{lead.grade} кл.</Chip>}
        <SourceChip source={lead.source} />
        {lead.test?.score != null && <Chip tone="sky">Тест {lead.test.score}/{lead.test.total}</Chip>}
      </div>
      {lead.trial && !lead.trial.removed && <div className="crm-row" style={{ marginTop: 8, fontSize: 12, color: 'var(--violet)', fontWeight: 700 }}><CalendarClock size={13} /> {trialLabel(lead.trial)}{lead.trial.teacherName ? ` · ${lead.trial.teacherName}` : ''}</div>}
      {lead.status === 'lost' && lead.lostReason && <div className="crm-muted" style={{ marginTop: 6, fontSize: 12 }}>Причина: {lead.lostReason}</div>}
      <div className="foot"><PhoneLink phone={lead.phone} /><span title={fmtDateTime(lead.createdAt)}>{timeAgo(lead.createdAt)}</span></div>
    </button>
  );
}

export function LeadsView() {
  const { leads, statuses, convs, nav, go, upsertLead, dropLeads, toast } = useCrm();
  const [mode, setMode] = useState<'board' | 'list'>(() => { try { return localStorage.getItem('crm.mode') === 'list' ? 'list' : 'board'; } catch { return 'board'; } });
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const [source, setSource] = useState('');
  const [period, setPeriod] = useState<(typeof PERIODS)[number][0]>('all');
  const [archived, setArchived] = useState(false);
  const [creating, setCreating] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overCol, setOverCol] = useState<string | null>(null);
  const [lostFor, setLostFor] = useState<string | null>(null);
  const dragRef = useRef<string | null>(null);
  /* режим выбора: сначала отмечаем заявки, потом выбираем действие (удалить / выгрузить в Excel) */
  const [selecting, setSelecting] = useState(false);
  const [picked, setPicked] = useState<Set<string>>(() => new Set());
  const [bulkBusy, setBulkBusy] = useState<'' | 'delete' | 'export'>('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const CONFIRM_PHRASE = 'delete all';

  useEffect(() => { try { localStorage.setItem('crm.mode', mode); } catch { /* не критично */ } }, [mode]);

  const unreadByContact = useMemo(() => new Set(convs.filter((c) => c.unread > 0).map((c) => c.contactId)), [convs]);
  const sources = useMemo(() => [...new Set(leads.map((l) => l.source))].sort(), [leads]);
  const filtered = useMemo(() => {
    const since = period === 'all' ? 0 : Date.now() - Number(period) * 86400000;
    return leads.filter((l) => l.archived === archived
      && (!type || l.type === type) && (!source || l.source === source) && Date.parse(l.createdAt) >= since
      && matchesQuery([l.studentName, l.parentName, l.phone, String(l.number), l.campaign, l.note], query));
  }, [leads, archived, type, source, period, query]);

  /* действия применяются только к тем отмеченным заявкам, которые сейчас видны (фильтры не скрывают «чужие» выборы) */
  const chosen = useMemo(() => filtered.filter((l) => picked.has(l.id)), [filtered, picked]);
  const toggle = (id: string) => setPicked((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  const stopSelecting = () => { setSelecting(false); setPicked(new Set()); setConfirmDelete(false); setConfirmText(''); };
  const closeConfirm = () => { setConfirmDelete(false); setConfirmText(''); };
  const pickAll = () => setPicked(new Set(filtered.map((l) => l.id)));
  /* «повторы»: заявки с одним телефоном. В каждой группе остаётся самая продвинутая по статусу (при равенстве — самая старая), остальные отмечаются */
  const pickDuplicates = () => {
    const rank: Record<string, number> = { paid: 5, trial_done: 4, trial_booked: 3, contacted: 2, new: 1, lost: 0 };
    const groups = new Map<string, Lead[]>();
    for (const l of filtered) { if (!l.phone) continue; groups.set(l.phone, [...(groups.get(l.phone) || []), l]); }
    const extra: string[] = [];
    for (const group of groups.values()) {
      if (group.length < 2) continue;
      const keep = [...group].sort((a, b) => (rank[b.status] ?? 0) - (rank[a.status] ?? 0) || a.createdAt.localeCompare(b.createdAt))[0];
      for (const l of group) if (l.id !== keep.id) extra.push(l.id);
    }
    setPicked(new Set(extra));
    toast(extra.length ? `Отмечено повторов: ${extra.length}. В каждой группе остаётся заявка с самым продвинутым статусом.` : 'Повторов по телефону не найдено.');
  };
  const exportChosen = async () => {
    if (!chosen.length) return;
    setBulkBusy('export');
    try {
      const { blob, filename } = await crmDownload('/leads/export', { ids: chosen.map((l) => l.id) });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast(`Excel скачан: ${chosen.length} заявок`);
    } catch (reason) { toast(reason instanceof Error ? reason.message : 'Не удалось выгрузить заявки', 'bad'); }
    finally { setBulkBusy(''); }
  };
  const deleteChosen = async () => {
    const ids = chosen.map((l) => l.id);
    if (!ids.length || confirmText !== CONFIRM_PHRASE) return;
    setBulkBusy('delete');
    try {
      const out = await crmApi<{ deleted: number }>('/leads/bulk-delete', { body: { ids, confirm: CONFIRM_PHRASE } });
      dropLeads(ids); setPicked(new Set()); closeConfirm();
      toast(`Удалено заявок: ${out.deleted}`);
    } catch (reason) { toast(reason instanceof Error ? reason.message : 'Не удалось удалить заявки', 'bad'); }
    finally { setBulkBusy(''); }
  };

  const moveTo = async (id: string, status: StatusId, reason?: string) => {
    const lead = leads.find((l) => l.id === id);
    if (!lead || lead.status === status) return;
    upsertLead({ ...lead, status });
    try { upsertLead(await crmApi<Lead>(`/leads/${id}`, { method: 'PATCH', body: { status, reason } })); }
    catch (reason2) { upsertLead(lead); toast(reason2 instanceof Error ? reason2.message : 'Не удалось сменить статус', 'bad'); }
  };
  const drop = (status: StatusId) => {
    const id = dragRef.current; setOverCol(null); setDragId(null); dragRef.current = null;
    if (!id) return;
    if (status === 'lost') setLostFor(id); else void moveTo(id, status);
  };
  const openLead = nav.leadId ? leads.find((l) => l.id === nav.leadId) : undefined;

  /* телефон: зажать карточку на ~0,4 с — и тащить к нужной колонке (у границ доска сама прокручивается) */
  const boardRef = useRef<HTMLDivElement>(null);
  const dropRef = useRef<(id: string, status: StatusId) => void>(() => {});
  dropRef.current = (id, status) => { if (status === 'lost') setLostFor(id); else void moveTo(id, status); };
  /* мышь: пока тащим карточку, у левого/правого края доска сама листается к соседним этапам воронки (чем ближе к краю, тем быстрее) */
  useEffect(() => {
    if (!dragId) return undefined;
    let x: number | null = null; let y: number | null = null;
    const track = (ev: globalThis.DragEvent) => { x = ev.clientX; y = ev.clientY; };
    document.addEventListener('dragover', track);
    const timer = window.setInterval(() => {
      const board = boardRef.current; if (!board || x === null || y === null) return;
      const r = board.getBoundingClientRect(); const zone = 110;
      if (x < r.left + zone) board.scrollLeft -= Math.ceil(((r.left + zone - Math.max(x, r.left)) / zone) * 26);
      else if (x > r.right - zone) board.scrollLeft += Math.ceil(((Math.min(x, r.right) - (r.right - zone)) / zone) * 26);
      if (y < 80) window.scrollBy(0, -14); else if (y > window.innerHeight - 80) window.scrollBy(0, 14);
    }, 16);
    return () => { document.removeEventListener('dragover', track); window.clearInterval(timer); };
  }, [dragId]);
  const startTouch = (e: RTouchEvent, lead: Lead) => {
    if (selecting || e.touches.length !== 1) return;
    const card = e.currentTarget as HTMLElement;
    const t0 = e.touches[0];
    let active = false; let x = t0.clientX; let y = t0.clientY; let ghost: HTMLElement | null = null; let loop = 0; let offX = 0; let offY = 0;
    const colAt = () => (document.elementFromPoint(x, y) as HTMLElement | null)?.closest<HTMLElement>('[data-col]')?.dataset.col as StatusId | undefined;
    const place = () => { if (ghost) ghost.style.transform = `translate(${x - offX}px, ${y - offY}px) rotate(2deg)`; };
    const cleanup = () => {
      window.clearTimeout(timer); window.clearInterval(loop);
      document.removeEventListener('touchmove', move); document.removeEventListener('touchend', end); document.removeEventListener('touchcancel', end);
      ghost?.remove(); ghost = null; setDragId(null); setOverCol(null);
    };
    const timer = window.setTimeout(() => {
      active = true; navigator.vibrate?.(25);
      const rect = card.getBoundingClientRect(); offX = x - rect.left; offY = y - rect.top;
      ghost = card.cloneNode(true) as HTMLElement;
      Object.assign(ghost.style, { position: 'fixed', left: '0', top: '0', width: `${rect.width}px`, zIndex: '9999', pointerEvents: 'none', opacity: '.92', boxShadow: '0 12px 28px rgba(0,0,0,.28)', margin: '0' });
      document.body.appendChild(ghost); place(); setDragId(lead.id);
      loop = window.setInterval(() => {
        const board = boardRef.current; if (!board) return;
        const r = board.getBoundingClientRect();
        if (x < r.left + 50) board.scrollLeft -= 14; else if (x > r.right - 50) board.scrollLeft += 14;
        if (y < 90) window.scrollBy(0, -10); else if (y > window.innerHeight - 90) window.scrollBy(0, 10);
        setOverCol(colAt() || null);
      }, 24);
    }, 380);
    const move = (ev: TouchEvent) => {
      const t = ev.touches[0]; if (!t) return;
      if (!active) { if (Math.hypot(t.clientX - t0.clientX, t.clientY - t0.clientY) > 10) cleanup(); return; }
      ev.preventDefault(); x = t.clientX; y = t.clientY; place();
    };
    const end = (ev: TouchEvent) => {
      if (active) {
        ev.preventDefault();
        const target = ev.type === 'touchend' ? colAt() : undefined;
        cleanup();
        if (target) dropRef.current(lead.id, target);
      } else cleanup();
    };
    document.addEventListener('touchmove', move, { passive: false });
    document.addEventListener('touchend', end, { passive: false });
    document.addEventListener('touchcancel', end);
  };

  return (
    <div>
      <div className="crm-toolbar">
        <div className="crm-search"><Search size={16} /><input className="crm-input" placeholder="Имя, телефон, №, кампания…" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
        <select className="crm-select" style={{ width: 'auto' }} value={type} onChange={(e) => setType(e.target.value)} aria-label="Тип заявки">
          <option value="">Все типы</option>{Object.entries(TYPE_LABEL).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
        <select className="crm-select" style={{ width: 'auto' }} value={source} onChange={(e) => setSource(e.target.value)} aria-label="Источник">
          <option value="">Все источники</option>{sources.map((s) => <option key={s} value={s}>{sourceLabel(s)}</option>)}
        </select>
        <div className="crm-seg" role="group" aria-label="Период">{PERIODS.map(([id, label]) => <button key={id} type="button" aria-pressed={period === id} onClick={() => setPeriod(id)}>{label}</button>)}</div>
        <button type="button" className={`crm-btn sm ${archived ? 'primary' : ''}`} onClick={() => setArchived((a) => !a)}>Архив</button>
        <span className="crm-spacer" />
        <div className="crm-seg" role="group" aria-label="Вид">
          <button type="button" aria-pressed={mode === 'board'} onClick={() => setMode('board')}><LayoutGrid size={14} style={{ verticalAlign: -2 }} /> Доска</button>
          <button type="button" aria-pressed={mode === 'list'} onClick={() => setMode('list')}><List size={14} style={{ verticalAlign: -2 }} /> Список</button>
        </div>
        <button type="button" className={`crm-btn ${selecting ? 'primary' : ''}`} onClick={() => (selecting ? stopSelecting() : setSelecting(true))} title="Отметить несколько заявок и удалить их или выгрузить в Excel"><CheckSquare size={16} /> {selecting ? 'Закончить выбор' : 'Выбрать'}</button>
        <button type="button" className="crm-btn primary" onClick={() => setCreating(true)}><Plus size={16} /> Заявка</button>
      </div>

      {!filtered.length && mode === 'list' ? <Empty title={archived ? 'Архив пуст' : 'Заявок не найдено'} text="Новые заявки с форм сайта, из мессенджеров и созданные вручную появятся здесь." /> : mode === 'board' ? (
        <div className="crm-board" ref={boardRef}>
          {statuses.map((status) => {
            const items = filtered.filter((l) => l.status === status.id);
            return (
              <section key={status.id} data-col={status.id} className={`crm-col ${overCol === status.id ? 'over' : ''}`}
                onDragOver={(e) => { e.preventDefault(); if (overCol !== status.id) setOverCol(status.id); }} onDragLeave={() => setOverCol((c) => (c === status.id ? null : c))} onDrop={(e) => { e.preventDefault(); drop(status.id); }}>
                <div className="crm-col-head"><span><i className="dot" style={{ background: STATUS_COLOR[status.id] }} /><ColumnTitle id={status.id} label={status.label} /></span><Chip>{items.length}</Chip></div>
                {items.map((lead) => (
                  <LeadCard key={lead.id} lead={lead} unread={unreadByContact.has(lead.contactId)} dragging={dragId === lead.id} selecting={selecting} picked={picked.has(lead.id)}
                    onDragStart={(e) => { dragRef.current = lead.id; setDragId(lead.id); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', lead.id); }}
                    onTouchStart={(e) => startTouch(e, lead)} onDragEnd={() => { setDragId(null); setOverCol(null); }} onOpen={() => (selecting ? toggle(lead.id) : go({ leadId: lead.id }))} />
                ))}
                {!items.length && <div className="crm-muted" style={{ padding: '18px 6px', textAlign: 'center', fontSize: 13 }}>Пусто</div>}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="crm-table-wrap">
          <table className="crm-table">
            <thead><tr>{selecting && <th style={{ width: 36 }}><button type="button" className={`crm-pick on-hdr ${filtered.length && chosen.length === filtered.length ? 'on' : ''}`} aria-label="Выбрать все заявки в списке" onClick={() => (chosen.length === filtered.length ? setPicked(new Set()) : pickAll())}>{filtered.length > 0 && chosen.length === filtered.length && <Check size={14} strokeWidth={3.5} />}</button></th>}<th>№</th><th>Ученик / родитель</th><th>Телефон</th><th>Тип</th><th>Источник</th><th>Статус</th><th>Пробный</th><th>Создана</th></tr></thead>
            <tbody>
              {filtered.map((l) => (
                <tr key={l.id} className={picked.has(l.id) ? 'picked' : ''} onClick={() => (selecting ? toggle(l.id) : go({ leadId: l.id }))}>
                  {selecting && <td><span className={`crm-pick ${picked.has(l.id) ? 'on' : ''}`} aria-hidden>{picked.has(l.id) && <Check size={14} strokeWidth={3.5} />}</span></td>}
                  <td>{l.number}</td>
                  <td><strong>{leadTitle(l)}</strong>{l.parentName && l.studentName && <div className="crm-muted" style={{ fontSize: 12 }}>{l.parentName}</div>}</td>
                  <td><PhoneLink phone={l.phone} empty="—" /></td><td><TypeChip type={l.type} /></td>
                  <td><SourceChip source={l.source} />{l.campaign && <div className="crm-muted" style={{ fontSize: 12 }}>{l.campaign}</div>}</td>
                  <td><StatusChip status={l.status} /></td>
                  <td>{l.trial && !l.trial.removed ? trialLabel(l.trial) : '—'}</td>
                  <td title={fmtDateTime(l.createdAt)}>{timeAgo(l.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {mode === 'board' && !leads.length && <p className="crm-muted" style={{ textAlign: 'center', marginTop: 24 }}><MessageCircle size={16} style={{ verticalAlign: -3 }} /> Заявок пока нет — они появятся автоматически после первой отправки формы на сайте.</p>}

      {selecting && (
        <div className="crm-selbar" role="region" aria-label="Действия с выбранными заявками">
          <strong>Выбрано: {chosen.length}</strong><span className="crm-muted">из {filtered.length}</span>
          <button type="button" className="crm-btn sm" onClick={pickAll} disabled={!filtered.length}>Выбрать все</button>
          <button type="button" className="crm-btn sm" onClick={pickDuplicates} disabled={!filtered.length} title="Отметить лишние заявки с одинаковым телефоном"><Copy size={14} /> Отметить повторы</button>
          <button type="button" className="crm-btn sm" onClick={() => setPicked(new Set())} disabled={!chosen.length}>Снять выбор</button>
          <span className="crm-spacer" />
          <button type="button" className="crm-btn" onClick={() => void exportChosen()} disabled={!chosen.length || bulkBusy !== ''}><Download size={16} /> {bulkBusy === 'export' ? 'Готовим файл…' : 'Скачать Excel'}</button>
          <button type="button" className="crm-btn danger" onClick={() => setConfirmDelete(true)} disabled={!chosen.length || bulkBusy !== ''}><Trash2 size={16} /> Удалить</button>
        </div>
      )}
      {confirmDelete && (
        <Modal title={`Удалить заявок: ${chosen.length}?`} onClose={() => (bulkBusy ? undefined : closeConfirm())} width={460}>
          <p style={{ margin: '0 0 10px' }}>Заявки будут удалены безвозвратно. Контакты и переписка в мессенджерах останутся, а удалённые пробные уроки и заявки с сайта повторно не создаются.</p>
          <ul className="crm-muted" style={{ margin: '0 0 12px', paddingLeft: 18, fontSize: 13 }}>
            {chosen.slice(0, 6).map((l) => <li key={l.id}>#{l.number} · {leadTitle(l)} · {l.phone || 'без телефона'}</li>)}
            {chosen.length > 6 && <li>…и ещё {chosen.length - 6}</li>}
          </ul>
          <button type="button" className="crm-btn sm" onClick={() => void exportChosen()} disabled={bulkBusy !== ''}><Download size={14} /> Сначала скачать копию в Excel</button>
          <Field label={`Для подтверждения введите «${CONFIRM_PHRASE}» вручную (вставка запрещена)`}>
            <input className="crm-input" value={confirmText} autoFocus autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} placeholder={CONFIRM_PHRASE} aria-label="Подтверждение удаления"
              onChange={(e) => setConfirmText(e.target.value)}
              onPaste={(e) => e.preventDefault()} onDrop={(e) => e.preventDefault()} onCut={(e) => e.preventDefault()}
              onBeforeInput={(e) => { const type = (e.nativeEvent as InputEvent).inputType; if (type === 'insertFromPaste' || type === 'insertFromDrop' || type === 'insertFromYank' || type === 'insertReplacementText') e.preventDefault(); }}
              onKeyDown={(e) => { if (e.key === 'Enter' && confirmText === CONFIRM_PHRASE && !bulkBusy) void deleteChosen(); }} />
          </Field>
          <div className="crm-row" style={{ justifyContent: 'flex-end', marginTop: 16 }}>
            <button type="button" className="crm-btn" onClick={closeConfirm} disabled={bulkBusy !== ''}>Отмена</button>
            <button type="button" className="crm-btn danger" onClick={() => void deleteChosen()} disabled={bulkBusy !== '' || confirmText !== CONFIRM_PHRASE}><Trash2 size={16} /> {bulkBusy === 'delete' ? 'Удаляем…' : `Удалить ${chosen.length}`}</button>
          </div>
        </Modal>
      )}
      {creating && <NewLeadDialog onClose={() => setCreating(false)} />}
      {lostFor && <LostDialog onClose={() => setLostFor(null)} onConfirm={(reason) => { const id = lostFor; setLostFor(null); void moveTo(id, 'lost', reason); }} />}
      {openLead && !selecting && <LeadDrawer lead={openLead} onClose={() => go({ leadId: undefined })} />}
    </div>
  );
}
