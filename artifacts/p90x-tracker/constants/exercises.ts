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
      { id: 1, name: "Standard Push-Ups", rounds: 2, hasWeight: false },
      { id: 2, name: "Wide Front Pull-Ups", rounds: 2, hasWeight: false },
      { id: 3, name: "Military Push-Ups", rounds: 2, hasWeight: false },
      { id: 4, name: "Reverse Grip Chin-Ups", rounds: 2, hasWeight: false },
      { id: 5, name: "Wide Fly Push-Ups", rounds: 2, hasWeight: false },
      { id: 6, name: "Closed Grip Overhand Pull-Ups", rounds: 2, hasWeight: false },
      { id: 7, name: "Decline Push-Ups", rounds: 2, hasWeight: false },
      { id: 8, name: "Heavy Pants", rounds: 2, hasWeight: true },
      { id: 9, name: "Diamond Push-Ups", rounds: 2, hasWeight: false },
      { id: 10, name: "Lawnmowers", rounds: 2, hasWeight: true },
      { id: 11, name: "Dive-Bomber Push-Ups", rounds: 2, hasWeight: false },
      { id: 12, name: "Back Flys", rounds: 2, hasWeight: true },
    ],
  },
  {
    workoutTitle: "Chest, Shoulders & Triceps",
    weeks: [5, 6, 7, 10],
    exercises: [
      { id: 1, name: "Slow-Motion 3-in-1 Push-Ups", rounds: 2, hasWeight: false },
      { id: 2, name: "In & Out Shoulder Flys", rounds: 2, hasWeight: true },
      { id: 3, name: "Chair Dips", rounds: 2, hasWeight: false },
      { id: 4, name: "Plange Push-Ups", rounds: 2, hasWeight: false },
      { id: 5, name: "Pike Presses", rounds: 2, hasWeight: false },
      { id: 6, name: "Side Tri-Rises", rounds: 2, hasWeight: false },
      { id: 7, name: "Floor Flys", rounds: 2, hasWeight: true },
      { id: 8, name: "Scarecrows", rounds: 2, hasWeight: true },
      { id: 9, name: "Overhead Tricep Extensions", rounds: 2, hasWeight: true },
      { id: 10, name: "Two-Twitch Speed Push-Ups", rounds: 2, hasWeight: false },
      { id: 11, name: "Y-Press", rounds: 2, hasWeight: true },
      { id: 12, name: "Lying Tricep Extensions", rounds: 2, hasWeight: true },
      { id: 13, name: "Side-to-Side Push-Ups", rounds: 2, hasWeight: false },
      { id: 14, name: "Pour Flys", rounds: 2, hasWeight: true },
    ],
  },
  {
    workoutTitle: "Shoulders & Arms",
    weeks: [1, 2, 3, 9, 11],
    exercises: [
      { id: 1, name: "Alternating Shoulder Press", rounds: 2, hasWeight: true },
      { id: 2, name: "In & Out Bicep Curls", rounds: 2, hasWeight: true },
      { id: 3, name: "Two-Arm Tricep Kickbacks", rounds: 2, hasWeight: true },
      { id: 4, name: "Deep Swimmer's Press", rounds: 2, hasWeight: true },
      { id: 5, name: "Full Supination Concentration Curls", rounds: 2, hasWeight: true },
      { id: 6, name: "Chair Dips", rounds: 2, hasWeight: false },
      { id: 7, name: "Upright Rows", rounds: 2, hasWeight: true },
      { id: 8, name: "Static Arm Curls", rounds: 2, hasWeight: true },
      { id: 9, name: "Flip-Grip Twist Tricep Kickbacks", rounds: 2, hasWeight: true },
      { id: 10, name: "Side Tri-Rises", rounds: 2, hasWeight: false },
      { id: 11, name: "Crouching Cohen Curls", rounds: 2, hasWeight: true },
      { id: 12, name: "Lying Down Tricep Extensions", rounds: 2, hasWeight: true },
    ],
  },
  {
    workoutTitle: "Back & Biceps",
    weeks: [5, 6, 7, 10],
    exercises: [
      { id: 1, name: "Wide Front Pull-Ups", rounds: 2, hasWeight: false },
      { id: 2, name: "Lawnmowers", rounds: 2, hasWeight: true },
      { id: 3, name: "21s", rounds: 2, hasWeight: true },
      { id: 4, name: "One-Arm Cross-Body Curls", rounds: 2, hasWeight: true },
      { id: 5, name: "Switch Grip Pull-Ups", rounds: 2, hasWeight: false },
      { id: 6, name: "Elbows-Out Lawnmowers", rounds: 2, hasWeight: true },
      { id: 7, name: "Standing Bicep Curls", rounds: 2, hasWeight: true },
      { id: 8, name: "One-Arm Concentration Curls", rounds: 2, hasWeight: true },
      { id: 9, name: "Corn Cob Pull-Ups", rounds: 2, hasWeight: false },
      { id: 10, name: "Reverse Grip Bent Over Rows", rounds: 2, hasWeight: true },
      { id: 11, name: "Open-Arm Curls", rounds: 2, hasWeight: true },
      { id: 12, name: "Static Arm Curls", rounds: 2, hasWeight: true },
      { id: 13, name: "Towel Pull-Ups", rounds: 2, hasWeight: false },
      { id: 14, name: "Congdon Locomotives", rounds: 2, hasWeight: true },
      { id: 15, name: "Crouching Cohen Curls", rounds: 2, hasWeight: true },
    ],
  },
  {
    workoutTitle: "Legs & Back",
    weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    exercises: [
      { id: 1, name: "Balance Lunges", rounds: 2, hasWeight: false },
      { id: 2, name: "Calf Raises", rounds: 2, hasWeight: false },
      { id: 3, name: "Reverse Grip Chin-Ups", rounds: 2, hasWeight: false },
      { id: 4, name: "Super Skaters", rounds: 2, hasWeight: false },
      { id: 5, name: "Wall Squats", rounds: 2, hasWeight: false },
      { id: 6, name: "Wide Front Pull-Ups", rounds: 2, hasWeight: false },
      { id: 7, name: "Step Back Lunges", rounds: 2, hasWeight: false },
      { id: 8, name: "Alternating Side Lunges", rounds: 2, hasWeight: false },
      { id: 9, name: "Closed Grip Overhand Pull-Ups", rounds: 2, hasWeight: false },
      { id: 10, name: "Single Leg Wall Squats", rounds: 2, hasWeight: false },
      { id: 11, name: "Deadlift Squats", rounds: 2, hasWeight: true },
      { id: 12, name: "Switch Grip Pull-Ups", rounds: 2, hasWeight: false },
      { id: 13, name: "Three-Way Lunges", rounds: 2, hasWeight: false },
      { id: 14, name: "Sneaky Lunges", rounds: 2, hasWeight: false },
      { id: 15, name: "Reverse Grip Chin-Ups", rounds: 2, hasWeight: false },
      { id: 16, name: "Chair Salutations", rounds: 2, hasWeight: false },
      { id: 17, name: "Toe Roll Iso Lunges", rounds: 2, hasWeight: false },
      { id: 18, name: "Wide Front Pull-Ups", rounds: 2, hasWeight: false },
    ],
  },
];

export function getWorkoutExercises(title: string): WorkoutExercises | null {
  return WORKOUT_EXERCISES.find((w) => w.workoutTitle === title) ?? null;
}

export function hasExerciseTracking(title: string): boolean {
  return WORKOUT_EXERCISES.some((w) => w.workoutTitle === title);
}
