import { Routes, Route } from "react-router-dom";
import Shell from "../components/layout/Shell";
import Dashboard from "../features/dashboard/Dashboard";
import Roadmap from "../features/roadmap/Roadmap";
import LessonList from "../features/learning/LessonList";
import LessonView from "../features/learning/LessonView";
import Practice from "../features/practice/Practice";
import ProgressPage from "../features/progress/ProgressPage";

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/learn" element={<LessonList />} />
        <Route path="/learn/:id" element={<LessonView />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="*" element={<Dashboard />} />
      </Routes>
    </Shell>
  );
}
