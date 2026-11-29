export type AudioMode = 'learn' | 'revise' | 'test';
export const AUDIO_BASE = 'https://github.com/muhammadali271617-sys/Project-analyse/releases/download/audio-v1/';
export const MODES: { id: AudioMode; name: string; note: string }[] = [
  { id: 'learn', name: 'Learn', note: 'объяснение темы' },
  { id: 'revise', name: 'Revise', note: 'быстрое повторение' },
  { id: 'test', name: 'Test', note: 'вопросы с паузой на ответ' },
];
export const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];
