import { useState } from "react";
import { Exercise } from "../../types/lesson";
import { useProgress } from "../../hooks/useProgress";
import { Code } from "../../components/layout/Bits";

export default function ExerciseCard({ ex }: { ex: Exercise }) {
  const { progress, recordAnswer } = useProgress();
  const solved = progress.completedExercises.includes(ex.id);
  const [picked, setPicked] = useState<string | null>(solved ? ex.correctAnswer : null);
  const [checked, setChecked] = useState(solved);
  const [hints, setHints] = useState(0);
  const correct = checked && picked === ex.correctAnswer;

  const check = () => { if (picked) { setChecked(true); recordAnswer(ex.id, picked === ex.correctAnswer); } };

  return (
    <div className="card space-y-3">
      <p className="font-medium">{ex.question}</p>
      {ex.code && <Code>{ex.code}</Code>}
      <div className="space-y-2" role="radiogroup">
        {ex.options.map((o) => {
          const state = checked && o === ex.correctAnswer && correct ? "border-good" : checked && o === picked && !correct ? "border-bad" : o === picked ? "border-accent" : "border-edge";
          return (
            <button key={o} role="radio" aria-checked={o === picked} disabled={correct}
              onClick={() => { setPicked(o); setChecked(false); }}
              className={`w-full rounded-lg border-2 px-3 py-3 text-left ${state}`}>{o}</button>
          );
        })}
      </div>

      {hints > 0 && (
        <ol className="space-y-1 rounded-lg bg-black/30 p-3 text-sm">
          {ex.hints.slice(0, hints).map((h, i) => <li key={i}><span className="text-accent">Hint {i + 1}:</span> {h}</li>)}
        </ol>
      )}

      {checked && (
        <p className={`rounded-lg p-3 text-sm ${correct ? "bg-good/10 text-good" : "bg-bad/10 text-bad"}`}>
          {correct ? `Correct. ${ex.explanation}` : "Not quite. Use a hint, then try another answer."}
        </p>
      )}

      {!correct && (
        <div className="flex gap-2">
          <button className="btn flex-1" onClick={check} disabled={!picked}>Check answer</button>
          <button className="btn-ghost" onClick={() => setHints((h) => Math.min(3, h + 1))} disabled={hints >= 3}>
            {hints === 0 ? "Hint" : hints >= 3 ? "No more hints" : "Next hint"}
          </button>
        </div>
      )}
    </div>
  );
}
