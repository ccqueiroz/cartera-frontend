# login proofs

**HEAD**: 5defd65
**Tree**: clean
**Shell**: /opt/homebrew/bin/bash -o pipefail
**Result**: 24 pass, 0 fail

| Check | Proof | Result |
| --- | --- | --- |
| C1 | `browser captures/login-inicial-desktop.running.png` | pass |
| C2 | `browser captures/login-inicial-mobile.running.png` | pass |
| C3 | `browser captures/login-campos-invalidos-desktop.running.png` | pass |
| C4 | `browser captures/login-campos-invalidos-mobile.running.png` | pass |
| C5 | `browser captures/login-enviando-desktop.running.png` | pass |
| C6 | `browser captures/login-enviando-mobile.running.png` | pass |
| C7 | `browser captures/login-confirmado-desktop.running.png` | pass |
| C8 | `browser captures/login-confirmado-mobile.running.png` | pass |
| LOGIN-01 | `check C1` | pass |
| LOGIN-02 | `run unit` | pass |
| LOGIN-03 | `run unit` | pass |
| LOGIN-04 | `run e2e` | pass |
| LOGIN-05 | `run e2e` | pass |
| LOGIN-06 | `run e2e` | pass |
| LOGIN-07 | `run e2e` | pass |
| LOGIN-08 | `run e2e` | pass |
| LOGIN-09 | `run e2e` | pass |
| LOGIN-10 | `run e2e` | pass |
| LOGIN-11 | `run e2e` | pass |
| LOGIN-12 | `run e2e` | pass |
| Build | `npm run build` | pass |
| Build | `npm run typecheck` | pass |
| Build | `npm run lint` | pass |
| Build | `npm test -- --ci` | pass |

## Output

`Run unit` - exit 0

```
 PASS  features/auth/domain/login.schema.spec.ts
  loginSchema
    ✓ LOGIN-02 asks for both fields when empty ("") (1 ms)
    ✓ LOGIN-02 asks for both fields when empty ("   ")
    ✓ LOGIN-03 rejects the malformed e-mail "caio" (1 ms)
    ✓ LOGIN-03 rejects the malformed e-mail "caio@"
    ✓ LOGIN-03 rejects the malformed e-mail "@exemplo.com"
    ✓ LOGIN-03 rejects the malformed e-mail "caio exemplo@a.com"
    ✓ LOGIN-03 accepts a well-formed e-mail and keeps the password as typed

Test Suites: 1 passed, 1 total
Tests:       7 passed, 7 total
Snapshots:   0 total
Time:        0.164 s, estimated 1 s
Ran all test suites matching /features\/auth/i.
```

`Run e2e` - exit 0

```
  ✓   1 e2e/login.e2e.ts:32:1 › LOGIN-02 asks for both fields and sends nothing when they are empty (1.6s)
  ✓   2 e2e/login.e2e.ts:44:1 › LOGIN-03 rejects a malformed e-mail and sends nothing (1.4s)
  ✓   3 e2e/login.e2e.ts:56:1 › LOGIN-04 moves the focus to the first invalid field (816ms)
  ✓   4 e2e/login.e2e.ts:66:1 › LOGIN-05 removes only the error of the field being edited (769ms)
  ✓   5 e2e/login.e2e.ts:77:1 › LOGIN-06 shows nothing under the fields after a request (2.1s)
  ✓   6 e2e/login.e2e.ts:86:1 › LOGIN-07 sends once and locks everything else while sending (3.1s)
  ✓   7 e2e/login.e2e.ts:118:3 › LOGIN-08 confirms and announces the login (motion: reduce) (2.1s)
  ✓   8 e2e/login.e2e.ts:118:3 › LOGIN-08 confirms and announces the login (motion: no-preference) (2.1s)
  ✓   9 e2e/login.e2e.ts:131:1 › LOGIN-09 shows and hides the password (786ms)
  ✓  10 e2e/login.e2e.ts:143:1 › LOGIN-10 keeps the password out of the URL, the console and the storage (2.1s)
  ✓  11 e2e/login.e2e.ts:161:1 › LOGIN-10 keeps the password out of the URL before the script loads (1.0s)
  ✓  12 e2e/login.e2e.ts:178:1 › LOGIN-11 stands still when the system asks for less motion (2.7s)
  ✓  13 e2e/login.e2e.ts:193:1 › LOGIN-12 links to recovery, new account and home (733ms)

  13 passed (30.0s)
```
