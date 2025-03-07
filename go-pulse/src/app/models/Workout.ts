import pool from '../db/database';

export interface WorkoutPlan {
  id: number;
  name: string;
  imagePath: string;
}

export interface ExerciseData {
  name: string;
  description: string;
  imagePath: string;
  videoId?: string;
  type: 'Timed' | 'Sets';
  mins?: number;
  sets?: number;
  reps?: number;
}

export type WorkoutState = 'start' | 'paused' | 'running' | 'end';

export async function getAllWorkoutPlans(): Promise<WorkoutPlan[]> {
  const { rows } = await pool.query(
    `SELECT id, name, image_path AS "imagePath" FROM workout_plans`
  );

  return rows;
}

export async function getWorkoutPlan(planId: number): Promise<ExerciseData[]> {
  if (planId < 0) return [];

  const { rows } = await pool.query(
    `SELECT
    w.position,
    e.name,
    e.description,
    e.video_id AS "videoId",
    e.image_path AS "imagePath",
    w.workout_type AS "type",
    w.mins,
    w.sets,
    w.reps
  FROM workout AS w JOIN exercises AS e ON w.exercise = e.name
  WHERE plan = $1
  ORDER BY w.position ASC`,
    [planId]
  );

  return rows;
}
