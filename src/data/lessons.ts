import { Lesson } from "../types/lesson";
import { day1Lessons, day1Title } from "./day1Lessons";
import { day2Lessons, day2Title } from "./day2Lessons";
import { day3Lessons, day3Title } from "./day3Lessons";
import { day4Lessons, day4Title } from "./day4Lessons";

export interface DayContent { day: number; title: string; lessons: Lesson[] }

export const days: DayContent[] = [
  { day: 1, title: day1Title, lessons: day1Lessons },
  { day: 2, title: day2Title, lessons: day2Lessons },
  { day: 3, title: day3Title, lessons: day3Lessons },
  { day: 4, title: day4Title, lessons: day4Lessons }
];
export const allLessons = days.flatMap((d) => d.lessons);
export const getDay = (n: number) => days.find((d) => d.day === n);

/** First day whose lessons are not all complete (derived, so it can never go stale). */
export const currentDay = (completed: string[]) =>
  (days.find((d) => !d.lessons.every((l) => completed.includes(l.id))) ?? days[days.length - 1]).day;
