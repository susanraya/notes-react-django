<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-08

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS

## Decision Outcome

Chosen option: AWS, because AWS S3 hosts the compiled React 19 assets and CloudFront delivers them over HTTPS to one person's browser at near-zero cost, which fits a free, no-payments, server-less product (US-011). It is the approved and only cloud option.

## Consequences

Static hosting means no server-side features at all, which is exactly the intended design; any dynamic capability later would need additional AWS services.
<!-- sdlc:auto:end adr -->