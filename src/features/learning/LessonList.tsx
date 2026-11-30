import { Link } from "react-router-dom";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { day1Lessons, day1Title } from "../../data/day1Lessons";
import { useProgress } from "../../hooks/useProgress";

export default function LessonList() {
  const { progress } = useProgress();
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold">Day 1: {day1Title}</h1>
        <p className="text-mute">Five guided lessons. Explanation first, then practice.</p>
      </header>
      <ul className="space-y-3">
        {day1Lessons.map((l, i) => {
          const done = progress.completedLessons.includes(l.id);
          return (
            <li key={l.id}>
              <Link to={`/learn/${l.id}`} className="card flex items-center gap-3">
                <div className="flex-1">
                  <div className="font-medium">Lesson {i + 1}: {l.title}</div>
                  <div className="text-sm text-mute">{l.description}</div>
                  <div className="mt-1 text-xs text-mute">{l.durationMinutes} min, {l.exercises.length} exercise{l.exercises.length > 1 ? "s" : ""}</div>
                </div>
                {done ? <CheckCircle2 className="text-good" /> : <ChevronRight className="text-mute" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
