import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";

import Colors from "@/constants/colors";

export type WorkoutCategory =
  | "Strength"
  | "Cardio"
  | "Yoga"
  | "Kenpo"
  | "Stretch"
  | "Rest";

export interface WorkoutDayData {
  day: number;
  week: number;
  weekDay: number;
  phase: string;
  title: string;
  description: string;
  duration: number;
  category: string;
  isRestDay: boolean;
  completed: boolean;
  programComplete: boolean;
}

interface WorkoutCardProps {
  workout: WorkoutDayData;
  isCompleted: boolean;
  onToggleComplete: () => void;
  isToday?: boolean;
  onPressReps?: () => void;
  hasRepsTracking?: boolean;
}

function getCategoryIcon(category: string, color: string) {
  switch (category) {
    case "Strength":
      return <MaterialCommunityIcons name="dumbbell" size={18} color={color} />;
    case "Cardio":
      return <MaterialCommunityIcons name="run-fast" size={18} color={color} />;
    case "Yoga":
      return <MaterialCommunityIcons name="meditation" size={18} color={color} />;
    case "Kenpo":
      return <MaterialCommunityIcons name="martial-arts" size={18} color={color} />;
    case "Stretch":
      return <MaterialCommunityIcons name="human-greeting" size={18} color={color} />;
    case "Rest":
      return <Feather name="moon" size={18} color={color} />;
    default:
      return <Feather name="activity" size={18} color={color} />;
  }
}

export function WorkoutCard({
  workout,
  isCompleted,
  onToggleComplete,
  isToday = false,
  onPressReps,
  hasRepsTracking = false,
}: WorkoutCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = isDark ? Colors.dark : Colors.light;
  const scale = React.useRef(new Animated.Value(1)).current;

  const category = workout.category as WorkoutCategory;
  const catBg = theme.categoryBg[category] ?? theme.backgroundTertiary;
  const catText = theme.categoryText[category] ?? theme.textSecondary;

  const handlePress = async () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.97, duration: 80, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start();
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onToggleComplete();
  };

  return (
    <Animated.View style={[{ transform: [{ scale }] }]}>
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.backgroundSecondary,
            borderColor: isToday ? theme.tint : theme.border,
            borderWidth: isToday ? 2 : 1,
            shadowColor: theme.cardShadow,
          },
        ]}
      >
        {isToday && (
          <View style={[styles.todayBadge, { backgroundColor: theme.tint }]}>
            <Text style={styles.todayBadgeText}>TODAY</Text>
          </View>
        )}

        <View style={styles.header}>
          <View style={styles.dayPhase}>
            <Text style={[styles.dayNumber, { color: theme.tint, fontFamily: "Inter_700Bold" }]}>
              Day {workout.day}
            </Text>
            <Text style={[styles.phase, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {workout.phase} · Week {workout.week}
            </Text>
          </View>

          <View
            style={[styles.categoryChip, { backgroundColor: catBg }]}
          >
            {getCategoryIcon(category, catText)}
            <Text style={[styles.categoryText, { color: catText, fontFamily: "Inter_600SemiBold" }]}>
              {workout.category}
            </Text>
          </View>
        </View>

        <Text style={[styles.title, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
          {workout.title}
        </Text>

        <Text style={[styles.description, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
          {workout.description}
        </Text>

        <View style={styles.footer}>
          <View style={styles.duration}>
            <Feather name="clock" size={14} color={theme.textSecondary} />
            <Text style={[styles.durationText, { color: theme.textSecondary, fontFamily: "Inter_500Medium" }]}>
              {workout.duration} min
            </Text>
          </View>

          <View style={styles.footerActions}>
            {hasRepsTracking && onPressReps && (
              <Pressable
                onPress={async () => {
                  await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  onPressReps();
                }}
                style={[
                  styles.repsBtn,
                  { borderColor: theme.tint, backgroundColor: theme.tint + "15" },
                ]}
              >
                <MaterialCommunityIcons name="dumbbell" size={14} color={theme.tint} />
                <Text style={[styles.repsBtnText, { color: theme.tint, fontFamily: "Inter_600SemiBold" }]}>
                  Reps
                </Text>
              </Pressable>
            )}

            <Pressable
              onPress={handlePress}
              style={[
                styles.completeBtn,
                {
                  backgroundColor: isCompleted ? theme.tint : "transparent",
                  borderColor: isCompleted ? theme.tint : theme.border,
                },
              ]}
            >
              {isCompleted ? (
                <Ionicons name="checkmark" size={16} color="#fff" />
              ) : (
                <Feather name="check" size={16} color={theme.textSecondary} />
              )}
              <Text
                style={[
                  styles.completeBtnText,
                  {
                    color: isCompleted ? "#fff" : theme.textSecondary,
                    fontFamily: "Inter_600SemiBold",
                  },
                ]}
              >
                {isCompleted ? "Done!" : "Mark Done"}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  todayBadge: {
    alignSelf: "flex-start",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 12,
  },
  todayBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  dayPhase: {
    flex: 1,
    marginRight: 8,
  },
  dayNumber: {
    fontSize: 15,
    marginBottom: 2,
  },
  phase: {
    fontSize: 12,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 5,
  },
  categoryText: {
    fontSize: 12,
  },
  title: {
    fontSize: 22,
    marginBottom: 8,
    lineHeight: 28,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  repsBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  repsBtnText: {
    fontSize: 13,
  },
  duration: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  durationText: {
    fontSize: 13,
  },
  completeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  completeBtnText: {
    fontSize: 13,
  },
});
