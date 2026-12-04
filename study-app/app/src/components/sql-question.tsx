// One SQL task: the learner writes a query, runs it on a fresh copy of the training database as often as they
// like, then checks it: the app runs the reference query too and compares the results (see lib/sql-core.ts).
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RichText } from '@/components/rich-text';
import { ResultTable, SchemaBrowser, SqlEditor } from '@/components/sql-ui';
import { Body, Button, Card, Label } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';
import { localizeQ, type Question } from '@/lib/engine';
import { useI18n } from '@/lib/i18n';
import { REASONS } from '@/lib/progress';
import { useProgress } from '@/lib/progress-store';
import { reasonLabel } from '@/lib/reason-names';
import { checkTask, freshDb, runScript, type SqlResult, type Verdict } from '@/lib/sql-core';
import { openSqlDb } from '@/lib/sql-db';
import { useTopics } from '@/lib/use-topics';

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function SqlQuestion({
  q: q0,
  onAnswered,
  onNext,
  exam = false,
}: {
  q: Question;
  onAnswered: (ok: boolean, sure?: boolean, score?: { got: number; max: number }) => void;
  onNext: () => void;
  exam?: boolean;
}) {
  const c = useTheme();
  const { lang, t, tx } = useI18n();
  const q = useMemo(() => localizeQ(q0, lang), [q0, lang]);
  const { progress, tag } = useProgress();
  const why = progress.ans[q.id]?.why;
  const topic = useTopics().topic(q.tid);
  const [sql, setSql] = useState('');
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<{ res?: SqlResult; error?: string } | null>(null);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [sure, setSure] = useState<boolean | undefined>(undefined);
  const [showSchema, setShowSchema] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const run = async () => {
    setBusy(true);
    try {
      const db = await freshDb(openSqlDb);
      try {
        setOut({ res: await runScript(db, sql) });
      } finally {
        await db.close();
      }
    } catch (e) {
      setOut({ error: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  };
  const check = async () => {
    setBusy(true);
    try {
      const v = await checkTask(openSqlDb, q, sql);
      const s = { got: v.ok ? 2 : 0, max: 2 };
      if (exam) {
        onAnswered(v.ok, undefined, s);
        return onNext();
      }
      setVerdict(v);
      onAnswered(v.ok, sure, s);
    } catch (e) {
      setOut({ error: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.meta}>
        <Label>
          {topic?.icon} {topic?.name}
        </Label>
        <Label>{tx('Запрос', 'So‘rov', 'Query')} · {q.L >= 3 ? t('q.hard') : q.L === 2 ? t('q.mid') : t('q.easy')}</Label>
      </View>

      <Card>
        <RichText html={q.q} />
      </Card>

      <View style={styles.row}>
        <Chip label={tx('Таблицы', 'Jadvallar', 'Tables')} on={showSchema} onPress={() => setShowSchema(!showSchema)} />
        {!exam && !!q.h && <Chip label={showHint ? t('q.hideHint') : t('q.hint')} on={showHint} onPress={() => setShowHint(!showHint)} />}
      </View>
      {showSchema && <SchemaBrowser onPick={(n) => setSql((s) => (s && !/\s$/.test(s) ? s + ' ' : s) + n)} />}
      {showHint && !!q.h && (
        <Card>
          <RichText html={q.h} size={15} />
        </Card>
      )}

      <SqlEditor value={sql} onChange={setSql} editable={!verdict} />

      {!verdict && (
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Button title={busy ? '…' : tx('▶ Выполнить', '▶ Bajarish', '▶ Run')} onPress={run} disabled={!sql.trim() || busy} kind="secondary" />
          </View>
          <View style={{ flex: 1 }}>
            <Button title={exam ? t('q.answer') : t('q.check')} onPress={check} disabled={!sql.trim() || busy} />
          </View>
        </View>
      )}

      {out?.error && (
        <Card style={{ borderColor: c.bad, borderWidth: 1.5 }}>
          <Text style={{ color: c.bad, fontWeight: '700' }}>{tx('Ошибка SQL', 'SQL xatosi', 'SQL error')}</Text>
          <Text style={{ color: c.text }}>{out.error}</Text>
        </Card>
      )}
      {out?.res && !verdict && <ResultTable res={out.res} />}

      {!verdict && !exam && (
        <View style={styles.row}>
          <Chip label={t('q.sure')} on={sure === true} onPress={() => setSure(sure === true ? undefined : true)} />
          <Chip label={t('q.unsure')} on={sure === false} onPress={() => setSure(sure === false ? undefined : false)} />
        </View>
      )}

      {verdict && (
        <>
          <Card style={{ borderColor: verdict.ok ? c.good : c.bad, borderWidth: 1.5 }}>
            <Text style={[styles.verdict, { color: verdict.ok ? c.good : c.bad }]}>
              {verdict.ok ? t('q.right') : t('q.wrong')}
              {verdict.ok && sure === false ? tx(' (но вы не были уверены, задача вернётся на повтор)', ' (lekin ishonchingiz komil emas edi, masala takrorga qaytadi)', ' (but you were not sure, so it comes back for review)') : ''}
            </Text>
            {!verdict.ok && (
              <Body>
                {verdict.error
                  ? tx('Запрос выполнился с ошибкой: ', 'So‘rov xato bilan bajarildi: ', 'The query failed: ') + verdict.error
                  : verdict.missing
                    ? tx('Результат совпал, но в решении нет команды, которую требует задача.', 'Natija mos keldi, lekin yechimda masala talab qilgan buyruq yo‘q.', 'The result matches, but the solution does not use the command the task asks for.')
                    : tx('Результат отличается от ожидаемого (сравниваются строки и значения; названия столбцов не важны).', 'Natija kutilganidan farq qiladi (qatorlar va qiymatlar solishtiriladi; ustun nomlari muhim emas).', 'The result differs from the expected one (rows and values are compared; column names do not matter).')}
              </Body>
            )}
            <Label>{tx('Эталонное решение', 'Namunaviy yechim', 'Reference solution')}</Label>
            <RichText html={'<pre>' + escapeHtml(formatSql(q.sol ?? '')) + '</pre>'} size={15} />
            {!!q.ex && <RichText html={q.ex} size={15} />}
          </Card>
          {!verdict.ok && (
            <>
              {verdict.got && (
                <>
                  <Label>{tx('Ваш результат', 'Sizning natijangiz', 'Your result')}</Label>
                  <ResultTable res={verdict.got} limit={20} />
                </>
              )}
              <Label>{tx('Ожидаемый результат', 'Kutilgan natija', 'Expected result')}</Label>
              <ResultTable res={verdict.want} limit={20} />
              <Card>
                <Label>{tx('Почему ошибка? Один тап поможет в работе над ошибками', 'Nega xato? Bir bosish xatolar ustida ishlashga yordam beradi', 'Why the mistake? One tap helps your mistake review')}</Label>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {REASONS.map((r) => (
                    <Chip key={r} label={reasonLabel(r, tx)} on={why === r} onPress={() => tag(q.id, r)} />
                  ))}
                </View>
              </Card>
            </>
          )}
          <Button title={t('q.next')} onPress={onNext} />
        </>
      )}
    </View>
  );
}

/** Puts the main clauses of a one-line reference query on their own lines. */
export function formatSql(s: string): string {
  return s
    .replace(/;\s*(?=\S)/g, ';\n')
    .replace(/\s+(FROM|WHERE|GROUP BY|HAVING|ORDER BY|LIMIT|UNION ALL|UNION|INTERSECT|EXCEPT|LEFT JOIN|CROSS JOIN|JOIN)\s/g, (m, k: string, off: number, all: string) => {
      const before = all.slice(0, off);
      const depth = (before.match(/\(/g)?.length ?? 0) - (before.match(/\)/g)?.length ?? 0);
      return depth > 0 ? m : '\n' + k + ' ';
    });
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

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 99, borderWidth: 1.5 },
  verdict: { fontSize: 18, fontWeight: '800' },
});
