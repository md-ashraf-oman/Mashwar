# Author verification — MASHWAR-004

These are the seven fields required by Basic Test Case Standard v1. Author automation is not independent QA. Results are recorded only after the actual local test run; independent QA and real-browser acceptance remain separate release blockers.

| Test ID | Feature | How to test | Expected result | Actual result | Status | Tested by / date |
| --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Join | Run the joins-once test | First join succeeds; joins after joining/completing return already-joined | Returned the expected first result and both duplicate errors | Pass | Codex author automation / 2026-12-03 |
| TC-02 | Completion order | Complete without joining | Returns join-required | Returned join-required | Pass | Codex author automation / 2026-12-03 |
| TC-03 | Duplicate completion | Join, complete, then complete again | First completion succeeds; second returns already-completed | First succeeded; second returned already-completed | Pass | Codex author automation / 2026-12-03 |
| TC-04 | Invalid challenge | Call both actions with invalid IDs | Both return invalid-challenge | All supplied invalid IDs returned invalid-challenge in both actions | Pass | Codex author automation / 2026-12-03 |

Actual author command: `npm run test:coverage`, 4 passed, 0 failed; domain.js line/branch/function coverage 100%. `npm run check` also passed. Independent QA has not run these cases.

Browser storage, reload, blocked-storage and multi-tab cases from the CTO report remain unverified. No QA sign-off, native build or production readiness is implied by these domain tests.

## Native environment checks — author verification

| Test ID | Feature | How to test | Expected result | Actual result | Status | Tested by / date |
| --- | --- | --- | --- | --- | --- | --- |
| TC-05 | Mobile lint | Run npm run lint in apps/mobile | Exit 0, zero lint warnings/errors | Exit 0, no warnings/errors | Pass | Codex author automation / 2026-12-03 |
| TC-06 | Mobile TypeScript | Run npm run typecheck | Exit 0, no type errors | Exit 0, no type errors | Pass | Codex author automation / 2026-12-03 |
| TC-07 | Android JS bundle | Run expo export --platform android --output-dir dist/android | Android JS/Hermes bundle and metadata generated | 594 modules, 1.5 MB bundle and metadata generated | Pass | Codex author automation / 2026-12-03 |
| TC-08 | iOS JS bundle | Run expo export --platform ios --output-dir dist/ios | iOS JS/Hermes bundle and metadata generated | 596 modules, 1.5 MB bundle and metadata generated | Pass | Codex author automation / 2026-12-03 |
| TC-09 | SDK dependency compatibility | Run expo install --check | Reports dependencies up to date | Dependencies are up to date | Pass | Codex author automation / 2026-12-03 |

These checks do not build/sign an APK or IPA, exercise a physical device, or constitute independent QA. npm audit --audit-level=high exited 0, with three moderate findings in the Expo/fingerprint/minimatch chain and zero high/critical findings. Follow-up MASHWAR-006 reviews a compatible fix before first release. No forced SDK downgrade was applied.
