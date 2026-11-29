// Small shared building blocks so every screen uses the same spacing, surfaces and buttons.
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function Screen({ children, tabs = true }: { children: ReactNode; tabs?: boolean }) {
  const c = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.background }} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: (tabs ? BottomTabInset : 0) + Spacing.six }]}
        keyboardShouldPersistTaps="handled">
        <View style={styles.inner}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function Card({ children, style, tone }: { children: ReactNode; style?: ViewStyle; tone?: 'accent' | 'plain' }) {
  const c = useTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: tone === 'accent' ? c.accent : c.backgroundElement, borderColor: c.line },
        tone === 'accent' && { borderColor: c.accent },
        style,
      ]}>
      {children}
    </View>
  );
}

export function Button({
  title,
  onPress,
  kind = 'primary',
  disabled,
}: {
  title: string;
  onPress: () => void;
  kind?: 'primary' | 'secondary' | 'onAccent';
  disabled?: boolean;
}) {
  const c = useTheme();
  const bg = kind === 'primary' ? c.accent : kind === 'onAccent' ? c.onAccent : 'transparent';
  const fg = kind === 'primary' ? c.onAccent : kind === 'onAccent' ? c.accent : c.accent;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, borderColor: kind === 'secondary' ? c.accent : bg, opacity: disabled ? 0.4 : pressed ? 0.8 : 1 },
      ]}>
      <Text style={[styles.btnText, { color: fg }]}>{title}</Text>
    </Pressable>
  );
}

export function Label({ children }: { children: ReactNode }) {
  const c = useTheme();
  return <Text style={[styles.label, { color: c.textSecondary }]}>{children}</Text>;
}

export function H1({ children }: { children: ReactNode }) {
  const c = useTheme();
  return <Text style={[styles.h1, { color: c.text }]}>{children}</Text>;
}

export function H2({ children }: { children: ReactNode }) {
  const c = useTheme();
  return <Text style={[styles.h2, { color: c.text }]}>{children}</Text>;
}

export function Body({ children, muted }: { children: ReactNode; muted?: boolean }) {
  const c = useTheme();
  return <Text style={[styles.body, { color: muted ? c.textSecondary : c.text }]}>{children}</Text>;
}

export function Bar({ value }: { value: number }) {
  const c = useTheme();
  return (
    <View style={[styles.bar, { backgroundColor: c.line }]}>
      <View style={{ width: `${Math.max(0, Math.min(100, value))}%`, height: '100%', backgroundColor: c.accent, borderRadius: 99 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: Spacing.three, paddingTop: Spacing.three, alignItems: 'center' },
  inner: { width: '100%', maxWidth: MaxContentWidth, gap: Spacing.three },
  card: { borderRadius: 18, padding: Spacing.three, borderWidth: StyleSheet.hairlineWidth, gap: Spacing.two },
  btn: { borderRadius: 14, paddingVertical: 13, paddingHorizontal: 18, alignItems: 'center', borderWidth: 1.5 },
  btnText: { fontSize: 16, fontWeight: '700' },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 0.8, textTransform: 'uppercase' },
  h1: { fontSize: 28, lineHeight: 34, fontWeight: '800' },
  h2: { fontSize: 19, lineHeight: 25, fontWeight: '700' },
  body: { fontSize: 15, lineHeight: 22 },
  bar: { height: 8, borderRadius: 99, overflow: 'hidden' },
});
