// Flashcards with spaced repetition (Leitner boxes): known cards come back after 1, 3, 7, 16, 35 days.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { vkey } from '@/lib/variant';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RichText } from '@/components/rich-text';
import { Bar, Body, Button, Card, H1, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { CARDS, cardFor } from '@/lib/engine';
import { useI18n } from '@/lib/i18n';
import { useTopics } from '@/lib/use-topics';

const KEY = vkey('acca_fa_cards_v1');
const DAYS = [0, 1, 3, 7, 16, 35];
const DAY = 86_400_000;
type Box = Record<string, { box: number; due: number }>;

export default function CardsScreen() {
  const L10 = useTopics();
  const { lang, tx } = useI18n();
  const c = useTheme();
  const [boxes, setBoxes] = useState<Box | null>(null);
  const [flip, setFlip] = useState(false);
  const [done, setDone] = useState(0);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((r) => setBoxes(r ? JSON.parse(r) : {}))
      .catch(() => setBoxes({}));
  }, []);

  // Due cards first (oldest due), then new ones; 20 per session.
  const queue = useMemo(() => {
    if (!boxes) return [];
    const now = Date.now();
    const due = CARDS.filter((x) => boxes[x.id] && boxes[x.id].due <= now).sort((a, b) => boxes[a.id].due - boxes[b.id].due);
    const fresh = CARDS.filter((x) => !boxes[x.id]);
    return [...due, ...fresh].slice(0, 20);
  }, [boxes === null]); // eslint-disable-line react-hooks/exhaustive-deps

  const card = queue[done] ? cardFor(queue[done], lang) : queue[done];
  const grade = (know: boolean) => {
    if (!card || !boxes) return;
    const cur = boxes[card.id]?.box ?? 0;
    const box = know ? Math.min(cur + 1, DAYS.length - 1) : 1;
    const next = { ...boxes, [card.id]: { box, due: Date.now() + DAYS[box] * DAY } };
    setBoxes(next);
    AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
    setFlip(false);
    setDone((d) => d + 1);
  };

  return (
    <Screen tabs={false}>
      <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} hitSlop={12}>
        <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>{tx('← Выйти', '← Chiqish', '← Exit')}</Text>
      </Pressable>
      <H1>{tx('Карточки', 'Kartochkalar', 'Flashcards')}</H1>
      {!CARDS.length && <Body muted>{tx('Карточки готовятся и появятся в следующем обновлении.', 'Kartochkalar tayyorlanmoqda va keyingi yangilanishda paydo bo‘ladi.', 'Cards are being prepared and will appear in the next update.')}</Body>}
      {!!queue.length && <Bar value={(done / queue.length) * 100} />}
      {card ? (
        <>
          <Pressable onPress={() => setFlip(!flip)} accessibilityRole="button" accessibilityHint={tx('Перевернуть карточку', 'Kartochkani aylantirish', 'Flip the card')}>
            <Card style={{ minHeight: 220, justifyContent: 'center' }}>
              <Label>{L10.topic(card.tid)?.name}</Label>
              <RichText html={flip ? card.back : card.front} size={flip ? 16 : 22} />
              {!flip && <Body muted>{tx('Нажмите, чтобы перевернуть', 'Aylantirish uchun bosing', 'Tap to flip')}</Body>}
            </Card>
          </Pressable>
          {flip && (
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Button kind="secondary" title={tx('Не знаю', 'Bilmayman', 'Don’t know')} onPress={() => grade(false)} />
              </View>
              <View style={{ flex: 1 }}>
                <Button title={tx('Знаю', 'Bilaman', 'Know')} onPress={() => grade(true)} />
              </View>
            </View>
          )}
        </>
      ) : (
        !!CARDS.length && boxes && <Body>{tx('На сегодня всё. Карточки, которые вы знаете, вернутся через несколько дней.', 'Bugunga shu. Biladigan kartochkalaringiz bir necha kundan keyin qaytadi.', 'That’s all for today. Cards you know will come back in a few days.')}</Body>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: 10 } });
