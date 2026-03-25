import React from "react";
import { StyleSheet, Text, View, useColorScheme } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Colors from "@/constants/colors";

interface ProgressRingProps {
  progress: number;
  total: number;
  size?: number;
  strokeWidth?: number;
}

export function ProgressRing({
  progress,
  total,
  size = 100,
  strokeWidth = 8,
}: ProgressRingProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = isDark ? Colors.dark : Colors.light;

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min(progress / total, 1);
  const strokeDashoffset = circumference * (1 - percentage);
  const center = size / 2;
  const pct = Math.round(percentage * 100);

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={isDark ? "#2D2D2D" : "#E5E7EB"}
          fill="none"
          strokeLinecap="round"
        />
        <Circle
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={theme.tint}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          rotation="-90"
          origin={`${center}, ${center}`}
        />
      </Svg>
      <View style={[styles.inner, { width: size, height: size }]}>
        <Text style={[styles.pct, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
          {pct}%
        </Text>
        <Text style={[styles.label, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
          {progress}/{total}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  inner: {
    position: "absolute",
    top: 0,
    left: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  pct: {
    fontSize: 20,
    lineHeight: 24,
  },
  label: {
    fontSize: 11,
    marginTop: 2,
  },
});
