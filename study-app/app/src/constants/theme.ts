/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

import { IS_F7, IS_NSBU, IS_SQL } from '@/lib/variant';

// Палитра «бухгалтерская книга»: бумага, зелёные чернила, синий дебет и ржавый кредит.
const FA_COLORS = {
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

// FR (F7) trainer: same layout, indigo ink instead of green, so the two apps are easy to tell apart.
const F7_COLORS = {
  light: {
    text: '#191830', background: '#F5F4FA', backgroundElement: '#FFFFFF', backgroundSelected: '#E7E5F6',
    textSecondary: '#625F7D', line: '#DEDBEE', accent: '#4F3CC9', accentSoft: '#E6E2FA', onAccent: '#FFFFFF',
    debit: '#2F5DA8', credit: '#B5562B', good: '#1F8A4C', goodSoft: '#DDF2E5', bad: '#C0392B', badSoft: '#F8E1DE',
    warn: '#B7791F', warnSoft: '#FBEFD9',
  },
  dark: {
    text: '#EAE8F7', background: '#100F1A', backgroundElement: '#1A1828', backgroundSelected: '#262338',
    textSecondary: '#A19DBB', line: '#2E2B42', accent: '#A898FF', accentSoft: '#2B2550', onAccent: '#100F1A',
    debit: '#7FA6EA', credit: '#E58E63', good: '#55C285', goodSoft: '#173A26', bad: '#EF7366', badSoft: '#3E1F1B',
    warn: '#E6B25C', warnSoft: '#3A2D16',
  },
} as const;

// НСБУ trainer: teal ink and warm sand paper, so it is easy to tell apart from FA (green) and FR (indigo).
const NSBU_COLORS = {
  light: {
    text: '#13211F', background: '#F6F4EE', backgroundElement: '#FFFFFF', backgroundSelected: '#E2EFEE',
    textSecondary: '#5A6B68', line: '#DCE3E1', accent: '#0E7C86', accentSoft: '#D9F0F1', onAccent: '#FFFFFF',
    debit: '#2F5DA8', credit: '#B5562B', good: '#1F8A4C', goodSoft: '#DDF2E5', bad: '#C0392B', badSoft: '#F8E1DE',
    warn: '#B7791F', warnSoft: '#FBEFD9',
  },
  dark: {
    text: '#E4F1EF', background: '#0C1716', backgroundElement: '#142321', backgroundSelected: '#1D302E',
    textSecondary: '#93AAA6', line: '#26403D', accent: '#4FC8D0', accentSoft: '#173B3E', onAccent: '#0C1716',
    debit: '#7FA6EA', credit: '#E58E63', good: '#55C285', goodSoft: '#173A26', bad: '#EF7366', badSoft: '#3E1F1B',
    warn: '#E6B25C', warnSoft: '#3A2D16',
  },
} as const;

// SQL trainer: burnt-orange ink on cool grey paper (a "terminal amber" accent), unlike FA, FR and НСБУ.
const SQL_COLORS = {
  light: {
    text: '#1C1A17', background: '#F4F4F2', backgroundElement: '#FFFFFF', backgroundSelected: '#F1E7DD',
    textSecondary: '#66605A', line: '#E1DCD6', accent: '#B4530F', accentSoft: '#F8E6D6', onAccent: '#FFFFFF',
    debit: '#2F5DA8', credit: '#B5562B', good: '#1F8A4C', goodSoft: '#DDF2E5', bad: '#C0392B', badSoft: '#F8E1DE',
    warn: '#B7791F', warnSoft: '#FBEFD9',
  },
  dark: {
    text: '#EEEAE5', background: '#121110', backgroundElement: '#1C1A18', backgroundSelected: '#2A2521',
    textSecondary: '#A9A097', line: '#35302B', accent: '#F59E4C', accentSoft: '#3D2A1A', onAccent: '#121110',
    debit: '#7FA6EA', credit: '#E58E63', good: '#55C285', goodSoft: '#173A26', bad: '#EF7366', badSoft: '#3E1F1B',
    warn: '#E6B25C', warnSoft: '#3A2D16',
  },
} as const;

export const Colors: { light: Record<keyof typeof FA_COLORS.light, string>; dark: Record<keyof typeof FA_COLORS.dark, string> } = IS_F7 ? F7_COLORS : IS_NSBU ? NSBU_COLORS : IS_SQL ? SQL_COLORS : FA_COLORS;

export type ThemeColor = keyof typeof FA_COLORS.light & keyof typeof FA_COLORS.dark;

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
