import { Session } from "../types/lesson";

export const sessions: Session[] = [
  { id: "s1", label: "Learn concepts", minutes: 60, isBreak: false },
  { id: "b1", label: "Break", minutes: 10, isBreak: true },
  { id: "s2", label: "Trace code and understand execution", minutes: 60, isBreak: false },
  { id: "b2", label: "Break", minutes: 10, isBreak: true },
  { id: "s3", label: "Guided coding practice", minutes: 60, isBreak: false },
  { id: "b3", label: "Break", minutes: 10, isBreak: true },
  { id: "s4", label: "Revision and explain what you learned", minutes: 30, isBreak: false }
];
