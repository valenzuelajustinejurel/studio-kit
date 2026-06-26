---
name: preflight
description: Use when setting up the kit on a new account/space, or when the user says /preflight or "doctor". Checks the environment is ready before work begins.
---

# preflight

Verify the workspace is ready. Report a checklist — `[x]` ok, `[ ]` missing.

## Checks
1. **Claude Code present** and reading this repo (skills + CLAUDE.md loaded).
2. **studio.config.json** valid JSON and not still all-placeholders.
3. **Enabled MCPs connect** — for each `mcps.*: true`, confirm the server is reachable
   and its env keys are set (without printing secret values).
4. **Secrets present** — every key in `.env.example` for an enabled MCP has a value
   in the environment (report missing keys by name only).
5. **Optional plugins** — note which of superpowers / GSD / context-mode / playwright
   are available (informational only; never required).

Output the checklist and a one-line verdict: ready / what to fix first.
