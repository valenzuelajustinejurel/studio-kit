#!/usr/bin/env node
/**
 * SessionStart hook — auto-clean throwaway artifacts so the repo doesn't bloat.
 *
 * Prunes ONLY known-ephemeral, regenerable files past an age threshold:
 *   - .superpowers/sdd/ scratch (review *.diff, task-*-brief.md, task-*-report.md) > 7 days
 *     — always keeps progress.md (the durable ledger). Only present if the
 *     optional superpowers plugin's subagent-driven-development skill is in use.
 *   - projects/**\/screenshots/ verification shots > 14 days — regenerable by
 *     re-running whatever produced them.
 *
 * NEVER touches source, docs, memory/, registry/, or reports/ — those are durable.
 * Advisory only; fails open (any error → exit 0, no deletions blocked).
 * Wired in .claude/settings.json as a SessionStart hook.
 */
import { readdirSync, statSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const DAY = 86400000;
const now = Date.now(); // fine in a hook (not a workflow script)
let removed = 0, bytes = 0;

function olderThan(p, days) {
  try { return (now - statSync(p).mtimeMs) > days * DAY; } catch { return false; }
}
function rmFile(p) {
  try { const s = statSync(p); if (!s.isFile()) return; rmSync(p, { force: true }); removed++; bytes += s.size; } catch { /* skip */ }
}

// 1. SDD scratch older than 7 days (keep progress.md)
try {
  const sdd = join(ROOT, '.superpowers', 'sdd');
  if (existsSync(sdd)) {
    for (const f of readdirSync(sdd)) {
      if (f === 'progress.md') continue;
      if (/\.diff$|^task-.*\.md$/.test(f) && olderThan(join(sdd, f), 7)) rmFile(join(sdd, f));
    }
  }
} catch { /* fail open */ }

// 2. Per-project screenshots older than 14 days (skip node_modules, .git)
function walk(dir, depth) {
  if (depth > 6) return;
  let ents;
  try { ents = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    if (e.name === 'node_modules' || e.name === '.git') continue;
    if (!e.isDirectory()) continue;
    const p = join(dir, e.name);
    if (e.name === 'screenshots') {
      let files;
      try { files = readdirSync(p); } catch { continue; }
      for (const f of files) { if (olderThan(join(p, f), 14)) rmFile(join(p, f)); }
    } else {
      walk(p, depth + 1);
    }
  }
}
try { walk(join(ROOT, 'projects'), 0); } catch { /* fail open */ }

if (removed > 0) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'SessionStart',
      additionalContext: `🧹 Auto-cleaned ${removed} throwaway file(s) (~${Math.round(bytes / 1048576)}MB): stale SDD scratch + old screenshots. Source, docs, memory, and registry/ untouched.`,
    },
  }));
}
process.exit(0);
