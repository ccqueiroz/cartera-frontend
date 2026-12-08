# server-client (server-only fetch + reactive refresh)

```ts
// shared/http/server-client.ts
import 'server-only';
import { getAccessToken, rotateSession } from '@/shared/auth/session.server';

export async function serverFetch(path: string, init?: RequestInit) {
  const token = await getAccessToken();                 // reads httpOnly cookie
  let res = await fetch(apiUrl(path), withAuth(init, token));
  if (res.status === 401) {
    const refreshed = await rotateSession();             // uses refresh cookie; re-writes cookies
    if (refreshed) res = await fetch(apiUrl(path), withAuth(init, refreshed.accessToken)); // retry 1x
  }
  return res;
}
```

> `rotateSession()` can only set cookies inside a Server Action / Route Handler / middleware (RSC can read but not set cookies). From an RSC, an expired token surfaces as 401 and rotates on the next writable-context call.
