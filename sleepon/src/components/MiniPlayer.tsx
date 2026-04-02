import { useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useSleepAudio } from "../audio/AudioProvider";
import { palette } from "../theme";

const SLEEP_TIMER_OPTIONS = [10, 20, 30, 45, 60];

type MiniPlayerProps = {
  onOpen?: () => void;
};

function formatTime(seconds: number) {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const remainder = safe % 60;
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

function formatSleepTimer(seconds: number) {
  if (seconds <= 0) {
    return "Off";
  }

  const totalMinutes = Math.ceil(seconds / 60);
  if (totalMinutes >= 60) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return minutes > 0 ? `${hours}h ${minutes}m left` : `${hours}h left`;
  }

  return `${totalMinutes}m left`;
}

export function MiniPlayer({ onOpen }: MiniPlayerProps) {
  const [trackWidth, setTrackWidth] = useState(0);
  const {
    activeTrack,
    currentTime,
    duration,
    isBuffering,
    isPlaying,
    progress,
    seekTo,
    clearCurrentTrack,
    setSleepTimer,
    sleepTimerRemaining,
    togglePlayback,
  } = useSleepAudio();

  if (!activeTrack) {
    return null;
  }

  const durationValue =
    duration || activeTrack.durationSeconds || currentTime || 0;

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.meta}>
          <View style={styles.iconWrap}>
            <MaterialIcons
              name={activeTrack.icon}
              size={18}
              color={palette.cyan}
            />
          </View>
          <View style={styles.copy}>
            <Text style={styles.title} numberOfLines={1}>
              {activeTrack.title}
            </Text>
            <Text style={styles.subtitle} numberOfLines={1}>
              {activeTrack.artist}
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable onPress={clearCurrentTrack} style={styles.expandButton}>
            <MaterialIcons
              name="close"
              size={18}
              color={palette.textPrimary}
            />
          </Pressable>
          <Pressable onPress={onOpen} style={styles.expandButton}>
            <MaterialIcons
              name="open-in-full"
              size={18}
              color={palette.textPrimary}
            />
          </Pressable>
          <Pressable onPress={togglePlayback} style={styles.playButton}>
            <MaterialIcons
              name={isPlaying ? "pause" : "play-arrow"}
              size={24}
              color={palette.textPrimary}
            />
          </Pressable>
        </View>
      </View>

      <Pressable
        onLayout={(event) => {
          setTrackWidth(event.nativeEvent.layout.width);
        }}
        onPress={(event) => {
          const tapRatio =
            trackWidth > 0 ? event.nativeEvent.locationX / trackWidth : 0;
          void seekTo(tapRatio * durationValue);
        }}
        style={styles.progressTrack}
      >
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </Pressable>

      <View style={styles.bottomRow}>
        <Text style={styles.time}>{formatTime(currentTime)}</Text>
        <Text style={styles.statusText}>
          {isBuffering ? "Buffering..." : activeTrack.tag}
        </Text>
        <Text style={styles.time}>
          {durationValue > 0 ? formatTime(durationValue) : activeTrack.durationLabel}
        </Text>
      </View>

      <View style={styles.timerHeader}>
        <Text style={styles.timerLabel}>Sleep timer</Text>
        <Text style={styles.timerValue}>{formatSleepTimer(sleepTimerRemaining)}</Text>
      </View>

      <View style={styles.timerRow}>
        {SLEEP_TIMER_OPTIONS.map((minutes) => (
          <Pressable
            key={minutes}
            onPress={() => setSleepTimer(minutes)}
            style={styles.timerChip}
          >
            <Text style={styles.timerChipText}>{minutes}m</Text>
          </Pressable>
        ))}
        <Pressable
          onPress={() => setSleepTimer(null)}
          style={[styles.timerChip, styles.timerChipOff]}
        >
          <Text style={styles.timerChipText}>Off</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    borderRadius: 24,
    backgroundColor: "rgba(11, 15, 32, 0.92)",
    borderWidth: 1,
    borderColor: "rgba(118, 228, 255, 0.16)",
    shadowColor: palette.shadow,
    shadowOpacity: 1,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    elevation: 10,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  meta: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(118, 228, 255, 0.10)",
  },
  copy: {
    flex: 1,
  },
  title: {
    color: palette.textPrimary,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },
  subtitle: {
    color: palette.textMuted,
    fontSize: 12,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(141, 117, 255, 0.28)",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  expandButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    overflow: "hidden",
    marginBottom: 10,
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: palette.cyan,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  time: {
    color: palette.textMuted,
    fontSize: 12,
  },
  statusText: {
    color: palette.lavender,
    fontSize: 12,
    fontWeight: "700",
  },
  timerHeader: {
    marginTop: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timerLabel: {
    color: palette.textSecondary,
    fontSize: 12,
    fontWeight: "700",
  },
  timerValue: {
    color: palette.cyan,
    fontSize: 12,
    fontWeight: "700",
  },
  timerRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  timerChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  timerChipOff: {
    backgroundColor: "rgba(141, 117, 255, 0.16)",
  },
  timerChipText: {
    color: palette.textPrimary,
    fontSize: 12,
    fontWeight: "700",
  },
});
