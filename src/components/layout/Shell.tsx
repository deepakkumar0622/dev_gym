import { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { Home, Map, BookOpen, Code2, BarChart3 } from "lucide-react";

const items = [
  { to: "/", label: "Home", Icon: Home }, { to: "/roadmap", label: "Roadmap", Icon: Map },
  { to: "/learn", label: "Learn", Icon: BookOpen }, { to: "/practice", label: "Practice", Icon: Code2 },
  { to: "/progress", label: "Progress", Icon: BarChart3 }
];

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 pb-28 pt-5">
      <main>{children}</main>
      <nav className="fixed inset-x-0 bottom-0 border-t border-edge bg-ink/95 backdrop-blur" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <ul className="mx-auto flex max-w-2xl">
          {items.map(({ to, label, Icon }) => (
            <li key={to} className="flex-1">
              <NavLink to={to} end={to === "/"} className={({ isActive }) => `flex flex-col items-center gap-1 py-3 text-xs ${isActive ? "text-accent" : "text-mute"}`}>
                <Icon size={20} />{label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
