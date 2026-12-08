---
name: fe-contracts
description: >
  Contract strategy for the cartera-frontend. Use when defining or reviewing a Zod
  schema, a DTO/type, the response shape from the backend, or deciding where a shared
  type lives (feature vs cross-feature). Each repo owns its own contract; no codegen.
  PT: "schema/contrato/dto", "tipo da resposta do backend", "onde mora esse tipo",
  "primitivo cross-feature", "envelope/ListParams", "drift com o backend". EN: "zod
  schema/contract/dto", "backend response type", "cross-feature primitive", "drift".
---

# fe-contracts

Each repo owns its own contract (FE and BE separate; no codegen, no shared package).

## Single source = Zod
- Hand-written `<x>.schema.ts` per feature → type via `z.infer` (no duplicate hand-written type).
- The same schema validates BOTH Action input AND the backend response (in `infra/gateways`, via `.parse`).
- Drift between FE and BE surfaces as a parse error in integration tests, not in production.

## Where a type lives
| Scope | Location |
| --- | --- |
| Used by 1 feature | `features/<d>/domain/<x>.schema.ts` |
| Cross-feature primitive | `shared/contracts` (envelope, `PaginatedResult<T>`, `ListParams`) |
| Domain enums / value objects | `shared/kernel` (`ErrorCode` + catalog, `Money`, `DateRange`) |

## Promotion rule
A feature-owned type moves to `shared` only when the **2nd** consumer appears — in the story that introduces it. No premature centralization.

## Cross-feature consumption
Import another slice's type from its public `index.ts`, never a deep internal path.
