import { Link } from "react-router-dom";
import { Check, Circle } from "lucide-react";
import { useProgress } from "../../hooks/useProgress";
import { day1Lessons, day1Title } from "../../data/day1Lessons";
import { sessions } from "../../data/schedule";
import { roadmap } from "../../data/roadmap";
import { Bar, Stat } from "../../components/layout/Bits";
import { today } from "../../hooks/useProgress";

export default function Dashboard() {
  const { progress, todayMinutes, toggleSession } = useProgress();
  const done = day1Lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
  const pct = (done / day1Lessons.length) * 100;
  const next = day1Lessons.find((l) => !progress.completedLessons.includes(l.id)) ?? day1Lessons[0];
  const doneToday = progress.doneSessions[today()] ?? [];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-semibold">{greeting}. Ready to train?</h1>
        <p className="mt-1 text-mute">Day {progress.currentDay} of 25: {day1Title}</p>
      </header>

      <section className="card space-y-3">
        <div className="flex justify-between text-sm"><span>Day 1 progress</span><span>{Math.round(pct)}%</span></div>
        <Bar value={pct} />
        <Link to={`/learn/${next.id}`} className="btn w-full">{done === 0 ? "Start Day 1" : done === day1Lessons.length ? "Review Day 1" : "Continue Day 1"}</Link>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <Stat label="Lessons completed" value={`${done}/${day1Lessons.length}`} />
        <Stat label="Day streak" value={progress.streak} />
        <Stat label="Learning today" value={`${todayMinutes} min`} />
        <Stat label="Daily target" value="4 hours" />
      </div>

      <section className="card">
        <h2 className="mb-3 font-medium">Today's schedule</h2>
        <ul className="space-y-1">
          {sessions.map((s) => {
            const on = doneToday.includes(s.id);
            return (
              <li key={s.id}>
                <button onClick={() => toggleSession(s.id)} className="flex w-full items-center gap-3 rounded-lg px-1 py-2 text-left" aria-pressed={on}>
                  {on ? <Check className="text-good" size={20} /> : <Circle className="text-mute" size={20} />}
                  <span className={`flex-1 ${s.isBreak ? "text-mute" : ""} ${on ? "line-through opacity-60" : ""}`}>{s.label}</span>
                  <span className="text-sm text-mute">{s.minutes} min</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-xs text-mute">240 minutes in total, breaks included.</p>
      </section>

      <section className="card">
        <h2 className="mb-2 font-medium">Up next</h2>
        <ul className="space-y-1 text-mute">{roadmap.slice(1, 4).map((d) => <li key={d.day}>Day {d.day}: {d.title}</li>)}</ul>
      </section>
    </div>
  );
}
