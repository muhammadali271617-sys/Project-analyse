// SQL trainer building blocks: the query editor with a keyword bar, the result grid and the schema browser.
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { DB_TABLES } from '@/lib/engine';
import { useI18n } from '@/lib/i18n';
import type { SqlResult } from '@/lib/sql-core';

const MONO = Fonts?.mono ?? 'monospace';
const KEYS = ['SELECT ', 'FROM ', 'WHERE ', 'JOIN ', ' ON ', 'GROUP BY ', 'ORDER BY ', 'HAVING ', 'AS ', 'AND ', 'COUNT(*)', 'SUM(', ')', '*', ', ', "''", ' = ', ';'];

export function SqlEditor({ value, onChange, editable = true, minLines = 5 }: { value: string; onChange: (v: string) => void; editable?: boolean; minLines?: number }) {
  const c = useTheme();
  const { tx } = useI18n();
  const [sel, setSel] = useState({ start: value.length, end: value.length });
  const insert = (s: string) => {
    const a = Math.min(sel.start, value.length), b = Math.min(sel.end, value.length);
    const next = value.slice(0, a) + s + value.slice(b);
    const at = a + (s === "''" ? 1 : s.length);
    onChange(next);
    setSel({ start: at, end: at });
  };
  return (
    <View style={{ gap: 6 }}>
      <TextInput
        value={value}
        onChangeText={onChange}
        editable={editable}
        multiline
        selection={Platform.OS === 'web' ? undefined : sel}
        onSelectionChange={(e) => setSel(e.nativeEvent.selection)}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="off"
        spellCheck={false}
        textAlignVertical="top"
        placeholder={tx('Напишите запрос: SELECT …', 'So‘rov yozing: SELECT …', 'Write a query: SELECT …')}
        placeholderTextColor={c.textSecondary}
        style={[styles.editor, { minHeight: 22 * minLines + 20, color: c.text, borderColor: c.line, backgroundColor: c.backgroundElement }]}
      />
      {editable && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="always" contentContainerStyle={{ gap: 6 }}>
          {KEYS.map((k) => (
            <Pressable key={k} onPress={() => insert(k)} style={[styles.key, { borderColor: c.line, backgroundColor: c.backgroundSelected }]} accessibilityRole="button">
              <Text style={[styles.keyText, { color: c.text }]}>{k.trim() || k}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const cell = (v: unknown): string => {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number') return Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100);
  if (v instanceof Uint8Array) return '[blob]';
  return String(v);
};

/** The rows a query returned: a scrollable grid with up to `limit` rows, or the number of changed rows. */
export function ResultTable({ res, limit = 50 }: { res: SqlResult; limit?: number }) {
  const c = useTheme();
  const { tx } = useI18n();
  if (!res.columns.length)
    return (
      <Text style={{ color: c.textSecondary }}>
        {tx(`Выполнено. Изменено строк: ${res.changes}.`, `Bajarildi. O‘zgargan qatorlar: ${res.changes}.`, `Done. Rows changed: ${res.changes}.`)}
      </Text>
    );
  const rows = res.rows.slice(0, limit);
  return (
    <View style={{ gap: 4 }}>
      <Text style={{ color: c.textSecondary, fontSize: 13 }}>
        {tx(`Строк: ${res.rows.length}`, `Qatorlar: ${res.rows.length}`, `Rows: ${res.rows.length}`)}
        {res.rows.length > limit ? tx(` (показаны первые ${limit})`, ` (birinchi ${limit} tasi)`, ` (first ${limit} shown)`) : ''}
      </Text>
      <ScrollView horizontal style={[styles.grid, { borderColor: c.line }]}>
        <View>
          <View style={[styles.tr, { backgroundColor: c.backgroundSelected }]}>
            {res.columns.map((h, i) => (
              <Text key={i} style={[styles.td, styles.th, { color: c.text }]} numberOfLines={1}>{h}</Text>
            ))}
          </View>
          {rows.map((r, i) => (
            <View key={i} style={[styles.tr, { borderTopColor: c.line, backgroundColor: i % 2 ? c.backgroundElement : 'transparent' }]}>
              {r.map((v, j) => (
                <Text key={j} style={[styles.td, { color: v === null ? c.textSecondary : c.text, textAlign: typeof v === 'number' ? 'right' : 'left' }]} numberOfLines={2}>{cell(v)}</Text>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

/** Tables of the training database; tapping a table or column name passes it to onPick (e.g. into the editor). */
export function SchemaBrowser({ onPick }: { onPick?: (name: string) => void }) {
  const c = useTheme();
  const { lang } = useI18n();
  const [open, setOpen] = useState<string | null>(null);
  const L = (t: { ru: string; uz: string; en: string }) => t[lang as 'ru' | 'uz' | 'en'] ?? t.ru;
  return (
    <View style={{ gap: 6 }}>
      {DB_TABLES.map((t) => (
        <View key={t.name} style={[styles.table, { borderColor: c.line, backgroundColor: c.backgroundElement }]}>
          <Pressable onPress={() => setOpen(open === t.name ? null : t.name)} onLongPress={() => onPick?.(t.name)} style={styles.tableHead} accessibilityRole="button">
            <Text style={[styles.mono, { color: c.accent, fontWeight: '700' }]}>{t.name}</Text>
            <Text style={{ color: c.textSecondary, flex: 1, fontSize: 13 }} numberOfLines={1}>{L(t.about)} · {t.rows}</Text>
            <Text style={{ color: c.textSecondary }}>{open === t.name ? '▾' : '▸'}</Text>
          </Pressable>
          {open === t.name && (
            <View style={{ gap: 4, paddingHorizontal: 12, paddingBottom: 10 }}>
              {onPick && (
                <Pressable onPress={() => onPick(t.name)} accessibilityRole="button">
                  <Text style={{ color: c.accent, fontSize: 13 }}>+ {t.name}</Text>
                </Pressable>
              )}
              {t.cols.map(([name, type, about]) => (
                <Pressable key={name} onPress={() => onPick?.(name)} style={styles.col} disabled={!onPick}>
                  <Text style={[styles.mono, { color: c.text, minWidth: 92 }]}>{name}</Text>
                  <Text style={[styles.mono, { color: c.textSecondary, fontSize: 12, minWidth: 74 }]}>{type}</Text>
                  <Text style={{ color: c.textSecondary, fontSize: 13, flex: 1 }}>{L(about)}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  editor: { fontFamily: MONO, fontSize: 15, lineHeight: 22, borderWidth: 1.5, borderRadius: 14, padding: 12 },
  key: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1 },
  keyText: { fontFamily: MONO, fontSize: 13 },
  grid: { borderWidth: 1, borderRadius: 10 },
  tr: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'transparent' },
  td: { width: 120, paddingHorizontal: 8, paddingVertical: 6, fontFamily: MONO, fontSize: 13 },
  th: { fontWeight: '700' },
  table: { borderWidth: 1, borderRadius: 12 },
  tableHead: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12 },
  col: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  mono: { fontFamily: MONO, fontSize: 14 },
});
