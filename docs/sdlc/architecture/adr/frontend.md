<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because React 19 builds the full self-contained, responsive SPA that runs every feature on the device and talks to IndexedDB for local storage (US-008, US-012). It is the approved frontend layer and the repository is scaffolded against React 19.

## Consequences

A SPA framework is slightly heavier than hand-written vanilla JS for such a small app, but it gives maintainable components for the list, editor and search and clean responsive layout.
<!-- sdlc:auto:end adr -->