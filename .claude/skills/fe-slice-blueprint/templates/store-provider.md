# MobX store + local Provider

Per-slice client state. Local Context, never global, never a module singleton. Read via `observer`.

```tsx
// features/<slice>/stores/<slice>.store.ts
import { makeAutoObservable } from 'mobx';

export class <Slice>Store {
  selectedId: string | null = null;
  isModalOpen = false;
  constructor() { makeAutoObservable(this); }
  select(id: string) { this.selectedId = id; }
  openModal() { this.isModalOpen = true; }
  closeModal() { this.isModalOpen = false; }
}
```

```tsx
// features/<slice>/ui/<Slice>Provider.tsx
'use client';
import { createContext, useContext, useMemo, type PropsWithChildren } from 'react';
import { <Slice>Store } from '../stores/<slice>.store';

const <Slice>StoreContext = createContext<<Slice>Store | null>(null);

export function <Slice>Provider({ children }: PropsWithChildren) {
  const store = useMemo(() => new <Slice>Store(), []);
  return <<Slice>StoreContext.Provider value={store}>{children}</<Slice>StoreContext.Provider>;
}

export function use<Slice>Store() {
  const store = useContext(<Slice>StoreContext);
  if (!store) throw new Error('use<Slice>Store used outside <Slice>Provider');
  return store;
}
```

Checklist: never `export const x = new Store()` · `'use client'` on the Provider · consumers wrapped in `observer()` · store holds UI state only.
