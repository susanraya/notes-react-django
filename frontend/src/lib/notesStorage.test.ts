import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createFakeIndexedDB } from "@/lib/testing/fakeIndexedDb";

let backing: Map<string, unknown>;

beforeEach(() => {
  // Overrides the generic stub `test-setup.ts` installs with one this file
  // keeps a handle to, so assertions can look straight at what got written.
  backing = new Map();
  vi.stubGlobal("indexedDB", createFakeIndexedDB(backing));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("notesStorage", () => {
  it("[AC-018] saves a new note into this device's IndexedDB storage", async () => {
    const { createNote, getNote } = await import("@/lib/notesStorage");

    const note = await createNote("Buy milk");

    expect(note).not.toBeNull();
    expect(backing.get(note!.id)).toMatchObject({ body: "Buy milk" });
    expect((await getNote(note!.id))?.body).toBe("Buy milk");
  });

  it("[AC-018] persists an edit to an existing note", async () => {
    const { createNote, updateNote, getNote } = await import("@/lib/notesStorage");

    const note = await createNote("Buy milk");
    const updated = await updateNote(note!.id, "Buy milk and bread");

    expect(updated?.body).toBe("Buy milk and bread");
    expect((await getNote(note!.id))?.body).toBe("Buy milk and bread");
  });

  it("[AC-018] does not save an empty note, and raises no error", async () => {
    const { createNote, listNotes } = await import("@/lib/notesStorage");

    await expect(createNote("")).resolves.toBeNull();
    expect(await listNotes()).toHaveLength(0);
  });

  it("[AC-019] a saved note is still present when the module reopens storage later", async () => {
    const { createNote, listNotes } = await import("@/lib/notesStorage");

    const note = await createNote("Pick up the dry cleaning");

    // Simulates reopening the app in the same browser: a fresh call into the
    // module, independent of any in-memory state, reading the same device
    // storage back.
    const notesAfterReopen = await listNotes();

    expect(notesAfterReopen).toHaveLength(1);
    expect(notesAfterReopen[0].id).toBe(note!.id);
  });

  it("[AC-019] lists notes most recently updated first across separate reads", async () => {
    const { createNote, listNotes } = await import("@/lib/notesStorage");

    const first = await createNote("first note");
    const second = await createNote("second note");

    const notes = await listNotes();

    expect(notes[0].id).toBe(second!.id);
    expect(notes[1].id).toBe(first!.id);
  });

  it("[AC-019] a deleted note is gone from storage on the next read", async () => {
    const { createNote, deleteNote, listNotes } = await import("@/lib/notesStorage");

    const note = await createNote("to be removed");
    await deleteNote(note!.id);

    expect(await listNotes()).toHaveLength(0);
  });

  it("[AC-020] never calls the network to save, read, or sync notes", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const { createNote, listNotes, updateNote, deleteNote } = await import("@/lib/notesStorage");

    const note = await createNote("local only");
    await updateNote(note!.id, "still local only");
    await listNotes();
    await deleteNote(note!.id);

    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("[AC-020] has no export offering cross-device sync or cloud storage", async () => {
    const storage = await import("@/lib/notesStorage");

    const exportNames = Object.keys(storage).join(" ").toLowerCase();

    for (const word of ["sync", "cloud", "upload", "download", "remote"]) {
      expect(exportNames).not.toContain(word);
    }
  });

  it("[AC-012] orders notes with the most recently edited note at the top", async () => {
    const { createNote, listNotes } = await import("@/lib/notesStorage");

    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    const first = await createNote("first note");
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    const second = await createNote("second note");
    vi.setSystemTime(new Date("2024-01-01T00:02:00.000Z"));
    const third = await createNote("third note");
    vi.useRealTimers();

    const notes = await listNotes();

    expect(notes.map((note) => note.id)).toEqual([third!.id, second!.id, first!.id]);
  });

  it("[AC-013] editing an older note moves it to the top of the list", async () => {
    const { createNote, updateNote, listNotes } = await import("@/lib/notesStorage");

    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    const older = await createNote("older note");
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    const newer = await createNote("newer note");
    vi.setSystemTime(new Date("2024-01-01T00:02:00.000Z"));
    await updateNote(older!.id, "older note, edited");
    vi.useRealTimers();

    const notes = await listNotes();

    expect(notes[0].id).toBe(older!.id);
    expect(notes[1].id).toBe(newer!.id);
  });

  it("[AC-014] a newly created note appears at the top of the list", async () => {
    const { createNote, listNotes } = await import("@/lib/notesStorage");

    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    const existing = await createNote("existing note");
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    const created = await createNote("new note");
    vi.useRealTimers();

    const notes = await listNotes();

    expect(notes[0].id).toBe(created!.id);
    expect(notes[1].id).toBe(existing!.id);
  });

  it("[environment] when IndexedDB is unavailable, reads resolve empty and writes resolve null without throwing", async () => {
    vi.stubGlobal("indexedDB", undefined);
    const { listNotes, createNote, getNote, deleteNote, updateNote } =
      await import("@/lib/notesStorage");

    await expect(listNotes()).resolves.toEqual([]);
    await expect(createNote("Buy milk")).resolves.toBeNull();
    await expect(getNote("missing")).resolves.toBeUndefined();
    await expect(deleteNote("missing")).resolves.toBeUndefined();
    await expect(updateNote("missing", "x")).resolves.toBeNull();
  });
});
