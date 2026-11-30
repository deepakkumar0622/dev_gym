import { useProgress } from "../../hooks/useProgress";
import { day1Lessons } from "../../data/day1Lessons";
import { Stat } from "../../components/layout/Bits";
import { Link } from "react-router-dom";

export default function ProgressPage() {
  const { progress, todayMinutes, reset } = useProgress();
  const acc = progress.attempts ? Math.round((progress.correct / progress.attempts) * 100) : 0;
  const weak = day1Lessons.filter((l) => l.exercises.some((e) => progress.weakExercises.includes(e.id)));

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">Progress</h1>
      <div className="grid grid-cols-2 gap-3">
        <Stat label="Lessons completed" value={`${progress.completedLessons.length}/${day1Lessons.length}`} />
        <Stat label="Exercises solved" value={progress.completedExercises.length} />
        <Stat label="Accuracy" value={`${acc}%`} />
        <Stat label="Learning today" value={`${todayMinutes} min`} />
        <Stat label="Current streak" value={`${progress.streak} days`} />
      </div>
      <section className="card">
        <h2 className="mb-2 font-medium">Revise next</h2>
        {weak.length === 0
          ? <p className="text-mute">No weak topics yet. Topics where you answer wrongly will show up here.</p>
          : <ul className="space-y-1">{weak.map((l) => <li key={l.id}><Link className="text-accent" to={`/learn/${l.id}`}>{l.title}</Link></li>)}</ul>}
      </section>
      <button className="btn-ghost w-full" onClick={() => confirm("Erase all progress on this device?") && reset()}>Reset progress</button>
    </div>
  );
}
