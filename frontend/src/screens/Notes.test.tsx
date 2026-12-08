import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";

import { createNote, deleteNote } from "@/lib/notes";
import Notes from "@/screens/Notes";

function renderScreen() {
  return render(
    <MemoryRouter>
      <Notes />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

describe("Notes screen", () => {
  it("[AC-001] shows no notes and an entry point to start one when none are saved", () => {
    renderScreen();

    expect(screen.getByTestId("notes-empty")).toBeInTheDocument();
    expect(screen.getByTestId("new-note-btn")).toBeInTheDocument();
  });

  it("[AC-001] a newly created note appears in the note list", () => {
    const note = createNote("Buy milk\nAnd bread");

    renderScreen();

    expect(screen.getByTestId(`note-item-${note!.id}`)).toBeInTheDocument();
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
  });

  it("[AC-001] lists several saved notes", () => {
    createNote("first note\nmore detail");
    createNote("second note\nmore detail");

    renderScreen();

    expect(screen.getByText("first note")).toBeInTheDocument();
    expect(screen.getByText("second note")).toBeInTheDocument();
  });

  it("[AC-009] a deleted note no longer appears in the note list", () => {
    const kept = createNote("kept note\nmore detail");
    const removed = createNote("removed note\nmore detail");
    deleteNote(removed!.id);

    renderScreen();

    expect(screen.getByTestId(`note-item-${kept!.id}`)).toBeInTheDocument();
    expect(screen.queryByTestId(`note-item-${removed!.id}`)).not.toBeInTheDocument();
    expect(screen.queryByText("removed note")).not.toBeInTheDocument();
  });

  it("[AC-010] every saved note is shown together in one single flat list", () => {
    const first = createNote("first note\nmore detail");
    const second = createNote("second note\nmore detail");
    const third = createNote("third note\nmore detail");

    renderScreen();

    const list = screen.getByTestId("notes-list");
    expect(list.querySelectorAll("ul").length).toBe(1);
    for (const note of [first, second, third]) {
      expect(screen.getByTestId(`note-item-${note!.id}`)).toBeInTheDocument();
    }
  });

  it("[AC-011] offers no way to organise notes into folders, tags, categories, or pins", () => {
    createNote("first note\nmore detail");
    createNote("second note\nmore detail");

    renderScreen();

    const container = screen.getByTestId("notes-list");
    const text = container.textContent?.toLowerCase() ?? "";
    for (const word of ["folder", "tag", "category", "pin"]) {
      expect(text).not.toContain(word);
    }
    expect(
      screen.queryByRole("button", { name: /folder|tag|category|pin/i }),
    ).not.toBeInTheDocument();
  });
});
