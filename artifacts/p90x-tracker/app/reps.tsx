import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";
import { getWorkoutExercises, type Exercise } from "@/constants/exercises";
import { useWorkoutLog } from "@/hooks/useWorkoutLog";

export default function RepsSheet() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = isDark ? Colors.dark : Colors.light;
  const insets = useSafeAreaInsets();

  const params = useLocalSearchParams<{
    workoutTitle: string;
    currentWeek: string;
  }>();

  const workoutTitle = params.workoutTitle ?? "";
  const currentWeek = parseInt(params.currentWeek ?? "1", 10);

  const workoutData = getWorkoutExercises(workoutTitle);
  const [selectedWeek, setSelectedWeek] = useState(currentWeek);
  const { getEntry, setEntry, hasAnyDataForWeek, loaded } = useWorkoutLog();

  if (!workoutData) {
    return (
      <View style={[styles.empty, { backgroundColor: theme.background }]}>
        <Feather name="alert-circle" size={32} color={theme.textSecondary} />
        <Text style={[styles.emptyText, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
          No exercise data available for this workout.
        </Text>
        <Pressable onPress={() => router.back()} style={[styles.closeBtn, { backgroundColor: theme.tint }]}>
          <Text style={[styles.closeBtnText, { fontFamily: "Inter_600SemiBold" }]}>Close</Text>
        </Pressable>
      </View>
    );
  }

  const { exercises, weeks } = workoutData;

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <View>
          <Text style={[styles.sheetTitle, { color: theme.text, fontFamily: "Inter_700Bold" }]}>
            {workoutTitle}
          </Text>
          <Text style={[styles.sheetSub, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
            Reps & Weight Tracker
          </Text>
        </View>
        <Pressable
          onPress={() => router.back()}
          style={[styles.closeIcon, { backgroundColor: theme.backgroundTertiary }]}
        >
          <Feather name="x" size={18} color={theme.text} />
        </Pressable>
      </View>

      {/* Week Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.weekTabs}
      >
        {weeks.map((w, idx) => {
          const isSelected = w === selectedWeek;
          const hasData = loaded && hasAnyDataForWeek(workoutTitle, w);
          const prevWeeks = weeks.slice(0, idx);
          return (
            <Pressable
              key={w}
              onPress={() => setSelectedWeek(w)}
              style={[
                styles.weekTab,
                {
                  backgroundColor: isSelected ? theme.tint : theme.backgroundSecondary,
                  borderColor: isSelected ? theme.tint : theme.border,
                },
              ]}
            >
              <View style={styles.weekTabInner}>
                <View style={styles.weekTabRow}>
                  <Text
                    style={[
                      styles.weekTabText,
                      {
                        color: isSelected ? "#fff" : theme.text,
                        fontFamily: "Inter_600SemiBold",
                      },
                    ]}
                  >
                    Week {w}
                  </Text>
                  {hasData && !isSelected && (
                    <View style={[styles.dataDot, { backgroundColor: theme.tint }]} />
                  )}
                  {w === currentWeek && !isSelected && (
                    <View style={[styles.todayDot, { backgroundColor: "#10B981" }]} />
                  )}
                </View>
                {prevWeeks.length > 0 && (
                  <Text
                    style={[
                      styles.prevWeeksText,
                      {
                        color: isSelected ? "rgba(255,255,255,0.65)" : theme.textSecondary,
                        fontFamily: "Inter_400Regular",
                      },
                    ]}
                  >
                    {prevWeeks.map((pw) => `W${pw}`).join(" · ")}
                  </Text>
                )}
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Legend */}
      <View style={[styles.legend, { borderBottomColor: theme.border, borderBottomWidth: 1 }]}>
        <Text style={[styles.legendText, { color: theme.textSecondary, fontFamily: "Inter_500Medium" }]}>
          {selectedWeek === currentWeek ? "✦ Current week" : `Week ${selectedWeek}`}
        </Text>
        <View style={styles.legendLabels}>
          <Text style={[styles.legendLabel, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
            R = Reps
          </Text>
          <Text style={[styles.legendLabel, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
            W = Weight (lbs)
          </Text>
        </View>
      </View>

      {/* Exercise List */}
      <FlatList
        data={exercises}
        keyExtractor={(ex) => String(ex.id)}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item: exercise, index }) => {
          const selectedIdx = weeks.indexOf(selectedWeek);
          const prevWeek = selectedIdx > 0 ? weeks[selectedIdx - 1] : null;
          return (
            <ExerciseRow
              exercise={exercise}
              index={index}
              workoutTitle={workoutTitle}
              week={selectedWeek}
              prevWeek={prevWeek ?? undefined}
              isCurrentWeek={selectedWeek === currentWeek}
              theme={theme}
              isDark={isDark}
              getEntry={getEntry}
              setEntry={setEntry}
            />
          );
        }}
        ItemSeparatorComponent={() => (
          <View style={[styles.separator, { backgroundColor: theme.border }]} />
        )}
      />
    </KeyboardAvoidingView>
  );
}

interface ExerciseRowProps {
  exercise: Exercise;
  index: number;
  workoutTitle: string;
  week: number;
  prevWeek?: number;
  isCurrentWeek: boolean;
  theme: typeof Colors.light;
  isDark: boolean;
  getEntry: ReturnType<typeof useWorkoutLog>["getEntry"];
  setEntry: ReturnType<typeof useWorkoutLog>["setEntry"];
}

function ExerciseRow({
  exercise,
  index,
  workoutTitle,
  week,
  prevWeek,
  isCurrentWeek,
  theme,
  isDark,
  getEntry,
  setEntry,
}: ExerciseRowProps) {
  const round1 = getEntry(workoutTitle, week, exercise.id, 1);
  const round2 = getEntry(workoutTitle, week, exercise.id, 2);
  const prev1 = prevWeek != null ? getEntry(workoutTitle, prevWeek, exercise.id, 1) : null;
  const prev2 = prevWeek != null ? getEntry(workoutTitle, prevWeek, exercise.id, 2) : null;

  return (
    <View style={[styles.exerciseRow, { backgroundColor: theme.backgroundSecondary }]}>
      {/* Exercise Name */}
      <View style={styles.exerciseHeader}>
        <View style={[styles.exNumBadge, { backgroundColor: theme.backgroundTertiary }]}>
          <Text style={[styles.exNum, { color: theme.textSecondary, fontFamily: "Inter_700Bold" }]}>
            {String(index + 1).padStart(2, "0")}
          </Text>
        </View>
        <Text style={[styles.exName, { color: theme.text, fontFamily: "Inter_600SemiBold" }]}>
          {exercise.name}
        </Text>
        {exercise.hasWeight && (
          <View style={[styles.weightBadge, { backgroundColor: theme.tint + "20" }]}>
            <Feather name="package" size={10} color={theme.tint} />
          </View>
        )}
      </View>

      {/* Rounds */}
      <View style={styles.rounds}>
        <RoundInputRow
          label={exercise.rounds > 1 ? "Round 1" : "Reps"}
          reps={round1.reps}
          weight={round1.weight}
          hasWeight={exercise.hasWeight}
          editable={isCurrentWeek}
          prevWeek={prevWeek}
          prevReps={prev1?.reps ?? ""}
          prevWeight={prev1?.weight ?? ""}
          theme={theme}
          isDark={isDark}
          onRepsChange={(v) => setEntry(workoutTitle, week, exercise.id, 1, "reps", v)}
          onWeightChange={(v) => setEntry(workoutTitle, week, exercise.id, 1, "weight", v)}
        />
        {exercise.rounds > 1 && (
          <RoundInputRow
            label="Round 2"
            reps={round2.reps}
            weight={round2.weight}
            hasWeight={exercise.hasWeight}
            editable={isCurrentWeek}
            prevWeek={prevWeek}
            prevReps={prev2?.reps ?? ""}
            prevWeight={prev2?.weight ?? ""}
            theme={theme}
            isDark={isDark}
            onRepsChange={(v) => setEntry(workoutTitle, week, exercise.id, 2, "reps", v)}
            onWeightChange={(v) => setEntry(workoutTitle, week, exercise.id, 2, "weight", v)}
          />
        )}
      </View>
    </View>
  );
}

interface RoundInputRowProps {
  label: string;
  reps: string;
  weight: string;
  hasWeight: boolean;
  editable: boolean;
  prevWeek?: number;
  prevReps?: string;
  prevWeight?: string;
  theme: typeof Colors.light;
  isDark: boolean;
  onRepsChange: (v: string) => void;
  onWeightChange: (v: string) => void;
}

function RoundInputRow({
  label,
  reps,
  weight,
  hasWeight,
  editable,
  prevWeek,
  prevReps,
  prevWeight,
  theme,
  isDark,
  onRepsChange,
  onWeightChange,
}: RoundInputRowProps) {
  const isEmpty = reps === "" && weight === "";
  const inputBg = editable
    ? isDark ? "#2A2A2A" : "#F3F4F6"
    : isDark ? "#1F1F1F" : "#F9FAFB";
  const inputBorder = editable ? theme.border : "transparent";
  const hasPrevReps = prevWeek != null && prevReps != null && prevReps !== "";
  const hasPrevWeight = prevWeek != null && prevWeight != null && prevWeight !== "";

  return (
    <View style={styles.roundRow}>
      <Text
        style={[
          styles.roundLabel,
          {
            color: theme.textSecondary,
            fontFamily: "Inter_500Medium",
          },
        ]}
      >
        {label}
      </Text>

      <View style={styles.inputGroup}>
        {/* Reps: prev reference + current input */}
        <View style={styles.inputWithPrev}>
          {hasPrevReps && (
            <View style={[styles.prevValueChip, { backgroundColor: isDark ? "#1A1A1A" : "#EBEBEB" }]}>
              <Text style={[styles.prevValueLabel, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
                W{prevWeek}
              </Text>
              <Text style={[styles.prevValueNum, { color: theme.textSecondary, fontFamily: "Inter_600SemiBold" }]}>
                {prevReps}
              </Text>
            </View>
          )}
          <View style={styles.inputWithLabel}>
            <Text style={[styles.fieldLabel, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
              R
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: inputBg,
                  borderColor: inputBorder,
                  color: theme.text,
                  fontFamily: "Inter_600SemiBold",
                },
              ]}
              value={reps}
              onChangeText={onRepsChange}
              placeholder={editable ? "—" : isEmpty ? "—" : ""}
              placeholderTextColor={theme.textSecondary}
              keyboardType="number-pad"
              maxLength={3}
              editable={editable}
              selectTextOnFocus
            />
          </View>
        </View>

        {/* Weight: prev reference + current input */}
        {hasWeight && (
          <View style={styles.inputWithPrev}>
            {hasPrevWeight && (
              <View style={[styles.prevValueChip, { backgroundColor: isDark ? "#1A1A1A" : "#EBEBEB" }]}>
                <Text style={[styles.prevValueLabel, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
                  W{prevWeek}
                </Text>
                <Text style={[styles.prevValueNum, { color: theme.textSecondary, fontFamily: "Inter_600SemiBold" }]}>
                  {prevWeight}
                </Text>
              </View>
            )}
            <View style={styles.inputWithLabel}>
              <Text style={[styles.fieldLabel, { color: theme.textSecondary, fontFamily: "Inter_400Regular" }]}>
                W
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: inputBg,
                    borderColor: inputBorder,
                    color: theme.text,
                    fontFamily: "Inter_600SemiBold",
                  },
                ]}
                value={weight}
                onChangeText={onWeightChange}
                placeholder={editable ? "—" : isEmpty ? "—" : ""}
                placeholderTextColor={theme.textSecondary}
                keyboardType="decimal-pad"
                maxLength={5}
                editable={editable}
                selectTextOnFocus
              />
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    padding: 32,
  },
  emptyText: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
  closeBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  closeBtnText: {
    color: "#fff",
    fontSize: 15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  sheetTitle: {
    fontSize: 20,
    marginBottom: 2,
  },
  sheetSub: {
    fontSize: 13,
  },
  closeIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  weekTabs: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
  },
  weekTab: {
    borderWidth: 1.5,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  weekTabInner: {
    gap: 2,
  },
  weekTabRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  weekTabText: {
    fontSize: 13,
  },
  prevWeeksText: {
    fontSize: 10,
    letterSpacing: 0.2,
  },
  dataDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  todayDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  legend: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  legendText: {
    fontSize: 12,
  },
  legendLabels: {
    flexDirection: "row",
    gap: 12,
  },
  legendLabel: {
    fontSize: 11,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  separator: {
    height: 1,
    marginHorizontal: 4,
  },
  exerciseRow: {
    borderRadius: 14,
    padding: 14,
    marginVertical: 4,
  },
  exerciseHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  exNumBadge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  exNum: {
    fontSize: 12,
  },
  exName: {
    fontSize: 14,
    flex: 1,
    lineHeight: 19,
  },
  weightBadge: {
    width: 22,
    height: 22,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  rounds: {
    gap: 8,
  },
  roundRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  roundLabel: {
    fontSize: 12,
    width: 52,
  },
  inputGroup: {
    flexDirection: "row",
    gap: 10,
    flex: 1,
    flexWrap: "wrap",
  },
  inputWithPrev: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  prevValueChip: {
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 4,
    alignItems: "center",
    minWidth: 36,
  },
  prevValueLabel: {
    fontSize: 9,
    lineHeight: 11,
  },
  prevValueNum: {
    fontSize: 13,
    lineHeight: 16,
  },
  inputWithLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13,
    width: 14,
  },
  input: {
    width: 52,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    textAlign: "center",
    fontSize: 15,
    paddingVertical: 0,
  },
});
