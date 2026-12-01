import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { allLessons, getDay } from "../../data/lessons";
import { useProgress } from "../../hooks/useProgress";
import { Code } from "../../components/layout/Bits";
import ExerciseCard from "./ExerciseCard";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-2"><h2 className="text-lg font-medium">{title}</h2>{children}</section>
);
const List = ({ items, ordered }: { items: string[]; ordered?: boolean }) => {
  const Tag = ordered ? "ol" : "ul";
  return <Tag className={`space-y-1 pl-5 ${ordered ? "list-decimal" : "list-disc"}`}>{items.map((t) => <li key={t}>{t}</li>)}</Tag>;
};

export default function LessonView() {
  const { id } = useParams();
  const nav = useNavigate();
  const { progress, completeLesson } = useProgress();
  const lesson = allLessons.find((l) => l.id === id);
  const siblings = lesson ? getDay(lesson.day)!.lessons : [];
  const idx = siblings.findIndex((l) => l.id === id);

  if (!lesson) return <div className="card">Lesson not found. <Link className="text-accent" to="/learn">Back to lessons</Link></div>;

  const allSolved = lesson.exercises.every((e) => progress.completedExercises.includes(e.id));
  const done = progress.completedLessons.includes(lesson.id);
  const nextLesson = siblings[idx + 1];

  return (
    <article className="space-y-6 leading-relaxed">
      <Link to={`/learn?day=${lesson.day}`} className="inline-flex items-center gap-1 text-sm text-mute"><ArrowLeft size={16} />Day {lesson.day} lessons</Link>
      <header>
        <h1 className="text-2xl font-semibold">Lesson {idx + 1}: {lesson.title}</h1>
        <p className="text-mute">{lesson.description}</p>
      </header>
      <Section title="You will learn"><List items={lesson.objectives} /></Section>
      <Section title="The idea"><p>{lesson.concept}</p>{lesson.analogy && <p className="text-mute">Think of it like this: {lesson.analogy}</p>}</Section>
      <Section title="Rules to remember"><List items={lesson.rules} /></Section>
      <Section title="Example"><Code>{lesson.example}</Code></Section>
      <Section title="Step by step"><List ordered items={lesson.trace} /></Section>
      <Section title="Common mistakes"><List items={lesson.mistakes} /></Section>
      <Section title="Your turn">
        <div className="space-y-4">{lesson.exercises.map((e) => <ExerciseCard key={e.id} ex={e} />)}</div>
      </Section>
      <Section title="Recap"><p>{lesson.recap}</p></Section>

      <button className="btn w-full" disabled={!allSolved && !done}
        onClick={() => { completeLesson(lesson.id); nav(nextLesson ? `/learn/${nextLesson.id}` : "/progress"); window.scrollTo(0, 0); }}>
        {done ? (nextLesson ? "Next lesson" : "See progress") : allSolved ? "Complete lesson" : "Answer all exercises to finish"}
      </button>
    </article>
  );
}
