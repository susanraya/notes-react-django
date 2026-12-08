# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Core epic covering creating, viewing, editing and deleting plain-text notes with no rich formatting, attachments, images or checklists.

Goal: deliver the core single-user, no-login note lifecycle (create, open/read full text, edit, delete) on a single device. Notes are explicitly plain text only -- rich-text formatting, attachments, images, and checklists are out of scope by assumption, to be respected throughout implementation.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Epic covering presentation of all notes in a single flat list ordered by recency, plus text search.

Goal: present all notes in one flat list (no folders, tags, categories, or pinning) ordered by most recently edited first, and let the user search across all notes by text. Organisation is handled solely via recency ordering and search -- absence of folders/tags/categories/pinning is an explicit assumption carried into this epic.

**Related:** US-005, US-006, US-007

### EPIC-003 · approved · source: planning:EPIC-003

Epic covering local-only browser storage, no login/payment, no backup/export, and responsive desktop/mobile delivery.

Goal: store notes only in the browser on a single device (e.g. IndexedDB) with no server-side database and no cross-device sync; require no login or account; charge no payment; accept no backup/export/import and that clearing browser data loses notes; and deliver as a responsive web app usable on desktop and mobile browsers.

**Related:** US-008, US-009, US-010, US-011, US-012

### SPRINT-1 · approved · source: planning:Sprint 1

First sprint (capacity 20) stands up local IndexedDB storage and delivers create, view, delete and the flat note list, plus the no-login/no-payment/no-backup baseline behaviours.

Goal: 'Stand up local IndexedDB storage and deliver create, view, delete and the flat note list, plus the no-login/no-payment/no-backup baseline behaviours.' Capacity: 20 points. Stories matched to this goal by description: US-001 Create a plain-text note (5 pts, frontend-agent), US-002 View a note's full text (2 pts, frontend-agent), US-004 Delete a note (2 pts, frontend-agent), US-005 See all notes in a single flat list (3 pts, frontend-agent), US-008 Notes stored only in the browser on this device (5 pts, frontend-agent), US-009 Accept data loss when browser data is cleared (1 pt, frontend-agent), US-010 Use the app without any login or account (1 pt, frontend-agent), US-011 Use the app free of charge (1 pt, frontend-agent). Per-sprint item assignment was not explicitly tabulated in the plan input; this grouping is inferred from matching story topics to the stated sprint goal text.

**Related:** US-001, US-002, US-004, US-005, US-008, US-009, US-010, US-011

### SPRINT-2 · approved · source: planning:Sprint 2

Second sprint (capacity 20) adds edit-driven recency ordering, text search, and a responsive layout pass across all screens.

Goal: 'Add edit-driven recency ordering, text search, and a responsive layout pass across all screens.' Capacity: 20 points. Stories matched to this goal by description: US-003 Edit an existing note (3 pts, frontend-agent), US-006 List ordered by most recently edited (2 pts, frontend-agent), US-007 Search notes by text (3 pts, frontend-agent), US-012 Use the app on desktop and mobile browsers (5 pts, frontend-agent). Per-sprint item assignment was not explicitly tabulated in the plan input; this grouping is inferred from matching story topics to the stated sprint goal text.

**Related:** US-003, US-006, US-007, US-012
<!-- sdlc:auto:end narrative -->
