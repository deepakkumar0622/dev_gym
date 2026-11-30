export interface UserProgress {
  completedLessons: string[];
  completedExercises: string[];
  attempts: number;
  correct: number;
  weakExercises: string[];
  doneSessions: Record<string, string[]>; // date -> session ids
  currentDay: number;
  streak: number;
  lastActiveDate: string | null;
}
