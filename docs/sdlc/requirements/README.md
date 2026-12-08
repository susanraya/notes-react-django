# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECH-STACK · approved · source: requirements:technology-stack

Technology stack approved by the product owner to be designed against exactly, with no substitutions.

- Backend: Django 5.1
- Frontend: React 19
- Cloud: AWS (static hosting via S3 and CloudFront) -- chosen for near-zero cost delivery of a free, no-server-cost app; only cloud option offered
- Database: PostgreSQL 16 -- named only to satisfy a required technology choice; NOT actually used by the app. All note data lives in the browser (IndexedDB); nothing is sent to or stored in a server-side database.

### REQ-SERVICES · approved · source: requirements:technology-stack

The app uses no backend services or APIs of its own; the only infrastructure involved is static-file hosting.

- AWS S3 + CloudFront serve the app's static files (HTML/JS/CSS) to the browser.
- No application server, no backend API, and no database service is actually invoked at runtime -- all note storage and logic run client-side in the browser via IndexedDB.

### REQ-SCOPE · approved · source: requirements:scope

Defines what this lightweight-delivery project will and will not build.

In scope: create a plain-text note; view a note's full text; edit a note; delete a note; single flat list of all notes; list ordered by most recently edited; text search across all notes; responsive layout for desktop and mobile; notes stored only in the browser (IndexedDB) with no server database; no login or account; free with no payments; plain text only (no formatting/attachments/checklists); no folders/tags/categories/pinning; no backup/export/import.
Out of scope: cross-device sync and cloud storage of notes.

### REQ-FEAT-OPENING · approved · source: requirements:functional:opening-the-app

Requirements for how the app is accessed: immediately usable, free, and responsive.

- Start using the app with no login: on open, the person can create and view notes immediately with no login, account, sign-up, or authentication.
- Free to use with no payments: every feature is free; no payment, billing, subscription, or paywall is ever shown.
- Responsive layout: the layout adapts to screen size so all features stay comfortable on both large desktop and small mobile screens.

### REQ-FEAT-WRITING · approved · source: requirements:functional:writing-notes

Requirements covering creating, viewing, editing, and deleting plain-text notes.

- Create a plain-text note: typed text is saved exactly as entered and appears in the note list; an empty note is handled consistently without error.
- Plain text only: no rich-text formatting, file attachment, image, or checklist options exist.
- View a note's full text: selecting a note shows its full plain-text content exactly as stored, including long notes with nothing truncated or lost.
- Edit an existing note: changing and saving a note's text replaces the original; the edited text is shown when the note is reopened.
- Delete a note: deleting and confirming removes the note from the list and from local storage; it no longer appears in browsing or search.

### REQ-FEAT-FINDING · approved · source: requirements:functional:finding-notes

Requirements covering how notes are listed, ordered, and searched.

- Single flat list of notes: all saved notes are shown together with no folders, tags, categories, or pinning.
- Order by most recently edited: the most recently edited note is at the top; editing an older note or creating a new note moves it to the top.
- Search notes by text: entering a search term filters to matching notes; clearing the term restores the full list ordered by most recently edited; a search matching nothing shows an empty-result state without error.

### REQ-FEAT-STORAGE · approved · source: requirements:functional:local-storage

Requirements covering where notes live and the absence of backup/sync features.

- Notes stored in the browser: saved in the browser's local storage on the one device, with no server-side database and no cross-device sync or cloud storage.
- No backup, export, or import: the app offers no way to back up, export, or import notes; notes exist only in this browser on this device, by design.

### REQ-NFR-001 · approved · source: requirements:NFR-001

Privacy: notes stay only on the user's device.

All notes are stored only in the browser on the person's own device, with no server-side database and nothing sent to any server, so notes remain private to that device.

### REQ-NFR-002 · approved · source: requirements:NFR-002

Availability: notes survive closing and reopening the browser.

Saved notes persist in the browser's local storage so that reopening the app in the same browser on the same device still shows previously saved notes.

### REQ-NFR-003 · approved · source: requirements:NFR-003

Compatibility: works as a responsive web app in desktop and mobile browsers.

The app runs as a responsive web app in both desktop and mobile browsers, with every feature usable on either screen size, rather than as a native app.

### REQ-NFR-004 · approved · source: requirements:NFR-004

Availability (accepted risk): no backup exists, so clearing browser data loses all notes.

There is deliberately no backup, export, import, or cross-device copy. If the browser's data for the site is cleared, notes are lost with no recovery offered; this trade-off is accepted by the product owner.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-08

**Capabilities in scope:** Create a plain-text note, View a note's full text, Edit an existing note, Delete a note, Single flat list of all notes, List ordered by most recently edited, Text search across all notes, Responsive layout for desktop and mobile browsers, Notes stored only in the browser (IndexedDB), no server database, No login or account of any kind, Free to use, with no payments or subscription, Plain text only — no formatting, attachments, or checklists, No folders, tags, categories, or pinning, No backup, export, or import — cleared data loses notes, No cross-device sync or cloud storage

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Django | — |
| cloud | AWS | The app is a free, responsive web app that just needs to be reliably delivered to one person's browser. AWS (static hosting via S3 and CloudFront) can serve the app cheaply — effectively pennies — which matches a free, no-payments product with no running server costs. It is also the only cloud option offered here. |
| database | PostgreSQL | Your notes are deliberately stored in the browser's own local storage on the one device, with no server-side database — that was a confirmed decision. PostgreSQL is the only database option available here, but to be clear it is not actually used by this app: all note data stays in the browser (IndexedDB). I'm naming it only to satisfy the required choice; no data is sent to or kept in it. |
| frontend | React | This is a single-person notes app that runs entirely in the browser — every feature you described (create, edit, delete, list, search, store in the browser) happens on the user's own device with no server involved. React is well suited to building this kind of self-contained, responsive app that works the same on a phone or a desktop, and its wide support for browser storage (IndexedDB) covers your 'notes kept locally' requirement cleanly. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Note creation, viewing, editing and deletion

The core of the app: a single user, with no login or account, can create plain-text notes, open and read their full text, edit them, and delete them. Notes are plain text only — no rich-text formatting, attachments, images, or checklists (assumption to be respected throughout).

### US-001: Create a plain-text note

**Priority:** critical

> As a person keeping private notes on my own device, I want to create a new plain-text note, so that I can capture a thought or piece of information quickly.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the app with no note open | I choose to create a new note and type plain text into it | a new note containing exactly the text I typed is saved and appears in my note list |
| AC-002 | I am creating a note | I try to apply rich-text formatting, attach a file, add an image, or add a checklist | no such option is available because notes are plain text only |
| AC-003 | I create a note and leave its text empty | I save or navigate away | the app handles the empty note consistently (either it is not saved or it is saved as an empty note) without error |

### US-002: View a note's full text

**Priority:** critical

> As a person keeping private notes, I want to open a note and read all of its text, so that I can see everything I wrote.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have at least one saved note | I select that note from the list | its full plain-text content is displayed exactly as stored |
| AC-005 | a note contains a long body of text | I open it | I can read the entire content with no text truncated or lost |

### US-003: Edit an existing note

**Priority:** critical

> As a person keeping private notes, I want to change the text of a note I already have, so that I can keep it up to date or correct it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I have opened an existing note | I change its text and save | the note is updated to the new text and the original text is replaced |
| AC-007 | I have edited a note and saved it | I reopen the note | the edited text is shown |

### US-004: Delete a note

**Priority:** high

> As a person keeping private notes, I want to delete a note I no longer want, so that my list stays relevant and uncluttered.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I have a note I no longer want | I choose to delete it and confirm | the note is removed from my list and from local storage |
| AC-009 | I have deleted a note | I search or browse the list | the deleted note no longer appears |

## EPIC-002: Note list, ordering and search

All notes are presented in a single flat list ordered by most recently edited, and the user can search across all notes by text. There are no folders, tags, categories, or pinning — organisation is handled by ordering and search alone (assumption to be surfaced here).

### US-005: See all notes in a single flat list

**Priority:** critical

> As a person keeping private notes, I want to see all my notes together in one list, so that I can browse everything I have saved.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | I have saved several notes | I open the app | every saved note is shown in one single flat list |
| AC-011 | I am viewing my notes | I look for a way to organise them into folders, tags, categories, or to pin notes | no such option exists, because notes are a single flat list with no folders, tags, categories, or pinning |

### US-006: List ordered by most recently edited

**Priority:** high

> As a person keeping private notes, I want my notes ordered with the most recently edited first, so that the notes I am actively working on are easiest to find.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I have multiple notes edited at different times | I view the list | notes appear ordered with the most recently edited note at the top |
| AC-013 | I edit an older note | I return to the list | that note moves to the top of the list as the most recently edited |
| AC-014 | I create a new note | I return to the list | the new note appears at the top as the most recently edited |

### US-007: Search notes by text

**Priority:** high

> As a person keeping private notes, I want to search across all my notes by text, so that I can find a note without scrolling the whole list.

| ID | Given | When | Then |
|---|---|---|---|
| AC-015 | I have notes containing various text | I enter a search term | the list shows only notes whose text matches the search term |
| AC-016 | I have an active search | I clear the search term | the full flat list of all notes is shown again, ordered by most recently edited |
| AC-017 | I enter a search term that matches no note | the search runs | an empty-result state is shown without error |

## EPIC-003: Local-only storage, platform and access

Notes are stored only in the browser on a single device (e.g. IndexedDB) with no server-side database and no cross-device sync. There is no login or account, the app is free with no payments, and it is delivered as a responsive web app for desktop and mobile browsers. The user has accepted that there is no backup/export/import and that clearing browser data loses the notes.

### US-008: Notes stored only in the browser on this device

**Priority:** critical

> As a person keeping private notes, I want my notes kept locally in the browser on my own device, so that they stay private and are available without any server.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I create or edit notes | they are saved | they are persisted in the browser's local storage (e.g. IndexedDB) on this device, with no server-side database involved |
| AC-019 | I have saved notes and then close the browser | I reopen the app in the same browser on the same device | my previously saved notes are still present |
| AC-020 | I use the app | I look for cross-device sync or cloud storage of my notes | no such feature exists, because notes are device-only and sync/cloud storage is out of scope |

### US-009: Accept data loss when browser data is cleared

**Priority:** medium

> As a person keeping private notes, I want to understand that my notes exist only on this device, so that I know they will be lost if I clear browser data and I accept that trade-off.

| ID | Given | When | Then |
|---|---|---|---|
| AC-021 | the app has no backup, export, or import feature | I look for a way to back up, export, or import my notes | no such option is available, by design |
| AC-022 | the notes are stored only in the browser | browser data for the site is cleared | the notes are lost and this is the accepted behaviour (no recovery is offered) |

### US-010: Use the app without any login or account

**Priority:** high

> As a person keeping private notes, I want to use the app with no login or account, so that I can start taking notes immediately without sign-up.

| ID | Given | When | Then |
|---|---|---|---|
| AC-023 | I open the app for the first time | the app loads | I can create and view notes immediately with no login, account, sign-up, or authentication of any kind |

### US-011: Use the app free of charge

**Priority:** medium

> As a person keeping private notes, I want to use the app completely free, so that I never have to pay to take notes.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | I use any feature of the app | I use it | no payment, billing, subscription, or paywall is presented at any point |

### US-012: Use the app on desktop and mobile browsers

**Priority:** high

> As a person keeping private notes, I want the app to work in a responsive layout on desktop and mobile browsers, so that I can use it comfortably on whatever device I have to hand.

| ID | Given | When | Then |
|---|---|---|---|
| AC-025 | I open the app in a desktop browser | the app loads | the layout adapts to the larger screen and all features (create, view, edit, delete, list, search) are usable |
| AC-026 | I open the app in a mobile browser | the app loads | the layout adapts to the small screen and all features remain usable, as a responsive web app rather than a native app |
<!-- sdlc:auto:end epics -->
