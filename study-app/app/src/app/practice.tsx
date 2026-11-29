import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { QuestionView } from '@/components/question-view';
import { Bar, Body, Button, Card, H1, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { topicById } from '@/lib/engine';
import { buildToday, buildTopic, questionFromId } from '@/lib/progress';
import { useProgress } from '@/lib/progress-store';

export default function PracticeScreen() {
  const c = useTheme();
  const params = useLocalSearchParams<{ mode?: string; tid?: string; L?: string }>();
  const { progress, answer, loaded } = useProgress();
  const [pos, setPos] = useState(0);
  const [right, setRight] = useState(0);

  // The list is fixed when the session opens, so answering does not reshuffle it.
  const ids = useMemo(() => {
    if (!loaded) return [];
    if (params.mode === 'topic' && params.tid) return buildTopic(progress, params.tid, Number(params.L ?? 1));
    const today = buildToday(progress);
    return params.mode === 'quick' ? today.slice(0, 5) : today;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, params.mode, params.tid, params.L]);

  const title =
    params.mode === 'topic' ? topicById(params.tid ?? '')?.name ?? 'Тема' : params.mode === 'quick' ? 'Перерыв на 3 минуты' : 'Сессия дня';
  const done = ids.length > 0 && pos >= ids.length;
  const q = !done && ids[pos] ? questionFromId(ids[pos]) : null;

  return (
    <Screen tabs={false}>
      <View style={styles.top}>
        <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} accessibilityRole="button" hitSlop={12}>
          <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>← Выйти</Text>
        </Pressable>
        <Text style={{ color: c.textSecondary, fontVariant: ['tabular-nums'] }}>
          {Math.min(pos + 1, ids.length)} / {ids.length}
        </Text>
      </View>
      <Bar value={ids.length ? (pos / ids.length) * 100 : 0} />
      <Text style={{ color: c.text, fontSize: 20, fontWeight: '800' }}>{title}</Text>

      {loaded && ids.length === 0 && (
        <Card>
          <Body>Новых вопросов здесь не осталось. Загрузите новую базу тестов или выберите другую тему.</Body>
        </Card>
      )}

      {q && (
        <QuestionView
          key={q.id}
          q={q}
          onAnswered={(ok, sure) => {
            answer(q, ok, sure);
            if (ok) setRight((r) => r + 1);
          }}
          onNext={() => setPos((p) => p + 1)}
        />
      )}

      {done && (
        <Card>
          <H1>
            {right} из {ids.length}
          </H1>
          <Body muted>
            {right / ids.length >= 0.8
              ? 'Отличный результат. Ошибки вернутся на повтор в нужный день.'
              : 'Ошибки сохранены и вернутся на повтор завтра с новыми цифрами.'}
          </Body>
          <Button title="На главную" onPress={() => router.replace('/')} />
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
});
