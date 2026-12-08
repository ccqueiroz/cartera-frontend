# Port (gateway interface)

What the use case needs from the outside. The domain owns it; infra implements it.

```ts
// features/<slice>/domain/ports/<slice>.gateway.ts
import type { <Slice>Dto, Create<Slice>Input } from '../<slice>.schema';
import type { HandleResponseDto } from '@/shared/contracts/envelope';

export interface <Slice>Gateway {
  list(): Promise<HandleResponseDto<<Slice>Dto[]>>;
  create(input: Create<Slice>Input): Promise<HandleResponseDto<<Slice>Dto>>;
}
```

Checklist: interface only · domain types in/out (no `fetch`/`Response`) · named `*.gateway.ts` · in `domain/ports`.
