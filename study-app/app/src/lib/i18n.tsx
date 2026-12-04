// Interface languages: Russian, Uzbek (Latin), English. Screens call t('key'); missing keys fall back to Russian.
// English accounting terms (topic names, Trade receivables…) stay as they are in every language.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { APP, IS_NSBU, IS_SQL } from './variant';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { plural } from './format';

export type Lang = 'ru' | 'uz' | 'en';
export const LANGS: { id: Lang; name: string }[] = [
  { id: 'ru', name: 'Русский' },
  { id: 'uz', name: "O'zbekcha" },
  { id: 'en', name: 'English' },
];

const ru = {
  'tab.today': 'Сегодня',
  'tab.topics': 'Темы',
  'tab.listen': 'Слушать',
  'tab.sql': 'SQL',
  'tab.progress': 'Прогресс',
  'greet.morning': 'Доброе утро',
  'greet.day': 'Добрый день',
  'greet.evening': 'Добрый вечер',
  'home.title': 'Сегодня',
  'mission.day': 'Миссия дня',
  'mission.evening': 'Вечерний вызов',
  'mission.goal': 'Освоим {n} вопросов по теме «{topic}»',
  'mission.progress': '{done} из {n}',
  'mission.start': 'Начать',
  'mission.continue': 'Продолжить',
  'mission.done': 'Миссия выполнена',
  'mission.doneText': 'Цель на сегодня закрыта. Можно отдохнуть или сделать ещё немного.',
  'quick.title': 'Quick Quiz',
  'quick.text': '5 вопросов за 2–3 минуты. Можно бросить в любой момент, всё сохраняется.',
  'quick.button': '5 вопросов',
  'replay.title': 'Работа над ошибками',
  'replay.text': '{n} на повтор сегодня, с новыми цифрами.',
  'replay.none': 'Ошибок на повтор сегодня нет.',
  'replay.button': 'Повторить',
  'session.title': 'Сессия дня',
  'session.text': 'Ошибки, слабая тема и новые вопросы вперемешку, 15–20 минут.',
  'routine.title': 'Настройте свой распорядок',
  'routine.text': '1 минута: приложение подстроит напоминания и задания под ваш день.',
  'routine.button': 'Настроить',
  'exam.title': 'Пробный экзамен',
  'exam.text': '35 + 2 задания, 2 часа, как на CBE. Последний результат: {last}.',
  'exam.none': '35 + 2 задания, 2 часа, как на CBE.',
  'exam.button': 'Начать пробник',
  'ref.title': 'Формулы и словарь',
  'ref.text': '{f} формул и {g} терминов EN → RU с поиском.',
  'ref.search': 'Поиск: термин или формула',
  'ref.formulas': 'Формулы',
  'ref.glossary': 'Словарь',
  'stat.streak': 'Серия',
  'stat.score': 'Прогноз балла',
  'stat.scoreLater': 'после 30 ответов',
  'stat.xp': 'Очки',
  'newbase.title': 'Загрузите новую базу тестов',
  'newbase.text': 'Новых вопросов осталось {n}. Загрузите новый пакет во вкладке «Прогресс».',
  'result.ready': 'Готовность по теме: {a}% → {b}%',
  'lang.title': 'Язык',
  'lang.note': 'Вопросы, теория и карточки переведены полностью. Аудиоуроки есть на русском и английском.',
  'q.easy': 'лёгкий', 'q.mid': 'средний', 'q.hard': 'сложный', 'q.marks': '{n} баллов',
  'q.hint': 'Подсказка', 'q.hideHint': 'Скрыть подсказку', 'q.sure': 'Уверен', 'q.unsure': 'Не уверен',
  'q.check': 'Проверить', 'q.answer': 'Ответить', 'q.right': 'Верно', 'q.wrong': 'Неверно',
  'q.got': '{a} из {b} баллов', 'q.correct': 'Правильный ответ:', 'q.next': 'Дальше',
  back: '← Выйти',
};
type Key = keyof typeof ru;

const uz: Partial<Record<Key, string>> = {
  'tab.today': 'Bugun',
  'tab.topics': 'Mavzular',
  'tab.listen': 'Tinglash',
  'tab.progress': 'Natijalar',
  'greet.morning': 'Xayrli tong',
  'greet.day': 'Xayrli kun',
  'greet.evening': 'Xayrli kech',
  'home.title': 'Bugun',
  'mission.day': 'Kun vazifasi',
  'mission.evening': 'Kechki sinov',
  'mission.goal': '«{topic}» mavzusi bo‘yicha {n} ta savolni o‘zlashtiramiz',
  'mission.progress': '{n} tadan {done} ta',
  'mission.start': 'Boshlash',
  'mission.continue': 'Davom etish',
  'mission.done': 'Vazifa bajarildi',
  'mission.doneText': 'Bugungi maqsad bajarildi. Dam olishingiz yoki yana biroz shug‘ullanishingiz mumkin.',
  'quick.text': '2–3 daqiqada 5 ta savol. Istalgan payt to‘xtatish mumkin, hammasi saqlanadi.',
  'quick.button': '5 ta savol',
  'replay.title': 'Xatolar ustida ishlash',
  'replay.text': 'Bugun takrorlash uchun {n}, yangi raqamlar bilan.',
  'replay.none': 'Bugun takrorlanadigan xato yo‘q.',
  'replay.button': 'Takrorlash',
  'session.title': 'Kun mashg‘uloti',
  'session.text': 'Xatolar, zaif mavzu va yangi savollar aralash, 15–20 daqiqa.',
  'routine.title': 'Kun tartibingizni sozlang',
  'routine.text': '1 daqiqa: eslatmalar va topshiriqlar kuningizga moslashadi.',
  'routine.button': 'Sozlash',
  'exam.title': 'Sinov imtihoni',
  'exam.text': '35 + 2 topshiriq, 2 soat, CBE kabi. Oxirgi natija: {last}.',
  'exam.none': '35 + 2 topshiriq, 2 soat, CBE kabi.',
  'exam.button': 'Boshlash',
  'ref.title': 'Formulalar va lug‘at',
  'ref.text': '{f} ta formula va {g} ta atama, qidiruv bilan.',
  'ref.search': 'Qidiruv: atama yoki formula',
  'ref.formulas': 'Formulalar',
  'ref.glossary': 'Lug‘at',
  'stat.streak': 'Ketma-ketlik',
  'stat.score': 'Ball bashorati',
  'stat.scoreLater': '30 ta javobdan keyin',
  'stat.xp': 'Ochkolar',
  'newbase.title': 'Yangi test bazasini yuklang',
  'newbase.text': 'Yangi savollar {n} ta qoldi. «Natijalar» bo‘limida yangi paket yuklang.',
  'result.ready': 'Mavzu bo‘yicha tayyorgarlik: {a}% → {b}%',
  'lang.title': 'Til',
  'lang.note': 'Savollar, nazariya va kartochkalar to‘liq tarjima qilingan. Audiodarslar rus va ingliz tilida.',
  'q.easy': 'oson', 'q.mid': 'o‘rta', 'q.hard': 'qiyin', 'q.marks': '{n} ball',
  'q.hint': 'Maslahat', 'q.hideHint': 'Maslahatni yashirish', 'q.sure': 'Ishonchim komil', 'q.unsure': 'Ishonchim yo‘q',
  'q.check': 'Tekshirish', 'q.answer': 'Javob berish', 'q.right': 'To‘g‘ri', 'q.wrong': 'Noto‘g‘ri',
  'q.got': '{b} balldan {a}', 'q.correct': 'To‘g‘ri javob:', 'q.next': 'Keyingisi',
  back: '← Chiqish',
};

const en: Partial<Record<Key, string>> = {
  'tab.today': 'Today',
  'tab.topics': 'Topics',
  'tab.listen': 'Listen',
  'tab.progress': 'Progress',
  'greet.morning': 'Good morning',
  'greet.day': 'Good afternoon',
  'greet.evening': 'Good evening',
  'home.title': 'Today',
  'mission.day': 'Daily mission',
  'mission.evening': 'Evening challenge',
  'mission.goal': 'Master {n} questions on {topic}',
  'mission.progress': '{done} of {n}',
  'mission.start': 'Start',
  'mission.continue': 'Continue',
  'mission.done': 'Mission complete',
  'mission.doneText': "Today's goal is done. Rest, or do a little more.",
  'quick.text': '5 questions in 2–3 minutes. Stop any time, everything is saved.',
  'quick.button': '5 questions',
  'replay.title': 'Mistake replay',
  'replay.text': '{n} due today, with new numbers.',
  'replay.none': 'No mistakes due today.',
  'replay.button': 'Replay',
  'session.title': 'Daily session',
  'session.text': 'Mistakes, a weak topic and new questions mixed, 15–20 minutes.',
  'routine.title': 'Set up your routine',
  'routine.text': '1 minute: reminders and tasks will fit your day.',
  'routine.button': 'Set up',
  'exam.title': 'Mock exam',
  'exam.text': '35 + 2 questions, 2 hours, like the CBE. Last result: {last}.',
  'exam.none': '35 + 2 questions, 2 hours, like the CBE.',
  'exam.button': 'Start mock',
  'ref.title': 'Formulas and glossary',
  'ref.text': '{f} formulas and {g} terms, searchable.',
  'ref.search': 'Search a term or formula',
  'ref.formulas': 'Formulas',
  'ref.glossary': 'Glossary',
  'stat.streak': 'Streak',
  'stat.score': 'Predicted score',
  'stat.scoreLater': 'after 30 answers',
  'stat.xp': 'Points',
  'newbase.title': 'Load a new question bank',
  'newbase.text': '{n} new questions left. Load a new pack in the Progress tab.',
  'result.ready': 'Topic readiness: {a}% → {b}%',
  'lang.title': 'Language',
  'lang.note': 'Questions, theory and cards are fully translated. Audio lessons are in Russian and English.',
  'q.easy': 'easy', 'q.mid': 'medium', 'q.hard': 'hard', 'q.marks': '{n} marks',
  'q.hint': 'Hint', 'q.hideHint': 'Hide hint', 'q.sure': 'Sure', 'q.unsure': 'Not sure',
  'q.check': 'Check', 'q.answer': 'Answer', 'q.right': 'Correct', 'q.wrong': 'Wrong',
  'q.got': '{a} of {b} marks', 'q.correct': 'Correct answer:', 'q.next': 'Next',
  back: '← Exit',
};

const DICT: Record<Lang, Partial<Record<Key, string>>> = { ru, uz, en };
const KEY = 'acca_fa_lang';

function deviceLang(): Lang {
  try {
    const l = Intl.DateTimeFormat().resolvedOptions().locale.slice(0, 2);
    return l === 'uz' ? 'uz' : l === 'en' ? 'en' : 'ru';
  } catch {
    return 'ru';
  }
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: Key, vars?: Record<string, string | number>) => string; days: (n: number) => string; tx: (r: string, u: string, e: string) => string };
const I18n = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(deviceLang);
  useEffect(() => {
    AsyncStorage.getItem(KEY).then((l) => l && setLangState(l as Lang)).catch(() => {});
  }, []);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    AsyncStorage.setItem(KEY, l).catch(() => {});
  }, []);
  const t = useCallback(
    (k: Key, vars?: Record<string, string | number>) =>
      (k === 'lang.note' && !APP.audio ? (DICT[lang][k] ?? ru[k]).replace(/ [^.]*(Аудио|Audio)[^.]*\./, '') : (APP.audio ? undefined : (IS_SQL ? SQL_TEXT : IS_NSBU ? NSBU_TEXT : F7_TEXT)[lang][k]) ?? DICT[lang][k] ?? ru[k]).replace(/\{(\w+)\}/g, (_, v) => String(vars?.[v] ?? '')),
    [lang],
  );
  const days = useCallback(
    (n: number) => (lang === 'ru' ? `${n} ${plural(n, 'день', 'дня', 'дней')}` : lang === 'uz' ? `${n} kun` : `${n} ${n === 1 ? 'day' : 'days'}`),
    [lang],
  );
  /** Inline three-language text for strings that are used once: tx('Русский', 'O‘zbekcha', 'English'). */
  const tx = useCallback((r: string, u: string, e: string) => (lang === 'uz' ? u : lang === 'en' ? e : r), [lang]);
  const value = useMemo(() => ({ lang, setLang, t, days, tx }), [lang, setLang, t, days, tx]);
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}

// FR (F7) exam format: 30 objective questions (Sections A and B) + 2 long questions (Section C), 3 hours.
const F7_TEXT: Record<Lang, Partial<Record<Key, string>>> = {
  ru: { 'exam.text': '30 + 2 задания, 3 часа, как на CBE. Последний результат: {last}.', 'exam.none': '30 + 2 задания, 3 часа, как на CBE.' },
  uz: { 'exam.text': '30 + 2 topshiriq, 3 soat, CBE kabi. Oxirgi natija: {last}.', 'exam.none': '30 + 2 topshiriq, 3 soat, CBE kabi.' },
  en: { 'exam.text': '30 + 2 questions, 3 hours, like the CBE. Last result: {last}.', 'exam.none': '30 + 2 questions, 3 hours, like the CBE.' },
};

// НСБУ final test: 40 test questions + 2 practical tasks, 2 hours.
const NSBU_TEXT: Record<Lang, Partial<Record<Key, string>>> = {
  ru: { 'exam.text': '40 тестов + 2 задачи, 2 часа. Последний результат: {last}.', 'exam.none': '40 тестов + 2 задачи, 2 часа.' },
  uz: { 'exam.text': '40 ta test + 2 ta masala, 2 soat. Oxirgi natija: {last}.', 'exam.none': '40 ta test + 2 ta masala, 2 soat.' },
  en: { 'exam.text': '40 test questions + 2 tasks, 2 hours. Last result: {last}.', 'exam.none': '40 test questions + 2 tasks, 2 hours.' },
};

export function useI18n(): Ctx {
  const c = useContext(I18n);
  if (!c) throw new Error('useI18n must be used inside LangProvider');
  return c;
}
const SQL_TEXT: Record<Lang, Partial<Record<Key, string>>> = {
  ru: { 'exam.text': '30 тестов + 5 запросов, 90 минут. Последний результат: {last}.', 'exam.none': '30 тестов + 5 запросов, 90 минут.' },
  uz: { 'exam.text': '30 ta test + 5 ta so‘rov, 90 daqiqa. Oxirgi natija: {last}.', 'exam.none': '30 ta test + 5 ta so‘rov, 90 daqiqa.' },
  en: { 'exam.text': '30 test questions + 5 queries, 90 minutes. Last result: {last}.', 'exam.none': '30 test questions + 5 queries, 90 minutes.' },
};
