# Use case (interactor)

Single responsibility, `execute(input)`. Constructor DI. No Next, no fetch.

```ts
// features/<slice>/application/create-<slice>.usecase.ts
import type { HandleResponseGateway } from '@/shared/kernel/handle-response';
import type { <Slice>Gateway } from '../domain/ports/<slice>.gateway';
import type { Create<Slice>Input } from '../domain/<slice>.schema';

export class Create<Slice>UseCase {
  constructor(
    private readonly handleResponse: HandleResponseGateway,
    private readonly gateway: <Slice>Gateway,
  ) {}

  execute(input: Create<Slice>Input) {
    return this.handleResponse.execute(() => this.gateway.create(input));
  }
}
```

Checklist: class + `execute` · deps by constructor (ports, not concretes) · no Next/fetch/cookie · a `*.spec.ts` when it holds a rule (`fe-tests`).
