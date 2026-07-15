---
name: working-style
description: Placeholder for the operator's own client-agnostic working-style preferences — portable across every client repo built from this kit.
metadata:
  type: personal
---

# Working style (personal layer)

This is the **portable layer**: preferences about how the operator works, not facts
about this client. Everything else in `memory/` is client-specific and stays behind
when this kit gets reused for a different client; this file is meant to travel with
the operator instead. It ships empty on purpose — do not invent content here.

Note: `/update-kit` currently excludes all of `memory/` (including this file) from
its sync, so filling this in on one client repo does not automatically carry it to
the next. Copy it forward by hand until/unless that's changed.

Fill in with your own durable preferences as you notice them, one bullet each, e.g.:

- **Communication style** — [fill in: decisive vs. exploratory, terse vs. detailed, when to flag risk inline vs. save it for a summary]
- **Default stack / tooling leanings** — [fill in: languages, frameworks, or tools you reach for by default, and any you avoid]
- **Verification habits** — [fill in: how you like changes confirmed before calling something "done" — e.g. live end-to-end checks, specific test commands]
- **Deployment method** — [fill in: how you ship — CI/CD only, manual, staging gate, etc.]
- **Reporting cadence** — [fill in: how often you want status updates, and in what format]

Keep this short — one line per durable preference, not a diary. Add to it the same
way client facts get added: via `/learn` distill, announced as `distilled: …` /
`updated: …`.
