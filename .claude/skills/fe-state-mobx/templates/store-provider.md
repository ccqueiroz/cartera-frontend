# Store + local Provider + observer

```tsx
// features/<slice>/stores/<slice>.store.ts
import { makeAutoObservable } from 'mobx';

export class <Slice>Store {
  filter = '';
  selectedId: string | null = null;
  constructor() { makeAutoObservable(this); }
  setFilter(value: string) { this.filter = value; }
  select(id: string) { this.selectedId = id; }
}
```

```tsx
// features/<slice>/ui/<Slice>Provider.tsx
'use client';
import { createContext, useContext, useMemo, type PropsWithChildren } from 'react';
import { <Slice>Store } from '../stores/<slice>.store';

const Ctx = createContext<<Slice>Store | null>(null);
export function <Slice>Provider({ children }: PropsWithChildren) {
  const store = useMemo(() => new <Slice>Store(), []);   // per request, not module-level
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
export function use<Slice>Store() {
  const store = useContext(Ctx);
  if (!store) throw new Error('use<Slice>Store used outside <Slice>Provider');
  return store;
}
```

Checklist: no module singleton · `'use client'` on Provider · consumers `observer()` · server data stays in props, not the store.
