import { router } from 'expo-router';
import { APP } from '@/lib/variant';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useI18n } from '@/lib/i18n';
import { RichText } from '@/components/rich-text';
import { Bar, Body, Button, Card, H1, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { LEVELS } from '@/lib/engine';
import { useTopics } from '@/lib/use-topics';
import { topicStats } from '@/lib/progress';
import { useProgress } from '@/lib/progress-store';

export default function TopicsScreen() {
  const L10 = useTopics();
  const c = useTheme();
  const { tx, lang } = useI18n();
  const { progress } = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const [theory, setTheory] = useState<string | null>(null);
  const areas = Object.keys(L10.areas).filter((a) => L10.topics.some((t) => t.area === a));

  return (
    <Screen>
      <H1>{tx('Темы', 'Mavzular', 'Topics')}</H1>
      <Body muted>{tx(`${L10.topics.length} тем программы ${APP.course}, сгруппированы по разделам ${Object.keys(L10.areas).join('')}.`, `${APP.course} dasturining ${L10.topics.length} ta mavzusi, bo‘limlar bo‘yicha.`, `${L10.topics.length} ${APP.course} topics, grouped by syllabus section.`)}</Body>
      {areas.map((a) => (
        <View key={a} style={{ gap: 8 }}>
          <Label>
            {a}. {L10.areas[a]}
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
                    {s.mistakes > 0 && <Text style={{ color: c.bad, fontSize: 12 }}>{tx('ошибок', 'xatolar', 'mistakes')}: {s.mistakes}</Text>}
                  </View>
                </Pressable>
                {isOpen && (
                  <View style={{ gap: 10, marginTop: 6 }}>
                    <Body muted>
                      {tx(`Отвечено ${s.seen} из ${s.total} вопросов, точность`, `${s.total} ta savoldan ${s.seen} tasiga javob, aniqlik`, `Answered ${s.seen} of ${s.total} questions, accuracy`)} {s.att ? Math.round((s.ok / s.att) * 100) : 0}%.
                    </Body>
                    <View style={styles.levels}>
                      {LEVELS.slice(0, 3).map((L) => (
                        <View key={L.n} style={{ flexGrow: 1, flexBasis: 90 }}>
                          <Button kind="secondary" title={lang === 'en' ? L.en : lang === 'uz' ? ({ 1: 'Oson', 2: 'O‘rta', 3: 'Qiyin', 4: 'Imtihon' } as Record<number, string>)[L.n] : L.name} onPress={() => router.push(`/practice?mode=topic&tid=${t.id}&L=${L.n}`)} />
                        </View>
                      ))}
                    </View>
                    <Button title={tx('📖 Подробный урок', '📖 Batafsil dars', '📖 Full lesson')} onPress={() => router.push(`/lesson?tid=${t.id}`)} />
                    {!!t.theory && (
                      <Button kind="secondary" title={theory === t.id ? tx('Скрыть конспект', 'Konspektni yashirish', 'Hide summary') : tx('Краткий конспект', 'Qisqa konspekt', 'Short summary')} onPress={() => setTheory(theory === t.id ? null : t.id)} />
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
