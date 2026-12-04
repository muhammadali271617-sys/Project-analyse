// Renders the small HTML subset the question engine produces (paragraphs, lists, tables,
// journal entries, T-accounts, callouts) with native views, so the same content works on
// Android, iOS and web without a WebView.
import { Fragment, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Node = { tag: string; cls: string; colspan: number; children: Node[] } | string;

const VOID = new Set(['br']);
const BLOCK = new Set(['p', 'div', 'h3', 'ul', 'ol', 'li', 'table', 'tr', 'caption', 'br', 'pre']);

const decode = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

export function parseHtml(html: string): Node[] {
  const root = { tag: 'root', cls: '', colspan: 1, children: [] as Node[] };
  const stack = [root];
  const re = /<(\/?)([a-z0-9]+)([^>]*)>|([^<]+)/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const top = stack[stack.length - 1];
    if (m[4] !== undefined) {
      top.children.push(decode(m[4]));
      continue;
    }
    const tag = m[2].toLowerCase();
    if (m[1]) {
      // close the nearest matching tag; ignore stray closers
      const idx = stack.map((n) => n.tag).lastIndexOf(tag);
      if (idx > 0) stack.length = idx;
      continue;
    }
    const cls = /class="([^"]*)"/.exec(m[3])?.[1].trim() ?? '';
    const colspan = Number(/colspan="?(\d+)/.exec(m[3])?.[1] ?? 1);
    const node = { tag, cls, colspan, children: [] as Node[] };
    top.children.push(node);
    if (!VOID.has(tag) && !m[3].trim().endsWith('/')) stack.push(node);
  }
  return root.children;
}

const isBlock = (n: Node) => typeof n !== 'string' && BLOCK.has(n.tag);
const textOf = (n: Node): string => (typeof n === 'string' ? n : n.children.map(textOf).join(''));

export function RichText({ html, size = 16 }: { html: string; size?: number }) {
  const c = useTheme();
  const base = { color: c.text, fontSize: size, lineHeight: Math.round(size * 1.5) };

  function inline(nodes: Node[], key: string): ReactNode[] {
    return nodes.map((n, i) => {
      const k = key + '.' + i;
      if (typeof n === 'string') return n;
      const kids = inline(n.children, k);
      if (n.tag === 'b' || n.tag === 'strong') return <Text key={k} style={styles.bold}>{kids}</Text>;
      if (n.tag === 'i' || n.tag === 'em') return <Text key={k} style={styles.italic}>{kids}</Text>;
      if (n.tag === 'code') return <Text key={k} style={[styles.code, { backgroundColor: c.backgroundSelected, fontSize: size * 0.9 }]}>{kids}</Text>;
      if (n.tag === 'sup') return <Text key={k} style={{ fontSize: size * 0.7 }}>{kids}</Text>;
      return <Fragment key={k}>{kids}</Fragment>;
    });
  }

  // Groups runs of inline nodes into one <Text>, renders block nodes as views.
  function blocks(nodes: Node[], key: string): ReactNode[] {
    const out: ReactNode[] = [];
    let run: Node[] = [];
    const flush = () => {
      const txt = run.map(textOf).join('');
      if (txt.trim()) out.push(<Text key={key + 'r' + out.length} style={base}>{inline(run, key + 'r' + out.length)}</Text>);
      run = [];
    };
    nodes.forEach((n, i) => {
      if (!isBlock(n)) return void run.push(n);
      flush();
      out.push(block(n as Exclude<Node, string>, key + '.' + i));
    });
    flush();
    return out;
  }

  function block(n: Exclude<Node, string>, key: string): ReactNode {
    switch (n.tag) {
      case 'br':
        return <View key={key} style={{ height: 4 }} />;
      case 'h3':
        return <Text key={key} style={[base, styles.h3]}>{inline(n.children, key)}</Text>;
      case 'ul':
      case 'ol':
        return (
          <View key={key} style={styles.list}>
            {n.children.filter((x) => typeof x !== 'string').map((li, i) => (
              <View key={key + i} style={styles.li}>
                <Text style={[base, styles.marker, { color: c.textSecondary }]}>{n.tag === 'ol' ? `${i + 1}.` : '•'}</Text>
                <View style={styles.liBody}>{blocks((li as Exclude<Node, string>).children, key + i)}</View>
              </View>
            ))}
          </View>
        );
      case 'pre':
        // SQL and other code: monospace, kept on its lines, scrolls sideways instead of wrapping.
        return (
          <ScrollView key={key} horizontal style={[styles.pre, { backgroundColor: c.backgroundSelected, borderColor: c.line }]} contentContainerStyle={{ padding: 10 }}>
            <Text selectable style={[styles.code, { color: c.text, fontSize: size * 0.85, lineHeight: Math.round(size * 1.3) }]}>{textOf(n).replace(/^\n+|\n+$/g, '')}</Text>
          </ScrollView>
        );
      case 'table':
        return <Fragment key={key}>{table(n, size)}</Fragment>;
      case 'div': {
        const tone = n.cls.includes('trap') ? 'warn' : n.cls.includes('hack') ? 'accent' : n.cls.includes('plant') ? 'debit' : null;
        if (!tone) return <View key={key} style={styles.stack}>{blocks(n.children, key)}</View>;
        const bg = tone === 'warn' ? c.warnSoft : tone === 'accent' ? c.accentSoft : c.backgroundSelected;
        const bar = tone === 'warn' ? c.warn : tone === 'accent' ? c.accent : c.debit;
        return (
          <View key={key} style={[styles.callout, { backgroundColor: bg, borderLeftColor: bar }]}>
            {blocks(n.children, key)}
          </View>
        );
      }
      default:
        return <View key={key} style={styles.stack}>{blocks(n.children, key)}</View>;
    }
  }

  function table(node: Exclude<Node, string>, fs: number) {
    const rows = collect(node, 'tr');
    const caption = collect(node, 'caption')[0];
    const tAcc = node.cls.includes('tacc');
    return (
      <View style={[styles.tableWrap, { borderColor: c.line }]}>
        {caption && <Text style={[base, styles.caption, { backgroundColor: c.backgroundSelected }]}>{textOf(caption)}</Text>}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View>
            {rows.map((tr, r) => {
              const tone = tr.cls.includes('dr') ? c.debit : tr.cls.includes('cr') ? c.credit : c.text;
              const total = tr.cls.includes('tot');
              return (
                <View key={r} style={[styles.tr, { borderTopColor: c.line }, total && { borderTopColor: c.text, borderTopWidth: 1.5 }]}>
                  {tr.children.filter((x): x is Exclude<Node, string> => typeof x !== 'string').map((cell, j) => {
                    const t = textOf(cell).trim();
                    const numeric = /^[-−(]?\$?[\d,.]+\)?%?$/.test(t);
                    return (
                      <View
                        key={j}
                        style={[
                          styles.cell,
                          { minWidth: 96 * cell.colspan },
                          tAcc && j === 1 && { borderRightWidth: 1.5, borderRightColor: c.text },
                        ]}>
                        <Text
                          style={[
                            base,
                            { fontSize: fs - 2, lineHeight: (fs - 2) * 1.4, color: tone },
                            (cell.tag === 'th' || total) && styles.bold,
                            numeric && { textAlign: 'right', fontFamily: Fonts?.mono, fontVariant: ['tabular-nums'] },
                          ]}>
                          {inline(cell.children, `c${r}.${j}`)}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              );
            })}
          </View>
        </ScrollView>
      </View>
    );
  }

  return <View style={styles.stack}>{blocks(parseHtml(html), 'h')}</View>;
}

function collect(n: Exclude<Node, string>, tag: string): Exclude<Node, string>[] {
  const out: Exclude<Node, string>[] = [];
  n.children.forEach((ch) => {
    if (typeof ch === 'string') return;
    if (ch.tag === tag) out.push(ch);
    else if (ch.tag !== 'table') out.push(...collect(ch, tag));
  });
  return out;
}

const styles = StyleSheet.create({
  stack: { gap: 8 },
  bold: { fontWeight: '700' },
  italic: { fontStyle: 'italic' },
  code: { fontFamily: Fonts?.mono ?? 'monospace' },
  pre: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 10, maxHeight: 360 },
  h3: { fontWeight: '700', marginTop: 6 },
  list: { gap: 4 },
  li: { flexDirection: 'row', gap: 8 },
  marker: { width: 18 },
  liBody: { flex: 1, minWidth: 0 },
  callout: { borderLeftWidth: 3, borderRadius: 10, padding: 12, gap: 6 },
  tableWrap: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  caption: { paddingHorizontal: 10, paddingVertical: 6, fontWeight: '700', fontSize: 14 },
  tr: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth },
  cell: { paddingHorizontal: 10, paddingVertical: 7, flexShrink: 0, maxWidth: 260 },
});
