// A question answered from the lock screen: records the answer once and shows the verdict and explanation.
// Opened without an answer (plain tap on the notification), it shows the full question instead.
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef } from 'react';
import { Pressable, Text } from 'react-native';

import { QuestionView } from '@/components/question-view';
import { RichText } from '@/components/rich-text';
import { Body, Button, Card, H1, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { ansText, localizeQ } from '@/lib/engine';
import { useI18n } from '@/lib/i18n';
import { questionFromId } from '@/lib/progress';
import { useProgress } from '@/lib/progress-store';

const strip = (h: string) => h.replace(/<[^>]+>/g, '');

export default function LockQuizScreen() {
  const c = useTheme();
  const { tx, lang } = useI18n();
  const { answer, loaded } = useProgress();
  const params = useLocalSearchParams<{ id: string; shown: string; said?: string; k?: string }>();
  const q = useMemo(() => localizeQ(questionFromId(params.id), lang), [params.id, lang]);
  const shown = Number(params.shown);
  const shownIsRight = shown === q.a;
  const ok = params.said ? (params.said === 'yes') === shownIsRight : undefined;
  const done = useRef<string | null>(null);

  useEffect(() => {
    // Record once per notification, after progress has loaded, so the answer is not lost.
    if (!loaded || ok === undefined || done.current === params.k) return;
    done.current = params.k ?? 'x';
    answer(q, ok, true);
  }, [loaded, ok, params.k, q, answer]);

  const back = (
    <Pressable onPress={() => router.replace('/')} accessibilityRole="button">
      <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>{tx('← На главную', '← Bosh sahifa', '← Home')}</Text>
    </Pressable>
  );

  if (ok === undefined)
    return (
      <Screen tabs={false}>
        {back}
        <QuestionView q={q} onAnswered={(r, sure) => answer(q, r, sure)} onNext={() => router.replace('/practice?mode=quick')} />
      </Screen>
    );

  return (
    <Screen tabs={false}>
      {back}
      <H1>{ok ? tx('✓ Верно', '✓ To‘g‘ri', '✓ Correct') : tx('✗ Неверно', '✗ Noto‘g‘ri', '✗ Wrong')}</H1>
      <Card>
        <RichText html={q.q} size={15} />
        <Body muted>
          {tx('В уведомлении был ответ', 'Bildirishnomadagi javob', 'The notification showed')}: «{strip(q.o?.[shown] ?? '')}». {shownIsRight ? tx('Он правильный.', 'U to‘g‘ri.', 'It is correct.') : tx('Он неправильный.', 'U noto‘g‘ri.', 'It is wrong.')}
        </Body>
        <Body>
          {tx('Правильный ответ', 'To‘g‘ri javob', 'Correct answer')}: <Text style={{ fontWeight: '700', color: c.text }}>{strip(ansText(q))}</Text>
        </Body>
        {!!q.ex && <RichText html={q.ex} size={15} />}
      </Card>
      <Button title={tx('Ещё 5 вопросов', 'Yana 5 ta savol', '5 more questions')} onPress={() => router.replace('/practice?mode=quick')} />
    </Screen>
  );
}
