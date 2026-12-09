# CLAUDE.md — cartera-frontend

Thin index. **Read before writing code.** The bulk lives in repo-scoped skills (auto-loaded on demand) — this file holds only the principle, inviolable rules, folder map, and pointers.

Principle: **Server owns data. MobX owns interaction. Next owns cache.**

## Stack
Next 16 (App Router) · React 19.2 · RSC-first · TS strict · MobX (client only) · Zod (contract + boundary) · RHF · Server Actions · shadcn/Tailwind. `react-query` = exception (client-heavy UX only).

## Inviolable rules
1. A feature never imports another feature (only `shared` + the other slice's `index.ts`).
2. External dependency → port in `domain/ports` + adapter injected in the factory.
3. `domain`/`application` know nothing about Next/fetch/cookies/React.
4. `actions` is the mutation boundary: `validateInput` (Zod `.strict()`) → use case via factory.
5. No duplicated state: server state never in MobX; MobX never holds backend data.
6. MobX only in Client Components — never RSC, never a module-level singleton.
7. Credentials server-side only (httpOnly cookies); tokens never reach the browser.

## Folder map
`features/<slice>/` { factory · index (public API) · domain (schema + ports) · application · infra (gateways/storage/schemas/validators) · actions · stores · ui }
`shared/` { security · kernel · contracts · http/server-client · auth/session.server · ui · components · hooks · lib }
`app/` = App Router only (thin): layout · middleware · (public)/ · (private)/.

## State layers
server (Next: RSC + Actions, no MobX) · client (MobX, per-slice Provider) · form (RHF + Zod → Action).

## Where the detail lives — skills (auto-trigger when relevant)
- Build/review any slice piece → **`fe-slice-blueprint`**
- Check boundaries / before commit → **`fe-arch-guard`**
- Server Action / middleware / cookie / input → **`fe-security-core`**
- Filters / modals / stores / anti prop-drilling → **`fe-state-mobx`**
- Zod schema / DTO / cross-feature contract → **`fe-contracts`**

Deferred: route/URL conventions · slice roadmap (story-driven) · ADR.
