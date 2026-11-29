/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

// Палитра «бухгалтерская книга»: бумага, зелёные чернила, синий дебет и ржавый кредит.
export const Colors = {
  light: {
    text: '#14201B',
    background: '#F5F6F2',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E4EBE6',
    textSecondary: '#5E6B64',
    line: '#DCE3DE',
    accent: '#1E6B52',
    accentSoft: '#DCEDE5',
    onAccent: '#FFFFFF',
    debit: '#2F5DA8',
    credit: '#B5562B',
    good: '#1F8A4C',
    goodSoft: '#DDF2E5',
    bad: '#C0392B',
    badSoft: '#F8E1DE',
    warn: '#B7791F',
    warnSoft: '#FBEFD9',
  },
  dark: {
    text: '#E6EEE9',
    background: '#0E1512',
    backgroundElement: '#17211C',
    backgroundSelected: '#22302A',
    textSecondary: '#97A69E',
    line: '#2A3832',
    accent: '#4CC39B',
    accentSoft: '#1B3A2F',
    onAccent: '#0E1512',
    debit: '#7FA6EA',
    credit: '#E58E63',
    good: '#55C285',
    goodSoft: '#173A26',
    bad: '#EF7366',
    badSoft: '#3E1F1B',
    warn: '#E6B25C',
    warnSoft: '#3A2D16',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80, web: 72 }) ?? 0;
export const MaxContentWidth = 800;
