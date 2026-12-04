import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { QuestionView } from '@/components/question-view';
import { Bar, Body, Button, Card, H1, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { topicById } from '@/lib/engine';
import { useTopics } from '@/lib/use-topics';
import { useI18n } from '@/lib/i18n';
import { packIds } from '@/lib/packs';
import { buildToday, buildTopic, dueMistakes, levelFor, missionDone, questionFromId, topicStats } from '@/lib/progress';
import { useProgress } from '@/lib/progress-store';

export default function PracticeScreen() {
  const L10 = useTopics();
  const c = useTheme();
  const params = useLocalSearchParams<{ mode?: string; tid?: string; L?: string; pack?: string }>();
  const { progress, answer, loaded } = useProgress();
  const [pos, setPos] = useState(0);
  const [right, setRight] = useState(0);
  const { t, tx } = useI18n();
  const start = useRef<number | null>(null);

  // The list is fixed when the session opens, so answering does not reshuffle it.
  const ids = useMemo(() => {
    if (!loaded) return [];
    if (params.mode === 'topic' && params.tid) return buildTopic(progress, params.tid, Number(params.L ?? 1));
    const m = progress.mission;
    if (params.mode === 'mission' && m) {
      start.current = topicStats(progress, m.tid).readiness;
      return buildTopic(progress, m.tid, levelFor(progress, m.tid), Math.max(m.target - missionDone(progress, m), 5));
    }
    if (params.mode === 'replay') return dueMistakes(progress).slice(0, 15);
    if (params.mode === 'pack' && params.pack) {
      const all = packIds(params.pack);
      const fresh = all.filter((id) => !progress.ans[id]);
      return (fresh.length ? fresh : all).slice(0, 15);
    }
    if (params.mode === 'topic' && params.tid) start.current = topicStats(progress, params.tid).readiness;
    const today = buildToday(progress);
    return params.mode === 'quick' ? today.slice(0, 5) : today;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, params.mode, params.tid, params.L]);

  const focusTid = params.mode === 'mission' ? progress.mission?.tid : params.mode === 'topic' ? params.tid : undefined;
  const title =
    params.mode === 'topic' || params.mode === 'mission'
      ? L10.topic(focusTid ?? '')?.name ?? tx('Тема', 'Mavzu', 'Topic')
      : params.mode === 'quick'
        ? t('quick.title')
        : params.mode === 'pack'
          ? tx('Пакет вопросов', 'Savol paketi', 'Question pack')
          : params.mode === 'replay'
          ? t('replay.title')
          : t('session.title');
  const done = ids.length > 0 && pos >= ids.length;
  const q = !done && ids[pos] ? questionFromId(ids[pos]) : null;

  return (
    <Screen tabs={false}>
      <View style={styles.top}>
        <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} accessibilityRole="button" hitSlop={12}>
          <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>{t('back')}</Text>
        </Pressable>
        <Text style={{ color: c.textSecondary, fontVariant: ['tabular-nums'] }}>
          {Math.min(pos + 1, ids.length)} / {ids.length}
        </Text>
      </View>
      <Bar value={ids.length ? (pos / ids.length) * 100 : 0} />
      <Text style={{ color: c.text, fontSize: 20, fontWeight: '800' }}>{title}</Text>

      {loaded && ids.length === 0 && (
        <Card>
          <Body>{tx('Новых вопросов здесь не осталось. Загрузите новую базу тестов или выберите другую тему.', 'Bu yerda yangi savollar qolmadi. Yangi test bazasini yuklang yoki boshqa mavzuni tanlang.', 'No new questions left here. Load a new test bank or choose another topic.')}</Body>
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
            {right} / {ids.length}
          </H1>
          <Body muted>
            {right / ids.length >= 0.8
              ? tx('Отличный результат. Ошибки вернутся на повтор в нужный день.', 'Ajoyib natija. Xatolar kerakli kunda takrorga qaytadi.', 'Great result. Mistakes will come back for review on the right day.')
              : tx('Ошибки сохранены и вернутся на повтор завтра с новыми цифрами.', 'Xatolar saqlandi va ertaga yangi raqamlar bilan takrorga qaytadi.', 'Mistakes are saved and will come back tomorrow with new numbers.')}
          </Body>
          {focusTid && start.current !== null && (
            <Body>{t('result.ready', { a: start.current, b: topicStats(progress, focusTid).readiness })}</Body>
          )}
          <Button title={tx('На главную', 'Bosh sahifaga', 'Home')} onPress={() => router.replace('/')} />
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
});
