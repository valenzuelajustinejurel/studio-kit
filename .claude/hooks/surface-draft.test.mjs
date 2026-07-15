import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(HERE, 'surface-draft.mjs');

function run(stdinObj, projectDir) {
  return execFileSync('node', [SCRIPT], {
    input: JSON.stringify(stdinObj),
    encoding: 'utf8',
    env: { ...process.env, CLAUDE_PROJECT_DIR: projectDir },
  });
}

test('surfaces pending items as additionalContext', () => {
  const proj = mkdtempSync(join(tmpdir(), 'sd-'));
  const memDir = join(proj, 'memory');
  mkdirSync(memDir, { recursive: true });
  writeFileSync(join(memDir, 'DRAFT.md'),
    '# Working Memory — Draft\n\n## Pending\n\n- [2026-07-15] fact one\n- [2026-07-15] fact two\n');
  const out = run({}, proj);
  const parsed = JSON.parse(out);
  assert.equal(parsed.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(parsed.hookSpecificOutput.additionalContext, /fact one/);
  assert.match(parsed.hookSpecificOutput.additionalContext, /fact two/);
  assert.match(parsed.hookSpecificOutput.additionalContext, /\/learn/);
});

test('silent when no pending items', () => {
  const proj = mkdtempSync(join(tmpdir(), 'sd-'));
  const memDir = join(proj, 'memory');
  mkdirSync(memDir, { recursive: true });
  writeFileSync(join(memDir, 'DRAFT.md'), '# Working Memory — Draft\n\n## Pending\n');
  const out = run({}, proj);
  assert.equal(out.trim(), '');
});

test('silent when DRAFT.md is absent', () => {
  const proj = mkdtempSync(join(tmpdir(), 'sd-'));
  const out = run({}, proj);
  assert.equal(out.trim(), '');
});
