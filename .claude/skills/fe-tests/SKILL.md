---
name: fe-tests
description: >
  How the cartera-frontend is tested, by discernment: a unit test only for logic with a
  rule, an integration test of each Server Action with a fake backend in the gateway,
  e2e only for critical flows (run by Caio), and a story that only checks it opens.
  Red first by assertion, *.spec.ts next to the file, Jest through next/jest, titles in
  English with the criterion ID. Use when writing, reviewing or fixing a *.spec.ts or
  *.spec.tsx, deciding whether a piece needs a test, or making a test fail first.
  PT: "escreve/revisa/conserta o teste do front", "isso precisa de teste?", "teste visto
  falhando", "teste da server action", "backend falso no gateway". EN: "write/review/fix
  a frontend spec", "does this need a test", "red first", "server action test".
---

# fe-tests

`*.spec.ts` (or `*.spec.tsx` for a component with logic) sits next to the file it tests.
Jest through `next/jest` (`jest.config.js`, `testMatch: ['**/*.spec.ts?(x)']`);
`yarn test <path>` runs one file. Titles in English, present tense, behavior not
implementation, with the criterion ID when there is one
(`describe('BDF-15 next.config', ...)`, `it('rejects an unknown key', ...)`).

## What gets a test

| Piece                                    | Test                                                                 | Doubles                                    | Red first (the assertion that fails on the skeleton) |
| ---------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------ | ---------------------------------------------------- |
| Domain schema, use case, pure helper     | unit, only when it holds a rule                                      | the port as an object literal              | result field undefined / promise does not reject     |
| Server Action                            | integration on the server, end to end through the factory            | fake backend in the gateway (never `fetch` mocks in the use case) | `success` is undefined                               |
| Store with logic                         | unit on the store class, no React                                    | none                                       | the observable keeps its initial value               |
| Component that only draws                | no test; its story is the documentation                              | -                                          | -                                                    |
| Configuration that guards (lint, headers) | spec that pins the exact value                                       | child process or the imported config       | the list differs                                     |
| Critical flow (login, money)             | e2e, run by Caio                                                     | none                                       | -                                                    |

## Rules

1. Test first, seen red by an assertion (`expect`), never by "not implemented" or a missing
   import: the skeleton returns inert values (`{}`, `[]`, `null`), so the first `expect`
   fails on content.
2. A Server Action gets one integration spec: the happy path, a malformed input rejected by
   `validateInput` (unknown key included), and a backend error, once per action.
3. Domain and application never touch IO: ports of other features and gateways are object
   literals; no `jest.fn()` per method to test the implementation.
4. Every `it` has at least one `expect`; `it.each` for tables.
5. A story only checks that it opens (Storybook build and the story page answering 200); no
   screenshot comparison.
6. e2e never runs in an agent session; Caio runs it.
