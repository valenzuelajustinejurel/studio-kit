#!/usr/bin/env node
/**
 * Stop hook — harvest reserved `noted:` capture lines from the just-finished
 * assistant turn into `memory/DRAFT.md`. Deterministic, zero LLM.
 * Fails open: any error → exit 0, no output. Wired in .claude/settings.json.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import {
  extractNotedLines, extractLastAssistantText, formatPendingEntry,
  appendPending, defaultDraft,
} from './lib/noted.mjs';
import { resolveMemoryDir } from './lib/memory-paths.mjs';

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function main() {
  let input;
  try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { return; }

  const tp = input && input.transcript_path;
  if (!tp || !existsSync(tp)) return;

  let text = '';
  try { text = extractLastAssistantText(readFileSync(tp, 'utf8')); } catch { return; }

  const facts = extractNotedLines(text);
  if (!facts.length) return;

  const date = todayISO();
  const entries = facts.map((f) => formatPendingEntry(f, date));

  const memDir = resolveMemoryDir(input);
  const draft = join(memDir, 'DRAFT.md');

  let content;
  try { content = existsSync(draft) ? readFileSync(draft, 'utf8') : defaultDraft(); }
  catch { content = defaultDraft(); }

  const next = appendPending(content, entries);
  if (next === content) return;

  try {
    mkdirSync(memDir, { recursive: true });
    writeFileSync(draft, next);
  } catch { /* fail open */ }
}

try { main(); } catch { /* fail open — a Stop hook must never block the turn */ }
process.exit(0);
