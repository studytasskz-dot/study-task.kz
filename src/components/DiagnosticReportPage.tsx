import React, { useEffect, useState } from 'react';
import { DIAGNOSTICS, pickDiagnostic } from '../data/diagnostics';
import { DiagAnswer, Report, analyse } from '../shared/diagnostic';
import ReportView from './DiagnosticReport';
import { LangProvider, LangSwitch, Lang, readLang, saveLang } from '../shared/testLang';

type Loaded = { grade: number; createdAt?: string; answers: { id: number; pick: number; conf: DiagAnswer['conf']; sec: number }[] };

export default function DiagnosticReportPage() {
  const id = window.location.pathname.split('/').filter(Boolean)[1] ?? '';
  const [state, setState] = useState<'load' | 'bad' | 'ok'>('load');
  const [data, setData] = useState<Loaded | null>(null);
  const [lang, setLangState] = useState<Lang>(readLang);
  const kk = lang === 'kk';

  useEffect(() => {
    document.title = kk ? 'Диагностика есебі — Study Task' : 'Отчёт по диагностике — Study Task';
    const meta = document.createElement('meta'); meta.name = 'robots'; meta.content = 'noindex, nofollow'; document.head.appendChild(meta);
    fetch(`/api/public/diag-report/${encodeURIComponent(id)}`).then((r) => (r.ok ? r.json() : Promise.reject())).then((d: Loaded) => { setData(d); setState(DIAGNOSTICS[d.grade] ? 'ok' : 'bad'); }).catch(() => setState('bad'));
    return () => { meta.remove(); };
  }, [id, kk]);

  let rep: Report | null = null;
  const diag = data ? pickDiagnostic(data.grade, lang) : undefined;
  if (state === 'ok' && data && diag) {
    const map: Record<number, DiagAnswer> = {};
    data.answers.forEach((a) => { map[a.id] = { pick: a.pick, conf: a.conf, sec: a.sec }; });
    rep = analyse(diag, map, lang);
  }
  const setLang = (l: Lang) => { setLangState(l); saveLang(l); };
  return (
    <LangProvider value={lang}>
    <div className="min-h-screen bg-surface font-sans text-foreground antialiased" lang={kk ? 'kk' : 'ru'}>
      <main className="mx-auto max-w-3xl px-5 py-6">
        <div className="mb-3 flex justify-end"><LangSwitch lang={lang} onChange={setLang} /></div>
        {state === 'load' && <p className="py-20 text-center font-bold text-muted">{kk ? 'Есеп жүктелуде…' : 'Загружаем отчёт…'}</p>}
        {state === 'bad' && (
          <div className="clay-card mt-10 space-y-4 p-8 text-center">
            <h1 className="font-display text-2xl font-extrabold text-navy">{kk ? 'Есеп табылмады' : 'Отчёт не найден'}</h1>
            <p className="text-muted">{kk ? 'Сілтеме толық көшірілмеген болуы мүмкін. Диагностиканы тегін тапсыруға болады.' : 'Возможно, ссылка скопирована не полностью. Пройти диагностику можно бесплатно.'}</p>
            <a href="/test" className="clay-btn inline-flex bg-primary px-6 py-3 font-extrabold text-white">{kk ? 'Диагностикадан өту' : 'Пройти диагностику'}</a>
          </div>
        )}
        {rep && diag && <ReportView data={diag} rep={rep} shareId={id} createdAt={data?.createdAt} />}
      </main>
    </div>
    </LangProvider>
  );
}
