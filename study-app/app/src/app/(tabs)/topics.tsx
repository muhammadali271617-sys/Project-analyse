import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RichText } from '@/components/rich-text';
import { Bar, Body, Button, Card, H1, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { AREAS, LEVELS, TOPICS } from '@/lib/engine';
import { useTopics } from '@/lib/use-topics';
import { topicStats } from '@/lib/progress';
import { useProgress } from '@/lib/progress-store';

export default function TopicsScreen() {
  const L10 = useTopics();
  const c = useTheme();
  const { progress } = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const [theory, setTheory] = useState<string | null>(null);
  const areas = Object.keys(AREAS).filter((a) => L10.topics.some((t) => t.area === a));

  return (
    <Screen>
      <H1>Темы</H1>
      <Body muted>{L10.topics.length} тем программы Financial Accounting, сгруппированы по разделам A–H.</Body>
      {areas.map((a) => (
        <View key={a} style={{ gap: 8 }}>
          <Label>
            {a}. {AREAS[a]}
          </Label>
          {L10.topics.filter((t) => t.area === a).map((t) => {
            const s = topicStats(progress, t.id);
            const isOpen = open === t.id;
            return (
              <Card key={t.id}>
                <Pressable onPress={() => setOpen(isOpen ? null : t.id)} style={styles.row} accessibilityRole="button">
                  <Text style={styles.icon}>{t.icon}</Text>
                  <View style={{ flex: 1, gap: 4, minWidth: 0 }}>
                    <Text style={{ color: c.text, fontWeight: '700', fontSize: 16 }}>{t.name}</Text>
                    {t.en !== t.name && <Text style={{ color: c.textSecondary, fontSize: 13 }}>{t.en}</Text>}
                    <Bar value={s.readiness} />
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={{ color: c.text, fontWeight: '700', fontVariant: ['tabular-nums'] }}>{s.readiness}%</Text>
                    {s.mistakes > 0 && <Text style={{ color: c.bad, fontSize: 12 }}>ошибок: {s.mistakes}</Text>}
                  </View>
                </Pressable>
                {isOpen && (
                  <View style={{ gap: 10, marginTop: 6 }}>
                    <Body muted>
                      Отвечено {s.seen} из {s.total} вопросов, точность {s.att ? Math.round((s.ok / s.att) * 100) : 0}%.
                    </Body>
                    <View style={styles.levels}>
                      {LEVELS.slice(0, 3).map((L) => (
                        <View key={L.n} style={{ flexGrow: 1, flexBasis: 90 }}>
                          <Button kind="secondary" title={L.name} onPress={() => router.push(`/practice?mode=topic&tid=${t.id}&L=${L.n}`)} />
                        </View>
                      ))}
                    </View>
                    {!!t.theory && (
                      <Button kind="secondary" title={theory === t.id ? 'Скрыть теорию' : 'Теория'} onPress={() => setTheory(theory === t.id ? null : t.id)} />
                    )}
                    {theory === t.id && <RichText html={t.theory} size={15} />}
                  </View>
                )}
              </Card>
            );
          })}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icon: { fontSize: 26 },
  levels: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
});
