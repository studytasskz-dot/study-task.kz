import React, { createContext, useContext } from 'react';

/* Язык страницы теста и отчёта: русский (по умолчанию) или казахский. Казахская версия есть не у всех классов (см. DIAGNOSTICS_KK). */
export type Lang = 'ru' | 'kk';
const KEY = 'study_task_test_lang';

export function readLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'kk' || q === 'ru') { saveLang(q); return q; } // ссылка вида /test?lang=kk запоминает язык
    if (localStorage.getItem(KEY) === 'kk') return 'kk';
  } catch { /* хранилище недоступно */ }
  return 'ru';
}
export function saveLang(lang: Lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* хранилище недоступно */ }
}

const LangContext = createContext<Lang>('ru');
export const LangProvider = LangContext.Provider;
export const useLang = () => useContext(LangContext);
/** x('по-русски', 'қазақша') — выбирает строку по текущему языку */
export const useX = () => {
  const lang = useLang();
  return (ru: string, kk: string) => (lang === 'kk' ? kk : ru);
};

export function LangSwitch({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  const item = (l: Lang, label: string, full: string) => (
    <button type="button" onClick={() => onChange(l)} aria-pressed={lang === l} aria-label={full} lang={l === 'kk' ? 'kk' : 'ru'}
      className={`rounded-full px-3.5 py-1.5 text-sm font-extrabold transition ${lang === l ? 'bg-primary text-white shadow-sm' : 'text-muted hover:text-primary'}`}>{label}</button>
  );
  return <div role="group" aria-label="Тіл / Язык" className="inline-flex items-center gap-0.5 rounded-full border-2 border-border bg-white p-0.5">{item('ru', 'Рус', 'Русский')}{item('kk', 'Қаз', 'Қазақша')}</div>;
}
