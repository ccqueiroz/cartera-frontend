# HTTP gateway adapter (server-only)

Implements the port via `shared/http/server-client`. Validates the backend response with the slice schema.

```ts
// features/<slice>/infra/gateways/<slice>.gateway.http.ts
import 'server-only';
import { serverFetch } from '@/shared/http/server-client';
import { <slice>Schema } from '../../domain/<slice>.schema';
import type { <Slice>Gateway } from '../../domain/ports/<slice>.gateway';
import type { Create<Slice>Input } from '../../domain/<slice>.schema';

export class <Slice>GatewayHttp implements <Slice>Gateway {
  static create() { return new <Slice>GatewayHttp(); }

  async list() {
    const res = await serverFetch('/<slice>/list-all');
    return { success: res.ok, data: <slice>Schema.array().parse(await res.json()) };
  }

  async create(input: Create<Slice>Input) {
    const res = await serverFetch('/<slice>/create', {
      method: 'POST', body: JSON.stringify(input),
    });
    return { success: res.ok, data: <slice>Schema.parse(await res.json()) };
  }
}
```

Checklist: `import 'server-only'` · uses `serverFetch` (token + refresh handled there) · `.parse` the response (drift = error) · implements the port · no React.
