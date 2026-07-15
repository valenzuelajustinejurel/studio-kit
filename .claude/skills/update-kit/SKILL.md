---
name: update-kit
description: Use when the user says /update-kit or wants to pull the latest kit improvements. Refreshes the generic brain from upstream without touching client data.
---

# update-kit

Pull the latest generic skills/agents/protocols from the upstream `studio-kit` repo,
leaving this client's `registry/`, `projects/`, `studio.config.json`, and most of
`memory/` untouched. The one exception is `memory/personal/` — the operator's
portable working-style layer — which DOES sync (see step 4).

## Steps
1. Read `upstream` from `studio.config.json`. If absent, ask for the URL.
2. Ensure an `upstream` git remote points there:
   `git remote add upstream <url>` (or `set-url` if it exists).
3. `git fetch upstream`.
4. Checkout ONLY the generic paths from upstream/main into the working tree:
   `git checkout upstream/main -- .claude/skills .claude/agents .claude/hooks memory/personal`
   (Do NOT touch `registry/`, `projects/`, `studio.config.json`, `CLIENT-INTAKE.md`,
   or anything else under `memory/` — e.g. `memory/MEMORY.md`, `memory/DRAFT.md`,
   and any per-client memory files. Those hold this client's data and must never be
   overwritten by an upstream pull or leak into another client's repo.

   `memory/personal/` is the exception by design: it holds the operator's own
   client-agnostic working-style preferences (communication style, tooling leanings,
   verification habits, etc.) — not facts about this client — so it's meant to travel
   with the operator across every client repo built from this kit, the same way a
   skill or agent does. Syncing it here keeps every client repo's personal layer
   current with whatever the operator last distilled, without touching client data.)
5. Review the diff with the user. For `CLAUDE.md`, only offer to update the protocol
   sections (GUARDRAILS / Baked-in rules / Update protocol / Continuous learning),
   preserving client-specific placeholders.
6. Commit: `chore: update kit from upstream`.

Confirm before committing — this is a change to how the assistant behaves.
