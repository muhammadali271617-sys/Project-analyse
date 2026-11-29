// Native: audio lessons are downloaded once into app storage and then play offline.
import { Directory, File, Paths } from 'expo-file-system';

import { AUDIO_BASE, type AudioMode } from './audio-common';

const dir = () => new Directory(Paths.document, 'audio');
const file = (tid: string, mode: AudioMode) => new File(dir(), `${tid}-${mode}.mp3`);

export const isDownloaded = (tid: string, mode: AudioMode) => file(tid, mode).exists;

/** Returns a playable URI, downloading the lesson first if needed. */
export async function ensureLocal(tid: string, mode: AudioMode): Promise<string> {
  const f = file(tid, mode);
  if (f.exists) return f.uri;
  const d = dir();
  if (!d.exists) d.create({ idempotent: true, intermediates: true });
  const got = await File.downloadFileAsync(`${AUDIO_BASE}${tid}-${mode}.mp3`, f, { idempotent: true });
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
