// Formula library and EN→RU accounting glossary from the original trainer, with search.
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Card, H2, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { FORMULAS, GLOSSARY } from '@/lib/engine';
import { useTopics } from '@/lib/use-topics';
import { useI18n } from '@/lib/i18n';

export default function ReferenceScreen() {
  const L10 = useTopics();
  const c = useTheme();
  const { t } = useI18n();
  const [q, setQ] = useState('');
  const s = q.trim().toLowerCase();
  const has = (...xs: string[]) => !s || xs.some((x) => x.toLowerCase().includes(s));
  const formulas = useMemo(() => L10.formulas.filter(([a, b]) => has(a, b)), [s, L10]); // eslint-disable-line react-hooks/exhaustive-deps
  const terms = useMemo(() => L10.glossary.filter(([a, b, d]) => has(a, b, d)), [s, L10]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Screen tabs={false}>
      <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} accessibilityRole="button" hitSlop={12}>
        <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>{t('back')}</Text>
      </Pressable>
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder={t('ref.search')}
        placeholderTextColor={c.textSecondary}
        style={[styles.search, { color: c.text, borderColor: c.line, backgroundColor: c.backgroundElement }]}
      />
      {formulas.length > 0 && (
        <Card>
          <H2>{t('ref.formulas')}</H2>
          {formulas.map(([name, f]) => (
            <View key={name} style={[styles.row, { borderColor: c.line }]}>
              <Text style={{ color: c.textSecondary, fontSize: 13 }}>{name}</Text>
              <Text style={{ color: c.text, fontWeight: '600' }}>{f}</Text>
            </View>
          ))}
        </Card>
      )}
      {terms.length > 0 && (
        <Card>
          <H2>{t('ref.glossary')}</H2>
          {terms.map(([en, ru, d]) => (
            <View key={en} style={[styles.row, { borderColor: c.line }]}>
              <Text style={{ color: c.text, fontWeight: '700' }}>
                {en} <Text style={{ color: c.accent, fontWeight: '600' }}>· {ru}</Text>
              </Text>
              <Text style={{ color: c.textSecondary }}>{d}</Text>
            </View>
          ))}
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  search: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
  row: { paddingVertical: 8, gap: 2, borderBottomWidth: StyleSheet.hairlineWidth },
});
