// Detailed lesson for one topic: explanation from scratch, worked examples, journal entries, T-accounts,
// formulas with numbers, typical mistakes, exam tips and a short self-check at the end.
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RichText } from '@/components/rich-text';
import { Body, Button, Card, H1, H2, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { lessonFor, type LessonBlock, type LessonCheck } from '@/lib/engine';
import { useI18n } from '@/lib/i18n';
import { useTopics } from '@/lib/use-topics';

const money = (n: number | null) => (n === null || n === undefined ? '' : n.toLocaleString('en-US'));

export default function LessonScreen() {
  const c = useTheme();
  const { tx, lang } = useI18n();
  const L10 = useTopics();
  const { tid } = useLocalSearchParams<{ tid: string }>();
  const topic = L10.topic(tid);
  const lesson = useMemo(() => lessonFor(tid, lang), [tid, lang]);

  return (
    <Screen tabs={false}>
      <Pressable onPress={() => router.back()} accessibilityRole="button">
        <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>{tx('← Назад', '← Orqaga', '← Back')}</Text>
      </Pressable>
      <Label>{tx('Урок', 'Dars', 'Lesson')}</Label>
      <H1>
        {topic?.icon} {topic?.name}
      </H1>
      {!lesson && (
        <Card>
          <Body muted>{tx('Подробный урок по этой теме готовится и появится в следующем обновлении. Пока откройте краткую теорию.', 'Bu mavzu bo‘yicha batafsil dars tayyorlanmoqda va keyingi yangilanishda chiqadi. Hozircha qisqa nazariyani oching.', 'A detailed lesson for this topic is being prepared and will come in the next update. For now, open the short theory.')}</Body>
          {!!topic?.theory && <RichText html={topic.theory} size={15} />}
        </Card>
      )}
      {lesson?.blocks.map((b, i) => <Block key={i} b={b} />)}
      {!!lesson?.check.length && (
        <>
          <H2>{tx('Проверьте себя', 'O‘zingizni tekshiring', 'Check yourself')}</H2>
          {lesson.check.map((q, i) => (
            <Check key={`${tid}-${i}`} q={q} n={i + 1} />
          ))}
        </>
      )}
      <Button title={tx('Решать вопросы по теме', 'Mavzu bo‘yicha savollar', 'Practice this topic')} onPress={() => router.push(`/practice?mode=topic&tid=${tid}&L=1`)} />
    </Screen>
  );
}

function Block({ b }: { b: LessonBlock }) {
  const c = useTheme();
  const { tx } = useI18n();
  const title = b.title;
  switch (b.k) {
    case 'explain':
      return (
        <Card>
          {!!title && <H2>{title}</H2>}
          <RichText html={b.html} size={16} />
        </Card>
      );
    case 'example':
      return (
        <Card>
          <Label>{tx('Пример', 'Misol', 'Worked example')}</Label>
          {!!title && <H2>{title}</H2>}
          <RichText html={b.html} size={15} />
        </Card>
      );
    case 'journal':
      return (
        <Card>
          <Label>{tx('Проводки', 'Provodkalar', 'Journal entries')}</Label>
          {!!title && <H2>{title}</H2>}
          <View style={[s.row, { borderBottomColor: c.line }]}>
            <Text style={[s.acc, s.head, { color: c.textSecondary }]}>{tx('Счёт', 'Hisob', 'Account')}</Text>
            <Text style={[s.num, s.head, { color: c.textSecondary }]}>Dr</Text>
            <Text style={[s.num, s.head, { color: c.textSecondary }]}>Cr</Text>
          </View>
          {b.rows.map(([acc, dr, cr], i) => (
            <View key={i} style={[s.row, { borderBottomColor: c.line }]}>
              <Text style={[s.acc, { color: c.text, paddingLeft: cr !== null && dr === null ? 16 : 0 }]}>{acc}</Text>
              <Text style={[s.num, { color: c.text }]}>{money(dr)}</Text>
              <Text style={[s.num, { color: c.text }]}>{money(cr)}</Text>
            </View>
          ))}
          {!!b.note && <RichText html={b.note} size={14} />}
        </Card>
      );
    case 'taccount': {
      const total = Math.max(sum(b.dr), sum(b.cr));
      return (
        <Card>
          <Label>{tx('T-счёт', 'T-hisob', 'T-account')}</Label>
          {!!title && <H2>{title}</H2>}
          <Text style={{ color: c.text, fontWeight: '700', textAlign: 'center' }}>{b.name}</Text>
          <View style={{ flexDirection: 'row', borderTopWidth: 2, borderTopColor: c.text }}>
            {[b.dr, b.cr].map((side, j) => (
              <View key={j} style={{ flex: 1, padding: 6, borderLeftWidth: j ? 2 : 0, borderLeftColor: c.text, gap: 4 }}>
                <Text style={{ color: c.textSecondary, fontSize: 12 }}>{j ? 'Cr' : 'Dr'}</Text>
                {side.map(([label, amt], i) => (
                  <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 6 }}>
                    <Text style={{ color: c.text, flex: 1, fontSize: 13 }}>{label}</Text>
                    <Text style={{ color: c.text, fontSize: 13, fontVariant: ['tabular-nums'] }}>{money(amt)}</Text>
                  </View>
                ))}
                <Text style={{ color: c.text, fontWeight: '700', textAlign: 'right', borderTopWidth: 1, borderTopColor: c.line, marginTop: 4 }}>{money(total)}</Text>
              </View>
            ))}
          </View>
        </Card>
      );
    }
    case 'formula':
      return (
        <Card style={{ borderLeftWidth: 4, borderLeftColor: c.accent }}>
          <Label>{tx('Формула', 'Formula', 'Formula')}</Label>
          {!!title && <H2>{title}</H2>}
          <Text style={{ color: c.text, fontSize: 16, fontWeight: '700' }}>{b.f}</Text>
          {!!b.calc && <RichText html={b.calc} size={15} />}
        </Card>
      );
    case 'mistakes':
      return (
        <Card>
          <Label>{tx('Типичные ошибки', 'Ko‘p uchraydigan xatolar', 'Common mistakes')}</Label>
          {!!title && <H2>{title}</H2>}
          {b.items.map((h, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 8 }}>
              <Text style={{ color: c.bad }}>✗</Text>
              <View style={{ flex: 1 }}>
                <RichText html={h} size={15} />
              </View>
            </View>
          ))}
        </Card>
      );
    case 'tip':
      return (
        <Card style={{ borderLeftWidth: 4, borderLeftColor: c.accent }}>
          <Label>{tx('Совет на экзамен', 'Imtihon uchun maslahat', 'Exam tip')}</Label>
          {!!title && <H2>{title}</H2>}
          <RichText html={b.html} size={15} />
        </Card>
      );
    default:
      return null;
  }
}

const sum = (rows: [string, number][]) => rows.reduce((a, [, n]) => a + (n || 0), 0);

function Check({ q, n }: { q: LessonCheck; n: number }) {
  const c = useTheme();
  const { tx } = useI18n();
  const [pick, setPick] = useState<number | null>(null);
  return (
    <Card>
      <Label>
        {tx('Вопрос', 'Savol', 'Question')} {n}
      </Label>
      <RichText html={q.q} size={15} />
      {q.o.map((o, i) => {
        const shown = pick !== null;
        const color = shown && i === q.a ? c.good : shown && i === pick ? c.bad : c.line;
        return (
          <Pressable key={i} onPress={() => pick === null && setPick(i)} accessibilityRole="button" style={[s.opt, { borderColor: color }]}>
            <RichText html={o} size={15} />
          </Pressable>
        );
      })}
      {pick !== null && (
        <>
          <Text style={{ color: pick === q.a ? c.good : c.bad, fontWeight: '700' }}>{pick === q.a ? tx('Верно', 'To‘g‘ri', 'Correct') : tx('Неверно', 'Noto‘g‘ri', 'Wrong')}</Text>
          {!!q.ex && <RichText html={q.ex} size={14} />}
        </>
      )}
    </Card>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', paddingVertical: 6, borderBottomWidth: StyleSheet.hairlineWidth, gap: 6 },
  acc: { flex: 1, fontSize: 14 },
  num: { width: 76, textAlign: 'right', fontSize: 14, fontVariant: ['tabular-nums'] },
  head: { fontSize: 12, fontWeight: '700' },
  opt: { borderWidth: 1.5, borderRadius: 12, padding: 10 },
});
