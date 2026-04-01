import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { palette } from "../theme";

type GlowButtonProps = {
  label: string;
  detail: string;
  variant?: "primary" | "secondary";
  onPress?: () => void;
};

export function GlowButton({
  label,
  detail,
  variant = "primary",
  onPress,
}: GlowButtonProps) {
  const colors =
    variant === "primary"
      ? (["rgba(141, 117, 255, 0.92)", "rgba(86, 209, 255, 0.88)"] as const)
      : (["rgba(255, 255, 255, 0.12)", "rgba(255, 255, 255, 0.06)"] as const);

  return (
    <Pressable onPress={onPress} style={styles.wrapper}>
      <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.button}>
        <View>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.detail}>{detail}</Text>
        </View>
        <Text style={styles.arrow}>→</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 22,
  },
  button: {
    minHeight: 72,
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.10)",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: palette.primaryGlow,
    shadowOpacity: 0.18,
    shadowRadius: 24,
    shadowOffset: {
      width: 0,
      height: 12,
    },
  },
  label: {
    color: palette.textPrimary,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  detail: {
    color: palette.textSecondary,
    fontSize: 13,
  },
  arrow: {
    color: palette.textPrimary,
    fontSize: 24,
    fontWeight: "600",
  },
});
