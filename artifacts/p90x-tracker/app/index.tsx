import { Feather, Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useGetTodayWorkout } from "@workspace/api-client-react";
import Colors from "@/constants/colors";
import { WorkoutCard } from "@/components/WorkoutCard";
import { ProgressRing } from "@/components/ProgressRing";
import { StartDatePicker } from "@/components/StartDatePicker";
import { useP90XStore } from "@/hooks/useP90XStore";
import { hasExerciseTracking } from "@/constants/exercises";

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();

  const { startDate, setStartDate, resetProgram, loading, toggleDayComplete, isDayCompleted } =
    useP90XStore();

  const [refreshing, setRefreshing] = useState(false);

  const {
    data: workout,
    isLoading: workoutLoading,
    refetch,
    error: workoutError,
  } = useGetTodayWorkout(
    { startDate: startDate ?? "" },
    { enabled: !!startDate }
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handleReset = () => {
    if (Platform.OS === "web") {
      if (window.confirm("This will clear your start date and progress. Are you sure?")) {
        resetProgram();
      }
      return;
    }
    Alert.alert(
      "Reset Program",
      "This will clear your start date and progress. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            await resetProgram();
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.background }]}>
        <ActivityIndicator color={theme.tint} size="large" />
      </View>
    );
  }

  if (!startDate) {
    return <StartDatePicker onConfirm={setStartDate} />;
  }

  if (workoutLoading) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.background }]}>
        <ActivityIndicator color={theme.tint} size="large" />
        <Text style={[styles.loadingText, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
          Loading your workout...
        </Text>
      </View>
    );
  }

  if (workoutError || !workout) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.background }]}>
        <Feather name="alert-circle" size={48} color={theme.textSecondary} />
        <Text style={[styles.errorTitle, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
          Something went wrong
        </Text>
        <Text style={[styles.errorMsg, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
          {workoutError?.message ?? "Unable to load workout"}
        </Text>
        <Pressable
          onPress={() => refetch()}
          style={[styles.retryBtn, { backgroundColor: theme.tint }]}
        >
          <Text style={[styles.retryText, { fontFamily: "Inter_600SemiBold" }]}>Try Again</Text>
        </Pressable>
        <Pressable onPress={handleReset} style={styles.resetLink}>
          <Text style={[styles.resetLinkText, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
            Reset program
          </Text>
        </Pressable>
      </View>
    );
  }

  const isCompleted = isDayCompleted(workout.day);
  const progressDay = Math.min(workout.day, 90);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Platform.OS === "web" ? 67 : insets.top + 16,
            paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.tint}
          />
        }
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.headerGreeting, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {workout.programComplete ? "🎉 Program Complete!" : "Ready to train?"}
            </Text>
            <Text style={[styles.headerTitle, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
              P90X Tracker
            </Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable
              onPress={() => router.push("/schedule")}
              style={[styles.iconBtn, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}
            >
              <Feather name="list" size={18} color={theme.text} />
            </Pressable>
            <Pressable
              onPress={handleReset}
              style={[styles.iconBtn, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}
            >
              <Feather name="refresh-cw" size={18} color={theme.text} />
            </Pressable>
          </View>
        </View>

        {/* Progress Summary */}
        <View style={[styles.progressCard, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
          <ProgressRing progress={progressDay} total={90} size={96} strokeWidth={8} />
          <View style={styles.progressInfo}>
            <Text style={[styles.progressTitle, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
              {workout.programComplete ? "You Finished P90X!" : workout.phase}
            </Text>
            <Text style={[styles.progressSubtitle, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
              {workout.programComplete
                ? "Incredible achievement!"
                : `Week ${workout.week} of 13`}
            </Text>
            <View style={styles.progressStats}>
              <View style={[styles.stat, { backgroundColor: theme.backgroundTertiary }]}>
                <Text style={[styles.statNum, { color: theme.tint, fontFamily: "Inter_700Bold" }]}>
                  {progressDay}
                </Text>
                <Text style={[styles.statLabel, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
                  days in
                </Text>
              </View>
              <View style={[styles.stat, { backgroundColor: theme.backgroundTertiary }]}>
                <Text style={[styles.statNum, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
                  {Math.max(0, 90 - progressDay)}
                </Text>
                <Text style={[styles.statLabel, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
                  days left
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Today's Workout */}
        <Text style={[styles.sectionTitle, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
          {workout.programComplete ? "Final Workout" : "Today's Workout"}
        </Text>

        <WorkoutCard
          workout={workout}
          isCompleted={isCompleted}
          onToggleComplete={() => toggleDayComplete(workout.day)}
          isToday={true}
          hasRepsTracking={hasExerciseTracking(workout.title)}
          onPressReps={() =>
            router.push({
              pathname: "/reps",
              params: {
                workoutTitle: workout.title,
                currentWeek: String(workout.week),
              },
            })
          }
        />

        {/* Start Date Info */}
        <View style={[styles.infoRow, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}>
          <Feather name="calendar" size={14} color={theme.textSecondary} />
          <Text style={[styles.infoText, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
            Started {new Date(startDate + "T12:00:00").toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    gap: 12,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerGreeting: {
    fontSize: 13,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 26,
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  progressCard: {
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    gap: 16,
    alignItems: "center",
    borderWidth: 1,
    marginBottom: 24,
  },
  progressInfo: {
    flex: 1,
  },
  progressTitle: {
    fontSize: 17,
    marginBottom: 3,
  },
  progressSubtitle: {
    fontSize: 13,
    marginBottom: 12,
  },
  progressStats: {
    flexDirection: "row",
    gap: 8,
  },
  stat: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: "center",
  },
  statNum: {
    fontSize: 20,
  },
  statLabel: {
    fontSize: 11,
    marginTop: 1,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 4,
  },
  infoText: {
    fontSize: 13,
  },
  loadingText: {
    fontSize: 14,
    marginTop: 8,
  },
  errorTitle: {
    fontSize: 20,
    marginTop: 12,
    textAlign: "center",
  },
  errorMsg: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  retryBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  retryText: {
    color: "#fff",
    fontSize: 15,
  },
  resetLink: {
    marginTop: 8,
  },
  resetLinkText: {
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
