import { NavLink, Navigate, Route, Routes } from "react-router-dom";

import Notes from "@/screens/Notes";
import Note from "@/screens/Note";
import About from "@/screens/About";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "block rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
  ].join(" ");

export default function App() {
  return (
    <div className="flex min-h-screen">
      <aside
        className="w-56 shrink-0 border-r p-4"
        style={{
          backgroundColor: "var(--brand-surface)",
          borderColor: "var(--brand-border)",
        }}
      >
        <p
          className="mb-4 px-3 text-sm font-semibold"
          style={{ fontFamily: "var(--brand-font-heading)" }}
        >
          {"notes react django"}
        </p>
        <nav className="flex flex-col gap-1">
          <NavLink to="/notes" className={navLinkClass}>
            {"Notes"}
          </NavLink>
          <NavLink to="/note" className={navLinkClass}>
            {"Note"}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {"About this app"}
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/notes" element={<Notes />} />
          <Route path="/note" element={<Note />} />
          <Route path="/note/:id" element={<Note />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/notes" replace />} />
        </Routes>
      </main>
    </div>
  );
}
