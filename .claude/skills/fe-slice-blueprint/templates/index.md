# Public API (`index.ts`)

The only surface other slices may import. Re-export the cross-feature types/actions; keep internals private.

```ts
// features/<slice>/index.ts
export type { <Slice>Dto } from './domain/<slice>.schema';
export { create<Slice>Action } from './actions/create-<slice>';
// do NOT export: use cases, gateways, stores, factory internals
```

Checklist: only the public surface · no deep internal exports · other slices import from here, never from internal paths.
