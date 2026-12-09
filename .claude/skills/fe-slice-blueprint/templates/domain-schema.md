# Domain schema (contract — single source)

Hand-written Zod, `.strict()`. Type via `z.infer`. The same schema validates Action input and the backend response.

```ts
// features/<slice>/domain/<slice>.schema.ts
import { z } from 'zod';

export const <slice>Schema = z.object({
  id: z.string().uuid(),
  // ...fields
}).strict();
export type <Slice>Dto = z.infer<typeof <slice>Schema>;

export const create<Slice>Schema = <slice>Schema.omit({ id: true }).strict();
export type Create<Slice>Input = z.infer<typeof create<Slice>Schema>;
```

Checklist: `.strict()` always · type via `z.infer` (no hand-written duplicate) · no Next imports · lives in `domain/`.
