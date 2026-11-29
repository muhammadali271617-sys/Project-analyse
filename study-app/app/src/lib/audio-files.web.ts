// Web: stream lessons straight from GitHub; the browser caches them.
import { AUDIO_BASE, type AudioMode } from './audio-common';

export const isDownloaded = (_tid: string, _mode: AudioMode) => false;
export const ensureLocal = async (tid: string, mode: AudioMode) => `${AUDIO_BASE}${tid}-${mode}.mp3`;
export const downloadedBytes = () => 0;
export const deleteDownloads = () => {};
