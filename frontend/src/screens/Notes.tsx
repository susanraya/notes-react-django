import * as React from "react";

import { Button, Input } from "@/lib/ui";
import { useNavigate } from "@/lib/navigate";
import { listNotes, type Note } from "@/lib/notesStorage";
import { searchNotes } from "@/lib/notes";

function firstLine(body: string): string {
  const line = body.split("\n")[0]?.trim() ?? "";
  return line || "Untitled note";
}

/**
 * The Notes screen: every note saved on this device, newest first, with the
 * entry point to start a new one.
 *
 * Notes come from `notesStorage` (US-008), which reads and writes this
 * browser's IndexedDB only: nothing here calls the network, so there is
 * nothing to show for cross-device sync or cloud storage (AC-020) -- there
 * is simply no such screen state.
 */
export default function Screen() {
  const navigate = useNavigate();
  const [notes, setNotes] = React.useState<Note[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState("");

  // The list is re-read whenever this screen becomes visible again, so a note
  // created on the Note screen and then navigated back from shows up here,
  // read straight back out of this device's local storage (AC-018, AC-019).
  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    listNotes().then((loaded) => {
      if (!cancelled) {
        setNotes(loaded);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleNotes = searchNotes(notes, searchTerm);
  const isSearching = searchTerm.trim() !== "";

  return (
    <div className="mx-auto w-full max-w-[640px] px-4 py-4 sm:px-5 sm:py-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold" style={{ fontFamily: "var(--brand-font-heading)" }}>
            Notes
          </h1>
          <p className="mt-1 text-sm text-slate-500">{notes.length} notes on this device</p>
        </div>
        <Button
          data-testid="new-note-btn"
          className="w-full sm:w-auto"
          onClick={() => navigate("note")}
        >
          New note
        </Button>
      </header>

      <div className="mt-4">
        <Input
          data-testid="notes-search-input"
          type="search"
          placeholder="Search notes"
          aria-label="Search notes"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="mt-5" data-testid="notes-list">
        {loading ? (
          <p data-testid="notes-loading" className="text-sm text-slate-500">
            Loading notes from this device…
          </p>
        ) : visibleNotes.length === 0 ? (
          isSearching ? (
            <p data-testid="notes-search-empty" className="text-sm text-slate-500">
              No notes match your search.
            </p>
          ) : (
            <p data-testid="notes-empty" className="text-sm text-slate-500">
              Nothing saved on this device yet. Start a new note.
            </p>
          )
        ) : (
          <ul className="space-y-2">
            {visibleNotes.map((note) => (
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
                className="cursor-pointer rounded-[var(--brand-radius)] border border-slate-200 p-3 sm:p-4"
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
