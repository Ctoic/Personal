import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";

import { palette } from "../theme";

export function BreathingOrb() {
  const scale = useRef(new Animated.Value(0.9)).current;
  const opacity = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 1.08,
            duration: 4000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.8,
            duration: 4000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 0.92,
            duration: 6000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.4,
            duration: 6000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    loop.start();
    return () => loop.stop();
  }, [opacity, scale]);

  return (
    <View style={styles.wrapper}>
      <Animated.View
        style={[
          styles.outerGlow,
          {
            opacity,
            transform: [{ scale }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.innerOrb,
          {
            transform: [{ scale }],
          },
        ]}
      >
        <Text style={styles.text}>Inhale</Text>
        <Text style={styles.subtext}>Let the day soften</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    justifyContent: "center",
    height: 220,
  },
  outerGlow: {
    position: "absolute",
    width: 198,
    height: 198,
    borderRadius: 999,
    backgroundColor: "rgba(138, 127, 255, 0.28)",
  },
  innerOrb: {
    width: 152,
    height: 152,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(115, 225, 255, 0.16)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.12)",
    shadowColor: palette.cyan,
    shadowOpacity: 0.22,
    shadowRadius: 24,
    shadowOffset: {
      width: 0,
      height: 10,
    },
  },
  text: {
    color: palette.textPrimary,
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtext: {
    color: palette.textMuted,
    fontSize: 13,
  },
});
