import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { AudioTrack } from "../data/content";
import { palette } from "../theme";

type ContentCardProps = {
  item: AudioTrack;
  onPress?: () => void;
  isActive?: boolean;
  isPlaying?: boolean;
  compact?: boolean;
};

export function ContentCard({
  item,
  onPress,
  isActive = false,
  isPlaying = false,
  compact = false,
}: ContentCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.pressable}>
      <LinearGradient
        colors={[
          `${item.accent[0]}2B`,
          `${item.accent[1]}1F`,
          "rgba(255, 255, 255, 0.04)",
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.card,
          compact && styles.compactCard,
          isActive && styles.cardActive,
        ]}
      >
        <View style={styles.header}>
          <View style={styles.iconWrap}>
            <MaterialIcons name={item.icon} size={22} color={palette.lavender} />
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{item.tag}</Text>
          </View>
        </View>

        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>

        <View style={styles.footer}>
          <Text style={styles.duration}>{item.durationLabel}</Text>
          <View style={styles.actionWrap}>
            <MaterialIcons
              name={isActive && isPlaying ? "pause-circle-filled" : "play-circle-filled"}
              size={18}
              color={palette.cyan}
            />
            <Text style={styles.action}>
              {isActive && isPlaying ? "Pause" : "Play"}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    borderRadius: 28,
  },
  card: {
    borderRadius: 28,
    padding: 18,
    minHeight: 170,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  cardActive: {
    borderColor: "rgba(118, 228, 255, 0.26)",
  },
  compactCard: {
    minHeight: 142,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.10)",
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(5, 8, 18, 0.28)",
  },
  tagText: {
    color: palette.lavender,
    fontSize: 12,
    fontWeight: "700",
  },
  title: {
    color: palette.textPrimary,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    color: palette.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  footer: {
    marginTop: "auto",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 18,
  },
  actionWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  duration: {
    color: palette.textMuted,
    fontSize: 13,
  },
  action: {
    color: palette.cyan,
    fontSize: 14,
    fontWeight: "700",
  },
});
