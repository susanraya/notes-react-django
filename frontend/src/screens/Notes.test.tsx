import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createNote, deleteNote, updateNote } from "@/lib/notesStorage";
import Notes from "@/screens/Notes";

afterEach(() => {
  vi.useRealTimers();
});

function renderScreen() {
  return render(
    <MemoryRouter>
      <Notes />
    </MemoryRouter>,
  );
}

describe("Notes screen", () => {
  it("[AC-019] shows a loading state while notes are read from this device", () => {
    renderScreen();

    expect(screen.getByTestId("notes-loading")).toBeInTheDocument();
  });

  it("[AC-018] shows no notes and an entry point to start one when none are saved", async () => {
    renderScreen();

    await waitFor(() => expect(screen.getByTestId("notes-empty")).toBeInTheDocument());
    expect(screen.getByTestId("new-note-btn")).toBeInTheDocument();
  });

  it("[AC-019] a note saved on this device still appears after the screen reopens", async () => {
    const note = await createNote("Buy milk\nAnd bread");

    renderScreen();

    await waitFor(() => expect(screen.getByTestId(`note-item-${note!.id}`)).toBeInTheDocument());
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
  });

  it("[AC-018] lists several notes saved on this device", async () => {
    await createNote("first note\nmore detail");
    await createNote("second note\nmore detail");

    renderScreen();

    await waitFor(() => expect(screen.getByText("first note")).toBeInTheDocument());
    expect(screen.getByText("second note")).toBeInTheDocument();
  });

  it("[AC-018] a deleted note no longer appears in the note list", async () => {
    const kept = await createNote("kept note\nmore detail");
    const removed = await createNote("removed note\nmore detail");
    await deleteNote(removed!.id);

    renderScreen();

    await waitFor(() => expect(screen.getByTestId(`note-item-${kept!.id}`)).toBeInTheDocument());
    expect(screen.queryByTestId(`note-item-${removed!.id}`)).not.toBeInTheDocument();
    expect(screen.queryByText("removed note")).not.toBeInTheDocument();
  });

  it("[AC-020] offers no way to sync notes across devices or to the cloud", async () => {
    await createNote("first note\nmore detail");

    renderScreen();

    await waitFor(() => expect(screen.getByText("first note")).toBeInTheDocument());

    const text = document.body.textContent?.toLowerCase() ?? "";
    for (const word of ["sync", "cloud"]) {
      expect(text).not.toContain(word);
    }
  });

  it("[AC-012] shows notes ordered with the most recently edited note at the top", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    await createNote("older note\nmore detail");
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    await createNote("newer note\nmore detail");
    vi.useRealTimers();

    renderScreen();

    await waitFor(() => expect(screen.getByText("newer note")).toBeInTheDocument());
    const items = screen.getAllByTestId(/^note-item-/);
    expect(items[0]).toHaveTextContent("newer note");
    expect(items[1]).toHaveTextContent("older note");
  });

  it("[AC-013] a note edited after being created moves to the top of the list", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    const older = await createNote("older note\nmore detail");
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    await createNote("newer note\nmore detail");
    vi.setSystemTime(new Date("2024-01-01T00:02:00.000Z"));
    await updateNote(older!.id, "older note, edited\nmore detail");
    vi.useRealTimers();

    renderScreen();

    await waitFor(() => expect(screen.getByText("older note, edited")).toBeInTheDocument());
    const items = screen.getAllByTestId(/^note-item-/);
    expect(items[0]).toHaveTextContent("older note, edited");
    expect(items[1]).toHaveTextContent("newer note");
  });

  it("[AC-014] a newly created note appears at the top of the list when the screen reopens", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    await createNote("existing note\nmore detail");
    vi.useRealTimers();

    const { unmount } = renderScreen();
    await waitFor(() => expect(screen.getByText("existing note")).toBeInTheDocument());
    unmount();

    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    await createNote("brand new note\nmore detail");
    vi.useRealTimers();

    renderScreen();

    await waitFor(() => expect(screen.getByText("brand new note")).toBeInTheDocument());
    const items = screen.getAllByTestId(/^note-item-/);
    expect(items[0]).toHaveTextContent("brand new note");
    expect(items[1]).toHaveTextContent("existing note");
  });

  it("[AC-015] shows only notes whose text matches the search term", async () => {
    const user = userEvent.setup();
    await createNote("Buy milk\nmore detail");
    await createNote("Walk the dog\nmore detail");

    renderScreen();
    await waitFor(() => expect(screen.getByText("Buy milk")).toBeInTheDocument());

    await user.type(screen.getByTestId("notes-search-input"), "milk");

    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.queryByText("Walk the dog")).not.toBeInTheDocument();
  });

  it("[AC-016] shows the full recently-edited-first list again when the search term is cleared", async () => {
    const user = userEvent.setup();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-01-01T00:00:00.000Z"));
    await createNote("older note\nmore detail");
    vi.setSystemTime(new Date("2024-01-01T00:01:00.000Z"));
    await createNote("newer note\nmore detail");
    vi.useRealTimers();

    renderScreen();
    await waitFor(() => expect(screen.getByText("newer note")).toBeInTheDocument());

    const input = screen.getByTestId("notes-search-input");
    await user.type(input, "newer");
    expect(screen.queryByText("older note")).not.toBeInTheDocument();

    await user.clear(input);

    await waitFor(() => expect(screen.getByText("older note")).toBeInTheDocument());
    const items = screen.getAllByTestId(/^note-item-/);
    expect(items[0]).toHaveTextContent("newer note");
    expect(items[1]).toHaveTextContent("older note");
  });

  it("[AC-017] shows an empty-result state without error when the search matches no note", async () => {
    const user = userEvent.setup();
    await createNote("Buy milk\nmore detail");

    renderScreen();
    await waitFor(() => expect(screen.getByText("Buy milk")).toBeInTheDocument());

    await user.type(screen.getByTestId("notes-search-input"), "xyznotfound");

    await waitFor(() => expect(screen.getByTestId("notes-search-empty")).toBeInTheDocument());
    expect(screen.getByText("No notes match your search.")).toBeInTheDocument();
    expect(screen.queryByTestId("notes-empty")).not.toBeInTheDocument();
  });

  it("[AC-024] presents no payment, billing, subscription or paywall UI", async () => {
    renderScreen();

    await waitFor(() => expect(screen.getByTestId("notes-empty")).toBeInTheDocument());

    const text = document.body.textContent?.toLowerCase() ?? "";
    for (const word of ["payment", "billing", "subscription", "paywall", "upgrade", "checkout"]) {
      expect(text).not.toContain(word);
    }
    expect(
      screen.queryByRole("button", { name: /pay|subscribe|upgrade|checkout/i }),
    ).not.toBeInTheDocument();
  });
});
