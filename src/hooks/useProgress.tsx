import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { UserProgress } from "../types/progress";
import { storage } from "../services/storageService";
import { sessions } from "../data/schedule";

const initial: UserProgress = {
  completedLessons: [], completedExercises: [], attempts: 0, correct: 0, weakExercises: [],
  doneSessions: {}, currentDay: 1, streak: 0, lastActiveDate: null
};

export const today = () => new Date().toISOString().slice(0, 10);
const daysBetween = (a: string, b: string) => Math.round((+new Date(b) - +new Date(a)) / 86400000);

interface Ctx {
  progress: UserProgress;
  recordAnswer: (exerciseId: string, ok: boolean) => void;
  completeLesson: (lessonId: string) => void;
  toggleSession: (sessionId: string) => void;
  todayMinutes: number;
  reset: () => void;
}
const ProgressContext = createContext<Ctx>(null!);

function touch(p: UserProgress): UserProgress {
  const t = today();
  if (p.lastActiveDate === t) return p;
  const streak = p.lastActiveDate && daysBetween(p.lastActiveDate, t) === 1 ? p.streak + 1 : 1;
  return { ...p, streak, lastActiveDate: t };
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(() => storage.load(initial));
  useEffect(() => storage.save(progress), [progress]);

  const recordAnswer = (id: string, ok: boolean) =>
    setProgress((p) => {
      const q = touch(p);
      return {
        ...q, attempts: q.attempts + 1, correct: q.correct + (ok ? 1 : 0),
        completedExercises: ok && !q.completedExercises.includes(id) ? [...q.completedExercises, id] : q.completedExercises,
        weakExercises: ok ? q.weakExercises.filter((e) => e !== id) : q.weakExercises.includes(id) ? q.weakExercises : [...q.weakExercises, id]
      };
    });

  const completeLesson = (id: string) =>
    setProgress((p) => (p.completedLessons.includes(id) ? p : { ...touch(p), completedLessons: [...p.completedLessons, id] }));

  const toggleSession = (id: string) =>
    setProgress((p) => {
      const t = today();
      const done = p.doneSessions[t] ?? [];
      const next = done.includes(id) ? done.filter((s) => s !== id) : [...done, id];
      return { ...touch(p), doneSessions: { ...p.doneSessions, [t]: next } };
    });

  const todayMinutes = (progress.doneSessions[today()] ?? []).reduce(
    (sum, id) => sum + (sessions.find((s) => s.id === id && !s.isBreak)?.minutes ?? 0), 0);

  return (
    <ProgressContext.Provider value={{ progress, recordAnswer, completeLesson, toggleSession, todayMinutes, reset: () => setProgress(initial) }}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);
