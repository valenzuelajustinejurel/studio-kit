---
name: start
description: Use when beginning a session, when the user says /start, "where were we", or "what's the state". Orients by reading the small index files and returns a short brief + the right next skill.
---

# start

Orient at the start of a session. Read ONLY the small index files — never the big
project files.

## Steps

1. Read `studio.config.json` — note client name, enabled stack + MCPs.
2. Read `CLAUDE.md` (rules + file map) and `memory/MEMORY.md` (known facts).
3. Read the `registry/` index files relevant to enabled stack.
4. If this looks like a fresh, uncustomized repo (placeholders still in
   `studio.config.json`/`CLAUDE.md`, empty `memory/MEMORY.md`):
   tell the user to run `/preflight` then `/new-client`. Stop.
5. Otherwise return a 5-line brief: client, active work, last worklog entry,
   anything flagged in memory, and the single most relevant next skill.

Do not start work. Just orient and point.
