# Engineering controls — MASHWAR-004

The founder selected ENG-STD-001, ENG-GDE-001 (Draft v1.0) and Basic Test Case Standard v1. Their organizational approval remains pending. This records implementation work, not certification or release approval. Internal originals stay outside Git history.

| Control | Evidence / remaining work |
| --- | --- |
| Primary implementation | Codex; AI CTO review is advisory |
| Repository | md-ashraf-oman/Mashwar; the selected Desktop/Mashwar workspace |
| Work item | MASHWAR-004: migrate the prototype and establish the coding workspace |
| Branch model | Local main/develop bootstrap refs and a feature branch; remote state must be verified |
| Source checks | Node syntax, inline-script parsing, whitespace; a language linter/formatter remains required for full compliance |
| Unit coverage | Node enforces 80% on prototype/domain.js; this does not measure browser/UI coverage |
| SAST / secret scan | GitHub workflow definitions prepared; no remote run claimed before execution |
| Test cases | Seven-field author records; independent QA required |
| CODEOWNERS | Repository owner routes reviews; no second human reviewer nominated |
| Branch protections | Not enabled/verified through the read-only GitHub connection; require reviews, required checks, stale-review dismissal, resolved conversations and blocked direct/force pushes |
| Release gates | No deployment; human review, QA, native architecture, privacy/guardian consent, staging and rollback evidence remain open |

The repository was empty. The local bootstrap commit supplies history, not a product release. Feature work reaches protected branches through approved PRs once the foundation is established.

## Next coding slice

The HTML prototype is retained for review, not selected as the mobile architecture. The founder requested iPhone/Android, iPad-friendly layouts and Omani dialect support. Expo/React Native remains a proposal in the decision notebook. Resolve the platform question and child-data/location acceptance criteria before implementing the native slice.

References: https://nodejs.org/api/cli.html#--test-coverage-linesthreshold and https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions
