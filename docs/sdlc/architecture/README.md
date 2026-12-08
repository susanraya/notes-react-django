# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-001 · approved · source: architecture:summary

Approved architecture (v1) for a single-person, local-only notes web app that runs entirely in the browser with no login, payments, or server runtime.

Stack: React 19 frontend delivered as static assets from AWS S3 behind CloudFront. All note operations (create, view, edit, delete, list most-recently-edited-first, search) run entirely client-side and persist in the browser's IndexedDB on one device. There is no server-side database or API. Rationale: matches the confirmed local-only decision and NFR-001 (privacy), and keeps hosting cost to pennies.

**Related:** US-008, US-011, US-012

### ARCH-002 · approved · source: architecture:component:spa

The Notes React SPA is the entire application, implemented in React 19.

Renders the note list, note editor, and search UI, and performs all create/view/edit/delete/order/search logic in the browser. No server calls are made for any of this logic.

**Related:** US-008, US-012

### ARCH-003 · approved · source: architecture:component:local_store

Browser IndexedDB (via Dexie) is the sole persistence layer, scoped to one device.

Client-side persistence of all notes on this one device via IndexedDB, so notes survive closing and reopening the browser. No server is involved in storage, consistent with the local-only, no-login design and NFR-001 (privacy).

**Related:** US-008, NFR-001

### ARCH-004 · approved · source: architecture:component:static_hosting

AWS S3 + CloudFront deliver the compiled React SPA assets over HTTPS; no dynamic data is served.

Static hosting layer: S3 holds compiled React 19 static assets, CloudFront provides HTTPS/CDN edge delivery to the user's browser. Serves no dynamic data and has no server-side processing.

**Related:** US-011

### ARCH-005 · approved · source: architecture:critical_path:create_or_edit_note

Critical path for creating or editing a plain-text note.

User types plain text and saves. The SPA writes the note to IndexedDB with an updated timestamp so it rises to the top of the list. Empty notes are handled consistently without error. No formatting, attachments, images, or checklists are offered — plain text only.

**Related:** US-001, US-002

### ARCH-006 · approved · source: architecture:critical_path:list_and_search

Critical path for listing notes most-recently-edited-first with text search.

The SPA loads all notes from IndexedDB, orders them by updated_at descending, and filters by the search term when one is entered. Clearing the term restores the full ordered list. A non-matching search term shows an empty-result state without error.

**Related:** US-003, US-004, US-005

### ARCH-007 · approved · source: architecture:entity:note

The single data entity in the system is the note, stored entirely in IndexedDB.

Fields: id, body, created_at, updated_at. No other entities exist; there is no user, account, or server-side record of any kind.

**Related:** US-001, US-002, US-003

### ARCH-008 · approved · source: architecture:deployment_nodes

Two deployment nodes deliver the static SPA: an S3 bucket and a CloudFront distribution.

SPA static bucket: AWS S3 static website hosting, private, used as the CloudFront origin, hosting compiled React 19 static assets. CloudFront distribution: AWS CloudFront provides HTTPS/CDN edge delivery of those static assets. No dynamic/server deployment nodes exist.

**Related:** US-011

### ARCH-009 · approved · source: architecture:technology_decision:frontend

React 19 is the approved frontend technology, chosen over Vue and Svelte.

React 19 builds the full self-contained, responsive SPA that runs every feature on the device and talks to IndexedDB for local storage. The repository is scaffolded against React 19.

**Related:** US-008, US-012

### ARCH-010 · approved · source: architecture:technology_decision:backend

Django 5.1 is named as the organization's approved backend layer but is not deployed or invoked at runtime.

Django 5.1 is recorded to honour the product owner's approved backend choice, but in this design there is no API or server-side processing to run: the app is intentionally local-only with no server. No alternatives were considered (none listed).

**Related:** US-008, NFR-001

### ARCH-011 · approved · source: architecture:technology_decision:database

PostgreSQL 16 is named as the approved database layer but is not actually used by this app.

Per the confirmed local-only decision, all note data stays in the browser's IndexedDB on the one device and nothing is sent to or kept on a server; PostgreSQL 16 is restated only to reflect the organization's approved database layer. No alternatives were considered (none listed).

**Related:** US-008, NFR-001

### ARCH-012 · approved · source: architecture:technology_decision:cloud

AWS is the approved and only cloud option, used solely for static asset hosting.

AWS S3 hosts the compiled React 19 assets and CloudFront delivers them over HTTPS to one person's browser at near-zero cost, fitting a free, no-payments, server-less product. No alternatives were considered (none listed).

**Related:** US-011
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| spa | Notes React SPA | React 19 | The entire application: renders the note list, note editor and search, and performs all create/view/edit/delete/order/search logic in the browser. | local_store, static_hosting |
| local_store | Browser IndexedDB store | IndexedDB (via Dexie) | Client-side persistence of all notes on this one device via IndexedDB, so notes survive closing and reopening the browser with no server involved. | — |
| static_hosting | AWS static hosting (S3 + CloudFront) | AWS S3 + CloudFront | Delivers the compiled React SPA assets over HTTPS to the user's browser. Serves no dynamic data. | spa |

```mermaid
graph TD
  c_spa["Notes React SPA"]
  c_local_store["Browser IndexedDB store"]
  c_static_hosting["AWS static hosting (S3 + CloudFront)"]
  c_spa --> c_local_store
  c_spa --> c_static_hosting
  c_static_hosting --> c_spa
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Create or edit a plain-text note

User types plain text and saves. The SPA writes the note to IndexedDB with an updated timestamp so it rises to the top of the list. Empty notes are handled consistently without error. No formatting, attachments, images or checklists are offered (plain text only).

- **Components:** spa, local_store
- **Modules:** NoteEditor, notesRepository, db
- **Key functions:** saveNote(id, body), touchUpdatedAt(note), isEmpty(body)

```mermaid
sequenceDiagram
  participant U as User
  participant E as NoteEditor
  participant R as notesRepository
  participant DB as IndexedDB
  U->>E: Type plain text and save
  E->>E: Trim and check if empty
  E->>R: saveNote(id, body)
  R->>DB: put note with updated_at = now
  DB-->>R: ok
  R-->>E: saved note
  E-->>U: Note appears at top of list
```

### List ordered by most recently edited with text search

The SPA loads all notes from IndexedDB, orders them by updated_at descending, and filters by the search term when one is entered. Clearing the term restores the full ordered list, and a non-matching term shows an empty-result state without error.

- **Components:** spa, local_store
- **Modules:** NoteList, SearchBar, notesRepository
- **Key functions:** listNotes(), searchNotes(term), orderByUpdatedDesc(notes)

```mermaid
sequenceDiagram
  participant U as User
  participant S as SearchBar
  participant L as NoteList
  participant R as notesRepository
  participant DB as IndexedDB
  U->>S: Enter search term
  S->>R: searchNotes(term)
  R->>DB: read all notes
  DB-->>R: notes
  R->>R: filter by term then order by updated_at desc
  R-->>L: matching notes or empty
  L-->>U: Show filtered list or empty-result state
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA static bucket | AWS S3 (static website hosting, private, origin for CloudFront) | Compiled React 19 static assets | Serverless object storage, no capacity planning | dev |
| CloudFront distribution | AWS CloudFront (HTTPS/CDN) | Edge delivery of static assets | Globally distributed edge, auto-scaled by AWS | dev |

| Source | Target | Protocol |
|---|---|---|
| CloudFront distribution | SPA static bucket | HTTPS (origin access) |

```mermaid
graph LR
  n_SPA_static_bucket["SPA static bucket<br/>AWS S3 (static website hosting, private, origin for CloudFront)"]
  n_CloudFront_distribution["CloudFront distribution<br/>AWS CloudFront (HTTPS/CDN)"]
  n_CloudFront_distribution -->|"HTTPS (origin access)"| n_SPA_static_bucket
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | Django 5.1 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
