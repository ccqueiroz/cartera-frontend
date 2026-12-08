---
name: fe-state-mobx
description: >
  Client UI state for the cartera-frontend with MobX, per slice. Use when adding or
  reviewing filters, modals, table selection, drafts, a store, a Provider, the
  observer wrapper, or when fixing prop drilling of UI state.
  PT: "estado de UI", "filtro/modal/seleção/draft", "store mobx", "provider do slice",
  "observer", "evitar prop drilling". EN: "UI state", "mobx store", "slice provider",
  "observer", "avoid prop drilling". Pattern detail + store-provider template.
---

# fe-state-mobx

MobX owns interaction, never server data. Per slice, client only.

## Rules
1. Store holds UI state only (filters, modals, selection, drafts) — never backend data.
2. Never a module-level singleton (`export const x = new Store()`) — leaks across requests on the server.
3. Instantiate via `useMemo` inside a **local** Provider (slice-scoped Context), never a global app Context.
4. Read with `observer()` from `mobx-react-lite`.
5. Initial render comes from RSC props; MobX activates interaction afterward.

## Anti prop-drilling (the toolkit)
- **Composition** for server data: RSC injects `children`/slots; data descends ≤1 level.
- **Slice Provider** for shared UI state: any client component in the slice reads the store via `useXStore()`.
- **Compound components** for tightly-coupled groups (table+row, form+fields).

## Template
- `templates/store-provider.md` — store + local Provider + `observer` consumer.

> The shell modal is cross-cutting: one instance via a Provider at the app shell, NOT a module singleton.
