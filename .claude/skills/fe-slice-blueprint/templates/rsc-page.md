# RSC page + client island

Server fetch → props → slice Provider → island. Server data descends ≤1 level; UI state comes from the Provider.

```tsx
// features/<slice>/ui/<Slice>Page.tsx   (Server Component)
import { <slice>Factory } from '../<slice>.factory';
import { <Slice>Provider } from './<Slice>Provider';
import { <Slice>Table } from './<Slice>Table';

export default async function <Slice>Page() {
  const { data } = await <slice>Factory().list<Slice>UseCase.execute();   // server-only
  return (
    <<Slice>Provider>
      <<Slice>Table rows={data} />
    </<Slice>Provider>
  );
}
```

```tsx
// features/<slice>/ui/<Slice>Table.tsx   (Client island)
'use client';
import { observer } from 'mobx-react-lite';
import { use<Slice>Store } from './<Slice>Provider';
import type { <Slice>Dto } from '../domain/<slice>.schema';

export const <Slice>Table = observer(function <Slice>Table({ rows }: { rows: <Slice>Dto[] }) {
  const store = use<Slice>Store();   // UI state
  return null; // rows = server data via props
});
```

Checklist: page is RSC (no `'use client'`) · awaits factory use case · island reads store via hook, server data via props · no `fetch` in `useEffect`.
