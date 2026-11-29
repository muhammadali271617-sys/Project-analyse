import { useEffect, useState } from 'react';
import { Linking } from 'react-native';

import { Body, Button, Card, H2 } from '@/components/ui';
import { checkForUpdate, type Update } from '@/lib/updates';

/** Shows a one-tap update card when GitHub has a newer APK. Progress is kept: the new APK installs over the old one. */
export function UpdateBanner() {
  const [u, setU] = useState<Update | null>(null);
  useEffect(() => {
    checkForUpdate().then(setU);
  }, []);
  if (!u) return null;
  return (
    <Card>
      <H2>Есть новая версия</H2>
      <Body muted>Нажмите «Обновить», скачайте файл и подтвердите установку. Прогресс сохранится.</Body>
      <Button title="Обновить" onPress={() => Linking.openURL(u.url)} />
    </Card>
  );
}
