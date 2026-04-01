import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { palette } from "../theme";

export type AppTab = "home" | "library" | "history" | "profile";

type TabConfig = {
  id: AppTab;
  label: string;
  icon: keyof typeof MaterialIcons.glyphMap;
};

const tabs: TabConfig[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "library", label: "Library", icon: "queue-music" },
  { id: "history", label: "History", icon: "history" },
  { id: "profile", label: "Profile", icon: "person-outline" },
];

type BottomBarProps = {
  activeTab: AppTab;
  onChange: (tab: AppTab) => void;
};

export function BottomBar({ activeTab, onChange }: BottomBarProps) {
  return (
    <View style={styles.shell}>
      <View style={styles.container}>
        {tabs.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <Pressable
              key={tab.id}
              onPress={() => onChange(tab.id)}
              style={[styles.tab, active && styles.tabActive]}
            >
              <MaterialIcons
                name={tab.icon}
                size={20}
                color={active ? palette.cyan : palette.textMuted}
              />
              <Text style={[styles.label, active && styles.labelActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  container: {
    flexDirection: "row",
    padding: 8,
    borderRadius: 26,
    backgroundColor: "rgba(10, 14, 30, 0.94)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    shadowColor: palette.shadow,
    shadowOpacity: 1,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 14,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    paddingVertical: 10,
    gap: 5,
  },
  tabActive: {
    backgroundColor: "rgba(118, 228, 255, 0.10)",
  },
  label: {
    color: palette.textMuted,
    fontSize: 11,
    fontWeight: "700",
  },
  labelActive: {
    color: palette.textPrimary,
  },
});
