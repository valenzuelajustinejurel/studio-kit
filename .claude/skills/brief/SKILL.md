---
name: brief
description: Use when the user says /brief, or asks for a client status update, meeting update, or weekly priorities. Assembles status from LIVE sources only — never invents.
---

# brief

Generate a client status brief from live sources only.

## Steps

1. Read `studio.config.json` for enabled MCPs; only pull from those.
2. Gather from live sources: open tasks (Asana MCP if enabled), recent activity
   (Slack MCP if enabled), automation health (n8n MCP if enabled), and
   `registry/*` for system state.
3. Read the last few `reports/worklog.md` entries for recent work.
4. Output a brief: **Done recently · In progress · Next (this week) · Risks/blocked.**
5. Never invent a status, date, or metric. If a source is unavailable, say so.

Keep it non-technical and short. Write to `reports/` if the user wants it saved.
