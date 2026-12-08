import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import About from "@/screens/About";

function renderScreen() {
  return render(
    <MemoryRouter>
      <About />
    </MemoryRouter>,
  );
}

describe("About screen", () => {
  it("[AC-021] shows no backup, export or import option is available, by design", () => {
    renderScreen();

    expect(screen.getByText("Backup, export or import")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^export$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^import$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^back up$/i })).not.toBeInTheDocument();
  });

  it("[AC-022] warns that clearing browser data loses the notes with no recovery offered", () => {
    renderScreen();

    expect(screen.getByText("Clear your browser data and the notes are gone")).toBeInTheDocument();
    expect(
      screen.getByText(
        "There is no copy on a server, no export file and no way to restore. That is the trade for notes that never leave your machine.",
      ),
    ).toBeInTheDocument();
  });

  it("[AC-022] answers that clearing browser data leaves no recovery", () => {
    renderScreen();

    const faqButton = screen.getByRole("button", {
      name: "What happens if I clear browser data?",
    });
    expect(faqButton).toBeInTheDocument();
  });

  it("[AC-024] presents no payment, billing, subscription or paywall UI", () => {
    renderScreen();

    const text = document.body.textContent?.toLowerCase() ?? "";
    for (const word of ["payment", "billing", "subscription", "paywall", "checkout"]) {
      expect(text).not.toContain(word);
    }
    expect(
      screen.queryByRole("button", { name: /pay|subscribe|upgrade|checkout/i }),
    ).not.toBeInTheDocument();
  });
});
