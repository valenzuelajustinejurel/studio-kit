---
name: new-client
description: Use once per client on a freshly templated repo, or when the user says /new-client. Interviews the operator and customizes the repo for a specific client.
---

# new-client

Turn a freshly-templated repo into a client-specific workspace. Ask one question at
a time; keep it short.

## Gather
1. Client name + primary domain.
2. Brand primary/secondary hex (or "none yet").
3. Which stack layers are in play (python / n8n / database / web).
4. Which MCPs to enable (n8n / supabase / slack / asana / google).
5. Your GitHub URL for this kit's `upstream` (for `/update-kit`).

## Apply
1. Write answers into `studio.config.json` (replace all `{{...}}`).
2. Replace `{{CLIENT_NAME}}` / `{{CLIENT_DOMAIN}}` placeholders in `CLAUDE.md`.
3. Set `stack` + `mcps` flags. For each enabled MCP, confirm its env keys exist in
   `.env.example`; if not, add them. Update `.mcp.json` to include enabled servers
   (use `.mcp.example.json` as the source of server definitions).
4. Seed `memory/MEMORY.md` with the first 2–3 known facts (one line each).
5. Write `CLIENT-INTAKE.md`: **Scope**, **Systems inventory** (what the client
   already uses), **Deliverables**, and a **Credential checklist** — one row per
   enabled MCP: which env var, and where to get it. This doubles as the discovery doc.
6. Tell the user to add real secrets to the environment (never to git), then run
   `/start`.

Never write a real secret into any file.
