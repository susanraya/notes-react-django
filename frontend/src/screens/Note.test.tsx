import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { createNote, getNote, listNotes } from "@/lib/notesStorage";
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

describe("Note screen", () => {
  it("offers only a plain text box: no formatting, file, image or checklist option", () => {
    renderScreen();

    expect(screen.getByTestId("note-body-input")).toBeInTheDocument();
    expect(screen.getByTestId("note-body-input").tagName).toBe("TEXTAREA");
    expect(screen.queryByRole("button", { name: /bold|italic|format/i })).not.toBeInTheDocument();
    expect(
      screen.queryByText(/attach|image|checklist/i, { selector: "button" }),
    ).not.toBeInTheDocument();
  });

  it("[AC-018] saves a note containing exactly the text typed, persisted on this device", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.type(screen.getByTestId("note-body-input"), "Pick up the dry cleaning");
    await user.click(screen.getByTestId("save-note-btn"));

    const notes = await listNotes();
    expect(notes).toHaveLength(1);
    expect(notes[0].body).toBe("Pick up the dry cleaning");
  });

  it("saving with empty text does not error and saves nothing", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.click(screen.getByTestId("save-note-btn"));

    expect(await listNotes()).toHaveLength(0);
  });

  it("navigating away with empty text does not error and saves nothing", async () => {
    const user = userEvent.setup();
    renderScreen();

    await user.click(screen.getByTestId("back-to-notes-btn"));

    expect(await listNotes()).toHaveLength(0);
  });

  it("[AC-019] shows a loading state while the selected note is read from this device", async () => {
    const note = await createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);

    expect(screen.getByTestId("note-detail-loading")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByTestId("note-detail-body")).toBeInTheDocument());
  });

  it("[AC-019] displays the selected note's full plain-text content exactly as stored on this device", async () => {
    const note = await createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);

    await waitFor(() =>
      expect(screen.getByTestId("note-detail-body")).toHaveTextContent("Pick up the dry cleaning"),
    );
  });

  it("shows the entire content of a long note with nothing truncated or lost", async () => {
    const longBody = Array.from(
      { length: 200 },
      (_, i) => `Line ${i + 1} of a very long note`,
    ).join("\n");
    const note = await createNote(longBody);

    renderNoteDetail(note!.id);

    await waitFor(() => expect(screen.getByTestId("note-detail-body").textContent).toBe(longBody));
  });

  it("[AC-006] edits a note's text and saves, replacing the original text", async () => {
    const user = userEvent.setup();
    const note = await createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);
    await waitFor(() => expect(screen.getByTestId("edit-note-btn")).toBeInTheDocument());
    await user.click(screen.getByTestId("edit-note-btn"));

    const input = screen.getByTestId("edit-note-input");
    await user.clear(input);
    await user.type(input, "Pick up the dry cleaning and the suits");
    await user.click(screen.getByTestId("save-edit-btn"));

    await waitFor(() =>
      expect(screen.getByTestId("note-detail-body")).toHaveTextContent(
        "Pick up the dry cleaning and the suits",
      ),
    );
    expect(screen.queryByText("Pick up the dry cleaning", { exact: true })).not.toBeInTheDocument();

    const stored = await getNote(note!.id);
    expect(stored?.body).toBe("Pick up the dry cleaning and the suits");
  });

  it("[AC-007] reopening an edited note shows the edited text", async () => {
    const user = userEvent.setup();
    const note = await createNote("Pick up the dry cleaning");

    const { unmount } = renderNoteDetail(note!.id);
    await waitFor(() => expect(screen.getByTestId("edit-note-btn")).toBeInTheDocument());
    await user.click(screen.getByTestId("edit-note-btn"));
    await user.clear(screen.getByTestId("edit-note-input"));
    await user.type(screen.getByTestId("edit-note-input"), "Updated note text");
    await user.click(screen.getByTestId("save-edit-btn"));
    await waitFor(() =>
      expect(screen.getByTestId("note-detail-body")).toHaveTextContent("Updated note text"),
    );
    unmount();

    renderNoteDetail(note!.id);

    await waitFor(() =>
      expect(screen.getByTestId("note-detail-body")).toHaveTextContent("Updated note text"),
    );
  });

  it("[AC-006] cancelling an edit keeps the original text unchanged", async () => {
    const user = userEvent.setup();
    const note = await createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);
    await waitFor(() => expect(screen.getByTestId("edit-note-btn")).toBeInTheDocument());
    await user.click(screen.getByTestId("edit-note-btn"));
    await user.clear(screen.getByTestId("edit-note-input"));
    await user.type(screen.getByTestId("edit-note-input"), "Something else entirely");
    await user.click(screen.getByTestId("cancel-edit-btn"));

    expect(screen.getByTestId("note-detail-body")).toHaveTextContent("Pick up the dry cleaning");
    expect(await getNote(note!.id)).toMatchObject({ body: "Pick up the dry cleaning" });
  });

  it("shows a not-found message when the selected note no longer exists", async () => {
    renderNoteDetail("missing-id");

    await waitFor(() => expect(screen.getByTestId("note-not-found")).toBeInTheDocument());
    expect(screen.queryByTestId("note-detail-body")).not.toBeInTheDocument();
  });

  it("asks for confirmation before deleting, and keeps the note on this device when cancelled", async () => {
    const user = userEvent.setup();
    const note = await createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);
    await waitFor(() => expect(screen.getByTestId("delete-note-btn")).toBeInTheDocument());
    await user.click(screen.getByTestId("delete-note-btn"));

    expect(screen.getByTestId("confirm-delete-btn")).toBeInTheDocument();

    await user.click(screen.getByTestId("cancel-delete-btn"));

    expect(screen.queryByTestId("confirm-delete-btn")).not.toBeInTheDocument();
    expect(await getNote(note!.id)).toBeDefined();
  });

  it("[AC-018] removes the note from this device's storage once deletion is confirmed", async () => {
    const user = userEvent.setup();
    const note = await createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);
    await waitFor(() => expect(screen.getByTestId("delete-note-btn")).toBeInTheDocument());
    await user.click(screen.getByTestId("delete-note-btn"));
    await user.click(screen.getByTestId("confirm-delete-btn"));

    await waitFor(async () => expect(await getNote(note!.id)).toBeUndefined());
  });

  it("[AC-026] stacks the delete confirmation actions on narrow screens and places them side by side on wider ones", async () => {
    const user = userEvent.setup();
    const note = await createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);
    await waitFor(() => expect(screen.getByTestId("delete-note-btn")).toBeInTheDocument());
    await user.click(screen.getByTestId("delete-note-btn"));

    const actions = screen.getByTestId("confirm-delete-btn").closest("div");
    expect(actions).not.toBeNull();
    expect(actions!.className).toMatch(/flex-col/);
    expect(actions!.className).toMatch(/sm:flex-row/);
  });

  it("[AC-026] stacks the edit actions on narrow screens and places them side by side on wider ones", async () => {
    const user = userEvent.setup();
    const note = await createNote("Pick up the dry cleaning");

    renderNoteDetail(note!.id);
    await waitFor(() => expect(screen.getByTestId("edit-note-btn")).toBeInTheDocument());
    await user.click(screen.getByTestId("edit-note-btn"));

    const actions = screen.getByTestId("save-edit-btn").closest("div");
    expect(actions).not.toBeNull();
    expect(actions!.className).toMatch(/flex-col/);
    expect(actions!.className).toMatch(/sm:flex-row/);
  });

  it("[AC-025] widens the page's padding as the screen grows from mobile to desktop widths", () => {
    renderScreen();

    const page = screen.getByTestId("note-body-input").closest("div.mx-auto");
    expect(page).not.toBeNull();
    expect(page!.className).toMatch(/px-4/);
    expect(page!.className).toMatch(/sm:px-5/);
  });

  it("[AC-026] makes the save note button full-width on narrow screens so it stays reachable", () => {
    renderScreen();

    const button = screen.getByTestId("save-note-btn");
    expect(button.className).toMatch(/w-full/);
    expect(button.className).toMatch(/sm:w-auto/);
  });
});
