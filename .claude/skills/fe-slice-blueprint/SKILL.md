---
name: fe-slice-blueprint
description: >
  Canonical mold for how each piece of a cartera-frontend vertical slice is born —
  factory, domain Zod schema, port/gateway, use case, Server Action, HTTP gateway
  adapter, MobX store + Provider, page + View, story, client island, public API. Use when
  creating, scaffolding, stamping, or reviewing a slice/feature, use case, schema,
  Server Action, gateway, port, store, Provider, factory, page or story in the frontend.
  PT: "cria/monta/estampa/revisa uma slice/feature/usecase/schema/action/gateway/store/factory",
  "nova feature do front", "como nasce X no frontend". EN: "create/build/scaffold/review
  a frontend slice/use case/schema/server action/gateway/store/provider/factory".
  Loads a thin router; each template is read on demand from the routing table.
---

# fe-slice-blueprint

Stamp each piece in the correct shape before writing it; `fe-arch-guard` validates
boundaries afterward. **Read ONLY the template you need** — never load all of them.

## Routing table
| Piece | Template | One-liner |
| --- | --- | --- |
| Factory (DI root) | `templates/factory.md` | builds adapters, injects into use cases; `<slice>Factory()` |
| Domain schema (contract) | `templates/domain-schema.md` | Zod `.strict()` → `z.infer` type; single source |
| Port (gateway) | `templates/port.md` | interface the use case needs; in `domain/ports` |
| Use case | `templates/use-case.md` | class, `execute(input)`, constructor DI, no Next/fetch |
| Server Action | `templates/server-action.md` | `'use server'`; validate → factory → use case → revalidate |
| HTTP gateway adapter | `templates/gateway-http.md` | implements port via `server-client`; `.parse` response |
| MobX store + Provider | `templates/store-provider.md` | per-slice store, local Provider, `observer` |
| Page + View | `templates/rsc-page.md` | `app/**/page.tsx` only fetches → `<Name>View` with props in `ui/` |
| Story | `templates/story.md` | one story per state, examples parsed by the schema |
| Public API | `templates/index.md` | `index.ts` exports only the cross-feature surface |

## Order to stamp a new slice
domain-schema → port → use-case → gateway-http → factory → server-action →
rsc-page → story → store-provider (if interactive) → index. Tests by discernment (`fe-tests`):
only logic with a rule gets a unit spec, each Server Action gets one integration spec, and a
component that only draws has no test, only its story.

## Hard rules (full list: CLAUDE.md)
1 file = 1 export · domain pure · no singleton store · token server-only.
