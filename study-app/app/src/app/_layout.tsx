import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { NotificationRouter } from '@/components/notification-router';
import { LangProvider } from '@/lib/i18n';
import { PlayerProvider } from '@/lib/player';
import { SyncProvider } from '@/lib/sync';
import { ProgressProvider } from '@/lib/progress-store';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <LangProvider>
      <ProgressProvider>
      <SyncProvider>
      <PlayerProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="practice" options={{ presentation: 'card' }} />
          <Stack.Screen name="exam" options={{ presentation: 'card', gestureEnabled: false }} />
          <Stack.Screen name="account" options={{ presentation: 'card' }} />
          <Stack.Screen name="routine" options={{ presentation: 'card' }} />
          <Stack.Screen name="reference" options={{ presentation: 'card' }} />
        </Stack>
        <NotificationRouter />
      </PlayerProvider>
      </SyncProvider>
      </ProgressProvider>
      </LangProvider>
    </ThemeProvider>
  );
}
