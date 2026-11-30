// Screen-on study questions (Android). On other platforms every call is a no-op.
import { Platform } from 'react-native';
import { requireOptionalNativeModule } from 'expo-modules-core';

type Native = {
  configure(questions: string, minGapMin: number, mode: string, idle: string): void;
  start(): void;
  stop(): void;
  isEnabled(): boolean;
};

const N = Platform.OS === 'android' ? requireOptionalNativeModule<Native>('LockQuiz') : null;

export type LockQ = { id: string; shown: number; title: string; text: string; yes: string; no: string };
export const lockQuizAvailable = !!N;
export type LockMode = 'lock' | 'unlock' | 'both';
export const configure = (qs: LockQ[], gapMin: number, mode: LockMode, idle: string) => N?.configure(JSON.stringify(qs), gapMin, mode, idle);
export const start = () => N?.start();
export const stop = () => N?.stop();
export const isEnabled = () => N?.isEnabled() ?? false;
