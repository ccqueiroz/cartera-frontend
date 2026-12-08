---
name: fe-arch-guard
description: >
  Validates the cartera-frontend vertical-slice boundaries. Use when reviewing or
  creating frontend code, before committing, or when asked to check architecture,
  dependencies, cycles, imports between features, RSC/'use client' placement, MobX
  singletons, or leakage of Next/fetch/cookies into domain/application.
  PT: "checa/valida a arquitetura do front", "tem ciclo?", "import entre features",
  "vazou fetch/cookie no domínio?", "antes de commitar". EN: "check/validate frontend
  architecture/boundaries/dependencies/cycles". Runs dependency-cruiser + ESLint
  boundaries and interprets the violations.
---

# fe-arch-guard

Enforcement lives in CI (versioned), not in memory. This skill runs the checks and explains failures.

## Boundary rules (the wall)
1. `features/<a>` ✗→ `features/<b>` internal paths. Allowed: `shared/*` and the other slice's `index.ts`.
2. `domain/`, `application/` ✗→ `next/*`, `fetch`, `cookies`, `react`, `mobx`.
3. `shared/*` ✗→ `features/*`. `shared/kernel` ✗→ anything (leaf).
4. `infra/gateways/*` must `import 'server-only'`.
5. No module-level store singleton (`export const x = new Store()`).
6. `'use client'` only in `ui/`/`stores/` consumers; Server Actions only in `actions/` (`'use server'`).
7. 1 file = 1 export; `no-explicit-any` in production (off for `*.spec.ts`).

## How to check
```bash
yarn dlx dependency-cruiser src --config .dependency-cruiser.js   # edges + cycles
yarn lint                                                          # eslint boundaries + quality
```

## Interpreting violations
- `dependency-cruiser` cross-feature edge → wrong boundary: extract to `shared` or compose at the route.
- cycle → two features need each other → same slice, or a shared concept both consume.
- `server-only` import error in a client path → data-access leaked into the client; move it to `infra/gateways`.

> TODO: ship `.dependency-cruiser.js` + `eslint-plugin-boundaries` config to the repo so this runs in CI.
