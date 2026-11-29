// Onboarding of the daily rhythm (6 questions) and reminder settings. Editable later from Progress.
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Card, H1, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { useProgress } from '@/lib/progress-store';
import { DEFAULT_ROUTINE, daySlots, setupNotifications, type Routine } from '@/lib/routine';

const hh = (h: number) => `${String(h).padStart(2, '0')}:00`;

export default function RoutineScreen() {
  const c = useTheme();
  const { progress, setRoutine } = useProgress();
  const [r, setR] = useState<Routine>(progress.routine ?? DEFAULT_ROUTINE);
  const [note, setNote] = useState<string | null>(null);
  const set = <K extends keyof Routine>(k: K, v: Routine[K]) => setR((x) => ({ ...x, [k]: v }));
  const exit = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Screen tabs={false}>
      <Pressable onPress={exit} hitSlop={12}>
        <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>← Назад</Text>
      </Pressable>
      <H1>Ваш распорядок</H1>
      <Body muted>Шесть вопросов, чтобы приложение подстроилось под ваш день. Поменять можно в любой момент во вкладке «Прогресс».</Body>

      <Card>
        <Q label="Во сколько обычно просыпаетесь?">
          <Stepper value={hh(r.wake)} onMinus={() => set('wake', Math.max(4, r.wake - 1))} onPlus={() => set('wake', Math.min(12, r.wake + 1))} />
        </Q>
        <Q label="Сколько времени в дороге (в одну сторону)?">
          <Chips value={r.commute} options={[[0, 'Нет'], [20, '20 мин'], [40, '40 мин'], [60, '1 час+']]} onPick={(v) => set('commute', v)} />
        </Q>
        <Q label="Когда на работе чаще всего свободны?">
          <View style={[styles.row, { flexWrap: 'wrap' }]}>
            <Stepper value={`с ${hh(r.workFrom)}`} onMinus={() => set('workFrom', Math.max(6, r.workFrom - 1))} onPlus={() => set('workFrom', Math.min(r.workTo - 1, r.workFrom + 1))} />
            <Stepper value={`до ${hh(r.workTo)}`} onMinus={() => set('workTo', Math.max(r.workFrom + 1, r.workTo - 1))} onPlus={() => set('workTo', Math.min(22, r.workTo + 1))} />
          </View>
        </Q>
        <Q label="Во сколько ужинаете?">
          <Stepper value={hh(r.dinner)} onMinus={() => set('dinner', Math.max(16, r.dinner - 1))} onPlus={() => set('dinner', Math.min(23, r.dinner + 1))} />
        </Q>
        <Q label="Когда обычно начинаете смотреть YouTube или соцсети?">
          <Stepper value={hh(r.screen)} onMinus={() => set('screen', Math.max(16, r.screen - 1))} onPlus={() => set('screen', Math.min(23, r.screen + 1))} />
        </Q>
        <Q label="Когда удобнее слушать аудиоуроки?">
          <Chips<Routine['audio']> value={r.audio} options={[['commute', 'В дороге'], ['evening', 'Вечером'], ['both', 'И там, и там'], ['none', 'Не слушаю']]} onPick={(v) => set('audio', v)} />
        </Q>
      </Card>

      <Card>
        <Label>Напоминания</Label>
        <Q label="Квизы на работе">
          <Chips value={r.every} options={[[1, 'Каждый час'], [2, 'Раз в 2 часа'], [3, 'Раз в 3 часа']]} onPick={(v) => set('every', v)} />
        </Q>
        <Q label="Тишина после">
          <Stepper value={hh(r.sleep)} onMinus={() => set('sleep', Math.max(r.dinner + 1, r.sleep - 1))} onPlus={() => set('sleep', Math.min(24, r.sleep + 1))} />
        </Q>
        <Q label="Выходные">
          <Chips value={r.weekends} options={[[true, 'Напоминать'], [false, 'Не беспокоить']]} onPick={(v) => set('weekends', v)} />
        </Q>
        <Q label="Напоминания вообще">
          <Chips value={r.enabled} options={[[true, 'Включены'], [false, 'Выключены']]} onPick={(v) => set('enabled', v)} />
        </Q>
        <Body muted>
          Ваш день: {daySlots(r, progress).map((s) => `${String(s.h).padStart(2, '0')}:${String(s.m).padStart(2, '0')} ${s.title}`).join(' · ')}. Если вы только что занимались или миссия уже выполнена, напоминание не придёт.
        </Body>
      </Card>

      {!!note && <Body>{note}</Body>}
      <Button
        title="Сохранить"
        onPress={async () => {
          setRoutine(r);
          const ok = r.enabled ? await setupNotifications() : true;
          if (!ok) return setNote('Разрешите уведомления в настройках телефона, иначе напоминания не придут.');
          exit();
        }}
      />
    </Screen>
  );
}

function Q({ label, children }: { label: string; children: ReactNode }) {
  const c = useTheme();
  return (
    <View style={{ gap: 8, paddingVertical: 6 }}>
      <Text style={{ color: c.text, fontWeight: '600', fontSize: 15 }}>{label}</Text>
      {children}
    </View>
  );
}

function Stepper({ value, onMinus, onPlus }: { value: string; onMinus: () => void; onPlus: () => void }) {
  const c = useTheme();
  const btn = (t: string, f: () => void) => (
    <Pressable onPress={f} accessibilityRole="button" style={[styles.step, { borderColor: c.line }]} hitSlop={6}>
      <Text style={{ color: c.accent, fontSize: 20, fontWeight: '700' }}>{t}</Text>
    </Pressable>
  );
  return (
    <View style={styles.row}>
      {btn('−', onMinus)}
      <Text style={{ color: c.text, fontSize: 17, fontWeight: '700', minWidth: 70, textAlign: 'center', fontVariant: ['tabular-nums'] }}>{value}</Text>
      {btn('+', onPlus)}
    </View>
  );
}

function Chips<T>({ value, options, onPick }: { value: T; options: [T, string][]; onPick: (v: T) => void }) {
  const c = useTheme();
  return (
    <View style={[styles.row, { flexWrap: 'wrap' }]}>
      {options.map(([v, l]) => {
        const on = v === value;
        return (
          <Pressable key={l} onPress={() => onPick(v)} accessibilityRole="button" accessibilityState={{ selected: on }}
            style={[styles.chip, { borderColor: on ? c.accent : c.line, backgroundColor: on ? c.accentSoft : 'transparent' }]}>
            <Text style={{ color: on ? c.accent : c.text, fontWeight: '600' }}>{l}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  step: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, borderWidth: 1 },
});
