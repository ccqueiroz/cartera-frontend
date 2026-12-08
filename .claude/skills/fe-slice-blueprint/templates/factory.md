# Factory (composition root, DI)

Builds adapters and injects them into use cases. The only place that knows the slice's concrete classes.

```ts
// features/<slice>/<slice>.factory.ts
import { handleResponseGateway } from '@/shared/kernel/handle-response';
import { <Slice>GatewayHttp } from './infra/gateways/<slice>.gateway.http';
import { Create<Slice>UseCase } from './application/create-<slice>.usecase';
import { List<Slice>UseCase } from './application/list-<slice>.usecase';

export function <slice>Factory() {
  const gateway = <Slice>GatewayHttp.create();          // infra/gateways — server-only
  return {
    list<Slice>UseCase: new List<Slice>UseCase(handleResponseGateway, gateway),
    create<Slice>UseCase: new Create<Slice>UseCase(handleResponseGateway, gateway),
  };
}
```

Checklist: returns wired use cases · adapters created here and nowhere else · no Next/fetch/cookie logic · one factory per slice.
