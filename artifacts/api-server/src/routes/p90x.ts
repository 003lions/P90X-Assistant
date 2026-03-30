import { Router, type IRouter } from "express";
import { buildFullSchedule, getWorkoutForDay } from "../lib/p90x-schedule.js";

const router: IRouter = Router();

router.get("/today", (req, res) => {
  const { startDate } = req.query;

  if (!startDate || typeof startDate !== "string") {
    res.status(400).json({ error: "startDate query parameter is required (YYYY-MM-DD)" });
    return;
  }

  const start = new Date(startDate + "T00:00:00");
  if (isNaN(start.getTime())) {
    res.status(400).json({ error: "Invalid startDate format. Use YYYY-MM-DD." });
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  start.setHours(0, 0, 0, 0);

  const diffMs = today.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const dayNumber = diffDays + 1;

  if (dayNumber < 1) {
    res.status(400).json({ error: "Start date is in the future. Please enter a valid past date." });
    return;
  }

  if (dayNumber > 90) {
    const lastWorkout = getWorkoutForDay(90);
    res.json({
      ...lastWorkout,
      day: dayNumber,
      programComplete: true,
      completed: true,
    });
    return;
  }

  const workout = getWorkoutForDay(dayNumber);
  if (!workout) {
    res.status(400).json({ error: "Could not determine workout for today." });
    return;
  }

  res.json({
    ...workout,
    programComplete: false,
    completed: false,
  });
});

router.get("/schedule", (_req, res) => {
  const schedule = buildFullSchedule();
  res.json({ schedule });
});

export default router;
