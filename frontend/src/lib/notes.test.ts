import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createNote, getNote, listNotes, searchNotes, updateNote } from "@/lib/notes";

afterEach(() => {
  vi.useRealTimers();
});

beforeEach(() => {
  window.localStorage.clear();
});

describe("notes storage helper", () => {
  it("[AC-001] saves a note containing exactly the text typed", () => {
    const note = createNote("Buy milk");

    expect(note).not.toBeNull();
    expect(note?.body).toBe("Buy milk");
  });

  it("[AC-001] a saved note appears in the note list", () => {
    createNote("Buy milk");

    const notes = listNotes();

    expect(notes).toHaveLength(1);
    expect(notes[0].body).toBe("Buy milk");
  });

  it("[AC-001] a saved note can be read back by id", () => {
    const note = createNote("Buy milk");

    const found = getNote(note!.id);

    expect(found?.body).toBe("Buy milk");
  });

  it("[AC-001] lists notes most recently updated first", () => {
    const first = createNote("first note");
    const second = createNote("second note");

    const notes = listNotes();

    expect(notes[0].id).toBe(second!.id);
    expect(notes[1].id).toBe(first!.id);
  });

  it("[AC-003] an empty note is not saved, and raises no error", () => {
    expect(() => createNote("")).not.toThrow();

    const note = createNote("");

    expect(note).toBeNull();
    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] a note of only whitespace is not saved, and raises no error", () => {
    const note = createNote("   \n  ");

    expect(note).toBeNull();
    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] saving an empty note never throws even when other notes exist", () => {
    createNote("kept note");

    expect(() => createNote("")).not.toThrow();
    expect(listNotes()).toHaveLength(1);
  });

  it("[AC-006] updates the text of an existing note, replacing the original text", () => {
    const note = createNote("Buy milk");

    const updated = updateNote(note!.id, "Buy milk and eggs");

    expect(updated?.body).toBe("Buy milk and eggs");
    expect(getNote(note!.id)?.body).toBe("Buy milk and eggs");
    expect(listNotes()).toHaveLength(1);
  });

  it("[AC-007] reopening an edited note returns the edited text", () => {
    const note = createNote("Buy milk");
    updateNote(note!.id, "Buy milk and eggs");

    const reopened = getNote(note!.id);

    expect(reopened?.body).toBe("Buy milk and eggs");
  });

  it("[AC-006] updating a note that does not exist returns null and changes nothing", () => {
    createNote("kept note");

    const updated = updateNote("missing-id", "new text");

    expect(updated).toBeNull();
    expect(listNotes()).toHaveLength(1);
  });

  it("[AC-012] orders notes with the most recently edited note at the top", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    const first = createNote("first note");
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    const second = createNote("second note");
    vi.setSystemTime(new Date("2024-01-01T00:02:00.000Z"));
    const third = createNote("third note");

    const notes = listNotes();

    expect(notes.map((note) => note.id)).toEqual([third!.id, second!.id, first!.id]);
  });

  it("[AC-013] editing an older note moves it to the top of the list", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    const older = createNote("older note");
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    const newer = createNote("newer note");

    vi.setSystemTime(new Date("2024-01-01T00:02:00.000Z"));
    updateNote(older!.id, "older note, edited");

    const notes = listNotes();

    expect(notes[0].id).toBe(older!.id);
    expect(notes[1].id).toBe(newer!.id);
  });

  it("[AC-014] a newly created note appears at the top of the list", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    const existing = createNote("existing note");
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    const created = createNote("new note");

    const notes = listNotes();

    expect(notes[0].id).toBe(created!.id);
    expect(notes[1].id).toBe(existing!.id);
  });

  it("[AC-015] keeps only notes whose text matches the search term", () => {
    const milk = createNote("Buy milk");
    createNote("Walk the dog");

    const results = searchNotes(listNotes(), "milk");

    expect(results).toHaveLength(1);
    expect(results[0].id).toBe(milk!.id);
  });

  it("[AC-015] matches the search term case-insensitively", () => {
    const milk = createNote("Buy Milk");

    const results = searchNotes(listNotes(), "MILK");

    expect(results).toHaveLength(1);
    expect(results[0].id).toBe(milk!.id);
  });

  it("[AC-016] returns the full list, most recently edited first, when the search term is cleared", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    const older = createNote("older note");
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    const newer = createNote("newer note");

    const all = listNotes();
    const results = searchNotes(all, "");

    expect(results).toEqual(all);
    expect(results[0].id).toBe(newer!.id);
    expect(results[1].id).toBe(older!.id);
  });

  it("[AC-017] returns an empty list without error when no note matches the search term", () => {
    createNote("Buy milk");

    expect(() => searchNotes(listNotes(), "xyznotfound")).not.toThrow();
    expect(searchNotes(listNotes(), "xyznotfound")).toEqual([]);
  });
});
