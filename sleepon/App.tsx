import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useState } from "react";

import { AudioProvider, useSleepAudio } from "./src/audio/AudioProvider";
import { BottomBar, type AppTab } from "./src/components/BottomBar";
import { BreathingOrb } from "./src/components/BreathingOrb";
import { ContentCard } from "./src/components/ContentCard";
import { FullPlayer } from "./src/components/FullPlayer";
import { GlassCard } from "./src/components/GlassCard";
import { GlowButton } from "./src/components/GlowButton";
import { MiniPlayer } from "./src/components/MiniPlayer";
import { MoodSelector } from "./src/components/MoodSelector";
import { ProgressCard } from "./src/components/ProgressCard";
import { SectionHeader } from "./src/components/SectionHeader";
import { TrackRow } from "./src/components/TrackRow";
import {
  allTracks,
  ambientSounds,
  breathingSteps,
  moods,
  progressSummary,
  sleepStories,
  type AudioTrack,
} from "./src/data/content";
import { palette } from "./src/theme";

export default function App() {
  return (
    <SafeAreaProvider>
      <AudioProvider>
        <SleepApp />
      </AudioProvider>
    </SafeAreaProvider>
  );
}

function SleepApp() {
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);

  return (
    <LinearGradient
      colors={palette.backgroundGradient}
      locations={[0, 0.45, 1]}
      style={styles.background}
    >
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.appShell}>
          <View style={styles.heroGlowTop} />
          <View style={styles.heroGlowBottom} />

          <View style={styles.contentArea}>
            {activeTab === "home" ? <HomeTab /> : null}
            {activeTab === "library" ? <LibraryTab /> : null}
            {activeTab === "history" ? <HistoryTab /> : null}
            {activeTab === "profile" ? <ProfileTab /> : null}
          </View>

          <MiniPlayer onOpen={() => setIsPlayerOpen(true)} />
          <BottomBar activeTab={activeTab} onChange={setActiveTab} />
        </View>
        <FullPlayer visible={isPlayerOpen} onClose={() => setIsPlayerOpen(false)} />
      </SafeAreaView>
    </LinearGradient>
  );
}

function HomeTab() {
  const [selectedMood, setSelectedMood] = useState(moods[2].id);
  const { isPlaying, isTrackActive, playTrack, togglePlayback } = useSleepAudio();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <GlassCard style={styles.heroCard}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>Night Reset</Text>
        </View>
        <Text style={styles.heroEyebrow}>Sleep and Relaxation</Text>
        <Text style={styles.heroTitle}>Drift into a calmer night.</Text>
        <Text style={styles.heroCopy}>
          Mood check-ins, guided breathing, and immersive audio designed
          to soften stress before sleep.
        </Text>

        <View style={styles.heroActions}>
          <GlowButton label="Start Wind Down" detail="12 min routine" />
          <GlowButton
            label="Play Ocean Mist"
            detail={
              isTrackActive("ocean-mist") && isPlaying
                ? "Tap to pause"
                : "Ambient sound"
            }
            variant="secondary"
            onPress={() => {
              if (isTrackActive("ocean-mist")) {
                togglePlayback();
                return;
              }
              playTrack(ambientSounds[0]);
            }}
          />
        </View>
      </GlassCard>

      <SectionHeader
        title="How are you feeling tonight?"
        subtitle="Choose your current mood to personalize your unwind."
      />
      <MoodSelector
        moods={moods}
        selectedMood={selectedMood}
        onSelect={setSelectedMood}
      />

      <SectionHeader
        title="Guided Breathing"
        subtitle="A gentle pulse to slow your breath and ease your body."
      />
      <GlassCard style={styles.breathingCard}>
        <View style={styles.breathingHeader}>
          <View>
            <Text style={styles.breathingTitle}>Moon Tide Breathing</Text>
            <Text style={styles.breathingSubtitle}>
              4 cycles · inhale, hold, exhale, release
            </Text>
          </View>
          <Text style={styles.breathingTimer}>04:28</Text>
        </View>

        <BreathingOrb />

        <View style={styles.stepRow}>
          {breathingSteps.map((step) => (
            <View key={step.label} style={styles.stepPill}>
              <Text style={styles.stepSeconds}>{step.seconds}s</Text>
              <Text style={styles.stepLabel}>{step.label}</Text>
            </View>
          ))}
        </View>
      </GlassCard>

      <SectionHeader
        title="Sleep Stories"
        subtitle="Soft narratives with cinematic nature moods."
      />
      <View style={styles.cardGrid}>
        {sleepStories.map((story) => (
          <PlayableContentCard key={story.id} track={story} />
        ))}
      </View>

      <SectionHeader
        title="Ambient Sounds"
        subtitle="Layered soundscapes for deep rest and focus release."
      />
      <View style={styles.cardGrid}>
        {ambientSounds.map((sound) => (
          <PlayableContentCard key={sound.id} track={sound} compact />
        ))}
      </View>

      <SectionHeader
        title="Sleep Progress"
        subtitle="Track momentum without pressure. Small wins count."
      />
      <ProgressCard data={progressSummary} />
    </ScrollView>
  );
}

function LibraryTab() {
  const { favoriteTracks } = useSleepAudio();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <SectionHeader
        title="Your Library"
        subtitle="Browse all stories and calming soundscapes from one place."
      />

      {favoriteTracks.length > 0 ? (
        <>
          <SectionHeader
            title="Favorites"
            subtitle="Your saved tracks stay pinned here for quick access."
          />
          <View style={styles.listSection}>
            {favoriteTracks.map((track) => (
              <PlayableTrackRow key={track.id} track={track} />
            ))}
          </View>
        </>
      ) : null}

      <SectionHeader
        title="All Tracks"
        subtitle="Everything currently available in this demo catalog."
      />
      <View style={styles.listSection}>
        {allTracks.map((track) => (
          <PlayableTrackRow key={track.id} track={track} />
        ))}
      </View>
    </ScrollView>
  );
}

function HistoryTab() {
  const { recentTracks } = useSleepAudio();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <SectionHeader
        title="Recent Sessions"
        subtitle="Quick access to the tracks you reached for most recently."
      />

      {recentTracks.length > 0 ? (
        <View style={styles.listSection}>
          {recentTracks.map((track) => (
            <PlayableTrackRow key={track.id} track={track} />
          ))}
        </View>
      ) : (
        <GlassCard>
          <Text style={styles.emptyTitle}>Nothing here yet</Text>
          <Text style={styles.emptyCopy}>
            Start a story or ambient sound and it will appear in your recent
            listening history.
          </Text>
        </GlassCard>
      )}
    </ScrollView>
  );
}

function ProfileTab() {
  const { favoriteTracks, sleepTimerRemaining } = useSleepAudio();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <SectionHeader
        title="Profile and Settings"
        subtitle="A calm control space for how the app behaves around bedtime."
      />

      <GlassCard style={styles.settingsCard}>
        <Text style={styles.settingsTitle}>Playback Setup</Text>
        <Text style={styles.settingsLine}>
          Background playback: configured in app settings
        </Text>
        <Text style={styles.settingsLine}>
          Sleep timer: {sleepTimerRemaining > 0 ? "active" : "off"}
        </Text>
        <Text style={styles.settingsLine}>
          Resume last session: enabled
        </Text>
        <Text style={styles.settingsLine}>
          Favorites saved: {favoriteTracks.length}
        </Text>
      </GlassCard>

      <GlassCard style={styles.settingsCard}>
        <Text style={styles.settingsTitle}>Next Backend Step</Text>
        <Text style={styles.emptyCopy}>
          Replace the demo MP3 URLs with your real storage or API catalog, then
          these tabs can be fed from live content instead of local mock data.
        </Text>
      </GlassCard>
    </ScrollView>
  );
}

type PlayableCardProps = {
  track: AudioTrack;
  compact?: boolean;
};

function PlayableContentCard({ track, compact = false }: PlayableCardProps) {
  const { isPlaying, isTrackActive, playTrack, togglePlayback } = useSleepAudio();

  return (
    <ContentCard
      item={track}
      compact={compact}
      isActive={isTrackActive(track.id)}
      isPlaying={isTrackActive(track.id) && isPlaying}
      onPress={() => {
        if (isTrackActive(track.id)) {
          togglePlayback();
          return;
        }
        playTrack(track);
      }}
    />
  );
}

function PlayableTrackRow({ track }: { track: AudioTrack }) {
  const { isPlaying, isTrackActive, playTrack, togglePlayback } = useSleepAudio();

  return (
    <TrackRow
      track={track}
      isActive={isTrackActive(track.id)}
      isPlaying={isTrackActive(track.id) && isPlaying}
      onPress={() => {
        if (isTrackActive(track.id)) {
          togglePlayback();
          return;
        }
        playTrack(track);
      }}
    />
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  appShell: {
    flex: 1,
  },
  contentArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 20,
  },
  heroGlowTop: {
    position: "absolute",
    top: -40,
    right: -20,
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: "rgba(136, 120, 255, 0.20)",
  },
  heroGlowBottom: {
    position: "absolute",
    top: 140,
    left: -60,
    width: 180,
    height: 180,
    borderRadius: 999,
    backgroundColor: "rgba(103, 216, 255, 0.14)",
  },
  heroCard: {
    marginTop: 8,
    paddingTop: 24,
    paddingBottom: 22,
  },
  heroBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "rgba(132, 118, 255, 0.18)",
    borderWidth: 1,
    borderColor: "rgba(205, 198, 255, 0.18)",
    marginBottom: 16,
  },
  heroBadgeText: {
    color: palette.textPrimary,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  heroEyebrow: {
    color: palette.textMuted,
    fontSize: 13,
    marginBottom: 8,
  },
  heroTitle: {
    color: palette.textPrimary,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "800",
    marginBottom: 10,
  },
  heroCopy: {
    color: palette.textSecondary,
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 18,
  },
  heroActions: {
    gap: 12,
  },
  breathingCard: {
    gap: 20,
  },
  breathingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  breathingTitle: {
    color: palette.textPrimary,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
  },
  breathingSubtitle: {
    color: palette.textMuted,
    fontSize: 13,
  },
  breathingTimer: {
    color: palette.cyan,
    fontSize: 18,
    fontWeight: "700",
  },
  stepRow: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
  stepPill: {
    minWidth: 68,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: "rgba(8, 11, 26, 0.34)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  stepSeconds: {
    color: palette.textPrimary,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 3,
  },
  stepLabel: {
    color: palette.textMuted,
    fontSize: 12,
  },
  cardGrid: {
    gap: 14,
  },
  listSection: {
    gap: 12,
  },
  emptyTitle: {
    color: palette.textPrimary,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  emptyCopy: {
    color: palette.textMuted,
    fontSize: 14,
    lineHeight: 22,
  },
  settingsCard: {
    gap: 10,
  },
  settingsTitle: {
    color: palette.textPrimary,
    fontSize: 18,
    fontWeight: "700",
  },
  settingsLine: {
    color: palette.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
});
