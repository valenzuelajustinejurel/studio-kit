# {{CLIENT_NAME}} — Client Workspace

This repo is a self-contained Claude operating system for {{CLIENT_NAME}}. It is
organized (single source of truth in `registry/`) and self-learning (`/learn` +
`memory/`). Read this file, then run `/start`.

Config lives in `studio.config.json` (client name, brand, stack flags, enabled MCPs).

---

## GUARDRAILS — rules of engagement on live systems

You have MCP access to {{CLIENT_NAME}}'s **live** tools. Before ANY irreversible or
outward-facing action, STOP and get explicit confirmation:

- Deleting or overwriting client data (DB rows, n8n workflows, files)
- Sending messages to the client's customers/contacts (email, Slack, SMS)
- Deploying or publishing to production
- Spending money or changing billing
- Rotating, revoking, or exposing credentials

Read-only and additive actions are fine. Destructive and outward-facing ones require
a confirm. One bad autonomous action on a live client system is the worst thing you
can do here.

## Baked-in rules

- **Validate live before "done".** Never claim a fix works without testing the whole
  flow end-to-end, reproducing the real scenario. Evidence before assertions.
- **Exact brand, never invent.** Brand colors/tokens come from `studio.config.json`.
  Never guess a hex.
- **Low-context discipline.** Read the small index/registry files, not the big ones.
  That is what `registry/` and `memory/MEMORY.md` are for.

---

## Where things live (file map)

| I need… | Look in |
|---|---|
| What to do / the rules | this file |
| Client facts I already know | `memory/MEMORY.md` |
| n8n / automation inventory | `registry/automations.md` |
| Database / tables | `registry/data.md` |
| Cross-system connections | `registry/contracts.md` |
| Brand colors, stack, enabled MCPs | `studio.config.json` |
| Scope, systems, credentials | `CLIENT-INTAKE.md` |
| The actual work | `projects/` (python/, n8n/) |
| Status / briefs / worklog | `reports/` |

## Update protocol (keep the source of truth current)

| What changed | Update |
|---|---|
| New / changed n8n workflow | `registry/automations.md` → `registry/contracts.md` |
| New database table/column | `registry/data.md` → `registry/contracts.md` |
| New cross-system connection | `registry/contracts.md` FIRST, then build |
| A durable fact about the client/org | a `memory/` file + one line in `memory/MEMORY.md` |
| A durable fact about the operator, portable across clients | `memory/personal/` (see `working-style.md`) |
| A repeatable how-to | a skill in `.claude/skills/` |

## Continuous learning

Capture is two-stage and partly enforced by hooks, not just instructions:

1. **Real-time** — say `noted: <fact>` during any session; a Stop hook harvests it
   into `memory/DRAFT.md` automatically, so it lands even if the session ends
   abruptly and nobody reviews the turn.
2. **Distill** — run `/learn` to process `memory/DRAFT.md` into a proper
   `memory/<slug>.md` file + `MEMORY.md` line, a skill, or a `registry/` entry,
   announcing `distilled:` / `updated:` / `pruned:` per item (`noted:` is reserved
   for stage 1 only — never reuse it to announce a completed write).

A SessionStart hook re-surfaces anything still pending in `DRAFT.md` at the top of
the next session; a PreCompact hook nudges you to distill before context is lost.
Weekly, run `/learn garden` to prune. Never duplicate what's already in `registry/`,
git, or this file. Keep `memory/MEMORY.md` a thin one-line index.

`memory/personal/` is the one client-agnostic layer in `memory/` — the operator's own
working style, meant to travel between client repos built from this kit.

## Scratch cleanup

A SessionStart hook (`clean-scratch.mjs`) prunes known-ephemeral, regenerable
artifacts past an age threshold — stale `.superpowers/sdd/` review scratch (>7 days)
and old `projects/**/screenshots/` verification shots (>14 days). It never touches
source, docs, `memory/`, or `registry/`.

## Stack

Default work stack is Python (`projects/python/`) + n8n (`projects/n8n/`, edited live
via the n8n MCP). Flags in `studio.config.json` turn database/web layers on per client.
