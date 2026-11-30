// Audio Academy: Learn / Revise / Test for every topic. Plays in the background and on the lock screen;
// lessons download on first play and then work offline.
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useI18n } from '@/lib/i18n';
import { Bar, Body, Button, Card, H1, H2, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { MODES, RATES, AUDIO_BASE, audioLang, type AudioLang, type AudioMode } from '@/lib/audio-common';
import { deleteDownloads, downloadedBytes, isDownloaded } from '@/lib/audio-files';
import { topicById } from '@/lib/engine';
import { useTopics } from '@/lib/use-topics';
import { usePlayer } from '@/lib/player';

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
type Manifest = Partial<Record<AudioLang, Record<string, Partial<Record<AudioMode, number>>>>>;

export default function ListenScreen() {
  const L10 = useTopics();
  const c = useTheme();
  const { tx, lang } = useI18n();
  const al = audioLang(lang);
  const p = usePlayer();
  const [man, setMan] = useState<Manifest>({});
  const [bytes, setBytes] = useState(0);

  useEffect(() => {
    if (Platform.OS === 'web') return; // GitHub release files have no CORS headers; durations are a nicety
    fetch(`${AUDIO_BASE}manifest.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => m && setMan(m.topics))
      .catch(() => {});
  }, []);
  useEffect(() => {
    try {
      setBytes(downloadedBytes());
    } catch {
      setBytes(0);
    }
  }, [p.track, p.loading]);

  const cur = p.track ? L10.topic(p.track.tid) : null;

  return (
    <Screen>
      <H1>{tx('Слушать', 'Tinglash', 'Listen')}</H1>

      {p.track && cur ? (
        <Card tone="accent">
          <Text style={{ color: c.onAccent, fontWeight: '700', opacity: 0.85 }}>
            {MODES.find((m) => m.id === p.track!.mode)?.name}
          </Text>
          <Text style={{ color: c.onAccent, fontSize: 20, fontWeight: '800' }}>
            {cur.icon} {cur.name}
          </Text>
          <Bar value={p.duration ? (p.position / p.duration) * 100 : 0} />
          <Text style={{ color: c.onAccent, fontVariant: ['tabular-nums'] }}>
            {mmss(p.position)} / {mmss(p.duration)}
          </Text>
          <View style={styles.controls}>
            <Ctl label="−15" onPress={() => p.skip(-15)} color={c.onAccent} />
            <Ctl label={p.loading ? '…' : p.playing ? tx('Пауза', 'Pauza', 'Pause') : tx('Играть', 'Ijro', 'Play')} onPress={p.toggle} color={c.onAccent} big />
            <Ctl label="+15" onPress={() => p.skip(15)} color={c.onAccent} />
          </View>
          <View style={styles.controls}>
            {RATES.map((r) => (
              <Pressable key={r} onPress={() => p.setRate(r)} style={[styles.rate, { borderColor: c.onAccent, opacity: p.rate === r ? 1 : 0.55 }]}>
                <Text style={{ color: c.onAccent, fontWeight: '700' }}>{r}×</Text>
              </Pressable>
            ))}
          </View>
        </Card>
      ) : (
        <Card>
          <H2>{tx('Учитесь, когда не можете смотреть на экран', 'Ekranga qaray olmaganda o‘rganing', 'Learn when you can’t look at the screen')}</H2>
          <Body muted>
            {tx('Learn объясняет тему, Revise быстро повторяет, Test задаёт вопросы с паузой на ответ. Играет в фоне и при заблокированном экране, управляется кнопками наушников. После первого прослушивания урок работает без интернета.', 'Learn mavzuni tushuntiradi, Revise tez takrorlaydi, Test javob uchun pauza bilan savol beradi. Fonda va ekran qulflanganda ham ishlaydi, quloqchin tugmalari bilan boshqariladi. Birinchi tinglashdan keyin dars internetsiz ishlaydi. Darslar rus tilida, inglizcha atamalarni ingliz tilida so‘zlashuvchi ovoz o‘qiydi.', 'Learn explains the topic, Revise recaps it fast, Test asks questions with a pause to answer. Plays in the background and with the screen locked, controlled by headphone buttons. After the first listen a lesson works offline. Lessons are voiced by a native British English speaker.')}
          </Body>
        </Card>
      )}
      {!!p.error && <Body>{p.error}</Body>}

      <Label>{tx('Уроки по темам', 'Mavzular bo‘yicha darslar', 'Lessons by topic')}</Label>
      {L10.topics.map((t) => (
        <View key={t.id} style={[styles.row, { borderColor: c.line }]}>
          <Text style={styles.icon}>{t.icon}</Text>
          <View style={{ flex: 1, minWidth: 0, gap: 6 }}>
            <Text style={{ color: c.text, fontWeight: '600' }}>{t.name}</Text>
            <Text style={{ color: c.textSecondary, fontSize: 12 }}>{L10.areas[t.area]}</Text>
            <View style={styles.modes}>
              {MODES.map((m) => {
                const on = p.track?.tid === t.id && p.track.mode === m.id;
                let saved = false;
                try {
                  saved = isDownloaded(t.id, m.id, al);
                } catch {}
                const d = man[al]?.[t.id]?.[m.id];
                return (
                  <Pressable
                    key={m.id}
                    onPress={() => (on ? p.toggle() : p.play({ tid: t.id, mode: m.id, lang: al }))}
                    accessibilityRole="button"
                    accessibilityLabel={`${m.name}, ${m.note}`}
                    style={[styles.mode, { borderColor: on ? c.accent : c.line, backgroundColor: on ? c.accentSoft : 'transparent' }]}>
                    <Text style={{ color: on ? c.accent : c.text, fontWeight: '700' }}>
                      {on && p.playing ? '❚❚ ' : '▶ '}
                      {m.name}
                    </Text>
                    <Text style={{ color: c.textSecondary, fontSize: 11 }}>
                      {d ? mmss(d) : ''}
                      {saved ? tx(' · офлайн', ' · oflayn', ' · offline') : ''}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      ))}

      {bytes > 0 && (
        <Card>
          <Body muted>{tx('Скачано аудио', 'Yuklangan audio', 'Downloaded audio')}: {(bytes / 1048576).toFixed(1)} {tx('МБ', 'MB', 'MB')}.</Body>
          <Button
            kind="secondary"
            title={tx('Удалить скачанное', 'Yuklanganlarni o‘chirish', 'Delete downloads')}
            onPress={() => {
              deleteDownloads();
              setBytes(0);
            }}
          />
        </Card>
      )}
    </Screen>
  );
}

function Ctl({ label, onPress, color, big }: { label: string; onPress: () => void; color: string; big?: boolean }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" hitSlop={8} style={[styles.ctl, big && { paddingHorizontal: 26 }, { borderColor: color }]}>
      <Text style={{ color, fontWeight: '800', fontSize: big ? 18 : 15 }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth },
  icon: { fontSize: 22, opacity: 0.85, marginTop: 2 },
  modes: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  mode: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 7, minWidth: 86 },
  controls: { flexDirection: 'row', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 4 },
  ctl: { borderWidth: 1.5, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 10 },
  rate: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 5 },
});
