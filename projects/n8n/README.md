# n8n workflows

Live edits go through the **n8n MCP** against the client's instance — the local JSON
exports here are write-only backups and must NOT be read back into context.

- Inventory of live workflows: `registry/automations.md`.
- To back up a workflow: export its JSON from n8n into this folder, named
  `<id>__<slug>.json`.
- Credentials: `N8N_API_URL` / `N8N_API_KEY` in the environment (see `.env.example`).
