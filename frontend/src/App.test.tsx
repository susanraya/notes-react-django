import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import App from "./App";

describe("App", () => {
  it("renders without crashing and shows the first screen's nav link", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    // getAllByText, not getByText: the first screen's page content may repeat
    // the text its nav link carries, and two matches must not fail the smoke test.
    expect(screen.getAllByText("Notes").length).toBeGreaterThan(0);
  });

  it("[AC-023] opening the app at its root loads straight into notes, with no login, sign-up or auth gate", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );

    // The root route redirects straight to the Notes screen's own list container.
    expect(screen.getByTestId("notes-list")).toBeInTheDocument();

    // No login, sign-up or account gate of any kind stands in the way.
    expect(screen.queryByTestId("login-btn")).not.toBeInTheDocument();
    expect(screen.queryByTestId("signup-btn")).not.toBeInTheDocument();
    expect(screen.queryByText(/log ?in/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/sign ?up/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/password/i)).not.toBeInTheDocument();
  });

  it("[AC-023] an unknown path also lands on notes with no login, account or sign-up required", () => {
    render(
      <MemoryRouter initialEntries={["/anything-else"]}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("notes-list")).toBeInTheDocument();
  });

  it("[AC-023] the About screen is reachable with no authentication", () => {
    render(
      <MemoryRouter initialEntries={["/about"]}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getAllByText("About this app").length).toBeGreaterThan(0);
  });
});
