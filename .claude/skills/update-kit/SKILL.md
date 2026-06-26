---
name: update-kit
description: Use when the user says /update-kit or wants to pull the latest kit improvements. Refreshes the generic brain from upstream without touching client data.
---

# update-kit

Pull the latest generic skills/agents/protocols from the upstream `studio-kit` repo,
leaving this client's `memory/`, `registry/`, `projects/`, and `studio.config.json`
untouched.

## Steps
1. Read `upstream` from `studio.config.json`. If absent, ask for the URL.
2. Ensure an `upstream` git remote points there:
   `git remote add upstream <url>` (or `set-url` if it exists).
3. `git fetch upstream`.
4. Checkout ONLY the generic paths from upstream/main into the working tree:
   `git checkout upstream/main -- .claude/skills .claude/agents .claude/hooks`
   (Do NOT touch `memory/`, `registry/`, `projects/`, `studio.config.json`,
   `CLIENT-INTAKE.md`.)
5. Review the diff with the user. For `CLAUDE.md`, only offer to update the protocol
   sections (GUARDRAILS / Baked-in rules / Update protocol / Continuous learning),
   preserving client-specific placeholders.
6. Commit: `chore: update kit from upstream`.

Confirm before committing — this is a change to how the assistant behaves.
