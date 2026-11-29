import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Bar, Body, Button, Card, H1, H2, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { TOPICS } from '@/lib/engine';
import { plural } from '@/lib/format';
import { dayStreak, predictedScore, topicStats, unseenCount } from '@/lib/progress';
import { LANGS, useI18n } from '@/lib/i18n';
import { useProgress } from '@/lib/progress-store';
import { useSync } from '@/lib/sync';
import { THEME_MODES, useThemeMode } from '@/lib/theme-mode';
import type { Backup } from '@/lib/storage';

export default function ProfileScreen() {
  const c = useTheme();
  const { progress, saveState, exportJson, importJson, reset, backups, restore } = useProgress();
  const [mode, setMode] = useState<'none' | 'export' | 'import'>('none');
  const [paste, setPaste] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);
  const { lang, setLang, t } = useI18n();
  const sync = useSync();
  const theme = useThemeMode();
  const [list, setList] = useState<Backup[]>([]);
  useEffect(() => {
    backups().then(setList).catch(() => {});
  }, [backups, msg]);

  const answered = Object.keys(progress.ans).length;
  const attempts = Object.values(progress.ans).reduce((s, r) => s + r.n, 0);
  const correct = Object.values(progress.ans).reduce((s, r) => s + r.ok, 0);
  const score = predictedScore(progress);
  const streak = dayStreak(progress);

  return (
    <Screen>
      <H1>Прогресс</H1>
      <Text style={{ color: saveState === 'error' ? c.bad : c.textSecondary }}>
        {saveState === 'saved' ? 'Всё сохранено на этом устройстве' : saveState === 'saving' ? 'Сохраняю…' : 'Не удалось сохранить. Проверьте память устройства.'}
      </Text>

      <Card>
        <View style={styles.grid}>
          <Fig label="Прогноз балла" value={score === null ? '—' : `${score}%`} />
          <Fig label="Точность" value={attempts ? `${Math.round((correct / attempts) * 100)}%` : '—'} />
          <Fig label="Вопросов" value={String(answered)} />
          <Fig label="Серия" value={`${streak} ${plural(streak, 'день', 'дня', 'дней')}`} />
        </View>
        <Body muted>Новых вопросов в базе осталось: {unseenCount(progress)}.</Body>
      </Card>

      <Card>
        <H2>Готовность по темам</H2>
        {TOPICS.map((t) => {
          const s = topicStats(progress, t.id);
          return (
            <View key={t.id} style={styles.topic}>
              <Text style={{ color: c.text, flex: 1, minWidth: 0 }} numberOfLines={1}>
                {t.icon} {t.name}
              </Text>
              <View style={{ width: 90 }}>
                <Bar value={s.readiness} />
              </View>
              <Text style={{ color: c.textSecondary, width: 40, textAlign: 'right', fontVariant: ['tabular-nums'] }}>{s.readiness}%</Text>
            </View>
          );
        })}
      </Card>

      <Card>
        <H2>Распорядок и напоминания</H2>
        <Body muted>{progress.routine ? (progress.routine.enabled ? 'Напоминания включены и подстраиваются под ваш день.' : 'Напоминания выключены.') : 'Распорядок ещё не настроен.'}</Body>
        <Button kind="secondary" title="Изменить" onPress={() => router.push('/routine')} />
      </Card>

      <Card>
        <H2>Оформление</H2>
        <View style={[styles.row, { flexWrap: 'wrap' }]}>
          {THEME_MODES.map((m) => (
            <View key={m.id} style={{ flexBasis: '47%', flexGrow: 1 }}>
              <Button kind={theme.mode === m.id ? 'primary' : 'secondary'} title={m.name} onPress={() => theme.setMode(m.id)} />
            </View>
          ))}
        </View>
        <Body muted>«Авто» включает ночную тему с 19:00 до 07:00.</Body>
      </Card>

      <Card>
        <H2>{t('lang.title')}</H2>
        <View style={styles.row}>
          {LANGS.map((l) => (
            <View key={l.id} style={{ flex: 1 }}>
              <Button kind={lang === l.id ? 'primary' : 'secondary'} title={l.name} onPress={() => setLang(l.id)} />
            </View>
          ))}
        </View>
        <Body muted>{t('lang.note')}</Body>
      </Card>

      <Card>
        <H2>Синхронизация</H2>
        <Body muted>
          {!sync.enabled
            ? 'Облако подключается. Пока прогресс можно перенести вручную: загруженный прогресс объединяется с текущим, ничего не стирается.'
            : sync.session
              ? `Аккаунт ${sync.session.user.email}: прогресс общий для телефона и ноутбука.`
              : 'Войдите, чтобы прогресс был общим на телефоне и ноутбуке.'}
        </Body>
        {sync.enabled && <Button title={sync.session ? 'Аккаунт' : 'Войти или создать аккаунт'} onPress={() => router.push('/account')} />}
        <Label>Вручную</Label>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Button kind="secondary" title="Выгрузить" onPress={() => setMode(mode === 'export' ? 'none' : 'export')} />
          </View>
          <View style={{ flex: 1 }}>
            <Button kind="secondary" title="Загрузить" onPress={() => setMode(mode === 'import' ? 'none' : 'import')} />
          </View>
        </View>
        {mode === 'export' && (
          <>
            <Label>Скопируйте текст и вставьте на другом устройстве</Label>
            <TextInput value={exportJson()} multiline editable={false} selectTextOnFocus style={[styles.box, { color: c.text, borderColor: c.line }]} />
          </>
        )}
        {mode === 'import' && (
          <>
            <Label>Вставьте выгруженный прогресс</Label>
            <TextInput value={paste} onChangeText={setPaste} multiline placeholder="{ ... }" placeholderTextColor={c.textSecondary} style={[styles.box, { color: c.text, borderColor: c.line }]} />
            <Button
              title="Загрузить прогресс"
              disabled={!paste.trim()}
              onPress={() => {
                const err = importJson(paste);
                setMsg(err ?? 'Прогресс загружен.');
                if (!err) setPaste('');
              }}
            />
          </>
        )}
        {!!msg && <Body>{msg}</Body>}
      </Card>

      {list.length > 0 && (
        <Card>
          <H2>Резервные копии</H2>
          <Body muted>Копия делается каждый день и перед загрузкой, сбросом или восстановлением.</Body>
          {list.map((b) => (
            <View key={b.id} style={styles.topic}>
              <Text style={{ color: c.text, flex: 1 }}>
                {new Date(b.at).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · {b.reason} ·{' '}
                {b.answered}
              </Text>
              <Button
                kind="secondary"
                title="Вернуть"
                onPress={() => restore(b.id).then((ok) => setMsg(ok ? 'Прогресс восстановлен из копии.' : 'Копия не найдена.'))}
              />
            </View>
          ))}
        </Card>
      )}

      <Card>
        <H2>Сбросить прогресс</H2>
        <Body muted>Удалит все ответы и очки на этом устройстве. Перед сбросом сохраняется копия, её можно вернуть.</Body>
        <Button
          kind="secondary"
          title={armed ? 'Нажмите ещё раз, чтобы удалить' : 'Сбросить'}
          onPress={() => {
            if (!armed) return setArmed(true);
            reset();
            setArmed(false);
            setMsg('Прогресс сброшен.');
          }}
        />
      </Card>
    </Screen>
  );
}

function Fig({ label, value }: { label: string; value: string }) {
  const c = useTheme();
  return (
    <View style={styles.fig}>
      <Label>{label}</Label>
      <Text style={{ color: c.text, fontSize: 22, fontWeight: '800', fontVariant: ['tabular-nums'] }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  fig: { flexGrow: 1, flexBasis: 120, gap: 2 },
  topic: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 4 },
  row: { flexDirection: 'row', gap: 10 },
  box: { minHeight: 110, borderWidth: 1, borderRadius: 12, padding: 10, fontSize: 12, fontFamily: 'monospace', textAlignVertical: 'top' },
});
