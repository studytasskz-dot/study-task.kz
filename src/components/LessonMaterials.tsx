import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, FileImage, Maximize2, Play, Trash2, Upload, X } from 'lucide-react';

export interface MaterialItem { id: string; name: string; kind: 'image' | 'video'; mime: string; size: number; at: number }

export const materialFileUrl = (token: string, id: string) => `/api/lesson-materials/${encodeURIComponent(token)}/${encodeURIComponent(id)}/file`;
const apiUrl = (token: string) => `/api/lesson-materials/${encodeURIComponent(token)}`;
const ACCEPT = 'image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm,video/quicktime';

export async function fetchMaterials(token: string): Promise<MaterialItem[]> {
  const r = await fetch(apiUrl(token), { credentials: 'same-origin' });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Не удалось загрузить материалы.');
  return (d.items || []) as MaterialItem[];
}

function uploadMaterial(token: string, file: File, onProgress: (p: number) => void): Promise<MaterialItem> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${apiUrl(token)}?name=${encodeURIComponent(file.name)}`);
    xhr.withCredentials = true;
    xhr.setRequestHeader('Content-Type', file.type);
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress(e.loaded / e.total); };
    xhr.onerror = () => reject(new Error('Нет связи. Проверьте интернет и повторите.'));
    xhr.onload = () => {
      let d: { item?: MaterialItem; error?: string } = {};
      try { d = JSON.parse(xhr.responseText); } catch { /* not json */ }
      if (xhr.status >= 200 && xhr.status < 300 && d.item) resolve(d.item);
      else reject(new Error(d.error || (xhr.status === 413 ? 'Файл слишком большой.' : 'Не удалось загрузить файл.')));
    };
    xhr.send(file);
  });
}

/* Кадр видео для вставки на доску: первый кадр + значок «играть»; если кадр получить нельзя — тёмная плашка с названием. */
export async function makeVideoPoster(url: string, name: string): Promise<{ src: string; w: number; h: number }> {
  const draw = (frame?: HTMLVideoElement) => {
    const vw = frame?.videoWidth || 1280, vh = frame?.videoHeight || 720;
    const k = Math.min(1, 1280 / Math.max(vw, vh));
    const w = Math.max(2, Math.round(vw * k)), h = Math.max(2, Math.round(vh * k));
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const cx = cv.getContext('2d')!;
    cx.fillStyle = '#0B1B4B'; cx.fillRect(0, 0, w, h);
    if (frame) { try { cx.drawImage(frame, 0, 0, w, h); } catch { /* keep dark card */ } }
    else { cx.fillStyle = '#fff'; cx.font = `bold ${Math.round(h / 14)}px system-ui, sans-serif`; cx.textAlign = 'center'; cx.fillText(name.slice(0, 40), w / 2, h * 0.82); }
    cx.fillStyle = 'rgba(0,0,0,0.28)'; cx.fillRect(0, 0, w, h);
    const r = Math.min(w, h) * 0.14;
    cx.beginPath(); cx.arc(w / 2, h / 2, r, 0, Math.PI * 2); cx.fillStyle = 'rgba(255,255,255,0.95)'; cx.fill();
    cx.beginPath(); cx.moveTo(w / 2 - r * 0.32, h / 2 - r * 0.5); cx.lineTo(w / 2 - r * 0.32, h / 2 + r * 0.5); cx.lineTo(w / 2 + r * 0.55, h / 2); cx.closePath(); cx.fillStyle = '#1649E8'; cx.fill();
    cx.lineWidth = Math.max(3, w / 160); cx.strokeStyle = 'rgba(255,255,255,0.9)'; cx.strokeRect(0, 0, w, h);
    return { src: cv.toDataURL('image/jpeg', 0.82), w, h };
  };
  try {
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = `${url}`;
    await new Promise<void>((res, rej) => {
      const t = window.setTimeout(() => rej(new Error('timeout')), 8000);
      v.onloadeddata = () => { try { v.currentTime = Math.min(0.2, (v.duration || 1) / 2); } catch { /* ignore */ } };
      v.onseeked = () => { window.clearTimeout(t); res(); };
      v.onerror = () => { window.clearTimeout(t); rej(new Error('video')); };
    });
    return draw(v);
  } catch { return draw(); }
}

const fmtSize = (n: number) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} МБ` : `${Math.max(1, Math.round(n / 1024))} КБ`);

type DragState = { item: MaterialItem; x: number; y: number };

/* Окошко «Материалы»: лента карточек со стрелкой вправо, внизу справа — «Загрузить материал» (только преподаватель). */
export function MaterialsPanel({ token, items, canUpload, onItems, onOpen, onDropToBoard }: {
  token: string; items: MaterialItem[]; canUpload: boolean;
  onItems: (items: MaterialItem[]) => void; onOpen: (item: MaterialItem) => void; onDropToBoard: (item: MaterialItem, clientX: number, clientY: number) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [drag, setDrag] = useState<DragState | null>(null);

  const measure = useCallback(() => {
    const el = scroller.current; if (!el) return;
    setCanLeft(el.scrollLeft > 4); setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);
  useEffect(() => { measure(); }, [items, measure]);
  useEffect(() => { window.addEventListener('resize', measure); return () => window.removeEventListener('resize', measure); }, [measure]);
  useEffect(() => { // обновляем список, пока окно открыто: преподаватель мог добавить материал
    const t = window.setInterval(() => { fetchMaterials(token).then((list) => { if (list.length !== items.length || list.some((x, i) => x.id !== items[i]?.id)) onItems(list); }).catch(() => undefined); }, 15000);
    return () => window.clearInterval(t);
  }, [token, items, onItems]);

  const scrollBy = (dir: number) => scroller.current?.scrollBy({ left: dir * 240, behavior: 'smooth' });

  const onFiles = async (files: File[]) => {
    setError('');
    let list = items;
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      if (!f.type || !ACCEPT.split(',').includes(f.type)) { setError(`«${f.name}»: подходят картинки (PNG, JPG, WebP, GIF) и видео (MP4, WebM, MOV).`); continue; }
      try {
        setBusy(0);
        const item = await uploadMaterial(token, f, (p) => setBusy((i + p) / files.length));
        list = [...list, item]; onItems(list);
        window.setTimeout(() => scroller.current?.scrollTo({ left: 99999, behavior: 'smooth' }), 80);
      } catch (e) { setError(e instanceof Error ? e.message : 'Не удалось загрузить файл.'); }
    }
    setBusy(null);
  };

  const remove = async (item: MaterialItem) => {
    if (!window.confirm(`Удалить «${item.name}»? Уже вставленные на доску копии картинок останутся.`)) return;
    try {
      const r = await fetch(`${apiUrl(token)}/${encodeURIComponent(item.id)}`, { method: 'DELETE', credentials: 'same-origin' });
      if (!r.ok) { const d = await r.json().catch(() => ({})); throw new Error(d.error || 'Не удалось удалить.'); }
      onItems(items.filter((x) => x.id !== item.id));
    } catch (e) { setError(e instanceof Error ? e.message : 'Не удалось удалить.'); }
  };

  // Нажал и не двигал — просмотр; потянул (мышью, пальцем или пером) — перенос на доску.
  const startPress = (e: React.PointerEvent, item: MaterialItem) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const sx = e.clientX, sy = e.clientY; let dragging = false;
    const move = (ev: PointerEvent) => {
      if (!dragging && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) dragging = true;
      if (dragging) setDrag({ item, x: ev.clientX, y: ev.clientY });
    };
    const stop = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); setDrag(null); };
    const up = (ev: PointerEvent) => { const was = dragging; stop(); if (was) onDropToBoard(item, ev.clientX, ev.clientY); else onOpen(item); };
    const cancel = () => stop();
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', cancel);
  };

  const url = (it: MaterialItem) => materialFileUrl(token, it.id);

  return (
    <div className={`absolute right-0 top-full z-40 mt-2 w-[min(500px,100%)] rounded-2xl border border-border bg-white p-3 shadow-2xl transition-opacity ${drag ? 'opacity-40' : ''}`} role="dialog" aria-label="Материалы занятия">
      <div className="relative">
        {items.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border px-4 py-7 text-center text-sm text-muted">
            Материалов пока нет.{canUpload ? ' Загрузите картинки или видео — они будут здесь на уроке.' : ' Преподаватель добавит их до занятия.'}
          </p>
        ) : (
          <div ref={scroller} onScroll={measure} className="flex gap-2.5 overflow-x-auto scroll-smooth pb-1 pr-9" style={{ scrollbarWidth: 'none' }}>
            {items.map((it) => (
              <div key={it.id} className="group relative w-[124px] shrink-0">
                <div onPointerDown={(e) => startPress(e, it)} style={{ touchAction: 'pan-x' }} role="button" tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(it); } }}
                  className="relative aspect-[4/3] w-full cursor-grab select-none overflow-hidden rounded-xl border border-border bg-slate-100 active:cursor-grabbing" title="Нажмите — просмотр. Потяните на доску — вставить.">
                  {it.kind === 'image'
                    ? <img src={url(it)} alt={it.name} loading="lazy" draggable={false} className="pointer-events-none h-full w-full object-cover" />
                    : <video src={`${url(it)}#t=0.2`} preload="metadata" muted playsInline className="pointer-events-none h-full w-full object-cover" />}
                  {it.kind === 'video' && <span className="pointer-events-none absolute inset-0 grid place-items-center bg-black/20"><span className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-primary shadow"><Play className="h-4 w-4 translate-x-0.5" fill="currentColor" /></span></span>}
                </div>
                <p className="mt-1 truncate text-[11px] font-semibold text-slate-800" title={it.name}>{it.name}</p>
                <p className="text-[10px] text-muted">{it.kind === 'video' ? 'Видео' : 'Картинка'} · {fmtSize(it.size)}</p>
                {canUpload && <button type="button" onClick={() => void remove(it)} aria-label={`Удалить ${it.name}`} className="absolute right-1 top-1 hidden h-6 w-6 place-items-center rounded-full bg-white/95 text-rose-600 shadow group-hover:grid focus:grid"><Trash2 className="h-3.5 w-3.5" /></button>}
              </div>
            ))}
          </div>
        )}
        {canLeft && <button type="button" onClick={() => scrollBy(-1)} aria-label="Назад по материалам" className="absolute left-0 top-[34%] grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-white shadow-lg hover:bg-primary-light"><ChevronLeft className="h-5 w-5" /></button>}
        {canRight && <button type="button" onClick={() => scrollBy(1)} aria-label="Дальше по материалам" className="absolute right-0 top-[34%] grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-white shadow-lg hover:bg-primary-light"><ChevronRight className="h-5 w-5" /></button>}
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="min-w-0 text-[11px] leading-tight text-muted">{error ? <span role="alert" className="font-semibold text-rose-600">{error}</span> : items.length ? 'Нажмите — просмотр, потяните на доску — вставить.' : ''}</p>
        {canUpload && (
          <>
            <input ref={fileRef} type="file" accept={ACCEPT} multiple className="hidden" onChange={(e) => { const fl = Array.from(e.target.files || []) as File[]; e.target.value = ''; void onFiles(fl); }} />
            <button type="button" disabled={busy !== null} onClick={() => fileRef.current?.click()} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-700 disabled:opacity-70">
              <Upload className="h-3.5 w-3.5" />{busy !== null ? `Загрузка ${Math.round(busy * 100)}%` : 'Загрузить материал'}
            </button>
          </>
        )}
      </div>

      {drag && (
        <div className="pointer-events-none fixed z-[10002] h-14 w-[74px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border-2 border-primary bg-slate-100 opacity-90 shadow-2xl" style={{ left: drag.x, top: drag.y }}>
          {drag.item.kind === 'image' ? <img src={url(drag.item)} alt="" className="h-full w-full object-cover" /> : <div className="grid h-full w-full place-items-center bg-navy text-white"><Play className="h-5 w-5" fill="currentColor" /></div>}
        </div>
      )}
    </div>
  );
}

/* Просмотр материала на весь экран: картинка или видео с управлением. */
export function MaterialPreview({ item, token, onClose }: { item: MaterialItem; token: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  const url = materialFileUrl(token, item.id);
  return (
    <div className="fixed inset-0 z-[10001] flex flex-col bg-black/85 p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={item.name} onClick={onClose}>
      <div className="mb-2 flex items-center justify-between gap-3 text-white">
        <p className="flex min-w-0 items-center gap-2 text-sm font-bold"><FileImage className="h-4 w-4 shrink-0" /><span className="truncate">{item.name}</span></p>
        <button type="button" onClick={onClose} aria-label="Закрыть просмотр" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 hover:bg-white/25"><X className="h-5 w-5" /></button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        {item.kind === 'image'
          ? <img src={url} alt={item.name} className="rounded-lg object-contain" style={{ maxHeight: 'calc(100dvh - 96px)', maxWidth: '100%' }} onClick={(e) => e.stopPropagation()} />
          : <video src={url} controls autoPlay playsInline className="rounded-lg bg-black object-contain" style={{ maxHeight: 'calc(100dvh - 96px)', maxWidth: '100%' }} onClick={(e) => e.stopPropagation()} />}
      </div>
    </div>
  );
}

/* Видео играет прямо на доске, поверх своей картинки-кадра, и следует за ней при сдвиге и масштабе. */
export function InlineVideo({ src, getRect, onClose, onExpand }: { src: string; getRect: () => { l: number; t: number; w: number; h: number } | null; onClose: () => void; onExpand: () => void }) {
  const [r, setR] = useState<{ l: number; t: number; w: number; h: number } | null>(null);
  const getRef = useRef(getRect); getRef.current = getRect;
  const closeRef = useRef(onClose); closeRef.current = onClose;
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const n = getRef.current();
      if (!n) { closeRef.current(); return; }
      const aspect = n.h / Math.max(1, n.w);
      const w = Math.max(n.w, 240), h = w * aspect;
      setR((p) => (p && Math.abs(p.l - n.l) < 0.5 && Math.abs(p.t - n.t) < 0.5 && Math.abs(p.w - w) < 0.5 && Math.abs(p.h - h) < 0.5 ? p : { l: n.l, t: n.t, w, h }));
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  if (!r) return null;
  return (
    <div className="absolute z-20 overflow-hidden rounded-lg bg-black shadow-2xl ring-2 ring-primary" style={{ left: r.l, top: r.t, width: r.w, height: r.h }}>
      <video src={src} controls autoPlay playsInline className="h-full w-full object-contain" />
      <div className="absolute right-1 top-1 flex gap-1">
        <button type="button" onClick={onExpand} aria-label="Открыть крупно" className="grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"><Maximize2 className="h-3.5 w-3.5" /></button>
        <button type="button" onClick={onClose} aria-label="Закрыть видео" className="grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"><X className="h-4 w-4" /></button>
      </div>
    </div>
  );
}
