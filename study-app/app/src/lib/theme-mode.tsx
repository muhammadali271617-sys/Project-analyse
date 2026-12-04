// Day / night appearance: as in the phone settings, always light, always dark, or automatic by time
// (dark from 19:00 to 07:00). Saved on the device.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme as useSystemScheme } from 'react-native';

export type ThemeMode = 'system' | 'light' | 'dark' | 'auto';
export const THEME_MODES: { id: ThemeMode; name: string }[] = [
  { id: 'system', name: 'Как в телефоне' },
  { id: 'light', name: 'Дневная' },
  { id: 'dark', name: 'Ночная' },
  { id: 'auto', name: 'Авто по времени' },
];
const KEY = 'acca_fa_theme_mode';
const isNight = (d = new Date()) => d.getHours() >= 19 || d.getHours() < 7;

type Ctx = { mode: ThemeMode; setMode: (m: ThemeMode) => void; scheme: 'light' | 'dark' };
const ThemeCtx = createContext<Ctx | null>(null);

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const system = useSystemScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');
  const [night, setNight] = useState(isNight());
  useEffect(() => {
    AsyncStorage.getItem(KEY).then((m) => m && setModeState(m as ThemeMode)).catch(() => {});
  }, []);
  useEffect(() => {
    if (mode !== 'auto') return;
    const h = setInterval(() => setNight(isNight()), 60_000);
    return () => clearInterval(h);
  }, [mode]);
  const scheme: 'light' | 'dark' =
    mode === 'light' ? 'light' : mode === 'dark' ? 'dark' : mode === 'auto' ? (night ? 'dark' : 'light') : system === 'dark' ? 'dark' : 'light';
  const value = useMemo(
    () => ({
      mode,
      scheme,
      setMode: (m: ThemeMode) => {
        setModeState(m);
        setNight(isNight());
        AsyncStorage.setItem(KEY, m).catch(() => {});
      },
    }),
    [mode, scheme],
  );
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

/** Resolved scheme; falls back to the phone setting outside the provider. */
export function useAppScheme(): 'light' | 'dark' {
  const c = useContext(ThemeCtx);
  const system = useSystemScheme();
  return c ? c.scheme : system === 'dark' ? 'dark' : 'light';
}

export function useThemeMode() {
  const c = useContext(ThemeCtx);
  if (!c) throw new Error('useThemeMode must be used inside ThemeModeProvider');
  return c;
}
