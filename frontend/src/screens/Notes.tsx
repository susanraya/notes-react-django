import * as React from "react";

import { Button } from "@/lib/ui";
import { useNavigate } from "@/lib/navigate";
import { listNotes, type Note } from "@/lib/notes";

function firstLine(body: string): string {
  const line = body.split("\n")[0]?.trim() ?? "";
  return line || "Untitled note";
}

/**
 * The Notes screen: every note saved on this device, newest first, with the
 * entry point to start a new one (US-001, AC-001).
 */
export default function Screen() {
  const navigate = useNavigate();
  const [notes, setNotes] = React.useState<Note[]>(() => listNotes());

  // The list is re-read whenever this screen becomes visible again, so a note
  // created on the Note screen and then navigated back from shows up here.
  React.useEffect(() => {
    setNotes(listNotes());
  }, []);

  return (
    <div className="mx-auto w-full max-w-[640px] px-5 py-5">
      <header className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold" style={{ fontFamily: "var(--brand-font-heading)" }}>
            Notes
          </h1>
          <p className="mt-1 text-sm text-slate-500">{notes.length} notes on this device</p>
        </div>
        <Button data-testid="new-note-btn" onClick={() => navigate("note")}>
          New note
        </Button>
      </header>

      <div className="mt-5" data-testid="notes-list">
        {notes.length === 0 ? (
          <p data-testid="notes-empty" className="text-sm text-slate-500">
            Nothing saved on this device yet. Start a new note.
          </p>
        ) : (
          <ul className="space-y-2">
            {notes.map((note) => (
              <li
                key={note.id}
                data-testid={`note-item-${note.id}`}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`note/${note.id}`)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    navigate(`note/${note.id}`);
                  }
                }}
                className="cursor-pointer rounded-[var(--brand-radius)] border border-slate-200 p-3"
              >
                <p className="font-medium text-slate-900">{firstLine(note.body)}</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-500">{note.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
