<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16

## Decision Outcome

Chosen option: PostgreSQL 16, because PostgreSQL 16 is the approved database layer and is restated here. Per the confirmed decision it is not actually used by this app — all note data stays in the browser's IndexedDB on the one device and nothing is sent to or kept on a server (US-008, NFR-001).

## Consequences

Keeping an unused database named adds no operational footprint since no instance is provisioned; the trade-off (accepted) is that notes are device-only with no server copy and no recovery if browser data is cleared (NFR-004).
<!-- sdlc:auto:end adr -->