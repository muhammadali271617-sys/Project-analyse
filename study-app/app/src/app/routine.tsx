// Onboarding of the daily rhythm (6 questions) and reminder settings. Editable later from Progress.
import { router } from 'expo-router';
import { APP } from '@/lib/variant';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Card, H1, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { useI18n } from '@/lib/i18n';
import { useProgress } from '@/lib/progress-store';
import { DEFAULT_ROUTINE, daySlots, setupNotifications, type Routine } from '@/lib/routine';

const hh = (h: number) => `${String(h).padStart(2, '0')}:00`;

export default function RoutineScreen() {
  const c = useTheme();
  const { progress, setRoutine } = useProgress();
  const { tx, lang } = useI18n();
  const [r, setR] = useState<Routine>(progress.routine ?? DEFAULT_ROUTINE);
  const [note, setNote] = useState<string | null>(null);
  const set = <K extends keyof Routine>(k: K, v: Routine[K]) => setR((x) => ({ ...x, [k]: v }));
  const exit = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <Screen tabs={false}>
      <Pressable onPress={exit} hitSlop={12}>
        <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>{tx('← Назад', '← Orqaga', '← Back')}</Text>
      </Pressable>
      <H1>{tx('Ваш распорядок', 'Kun tartibingiz', 'Your routine')}</H1>
      <Body muted>{tx('Шесть вопросов, чтобы приложение подстроилось под ваш день. Поменять можно в любой момент во вкладке «Прогресс».', 'Ilova kuningizga moslashishi uchun oltita savol. Istalgan vaqtda «Natijalar» bo‘limida o‘zgartirish mumkin.', 'Six questions so the app fits your day. You can change them any time in the Progress tab.')}</Body>

      <Card>
        <Q label={tx('Во сколько обычно просыпаетесь?', 'Odatda soat nechada uyg‘onasiz?', 'When do you usually wake up?')}>
          <Stepper value={hh(r.wake)} onMinus={() => set('wake', Math.max(4, r.wake - 1))} onPlus={() => set('wake', Math.min(12, r.wake + 1))} />
        </Q>
        <Q label={tx('Сколько времени в дороге (в одну сторону)?', 'Yo‘lda qancha vaqt ketadi (bir tomonga)?', 'How long is your commute (one way)?')}>
          <Chips value={r.commute} options={[[0, tx('Нет', 'Yo‘q', 'None')], [20, tx('20 мин', '20 daq', '20 min')], [40, tx('40 мин', '40 daq', '40 min')], [60, tx('1 час+', '1 soat+', '1 hour+')]]} onPick={(v) => set('commute', v)} />
        </Q>
        <Q label={tx('Когда на работе чаще всего свободны?', 'Ishda qachon ko‘proq bo‘shsiz?', 'When are you usually free at work?')}>
          <View style={[styles.row, { flexWrap: 'wrap' }]}>
            <Stepper value={`${tx('с', 'dan', 'from')} ${hh(r.workFrom)}`} onMinus={() => set('workFrom', Math.max(6, r.workFrom - 1))} onPlus={() => set('workFrom', Math.min(r.workTo - 1, r.workFrom + 1))} />
            <Stepper value={`${tx('до', 'gacha', 'to')} ${hh(r.workTo)}`} onMinus={() => set('workTo', Math.max(r.workFrom + 1, r.workTo - 1))} onPlus={() => set('workTo', Math.min(22, r.workTo + 1))} />
          </View>
        </Q>
        <Q label={tx('Во сколько ужинаете?', 'Soat nechada kechki ovqat qilasiz?', 'When do you have dinner?')}>
          <Stepper value={hh(r.dinner)} onMinus={() => set('dinner', Math.max(16, r.dinner - 1))} onPlus={() => set('dinner', Math.min(23, r.dinner + 1))} />
        </Q>
        <Q label={tx('Когда обычно начинаете смотреть YouTube или соцсети?', 'Odatda qachon YouTube yoki ijtimoiy tarmoqlarni ko‘ra boshlaysiz?', 'When do you usually start watching YouTube or social media?')}>
          <Stepper value={hh(r.screen)} onMinus={() => set('screen', Math.max(16, r.screen - 1))} onPlus={() => set('screen', Math.min(23, r.screen + 1))} />
        </Q>
        {APP.audio && <Q label={tx('Когда удобнее слушать аудиоуроки?', 'Audiodarslarni qachon tinglash qulay?', 'When is it convenient to listen to audio lessons?')}>
          <Chips<Routine['audio']> value={r.audio} options={[['commute', tx('В дороге', 'Yo‘lda', 'Commuting')], ['evening', tx('Вечером', 'Kechqurun', 'Evening')], ['both', tx('И там, и там', 'Ikkalasida ham', 'Both')], ['none', tx('Не слушаю', 'Tinglamayman', 'I don’t listen')]]} onPick={(v) => set('audio', v)} />
        </Q>}
      </Card>

      <Card>
        <Label>{tx('Напоминания', 'Eslatmalar', 'Reminders')}</Label>
        <Q label={tx('Квизы на работе', 'Ishdagi kvizlar', 'Quizzes at work')}>
          <Chips value={r.every} options={[[1, tx('Каждый час', 'Har soatda', 'Every hour')], [2, tx('Раз в 2 часа', 'Har 2 soatda', 'Every 2 hours')], [3, tx('Раз в 3 часа', 'Har 3 soatda', 'Every 3 hours')]]} onPick={(v) => set('every', v)} />
        </Q>
        <Q label={tx('Тишина после', 'Jimlik', 'Quiet after')}>
          <Stepper value={hh(r.sleep)} onMinus={() => set('sleep', Math.max(r.dinner + 1, r.sleep - 1))} onPlus={() => set('sleep', Math.min(24, r.sleep + 1))} />
        </Q>
        <Q label={tx('Выходные', 'Dam olish kunlari', 'Weekends')}>
          <Chips value={r.weekends} options={[[true, tx('Напоминать', 'Eslatish', 'Remind')], [false, tx('Не беспокоить', 'Bezovta qilmaslik', 'Do not disturb')]]} onPick={(v) => set('weekends', v)} />
        </Q>
        <Q label={tx('Напоминания вообще', 'Eslatmalar umuman', 'Reminders overall')}>
          <Chips value={r.enabled} options={[[true, tx('Включены', 'Yoqilgan', 'On')], [false, tx('Выключены', 'O‘chirilgan', 'Off')]]} onPick={(v) => set('enabled', v)} />
        </Q>
        <Body muted>
          {tx('Ваш день', 'Kuningiz', 'Your day')}: {daySlots(r, progress, lang).map((s) => `${String(s.h).padStart(2, '0')}:${String(s.m).padStart(2, '0')} ${s.title}`).join(' · ')}. {tx('Если вы только что занимались или миссия уже выполнена, напоминание не придёт.', 'Agar hozirgina shug‘ullangan bo‘lsangiz yoki missiya bajarilgan bo‘lsa, eslatma kelmaydi.', 'If you have just studied or the mission is done, no reminder comes.')}
        </Body>
      </Card>

      {!!note && <Body>{note}</Body>}
      <Button
        title={tx('Сохранить', 'Saqlash', 'Save')}
        onPress={async () => {
          setRoutine(r);
          const ok = r.enabled ? await setupNotifications() : true;
          if (!ok) return setNote(tx('Разрешите уведомления в настройках телефона, иначе напоминания не придут.', 'Telefon sozlamalarida bildirishnomalarga ruxsat bering, aks holda eslatmalar kelmaydi.', 'Allow notifications in the phone settings, otherwise reminders will not arrive.'));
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
