# validate-input (boundary helper)

```ts
// shared/security/validate-input.ts
import type { ZodType } from 'zod';

export function validateInput<T>(schema: ZodType<T>, raw: unknown): T {
  // The schema must be .strict() — unknown keys are rejected (anti mass-assignment).
  return schema.parse(raw);
}
```

Rule: every Server Action calls this before the use case. The schema must be `.strict()`.
