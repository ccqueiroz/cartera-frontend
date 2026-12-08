# Server Action (controller)

Role: mutation boundary. Validate → resolve use case via factory → revalidate cache. Thin.

```ts
// features/<slice>/actions/<verb>-<slice>.ts
'use server'
import { revalidatePath } from 'next/cache';
import { validateInput } from '@/shared/security/validate-input';
import { <slice>Factory } from '../<slice>.factory';
import { create<Slice>Schema } from '../domain/<slice>.schema';

export async function create<Slice>Action(raw: unknown) {
  const input = validateInput(create<Slice>Schema, raw);   // Zod .strict()
  const result = await <slice>Factory().create<Slice>UseCase.execute(input);
  if (result.success) revalidatePath('/<slice>s');
  return result;                       // Result/Either — { success, data, error }
}
```

Checklist: `'use server'` present · input validated before the use case · no fetch/cookie logic here (lives in the gateway) · revalidate on success · returns Result, never throws.
