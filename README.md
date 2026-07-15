# studio-kit

A portable **operating system for running client work through Claude**. Drop this repo
on any Claude account, open it, and you get an assistant that is **organized** (always
knows where things are and what to update) and **self-learning** (gets better on this
client over time, on its own).

The repo *is* the brain. Everything that makes the assistant effective lives in these
files — so it works the same on your Claude account or a client's, in the browser or a
Codespace, with zero personal setup.

---

## 🤖 AI: start here

If you are Claude and you just opened this repo:
1. Read `CLAUDE.md` (the playbook for this client).
2. Run `/start` to orient — it reads the index files and `memory/MEMORY.md` and hands
   back the current state + the right next skill.
3. If this looks like a brand-new client (empty `memory/`, placeholder `studio.config.json`),
   run `/preflight` then `/new-client` to set the client up.

---

## What this is

Two reusable systems, packaged so they travel:

- **Organize** — `CLAUDE.md` + `registry/` keep a single source of truth that the AI
  updates as work happens, so it never drifts into stale assumptions.
- **Learn** — `/learn` captures durable lessons into `memory/` and prunes the stale
  ones; a weekly garden pass keeps the store lean. The assistant compounds in value.

The default work stack is **Python + n8n**, but that's a swappable layer — the two
systems above are the point.

---

## How to use it

### Spin up a new client (≈ 5 minutes)
1. On GitHub, click **"Use this template"** → name it `client-<name>`.
2. Open the new repo in Claude (claude.ai/code in the browser, or a Codespace).
3. Run **`/preflight`** — checks Claude Code, MCP connections, secrets, optional plugins.
4. Run **`/new-client`** — answer a few questions; it fills `studio.config.json`,
   `CLAUDE.md`, and seeds memory.
5. Add the client's secrets to the environment / secret store (see `.env.example`).
6. Run **`/start`** — it scans the client's existing systems and fills the registries.

You're done. From now on, every session: open the repo → it self-briefs → you work.

### Day-to-day
- `/start` — orient at the start of a session.
- `/brief` — generate a client status / meeting update from live sources.
- `/eod` — end-of-day shift update (logged to `reports/worklog.md`).
- `/learn` — capture what you learned this session (or `/learn garden` to prune).
- `/update-kit` — pull the latest kit improvements (skills, agents, protocols) from upstream.

---

## Repo map

| Path | What's there |
|---|---|
| `CLAUDE.md` | The playbook the AI reads first — incl. guardrails for acting on live systems |
| `studio.config.json` | Client name, brand, stack flags, enabled MCPs |
| `CLIENT-INTAKE.md` | Scope, systems inventory, and credential checklist (written at onboarding) |
| `.claude/skills/` | The commands: start, learn, brief, eod, new-client, preflight, update-kit |
| `.claude/agents/` | Subagents: drift-auditor, memory-gardener |
| `memory/MEMORY.md` | Durable facts about this client (thin index) |
| `memory/DRAFT.md` | Pending `noted:` captures awaiting distillation (auto-written by a hook) |
| `memory/personal/` | The operator's own working style — portable across client repos |
| `registry/` | Source-of-truth docs: automations, data, contracts |
| `projects/` | The actual client work (python/, n8n/) |
| `reports/` | Executive summaries + meeting briefs |
| `.mcp.json` / `.env.example` | Live-tool connections + secret placeholders |
| `.devcontainer/` | Boots a Codespace with everything installed |

---

## Works on any Claude account

This kit never depends on personally-installed plugins or global Claude state. All
skills, agents, memory, and settings live **in the repo**, so a client running their
own Claude subscription gets the identical assistant. Optional plugins (superpowers,
GSD, etc.) enhance it if present but are never required.

---

## Security

- One repo per client — never multi-tenant.
- Secrets live in the environment / secret store only. `.env` is gitignored; only
  `.env.example` placeholders are committed.
- No secret is ever written into memory or any committed file.
