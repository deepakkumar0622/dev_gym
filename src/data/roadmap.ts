import { RoadmapDay } from "../types/lesson";
import { getDay } from "./lessons";

export const phases = ["Programming Foundations", "Problem-Solving Fundamentals", "JavaScript", "React", "Backend Development", "DSA", "Interview Preparation"];
const rows: [number, number, string][] = [
  [0, 1, "Programming logic, variables, conditions, loops"], [0, 2, "Operators, functions, parameters, return values"],
  [0, 3, "Arrays and basic array operations"], [0, 4, "Strings, objects, and basic problem decomposition"],
  [1, 5, "Array problem-solving patterns"], [1, 6, "String manipulation"], [1, 7, "Objects and hash maps"],
  [1, 8, "Breaking complex problems into smaller steps"], [2, 9, "Scope, hoisting, closures"],
  [2, 10, "Promises, async/await"], [2, 11, "Event loop and asynchronous JavaScript"],
  [3, 12, "Components, props, state"], [3, 13, "Hooks, rendering, effects"], [3, 14, "API integration and state management"],
  [4, 15, "Java fundamentals and OOP"], [4, 16, "Spring Boot and REST APIs"], [4, 17, "SQL, JWT, authentication, authorization"],
  [5, 18, "Searching and sorting"], [5, 19, "Hash maps and frequency counting"], [5, 20, "Two pointers and sliding window"],
  [5, 21, "Basic interview coding problems"], [6, 22, "JavaScript and React interview questions"],
  [6, 23, "Backend, Java, and SQL interviews"], [6, 24, "Project explanation and technical mock interview"],
  [6, 25, "HR interview and complete mock interview"]
];
export const roadmap: RoadmapDay[] = rows.map(([p, day, title]) => ({ day, title, phase: phases[p], available: !!getDay(day) }));
