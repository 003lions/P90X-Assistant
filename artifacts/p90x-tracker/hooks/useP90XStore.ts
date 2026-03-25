import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "p90x_start_date";
const COMPLETED_DAYS_KEY = "p90x_completed_days";

export function useP90XStore() {
  const [startDate, setStartDateState] = useState<string | null>(null);
  const [completedDays, setCompletedDaysState] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [stored, completedRaw] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY),
          AsyncStorage.getItem(COMPLETED_DAYS_KEY),
        ]);
        if (stored) setStartDateState(stored);
        if (completedRaw) {
          const arr = JSON.parse(completedRaw) as number[];
          setCompletedDaysState(new Set(arr));
        }
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const setStartDate = useCallback(async (date: string) => {
    await AsyncStorage.setItem(STORAGE_KEY, date);
    setStartDateState(date);
  }, []);

  const resetProgram = useCallback(async () => {
    await Promise.all([
      AsyncStorage.removeItem(STORAGE_KEY),
      AsyncStorage.removeItem(COMPLETED_DAYS_KEY),
    ]);
    setStartDateState(null);
    setCompletedDaysState(new Set());
  }, []);

  const toggleDayComplete = useCallback(
    async (day: number) => {
      setCompletedDaysState((prev) => {
        const next = new Set(prev);
        if (next.has(day)) {
          next.delete(day);
        } else {
          next.add(day);
        }
        AsyncStorage.setItem(
          COMPLETED_DAYS_KEY,
          JSON.stringify(Array.from(next))
        );
        return next;
      });
    },
    []
  );

  const isDayCompleted = useCallback(
    (day: number) => completedDays.has(day),
    [completedDays]
  );

  return {
    startDate,
    setStartDate,
    resetProgram,
    loading,
    completedDays,
    toggleDayComplete,
    isDayCompleted,
  };
}
