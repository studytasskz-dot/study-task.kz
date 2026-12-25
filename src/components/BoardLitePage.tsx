import { useEffect } from 'react';
import StudyTaskBoard from './StudyTaskBoard';

/** /board-lite: только доска, без кабинета, ссылок и лишних слоёв. Для показа экрана на слабых компьютерах. */
export default function BoardLitePage() {
  useEffect(() => {
    document.title = 'Study Task board Lite';
    const meta = document.createElement('meta'); meta.name = 'robots'; meta.content = 'noindex'; document.head.appendChild(meta);
    const prev = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    return () => { meta.remove(); document.documentElement.style.overflow = prev; };
  }, []);
  return <main className="h-[100dvh] overflow-hidden bg-bg"><StudyTaskBoard lite /></main>;
}
