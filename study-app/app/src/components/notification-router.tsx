// Tapping a reminder opens the matching session (quick quiz, evening mission…).
// A lock-screen question opens /lockquiz with the learner's answer from the notification buttons. Native only.
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useEffect } from 'react';

import { useI18n } from '@/lib/i18n';
import { setupQuizCategory } from '@/lib/routine';

export function NotificationRouter() {
  const last = Notifications.useLastNotificationResponse();
  const { lang } = useI18n();
  useEffect(() => {
    setupQuizCategory(lang).catch(() => {});
  }, [lang]);
  useEffect(() => {
    if (!last) return;
    const data = last.notification.request.content.data as { url?: string; quiz?: { id: string; shown: number } } | undefined;
    if (data?.quiz) {
      const said = last.actionIdentifier === 'yes' || last.actionIdentifier === 'no' ? `&said=${last.actionIdentifier}` : '';
      router.push(`/lockquiz?id=${encodeURIComponent(data.quiz.id)}&shown=${data.quiz.shown}${said}&k=${last.notification.request.identifier}` as never);
    } else if (typeof data?.url === 'string') router.push(data.url as never);
  }, [last]);
  return null;
}
