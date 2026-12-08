// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Card, CardContent, Textarea, Label, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, Clock, Trash, ArrowLeft, AlertCircle, CheckCircle } = Icons;

const NOTE = {
  id: "n_4c8f",
  body:
    "Tandem roasters, rue des Dames\n\nFlat white beans: Kiawamururu AA, 250 g, 14 euros.\nThey roast on Tuesday, pick up Wednesday after 11.\n\nAsk Camille whether the Ethiopian is back before the 20th.\nIf it is not, take the Colombian decaf for Sunday lunch.\n\nGrinder setting that worked last time: 14 clicks from zero,\n18 g in, 36 g out, 27 seconds.",
  created_at: "2 December 2026, 18:41",
  updated_at: "today at 09:14",
};

const HAIR = "color-mix(in srgb, " + brand.neutralColor + " 26%, " + brand.backgroundColor + ")";
const SURFACE = "color-mix(in srgb, " + brand.neutralColor + " 6%, " + brand.backgroundColor + ")";

export default function Screen() {
  const navigate = useNavigate();
  const [phase, setPhase] = React.useState("loading");
  const [body, setBody] = React.useState(NOTE.body);
  const [savedBody, setSavedBody] = React.useState(NOTE.body);
  const [updatedAt, setUpdatedAt] = React.useState(NOTE.updated_at);
  const [saving, setSaving] = React.useState(false);
  const [justSaved, setJustSaved] = React.useState(false);
  const [emptyError, setEmptyError] = React.useState("");
  const [confirming, setConfirming] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);
  const [deleted, setDeleted] = React.useState(false);
  const [storage, setStorage] = React.useState({ checking: false, ok: null });

  const saveTimer = React.useRef(null);
  const delTimer = React.useRef(null);
  const checkTimer = React.useRef(null);
  const loadTimer = React.useRef(null);
  const cancelRef = React.useRef(null);

  React.useEffect(() => {
    loadTimer.current = setTimeout(() => setPhase("ready"), 420);
    return () => {
      clearTimeout(loadTimer.current);
      clearTimeout(saveTimer.current);
      clearTimeout(delTimer.current);
      clearTimeout(checkTimer.current);
    };
  }, []);

  React.useEffect(() => {
    if (confirming && cancelRef.current) cancelRef.current.focus();
  }, [confirming]);

  const dirty = body !== savedBody;
  const trimmed = body.trim();
  const title = trimmed ? trimmed.split("\n")[0].slice(0, 60) : "Untitled note";
  const chars = body.length;
  const words = trimmed ? trimmed.split(/\s+/).length : 0;

  const save = () => {
    if (!trimmed) {
      setEmptyError("There is no text to save yet. Type something, or delete the note.");
      return;
    }
    setEmptyError("");
    setSaving(true);
    saveTimer.current = setTimeout(() => {
      setSavedBody(body);
      setUpdatedAt("just now");
      setSaving(false);
      setJustSaved(true);
    }, 480);
  };

  const onBodyChange = (e) => {
    setBody(e.target.value);
    setJustSaved(false);
    if (emptyError) setEmptyError("");
  };

  const onKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && (e.key === "s" || e.key === "S")) {
      e.preventDefault();
      if (dirty && !saving) save();
    }
  };

  const confirmDelete = () => {
    setDeleting(true);
    delTimer.current = setTimeout(() => {
      setDeleting(false);
      setConfirming(false);
      setDeleted(true);
    }, 360);
  };

  const checkStorage = () => {
    setStorage({ checking: true, ok: null });
    checkTimer.current = setTimeout(() => {
      let ok = false;
      try {
        ok = typeof indexedDB !== "undefined" && indexedDB !== null;
      } catch (err) {
        ok = false;
      }
      setStorage({ checking: false, ok: ok });
    }, 340);
  };

  const chip = (() => {
    if (saving) return { label: "Saving", icon: Clock, accent: false };
    if (justSaved) return { label: "Saved on this device", icon: CheckCircle, accent: false };
    if (dirty) return { label: "Unsaved changes", icon: AlertCircle, accent: true };
    return { label: "Saved on this device", icon: Check, accent: false };
  })();
  const ChipIcon = chip.icon;

  return (
    <div
      className="nim-note min-h-full w-full px-5 py-5"
      style={{ backgroundColor: brand.backgroundColor, color: brand.primaryColor, fontFamily: brand.fontBody }}
    >
      <style>{`
        .nim-note textarea:focus-visible { outline: 2px solid ${brand.accentColor}; outline-offset: -2px; border-radius: 12px; }
        .nim-note .nim-focus:focus-visible { outline: 2px solid ${brand.accentColor}; outline-offset: 2px; border-radius: 9999px; }
        .nim-note .nim-num { font-variant-numeric: tabular-nums; }
        @keyframes nim-rise { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        @keyframes nim-breathe { from { opacity: .3; } to { opacity: .65; } }
        .nim-enter { animation: nim-rise 150ms cubic-bezier(0.4,0,0.2,1); }
        .nim-skel { animation: nim-breathe 1200ms cubic-bezier(0.4,0,0.2,1) infinite alternate; }
        @media (prefers-reduced-motion: reduce) {
          .nim-note *, .nim-note *::before, .nim-note *::after { animation: none !important; transition: none !important; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[640px]">
        <Button
          variant="ghost"
          size="sm"
          className="nim-focus -ml-2 rounded-full"
          onClick={() => navigate("notes")}
        >
          <ArrowLeft size={14} aria-hidden="true" /> All notes
        </Button>

        <header className="mt-5 flex flex-wrap items-start justify-between gap-2.5">
          <div className="min-w-0">
            <h1 className="truncate text-xl font-semibold leading-snug" style={{ fontFamily: brand.fontHeading }}>
              {deleted ? "Note deleted" : phase === "loading" ? "Opening note" : title}
            </h1>
            <p className="mt-1 text-xs nim-num" style={{ color: brand.neutralColor }}>
              {deleted
                ? "This note is no longer on this device."
                : "Edited " + updatedAt + ". Created " + NOTE.created_at + "."}
            </p>
          </div>
          {phase === "ready" && !deleted ? (
            <span
              key={chip.label + String(saving)}
              className="nim-enter inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs"
              style={{
                borderColor: chip.accent ? brand.accentColor : HAIR,
                backgroundColor: chip.accent ? brand.accentColor : SURFACE,
                color: chip.accent ? brand.backgroundColor : brand.neutralColor,
              }}
            >
              <ChipIcon size={13} aria-hidden="true" />
              {chip.label}
            </span>
          ) : null}
        </header>

        {storage.ok === false ? (
          <div
            className="nim-enter mt-5 flex items-start gap-2.5 rounded-xl border p-5"
            style={{ borderColor: brand.accentColor, backgroundColor: SURFACE }}
            role="status"
          >
            <AlertCircle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
            <p className="text-sm leading-relaxed">
              This browser is blocking local storage, so nothing can be written to this device. Private windows usually
              do this. Your text is still on screen. Copy it somewhere safe, then open the app in a normal window.
            </p>
          </div>
        ) : null}

        {deleted ? (
          <div className="nim-enter mt-5 rounded-xl border p-5" style={{ borderColor: HAIR }}>
            <Empty
              title="The note is gone"
              description="It was removed from this browser's storage. There is no backup and no copy on a server, so it cannot be brought back."
              action={
                <Button className="nim-focus rounded-full" onClick={() => navigate("notes")}>
                  Back to all notes
                </Button>
              }
            />
          </div>
        ) : phase === "loading" ? (
          <div className="mt-5" aria-busy="true" aria-live="polite">
            <span className="sr-only">Reading this note from the browser's storage.</span>
            <div className="rounded-xl border" style={{ borderColor: HAIR }}>
              <div
                className="flex items-center justify-between border-b px-5 py-2.5"
                style={{ borderColor: HAIR, backgroundColor: SURFACE }}
              >
                <span className="nim-skel block h-3 w-20 rounded-full" style={{ backgroundColor: brand.neutralColor }} />
                <span className="nim-skel block h-3 w-24 rounded-full" style={{ backgroundColor: brand.neutralColor }} />
              </div>
              <div className="space-y-2.5 p-5">
                {["92%", "76%", "84%", "61%", "88%", "48%"].map((w, i) => (
                  <span
                    key={i}
                    className="nim-skel block h-4 rounded-full"
                    style={{ backgroundColor: brand.neutralColor, width: w }}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div onKeyDown={onKeyDown}>
            <Card className="mt-5 overflow-hidden" style={{ borderColor: HAIR, borderRadius: "12px" }}>
              <CardContent className="p-0">
                <div
                  className="flex items-center justify-between gap-2 border-b px-5 py-2.5"
                  style={{ borderColor: HAIR, backgroundColor: SURFACE }}
                >
                  <Label htmlFor="note-body" className="text-xs font-medium">
                    Note text
                  </Label>
                  <span className="text-xs" style={{ color: brand.neutralColor }}>
                    Plain text only
                  </span>
                </div>
                <Textarea
                  id="note-body"
                  value={body}
                  onChange={onBodyChange}
                  rows={14}
                  spellCheck={true}
                  aria-describedby="note-counts"
                  className="w-full resize-y border-0 bg-transparent px-5 py-5 text-base leading-relaxed focus:outline-none"
                  style={{ borderRadius: 0, color: brand.primaryColor, backgroundColor: brand.backgroundColor }}
                />
                <div
                  id="note-counts"
                  className="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-2.5 text-xs"
                  style={{ borderColor: HAIR, color: brand.neutralColor }}
                >
                  <span className="nim-num">
                    {chars.toLocaleString("en-GB")} characters, {words.toLocaleString("en-GB")} words
                  </span>
                  <span className="hidden sm:inline">Ctrl + S saves</span>
                </div>
              </CardContent>
            </Card>

            {emptyError ? (
              <p
                role="alert"
                className="nim-enter mt-2.5 flex items-start gap-2 rounded-xl border px-5 py-2.5 text-sm"
                style={{ borderColor: brand.accentColor, backgroundColor: SURFACE }}
              >
                <AlertCircle size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
                {emptyError}
              </p>
            ) : null}

            {confirming ? (
              <div
                role="alertdialog"
                aria-label="Delete this note"
                aria-modal="false"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setConfirming(false);
                }}
                className="nim-enter mt-5 rounded-xl border p-5"
                style={{ borderColor: brand.accentColor }}
              >
                <h2 className="text-base font-semibold">Delete this note?</h2>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: brand.neutralColor }}>
                  It is stored only in this browser, so deleting removes it for good. There is no undo and no export.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button
                    ref={cancelRef}
                    variant="secondary"
                    className="nim-focus rounded-full"
                    onClick={() => setConfirming(false)}
                  >
                    Keep the note
                  </Button>
                  <Button
                    className="nim-focus rounded-full"
                    disabled={deleting}
                    onClick={confirmDelete}
                    style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor }}
                  >
                    {deleting ? "Deleting" : "Delete for good"}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Button
                  className="nim-focus rounded-full px-5"
                  onClick={save}
                  disabled={saving || (!dirty && !emptyError)}
                  style={
                    saving || (!dirty && !emptyError)
                      ? { backgroundColor: SURFACE, color: brand.neutralColor, border: "1px solid " + HAIR }
                      : { backgroundColor: brand.primaryColor, color: brand.backgroundColor }
                  }
                >
                  {saving ? "Saving" : "Save note"}
                </Button>
                {dirty && !saving ? (
                  <Button
                    variant="ghost"
                    className="nim-focus rounded-full"
                    onClick={() => {
                      setBody(savedBody);
                      setEmptyError("");
                      setJustSaved(false);
                    }}
                  >
                    Undo my edits
                  </Button>
                ) : (
                  <span className="text-xs" style={{ color: brand.neutralColor }}>
                    {saving ? "Writing to this device" : "No changes since the last save"}
                  </span>
                )}
                <Button
                  variant="ghost"
                  className="nim-focus ml-auto rounded-full"
                  onClick={() => setConfirming(true)}
                >
                  <Trash size={14} aria-hidden="true" /> Delete note
                </Button>
              </div>
            )}
          </div>
        )}

        <footer className="mt-8">
          <div style={{ borderTop: "1px solid " + HAIR }} />
          <p className="mt-5 text-xs leading-relaxed" style={{ color: brand.neutralColor }}>
            notes react django keeps this note in your browser on this device. No account, no server copy, no sync.
            Clearing this site's browser data removes it.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              className="nim-focus rounded-full"
              onClick={checkStorage}
              disabled={storage.checking}
            >
              {storage.checking ? "Checking storage" : "Check this device's storage"}
            </Button>
            <Button variant="ghost" size="sm" className="nim-focus rounded-full" onClick={() => navigate("about")}>
              How storage works
            </Button>
          </div>
          <p className="mt-2.5 text-xs" role="status" style={{ color: brand.neutralColor }}>
            {storage.checking
              ? "Asking the browser whether it can write to this device."
              : storage.ok === true
              ? "Local storage is working. This note sits in IndexedDB on this device only."
              : storage.ok === false
              ? "Writes are blocked in this browser window."
              : "Last written to this device " + updatedAt + "."}
          </p>
        </footer>
      </div>
    </div>
  );
}
