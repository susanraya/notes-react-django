# Data Model

<!-- sdlc:auto:start entities -->
### note

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | string (uuid) | True | — | False |
| body | text (plain text) | False | — | False |
| created_at | number (epoch ms) | False | — | False |
| updated_at | number (epoch ms) | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
_No relationships recorded._
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  note {
    string__uuid_ id PK
    text__plain_text_ body
    number__epoch_ms_ created_at
    number__epoch_ms_ updated_at
  }
```
<!-- sdlc:auto:end er-diagram -->
