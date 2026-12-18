---
name: fe-arch-guard
description: >
  Validates the cartera-frontend vertical-slice boundaries. Use when reviewing or
  creating frontend code, before committing, or when asked to check architecture,
  dependencies, imports between features, RSC/'use client' placement, MobX
  singletons, or leakage of Next/fetch/cookies into domain/application.
  PT: "checa/valida a arquitetura do front", "import entre features",
  "vazou fetch/cookie no domínio?", "antes de commitar". EN: "check/validate frontend
  architecture/boundaries/dependencies". Runs the lint (eslint-plugin-boundaries)
  and interprets the violations.
---

# fe-arch-guard

Enforcement lives in the lint (versioned, run in CI), not in memory. This skill runs the check and explains failures.

## The wall, enforced by `eslint-plugin-boundaries` inside `yarn lint` (`eslint.config.mjs`)
1. `features/<a>` ✗→ `features/<b>` past its `index.ts` (a near name such as `features/<b>/indexes.ts` included). Allowed: `shared/*` and the other slice's `index.ts`.
2. `features/*/domain/`, `features/*/application/` ✗→ `next`, `next/*`, `react`, `mobx` (so `cookies` from `next/headers` too).
3. `shared/*` ✗→ `features/*`.

## Checked in review, outside the lint
4. `domain/`, `application/` never call `fetch`.
5. `shared/kernel` ✗→ anything (leaf).
6. `infra/gateways/*` must `import 'server-only'`.
7. No module-level store singleton (`export const x = new Store()`).
8. `'use client'` only in `ui/`/`stores/` consumers; Server Actions only in `actions/` (`'use server'`).
9. 1 file = 1 export; no `any` in production code.

## How to check
```bash
yarn lint   # ESLint (eslint-config-next + boundaries), then prettier --check
```

## Interpreting violations
- `boundaries/dependencies` from a feature to another feature → import its `index.ts`, compose at the route, or move the concept to `shared` when the 2nd consumer appears.
- `boundaries/dependencies` from `shared` to a feature → the concept belongs in `shared`, or the composition belongs in `app/`.
- `boundaries/dependencies` from `domain`/`application` to `next`, `react` or `mobx` → move that code to `infra/`, `actions/`, `ui/` or `stores/`, behind a port when the use case needs it.
- `server-only` import error in a client path → data-access leaked into the client; move it to `infra/gateways`.
