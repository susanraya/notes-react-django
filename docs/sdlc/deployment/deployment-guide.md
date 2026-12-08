# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA static bucket | AWS S3 (static website hosting, private, origin for CloudFront) | Compiled React 19 static assets | Serverless object storage, no capacity planning | dev |
| CloudFront distribution | AWS CloudFront (HTTPS/CDN) | Edge delivery of static assets | Globally distributed edge, auto-scaled by AWS | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
_Not deployed yet._
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_SPA_static_bucket["SPA static bucket<br/>AWS S3 (static website hosting, private, origin for CloudFront)"]
  n_CloudFront_distribution["CloudFront distribution<br/>AWS CloudFront (HTTPS/CDN)"]
  n_CloudFront_distribution -->|"HTTPS (origin access)"| n_SPA_static_bucket
```
<!-- sdlc:auto:end topology -->
