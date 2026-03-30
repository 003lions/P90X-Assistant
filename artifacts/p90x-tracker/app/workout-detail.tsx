import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { WorkoutCard } from "@/components/WorkoutCard";
import { useP90XStore } from "@/hooks/useP90XStore";
import { hasExerciseTracking } from "@/constants/exercises";

const DOW_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function WorkoutDetailScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    day: string;
    week: string;
    weekDay: string;
    phase: string;
    title: string;
    description: string;
    duration: string;
    category: string;
    isRestDay: string;
  }>();

  const { startDate, toggleDayComplete, isDayCompleted } = useP90XStore();

  const workout = {
    day: Number(params.day),
    week: Number(params.week),
    weekDay: Number(params.weekDay),
    phase: params.phase ?? "",
    title: params.title ?? "",
    description: params.description ?? "",
    duration: Number(params.duration),
    category: params.category ?? "",
    isRestDay: params.isRestDay === "true",
    completed: false,
    programComplete: false,
  };

  const isCompleted = isDayCompleted(workout.day);
  const hasReps = hasExerciseTracking(workout.title);

  const calendarDate = useMemo(() => {
    if (!startDate) return null;
    const d = new Date(startDate + "T00:00:00");
    d.setDate(d.getDate() + (workout.day - 1));
    return d;
  }, [startDate, workout.day]);

  const dateLabel = calendarDate
    ? `${DOW_NAMES[calendarDate.getDay()]}, ${calendarDate.toLocaleString("default", { month: "long" })} ${calendarDate.getDate()}`
    : null;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: Platform.OS === "web" ? 67 : insets.top + 12,
            borderBottomColor: theme.border,
          },
        ]}
      >
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={theme.text} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
            Day {workout.day}
          </Text>
          {dateLabel && (
            <Text style={[styles.headerDate, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {dateLabel}
            </Text>
          )}
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <WorkoutCard
          workout={workout}
          isCompleted={isCompleted}
          onToggleComplete={() => toggleDayComplete(workout.day)}
          isToday={false}
          hasRepsTracking={hasReps}
          onPressReps={() =>
            router.push({
              pathname: "/reps",
              params: { workoutTitle: workout.title, week: workout.week },
            })
          }
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
  },
  headerDate: {
    fontSize: 12,
    marginTop: 1,
  },
  content: {
    padding: 16,
    paddingTop: 20,
  },
});
