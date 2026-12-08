import { beforeEach, describe, expect, it } from "vitest";

import { createNote, getNote, listNotes } from "@/lib/notes";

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
});
