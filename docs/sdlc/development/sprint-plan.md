# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Stand up local IndexedDB storage and deliver create, view, delete and the flat note list, plus the no-login/no-payment/no-backup baseline behaviours

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Create a plain-text note | 5 | frontend-agent | US-008 |
| US-002 | Story | View a note's full text | 2 | frontend-agent | US-001 |
| US-004 | Story | Delete a note | 2 | frontend-agent | US-001 |
| US-005 | Story | See all notes in a single flat list | 3 | frontend-agent | US-001 |
| US-008 | Story | Notes stored only in the browser on this device | 5 | frontend-agent | — |
| US-009 | Story | Accept data loss when browser data is cleared | 1 | frontend-agent | US-008 |
| US-010 | Story | Use the app without any login or account | 1 | frontend-agent | — |
| US-011 | Story | Use the app free of charge | 1 | frontend-agent | — |

## Sprint 2: Sprint 2

Add edit-driven recency ordering, text search, and a responsive layout pass across all screens

Capacity: 20 points · Committed: 13

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-003 | Story | Edit an existing note | 3 | frontend-agent | US-001, US-002 |
| US-006 | Story | List ordered by most recently edited | 2 | frontend-agent | US-005, US-003 |
| US-007 | Story | Search notes by text | 3 | frontend-agent | US-005 |
| US-012 | Story | Use the app on desktop and mobile browsers | 5 | frontend-agent | US-001, US-002, US-003, US-004, US-005, US-007 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
