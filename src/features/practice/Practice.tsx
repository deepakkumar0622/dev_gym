import { Code2 } from "lucide-react";

const upcoming = ["Logic Building", "Coding Practice", "Communication Gym", "Interview Arena"];

export default function Practice() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Practice</h1>
      <div className="card flex items-start gap-3"><Code2 className="mt-1 text-accent" />
        <p className="text-mute">Day 1 exercises live inside each lesson. These modules arrive in later iterations:</p>
      </div>
      <ul className="space-y-2">{upcoming.map((u) => <li key={u} className="card opacity-60">{u}</li>)}</ul>
    </div>
  );
}
