// SQL sandbox (SQL trainer only): a free editor on the training database. Changes (INSERT, CREATE …) stay
// in this session's database until "Reset database"; the draft and the last queries are remembered.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ResultTable, SchemaBrowser, SqlEditor } from '@/components/sql-ui';
import { Body, Button, Card, H1, Label, Screen } from '@/components/ui';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { DB_NOTE } from '@/lib/engine';
import { useI18n } from '@/lib/i18n';
import { freshDb, runScript, type SqlDb, type SqlResult } from '@/lib/sql-core';
import { openSqlDb } from '@/lib/sql-db';
import { vkey } from '@/lib/variant';

const DRAFT = vkey('sandbox_draft');
const HISTORY = vkey('sandbox_history');

const EXAMPLES: [string, string, string, string][] = [
  ['Все покупатели', 'Barcha xaridorlar', 'All customers', 'SELECT * FROM customers;'],
  ['Продажи по категориям', 'Toifalar bo‘yicha sotuvlar', 'Sales by category', 'SELECT p.category, SUM(l.qty * l.price) AS revenue\nFROM invoice_lines l\nJOIN products p ON p.id = l.product_id\nGROUP BY p.category\nORDER BY revenue DESC;'],
  ['Оборотно-сальдовая ведомость', 'Aylanma-saldo qaydnomasi', 'Trial balance', 'SELECT acc, SUM(dr) AS dr, SUM(cr) AS cr, SUM(dr) - SUM(cr) AS balance\nFROM (SELECT debit AS acc, amount AS dr, 0 AS cr FROM journal\n      UNION ALL\n      SELECT credit, 0, amount FROM journal)\nGROUP BY acc;'],
  ['Долги по счетам', 'Hisoblar bo‘yicha qarzlar', 'Invoice debts', "WITH t AS (SELECT invoice_id, SUM(qty * price) AS total\n           FROM invoice_lines GROUP BY invoice_id),\n     p AS (SELECT invoice_id, SUM(amount) AS paid\n           FROM payments GROUP BY invoice_id)\nSELECT t.invoice_id, t.total, COALESCE(p.paid, 0) AS paid,\n       t.total - COALESCE(p.paid, 0) AS debt\nFROM t LEFT JOIN p ON p.invoice_id = t.invoice_id\nWHERE t.total - COALESCE(p.paid, 0) > 0\nORDER BY debt DESC;"],
  ['Рейтинг окладов в отделе', 'Bo‘limda maoshlar reytingi', 'Salary rank in department', 'SELECT dept_id, full_name, salary,\n  RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r\nFROM employees;'],
  ['Выручка по месяцам и рост', 'Oylar bo‘yicha tushum va o‘sish', 'Monthly revenue and growth', "WITH r AS (SELECT strftime('%Y-%m', entry_date) AS m, SUM(amount) AS rev\n           FROM journal WHERE credit = '9010' GROUP BY m)\nSELECT m, rev, rev - LAG(rev) OVER (ORDER BY m) AS diff\nFROM r;"],
  ['Оргструктура (рекурсия)', 'Tashkiliy tuzilma (rekursiya)', 'Org chart (recursive)', 'WITH RECURSIVE chain(id, full_name, lvl) AS (\n  SELECT id, full_name, 0 FROM employees WHERE manager_id IS NULL\n  UNION ALL\n  SELECT e.id, e.full_name, c.lvl + 1\n  FROM employees e JOIN chain c ON e.manager_id = c.id)\nSELECT * FROM chain;'],
  ['План запроса', 'So‘rov rejasi', 'Query plan', 'EXPLAIN QUERY PLAN\nSELECT * FROM invoices WHERE customer_id = 3;'],
];

export default function SqlSandbox() {
  const c = useTheme();
  const { tx, lang } = useI18n();
  const [sql, setSql] = useState('');
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<{ res?: SqlResult; error?: string; ms?: number } | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [panel, setPanel] = useState<'schema' | 'examples' | 'history' | null>('schema');
  const db = useRef<SqlDb | null>(null);

  useEffect(() => {
    AsyncStorage.multiGet([DRAFT, HISTORY])
      .then(([[, d], [, h]]) => {
        if (d) setSql(d);
        if (h) setHistory(JSON.parse(h));
      })
      .catch(() => {});
    return () => {
      db.current?.close().catch(() => {});
    };
  }, []);
  useEffect(() => {
    const id = setTimeout(() => AsyncStorage.setItem(DRAFT, sql).catch(() => {}), 500);
    return () => clearTimeout(id);
  }, [sql]);

  const run = async () => {
    setBusy(true);
    const t0 = Date.now();
    try {
      db.current ??= await freshDb(openSqlDb);
      const res = await runScript(db.current, sql);
      setOut({ res, ms: Date.now() - t0 });
      const h = [sql.trim(), ...history.filter((x) => x !== sql.trim())].slice(0, 15);
      setHistory(h);
      AsyncStorage.setItem(HISTORY, JSON.stringify(h)).catch(() => {});
    } catch (e) {
      setOut({ error: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  };
  const reset = async () => {
    await db.current?.close().catch(() => {});
    db.current = null;
    setOut(null);
  };
  const L3 = (ru: string, uz: string, en: string) => (lang === 'uz' ? uz : lang === 'en' ? en : ru);

  return (
    <Screen>
      <H1>{tx('SQL-песочница', 'SQL qumdoni', 'SQL sandbox')}</H1>
      {DB_NOTE && <Body muted>{L3(DB_NOTE.ru, DB_NOTE.uz, DB_NOTE.en)}</Body>}

      <SqlEditor value={sql} onChange={setSql} minLines={7} />
      <View style={styles.row}>
        <View style={{ flex: 2 }}>
          <Button title={busy ? '…' : tx('▶ Выполнить', '▶ Bajarish', '▶ Run')} onPress={run} disabled={!sql.trim() || busy} />
        </View>
        <View style={{ flex: 1 }}>
          <Button title={tx('Очистить', 'Tozalash', 'Clear')} kind="secondary" onPress={() => setSql('')} disabled={!sql} />
        </View>
      </View>

      {out?.error && (
        <Card style={{ borderColor: c.bad, borderWidth: 1.5 }}>
          <Text style={{ color: c.bad, fontWeight: '700' }}>{tx('Ошибка SQL', 'SQL xatosi', 'SQL error')}</Text>
          <Text style={{ color: c.text }}>{out.error}</Text>
        </Card>
      )}
      {out?.res && (
        <>
          <ResultTable res={out.res} limit={200} />
          <Text style={{ color: c.textSecondary, fontSize: 12 }}>
            {out.res.statements > 1 ? tx(`Команд: ${out.res.statements}. `, `Buyruqlar: ${out.res.statements}. `, `Statements: ${out.res.statements}. `) : ''}
            {out.ms} ms
          </Text>
        </>
      )}

      <View style={styles.row}>
        {(['schema', 'examples', 'history'] as const).map((p) => (
          <Pressable key={p} onPress={() => setPanel(panel === p ? null : p)} style={[styles.tab, { borderColor: panel === p ? c.accent : c.line, backgroundColor: panel === p ? c.accentSoft : 'transparent' }]} accessibilityRole="button">
            <Text style={{ color: panel === p ? c.accent : c.textSecondary, fontWeight: '600' }}>
              {p === 'schema' ? tx('Таблицы', 'Jadvallar', 'Tables') : p === 'examples' ? tx('Примеры', 'Misollar', 'Examples') : tx('История', 'Tarix', 'History')}
            </Text>
          </Pressable>
        ))}
      </View>
      {panel === 'schema' && (
        <>
          <Body muted>{tx('Нажмите на таблицу, чтобы увидеть столбцы; нажмите на столбец — он вставится в запрос.', 'Ustunlarni ko‘rish uchun jadvalni bosing; ustunni bossangiz — u so‘rovga qo‘shiladi.', 'Tap a table to see its columns; tap a column to put it into the query.')}</Body>
          <SchemaBrowser onPick={(n) => setSql((s) => (s && !/\s$/.test(s) ? s + ' ' : s) + n)} />
        </>
      )}
      {panel === 'examples' &&
        EXAMPLES.map(([ru, uz, en, q]) => (
          <Pressable key={en} onPress={() => setSql(q)} accessibilityRole="button">
            <Card>
              <Text style={{ color: c.accent, fontWeight: '700' }}>{L3(ru, uz, en)}</Text>
              <Text style={[styles.mono, { color: c.textSecondary }]} numberOfLines={3}>{q}</Text>
            </Card>
          </Pressable>
        ))}
      {panel === 'history' &&
        (history.length ? (
          history.map((q, i) => (
            <Pressable key={i} onPress={() => setSql(q)} accessibilityRole="button">
              <Card>
                <Text style={[styles.mono, { color: c.text }]} numberOfLines={3}>{q}</Text>
              </Card>
            </Pressable>
          ))
        ) : (
          <Body muted>{tx('Здесь появятся выполненные запросы.', 'Bu yerda bajarilgan so‘rovlar paydo bo‘ladi.', 'Queries you run will appear here.')}</Body>
        ))}

      <Card>
        <Label>{tx('База этой сессии', 'Ushbu seans bazasi', 'This session’s database')}</Label>
        <Body muted>{tx('Изменения (INSERT, UPDATE, CREATE …) сохраняются, пока вы не сбросите базу или не закроете приложение.', 'O‘zgarishlar (INSERT, UPDATE, CREATE …) bazani tiklaguningizcha yoki ilovani yopguningizcha saqlanadi.', 'Changes (INSERT, UPDATE, CREATE …) stay until you reset the database or close the app.')}</Body>
        <Button title={tx('Сбросить базу', 'Bazani tiklash', 'Reset database')} kind="secondary" onPress={reset} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  tab: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 99, borderWidth: 1.5 },
  mono: { fontFamily: Fonts?.mono ?? 'monospace', fontSize: 13 },
});
