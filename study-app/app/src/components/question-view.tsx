// One question: options or number input, "уверен / не уверен", checking and the explanation.
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { RichText } from '@/components/rich-text';
import { SqlQuestion } from '@/components/sql-question';
import { Body, Button, Card, Label } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { ansText, localizeQ, scoreQ, type Question } from '@/lib/engine';
import { useI18n } from '@/lib/i18n';
import { REASONS } from '@/lib/progress';
import { useProgress } from '@/lib/progress-store';
import { reasonLabel } from '@/lib/reason-names';
import { useTopics } from '@/lib/use-topics';

type PartResp = number | number[] | string | undefined;

/** SQL tasks get their own editor screen; every other kind is answered here. */
export function QuestionView(props: Parameters<typeof OptionQuestion>[0]) {
  return props.q.k === 'sql' ? <SqlQuestion {...props} /> : <OptionQuestion {...props} />;
}

function OptionQuestion({
  q: q0,
  onAnswered,
  onNext,
  exam = false,
}: {
  q: Question;
  onAnswered: (ok: boolean, sure?: boolean, score?: { got: number; max: number }) => void;
  onNext: () => void;
  /** Exam mode: no hints, no feedback; the answer is recorded and the next question opens. */
  exam?: boolean;
}) {
  const c = useTheme();
  const { lang, t, tx } = useI18n();
  const q = useMemo(() => localizeQ(q0, lang), [q0, lang]);
  const { progress, tag } = useProgress();
  const why = progress.ans[q.id]?.why;
  const parts = q.k === 'multi' ? q.parts! : [q];
  const [resp, setResp] = useState<PartResp[]>(() => parts.map(() => undefined));
  const [sure, setSure] = useState<boolean | undefined>(undefined);
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const topic = useTopics().topic(q.tid);

  const setPart = (i: number, v: PartResp) => !checked && setResp((r) => r.map((x, j) => (j === i ? v : x)));
  const complete = resp.every((r) => r !== undefined && r !== '' && !(Array.isArray(r) && r.length === 0));
  const result = checked ? scoreQ(q, q.k === 'multi' ? resp : (resp[0] as never)) : null;

  const check = () => {
    const s = scoreQ(q, q.k === 'multi' ? resp : (resp[0] as never));
    if (exam) {
      onAnswered(s.ok, undefined, s);
      return onNext();
    }
    setChecked(true);
    onAnswered(s.ok, sure, s);
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.meta}>
        <Label>
          {topic?.icon} {topic?.name}
        </Label>
        <Label>{q.k === 'multi' ? t('q.marks', { n: q.marks ?? 0 }) : q.L >= 3 ? t('q.hard') : q.L === 2 ? t('q.mid') : t('q.easy')}</Label>
      </View>

      <Card>
        <RichText html={q.q} />
      </Card>

      {parts.map((p, i) => (
        <View key={i} style={styles.part}>
          {q.k === 'multi' && (
            <Card>
              <RichText html={`<b>${i + 1}.</b> ` + p.q} size={15} />
            </Card>
          )}
          {p.k === 'num' ? (
            <NumInput value={(resp[i] as string) ?? ''} onChange={(v) => setPart(i, v)} unit={p.unit} disabled={checked} />
          ) : (
            p.o!.map((o, j) => {
              const picked = p.k === 'mr' ? ((resp[i] as number[]) ?? []).includes(j) : resp[i] === j;
              const right = Array.isArray(p.a) ? p.a.includes(j) : p.a === j;
              const state = !checked ? (picked ? 'picked' : 'idle') : right ? 'right' : picked ? 'wrong' : 'idle';
              return (
                <Pressable
                  key={j}
                  accessibilityRole={p.k === 'mr' ? 'checkbox' : 'radio'}
                  accessibilityState={{ checked: picked }}
                  onPress={() => {
                    if (p.k === 'mr') {
                      const cur = (resp[i] as number[]) ?? [];
                      setPart(i, cur.includes(j) ? cur.filter((x) => x !== j) : [...cur, j]);
                    } else setPart(i, j);
                  }}
                  style={[
                    styles.opt,
                    { borderColor: c.line, backgroundColor: c.backgroundElement },
                    state === 'picked' && { borderColor: c.accent, backgroundColor: c.accentSoft },
                    state === 'right' && { borderColor: c.good, backgroundColor: c.goodSoft },
                    state === 'wrong' && { borderColor: c.bad, backgroundColor: c.badSoft },
                  ]}>
                  <View style={[styles.box, p.k === 'mr' ? styles.square : styles.round, { borderColor: picked ? c.accent : c.line }]}>
                    {picked && <View style={[p.k === 'mr' ? styles.squareFill : styles.roundFill, { backgroundColor: c.accent }]} />}
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <RichText html={o} size={15} />
                  </View>
                </Pressable>
              );
            })
          )}
          {checked && q.k === 'multi' && (
            <Body muted>
              {t('q.correct')} <Text style={{ fontWeight: '700', color: c.text }}>{ansText(p)}</Text>
            </Body>
          )}
        </View>
      ))}

      {!checked && (
        <>
          <View style={styles.row}>
            {!exam && <Chip label={t('q.sure')} on={sure === true} onPress={() => setSure(sure === true ? undefined : true)} />}
            {!exam && <Chip label={t('q.unsure')} on={sure === false} onPress={() => setSure(sure === false ? undefined : false)} />}
            {!exam && !!q.h && <Chip label={showHint ? t('q.hideHint') : t('q.hint')} on={showHint} onPress={() => setShowHint(!showHint)} />}
          </View>
          {showHint && !!q.h && (
            <Card>
              <RichText html={q.h} size={15} />
            </Card>
          )}
          <Button title={exam ? t('q.answer') : t('q.check')} onPress={check} disabled={!complete} />
        </>
      )}

      {checked && result && (
        <>
          <Card style={{ borderColor: result.ok ? c.good : c.bad, borderWidth: 1.5 }}>
            <Text style={[styles.verdict, { color: result.ok ? c.good : c.bad }]}>
              {result.ok ? t('q.right') : q.k === 'multi' ? t('q.got', { a: result.got, b: result.max }) : t('q.wrong')}
              {result.ok && sure === false ? tx(' (но вы не были уверены, вопрос вернётся на повтор)', ' (lekin ishonchingiz komil emas edi, savol takrorga qaytadi)', ' (but you were not sure, so it comes back for review)') : ''}
            </Text>
            {!result.ok && q.k !== 'multi' && (
              <Body>
                {t('q.correct')} <Text style={{ fontWeight: '700' }}>{stripTags(ansText(q))}</Text>
              </Body>
            )}
            {!!q.ex && <RichText html={q.ex} size={15} />}
          </Card>
          {!result.ok && !exam && (
            <Card>
              <Label>{tx('Почему ошибка? Один тап поможет в работе над ошибками', 'Nega xato? Bir bosish xatolar ustida ishlashga yordam beradi', 'Why the mistake? One tap helps your mistake review')}</Label>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {REASONS.map((r) => (
                  <Chip key={r} label={reasonLabel(r, tx)} on={why === r} onPress={() => tag(q.id, r)} />
                ))}
              </View>
            </Card>
          )}
          <Button title={t('q.next')} onPress={onNext} />
        </>
      )}
    </View>
  );
}

function NumInput({ value, onChange, unit, disabled }: { value: string; onChange: (v: string) => void; unit?: string; disabled: boolean }) {
  const { tx } = useI18n();
  const c = useTheme();
  return (
    <View style={[styles.num, { borderColor: c.line, backgroundColor: c.backgroundElement }]}>
      {unit === '$' && <Text style={[styles.numText, { color: c.textSecondary }]}>$</Text>}
      <TextInput
        value={value}
        onChangeText={onChange}
        editable={!disabled}
        keyboardType="numbers-and-punctuation"
        placeholder={tx('Ваш ответ', 'Javobingiz', 'Your answer')}
        placeholderTextColor={c.textSecondary}
        style={[styles.numText, { flex: 1, color: c.text }]}
      />
      {!!unit && unit !== '$' && <Text style={[styles.numText, { color: c.textSecondary }]}>{unit}</Text>}
    </View>
  );
}

function Chip({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: on }}
      style={[styles.chip, { borderColor: on ? c.accent : c.line, backgroundColor: on ? c.accentSoft : 'transparent' }]}>
      <Text style={{ color: on ? c.accent : c.textSecondary, fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

const stripTags = (s: string) => s.replace(/<[^>]+>/g, '');

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  part: { gap: 8 },
  opt: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 14, borderRadius: 14, borderWidth: 1.5 },
  box: { width: 22, height: 22, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  round: { borderRadius: 11 },
  square: { borderRadius: 6 },
  roundFill: { width: 10, height: 10, borderRadius: 5 },
  squareFill: { width: 12, height: 12, borderRadius: 3 },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 99, borderWidth: 1.5 },
  verdict: { fontSize: 18, fontWeight: '800' },
  num: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 14 },
  numText: { fontSize: 18, paddingVertical: 12, fontVariant: ['tabular-nums'] },
});
