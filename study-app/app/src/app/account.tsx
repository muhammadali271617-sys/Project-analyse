// Sign in with email and password; the same account on phone and laptop shares one progress.
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput } from 'react-native';

import { Body, Button, Card, H1, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { useI18n } from '@/lib/i18n';
import { authError, supabase } from '@/lib/cloud';
import { useSync } from '@/lib/sync';

export default function AccountScreen() {
  const c = useTheme();
  const { enabled, session, state, lastSync, syncNow } = useSync();
  const { tx, lang } = useI18n();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const exit = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const input = [styles.input, { color: c.text, borderColor: c.line, backgroundColor: c.backgroundElement }];

  const run = async (f: () => Promise<string | null>) => {
    setBusy(true);
    setMsg(null);
    try {
      setMsg(await f());
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen tabs={false}>
      <Pressable onPress={exit} hitSlop={12}>
        <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>{tx('← Назад', '← Orqaga', '← Back')}</Text>
      </Pressable>
      <H1>{tx('Аккаунт', 'Akkaunt', 'Account')}</H1>

      {!enabled && <Body muted>{tx('Облако ещё не подключено. Прогресс хранится на этом устройстве и не пропадёт.', 'Bulut hali ulanmagan. Progress shu qurilmada saqlanadi va yo‘qolmaydi.', 'The cloud is not connected yet. Progress is kept on this device and will not be lost.')}</Body>}

      {enabled && session && (
        <Card>
          <Label>{tx('Вы вошли', 'Siz kirdingiz', 'Signed in')}</Label>
          <Text style={{ color: c.text, fontSize: 17, fontWeight: '700' }}>{session.user.email}</Text>
          <Body muted>
            {state === 'syncing'
              ? tx('Синхронизирую…', 'Sinxronlanmoqda…', 'Syncing…')
              : state === 'offline'
                ? tx('Нет связи с облаком. Всё сохраняется на устройстве и отправится, когда появится интернет.', 'Bulut bilan aloqa yo‘q. Hammasi qurilmada saqlanadi va internet paydo bo‘lganda yuboriladi.', 'No connection to the cloud. Everything is saved on the device and will be sent when you are online.')
                : lastSync
                  ? `${tx('Синхронизировано в', 'Sinxronlandi:', 'Synced at')} ${new Date(lastSync).toLocaleTimeString(lang === 'ru' ? 'ru-RU' : 'en-GB', { hour: '2-digit', minute: '2-digit' })}.`
                  : tx('Прогресс общий для всех устройств с этим аккаунтом.', 'Progress shu akkauntdagi barcha qurilmalar uchun umumiy.', 'Progress is shared across all devices with this account.')}
          </Body>
          <Button title={tx('Синхронизировать сейчас', 'Hozir sinxronlash', 'Sync now')} kind="secondary" onPress={syncNow} />
          <Button
            title={tx('Выйти', 'Chiqish', 'Sign out')}
            kind="secondary"
            onPress={() => run(async () => {
              await syncNow();
              await supabase!.auth.signOut();
              return tx('Вы вышли. Прогресс остался на этом устройстве.', 'Siz chiqdingiz. Progress shu qurilmada qoldi.', 'Signed out. Progress stays on this device.');
            })}
          />
        </Card>
      )}

      {enabled && !session && (
        <Card>
          <Body muted>{tx('Войдите одной и той же почтой на телефоне и ноутбуке, и прогресс будет общий. Прогресс с этого устройства не потеряется: он объединится с облачным.', 'Telefon va noutbukda bitta pochta bilan kiring, progress umumiy bo‘ladi. Shu qurilmadagi progress yo‘qolmaydi: u bulutdagisi bilan birlashadi.', 'Sign in with the same email on your phone and laptop to share progress. Progress on this device is not lost: it merges with the cloud.')}</Body>
          <TextInput value={email} onChangeText={setEmail} placeholder={tx('Почта', 'Pochta', 'Email')} autoCapitalize="none" keyboardType="email-address" autoComplete="email" placeholderTextColor={c.textSecondary} style={input} />
          <TextInput value={pass} onChangeText={setPass} placeholder={tx('Пароль (от 6 символов)', 'Parol (kamida 6 belgi)', 'Password (6+ characters)')} secureTextEntry autoComplete="password" placeholderTextColor={c.textSecondary} style={input} />
          <Button
            title={busy ? '…' : tx('Войти', 'Kirish', 'Sign in')}
            disabled={busy || !email || pass.length < 6}
            onPress={() => run(async () => {
              const { error } = await supabase!.auth.signInWithPassword({ email: email.trim(), password: pass });
              return error ? authError(error.message) : null;
            })}
          />
          <Button
            title={tx('Создать аккаунт', 'Akkaunt yaratish', 'Create account')}
            kind="secondary"
            disabled={busy || !email || pass.length < 6}
            onPress={() => run(async () => {
              const { data, error } = await supabase!.auth.signUp({ email: email.trim(), password: pass });
              if (error) return authError(error.message);
              return data.session ? null : tx('Аккаунт создан. Откройте письмо на почте, подтвердите адрес и нажмите «Войти».', 'Akkaunt yaratildi. Pochtadagi xatni oching, manzilni tasdiqlang va «Kirish»ni bosing.', 'Account created. Open the email, confirm your address and tap “Sign in”.');
            })}
          />
        </Card>
      )}
      {!!msg && <Body>{msg}</Body>}
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
});
