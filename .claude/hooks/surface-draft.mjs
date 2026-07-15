#!/usr/bin/env node
/**
 * SessionStart hook — surface pending working-memory draft items into context
 * so a fresh tab/session sees in-flight captures and can distill early.
 * Silent when there is nothing pending. Advisory. Fails open. See CLAUDE.md.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { resolveMemoryDir } from './lib/memory-paths.mjs';

function pendingItems(draftBody) {
  const lines = draftBody.split(/\r?\n/);
  const idx = lines.findIndex((l) => l.trim() === '## Pending');
  if (idx === -1) return [];
  const out = [];
  for (let i = idx + 1; i < lines.length; i++) {
    if (lines[i].startsWith('## ')) break;
    if (lines[i].trim().startsWith('- ')) out.push(lines[i].trim());
  }
  return out;
}

function main() {
  let input = {};
  try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { return; }

  const draft = join(resolveMemoryDir(input), 'DRAFT.md');
  if (!existsSync(draft)) return;

  let items = [];
  try { items = pendingItems(readFileSync(draft, 'utf8')); } catch { return; }
  if (!items.length) return;

  const msg = [
    '🧠 Working-memory draft has ' + items.length + ' pending capture(s) not yet distilled into permanent memory:',
    ...items,
    'When convenient, distill them (run `/learn`) so they become proper memory files.',
  ].join('\n');

  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: msg },
  }));
}

main();
process.exit(0);
