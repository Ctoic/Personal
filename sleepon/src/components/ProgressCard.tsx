import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

import { palette } from "../theme";

type ProgressData = {
  currentStreak: number;
  averageSleep: string;
  bedtime: string;
  completion: number;
};

type ProgressCardProps = {
  data: ProgressData;
};

export function ProgressCard({ data }: ProgressCardProps) {
  return (
    <LinearGradient
      colors={["rgba(145, 129, 255, 0.24)", "rgba(95, 221, 255, 0.14)"]}
      style={styles.card}
    >
      <View style={styles.topRow}>
        <View>
          <Text style={styles.streakValue}>{data.currentStreak} nights</Text>
          <Text style={styles.streakLabel}>Current sleep streak</Text>
        </View>
        <View style={styles.progressRing}>
          <Text style={styles.progressValue}>{data.completion}%</Text>
        </View>
      </View>

      <View style={styles.metricRow}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{data.averageSleep}</Text>
          <Text style={styles.metricLabel}>Average sleep</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{data.bedtime}</Text>
          <Text style={styles.metricLabel}>Usual bedtime</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 30,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  streakValue: {
    color: palette.textPrimary,
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 6,
  },
  streakLabel: {
    color: palette.textMuted,
    fontSize: 14,
  },
  progressRing: {
    width: 72,
    height: 72,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(10, 13, 28, 0.34)",
    borderWidth: 1,
    borderColor: "rgba(118, 228, 255, 0.22)",
  },
  progressValue: {
    color: palette.cyan,
    fontSize: 18,
    fontWeight: "700",
  },
  metricRow: {
    flexDirection: "row",
    gap: 12,
  },
  metric: {
    flex: 1,
    padding: 16,
    borderRadius: 22,
    backgroundColor: "rgba(4, 7, 17, 0.26)",
  },
  metricValue: {
    color: palette.textPrimary,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  metricLabel: {
    color: palette.textMuted,
    fontSize: 13,
  },
});
