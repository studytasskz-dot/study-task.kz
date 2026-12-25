import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react';
import { Pause, ClipboardList, Video, ArrowLeft, ArrowRight, BarChart3, Check, Eye, EyeOff, KeyRound, LockKeyhole, LogIn, ShieldCheck, UserRound, Users, GraduationCap, BriefcaseBusiness, Search, Plus, LogOut, Settings, Moon, Sun, Pencil, Trash2, X, RotateCcw, RotateCw, CalendarDays, Clock3, GripVertical, Trash, History, MessageCircle, Mail, Send, UserPlus, FileQuestion, Upload, Play, Paperclip, Star, Gift, PenTool, Wallet, FileText } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STUDENT_GRADES } from '../constants';
import { SUBJECT_LIST, DEFAULT_SUBJECTS, type SubjectId } from '../shared/subjects';
import StudentDashboard from './StudentDashboard';
import StudyTaskBoard from './StudyTaskBoard';
import StarFlight from './StarFlight';
import PortalSettings from './PortalSettings';
import { ParentChildrenView } from './ParentPortalSections';
import AdminDataCleanup from './AdminDataCleanup';
import AdminPayments, { type PayHistory } from './AdminPayments';
import { HoldLogo, TeacherLinkCard, fetchTeacherLink, openTeacherSession, unlinkTeacherOnServer, type TeacherLink } from './TeacherLink';
import { isActiveTrial, activeTrialsInSlot } from '../shared/trials.js';
import AdminTeacherPayroll from './AdminTeacherPayroll';
import { Banknote, BookOpen, CalendarX } from 'lucide-react';
import ManualQuizBuilder, { type ManualQuestion } from './ManualQuizBuilder';
import { TestExplanationModal, type ReviewQuestion, type AnswerValue } from '../shared/quizReview';
import InstagramLeadsTab from './InstagramLeadsTab';
import CrmApp from './crm/CrmApp';
import CrmGate from './CrmGate';
import CrmNotifier from './crm/CrmNotifier';
import AdminTelegramCard from './AdminTelegramCard';
import TeacherTestsTab, { StartTestArgs } from './TeacherTestsTab';
import TeacherReportsTab from './TeacherReportsTab';
import TeacherRewardTab from './TeacherRewardTab';
import AdminCancelledLessons from './AdminCancelledLessons';
import AdminTeacherReports from './AdminTeacherReports';
import AdminFeedback from './AdminFeedback';
import AdminProducts from './AdminProducts';
import MathText, { QuestionFigure } from '../shared/MathText';
import { LoginLayout, LoginField, LoginError, LoginSubmit } from './LoginLayout';
import { loginPath } from '../shared/siteConfig';

type LoginPageProps = {
  onLoginSuccess: (name: string, studentClass: string, accountId: string, progress: Partial<LoginProgress> | null, role: 'student' | 'parent' | 'teacher') => void;
  expectedRole?: 'teacher';
};

type LoginProgress = {
  stars: number; xp: number; level: number; claimedPrizes: string[]; unlockedAchievements: string[];
  userName: string; userClass: string;
};

function getFriendlyError(reason: unknown, fallback: string) {
  if (reason instanceof Error) {
    console.error('[StudyTask] Request failed:', reason);
    const technicalMessage = /failed to fetch|networkerror|load failed|fetch failed|supabase|postgrest|pgrst|sqlstate|stack trace| at [\w.]+ \(/i.test(reason.message);
    if (reason.message && !technicalMessage) return reason.message;
  } else if (reason) console.error('[StudyTask] Request failed:', reason);
  return fallback;
}

export function StudentLoginPage({ onLoginSuccess, expectedRole }: LoginPageProps) {
  const [accountType, setAccountType] = useState<'student' | 'parent'>('student');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(() => {
    try { const message = sessionStorage.getItem('study_task_login_notice') || ''; sessionStorage.removeItem('study_task_login_notice'); return message; }
    catch { return ''; }
  });

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
        body: JSON.stringify({ phone, password, audience: expectedRole || accountType }),
      });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось войти. Проверьте номер телефона и пароль.');
      const account = result.account as { id: string; role: 'student' | 'parent' | 'teacher'; firstName: string; lastName: string; studentClass?: string };
      onLoginSuccess(`${account.firstName} ${account.lastName}`, account.studentClass || '', account.id, result.progress || null, account.role);
      window.location.assign(account.role === 'teacher' ? '/teacher/' : account.role === 'parent' ? '/parent' : '/student');
    } catch (reason) {
      setError(getFriendlyError(reason, 'Не удалось войти. Проверьте подключение к интернету и попробуйте ещё раз.'));
    } finally {
      setLoading(false);
    }
  };

  const tabClass = (active: boolean) => `flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${active ? 'bg-white text-blue-700 shadow-sm ring-1 ring-blue-100' : 'text-slate-500 hover:text-slate-800'}`;

  return (
    <LoginLayout
      role={expectedRole ? 'teacher' : 'student'}
      eyebrow={expectedRole ? 'Кабинет преподавателя' : 'Ваш учебный кабинет'}
      title={expectedRole ? 'Рады видеть вас!' : 'С возвращением!'}
      subtitle={expectedRole ? 'Войдите по данным, выданным администратором, и откройте своё расписание.' : 'Занятия, задания и ваш прогресс — в одном месте.'}
    >
      <form onSubmit={submit} className="space-y-5">
        {!expectedRole && <fieldset>
          <legend className="mb-2 text-sm font-bold text-slate-700">Войти как</legend>
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1.5">
            <button type="button" aria-pressed={accountType === 'student'} onClick={() => { setAccountType('student'); setError(''); }} className={tabClass(accountType === 'student')}><GraduationCap className="h-4 w-4" /> Ученик</button>
            <button type="button" aria-pressed={accountType === 'parent'} onClick={() => { setAccountType('parent'); setError(''); }} className={tabClass(accountType === 'parent')}><Users className="h-4 w-4" /> Родитель</button>
          </div>
        </fieldset>}
        <LoginField id="student-phone" label="Номер телефона" icon={UserRound} type="tel" autoComplete="username" required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+7 700 000 00 00" />
        <LoginField id="student-password" label="Пароль" icon={LockKeyhole} type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Введите пароль"
          trailing={<button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'} className="grid h-10 w-10 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>} />
        <LoginError message={error} />
        <LoginSubmit loading={loading} icon={LogIn}>Войти в кабинет</LoginSubmit>
      </form>
    </LoginLayout>
  );
}

type AdminSession = { authenticated: boolean; mustChangePassword?: boolean };

async function readApiResponse(response: Response) {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const body = await response.text().catch(() => '');
    console.error('[StudyTask] Expected a JSON API response', { url: response.url, status: response.status, contentType, body: body.slice(0, 800) });
    throw new Error('Сервис временно недоступен. Попробуйте войти ещё раз чуть позже.');
  }
  let result;
  try { result = await response.json(); }
  catch (reason) { console.error('[StudyTask] Could not parse API response', { url: response.url, status: response.status, reason }); throw new Error('Не удалось получить ответ сервиса. Попробуйте ещё раз.'); }
  if (response.status >= 500) {
    console.error('[StudyTask] API request failed', { url: response.url, status: response.status, error: result?.error });
    const detail = response.status === 502 || response.status === 503 ? String(result?.error || '') : '';
    return { ...result, error: detail || 'Сейчас не удалось выполнить запрос. Попробуйте ещё раз позже.' };
  }
  return result;
}

export function AdminLoginPage() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [session, setSession] = useState<AdminSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(() => {
    try { const message = sessionStorage.getItem('study_task_admin_login_notice') || ''; sessionStorage.removeItem('study_task_admin_login_notice'); return message; }
    catch { return ''; }
  });
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    fetch('/api/admin/session', { credentials: 'same-origin' })
      .then(readApiResponse)
      .then((result: AdminSession) => setSession(result))
      .catch((reason) => {
        setSession({ authenticated: false });
        setError(getFriendlyError(reason, 'Не удалось подключиться к серверу авторизации.'));
      });
  }, []);

  const submitLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ login, password }),
      });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось войти. Проверьте логин и пароль.');
      window.location.assign('/admin');
    } catch (reason) {
      setError(getFriendlyError(reason, 'Ошибка соединения с сервером.'));
    } finally {
      setLoading(false);
    }
  };

  if (!session) {
    return (
      <LoginLayout role="admin" eyebrow="Проверка доступа" title="Одну секунду…" subtitle="Проверяем, есть ли у вас активная сессия.">
        <div className="flex items-center justify-center gap-3 py-6 text-sm font-semibold text-slate-600"><span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" /> Загрузка…</div>
      </LoginLayout>
    );
  }

  return (
    <LoginLayout role="admin" eyebrow="Защищённый доступ" title="Вход администратора" subtitle="Панель управления StudyTask: ученики, преподаватели и расписание.">
      <form onSubmit={submitLogin} className="space-y-5">
        <LoginField id="admin-login" label="Логин" icon={UserRound} autoComplete="username" required value={login} onChange={(event) => setLogin(event.target.value)} placeholder="Ваш логин" />
        <LoginField id="admin-password" label="Пароль" icon={LockKeyhole} type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Введите пароль"
          trailing={<button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'} className="grid h-10 w-10 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600">{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>} />
        <LoginError message={error} />
        <LoginSubmit loading={loading} icon={ShieldCheck}>Войти</LoginSubmit>
      </form>
    </LoginLayout>
  );
}

type PortalPerson = { vacation?: boolean; id: string; role: 'student' | 'parent' | 'teacher'; firstName: string; lastName: string; phone?: string; studentClass?: string; lessonLink?: string; lessonDescription?: string; trialAccount?: boolean; progress?: { stars?: number } | null; teacher?: { firstName: string; lastName: string } | null; parent?: { firstName: string; lastName: string } | null; children?: PortalPerson[] };
type PortalLesson = { makeup?: boolean; date?: string; id: string; studentId?: string; day: number; hour: number; title: string; lessonLink?: string; lessonDescription?: string; attendance?: boolean; trial?: boolean; attendanceOpen?: boolean; scheduledAt?: string; student?: PortalPerson | null };
type PortalMessage = { id: string; at: string; sender: string; body: string; read: boolean };
type StudentLessonHistoryEntry = { id: string; lessonId?: string; date: string; time: string; studentName: string; studentClass: string; homeworkGrade: string; topic: string; nextHomework: string; testGrade: string; attendance?: boolean; attendanceReason?: string; createdAt: string; attachment?: { filename: string; mimeType: string; updatedAt: string } | null };
type GeneratedQuestion = { question: string; choices: string[]; correctIndex: number; correctIndexes?: number[]; explanation?: string; figure?: string };
type GeneratedQuiz = { title: string; questions: GeneratedQuestion[]; studentId: string; studentName: string; studentClass: string; trial: boolean; lessonId: string; lessonHour: number; durationMinutes: number };
type PortalTest = { id: string; title: string; studentName: string; studentClass: string; lessonId?: string; lessonHour?: number; createdAt?: string; durationMinutes: number; availableAt?: string; deadlineAt?: string; questions: ReviewQuestion[]; status: 'assigned' | 'completed' | 'expired'; score?: number; submittedAt?: string; answers?: AnswerValue[] };
type PortalPayload = { account: PortalPerson; progress: { stars?: number; xp?: number; level?: number } | null; relatedAccounts: PortalPerson[]; lessons: PortalLesson[]; recordedLessonIds?: string[]; studentTests?: PortalTest[]; studentHomework?: StudentLessonHistoryEntry[]; messages: PortalMessage[] };
const PORTAL_DAYS = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];

function todayInAstana() {
  const parts = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Almaty', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value || '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

function dateInAstana(value: string) {
  const parts = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Almaty', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(value));
  const part = (type: string) => parts.find((item) => item.type === type)?.value || '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

function imageFileAsBase64(file: File): Promise<{ mimeType: string; data: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Не удалось прочитать файл ${file.name}.`));
    reader.onload = () => {
      const value = typeof reader.result === 'string' ? reader.result : '';
      const data = value.split(',')[1];
      if (!data) reject(new Error(`Не удалось прочитать файл ${file.name}.`));
      else resolve({ mimeType: file.type, data });
    };
    reader.readAsDataURL(file);
  });
}

function astanaClock(now: Date) {
  const parts = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Almaty', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const value = (type: string) => parts.find((item) => item.type === type)?.value || '';
  const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(value('weekday'));
  return { weekday, hour: Number(value('hour')), minute: Number(value('minute')) };
}

export function UserPortalPage({ expectedRole, embedded }: { expectedRole: 'student' | 'parent' | 'teacher'; embedded?: { onUnauthorized: () => void; onLogout: () => void; onLogoHold: () => void } }) {
  const [portal, setPortal] = useState<PortalPayload | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingMessageId, setSavingMessageId] = useState('');
  const [submittingAttendanceId, setSubmittingAttendanceId] = useState('');
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [portalDarkTheme, setPortalDarkTheme] = useState(() => {
    try { return localStorage.getItem(`study_portal_theme_${expectedRole}`) === 'dark'; } catch { return false; }
  });
  const [teacherTab, setTeacherTab] = useState<'lessons' | 'students' | 'tests' | 'schedule' | 'board' | 'reports' | 'reward'>('lessons');
  const [reportsCount, setReportsCount] = useState(0);
  const [adminSession, setAdminSession] = useState(false); // открыт ли ещё и вход администратора (тогда можно быстро вернуться в админку)
  useEffect(() => {
    if (expectedRole !== 'teacher' || embedded) return;
    let alive = true;
    fetch('/api/admin/session', { credentials: 'same-origin' }).then((r) => r.json()).then((d) => { if (alive) setAdminSession(Boolean(d?.authenticated)); }).catch(() => undefined);
    return () => { alive = false; };
  }, [expectedRole, embedded]);
  useEffect(() => {
    if (expectedRole !== 'teacher') return;
    let alive = true;
    const poll = () => fetch('/api/teacher/reports', { credentials: 'same-origin', cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((d) => { if (alive && d && Array.isArray(d.pending)) setReportsCount(d.pending.length); }).catch(() => undefined);
    void poll(); const t = window.setInterval(poll, 60000);
    return () => { alive = false; window.clearInterval(t); };
  }, [expectedRole]);
  const [parentTab, setParentTab] = useState<'children' | 'schedule'>('children');
  const [studentTab, setStudentTab] = useState<'lessons' | 'schedule' | 'tests' | 'homework' | 'levels' | 'skyquest'>('lessons');
  const [selectedHomework, setSelectedHomework] = useState<StudentLessonHistoryEntry | null>(null);
  const [homeworkFile, setHomeworkFile] = useState<File | null>(null);
  const [homeworkSaving, setHomeworkSaving] = useState(false);
  const [homeworkNotice, setHomeworkNotice] = useState('');
  const [nowTick, setNowTick] = useState(() => new Date());
  const [selectedStudent, setSelectedStudent] = useState<PortalPerson | null>(null);
  const [selectedDailyLesson, setSelectedDailyLesson] = useState<PortalLesson | null>(null);
  const [lessonAttendance, setLessonAttendance] = useState<boolean | null>(null);
  const [lessonAttendanceReason, setLessonAttendanceReason] = useState('');
  const [testLesson, setTestLesson] = useState<PortalLesson | null>(null);
  const [testKind, setTestKind] = useState<'lesson_quiz' | 'quiz'>('lesson_quiz');
  const [testOrigin, setTestOrigin] = useState<'lesson' | 'tab'>('lesson');
  const [testLessonDate, setTestLessonDate] = useState('');
  const [testDeadlineAt, setTestDeadlineAt] = useState('');
  const [testsRefresh, setTestsRefresh] = useState(0);
  const [testsNotice, setTestsNotice] = useState('');
  const [testFiles, setTestFiles] = useState<File[]>([]);
  const [testGeneratorMode, setTestGeneratorMode] = useState<'photo' | 'text' | 'prompt' | 'manual'>('photo');
  const [testPromptText, setTestPromptText] = useState('');
  const [testSourceText, setTestSourceText] = useState('');
  const [skipReasonDraft, setSkipReasonDraft] = useState('');
  const [showSkipReason, setShowSkipReason] = useState(false);
  const [previewImage, setPreviewImage] = useState<{ file: File; url: string } | null>(null);
  const [generatedTest, setGeneratedTest] = useState<GeneratedQuiz | null>(null);
  const [testGenerating, setTestGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [editingQuestionIndex, setEditingQuestionIndex] = useState<number | null>(null);
  const [editingChoice, setEditingChoice] = useState<{ questionIndex: number; choiceIndex: number } | null>(null);
  const [questionToDelete, setQuestionToDelete] = useState<number | null>(null);
  const [testAssigning, setTestAssigning] = useState(false);
  const [studentTest, setStudentTest] = useState<PortalTest | null>(null);
  const [studentTestAnswers, setStudentTestAnswers] = useState<number[][]>([]);
  const [studentTestResult, setStudentTestResult] = useState<{ title: string; score: number; total: number; awarded: number; review: ReviewQuestion[]; answers: AnswerValue[] } | null>(null);
  const [showStudentExplanation, setShowStudentExplanation] = useState(false);
  const [explainTest, setExplainTest] = useState<PortalTest | null>(null);
  const [studentTestSaving, setStudentTestSaving] = useState(false);
  const [starFlight, setStarFlight] = useState<{ key: number; amount: number } | null>(null);
  const [studentTestNotice, setStudentTestNotice] = useState('');
  const [studentHistory, setStudentHistory] = useState<StudentLessonHistoryEntry[]>([]);
  const [studentHistoryLoading, setStudentHistoryLoading] = useState(false);
  const [studentHistorySaving, setStudentHistorySaving] = useState(false);
  const [studentDetailError, setStudentDetailError] = useState('');
  const [lessonDate, setLessonDate] = useState(todayInAstana);
  const [lessonTime, setLessonTime] = useState('08:00');
  const [homeworkGrade, setHomeworkGrade] = useState('');
  const [lessonTopic, setLessonTopic] = useState('');
  const [nextHomework, setNextHomework] = useState('');
  const [testGrade, setTestGrade] = useState('');

  const loadPortal = async () => {
    try {
      const response = await fetch('/api/auth/portal', { credentials: 'same-origin' });
      const result = await readApiResponse(response);
      if (response.status === 401) {
        if (embedded) { embedded.onUnauthorized(); return; }
        try { sessionStorage.setItem('study_task_login_notice', 'Сеанс завершился. Войдите в аккаунт, чтобы продолжить.'); } catch (reason) { console.error('[StudyTask] Could not save login notice:', reason); }
        window.location.replace(loginPath(expectedRole === 'teacher' ? 'teacher' : 'student')); return;
      }
      if (!response.ok) throw new Error(result.error || 'Не удалось загрузить личный кабинет.');
      if (result.account?.role !== expectedRole) { if (embedded) { embedded.onUnauthorized(); return; } window.location.replace(result.account?.role === 'teacher' ? '/teacher/' : result.account?.role === 'parent' ? '/parent' : '/student'); return; }
      setPortal(result as PortalPayload);
      setError('');
    } catch (reason) {
      getFriendlyError(reason, 'Не удалось загрузить личный кабинет.');
      if (embedded) { embedded.onUnauthorized(); return; }
      try { sessionStorage.setItem('study_task_login_notice', 'Не удалось открыть личный кабинет. Войдите в аккаунт ещё раз. Если ошибка повторится, обратитесь к администратору.'); } catch (storageError) { console.error('[StudyTask] Could not save login notice:', storageError); }
      window.location.replace(loginPath(expectedRole === 'teacher' ? 'teacher' : 'student'));
    }
    finally { setLoading(false); }
  };

  useEffect(() => { void loadPortal(); }, [expectedRole]);
  useEffect(() => { if (expectedRole !== 'student') return; const timer = window.setInterval(() => { void loadPortal(); }, 12000); return () => window.clearInterval(timer); }, [expectedRole]);
  useEffect(() => { const timer = window.setInterval(() => setNowTick(new Date()), 15000); return () => window.clearInterval(timer); }, []);
  useEffect(() => {
    if (!testGenerating) return;
    const durationMs = (150 + testFiles.length * 60) * 1000;
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      const progress = Math.min(99, Math.floor(((Date.now() - startedAt) / durationMs) * 100));
      setGenerationProgress(progress);
    }, 500);
    return () => window.clearInterval(timer);
  }, [testGenerating, testFiles.length]);
  useEffect(() => () => { if (previewImage) URL.revokeObjectURL(previewImage.url); }, [previewImage]);

  const openStudentDetails = async (student: PortalPerson) => {
    setSelectedStudent(student); setStudentHistory([]); setStudentHistoryLoading(true); setStudentDetailError('');
    setLessonDate(todayInAstana()); setLessonTime('08:00');
    try {
      const response = await fetch(`/api/teacher/students/${student.id}/lesson-history`, { credentials: 'same-origin' });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось открыть карточку ученика.');
      setStudentHistory(Array.isArray(result.history) ? result.history : []);
    } catch (reason) { setStudentDetailError(getFriendlyError(reason, 'Не удалось загрузить карточку ученика.')); }
    finally { setStudentHistoryLoading(false); }
  };

  const saveStudentLesson = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedDailyLesson || lessonAttendance === null) return;
    const subjectId = selectedDailyLesson.trial ? selectedDailyLesson.id : (selectedDailyLesson.studentId || selectedDailyLesson.student?.id);
    if (!subjectId) return;
    setStudentHistorySaving(true); setStudentDetailError(''); setError('');
    try {
      const response = await fetch(`/api/teacher/students/${subjectId}/lesson-history`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ date: lessonDate, time: lessonTime, homeworkGrade, topic: lessonTopic, nextHomework, testGrade, attendance: lessonAttendance, attendanceReason: lessonAttendanceReason, lessonId: selectedDailyLesson.id }) });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось сохранить занятие.');
      setSelectedDailyLesson(null); setLessonAttendance(null);
      setHomeworkGrade(''); setLessonTopic(''); setNextHomework(''); setTestGrade(''); setLessonAttendanceReason('');
      await loadPortal();
    } catch (reason) { setStudentDetailError(getFriendlyError(reason, 'Не удалось сохранить занятие.')); }
    finally { setStudentHistorySaving(false); }
  };

  const beginDailyLesson = async (lesson: PortalLesson, attended: boolean) => {
    setSubmittingAttendanceId(lesson.id); setError(''); setStudentDetailError('');
    try {
      setSelectedDailyLesson(lesson); setLessonAttendance(attended); setLessonAttendanceReason(''); setLessonDate(lesson.trial && lesson.scheduledAt ? dateInAstana(lesson.scheduledAt) : todayInAstana()); setLessonTime(`${String(lesson.hour).padStart(2, '0')}:00`);
      setHomeworkGrade(''); setLessonTopic(''); setNextHomework(''); setTestGrade('');
    } catch (reason) { setError(getFriendlyError(reason, 'Не удалось отметить присутствие.')); }
    finally { setSubmittingAttendanceId(''); }
  };

  const openTestGenerator = (lesson: PortalLesson) => {
    setTestKind('lesson_quiz'); setTestOrigin('lesson'); setTestLessonDate(todayInAstana()); setTestDeadlineAt('');
    setTestLesson(lesson); setTestFiles([]); setTestSourceText(''); setTestPromptText(''); setTestGeneratorMode('photo'); setShowSkipReason(false); setSkipReasonDraft(''); setPreviewImage(null); setGeneratedTest(null); setStudentDetailError(''); setGenerationProgress(0); setEditingQuestionIndex(null); setEditingChoice(null); setQuestionToDelete(null);
  };

  const startTabTest = (args: StartTestArgs) => {
    const person = portal?.relatedAccounts.find((item) => item.id === args.student.id);
    const lesson: PortalLesson = args.lesson
      ? { ...(args.lesson as PortalLesson), student: person || (args.lesson.student as PortalPerson | null | undefined) }
      : { id: 'quiz', studentId: args.student.id, day: 0, hour: 0, title: 'Квиз', student: person };
    openTestGenerator(lesson);
    setTestKind(args.kind); setTestOrigin('tab'); setTestLessonDate(args.lessonDate || ''); setTestDeadlineAt(args.deadlineAt || ''); setTestsNotice('');
  };

  const generateLessonTest = async () => {
    if (!testLesson || (testGeneratorMode === 'photo' ? !testFiles.length : testGeneratorMode === 'prompt' ? testPromptText.trim().length < 10 : testSourceText.trim().length < 40)) return;
    const subjectId = testLesson.trial ? testLesson.id : (testLesson.studentId || testLesson.student?.id);
    if (!subjectId) { setStudentDetailError('Не удалось определить ученика для теста.'); return; }
    setTestGenerating(true); setGenerationProgress(0); setStudentDetailError('');
    try {
      const images = testGeneratorMode === 'photo' ? await Promise.all(testFiles.map(imageFileAsBase64)) : [];
      const response = await fetch(`/api/teacher/students/${subjectId}/tests/generate`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ images: testGeneratorMode === 'photo' ? images : [], sourceText: testGeneratorMode === 'text' ? testSourceText.trim() : '', promptText: testGeneratorMode === 'prompt' ? testPromptText.trim() : '', lessonId: testKind === 'quiz' ? undefined : testLesson.id, kind: testKind, lessonDate: testKind === 'quiz' ? undefined : (testLessonDate || undefined) }) });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось сгенерировать тест.');
      setGenerationProgress(100); setGeneratedTest(result.quiz as GeneratedQuiz);
    } catch (reason) { setStudentDetailError(getFriendlyError(reason, 'Не удалось сгенерировать тест.')); }
    finally { setTestGenerating(false); }
  };

  const updateGeneratedQuestion = (questionIndex: number, update: Partial<GeneratedQuestion>) => {
    setGeneratedTest((test) => test ? { ...test, questions: test.questions.map((question, index) => index === questionIndex ? { ...question, ...update } : question) } : test);
  };

  const updateGeneratedChoice = (questionIndex: number, choiceIndex: number, text: string) => {
    setGeneratedTest((test) => test ? { ...test, questions: test.questions.map((question, index) => index === questionIndex ? { ...question, choices: question.choices.map((choice, index) => index === choiceIndex ? text : choice) } : question) } : test);
  };

  const addGeneratedQuestion = () => {
    if (!generatedTest) return;
    setEditingQuestionIndex(generatedTest.questions.length);
    setEditingChoice(null);
    setGeneratedTest({ ...generatedTest, questions: [...generatedTest.questions, { question: '', choices: ['', '', '', ''], correctIndex: 0 }] });
  };

  const confirmDeleteGeneratedQuestion = () => {
    if (questionToDelete === null) return;
    setGeneratedTest((test) => test ? { ...test, questions: test.questions.filter((_, index) => index !== questionToDelete) } : test);
    setQuestionToDelete(null);
    setEditingQuestionIndex(null);
    setEditingChoice(null);
  };

  const generatedTestIsValid = Boolean(generatedTest && generatedTest.questions.length >= 5 && generatedTest.questions.every((question) => question.question.trim() && question.choices.length === 4 && question.choices.every((choice) => choice.trim())));

  const assignGeneratedTest = async (override?: GeneratedQuiz) => {
    const quizToSend = override ?? generatedTest;
    if (!testLesson || !quizToSend) return;
    setTestAssigning(true); setStudentDetailError('');
    try {
      const subjectId = testLesson.trial ? testLesson.id : (testLesson.studentId || testLesson.student?.id);
      const response = await fetch(`/api/teacher/students/${subjectId}/tests`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ quiz: { ...quizToSend, kind: testKind, lessonDate: testKind === 'quiz' ? undefined : (testLessonDate || quizToSend.lessonDate || undefined), deadlineAt: testKind === 'quiz' ? testDeadlineAt : undefined } }) });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось отправить тест ученику.');
      if (testOrigin === 'tab') { setTestLesson(null); setGeneratedTest(null); setTestFiles([]); setTestSourceText(''); setTestPromptText(''); setPreviewImage(null); setTestsNotice(testKind === 'quiz' ? 'Квиз назначен. Ученик получил уведомление в Telegram и получит напоминания о дедлайне.' : 'Проверочный квиз назначен. Он откроется у ученика за 10 минут до конца урока; уведомление в Telegram отправлено.'); setTestsRefresh((n) => n + 1); return; }
      const completedLesson = testLesson; setTestLesson(null); setGeneratedTest(null); setTestFiles([]); setTestSourceText(''); setPreviewImage(null); void completedLesson; await loadPortal();
    } catch (reason) { setStudentDetailError(getFriendlyError(reason, 'Не удалось назначить тест.')); }
    finally { setTestAssigning(false); }
  };

  const assignManualTest = async (title: string, questions: ManualQuestion[]) => {
    if (!testLesson) return;
    const subjectId = testLesson.trial ? testLesson.id : (testLesson.studentId || testLesson.student?.id);
    if (!subjectId) { setStudentDetailError('Не удалось определить ученика для теста.'); return; }
    await assignGeneratedTest({ title, questions, studentId: subjectId, studentName: `${testLesson.student?.firstName ?? ''} ${testLesson.student?.lastName ?? ''}`.trim(), studentClass: testLesson.student?.studentClass || '', trial: Boolean(testLesson.trial), lessonId: testKind === 'quiz' ? '' : testLesson.id, lessonHour: testLesson.hour, durationMinutes: Math.max(3, Math.ceil(questions.length * 0.4)) });
  };

  const skipLessonTest = async () => {
    if (!testLesson || skipReasonDraft.trim().length < 20) return;
    const subjectId = testLesson.trial ? testLesson.id : (testLesson.studentId || testLesson.student?.id);
    if (!subjectId) return;
    setTestAssigning(true); setStudentDetailError('');
    try { const response = await fetch(`/api/teacher/students/${subjectId}/tests/skip`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ lessonId: testLesson.id, reason: skipReasonDraft.trim() }) }); const result = await readApiResponse(response); if (!response.ok) throw new Error(result.error || 'Не удалось сохранить пропуск.'); const completedLesson = testLesson; setTestLesson(null); setTestFiles([]); setTestSourceText(''); setSkipReasonDraft(''); setShowSkipReason(false); void completedLesson; await loadPortal(); }
    catch (reason) { setStudentDetailError(getFriendlyError(reason, 'Не удалось сохранить пропуск.')); } finally { setTestAssigning(false); }
  };

  const closeStudentTest = () => { setStudentTest(null); setStudentTestResult(null); setShowStudentExplanation(false); setStudentTestAnswers([]); };
  const submitStudentTest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!studentTest || studentTestAnswers.length !== studentTest.questions.length || studentTestAnswers.some((answer, index) => answer.length !== (studentTest.questions[index].pick || 1))) return;
    setStudentTestSaving(true); setStudentTestNotice('');
    try {
      const answers = studentTestAnswers.map((answer, index) => ((studentTest.questions[index].pick || 1) > 1 ? answer : answer[0]));
      const response = await fetch(`/api/student/tests/${studentTest.id}/submit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ answers }) });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось отправить ответы.');
      const awarded = Number(result.starsAwarded) || 0;
      setStudentTestNotice(`Тест завершён: ${result.score} из ${result.total}.${awarded ? ` Ты получил ${awarded} ⭐` : ''}`);
      setStudentTestResult({ title: studentTest.title, score: Number(result.score) || 0, total: Number(result.total) || studentTest.questions.length, awarded, review: Array.isArray(result.review) ? result.review : [], answers: Array.isArray(result.answers) ? result.answers : [] });
      setStudentTestAnswers([]);
      if (awarded) {
        // Сначала запускаем полёт звезды (счётчик пока показывает старое число), затем подтягиваем новый баланс.
        setStarFlight({ key: Date.now(), amount: awarded });
        setPortal((current) => current ? { ...current, progress: { ...(current.progress || {}), stars: Number(result.stars) || ((current.progress?.stars ?? 0) + awarded), earnedStars: ((current.progress as { earnedStars?: number } | null)?.earnedStars ?? current.progress?.stars ?? 0) + awarded } } : current);
      }
      await loadPortal();
    } catch (reason) { setStudentTestNotice(getFriendlyError(reason, 'Не удалось отправить ответы.')); }
    finally { setStudentTestSaving(false); }
  };

  const markRead = async (message: PortalMessage) => {
    setSavingMessageId(message.id);
    try {
      const response = await fetch(`/api/auth/messages/${message.id}/read`, { method: 'POST', credentials: 'same-origin' });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось отметить сообщение прочитанным.');
      setPortal((current) => current ? { ...current, messages: current.messages.map((entry) => entry.id === message.id ? { ...entry, read: true } : entry) } : current);
    } catch (reason) { setError(getFriendlyError(reason, 'Не удалось обновить сообщение.')); }
    finally { setSavingMessageId(''); }
  };

  const submitHomeworkFile = async () => {
    if (!selectedHomework || !homeworkFile) return;
    if (homeworkFile.size > 5 * 1024 * 1024 || !['application/pdf', 'image/jpeg', 'image/png', 'image/webp'].includes(homeworkFile.type)) { setHomeworkNotice('Выберите PDF или изображение размером до 5 МБ.'); return; }
    setHomeworkSaving(true); setHomeworkNotice('');
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onerror = () => reject(new Error('Не удалось прочитать файл.')); reader.onload = () => resolve(String(reader.result)); reader.readAsDataURL(homeworkFile); });
      const response = await fetch(`/api/student/homework/${selectedHomework.id}/attachment`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ filename: homeworkFile.name, mimeType: homeworkFile.type, data: dataUrl.split(',')[1] }) });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось прикрепить файл.');
      await loadPortal(); setHomeworkNotice(`Файл «${homeworkFile.name}» прикреплён.`); setHomeworkFile(null);
      setSelectedHomework((current) => current ? { ...current, attachment: { filename: homeworkFile.name, mimeType: homeworkFile.type, updatedAt: new Date().toISOString() } } : current);
    } catch (reason) { setHomeworkNotice(getFriendlyError(reason, 'Не удалось прикрепить файл.')); }
    finally { setHomeworkSaving(false); }
  };


  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
    if (embedded) { embedded.onLogout(); return; }
    window.location.assign(loginPath(expectedRole === 'teacher' ? 'teacher' : 'student'));
  };

  const isStudentRole = () => expectedRole === 'student';
  const changePortalTheme = (dark: boolean) => {
    setPortalDarkTheme(dark);
    try { localStorage.setItem(`study_portal_theme_${expectedRole}`, dark ? 'dark' : 'light'); } catch { /* Theme still applies for this session. */ }
  };
  const account = portal?.account;
  const roleLabel = isStudentRole() ? 'Личный кабинет ученика' : expectedRole === 'parent' ? 'Личный кабинет родителя' : 'Кабинет преподавателя';
  const studentLevel = portal?.progress?.level ?? 1;
  const studentXp = portal?.progress?.xp ?? 0;
  const studentTestDeadlinePassed = Boolean(studentTest && (studentTest.status === 'expired' || (studentTest.deadlineAt && nowTick.getTime() >= Date.parse(studentTest.deadlineAt))));
  const levelXpRequired = studentLevel * 100;
  const levelProgress = Math.min(100, Math.max(0, (studentXp / levelXpRequired) * 100));
  /* Личный кабинет не рисуем, пока сервер не подтвердил вход (без «мигания» оболочки). */
  if (!embedded && !portal) return <div className="min-h-screen bg-white" aria-busy="true" />;

  return (
    <div className={`portal-dashboard min-h-screen bg-primary-light text-foreground ${portalDarkTheme ? 'portal-theme-dark' : ''}`}>
      {isStudentRole() ? (
        <>
        <StudentDashboard
          portal={portal}
          now={nowTick}
          loading={loading}
          error={error}
          activeTab={studentTab}
          onChangeTab={setStudentTab}
          messagesOpen={messagesOpen}
          darkTheme={portalDarkTheme}
          onThemeChange={changePortalTheme}
          onToggleMessages={() => { const open = !messagesOpen; setMessagesOpen(open); if (open) void loadPortal(); }}
          onCloseMessages={() => setMessagesOpen(false)}
          onLogout={() => { void logout(); }}
          savingMessageId={savingMessageId}
          onMarkRead={markRead}
          testNotice={studentTestNotice}
          onShowExplanation={(test) => setExplainTest(test as PortalTest)} onStartTest={(test) => { setStudentTest(test); setStudentTestAnswers(test.questions.map(() => [])); setStudentTestNotice(''); }}
          onOpenHomework={(item) => { setSelectedHomework(item); setHomeworkFile(null); setHomeworkNotice(''); }}
          starsHidden={starFlight ? starFlight.amount : 0}
        />
        {starFlight && <StarFlight amount={starFlight.amount} onLanded={() => setStarFlight(null)} />}
        </>
      ) : (
        <>
      <header className="flex flex-wrap items-center justify-between gap-y-3 border-b border-border bg-white px-5 py-4 shadow-sm sm:px-8"><HoldLogo noNav={!!embedded} onHold={embedded?.onLogoHold ?? (adminSession ? () => { window.location.assign('/admin'); } : undefined)}><img src="/static/ST.webp" alt="StudyTask" className="h-10 w-10 rounded-lg object-contain" draggable={false} /><span><strong className="block font-display text-lg">StudyTask</strong><span className="text-xs text-muted">{roleLabel}</span></span></HoldLogo><div className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-3">{isStudentRole() && <div className="flex items-center gap-4 rounded-2xl bg-primary-light px-3 py-2 sm:px-5"><div className="flex items-center gap-2 text-amber-500"><Star className="h-9 w-9 fill-current sm:h-11 sm:w-11" /><span className="text-3xl font-extrabold leading-none text-amber-600 sm:text-4xl">{portal?.progress?.stars ?? 0}</span></div><div className="min-w-28 sm:min-w-44"><div className="mb-1 flex items-center justify-between gap-2 text-xs font-extrabold"><span>Уровень {studentLevel}</span><span className="text-muted">{studentXp}/{levelXpRequired} XP</span></div><div role="progressbar" aria-label={`Опыт до уровня ${studentLevel + 1}`} aria-valuemin={0} aria-valuemax={levelXpRequired} aria-valuenow={studentXp} className="h-3 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-[width]" style={{ width: `${levelProgress}%` }} /></div></div></div>}<div className="relative"><button type="button" onClick={() => { const open = !messagesOpen; setMessagesOpen(open); if (open) void loadPortal(); }} aria-label="Открыть сообщения" aria-expanded={messagesOpen} className="relative grid h-10 w-10 place-items-center rounded-xl border border-border bg-white text-primary transition hover:bg-primary-light"><MessageCircle className="h-5 w-5" />{portal?.messages.some((message) => !message.read) && <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-rose-500" />}</button>{messagesOpen && <div role="dialog" aria-label="Сообщения" className="absolute right-0 top-full z-50 mt-3 w-[min(92vw,420px)] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl"><div className="flex items-center justify-between border-b border-border px-4 py-3"><div><strong className="font-display">Сообщения</strong><p className="text-xs text-muted">{portal?.messages.filter((message) => !message.read).length || 0} непрочитанных</p></div><button type="button" onClick={() => setMessagesOpen(false)} aria-label="Закрыть сообщения" className="rounded-lg p-1.5 text-muted hover:bg-primary-light"><X className="h-4 w-4" /></button></div><div className="max-h-[min(65vh,520px)] space-y-2 overflow-y-auto p-3">{portal?.messages.length ? portal.messages.map((message) => <article key={message.id} className={`rounded-xl border p-3 ${message.read ? 'border-border bg-white' : 'border-blue-200 bg-blue-50/70'}`}><p className="text-xs text-muted">{message.sender} · {new Date(message.at).toLocaleString('ru-KZ', { timeZone: 'Asia/Qyzylorda' })}</p><p className="mt-2 whitespace-pre-wrap text-sm">{message.body}</p>{!message.read && <button type="button" disabled={savingMessageId === message.id} onClick={() => void markRead(message)} className="mt-2 rounded-lg border border-blue-200 px-2.5 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100 disabled:opacity-50">Отметить прочитанным</button>}</article>) : <p className="py-8 text-center text-sm text-muted">Сообщений пока нет.</p>}</div></div>}</div>{expectedRole === 'teacher' && (embedded || adminSession) && <button type="button" onClick={() => { if (embedded) embedded.onLogoHold(); else window.location.assign('/admin'); }} title="Вернуться в админ-панель (то же, что удержание логотипа)" className="inline-flex h-10 items-center gap-2 rounded-xl border border-primary/30 bg-primary-light px-3 text-sm font-bold text-primary hover:bg-primary hover:text-white"><ArrowLeft className="h-4 w-4" />В админку</button>}<PortalSettings dark={portalDarkTheme} onThemeChange={changePortalTheme} /><button type="button" onClick={() => window.location.reload()} aria-label="Обновить страницу" title="Обновить страницу" className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-white text-primary hover:bg-primary-light"><RotateCw className="h-4 w-4" /></button><button type="button" onClick={logout} className="rounded-xl border border-border px-4 py-2 text-sm font-bold hover:bg-primary-light">Выйти</button></div></header>
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-8"><div><p className="text-sm font-bold text-primary">Здравствуйте</p><h1 className="mt-1 font-display text-3xl font-extrabold">{account ? `${account.firstName} ${account.lastName}` : roleLabel}</h1>{isStudentRole() && <p className="mt-1 text-muted">{account?.studentClass || ''}</p>}</div>
        {expectedRole === 'parent' && <nav aria-label="Разделы кабинета родителя" className="flex flex-wrap gap-2"><button type="button" onClick={() => setParentTab('children')} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${parentTab === 'children' ? 'bg-primary text-white shadow-sm' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><Users className="mr-2 inline h-4 w-4" />Дети <span className="ml-1 opacity-75">{portal?.relatedAccounts.length || 0}</span></button><button type="button" onClick={() => setParentTab('schedule')} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${parentTab === 'schedule' ? 'bg-primary text-white shadow-sm' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><CalendarDays className="mr-2 inline h-4 w-4" />Расписание <span className="ml-1 opacity-75">{portal?.lessons.length || 0}</span></button></nav>}
        {expectedRole === 'teacher' && <nav aria-label="Разделы кабинета преподавателя" className="flex flex-wrap gap-2"><button type="button" onClick={() => setTeacherTab('lessons')} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${teacherTab === 'lessons' ? 'bg-primary text-white shadow-sm' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><CalendarDays className="mr-2 inline h-4 w-4" />Занятия</button><button type="button" onClick={() => setTeacherTab('students')} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${teacherTab === 'students' ? 'bg-primary text-white shadow-sm' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><Users className="mr-2 inline h-4 w-4" />Мои ученики <span className="ml-1 opacity-75">{portal?.relatedAccounts.length || 0}</span></button><button type="button" onClick={() => setTeacherTab('tests')} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${teacherTab === 'tests' ? 'bg-primary text-white shadow-sm' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><FileQuestion className="mr-2 inline h-4 w-4" />Тесты</button>
<button type="button" onClick={() => setTeacherTab('schedule')} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${teacherTab === 'schedule' ? 'bg-primary text-white shadow-sm' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><CalendarDays className="mr-2 inline h-4 w-4" />Расписание <span className="ml-1 opacity-75">{portal?.lessons.length || 0}</span></button><button type="button" onClick={() => setTeacherTab('board')} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${teacherTab === 'board' ? 'bg-primary text-white shadow-sm' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><PenTool className="mr-2 inline h-4 w-4" />Study Task board</button><button type="button" onClick={() => setTeacherTab('reports')} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${teacherTab === 'reports' ? 'bg-primary text-white shadow-sm' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><ClipboardList className="mr-2 inline h-4 w-4" />Отчеты{reportsCount > 0 && <span className={`ml-2 rounded-full px-2 py-0.5 text-xs ${teacherTab === 'reports' ? 'bg-white/25' : 'bg-rose-600 text-white'}`}>{reportsCount}</span>}</button><button type="button" onClick={() => setTeacherTab('reward')} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${teacherTab === 'reward' ? 'bg-primary text-white shadow-sm' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><Banknote className="mr-2 inline h-4 w-4" />Вознаграждение</button></nav>}
        {isStudentRole() && <nav aria-label="Разделы кабинета ученика" className="flex flex-wrap gap-2">{([{ id: 'lessons', label: 'Занятия', icon: CalendarDays }, { id: 'schedule', label: 'Расписание', icon: CalendarDays }, { id: 'tests', label: 'Тесты', icon: FileQuestion }, { id: 'homework', label: 'Домашние задания', icon: Paperclip }] as const).map((tab) => <button key={tab.id} type="button" onClick={() => setStudentTab(tab.id)} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${studentTab === tab.id ? 'bg-primary text-white shadow-sm' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><tab.icon className="mr-2 inline h-4 w-4" />{tab.label}</button>)}</nav>}
        {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
        {loading ? <div className="rounded-2xl bg-white p-12 text-center text-muted shadow-sm">Загружаем личный кабинет…</div> : portal && <>
                    {isStudentRole() && <section className="rounded-2xl border border-border bg-white p-5 shadow-sm"><h2 className="font-display text-lg font-extrabold">Преподаватель</h2><p className="mt-2 text-sm text-muted">{account?.teacher ? `${account.teacher.firstName} ${account.teacher.lastName}` : 'Преподаватель пока не назначен.'}</p></section>}
          {isStudentRole() && studentTab === 'lessons' && (() => { const clock = astanaClock(nowTick); const lessons = [...portal.lessons].sort((a, b) => { const da = (a.day - clock.weekday + 7) % 7 + (a.day === clock.weekday && a.hour < clock.hour ? 7 : 0); const db = (b.day - clock.weekday + 7) % 7 + (b.day === clock.weekday && b.hour < clock.hour ? 7 : 0); return da - db || a.hour - b.hour; }); return <section className="rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="mb-4 flex items-center justify-between"><div><h2 className="font-display text-lg font-extrabold">Предстоящие занятия</h2><p className="text-sm text-muted">Ближайшее занятие отображается первым.</p></div><span className="rounded-full bg-primary-light px-3 py-1 text-sm font-bold text-primary">{lessons.length}</span></div>{lessons.length ? <div className="space-y-3">{lessons.map((lesson) => { const active = lesson.day === clock.weekday && lesson.hour === clock.hour; const absent = lesson.attendance === false; return <article key={lesson.id} className={`relative overflow-hidden rounded-xl border p-4 ${absent ? 'border-orange-300 bg-orange-50' : active ? 'animate-pulse border-blue-500 bg-blue-50 shadow-lg ring-2 ring-blue-300' : 'border-border'}`}><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-bold">{PORTAL_DAYS[lesson.day]} · {String(lesson.hour).padStart(2, '0')}:00–{String(lesson.hour + 1).padStart(2, '0')}:00</p><p className="mt-1 text-sm text-muted">{lesson.title}</p>{lesson.lessonDescription && <p className="mt-2 whitespace-pre-wrap text-sm text-muted">{lesson.lessonDescription}</p>}{absent && <span className="mt-2 inline-flex rounded-full bg-orange-100 px-2.5 py-1 text-xs font-bold text-orange-800">Вы отсутствовали</span>}</div></div></article>; })}</div> : <p className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted">Предстоящие занятия пока не назначены.</p>}</section>; })()}
          {isStudentRole() && studentTab === 'schedule' && (() => { const clock = astanaClock(nowTick); return <section className="rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-display text-lg font-extrabold">Расписание недели</h2><p className="text-sm text-muted">Понедельник–воскресенье · занятия с 08:00 до 22:00.</p></div><span className="rounded-full bg-primary-light px-3 py-1 text-sm font-bold text-primary">{portal.lessons.length} занятий в неделю</span></div>{portal.lessons.length ? <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[900px] border-collapse text-xs"><thead className="bg-primary-light text-[11px] uppercase tracking-wide text-muted"><tr><th className="sticky left-0 z-10 min-w-16 bg-primary-light px-3 py-3">Время</th>{PORTAL_DAYS.map((day, dayIndex) => <th key={day} className={`border-l border-border px-3 py-3 ${dayIndex === clock.weekday ? 'bg-blue-100 text-primary' : ''}`}>{day}</th>)}</tr></thead><tbody>{Array.from({ length: 14 }, (_, row) => row + 8).map((hour) => <tr key={hour} className="border-t border-border"><th className="sticky left-0 bg-primary-light px-3 py-3 font-bold text-muted">{String(hour).padStart(2, '0')}:00</th>{PORTAL_DAYS.map((day, dayIndex) => { const lessons = portal.lessons.filter((lesson) => lesson.day === dayIndex && lesson.hour === hour); const active = dayIndex === clock.weekday && hour === clock.hour; return <td key={day} className={`min-w-36 border-l border-border p-1.5 align-top ${dayIndex === clock.weekday ? 'bg-blue-50/50' : ''}`}>{lessons.length ? <div className="space-y-1.5">{lessons.map((lesson) => <article key={lesson.id} className={`rounded-lg border p-2 ${lesson.attendance === false ? 'border-orange-200 bg-orange-50' : active ? 'animate-pulse border-blue-300 bg-blue-100' : 'border-blue-100 bg-blue-50'}`}><strong className="block leading-tight">{lesson.title}</strong>{lesson.lessonDescription && <span className="mt-1 block line-clamp-2 text-[10px] text-muted">{lesson.lessonDescription}</span>}{lesson.attendance === false && <span className="mt-1 block text-[10px] font-bold text-orange-800">Отсутствовал</span>}</article>)}</div> : <span className="text-muted/40">—</span>}</td>; })}</tr>)}</tbody></table></div> : <p className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted">Расписание пока не заполнено.</p>}</section>; })()}
                    {isStudentRole() && studentTab === 'homework' && <section className="rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="mb-4"><h2 className="font-display text-lg font-extrabold">Домашние задания</h2><p className="text-sm text-muted">Откройте задание, чтобы прочитать подробности и прикрепить файл.</p></div>{portal.studentHomework?.length ? <div className="space-y-3">{portal.studentHomework.map((homework) => <button key={homework.id} type="button" onClick={() => { setSelectedHomework(homework); setHomeworkFile(null); setHomeworkNotice(''); }} className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4 text-left hover:border-primary hover:bg-primary-light"><span><strong className="block">{homework.topic || 'Домашнее задание'}</strong><span className="text-sm text-muted">Занятие {homework.date} · {homework.time}</span></span><span className="text-sm font-bold text-primary">{homework.attachment ? 'Файл прикреплён · открыть →' : 'Открыть задание →'}</span></button>)}</div> : <p className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted">Назначенных домашних заданий пока нет.</p>}</section>}
          {isStudentRole() && studentTab === 'tests' && <section className="rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="mb-4 flex items-center justify-between gap-3"><div><h2 className="font-display text-lg font-extrabold">Тесты</h2><p className="text-sm text-muted">Тесты по материалам занятий · на прохождение около 3–5 минут.</p></div><span className="rounded-full bg-primary-light px-3 py-1 text-sm font-bold text-primary">{portal.studentTests?.filter((test) => test.status === 'assigned').length || 0} новых</span></div>{studentTestNotice && <p role="status" className="mb-3 rounded-xl bg-primary-light p-3 text-sm font-semibold text-primary">{studentTestNotice}</p>}{portal.studentTests?.length ? <div className="space-y-2">{[...portal.studentTests].sort((a, b) => (a.status === b.status ? new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime() : a.status === 'assigned' ? -1 : 1)).map((test) => <article key={test.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4"><div><strong>{test.title}</strong><p className="text-sm text-muted">{test.studentClass} · {test.questions.length} вопросов · около {test.durationMinutes} минут</p>{test.status === 'assigned' && <p className="mt-1 text-xs font-bold text-primary">Начало выполнения: {String(test.lessonHour ?? 13).padStart(2, '0')}:50</p>}{test.status === 'completed' && <p className="mt-1 text-sm font-bold text-emerald-700">Результат: {test.score ?? 0} из {test.questions.length}</p>}</div>{test.status === 'completed' && <button type="button" onClick={() => setExplainTest(test)} className="rounded-xl border border-primary px-4 py-2.5 text-sm font-bold text-primary hover:bg-primary-light">Показать объяснение</button>}{test.status === 'assigned' && <button type="button" onClick={() => { setStudentTest(test); setStudentTestAnswers(test.questions.map(() => [])); setStudentTestNotice(''); }} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark">Пройти тест</button>}</article>)}</div> : !studentTestNotice && <p className="text-sm text-muted">Назначенных тестов пока нет.</p>}</section>}
          {expectedRole === 'parent' && parentTab === 'children' && <ParentChildrenView children={portal.relatedAccounts} />}{expectedRole === 'teacher' && teacherTab === 'lessons' && (() => { const clock = astanaClock(nowTick); const dateKey = todayInAstana(); const todayLessons = portal.lessons.filter((lesson) => lesson.trial || lesson.makeup ? (lesson.scheduledAt ? dateInAstana(lesson.scheduledAt) === dateKey : lesson.day === clock.weekday) : lesson.day === clock.weekday).filter((lesson) => !lesson.student?.vacation && (lesson.trial || (lesson.hour >= clock.hour && lesson.hour <= 21)) && !portal.recordedLessonIds?.includes(lesson.id)).sort((a, b) => Number(Boolean(b.trial && b.attendanceOpen) || b.hour === clock.hour) - Number(Boolean(a.trial && a.attendanceOpen) || a.hour === clock.hour) || a.hour - b.hour); return <section className="rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="mb-4 flex items-center justify-between"><div><h2 className="font-display text-lg font-extrabold">Занятия сегодня</h2><p className="text-sm text-muted">Пробные занятия можно отметить после их начала; обычные — во время урока.</p></div><span className="rounded-full bg-primary-light px-3 py-1 text-sm font-bold text-primary">{todayLessons.length} уроков</span></div>{todayLessons.length ? <div className="space-y-3">{todayLessons.map((lesson) => { const active = lesson.trial ? Boolean(lesson.attendanceOpen) : lesson.hour === clock.hour; const canMark = active; const started = active || lesson.hour <= clock.hour; const lessonLink = lesson.studentId ? <a href={started ? `/lesson/${lesson.studentId}` : `/lesson/${lesson.studentId}?prep=1`} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-white shadow ${started ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-primary hover:bg-primary-dark'}`}>{started ? <Video className="h-3.5 w-3.5" /> : <PenTool className="h-3.5 w-3.5" />}{started ? 'Начать занятие' : 'Подготовиться к занятию'}</a> : null; return <article key={lesson.id} className={`relative rounded-xl border p-4 ${active ? 'animate-pulse border-blue-500 bg-blue-50 shadow-lg ring-2 ring-blue-300' : lesson.trial ? 'border-amber-200 bg-amber-50/60' : lesson.makeup ? 'border-violet-200 bg-violet-50/60' : 'border-border'}`}><div className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-4"><strong className="text-lg text-primary">{String(lesson.hour).padStart(2, '0')}:00–{String(lesson.hour + 1).padStart(2, '0')}:00</strong><div><p className="font-bold">{lesson.student ? `${lesson.student.firstName} ${lesson.student.lastName}` : lesson.title}</p><p className="text-sm text-muted">{lesson.student?.studentClass || 'Класс не указан'}{lesson.trial && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">Пробный</span>}{lesson.makeup && <span className="ml-2 rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-800">Отработка</span>}</p></div></div><div className="flex flex-wrap items-center gap-2">{lessonLink}{canMark && <div className="flex gap-2"><button type="button" onClick={() => openTestGenerator(lesson)} aria-label="Сгенерировать тест" className="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-3 text-sm font-bold text-white hover:bg-primary-dark"><FileQuestion className="h-5 w-5" /><span className="hidden sm:inline">Сгенерировать тест</span></button></div>}{active && !canMark && <span className="text-xs font-semibold text-blue-700">Урок сейчас</span>}</div></div></article>; })}</div> : <p className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted">На сегодня занятий нет.</p>}</section>; })()}
          {expectedRole === 'teacher' && teacherTab === 'students' && <section className="rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="mb-4 flex items-center justify-between gap-3"><div><h2 className="font-display text-lg font-extrabold">Мои ученики</h2><p className="text-sm text-muted">Ученики, закреплённые за вами в системе.</p></div><span className="rounded-full bg-primary-light px-3 py-1 text-sm font-bold text-primary">{portal.relatedAccounts.length}</span></div>{portal.relatedAccounts.length ? <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{portal.relatedAccounts.map((person) => <button key={person.id} type="button" onClick={() => void openStudentDetails(person)} className="rounded-xl border border-border bg-primary-light p-4 text-left transition hover:border-primary hover:shadow-md"><span className="flex items-start gap-3"><span className="rounded-xl bg-white p-2 text-primary"><GraduationCap className="h-5 w-5" /></span><span><strong className="block">{person.firstName} {person.lastName}</strong><span className="block text-sm text-muted">{person.studentClass || 'Класс не указан'}</span><span className="mt-2 block text-xs text-muted">Занятий в расписании: {portal.lessons.filter((lesson) => lesson.studentId === person.id && !lesson.trial).length}</span><span className="mt-3 block text-xs font-bold text-primary">Открыть карточку ученика →</span></span></span></button>)}</div> : <p className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted">Пока нет закреплённых учеников.</p>}</section>}
          {expectedRole === 'parent' && parentTab === 'schedule' && <section className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5"><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><div className="flex items-center gap-2"><CalendarDays className="h-5 w-5 text-primary" /><div><h2 className="font-display text-lg font-extrabold">Расписание недели</h2><p className="text-xs text-muted sm:text-sm">Занятия детей · 08:00–22:00</p></div></div><span className="rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary">{portal.lessons.length} занятий</span></div>{portal.lessons.length ? <>
            <div className="mb-5 overflow-hidden rounded-xl border border-border"><table className="w-full table-fixed text-left text-xs"><thead className="bg-primary-light text-[10px] uppercase tracking-wide text-muted"><tr><th className="w-[16%] px-2 py-2 sm:w-[18%] sm:px-3">День</th><th className="w-[27%] px-2 py-2 sm:w-[25%] sm:px-3">Время</th><th className="w-[57%] px-2 py-2 sm:px-3">Ученик · урок</th></tr></thead><tbody>{[...portal.lessons].sort((a, b) => a.day - b.day || a.hour - b.hour).map((lesson) => <tr key={lesson.id} className="border-t border-border"><td className="px-2 py-2 font-bold text-primary sm:px-3 sm:py-3">{['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'][lesson.day]}</td><td className="whitespace-nowrap px-2 py-2 sm:px-3 sm:py-3">{String(lesson.hour).padStart(2, '0')}:00–{String(lesson.hour + 1).padStart(2, '0')}:00</td><td className="px-2 py-2 sm:px-3 sm:py-3"><strong className="block break-words">{lesson.student ? `${lesson.student.firstName} ${lesson.student.lastName}` : 'Ученик'}</strong><span className="block break-words text-muted">{lesson.title}</span></td></tr>)}</tbody></table></div>
            <h3 className="mb-2 font-display text-sm font-bold">Недельная сетка</h3>
            <div className="hidden overflow-hidden rounded-xl border border-border md:block"><table className="w-full table-fixed border-collapse text-left text-xs"><thead className="bg-primary-light text-[11px] uppercase tracking-wide text-muted"><tr><th className="w-16 px-2 py-3">Время</th>{PORTAL_DAYS.map((day, dayIndex) => <th key={day} className={`border-l border-border px-1 py-3 text-center ${dayIndex === astanaClock(nowTick).weekday ? 'bg-blue-100 text-primary' : ''}`}>{['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'][dayIndex]}</th>)}</tr></thead><tbody>{Array.from({ length: 14 }, (_, row) => row + 8).map((hour) => <tr key={hour} className="border-t border-border"><th className="bg-primary-light px-1 py-2 text-center text-[10px] font-bold text-muted">{String(hour).padStart(2, '0')}:00</th>{PORTAL_DAYS.map((day, dayIndex) => { const lessons = portal.lessons.filter((lesson) => lesson.day === dayIndex && lesson.hour === hour); return <td key={day} className="border-l border-border p-1 align-top">{lessons.length ? <div className="space-y-1">{lessons.map((lesson) => <article key={lesson.id} className="parent-timetable-lesson rounded-md border border-blue-100 bg-blue-50 px-1.5 py-1.5"><strong className="block break-words text-[10px] leading-tight">{lesson.student?.firstName || lesson.title}</strong><span className="mt-0.5 block break-words text-[9px] leading-tight text-muted">{lesson.title}</span></article>)}</div> : <span className="block text-center text-muted/30">·</span>}</td>; })}</tr>)}</tbody></table></div>
            <div className="overflow-hidden rounded-xl border border-border md:hidden"><table className="w-full table-fixed border-collapse text-left text-xs"><thead className="bg-primary-light text-[10px] uppercase tracking-wide text-muted"><tr><th className="w-[16%] px-2 py-2">День</th><th className="w-[27%] px-2 py-2">Время</th><th className="w-[57%] px-2 py-2">Ученик · урок</th></tr></thead><tbody>{[...portal.lessons].sort((a, b) => a.day - b.day || a.hour - b.hour).map((lesson) => <tr key={lesson.id} className="border-t border-border"><td className="px-2 py-2 font-bold text-primary">{['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'][lesson.day]}</td><td className="px-2 py-2 whitespace-nowrap">{String(lesson.hour).padStart(2, '0')}:00–{String(lesson.hour + 1).padStart(2, '0')}:00</td><td className="px-2 py-2"><strong className="block break-words">{lesson.student ? `${lesson.student.firstName} ${lesson.student.lastName}` : 'Ученик'}</strong><span className="block break-words text-muted">{lesson.title}</span></td></tr>)}</tbody></table></div>
          </> : <p className="rounded-xl border border-dashed border-border py-10 text-center text-sm text-muted">Расписание пока не заполнено.</p>}</section>}
          {expectedRole === 'teacher' && teacherTab === 'board' && <>
            <StudyTaskBoard />
            <a href="/board-lite" target="_blank" rel="noopener" className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white p-4 shadow-sm transition hover:border-primary hover:bg-primary-light">
              <span><strong className="block font-display text-base text-primary">Study Task board Lite</strong><span className="text-xs text-muted">Облегчённая доска без кабинета и общего доступа: плавнее на слабых ноутбуках и при показе экрана</span></span>
              <span className="rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white">Открыть Lite</span>
            </a>
          </>}
          {expectedRole === 'teacher' && teacherTab === 'tests' && <>{testsNotice && <p role="status" className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{testsNotice}</p>}<TeacherTestsTab students={portal.relatedAccounts} lessons={portal.lessons as any} refreshKey={testsRefresh} onStartTest={startTabTest} /></>}
          {expectedRole === 'teacher' && teacherTab === 'reports' && <TeacherReportsTab onCount={setReportsCount} />}{expectedRole === 'teacher' && teacherTab === 'reward' && <TeacherRewardTab />}{expectedRole === 'teacher' && teacherTab === 'schedule' && <section className="rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-display text-lg font-extrabold">Расписание недели</h2><p className="text-sm text-muted">Понедельник–воскресенье · один слот — один час · пробные занятия и отработки отмечены отдельно.</p></div><span className="rounded-full bg-primary-light px-3 py-1 text-sm font-bold text-primary">Всего уроков: {portal.lessons.length}</span></div>{portal.lessons.length ? <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[900px] border-collapse text-left text-xs"><thead className="bg-primary-light text-[11px] uppercase text-muted"><tr><th className="sticky left-0 z-10 min-w-16 bg-primary-light px-3 py-3">Время</th>{PORTAL_DAYS.map((day) => <th key={day} className="border-l border-border px-3 py-3">{day}</th>)}</tr></thead><tbody>{Array.from({ length: 14 }, (_, row) => row + 8).map((hour) => <tr key={hour} className="border-t border-border"><th className="sticky left-0 bg-primary-light px-3 py-3 font-bold text-muted">{String(hour).padStart(2, '0')}:00</th>{PORTAL_DAYS.map((day, dayIndex) => { const lessons = portal.lessons.filter((lesson) => lesson.day === dayIndex && lesson.hour === hour); return <td key={day} className="min-w-36 border-l border-border p-1.5 align-top"><div className="space-y-1.5">{lessons.map((lesson) => <article key={lesson.id} className={`rounded-lg border p-2 ${lesson.student?.vacation ? 'border-slate-300 bg-slate-200 text-slate-500 grayscale' : lesson.trial ? 'border-amber-200 bg-amber-50' : lesson.makeup ? 'border-violet-200 bg-violet-50' : 'border-blue-100 bg-blue-50'}`}><strong className="block leading-tight">{lesson.student ? `${lesson.student.firstName} ${lesson.student.lastName}` : lesson.title}</strong><span className={`mt-1 block text-[10px] ${lesson.student?.vacation ? 'text-slate-500' : lesson.trial ? 'text-amber-800' : lesson.makeup ? 'text-violet-800' : 'text-blue-800'}`}>{lesson.student?.vacation ? 'На каникулах' : lesson.trial ? `Пробный · ${lesson.student?.studentClass || ''}` : lesson.makeup ? `Отработка · ${lesson.date ? `${lesson.date.slice(8, 10)}.${lesson.date.slice(5, 7)}` : ''}` : lesson.title}</span></article>)}{!lessons.length && <span className="text-muted/40">—</span>}</div></td>; })}</tr>)}</tbody></table></div> : <p className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted">Расписание пока не заполнено.</p>}</section>}
        </>}
      </div>
        </>
      )}
      {selectedHomework && <div className="fixed inset-0 z-[142] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"><section role="dialog" aria-modal="true" aria-labelledby="homework-detail-title" className="my-auto w-full max-w-2xl rounded-2xl border border-border bg-white p-5 shadow-2xl sm:p-6"><div className="mb-5 flex items-start justify-between gap-4"><div><p className="text-sm font-bold text-primary">Домашнее задание · {selectedHomework.date} {selectedHomework.time}</p><h2 id="homework-detail-title" className="font-display text-2xl font-extrabold">{selectedHomework.topic || 'Задание от преподавателя'}</h2></div><button type="button" onClick={() => setSelectedHomework(null)} aria-label="Закрыть задание" className="rounded-lg p-2 text-muted hover:bg-primary-light"><X className="h-5 w-5" /></button></div><div className="whitespace-pre-wrap rounded-xl bg-primary-light p-4 text-sm leading-relaxed">{selectedHomework.nextHomework}</div>{selectedHomework.attachment && <a href={`/api/student/homework/${selectedHomework.id}/attachment`} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-800"><Paperclip className="h-4 w-4" />Прикреплён файл: {selectedHomework.attachment.filename}</a>}<label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-300 bg-white p-5 text-center hover:bg-primary-light"><Upload className="mb-2 h-6 w-6 text-primary" /><strong>{homeworkFile?.name || 'Прикрепить выполненное задание'}</strong><span className="mt-1 text-xs text-muted">PDF или изображение · до 5 МБ</span><input type="file" accept="application/pdf,image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => setHomeworkFile(event.target.files?.[0] || null)} /></label>{homeworkNotice && <p role="status" className="mt-3 rounded-xl bg-primary-light p-3 text-sm font-semibold text-primary">{homeworkNotice}</p>}<div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => setSelectedHomework(null)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted">Закрыть</button><button type="button" disabled={!homeworkFile || homeworkSaving} onClick={() => void submitHomeworkFile()} className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50">{homeworkSaving ? 'Прикрепляем…' : selectedHomework.attachment ? 'Заменить файл' : 'Отправить файл'}</button></div></section></div>}
      {explainTest && <TestExplanationModal title={explainTest.title} questions={explainTest.questions} answers={explainTest.answers} onClose={() => setExplainTest(null)} />}
      {studentTest && <div className="fixed inset-0 z-[145] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"><section role="dialog" aria-modal="true" aria-labelledby="student-test-title" className="my-auto w-full max-w-3xl rounded-2xl border border-border bg-white p-5 shadow-2xl sm:p-6"><div className="mb-5 flex items-start justify-between gap-4"><div><p className="text-sm font-bold text-primary">Около {studentTest.durationMinutes} минут · {studentTest.questions.length} вопросов</p><h2 id="student-test-title" className="font-display text-2xl font-extrabold">{studentTest.title}</h2></div><button type="button" onClick={closeStudentTest} aria-label="Закрыть тест" className="rounded-lg p-2 text-muted hover:bg-primary-light"><X className="h-5 w-5" /></button></div>{studentTestDeadlinePassed && <div role="status" className="mb-4 flex items-center gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4 font-bold text-orange-900"><LockKeyhole className="h-5 w-5 shrink-0" /><span>Тест закрылся в {studentTest.deadlineAt ? new Date(studentTest.deadlineAt).toLocaleTimeString('ru-KZ', { timeZone: 'Asia/Almaty', hour: '2-digit', minute: '2-digit' }) : '—'}</span></div>}{studentTestResult ? <div className="space-y-5 py-4 text-center"><p className="text-6xl" aria-hidden>{studentTestResult.score === studentTestResult.total ? '🏆' : studentTestResult.score >= studentTestResult.total / 2 ? '🚀' : '🌱'}</p><h3 className="font-display text-5xl font-extrabold">{studentTestResult.score} <span className="text-muted">из {studentTestResult.total}</span></h3><p className="text-muted">Тест завершён.{studentTestResult.awarded ? ` Ты получил ${studentTestResult.awarded} ⭐` : ''}</p><div className="flex flex-wrap justify-center gap-2"><button type="button" onClick={() => setShowStudentExplanation(true)} className="rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-dark">Показать объяснение</button><button type="button" onClick={closeStudentTest} className="rounded-xl border border-border px-5 py-3 text-sm font-bold text-muted">Закрыть</button></div>{showStudentExplanation && <TestExplanationModal title={studentTestResult.title} questions={studentTestResult.review} answers={studentTestResult.answers} onClose={() => setShowStudentExplanation(false)} />}</div> : <form onSubmit={submitStudentTest} className="space-y-4"><div className="max-h-[60vh] space-y-4 overflow-y-auto pr-1">{studentTest.questions.map((question, index) => <fieldset key={index} className="rounded-xl border border-border p-4"><legend className="px-1 font-bold">{index + 1}. <MathText text={question.question} /></legend><QuestionFigure figure={question.figure} />{(question.pick || 1) > 1 && <p className="mt-1 text-xs font-bold text-primary">Выберите {question.pick} {(question.pick || 0) < 5 ? 'ответа' : 'ответов'}</p>}<div className="mt-2 grid gap-2 sm:grid-cols-2">{question.choices.map((choice, choiceIndex) => <label key={choiceIndex} className={`flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm transition ${(studentTestAnswers[index] || []).includes(choiceIndex) ? 'border-primary bg-primary-light' : 'border-border hover:border-blue-300'}`}><input type={(question.pick || 1) > 1 ? 'checkbox' : 'radio'} name={`question-${index}`} disabled={studentTestDeadlinePassed} checked={(studentTestAnswers[index] || []).includes(choiceIndex)} onChange={() => setStudentTestAnswers((answers) => answers.map((answer, answerIndex) => { if (answerIndex !== index) return answer; const need = question.pick || 1; if (need === 1) return [choiceIndex]; if (answer.includes(choiceIndex)) return answer.filter((value) => value !== choiceIndex); return answer.length >= need ? [...answer.slice(1), choiceIndex] : [...answer, choiceIndex]; }))} className="mt-0.5 accent-blue-600" /><span><MathText text={choice} /></span></label>)}</div></fieldset>)}</div><div className="flex justify-end gap-2"><button type="button" onClick={closeStudentTest} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted">Закрыть</button><button type="submit" disabled={studentTestSaving || studentTestDeadlinePassed || studentTestAnswers.some((answer, index) => answer.length !== (studentTest.questions[index].pick || 1))} className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50">{studentTestDeadlinePassed ? 'Тест закрыт' : studentTestSaving ? 'Отправляем…' : 'Завершить тест'}</button></div></form>}</section></div>}
      {testLesson && <div className="fixed inset-0 z-[140] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !testGenerating && !testAssigning) { setTestLesson(null); setPreviewImage(null); setStudentDetailError(''); } }}><section role="dialog" aria-modal="true" aria-labelledby="test-generator-title" className="my-auto w-full max-w-4xl rounded-2xl border border-border bg-white p-5 shadow-2xl sm:p-6"><div className="mb-5 flex items-start justify-between gap-4"><div><p className="text-sm font-bold text-primary">{testOrigin === 'tab' ? (testKind === 'quiz' ? `Квиз · дедлайн ${testDeadlineAt ? new Date(testDeadlineAt).toLocaleString('ru-RU', { timeZone: 'Asia/Almaty', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : '—'}` : `Проверочный квиз · занятие ${testLessonDate ? new Date(`${testLessonDate}T12:00:00+05:00`).toLocaleDateString('ru-RU', { timeZone: 'Asia/Almaty', weekday: 'long', day: 'numeric', month: 'long' }) : ''}, ${String(testLesson.hour).padStart(2, '0')}:00`) : `Материал урока · ${testLesson.trial ? 'пробное занятие' : 'обычный урок'}`}</p><h2 id="test-generator-title" className="font-display text-2xl font-extrabold">{testOrigin === 'tab' ? (testKind === 'quiz' ? 'Создать квиз' : 'Создать проверочный квиз') : 'Создать тест'}</h2><p className="mt-1 text-sm text-muted">{testLesson.student?.firstName} {testLesson.student?.lastName} · {testLesson.student?.studentClass || 'Класс не указан'} · не менее 5 вопросов, около 3–5 минут</p></div><button type="button" onClick={() => { setTestLesson(null); setPreviewImage(null); setStudentDetailError(''); }} disabled={testGenerating || testAssigning} aria-label="Закрыть генератор теста" className="rounded-lg p-2 text-muted hover:bg-primary-light"><X className="h-5 w-5" /></button></div>{studentDetailError && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{studentDetailError}</p>}{!generatedTest ? <div className="space-y-4"><div className="flex gap-2"><button type="button" onClick={() => setTestGeneratorMode('photo')} className={`rounded-xl px-4 py-2 text-sm font-bold ${testGeneratorMode === 'photo' ? 'bg-primary text-white' : 'border border-border text-muted'}`}>По фото</button><button type="button" onClick={() => setTestGeneratorMode('text')} className={`rounded-xl px-4 py-2 text-sm font-bold ${testGeneratorMode === 'text' ? 'bg-primary text-white' : 'border border-border text-muted'}`}>Генерация по тексту занятия</button><button type="button" onClick={() => setTestGeneratorMode('prompt')} className={`rounded-xl px-4 py-2 text-sm font-bold ${testGeneratorMode === 'prompt' ? 'bg-primary text-white' : 'border border-border text-muted'}`}>Генерация по промпту</button><button type="button" onClick={() => setTestGeneratorMode('manual')} className={`rounded-xl px-4 py-2 text-sm font-bold ${testGeneratorMode === 'manual' ? 'bg-primary text-white' : 'border border-border text-muted'}`}>Вручную</button></div>{testGeneratorMode === 'photo' && <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-300 bg-primary-light p-5 text-center transition hover:border-primary"><Upload className="mb-2 h-8 w-8 text-primary" /><strong>Загрузите материал, который проходили на уроке</strong><span className="mt-1 text-sm text-muted">JPG, PNG или WEBP · до 4 изображений · до 2 МБ на файл</span><input type="file" accept="image/png,image/jpeg,image/webp" multiple className="sr-only" onChange={(event) => { const files: File[] = Array.from(event.target.files || []); const total = files.reduce((sum, file) => sum + file.size, 0); if (!files.length) return; if (files.length > 4 || files.some((file) => !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) || files.some((file) => file.size > 2 * 1024 * 1024) || total > 8 * 1024 * 1024) { setStudentDetailError('Выберите до 4 изображений JPG, PNG или WEBP: не более 2 МБ каждое и 8 МБ суммарно.'); return; } setStudentDetailError(''); setTestFiles(files); }} /></label>}{testGeneratorMode === 'text' && <label className="block space-y-2 text-sm font-bold">Вставьте пройденный материал или готовый вариант теста<textarea value={testSourceText} onChange={(event) => setTestSourceText(event.target.value)} maxLength={20000} rows={9} placeholder="Материал урока или вопросы теста в свободном формате…" className="w-full rounded-xl border border-border p-3 font-normal outline-none focus:border-primary" /><span className="text-xs font-normal text-muted">Минимум 40 символов · до 20 000</span></label>}{testGeneratorMode === 'prompt' && <label className="block space-y-2 text-sm font-bold">Опишите, какой тест нужен<textarea value={testPromptText} onChange={(event) => setTestPromptText(event.target.value)} maxLength={3000} rows={7} placeholder="Например: 12 вопросов для 6 класса по сложению и вычитанию обыкновенных дробей с разными знаменателями, 2 задачи с рисунком (круг, разделённый на части)." className="w-full rounded-xl border border-border p-3 font-normal outline-none focus:border-primary" /><span className="text-xs font-normal text-muted">Минимум 10 символов · до 3 000. Дроби отображаются с чертой, рисунки (фигуры, графики, числовые прямые) создаются автоматически.</span></label>}{testGeneratorMode === 'manual' && <ManualQuizBuilder assigning={testAssigning} submitLabel={testOrigin === 'tab' ? 'Назначить ученику' : 'Отправить ученику'} onSubmit={(title, questions) => void assignManualTest(title, questions)} />}{testGeneratorMode === 'photo' && testFiles.length > 0 && <ul className="space-y-1 text-sm text-muted">{testFiles.map((file) => <li key={`${file.name}-${file.size}`} className="flex flex-wrap items-center justify-between gap-2"><span>• {file.name} · {(file.size / 1024).toFixed(0)} КБ</span><button type="button" onClick={() => setPreviewImage({ file, url: URL.createObjectURL(file) })} className="rounded-lg border border-primary px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary-light">Предпросмотр</button></li>)}</ul>}{testGeneratorMode !== 'manual' && <details className="rounded-xl border border-border p-3"><summary className="cursor-pointer text-sm font-bold text-primary">Промпт, по которому создаётся тест</summary><p className="mt-3 whitespace-pre-wrap text-xs leading-relaxed text-muted">Составь 10 неповторяющихся вопросов, если материал позволяет; добавляй больше без верхнего ограничения. Если материала недостаточно для 10 вопросов, создай минимум 5. Для каждого вопроса дай ровно 4 варианта ответа и один правильный. Дроби оформляются с горизонтальной чертой, а если задаче нужен рисунок (фигура, график, числовая прямая), он создаётся автоматически. Не ссылайся на страницы книги. Используй только информацию из материала, не выдумывай содержание. Каждый пример или задача должны решаться одним простым действием; не используй составные выражения и задачи, требующие нескольких шагов (например, сначала сложение, затем умножение). Проверь вычисления и правильность ответов. Тест на русском языке должен занимать 3–5 минут. Верни только JSON без Markdown и пояснений, используя поля title, questions, question, choices и correctIndex.</p></details>}{testGeneratorMode === 'photo' && <p className="text-xs text-muted">Изображения будут отправлены на сервер StudyTask и обработаны NVIDIA API. Ключ хранится только в переменных окружения Render.</p>}{testGenerating && <div className="space-y-2 rounded-xl border border-blue-100 bg-primary-light p-4"><div className="flex items-center justify-between gap-3"><strong className="text-sm text-primary">Создаём тест…</strong><span className="text-sm font-extrabold text-primary">{generationProgress}%</span></div><div role="progressbar" aria-label="Готовность теста" aria-valuemin={0} aria-valuemax={100} aria-valuenow={generationProgress} className="h-3 overflow-hidden rounded-full bg-blue-100"><div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${generationProgress}%` }} /></div><p className="text-xs text-muted">Ориентировочное время: {(2.5 + testFiles.length).toLocaleString('ru-RU')} мин. {generationProgress >= 99 ? 'Осталось совсем чуть-чуть подождать…' : 'Обрабатываем материал и готовим вопросы.'}</p></div>}<div className="flex flex-wrap items-center justify-between gap-3">{testOrigin === 'lesson' ? <button type="button" onClick={() => setShowSkipReason((open) => !open)} className="rounded-xl border border-orange-300 px-4 py-3 text-sm font-bold text-orange-800 hover:bg-orange-50">Пропустить тест</button> : <span />}{testGeneratorMode !== 'manual' && <button type="button" disabled={(testGeneratorMode === 'photo' ? !testFiles.length : testGeneratorMode === 'prompt' ? testPromptText.trim().length < 10 : testSourceText.trim().length < 40) || testGenerating} onClick={() => void generateLessonTest()} className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"><FileQuestion className="h-4 w-4" />{testGenerating ? 'Анализируем материал и создаём тест…' : 'Сгенерировать тест'}</button>}</div>{showSkipReason && <div className="space-y-3 rounded-xl border border-orange-200 bg-orange-50 p-4"><label className="block space-y-2 text-sm font-bold text-orange-950">Подробная причина пропуска<textarea value={skipReasonDraft} onChange={(event) => setSkipReasonDraft(event.target.value)} minLength={20} maxLength={1500} rows={3} required placeholder="Опишите, почему тест не проводится…" className="w-full rounded-lg border border-orange-200 bg-white p-3 font-normal text-slate-900" /></label><button type="button" disabled={skipReasonDraft.trim().length < 20 || testAssigning} onClick={() => void skipLessonTest()} className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50">{testAssigning ? 'Сохраняем…' : 'Подтвердить пропуск'}</button></div>}</div> : <div className="space-y-4"><div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-primary-light p-4"><div><h3 className="font-display text-lg font-extrabold">{generatedTest.title}</h3><p className="text-sm text-muted">{generatedTest.questions.length} вопросов · один правильный ответ · около {Math.max(3, Math.ceil(generatedTest.questions.length * 0.4))} минут</p></div><span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">Проверьте перед отправкой</span></div><div className="max-h-[48vh] space-y-3 overflow-y-auto pr-1">{generatedTest.questions.map((question, index) => <article key={index} className="rounded-xl border border-border p-4"><div className="flex items-start gap-2"><span className="pt-2 text-sm font-extrabold text-primary">{index + 1}.</span><div className="min-w-0 flex-1">{editingQuestionIndex === index ? <><input autoFocus maxLength={700} value={question.question} onChange={(event) => updateGeneratedQuestion(index, { question: event.target.value })} placeholder="Введите вопрос" className="w-full rounded-lg border border-primary bg-white px-3 py-2 font-semibold text-foreground outline-none focus:ring-2 focus:ring-blue-200" /><span className="mt-1 block text-sm font-normal text-muted"><MathText text={question.question} /></span></> : <div className="font-bold">{question.question ? <MathText text={question.question} /> : <span className="text-rose-600">Введите текст вопроса</span>}<QuestionFigure figure={question.figure} /></div>}</div><button type="button" onClick={() => { setEditingQuestionIndex(editingQuestionIndex === index ? null : index); setEditingChoice(null); }} aria-label="Редактировать вопрос" title="Редактировать вопрос" className="rounded-lg p-2 text-primary hover:bg-primary-light">{editingQuestionIndex === index ? <Check className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}</button><button type="button" onClick={() => setQuestionToDelete(index)} aria-label="Удалить вопрос" title="Удалить вопрос" className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button></div><div className="mt-3 grid gap-2 sm:grid-cols-2">{question.choices.map((choice, choiceIndex) => { const isEditing = editingChoice?.questionIndex === index && editingChoice.choiceIndex === choiceIndex; const isCorrect = question.correctIndex === choiceIndex; return <div key={choiceIndex} className={`flex items-center gap-2 rounded-lg border p-2 ${isCorrect ? 'border-emerald-300 bg-emerald-50' : 'border-border bg-primary-light'}`}><button type="button" onClick={() => updateGeneratedQuestion(index, { correctIndex: choiceIndex })} aria-label={`Сделать вариант ${String.fromCharCode(65 + choiceIndex)} правильным`} title="Нажмите, чтобы отметить правильный ответ" className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-extrabold ${isCorrect ? 'bg-emerald-600 text-white' : 'border border-border bg-white text-muted hover:border-emerald-400'}`}>{String.fromCharCode(65 + choiceIndex)}</button>{isEditing ? <input autoFocus maxLength={300} value={choice} onChange={(event) => updateGeneratedChoice(index, choiceIndex, event.target.value)} placeholder={`Вариант ${choiceIndex + 1}`} className="min-w-0 flex-1 rounded-md border border-primary bg-white px-2 py-1.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-blue-200" /> : <button type="button" onClick={() => updateGeneratedQuestion(index, { correctIndex: choiceIndex })} className={`min-w-0 flex-1 break-words text-left text-sm ${isCorrect ? 'font-semibold text-emerald-900' : 'text-muted'}`}>{choice ? <MathText text={choice} /> : <span className="text-rose-600">Введите вариант ответа</span>}{isCorrect && <span className="ml-1 text-xs">· верный</span>}</button>}<button type="button" onClick={() => { setEditingChoice(isEditing ? null : { questionIndex: index, choiceIndex }); setEditingQuestionIndex(null); }} aria-label="Редактировать вариант ответа" title="Редактировать вариант ответа" className="shrink-0 rounded-md p-1.5 text-primary hover:bg-white">{isEditing ? <Check className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}</button></div>; })}</div>{question.explanation && <details className="mt-3 rounded-lg border border-border bg-white p-2 text-sm"><summary className="cursor-pointer text-xs font-bold text-primary">Объяснение для ученика</summary><div className="mt-2 whitespace-pre-line text-muted"><MathText text={question.explanation} /></div></details>}</article>)}</div><div className="flex flex-wrap items-center justify-between gap-3"><button type="button" onClick={addGeneratedQuestion} className="inline-flex items-center gap-2 rounded-xl border border-primary px-4 py-2.5 text-sm font-bold text-primary hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-50"><Plus className="h-4 w-4" />Добавить вопрос</button>{!generatedTestIsValid && <span className="text-xs font-semibold text-amber-700">Для назначения заполните минимум 5 вопросов и все варианты ответов.</span>}</div><div className="flex flex-wrap justify-end gap-2"><button type="button" onClick={() => { setGeneratedTest(null); setStudentDetailError(''); }} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted hover:bg-primary-light">Загрузить другой материал</button><button type="button" disabled={testAssigning || !generatedTestIsValid} onClick={() => void assignGeneratedTest()} className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-50">{testAssigning ? 'Отправляем…' : testOrigin === 'tab' ? 'Назначить тест' : 'Назначить тест и заполнить занятие'}</button></div></div>}{previewImage && <div className="fixed inset-0 z-[155] flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-sm sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPreviewImage(null); }}><section role="dialog" aria-modal="true" aria-label={`Предпросмотр: ${previewImage.file.name}`} className="relative flex h-[92vh] w-full max-w-6xl items-center justify-center rounded-2xl border border-white/20 bg-slate-900 p-4 shadow-2xl"><button type="button" onClick={() => setPreviewImage(null)} aria-label="Закрыть предпросмотр" className="absolute right-3 top-3 z-10 rounded-lg bg-white/10 p-2 text-white hover:bg-white/20"><X className="h-5 w-5" /></button><img src={previewImage.url} alt={`Предпросмотр: ${previewImage.file.name}`} className="max-h-full max-w-full object-contain" /></section></div>}{questionToDelete !== null && <div className="fixed inset-0 z-[160] flex items-center justify-center bg-slate-950/60 p-4" role="presentation"><section role="dialog" aria-modal="true" aria-labelledby="delete-generated-question-title" className="w-full max-w-sm rounded-2xl border border-border bg-white p-5 shadow-2xl"><h3 id="delete-generated-question-title" className="font-display text-lg font-extrabold">Удалить вопрос?</h3><p className="mt-2 text-sm text-muted">Вопрос и все его варианты ответов будут удалены из предпросмотра.</p><div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => setQuestionToDelete(null)} className="rounded-xl border border-border px-4 py-2 text-sm font-bold text-muted">Отмена</button><button type="button" onClick={confirmDeleteGeneratedQuestion} className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white">Удалить</button></div></section></div>}</section></div>}
      
      {selectedStudent && <div className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedStudent(null); }}><section role="dialog" aria-modal="true" aria-labelledby="student-detail-title" className="my-auto w-full max-w-6xl rounded-2xl border border-border bg-white p-4 shadow-2xl sm:p-6"><div className="mb-5 flex items-start justify-between gap-4"><div><p className="text-sm font-bold text-primary">Карточка ученика</p><h2 id="student-detail-title" className="font-display text-2xl font-extrabold">{selectedStudent.firstName} {selectedStudent.lastName}</h2><p className="text-sm text-muted">{selectedStudent.studentClass || 'Класс не указан'} · контактные данные скрыты</p></div><button type="button" onClick={() => setSelectedStudent(null)} aria-label="Закрыть карточку ученика" className="rounded-lg p-2 text-muted hover:bg-primary-light"><X className="h-5 w-5" /></button></div><div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"><article className="rounded-xl bg-primary-light p-3"><p className="text-xs text-muted">Ученик</p><strong>{selectedStudent.firstName} {selectedStudent.lastName}</strong></article><article className="rounded-xl bg-primary-light p-3"><p className="text-xs text-muted">Класс</p><strong>{selectedStudent.studentClass || '—'}</strong></article><article className="rounded-xl bg-primary-light p-3"><p className="text-xs text-muted">Преподаватель</p><strong>{selectedStudent.teacher ? `${selectedStudent.teacher.firstName} ${selectedStudent.teacher.lastName}` : '—'}</strong></article><article className="rounded-xl bg-primary-light p-3"><p className="text-xs text-muted">Родитель</p><strong>{selectedStudent.parent ? `${selectedStudent.parent.firstName} ${selectedStudent.parent.lastName}` : 'Не прикреплён'}</strong></article><article className="rounded-xl bg-primary-light p-3"><p className="text-xs text-muted">Занятий в расписании</p><strong>{portal?.lessons.filter((lesson) => lesson.studentId === selectedStudent.id && !lesson.trial).length || 0}</strong></article></div><section className="mb-5 rounded-xl border border-border p-4"><div className="mb-2 flex items-center justify-between"><h3 className="font-display font-extrabold">Расписание ученика</h3><span className="text-xs text-muted">{portal?.lessons.filter((lesson) => lesson.studentId === selectedStudent.id && !lesson.trial).length || 0} занятий в неделю</span></div>{portal?.lessons.filter((lesson) => lesson.studentId === selectedStudent.id && !lesson.trial).length ? <ul className="grid gap-2 sm:grid-cols-2">{portal.lessons.filter((lesson) => lesson.studentId === selectedStudent.id && !lesson.trial).sort((a, b) => a.day - b.day || a.hour - b.hour).map((lesson) => <li key={lesson.id} className="rounded-lg bg-primary-light px-3 py-2 text-sm"><strong>{PORTAL_DAYS[lesson.day]}</strong> · {String(lesson.hour).padStart(2, '0')}:00–{String(lesson.hour + 1).padStart(2, '0')}:00 <span className="text-muted">· {lesson.title}</span></li>)}</ul> : <p className="text-sm text-muted">Занятия пока не назначены.</p>}</section>{studentDetailError && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{studentDetailError}</p>}<section><div className="mb-3 flex items-center justify-between gap-3"><div><h3 className="font-display text-lg font-extrabold">История занятий</h3><p className="text-sm text-muted">Записи отсортированы от новых к старым.</p></div><span className="rounded-full bg-primary-light px-3 py-1 text-sm font-bold text-primary">{studentHistory.length}</span></div>{studentHistoryLoading ? <p className="py-10 text-center text-sm text-muted">Загружаем историю занятий…</p> : studentHistory.length ? <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[1050px] border-collapse text-left text-xs"><thead className="bg-primary-light text-[11px] uppercase tracking-wide text-muted"><tr><th className="px-3 py-3">Дата занятия</th><th className="px-3 py-3">Время занятия</th><th className="px-3 py-3">Имя Фамилия ученика</th><th className="px-3 py-3">Класс</th><th className="px-3 py-3">Оценка за Д/З</th><th className="px-3 py-3">Тема урока</th><th className="px-3 py-3">Д/З на следующее занятие</th><th className="px-3 py-3">Оценка за тест в конце урока</th><th className="px-3 py-3">Посещение</th><th className="px-3 py-3">Файл</th></tr></thead><tbody>{studentHistory.map((entry) => <tr key={entry.id} className="border-t border-border align-top"><td className="whitespace-nowrap px-3 py-3">{new Date(`${entry.date}T00:00:00`).toLocaleDateString('ru-KZ', { timeZone: 'Asia/Qyzylorda', day: '2-digit', month: '2-digit', year: 'numeric' })}</td><td className="whitespace-nowrap px-3 py-3">{entry.time}</td><td className="px-3 py-3 font-bold">{entry.studentName}</td><td className="whitespace-nowrap px-3 py-3">{entry.studentClass}</td><td className="px-3 py-3">{entry.homeworkGrade || '—'}</td><td className="max-w-56 whitespace-pre-wrap px-3 py-3">{entry.topic || '—'}</td><td className="max-w-72 whitespace-pre-wrap px-3 py-3">{entry.nextHomework || '—'}</td><td className="px-3 py-3">{entry.testGrade || '—'}</td><td className="px-3 py-3">{entry.attendance === undefined ? '—' : entry.attendance ? 'Присутствовал' : `Отсутствовал · ${entry.attendanceReason || 'Причина не указана'}`}</td><td className="px-3 py-3">{entry.attachment && selectedStudent ? <a href={`/api/teacher/students/${selectedStudent.id}/homework/${entry.id}/attachment`} className="font-bold text-primary hover:underline">{entry.attachment.filename}</a> : '—'}</td></tr>)}</tbody></table></div> : <p className="rounded-xl border border-dashed border-border py-10 text-center text-sm text-muted">История занятий пока не заполнена.</p>}</section></section></div>}
    </div>
  );
}

type AccountRole = 'student' | 'parent' | 'teacher';
function StidBadge({ stid, linked, accountId, onChanged }: { stid?: string; linked?: boolean; accountId?: string; onChanged?: () => void }) {
  const [copied, setCopied] = useState(false);
  if (!stid) return <span className="text-muted">—</span>;
  const copy = async () => { try { await navigator.clipboard.writeText(stid); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* ignore */ } };
  const unlink = async () => {
    if (!accountId || !window.confirm('Сбросить привязку Telegram? Пользователь сможет привязать другой аккаунт по тому же коду.')) return;
    await fetch(`/api/admin/accounts/${accountId}/telegram/unlink`, { method: 'POST', credentials: 'same-origin' });
    onChanged?.();
  };
  return <span className="inline-flex flex-wrap items-center gap-1.5"><button type="button" onClick={copy} title="Скопировать STID" className="rounded-lg bg-primary-light px-2 py-1 font-mono text-sm font-bold tracking-wider text-primary hover:bg-blue-100">{copied ? 'Скопировано' : stid}</button>{linked ? <button type="button" onClick={unlink} title="Telegram привязан. Нажмите, чтобы сбросить" className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 hover:bg-rose-50 hover:text-rose-700">TG ✓</button> : <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">TG нет</span>}</span>;
}

type ManagedAccount = {
  id: string; role: AccountRole; phone: string; firstName: string; lastName: string; lessonLink?: string; lessonDescription?: string;
  studentClass?: string; teacherId?: string; teacher?: { id: string; firstName: string; lastName: string } | null;
  parent?: { id: string; firstName: string; lastName: string; phone: string } | null;
  createdAt?: string; withdrawnAt?: string;
  status?: 'active' | 'withdrawn'; vacation?: boolean; vacations?: { from: string; to?: string }[];
  stid?: string; telegramLinked?: boolean; subjects?: SubjectId[];
  children: Array<{ id: string; firstName: string; lastName: string; studentClass?: string }>;
};

type ScheduledLesson = { id: string; kind?: 'block'; studentId?: string; teacherId: string; day: number; hour: number; title: string; lessonLink?: string; lessonDescription?: string };
type WeeklySchedule = { lessons: ScheduledLesson[]; targets: Record<string, number> };
type AdminHistoryEntry = { id: string; at: string; actor: string; action: string; details?: string };
type AdminTestRow = { id:string; date:string; time:string; student:string; studentClass:string; teacher:string; topic:string; grade:string; status:'completed'|'skipped'|'late'|'missing'; comment:string; deadlineAt:string };
type MakeupLesson = { id: string; studentId: string; teacherId: string; day: number; hour: number; date: string; studentName: string; studentClass: string; endsAt: string };
type TrialLesson = { id: string; firstName: string; lastName: string; studentClass: string; parentPhone: string; teacherId: string; teacher: ManagedAccount; day: number; hour: number; lessonLink: string; lessonDescription?: string; createdAt: string; scheduledAt: string; stid?: string; telegramLinked?: boolean; status: 'scheduled' | 'trial' | 'attended' | 'no_show' | 'declined' | 'enrolled'; declineReason?: string; attendanceAt?: string; attendanceMarkedBy?: string; studentId?: string };
const SCHEDULE_DAYS = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
const SCHEDULE_HOURS = Array.from({ length: 14 }, (_, index) => index + 8);

const ROLE_LABELS: Record<AccountRole, string> = { student: 'Ученики', parent: 'Родители', teacher: 'Преподаватели' };

function astanaDateKey(value: string | Date) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Almaty', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(value));
  const get = (type: string) => parts.find((part) => part.type === type)?.value || '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

function astanaWeekBounds(now = new Date()) {
  const today = astanaDateKey(now).split('-').map(Number);
  const date = new Date(Date.UTC(today[0], today[1] - 1, today[2]));
  date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
  const start = date.toISOString().slice(0, 10);
  date.setUTCDate(date.getUTCDate() + 6);
  return { start, end: date.toISOString().slice(0, 10) };
}

function EmptyTrialState({ message }: { message: string }) {
  return <div className="rounded-xl border border-dashed border-border px-4 py-14 text-center"><UserPlus className="mx-auto mb-3 h-8 w-8 text-muted" /><p className="font-bold">{message}</p></div>;
}

export function AdminDashboardPage() {
  const [authorized, setAuthorized] = useState(false);
  const [teacherLink, setTeacherLink] = useState<TeacherLink | null>(null);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [teacherNotice, setTeacherNotice] = useState('');
  useEffect(() => { void fetchTeacherLink().then(setTeacherLink); }, []);
  // Панель преподавателя переживает обновление страницы (F5): помним в sessionStorage, что она была открыта.
  const TEACHER_OPEN_KEY = 'studytask-admin-teacher-open';
  const restoreTeacher = useRef((() => { try { return sessionStorage.getItem(TEACHER_OPEN_KEY) === '1'; } catch { return false; } })());
  useEffect(() => {
    if (restoreTeacher.current) return;
    try { if (teacherOpen) sessionStorage.setItem(TEACHER_OPEN_KEY, '1'); else sessionStorage.removeItem(TEACHER_OPEN_KEY); } catch { /* storage blocked */ }
  }, [teacherOpen]);
  useEffect(() => {
    if (!restoreTeacher.current || !teacherLink) return;
    restoreTeacher.current = false;
    void openTeacherSession().then((ok) => { if (ok) setTeacherOpen(true); else setTeacherNotice('Не удалось вернуться в панель преподавателя. Откройте её зажатием логотипа.'); });
  }, [teacherLink]);
  const unlinkTeacher = (notice = '') => { void unlinkTeacherOnServer(); setTeacherLink(null); setTeacherOpen(false); setTeacherNotice(notice); };
  const openTeacher = async () => { if (await openTeacherSession()) setTeacherOpen(true); else unlinkTeacher('Не удалось открыть панель преподавателя. Привяжите её заново.'); };
  const toggleTeacherPanel = () => {
    if (teacherOpen) { setTeacherOpen(false); return; }
    if (teacherLink) { void openTeacher(); return; }
    setActiveView('settings'); setTeacherNotice('Сначала привяжите панель преподавателя: введите логин и пароль ниже.');
  };
  const [activeRole, setActiveRole] = useState<AccountRole>('student');
  const [activeView, setActiveView] = useState<'dashboard' | 'accounts' | 'withdrawn' | 'crm' | 'settings' | 'schedule' | 'payments' | 'history' | 'trial' | 'tests' | 'leads' | 'cleanup' | 'sales' | 'reports' | 'feedback' | 'products' | 'cancelled'>('dashboard');
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [editingAccountId, setEditingAccountId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ManagedAccount | null>(null);
  const [selectedTeacherSchedule, setSelectedTeacherSchedule] = useState<ManagedAccount | null>(null);
  const [vacationTarget, setVacationTarget] = useState<ManagedAccount | null>(null);
  const [vacationBusy, setVacationBusy] = useState(false);
  const [payrollTeacher, setPayrollTeacher] = useState<ManagedAccount | null>(null);
  const [teacherBlockSlot, setTeacherBlockSlot] = useState<{ day: number; hour: number } | null>(null);
  const [teacherBlockTitle, setTeacherBlockTitle] = useState('');
  const [messageTarget, setMessageTarget] = useState<ManagedAccount | null>(null);
  const [messageBody, setMessageBody] = useState('');
  const [darkTheme, setDarkTheme] = useState(() => {
    try { return localStorage.getItem('study_admin_theme') === 'dark'; } catch { return false; }
  });
  const [accounts, setAccounts] = useState<ManagedAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');
  const [childSearch, setChildSearch] = useState('');
  const [selectedChildren, setSelectedChildren] = useState<string[]>([]);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [studentClass, setStudentClass] = useState('5 класс');
  const [subjects, setSubjects] = useState<SubjectId[]>([...DEFAULT_SUBJECTS]);
  const [lessonLink, setLessonLink] = useState('');
  const [lessonDescription, setLessonDescription] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [studentParentId, setStudentParentId] = useState('');
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const [currentAdminPassword, setCurrentAdminPassword] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [confirmAdminPassword, setConfirmAdminPassword] = useState('');
  const [schedule, setSchedule] = useState<WeeklySchedule>({ lessons: [], targets: {} });
  const [scheduleHistory, setScheduleHistory] = useState<PayHistory[]>([]);
  const [scheduleStudentId, setScheduleStudentId] = useState('');
  const [scheduleSlot, setScheduleSlot] = useState<{ day: number; hour: number } | null>(null);
  const [scheduleTitle, setScheduleTitle] = useState('');
  const [scheduleTargetDraft, setScheduleTargetDraft] = useState('');
  const [draggedLessonId, setDraggedLessonId] = useState<string | null>(null);
  const [historyEntries, setHistoryEntries] = useState<AdminHistoryEntry[]>([]);
  const [adminTestRows, setAdminTestRows] = useState<AdminTestRow[]>([]);
  const [adminTestsLoading, setAdminTestsLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [trialLessons, setTrialLessons] = useState<TrialLesson[]>([]);
  const [cancelledUrgent, setCancelledUrgent] = useState(0); // неуважительные отмены без назначенной отработки: красный счётчик во вкладке
  const [makeupLessons, setMakeupLessons] = useState<MakeupLesson[]>([]);
  const [showTrialModal, setShowTrialModal] = useState(false);
  const [trialFirstName, setTrialFirstName] = useState('');
  const [trialLastName, setTrialLastName] = useState('');
  const [trialClass, setTrialClass] = useState('5 класс');
  const [trialTeacherId, setTrialTeacherId] = useState('');
  const [trialSlot, setTrialSlot] = useState('');
  const [trialParentPhone, setTrialParentPhone] = useState('');
  const [trialLessonLink, setTrialLessonLink] = useState('');
  const [trialLessonDescription, setTrialLessonDescription] = useState('');
  const [editingTrialId, setEditingTrialId] = useState<string | null>(null);
  const [trialSubtab, setTrialSubtab] = useState<'create' | 'no_show' | 'past' | 'declined'>('create');
  const [selectedTrial, setSelectedTrial] = useState<TrialLesson | null>(null);
  const [trialDeclineReason, setTrialDeclineReason] = useState('');
  const [trialOtherReason, setTrialOtherReason] = useState('');
  const [trialConversionInfo, setTrialConversionInfo] = useState('');
  const [showTrialDeclineForm, setShowTrialDeclineForm] = useState(false);
  const [trialSearch, setTrialSearch] = useState('');
  const [trialClassFilters, setTrialClassFilters] = useState<string[]>([]);
  const [confirmMoveTrial, setConfirmMoveTrial] = useState<TrialLesson | null>(null);

  const loadAccounts = async () => {
    const response = await fetch('/api/admin/accounts', { credentials: 'same-origin' });
    const result = await readApiResponse(response);
    if (!response.ok) throw new Error(result.error || 'Не удалось загрузить аккаунты.');
    setAccounts(result as ManagedAccount[]);
  };

  const loadSchedule = async () => {
    const response = await fetch('/api/admin/schedule', { credentials: 'same-origin' });
    const result = await readApiResponse(response);
    if (!response.ok) throw new Error(result.error || 'Не удалось загрузить расписание.');
    setSchedule({ lessons: Array.isArray(result.lessons) ? result.lessons : [], targets: result.targets || {} });
    setScheduleHistory(Array.isArray(result.history) ? result.history : []);
  };

  const loadTrialLessons = async () => {
    const response = await fetch('/api/admin/trial-lessons', { credentials: 'same-origin' });
    const result = await readApiResponse(response);
    if (!response.ok) throw new Error(result.error || 'Не удалось загрузить пробные уроки.');
    setTrialLessons(result as TrialLesson[]);
  };

  const loadAdminTests = async () => {
    setAdminTestsLoading(true);
    try { const response = await fetch('/api/admin/tests', { credentials: 'same-origin' }); const result = await readApiResponse(response); if (!response.ok) throw new Error(result.error || 'Не удалось загрузить журнал тестов.'); setAdminTestRows(result as AdminTestRow[]); }
    catch (reason) { setError(getFriendlyError(reason, 'Не удалось загрузить журнал тестов.')); }
    finally { setAdminTestsLoading(false); }
  };

  const loadHistory = async () => {
    setHistoryLoading(true);
    try {
      const response = await fetch('/api/admin/history', { credentials: 'same-origin' });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось загрузить историю.');
      setHistoryEntries(result as AdminHistoryEntry[]);
    } catch (reason) {
      setError(getFriendlyError(reason, 'Не удалось загрузить историю действий.'));
    } finally { setHistoryLoading(false); }
  };

  useEffect(() => {
    fetch('/api/admin/session', { credentials: 'same-origin' })
      .then(readApiResponse)
      .then(async (result: AdminSession) => {
        if (!result.authenticated) {
          window.location.replace(loginPath('admin'));
          return;
        }
        setAuthorized(true);
        await loadAccounts();
        await loadSchedule();
        await loadTrialLessons();
      })
      .catch((reason) => {
        const message = getFriendlyError(reason, 'Не удалось открыть панель. Войдите в аккаунт администратора ещё раз.');
        try { sessionStorage.setItem('study_task_admin_login_notice', message); } catch (storageError) { console.error('[StudyTask] Could not save login notice:', storageError); }
        window.location.replace(loginPath('admin'));
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!authorized) return;
    const poll = async () => {
      try {
        const response = await fetch('/api/admin/cancelled-lessons', { credentials: 'same-origin' });
        if (response.ok) { const result = await response.json(); setCancelledUrgent(Number(result?.urgent) || 0); }
      } catch { /* счётчик необязателен */ }
    };
    void poll();
    const timer = window.setInterval(poll, 120000);
    return () => window.clearInterval(timer);
  }, [authorized]);

  useEffect(() => {
    if (!selectedTeacherSchedule) return;
    fetch('/api/admin/makeups', { credentials: 'same-origin' }).then((response) => (response.ok ? response.json() : [])).then((list) => setMakeupLessons(Array.isArray(list) ? list : [])).catch(() => setMakeupLessons([]));
  }, [selectedTeacherSchedule]);

  useEffect(() => {
    if (!authorized || activeView !== 'tests') return;
    const timer = window.setInterval(() => { void loadAdminTests(); }, 15000);
    return () => window.clearInterval(timer);
  }, [authorized, activeView]);

  useEffect(() => {
    if (!authorized || activeView !== 'trial') return;
    const refreshAttendance = async () => {
      try {
        const response = await fetch('/api/admin/trial-lessons', { credentials: 'same-origin' });
        const result = await readApiResponse(response);
        if (response.ok) setTrialLessons(result as TrialLesson[]);
      } catch { /* Keep the current list if a background refresh is temporarily unavailable. */ }
    };
    const timer = window.setInterval(() => { void refreshAttendance(); }, 15000);
    return () => window.clearInterval(timer);
  }, [authorized, activeView]);

  useEffect(() => {
    try { localStorage.setItem('study_admin_theme', darkTheme ? 'dark' : 'light'); } catch { /* Theme still applies for this session. */ }
  }, [darkTheme]);

  const roleAccounts = accounts.filter((account) => account.role === activeRole && (activeView === 'withdrawn' ? account.status === 'withdrawn' : activeRole !== 'student' || account.status !== 'withdrawn'));
  const visibleAccounts = roleAccounts.filter((account) => `${account.firstName} ${account.lastName}`.toLowerCase().includes(search.toLowerCase()) && (activeRole !== 'student' || selectedClasses.length === 0 || selectedClasses.includes(account.studentClass || ''))).sort((a, b) => Number(Boolean(a.vacation)) - Number(Boolean(b.vacation))); // ученики на каникулах — внизу списка
  const students = accounts.filter((account) => account.role === 'student' && account.status !== 'withdrawn');
  const teachers = accounts.filter((account) => account.role === 'teacher');
  const parents = accounts.filter((account) => account.role === 'parent');
  const selectedStudent = students.find((student) => student.id === scheduleStudentId) || students[0];
  const selectedTeacher = teachers.find((teacher) => teacher.id === selectedStudent?.teacherId);
  const studentLessons = schedule.lessons.filter((lesson) => lesson.studentId === selectedStudent?.id);
  const teacherScheduleTarget = selectedStudent ? schedule.targets[selectedStudent.id] : undefined;
  const isTrialSlotTaken = (dayIndex: number, hour: number) => schedule.lessons.some((lesson) => lesson.teacherId === trialTeacherId && lesson.day === dayIndex && lesson.hour === hour) || trialLessons.some((lesson) => lesson.id !== editingTrialId && isActiveTrial(lesson) && lesson.teacherId === trialTeacherId && lesson.day === dayIndex && lesson.hour === hour);
  const trialHasEnded = (lesson: TrialLesson) => new Date(lesson.scheduledAt).getTime() + 60 * 60 * 1000 <= Date.now();
  const pastTrials = trialLessons.filter((lesson) => lesson.status === 'attended' || (isActiveTrial(lesson) && trialHasEnded(lesson)));
  const activeTrials = trialLessons.filter((lesson) => isActiveTrial(lesson));
  const upcomingTrials = activeTrials.filter((lesson) => !trialHasEnded(lesson));
  const declinedTrials = trialLessons.filter((lesson) => lesson.status === 'declined');
  const noShowTrials = trialLessons.filter((lesson) => lesson.status === 'no_show');
  const filterTrials = (list: TrialLesson[]) => list.filter((lesson) => `${lesson.firstName} ${lesson.lastName} ${lesson.parentPhone} ${lesson.teacher?.firstName || ''} ${lesson.teacher?.lastName || ''}`.toLowerCase().includes(trialSearch.toLowerCase()) && (!trialClassFilters.length || trialClassFilters.includes(lesson.studentClass)));
  const filteredPastTrials = filterTrials(pastTrials);
  const filteredDeclinedTrials = filterTrials(declinedTrials);
  const filteredNoShowTrials = filterTrials(noShowTrials);
  const dashboardWeek = astanaWeekBounds();
  const isInDashboardWeek = (value?: string) => Boolean(value && astanaDateKey(value) >= dashboardWeek.start && astanaDateKey(value) <= dashboardWeek.end);
  const dashboardTrials = trialLessons.filter((lesson) => isInDashboardWeek(lesson.scheduledAt));
  const dashboardEnrolledTrials = dashboardTrials.filter((lesson) => lesson.status === 'enrolled').length;
  const activeStudents = accounts.filter((account) => account.role === 'student' && account.status !== 'withdrawn');
  const dashboardNewStudents = activeStudents.filter((account) => isInDashboardWeek(account.createdAt)).length;
  const withdrawnStudents = accounts.filter((account) => account.role === 'student' && account.status === 'withdrawn');
  const dashboardWithdrawnThisWeek = withdrawnStudents.filter((account) => isInDashboardWeek(account.withdrawnAt)).length;

  const createTrialLesson = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const [day, hour] = trialSlot.split(':').map(Number);
    setSaving(true); setError(''); setSuccess('');
    try {
      const response = await fetch(editingTrialId ? `/api/admin/trial-lessons/${editingTrialId}` : '/api/admin/trial-lessons', { method: editingTrialId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ firstName: trialFirstName, lastName: trialLastName, studentClass: trialClass, parentPhone: trialParentPhone, teacherId: trialTeacherId, day, hour, lessonLink: trialLessonLink, lessonDescription: trialLessonDescription }) });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось создать пробный урок.');
      await loadTrialLessons();
      await loadAccounts();
      setShowTrialModal(false); setTrialFirstName(''); setTrialLastName(''); setTrialSlot(''); setTrialParentPhone(''); setTrialLessonLink(''); setTrialLessonDescription(''); setEditingTrialId(null);
      setSuccess(editingTrialId ? `Пробный урок перенесён. Аккаунт активен: логин ${result.temporaryLogin || trialParentPhone}, пароль test2026.` : `Пробный урок назначен, аккаунт ученика уже активен. Логин: ${result.temporaryLogin || trialParentPhone}, пароль: test2026.`);
    } catch (reason) { setError(getFriendlyError(reason, 'Не удалось создать пробный урок.')); }
    finally { setSaving(false); }
  };

  const openTrialEditor = (lesson?: TrialLesson) => {
    setEditingTrialId(lesson?.id || null); setTrialFirstName(lesson?.firstName || ''); setTrialLastName(lesson?.lastName || ''); setTrialClass(lesson?.studentClass || '5 класс'); setTrialParentPhone(lesson?.parentPhone || ''); setTrialLessonLink(lesson?.lessonLink || ''); setTrialLessonDescription(lesson?.lessonDescription || ''); setTrialTeacherId(lesson?.teacherId || teachers[0]?.id || ''); setTrialSlot(lesson ? `${lesson.day}:${lesson.hour}` : ''); setError(''); setShowTrialModal(true);
  };

  const deleteTrialLesson = async (lesson: TrialLesson) => {
    if (!window.confirm(`Удалить пробный урок для ${lesson.firstName} ${lesson.lastName}?`)) return;
    try {
      const response = await fetch(`/api/admin/trial-lessons/${lesson.id}`, { method: 'DELETE', credentials: 'same-origin' });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось удалить пробный урок.');
      await loadTrialLessons(); setSuccess('Пробный урок удалён.'); setError('');
    } catch (reason) { setError(getFriendlyError(reason, 'Не удалось удалить пробный урок.')); }
  };

  const moveTrialToPast = async (lesson: TrialLesson) => {
    setError(''); setSuccess('');
    try {
      const response = await fetch(`/api/admin/trial-lessons/${lesson.id}/move-to-past`, { method: 'POST', credentials: 'same-origin' });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось перенести пробный урок.');
      await loadTrialLessons();
      setSuccess(`${lesson.firstName} ${lesson.lastName} перенесён в прошедшие пробные.`);
    } catch (reason) { setError(getFriendlyError(reason, 'Не удалось перенести пробный урок.')); }
  };

  const finishTrial = async (outcome: 'declined' | 'enrolled') => {
    if (!selectedTrial) return;
    const reason = trialDeclineReason === 'Другое' ? trialOtherReason.trim() : trialDeclineReason;
    if (outcome === 'declined' && !reason) { setError('Выберите причину отказа или укажите свою.'); return; }
    setSaving(true); setError('');
    try {
      const response = await fetch(`/api/admin/trial-lessons/${selectedTrial.id}/outcome`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ outcome, reason }) });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось сохранить результат.');
      await loadTrialLessons();
      setSelectedTrial(null); setTrialDeclineReason(''); setTrialOtherReason(''); setShowTrialDeclineForm(false);
      if (outcome === 'declined') { setSuccess('Отказ сохранён.'); return; }
      await loadAccounts();
      setActiveRole('student'); setActiveView('accounts'); setSearch(''); setError(''); setSuccess(`Ученик ${result.student.firstName} ${result.student.lastName} записан на занятия. Его аккаунт уже активен: логин ${result.temporaryLogin}, пароль ${result.temporaryPassword}.`);
    } catch (reason) { setError(getFriendlyError(reason, 'Не удалось сохранить результат.')); }
    finally { setSaving(false); }
  };

  useEffect(() => {
    if (selectedStudent && scheduleStudentId !== selectedStudent.id) setScheduleStudentId(selectedStudent.id);
  }, [selectedStudent?.id, scheduleStudentId]);

  useEffect(() => {
    if (selectedStudent) setScheduleTargetDraft(teacherScheduleTarget === undefined ? '' : String(teacherScheduleTarget));
  }, [selectedStudent?.id, teacherScheduleTarget]);
  const matchingChildren = accounts.filter((student) => student.role === 'student' && (student.status !== 'withdrawn' || selectedChildren.includes(student.id)) && `${student.firstName} ${student.lastName} ${student.phone}`.toLowerCase().includes(childSearch.toLowerCase()));

  const switchRole = (role: AccountRole) => {
    setActiveRole(role);
    setError('');
    setSuccess('');
    setSelectedChildren([]);
    setSelectedClasses([]);
    setChildSearch('');
  };

  const openCreateAccount = () => {
    setEditingAccountId(null); setFirstName(''); setLastName(''); setPhone(''); setPassword('');
    setStudentClass('5 класс'); setSubjects([...DEFAULT_SUBJECTS]); setLessonLink(''); setLessonDescription(''); setTeacherId(''); setStudentParentId(''); setSelectedChildren([]); setTrialConversionInfo(''); setError(''); setSuccess(''); setShowAccountModal(true);
  };

  const openEditAccount = (account: ManagedAccount) => {
    setEditingAccountId(account.id); setFirstName(account.firstName); setLastName(account.lastName); setPhone(account.phone);
    setPassword(''); setStudentClass(account.studentClass || '5 класс'); setSubjects(account.subjects?.length ? account.subjects : [...DEFAULT_SUBJECTS]); setLessonLink(account.lessonLink || ''); setLessonDescription(account.lessonDescription || ''); setTeacherId(account.teacherId || '');
    setStudentParentId(account.parent?.id || '');
    setSelectedChildren(account.children.map((child) => child.id)); setError(''); setSuccess(''); setShowAccountModal(true);
  };

  const saveAccount = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);
    try {
      const response = await fetch(editingAccountId ? `/api/admin/accounts/${editingAccountId}` : '/api/admin/accounts', {
        method: editingAccountId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
        body: JSON.stringify({ role: activeRole, firstName, lastName, phone, ...(password ? { password } : {}), studentClass, ...(activeRole === 'student' ? { subjects } : {}), lessonLink, lessonDescription, teacherId, parentId: studentParentId, children: selectedChildren }),
      });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось создать аккаунт.');
      await loadAccounts();
      setSuccess(editingAccountId ? 'Изменения сохранены.' : `Аккаунт ${firstName} ${lastName} создан. Логин для входа: ${phone}.`);
      setShowAccountModal(false);
    } catch (reason) {
      setError(getFriendlyError(reason, 'Не удалось подключиться к серверу.'));
    } finally {
      setSaving(false);
    }
  };

  const confirmDeleteAccount = async () => {
    if (!deleteTarget) return;
    setError('');
    setSaving(true);
    try {
      const isStudentArchive = deleteTarget.role === 'student' && activeView !== 'withdrawn';
      const response = await fetch(isStudentArchive ? `/api/admin/accounts/${deleteTarget.id}/archive` : `/api/admin/accounts/${deleteTarget.id}`, { method: isStudentArchive ? 'POST' : 'DELETE', credentials: 'same-origin' });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось удалить аккаунт.');
      await loadAccounts();
      setSuccess(isStudentArchive ? `${deleteTarget.firstName} ${deleteTarget.lastName} перемещён во вкладку «Выбывшие».` : `Аккаунт ${deleteTarget.firstName} ${deleteTarget.lastName} удалён.`);
      setDeleteTarget(null);
    } catch (reason) {
      setError(getFriendlyError(reason, 'Не удалось удалить аккаунт.'));
      setDeleteTarget(null);
    } finally {
      setSaving(false);
    }
  };

  const sendAdminMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!messageTarget) return;
    setSaving(true); setError(''); setSuccess('');
    try {
      const response = await fetch(`/api/admin/accounts/${messageTarget.id}/messages`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
        body: JSON.stringify({ body: messageBody }),
      });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось отправить сообщение.');
      setSuccess(`Сообщение отправлено: ${messageTarget.firstName} ${messageTarget.lastName}.`);
      setMessageTarget(null); setMessageBody('');
    } catch (reason) {
      setError(getFriendlyError(reason, 'Не удалось отправить сообщение.'));
    } finally { setSaving(false); }
  };

  const confirmVacation = async () => {
    if (!vacationTarget) return;
    const student = vacationTarget; const on = !student.vacation;
    setVacationBusy(true); setError(''); setSuccess('');
    try {
      const response = await fetch(`/api/admin/accounts/${student.id}/vacation`, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ on }) });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось изменить статус ученика.');
      await loadAccounts();
      setSuccess(on ? `${student.firstName} ${student.lastName} отправлен на каникулы.` : `${student.firstName} ${student.lastName} вернулся с каникул.`);
      setVacationTarget(null);
    } catch (reason) {
      setError(getFriendlyError(reason, 'Не удалось изменить статус ученика.'));
      setVacationTarget(null);
    } finally { setVacationBusy(false); }
  };
  const restoreStudent = async (student: ManagedAccount) => {
    setError('');
    setSuccess('');
    try {
      const response = await fetch(`/api/admin/accounts/${student.id}/restore`, { method: 'POST', credentials: 'same-origin' });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось вернуть ученика.');
      await loadAccounts();
      setSuccess(`${student.firstName} ${student.lastName} возвращён в список учеников.`);
    } catch (reason) {
      setError(getFriendlyError(reason, 'Не удалось вернуть ученика.'));
    }
  };

  const saveSchedule = async (nextSchedule: WeeklySchedule) => {
    setSaving(true); setError(''); setSuccess('');
    try {
      const response = await fetch('/api/admin/schedule', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
        body: JSON.stringify(nextSchedule),
      });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось сохранить расписание.');
      setSchedule({ lessons: result.lessons, targets: result.targets || {} });
      setScheduleHistory(Array.isArray(result.history) ? result.history : []);
      setSuccess('Расписание сохранено.');
    } catch (reason) {
      setError(getFriendlyError(reason, 'Не удалось сохранить расписание.'));
    } finally { setSaving(false); }
  };

  const createScheduledLesson = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!scheduleSlot || !selectedTeacher || !selectedStudent) return;
    if (teacherScheduleTarget === undefined || teacherScheduleTarget < 1) { setError('Сначала сохраните план занятий на неделю.'); return; }
    if (studentLessons.length >= teacherScheduleTarget) { setError('Все запланированные занятия уже добавлены. Увеличьте план, чтобы добавить ещё.'); return; }
    if (schedule.lessons.some((lesson) => lesson.teacherId === selectedTeacher.id && lesson.day === scheduleSlot.day && lesson.hour === scheduleSlot.hour)) {
      setError('Этот час уже занят.'); return;
    }
    const lesson: ScheduledLesson = { id: crypto.randomUUID(), studentId: selectedStudent.id, teacherId: selectedTeacher.id, day: scheduleSlot.day, hour: scheduleSlot.hour, title: scheduleTitle.trim() };
    await saveSchedule({ ...schedule, lessons: [...schedule.lessons, lesson] });
    setScheduleSlot(null); setScheduleTitle('');
  };

  const moveScheduledLesson = async (lessonId: string, day: number, hour: number) => {
    const lesson = schedule.lessons.find((item) => item.id === lessonId);
    if (!lesson) return;
    if (lesson.day === day && lesson.hour === hour) return;
    if (schedule.lessons.some((item) => item.id !== lessonId && item.teacherId === lesson.teacherId && item.day === day && item.hour === hour)
      || trialLessons.some((item) => isActiveTrial(item) && item.teacherId === lesson.teacherId && item.day === day && item.hour === hour)) {
      setError('Время занято другим уроком этого преподавателя.'); return;
    }
    await saveSchedule({ ...schedule, lessons: schedule.lessons.map((item) => item.id === lessonId ? { ...item, day, hour } : item) });
  };

  const createTeacherBlock = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!teacherBlockSlot || !selectedTeacherSchedule) return;
    const title = teacherBlockTitle.trim();
    if (!title) { setError('Напишите, чем занят этот час.'); return; }
    const { day, hour } = teacherBlockSlot;
    if (schedule.lessons.some((item) => item.teacherId === selectedTeacherSchedule.id && item.day === day && item.hour === hour)
      || trialLessons.some((item) => isActiveTrial(item) && item.teacherId === selectedTeacherSchedule.id && item.day === day && item.hour === hour)) {
      setError('Этот час уже занят.'); return;
    }
    const block: ScheduledLesson = { id: crypto.randomUUID(), kind: 'block', teacherId: selectedTeacherSchedule.id, day, hour, title };
    await saveSchedule({ ...schedule, lessons: [...schedule.lessons, block] });
    setTeacherBlockSlot(null); setTeacherBlockTitle('');
  };

  const removeScheduledLesson = async (lessonId: string) => {
    await saveSchedule({ ...schedule, lessons: schedule.lessons.filter((lesson) => lesson.id !== lessonId) });
  };

  const setStudentLessonTarget = async (count: number) => {
    if (!selectedStudent) return;
    await saveSchedule({ ...schedule, targets: { ...schedule.targets, [selectedStudent.id]: count } });
  };

  const toggleAdminTheme = () => {
    const nextTheme = !darkTheme;
    setDarkTheme(nextTheme);
    void fetch('/api/admin/history/theme', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
      body: JSON.stringify({ theme: nextTheme ? 'dark' : 'light' }),
    });
  };

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
    window.location.replace(loginPath('admin'));
  };

  const changeAdminPassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    if (newAdminPassword !== confirmAdminPassword) {
      setError('Новый пароль и подтверждение не совпадают.');
      return;
    }
    setSaving(true);
    try {
      const response = await fetch('/api/admin/change-password', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
        body: JSON.stringify({ currentPassword: currentAdminPassword, newPassword: newAdminPassword }),
      });
      const result = await readApiResponse(response);
      if (!response.ok) throw new Error(result.error || 'Не удалось сменить пароль.');
      setCurrentAdminPassword(''); setNewAdminPassword(''); setConfirmAdminPassword('');
      setSuccess('Пароль администратора успешно изменён.');
    } catch (reason) {
      setError(getFriendlyError(reason, 'Не удалось подключиться к серверу.'));
    } finally {
      setSaving(false);
    }
  };

  const roleIcon = (role: AccountRole) => role === 'student' ? <GraduationCap className="h-5 w-5" /> : role === 'parent' ? <Users className="h-5 w-5" /> : <BriefcaseBusiness className="h-5 w-5" />;

  /* Пока сервер не подтвердил сессию, интерфейс админки не показываем вообще (без «мигания»). */
  if (!authorized) return <div className="min-h-screen bg-white" aria-busy="true" />;

  return (
    <main className={`admin-dashboard min-h-screen bg-primary-light text-foreground ${darkTheme ? 'theme-dark' : ''}`}>
      <CrmNotifier onOpen={() => { setActiveView('sales'); setError(''); setSuccess(''); }} />
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-white px-5 py-4 shadow-sm sm:px-8">
        <HoldLogo onHold={() => toggleTeacherPanel()}><img src="/static/ST.webp" alt="StudyTask" className="h-10 w-10 rounded-lg object-contain" draggable={false} /><span><strong className="block font-display text-lg">StudyTask</strong><span className="text-xs text-muted">Панель администратора</span></span></HoldLogo>
        <button type="button" onClick={() => window.location.reload()} aria-label="Обновить страницу" title="Обновить страницу" className="grid h-10 w-10 place-items-center rounded-xl border border-border text-primary hover:bg-primary-light"><RotateCw className="h-4 w-4" /></button><button type="button" onClick={logout} className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-semibold hover:bg-primary-light"><LogOut className="h-4 w-4" /> Выйти</button>
      </header>
      <div className="flex min-h-[calc(100vh-73px)] w-full flex-col lg:flex-row">
        <aside className="border-b border-border bg-white p-4 lg:w-64 lg:border-b-0 lg:border-r lg:p-5">
          <div className="mb-3 flex items-center justify-between px-3"><p className="text-xs font-extrabold uppercase tracking-wider text-muted">Управление</p><div className="flex items-center gap-2"><button type="button" onClick={() => { setActiveView('history'); setError(''); setSuccess(''); void loadHistory(); }} title="История действий" aria-label="Открыть историю действий" className={`rounded p-0.5 text-muted transition hover:text-primary ${activeView === 'history' ? 'text-primary' : ''}`}><History className="h-4 w-4" /></button><button type="button" onClick={() => setActiveView('settings')} title="Настройки" aria-label="Открыть настройки" className={`rounded p-0.5 text-muted transition hover:text-primary ${activeView === 'settings' ? 'text-primary' : ''}`}><Settings className="h-4 w-4" /></button></div></div>
          <nav className="flex gap-2 overflow-x-auto lg:flex-col">
            <button type="button" onClick={() => { setActiveView('dashboard'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'dashboard' ? 'bg-primary text-white shadow-md' : 'text-muted hover:bg-primary-light hover:text-primary'}`}><BarChart3 className="h-5 w-5" /> Дэшборд</button>
            {(['student', 'parent', 'teacher'] as AccountRole[]).map((role) => (
              <button key={role} type="button" onClick={() => { switchRole(role); setActiveView('accounts'); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'accounts' && activeRole === role ? 'bg-primary text-white shadow-md' : 'text-muted hover:bg-primary-light hover:text-primary'}`}>
                {roleIcon(role)} {ROLE_LABELS[role]} <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${activeView === 'accounts' && activeRole === role ? 'bg-white/20' : 'bg-primary-light'}`}>{accounts.filter((account) => account.role === role && (role !== 'student' || account.status !== 'withdrawn')).length}</span>
              </button>
            ))}
            <button type="button" onClick={() => { setActiveRole('student'); setActiveView('withdrawn'); setSearch(''); setSelectedClasses([]); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'withdrawn' ? 'bg-primary text-white shadow-md' : 'text-muted hover:bg-primary-light hover:text-primary'}`}><GraduationCap className="h-5 w-5" /> Выбывшие <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${activeView === 'withdrawn' ? 'bg-white/20' : 'bg-primary-light'}`}>{accounts.filter((account) => account.role === 'student' && account.status === 'withdrawn').length}</span></button>
            <button type="button" onClick={() => { setActiveView('schedule'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'schedule' ? 'bg-primary text-white shadow-md' : 'text-muted hover:bg-primary-light hover:text-primary'}`}><CalendarDays className="h-5 w-5" /> Расписание</button>
            <button type="button" onClick={() => { setActiveView('payments'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'payments' ? 'bg-primary text-white shadow-md' : 'text-muted hover:bg-primary-light hover:text-primary'}`}><Wallet className="h-5 w-5" /> Оплаты</button>
            <button type="button" onClick={() => { setActiveView('cancelled'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'cancelled' ? 'bg-primary text-white shadow-md' : 'text-muted hover:bg-primary-light hover:text-primary'}`}><CalendarX className="h-5 w-5" /> Отменённые занятия{cancelledUrgent > 0 && <span className="ml-auto inline-flex min-w-5 items-center justify-center rounded-full bg-rose-600 px-1.5 text-[11px] font-extrabold leading-5 text-white shadow ring-2 ring-white" aria-label={`Требуют внимания: ${cancelledUrgent}`}>{cancelledUrgent}</span>}</button>
            <button type="button" onClick={() => { setActiveView('tests'); setError(''); setSuccess(''); void loadAdminTests(); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'tests' ? 'bg-primary text-white shadow-md' : 'text-muted hover:bg-primary-light hover:text-primary'}`}><FileQuestion className="h-5 w-5" /> Тесты</button>
            <button type="button" onClick={() => { setActiveView('trial'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'trial' ? 'bg-primary text-white shadow-md' : 'text-muted hover:bg-primary-light hover:text-primary'}`}><UserPlus className="h-5 w-5" /> Пробный урок <span className={`ml-auto rounded-full px-2 py-0.5 text-xs ${activeView === 'trial' ? 'bg-white/20' : 'bg-primary-light'}`}>{trialLessons.length}</span></button>
            <button type="button" onClick={() => { setActiveView('leads'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'leads' ? 'bg-primary text-white shadow-md' : 'text-muted hover:bg-primary-light hover:text-primary'}`}><Star className="h-5 w-5" /> Лиды с инстаграма</button>
            <button type="button" onClick={() => { setActiveView('sales'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'sales' ? 'bg-primary text-white shadow-md' : 'text-muted hover:bg-primary-light hover:text-primary'}`}><Users className="h-5 w-5" /> CRM: заявки и чаты</button>
            <button type="button" onClick={() => { setActiveView('reports'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'reports' ? 'bg-primary text-white shadow-md' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><ClipboardList className="h-5 w-5" /> Отчеты преподавателей</button>
            <button type="button" onClick={() => { setActiveView('feedback'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'feedback' ? 'bg-primary text-white shadow-md' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><FileText className="h-5 w-5" /> Обратная связь</button>
            <button type="button" onClick={() => { setActiveView('products'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'products' ? 'bg-primary text-white shadow-md' : 'border border-border bg-white text-muted hover:bg-primary-light'}`}><BookOpen className="h-5 w-5" /> Продукты</button>
            <button type="button" onClick={() => { setActiveView('cleanup'); setError(''); setSuccess(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${activeView === 'cleanup' ? 'bg-rose-600 text-white shadow-md' : 'border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'}`}><Trash2 className="h-5 w-5" /> Управление данными</button>
          </nav>
        </aside>

        <section className="min-w-0 flex-1 p-5 sm:p-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-sm font-bold text-primary">{activeView === 'products' ? 'Платные материалы' : activeView === 'sales' ? 'Продажи и общение' : activeView === 'leads' ? 'Заявки из соцсетей' : activeView === 'cleanup' ? 'Отдельные объекты хранилища' : activeView === 'dashboard' ? 'Ключевые показатели центра' : activeView === 'settings' ? 'Параметры панели' : activeView === 'crm' ? 'Управление системой' : activeView === 'cancelled' ? 'Отмены и отработки' : activeView === 'payments' ? 'Учёт оплат и занятий' : activeView === 'schedule' ? 'Планирование занятий' : activeView === 'trial' ? 'Знакомство с центром' : activeView === 'history' ? 'Аудит действий' : activeView === 'tests' ? 'Журнал тестов' : activeView === 'reports' ? 'Отчёты по занятиям' : activeView === 'feedback' ? 'Отчёт родителям' : 'Управление аккаунтами'}</p><h1 className="mt-1 font-display text-3xl font-extrabold">{activeView === 'products' ? 'Продукты' : activeView === 'sales' ? 'CRM' : activeView === 'leads' ? 'Лиды с инстаграма' : activeView === 'cleanup' ? 'Управление данными' : activeView === 'dashboard' ? 'Дэшборд' : activeView === 'settings' ? 'Настройки' : activeView === 'crm' ? 'Настройка CRM' : activeView === 'cancelled' ? 'Отменённые занятия' : activeView === 'payments' ? 'Оплаты' : activeView === 'schedule' ? 'Расписание' : activeView === 'trial' ? 'Пробный урок' : activeView === 'history' ? 'История действий' : activeView === 'withdrawn' ? 'Выбывшие' : activeView === 'reports' ? 'Отчеты преподавателей' : activeView === 'feedback' ? 'Обратная связь' : activeView === 'tests' ? 'Тесты' : ROLE_LABELS[activeRole]}</h1></div>
            {(activeView === 'accounts' || activeView === 'withdrawn') && <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-muted shadow-sm">Всего: {roleAccounts.length}</span>}
          </div>

          {activeView === 'sales' ? <CrmGate title="CRM" hint="Введите PIN-код, чтобы открыть заявки, контакты и чаты."><CrmApp /></CrmGate> : activeView === 'leads' ? <InstagramLeadsTab /> : activeView === 'cleanup' ? <AdminDataCleanup /> : activeView === 'dashboard' ? (
            <section className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <article className="admin-card rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-bold text-muted">Пробные на этой неделе</span><span className="rounded-xl bg-blue-50 p-2 text-blue-700"><CalendarDays className="h-5 w-5" /></span></div><p className="mt-3 font-display text-3xl font-extrabold">{dashboardTrials.length}</p><p className="mt-1 text-xs text-muted">По дате занятия · неделя {dashboardWeek.start} — {dashboardWeek.end}</p></article>
                <article className="admin-card rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-bold text-muted">Записались после пробного</span><span className="rounded-xl bg-emerald-50 p-2 text-emerald-700"><Check className="h-5 w-5" /></span></div><p className="mt-3 font-display text-3xl font-extrabold">{dashboardEnrolledTrials} <span className="text-lg text-muted">/ {dashboardTrials.length}</span></p><div className="mt-3 h-2 overflow-hidden rounded-full bg-primary-light"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${dashboardTrials.length ? Math.min(100, dashboardEnrolledTrials / dashboardTrials.length * 100) : 0}%` }} /></div><p className="mt-2 text-xs text-muted">Конверсия пробных уроков</p></article>
                <article className="admin-card rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-bold text-muted">Активные ученики</span><span className="rounded-xl bg-indigo-50 p-2 text-indigo-700"><GraduationCap className="h-5 w-5" /></span></div><p className="mt-3 font-display text-3xl font-extrabold">{activeStudents.length}</p><p className="mt-1 text-xs text-muted">Всего в центре</p></article>
                <article className="admin-card rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-bold text-muted">Новые ученики на этой неделе</span><span className="rounded-xl bg-cyan-50 p-2 text-cyan-700"><UserPlus className="h-5 w-5" /></span></div><p className="mt-3 font-display text-3xl font-extrabold">+{dashboardNewStudents}</p><p className="mt-1 text-xs text-muted">Все регистрации, в том числе без пробного урока</p></article>
                <article className="admin-card rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-bold text-muted">Выбывшие ученики</span><span className="rounded-xl bg-rose-50 p-2 text-rose-700"><Trash2 className="h-5 w-5" /></span></div><p className="mt-3 font-display text-3xl font-extrabold">{withdrawnStudents.length}</p><p className="mt-1 text-xs text-muted">Всего в архиве</p></article>
                <article className="admin-card rounded-2xl border border-border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-bold text-muted">Выбыли на этой неделе</span><span className="rounded-xl bg-rose-50 p-2 text-rose-700"><ArrowRight className="h-5 w-5" /></span></div><p className="mt-3 font-display text-3xl font-extrabold">{dashboardWithdrawnThisWeek}</p><p className="mt-1 text-xs text-muted">По дате перемещения в архив</p></article>
              </div>
              <article className="admin-card rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6"><div className="mb-4 flex items-center justify-between gap-3"><div><h2 className="font-display text-lg font-extrabold">Пробный урок → запись</h2><p className="text-sm text-muted">Сравнение количества назначенных и записавшихся за неделю.</p></div><BarChart3 className="h-6 w-6 text-primary" /></div><div className="space-y-4"><div><div className="mb-1 flex justify-between text-sm"><span>Назначенные пробные</span><strong>{dashboardTrials.length}</strong></div><div className="h-3 rounded-full bg-primary-light"><div className="h-3 rounded-full bg-blue-500" style={{ width: `${dashboardTrials.length ? 100 : 0}%` }} /></div></div><div><div className="mb-1 flex justify-between text-sm"><span>Записавшиеся</span><strong>{dashboardEnrolledTrials}</strong></div><div className="h-3 rounded-full bg-primary-light"><div className="h-3 rounded-full bg-emerald-500" style={{ width: `${dashboardTrials.length ? Math.min(100, dashboardEnrolledTrials / dashboardTrials.length * 100) : 0}%` }} /></div></div></div></article>
            </section>
          ) : activeView === 'trial' ? (
            <section className="admin-card rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4"><div><h2 className="font-display text-lg font-extrabold">Пробные занятия</h2><p className="text-sm text-muted">Заявки, завершённые уроки и результаты.</p></div>{trialSubtab === 'create' && <button type="button" onClick={() => openTrialEditor()} disabled={!teachers.length} className="clay-btn flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-display text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-50"><Plus className="h-5 w-5" /> Создать пробный урок</button>}</div>
              <div className="mb-5 flex flex-wrap gap-2">{([{ id: 'create', label: 'Создать', count: upcomingTrials.length }, { id: 'no_show', label: 'Не пришедшие', count: noShowTrials.length }, { id: 'past', label: 'Прошедшие пробные', count: pastTrials.length }, { id: 'declined', label: 'Отказавшиеся', count: declinedTrials.length }] as const).map((tab) => <button key={tab.id} type="button" onClick={() => { setTrialSubtab(tab.id); setError(''); setSuccess(''); }} className={`rounded-xl px-4 py-2.5 text-sm font-bold ${trialSubtab === tab.id ? 'bg-primary text-white' : 'border border-border text-muted hover:bg-primary-light'}`}>{tab.label} <span className="ml-1 opacity-75">{tab.count}</span></button>)}</div>
              {error && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}{success && <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">{success}</p>}
              {trialSubtab !== 'create' && <div className="mb-5 space-y-3"><div className="relative max-w-xl"><Search className="absolute left-3 top-3 h-4 w-4 text-muted" /><input value={trialSearch} onChange={(event) => setTrialSearch(event.target.value)} className="admin-input w-full rounded-xl border border-border bg-primary-light py-2.5 pl-10 pr-3 text-sm focus:border-primary focus:outline-none" placeholder="Поиск по имени, контакту или преподавателю" /></div><div className="flex flex-wrap items-center gap-2"><span className="mr-1 text-sm font-bold text-muted">Класс:</span>{STUDENT_GRADES.map((grade) => { const value = `${grade} класс`; const checked = trialClassFilters.includes(value); return <label key={grade} className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition ${checked ? 'border-primary bg-primary text-white' : 'border-border bg-primary-light text-muted hover:border-primary'}`}><input type="checkbox" className="sr-only" checked={checked} onChange={() => setTrialClassFilters((current) => checked ? current.filter((item) => item !== value) : [...current, value])} />{grade} класс</label>; })}{trialClassFilters.length > 0 && <button type="button" onClick={() => setTrialClassFilters([])} className="px-2 text-xs font-bold text-primary">Сбросить</button>}</div></div>}
              {trialSubtab === 'create' ? upcomingTrials.length ? <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[850px] border-collapse text-left text-sm"><thead className="bg-primary-light text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3">Имя ученика</th><th className="px-4 py-3">Класс</th><th className="px-4 py-3">Контакт родителя</th><th className="px-4 py-3">Преподаватель</th><th className="px-4 py-3">Время (Астана)</th><th className="px-4 py-3">Действия</th></tr></thead><tbody>{upcomingTrials.map((lesson) => <tr key={lesson.id} className="border-t border-border"><td className="px-4 py-3 font-bold">{lesson.firstName} {lesson.lastName}</td><td className="px-4 py-3">{lesson.studentClass}</td><td className="px-4 py-3">{lesson.parentPhone}{lesson.stid && <div className="mt-1"><StidBadge stid={lesson.stid} linked={lesson.telegramLinked} accountId={lesson.studentId} /></div>}</td><td className="px-4 py-3">{lesson.teacher?.firstName} {lesson.teacher?.lastName}</td><td className="px-4 py-3">{new Date(lesson.scheduledAt).toLocaleString('ru-KZ', { timeZone: 'Asia/Almaty', weekday: 'long', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td><td className="px-4 py-3"><div className="flex gap-2"><button type="button" onClick={() => openTrialEditor(lesson)} className="rounded-lg border border-border p-2 text-primary" title="Перенести урок"><CalendarDays className="h-4 w-4" /></button><button type="button" onClick={() => setConfirmMoveTrial(lesson)} className="rounded-lg border border-emerald-200 p-2 text-emerald-600" title="Перенести в прошедшие пробные" aria-label="Перенести в прошедшие пробные"><ArrowRight className="h-4 w-4" /></button><button type="button" onClick={() => void deleteTrialLesson(lesson)} className="rounded-lg border border-rose-200 p-2 text-rose-600" title="Удалить пробный урок"><Trash2 className="h-4 w-4" /></button></div></td></tr>)}</tbody></table></div> : <EmptyTrialState message="Предстоящих пробных уроков пока нет. Создайте запись кнопкой выше." /> : trialSubtab === 'no_show' ? filteredNoShowTrials.length ? <div className="space-y-2">{filteredNoShowTrials.map((lesson) => <div key={lesson.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 p-4"><button type="button" onClick={() => { setSelectedTrial(lesson); setTrialDeclineReason(''); setTrialOtherReason(''); setShowTrialDeclineForm(false); setError(''); }} className="min-w-0 flex-1 text-left hover:text-primary"><strong className="block">{lesson.firstName} {lesson.lastName} · {lesson.studentClass}</strong><span className="text-sm text-muted">Контакт родителя: {lesson.parentPhone} · {lesson.teacher?.firstName} {lesson.teacher?.lastName}{lesson.stid ? ` · STID ${lesson.stid}` : ''}</span><span className="block text-xs text-muted">{new Date(lesson.scheduledAt).toLocaleString('ru-KZ', { timeZone: 'Asia/Almaty', weekday: 'long', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span></button><div className="flex gap-2"><button type="button" onClick={() => openTrialEditor(lesson)} className="rounded-lg border border-border p-2 text-primary" title="Редактировать или перенести"><Pencil className="h-4 w-4" /></button><button type="button" onClick={() => { setSelectedTrial(lesson); setTrialDeclineReason(''); setTrialOtherReason(''); setShowTrialDeclineForm(false); setError(''); }} className="rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white">Информация / записать</button></div></div>)}</div> : <EmptyTrialState message="Не пришедших пробных пока нет." /> : trialSubtab === 'past' ? filteredPastTrials.length ? <div className="space-y-2">{filteredPastTrials.map((lesson) => <button key={lesson.id} type="button" onClick={() => { setSelectedTrial(lesson); setTrialDeclineReason(''); setTrialOtherReason(''); setShowTrialDeclineForm(false); setError(''); }} className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4 text-left hover:border-primary hover:bg-primary-light"><span><strong className="block">{lesson.firstName} {lesson.lastName} · {lesson.studentClass}</strong><span className="text-sm text-muted">Контакт родителя: {lesson.parentPhone}{lesson.stid ? ` · STID ${lesson.stid}` : ''}</span></span><span className="text-sm font-semibold text-muted">{new Date(lesson.scheduledAt).toLocaleString('ru-KZ', { timeZone: 'Asia/Almaty', weekday: 'long', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · {lesson.teacher?.firstName} {lesson.teacher?.lastName}</span></button>)}</div> : <EmptyTrialState message="Подходящих завершившихся пробных уроков нет." /> : filteredDeclinedTrials.length ? <div className="space-y-2">{filteredDeclinedTrials.map((lesson) => <button key={lesson.id} type="button" onClick={() => { setSelectedTrial(lesson); setTrialDeclineReason(''); setTrialOtherReason(''); setShowTrialDeclineForm(false); setError(''); }} className="w-full rounded-xl border border-border p-4 text-left hover:border-primary hover:bg-primary-light"><div className="flex flex-wrap justify-between gap-2"><strong>{lesson.firstName} {lesson.lastName} · {lesson.studentClass}</strong><span className="text-sm text-muted">{lesson.parentPhone}</span></div><p className="mt-2 text-sm text-muted">Причина отказа: {lesson.declineReason}</p><span className="mt-2 inline-flex text-xs font-bold text-primary">Открыть карточку и записать →</span></button>)}</div> : <EmptyTrialState message="Подходящих отказавшихся пока нет." />}
            </section>
          ) : activeView === 'products' ? (
            <AdminProducts />
          ) : activeView === 'feedback' ? (
            <AdminFeedback accounts={accounts} />
          ) : activeView === 'reports' ? (
            <AdminTeacherReports accounts={accounts} />
          ) : activeView === 'tests' ? (
            <section className="admin-card rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3"><div><h2 className="font-display text-lg font-extrabold">Журнал тестов по занятиям</h2><p className="text-sm text-muted">Тесты, пропуски и занятия без результата · свежие сверху.</p></div><button type="button" onClick={() => void loadAdminTests()} disabled={adminTestsLoading} className="rounded-xl border border-border px-3 py-2 text-sm font-bold text-muted hover:bg-primary-light disabled:opacity-50">Обновить</button></div>
              {error && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
              {adminTestsLoading ? <p className="py-12 text-center text-sm text-muted">Загружаем журнал…</p> : adminTestRows.length ? <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[900px] border-collapse text-left text-sm"><thead className="bg-primary-light text-xs uppercase tracking-wide text-muted"><tr><th className="px-3 py-3">Дата</th><th className="px-3 py-3">Оценка</th><th className="px-3 py-3">Тема</th><th className="px-3 py-3">Преподаватель</th><th className="px-3 py-3">Ученик</th><th className="px-3 py-3">Статус / комментарий</th></tr></thead><tbody>{adminTestRows.map((row) => <tr key={row.id} className={`border-t ${row.status === 'completed' ? 'border-border' : 'border-orange-200 bg-orange-50 text-orange-950'}`}><td className="whitespace-nowrap px-3 py-3">{row.date} · {row.time}</td><td className="px-3 py-3 font-bold">{row.grade}</td><td className="px-3 py-3">{row.topic}</td><td className="px-3 py-3">{row.teacher}</td><td className="px-3 py-3">{row.student} · {row.studentClass}</td><td className="px-3 py-3">{row.status === 'completed' ? 'Завершён' : row.status === 'skipped' ? `Пропущен · ${row.comment}` : row.status === 'late' ? `Опоздание · ${row.comment}` : `Нет теста · ${row.comment}`}</td></tr>)}</tbody></table></div> : <p className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted">Завершённых занятий пока нет.</p>}
            </section>
          ) : activeView === 'history' ? (
            <section className="admin-card rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3"><div><h2 className="font-display text-lg font-extrabold">Журнал администраторов</h2><p className="text-sm text-muted">События записываются в Supabase с именем аккаунта и временем.</p></div><button type="button" onClick={() => void loadHistory()} disabled={historyLoading} className="rounded-xl border border-border px-3 py-2 text-sm font-bold text-muted hover:bg-primary-light disabled:opacity-50">Обновить</button></div>
              {error && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
              {historyLoading ? <p className="py-12 text-center text-sm text-muted">Загружаем историю…</p> : historyEntries.length ? <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[620px] border-collapse text-left text-sm"><thead className="bg-primary-light text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3">Дата и время</th><th className="px-4 py-3">Администратор</th><th className="px-4 py-3">Действие</th><th className="px-4 py-3">Подробности</th></tr></thead><tbody>{historyEntries.map((entry) => <tr key={entry.id} className="border-t border-border"><td className="whitespace-nowrap px-4 py-3 text-muted">{new Date(entry.at).toLocaleString('ru-KZ', { timeZone: 'Asia/Qyzylorda' })}</td><td className="px-4 py-3 font-bold">{entry.actor}</td><td className="px-4 py-3">{entry.action}</td><td className="px-4 py-3 text-muted">{entry.details || '—'}</td></tr>)}</tbody></table></div> : <div className="rounded-xl border border-dashed border-border px-4 py-14 text-center"><History className="mx-auto mb-3 h-8 w-8 text-muted" /><p className="font-bold">Действий пока нет</p><p className="mt-1 text-sm text-muted">Новые действия панели появятся здесь.</p></div>}
            </section>
          ) : activeView === 'cancelled' ? (
            <AdminCancelledLessons onCount={setCancelledUrgent} />
          ) : activeView === 'payments' ? (
            <AdminPayments students={accounts.filter((account) => account.role === 'student' && account.status !== 'withdrawn')} lessons={schedule.lessons} history={scheduleHistory} teachersCount={accounts.filter((account) => account.role === 'teacher').length} />
          ) : activeView === 'schedule' ? (
            <section className="admin-card rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
              <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
                <label className="block w-full max-w-sm space-y-1.5 text-sm font-bold">Ученик<select value={selectedStudent?.id || ''} onChange={(event) => setScheduleStudentId(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 focus:border-primary focus:outline-none"><option value="">Выберите ученика</option>{students.map((student) => <option key={student.id} value={student.id}>{student.firstName} {student.lastName} · {student.studentClass}</option>)}</select></label>
                {selectedStudent && <div className="flex flex-wrap items-end gap-3"><label className="block space-y-1.5 text-sm font-bold">Уроков в неделю<input type="number" min={1} max={100} value={scheduleTargetDraft} onChange={(event) => setScheduleTargetDraft(event.target.value)} className="admin-input w-36 rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 focus:border-primary focus:outline-none" /></label><button type="button" disabled={saving || !Number.isInteger(Number(scheduleTargetDraft)) || Number(scheduleTargetDraft) < 1 || Number(scheduleTargetDraft) > 100} onClick={() => void setStudentLessonTarget(Number(scheduleTargetDraft))} className="mb-px rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-50">Сохранить план</button><span className="pb-3 text-sm text-muted">Уже внесено: <strong>{studentLessons.length}</strong></span></div>}
              </div>
              {error && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
              {success && <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">{success}</p>}
              {!selectedStudent ? <div className="rounded-xl border border-dashed border-border px-4 py-16 text-center"><CalendarDays className="mx-auto mb-3 h-8 w-8 text-muted" /><p className="font-bold">Сначала добавьте ученика</p><p className="mt-1 text-sm text-muted">Ученик должен быть закреплён за преподавателем.</p></div> : !selectedTeacher ? <div className="rounded-xl border border-dashed border-border px-4 py-16 text-center"><CalendarDays className="mx-auto mb-3 h-8 w-8 text-muted" /><p className="font-bold">У ученика не назначен преподаватель</p><p className="mt-1 text-sm text-muted">Сначала назначьте преподавателя в карточке ученика.</p></div> : teacherScheduleTarget === undefined || teacherScheduleTarget < 1 ? <div className="rounded-xl border border-dashed border-border px-4 py-10 text-center"><p className="font-bold">Сначала укажите количество уроков в неделю</p><p className="mt-1 text-sm text-muted">Введите план выше и нажмите «Сохранить план», чтобы открыть расписание.</p></div> : (
                <>
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted"><span className="inline-flex items-center gap-1 rounded-full bg-primary-light px-3 py-1.5"><Clock3 className="h-3.5 w-3.5" /> Каждый слот — 1 час</span><span>Пн–Вс, 08:00–22:00</span><span className="ml-auto inline-flex items-center gap-1"><GripVertical className="h-3.5 w-3.5" /> Перетащите урок в другой свободный слот</span></div>
                  <div className="w-full overflow-x-auto rounded-xl border border-border"><div className="min-w-[760px]"><div className="grid grid-cols-[54px_repeat(7,minmax(0,1fr))] border-b border-border bg-primary-light text-[10px] font-extrabold leading-tight text-muted sm:text-xs"><div className="p-2 sm:p-2.5">Время</div>{SCHEDULE_DAYS.map((day) => <div key={day} className="border-l border-border p-2 sm:p-2.5">{day}</div>)}</div>
                    {SCHEDULE_HOURS.map((hour) => <div key={hour} className="grid min-h-[46px] grid-cols-[54px_repeat(7,minmax(0,1fr))] border-b border-border last:border-b-0"><div className="p-1.5 text-[10px] font-bold text-muted sm:p-2 sm:text-xs">{String(hour).padStart(2, '0')}:00</div>{SCHEDULE_DAYS.map((day, dayIndex) => { const lesson = studentLessons.find((item) => item.day === dayIndex && item.hour === hour); const trial = trialLessons.find((item) => isActiveTrial(item) && item.teacherId === selectedTeacher.id && item.day === dayIndex && item.hour === hour); const legacyLesson = schedule.lessons.find((item) => !item.studentId && item.teacherId === selectedTeacher.id && item.day === dayIndex && item.hour === hour); const teacherBusy = schedule.lessons.some((item) => item.teacherId === selectedTeacher.id && item.day === dayIndex && item.hour === hour && item.studentId !== selectedStudent.id) || Boolean(trial); return <div key={`${dayIndex}-${hour}`} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); if (draggedLessonId) void moveScheduledLesson(draggedLessonId, dayIndex, hour); setDraggedLessonId(null); }} className={`border-l border-border p-0.5 transition sm:p-1 ${draggedLessonId ? 'bg-blue-50/70' : ''}`}>
                      {lesson ? <article draggable onDragStart={() => setDraggedLessonId(lesson.id)} onDragEnd={() => setDraggedLessonId(null)} className={`group h-full min-h-[40px] cursor-grab rounded-md border p-1 shadow-sm active:cursor-grabbing sm:rounded-lg sm:p-1.5 ${selectedStudent.vacation ? 'border-slate-300 bg-slate-200 text-slate-500 grayscale' : 'border-blue-200 bg-blue-50 text-blue-950'}`}><div className="flex items-start justify-between gap-0.5"><span className="inline-flex items-center gap-0.5 text-[8px] font-bold leading-tight text-blue-700 sm:gap-1 sm:text-[10px]"><GripVertical className="h-2.5 w-2.5 shrink-0" />{String(hour).padStart(2, '0')}–{String(hour + 1).padStart(2, '0')}</span><button type="button" disabled={saving} onClick={() => void removeScheduledLesson(lesson.id)} title="Удалить урок" aria-label={`Удалить урок ${lesson.title}`} className="rounded p-0.5 text-blue-500 hover:bg-rose-100 hover:text-rose-600"><Trash className="h-3 w-3" /></button></div><p className="mt-0.5 line-clamp-2 break-words text-[9px] font-extrabold leading-tight sm:text-[11px]">{lesson.title}</p>{selectedStudent.vacation && <span className="block text-[8px] font-bold sm:text-[10px]">На каникулах</span>}</article> : legacyLesson ? <article className="flex h-full min-h-[40px] items-center justify-between gap-0.5 rounded-md border border-amber-200 bg-amber-50 p-1 text-amber-900 sm:rounded-lg sm:p-1.5"><span className="line-clamp-2 break-words text-[8px] font-semibold leading-tight sm:text-[10px]">{legacyLesson.kind === 'block' ? legacyLesson.title : 'Без ученика'}</span>{legacyLesson.kind !== 'block' && <button type="button" disabled={saving} onClick={() => void removeScheduledLesson(legacyLesson.id)} aria-label="Удалить непривязанный старый урок" className="rounded p-0.5 text-amber-700 hover:bg-rose-100 hover:text-rose-600"><Trash className="h-3 w-3" /></button>}</article> : trial ? <article className="flex h-full min-h-[40px] items-center justify-center rounded-md border border-amber-200 bg-amber-50 p-1 text-center text-amber-900 sm:rounded-lg sm:p-1.5"><span className="line-clamp-2 text-[8px] font-extrabold leading-tight sm:text-[10px]">Пробный: {trial.firstName} {trial.lastName}</span></article> : teacherBusy ? (() => { const other = schedule.lessons.find((item) => item.teacherId === selectedTeacher.id && item.day === dayIndex && item.hour === hour && item.studentId !== selectedStudent.id); const owner = other?.studentId ? students.find((entry) => entry.id === other.studentId) : undefined; return <div tabIndex={0} aria-label={other ? `Занято: ${other.title}${owner ? `, ${owner.firstName} ${owner.lastName}` : ''}` : 'Занято'} className="group/glass relative flex h-full min-h-[40px] items-center justify-center rounded-md bg-slate-100 px-0.5 text-center text-[8px] font-semibold leading-tight text-slate-500 outline-none transition hover:bg-sky-100/60 hover:ring-1 hover:ring-sky-300/70 focus-visible:ring-2 focus-visible:ring-sky-400 sm:rounded-lg sm:px-1 sm:text-[10px]">Занят<div role="tooltip" className="pointer-events-none invisible absolute left-1/2 top-1/2 z-30 w-max max-w-[190px] -translate-x-1/2 -translate-y-1/2 scale-95 rounded-xl border border-white/80 bg-white/40 px-2.5 py-1.5 text-center opacity-0 shadow-[0_10px_32px_rgba(30,64,175,0.28)] backdrop-blur-md backdrop-saturate-150 transition duration-150 group-hover/glass:visible group-hover/glass:scale-100 group-hover/glass:opacity-100 group-focus-visible/glass:visible group-focus-visible/glass:scale-100 group-focus-visible/glass:opacity-100"><p className="line-clamp-3 break-words text-[10px] font-extrabold leading-tight text-blue-950 sm:text-xs">{other?.title || 'Урок'}</p>{owner && <p className="mt-0.5 truncate text-[9px] font-semibold text-blue-900/70 sm:text-[10px]">{owner.firstName} {owner.lastName}</p>}</div></div>; })() : <button type="button" disabled={studentLessons.length >= teacherScheduleTarget} onClick={() => { setScheduleSlot({ day: dayIndex, hour }); setScheduleTitle(''); setError(''); setSuccess(''); }} className="flex h-full min-h-[40px] w-full items-center justify-center rounded-md border border-dashed border-transparent text-muted/50 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"><Plus className="h-3.5 w-3.5" /><span className="sr-only">Добавить урок: {day}, {hour}:00</span></button>}
                    </div>; })}</div>)}
                  </div></div>
                  <p className="mt-3 text-xs text-muted">Преподаватель: <strong>{selectedTeacher.firstName} {selectedTeacher.lastName}</strong> · Уроки сохраняются с привязкой к выбранному ученику и его преподавателю.</p>
                </>
              )}
            </section>
          ) : activeView === 'settings' ? (
            <div className="grid max-w-3xl gap-6">
              <TeacherLinkCard link={teacherLink} notice={teacherNotice} onLinked={(link) => { setTeacherLink(link); setTeacherNotice(''); setTeacherOpen(true); }} onUnlink={() => { setTeacherLink(null); setTeacherOpen(false); setTeacherNotice(''); }} onOpen={() => void openTeacher()} />
              <section className="admin-card rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-4 flex items-center gap-3"><span className="rounded-xl bg-primary-light p-2.5 text-primary">{darkTheme ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}</span><div><h2 className="font-display text-lg font-extrabold">Оформление</h2><p className="text-sm text-muted">Настройте внешний вид панели для этого браузера.</p></div></div>
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border p-4"><span><strong className="block">Тёмная тема</strong><span className="text-sm text-muted">{darkTheme ? 'Включена' : 'Выключена'}</span></span><button type="button" role="switch" aria-checked={darkTheme} onClick={toggleAdminTheme} className={`relative h-7 w-12 rounded-full transition ${darkTheme ? 'bg-blue-600' : 'bg-slate-300'}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${darkTheme ? 'left-6' : 'left-1'}`} /></button></div>
              </section>
              <section className="admin-card rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5 flex items-center gap-3"><span className="rounded-xl bg-primary-light p-2.5 text-primary"><KeyRound className="h-5 w-5" /></span><div><h2 className="font-display text-lg font-extrabold">Смена пароля</h2><p className="text-sm text-muted">Подтвердите текущий пароль и задайте новый.</p></div></div>
                <form onSubmit={changeAdminPassword} className="space-y-4">
                  <label className="block space-y-1.5 text-sm font-bold">Текущий пароль<input required type="password" autoComplete="current-password" value={currentAdminPassword} onChange={(event) => setCurrentAdminPassword(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" /></label>
                  <label className="block space-y-1.5 text-sm font-bold">Новый пароль<input required type="password" autoComplete="new-password" minLength={8} maxLength={128} value={newAdminPassword} onChange={(event) => setNewAdminPassword(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" /><span className="block text-xs font-normal text-muted">От 8 до 128 символов.</span></label>
                  <label className="block space-y-1.5 text-sm font-bold">Повторите новый пароль<input required type="password" autoComplete="new-password" minLength={8} maxLength={128} value={confirmAdminPassword} onChange={(event) => setConfirmAdminPassword(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" /></label>
                  {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
                  {success && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">{success}</p>}
                  <button type="submit" disabled={saving} className="clay-btn flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-display text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-60"><KeyRound className="h-4 w-4" />{saving ? 'Сохраняем…' : 'Сменить пароль'}</button>
                </form>
              </section>
              <AdminTelegramCard />
            </div>
          ) : (
          <section className="admin-card w-full rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3"><span className="rounded-xl bg-primary-light p-2.5 text-primary">{roleIcon(activeRole)}</span><div><h2 className="font-display text-lg font-extrabold">Список: {ROLE_LABELS[activeRole].toLowerCase()}</h2><p className="text-sm text-muted">Найдено: {visibleAccounts.length}</p></div></div>
              {activeView !== 'withdrawn' && <button type="button" onClick={openCreateAccount} className="clay-btn flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-display text-sm font-bold text-white hover:bg-primary-dark"><Plus className="h-5 w-5" /> Добавить</button>}
            </div>
            <div className={`mb-5 grid grid-cols-1 gap-4 ${activeRole === 'student' ? 'xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center' : ''}`}>
              <div className={`relative w-full ${activeRole === 'student' ? 'min-w-0' : 'min-w-64 max-w-xl flex-1'}`}><Search className="absolute left-3 top-3 h-4 w-4 text-muted" /><input value={search} onChange={(event) => setSearch(event.target.value)} className="admin-input w-full rounded-xl border border-border bg-primary-light py-2.5 pl-10 pr-3 text-sm focus:border-primary focus:outline-none" placeholder={`Поиск ${activeView === 'withdrawn' ? 'выбывшего ученика' : activeRole === 'student' ? 'ученика' : activeRole === 'parent' ? 'родителя' : 'преподавателя'} по имени`} /></div>
              {activeRole === 'student' && <div className="flex flex-wrap items-center gap-2 xl:justify-end"><span className="mr-1 text-sm font-bold text-muted">Класс:</span>{STUDENT_GRADES.map((grade) => { const value = `${grade} класс`; const checked = selectedClasses.includes(value); return <label key={grade} className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition ${checked ? 'border-primary bg-primary text-white' : 'border-border bg-primary-light text-muted hover:border-primary'}`}><input type="checkbox" className="sr-only" checked={checked} onChange={() => setSelectedClasses((current) => checked ? current.filter((item) => item !== value) : [...current, value])} />{grade} класс</label>; })}{selectedClasses.length > 0 && <button type="button" onClick={() => setSelectedClasses([])} className="px-2 text-xs font-bold text-primary">Сбросить</button>}</div>}
            </div>
            {success && <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">{success}</p>}
            {error && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
              {loading ? <p className="py-16 text-center text-sm text-muted">Загружаем список…</p> : visibleAccounts.length ? (
              <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[860px] border-collapse text-left text-sm"><thead className="bg-primary-light text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-3">Имя и фамилия</th><th className="px-4 py-3">Телефон</th>{activeRole === 'student' && <><th className="px-4 py-3">Класс</th><th className="px-4 py-3">Предметы</th><th className="px-4 py-3">Преподаватель</th><th className="px-4 py-3">STID</th></>}{activeRole === 'parent' && <><th className="px-4 py-3">Дети</th><th className="px-4 py-3">STID</th></>}<th className="px-4 py-3 text-right">Действия</th></tr></thead><tbody>{visibleAccounts.map((account) => <tr key={account.id} className={`border-t border-border hover:bg-primary-light/50 ${account.vacation ? 'bg-slate-100 text-slate-400 opacity-70 grayscale' : ''}`}><td className="px-4 py-3 font-bold">{activeRole === 'teacher' ? <button type="button" onClick={() => { setSelectedTeacherSchedule(account); setDraggedLessonId(null); setError(''); setSuccess(''); }} className="rounded px-1 py-0.5 text-left font-bold text-primary hover:underline">{account.firstName} {account.lastName}</button> : <>{`${account.firstName} ${account.lastName}`}{account.vacation && <span className="ml-2 whitespace-nowrap rounded-full bg-slate-300 px-2 py-0.5 text-xs font-bold text-slate-700">На каникулах</span>}</>}</td><td className="px-4 py-3 text-muted">{account.phone}</td>{activeRole === 'student' && <><td className="px-4 py-3">{account.studentClass || '—'}</td><td className="px-4 py-3"><div className="flex flex-wrap gap-1">{(account.subjects?.length ? account.subjects : DEFAULT_SUBJECTS).map((id) => <span key={id} className="rounded-full bg-primary-light px-2 py-0.5 text-xs font-bold text-primary">{SUBJECT_LIST.find((x) => x.id === id)?.name || id}</span>)}</div></td><td className="px-4 py-3">{account.teacher ? `${account.teacher.firstName} ${account.teacher.lastName}` : <span className="text-amber-600">Не назначен</span>}</td><td className="px-4 py-3"><StidBadge stid={account.stid} linked={account.telegramLinked} accountId={account.id} onChanged={() => void loadAccounts?.()} /></td></>}{activeRole === 'parent' && <td className="max-w-sm px-4 py-3 text-muted">{account.children.map((child) => `${child.firstName} ${child.lastName}`).join(', ') || '—'}</td>}{activeRole === 'parent' && <td className="px-4 py-3"><StidBadge stid={account.stid} linked={account.telegramLinked} accountId={account.id} onChanged={() => void loadAccounts?.()} /></td>}<td className="px-4 py-3"><div className="flex justify-end gap-2">{(account.role === 'student' || account.role === 'parent' || account.role === 'teacher') && activeView !== 'withdrawn' && <button type="button" onClick={() => { setMessageTarget(account); setMessageBody(''); setError(''); }} title="Написать сообщение" aria-label={`Написать ${account.firstName} ${account.lastName}`} className="rounded-lg border border-border p-2 text-blue-600 hover:bg-blue-50"><MessageCircle className="h-4 w-4" /></button>}{account.role === 'teacher' && <button type="button" onClick={() => setPayrollTeacher(account)} title="Зарплата и нагрузка" aria-label={`Зарплата ${account.firstName} ${account.lastName}`} className="rounded-lg border border-border p-2 text-emerald-600 hover:bg-emerald-50"><Banknote className="h-4 w-4" /></button>}{account.role === 'student' && activeView !== 'withdrawn' && <button type="button" onClick={() => { setVacationTarget(account); setError(''); setSuccess(''); }} title={account.vacation ? 'Вернуть с каникул' : 'Отправить на каникулы'} aria-label={`${account.vacation ? 'Вернуть с каникул' : 'Отправить на каникулы'}: ${account.firstName} ${account.lastName}`} className={`rounded-lg border border-border p-2 ${account.vacation ? 'text-emerald-600 hover:bg-emerald-50' : 'text-slate-600 hover:bg-slate-100'}`}>{account.vacation ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}</button>}<button type="button" onClick={() => openEditAccount(account)} title="Редактировать" aria-label={`Редактировать ${account.firstName} ${account.lastName}`} className="rounded-lg border border-border p-2 text-primary hover:bg-primary-light"><Pencil className="h-4 w-4" /></button>{activeView === 'withdrawn' ? <button type="button" onClick={() => restoreStudent(account)} title="Вернуть в список учеников" aria-label={`Вернуть ${account.firstName} ${account.lastName}`} className="rounded-lg border border-emerald-200 p-2 text-emerald-600 hover:bg-emerald-50"><RotateCcw className="h-4 w-4" /></button> : <button type="button" onClick={() => setDeleteTarget(account)} title={account.role === 'student' ? 'Переместить в выбывшие' : 'Удалить'} aria-label={account.role === 'student' ? `Переместить ${account.firstName} ${account.lastName} в выбывшие` : `Удалить ${account.firstName} ${account.lastName}`} className="rounded-lg border border-rose-200 p-2 text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button>}</div></td></tr>)}</tbody></table></div>
            ) : <div className="rounded-xl border border-dashed border-border px-4 py-16 text-center"><span className="mx-auto mb-3 block w-fit rounded-full bg-primary-light p-3 text-primary">{roleIcon(activeRole)}</span><p className="font-bold">{roleAccounts.length ? 'Ничего не найдено' : 'Аккаунтов пока нет'}</p><p className="mt-1 text-sm text-muted">{roleAccounts.length ? 'Измените поисковый запрос или фильтры.' : 'Нажмите «Добавить», чтобы создать первый аккаунт.'}</p></div>}
          </section>
          )}
          {showTrialModal && (
            <div className="admin-modal fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowTrialModal(false); }}>
              <section role="dialog" aria-modal="true" aria-labelledby="trial-modal-title" className="admin-card my-auto max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-border bg-white p-5 shadow-2xl sm:p-7">
                <div className="mb-5 flex items-center gap-3"><span className="rounded-xl bg-blue-100 p-2.5 text-blue-700"><UserPlus className="h-5 w-5" /></span><div><h2 id="trial-modal-title" className="font-display text-xl font-extrabold">{editingTrialId ? 'Перенести пробный урок' : 'Создать пробный урок'}</h2><p className="text-sm text-muted">Аккаунт ученика активируется сразу после назначения. Логин — контакт родителя, пароль — test2026.</p></div></div>
                <form onSubmit={createTrialLesson} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2"><label className="block space-y-1.5 text-sm font-bold">Имя<input autoFocus required maxLength={80} value={trialFirstName} onChange={(event) => setTrialFirstName(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" /></label><label className="block space-y-1.5 text-sm font-bold">Фамилия <span className="font-normal text-muted">(необязательно)</span><input maxLength={80} value={trialLastName} onChange={(event) => setTrialLastName(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" /></label></div>
                  <label className="block space-y-1.5 text-sm font-bold">Класс<select required value={trialClass} onChange={(event) => setTrialClass(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none">{STUDENT_GRADES.map((grade) => <option key={grade} value={`${grade} класс`}>{grade} класс</option>)}</select></label>
                  <label className="block space-y-1.5 text-sm font-bold">Контакт родителя<input required type="tel" autoComplete="tel" value={trialParentPhone} onChange={(event) => setTrialParentPhone(event.target.value)} placeholder="+7 700 000 00 00" className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" /></label>
                  <label className="block space-y-1.5 text-sm font-bold">Описание занятия<textarea maxLength={1000} rows={2} value={trialLessonDescription} onChange={(event) => setTrialLessonDescription(event.target.value)} placeholder="Необязательно" className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal" /></label><label className="block space-y-1.5 text-sm font-bold">Преподаватель<select required value={trialTeacherId} onChange={(event) => { setTrialTeacherId(event.target.value); setTrialSlot(''); }} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none"><option value="">Выберите преподавателя</option>{teachers.map((teacher) => <option key={teacher.id} value={teacher.id}>{teacher.firstName} {teacher.lastName}</option>)}</select></label>
                  <fieldset disabled={!trialTeacherId} className="min-w-0 space-y-2"><legend className="text-sm font-bold">Выберите свободный слот</legend><p className="text-xs text-muted">Понедельник–воскресенье, 08:00–22:00. Занятые часы отмечены и недоступны.</p><div className="w-full min-w-0 overflow-hidden rounded-xl border border-border"><div className="w-full min-w-0"><div className="grid w-full min-w-0 grid-cols-[44px_repeat(7,minmax(0,1fr))] border-b border-border bg-primary-light text-[10px] font-extrabold text-muted"><div className="truncate p-1.5 sm:p-2">Время</div>{SCHEDULE_DAYS.map((day) => <div key={day} className="min-w-0 truncate border-l border-border p-1.5 sm:p-2">{day.slice(0, 3)}</div>)}</div>{SCHEDULE_HOURS.map((hour) => <div key={hour} className="grid min-h-9 w-full min-w-0 grid-cols-[44px_repeat(7,minmax(0,1fr))] border-b border-border last:border-0"><div className="whitespace-nowrap p-1.5 text-[9px] font-bold text-muted sm:p-2 sm:text-[10px]">{String(hour).padStart(2, '0')}:00</div>{SCHEDULE_DAYS.map((day, dayIndex) => { const value = `${dayIndex}:${hour}`; const selected = trialSlot === value; const taken = trialTeacherId && isTrialSlotTaken(dayIndex, hour); return <button key={day} type="button" disabled={!trialTeacherId || Boolean(taken)} aria-pressed={selected} aria-label={`${day}, ${hour}:00${taken ? ', занято' : ''}`} onClick={() => setTrialSlot(value)} className={`min-w-0 truncate border-l border-border px-0.5 py-1 text-[8px] font-bold transition sm:px-1 sm:text-[9px] ${selected ? 'bg-primary text-white' : taken ? 'cursor-not-allowed bg-slate-100 text-slate-400' : 'text-muted hover:bg-blue-50 hover:text-primary'}`}>{selected ? 'Выбрано' : taken ? 'Занято' : <Plus className="mx-auto h-3 w-3" />}</button>; })}</div>)}</div></div></fieldset>
                  {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
                  <div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setShowTrialModal(false)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted hover:bg-primary-light">Отмена</button><button type="submit" disabled={saving || !trialTeacherId || !trialSlot} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-60">{saving ? 'Сохраняем…' : editingTrialId ? 'Сохранить перенос' : 'Создать пробный урок'}</button></div>
                </form>
              </section>
            </div>
          )}
          {selectedTeacherSchedule && (
            <div className="admin-modal fixed inset-0 z-[115] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) { setSelectedTeacherSchedule(null); setDraggedLessonId(null); } }}>
              <section role="dialog" aria-modal="true" aria-labelledby="teacher-schedule-title" className="admin-card my-auto w-full max-w-7xl rounded-2xl border border-border bg-white p-5 shadow-2xl sm:p-7">
                <div className="mb-5 flex items-start justify-between gap-4"><div><p className="text-sm font-bold text-primary">Расписание преподавателя</p><h2 id="teacher-schedule-title" className="font-display text-2xl font-extrabold">{selectedTeacherSchedule.firstName} {selectedTeacherSchedule.lastName}</h2><p className="text-sm text-muted">Регулярные занятия учеников, пробные уроки и занятые слоты · 08:00–22:00</p></div><button type="button" onClick={() => { setSelectedTeacherSchedule(null); setDraggedLessonId(null); }} aria-label="Закрыть расписание" className="rounded-lg p-2 text-muted hover:bg-primary-light"><X className="h-5 w-5" /></button></div>
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted"><span className="inline-flex items-center gap-1"><Plus className="h-3.5 w-3.5" /> Нажмите на «+» в свободном слоте, чтобы занять его</span><span className="ml-auto inline-flex items-center gap-1"><GripVertical className="h-3.5 w-3.5" /> Перетащите урок ученика (или нажмите на него и выберите свободный слот), чтобы перенести</span></div>
                {error && <p role="alert" className="mb-3 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
                {success && <p role="status" className="mb-3 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">{success}</p>}
                <div className="max-h-[70vh] overflow-auto rounded-xl border border-border"><table className="w-full min-w-[980px] border-collapse text-left text-xs"><thead className="sticky top-0 z-10 bg-primary-light text-muted"><tr><th className="sticky left-0 z-20 bg-primary-light px-3 py-3">Время</th>{SCHEDULE_DAYS.map((day) => <th key={day} className="border-l border-border px-3 py-3">{day}</th>)}</tr></thead><tbody>{SCHEDULE_HOURS.map((hour) => <tr key={hour} className="border-t border-border"><th className="sticky left-0 bg-primary-light px-3 py-3 font-bold text-muted">{String(hour).padStart(2, '0')}:00</th>{SCHEDULE_DAYS.map((day, dayIndex) => {
                  const regularLessons = schedule.lessons.filter((lesson) => lesson.teacherId === selectedTeacherSchedule.id && lesson.day === dayIndex && lesson.hour === hour);
                  const trialSlotLessons = activeTrialsInSlot<TrialLesson>(trialLessons, selectedTeacherSchedule.id, dayIndex, hour).filter((lesson) => !trialHasEnded(lesson));
                  const makeupSlotLessons = makeupLessons.filter((mk) => mk.teacherId === selectedTeacherSchedule.id && mk.day === dayIndex && mk.hour === hour && new Date(mk.endsAt).getTime() > Date.now());
                  const slotFree = !regularLessons.length && !trialSlotLessons.some(isActiveTrial) && !makeupSlotLessons.length;
                  return <td key={day} onDragOver={(event) => { if (draggedLessonId && slotFree) event.preventDefault(); }} onDrop={(event) => { event.preventDefault(); if (draggedLessonId) void moveScheduledLesson(draggedLessonId, dayIndex, hour); setDraggedLessonId(null); }} className={`min-w-36 border-l border-border p-2 align-top transition ${draggedLessonId && slotFree ? 'bg-blue-50/70' : ''}`}><div className="space-y-1.5">{regularLessons.map((lesson) => {
                    const isBlock = lesson.kind === 'block';
                    const student = accounts.find((account) => account.id === lesson.studentId);
                    const picked = draggedLessonId === lesson.id;
                    return <div key={lesson.id} draggable={!saving} onDragStart={() => setDraggedLessonId(lesson.id)} onDragEnd={() => setDraggedLessonId(null)} onClick={() => setDraggedLessonId(picked ? null : lesson.id)} className={`teacher-schedule-slot cursor-grab rounded-lg p-2 active:cursor-grabbing ${isBlock ? 'bg-slate-100 text-slate-700' : student?.vacation ? 'bg-slate-200 text-slate-500 grayscale' : 'bg-blue-50'} ${picked ? 'ring-2 ring-primary' : ''}`}><div className="flex items-start justify-between gap-1"><strong className={`block min-w-0 break-words ${isBlock ? '' : student?.vacation ? 'text-slate-500' : 'text-blue-900'}`}>{isBlock ? lesson.title : student ? `${student.firstName} ${student.lastName}` : lesson.title}</strong>{isBlock && <button type="button" disabled={saving} onClick={(event) => { event.stopPropagation(); void removeScheduledLesson(lesson.id); }} title="Освободить слот" aria-label={`Освободить слот: ${lesson.title}`} className="shrink-0 rounded p-0.5 text-slate-500 hover:bg-rose-100 hover:text-rose-600"><Trash className="h-3 w-3" /></button>}</div><span className={`text-[10px] ${isBlock || student?.vacation ? 'text-slate-500' : 'text-blue-700'}`}>{isBlock ? 'Занято' : student?.vacation ? 'На каникулах' : student?.studentClass || lesson.title || 'Ученик'}</span></div>;
                  })}{trialSlotLessons.map((lesson) => <div key={lesson.id} className={`teacher-schedule-slot rounded-lg p-2 ${lesson.status === 'no_show' ? 'bg-rose-50' : lesson.status === 'enrolled' ? 'bg-emerald-50' : 'bg-amber-50'}`}><strong className="block">{lesson.firstName} {lesson.lastName}</strong><span className="block text-[10px]">Пробный · {lesson.studentClass}</span><span className="block text-[10px] font-bold">{lesson.status === 'no_show' ? 'Не пришёл' : lesson.status === 'attended' ? 'Пришёл' : lesson.status === 'enrolled' ? 'Записался' : lesson.status === 'declined' ? 'Отказ' : 'Назначен'}</span></div>)}{makeupSlotLessons.map((mk) => <div key={mk.id} className="teacher-schedule-slot rounded-lg bg-violet-50 p-2"><strong className="block">{mk.studentName}</strong><span className="block text-[10px]">Отработка · {mk.studentClass}</span><span className="block text-[10px] font-bold text-violet-800">{mk.date.slice(8, 10)}.{mk.date.slice(5, 7)}</span></div>)}{slotFree && <button type="button" disabled={saving} onClick={() => { if (draggedLessonId) { void moveScheduledLesson(draggedLessonId, dayIndex, hour); setDraggedLessonId(null); } else { setTeacherBlockSlot({ day: dayIndex, hour }); setTeacherBlockTitle(''); setError(''); setSuccess(''); } }} className="flex min-h-[34px] w-full items-center justify-center rounded-lg border border-dashed border-border text-muted/60 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-40"><Plus className="h-4 w-4" /><span className="sr-only">{draggedLessonId ? 'Перенести сюда' : 'Занять слот'}: {day}, {hour}:00</span></button>}</div></td>;
                })}</tr>)}</tbody></table></div>
                <p className="mt-3 text-xs text-muted">Перенос урока меняет расписание ученика, и новое время сразу появляется в кабинетах преподавателя, ученика и родителя.</p>
              </section>
            </div>
          )}
          {selectedTeacherSchedule && teacherBlockSlot && (
            <div className="admin-modal fixed inset-0 z-[125] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setTeacherBlockSlot(null); }}>
              <section role="dialog" aria-modal="true" aria-labelledby="teacher-block-title" className="admin-card w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-2xl"><div className="mb-4 flex items-center gap-3"><span className="rounded-xl bg-slate-100 p-2.5 text-slate-700"><Clock3 className="h-5 w-5" /></span><div><h2 id="teacher-block-title" className="font-display text-xl font-extrabold">Занять слот</h2><p className="text-sm text-muted">{selectedTeacherSchedule.firstName} {selectedTeacherSchedule.lastName} · {SCHEDULE_DAYS[teacherBlockSlot.day]}, {String(teacherBlockSlot.hour).padStart(2, '0')}:00–{String(teacherBlockSlot.hour + 1).padStart(2, '0')}:00</p></div></div><form onSubmit={createTeacherBlock} className="space-y-4"><label className="block space-y-1.5 text-sm font-bold">Чем занят этот час<input autoFocus required maxLength={100} value={teacherBlockTitle} onChange={(event) => setTeacherBlockTitle(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" placeholder="Название действия" /></label>{error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}<div className="flex justify-end gap-3"><button type="button" onClick={() => setTeacherBlockSlot(null)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted hover:bg-primary-light">Отмена</button><button type="submit" disabled={saving || !teacherBlockTitle.trim()} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-60">Занять</button></div></form></section>
            </div>
          )}
          {confirmMoveTrial && (
            <div className="admin-modal fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setConfirmMoveTrial(null); }}>
              <section role="alertdialog" aria-modal="true" aria-labelledby="move-trial-title" className="admin-card w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-2xl"><span className="mb-4 inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700"><ArrowRight className="h-6 w-6" /></span><h2 id="move-trial-title" className="font-display text-xl font-extrabold">Перенести пробный урок?</h2><p className="mt-2 text-sm text-muted">Урок для {confirmMoveTrial.firstName} {confirmMoveTrial.lastName} будет отмечен как прошедший и появится во вкладке «Прошедшие пробные».</p><div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setConfirmMoveTrial(null)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted hover:bg-primary-light">Отмена</button><button type="button" onClick={() => { const lesson = confirmMoveTrial; setConfirmMoveTrial(null); void moveTrialToPast(lesson); }} className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700">Подтвердить</button></div></section>
            </div>
          )}
          {selectedTrial && (
            <div className="admin-modal fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedTrial(null); }}>
              <section role="dialog" aria-modal="true" aria-labelledby="past-trial-title" className="admin-card my-auto w-full max-w-lg rounded-2xl border border-border bg-white p-6 shadow-2xl">
                <div className="mb-5 flex items-center gap-3"><span className="rounded-xl bg-blue-100 p-2.5 text-blue-700"><UserPlus className="h-5 w-5" /></span><div><h2 id="past-trial-title" className="font-display text-xl font-extrabold">Результат пробного урока</h2><p className="text-sm text-muted">Урок завершён по времени Астаны</p></div></div>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-xl bg-primary-light p-4 text-sm"><dt className="text-muted">Имя</dt><dd className="font-bold">{selectedTrial.firstName} {selectedTrial.lastName}</dd><dt className="text-muted">Класс</dt><dd className="font-bold">{selectedTrial.studentClass}</dd><dt className="text-muted">Контакт родителя</dt><dd className="font-bold">{selectedTrial.parentPhone}</dd><dt className="text-muted">Преподаватель</dt><dd className="font-bold">{selectedTrial.teacher?.firstName} {selectedTrial.teacher?.lastName}</dd><dt className="text-muted">Время (Астана)</dt><dd className="font-bold">{new Date(selectedTrial.scheduledAt).toLocaleString('ru-KZ', { timeZone: 'Asia/Almaty', weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</dd>{selectedTrial.status === 'no_show' && <><dt className="text-muted">Результат</dt><dd className="font-bold text-rose-700">Ученик не пришёл</dd></>}{selectedTrial.status === 'declined' && <><dt className="text-muted">Причина отказа</dt><dd className="font-bold">{selectedTrial.declineReason}</dd></>}</dl>
                {error && <p role="alert" className="mt-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
                {showTrialDeclineForm ? <div className="mt-5 space-y-3"><p className="text-sm font-bold">Укажите причину отказа</p>{['Не подошло расписание', 'Не устроила стоимость', 'Передумали или пока неактуально', 'Выбрали другой учебный центр', 'Не удалось связаться или ученик не пришёл', 'Другое'].map((reason) => <label key={reason} className="flex cursor-pointer items-center gap-2 text-sm"><input type="radio" name="trial-decline-reason" value={reason} checked={trialDeclineReason === reason} onChange={() => setTrialDeclineReason(reason)} className="accent-primary" />{reason}</label>)}{trialDeclineReason === 'Другое' && <textarea rows={3} maxLength={500} value={trialOtherReason} onChange={(event) => setTrialOtherReason(event.target.value)} placeholder="Укажите причину" className="admin-input w-full rounded-xl border-2 border-border bg-primary-light p-3 text-sm focus:border-primary focus:outline-none" />}<div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setShowTrialDeclineForm(false)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted">Назад</button><button type="button" disabled={saving || !trialDeclineReason || (trialDeclineReason === 'Другое' && !trialOtherReason.trim())} onClick={() => void finishTrial('declined')} className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50">{saving ? 'Сохраняем…' : 'Подтвердить отказ'}</button></div></div> : <div className="mt-6 flex flex-wrap justify-end gap-3">{selectedTrial.status === 'no_show' && <button type="button" onClick={() => { const lesson = selectedTrial; setSelectedTrial(null); openTrialEditor(lesson); }} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-primary hover:bg-primary-light">Редактировать</button>}{!['declined', 'no_show'].includes(selectedTrial.status) && <button type="button" onClick={() => setShowTrialDeclineForm(true)} className="rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-bold text-rose-700 hover:bg-rose-50">Отказ</button>}<button type="button" disabled={saving} onClick={() => void finishTrial('enrolled')} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-50">{saving ? 'Создаём…' : 'Записался'}</button></div>}
              </section>
            </div>
          )}
          {scheduleSlot && (
            <div className="admin-modal fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setScheduleSlot(null); }}>
              <section role="dialog" aria-modal="true" aria-labelledby="schedule-modal-title" className="admin-card w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-2xl"><div className="mb-4 flex items-center gap-3"><span className="rounded-xl bg-blue-100 p-2.5 text-blue-700"><CalendarDays className="h-5 w-5" /></span><div><h2 id="schedule-modal-title" className="font-display text-xl font-extrabold">Новый урок</h2><p className="text-sm text-muted">{SCHEDULE_DAYS[scheduleSlot.day]}, {String(scheduleSlot.hour).padStart(2, '0')}:00–{String(scheduleSlot.hour + 1).padStart(2, '0')}:00</p></div></div><form onSubmit={createScheduledLesson} className="space-y-4"><label className="block space-y-1.5 text-sm font-bold">Название урока или группы<input autoFocus required maxLength={100} value={scheduleTitle} onChange={(event) => setScheduleTitle(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" placeholder="Например: Математика, 7 класс" /></label><p className="text-sm text-muted">Ученик: <strong>{selectedStudent?.firstName} {selectedStudent?.lastName}</strong><br />Преподаватель: <strong>{selectedTeacher?.firstName} {selectedTeacher?.lastName}</strong></p>{error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}<div className="flex justify-end gap-3"><button type="button" onClick={() => setScheduleSlot(null)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted hover:bg-primary-light">Отмена</button><button type="submit" disabled={saving} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-60">Добавить урок</button></div></form></section>
            </div>
          )}
          {showAccountModal && (
            <div className="admin-modal fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowAccountModal(false); }}>
              <section role="dialog" aria-modal="true" aria-labelledby="account-modal-title" className="admin-card my-auto w-full max-w-2xl rounded-2xl border border-border bg-white shadow-2xl">
                <header className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-7"><div className="flex items-center gap-3"><span className="rounded-xl bg-primary-light p-2.5 text-primary">{roleIcon(activeRole)}</span><div><h2 id="account-modal-title" className="font-display text-xl font-extrabold">{editingAccountId ? 'Редактировать аккаунт' : `Новый аккаунт: ${ROLE_LABELS[activeRole].toLowerCase()}`}</h2><p className="text-xs text-muted">Логин — номер телефона</p></div></div><button type="button" onClick={() => setShowAccountModal(false)} aria-label="Закрыть" className="rounded-lg p-2 text-muted hover:bg-primary-light"><X className="h-5 w-5" /></button></header>
                <form onSubmit={saveAccount} className="max-h-[calc(100vh-8rem)] space-y-4 overflow-y-auto p-5 sm:p-7">
                  {trialConversionInfo && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{trialConversionInfo}</p>}
                  <div className="grid gap-4 sm:grid-cols-2"><label className="space-y-1.5 text-sm font-bold">Имя<input required maxLength={80} value={firstName} onChange={(event) => setFirstName(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" /></label><label className="space-y-1.5 text-sm font-bold">Фамилия <span className="font-normal text-muted">(необязательно)</span><input maxLength={80} value={lastName} onChange={(event) => setLastName(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" /></label></div>
                  <label className="block space-y-1.5 text-sm font-bold">Номер телефона<input required type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" placeholder="+7 700 000 00 00" /></label>
                  <label className="block space-y-1.5 text-sm font-bold">{editingAccountId ? 'Новый пароль (необязательно)' : 'Пароль'}<input required={!editingAccountId} type="password" autoComplete="new-password" minLength={8} maxLength={128} value={password} onChange={(event) => setPassword(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" placeholder={editingAccountId ? 'Оставьте пустым, чтобы не менять' : 'Минимум 8 символов'} /></label>
                  {activeRole === 'student' && <><fieldset className="space-y-1.5 text-sm font-bold"><legend className="mb-1.5">Предметы</legend><div className="flex flex-wrap gap-2">{SUBJECT_LIST.map((item) => { const on = subjects.includes(item.id); return <label key={item.id} className={`flex cursor-pointer select-none items-center gap-2 rounded-xl border-2 px-3 py-2 text-sm font-bold transition ${on ? 'border-primary bg-primary text-white' : 'border-border bg-primary-light text-slate-700 hover:border-primary/60'}`}><input type="checkbox" className="sr-only" checked={on} onChange={() => setSubjects((cur) => (cur.includes(item.id) ? cur.filter((x) => x !== item.id) : [...cur, item.id]))} />{on && <Check className="h-4 w-4" />}{item.name}</label>; })}</div><p className="text-xs font-normal text-muted">Можно выбрать несколько. Если ничего не выбрано — будет математика.</p></fieldset><label className="block space-y-1.5 text-sm font-bold">Описание занятия<textarea maxLength={1000} rows={2} value={lessonDescription} onChange={(event) => setLessonDescription(event.target.value)} placeholder="Необязательно" className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none" /></label><label className="block space-y-1.5 text-sm font-bold">Класс<select required value={studentClass} onChange={(event) => setStudentClass(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none">{STUDENT_GRADES.map((grade) => <option key={grade}>{grade} класс</option>)}</select></label><label className="block space-y-1.5 text-sm font-bold">Преподаватель<select required value={teacherId} onChange={(event) => setTeacherId(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none"><option value="">Выберите преподавателя</option>{teachers.map((teacher) => <option key={teacher.id} value={teacher.id}>{teacher.firstName} {teacher.lastName}</option>)}</select>{teachers.length === 0 && <span className="block text-xs font-normal text-amber-700">Сначала создайте аккаунт преподавателя.</span>}</label>{editingAccountId && <label className="block space-y-1.5 text-sm font-bold">Родитель<select value={studentParentId} onChange={(event) => setStudentParentId(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light px-3 py-2.5 font-normal focus:border-primary focus:outline-none"><option value="">Не привязан</option>{parents.map((parent) => <option key={parent.id} value={parent.id}>{parent.firstName} {parent.lastName} · {parent.phone}{parent.id === studentParentId ? ' · выбран' : ''}</option>)}</select><span className="block text-xs font-normal text-muted">Сейчас прикреплён: {parents.find((parent) => parent.id === studentParentId) ? `${parents.find((parent) => parent.id === studentParentId)?.firstName} ${parents.find((parent) => parent.id === studentParentId)?.lastName}` : 'родитель не выбран'}.</span></label>}</>}
                  {activeRole === 'parent' && <div className="space-y-2"><div className="flex items-center justify-between"><span className="text-sm font-bold">Привязать детей <span className="text-rose-600">*</span></span><span className="text-xs text-muted">Выбрано: {selectedChildren.length}</span></div><div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-muted" /><input value={childSearch} onChange={(event) => setChildSearch(event.target.value)} className="admin-input w-full rounded-xl border-2 border-border bg-primary-light py-2.5 pl-9 pr-3 text-sm focus:border-primary focus:outline-none" placeholder="Поиск ученика по имени" /></div><div className="max-h-44 space-y-1 overflow-y-auto rounded-xl border border-border p-2">{matchingChildren.length ? matchingChildren.map((child) => <label key={child.id} className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-primary-light"><input type="checkbox" checked={selectedChildren.includes(child.id)} onChange={(event) => setSelectedChildren((current) => event.target.checked ? [...current, child.id] : current.filter((id) => id !== child.id))} className="h-4 w-4 accent-primary" /><span className="min-w-0 flex-1"><strong>{child.firstName} {child.lastName}</strong><span className="ml-2 text-xs text-muted">{child.studentClass}</span></span></label>) : <p className="p-3 text-center text-xs text-muted">{students.length ? 'Ученики не найдены.' : 'Сначала создайте аккаунт ученика.'}</p>}</div></div>}
                  {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
                  <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end"><button type="button" onClick={() => setShowAccountModal(false)} className="rounded-xl border border-border px-5 py-3 text-sm font-bold text-muted hover:bg-primary-light">Отмена</button><button type="submit" disabled={saving || (activeRole === 'parent' && selectedChildren.length === 0) || (activeRole === 'student' && teachers.length === 0)} className="clay-btn rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-60">{saving ? 'Сохраняем…' : editingAccountId ? 'Сохранить изменения' : 'Создать аккаунт'}</button></div>
                </form>
              </section>
            </div>
          )}
          {payrollTeacher && <AdminTeacherPayroll teacherId={payrollTeacher.id} teacherName={`${payrollTeacher.firstName} ${payrollTeacher.lastName}`.trim()} onClose={() => setPayrollTeacher(null)} />}
          {messageTarget && (
            <div className="admin-modal fixed inset-0 z-[105] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setMessageTarget(null); }}>
              <section role="dialog" aria-modal="true" aria-labelledby="message-modal-title" className="admin-card w-full max-w-lg rounded-2xl border border-border bg-white p-6 shadow-2xl">
                <div className="mb-4 flex items-start justify-between gap-4"><div className="flex items-center gap-3"><span className="rounded-xl bg-blue-100 p-2.5 text-blue-700"><MessageCircle className="h-5 w-5" /></span><div><h2 id="message-modal-title" className="font-display text-xl font-extrabold">Новое сообщение</h2><p className="text-sm text-muted">Для {messageTarget.role === 'student' ? 'ученика' : messageTarget.role === 'parent' ? 'родителя' : 'преподавателя'}: {messageTarget.firstName} {messageTarget.lastName}</p></div></div><button type="button" onClick={() => setMessageTarget(null)} aria-label="Закрыть" className="rounded-lg p-2 text-muted hover:bg-primary-light"><X className="h-5 w-5" /></button></div>
                <form onSubmit={sendAdminMessage} className="space-y-4"><label htmlFor="account-message" className="block space-y-1.5 text-sm font-bold">Текст сообщения<textarea id="account-message" autoFocus required maxLength={5000} rows={6} value={messageBody} onChange={(event) => setMessageBody(event.target.value)} className="admin-input w-full resize-y rounded-xl border-2 border-border bg-primary-light p-3 font-normal focus:border-primary focus:outline-none" placeholder="Введите сообщение для личного кабинета" /><span className="block text-right text-xs font-normal text-muted">{messageBody.length}/5000</span></label>{error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}<div className="flex justify-end gap-3"><button type="button" onClick={() => setMessageTarget(null)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted hover:bg-primary-light">Отмена</button><button type="submit" disabled={saving || !messageBody.trim()} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-60">{saving ? 'Отправляем…' : <><Send className="h-4 w-4" /> Отправить</>}</button></div></form>
              </section>
            </div>
          )}
          {vacationTarget && (
            <div className="admin-modal fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !vacationBusy) setVacationTarget(null); }}>
              <section role="alertdialog" aria-modal="true" aria-labelledby="vacation-modal-title" className="admin-card w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-2xl">
                <span className={`mb-4 inline-flex rounded-xl p-3 ${vacationTarget.vacation ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>{vacationTarget.vacation ? <Play className="h-6 w-6" /> : <Pause className="h-6 w-6" />}</span>
                <h2 id="vacation-modal-title" className="font-display text-xl font-extrabold">{vacationTarget.vacation ? 'Вернуть с каникул?' : 'Отправить на каникулы?'}</h2>
                <p className="mt-2 text-sm text-muted">{vacationTarget.vacation ? `Ученик «${vacationTarget.firstName} ${vacationTarget.lastName}» снова будет заниматься по расписанию, а занятия начнут списываться из оплаты.` : `Ученик «${vacationTarget.firstName} ${vacationTarget.lastName}» будет перемещён в конец списка и отмечен как «На каникулах».`}</p>
                {!vacationTarget.vacation && <p className="mt-2 text-xs text-muted">Его занятия в расписании станут серыми, отчёты по ним не потребуются, а оплата списываться не будет. Ученик останется во вкладке «Оплаты». Вернуть его можно кнопкой «Play».</p>}
                <div className="mt-6 flex justify-end gap-3"><button type="button" disabled={vacationBusy} onClick={() => setVacationTarget(null)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted hover:bg-primary-light disabled:opacity-50">Отмена</button><button type="button" disabled={vacationBusy} onClick={() => void confirmVacation()} className={`rounded-xl px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50 ${vacationTarget.vacation ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-700 hover:bg-slate-800'}`}>{vacationBusy ? 'Сохраняем…' : vacationTarget.vacation ? 'Да, вернуть' : 'Да, на каникулы'}</button></div>
              </section>
            </div>
          )}
          {deleteTarget && (
            <div className="admin-modal fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setDeleteTarget(null); }}>
              <section role="alertdialog" aria-modal="true" aria-labelledby="delete-modal-title" className="admin-card w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-2xl"><span className="mb-4 inline-flex rounded-xl bg-rose-50 p-3 text-rose-600"><Trash2 className="h-6 w-6" /></span><h2 id="delete-modal-title" className="font-display text-xl font-extrabold">{deleteTarget.role === 'student' ? 'Переместить в «Выбывшие»?' : 'Удалить аккаунт?'}</h2><p className="mt-2 text-sm text-muted">{deleteTarget.role === 'student' ? `Ученик «${deleteTarget.firstName} ${deleteTarget.lastName}» будет перемещён из активного списка в архив выбывших.` : `Аккаунт «${deleteTarget.firstName} ${deleteTarget.lastName}» будет удалён без возможности восстановления.`}</p>{deleteTarget.role === 'student' && <p className="mt-2 text-xs text-muted">Ученик не сможет войти в профиль, пока находится в архиве. Его можно будет вернуть из вкладки «Выбывшие».</p>}{deleteTarget.role === 'teacher' && <p className="mt-2 text-xs text-muted">К преподавателю не должны быть прикреплены активные ученики.</p>}<div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setDeleteTarget(null)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-muted hover:bg-primary-light">Отмена</button><button type="button" disabled={saving} onClick={confirmDeleteAccount} className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-rose-700 disabled:opacity-60">{saving ? 'Обрабатываем…' : deleteTarget.role === 'student' ? 'Переместить' : 'Удалить'}</button></div></section>
            </div>
          )}
        </section>
      </div>
      <AnimatePresence>
        {teacherOpen && teacherLink && (
          <motion.div key="teacher-panel" className="fixed inset-0 z-[200] overflow-y-auto bg-white"
            initial={{ clipPath: 'circle(0px at 56px 52px)' }} animate={{ clipPath: 'circle(150% at 56px 52px)' }} exit={{ clipPath: 'circle(0px at 56px 52px)' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
            <UserPortalPage expectedRole="teacher" embedded={{ onUnauthorized: () => unlinkTeacher('Сеанс преподавателя завершился. Привяжите панель заново.'), onLogout: () => setTeacherOpen(false), onLogoHold: () => setTeacherOpen(false) }} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
