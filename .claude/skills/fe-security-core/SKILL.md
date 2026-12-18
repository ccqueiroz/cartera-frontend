---
name: fe-security-core
description: >
  Security boundary for the cartera-frontend. Use when writing or reviewing a Server
  Action, the proxy (proxy.ts), authentication, the fixed security headers, anything
  touching cookies, credentials, token refresh, user input, redirects, HTML
  rendering, or the backend proxy.
  PT: "server action segura", "proxy de auth", "cabeçalhos de segurança", "cookie/credencial/token",
  "validar input", "sanitizar html", "open redirect/ssrf/csrf", "refresh de token".
  EN: "secure server action", "auth proxy", "security headers", "cookie/credential/token", "validate
  input", "sanitize", "csrf/ssrf/open-redirect", "token refresh". Templates read on demand.
---

# fe-security-core

SQL injection is the backend's job. On the frontend the core is one mandatory boundary + defense-in-depth guards.

## Mandatory boundary
EVERY Server Action runs input through `validateInput(schema.strict(), raw)` before the use case → `templates/validate-input.md`.

## Guards (`shared/security/`)
| Concern | Guard | Note |
| --- | --- | --- |
| Mass-assignment | `validateInput` Zod `.strict()` | rejects unknown keys |
| XSS | `sanitizeHtml` (DOMPurify) | only for `dangerouslySetInnerHTML` |
| CSRF/origin | `assertSameOrigin` | + `allowedOrigins` in `next.config` |
| Open redirect | `safeRedirect` | allowlist (login callbackUrl) |
| SSRF | `proxyGuard` | host allowlist = backend base URL |
| Contract drift | slice schema `.parse` in `infra/gateways` | drift = error |

## Fixed security headers (`next.config.ts`, every path `/:path*`)
| Header | Value |
| --- | --- |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `X-Frame-Options` | `DENY` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), browsing-topics=()` |

`next.config.spec.ts` pins this exact list; change both together.

## Credentials (INVIOLABLE)
- Token + identity in **httpOnly + secure + sameSite** cookies; invisible to browser JS.
- Read server-side only (`cookies()` / `request.cookies`). RSC reads; proxy / Action / Route Handler writes + rotates.
- UI identity via RSC props, never `document.cookie`.

## Templates
- `templates/validate-input.md` — the boundary helper.
- `templates/server-client.md` — server-only fetch with reactive 401 refresh.
- `templates/proxy.md` — cheap gate in `proxy.ts` (presence + JWT exp).
