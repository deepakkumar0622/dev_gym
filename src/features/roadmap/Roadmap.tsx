import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import { roadmap, phases } from "../../data/roadmap";
import { useProgress } from "../../hooks/useProgress";
import { currentDay } from "../../data/lessons";

export default function Roadmap() {
  const { progress } = useProgress();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">25-day roadmap</h1>
      {phases.map((phase, i) => (
        <section key={phase}>
          <h2 className="mb-2 font-medium text-accent">Phase {i + 1}: {phase}</h2>
          <ul className="space-y-2">
            {roadmap.filter((d) => d.phase === phase).map((d) => {
              const inner = (
                <>
                  <span className="w-14 shrink-0 text-sm text-mute">Day {d.day}</span>
                  <span className="flex-1">{d.title}</span>
                  {d.available ? <span className="text-xs text-good">{currentDay(progress.completedLessons) === d.day ? "Current" : "Open"}</span> : <Lock size={16} className="text-mute" aria-label="Coming soon" />}
                </>
              );
              return (
                <li key={d.day}>
                  {d.available
                    ? <Link to={`/learn?day=${d.day}`} className="card flex items-center gap-2">{inner}</Link>
                    : <div className="card flex items-center gap-2 opacity-60">{inner}</div>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
