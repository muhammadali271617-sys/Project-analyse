// Native: audio lessons are downloaded once into app storage and then play offline.
import { Directory, File, Paths } from 'expo-file-system';

import { AUDIO_BASE, AUDIO_V1, audioName, type AudioLang, type AudioMode } from './audio-common';

const dir = () => new Directory(Paths.document, 'audio');
const file = (tid: string, mode: AudioMode, lang: AudioLang) => new File(dir(), audioName(tid, mode, lang));

export const isDownloaded = (tid: string, mode: AudioMode, lang: AudioLang) => file(tid, mode, lang).exists;

/** Returns a playable URI, downloading the lesson first if needed. */
export async function ensureLocal(tid: string, mode: AudioMode, lang: AudioLang): Promise<string> {
  const f = file(tid, mode, lang);
  if (f.exists) return f.uri;
  const d = dir();
  if (!d.exists) d.create({ idempotent: true, intermediates: true });
  try {
    const got = await File.downloadFileAsync(AUDIO_BASE + audioName(tid, mode, lang), f, { idempotent: true });
    return got.uri;
  } catch (e) {
    // While the new voices are still being generated, fall back to the first Russian recording.
    if (lang !== 'ru') throw e;
    const got = await File.downloadFileAsync(`${AUDIO_V1}${tid}-${mode}.mp3`, new File(dir(), `v1-${tid}-${mode}.mp3`), { idempotent: true });
    return got.uri;
  }
}

export function downloadedBytes(): number {
  const d = dir();
  return d.exists ? (d.size ?? 0) : 0;
}

export function deleteDownloads() {
  const d = dir();
  if (d.exists) d.delete();
}
