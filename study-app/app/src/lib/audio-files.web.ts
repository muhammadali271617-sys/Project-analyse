// Web: stream lessons straight from GitHub; the browser caches them.
import { AUDIO_BASE, audioName, type AudioLang, type AudioMode } from './audio-common';

export const isDownloaded = (_tid: string, _mode: AudioMode, _lang: AudioLang) => false;
export const ensureLocal = async (tid: string, mode: AudioMode, lang: AudioLang) => AUDIO_BASE + audioName(tid, mode, lang);
export const downloadedBytes = () => 0;
export const deleteDownloads = () => {};
