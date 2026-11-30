export type AudioMode = 'learn' | 'revise' | 'test';
export type AudioLang = 'ru' | 'en';
export const AUDIO_BASE = 'https://github.com/muhammadali271617-sys/Project-analyse/releases/download/audio-v2/';
export const AUDIO_V1 = 'https://github.com/muhammadali271617-sys/Project-analyse/releases/download/audio-v1/';
/** English interface → English lessons; Russian and Uzbek → Russian lessons (English terms in a native English voice). */
export const audioLang = (lang: string): AudioLang => (lang === 'en' ? 'en' : 'ru');
export const audioName = (tid: string, mode: AudioMode, lang: AudioLang) => `${tid}-${lang}-${mode}.mp3`;
export const MODES: { id: AudioMode; name: string; note: string }[] = [
  { id: 'learn', name: 'Learn', note: 'объяснение темы' },
  { id: 'revise', name: 'Revise', note: 'быстрое повторение' },
  { id: 'test', name: 'Test', note: 'вопросы с паузой на ответ' },
];
export const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];
