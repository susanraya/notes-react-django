# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-001 · approved · source: architecture:summary

Approved single-person, local-only notes web app running entirely in the browser; React 19 SPA served as static assets from S3/CloudFront, with all note data in browser IndexedDB on one device.

Version 1, status approved. There is no login, no payments, no server runtime, and no server-side database. Django 5.1 and PostgreSQL 16 are named as the approved backend/database layers but, per the product owner's confirmed local-only decision, are not instantiated or used at runtime -- all data stays in IndexedDB and nothing is sent to any server. This design is stated to match NFR-001 (privacy) and to keep hosting cost to pennies.

**Related:** US-008, US-011, US-012

### ARCH-COMP-SPA · approved · source: architecture:components:spa

The Notes React SPA (React 19) is the entire application.

Renders the note list, note editor and search, and performs all create/view/edit/delete/order/search logic in the browser.

**Related:** US-001, US-002, US-003, US-004, US-005, US-006, US-007, US-008, US-012

### ARCH-COMP-LOCAL-STORE · approved · source: architecture:components:local_store

Browser IndexedDB store (via Dexie) provides client-side persistence.

Client-side persistence of all notes on this one device via IndexedDB, so notes survive closing and reopening the browser with no server involved.

**Related:** US-008

### ARCH-COMP-STATIC-HOSTING · approved · source: architecture:components:static_hosting

AWS static hosting (S3 + CloudFront) delivers the compiled SPA assets.

Delivers the compiled React SPA assets over HTTPS to the user's browser. Serves no dynamic data.

**Related:** US-011

### ARCH-PATH-CREATE-EDIT · approved · source: architecture:critical_paths:create_or_edit

Critical path for creating or editing a plain-text note.

User types plain text and saves. The SPA writes the note to IndexedDB with an updated timestamp so it rises to the top of the list. Empty notes are handled consistently without error. No formatting, attachments, images or checklists are offered (plain text only).

**Related:** US-001, US-002, US-003

### ARCH-PATH-LIST-SEARCH · approved · source: architecture:critical_paths:list_and_search

Critical path for listing notes most-recently-edited first with text search.

The SPA loads all notes from IndexedDB, orders them by updated_at descending, and filters by the search term when one is entered. Clearing the term restores the full ordered list, and a non-matching term shows an empty-result state without error.

**Related:** US-006, US-007

### ARCH-ENTITY-NOTE · approved · source: architecture:entities:note

Single data entity: note, with fields id, body, created_at, updated_at.

The only entity in the system. Fields: id, body, created_at, updated_at. Stored entirely client-side in IndexedDB; no server-side schema exists for it.

**Related:** US-001, US-002, US-003, US-004, US-005, US-006, US-007

### ARCH-DEPLOY-S3 · approved · source: architecture:deployment_nodes:spa_static_bucket

SPA static bucket: AWS S3 private static website hosting, origin for CloudFront.

AWS S3 (static website hosting, private, origin for CloudFront) hosts compiled React 19 static assets.

**Related:** US-011

### ARCH-DEPLOY-CLOUDFRONT · approved · source: architecture:deployment_nodes:cloudfront_distribution

CloudFront distribution provides HTTPS/CDN edge delivery of static assets.

AWS CloudFront (HTTPS/CDN) handles edge delivery of the static assets served from the S3 origin.

**Related:** US-011

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decisions:frontend

Approved frontend technology: React 19 (alternatives considered: Vue, Svelte).

React 19 builds the full self-contained, responsive SPA that runs every feature on the device and talks to IndexedDB for local storage. It is the approved frontend layer and the repository is scaffolded against React 19.

**Related:** US-008, US-012

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decisions:backend

Django 5.1 is named as the approved backend layer but is not deployed or invoked at runtime.

Django 5.1 (no alternatives considered) is the product owner's approved backend layer, named here to honour that choice. In this design it is not deployed or invoked at runtime because the app is intentionally local-only with no server (per US-008 and NFR-001) and is delivered as static assets; there is no API or server-side processing to run.

**Related:** US-008

### ARCH-TECH-DB · approved · source: architecture:technology_decisions:database

PostgreSQL 16 is named as the approved database layer but is not actually used by the app.

PostgreSQL 16 (no alternatives considered) is the approved database layer and is restated here. Per the confirmed decision it is not actually used by this app -- all note data stays in the browser's IndexedDB on the one device and nothing is sent to or kept on a server (per US-008 and NFR-001).

**Related:** US-008

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions:cloud

Approved cloud provider: AWS, using S3 + CloudFront.

AWS (no alternatives considered) is the approved and only cloud option. AWS S3 hosts the compiled React 19 assets and CloudFront delivers them over HTTPS to one person's browser at near-zero cost, which fits a free, no-payments, server-less product.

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
