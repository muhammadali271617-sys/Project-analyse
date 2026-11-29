import { StyleSheet, Text, View } from 'react-native';

import { Body, Card, H1, H2, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { AREAS, TOPICS } from '@/lib/engine';

// Этап 5: здесь будут аудиолекции и плейлист «на дорогу». Пока экран показывает, что появится.
export default function ListenScreen() {
  const c = useTheme();
  return (
    <Screen>
      <H1>Слушать</H1>
      <Card>
        <H2>Плейлист на дорогу</H2>
        <Body muted>
          Каждое утро приложение будет собирать 20–40 минут из лекций и аудио-квизов по вашим слабым темам. Играет в фоне, управляется
          кнопками наушников.
        </Body>
        <Label>Появится на этапе 5</Label>
      </Card>
      <Label>Лекции по темам</Label>
      {TOPICS.map((t) => (
        <View key={t.id} style={[styles.row, { borderColor: c.line }]}>
          <Text style={styles.icon}>{t.icon}</Text>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ color: c.text, fontWeight: '600' }}>{t.name}</Text>
            <Text style={{ color: c.textSecondary, fontSize: 13 }}>{AREAS[t.area]} · лекция готовится</Text>
          </View>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth },
  icon: { fontSize: 22, opacity: 0.8 },
});
