// Personal study rhythm from the onboarding answers, and the reminders built from it.
// Reminders are scheduled locally for the next 7 days and rebuilt on every app open and after studying,
// so they adapt: no reminder right after a session, no evening mission once it is done.
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { TOPICS, getQ, localizeQ, poolSize, topicFor, topicById, type Question } from './engine';
import { dayKey, dueMistakes, familyOf, missionDone, questionFromId, weakTopics, type Progress } from './progress';
const DAY_MS = 24 * 3600 * 1000;

export type Routine = {
  wake: number; // hour
  commute: number; // minutes one way, 0 = none
  workFrom: number;
  workTo: number;
  dinner: number;
  screen: number; // hour when YouTube / social media usually starts
  audio: 'commute' | 'evening' | 'both' | 'none';
  weekends: boolean; // remind on Saturday and Sunday
  every: number; // hours between work-time quizzes
  sleep: number; // quiet after this hour
  enabled: boolean;
};

export const DEFAULT_ROUTINE: Routine = {
  wake: 7, commute: 40, workFrom: 9, workTo: 18, dinner: 19, screen: 20, audio: 'commute', weekends: true, every: 2, sleep: 23, enabled: true,
};

type Slot = { h: number; m: number; title: string; body: string; url: string; kind: 'quick' | 'mission' | 'audio' };

/** The day plan: commute (audio / short quiz), quizzes through free work time, the evening mission after dinner. */
export function daySlots(r: Routine, p: Progress, lang = 'ru'): Slot[] {
  const tx = (ru: string, uz: string, en: string) => (lang === 'uz' ? uz : lang === 'en' ? en : ru);
  const weak = weakTopics(p, 1)[0]?.t;
  const mission = p.mission ? topicById(p.mission.tid) : undefined;
  const out: Slot[] = [];
  if (r.commute > 0 && r.audio !== 'evening' && r.audio !== 'none')
    out.push({ h: r.wake + 1, m: 0, kind: 'audio', title: tx('Дорога на работу', 'Ishga yo‘l', 'Commute'), body: tx('Включите короткий урок или 5 вопросов в дороге.', 'Yo‘lda qisqa dars yoki 5 ta savolni yoqing.', 'Play a short lesson or 5 questions on the way.'), url: '/practice?mode=quick' });
  for (let h = r.workFrom + 1; h < r.workTo; h += Math.max(1, r.every))
    out.push({
      h, m: 0, kind: 'quick', title: tx('Quick Quiz · 3 минуты', 'Quick Quiz · 3 daqiqa', 'Quick Quiz · 3 minutes'),
      body: weak
        ? tx(`Есть 3 свободные минуты? 5 вопросов, начнём с темы ${weak.en}.`, `3 daqiqa bo‘shmisiz? 5 ta savol, ${weak.en} mavzusidan boshlaymiz.`, `Got 3 free minutes? 5 questions, starting with ${weak.en}.`)
        : tx('Есть 3 свободные минуты? Ответьте на 5 вопросов.', '3 daqiqa bo‘shmisiz? 5 ta savolga javob bering.', 'Got 3 free minutes? Answer 5 questions.'),
      url: '/practice?mode=quick',
    });
  const eve = Math.max(r.dinner + 1, Math.min(r.screen, r.sleep - 1));
  out.push({
    h: eve, m: 30, kind: 'mission', title: tx('Вечерний вызов', 'Kechki chaqiriq', 'Evening challenge'),
    body: mission
      ? tx(`Сегодняшняя миссия: 10 вопросов по теме ${mission.en}.`, `Bugungi missiya: ${mission.en} mavzusi bo‘yicha 10 ta savol.`, `Today’s mission: 10 questions on ${mission.en}.`)
      : tx('Ваша миссия на сегодня ждёт.', 'Bugungi missiyangiz kutmoqda.', 'Your mission for today is waiting.'),
    url: '/practice?mode=mission',
  });
  return out.filter((s) => s.h < r.sleep && s.h >= r.wake);
}

const MIN = 60_000;

const plain = (h: string) => h.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

/** A short single-answer question that fits a lock-screen notification. */
export function lockQuestion(p: Progress, seed: number, lang: string): { q: Question; text: string; opt: string; shown: number } | null {
  let x = seed % 2147483647 || 1;
  const rnd = () => (x = (x * 48271) % 2147483647) / 2147483647;
  const mistakes = dueMistakes(p).filter((id) => !id.includes('|p:'));
  const weak = weakTopics(p, 3).map((w) => w.t.id);
  for (let k = 0; k < 40; k++) {
    let q: Question;
    if (mistakes.length && rnd() < 0.4) q = questionFromId(mistakes[Math.floor(rnd() * mistakes.length)]);
    else {
      const tid = weak.length && rnd() < 0.6 ? weak[Math.floor(rnd() * weak.length)] : TOPIC_IDS[Math.floor(rnd() * TOPIC_IDS.length)];
      const L = rnd() < 0.6 ? 1 : 2;
      const n = poolSize(tid, L);
      if (!n) continue;
      q = getQ(tid, L, Math.floor(rnd() * n));
    }
    if (q.k !== 'mcq' || !q.o || typeof q.a !== 'number') continue;
    q = localizeQ(q, lang);
    const opts = q.o ?? [];
    const a = q.a as number;
    if (opts.length < 2) continue;
    const text = plain(q.q);
    if (text.length > 220 || /<table/i.test(q.q)) continue;
    // Half the time the correct option, otherwise a wrong one: the learner answers «верно / неверно» from the lock screen.
    const shown = rnd() < 0.5 ? a : (a + 1 + Math.floor(rnd() * (opts.length - 1))) % opts.length;
    const opt = plain(opts[shown]);
    if (opt.length > 120) continue;
    return { q, text, opt, shown };
  }
  return null;
}
const TOPIC_IDS = TOPICS.map((t) => t.id);

/** Rebuilds the next 7 days of reminders. Safe to call often. */
export async function scheduleReminders(r: Routine | undefined, p: Progress, now = Date.now(), lang = 'ru') {
  if (Platform.OS === 'web') return;
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!r?.enabled) return;
  const lastActive = Math.max(0, ...Object.values(p.ans).map((a) => a.last));
  const missionComplete = !!p.mission && p.mission.day === dayKey(now) && missionDone(p, p.mission) >= p.mission.target;
  const slots = daySlots(r, p, lang);
  let n = 0;
  for (let d = 0; d < 7 && n < 60; d++) {
    const day = new Date(now);
    day.setDate(day.getDate() + d);
    const dow = day.getDay();
    if (!r.weekends && (dow === 0 || dow === 6)) continue;
    for (const s of slots) {
      const at = new Date(day);
      at.setHours(s.h, s.m, 0, 0);
      const t = at.getTime();
      if (t <= now + MIN) continue;
      if (t - lastActive < 45 * MIN) continue; // just studied: do not nag
      if (d === 0 && s.kind === 'mission' && missionComplete) continue;
      const quiz = s.kind === 'quick' ? lockQuestion(p, t / MIN, lang) : null;
      if (quiz) {
        const tx = (ru: string, uz: string, en: string) => (lang === 'uz' ? uz : lang === 'en' ? en : ru);
        const topic = topicFor(quiz.q.tid, lang);
        await Notifications.scheduleNotificationAsync({
          content: {
            title: `${topic?.icon ?? '❓'} ${tx('Вопрос', 'Savol', 'Question')} · ${topic?.name ?? ''}`,
            body: `${quiz.text}\n${tx('Ответ', 'Javob', 'Answer')}: «${quiz.opt}». ${tx('Верно?', 'To‘g‘rimi?', 'Correct?')}`,
            categoryIdentifier: 'quiz',
            data: { url: '/practice?mode=quick', quiz: { id: quiz.q.id, shown: quiz.shown } },
          },
          trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, channelId: 'study' },
        });
        n++;
        continue;
      }
      await Notifications.scheduleNotificationAsync({
        content: { title: s.title, body: s.body, data: { url: s.url } },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, channelId: 'study' },
      });
      n++;
    }
  }
}

export async function setupNotifications(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
  });
  if (Platform.OS === 'android')
    await Notifications.setNotificationChannelAsync('study', {
      name: 'Учёба',
      importance: Notifications.AndroidImportance.HIGH,
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    });
  await setupQuizCategory();
  const cur = await Notifications.getPermissionsAsync();
  if (cur.granted) return true;
  return (await Notifications.requestPermissionsAsync()).granted;
}

/** Answer buttons under a lock-screen question. Safe to call on every start. */
export async function setupQuizCategory(lang = 'ru') {
  if (Platform.OS === 'web') return;
  const tx = (ru: string, uz: string, en: string) => (lang === 'uz' ? uz : lang === 'en' ? en : ru);
  await Notifications.setNotificationCategoryAsync('quiz', [
    { identifier: 'yes', buttonTitle: tx('✓ Верно', '✓ To‘g‘ri', '✓ Correct'), options: { opensAppToForeground: true } },
    { identifier: 'no', buttonTitle: tx('✗ Неверно', '✗ Noto‘g‘ri', '✗ Wrong'), options: { opensAppToForeground: true } },
  ]);
}

/** A pool of short questions for the screen-on service, already in the learner's language. */
export function lockPool(p: Progress, lang: string, n = 80, now = Date.now()) {
  const tx = (ru: string, uz: string, en: string) => (lang === 'uz' ? uz : lang === 'en' ? en : ru);
  const out: import('../../modules/lock-quiz/src').LockQ[] = [];
  // One question per family, and nothing the learner answered in the last 2 days (except due mistakes).
  const seen = new Set<string>();
  const recent = new Set(
    Object.entries(p.ans)
      .filter(([id, r]) => !id.includes('|p:') && now - r.last < 2 * DAY_MS && (r.fixed || r.due > now))
      .map(([id]) => familyOf(id)),
  );
  for (let k = 0; out.length < n && k < n * 4; k++) {
    const q = lockQuestion(p, Math.floor(now / 1000) + k * 7919, lang);
    if (!q) continue;
    const fam = familyOf(q.q.id);
    if (seen.has(fam) || recent.has(fam)) continue;
    seen.add(fam);
    const topic = topicFor(q.q.tid, lang);
    out.push({
      id: q.q.id,
      shown: q.shown,
      title: `${topic?.icon ?? '❓'} ${topic?.name ?? ''}`,
      text: `${q.text}\n${tx('Ответ', 'Javob', 'Answer')}: «${q.opt}». ${tx('Верно?', 'To‘g‘rimi?', 'Correct?')}`,
      yes: tx('✓ Верно', '✓ To‘g‘ri', '✓ Correct'),
      no: tx('✗ Неверно', '✗ Noto‘g‘ri', '✗ Wrong'),
      q: q.text,
      opt: q.opt,
      ask: tx('Это правильный ответ?', 'Bu to‘g‘ri javobmi?', 'Is this the right answer?'),
      right: q.shown === (q.q.a as number),
      ans: `${tx('Правильный ответ', 'To‘g‘ri javob', 'Correct answer')}: ${plain((q.q.o ?? [])[q.q.a as number] ?? '')}`,
      ex: plain(q.q.ex ?? '').slice(0, 600),
      okText: tx('✓ Верно!', '✓ To‘g‘ri!', '✓ Correct!'),
      badText: tx('✗ Неверно', '✗ Noto‘g‘ri', '✗ Wrong'),
      more: tx('Ещё вопросы в приложении', 'Ilovada yana savollar', 'More questions in the app'),
      close: tx('Закрыть', 'Yopish', 'Close'),
      later: tx('Позже', 'Keyinroq', 'Later'),
    });
  }
  return out;
}
