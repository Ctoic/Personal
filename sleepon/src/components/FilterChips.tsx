import { Pressable, StyleSheet, Text, View } from "react-native";

import { palette } from "../theme";

type FilterChipsProps = {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
};

export function FilterChips({
  options,
  selected,
  onSelect,
}: FilterChipsProps) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const active = option === selected;
        return (
          <Pressable
            key={option}
            onPress={() => onSelect(option)}
            style={[styles.chip, active && styles.chipActive]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  chipActive: {
    backgroundColor: "rgba(141, 117, 255, 0.22)",
    borderColor: "rgba(118, 228, 255, 0.18)",
  },
  label: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: "700",
  },
  labelActive: {
    color: palette.textPrimary,
  },
});
