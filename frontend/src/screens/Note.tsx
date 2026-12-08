import * as React from "react";
import { useParams } from "react-router-dom";

import { Button, Label, Textarea } from "@/lib/ui";
import { useNavigate } from "@/lib/navigate";
import {
  createNote,
  deleteNote,
  getNote,
  updateNote,
  type Note as StoredNote,
} from "@/lib/notesStorage";

/**
 * The Note screen.
 *
 * Opened with no id (route "/note"), it is the plain-text editor for a new
 * note: there is no rich-text toolbar, no file or image attachment, and no
 * checklist -- a single plain `Textarea` is the whole editor.
 *
 * Opened with an id (route "/note/:id", from selecting a note in the list),
 * it instead displays that note's full plain-text content exactly as stored.
 *
 * Every read and write here goes through `notesStorage` (US-008), which
 * only ever touches this browser's IndexedDB on this device: saving and
 * deleting persist locally (AC-018), and a note saved here is read back the
 * same way after the browser is closed and reopened (AC-019).
 */
export default function Screen() {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const [body, setBody] = React.useState("");
  const [confirmingDelete, setConfirmingDelete] = React.useState(false);
  const [note, setNote] = React.useState<StoredNote | null | undefined>(undefined);
  const [loading, setLoading] = React.useState(!!id);
  const [editing, setEditing] = React.useState(false);
  const [editBody, setEditBody] = React.useState("");

  React.useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    getNote(id).then((found) => {
      if (!cancelled) {
        setNote(found ?? null);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (id) {
    const removeNote = async () => {
      await deleteNote(id);
      navigate("notes");
    };

    return (
      <div className="mx-auto w-full max-w-[640px] px-4 py-4 sm:px-5 sm:py-5">
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2"
          data-testid="back-to-notes-btn"
          onClick={() => navigate("notes")}
        >
          All notes
        </Button>

        {loading ? (
          <p data-testid="note-detail-loading" className="mt-5 text-sm text-slate-500">
            Loading this note from this device…
          </p>
        ) : note ? (
          <>
            <h1
              className="mt-5 text-xl font-semibold"
              style={{ fontFamily: "var(--brand-font-heading)" }}
            >
              Note
            </h1>

            {editing ? (
              <>
                <Textarea
                  data-testid="edit-note-input"
                  rows={14}
                  value={editBody}
                  onChange={(event) => setEditBody(event.target.value)}
                  className="mt-4 w-full"
                />
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <Button
                    data-testid="save-edit-btn"
                    onClick={async () => {
                      const updated = await updateNote(id, editBody);
                      if (updated) setNote(updated);
                      setEditing(false);
                    }}
                  >
                    Save note
                  </Button>
                  <Button
                    variant="ghost"
                    data-testid="cancel-edit-btn"
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p
                  data-testid="note-detail-body"
                  className="mt-4 whitespace-pre-wrap break-words text-sm text-slate-900"
                >
                  {note.body}
                </p>
                <div className="mt-3">
                  <Button
                    variant="ghost"
                    data-testid="edit-note-btn"
                    onClick={() => {
                      setEditBody(note.body);
                      setEditing(true);
                    }}
                  >
                    Edit note
                  </Button>
                </div>
              </>
            )}

            {confirmingDelete ? (
              <div className="mt-5 rounded-[var(--brand-radius)] border border-slate-200 p-3">
                <p className="text-sm text-slate-700">Delete this note? This cannot be undone.</p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <Button variant="danger" data-testid="confirm-delete-btn" onClick={removeNote}>
                    Delete note
                  </Button>
                  <Button
                    variant="ghost"
                    data-testid="cancel-delete-btn"
                    onClick={() => setConfirmingDelete(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <Button
                  variant="danger"
                  data-testid="delete-note-btn"
                  onClick={() => setConfirmingDelete(true)}
                >
                  Delete note
                </Button>
              </div>
            )}
          </>
        ) : (
          <p data-testid="note-not-found" className="mt-5 text-sm text-slate-500">
            This note could not be found.
          </p>
        )}
      </div>
    );
  }

  const saveAndLeave = async () => {
    // Empty text is handled consistently by the storage module: it is simply
    // not saved, and `createNote` never throws either way, so the same call
    // covers both "save" and "navigate away".
    await createNote(body);
    navigate("notes");
  };

  return (
    <div className="mx-auto w-full max-w-[640px] px-4 py-4 sm:px-5 sm:py-5">
      <Button
        variant="ghost"
        size="sm"
        className="-ml-2"
        data-testid="back-to-notes-btn"
        onClick={saveAndLeave}
      >
        All notes
      </Button>

      <h1
        className="mt-5 text-xl font-semibold"
        style={{ fontFamily: "var(--brand-font-heading)" }}
      >
        New note
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Plain text only. No formatting, files, images or checklists.
      </p>

      <div className="mt-5">
        <Label htmlFor="note-body">Note text</Label>
        <Textarea
          id="note-body"
          data-testid="note-body-input"
          rows={14}
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Type your note"
          className="mt-2 w-full"
        />
      </div>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <Button data-testid="save-note-btn" className="w-full sm:w-auto" onClick={saveAndLeave}>
          Save note
        </Button>
      </div>
    </div>
  );
}
