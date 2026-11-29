import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Bar, Body, Button, Card, H1, H2, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { dayStreak, dueMistakes, predictedScore, unseenCount, weakTopics } from '@/lib/progress';
import { plural } from '@/lib/format';
import { useProgress } from '@/lib/progress-store';
import { UpdateBanner } from '@/components/update-banner';

export default function TodayScreen() {
  const c = useTheme();
  const { progress, loaded } = useProgress();
  const due = dueMistakes(progress).length;
  const weak = weakTopics(progress);
  const streak = dayStreak(progress);
  const score = predictedScore(progress);
  const left = unseenCount(progress);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Доброе утро' : hour < 18 ? 'Добрый день' : 'Добрый вечер';

  return (
    <Screen>
      <UpdateBanner />
      <View style={styles.head}>
        <Label>{greeting}</Label>
        <H1>Сегодня</H1>
      </View>

      <Card tone="accent">
        <Text style={[styles.heroTitle, { color: c.onAccent }]}>Сессия на 15–20 минут</Text>
        <Text style={[styles.heroText, { color: c.onAccent }]}>
          {due ? `${due} ${plural(due, 'ошибка', 'ошибки', 'ошибок')} на повтор, ` : ''}
          {weak[0] ? `слабая тема «${weak[0].t.name}» и ` : ''}новые вопросы вперемешку.
        </Text>
        <Button kind="onAccent" title={loaded ? 'Начать' : 'Загрузка…'} disabled={!loaded} onPress={() => router.push('/practice?mode=today')} />
      </Card>

      <View style={styles.stats}>
        <Stat label="Серия" value={`${streak} ${plural(streak, 'день', 'дня', 'дней')}`} />
        <Stat label="Прогноз балла" value={score === null ? '—' : `${score}%`} note={score === null ? 'после 30 ответов' : score >= 50 ? 'проход 50%' : 'нужно 50%'} />
        <Stat label="Очки" value={String(progress.xp)} />
      </View>

      <Card>
        <H2>Перерыв на 3 минуты</H2>
        <Body muted>5 вопросов из разных тем. Можно бросить в любой момент, прогресс сохраняется сам.</Body>
        <Button kind="secondary" title="5 вопросов" onPress={() => router.push('/practice?mode=quick')} />
      </Card>

      {weak.length > 0 && (
        <Card>
          <H2>Слабые темы</H2>
          {weak.map(({ t, s }) => (
            <Pressable key={t.id} onPress={() => router.push(`/practice?mode=topic&tid=${t.id}&L=1`)} style={styles.weak}>
              <Text style={styles.icon}>{t.icon}</Text>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={{ color: c.text, fontWeight: '600' }}>{t.name}</Text>
                <Bar value={s.readiness} />
              </View>
              <Text style={{ color: c.textSecondary, fontVariant: ['tabular-nums'] }}>{s.readiness}%</Text>
            </Pressable>
          ))}
        </Card>
      )}

      {left < 30 && (
        <Card style={{ borderColor: c.warn, borderWidth: 1.5 }}>
          <H2>Загрузите новую базу тестов</H2>
          <Body>Новых вопросов осталось {left}. Попросите новый пакет и загрузите его во вкладке «Прогресс».</Body>
        </Card>
      )}
    </Screen>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  const c = useTheme();
  return (
    <View style={[styles.stat, { backgroundColor: c.backgroundElement, borderColor: c.line }]}>
      <Label>{label}</Label>
      <Text style={[styles.statValue, { color: c.text }]}>{value}</Text>
      {!!note && <Text style={{ color: c.textSecondary, fontSize: 12 }}>{note}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  head: { gap: 2, marginTop: 8 },
  heroTitle: { fontSize: 22, fontWeight: '800' },
  heroText: { fontSize: 15, lineHeight: 22, opacity: 0.92, marginBottom: 6 },
  stats: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  stat: { flexGrow: 1, flexBasis: 100, borderRadius: 16, padding: 14, borderWidth: StyleSheet.hairlineWidth, gap: 2 },
  statValue: { fontSize: 22, fontWeight: '800', fontVariant: ['tabular-nums'] },
  weak: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
  icon: { fontSize: 22 },
});
