import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";

import { createNote, getNote, listNotes } from "@/lib/notes";
import Note from "@/screens/Note";

function renderScreen() {
  return render(
    <MemoryRouter>
      <Note />
    </MemoryRouter>,
  );
}

function renderNoteDetail(id: string) {
  return render(
    <MemoryRouter initialEntries={[`/note/${id}`]}>
      <Routes>
        <Route path="/note/:id" element={<Note />} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

describe("Note screen", () => {
  it("[AC-002] offers only a plain text box: no formatting, file, image or checklist option", () => {
    renderScreen();

    expect(screen.getByTestId("note-body-input")).toBeInTheDocument();
    expect(screen.getByTestId("note-body-input").tagName).toBe("TEXTAREA");
    expect(screen.queryByRole("button", { name: /bold|italic|format/i })).not.toBeInTheDocument();
    expect(
      screen.queryByText(/attach|image|checklist/i, { selector: "button" }),
    ).not.toBeInTheDocument();
  });

  it("[AC-001] saves a note containing exactly the text typed when Save is pressed", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.type(screen.getByTestId("note-body-input"), "Pick up the dry cleaning");
    await user.click(screen.getByTestId("save-note-btn"));

    const notes = listNotes();
    expect(notes).toHaveLength(1);
    expect(notes[0].body).toBe("Pick up the dry cleaning");
  });

  it("[AC-003] saving with empty text does not error and saves nothing", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.click(screen.getByTestId("save-note-btn"));

    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] navigating away with empty text does not error and saves nothing", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.click(screen.getByTestId("back-to-notes-btn"));

    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-004] displays the selected note's full plain-text content exactly as stored", () => {
    const note = createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);

    expect(screen.getByTestId("note-detail-body")).toHaveTextContent("Pick up the dry cleaning");
  });

  it("[AC-005] shows the entire content of a long note with nothing truncated or lost", () => {
    const longBody = Array.from(
      { length: 200 },
      (_, i) => `Line ${i + 1} of a very long note`,
    ).join("\n");
    const note = createNote(longBody);

    renderNoteDetail(note!.id);

    expect(screen.getByTestId("note-detail-body").textContent).toBe(longBody);
  });

  it("[AC-004] shows a not-found message when the selected note no longer exists", () => {
    renderNoteDetail("missing-id");

    expect(screen.getByTestId("note-not-found")).toBeInTheDocument();
    expect(screen.queryByTestId("note-detail-body")).not.toBeInTheDocument();
  });

  it("[AC-008] asks for confirmation before deleting, and keeps the note when cancelled", async () => {
    const user = userEvent.setup();
    const note = createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);
    await user.click(screen.getByTestId("delete-note-btn"));

    expect(screen.getByTestId("confirm-delete-btn")).toBeInTheDocument();

    await user.click(screen.getByTestId("cancel-delete-btn"));

    expect(screen.queryByTestId("confirm-delete-btn")).not.toBeInTheDocument();
    expect(getNote(note!.id)).toBeDefined();
  });

  it("[AC-008] removes the note from local storage once deletion is confirmed", async () => {
    const user = userEvent.setup();
    const note = createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);
    await user.click(screen.getByTestId("delete-note-btn"));
    await user.click(screen.getByTestId("confirm-delete-btn"));

    expect(getNote(note!.id)).toBeUndefined();
  });
});
