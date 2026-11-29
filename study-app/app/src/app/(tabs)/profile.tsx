import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Bar, Body, Button, Card, H1, H2, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { TOPICS } from '@/lib/engine';
import { useTopics } from '@/lib/use-topics';
import { plural } from '@/lib/format';
import { dayStreak, predictedScore, stats, topicStats, unseenCount } from '@/lib/progress';
import { LANGS, useI18n } from '@/lib/i18n';
import { useProgress } from '@/lib/progress-store';
import { useSync } from '@/lib/sync';
import { BANK_NAMES } from '@/lib/packs';
import { usePacks } from '@/lib/packs-store';
import * as DocumentPicker from 'expo-document-picker';
import { THEME_MODES, useThemeMode } from '@/lib/theme-mode';
import type { Backup } from '@/lib/storage';

export default function ProfileScreen() {
  const L10 = useTopics();
  const c = useTheme();
  const { progress, saveState, exportJson, importJson, reset, backups, restore } = useProgress();
  const [mode, setMode] = useState<'none' | 'export' | 'import'>('none');
  const [paste, setPaste] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);
  const { lang, setLang, t } = useI18n();
  const sync = useSync();
  const theme = useThemeMode();
  const { packs, install, remove } = usePacks();
  const st = stats(progress);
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
        <H2>Последние 14 дней</H2>
        <View style={styles.chart}>
          {st.daily.map((d) => {
            const max = Math.max(10, ...st.daily.map((x) => x.n));
            return (
              <View key={d.day} style={styles.col} accessibilityLabel={`${d.day}: ${d.n}`}>
                <View style={{ height: Math.max(2, (d.n / max) * 70), backgroundColor: d.n ? c.accent : c.line, borderRadius: 3 }} />
              </View>
            );
          })}
        </View>
        <Body muted>
          На этой неделе занимались {st.daysThisWeek} из 7 дней.
          {st.accThisWeek !== null ? ` Точность ${st.accThisWeek}%` : ''}
          {st.accThisWeek !== null && st.accLastWeek !== null ? ` (неделю назад ${st.accLastWeek}%).` : st.accThisWeek !== null ? '.' : ''}
          {` Исправлено ошибок: ${st.fixedMistakes}, ещё на повторе: ${st.openMistakes}.`}
        </Body>
        {!!progress.exams?.length && (
          <Body muted>
            Пробные экзамены: {progress.exams.slice(-5).map((e) => `${e.pct}%`).join(' → ')}
          </Body>
        )}
      </Card>

      <Card>
        <H2>Готовность по темам</H2>
        {L10.topics.map((t) => {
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
        <H2>Пакеты вопросов</H2>
        <Body muted>Новые базы вопросов, например от Claude, в формате JSON. Они идут в отдельные банки и не меняют основную базу и пробный экзамен.</Body>
        {packs.map((p) => (
          <View key={p.id} style={styles.topic}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ color: c.text, fontWeight: '600' }} numberOfLines={1}>{p.name}</Text>
              <Text style={{ color: c.textSecondary, fontSize: 12 }}>{BANK_NAMES[p.bank]} · {p.questions.length} вопросов</Text>
            </View>
            <Button kind="secondary" title="Решать" onPress={() => router.push(`/practice?mode=pack&pack=${p.id}`)} />
            <Button kind="secondary" title="Удалить" onPress={() => remove(p.id)} />
          </View>
        ))}
        <Button
          title="Загрузить пакет из файла"
          onPress={async () => {
            const r = await DocumentPicker.getDocumentAsync({ type: ['application/json', 'text/plain', '*/*'], copyToCacheDirectory: true });
            if (r.canceled || !r.assets?.[0]) return;
            const text = await (await fetch(r.assets[0].uri)).text();
            setMsg(await install(text));
          }}
        />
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
                if (/"format"\s*:\s*"fa-pack"/.test(paste)) {
                  install(paste).then(setMsg);
                  setPaste('');
                  return;
                }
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
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 74 },
  col: { flex: 1, justifyContent: 'flex-end' },
  row: { flexDirection: 'row', gap: 10 },
  box: { minHeight: 110, borderWidth: 1, borderRadius: 12, padding: 10, fontSize: 12, fontFamily: 'monospace', textAlignVertical: 'top' },
});
