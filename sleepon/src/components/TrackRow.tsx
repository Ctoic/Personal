import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { AudioTrack } from "../data/content";
import { palette } from "../theme";

type TrackRowProps = {
  track: AudioTrack;
  isActive: boolean;
  isPlaying: boolean;
  onPress: () => void;
};

export function TrackRow({
  track,
  isActive,
  isPlaying,
  onPress,
}: TrackRowProps) {
  return (
    <Pressable onPress={onPress} style={[styles.container, isActive && styles.active]}>
      <View style={styles.iconWrap}>
        <MaterialIcons name={track.icon} size={20} color={palette.lavender} />
      </View>

      <View style={styles.copy}>
        <Text style={styles.title} numberOfLines={1}>
          {track.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {track.artist} · {track.durationLabel}
        </Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.tag}>{track.tag}</Text>
        <MaterialIcons
          name={isActive && isPlaying ? "pause-circle-filled" : "play-circle-filled"}
          size={22}
          color={palette.cyan}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 22,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.06)",
  },
  active: {
    borderColor: "rgba(118, 228, 255, 0.22)",
    backgroundColor: "rgba(118, 228, 255, 0.08)",
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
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
  right: {
    alignItems: "flex-end",
    gap: 6,
  },
  tag: {
    color: palette.textMuted,
    fontSize: 11,
    fontWeight: "700",
  },
});
