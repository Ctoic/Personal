import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Mood } from "../data/content";
import { palette } from "../theme";

type MoodSelectorProps = {
  moods: Mood[];
  selectedMood: string;
  onSelect: (id: string) => void;
};

export function MoodSelector({
  moods,
  selectedMood,
  onSelect,
}: MoodSelectorProps) {
  return (
    <View style={styles.row}>
      {moods.map((mood) => {
        const selected = mood.id === selectedMood;
        return (
          <Pressable
            key={mood.id}
            onPress={() => onSelect(mood.id)}
            style={[styles.card, selected && styles.cardSelected]}
          >
            <View style={[styles.iconWrap, selected && styles.iconWrapSelected]}>
              <MaterialIcons
                name={mood.icon}
                size={22}
                color={selected ? palette.cyan : palette.lavender}
              />
            </View>
            <Text style={styles.label}>{mood.label}</Text>
            <Text style={styles.helper}>{mood.helper}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  card: {
    flexGrow: 1,
    minWidth: "47%",
    paddingVertical: 18,
    paddingHorizontal: 14,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.06)",
    shadowColor: "rgba(0,0,0,0.1)",
    shadowOpacity: 0.4,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },
  },
  cardSelected: {
    backgroundColor: "rgba(144, 120, 255, 0.18)",
    borderColor: "rgba(119, 228, 255, 0.30)",
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
  },
  iconWrapSelected: {
    backgroundColor: "rgba(118, 228, 255, 0.10)",
    borderWidth: 1,
    borderColor: "rgba(118, 228, 255, 0.18)",
  },
  label: {
    color: palette.textPrimary,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  helper: {
    color: palette.textMuted,
    fontSize: 13,
  },
});
