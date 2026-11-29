import { useEffect, useState } from 'react';
import { Linking } from 'react-native';

import { useI18n } from '@/lib/i18n';
import { Body, Button, Card, H2 } from '@/components/ui';
import { checkForUpdate, type Update } from '@/lib/updates';

/** Shows a one-tap update card when GitHub has a newer APK. Progress is kept: the new APK installs over the old one. */
export function UpdateBanner() {
  const [u, setU] = useState<Update | null>(null);
  const { tx } = useI18n();
  useEffect(() => {
    checkForUpdate().then(setU);
  }, []);
  if (!u) return null;
  return (
    <Card>
      <H2>{tx('Есть новая версия', 'Yangi versiya bor', 'A new version is available')}</H2>
      <Body muted>{tx('Нажмите «Обновить», скачайте файл и подтвердите установку. Прогресс сохранится.', '«Yangilash»ni bosing, faylni yuklab oling va o‘rnatishni tasdiqlang. Progress saqlanadi.', 'Tap “Update”, download the file and confirm the install. Progress is kept.')}</Body>
      <Button title={tx('Обновить', 'Yangilash', 'Update')} onPress={() => Linking.openURL(u.url)} />
    </Card>
  );
}
