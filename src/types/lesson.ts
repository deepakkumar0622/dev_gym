export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Exercise {
  id: string;
  question: string;
  code?: string;
  options: string[];
  correctAnswer: string;
  hints: [string, string, string]; // conceptual, steps, detailed
  explanation: string;
  difficulty: Difficulty;
}

export interface Lesson {
  id: string;
  day: number;
  title: string;
  description: string;
  durationMinutes: number;
  objectives: string[];
  concept: string;
  analogy?: string;
  rules: string[];
  example: string;
  trace: string[];
  mistakes: string[];
  recap: string;
  exercises: Exercise[];
}

export interface RoadmapDay { day: number; title: string; phase: string; available: boolean }
export interface Session { id: string; label: string; minutes: number; isBreak: boolean }
