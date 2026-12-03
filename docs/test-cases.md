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
