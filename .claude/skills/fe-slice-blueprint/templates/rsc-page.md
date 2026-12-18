# Page + View (+ client island)

The page is `app/**/page.tsx`: a Server Component that only fetches and passes props. The
`<Name>View` in `features/<slice>/ui/` draws from props, so its story needs no backend.
Server data descends ≤1 level; UI state comes from the Provider.

```tsx
// app/<route>/page.tsx   (Server Component: only fetches)
import { <slice>Factory, <Name>View } from '@/features/<slice>';

export default async function <Name>Page() {
  const { data } = await <slice>Factory().list<Slice>UseCase.execute();   // server-only
  return <<Name>View rows={data} />;
}
```

```tsx
// features/<slice>/ui/<Name>View.tsx   (Server Component: draws from props)
import { <Slice>Provider } from './<Slice>Provider';
import { <Slice>Table } from './<Slice>Table';
import type { <Slice>Dto } from '../domain/<slice>.schema';

export function <Name>View({ rows }: { rows: <Slice>Dto[] }) {
  return (
    <<Slice>Provider>
      <<Slice>Table rows={rows} />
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

Checklist: `page.tsx` never has `'use client'` and only fetches · the factory and the View reach
the page through the slice `index.ts` · the View takes props and has a story per state
(`templates/story.md`) · island reads store via hook, server data via props · no `fetch` in
`useEffect`.
