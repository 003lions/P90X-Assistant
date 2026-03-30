export interface Exercise {
  id: number;
  name: string;
  rounds: number;
  hasWeight: boolean;
}

export interface WorkoutExercises {
  workoutTitle: string;
  /** Which program weeks this workout is performed in */
  weeks: number[];
  exercises: Exercise[];
}

const WORKOUT_EXERCISES: WorkoutExercises[] = [
  {
    workoutTitle: "Chest & Back",
    weeks: [1, 2, 3, 9, 11],
    exercises: [
      { id: 1,  name: "Standard Push-Ups",              rounds: 2, hasWeight: false },
      { id: 2,  name: "Wide Front Pull-Ups",             rounds: 2, hasWeight: false },
      { id: 3,  name: "Military Push-Ups",               rounds: 2, hasWeight: false },
      { id: 4,  name: "Reverse Grip Chin-Ups",           rounds: 2, hasWeight: false },
      { id: 5,  name: "Wide Fly Push-Ups",               rounds: 2, hasWeight: false },
      { id: 6,  name: "Closed Grip Overhand Pull-Ups",   rounds: 2, hasWeight: false },
      { id: 7,  name: "Decline Push-Ups",                rounds: 2, hasWeight: false },
      { id: 8,  name: "Heavy Pants",                     rounds: 2, hasWeight: true  },
      { id: 9,  name: "Diamond Push-Ups",                rounds: 2, hasWeight: false },
      { id: 10, name: "Lawnmowers",                      rounds: 2, hasWeight: true  },
      { id: 11, name: "Dive-Bomber Push-Ups",            rounds: 2, hasWeight: false },
      { id: 12, name: "Back Flys",                       rounds: 2, hasWeight: true  },
    ],
  },
  {
    workoutTitle: "Shoulders & Arms",
    weeks: [1, 2, 3, 9, 11],
    exercises: [
      { id: 1,  name: "Alt. Shoulder Press",          rounds: 2, hasWeight: true  },
      { id: 2,  name: "In & Out Bicep Curls",         rounds: 2, hasWeight: true  },
      { id: 3,  name: "Two-Arm Tri. Kickbacks",       rounds: 2, hasWeight: true  },
      { id: 4,  name: "Deep Swimmers Press",          rounds: 2, hasWeight: true  },
      { id: 5,  name: "Full Supination Curls",        rounds: 2, hasWeight: true  },
      { id: 6,  name: "Chair Dips",                   rounds: 2, hasWeight: false },
      { id: 7,  name: "Upright Rows",                 rounds: 2, hasWeight: true  },
      { id: 8,  name: "Static Arm Curls",             rounds: 2, hasWeight: true  },
      { id: 9,  name: "Flip-Grip Tri. Kickbacks",     rounds: 2, hasWeight: true  },
      { id: 10, name: "Seated Two-Angle Flys",        rounds: 2, hasWeight: true  },
      { id: 11, name: "Crouching Cohen Curls",        rounds: 2, hasWeight: true  },
      { id: 12, name: "Lying Tri. Extensions",        rounds: 2, hasWeight: true  },
    ],
  },
  {
    workoutTitle: "Legs & Back",
    weeks: [1, 2, 3, 5, 6, 7, 9, 11, 12],
    exercises: [
      { id: 1,  name: "Balanced Lunges",          rounds: 2, hasWeight: true  },
      { id: 2,  name: "Calf Raise Squats",        rounds: 2, hasWeight: true  },
      { id: 3,  name: "Reverse Grip Chin-Ups",    rounds: 2, hasWeight: false },
      { id: 4,  name: "Super Skaters",            rounds: 2, hasWeight: false },
      { id: 5,  name: "Wall Squats (time)",       rounds: 2, hasWeight: false },
      { id: 6,  name: "Wide Front Pull-Ups",      rounds: 2, hasWeight: false },
      { id: 7,  name: "Step Back Lunges",         rounds: 2, hasWeight: true  },
      { id: 8,  name: "Alt. Side Lunges",         rounds: 2, hasWeight: true  },
      { id: 9,  name: "Close Grip Pull-Ups",      rounds: 2, hasWeight: false },
      { id: 10, name: "Single Leg Wall Squat (time)", rounds: 2, hasWeight: false },
    ],
  },
  {
    workoutTitle: "Chest, Shoulders & Triceps",
    weeks: [5, 6, 7, 10, 12],
    exercises: [
      { id: 1,  name: "Slow-Mo 3-in-1 Push-Ups",   rounds: 1, hasWeight: false },
      { id: 2,  name: "In & Out Shoulder Flys",     rounds: 1, hasWeight: true  },
      { id: 3,  name: "Chair Dips",                 rounds: 1, hasWeight: false },
      { id: 4,  name: "Plange Push-Ups",            rounds: 1, hasWeight: false },
      { id: 5,  name: "Pike Press",                 rounds: 1, hasWeight: false },
      { id: 6,  name: "Side Tri-Rise",              rounds: 1, hasWeight: false },
      { id: 7,  name: "Floor Flys",                 rounds: 1, hasWeight: true  },
      { id: 8,  name: "Scarecrows",                 rounds: 1, hasWeight: true  },
      { id: 9,  name: "Overhead Tri. Ext.",         rounds: 1, hasWeight: true  },
      { id: 10, name: "Two-Twitch Speed Push-Ups",  rounds: 1, hasWeight: false },
    ],
  },
  {
    workoutTitle: "Back & Biceps",
    weeks: [5, 6, 7, 10, 12],
    exercises: [
      { id: 1,  name: "Wide Front Pull-Ups",       rounds: 1, hasWeight: false },
      { id: 2,  name: "Lawnmowers",               rounds: 1, hasWeight: true  },
      { id: 3,  name: "Twenty-Ones",              rounds: 1, hasWeight: true  },
      { id: 4,  name: "One-Arm Cross Curls",      rounds: 1, hasWeight: true  },
      { id: 5,  name: "Switch Grip Pull-Ups",     rounds: 1, hasWeight: false },
      { id: 6,  name: "Elbows-Out Lawnmowers",    rounds: 1, hasWeight: true  },
      { id: 7,  name: "Standing Bicep Curls",     rounds: 1, hasWeight: true  },
      { id: 8,  name: "One-Arm Conc. Curls",      rounds: 1, hasWeight: true  },
      { id: 9,  name: "Corn Cob Pull-Ups",        rounds: 1, hasWeight: false },
      { id: 10, name: "Reverse Grip Rows",        rounds: 1, hasWeight: true  },
    ],
  },
];

export function getWorkoutExercises(title: string): WorkoutExercises | null {
  return WORKOUT_EXERCISES.find((w) => w.workoutTitle === title) ?? null;
}

export function hasExerciseTracking(title: string): boolean {
  return WORKOUT_EXERCISES.some((w) => w.workoutTitle === title);
}
