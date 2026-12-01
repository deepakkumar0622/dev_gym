import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { days, getDay, currentDay } from "../../data/lessons";
import { useProgress } from "../../hooks/useProgress";

export default function LessonList() {
  const { progress } = useProgress();
  const [params, setParams] = useSearchParams();
  const requested = Number(params.get("day"));
  const dayNo = getDay(requested) ? requested : currentDay(progress.completedLessons);
  const day = getDay(dayNo)!;

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto" role="tablist">
        {days.map((d) => (
          <button key={d.day} role="tab" aria-selected={d.day === dayNo} onClick={() => setParams({ day: String(d.day) })}
            className={`shrink-0 rounded-lg border px-4 py-2 ${d.day === dayNo ? "border-accent text-accent" : "border-edge text-mute"}`}>Day {d.day}</button>
        ))}
      </div>
      <header>
        <h1 className="text-2xl font-semibold">Day {day.day}: {day.title}</h1>
        <p className="text-mute">{day.lessons.length} guided lessons. Explanation first, then practice.</p>
      </header>
      <ul className="space-y-3">
        {day.lessons.map((l, i) => {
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
