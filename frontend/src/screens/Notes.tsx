// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Textarea, Label } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Plus, Search, X, ChevronRight, Clock, AlertCircle, CheckCircle } = Icons;

const NOW = new Date("2026-12-08T11:20:00");

const SEED_NOTES = [
  {
    id: "n-8142",
    body:
      "Flat viewing, Rue des Tanneurs\nAsk about the boiler service date, which day the bins go out, and whether the parking permit transfers with the lease. Agent said she can hold it until Thursday.",
    created_at: "2026-12-06T18:02:00",
    updated_at: "2026-12-08T09:12:00",
  },
  {
    id: "n-8139",
    body:
      "Leek soup for Thursday\nTwo floury potatoes, three leeks, stock, thyme, a knob of butter. Blend half of it and leave the rest rough. Bread from the Saturday market, not the supermarket one.",
    created_at: "2026-12-08T07:40:00",
    updated_at: "2026-12-08T07:55:00",
  },
  {
    id: "n-8131",
    body:
      "Passport renewal\nForm posted 2 December, reference LN-448217. Allow three weeks before booking anything. Old passport comes back separately, keep the envelope.",
    created_at: "2026-12-02T10:15:00",
    updated_at: "2026-12-07T21:34:00",
  },
  {
    id: "n-8126",
    body:
      "Books Marta mentioned\nThe Dawn of Everything. Checkout 19. A Month in the Country, she said it is short. Library has the first two, the third is only at the Noord branch.",
    created_at: "2026-11-30T20:11:00",
    updated_at: "2026-12-06T16:48:00",
  },
  {
    id: "n-8119",
    body:
      "Bike service\nRear brake is rubbing and the chain is at 4,200 km. Cycleworks on Rue Haute, closed Mondays. Bring the old bell, they said they can refit it.",
    created_at: "2026-11-27T09:05:00",
    updated_at: "2026-12-05T12:20:00",
  },
  {
    id: "n-8110",
    body:
      "Desk measurements\nAlcove is 118 cm wide and 62 deep. Socket sits 40 cm up on the left wall. Anything deeper than 60 will block the radiator valve.",
    created_at: "2026-12-03T14:02:00",
    updated_at: "2026-12-03T14:30:00",
  },
  {
    id: "n-8104",
    body:
      "Call with Dad\nHe moved the hospital appointment to the 19th, morning slot. Offer to drive, he will say no twice. Sister is away that week.",
    created_at: "2026-12-02T19:50:00",
    updated_at: "2026-12-02T19:58:00",
  },
  {
    id: "n-8098",
    body:
      "Cabin, before Friday\nAsk Ingrid for the gate code, she leaves on the 11th. Water is off at the mains, the valve is behind the boot rack. Take the thick blanket.",
    created_at: "2026-11-28T08:22:00",
    updated_at: "2026-11-28T08:22:00",
  },
];

function firstLine(body) {
  const line = body.split("\n")[0].trim();
  return line || "Untitled note";
}

function preview(body) {
  const i = body.indexOf("\n");
  const rest = i === -1 ? "" : body.slice(i + 1);
  const clean = rest.replace(/\s+/g, " ").trim();
  return clean || "One line only.";
}

function dayStart(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function editedLabel(iso) {
  const d = new Date(iso);
  const days = Math.round((dayStart(NOW) - dayStart(d)) / 86400000);
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  if (days <= 0) return "Edited today, " + time;
  if (days === 1) return "Edited yesterday, " + time;
  if (days < 7) return "Edited " + days + " days ago";
  return "Edited " + d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export default function Screen() {
  const navigate = useNavigate();
  const fg = brand.primaryColor;
  const muted = brand.neutralColor;
  const hairline = "color-mix(in srgb, " + brand.neutralColor + " 30%, transparent)";
  const faint = "color-mix(in srgb, " + brand.neutralColor + " 10%, transparent)";
  const rule = "color-mix(in srgb, " + brand.neutralColor + " 22%, transparent)";

  const [notes, setNotes] = React.useState(SEED_NOTES);
  const [query, setQuery] = React.useState("");
  const [draft, setDraft] = React.useState("");
  const [error, setError] = React.useState(null);
  const [savedId, setSavedId] = React.useState(null);
  const [listState, setListState] = React.useState("ready");
  const bodyRef = React.useRef(null);
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const sorted = [...notes].sort(
    (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
  );
  const q = query.trim().toLowerCase();
  const matches = q ? sorted.filter((n) => n.body.toLowerCase().includes(q)) : sorted;

  const items = matches.map((n) => ({
    id: n.id,
    title: firstLine(n.body),
    subtitle: preview(n.body),
    meta: n.id === savedId ? "Edited just now" : editedLabel(n.updated_at),
    badge: n.id === savedId ? "Just saved" : undefined,
  }));

  function saveNote(e) {
    e.preventDefault();
    if (!draft.trim()) {
      setError("Nothing to save yet. Type a line and it goes to the top of the list.");
      setSavedId(null);
      if (bodyRef.current) bodyRef.current.focus();
      return;
    }
    const stamp = new Date(NOW.getTime() + (notes.length + 1) * 60000).toISOString();
    const note = {
      id: "n-" + (9000 + notes.length),
      body: draft,
      created_at: stamp,
      updated_at: stamp,
    };
    setNotes([note, ...notes]);
    setDraft("");
    setError(null);
    setSavedId(note.id);
    setQuery("");
    if (bodyRef.current) bodyRef.current.focus();
  }

  function reload() {
    setListState("loading");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setListState("ready"), 600);
  }

  const listStatus = listState === "loading" ? "loading" : items.length === 0 ? "empty" : "ready";
  const emptyText = q
    ? "No note contains “" + query.trim() + "”. Try a shorter word, or clear the search."
    : "Nothing saved on this device yet. Write a line above and it lands here.";

  return (
    <div
      className="min-h-full w-full"
      style={{ backgroundColor: brand.backgroundColor, color: fg, fontFamily: brand.fontBody }}
    >
      <style>{`
        .nim-focus:focus-visible { outline: 2px solid ${fg}; outline-offset: 2px; }
        .nim-link { transition: opacity 150ms cubic-bezier(0.4,0,0.2,1); }
        .nim-link:hover { opacity: .65; }
        @keyframes nim-rise { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        .nim-rise { animation: nim-rise 200ms cubic-bezier(0.4,0,0.2,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .nim-rise { animation: none; }
          .nim-link { transition: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[640px] px-[20px] py-[20px]">
        <header className="flex flex-wrap items-end justify-between gap-[8px]">
          <div>
            <h1 className="font-semibold tracking-tight" style={{ fontSize: 20, fontFamily: brand.fontHeading }}>
              Notes
            </h1>
            <p className="mt-[4px]" style={{ fontSize: 14, color: muted, fontVariantNumeric: "tabular-nums" }}>
              {notes.length} notes on this device, most recently edited first
            </p>
          </div>
          <button
            type="button"
            onClick={reload}
            className="nim-focus nim-link inline-flex min-h-[44px] items-center gap-[6px] rounded-full px-[10px]"
            style={{ fontSize: 12, color: muted }}
          >
            <Clock size={14} aria-hidden="true" />
            Reload from this device
          </button>
        </header>

        <form onSubmit={saveNote} className="mt-[20px]">
          <section
            aria-labelledby="new-note-heading"
            className="rounded-[12px] border p-[20px]"
            style={{ borderColor: hairline }}
          >
            <h2 id="new-note-heading" className="font-semibold" style={{ fontSize: 16 }}>
              New note
            </h2>
            <Label htmlFor="note-body" className="mt-[8px] block" style={{ fontSize: 12, color: muted }}>
              Note text
            </Label>
            <p className="mt-[4px]" style={{ fontSize: 12, color: muted }}>
              The first line becomes the note's name in the list.
            </p>
            <Textarea
              id="note-body"
              ref={bodyRef}
              rows={4}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (error) setError(null);
                if (savedId) setSavedId(null);
              }}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") saveNote(e);
              }}
              aria-describedby="note-body-help"
              aria-invalid={error ? "true" : undefined}
              placeholder="Pick up the dry cleaning before six."
              className="nim-focus mt-[8px] w-full resize-y border bg-transparent"
              style={{
                fontSize: 16,
                lineHeight: "28px",
                padding: "20px",
                borderRadius: 12,
                borderColor: error ? fg : hairline,
                color: fg,
                backgroundImage:
                  "repeating-linear-gradient(to bottom, transparent 0, transparent 27px, " +
                  rule +
                  " 27px, " +
                  rule +
                  " 28px)",
                backgroundPosition: "0 20px",
                backgroundAttachment: "local",
              }}
            />

            <div className="mt-[8px] flex flex-wrap items-center justify-between gap-[8px]">
              <p id="note-body-help" style={{ fontSize: 12, color: muted, fontVariantNumeric: "tabular-nums" }}>
                Plain text only. Ctrl + Enter saves. {draft.length} characters
              </p>
              <Button
                type="submit"
                className="nim-focus min-h-[44px] rounded-full px-[20px]"
                style={{ backgroundColor: fg, color: brand.backgroundColor, fontSize: 14, borderRadius: 9999 }}
              >
                <Plus size={14} aria-hidden="true" />
                Save note
              </Button>
            </div>

            <div aria-live="polite" className="mt-[8px]">
              {error ? (
                <p
                  className="nim-rise flex items-start gap-[6px] rounded-[12px] p-[10px]"
                  style={{ fontSize: 12, color: fg, backgroundColor: faint }}
                >
                  <AlertCircle size={14} aria-hidden="true" className="mt-[1px] shrink-0" />
                  {error}
                </p>
              ) : null}
              {savedId && !error ? (
                <p className="nim-rise flex items-center gap-[6px]" style={{ fontSize: 12, color: fg }}>
                  <CheckCircle size={14} aria-hidden="true" />
                  Saved to this device. It is at the top of the list.
                </p>
              ) : null}
            </div>
          </section>
        </form>

        <div className="mt-[20px]">
          <Label htmlFor="note-search" className="block" style={{ fontSize: 12, color: muted }}>
            Search notes
          </Label>
          <div className="relative mt-[6px]">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute left-[10px] top-1/2 -translate-y-1/2"
              style={{ color: muted }}
            />
            <Input
              id="note-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="boiler, passport, Marta"
              className="nim-focus w-full border bg-transparent"
              style={{
                fontSize: 16,
                paddingLeft: 40,
                paddingRight: 40,
                minHeight: 44,
                borderRadius: 12,
                borderColor: hairline,
                color: fg,
              }}
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="nim-focus nim-link absolute right-[6px] top-1/2 flex h-[32px] w-[32px] -translate-y-1/2 items-center justify-center rounded-full"
                style={{ color: fg }}
              >
                <X size={16} aria-hidden="true" />
              </button>
            ) : null}
          </div>
          <p className="mt-[6px]" style={{ fontSize: 12, color: muted, fontVariantNumeric: "tabular-nums" }}>
            {q
              ? matches.length + " of " + notes.length + " notes contain “" + query.trim() + "”"
              : "Searches the full text of every note. No folders, no tags, one list."}
          </p>
        </div>

        <h2 className="sr-only">All notes</h2>
        <div className="mt-[10px]">
          <DataList
            items={items}
            layout="rows"
            state={listStatus}
            emptyText={emptyText}
            onItemClick={() => navigate("note")}
          />
        </div>

        <div className="mt-[20px]" style={{ borderTop: "1px solid " + hairline }} />
        <footer className="mt-[20px] pb-[20px]">
          <p style={{ fontSize: 12, color: muted }}>
            Your notes stay in this browser, on this device. No account, no sync, no copy on a server. Clearing
            your browser data removes them for good.
          </p>
          <button
            type="button"
            onClick={() => navigate("about")}
            className="nim-focus nim-link mt-[6px] inline-flex min-h-[44px] items-center gap-[6px] rounded-full"
            style={{ fontSize: 12, color: fg }}
          >
            How this app stores your notes
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </footer>
      </div>
    </div>
  );
}
