<!-- sdlc:auto:start adr -->
# ADR-0002: Use Django 5.1 for Backend

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Django 5.1

## Decision Outcome

Chosen option: Django 5.1, because Django 5.1 is the product owner's approved backend layer and is named here to honour that choice. In this design it is not deployed or invoked at runtime because the app is intentionally local-only with no server (US-008, NFR-001) and is delivered as static assets; there is no API or server-side processing to run.

## Consequences

Naming an unused backend layer is purely to satisfy the approved stack; it adds no runtime cost because nothing server-side is deployed. If a future requirement introduces sync, Django 5.1 would become the real backend.
<!-- sdlc:auto:end adr -->