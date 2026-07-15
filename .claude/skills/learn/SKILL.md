---
name: learn
description: Use when the user says /learn, "remember this", "learn from this", or "garden/clean memory", and at the end of substantive work. Two modes — capture (harvest durable learnings) and garden (prune stale/duplicate/contradicted).
---

# learn

The continuous-learning engine. Capture is two-stage and partly enforced by hooks —
it does not rely on the model remembering to write a file mid-conversation.

## Capture, stage 1 — real-time (enforced)

Whenever something durable comes up during any session, say a line in this exact
reserved format:

`noted: <the fact> ‹type:user|feedback|project|reference›`

A Stop hook (`harvest-noted.mjs`) deterministically greps the finished turn for these
lines and appends each one to `memory/DRAFT.md` under `## Pending` — no LLM involved,
so it still lands even if nothing else about the turn gets reviewed later. A
SessionStart hook (`surface-draft.mjs`) re-surfaces any still-pending items at the top
of the next session, so nothing silently falls off between sessions.

`noted:` is reserved for this — it means "worth remembering," not "I already wrote
the memory file." Never use it to announce a completed write.

## Capture, stage 2 — distill

Process `memory/DRAFT.md` — on `/learn`, or when nudged before context compacts. For
each line under `## Pending`, route it to its home:

| Learned… | Home |
|---|---|
| A durable fact/preference about the client or org | a `memory/<slug>.md` file + one line in `memory/MEMORY.md` |
| A durable fact about the operator, portable across clients | a `memory/personal/<slug>.md` file (see "Personal layer" below) |
| A repeatable how-to / workflow | a skill in `.claude/skills/` (edit in place) |
| Project state / a decision not derivable from code | `registry/*` |

Then remove that line from `## Pending` so it isn't re-distilled, and announce it
with the matching verb — never `noted:` again for this pass:

- `distilled: …` — new memory/skill/registry entry written
- `updated: …` — an existing one revised in place
- `pruned: …` — dropped: transient, duplicate, or already covered elsewhere

Memory file format: frontmatter `name`, `description`, `metadata.type`
(`user`/`feedback`/`project`/`reference` for client memory; `personal` for files
under `memory/personal/`); body is the single fact; link related facts with
`[[other-name]]`. `MEMORY.md` is a thin index — never put content in it.

Filter — do NOT distill: transient details, anything already in `registry/`/git/
`CLAUDE.md`, or secrets.

## Personal layer

`memory/personal/` is the one part of `memory/` that is about the **operator**, not
the client — working style, tooling defaults, review habits. It's meant to travel
with you between client repos built from this kit (see
`memory/personal/working-style.md`). Never put client facts there, and never put
personal-layer facts into a client `memory/<slug>.md`.

## Garden

Audit every file in `memory/` (including `memory/personal/`, excluding
`memory/DRAFT.md` — that's pending, not finished, memory) plus `MEMORY.md` against
the live workspace. For each: keep / merge / fix / delete with evidence. Client-facing
memory gets checked against `registry/*` and live systems; `memory/personal/` facts
aren't checkable that way — only flag them if internally contradictory or the
operator says they're stale. Auto-remove only high-confidence stale items; flag the
rest for the user. Prefer dispatching the `memory-gardener` agent for the audit, then
apply its recommendations. Keep the store lean.

After a garden pass, touch `.claude/.last-garden` so the weekly SessionStart prompt resets.
