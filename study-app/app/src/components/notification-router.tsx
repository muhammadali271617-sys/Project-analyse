// Tapping a reminder opens the matching session (quick quiz, evening mission…). Native only.
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useEffect } from 'react';

export function NotificationRouter() {
  const last = Notifications.useLastNotificationResponse();
  useEffect(() => {
    const url = last?.notification.request.content.data?.url;
    if (typeof url === 'string') router.push(url as never);
  }, [last]);
  return null;
}
