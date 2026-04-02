import type { ReactNode } from "react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";

import { findTrackById, type AudioTrack } from "../data/content";

const PLAYBACK_STORAGE_KEY = "sleepon:last-playback";
const SLEEP_TIMER_STORAGE_KEY = "sleepon:sleep-timer";
const RECENT_TRACKS_STORAGE_KEY = "sleepon:recent-tracks";
const FAVORITE_TRACKS_STORAGE_KEY = "sleepon:favorite-tracks";
const SAVE_INTERVAL_SECONDS = 5;
const FADE_OUT_DURATION_MS = 6000;
const FADE_OUT_TICK_MS = 200;

type AudioContextValue = {
  activeTrack: AudioTrack | null;
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  progress: number;
  playTrack: (track: AudioTrack) => void;
  togglePlayback: () => void;
  seekTo: (seconds: number) => Promise<void>;
  isTrackActive: (trackId: string) => boolean;
  clearCurrentTrack: () => void;
  sleepTimerRemaining: number;
  setSleepTimer: (minutes: number | null) => void;
  recentTracks: AudioTrack[];
  favoriteTracks: AudioTrack[];
  isFavorite: (trackId: string) => boolean;
  toggleFavorite: (trackId: string) => void;
};

const AudioContext = createContext<AudioContextValue | null>(null);

type AudioProviderProps = {
  children: ReactNode;
};

export function AudioProvider({ children }: AudioProviderProps) {
  const player = useAudioPlayer(null, {
    updateInterval: 250,
    downloadFirst: false,
  });
  const status = useAudioPlayerStatus(player);
  const [activeTrack, setActiveTrack] = useState<AudioTrack | null>(null);
  const [recentTracks, setRecentTracks] = useState<AudioTrack[]>([]);
  const [favoriteTrackIds, setFavoriteTrackIds] = useState<string[]>([]);
  const [sleepTimerEndsAt, setSleepTimerEndsAt] = useState<number | null>(null);
  const [sleepTimerRemaining, setSleepTimerRemaining] = useState(0);
  const restorePositionRef = useRef<number | null>(null);
  const lastSavedSnapshotRef = useRef("");
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isFadingRef = useRef(false);

  useEffect(() => {
    void setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: "doNotMix",
    });
    player.volume = 1;
  }, []);

  const stopFadeOut = (restoreVolume = true) => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }

    isFadingRef.current = false;

    if (restoreVolume) {
      player.volume = 1;
    }
  };

  useEffect(() => {
    let cancelled = false;

    const restoreState = async () => {
      try {
        const [savedPlayback, savedTimer, savedRecents, savedFavorites] = await Promise.all([
          AsyncStorage.getItem(PLAYBACK_STORAGE_KEY),
          AsyncStorage.getItem(SLEEP_TIMER_STORAGE_KEY),
          AsyncStorage.getItem(RECENT_TRACKS_STORAGE_KEY),
          AsyncStorage.getItem(FAVORITE_TRACKS_STORAGE_KEY),
        ]);

        if (!cancelled && savedPlayback) {
          const parsed = JSON.parse(savedPlayback) as {
            trackId?: string;
            position?: number;
          };
          const restoredTrack =
            parsed.trackId ? findTrackById(parsed.trackId) : null;

          if (restoredTrack) {
            player.loop = restoredTrack.category === "sound";
            player.replace({
              uri: restoredTrack.audioUrl,
              name: restoredTrack.title,
            });
            player.setActiveForLockScreen(true, {
              title: restoredTrack.title,
              artist: restoredTrack.artist,
              artworkUrl: restoredTrack.artworkUrl,
            });
            setActiveTrack(restoredTrack);
            restorePositionRef.current = parsed.position ?? 0;
          }
        }

        if (!cancelled && savedTimer) {
          const parsed = JSON.parse(savedTimer) as {
            endsAt?: number;
          };

          if (parsed.endsAt && parsed.endsAt > Date.now()) {
            setSleepTimerEndsAt(parsed.endsAt);
          } else {
            await AsyncStorage.removeItem(SLEEP_TIMER_STORAGE_KEY);
          }
        }

        if (!cancelled && savedRecents) {
          const parsed = JSON.parse(savedRecents) as { ids?: string[] };
          const restoredRecents = (parsed.ids ?? [])
            .map((trackId) => findTrackById(trackId))
            .filter((track): track is AudioTrack => track !== null);
          setRecentTracks(restoredRecents);
        }

        if (!cancelled && savedFavorites) {
          const parsed = JSON.parse(savedFavorites) as { ids?: string[] };
          setFavoriteTrackIds(parsed.ids ?? []);
        }
      } catch (error) {
        console.warn("Failed to restore audio state", error);
      }
    };

    void restoreState();

    return () => {
      cancelled = true;
    };
  }, [player]);

  useEffect(() => {
    if (!activeTrack || restorePositionRef.current === null || !status.isLoaded) {
      return;
    }

    const targetPosition = restorePositionRef.current;
    restorePositionRef.current = null;
    void player.seekTo(targetPosition);
  }, [activeTrack, player, status.isLoaded]);

  const playTrack = (track: AudioTrack) => {
    const isSameTrack = activeTrack?.id === track.id;

    stopFadeOut();
    player.loop = track.category === "sound";
    player.volume = 1;

    if (!isSameTrack) {
      player.replace({
        uri: track.audioUrl,
        name: track.title,
      });
      setActiveTrack(track);
      player.setActiveForLockScreen(true, {
        title: track.title,
        artist: track.artist,
        artworkUrl: track.artworkUrl,
      });
    }

    setRecentTracks((current) => {
      const next = [track, ...current.filter((item) => item.id !== track.id)].slice(0, 8);
      void AsyncStorage.setItem(
        RECENT_TRACKS_STORAGE_KEY,
        JSON.stringify({ ids: next.map((item) => item.id) })
      );
      return next;
    });

    player.play();
  };

  const togglePlayback = () => {
    if (!activeTrack) {
      return;
    }

    if (status.playing) {
      player.pause();
      return;
    }

    stopFadeOut();
    player.volume = 1;
    player.play();
  };

  const seekTo = async (seconds: number) => {
    const safeDuration = status.duration || activeTrack?.durationSeconds || 0;
    const clamped = Math.max(0, Math.min(seconds, safeDuration || seconds));
    await player.seekTo(clamped);
  };

  const clearCurrentTrack = () => {
    stopFadeOut();
    player.pause();
    player.clearLockScreenControls();
    player.volume = 1;
    setActiveTrack(null);
    setSleepTimerEndsAt(null);
    restorePositionRef.current = null;
    lastSavedSnapshotRef.current = "";
    void AsyncStorage.removeItem(PLAYBACK_STORAGE_KEY);
  };

  const setSleepTimer = (minutes: number | null) => {
    if (minutes === null) {
      stopFadeOut();
      setSleepTimerEndsAt(null);
      return;
    }

    stopFadeOut();
    player.volume = 1;
    setSleepTimerEndsAt(Date.now() + minutes * 60 * 1000);
  };

  const toggleFavorite = (trackId: string) => {
    setFavoriteTrackIds((current) => {
      const next = current.includes(trackId)
        ? current.filter((id) => id !== trackId)
        : [trackId, ...current];

      void AsyncStorage.setItem(
        FAVORITE_TRACKS_STORAGE_KEY,
        JSON.stringify({ ids: next })
      );

      return next;
    });
  };

  useEffect(() => {
    if (!activeTrack) {
      return;
    }

    const currentPosition = status.didJustFinish ? 0 : status.currentTime;
    const currentBucket = Math.floor(currentPosition / SAVE_INTERVAL_SECONDS);
    const snapshot = `${activeTrack.id}:${currentBucket}:${status.playing ? 1 : 0}:${status.didJustFinish ? 1 : 0}`;

    if (snapshot === lastSavedSnapshotRef.current) {
      return;
    }

    lastSavedSnapshotRef.current = snapshot;

    void AsyncStorage.setItem(
      PLAYBACK_STORAGE_KEY,
      JSON.stringify({
        trackId: activeTrack.id,
        position: currentPosition,
      })
    );
  }, [activeTrack, status.currentTime, status.didJustFinish, status.playing]);

  useEffect(() => {
    if (sleepTimerEndsAt === null) {
      stopFadeOut();
      setSleepTimerRemaining(0);
      void AsyncStorage.removeItem(SLEEP_TIMER_STORAGE_KEY);
      return;
    }

    void AsyncStorage.setItem(
      SLEEP_TIMER_STORAGE_KEY,
      JSON.stringify({ endsAt: sleepTimerEndsAt })
    );

    const updateRemaining = () => {
      const remainingMs = sleepTimerEndsAt - Date.now();

      if (remainingMs <= 0) {
        stopFadeOut();
        setSleepTimerEndsAt(null);
        setSleepTimerRemaining(0);
        player.pause();
        player.volume = 1;
        return;
      }

      if (
        remainingMs <= FADE_OUT_DURATION_MS &&
        status.playing &&
        !isFadingRef.current
      ) {
        isFadingRef.current = true;
        const fadeStartVolume = player.volume;
        const fadeStartedAt = Date.now();

        fadeIntervalRef.current = setInterval(() => {
          const elapsed = Date.now() - fadeStartedAt;
          const progress = Math.min(1, elapsed / remainingMs);
          player.volume = Math.max(0, fadeStartVolume * (1 - progress));

          if (progress >= 1) {
            stopFadeOut(false);
            player.pause();
            player.volume = 1;
            setSleepTimerEndsAt(null);
            setSleepTimerRemaining(0);
          }
        }, FADE_OUT_TICK_MS);
      }

      setSleepTimerRemaining(Math.ceil(remainingMs / 1000));
    };

    updateRemaining();
    const interval = setInterval(updateRemaining, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [player, sleepTimerEndsAt, status.playing]);

  useEffect(() => {
    return () => {
      stopFadeOut(false);
    };
  }, []);

  const value: AudioContextValue = {
    activeTrack,
    isPlaying: status.playing,
    isBuffering: status.isBuffering,
    currentTime: status.currentTime,
    duration: status.duration || activeTrack?.durationSeconds || 0,
    progress:
      (status.duration || activeTrack?.durationSeconds || 0) > 0
        ? status.currentTime /
          (status.duration || activeTrack?.durationSeconds || 1)
        : 0,
    playTrack,
    togglePlayback,
    seekTo,
    isTrackActive: (trackId: string) => activeTrack?.id === trackId,
    clearCurrentTrack,
    sleepTimerRemaining,
    setSleepTimer,
    recentTracks,
    favoriteTracks: favoriteTrackIds
      .map((trackId) => findTrackById(trackId))
      .filter((track): track is AudioTrack => track !== null),
    isFavorite: (trackId: string) => favoriteTrackIds.includes(trackId),
    toggleFavorite,
  };

  return (
    <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
  );
}

export function useSleepAudio() {
  const context = useContext(AudioContext);

  if (!context) {
    throw new Error("useSleepAudio must be used within AudioProvider");
  }

  return context;
}
