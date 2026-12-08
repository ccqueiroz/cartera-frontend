# middleware (cheap Edge gate)

```ts
// middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { isExpired } from '@/shared/auth/jwt'; // decodes exp only (no signature verify at Edge)

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth')?.value;
  const isPrivate = !PUBLIC_PATHS.includes(request.nextUrl.pathname);
  if (isPrivate && (!token || isExpired(token))) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'] };
```

Rule: presence + `exp` only; no backend fetch per request. Fine-grained authorization stays in the backend; token rotation is reactive in `server-client`.
