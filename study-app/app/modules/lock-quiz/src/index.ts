// Screen-on study questions (Android). On other platforms every call is a no-op.
import { Platform } from 'react-native';
import { requireOptionalNativeModule } from 'expo-modules-core';

type Native = {
  configure(questions: string, minGapMin: number, mode: string, idle: string): void;
  start(): void;
  stop(): void;
  isEnabled(): boolean;
  canFullScreen(): boolean;
  openFullScreenSettings(): void;
  drainAnswers(): string;
};

const N = Platform.OS === 'android' ? requireOptionalNativeModule<Native>('LockQuiz') : null;

export type LockQ = {
  id: string; shown: number; title: string; text: string; yes: string; no: string;
  // full-screen question over the lock screen
  q: string; opt: string; ask: string; right: boolean; ans: string; ex: string;
  okText: string; badText: string; more: string; close: string; later: string;
};
export const lockQuizAvailable = !!N;
export type LockMode = 'lock' | 'unlock' | 'both';
export const configure = (qs: LockQ[], gapMin: number, mode: LockMode, idle: string) => N?.configure(JSON.stringify(qs), gapMin, mode, idle);
export const start = () => N?.start();
export const stop = () => N?.stop();
export const isEnabled = () => N?.isEnabled() ?? false;
export const canFullScreen = () => N?.canFullScreen() ?? false;
export const openFullScreenSettings = () => N?.openFullScreenSettings();
export const drainAnswers = (): { id: string; said: 'yes' | 'no'; shown: number; at: number }[] => {
  try {
    return JSON.parse(N?.drainAnswers() ?? '[]');
  } catch {
    return [];
  }
};
