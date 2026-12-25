import type { DiagData } from '../../shared/diagnostic';
import { DIAG1 } from './grade1';
import { DIAG2 } from './grade2';
import { DIAG3 } from './grade3';
import { DIAG4 } from './grade4';
import { DIAG5 } from './grade5';
import { DIAG6 } from './grade6';
import { DIAG6_KK } from './grade6.kk';
import { DIAG7 } from './grade7';
import { DIAG8 } from './grade8';
import { DIAG9 } from './grade9';
import { DIAG10 } from './grade10';
import { DIAG11 } from './grade11';

// Диагностики по классам. Класс, которого здесь нет, проходит обычный короткий тест из publicTests.ts.
export const DIAGNOSTICS: Record<number, DiagData> = { 1: DIAG1, 2: DIAG2, 3: DIAG3, 4: DIAG4, 5: DIAG5, 6: DIAG6, 7: DIAG7, 8: DIAG8, 9: DIAG9, 10: DIAG10, 11: DIAG11 };
export const hasDiagnostic = (grade: number) => Boolean(DIAGNOSTICS[grade]);

// Казахские версии. Класса здесь нет — тест идёт на русском (на странице теста это сообщается).
export const DIAGNOSTICS_KK: Record<number, DiagData> = { 6: DIAG6_KK };
export const hasDiagnosticKk = (grade: number) => Boolean(DIAGNOSTICS_KK[grade]);
export const pickDiagnostic = (grade: number, lang: 'ru' | 'kk'): DiagData | undefined => (lang === 'kk' && DIAGNOSTICS_KK[grade]) || DIAGNOSTICS[grade];
