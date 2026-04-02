import type { MaterialIcons } from "@expo/vector-icons";
import type { ComponentProps } from "react";

type IconName = ComponentProps<typeof MaterialIcons>["name"];

export type Mood = {
  id: string;
  icon: IconName;
  label: string;
  helper: string;
};

export type TrackCategory = "story" | "sound";

export type AudioTrack = {
  id: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  durationSeconds: number;
  tag: string;
  accent: [string, string];
  icon: IconName;
  artist: string;
  audioUrl: string;
  artworkUrl?: string;
  category: TrackCategory;
  moodTags: string[];
};

export const moods: Mood[] = [
  { id: "peaceful", icon: "spa", label: "Peaceful", helper: "Keep the calm" },
  { id: "drained", icon: "bedtime", label: "Drained", helper: "Restore energy" },
  { id: "anxious", icon: "air", label: "Anxious", helper: "Ease the mind" },
  { id: "restless", icon: "dark-mode", label: "Restless", helper: "Slow down" },
];

export const breathingSteps = [
  { label: "Inhale", seconds: 4 },
  { label: "Hold", seconds: 4 },
  { label: "Exhale", seconds: 6 },
  { label: "Release", seconds: 2 },
];

export const sleepStories: AudioTrack[] = [
  {
    id: "midnight-forest",
    title: "Midnight Forest",
    subtitle: "Soft narration over distant rain and grounded forest air.",
    durationLabel: "18 min",
    durationSeconds: 1110,
    tag: "Story",
    accent: ["#8F83FF", "#6FE5FF"],
    icon: "menu-book",
    artist: "SleepOn Originals",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    category: "story",
    moodTags: ["peaceful", "restless"],
  },
  {
    id: "moonlit-tides",
    title: "Moonlit Tides",
    subtitle: "A shoreline wind-down designed to quiet racing thoughts.",
    durationLabel: "22 min",
    durationSeconds: 1320,
    tag: "Top Pick",
    accent: ["#8E66FF", "#59C3FF"],
    icon: "nights-stay",
    artist: "SleepOn Originals",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    category: "story",
    moodTags: ["anxious", "restless"],
  },
];

export const ambientSounds: AudioTrack[] = [
  {
    id: "ocean-mist",
    title: "Ocean Mist",
    subtitle: "Layered rolling waves with soft drift textures.",
    durationLabel: "Loop",
    durationSeconds: 0,
    tag: "Sound",
    accent: ["#66D9FF", "#6A6DFF"],
    icon: "water",
    artist: "SleepOn Atmospheres",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    category: "sound",
    moodTags: ["peaceful", "anxious"],
  },
  {
    id: "night-garden",
    title: "Night Garden",
    subtitle: "Subtle air, tiny night textures, and a low calming bed.",
    durationLabel: "45 min",
    durationSeconds: 2700,
    tag: "Focus",
    accent: ["#AA8CFF", "#6FE5FF"],
    icon: "park",
    artist: "SleepOn Atmospheres",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    category: "sound",
    moodTags: ["restless", "drained"],
  },
  {
    id: "deep-drift",
    title: "Deep Drift",
    subtitle: "Low brown-noise style masking for uninterrupted rest.",
    durationLabel: "60 min",
    durationSeconds: 3600,
    tag: "Sleep",
    accent: ["#7883FF", "#A990FF"],
    icon: "graphic-eq",
    artist: "SleepOn Atmospheres",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    category: "sound",
    moodTags: ["drained", "peaceful"],
  },
];

export const allTracks: AudioTrack[] = [...sleepStories, ...ambientSounds];

export function findTrackById(trackId: string) {
  return allTracks.find((track) => track.id === trackId) ?? null;
}

export const progressSummary = {
  currentStreak: 7,
  averageSleep: "7h 48m",
  bedtime: "10:38 PM",
  completion: 84,
};
