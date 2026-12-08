import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";

import { listNotes } from "@/lib/notes";
import Note from "@/screens/Note";

function renderScreen() {
  return render(
    <MemoryRouter>
      <Note />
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
});
