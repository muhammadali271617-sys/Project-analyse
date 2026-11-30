// Native: audio lessons are downloaded once into app storage and then play offline.
import { Directory, File, Paths } from 'expo-file-system';

import { AUDIO_BASE, audioName, type AudioLang, type AudioMode } from './audio-common';

const dir = () => new Directory(Paths.document, 'audio');
const file = (tid: string, mode: AudioMode, lang: AudioLang) => new File(dir(), audioName(tid, mode, lang));

export const isDownloaded = (tid: string, mode: AudioMode, lang: AudioLang) => file(tid, mode, lang).exists;

/** Returns a playable URI, downloading the lesson first if needed. */
export async function ensureLocal(tid: string, mode: AudioMode, lang: AudioLang): Promise<string> {
  const f = file(tid, mode, lang);
  if (f.exists) return f.uri;
  const d = dir();
  if (!d.exists) d.create({ idempotent: true, intermediates: true });
  const got = await File.downloadFileAsync(AUDIO_BASE + audioName(tid, mode, lang), f, { idempotent: true });
  return got.uri;
}

export function downloadedBytes(): number {
  const d = dir();
  return d.exists ? (d.size ?? 0) : 0;
}

export function deleteDownloads() {
  const d = dir();
  if (d.exists) d.delete();
}
