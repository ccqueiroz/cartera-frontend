# AGENTS.md — cartera-frontend

Code rules for anyone, person or agent, who changes this repository. Each rule line ends with the sensor that checks it: `[sensor: <file or package.json script>]`, or `[no sensor]` when only review checks it.

Principle: **Server owns data. MobX owns interaction. Next owns cache.**

## Stack

| Layer                    | Technology                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| Runtime and language     | Node 26, TypeScript 5 `strict`, alias `@/` for the repository root                         |
| Framework                | Next 16 (App Router, RSC first, Server Actions, `typedRoutes`), React 19.2                 |
| Client state and forms   | MobX 7 with `mobx-react-lite` 5 (client only), React Hook Form                             |
| Contracts and validation | Zod 4: one schema per contract, used at the boundary and on backend responses              |
| Styling                  | Tailwind 4 through PostCSS                                                                 |
| Tests, stories, lint     | Jest 29 through `next/jest`, Storybook 11 through `@storybook/nextjs-vite`, ESLint 9, Prettier 3 |

`react-query` is the exception, only for client-heavy UX.

## Inviolable rules

1. A feature never imports another feature: only `shared/` and the other slice's `index.ts`. [sensor: eslint.config.mjs]
2. An external dependency is a port in `domain/ports/` with an adapter injected in the slice factory. [no sensor]
3. `domain/` and `application/` know nothing about Next, `fetch`, cookies, React or MobX. [sensor: eslint.config.mjs for `next`, `react` and `mobx`; review for `fetch`]
4. `actions/` is the mutation boundary: `validateInput` (Zod `.strict()`), then the use case through the factory. [no sensor]
5. No duplicated state: server state never in MobX, and MobX never holds backend data. [no sensor]
6. MobX only in Client Components: never in an RSC, never a module-level singleton. [no sensor]
7. Credentials stay server-side (httpOnly cookies); tokens never reach the browser. [no sensor]

## Folder map

```text
app/                 App Router only, thin: layout, pages, (public)/, (private)/
proxy.ts             the Next 16 proxy, at the repository root next to app/ (no middleware)
features/<slice>/    factory, index.ts (public API), domain/ (schema + ports), application/,
                     infra/ (gateways, storage, schemas, validators), actions/, stores/, ui/
shared/              security, kernel, contracts, http/server-client, auth/session.server,
                     ui, components, hooks, lib
```

- `shared/` never imports `features/`. [sensor: eslint.config.mjs]
- `shared/kernel/` imports nothing outside itself. [no sensor]

## State layers

Server state lives in Next (RSC and Server Actions, no MobX); client state lives in MobX, one Provider per slice; form state lives in React Hook Form with Zod, submitted to a Server Action.

## Decisions that work as rules

- Storage: token and identity only in httpOnly cookies; `localStorage` only for interface preferences without personal data; `sessionStorage` holds nothing; drafts live only in MobX. [no sensor]
- `'use client'` goes on the smallest interactive component, never on `page.tsx` or `layout.tsx`. [no sensor]
- A component is born in `features/<slice>/ui/` and moves to `shared/ui/` only when its 2nd consumer appears; the shadcn base is born in `shared/ui/`. [no sensor]
- A page is `app/**/page.tsx`, which only fetches, plus a `<Name>View` with props in `features/<slice>/ui/`. [no sensor]
- Every new or changed screen or component has a story per state, with examples validated by the schema, and Caio approves the design in Storybook before the commit. [no sensor]
- Routes come from the App Router, with `next/link`, `next/navigation` and `typedRoutes: true`; no routing library. [sensor: next.config.ts next.config.spec.ts]
- Fixed security headers on every path, from `next.config.ts`. [sensor: next.config.spec.ts]
- Tests by discernment: a unit test only for logic with a rule (a component that only draws has no test); an integration test runs a Server Action end to end on the server with a fake backend in the gateway, covering malformed input and a backend error once per action; e2e only for critical flows (login, money), run by Caio; a story only checks that it opens. [no sensor]
- Code identifiers, test titles, commit messages and this file are in English; text shown to the user is in Brazilian Portuguese. [no sensor]

## Brand and design system

The design system is a reference, seen in Storybook under `Design system/Marca`. Its sources live outside this repo, in `cartera-workspace/brand-cartera/`: the layout base `layout/primeira-dobra-continua/previa.html` gives the interface values, and `CARTERA VISUAL ENGINE/` gives the brand objects (wallet, emblem, scenes, coins).

- `shared/ui/brand/*-tokens.css` are unchanged copies of the engine's `tokens.css`; update them by copying again, never by editing. [no sensor]
- Interface colors, fonts, type, motion, the page margin, the radii and the `phone-portrait` variant live in `shared/ui/brand/theme.css` (`@theme`); the button finishes live in `shared/ui/brand/button.css` (`button-brand`, `button-brand-quiet`). State colors and a light theme are not defined yet: propose them in a story for Caio to approve, never invent them in a screen. [no sensor]
- Spacing uses only the Tailwind steps 1, 2, 3, 4, 5, 6, 8, 10, 13, 16 and 20 (4 to 80px); the page margin is `px-gutter` (52px), and `px-gutter-compact` (20px) on `phone-portrait`. Radii are `rounded-full` for the pill, `rounded-panel` (20px) and `rounded-field` (12px). A pill button keeps at least 20px of side padding, and that sets its width. The source is the story `Design system/Marca › Espaçamento e raios`. [no sensor]
- A new spacing or radius token is named by its role, never by size: `--spacing-sm` would also feed `max-w-sm`, because Tailwind's `max-w-*` reads `--spacing-*` before `--container-*`. [no sensor]
- The brand beats any skill: a skill's palette, fonts, kit or list of "slop" never replaces these tokens. The uppercase eyebrow and the gradient rim and glow of the buttons are brand. [no sensor]
- The logo is the approved image from `public/brand/`, never typed text; the horizontal logo is at least 446px wide. [no sensor]
- Wallet, coins and logo sit straight on the page, without a background, plate or stage, and without red light or warm glow behind the wallet. [no sensor]
- The reserved green is never a series or badge color, and red is never the only signal: a state carries an icon or a label. [no sensor]
- Example panels show only Brazilian reais, in Portuguese. [no sensor]
- No native select popup, no sidebar that scrolls with the content, no badge that wraps, and an empty field shows "—". [no sensor]
- A screen is checked at 1287×728, scrolled too, before Caio sees it. [no sensor]

## Commands

```text
yarn lint              ESLint (eslint-config-next and the slice boundaries), then prettier --check
yarn test              Jest (*.spec.ts and *.spec.tsx next to the file they test)
yarn typecheck         next typegen, then tsc --noEmit
yarn build             next build
yarn storybook         Storybook dev server (pass -p <port> --ci)
yarn build-storybook   static Storybook build into storybook-static/
```

CI (`.github/workflows/ci-cd.yml`) runs on every pull request: gitleaks, the PR origin check, `yarn install --frozen-lockfile`, `yarn audit` (fails on high and critical), lint, tests, type check, build and the Storybook build.

## Skills

Before writing a piece, read the SKILL.md of the skill that covers it; each SKILL.md points to the one template to read.

| Skill                | Use it to                                                                   | Path                                         |
| -------------------- | --------------------------------------------------------------------------- | -------------------------------------------- |
| `fe-slice-blueprint` | stamp or review any piece of a slice, the page and its story                | `.claude/skills/fe-slice-blueprint/SKILL.md` |
| `fe-tests`           | write, review or fix a `*.spec.ts` or `*.spec.tsx`                          | `.claude/skills/fe-tests/SKILL.md`           |
| `fe-arch-guard`      | check the slice boundaries and read a lint failure                          | `.claude/skills/fe-arch-guard/SKILL.md`      |
| `fe-security-core`   | write a Server Action, the proxy, cookie handling, input or security headers | `.claude/skills/fe-security-core/SKILL.md`   |
| `fe-state-mobx`      | add filters, modals, stores or Providers without prop drilling              | `.claude/skills/fe-state-mobx/SKILL.md`      |
| `fe-contracts`       | write a Zod schema, a DTO or a cross-feature contract                       | `.claude/skills/fe-contracts/SKILL.md`       |
| `emil-design-eng` | decide and review the motion and interaction polish of a screen or component; its values go into Tailwind 4, and its Motion examples add no dependency | `.claude/skills/emil-design-eng/SKILL.md` |

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
