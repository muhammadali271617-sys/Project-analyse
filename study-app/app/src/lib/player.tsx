// One audio player for the whole app, so a lesson keeps playing while you switch tabs, lock the phone
// or leave the app. Remembers where each lesson stopped and the chosen speed.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { APP } from './variant';
import { createAudioPlayer, setAudioModeAsync, useAudioPlayerStatus, type AudioPlayer } from 'expo-audio';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { MODES, type AudioLang, type AudioMode } from './audio-common';
import { ensureLocal } from './audio-files';
import { topicById } from './engine';

type Track = { tid: string; mode: AudioMode; lang?: AudioLang };
type Ctx = {
  track: Track | null;
  loading: boolean;
  error: string | null;
  playing: boolean;
  position: number;
  duration: number;
  rate: number;
  play: (t: Track) => Promise<void>;
  toggle: () => void;
  skip: (sec: number) => void;
  setRate: (r: number) => void;
};
const PlayerCtx = createContext<Ctx | null>(null);
const POS = 'acca_fa_audio_pos';
const RATE = 'acca_fa_audio_rate';
const key = (t: Track) => `${t.tid}-${t.lang ?? 'ru'}-${t.mode}`;

export function PlayerProvider({ children }: { children: ReactNode }) {
  const player = useRef<AudioPlayer>(null as unknown as AudioPlayer);
  if (!player.current) player.current = createAudioPlayer(null, { updateInterval: 1000 });
  const status = useAudioPlayerStatus(player.current);
  const [track, setTrack] = useState<Track | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rate, setRateState] = useState(1);
  const positions = useRef<Record<string, number>>({});

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: true, interruptionMode: 'doNotMix' }).catch(() => {});
    AsyncStorage.multiGet([POS, RATE])
      .then(([[, p], [, r]]) => {
        if (p) positions.current = JSON.parse(p);
        if (r) setRateState(Number(r));
      })
      .catch(() => {});
    return () => player.current.remove();
  }, []);

  // Remember the position every few seconds and when a lesson ends (finished lessons restart from 0).
  useEffect(() => {
    if (!track) return;
    const k = key(track);
    const done = status.duration > 0 && status.currentTime >= status.duration - 2;
    positions.current[k] = done ? 0 : status.currentTime;
    if (Math.round(status.currentTime) % 5 === 0 || done) AsyncStorage.setItem(POS, JSON.stringify(positions.current)).catch(() => {});
  }, [status.currentTime, status.duration, track]);

  const play = useCallback(
    async (t: Track) => {
      setError(null);
      setLoading(true);
      try {
        const uri = await ensureLocal(t.tid, t.mode, t.lang ?? 'ru');
        const p = player.current;
        p.replace({ uri });
        setTrack(t);
        const at = positions.current[key(t)] ?? 0;
        if (at > 3) await p.seekTo(at - 2);
        p.setPlaybackRate(rate);
        p.play();
        const topic = topicById(t.tid);
        try {
          p.setActiveForLockScreen(true, {
            title: `${topic?.name ?? t.tid} · ${MODES.find((m) => m.id === t.mode)?.name}`,
            artist: APP.name,
          }, { showSeekBackward: true, showSeekForward: true });
        } catch {
          // lock-screen controls are not available on web
        }
      } catch {
        setError('Не удалось скачать урок. Проверьте интернет и попробуйте ещё раз.');
      } finally {
        setLoading(false);
      }
    },
    [rate],
  );

  const toggle = useCallback(() => (status.playing ? player.current.pause() : player.current.play()), [status.playing]);
  const skip = useCallback((sec: number) => {
    const p = player.current;
    p.seekTo(Math.max(0, Math.min(p.duration || 0, p.currentTime + sec)));
  }, []);
  const setRate = useCallback((r: number) => {
    setRateState(r);
    player.current.setPlaybackRate(r);
    AsyncStorage.setItem(RATE, String(r)).catch(() => {});
  }, []);

  const value = useMemo(
    () => ({ track, loading, error, playing: status.playing, position: status.currentTime, duration: status.duration, rate, play, toggle, skip, setRate }),
    [track, loading, error, status.playing, status.currentTime, status.duration, rate, play, toggle, skip, setRate],
  );
  return <PlayerCtx.Provider value={value}>{children}</PlayerCtx.Provider>;
}

export function usePlayer(): Ctx {
  const c = useContext(PlayerCtx);
  if (!c) throw new Error('usePlayer must be used inside PlayerProvider');
  return c;
}
