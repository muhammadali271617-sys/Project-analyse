// Mock CBE: Section A 35 × 2 marks, Section B consolidation 15 + single-entity accounts 15, 2 hours.
// No hints or feedback during the exam; answers still feed mistake replay.
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useI18n } from '@/lib/i18n';
import { QuestionView } from '@/components/question-view';
import { Bar, Body, Button, Card, H1, H2, Label, Screen } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { MINI_EXAMS, buildExam, buildMini, topicById } from '@/lib/engine';
import { useTopics } from '@/lib/use-topics';
import { questionFromId } from '@/lib/progress';
import { useProgress } from '@/lib/progress-store';

type Mark = { id: string; got: number; max: number; b: boolean };

export default function ExamScreen() {
  const L10 = useTopics();
  const c = useTheme();
  const { tx, lang } = useI18n();
  const { answer, saveExam } = useProgress();
  const { mini: miniId } = useLocalSearchParams<{ mini?: string }>();
  const mini = MINI_EXAMS.find((m) => m.id === miniId);
  const exam = useMemo(
    () => (mini ? { seed: 0, sectionA: buildMini(mini, Date.now()), sectionB: [] as string[], minutes: mini.minutes, passMark: 50 } : buildExam(Date.now())),
    [mini],
  );
  const ids = useMemo(() => [...exam.sectionA, ...exam.sectionB.filter((x): x is string => !!x)], [exam]);
  const [started, setStarted] = useState(false);
  const [pos, setPos] = useState(0);
  const [marks, setMarks] = useState<Mark[]>([]);
  const t0 = useRef(0);
  const [now, setNow] = useState(Date.now());
  const [finished, setFinished] = useState(false);

  const left = Math.max(0, exam.minutes * 60 - Math.floor((now - t0.current) / 1000));
  useEffect(() => {
    if (!started || finished) return;
    const h = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(h);
  }, [started, finished]);
  useEffect(() => {
    if (started && !finished && (left === 0 || pos >= ids.length)) setFinished(true);
  }, [left, pos, ids.length, started, finished]);

  const mA = exam.marks?.a ?? 2, mB = exam.marks?.b ?? 15;
  const res = useMemo(() => {
    const a = marks.filter((m) => !m.b).reduce((s, m) => s + (m.got >= m.max ? mA : 0), 0);
    const b = marks.filter((m) => m.b).reduce((s, m) => s + (m.max ? (m.got / m.max) * mB : 0), 0);
    const wrong = new Map<string, number>();
    marks.filter((m) => m.got < m.max).forEach((m) => wrong.set(m.id.split('|')[0], (wrong.get(m.id.split('|')[0]) ?? 0) + 1));
    const pct = mini ? Math.round((marks.filter((m) => m.got >= m.max).length / Math.max(1, ids.length)) * 100) : Math.round(a + b);
    return { a, b: Math.round(b * 10) / 10, pct, weak: [...wrong.entries()].sort((x, y) => y[1] - x[1]).slice(0, 5) };
  }, [marks, mini, ids.length, mA, mB]);

  const saved = useRef(false);
  useEffect(() => {
    if (finished && !saved.current && marks.length && !mini) {
      saved.current = true;
      saveExam({ at: Date.now(), pct: res.pct, a: res.a, b: res.b, minutes: Math.round((Date.now() - t0.current) / 60000) });
    }
  }, [finished, marks.length, res, saveExam]);

  const exit = () => (router.canGoBack() ? router.back() : router.replace('/'));

  if (!started)
    return (
      <Screen tabs={false}>
        <Pressable onPress={exit} hitSlop={12}>
          <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>{tx('← Выйти', '← Chiqish', '← Exit')}</Text>
        </Pressable>
        <H1>{mini ? mini.title : tx('Пробный экзамен', 'Sinov imtihoni', 'Mock exam')}</H1>
        <Card>
          {mini ? (
            <Body>{tx(`${ids.length} вопросов, ${mini.minutes} минут. Темы`, `${ids.length} ta savol, ${mini.minutes} daqiqa. Mavzular`, `${ids.length} questions, ${mini.minutes} minutes. Topics`)}: {mini.tids.map((t) => L10.topic(t)?.name).join(', ')}.</Body>
          ) : exam.info ? (
            <>
              {(exam.info[lang as 'ru' | 'uz' | 'en'] ?? exam.info.ru).map((line, k) => (
                <Body key={k}>{line}</Body>
              ))}
            </>
          ) : (
            <>
              <Body>{tx('Section A: 35 вопросов по 2 балла.', 'Section A: 35 ta savol, har biri 2 ball.', 'Section A: 35 questions, 2 marks each.')}</Body>
              <Body>{tx('Section B: консолидация (15 баллов) и отчётность одной компании (15 баллов).', 'Section B: konsolidatsiya (15 ball) va bitta kompaniya hisoboti (15 ball).', 'Section B: consolidation (15 marks) and single-entity accounts (15 marks).')}</Body>
            </>
          )}
          <Body>{mini || exam.info ? '' : tx('Время 2 часа, проходной балл 50%. ', 'Vaqt 2 soat, o‘tish bali 50%. ', 'Time 2 hours, pass mark 50%. ')}{tx('Подсказок и проверки по ходу нет, итог в конце.', 'Maslahat va oraliq tekshiruv yo‘q, natija oxirida.', 'No hints or checking along the way, the result is at the end.')}</Body>
          <Button
            title={tx('Начать экзамен', 'Imtihonni boshlash', 'Start exam')}
            onPress={() => {
              t0.current = Date.now();
              setNow(Date.now());
              setStarted(true);
            }}
          />
        </Card>
      </Screen>
    );

  if (finished)
    return (
      <Screen tabs={false}>
        <H1>{res.pct}%</H1>
        <Body>{res.pct >= exam.passMark ? tx('Экзамен сдан. Отличная работа.', 'Imtihon topshirildi. Ajoyib ish.', 'Exam passed. Great work.') : tx('Пока ниже 50%. Ошибки ушли на повтор, следующий пробник будет лучше.', 'Hozircha 50% dan past. Xatolar takrorga yuborildi, keyingi sinov yaxshiroq bo‘ladi.', 'Below 50% for now. Mistakes went to review, the next mock will be better.')}</Body>
        <Card style={mini ? { display: 'none' } : undefined}>
          <Label>{exam.labels?.a ?? 'Section A'}</Label>
          <Text style={{ color: c.text, fontSize: 20, fontWeight: '800' }}>{res.a} / {exam.sectionA.length * mA}</Text>
          <Label>{exam.labels?.b ?? 'Section B'}</Label>
          <Text style={{ color: c.text, fontSize: 20, fontWeight: '800' }}>{res.b} / {exam.sectionB.length * mB}</Text>
          <Body muted>{tx(`Отвечено ${marks.length} из ${ids.length}.`, `${ids.length} tadan ${marks.length} tasiga javob berildi.`, `Answered ${marks.length} of ${ids.length}.`)}</Body>
        </Card>
        {res.weak.length > 0 && (
          <Card>
            <H2>{tx('Где больше всего ошибок', 'Eng ko‘p xato qayerda', 'Where most mistakes are')}</H2>
            {res.weak.map(([tid, n]) => (
              <Body key={tid}>
                {L10.topic(tid)?.icon} {L10.topic(tid)?.name}: {n}
              </Body>
            ))}
          </Card>
        )}
        <Button title={tx('На главную', 'Bosh sahifaga', 'Home')} onPress={() => router.replace('/')} />
      </Screen>
    );

  const q = questionFromId(ids[pos]);
  const inB = pos >= exam.sectionA.length;
  const mm = Math.floor(left / 60);
  return (
    <Screen tabs={false}>
      <View style={styles.top}>
        <Pressable onPress={() => setFinished(true)} hitSlop={12}>
          <Text style={{ color: c.accent, fontWeight: '700', fontSize: 16 }}>{tx('Завершить', 'Yakunlash', 'Finish')}</Text>
        </Pressable>
        <Text style={{ color: left < 600 ? c.bad : c.textSecondary, fontVariant: ['tabular-nums'], fontWeight: '700' }}>
          {Math.floor(mm / 60)}:{String(mm % 60).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}
        </Text>
        <Text style={{ color: c.textSecondary, fontVariant: ['tabular-nums'] }}>
          {inB ? 'B' : 'A'} · {pos + 1} / {ids.length}
        </Text>
      </View>
      <Bar value={(pos / ids.length) * 100} />
      <QuestionView
        key={q.id}
        q={q}
        exam
        onAnswered={(ok, _sure, s) => {
          answer(q, ok, undefined);
          setMarks((m) => [...m, { id: q.id, got: s?.got ?? (ok ? 1 : 0), max: s?.max ?? 1, b: inB }]);
        }}
        onNext={() => setPos((p) => p + 1)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
});
