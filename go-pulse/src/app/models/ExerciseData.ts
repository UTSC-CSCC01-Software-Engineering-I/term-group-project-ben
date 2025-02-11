export default interface ExerciseData {
  exerciseName: string;
  exerciseDescription: string;
  exerciseImagePath: string;
  exerciseType: 'Timed' | 'Sets';
  minsPerformed?: number;
  sets?: number;
  reps?: number;
}
