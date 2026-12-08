/**
 * Local, on-device storage for plain-text notes.
 *
 * US-001 has no endpoints: a note never leaves the browser. This module is the
 * only place that reads or writes `window.localStorage`, so the screens stay
 * free of storage detail and the empty-note rule (AC-003) lives in one spot.
 */

export interface Note {
  id: string;
  /** Exactly the text the user typed (AC-001): never trimmed or reformatted. */
  body: string;
  created_at: string;
  updated_at: string;
}

const STORAGE_KEY = "notes.local.v1";

function hasStorage(): boolean {
  try {
    return typeof window !== "undefined" && !!window.localStorage;
  } catch {
    return false;
  }
}

function readAll(): Note[] {
  if (!hasStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Note[]) : [];
  } catch {
    return [];
  }
}

function writeAll(notes: Note[]): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Storage can refuse to write (private browsing, quota). AC-003 requires
    // the empty-note case to be handled without error; the same rule applies
    // here, so a write failure is swallowed rather than thrown.
  }
}

function makeId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
  } catch {
    // fall through to the timestamp-based id below
  }
  return "note-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}

/** Every saved note, most recently updated first. */
export function listNotes(): Note[] {
  return [...readAll()].sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1));
}

export function getNote(id: string): Note | undefined {
  return readAll().find((note) => note.id === id);
}

/**
 * Removes the note with this id from local storage (AC-008). Once deleted,
 * it no longer appears in the list or in search (AC-009), because both read
 * through `listNotes`/`readAll`, which this function updates.
 */
export function deleteNote(id: string): void {
  writeAll(readAll().filter((note) => note.id !== id));
}

/**
 * Saves a new note containing exactly `body` (AC-001).
 *
 * An empty note (AC-003) is handled consistently: it is simply not saved, and
 * no error is raised in either case. Callers can save or navigate away freely
 * without checking for blank text first.
 */
export function createNote(body: string): Note | null {
  if (body.trim() === "") return null;
  const now = new Date().toISOString();
  const note: Note = { id: makeId(), body, created_at: now, updated_at: now };
  writeAll([...readAll(), note]);
  return note;
}

/**
 * Filters a list of notes by a free-text search term (AC-015): only notes
 * whose text contains the term, matched case-insensitively, are kept.
 *
 * Clearing the search (an empty or whitespace-only term) returns the list
 * unchanged, in whatever order it was given (AC-016); callers pass in
 * `listNotes()`'s most-recently-edited-first order so the restored list
 * keeps that order. A term that matches nothing simply yields an empty
 * array, with no error raised (AC-017).
 */
export function searchNotes(notes: Note[], term: string): Note[] {
  const trimmed = term.trim().toLowerCase();
  if (trimmed === "") return notes;
  return notes.filter((note) => note.body.toLowerCase().includes(trimmed));
}

/**
 * Updates the text of an existing note in place (AC-006): the stored note
 * keeps its id but its text and `updated_at` change, replacing the original
 * text entirely. Reading the note back afterwards (AC-007) returns the new
 * text, because it reads through the same `readAll`/`writeAll` storage this
 * writes to. Returns null when no note with this id exists.
 */
export function updateNote(id: string, body: string): Note | null {
  const all = readAll();
  const index = all.findIndex((note) => note.id === id);
  if (index === -1) return null;
  const updated: Note = { ...all[index], body, updated_at: new Date().toISOString() };
  const next = [...all];
  next[index] = updated;
  writeAll(next);
  return updated;
}
