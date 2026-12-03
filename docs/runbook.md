# Local development and rollback

Open the Desktop/Mashwar repository in VS Code. Start the demo with `python -m http.server 8000 --bind 127.0.0.1` and visit `http://127.0.0.1:8000/prototype/index.html`. Stop with Ctrl+C. Run `npm run check` and `npm run test:coverage`; neither starts n8n or sends email.

`.mashwar/` contains private local standards/provenance. `.worktrees/` holds future versioned n8n coding tasks; each execution report gives its precise path. Keep both out of Git. The persistent worker ledger stays at its previous location, preventing completed jobs from rerunning after migration.

There is no production deployment to roll back. Preserve the original execution folder as historical evidence. Revert future accepted changes through reviewed PRs; do not discard user edits or rewrite shared history.
