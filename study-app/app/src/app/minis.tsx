// All mini exams: by section, mixes, and one per topic.
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTopics } from '@/lib/use-topics';
import { useI18n } from '@/lib/i18n';
import { H1, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { MINI_EXAMS } from '@/lib/engine';

export default function MinisScreen() {
  const c = useTheme();
  const { tx } = useI18n();
  const L10 = useTopics();
  const MIX: Record<string, [string, string]> = {
    'Корректировки конца года': ['Yil oxiri tuzatishlari', 'Year-end adjustments'],
    'Все сверки': ['Barcha solishtirishlar', 'All reconciliations'],
    'Продажи, закупки и налог': ['Sotuv, xarid va soliq', 'Sales, purchases and tax'],
    'Внеоборотные активы': ['Uzoq muddatli aktivlar', 'Non-current assets'],
    'Группы: всё вместе': ['Guruhlar: hammasi birga', 'Groups: all together'],
    'Отчётность целиком': ['To‘liq hisobot', 'Full financial statements'],
    'Неполные записи и капитал': ['To‘liq bo‘lmagan yozuvlar va kapital', 'Incomplete records and capital'],
    'Теория: framework, IAS 37, IAS 10': ['Nazariya: framework, IAS 37, IAS 10', 'Theory: framework, IAS 37, IAS 10'],
    'Спринт: 10 вопросов из всего курса': ['Sprint: butun kursdan 10 ta savol', 'Sprint: 10 questions from the whole course'],
    'Полуэкзамен: 20 вопросов': ['Yarim imtihon: 20 ta savol', 'Half exam: 20 questions'],
  };
  const miniTitle = (m: (typeof MINI_EXAMS)[number]) => {
    if (m.tids.length === 1) return L10.topic(m.tids[0])?.name ?? m.title;
    const title = m.title.replace(/^Мини-экзамен:\s*/, '');
    const own = (m as { t?: { uz: string; en: string } }).t;
    if (own) return tx(title, own.uz, own.en);
    const sec = /^Раздел ([A-H]):/.exec(title);
    if (sec) return `${tx('Раздел', 'Bo‘lim', 'Section')} ${sec[1]}: ${L10.areas[sec[1]]}`;
    const tr = MIX[title];
    return tr ? tx(title, tr[0], tr[1]) : title;
  };
  const groups: [string, typeof MINI_EXAMS][] = [
    [tx('По разделам и миксы', 'Bo‘limlar va aralash', 'By section and mixed'), MINI_EXAMS.filter((m) => m.tids.length > 1)],
    [tx('По одной теме', 'Bitta mavzu bo‘yicha', 'Single topic'), MINI_EXAMS.filter((m) => m.tids.length === 1)],
  ];
  return (
    <Screen tabs={false}>
      <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} hitSlop={12}>
        <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>{tx('← Назад', '← Orqaga', '← Back')}</Text>
      </Pressable>
      <H1>{tx('Мини-экзамены', 'Mini-imtihonlar', 'Mini exams')}</H1>
      {groups.map(([name, list]) =>
        list.length ? (
          <View key={name} style={{ gap: 4 }}>
            <Label>{name}</Label>
            {list.map((m) => (
              <Pressable key={m.id} onPress={() => router.push(`/exam?mini=${m.id}`)} accessibilityRole="button" style={[styles.row, { borderColor: c.line }]}>
                <Text style={{ color: c.text, fontWeight: '600', flex: 1 }}>{miniTitle(m)}</Text>
                <Text style={{ color: c.textSecondary, fontVariant: ['tabular-nums'] }}>
                  {m.n} · {m.minutes} {tx('мин', 'daq', 'min')}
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
