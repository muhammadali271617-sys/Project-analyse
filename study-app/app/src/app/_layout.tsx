import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { NotificationRouter } from '@/components/notification-router';
import { LangProvider } from '@/lib/i18n';
import { ThemeModeProvider, useAppScheme } from '@/lib/theme-mode';
import { PacksProvider } from '@/lib/packs-store';
import { LockQuizProvider } from '@/lib/lock-quiz';
import { PlayerProvider } from '@/lib/player';
import { SyncProvider } from '@/lib/sync';
import { ProgressProvider } from '@/lib/progress-store';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <ThemeModeProvider>
      <Root />
    </ThemeModeProvider>
  );
}

function Root() {
  const colorScheme = useAppScheme();
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <LangProvider>
      <ProgressProvider>
      <PacksProvider>
      <SyncProvider>
      <PlayerProvider>
      <LockQuizProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="practice" options={{ presentation: 'card' }} />
          <Stack.Screen name="exam" options={{ presentation: 'card', gestureEnabled: false }} />
          <Stack.Screen name="account" options={{ presentation: 'card' }} />
          <Stack.Screen name="routine" options={{ presentation: 'card' }} />
          <Stack.Screen name="minis" options={{ presentation: 'card' }} />
          <Stack.Screen name="cards" options={{ presentation: 'card' }} />
          <Stack.Screen name="reference" options={{ presentation: 'card' }} />
          <Stack.Screen name="lockquiz" options={{ presentation: 'card' }} />
          <Stack.Screen name="lesson" options={{ presentation: 'card' }} />
        </Stack>
        <NotificationRouter />
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      </LockQuizProvider>
      </PlayerProvider>
      </SyncProvider>
      </PacksProvider>
      </ProgressProvider>
      </LangProvider>
    </ThemeProvider>
  );
}
