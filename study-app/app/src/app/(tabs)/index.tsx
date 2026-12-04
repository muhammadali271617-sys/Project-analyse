// ACCA Daily Routine: one clear goal on top, then short options. No endless lists on the home screen.
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { UpdateBanner } from '@/components/update-banner';
import { Bar, Body, Button, Card, H1, H2, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { CARDS, FORMULAS, GLOSSARY, MINI_EXAMS, topicById } from '@/lib/engine';
import { useTopics } from '@/lib/use-topics';
import { useI18n } from '@/lib/i18n';
import { dayStreak, dueMistakes, missionDone, predictedScore, unseenCount } from '@/lib/progress';
import { useProgress } from '@/lib/progress-store';

export default function TodayScreen() {
  const L10 = useTopics();
  const c = useTheme();
  const { t, days, tx } = useI18n();
  const { progress, loaded } = useProgress();
  const due = dueMistakes(progress).length;
  const streak = dayStreak(progress);
  const score = predictedScore(progress);
  const left = unseenCount(progress);
  const hour = new Date().getHours();
  const greeting = t(hour < 12 ? 'greet.morning' : hour < 18 ? 'greet.day' : 'greet.evening');

  const m = progress.mission;
  const topic = m ? L10.topic(m.tid) : undefined;
  const done = m ? Math.min(missionDone(progress, m), m.target) : 0;
  const complete = !!m && done >= m.target;

  return (
    <Screen>
      <UpdateBanner />
      <View style={styles.head}>
        <Label>{greeting}</Label>
        <H1>{t('home.title')}</H1>
      </View>

      <Card tone="accent">
        <Text style={[styles.kicker, { color: c.onAccent }]}>{t(hour >= 18 ? 'mission.evening' : 'mission.day')}</Text>
        {complete ? (
          <>
            <Text style={[styles.heroTitle, { color: c.onAccent }]}>✓ {t('mission.done')}</Text>
            <Text style={[styles.heroText, { color: c.onAccent }]}>{t('mission.doneText')}</Text>
          </>
        ) : (
          <>
            <Text style={[styles.heroTitle, { color: c.onAccent }]}>
              {topic ? t('mission.goal', { n: m!.target, topic: `${topic.icon} ${topic.name}` }) : '…'}
            </Text>
            {m && <Bar value={(done / m.target) * 100} />}
            <Text style={[styles.heroText, { color: c.onAccent }]}>{m ? t('mission.progress', { done, n: m.target }) : ''}</Text>
            <Button
              kind="onAccent"
              title={done ? t('mission.continue') : t('mission.start')}
              disabled={!loaded || !m}
              onPress={() => router.push('/practice?mode=mission')}
            />
          </>
        )}
      </Card>

      {loaded && !progress.routine && (
        <Card>
          <H2>{t('routine.title')}</H2>
          <Body muted>{t('routine.text')}</Body>
          <Button title={t('routine.button')} onPress={() => router.push('/routine')} />
        </Card>
      )}

      <View style={styles.stats}>
        <Stat label={t('stat.streak')} value={days(streak)} />
        <Stat label={t('stat.score')} value={score === null ? '—' : `${score}%`} note={score === null ? t('stat.scoreLater') : undefined} />
        <Stat label={t('stat.xp')} value={String(progress.xp)} />
      </View>

      <Card>
        <H2>{t('quick.title')}</H2>
        <Body muted>{t('quick.text')}</Body>
        <Button kind="secondary" title={t('quick.button')} onPress={() => router.push('/practice?mode=quick')} />
      </Card>

      <Card>
        <H2>{t('replay.title')}</H2>
        <Body muted>{due ? t('replay.text', { n: due }) : t('replay.none')}</Body>
        {due > 0 && <Button kind="secondary" title={t('replay.button')} onPress={() => router.push('/practice?mode=replay')} />}
      </Card>

      <Card>
        <H2>{t('session.title')}</H2>
        <Body muted>{t('session.text')}</Body>
        <Button kind="secondary" title={t('mission.start')} onPress={() => router.push('/practice?mode=today')} />
      </Card>

      <Card>
        <H2>{t('exam.title')}</H2>
        <Body muted>{progress.exams?.length ? t('exam.text', { last: `${progress.exams[progress.exams.length - 1].pct}%` }) : t('exam.none')}</Body>
        <Button kind="secondary" title={t('exam.button')} onPress={() => router.push('/exam')} />
      </Card>

      {MINI_EXAMS.length > 0 && (
        <Card>
          <H2>{tx('Мини-экзамены', 'Mini-imtihonlar', 'Mini exams')}</H2>
          <Body muted>{tx(`${MINI_EXAMS.length} коротких экзаменов на время: по теме, по разделу или микс.`, `${MINI_EXAMS.length} ta qisqa vaqtli imtihon: mavzu, bo‘lim yoki aralash.`, `${MINI_EXAMS.length} short timed exams: by topic, by section or mixed.`)}</Body>
          <Button kind="secondary" title={tx('Выбрать', 'Tanlash', 'Choose')} onPress={() => router.push('/minis')} />
        </Card>
      )}

      {CARDS.length > 0 && (
        <Card>
          <H2>{tx('Карточки', 'Kartochkalar', 'Flashcards')}</H2>
          <Body muted>{tx(`${CARDS.length} карточек: термин на одной стороне, объяснение на другой. Знакомые возвращаются реже.`, `${CARDS.length} ta kartochka: bir tomonda atama, boshqasida izoh. Tanishlari kamroq qaytadi.`, `${CARDS.length} cards: a term on one side, the explanation on the other. Known ones come back less often.`)}</Body>
          <Button kind="secondary" title={tx('Повторить карточки', 'Kartochkalarni takrorlash', 'Review cards')} onPress={() => router.push('/cards')} />
        </Card>
      )}

      <Card>
        <H2>{t('ref.title')}</H2>
        <Body muted>{t('ref.text', { f: FORMULAS.length, g: GLOSSARY.length })}</Body>
        <Button kind="secondary" title={t('ref.title')} onPress={() => router.push('/reference')} />
      </Card>

      {left < 30 && (
        <Card style={{ borderColor: c.warn, borderWidth: 1.5 }}>
          <H2>{t('newbase.title')}</H2>
          <Body>{t('newbase.text', { n: left })}</Body>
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
  kicker: { fontSize: 13, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase', opacity: 0.85 },
  heroTitle: { fontSize: 22, fontWeight: '800', lineHeight: 28 },
  heroText: { fontSize: 15, lineHeight: 22, opacity: 0.92, marginBottom: 6 },
  stats: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  stat: { flexGrow: 1, flexBasis: 100, borderRadius: 16, padding: 14, borderWidth: StyleSheet.hairlineWidth, gap: 2 },
  statValue: { fontSize: 22, fontWeight: '800', fontVariant: ['tabular-nums'] },
});
