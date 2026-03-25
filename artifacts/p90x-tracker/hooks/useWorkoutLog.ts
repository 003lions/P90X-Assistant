import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

/** Key: `${workoutTitle}:w${week}:ex${exerciseId}:r${round}:reps` or `:weight` */
const STORAGE_KEY = "p90x_workout_logs_v1";

export type LogEntry = {
  reps: string;
  weight: string;
};

export type WorkoutLogMap = Record<string, LogEntry>;

function makeKey(workoutTitle: string, week: number, exerciseId: number, round: number) {
  return `${workoutTitle}:w${week}:ex${exerciseId}:r${round}`;
}

export function useWorkoutLog() {
  const [logs, setLogs] = useState<WorkoutLogMap>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        try {
          setLogs(JSON.parse(raw) as WorkoutLogMap);
        } catch {
          // ignore
        }
      }
      setLoaded(true);
    });
  }, []);

  const persist = useCallback((updated: WorkoutLogMap) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, []);

  const getEntry = useCallback(
    (workoutTitle: string, week: number, exerciseId: number, round: number): LogEntry => {
      const k = makeKey(workoutTitle, week, exerciseId, round);
      return logs[k] ?? { reps: "", weight: "" };
    },
    [logs]
  );

  const setEntry = useCallback(
    (
      workoutTitle: string,
      week: number,
      exerciseId: number,
      round: number,
      field: "reps" | "weight",
      value: string
    ) => {
      const k = makeKey(workoutTitle, week, exerciseId, round);
      setLogs((prev) => {
        const current = prev[k] ?? { reps: "", weight: "" };
        const updated = { ...prev, [k]: { ...current, [field]: value } };
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const hasAnyDataForWeek = useCallback(
    (workoutTitle: string, week: number) => {
      return Object.keys(logs).some(
        (k) => k.startsWith(`${workoutTitle}:w${week}:`) && 
               (logs[k]?.reps !== "" || logs[k]?.weight !== "")
      );
    },
    [logs]
  );

  return { logs, loaded, getEntry, setEntry, hasAnyDataForWeek };
}
