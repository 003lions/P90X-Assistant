export interface WorkoutEntry {
  day: number;
  week: number;
  weekDay: number;
  phase: string;
  title: string;
  description: string;
  duration: number;
  category: string;
  isRestDay: boolean;
}

const WORKOUTS_BY_WEEK: Record<number, string[]> = {
  // Phase 1: Weeks 1-3
  1: [
    "Chest & Back",
    "Plyometrics",
    "Shoulders & Arms",
    "Yoga X",
    "Legs & Back",
    "Kenpo X",
    "Rest or X Stretch",
  ],
  2: [
    "Chest & Back",
    "Plyometrics",
    "Shoulders & Arms",
    "Yoga X",
    "Legs & Back",
    "Kenpo X",
    "Rest or X Stretch",
  ],
  3: [
    "Chest & Back",
    "Plyometrics",
    "Shoulders & Arms",
    "Yoga X",
    "Legs & Back",
    "Kenpo X",
    "Rest or X Stretch",
  ],
  // Recovery Week 4
  4: [
    "Yoga X",
    "Core Synergistics",
    "Kenpo X",
    "X Stretch",
    "Core Synergistics",
    "Yoga X",
    "Rest or X Stretch",
  ],
  // Phase 2: Weeks 5-7
  5: [
    "Chest, Shoulders & Triceps",
    "Plyometrics",
    "Back & Biceps",
    "Yoga X",
    "Legs & Back",
    "Kenpo X",
    "Rest or X Stretch",
  ],
  6: [
    "Chest, Shoulders & Triceps",
    "Plyometrics",
    "Back & Biceps",
    "Yoga X",
    "Legs & Back",
    "Kenpo X",
    "Rest or X Stretch",
  ],
  7: [
    "Chest, Shoulders & Triceps",
    "Plyometrics",
    "Back & Biceps",
    "Yoga X",
    "Legs & Back",
    "Kenpo X",
    "Rest or X Stretch",
  ],
  // Recovery Week 8
  8: [
    "Yoga X",
    "Core Synergistics",
    "Kenpo X",
    "X Stretch",
    "Core Synergistics",
    "Yoga X",
    "Rest or X Stretch",
  ],
  // Phase 3: Weeks 9-11
  9: [
    "Chest & Back",
    "Plyometrics",
    "Shoulders & Arms",
    "Yoga X",
    "Legs & Back",
    "Kenpo X",
    "Rest or X Stretch",
  ],
  10: [
    "Chest, Shoulders & Triceps",
    "Plyometrics",
    "Back & Biceps",
    "Yoga X",
    "Legs & Back",
    "Kenpo X",
    "Rest or X Stretch",
  ],
  11: [
    "Chest & Back",
    "Plyometrics",
    "Shoulders & Arms",
    "Yoga X",
    "Legs & Back",
    "Kenpo X",
    "Rest or X Stretch",
  ],
  // Recovery Week 12
  12: [
    "Yoga X",
    "Core Synergistics",
    "Kenpo X",
    "X Stretch",
    "Core Synergistics",
    "Yoga X",
    "Rest or X Stretch",
  ],
  // Final Week 13
  13: [
    "Chest & Back",
    "Plyometrics",
    "Shoulders & Arms",
    "Yoga X",
    "Legs & Back",
    "Kenpo X",
    "Rest or X Stretch",
  ],
};

const WORKOUT_INFO: Record<
  string,
  { description: string; duration: number; category: string; isRestDay: boolean }
> = {
  "Chest & Back": {
    description:
      "Classic push and pull exercises. Push-ups and pull-ups in every variation to build a powerful chest and back.",
    duration: 52,
    category: "Strength",
    isRestDay: false,
  },
  "Plyometrics": {
    description:
      "The mother of all P90X workouts. 50+ explosive jumping exercises to shred fat and build lean muscle.",
    duration: 58,
    category: "Cardio",
    isRestDay: false,
  },
  "Shoulders & Arms": {
    description:
      "Alternating sets of pressing, curling, and fly movements to carve out impressive shoulders, biceps, and triceps.",
    duration: 59,
    category: "Strength",
    isRestDay: false,
  },
  "Yoga X": {
    description:
      "90 minutes of yoga to improve flexibility, balance, and strength. Moves from power yoga flows to balance postures.",
    duration: 90,
    category: "Yoga",
    isRestDay: false,
  },
  "Legs & Back": {
    description:
      "Lunges, squats, and pull-ups to build powerful legs and a strong back. One of the most intense P90X workouts.",
    duration: 58,
    category: "Strength",
    isRestDay: false,
  },
  "Kenpo X": {
    description:
      "High-intensity cardio combining martial arts moves — punches, kicks, and combinations — for a full-body burn.",
    duration: 59,
    category: "Kenpo",
    isRestDay: false,
  },
  "Rest or X Stretch": {
    description:
      "Active recovery day. Rest completely or do the X Stretch routine to improve flexibility and speed recovery.",
    duration: 57,
    category: "Rest",
    isRestDay: true,
  },
  "Core Synergistics": {
    description:
      "Full-body workout that builds and supports the core while training multiple muscle groups simultaneously.",
    duration: 57,
    category: "Strength",
    isRestDay: false,
  },
  "X Stretch": {
    description:
      "Deep stretching routine designed to improve flexibility, reduce soreness, and enhance overall performance.",
    duration: 57,
    category: "Stretch",
    isRestDay: false,
  },
  "Chest, Shoulders & Triceps": {
    description:
      "Intense pushing workout targeting the chest, shoulders, and triceps with over 20 different exercises.",
    duration: 55,
    category: "Strength",
    isRestDay: false,
  },
  "Back & Biceps": {
    description:
      "Six variations of pull-up exercises combined with bicep curls to build a powerful upper body.",
    duration: 51,
    category: "Strength",
    isRestDay: false,
  },
};

function getPhase(week: number): string {
  if (week <= 3) return "Phase 1";
  if (week === 4) return "Recovery Week";
  if (week <= 7) return "Phase 2";
  if (week === 8) return "Recovery Week";
  if (week <= 11) return "Phase 3";
  if (week === 12) return "Recovery Week";
  return "Phase 3";
}

export function buildFullSchedule(): WorkoutEntry[] {
  const schedule: WorkoutEntry[] = [];
  let day = 1;

  for (let week = 1; week <= 13; week++) {
    const weekWorkouts = WORKOUTS_BY_WEEK[week];
    for (let weekDay = 1; weekDay <= 7; weekDay++) {
      const title = weekWorkouts[weekDay - 1];
      const info = WORKOUT_INFO[title] ?? {
        description: "Workout",
        duration: 60,
        category: "Strength",
        isRestDay: false,
      };

      schedule.push({
        day,
        week,
        weekDay,
        phase: getPhase(week),
        title,
        ...info,
      });

      day++;
      if (day > 90) break;
    }
    if (day > 90) break;
  }

  return schedule;
}

export function getWorkoutForDay(dayNumber: number): WorkoutEntry | null {
  if (dayNumber < 1 || dayNumber > 90) return null;
  const schedule = buildFullSchedule();
  return schedule[dayNumber - 1] ?? null;
}
