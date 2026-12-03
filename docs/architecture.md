# Current architecture

`prototype/index.html` is a legacy Arabic RTL local demo. It loads `prototype/domain.js` and saves joined/completed flags in localStorage. This snapshot has no backend, accounts, GPS collection, native build or deployed service.

Node tests cover challenge state transitions. CI and repository scripts are developer checks, not exercise verification or independent QA. Capture native architecture in an ADR after the pending platform choice is resolved.
