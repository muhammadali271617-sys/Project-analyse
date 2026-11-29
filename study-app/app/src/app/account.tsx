// Sign in with email and password; the same account on phone and laptop shares one progress.
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput } from 'react-native';

import { Body, Button, Card, H1, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { authError, supabase } from '@/lib/cloud';
import { useSync } from '@/lib/sync';

export default function AccountScreen() {
  const c = useTheme();
  const { enabled, session, state, lastSync, syncNow } = useSync();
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
        <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>← Назад</Text>
      </Pressable>
      <H1>Аккаунт</H1>

      {!enabled && <Body muted>Облако ещё не подключено. Прогресс хранится на этом устройстве и не пропадёт.</Body>}

      {enabled && session && (
        <Card>
          <Label>Вы вошли</Label>
          <Text style={{ color: c.text, fontSize: 17, fontWeight: '700' }}>{session.user.email}</Text>
          <Body muted>
            {state === 'syncing'
              ? 'Синхронизирую…'
              : state === 'offline'
                ? 'Нет связи с облаком. Всё сохраняется на устройстве и отправится, когда появится интернет.'
                : lastSync
                  ? `Синхронизировано в ${new Date(lastSync).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}.`
                  : 'Прогресс общий для всех устройств с этим аккаунтом.'}
          </Body>
          <Button title="Синхронизировать сейчас" kind="secondary" onPress={syncNow} />
          <Button
            title="Выйти"
            kind="secondary"
            onPress={() => run(async () => {
              await syncNow();
              await supabase!.auth.signOut();
              return 'Вы вышли. Прогресс остался на этом устройстве.';
            })}
          />
        </Card>
      )}

      {enabled && !session && (
        <Card>
          <Body muted>Войдите одной и той же почтой на телефоне и ноутбуке, и прогресс будет общий. Прогресс с этого устройства не потеряется: он объединится с облачным.</Body>
          <TextInput value={email} onChangeText={setEmail} placeholder="Почта" autoCapitalize="none" keyboardType="email-address" autoComplete="email" placeholderTextColor={c.textSecondary} style={input} />
          <TextInput value={pass} onChangeText={setPass} placeholder="Пароль (от 6 символов)" secureTextEntry autoComplete="password" placeholderTextColor={c.textSecondary} style={input} />
          <Button
            title={busy ? '…' : 'Войти'}
            disabled={busy || !email || pass.length < 6}
            onPress={() => run(async () => {
              const { error } = await supabase!.auth.signInWithPassword({ email: email.trim(), password: pass });
              return error ? authError(error.message) : null;
            })}
          />
          <Button
            title="Создать аккаунт"
            kind="secondary"
            disabled={busy || !email || pass.length < 6}
            onPress={() => run(async () => {
              const { data, error } = await supabase!.auth.signUp({ email: email.trim(), password: pass });
              if (error) return authError(error.message);
              return data.session ? null : 'Аккаунт создан. Откройте письмо на почте, подтвердите адрес и нажмите «Войти».';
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
