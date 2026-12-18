# STATE

## Testing

> From `AGENTS.md`, `.claude/skills/fe-tests/SKILL.md`, `package.json` and `.github/workflows/ci-cd.yml` - confirmed by the vigia, with Caio's delegation, on 2026-12-18. The CI also runs gitleaks, the PR origin check and `yarn audit`; they need the network or GitHub, which the `fluxo` driver's sandbox denies, so they run only in the PR's CI.

| Code layer | Test type | Depth | Location | Command |
| --- | --- | --- | --- | --- |
| Lint: ESLint with the slice boundaries, then Prettier | lint | the whole repository | - | `npm run --silent lint` |
| Domain schema, use case, pure helper | unit, only when it holds a rule; ports of other features and gateways as object literals | red first by an assertion; one test per rule | next to the file, `features/**/domain/`, `features/**/application/`, `shared/` | `npm run --silent test -- --ci` |
| Server Action | integration on the server, end to end through the factory, with a fake backend in the gateway | the happy path, a malformed input rejected by `validateInput` (unknown key included) and a backend error, once per action | next to the file, `features/**/actions/` | `npm run --silent test -- --ci` |
| Store with logic | unit on the store class, no React | red first by an assertion | next to the file, `features/**/stores/` | `npm run --silent test -- --ci` |
| Configuration that guards (lint boundaries, security headers) | spec that pins the exact value | every guarded value | repository root, `*.config.spec.ts` | `npm run --silent test -- --ci` |
| Types and route types | type check | the whole repository | - | `npm run --silent typecheck` |
| App | build | the whole app | - | `npm run --silent build` |
| Component that only draws, page, story | none: the story per state is the documentation, and Caio approves the design in the Storybook of the PR's branch | the Storybook build checks that every story opens | next to the component, `*.stories.tsx`, inside the glob of `.storybook/main.ts` | `npm run --silent build-storybook` |
| e2e | e2e, critical flows only (login, money) | run only by Caio, never by an agent | - | - |
