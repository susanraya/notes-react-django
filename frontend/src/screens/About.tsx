// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Button, Badge } = UI;

const { Search, Check, X, ChevronDown, AlertCircle, CheckCircle } = Icons;

// About this app — notes react django
// Explains local-only storage, no account, no charge. US-009, US-010, US-011.

const STORE = {
  notes: 14,
  lastEdit: "Today, 09:42",
  size: "46 KB",
  where: "IndexedDB in this browser",
};

const DOES = [
  "Plain-text notes you write and edit here",
  "Search across the text of every note",
  "One flat list, most recently edited first",
  "Free to use, with no account",
];

const DOESNT = [
  "Backup, export or import",
  "Sync between devices or cloud storage",
  "Folders, tags, categories or pinning",
  "Formatting, attachments or checklists",
];

const FAQS = [
  {
    id: "clear",
    q: "What happens if I clear browser data?",
    a: "The notes go with it. They are kept in this browser's IndexedDB store and nowhere else, so clearing site data, using a window that discards storage, or moving to another browser leaves you with an empty list. There is no recovery.",
  },
  {
    id: "export",
    q: "Can I export or back up my notes?",
    a: "No. Export, import and backup are not built, by design. If a note matters beyond this browser, open it and copy the text somewhere you keep safe.",
  },
  {
    id: "account",
    q: "Do I need an account?",
    a: "No sign-up, no email, no password. The app opens straight into your list and nothing here identifies you.",
  },
  {
    id: "cost",
    q: "What does it cost?",
    a: "Nothing, at any point. There is no plan, no trial and no upgrade screen. Your notes never touch a server, so there is nothing to bill for.",
  },
  {
    id: "phone",
    q: "Will the same notes show up on my phone?",
    a: "No. Every browser keeps its own notes. Opening the app on another device gives you a fresh, empty list on that device.",
  },
];

export default function Screen() {
  const navigate = useNavigate();
  const [check, setCheck] = React.useState("checking");
  const [checkedLabel, setCheckedLabel] = React.useState("when you opened this page");
  const [ackDate, setAckDate] = React.useState(null);
  const [openFaq, setOpenFaq] = React.useState("clear");
  const timer = React.useRef(null);

  React.useEffect(() => {
    timer.current = setTimeout(() => setCheck("ready"), 650);
    return () => clearTimeout(timer.current);
  }, []);

  function runCheck() {
    clearTimeout(timer.current);
    setCheck("checking");
    timer.current = setTimeout(() => {
      setCheck("ready");
      setCheckedLabel("just now");
    }, 800);
  }

  const hair = `${brand.neutralColor}33`;
  const tint = `${brand.neutralColor}14`;
  const onDark = `${brand.backgroundColor}cc`;
  const ring = { ["--tw-ring-color"]: brand.primaryColor };
  const ringLight = { ["--tw-ring-color"]: brand.backgroundColor };
  const focus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

  return (
    <div
      className="min-h-full w-full"
      style={{
        backgroundColor: brand.backgroundColor,
        color: brand.primaryColor,
        fontFamily: brand.fontBody,
      }}
    >
      <style>{`
        @keyframes nimIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        .nim-in { animation: nimIn 200ms cubic-bezier(0.4, 0, 0.2, 1); }
        .nim-chev { transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1); }
        @media (prefers-reduced-motion: reduce) {
          .nim-in { animation: none; }
          .nim-chev { transition: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[640px] px-5 py-10">
        {/* Header */}
        <header className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Badge
              className="rounded-full text-[12px]"
              style={{
                backgroundColor: brand.accentColor,
                color: brand.backgroundColor,
                borderColor: brand.accentColor,
              }}
            >
              This device only
            </Badge>
            <h1 className="mt-4 text-[20px] font-semibold leading-tight">About this app</h1>
            <p className="mt-2 text-[16px] leading-[1.55]" style={{ color: brand.neutralColor }}>
              notes react django writes every note into this browser, on this device. No server
              holds a copy, no account is created, and nothing is ever charged.
            </p>
          </div>
          <Button
            className={`shrink-0 min-h-[44px] rounded-full px-5 text-[14px] ${focus}`}
            style={{ ...ring, backgroundColor: brand.primaryColor, color: brand.backgroundColor }}
            onClick={() => navigate("notes")}
          >
            Back to my notes
          </Button>
        </header>

        {/* Storage panel */}
        <section aria-labelledby="storage-h" className="mt-10">
          <div className="flex items-center justify-between gap-5">
            <h2 id="storage-h" className="text-[18px] font-semibold">
              What is stored here
            </h2>
            <Button
              className={`min-h-[44px] rounded-full px-4 text-[14px] ${focus}`}
              style={{
                ...ring,
                backgroundColor: "transparent",
                color: brand.primaryColor,
                border: `1px solid ${hair}`,
              }}
              onClick={runCheck}
              disabled={check === "checking"}
            >
              {check === "checking" ? "Checking…" : "Check again"}
            </Button>
          </div>

          <div
            className="mt-5 overflow-hidden"
            style={{ border: `1px solid ${hair}`, borderRadius: 12 }}
          >
            {check === "checking" ? (
              <div aria-live="polite" aria-busy="true">
                <p className="sr-only">Reading this browser's note store.</p>
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex min-h-[44px] items-center justify-between px-5 py-[10px]"
                    style={{ borderTop: i === 0 ? "none" : `1px solid ${hair}` }}
                  >
                    <span
                      className="h-[12px] w-[120px] animate-pulse rounded-full"
                      style={{ backgroundColor: tint }}
                    />
                    <span
                      className="h-[12px] w-[72px] animate-pulse rounded-full"
                      style={{ backgroundColor: tint }}
                    />
                  </div>
                ))}
              </div>
            ) : check === "blocked" ? (
              <div className="p-5">
                <div className="flex items-start gap-[10px]">
                  <AlertCircle className="mt-[2px] h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-[16px] font-semibold">
                      This browser is blocking site storage
                    </p>
                    <p
                      className="mt-2 text-[14px] leading-[1.55]"
                      style={{ color: brand.neutralColor }}
                    >
                      Notes cannot be saved until storage for this site is allowed. Leave private
                      browsing, or allow site data for this page in your browser settings, then
                      check again.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <dl className="nim-in text-[14px]">
                {[
                  ["Notes in this store", String(STORE.notes)],
                  ["Last edit", STORE.lastEdit],
                  ["Space used", STORE.size],
                  ["Kept in", STORE.where],
                ].map(([k, v], i) => (
                  <div
                    key={k}
                    className="flex min-h-[44px] items-center justify-between gap-5 px-5 py-[10px]"
                    style={{ borderTop: i === 0 ? "none" : `1px solid ${hair}` }}
                  >
                    <dt style={{ color: brand.neutralColor }}>{k}</dt>
                    <dd
                      className="text-right font-medium"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <p className="mt-2 text-[12px]" style={{ color: brand.neutralColor }} aria-live="polite">
            {check === "checking"
              ? "Reading the note store…"
              : `Checked ${checkedLabel}. Nothing left this device.`}
          </p>
        </section>

        {/* Acknowledgement — the one dark surface */}
        <section
          aria-labelledby="ack-h"
          className="mt-10 p-5"
          style={{
            backgroundColor: brand.accentColor,
            color: brand.backgroundColor,
            borderRadius: 16,
          }}
        >
          <h2 id="ack-h" className="text-[18px] font-semibold">
            Clear your browser data and the notes are gone
          </h2>
          <p className="mt-2 max-w-[52ch] text-[14px] leading-[1.6]" style={{ color: onDark }}>
            There is no copy on a server, no export file and no way to restore. That is the trade
            for notes that never leave your machine.
          </p>

          {ackDate ? (
            <div className="nim-in mt-5 flex flex-wrap items-center gap-[10px]">
              <CheckCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              <p className="text-[14px]">Understood on {ackDate}.</p>
              <button
                type="button"
                onClick={() => setAckDate(null)}
                className={`min-h-[44px] rounded-full px-[10px] text-[14px] underline underline-offset-4 ${focus}`}
                style={{ ...ringLight, color: onDark }}
              >
                Undo
              </button>
            </div>
          ) : (
            <Button
              className={`mt-5 min-h-[44px] rounded-full px-5 text-[14px] ${focus}`}
              style={{
                ...ringLight,
                backgroundColor: brand.backgroundColor,
                color: brand.accentColor,
              }}
              onClick={() => setAckDate("8 December 2026")}
            >
              I understand
            </Button>
          )}
        </section>

        {/* Does / does not */}
        <section aria-labelledby="scope-h" className="mt-10">
          <h2 id="scope-h" className="text-[18px] font-semibold">
            What you get, and what is left out
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="text-[14px] font-semibold">In the app</h3>
              <ul className="mt-2 space-y-2">
                {DOES.map((item) => (
                  <li key={item} className="flex items-start gap-[10px] text-[14px] leading-[1.55]">
                    <Check className="mt-[3px] h-[16px] w-[16px] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:pl-5" style={{ borderLeft: `1px solid ${hair}` }}>
              <h3 className="text-[14px] font-semibold">Not built, on purpose</h3>
              <ul className="mt-2 space-y-2">
                {DOESNT.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-[10px] text-[14px] leading-[1.55]"
                    style={{ color: brand.neutralColor }}
                  >
                    <X className="mt-[3px] h-[16px] w-[16px] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Questions */}
        <section aria-labelledby="faq-h" className="mt-10">
          <h2 id="faq-h" className="text-[18px] font-semibold">
            Questions people ask first
          </h2>
          <ul className="mt-5" style={{ borderTop: `1px solid ${hair}` }}>
            {FAQS.map((f) => {
              const open = openFaq === f.id;
              return (
                <li key={f.id} style={{ borderBottom: `1px solid ${hair}` }}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${f.id}`}
                      id={`faq-btn-${f.id}`}
                      onClick={() => setOpenFaq(open ? null : f.id)}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-5 py-[10px] text-left text-[16px] font-medium ${focus}`}
                      style={ring}
                    >
                      <span>{f.q}</span>
                      <ChevronDown
                        className="nim-chev h-[18px] w-[18px] shrink-0"
                        style={{
                          transform: open ? "rotate(180deg)" : "none",
                          color: brand.neutralColor,
                        }}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {open && (
                    <div
                      id={`faq-panel-${f.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${f.id}`}
                      className="nim-in pb-5 pr-5"
                    >
                      <p
                        className="max-w-[60ch] text-[14px] leading-[1.6]"
                        style={{ color: brand.neutralColor }}
                      >
                        {f.a}
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <footer className="mt-10 pt-5" style={{ borderTop: `1px solid ${hair}` }}>
          <p className="text-[12px] leading-[1.6]" style={{ color: brand.neutralColor }}>
            notes react django. No account, no charge, no cloud. Everything you write stays in this
            browser.
          </p>
          <button
            type="button"
            onClick={() => navigate("notes")}
            className={`mt-2 min-h-[44px] rounded-full text-[14px] font-medium underline underline-offset-4 ${focus}`}
            style={ring}
          >
            Open my notes
          </button>
        </footer>
      </div>
    </div>
  );
}
