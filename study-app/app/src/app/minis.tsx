// All mini exams: by section, mixes, and one per topic.
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { H1, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { MINI_EXAMS } from '@/lib/engine';

export default function MinisScreen() {
  const c = useTheme();
  const groups: [string, typeof MINI_EXAMS][] = [
    ['По разделам и миксы', MINI_EXAMS.filter((m) => m.tids.length > 1)],
    ['По одной теме', MINI_EXAMS.filter((m) => m.tids.length === 1)],
  ];
  return (
    <Screen tabs={false}>
      <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} hitSlop={12}>
        <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>← Назад</Text>
      </Pressable>
      <H1>Мини-экзамены</H1>
      {groups.map(([name, list]) =>
        list.length ? (
          <View key={name} style={{ gap: 4 }}>
            <Label>{name}</Label>
            {list.map((m) => (
              <Pressable key={m.id} onPress={() => router.push(`/exam?mini=${m.id}`)} accessibilityRole="button" style={[styles.row, { borderColor: c.line }]}>
                <Text style={{ color: c.text, fontWeight: '600', flex: 1 }}>{m.title.replace(/^Мини-экзамен:\s*/, '')}</Text>
                <Text style={{ color: c.textSecondary, fontVariant: ['tabular-nums'] }}>
                  {m.n} · {m.minutes} мин
                </Text>
              </Pressable>
            ))}
          </View>
        ) : null,
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth },
});
