---
name: learn
description: Use when the user says /learn, "remember this", "learn from this", or "garden/clean memory", and at the end of substantive work. Two modes — capture (harvest durable learnings) and garden (prune stale/duplicate/contradicted).
---

# learn

The continuous-learning engine. Default mode is capture. `/learn garden` runs garden.

## Capture

At the end of substantive work, harvest only DURABLE learnings, each to its home:

| Learned… | Home |
|---|---|
| A durable fact/preference about the client or org | a `memory/<slug>.md` file + one line in `memory/MEMORY.md` |
| A repeatable how-to / workflow | a skill in `.claude/skills/` (edit in place) |
| Project state / a decision not derivable from code | `registry/*` |

After writing, tell the user in one line: `noted: …`. Do not ask first.

Memory file format: frontmatter `name`, `description`, `metadata.type`
(user|feedback|project|reference); body is the single fact; link related with
`[[other-name]]`. `MEMORY.md` is a thin index — never put content in it.

Filter — do NOT capture: transient details, anything already in `registry/`/git/
`CLAUDE.md`, or secrets.

## Garden

Audit every `memory/` file + `MEMORY.md` against the live workspace. For each:
keep / merge / fix / delete with evidence. Auto-remove only high-confidence stale
items; flag the rest for the user. Prefer dispatching the `memory-gardener` agent
for the audit, then apply its recommendations. Keep the store lean.

After a garden pass, touch `.claude/.last-garden` so the weekly SessionStart prompt resets.
