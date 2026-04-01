import { useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useSleepAudio } from "../audio/AudioProvider";
import { palette } from "../theme";

type FullPlayerProps = {
  visible: boolean;
  onClose: () => void;
};

function formatTime(seconds: number) {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const remainder = safe % 60;
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

export function FullPlayer({ visible, onClose }: FullPlayerProps) {
  const [trackWidth, setTrackWidth] = useState(0);
  const {
    activeTrack,
    currentTime,
    duration,
    isPlaying,
    isFavorite,
    progress,
    seekTo,
    toggleFavorite,
    togglePlayback,
  } = useSleepAudio();

  if (!visible || !activeTrack) {
    return null;
  }

  const durationValue = duration || activeTrack.durationSeconds || currentTime || 0;

  return (
    <View style={styles.overlay}>
      <Pressable onPress={onClose} style={styles.backdrop} />

      <View style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.topRow}>
          <Text style={styles.eyebrow}>Now Playing</Text>
          <Pressable onPress={onClose} style={styles.iconButton}>
            <MaterialIcons name="close" size={22} color={palette.textPrimary} />
          </Pressable>
        </View>

        <View style={styles.artwork}>
          <MaterialIcons name={activeTrack.icon} size={72} color={palette.cyan} />
        </View>

        <Text style={styles.title}>{activeTrack.title}</Text>
        <Text style={styles.subtitle}>{activeTrack.artist}</Text>

        <Pressable
          onLayout={(event) => {
            setTrackWidth(event.nativeEvent.layout.width);
          }}
          onPress={(event) => {
            const ratio = trackWidth > 0 ? event.nativeEvent.locationX / trackWidth : 0;
            void seekTo(ratio * durationValue);
          }}
          style={styles.progressTrack}
        >
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </Pressable>

        <View style={styles.timeRow}>
          <Text style={styles.time}>{formatTime(currentTime)}</Text>
          <Text style={styles.time}>
            {durationValue > 0 ? formatTime(durationValue) : activeTrack.durationLabel}
          </Text>
        </View>

        <View style={styles.controls}>
          <Pressable
            onPress={() => {
              void seekTo(Math.max(0, currentTime - 10));
            }}
            style={styles.controlButton}
          >
            <MaterialIcons name="replay-10" size={26} color={palette.textPrimary} />
          </Pressable>

          <Pressable onPress={togglePlayback} style={styles.playButton}>
            <MaterialIcons
              name={isPlaying ? "pause" : "play-arrow"}
              size={34}
              color={palette.textPrimary}
            />
          </Pressable>

          <Pressable
            onPress={() => {
              void seekTo(currentTime + 10);
            }}
            style={styles.controlButton}
          >
            <MaterialIcons name="forward-10" size={26} color={palette.textPrimary} />
          </Pressable>
        </View>

        <View style={styles.metaRow}>
          <Pressable
            onPress={() => toggleFavorite(activeTrack.id)}
            style={styles.metaChip}
          >
            <MaterialIcons
              name={isFavorite(activeTrack.id) ? "favorite" : "favorite-border"}
              size={18}
              color={palette.cyan}
            />
            <Text style={styles.metaChipText}>
              {isFavorite(activeTrack.id) ? "Saved" : "Save"}
            </Text>
          </Pressable>

          <View style={styles.metaChip}>
            <MaterialIcons
              name={activeTrack.category === "sound" ? "repeat" : "menu-book"}
              size={18}
              color={palette.lavender}
            />
            <Text style={styles.metaChipText}>
              {activeTrack.category === "sound" ? "Loop enabled" : "Story mode"}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
    zIndex: 40,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(4, 6, 14, 0.62)",
  },
  sheet: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 30,
    backgroundColor: "rgba(12, 16, 34, 0.98)",
    borderTopWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  handle: {
    alignSelf: "center",
    width: 52,
    height: 5,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.14)",
    marginBottom: 18,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  eyebrow: {
    color: palette.textMuted,
    fontSize: 13,
    fontWeight: "700",
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.06)",
  },
  artwork: {
    width: 180,
    height: 180,
    borderRadius: 36,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    backgroundColor: "rgba(118, 228, 255, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(118, 228, 255, 0.16)",
  },
  title: {
    color: palette.textPrimary,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    color: palette.textMuted,
    fontSize: 15,
    textAlign: "center",
    marginBottom: 24,
  },
  progressTrack: {
    height: 8,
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
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 26,
  },
  time: {
    color: palette.textMuted,
    fontSize: 12,
  },
  controls: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 18,
    marginBottom: 22,
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.06)",
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(141, 117, 255, 0.32)",
  },
  metaRow: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
  metaChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
  },
  metaChipText: {
    color: palette.textPrimary,
    fontSize: 12,
    fontWeight: "700",
  },
});
